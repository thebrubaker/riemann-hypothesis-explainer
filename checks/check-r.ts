// R1(y) = sum_{n<=y} lam(n) (1/n - 1/y) - log y - c1 for the square grid (chi_4); c1 = L'/L(1,chi_4) - gamma - 1.
const Y = 1e7, c1 = 0.245609 - 0.5772156649 - 1;
const comp = new Uint8Array(Y + 1); const pw: [number, number][] = []; for (let k = 2; k <= Y; k *= 2) pw.push([k, Math.LN2]);
let A = 0, B = 0, ip = 0, sorted = false; const marks = new Set<number>(); for (let i = 20; i <= 280; i++) marks.add(Math.round(10 ** (i / 40)));
let lo = 1e9, hi = -1e9; const out: string[] = [];
for (let n = 2; n <= Y; n++) { if (!comp[n]) { if (n <= 3162) for (let k = n * n; k <= Y; k += n) comp[k] = 1; if (n % 4 === 3) { const w = 2 * Math.log(n); A += w / n; B += w; for (let k = n * n * n; k <= Y; k *= n * n) { pw.push([k, w]); sorted = false; } } }
  if (!sorted) { const rest = pw.slice(ip).sort((a, b) => a[0] - b[0]); pw.length = ip; pw.push(...rest); sorted = true; }
  while (ip < pw.length && pw[ip][0] === n) { A += pw[ip][1] / n; B += pw[ip][1]; ip++; }
  if (marks.has(n)) { const R = A - B / n - Math.log(n) - c1; const s = R * Math.sqrt(n); if (n >= 100) { lo = Math.min(lo, s); hi = Math.max(hi, s); } if ([100, 1000, 1e4, 1e5, 1e6, 1e7].includes(n)) out.push(`${n}: R=${R.toExponential(2)} R*sqrt(y)=${s.toFixed(3)}`); } }
console.log(out.join("\n")); console.log("range of R*sqrt(y) for y >= 100:", lo.toFixed(3), hi.toFixed(3));
