import { useMemo, useState } from "react";
import { Slider } from "./ui/slider";
import { ORDERS, rounding } from "./round-math";

const W = 720;
const H = 250;
const PAD = 44;
const BASE = 28;
const TOP = 30;
const FAR = Math.log(1001 / 3);

const sx = (p: number) => PAD + (Math.log(p / 3) / FAR) * (W - PAD - 20);
const sy = (share: number) => H - BASE - share * (H - BASE - TOP);
const percent = (v: number) => (v < 0.1 ? `${(v * 100).toFixed(1)}%` : `${Math.round(v * 100)}%`);

export function Round() {
  const [orderAt, setOrderAt] = useState(ORDERS.length - 1);
  const data = useMemo(() => rounding(ORDERS[orderAt]), [orderAt]);
  const [wanted, setWanted] = useState(101);

  let at = 0;
  while (at + 1 < data.primes.length && data.primes[at + 1] <= wanted) at++;
  const cutoff = data.primes[at];
  const line = data.primes.map((p, i) => `${i ? "L" : "M"}${sx(p).toFixed(1)},${sy(1 / data.counts[i]).toFixed(1)}`).join("");

  return (
    <div className="border border-border bg-card">
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label="For each forced prime, the share of its count that is the last factor">
        <rect x={PAD} y={TOP - 10} width={sx(cutoff) - PAD} height={H - BASE - TOP + 10} className="fill-muted" />
        {[0, 0.5, 1].map((v) => (
          <g key={v}>
            <line x1={PAD} x2={W - 20} y1={sy(v)} y2={sy(v)} className={v === 1 ? "stroke-soft" : "stroke-border"} strokeDasharray={v === 0 ? undefined : "2 4"} />
            <text x={PAD - 8} y={sy(v) + 4} textAnchor="end" className="fill-faint font-mono text-[11px]">
              {v * 100}%
            </text>
          </g>
        ))}
        <text x={W - 20} y={sy(1) - 8} textAnchor="end" className="fill-faint font-mono text-[11px]">
          Chebyshev’s number
        </text>
        <path d={line} fill="none" className="stroke-foreground" strokeWidth={1.25} strokeLinejoin="round" />
        {data.primes.map((p, i) => (
          <circle key={p} cx={sx(p)} cy={sy(1 / data.counts[i])} r={p === cutoff ? 3.5 : 1.75} className="fill-foreground" />
        ))}
        <line x1={sx(cutoff)} x2={sx(cutoff)} y1={TOP - 10} y2={H - BASE} className="stroke-soft" />
        <text x={PAD + 8} y={sy(1) + 18} className="fill-faint font-mono text-[11px]">
          across: forced prime p
        </text>
        {[3, 10, 30, 100, 300, 1000].map((tick) => (
          <text key={tick} x={sx(tick)} y={H - 9} textAnchor={tick === 3 ? "start" : tick === 1000 ? "end" : "middle"} className="fill-faint font-mono text-[11px]">
            {tick}
          </text>
        ))}
      </svg>

      <div className="grid gap-x-10 gap-y-4 border-t border-border px-5 py-4 md:grid-cols-2">
        <div className="grid grid-cols-[6.5rem_3.5rem_1fr] items-center gap-3 font-mono text-sm">
          <span className="text-faint">order</span>
          <span className="tabular-nums">{data.order}</span>
          <Slider min={0} max={ORDERS.length - 1} step={1} value={[orderAt]} onValueChange={([v]) => setOrderAt(v)} aria-label="order" />
        </div>
        <div className="grid grid-cols-[6.5rem_3.5rem_1fr] items-center gap-3 font-mono text-sm">
          <span className="text-faint">primes up to</span>
          <span className="tabular-nums">{cutoff}</span>
          <Slider min={0} max={data.primes.length - 1} step={1} value={[at]} onValueChange={([v]) => setWanted(data.primes[v])} aria-label="primes up to" />
        </div>
      </div>

      <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-border px-5 py-4 font-mono text-sm">
        <dt className="text-faint">
          {cutoff} divides the number
        </dt>
        <dd className="text-right tabular-nums">
          {data.counts[at]} {data.counts[at] === 1 ? "time" : "times"}
        </dd>
        <dt className="text-faint">one-factor rounding share</dt>
        <dd className="text-right tabular-nums">{percent(1 / data.counts[at])}</dd>
        <dt className="border-t border-border pt-1 text-faint">combined rounding share, forced primes up to {cutoff}</dt>
        <dd className="border-t border-border pt-1 text-right tabular-nums">{percent(data.share[at])}</dd>
      </dl>
    </div>
  );
}
