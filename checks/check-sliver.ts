import { sliver } from "../components/sliver-math.ts";
const t = performance.now(); const s = sliver(); console.log("ms", (performance.now() - t).toFixed(0), "points", s.n.length);
const scale = 2 * Math.log(2 / Math.PI);
for (const n of [101, 201, 501, 1001]) { const i = s.n.indexOf(n); console.log(n, "size(raw)", (s.size[i] + n * scale).toFixed(2), "forced", s.forced[i].toFixed(2), "scale", (n * scale).toFixed(2), "gap", s.gap[i].toFixed(2)); }
console.log("gap min/max", Math.min(...s.gap).toFixed(2), Math.max(...s.gap).toFixed(2), "first", s.gap.slice(0, 6).map(v => v.toFixed(2)).join(" "));
