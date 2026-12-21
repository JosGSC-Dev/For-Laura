// Desenhos em SVG (corujas e ramos) e estrelas, tudo gerado por código.
const circulo = (x, y, r, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" ${extra}/>`;
const caminho = (d, extra = '') => `<path d="${d}" ${extra}/>`;
const ouro = 'fill="#C9A66B" stroke="none"';

// Espiral usada nas nuvens ornamentais
function espiral(x, y, r, sentido) {
  let d = '';
  for (let t = 0; t <= 14; t += .35) {
    const raio = r * (1 - t / 17);
    d += (d ? 'L' : 'M') + (x + sentido * raio * Math.cos(t)).toFixed(1) + ' ' + (y + raio * Math.sin(t)).toFixed(1);
  }
  return caminho(d, 'opacity=".55"');
}

function coruja() {
  let s = circulo(200, 200, 194) + circulo(200, 200, 187, 'opacity=".5"');
  // lua com crateras
  s += circulo(200, 82, 46, 'fill="#C9A66B" fill-opacity=".18"');
  for (let i = 0; i < 60; i++) s += circulo(200 + 42 * Math.sqrt(i / 60) * Math.cos(i * 2.4), 82 + 42 * Math.sqrt(i / 60) * Math.sin(i * 2.4), i % 7 ? 1 : 3, ouro + ' opacity=".7"');
  [[105,70,30],[62,115,24],[140,48,20],[75,300,30],[125,340,24],[55,255,18]].forEach(([x, y, r]) => s += espiral(x, y, r, 1) + espiral(400 - x, y, r, -1));
  [[112,125],[292,122],[48,190],[355,200],[160,355],[240,362],[270,60]].forEach(([x, y]) => s += caminho(`M${x} ${y-6}Q${x} ${y} ${x+6} ${y}Q${x} ${y} ${x} ${y+6}Q${x} ${y} ${x-6} ${y}Q${x} ${y} ${x} ${y-6}Z`, ouro));
  // asas: penas em leque, espelhadas
  let asa = '';
  for (let i = 0; i < 11; i++) {
    const x = 38 + i * 6 + i * i * .35, y = 130 + i * 15;
    asa += caminho(`M165 ${200 + i * 5}Q${110 - i} ${150 + i * 9} ${x} ${y}Q${x + 2} ${y + 17} ${x + 17} ${y + 17}Q120 ${200 + i * 7} 166 ${212 + i * 5}`, 'fill="#170E13"') + caminho(`M${x + 6} ${y + 7}Q115 ${175 + i * 8} 162 ${207 + i * 5}`, 'opacity=".5"');
  }
  s += asa + `<g transform="matrix(-1 0 0 1 400 0)">${asa}</g>`;
  // corpo, cauda e galho
  s += caminho('M175 285L165 345L188 325L200 352L212 325L235 345L225 285', 'fill="#170E13"');
  s += caminho('M160 170C145 240 160 300 200 308C240 300 255 240 240 170', 'fill="#170E13"');
  for (let l = 0; l < 6; l++) for (let c = 0; c < 5 - (l > 3); c++) {
    const x = 170 + c * 13 + (l > 3 ? 7 : l % 2 * 4), y = 217 + l * 13;
    s += caminho(`M${x} ${y}q6 13 12 0`);
  }
  s += caminho('M105 312Q160 298 205 310T300 304M270 306q14 -14 28 -12M130 307q-12 14 -26 14', 'stroke-width="3"');
  [178, 188, 212, 222].forEach(x => s += caminho(`M${x} 298q-2 12 3 18`, 'stroke-width="2.5"'));
  // cabeça, discos faciais, olhos e bico
  s += caminho('M158 178Q152 140 150 118Q170 136 200 136Q230 136 250 118Q248 140 242 178Q225 212 200 214Q175 212 158 178Z', 'fill="#170E13" stroke-width="1.8"');
  s += caminho('M200 162C185 138 154 146 160 175C166 198 190 200 200 188C210 200 234 198 240 175C246 146 215 138 200 162Z');
  [180, 220].forEach(x => {
    s += circulo(x, 170, 15) + circulo(x, 170, 9, ouro) + circulo(x, 170, 4.5, 'fill="#170E13"') + circulo(x + 2, 168, 1.5, 'fill="#F5EEE5" stroke="none"');
  });
  s += caminho('M194 182L200 198L206 182Q200 177 194 182Z', ouro);
  return s;
}

function ramo() {
  let s = caminho('M30 400C10 300 50 220 25 130S35 40 30 5');
  for (let y = 40, i = 0; y < 350; y += 34, i++) {
    const d = i % 2 ? 1 : -1;
    s += caminho(`M30 ${y + 30}q${d * 6} -18 ${d * 20} -26q${d * 2} -14 ${d * 6} -18q${d * 3} 14 ${-d * 6} 18`);
  }
  return s;
}

document.querySelectorAll('.coruja').forEach(el => el.innerHTML = coruja());
document.querySelectorAll('.ramo').forEach(el => el.innerHTML = ramo());
for (let i = 0; i < 35; i++) {
  const e = document.createElement('i');
  e.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${Math.random() * 4}s`;
  document.getElementById('estrelas').append(e);
}
