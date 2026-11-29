import { everyDerivative, lnBig } from "./sliver-math";

export const SIZES = [5, 21, 41, 61, 81, 101, 141, 181, 221, 261, 301, 341, 381, 421, 461, 501];
const SIDE = 8;
const SMALL = 3000;

export type Weighed = {
  first: number;
  last: number;
  digits: number;
  numerator: number;
  forced: number;
  guaranteed: number;
  two: number;
  split: number;
  large: number;
  weights: number;
  h: number;
  ceiling: number;
};

let primes: number[] | null = null;
let orders: number[][] | null = null;
const cache = new Map<number, Weighed>();

function determinant(rows: bigint[][]) {
  const m = rows.map((row) => row.slice());
  let previous = 1n;
  let sign = 1n;
  for (let k = 0; k < SIDE - 1; k++) {
    if (m[k][k] === 0n) {
      const swap = m.findIndex((row, i) => i > k && row[k] !== 0n);
      if (swap < 0) return 0n;
      [m[k], m[swap]] = [m[swap], m[k]];
      sign = -sign;
    }
    for (let i = k + 1; i < SIDE; i++) {
      for (let j = k + 1; j < SIDE; j++) m[i][j] = (m[i][j] * m[k][k] - m[i][k] * m[k][j]) / previous;
    }
    previous = m[k][k];
  }
  return sign * m[SIDE - 1][SIDE - 1];
}

function everyOrder() {
  const result: number[][] = [];
  const build = (taken: number[], left: number[]) => {
    if (!left.length) result.push(taken);
    left.forEach((v, i) => build([...taken, v], [...left.slice(0, i), ...left.slice(i + 1)]));
  };
  build([], [0, 1, 2, 3, 4, 5, 6, 7]);
  return result;
}

// The 8 × 8 Gram determinant of appendix A.2: vectors from the Taylor series of sl and its derivatives,
// kept in degrees a, a + 4, …, a + 28, in the norm where zⁿ/n! has squared length 1/n!.
export function weigh(first: number): Weighed {
  const cached = cache.get(first);
  if (cached) return cached;
  orders ??= everyOrder();
  if (!primes) {
    primes = [];
    for (let i = 2; i < SMALL; i++) if (primes.every((p) => p * p > i || i % p)) primes.push(i);
  }
  const A = everyDerivative();
  const last = first + 4 * (2 * SIDE - 2);
  const lnFactorial = [0];
  for (let i = 1; i <= last; i++) lnFactorial[i] = lnFactorial[i - 1] + Math.log(i);

  const table = Array.from({ length: SIDE }, (_, i) => Array.from({ length: SIDE }, (_, j) => A[first + 4 * i + 4 * j]));
  let rest = determinant(table);
  if (rest < 0n) rest = -rest;
  const digits = rest.toString().length;
  const numerator = 2 * lnBig(rest);

  let weights = 0;
  for (let j = 0; j < SIDE; j++) weights += lnFactorial[first + 4 * j];

  let ceiling = 0;
  for (let i = 0; i < SIDE; i++) {
    const terms = Array.from({ length: SIDE }, (_, j) => 2 * lnBig(A[first + 4 * i + 4 * j]) - lnFactorial[first + 4 * j]);
    const top = Math.max(...terms);
    ceiling += top + Math.log(terms.reduce((sum, v) => sum + Math.exp(v - top), 0));
  }

  let forced = 0;
  let guaranteed = 0;
  let two = 0;
  let split = 0;
  for (const p of primes) {
    const divisor = BigInt(p);
    let count = 0;
    while (rest % divisor === 0n) {
      rest /= divisor;
      count++;
    }
    const weight = 2 * count * Math.log(p);
    if (p === 2) two = weight;
    else if (p % 4 === 3) forced += weight;
    else split += weight;
    if (p % 4 === 3 && p <= last) {
      const rate = (n: number) => Math.floor((n * p) / (p * p - 1));
      let least = Infinity;
      for (const order of orders) {
        let sum = 0;
        for (let j = 0; j < SIDE; j++) sum += rate(first + 4 * j + 4 * order[j]);
        if (sum < least) least = sum;
      }
      guaranteed += 2 * least * Math.log(p);
    }
  }

  const result = { first, last, digits, numerator, forced, guaranteed, two, split, large: 2 * lnBig(rest), weights, h: numerator - weights, ceiling };
  cache.set(first, result);
  return result;
}
