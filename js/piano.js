// Notas sintetizadas com a Web Audio API (uma por toque, sem melodias prontas).
(() => {
  const piano = document.getElementById('piano');
  let audio;
  function tocar(freq, tecla) {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    const t = audio.currentTime;
    [[1, .22], [2, .06], [3, .02]].forEach(([h, v]) => {
      const osc = audio.createOscillator(), ganho = audio.createGain();
      osc.frequency.value = freq * h;
      ganho.gain.setValueAtTime(.0001, t);
      ganho.gain.exponentialRampToValueAtTime(v, t + .01);
      ganho.gain.exponentialRampToValueAtTime(.0001, t + 1.4);
      osc.connect(ganho).connect(audio.destination);
      osc.start(t);
      osc.stop(t + 1.5);
    });
    tecla.classList.add('soando');
    setTimeout(() => tecla.classList.remove('soando'), 180);
  }
  const nomes = ['Dó','Dó sustenido','Ré','Ré sustenido','Mi','Fá','Fá sustenido','Sol','Sol sustenido','Lá','Lá sustenido','Si','Dó agudo'];
  let brancas = 0;
  nomes.forEach((nome, i) => {
    const preta = nome.includes('sustenido');
    const tecla = document.createElement('button');
    const freq = 261.63 * 2 ** (i / 12);
    tecla.className = preta ? 'preta' : 'branca';
    tecla.setAttribute('aria-label', nome);
    if (preta) tecla.style.left = `calc(${brancas * 12.5}% - 4%)`; else brancas++;
    tecla.addEventListener('pointerdown', () => tocar(freq, tecla));
    tecla.addEventListener('click', e => { if (e.detail === 0) tocar(freq, tecla); }); // teclado físico
    piano.append(tecla);
  });
})();
