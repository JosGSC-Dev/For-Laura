// Navegação entre etapas, revelações, mini player e incorporação oficial do YouTube.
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

// Mini player flutuante: permanece visível enquanto Laura lê e navega.
// O parâmetro end=88 encerra o trecho antes da faixa seguinte do vídeo original.
const miniPlayer = document.getElementById('mini-player');
const video = document.getElementById('video');
const botaoPararMusica = document.getElementById('parar-musica');
let ultimoAcionador = null;

function mostrarMiniPlayer() {
  ultimoAcionador = document.activeElement;
  miniPlayer.hidden = false;
  miniPlayer.setAttribute('aria-hidden', 'false');

  // Se a música já estiver tocando, não reinicia o trecho ao tocar no botão novamente.
  if (video.firstElementChild) return;

  const iframe = document.createElement('iframe');
  const parametros = new URLSearchParams({
    autoplay: '1',
    start: '3',
    end: '88',
    playsinline: '1',
    rel: '0',
    controls: '1',
    modestbranding: '1'
  });
  iframe.src = `https://www.youtube-nocookie.com/embed/mHHopUKCkAg?${parametros.toString()}`;
  iframe.title = 'Once Upon a Time — versão piano de Undertale';
  iframe.allow = 'autoplay; encrypted-media; picture-in-picture; web-share';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.allowFullscreen = true;
  iframe.loading = 'eager';
  video.append(iframe);
}

function pararMusica() {
  video.replaceChildren(); // remover o iframe interrompe imediatamente o áudio.
  miniPlayer.hidden = true;
  miniPlayer.setAttribute('aria-hidden', 'true');
  if (ultimoAcionador && typeof ultimoAcionador.focus === 'function') {
    ultimoAcionador.focus({ preventScroll: true });
  }
}

document.querySelectorAll('.abrir-musica').forEach(botao => {
  botao.addEventListener('click', mostrarMiniPlayer);
});
botaoPararMusica.addEventListener('click', pararMusica);
