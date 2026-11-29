export const N_MAX = 1001;

export type Sliver = {
  n: number[];
  size: number[];
  forced: number[];
  gap: number[];
};

export function lnBig(value: bigint) {
  const digits = (value < 0n ? -value : value).toString();
  return Math.log(Number(digits.slice(0, 15))) + Math.max(0, digits.length - 15) * Math.LN10;
}

// A[n] is the n-th derivative at 0 of the lemniscate sine, from sl″ = −2 sl³.
export function lemniscateDerivatives(limit = N_MAX) {
  const A: bigint[] = [0n, 1n];
  const square: bigint[] = [];
  let binomial: bigint[] = [1n];
  for (let n = 0; n + 2 <= limit; n++) {
    if (n > 0) {
      const next = [1n];
      for (let k = 1; k <= n; k++) next[k] = binomial[k - 1] + (binomial[k] ?? 0n);
      binomial = next;
    }
    let sum = 0n;
    for (let i = 0; i <= n; i++) if (A[i] && A[n - i]) sum += binomial[i] * A[i] * A[n - i];
    square[n] = sum;
    let cube = 0n;
    for (let i = 0; i <= n; i++) if (square[i] && A[n - i]) cube += binomial[i] * square[i] * A[n - i];
    A[n + 2] = -2n * cube;
  }
  return A;
}

// Weight 2·log p at odd powers of primes p ≡ 3 (mod 4), log 2 at powers of 2.
function forcedWeights() {
  const weight = new Float64Array(N_MAX + 1);
  const composite = new Uint8Array(N_MAX + 1);
  for (let p = 2; p <= N_MAX; p++) {
    if (composite[p]) continue;
    for (let k = p * p; k <= N_MAX; k += p) composite[k] = 1;
    if (p === 2) for (let k = 2; k <= N_MAX; k *= 2) weight[k] = Math.LN2;
    else if (p % 4 === 3) for (let k = p; k <= N_MAX; k *= p * p) weight[k] = 2 * Math.log(p);
  }
  return weight;
}

let every: bigint[] | null = null;
export const everyDerivative = () => (every ??= lemniscateDerivatives(N_MAX));

let cached: Sliver | null = null;

export function sliver(): Sliver {
  if (cached) return cached;
  const A = everyDerivative();
  const weight = forcedWeights();
  const scale = 2 * Math.log(2 / Math.PI);
  const result: Sliver = { n: [], size: [], forced: [], gap: [] };
  let lnFactorial = 0;
  for (let n = 1; n <= N_MAX; n++) {
    lnFactorial += Math.log(n);
    if (n % 4 !== 1) continue;
    let forced = 0;
    for (let k = 2; k <= n; k++) if (weight[k]) forced += weight[k] * (n / k - 1);
    const size = 2 * lnBig(A[n]) - lnFactorial - n * scale;
    result.n.push(n);
    result.size.push(size);
    result.forced.push(forced);
    result.gap.push(size - forced);
  }
  cached = result;
  return result;
}
