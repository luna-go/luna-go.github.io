/* ============================================================
   LUNA GO — página CV
   Muestra la descripción (ABOUT.cuerpo) y el currículum (ABOUT.cv),
   ambos definidos en data.js.
   ============================================================ */
(function () {
  const host = document.getElementById('cv');
  if (!host || typeof ABOUT === 'undefined') return;

  document.title = `Luna Go — ${ABOUT.titulo}`;

  // convierte [texto](dirección) en un enlace
  const cuerpo = (ABOUT.cuerpo || '').replace(
    /\[([^\]]+)\]\(([^)\s]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener">$1</a>'
  );

  const retrato = ABOUT.retrato
    ? `<img class="about-portrait" src="${ABOUT.retrato}" alt="${ABOUT.titulo}">`
    : '';

  // currículum: cada sección con su título y filas (año + texto)
  let cv = '';
  if (Array.isArray(ABOUT.cv) && ABOUT.cv.length) {
    cv = `<div class="cv">` + ABOUT.cv.map(sec => `
      <section class="cv-sec">
        <h2 class="cv-sec-title">${sec.seccion}</h2>
        <ul class="cv-list">
          ${(sec.items || []).map(it => `
            <li class="cv-row">
              <span class="cv-anio">${it.anio || ''}</span>
              <span class="cv-txt">${it.texto || ''}</span>
            </li>`).join('')}
        </ul>
      </section>`).join('') + `</div>`;
  }

  const pdf = ABOUT.cvPdf
    ? `<a class="about-extra" href="${ABOUT.cvPdf}" target="_blank" rel="noopener">Descargar CV (PDF) →</a>`
    : '';

  host.innerHTML =
    `<h1 class="post-title">${ABOUT.titulo}</h1>` +
    `<div class="post-body">${retrato}${cuerpo}</div>` +
    cv +
    pdf;
})();

/* ============================================================
   MAPA DE MURALES (Leaflet + OpenStreetMap)
   Marca cada mural que tenga "coords: [lat, lng]" en obras-mural.js.
   ============================================================ */
(function () {
  const wrap  = document.getElementById('mapaWrap');
  const mapEl = document.getElementById('mapa-murales');
  if (!wrap || !mapEl || typeof L === 'undefined') return;

  const murales = (typeof MURALES !== 'undefined' ? MURALES : [])
    .filter(m => Array.isArray(m.coords) && m.coords.length === 2);

  if (!murales.length) { wrap.hidden = true; return; }
  wrap.hidden = false;

  const map = L.map(mapEl, { scrollWheelZoom: false });
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap',
    maxZoom: 19
  }).addTo(map);

  const puntos = [];
  murales.forEach(m => {
    L.marker(m.coords).addTo(map)
      .bindPopup(`<strong>${m.titulo}</strong>${m.lugar ? '<br>' + m.lugar : ''}`);
    puntos.push(m.coords);
  });

  if (puntos.length === 1) map.setView(puntos[0], 13);
  else map.fitBounds(puntos, { padding: [40, 40] });
})();
