const Y = 1e7, c1 = 0.245609 - 0.5772156649 - 1; const comp = new Uint8Array(Y + 1); const pw: [number, number][] = []; for (let k = 2; k <= Y; k *= 2) pw.push([k, Math.LN2]);
let A = 0, B = 0, ip = 0, sorted = false; const marks: number[] = []; for (let i = 600; i <= 1400; i++) marks.push(Math.round(10 ** (i / 200))); let im = 0; const xs: number[] = [], vs: number[] = [];
for (let n = 2; n <= Y; n++) { if (!comp[n]) { if (n <= 3162) for (let k = n * n; k <= Y; k += n) comp[k] = 1; if (n % 4 === 3) { const w = 2 * Math.log(n); A += w / n; B += w; for (let k = n * n * n; k <= Y; k *= n * n) { pw.push([k, w]); sorted = false; } } }
  if (!sorted) { const rest = pw.slice(ip).sort((a, b) => a[0] - b[0]); pw.length = ip; pw.push(...rest); sorted = true; }
  while (ip < pw.length && pw[ip][0] === n) { A += pw[ip][1] / n; B += pw[ip][1]; ip++; }
  while (im < marks.length && marks[im] === n) { xs.push(Math.log(n)); vs.push((A - B / n - Math.log(n) - c1) * Math.sqrt(n)); im++; } }
// best single frequency: scan gamma, fit amplitude of cos/sin in ln y
let best = { g: 0, p: 0 }; for (let g = 2; g <= 20; g += 0.005) { let c = 0, s = 0; for (let i = 0; i < xs.length; i++) { c += vs[i] * Math.cos(g * xs[i]); s += vs[i] * Math.sin(g * xs[i]); } const p = c * c + s * s; if (p > best.p) best = { g, p }; }
console.log("dominant frequency in ln y:", best.g.toFixed(3), " period in decades:", (2 * Math.PI / best.g / Math.LN10).toFixed(3), " (lowest zero of L(s, chi_4) is at height 6.0209)");
