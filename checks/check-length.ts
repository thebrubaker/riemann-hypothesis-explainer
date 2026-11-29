import { LOOP, growthEstimates, primeEstimates, walk } from "../components/length-math.ts";
console.log("loop", LOOP.toFixed(8)); console.log(growthEstimates().map(g => `${g.order}:${g.loop.toFixed(8)}`).join(" "));
const t = performance.now(); const p = primeEstimates(); console.log("primes ms", (performance.now() - t).toFixed(0), "points", p.limit.length);
for (const y of [10, 100, 1000, 10000, 100000, 1000000, 10000000]) { const i = p.limit.indexOf(y); console.log(y, p.loop[i]?.toFixed(6)); }
console.log("min/max", Math.min(...p.loop).toFixed(4), Math.max(...p.loop).toFixed(4));
const w = walk(LOOP / 2); console.log("walk half loop", Math.hypot(w.x, w.y).toFixed(5), "walk full loop", Math.hypot(walk(LOOP).x, walk(LOOP).y).toFixed(5));
