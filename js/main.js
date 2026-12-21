// Navegação entre etapas, revelações e player.
const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
let timers = [];

const observador = 'IntersectionObserver' in window && !menosMovimento
  ? new IntersectionObserver(itens => itens.forEach(i => {
      if (i.isIntersecting) i.target.classList.remove('oculto');
    }), { threshold: .15 })
  : null;
if (observador) document.querySelectorAll('.carta p').forEach(p => { p.classList.add('oculto'); observador.observe(p); });

function revelarNome() {
  const itens = document.querySelectorAll('#acrostico li, .nome');
  itens.forEach(el => el.classList.remove('visivel'));
  itens.forEach((el, i) => timers.push(setTimeout(() => el.classList.add('visivel'), menosMovimento ? 0 : 600 + i * 1100)));
}

function irPara(id) {
  timers.forEach(clearTimeout);
  timers = [];
  document.querySelectorAll('.etapa').forEach(s => s.classList.toggle('ativa', s.id === id));
  window.scrollTo(0, 0);
  const titulo = document.querySelector(`#${id} :is(h1,h2)`);
  if (titulo) { titulo.tabIndex = -1; titulo.focus({ preventScroll: true }); }
  if (id === 'acrostico') revelarNome();
}
document.querySelectorAll('[data-ir]').forEach(b => b.addEventListener('click', () => irPara(b.dataset.ir)));

// O iframe só é criado quando Laura pede, e sem autoplay.
const player = document.getElementById('player');
const video = document.getElementById('video');
function mostrarPlayer(aberto) {
  player.hidden = !aberto;
  document.body.classList.toggle('tocando', aberto);
  if (!aberto) video.innerHTML = '';
  else if (!video.firstChild) video.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/mHHopUKCkAg?playsinline=1&rel=0" title="Undertale ao piano" allow="encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>';
}
document.querySelectorAll('.abrir-musica').forEach(b => b.addEventListener('click', () => mostrarPlayer(true)));
document.getElementById('fechar').addEventListener('click', () => mostrarPlayer(false));
