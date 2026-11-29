/* ============================================================
   LUNA GO — slider de la PORTADA (a pantalla completa)
   Las imágenes salen de la carpeta "imgs_principales/".
   (No usa las obras destacadas.)
   ============================================================ */
const PORTADA = [
  "imgs_principales/Luna_Go_.jpg",
  "imgs_principales/nuestra_madre_mural_24.jpg",
  "imgs_principales/IMG_5989.JPG.jpg",
];

(function () {
  const stage    = document.getElementById('stage');
  const dotsWrap = document.getElementById('dots');
  if (!stage) return;

  const imgs = (typeof PORTADA !== 'undefined' && PORTADA.length) ? PORTADA : [];
  if (!imgs.length) {
    stage.innerHTML = `<div class="portada-vacia">Añade imágenes en la carpeta <b>imgs_principales/</b> y lístalas en home.js</div>`;
    return;
  }

  imgs.forEach((src, i) => {
    const slide = document.createElement('div');
    slide.className = 'slide' + (i === 0 ? ' is-active' : '');
    const im = document.createElement('img');
    im.className = 'art';
    im.src = src;
    im.alt = '';
    im.loading = i === 0 ? 'eager' : 'lazy';
    slide.appendChild(im);
    stage.appendChild(slide);

    const dot = document.createElement('button');
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Imagen ${i + 1}`);
    dot.setAttribute('aria-current', i === 0 ? 'true' : 'false');
    dot.addEventListener('click', () => go(i));
    dotsWrap.appendChild(dot);
  });

  const slides = [...stage.querySelectorAll('.slide')];
  const dots   = [...dotsWrap.querySelectorAll('button')];

  let idx = 0, timer = null;
  const DUR = 6000;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function go(n){
    idx = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    dots.forEach((d, i) => d.setAttribute('aria-current', i === idx ? 'true' : 'false'));
    schedule();
  }
  const next = () => go(idx + 1);
  const prev = () => go(idx - 1);
  function schedule(){ clearTimeout(timer); if (!reduce && slides.length > 1) timer = setTimeout(next, DUR); }

  document.querySelector('.arrow.next').addEventListener('click', next);
  document.querySelector('.arrow.prev').addEventListener('click', prev);
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft')  prev();
  });

  const hero = document.querySelector('.hero');
  hero.addEventListener('mouseenter', () => clearTimeout(timer));
  hero.addEventListener('mouseleave', schedule);

  schedule();
})();
