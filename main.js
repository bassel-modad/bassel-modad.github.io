{
const rng = seed => { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647) / 2147483647; };
const f1 = n => Math.round(n * 10) / 10;
const ramp = stops => t => {
  t = Math.max(0, Math.min(1, t)) * (stops.length - 1);
  const i = Math.min(stops.length - 2, Math.floor(t)), f = t - i, a = stops[i], b = stops[i + 1];
  return '#' + a.map((v, k) => Math.round(v + (b[k] - v) * f).toString(16).padStart(2, '0')).join('');
};
const heat = ramp([[52, 82, 168], [64, 170, 145], [226, 180, 90], [214, 92, 66]]);

const d1 = document.getElementById('d1');
if (d1) {
  const r = rng(7), f = x => 14 + 84 * (1 - Math.exp(-(x - 14) / 62));
  let p = '', dots = '';
  for (let x = 14; x <= 232; x += 4) p += (x === 14 ? 'M' : 'L') + x + ' ' + f1(f(x));
  for (let x = 26; x <= 226; x += 10) { const y = Math.min(106, Math.max(8, f(x) + (r() - .5) * 26)); dots += `<circle class="dt" cx="${x}" cy="${f1(y)}" r="2.8"/>`; }
  d1.innerHTML = `<path class="ax" d="M14 6V108H234"/>${dots}<path class="cv" d="${p}"/>`;
}

const d3 = document.getElementById('d3');
if (d3) {
  const r = rng(42), cx = 3.5, cy = 4, cols = 16, rows = 8, s = 240 / cols;
  let o = '';
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const d = Math.hypot(i + .5 - cx, j + .5 - cy);
    const v = Math.max(0, Math.min(1, 1.05 - Math.log1p(d) / 2.9 + (r() - .5) * .22));
    o += `<rect x="${f1(i * s + .5)}" y="${f1(j * s + .5)}" width="${f1(s - 1)}" height="${f1(s - 1)}" rx="1.5" fill="${heat(v)}" fill-opacity=".9"/>`;
  }
  d3.innerHTML = o + `<circle class="rx" cx="${f1(cx * s)}" cy="${f1(cy * s)}" r="4.5"/>`;
}
const cp = document.getElementById('copy');
if (cp) cp.addEventListener('click', () => {
  const label = cp.querySelector('span'), done = t => { label.textContent = t; setTimeout(() => { label.textContent = 'Copy'; }, 1800); };
  const addr = 'basselm95@gmail.com';
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(addr).then(() => done('Copied'), () => done('Copy failed'));
  else done('Copy failed');
});
}
