import { everyDerivative } from "./sliver-math";

export const ORDERS = [201, 401, 601, 801, 1001];

export type Rounding = { order: number; primes: number[]; counts: number[]; share: number[] };

const cache = new Map<number, Rounding>();

// For each forced prime p ≤ order: how many times it divides the order-th lemniscate number, and the running
// share of the total, in logarithm, that one factor per prime would be.
export function rounding(order: number): Rounding {
  const cached = cache.get(order);
  if (cached) return cached;
  const value = everyDerivative()[order];
  const primes: number[] = [];
  const counts: number[] = [];
  const share: number[] = [];
  let whole = 0;
  let last = 0;
  for (let p = 3; p <= order; p += 4) {
    let prime = true;
    for (let q = 3; q * q <= p; q += 2) if (p % q === 0) prime = false;
    if (!prime) continue;
    const divisor = BigInt(p);
    let rest = value < 0n ? -value : value;
    let count = 0;
    while (rest % divisor === 0n) {
      rest /= divisor;
      count++;
    }
    whole += count * Math.log(p);
    last += Math.log(p);
    primes.push(p);
    counts.push(count);
    share.push(last / whole);
  }
  const result = { order, primes, counts, share };
  cache.set(order, result);
  return result;
}
