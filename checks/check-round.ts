import { rounding, ORDERS } from "../components/round-math.ts";
for (const o of ORDERS) { const t = performance.now(); const r = rounding(o); const at = (x: number) => { let i = 0; while (i + 1 < r.primes.length && r.primes[i + 1] <= x) i++; return (100 * r.share[i]).toFixed(2) + "%"; };
  console.log(o, "primes", r.primes.length, "v3", r.counts[0], "share to 31:", at(31), "to 101:", at(101), "to order:", at(o), "min count", Math.min(...r.counts), `${(performance.now() - t).toFixed(0)}ms`); }
