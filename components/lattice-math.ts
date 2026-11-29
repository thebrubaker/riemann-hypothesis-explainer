export type GridId = "square" | "hex";
export type Kind = "forced" | "free" | "own";

export const A_MAX = 241;
export const ROW_PRIMES = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];

const SQRT3_2 = Math.sqrt(3) / 2;

export const GRIDS: Record<
  GridId,
  {
    name: string;
    norm: (x: number, y: number) => number;
    place: (x: number, y: number) => [number, number];
    kind: (p: number) => Kind;
    sum: (x: number, y: number) => string;
    own: number[];
  }
> = {
  square: {
    name: "Square",
    norm: (x, y) => x * x + y * y,
    place: (x, y) => [x, y],
    kind: (p) => (p === 2 ? "own" : p % 4 === 3 ? "forced" : "free"),
    sum: (x, y) => `${x}² + ${y}²`,
    own: [2],
  },
  hex: {
    name: "Hexagonal",
    norm: (x, y) => x * x + x * y + y * y,
    place: (x, y) => [x + y / 2, y * SQRT3_2],
    kind: (p) => (p === 3 ? "own" : p % 3 === 2 ? "forced" : "free"),
    sum: (x, y) => `${x}² + ${x}·${y} + ${y}²`,
    own: [2, 3],
  },
};

export function hit(grid: GridId, p: number): [number, number] | null {
  const { norm } = GRIDS[grid];
  for (let x = 1; x * x <= p; x++) for (let y = 0; y <= x; y++) if (norm(x, y) === p) return [x, y];
  return null;
}

const BINOMIAL: bigint[][] = [];
function binomials(n: number) {
  for (let i = BINOMIAL.length; i <= n; i++) {
    const row = [1n];
    for (let k = 1; k <= i; k++) row[k] = (BINOMIAL[i - 1]?.[k - 1] ?? 0n) + (BINOMIAL[i - 1]?.[k] ?? 0n);
    BINOMIAL[i] = row;
  }
}

function productDerivative(f: bigint[], g: bigint[], n: number) {
  let sum = 0n;
  for (let i = 0; i <= n; i++) if (f[i] && g[n - i]) sum += BINOMIAL[n][i] * f[i] * g[n - i];
  return sum;
}

// t = −2℘/℘′ and w = −2/℘′ at 0. Square grid, y² = 4x³ − 4x: t′ = 1 + 2tw, w′ = 3t² − w².
// Hexagonal grid, y² = 4x³ − 4: t′ = 1 + 3w², w′ = 3t².
function derivatives(grid: GridId) {
  binomials(A_MAX);
  const t = [0n];
  const w = [0n];
  for (let n = 0; n < A_MAX; n++) {
    const one = n === 0 ? 1n : 0n;
    if (grid === "square") {
      t[n + 1] = one + 2n * productDerivative(t, w, n);
      w[n + 1] = 3n * productDerivative(t, t, n) - productDerivative(w, w, n);
    } else {
      t[n + 1] = one + 3n * productDerivative(w, w, n);
      w[n + 1] = 3n * productDerivative(t, t, n);
    }
  }
  return t;
}

function timesDivides(p: number, value: bigint) {
  const divisor = BigInt(p);
  let rest = value < 0n ? -value : value;
  let count = 0;
  while (rest % divisor === 0n) {
    rest /= divisor;
    count++;
  }
  return count;
}

function lnBig(value: bigint) {
  const digits = (value < 0n ? -value : value).toString();
  return Math.log(Number(digits.slice(0, 15))) + Math.max(0, digits.length - 15) * Math.LN10;
}

function primesBelow(limit: number) {
  const primes: number[] = [];
  for (let i = 2; i < limit; i++) if (primes.every((p) => i % p)) primes.push(i);
  return primes;
}

export const floorRate = (p: number, a: number) => Math.floor((a * p) / (p * p - 1));

export type Ladder = {
  steps: number[];
  first: bigint[];
  digits: number[];
  rows: { p: number; kind: Kind; counts: number[]; top: number }[];
  share: { forced: number; own: number }[];
  checked: number;
  below: number;
  exact: number;
};

const CACHE = new Map<GridId, Ladder>();

export function ladder(grid: GridId): Ladder {
  const cached = CACHE.get(grid);
  if (cached) return cached;

  const { kind, own } = GRIDS[grid];
  const values = derivatives(grid);
  const steps = values.map((v, a) => (v !== 0n ? a : -1)).filter((a) => a > 0);
  const primes = primesBelow(A_MAX + 20);
  const counts = new Map(primes.map((p) => [p, steps.map((a) => timesDivides(p, values[a]))]));

  let checked = 0;
  let below = 0;
  let exact = 0;
  const share = steps.map((a, i) => {
    const length = lnBig(values[a]);
    let forced = 0;
    let ownPart = 0;
    for (const p of primes) {
      const count = counts.get(p)![i];
      if (own.includes(p)) ownPart += count * Math.log(p);
      else if (kind(p) === "forced") {
        forced += count * Math.log(p);
        if (p <= a) {
          checked++;
          if (count < floorRate(p, a)) below++;
          if (count === floorRate(p, a)) exact++;
        }
      }
    }
    return length > 0 ? { forced: forced / length, own: ownPart / length } : { forced: 0, own: 0 };
  });

  const result: Ladder = {
    steps,
    first: steps.slice(0, 5).map((a) => values[a]),
    digits: steps.map((a) => (values[a] < 0n ? -values[a] : values[a]).toString().length),
    rows: ROW_PRIMES.map((p) => {
      const row = counts.get(p)!;
      return { p, kind: kind(p), counts: row, top: Math.max(1, ...row) };
    }),
    share,
    checked,
    below,
    exact,
  };
  CACHE.set(grid, result);
  return result;
}
