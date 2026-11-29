import { useMemo, useState } from "react";
import { Slider } from "./ui/slider";

const RADII = [325, 1105, 5525, 27625];
const VIEW = 280;
const W = 720;

function onCircle(square: number) {
  const points: [number, number][] = [];
  for (let x = 1; x * x < square; x++) {
    const y = Math.round(Math.sqrt(square - x * x));
    if (y >= 1 && x * x + y * y === square) points.push([x, y]);
  }
  return points;
}

export function Behrend() {
  const [radiusAt, setRadiusAt] = useState(1);
  const [pairAt, setPairAt] = useState(15);
  const square = RADII[radiusAt];
  const points = useMemo(() => onCircle(square), [square]);
  const side = Math.floor(Math.sqrt(square)) + 1;
  const base = 2 * side;
  const number = ([x, y]: [number, number]) => x + base * y;
  const numbers = points.map(number);

  const pairs: [number, number][] = [];
  for (let i = 0; i < points.length; i++) for (let j = 0; j < points.length; j++) if (i !== j) pairs.push([i, j]);
  pairs.sort((u, v) => Math.abs(u[0] - u[1]) - Math.abs(v[0] - v[1]) || u[0] - v[0] || u[1] - v[1]);
  const [from, to] = pairs[Math.min(pairAt, pairs.length - 1)];
  const next: [number, number] = [2 * points[to][0] - points[from][0], 2 * points[to][1] - points[from][1]];
  const scale = (VIEW - 30) / (side * 1.45);
  const px = (x: number) => 14 + x * scale;
  const py = (y: number) => VIEW - 14 - y * scale;
  const far = base * side * 1.45;
  const nx = (n: number) => 16 + (Math.max(0, Math.min(far, n)) / far) * (W - 32);
  const progressions = numbers.filter((a, i) => numbers.some((b, j) => i !== j && numbers.includes(2 * b - a))).length;

  return (
    <div className="border border-border bg-card">
      <div className="grid md:grid-cols-[300px_1fr]">
        <div className="border-b border-border p-5 md:border-b-0 md:border-r">
          <svg viewBox={`0 0 ${VIEW} ${VIEW}`} className="mx-auto block w-full max-w-[280px]" role="img" aria-label="Grid points on a quarter circle, with one step continued past the circle">
            <path d={`M${px(Math.sqrt(square))},${py(0)} A${Math.sqrt(square) * scale},${Math.sqrt(square) * scale} 0 0 0 ${px(0)},${py(Math.sqrt(square))}`} fill="none" className="stroke-faint" />
            <line x1={px(0)} y1={py(0)} x2={px(side * 1.4)} y2={py(0)} className="stroke-border" />
            <line x1={px(0)} y1={py(0)} x2={px(0)} y2={py(side * 1.4)} className="stroke-border" />
            <line x1={px(points[from][0])} y1={py(points[from][1])} x2={px(next[0])} y2={py(next[1])} className="stroke-soft" strokeDasharray="3 3" />
            {points.map(([x, y], i) => (
              <circle key={i} cx={px(x)} cy={py(y)} r={i === from || i === to ? 4 : 2.5} className={i === from || i === to ? "fill-foreground" : "fill-soft"} />
            ))}
            <circle cx={px(next[0])} cy={py(next[1])} r={4} fill="none" className="stroke-foreground" strokeWidth={1.5} />
          </svg>
          <p className="mt-4 text-center font-mono text-sm text-soft">
            ({points[from].join(", ")}) → ({points[to].join(", ")}) → ({next.join(", ")})
          </p>
        </div>
        <div className="flex flex-col justify-center gap-5 p-5">
          <svg viewBox={`0 0 ${W} 64`} className="block w-full" role="img" aria-label="The same points written as whole numbers on a line">
            <line x1={16} x2={W - 16} y1={40} y2={40} className="stroke-border" />
            {numbers.map((n, i) => (
              <line key={i} x1={nx(n)} x2={nx(n)} y1={i === from || i === to ? 14 : 24} y2={40} className={i === from || i === to ? "stroke-foreground" : "stroke-soft"} strokeWidth={i === from || i === to ? 2 : 1} />
            ))}
            <line x1={nx(number(next))} x2={nx(number(next))} y1={14} y2={40} className="stroke-foreground" strokeDasharray="2 3" />
          </svg>
          <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 font-mono text-sm">
            <dt className="text-faint">the two numbers picked</dt>
            <dd className="text-right tabular-nums">
              {numbers[from].toLocaleString("en-US")}, {numbers[to].toLocaleString("en-US")}
            </dd>
            <dt className="text-faint">the next number at the same spacing</dt>
            <dd className="text-right tabular-nums">{number(next).toLocaleString("en-US")}</dd>
            <dt className="text-faint">is it in the set?</dt>
            <dd className="text-right">{numbers.includes(number(next)) ? "yes" : "no"}</dd>
            <dt className="border-t border-border pt-1 text-faint">numbers in the set that start an evenly spaced three</dt>
            <dd className="border-t border-border pt-1 text-right tabular-nums">
              {progressions} of {numbers.length}
            </dd>
          </dl>
        </div>
      </div>
      <div className="grid gap-x-10 gap-y-4 border-t border-border px-5 py-4 md:grid-cols-2">
        <div className="grid grid-cols-[7.5rem_3.5rem_1fr] items-center gap-3 font-mono text-sm">
          <span className="text-faint">radius squared</span>
          <span className="tabular-nums">{square.toLocaleString("en-US")}</span>
          <Slider min={0} max={RADII.length - 1} step={1} value={[radiusAt]} onValueChange={([v]) => setRadiusAt(v)} aria-label="radius squared" />
        </div>
        <div className="grid grid-cols-[7.5rem_3.5rem_1fr] items-center gap-3 font-mono text-sm">
          <span className="text-faint">pair of points</span>
          <span className="tabular-nums">{Math.min(pairAt, pairs.length - 1) + 1}</span>
          <Slider min={0} max={pairs.length - 1} step={1} value={[Math.min(pairAt, pairs.length - 1)]} onValueChange={([v]) => setPairAt(v)} aria-label="pair of points" />
        </div>
      </div>
    </div>
  );
}
