// Navegação entre etapas, revelações e player oficial do YouTube.
const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let timers = [];

const observador = 'IntersectionObserver' in window && !menosMovimento
  ? new IntersectionObserver(itens => itens.forEach(item => {
      if (item.isIntersecting) {
        item.target.classList.remove('oculto');
        observador.unobserve(item.target);
      }
    }), { threshold: 0.12 })
  : null;

if (observador) {
  document.querySelectorAll('.carta p').forEach(paragrafo => {
    paragrafo.classList.add('oculto');
    observador.observe(paragrafo);
  });
}

function revelarNome() {
  const itens = document.querySelectorAll('#acrostico li, .nome');
  itens.forEach(elemento => elemento.classList.remove('visivel'));
  itens.forEach((elemento, indice) => {
    timers.push(window.setTimeout(
      () => elemento.classList.add('visivel'),
      menosMovimento ? 0 : 500 + indice * 950
    ));
  });
}

function irPara(id) {
  timers.forEach(window.clearTimeout);
  timers = [];
  document.querySelectorAll('.etapa').forEach(secao => {
    secao.classList.toggle('ativa', secao.id === id);
  });
  window.scrollTo({ top: 0, behavior: menosMovimento ? 'auto' : 'smooth' });
  const titulo = document.querySelector(`#${id} :is(h1, h2)`);
  if (titulo) {
    titulo.tabIndex = -1;
    titulo.focus({ preventScroll: true });
  }
  if (id === 'acrostico') revelarNome();
}

document.querySelectorAll('[data-ir]').forEach(botao => {
  botao.addEventListener('click', () => irPara(botao.dataset.ir));
});

// O vídeo só é incorporado após um gesto explícito. O trecho começa aos 3 s
// e termina aos 88 s, antes da faixa seguinte no vídeo original.
const player = document.getElementById('player');
const video = document.getElementById('video');
const botaoFechar = document.getElementById('fechar');
let ultimoAcionador = null;

function mostrarPlayer() {
  ultimoAcionador = document.activeElement;
  if (!video.firstElementChild) {
    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/mHHopUKCkAg?start=3&end=88&playsinline=1&rel=0';
    iframe.title = 'Once Upon a Time — versão piano de Undertale';
    iframe.loading = 'lazy';
    iframe.allow = 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    video.append(iframe);
  }
  if (typeof player.showModal === 'function') player.showModal();
  else player.setAttribute('open', '');
  botaoFechar.focus();
}

function limparPlayer() {
  video.replaceChildren(); // interrompe o vídeo quando a janela é fechada
  if (ultimoAcionador && typeof ultimoAcionador.focus === 'function') ultimoAcionador.focus();
}

document.querySelectorAll('.abrir-musica').forEach(botao => {
  botao.addEventListener('click', mostrarPlayer);
});
botaoFechar.addEventListener('click', () => {
  if (typeof player.close === 'function') player.close();
  else {
    player.removeAttribute('open');
    limparPlayer();
  }
});
player.addEventListener('close', limparPlayer);
player.addEventListener('click', evento => {
  if (evento.target === player) player.close();
});
