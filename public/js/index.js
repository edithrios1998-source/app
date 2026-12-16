// Inicio: las ventas se hacen por WhatsApp (bot de ventas). Aquí solo invitamos a escribir.
renderHeader('/');
$$('.perk .ib').forEach((el, i) => { el.innerHTML = icon(['shield', 'card', 'ticket'][i]); });
$('#wa-hero .wa-ico').innerHTML = WA_ICON;
$$('.trust .ti').forEach((el) => { el.innerHTML = icon(el.dataset.i, 'ico-sm'); });
// Íconos en los pasos
$$('.wa-steps li').forEach((li, i) => li.insertAdjacentHTML('afterbegin', `<span class="st-ico">${icon(['chat', 'plane', 'user', 'ticket'][i], 'ico')}</span>`));

function showWhatsApp(c) {
  if (!c.whatsapp) return; // sin número configurado: queda "WhatsApp muy pronto"
  const href = waLink(c.whatsapp, waText('Hola'));
  $('#wa-hero').innerHTML = `<a class="btn wa big" href="${esc(href)}" target="_blank" rel="noopener">${WA_ICON} Comprar por WhatsApp</a>
    <span class="wa-num">o escríbenos al <b>+${esc(waDigits(c.whatsapp))}</b></span>`;
  setWhatsAppText('Hola');
  $('#cta-act').innerHTML = `<a class="btn wa big" href="${esc(href)}" target="_blank" rel="noopener">${WA_ICON} Escribir ahora</a>`;
  $('#wa-hero').insertAdjacentHTML('beforeend', `<div class="hero-qr"><img src="/qr/whatsapp.svg" alt="Código QR para abrir el chat de WhatsApp de VuelaLatino" width="150" height="150"><span>Escanea con tu celular</span></div>`);
}
getConfig().then(showWhatsApp).catch(() => {});
// Al cambiar de idioma, el mensaje que se abre en WhatsApp también cambia ("Hola" / "Hello").
document.addEventListener('langchange', () => getConfig().then(showWhatsApp).catch(() => {}));

// Logotipos de las aerolíneas
api('/api/airlines').then((list) => {
  $('#al-list').innerHTML = list.length ? list.map((x) => `<div class="al-tile" title="${esc(x.name)}" role="img" aria-label="${esc(x.name)}">
      ${x.logo ? `<img src="${esc(x.logo)}" alt="" loading="lazy">` : `<span class="al-mark" style="--c:${esc(x.color)}">${esc(x.code)}</span>`}
    </div>`).join('') : '<div class="empty">Pronto agregaremos aerolíneas.</div>';
}).catch(() => { $('#al-list').innerHTML = '<div class="empty">No se pudieron cargar las aerolíneas.</div>'; });
