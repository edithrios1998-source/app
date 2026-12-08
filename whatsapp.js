// Envío de mensajes de WhatsApp, sin SDK. Dos proveedores:
//  - Twilio (recomendado): TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN y TWILIO_WHATSAPP_FROM (número de WhatsApp en Twilio).
//    Las opciones se mandan como lista numerada ("responde con el número").
//  - Meta Cloud API: WHATSAPP_TOKEN y WHATSAPP_PHONE_NUMBER_ID (+ WHATSAPP_APP_SECRET). Usa botones y listas nativos.
// Si están las variables de Twilio, se usa Twilio.
const crypto = require('crypto');
const { AsyncLocalStorage } = require('async_hooks');

// Simulador del panel: dentro de simulate() los mensajes no se envían, se guardan para mostrarlos en el panel.
const simStore = new AsyncLocalStorage();
const isSim = () => Boolean(simStore.getStore());
async function simulate(fn) {
  const out = [];
  await simStore.run(out, fn);
  return out;
}
const capture = (m) => { simStore.getStore().push(m); return Promise.resolve({ simulated: true }); };

const cut = (s, n) => { s = String(s ?? ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
const digits = (n) => String(n || '').replace(/\D/g, '');
const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

const twilioOn = () => Boolean(process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_WHATSAPP_FROM);
const metaOn = () => Boolean(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID);
const provider = () => (twilioOn() ? 'twilio' : metaOn() ? 'meta' : null);
const enabled = () => provider() !== null;

// ---------------- Twilio ----------------
const TW_API = () => (process.env.TWILIO_API_BASE || 'https://api.twilio.com').replace(/\/$/, '');
async function twSend(to, body) {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const res = await fetch(`${TW_API()}/2010-04-01/Accounts/${encodeURIComponent(sid)}/Messages.json`, {
    method: 'POST',
    headers: { Authorization: 'Basic ' + Buffer.from(`${sid}:${process.env.TWILIO_AUTH_TOKEN}`).toString('base64'), 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ From: 'whatsapp:+' + digits(process.env.TWILIO_WHATSAPP_FROM), To: 'whatsapp:+' + digits(to), Body: cut(body, 1600) }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || `Twilio respondió ${res.status}`);
  return data;
}
// Opciones del último mensaje enviado a cada número: "2" o el título → id de la opción.
const pending = new Map();
function setOptions(to, opts) {
  const k = digits(to);
  if (opts && opts.length) pending.set(k, { opts, t: Date.now() }); else pending.delete(k);
  if (pending.size > 5000) pending.delete(pending.keys().next().value);
}
const numbered = (body, opts, footer) => `${body}\n\n${opts.map((o, i) => `*${i + 1}.* ${o.title}${o.description ? ' — ' + o.description : ''}`).join('\n')}\n\n_${footer}_`;

// Convierte la respuesta escrita en la opción elegida (solo Twilio). Devuelve { id, text }.
function resolveReply(from, text) {
  const p = pending.get(digits(from));
  const t = String(text || '').trim();
  if (!p || Date.now() - p.t > 2 * 3600e3) return { id: '', text: t };
  const n = /^\d{1,2}$/.test(t) ? Number(t) : 0;
  let o = n >= 1 && n <= p.opts.length ? p.opts[n - 1] : null;
  if (!o) { const nt = norm(t); o = nt ? p.opts.find((x) => norm(x.title) === nt) : null; }
  return o ? { id: o.id, text: o.title } : { id: '', text: t };
}

// Firma X-Twilio-Signature: base64(HMAC-SHA1(auth token, URL + parámetros ordenados clave+valor)).
function verifyTwilio(url, params, header) {
  const token = process.env.TWILIO_AUTH_TOKEN;
  if (!header || !token) return false;
  const data = url + Object.keys(params).sort().map((k) => k + (Array.isArray(params[k]) ? params[k].join('') : params[k])).join('');
  const expected = crypto.createHmac('sha1', token).update(Buffer.from(data, 'utf8')).digest('base64');
  const a = Buffer.from(String(header)), b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// ---------------- Meta Cloud API ----------------
const META_API = () => (process.env.WHATSAPP_API_BASE || 'https://graph.facebook.com/v21.0').replace(/\/$/, '');
async function metaCall(payload) {
  const res = await fetch(`${META_API()}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + process.env.WHATSAPP_TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify({ messaging_product: 'whatsapp', ...payload }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error?.message || `WhatsApp respondió ${res.status}`);
  return data;
}
function verifySignature(rawBody, header, secret) {
  if (!header || !secret || !header.startsWith('sha256=')) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  const got = header.slice(7);
  return got.length === expected.length && crypto.timingSafeEqual(Buffer.from(got), Buffer.from(expected));
}

// ---------------- API común que usa el bot ----------------
// Texto simple.
// keep: true conserva las opciones numeradas del mensaje anterior (para avisos de "elige una opción").
function text(to, body, { keep = false } = {}) {
  if (isSim()) return capture({ type: 'text', body: cut(body, 4096) });
  if (provider() === 'twilio') { if (!keep) setOptions(to, null); return twSend(to, body); }
  return metaCall({ recipient_type: 'individual', to, type: 'text', text: { body: cut(body, 4096), preview_url: true } });
}
// Hasta 3 botones de respuesta. list: [{ id, title }]
function buttons(to, body, list) {
  const opts = list.slice(0, 3);
  if (isSim()) return capture({ type: 'buttons', body: cut(body, 1024), options: opts.map((b) => ({ id: b.id, title: cut(b.title, 20) })) });
  if (provider() === 'twilio') { setOptions(to, opts); return twSend(to, numbered(body, opts, 'Responde con el número de tu opción.')); }
  return metaCall({ recipient_type: 'individual', to, type: 'interactive',
    interactive: { type: 'button', body: { text: cut(body, 1024) },
      action: { buttons: opts.map((b) => ({ type: 'reply', reply: { id: cut(b.id, 256), title: cut(b.title, 20) } })) } } });
}
// Lista de opciones (hasta 10). rows: [{ id, title, description }]
function list(to, body, label, rows, sectionTitle = 'Opciones') {
  const opts = rows.slice(0, 10);
  if (isSim()) return capture({ type: 'list', body: cut(body, 1024), label: cut(label, 20), options: opts.map((r) => ({ id: r.id, title: cut(r.title, 24), description: r.description ? cut(r.description, 72) : '' })) });
  if (provider() === 'twilio') { setOptions(to, opts); return twSend(to, numbered(body, opts, 'Responde con el número de tu opción.')); }
  return metaCall({ recipient_type: 'individual', to, type: 'interactive',
    interactive: { type: 'list', body: { text: cut(body, 1024) },
      action: { button: cut(label, 20), sections: [{ title: cut(sectionTitle, 24),
        rows: opts.map((r) => ({ id: cut(r.id, 200), title: cut(r.title, 24), ...(r.description ? { description: cut(r.description, 72) } : {}) })) }] } } });
}
const markRead = (messageId) => (provider() === 'meta' && !isSim() ? metaCall({ status: 'read', message_id: messageId }).catch(() => {}) : Promise.resolve());

module.exports = { simulate, isSim, enabled, provider, text, buttons, list, markRead, verifySignature, verifyTwilio, resolveReply };
