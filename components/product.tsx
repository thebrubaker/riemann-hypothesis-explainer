import { useState } from "react";
import { Slider } from "./ui/slider";

const PRIMES = [2, 3, 5, 7, 11];
const W = 720;
const MID = W / 2;

export function Product() {
  const [powers, setPowers] = useState([3, -2, 1, 0, -1]);
  const top = PRIMES.reduce((n, p, i) => n * p ** Math.max(0, powers[i]), 1);
  const bottom = PRIMES.reduce((n, p, i) => n * p ** Math.max(0, -powers[i]), 1);
  const size = Math.log(top / bottom);
  const sizes = [
    { name: "ordinary", value: size, tone: "fill-foreground" },
    ...PRIMES.map((p, i) => ({ name: `at ${p}`, value: -powers[i] * Math.log(p), tone: i % 2 ? "fill-faint" : "fill-soft" })),
  ].filter((item) => Math.abs(item.value) > 1e-9);
  const longest = sizes.reduce((sum, item) => sum + Math.max(0, item.value), 0);
  const unit = Math.min(60, (MID - 24) / Math.max(longest, 0.5));
  let left = 0;
  let right = 0;

  return (
    <div className="border border-border bg-card">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-border px-5 py-4 font-mono">
        <span className="text-lg tabular-nums">
          {top.toLocaleString("en-US")} / {bottom.toLocaleString("en-US")}
        </span>
        <span className="text-sm text-faint tabular-nums">= {(top / bottom).toPrecision(4)}</span>
      </div>
      <svg viewBox={`0 0 ${W} 96`} className="block w-full" role="img" aria-label="The sizes that are below 1 stacked to the left, the sizes above 1 to the right">
        <text x={16} y={22} className="fill-faint font-mono text-[11px]">
          smaller than 1
        </text>
        <text x={W - 16} y={22} textAnchor="end" className="fill-faint font-mono text-[11px]">
          larger than 1
        </text>
        {sizes.map((item) => {
          const side = item.value < 0 ? -1 : 1;
          const start = side < 0 ? left : right;
          const end = start + Math.abs(item.value) * unit;
          if (side < 0) left = end;
          else right = end;
          return (
            <g key={item.name}>
              <rect x={side < 0 ? MID - end : MID + start} y={34} width={end - start} height={18} className={item.tone} />
              <rect x={side < 0 ? MID - end : MID + start} y={34} width={end - start} height={18} fill="none" className="stroke-card" />
              {end - start >= 30 && (
                <text x={MID + side * ((start + end) / 2)} y={72} textAnchor="middle" className="fill-faint font-mono text-[11px]">
                  {end - start >= 62 ? item.name : item.name.replace("at ", "")}
                </text>
              )}
            </g>
          );
        })}
        <line x1={MID} x2={MID} y1={28} y2={58} className="stroke-soft" />
      </svg>
      <div className="grid gap-x-10 gap-y-3 border-t border-border px-5 py-4 md:grid-cols-2">
        {PRIMES.map((p, i) => (
          <div key={p} className="grid grid-cols-[6.5rem_2rem_1fr] items-center gap-3 font-mono text-sm">
            <span className="text-faint">power of {p}</span>
            <span className="text-right tabular-nums">{powers[i] > 0 ? `+${powers[i]}` : powers[i] < 0 ? `−${-powers[i]}` : 0}</span>
            <Slider min={-4} max={4} step={1} value={[powers[i]]} onValueChange={([v]) => setPowers(powers.map((old, j) => (j === i ? v : old)))} aria-label={`power of ${p}`} />
          </div>
        ))}
      </div>
      <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-border px-5 py-4 font-mono text-sm">
        <dt className="text-faint">all the sizes, multiplied together</dt>
        <dd className="text-right tabular-nums">1</dd>
        <dt className="text-faint">smallest non-zero fraction with this denominator</dt>
        <dd className="text-right tabular-nums">1 / {bottom.toLocaleString("en-US")}</dd>
      </dl>
    </div>
  );
}
