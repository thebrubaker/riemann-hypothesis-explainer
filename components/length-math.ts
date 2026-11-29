import { lemniscateDerivatives, lnBig } from "./sliver-math";

const CURVE_STEPS = 720;
const PRIME_LIMIT = 10_000_000;
const PER_DECADE = 40;

// The lemniscate r² = cos 2θ, walked from its centre. Arc length element is dτ / √(1 + cos² τ).
export const CURVE = (() => {
  const points: { s: number; x: number; y: number }[] = [];
  let s = 0;
  for (let i = 0; i <= CURVE_STEPS; i++) {
    const tau = (i / CURVE_STEPS) * 2 * Math.PI;
    if (i > 0) {
      const mid = ((i - 0.5) / CURVE_STEPS) * 2 * Math.PI;
      s += ((2 * Math.PI) / CURVE_STEPS) / Math.sqrt(1 + Math.cos(mid) ** 2);
    }
    const t = Math.PI / 2 - tau;
    const scale = 1 / (1 + Math.sin(t) ** 2);
    points.push({ s, x: Math.cos(t) * scale, y: Math.sin(t) * Math.cos(t) * scale });
  }
  return points;
})();

export const LOOP = CURVE[CURVE_STEPS].s / 2;

export function walk(distance: number) {
  let i = 1;
  while (i < CURVE_STEPS && CURVE[i].s < distance) i++;
  const a = CURVE[i - 1];
  const b = CURVE[i];
  const f = b.s > a.s ? Math.min(1, Math.max(0, (distance - a.s) / (b.s - a.s))) : 0;
  return { index: i, x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
}

// |Aₙ|/n! shrinks by a factor R⁴ every four orders, where R = loop / √2 is the nearest blow-up point.
export function growthEstimates() {
  const A = lemniscateDerivatives(49);
  const lnFactorial = [0];
  for (let i = 1; i <= 49; i++) lnFactorial[i] = lnFactorial[i - 1] + Math.log(i);
  const term = (n: number) => lnBig(A[n]) - lnFactorial[n];
  const result: { order: number; loop: number }[] = [];
  for (let n = 1; n <= 41; n += 4) result.push({ order: n + 4, loop: Math.SQRT2 * Math.exp((term(n) - term(n + 4)) / 4) });
  return result;
}

// c(y) = Σ λ(k)/k − log y over k ≤ y tends to log(π² / 2·loop²), so loop ≈ π / √(2·e^c).
export function primeEstimates() {
  const composite = new Uint8Array(PRIME_LIMIT + 1);
  const powers: [number, number][] = [];
  for (let k = 2; k <= PRIME_LIMIT; k *= 2) powers.push([k, Math.LN2 / k]);
  const marks: number[] = [];
  for (let i = PER_DECADE; i <= 7 * PER_DECADE; i++) marks.push(Math.round(10 ** (i / PER_DECADE)));

  const limit: number[] = [];
  const loop: number[] = [];
  let sum = 0;
  let nextPower = 0;
  let nextMark = 0;
  let sorted = false;
  for (let n = 2; n <= PRIME_LIMIT; n++) {
    if (!composite[n]) {
      if (n <= 3162) for (let k = n * n; k <= PRIME_LIMIT; k += n) composite[k] = 1;
      if (n % 4 === 3) {
        sum += (2 * Math.log(n)) / n;
        for (let k = n * n * n; k <= PRIME_LIMIT; k *= n * n) {
          powers.push([k, (2 * Math.log(n)) / k]);
          sorted = false;
        }
      }
    }
    if (!sorted) {
      const rest = powers.slice(nextPower).sort((a, b) => a[0] - b[0]);
      powers.length = nextPower;
      powers.push(...rest);
      sorted = true;
    }
    while (nextPower < powers.length && powers[nextPower][0] === n) sum += powers[nextPower++][1];
    while (nextMark < marks.length && marks[nextMark] === n) {
      limit.push(n);
      loop.push(Math.PI / Math.sqrt(2 * Math.exp(sum - Math.log(n))));
      nextMark++;
    }
  }
  return { limit, loop };
}
