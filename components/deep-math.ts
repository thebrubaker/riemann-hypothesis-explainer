export function primesTo(limit: number) {
  const primes: number[] = [];
  for (let i = 2; i <= limit; i++) if (primes.every((p) => p * p > i || i % p)) primes.push(i);
  return primes;
}

// Solutions (x, y) modulo p of y² = x³ − x, the curve of the square grid.
export function solutions(p: number) {
  const roots = new Uint16Array(p);
  for (let y = 0; y < p; y++) roots[(y * y) % p]++;
  const points: [number, number][] = [];
  let count = 0;
  for (let x = 0; x < p; x++) {
    const value = (((x * x) % p) * x - x + p * p) % p;
    count += roots[value];
    if (p <= 61) for (let y = 0; y < p; y++) if ((y * y) % p === value) points.push([x, y]);
  }
  return { count, points, shortfall: p - count };
}

const TAU_LIMIT = 200;
let differences: bigint[] | null = null;
let taus: bigint[] | null = null;

// τ(n) from q·∏(1 − qᵏ)²⁴, and τ(n) − σ₁₁(n), for n up to 200.
function ramanujan() {
  if (differences && taus) return { differences, taus };
  let series: bigint[] = new Array(TAU_LIMIT).fill(0n);
  series[0] = 1n;
  for (let k = 1; k < TAU_LIMIT; k++) {
    for (let times = 0; times < 24; times++) {
      for (let i = TAU_LIMIT - 1; i >= k; i--) series[i] -= series[i - k];
    }
  }
  taus = [0n, ...series];
  differences = [0n];
  for (let n = 1; n <= TAU_LIMIT; n++) {
    let sigma = 0n;
    for (let d = 1; d <= n; d++) if (n % d === 0) sigma += BigInt(d) ** 11n;
    differences[n] = taus[n] - sigma;
  }
  return { differences, taus };
}

export const tau = (n: number) => ramanujan().taus[n];

export function agreement(modulus: number) {
  const { differences } = ramanujan();
  const m = BigInt(modulus);
  const agrees: boolean[] = [false];
  let count = 0;
  for (let n = 1; n <= TAU_LIMIT; n++) {
    agrees[n] = differences[n] % m === 0n;
    if (agrees[n]) count++;
  }
  return { agrees, share: count / TAU_LIMIT };
}

export const TAU_COUNT = TAU_LIMIT;
