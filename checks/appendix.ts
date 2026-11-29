// Reproduce outline A.1 (size vs ramp for the lemniscate sine) and A.2 (8x8 determinant, a=5).
const N = Number(process.argv[2] ?? 245);
const t0 = performance.now();
const C: bigint[][] = [];
for (let n = 0; n <= N; n++) { C[n] = [1n]; for (let k = 1; k <= n; k++) C[n][k] = (C[n-1]?.[k-1] ?? 0n) + (C[n-1]?.[k] ?? 0n); }
const A: bigint[] = [0n, 1n]; const B: bigint[] = [];
for (let n = 0; n + 2 <= N; n++) {
  let b = 0n; for (let i = 0; i <= n; i++) if (A[i] && A[n-i]) b += C[n][i] * A[i] * A[n-i];
  B[n] = b;
  let s = 0n; for (let i = 0; i <= n; i++) if (B[i] && A[n-i]) s += C[n][i] * B[i] * A[n-i];
  A[n+2] = -2n * s;
}
console.log(`derivatives to ${N}: ${(performance.now() - t0).toFixed(0)} ms`);
const lnBig = (x: bigint) => { if (x < 0n) x = -x; const s = x.toString(); return Math.log(Number(s.slice(0, 15))) + Math.max(0, s.length - 15) * Math.LN10; };
const lnFact = [0]; for (let i = 1; i <= N; i++) lnFact[i] = lnFact[i-1] + Math.log(i);
const lambda = new Float64Array(N + 1);
for (let p = 2; p <= N; p++) { let prime = true; for (let q = 2; q * q <= p; q++) if (p % q === 0) { prime = false; break; } if (!prime) continue;
  if (p === 2) { for (let k = 2; k <= N; k *= 2) lambda[k] = Math.log(2); }
  else if (p % 4 === 3) { for (let k = p, h = 1; k <= N; k *= p, h++) if (h % 2 === 1) lambda[k] = 2 * Math.log(p); } }
const ramp = (n: number) => { let s = 0; for (let k = 1; k <= n; k++) if (lambda[k]) s += lambda[k] * (n / k - 1); return s; };
for (const n of [101, 201, 241, 501, 1001].filter(n => n <= N)) {
  const size = 2 * lnBig(A[n]) - lnFact[n], r = ramp(n), geo = 2 * n * Math.log(2 / Math.PI);
  console.log(`n=${n} size=${size.toFixed(2)} ramp=${r.toFixed(2)} geo=${geo.toFixed(2)} left=${(size - r - geo).toFixed(2)}`);
}
// A.2: det X, X = (A_{a+4i+4j}), a = 5, exact by fraction-free elimination.
function det(M: bigint[][]) { const n = M.length; M = M.map(r => r.slice()); let prev = 1n, sign = 1n;
  for (let k = 0; k < n - 1; k++) { if (M[k][k] === 0n) { const s = M.findIndex((r, i) => i > k && r[k] !== 0n); if (s < 0) return 0n; [M[k], M[s]] = [M[s], M[k]]; sign = -sign; }
    for (let i = k + 1; i < n; i++) for (let j = k + 1; j < n; j++) M[i][j] = (M[i][j] * M[k][k] - M[i][k] * M[k][j]) / prev;
    prev = M[k][k]; }
  return sign * M[n-1][n-1]; }
const a = 5; const X = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => A[a + 4*i + 4*j]));
let d = det(X); if (d < 0n) d = -d;
const fac: string[] = []; for (let p = 2; p < 3000 && d > 1n; p++) { let e = 0; while (d % BigInt(p) === 0n) { d /= BigInt(p); e++; } if (e) fac.push(`${p}^${e}`); }
console.log("det X (a=5) =", fac.join(" "), "| cofactor left:", d.toString().slice(0, 30));
