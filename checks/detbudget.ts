import { lemniscateDerivatives, lnBig } from "../components/sliver-math.ts";
const t0 = performance.now(); const A = lemniscateDerivatives(1001); console.log("derivs ms", (performance.now() - t0).toFixed(0));
function det(M: bigint[][]) { const n = M.length; M = M.map(r => r.slice()); let prev = 1n, sign = 1n;
  for (let k = 0; k < n - 1; k++) { if (M[k][k] === 0n) { const s = M.findIndex((r, i) => i > k && r[k] !== 0n); if (s < 0) return 0n; [M[k], M[s]] = [M[s], M[k]]; sign = -sign; }
    for (let i = k + 1; i < n; i++) for (let j = k + 1; j < n; j++) M[i][j] = (M[i][j] * M[k][k] - M[i][k] * M[k][j]) / prev; prev = M[k][k]; }
  return sign * M[n-1][n-1]; }
const primes: number[] = []; for (let i = 2; i < 3000; i++) if (primes.every(p => p * p > i || i % p)) primes.push(i);
const lf = [0]; for (let i = 1; i <= 1001; i++) lf[i] = lf[i-1] + Math.log(i);
const perms: number[][] = []; (function rec(cur: number[], left: number[]) { if (!left.length) { perms.push(cur); return; } left.forEach((v, i) => rec([...cur, v], [...left.slice(0, i), ...left.slice(i + 1)])); })([], [0,1,2,3,4,5,6,7]);
for (const a of [5, 101, 501]) { const t = performance.now();
  const X = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => A[a + 4*i + 4*j]));
  let d = det(X); if (d < 0n) d = -d; const lnDet2 = 2 * lnBig(d);
  let fact = 0; for (let j = 0; j < 8; j++) fact += lf[a + 4*j];
  let had = 0; for (let i = 0; i < 8; i++) { let terms: number[] = []; for (let j = 0; j < 8; j++) terms.push(2 * lnBig(A[a+4*i+4*j]) - lf[a+4*j]); const m = Math.max(...terms); had += m + Math.log(terms.reduce((s, v) => s + Math.exp(v - m), 0)); }
  let rest = d, two = 0, inert = 0, split = 0, guaranteed = 0;
  for (const p of primes) { let e = 0; const P = BigInt(p); while (rest % P === 0n) { rest /= P; e++; }
    if (p === 2) two = 2 * e * Math.LN2; else if (p % 4 === 3) inert += 2 * e * Math.log(p); else split += 2 * e * Math.log(p);
    if (p % 4 === 3 && p <= a + 56) { const ep = (n: number) => Math.floor(n * p / (p * p - 1)); let g = Infinity; for (const s of perms) { let v = 0; for (let j = 0; j < 8; j++) v += ep(a + 4*j + 4*s[j]); if (v < g) g = v; } guaranteed += 2 * g * Math.log(p); } }
  console.log(`a=${a}: logH=${(lnDet2 - fact).toFixed(1)} hadamard=${had.toFixed(1)} log(detX)^2=${lnDet2.toFixed(1)} guaranteed=${guaranteed.toFixed(1)} inertActual=${inert.toFixed(1)} two=${two.toFixed(1)} split=${split.toFixed(1)} rest=${(2 * lnBig(rest)).toFixed(1)} factorials=${fact.toFixed(1)}  (${(performance.now() - t).toFixed(0)} ms)`); }
