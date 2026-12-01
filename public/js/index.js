// Inicio: las ventas se hacen por WhatsApp (bot de ventas). Aquí solo invitamos a escribir.
renderHeader('/');
$$('.perk .ib').forEach((el, i) => { el.innerHTML = icon(['shield', 'card', 'ticket'][i]); });
$('#wa-hero .wa-ico').innerHTML = WA_ICON;

getConfig().then((c) => {
  if (!c.whatsapp) return; // sin número configurado: queda "WhatsApp muy pronto"
  const href = waLink(c.whatsapp, 'Hola');
  $('#wa-hero').innerHTML = `<a class="btn wa big" href="${esc(href)}" target="_blank" rel="noopener">${WA_ICON} Comprar por WhatsApp</a>
    <span class="wa-num">o escríbenos al <b>+${esc(waDigits(c.whatsapp))}</b></span>`;
  setWhatsAppText('Hola');
}).catch(() => {});

// Logotipos de las aerolíneas
api('/api/airlines').then((list) => {
  $('#al-list').innerHTML = list.length ? list.map((x) => `<div class="al-tile" title="${esc(x.name)}" role="img" aria-label="${esc(x.name)}">
      ${x.logo ? `<img src="${esc(x.logo)}" alt="" loading="lazy">` : `<span class="al-mark" style="--c:${esc(x.color)}">${esc(x.code)}</span>`}
    </div>`).join('') : '<div class="empty">Pronto agregaremos aerolíneas.</div>';
}).catch(() => { $('#al-list').innerHTML = '<div class="empty">No se pudieron cargar las aerolíneas.</div>'; });
