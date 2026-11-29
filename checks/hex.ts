// t = -2℘/℘' on y^2 = 4x^3 - g3 (hexagonal lattice, CM by Q(sqrt -3)); t' = 1 + (3 g3/4) w^2, w' = 3 t^2.
// and on y^2 = 4x^3 - g2 x (square lattice): t' = 1 + (g2/2) t w, w' = 3t^2 - (g2/4) w^2.
const N = 245;
const C: bigint[][] = [];
for (let n = 0; n <= N; n++) { C[n] = [1n]; for (let k = 1; k <= n; k++) C[n][k] = (C[n-1]?.[k-1] ?? 0n) + (C[n-1]?.[k] ?? 0n); }
const mul = (F: bigint[], G: bigint[], n: number) => { let s = 0n; for (let i = 0; i <= n; i++) if (F[i] && G[n-i]) s += C[n][i] * F[i] * G[n-i]; return s; };
function hex(g3: bigint) { const T = [0n], Wd = [0n]; for (let n = 0; n < N; n++) { T[n+1] = (n === 0 ? 1n : 0n) + (3n * g3 / 4n) * mul(Wd, Wd, n); Wd[n+1] = 3n * mul(T, T, n); } return T; }
function sq(g2: bigint) { const T = [0n], Wd = [0n]; for (let n = 0; n < N; n++) { T[n+1] = (n === 0 ? 1n : 0n) + (g2 / 2n) * mul(T, Wd, n); Wd[n+1] = 3n * mul(T, T, n) - (g2 / 4n) * mul(Wd, Wd, n); } return T; }
const vp = (x: bigint, p: number) => { if (x === 0n) return Infinity; let e = 0; const P = BigInt(p); if (x < 0n) x = -x; while (x % P === 0n) { x /= P; e++; } return e; };
const primes: number[] = []; for (let i = 2; i < 260; i++) if (primes.every(p => i % p)) primes.push(i);
function report(name: string, T: bigint[], inert: (p: number) => boolean, bad: number[]) {
  const nz = T.map((v, i) => v !== 0n ? i : -1).filter(i => i > 0);
  console.log(`\n== ${name}: first nonzero indices ${nz.slice(0, 8).join(",")}  values ${nz.slice(0, 5).map(i => T[i]).join(", ")}`);
  for (const a of nz.filter(i => [61, 121, 181, 241, 205, 145, 85, 201, 101, 161].includes(i)).slice(-3)) {
    console.log(`  a=${a} digits=${T[a].toString().replace("-", "").length}:`, primes.filter(p => p < 60).map(p => `${p}^${vp(T[a], p)}`).filter(s => !s.endsWith("^0")).join(" "));
  }
  let cases = 0, eq = 0, viol = 0; const splitHits: string[] = [];
  for (const a of nz) for (const p of primes) { if (bad.includes(p)) continue; const v = vp(T[a], p);
    if (inert(p)) { if (p <= a) { cases++; const fl = Math.floor(a*p/(p*p-1)); if (v === fl) eq++; if (v < fl) viol++; } }
    else if (v > 0) splitHits.push(`${p}|${a}`); }
  console.log(`  inert floor: cases=${cases} attained=${(eq/cases*100).toFixed(1)}% violated=${viol}; split primes dividing anything: ${splitHits.length} ${splitHits.slice(0, 12).join(" ")}`);
}
report("hexagonal g3=4", hex(4n), p => p % 3 === 2, [2, 3]);
report("hexagonal g3=4, treating 2 as inert too", hex(4n), p => p % 3 === 2, [3]);
report("square g2=4 (t, not sl)", sq(4n), p => p % 4 === 3, [2]);
