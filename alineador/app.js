const $ = id => document.getElementById(id);
function alinear(a, b, local) {
  const H = 2, D = -1, G = -2, p = (i, j) => a[i - 1] === b[j - 1] ? H : D;
  const M = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => local ? 0 : i && j ? 0 : (i + j) * G));
  let mi = a.length, mj = b.length, max = 0;
  if (local) mi = mj = 0;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    M[i][j] = Math.max(M[i - 1][j - 1] + p(i, j), M[i - 1][j] + G, M[i][j - 1] + G, local ? 0 : -Infinity);
    if (local && M[i][j] > max) { max = M[i][j]; mi = i; mj = j; }
  }
  let i = mi, j = mj, x = '', y = '';
  while (local ? M[i][j] > 0 : i || j) {
    if (i && j && M[i][j] === M[i - 1][j - 1] + p(i, j)) { x = a[--i] + x; y = b[--j] + y; }
    else if (i && M[i][j] === M[i - 1][j] + G) { x = a[--i] + x; y = '-' + y; }
    else { x = '-' + x; y = b[--j] + y; }
  }
  return { x, y, puntaje: M[mi][mj] };
}
$('run').onclick = () => {
  const [a, b] = ['a', 'b'].map(k => $(k).value.replace(/\s/g, '').toUpperCase());
  if (![a, b].every(s => /^[A-Z]{1,2000}$/.test(s))) { $('out').textContent = ''; $('msg').textContent = 'Ingresa dos secuencias de 1 a 2000 letras.'; return; }
  const r = alinear(a, b, $('modo').value === 'l');
  const marcas = [...r.x].map((c, i) => c === r.y[i] ? '|' : ' ').join('');
  const color = s => [...s].map(c => `<span style="color:${{ A: '#2ec4b6', C: '#3a86ff', G: '#ffa630', T: '#ff5d73' }[c] || 'inherit'}">${c}</span>`).join('');
  $('out').innerHTML = `${color(r.x)}\n${marcas}\n${color(r.y)}`;
  const iguales = marcas.split('|').length - 1;
  $('msg').textContent = `Puntaje ${r.puntaje}. Identidad ${r.x ? (100 * iguales / r.x.length).toFixed(1) : 0} %.`;
};
$('run').click();
