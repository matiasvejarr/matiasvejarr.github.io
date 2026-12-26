const $ = id => document.getElementById(id);
function analizar() {
  const l = $('t').value.trim().split(/\r?\n/);
  const q = [], largos = []; let gc = 0, bases = 0, suma = 0;
  if (l.length % 4) return error();
  for (let i = 0; i < l.length; i += 4) {
    const s = l[i + 1].toUpperCase(), c = l[i + 3];
    if (l[i][0] !== '@' || l[i + 2][0] !== '+' || s.length !== c.length || !s) return error();
    largos.push(s.length); bases += s.length; gc += (s.match(/[GC]/g) || []).length;
    [...c].forEach((x, j) => { const v = x.charCodeAt(0) - 33; suma += v; (q[j] ||= []).push(v); });
  }
  $('datos').innerHTML = [['lecturas', largos.length], ['largo medio', (bases / largos.length).toFixed(1)], ['% GC', (100 * gc / bases).toFixed(1)], ['calidad media', (suma / bases).toFixed(1)]]
    .map(([t, v]) => `<div><strong>${v}</strong>${t}</div>`).join('');
  const w = 900 / q.length;
  $('graf').innerHTML = '<h2>Calidad media por posición</h2><svg viewBox="0 0 900 210" style="width:100%">' + q.map((a, i) => {
    const m = a.reduce((x, y) => x + y) / a.length;
    return `<rect x="${i * w}" y="${200 - m * 4.5}" width="${w * .85}" height="${m * 4.5}" fill="${m >= 30 ? '#2ec4b6' : m >= 20 ? '#ffa630' : '#ff5d73'}"><title>Posición ${i + 1}: Q${m.toFixed(1)}</title></rect>`;
  }).join('') + '</svg><p>Verde: Q30 o más. Naranja: Q20 a Q30. Rojo: menos de Q20.</p>';
  $('msg').textContent = 'Análisis listo.';
}
function error() { $('datos').innerHTML = $('graf').innerHTML = ''; $('msg').textContent = 'Formato FASTQ no válido: cada lectura usa 4 líneas.'; }
$('run').onclick = analizar;
$('ej').onclick = () => {
  $('t').value = Array.from({ length: 20 }, (_, r) => {
    const s = Array.from({ length: 50 }, () => 'ACGT'[Math.random() * 4 | 0]).join('');
    const c = Array.from({ length: 50 }, (_, j) => String.fromCharCode(33 + Math.round(38 - j * .45 - Math.random() * 4))).join('');
    return `@simulada_${r + 1}\n${s}\n+\n${c}`;
  }).join('\n');
  analizar();
};
