import { useMemo, useState } from "react";
import { Slider } from "./ui/slider";
import { TAU_COUNT, agreement } from "./deep-math";

const W = 720;
const H = 170;
const PAD = 40;
const LAST = 1000;

export function Congruence() {
  const [modulus, setModulus] = useState(691);
  const spectrum = useMemo(() => Array.from({ length: LAST - 1 }, (_, i) => agreement(i + 2).share), []);
  const here = useMemo(() => agreement(modulus), [modulus]);
  const sx = (m: number) => PAD + ((m - 2) / (LAST - 2)) * (W - PAD - 16);
  const sy = (share: number) => H - 24 - share * (H - 44);
  const agreed = here.agrees.filter(Boolean).length;

  return (
    <div className="border border-border bg-card">
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label="How often the two lists agree, for each modulus up to 1000">
        {[0, 0.5, 1].map((v) => (
          <g key={v}>
            <line x1={PAD} x2={W - 16} y1={sy(v)} y2={sy(v)} className="stroke-border" strokeDasharray={v ? "2 4" : undefined} />
            <text x={PAD - 8} y={sy(v) + 4} textAnchor="end" className="fill-faint font-mono text-[11px]">
              {v * 100}%
            </text>
          </g>
        ))}
        {spectrum.map((share, i) => (
          <line key={i} x1={sx(i + 2)} x2={sx(i + 2)} y1={sy(0)} y2={sy(share)} className={i + 2 === modulus ? "stroke-foreground" : "stroke-faint"} strokeWidth={i + 2 === modulus ? 2 : 0.75} />
        ))}
        {[2, 250, 500, 750, 1000].map((tick) => (
          <text key={tick} x={sx(tick)} y={H - 6} textAnchor={tick === 2 ? "start" : tick === 1000 ? "end" : "middle"} className="fill-faint font-mono text-[11px]">
            {tick}
          </text>
        ))}
      </svg>
      <div className="grid grid-cols-[repeat(40,minmax(0,1fr))] gap-px border-t border-border px-5 py-4" role="img" aria-label={`Which of the first ${TAU_COUNT} entries agree modulo ${modulus}`}>
        {here.agrees.slice(1).map((ok, i) => (
          <span key={i} className={"aspect-square " + (ok ? "bg-foreground" : "bg-muted")} />
        ))}
      </div>
      <p className="px-5 pb-4 font-mono text-sm text-faint">dark squares: the two lists leave the same remainder at that entry</p>
      <div className="flex items-center gap-6 border-t border-border px-5 py-4">
        <span className="w-36 font-mono text-sm tabular-nums">modulus {modulus}</span>
        <Slider min={2} max={LAST} step={1} value={[modulus]} onValueChange={([v]) => setModulus(v)} className="flex-1" aria-label="modulus" />
      </div>
      <dl className="grid grid-cols-[1fr_auto] gap-x-6 border-t border-border px-5 py-4 font-mono text-sm">
        <dt className="text-faint">entries with the same remainder, of the first {TAU_COUNT}</dt>
        <dd className="text-right tabular-nums">{agreed}</dd>
      </dl>
    </div>
  );
}
