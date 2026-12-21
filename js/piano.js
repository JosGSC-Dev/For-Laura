// Pequeno teclado interativo: sintetiza notas individuais, sem melodias prontas.
(() => {
  const piano = document.getElementById('piano');
  if (!piano) return;

  let audio = null;
  const nomes = ['Dó', 'Dó sustenido', 'Ré', 'Ré sustenido', 'Mi', 'Fá', 'Fá sustenido', 'Sol', 'Sol sustenido', 'Lá', 'Lá sustenido', 'Si', 'Dó agudo'];
  let quantidadeBrancas = 0;

  function tocar(frequencia, tecla) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      tecla.classList.add('soando');
      window.setTimeout(() => tecla.classList.remove('soando'), 180);
      return;
    }

    try {
      audio = audio || new AudioContext();
      if (audio.state === 'suspended') audio.resume();
      const instante = audio.currentTime;

      [[1, .19], [2, .055], [3, .018]].forEach(([harmonico, volume]) => {
        const oscilador = audio.createOscillator();
        const ganho = audio.createGain();
        oscilador.type = 'sine';
        oscilador.frequency.value = frequencia * harmonico;
        ganho.gain.setValueAtTime(.0001, instante);
        ganho.gain.exponentialRampToValueAtTime(volume, instante + .012);
        ganho.gain.exponentialRampToValueAtTime(.0001, instante + 1.25);
        oscilador.connect(ganho).connect(audio.destination);
        oscilador.start(instante);
        oscilador.stop(instante + 1.3);
      });
    } catch (erro) {
      console.warn('Não foi possível iniciar o áudio neste navegador.', erro);
    }

    tecla.classList.add('soando');
    window.setTimeout(() => tecla.classList.remove('soando'), 180);
  }

  nomes.forEach((nome, indice) => {
    const sustenido = nome.includes('sustenido');
    const tecla = document.createElement('button');
    const frequencia = 261.63 * (2 ** (indice / 12));
    tecla.type = 'button';
    tecla.className = sustenido ? 'preta' : 'branca';
    tecla.setAttribute('aria-label', `Tocar ${nome}`);
    tecla.setAttribute('title', nome);

    if (sustenido) {
      tecla.style.left = `calc(${quantidadeBrancas * 12.5}% - 3.75%)`;
    } else {
      quantidadeBrancas += 1;
    }

    tecla.addEventListener('pointerdown', evento => {
      evento.preventDefault();
      tocar(frequencia, tecla);
    });
    tecla.addEventListener('click', evento => {
      // Mantém suporte a teclas Enter/Espaço em navegação por teclado.
      if (evento.detail === 0) tocar(frequencia, tecla);
    });
    piano.append(tecla);
  });
})();
