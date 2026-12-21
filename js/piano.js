// Teclado de duas oitavas, com timbre suave inspirado em piano de jogo.
// As teclas sintetizam notas individuais; nenhuma melodia protegida é reproduzida.
(() => {
  const piano = document.getElementById('piano');
  if (!piano) return;

  const AudioContextDisponivel = window.AudioContext || window.webkitAudioContext;
  let audio = null;
  const nomesNotas = [
    'Dó', 'Dó sustenido', 'Ré', 'Ré sustenido', 'Mi', 'Fá',
    'Fá sustenido', 'Sol', 'Sol sustenido', 'Lá', 'Lá sustenido', 'Si'
  ];
  const teclas = Array.from({ length: 25 }, (_, indice) => {
    const midi = 60 + indice; // Dó 4 até Dó 6.
    const nota = midi % 12;
    const oitava = 4 + Math.floor(indice / 12);
    return {
      midi,
      nome: `${nomesNotas[nota]} ${oitava}`,
      preta: [1, 3, 6, 8, 10].includes(nota),
      frequencia: 440 * (2 ** ((midi - 69) / 12))
    };
  });
  const quantidadeBrancas = teclas.filter(tecla => !tecla.preta).length;
  const larguraBranca = 100 / quantidadeBrancas;
  const larguraPreta = larguraBranca * 0.62;
  let brancasAntes = 0;

  function tocar(frequencia, tecla) {
    if (!AudioContextDisponivel) {
      tecla.classList.add('soando');
      window.setTimeout(() => tecla.classList.remove('soando'), 220);
      return;
    }

    try {
      audio = audio || new AudioContextDisponivel();
      if (audio.state === 'suspended') audio.resume();
      const instante = audio.currentTime;

      // Fundamental e harmônicos suaves dão à nota um ataque percussivo e cauda curta.
      const parciais = [
        { fator: 1, volume: 0.22, tipo: 'triangle', duracao: 1.65 },
        { fator: 2.01, volume: 0.065, tipo: 'sine', duracao: 1.15 },
        { fator: 3.02, volume: 0.026, tipo: 'sine', duracao: 0.82 },
        { fator: 4.04, volume: 0.009, tipo: 'sine', duracao: 0.55 }
      ];

      parciais.forEach(parcial => {
        const oscilador = audio.createOscillator();
        const ganho = audio.createGain();
        const filtro = audio.createBiquadFilter();
        oscilador.type = parcial.tipo;
        oscilador.frequency.setValueAtTime(frequencia * parcial.fator, instante);
        filtro.type = 'lowpass';
        filtro.frequency.setValueAtTime(Math.min(9000, frequencia * 8), instante);
        filtro.Q.setValueAtTime(0.55, instante);
        ganho.gain.setValueAtTime(0.0001, instante);
        ganho.gain.exponentialRampToValueAtTime(parcial.volume, instante + 0.009);
        ganho.gain.exponentialRampToValueAtTime(parcial.volume * 0.24, instante + 0.28);
        ganho.gain.exponentialRampToValueAtTime(0.0001, instante + parcial.duracao);
        oscilador.connect(filtro).connect(ganho).connect(audio.destination);
        oscilador.start(instante);
        oscilador.stop(instante + parcial.duracao + 0.03);
      });
    } catch (erro) {
      console.warn('Não foi possível iniciar o áudio neste navegador.', erro);
    }

    tecla.classList.add('soando');
    window.setTimeout(() => tecla.classList.remove('soando'), 220);
  }

  teclas.forEach(definicao => {
    const tecla = document.createElement('button');
    tecla.type = 'button';
    tecla.className = definicao.preta ? 'preta' : 'branca';
    tecla.setAttribute('aria-label', `Tocar ${definicao.nome}`);
    tecla.setAttribute('title', definicao.nome);

    if (definicao.preta) {
      const esquerda = brancasAntes * larguraBranca - larguraPreta / 2;
      tecla.style.left = `${esquerda}%`;
      tecla.style.width = `${larguraPreta}%`;
    } else {
      brancasAntes += 1;
    }

    tecla.addEventListener('pointerdown', evento => {
      evento.preventDefault();
      tocar(definicao.frequencia, tecla);
    });
    tecla.addEventListener('click', evento => {
      // Mantém suporte às teclas Enter/Espaço em navegação por teclado.
      if (evento.detail === 0) tocar(definicao.frequencia, tecla);
    });
    piano.append(tecla);
  });
})();
