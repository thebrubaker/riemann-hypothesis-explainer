export type C = [number, number];

const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const div = (a: C, b: C): C => {
  const d = b[0] * b[0] + b[1] * b[1];
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
};

const npow = (n: number, s: C): C => {
  const l = Math.log(n);
  const m = Math.exp(-s[0] * l);
  return [m * Math.cos(-s[1] * l), m * Math.sin(-s[1] * l)];
};

// B_{2k}/(2k)!
const B2K = [
  1 / 12,
  -1 / 720,
  1 / 30240,
  -1 / 1209600,
  1 / 47900160,
  -691 / 1307674368000,
  1 / 74724249600,
];

// Euler–Maclaurin approximation: accurate across the critical strip for |t| up to a few hundred.
export function zeta(s: C): C {
  const N = Math.max(12, Math.ceil(Math.abs(s[1]) / 3) + 12);
  let sum: C = [0, 0];
  for (let n = 1; n < N; n++) sum = add(sum, npow(n, s));
  const Ns = npow(N, s);
  sum = add(sum, div(mul([N, 0], Ns), [s[0] - 1, s[1]]));
  sum = add(sum, [Ns[0] / 2, Ns[1] / 2]);
  let term: C = div(Ns, [N, 0]);
  let poch: C = s;
  for (let k = 0; k < B2K.length; k++) {
    sum = add(sum, mul([B2K[k], 0], mul(poch, term)));
    poch = mul(poch, mul([s[0] + 2 * k + 1, s[1]], [s[0] + 2 * k + 2, s[1]]));
    term = div(term, [N * N, 0]);
  }
  return sum;
}

// Imaginary parts of the first 200 nontrivial zeros (all on Re s = 1/2, verified |ζ(1/2 + iγ)| < 2e-9).
export const ZEROS = [
  14.134725, 21.02204, 25.010858, 30.424876, 32.935062, 37.586178, 40.918719, 43.327073, 48.005151, 49.773832,
  52.970321, 56.446248, 59.347044, 60.831779, 65.112544, 67.079811, 69.546402, 72.067158, 75.704691, 77.14484,
  79.337375, 82.910381, 84.735493, 87.425275, 88.809111, 92.491899, 94.651344, 95.870634, 98.831194, 101.317851,
  103.725538, 105.446623, 107.168611, 111.029536, 111.874659, 114.320221, 116.22668, 118.790783, 121.370125, 122.946829,
  124.256819, 127.516684, 129.578704, 131.087689, 133.497737, 134.75651, 138.116042, 139.736209, 141.123707, 143.111846,
  146.000982, 147.422765, 150.05352, 150.925258, 153.024694, 156.112909, 157.597592, 158.849988, 161.188964, 163.03071,
  165.537069, 167.18444, 169.094515, 169.911976, 173.411537, 174.754192, 176.441434, 178.377408, 179.916484, 182.207078,
  184.874468, 185.598784, 187.228923, 189.416159, 192.026656, 193.079727, 195.265397, 196.876482, 198.01531, 201.264752,
  202.493595, 204.189672, 205.394697, 207.906259, 209.57651, 211.690863, 213.347919, 214.547045, 216.169539, 219.067596,
  220.714919, 221.430706, 224.007, 224.983325, 227.421444, 229.337413, 231.250189, 231.987235, 233.693404, 236.52423,
  237.76982, 239.555478, 241.049158, 242.823272, 244.070898, 247.13699, 248.10199, 249.57369, 251.014948, 253.069987,
  255.306256, 256.380714, 258.610439, 259.874407, 260.805085, 263.573894, 265.557852, 266.614974, 267.921915, 269.970449,
  271.494056, 273.459609, 275.587493, 276.45205, 278.250744, 279.229251, 282.465115, 283.211186, 284.835964, 286.667445,
  287.911921, 289.579855, 291.846291, 293.558434, 294.96537, 295.573255, 297.979277, 299.840326, 301.649325, 302.69675,
  304.864371, 305.728913, 307.219496, 310.109463, 311.165142, 312.427801, 313.985286, 315.475616, 317.734806, 318.853104,
  321.160134, 322.144559, 323.46697, 324.862866, 327.443901, 329.033072, 329.95324, 331.474468, 333.645379, 334.211355,
  336.84185, 338.339993, 339.858217, 341.042261, 342.054878, 344.661703, 346.347871, 347.272678, 349.316261, 350.408419,
  351.878649, 353.4889, 356.017575, 357.151302, 357.952685, 359.743755, 361.289362, 363.331331, 364.736024, 366.21271,
  367.993575, 368.968438, 370.050919, 373.061928, 373.864874, 375.825913, 376.324092, 378.43668, 379.872975, 381.484469,
  383.443529, 384.956117, 385.861301, 387.22289, 388.846128, 391.456084, 392.245083, 393.427744, 395.58287, 396.381854,
];

const isPrime = (n: number) => {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
};

export const PRIMES = Array.from({ length: 260 }, (_, i) => i).filter(isPrime);

// Chebyshev ψ(x): sum of log p over prime powers p^k <= x.
export function psi(x: number): number {
  let s = 0;
  for (const p of PRIMES) {
    if (p > x) break;
    let pk = p;
    while (pk <= x) {
      s += Math.log(p);
      pk *= p;
    }
  }
  return s;
}

// Riemann's explicit formula, truncated to the first k zero pairs.
export function psiFromZeros(x: number, k: number): number {
  let s = x - Math.log(2 * Math.PI) - 0.5 * Math.log(1 - 1 / (x * x));
  const lx = Math.log(x);
  const r = Math.sqrt(x);
  for (let i = 0; i < k; i++) {
    const g = ZEROS[i];
    const c = Math.cos(g * lx);
    const sn = Math.sin(g * lx);
    const d = 0.25 + g * g;
    s -= 2 * r * ((0.5 * c + g * sn) / d);
  }
  return s;
}

// Step 5 model (§10 of Rubinstein's outline, constants and powers of log omitted).
export const sharedError = (m: number) => 1 / m;
export const costPerLink = (m: number, x: number) => m / x;
export const chainBound = (m: number, x: number) => sharedError(m) + costPerLink(m, x);
export const bestChain = (x: number) => Math.sqrt(x);

export function centralBinomial(n: number): bigint {
  let c = 1n;
  for (let k = 1n; k <= BigInt(n); k++) c = (c * (BigInt(n) + k)) / k;
  return c;
}

export const primesBetween = (lo: number, hi: number) => PRIMES.filter((p) => p > lo && p <= hi);

// Exponent of p in (2n choose n), by Legendre's formula.
export function binomialExponent(n: number, p: number): number {
  let e = 0;
  for (let q = p; q <= 2 * n; q *= p) e += Math.floor((2 * n) / q) - 2 * Math.floor(n / q);
  return e;
}

export function lnBig(v: bigint): number {
  const digits = v.toString();
  const head = digits.slice(0, 15);
  return Math.log(Number(head)) + (digits.length - head.length) * Math.LN10;
}

const SIEVE_LIMIT = 1_000_000;
let sieved: { primes: number[]; lambda: Float64Array } | null = null;

function sieve() {
  if (sieved) return sieved;
  const composite = new Uint8Array(SIEVE_LIMIT + 1);
  const primes: number[] = [];
  const lambda = new Float64Array(SIEVE_LIMIT + 1);
  for (let i = 2; i <= SIEVE_LIMIT; i++) {
    if (composite[i]) continue;
    primes.push(i);
    for (let j = i * 2; j <= SIEVE_LIMIT; j += i) composite[j] = 1;
    for (let q = i; q <= SIEVE_LIMIT; q *= i) lambda[q] = Math.log(i);
  }
  sieved = { primes, lambda };
  return sieved;
}

export const primesUpTo = (limit: number) => sieve().primes.filter((p) => p <= limit);

// (ψ(x) - x) / √x at `count` points spaced evenly in log x.
export function normalizedPrimeError(from: number, to: number, count: number) {
  const { lambda } = sieve();
  const samples: { x: number; error: number }[] = [];
  let psiVal = 0;
  let n = 1;
  for (let i = 0; i < count; i++) {
    const x = from * (to / from) ** (i / (count - 1));
    while (n + 1 <= x) psiVal += lambda[++n];
    samples.push({ x, error: (psiVal - x) / Math.sqrt(x) });
  }
  return samples;
}

// Contribution of a pair of zeros at re ± i*height to (ψ(x) - x) / √x.
export function zeroWave(x: number, re: number, height: number) {
  const l = Math.log(x);
  return (-2 * x ** (re - 0.5) * (re * Math.cos(height * l) + height * Math.sin(height * l))) / (re * re + height * height);
}

// Primes d ≡ 9239 (mod 18480), the values permitted by the proof.
export const PROOF_D = [9239, 46199, 64679, 138599] as const;

function powerMod(base: number, exponent: number, modulus: number) {
  let result = 1;
  let b = base % modulus;
  for (let e = exponent; e > 0; e = Math.floor(e / 2)) {
    if (e % 2 === 1) result = (result * b) % modulus;
    b = (b * b) % modulus;
  }
  return result;
}

// +1 when p splits in Q(√-d), -1 when p stays prime (inert).
export const splits = (p: number, d: number) => (powerMod(p, (d - 1) / 2, d) === 1 ? 1 : -1);

export function primePowerJumps(d: number, limit: number) {
  const jumps: { n: number; plain: number; twisted: number }[] = [];
  for (const p of primesUpTo(limit)) {
    const chi = splits(p, d);
    for (let q = p, h = 1; q <= limit; q *= p, h++) {
      jumps.push({ n: q, plain: Math.log(p), twisted: Math.log(p) * (1 - chi ** h) });
    }
  }
  return jumps.sort((a, b) => a.n - b.n);
}

export type Vec = [number, number];
export const area = (a: Vec, b: Vec) => Math.abs(a[0] * b[1] - a[1] * b[0]);
export const hadamard = (a: Vec, b: Vec) => Math.hypot(a[0], a[1]) * Math.hypot(b[0], b[1]);

// Step 6 in the units of Step 5: measured relative to baseline h.
export const liftCeiling = (error: number, m: number) => 1 - m * error;
export const liftFloor = (m: number, x: number) => -(m * m) / x;
