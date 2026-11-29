import { useId, useMemo, useState } from "react";
import { Slider } from "./ui/slider";
import { CURVE, LOOP, growthEstimates, primeEstimates, walk } from "./length-math";

const W = 720;
const H = 210;
const PAD = 52;
const BASE = 26;
const LOW = 2.5;
const HIGH = 2.75;

const sx = (limit: number) => PAD + ((Math.log10(limit) - 1) / 6) * (W - PAD - 16);
const sy = (loop: number) => H - BASE - ((loop - LOW) / (HIGH - LOW)) * (H - BASE - 12);

function Digits({ value }: { value: number }) {
  const text = value.toFixed(6);
  const truth = LOOP.toFixed(6);
  let same = 0;
  while (same < text.length && text[same] === truth[same]) same++;
  return (
    <span className="font-mono tabular-nums">
      {text.slice(0, same)}
      <span className="text-faint">{text.slice(same)}</span>
    </span>
  );
}

function Curve({ distance }: { distance: number }) {
  const here = walk(distance);
  const point = (p: { x: number; y: number }) => `${(p.x * 120).toFixed(1)},${(-p.y * 120).toFixed(1)}`;
  const whole = CURVE.map(point).join(" ");
  const walked = [...CURVE.slice(0, here.index).map(point), point(here)].join(" ");
  return (
    <svg viewBox="-140 -62 280 124" className="block w-full" role="img" aria-label="A figure-eight curve with the distance walked along it">
      <polyline points={whole} fill="none" className="stroke-faint" />
      <polyline points={walked} fill="none" className="stroke-foreground" strokeWidth={2} strokeLinejoin="round" />
      <line x1={0} y1={0} x2={here.x * 120} y2={-here.y * 120} className="stroke-soft" strokeDasharray="2 3" />
      <circle r={2.5} className="fill-soft" />
      <circle cx={here.x * 120} cy={-here.y * 120} r={4} className="fill-foreground" />
    </svg>
  );
}

export function Length() {
  const clip = useId();
  const growth = useMemo(() => growthEstimates(), []);
  const primes = useMemo(() => primeEstimates(), []);
  const [walked, setWalked] = useState(50);
  const [growthAt, setGrowthAt] = useState(2);
  const [primesAt, setPrimesAt] = useState(primes.limit.length - 1);

  const distance = (walked / 200) * 2 * LOOP;
  const here = walk(distance);
  const line = primes.limit.map((limit, i) => `${i ? "L" : "M"}${sx(limit).toFixed(1)},${sy(primes.loop[i]).toFixed(1)}`).join("");

  return (
    <div className="border border-border bg-card">
      <div className="grid md:grid-cols-[300px_1fr]">
        <div className="border-b border-border p-5 md:border-b-0 md:border-r">
          <Curve distance={distance} />
          <Slider min={0} max={200} step={1} value={[walked]} onValueChange={([v]) => setWalked(v)} className="mt-4" aria-label="distance walked" />
          <dl className="mt-4 grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 font-mono text-sm">
            <dt className="text-faint">distance along curve</dt>
            <dd className="text-right tabular-nums">{distance.toFixed(3)}</dd>
            <dt className="text-faint">distance from centre</dt>
            <dd className="text-right tabular-nums">{Math.hypot(here.x, here.y).toFixed(3)}</dd>
          </dl>
        </div>

        <div className="divide-y divide-border">
          <div className="grid grid-cols-[1fr_auto] items-center gap-x-6 px-5 py-4">
            <span className="text-sm text-soft">Along the curve, one loop</span>
            <Digits value={LOOP} />
          </div>
          <div className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 px-5 py-4">
            <span className="text-sm text-soft">From derivatives up to order {growth[growthAt].order}</span>
            <Digits value={growth[growthAt].loop} />
            <Slider min={0} max={growth.length - 1} step={1} value={[growthAt]} onValueChange={([v]) => setGrowthAt(v)} className="col-span-2" aria-label="derivatives used" />
          </div>
          <div className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 px-5 py-4">
            <span className="text-sm text-soft">From forced primes up to {primes.limit[primesAt].toLocaleString("en-US")}</span>
            <Digits value={primes.loop[primesAt]} />
            <Slider min={0} max={primes.limit.length - 1} step={1} value={[primesAt]} onValueChange={([v]) => setPrimesAt(v)} className="col-span-2" aria-label="primes counted up to" />
          </div>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full border-t border-border" role="img" aria-label="The estimate from the primes as the count goes further">
        <defs>
          <clipPath id={clip}>
            <rect x={PAD} y={6} width={W - PAD - 16} height={H - BASE - 6} />
          </clipPath>
        </defs>
        {[2.55, 2.65, 2.75].map((v) => (
          <g key={v}>
            <line x1={PAD} x2={W - 16} y1={sy(v)} y2={sy(v)} className="stroke-border" strokeDasharray="2 4" />
            <text x={PAD - 8} y={sy(v) + 4} textAnchor="end" className="fill-faint font-mono text-[11px]">
              {v.toFixed(2)}
            </text>
          </g>
        ))}
        <line x1={PAD} x2={W - 16} y1={sy(LOOP)} y2={sy(LOOP)} className="stroke-soft" />
        <text x={PAD - 8} y={sy(LOOP) + 4} textAnchor="end" className="fill-soft font-mono text-[11px]">
          {LOOP.toFixed(3)}
        </text>
        <text x={W - 30} y={20} textAnchor="end" className="fill-faint font-mono text-[11px]">
          estimate from forced primes up to x
        </text>
        <path d={line} fill="none" clipPath={`url(#${clip})`} className="stroke-foreground" strokeWidth={1.25} strokeLinejoin="round" />
        <line x1={sx(primes.limit[primesAt])} x2={sx(primes.limit[primesAt])} y1={6} y2={H - BASE} className="stroke-soft" />
        {[1, 2, 3, 4, 5, 6, 7].map((e) => (
          <text key={e} x={sx(10 ** e)} y={H - 8} textAnchor={e === 7 ? "end" : e === 1 ? "start" : "middle"} className="fill-faint font-mono text-[11px]">
            10
            <tspan dy={-5} className="text-[9px]">
              {e}
            </tspan>
          </text>
        ))}
      </svg>
    </div>
  );
}
