import { useMemo, useState } from "react";
import { Slider } from "./ui/slider";
import { N_MAX, sliver } from "./sliver-math";

const W = 720;
const PAD = 44;
const TOP_H = 230;
const LOW_H = 170;
const BASE = 24;

const sx = (n: number) => PAD + (n / N_MAX) * (W - PAD - 16);
const fixed = (v: number) => v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function path(ns: number[], values: number[], sy: (v: number) => number) {
  return ns.map((n, i) => `${i ? "L" : "M"}${sx(n).toFixed(1)},${sy(values[i]).toFixed(1)}`).join("");
}

export function Sliver() {
  const data = useMemo(() => sliver(), []);
  const [index, setIndex] = useState(data.n.length - 1);

  const top = Math.ceil(Math.max(...data.size) / 1000) * 1000;
  const high = Math.ceil(Math.max(...data.gap)) + 1;
  const syTop = (v: number) => TOP_H - BASE - (v / top) * (TOP_H - BASE - 14);
  const syLow = (v: number) => LOW_H - BASE - (v / high) * (LOW_H - BASE - 14);
  const zoom = Math.round(top / (TOP_H - BASE - 14) / (high / (LOW_H - BASE - 14)));
  const n = data.n[index];

  return (
    <div className="border border-border bg-card">
      <svg viewBox={`0 0 ${W} ${TOP_H}`} className="block w-full" role="img" aria-label="Size and forced part, both against n">
        {[0, top / 2, top].map((v) => (
          <g key={v}>
            <line x1={PAD} x2={W - 16} y1={syTop(v)} y2={syTop(v)} className="stroke-border" strokeDasharray={v ? "2 4" : undefined} />
            <text x={PAD - 8} y={syTop(v) + 4} textAnchor="end" className="fill-faint font-mono text-[11px]">
              {v.toLocaleString("en-US")}
            </text>
          </g>
        ))}
        <path d={path(data.n, data.forced, syTop)} fill="none" className="stroke-faint" strokeWidth={5} strokeLinecap="round" />
        <path d={path(data.n, data.size, syTop)} fill="none" className="stroke-foreground" strokeWidth={1.25} />
        <line x1={sx(n)} x2={sx(n)} y1={10} y2={TOP_H - BASE} className="stroke-soft" />
      </svg>

      <svg viewBox={`0 0 ${W} ${LOW_H}`} className="block w-full border-t border-border" role="img" aria-label="The gap between the two, magnified">
        {Array.from({ length: Math.floor(high / 2) + 1 }, (_, i) => i * 2).map((v) => (
          <g key={v}>
            <line x1={PAD} x2={W - 16} y1={syLow(v)} y2={syLow(v)} className="stroke-border" strokeDasharray={v ? "2 4" : undefined} />
            <text x={PAD - 8} y={syLow(v) + 4} textAnchor="end" className="fill-faint font-mono text-[11px]">
              {v}
            </text>
          </g>
        ))}
        <path d={path(data.n, data.gap, syLow)} fill="none" className="stroke-foreground" strokeWidth={1.25} strokeLinejoin="round" />
        <line x1={sx(n)} x2={sx(n)} y1={10} y2={LOW_H - BASE} className="stroke-soft" />
        {[1, 251, 501, 751, 1001].map((tick) => (
          <text key={tick} x={sx(tick)} y={LOW_H - 7} textAnchor={tick === 1001 ? "end" : tick === 1 ? "start" : "middle"} className="fill-faint font-mono text-[11px]">
            {tick}
          </text>
        ))}
        <text x={W - 30} y={22} textAnchor="end" className="fill-faint font-mono text-[11px]">
          the gap, magnified ×{zoom}
        </text>
      </svg>

      <div className="flex items-center gap-6 border-t border-border px-5 py-4">
        <span className="w-28 font-mono text-sm tabular-nums">n = {n}</span>
        <Slider min={0} max={data.n.length - 1} step={1} value={[index]} onValueChange={([i]) => setIndex(i)} className="flex-1" aria-label="n" />
      </div>

      <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1.5 border-t border-border px-5 py-4 font-mono text-sm">
        <dt className="flex items-center gap-3 text-faint">
          <svg width={30} height={8} aria-hidden className="shrink-0">
            <line x1={0} x2={30} y1={4} y2={4} className="stroke-foreground" strokeWidth={1.25} />
          </svg>
          size of the number
        </dt>
        <dd className="text-right tabular-nums">{fixed(data.size[index])}</dd>
        <dt className="flex items-center gap-3 text-faint">
          <svg width={30} height={8} aria-hidden className="shrink-0">
            <line x1={0} x2={30} y1={4} y2={4} className="stroke-faint" strokeWidth={5} />
          </svg>
          guaranteed by the forced primes
        </dt>
        <dd className="text-right tabular-nums">{fixed(data.forced[index])}</dd>
        <dt className="pl-[42px] text-faint">gap</dt>
        <dd className="text-right tabular-nums">{fixed(data.gap[index])}</dd>
      </dl>
    </div>
  );
}
