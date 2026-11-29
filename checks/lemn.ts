// A_a = sl^(a)(0) via f'' = -2 f^3, exact BigInt.
const N = 245;
const C: bigint[][] = [];
for (let n = 0; n <= N; n++) { C[n] = [1n]; for (let k = 1; k <= n; k++) C[n][k] = (C[n-1]?.[k-1] ?? 0n) + (C[n-1]?.[k] ?? 0n); }
const A: bigint[] = [0n, 1n];
const B: bigint[] = []; // derivatives of f^2
for (let n = 0; n + 2 <= N; n++) {
  let b = 0n; for (let i = 0; i <= n; i++) if (A[i] && A[n-i]) b += C[n][i] * A[i] * A[n-i];
  B[n] = b;
  let s = 0n; for (let i = 0; i <= n; i++) if (B[i] && A[n-i]) s += C[n][i] * B[i] * A[n-i];
  A[n+2] = -2n * s;
}
console.log("A5,A9,A13:", A[5], A[9], A[13], "nonzero idx mod 4:", [...new Set(A.map((v,i)=>v!==0n?i%4:-1))]);
const vp = (x: bigint, p: number) => { if (x === 0n) return Infinity; let e = 0; const P = BigInt(p); if (x < 0n) x = -x; while (x % P === 0n) { x /= P; e++; } return e; };
const primes: number[] = []; for (let i = 2; i < 260; i++) if (primes.every(p => i % p)) primes.push(i);
const lnBig = (x: bigint) => { if (x < 0n) x = -x; const s = x.toString(); return Math.log(Number(s.slice(0, 15))) + (s.length - 15 > 0 ? (s.length - 15) * Math.LN10 : 0); };
for (const a of [21, 41, 101, 161, 201, 241]) {
  const row = primes.filter(p => p <= a + 40).map(p => ({ p, v: vp(A[a], p), fl: p % 4 === 3 ? Math.floor(a * p / (p*p - 1)) : 0 })).filter(r => r.v > 0 || r.fl > 0);
  const inertW = row.filter(r => r.p % 4 === 3).reduce((s, r) => s + r.v * Math.log(r.p), 0);
  const total = lnBig(A[a]);
  let lnFact = 0; for (let i = 2; i <= a; i++) lnFact += Math.log(i);
  console.log(`a=${a} digits=${A[a].toString().replace("-","").length} share inert=${(inertW/total).toFixed(3)} ln|A|/ln a!=${(total/lnFact).toFixed(3)} rho_est=${Math.exp((lnFact-total)/a).toFixed(4)}`);
  console.log("  ", row.map(r => `${r.p}^${r.v}${r.p%4===3 ? (r.v===r.fl?"":"(floor "+r.fl+")") : "(split!)"}`).join(" "));
  console.log("   v2:", vp(A[a], 2));
}
// attained stats and split divisors
let cases = 0, eq = 0, viol = 0; const splitHits: string[] = [];
for (let a = 5; a <= N; a += 4) for (const p of primes) {
  if (p === 2) continue;
  const v = vp(A[a], p);
  if (p % 4 === 3 && p <= a) { cases++; const fl = Math.floor(a*p/(p*p-1)); if (v === fl) eq++; if (v < fl) viol++; }
  if (p % 4 === 1 && v > 0) splitHits.push(`${p}|A${a}`);
}
console.log({ cases, eq, viol, pct: (eq / cases * 100).toFixed(1), splitHits: splitHits.slice(0, 20) });
