import { useId, useMemo, useState } from "react";
import { Slider } from "./ui/slider";
import { SIZES, weigh } from "./det-math";

const W = 720;
const H = 196;
const PAD = 16;

const fixed = (v: number) => v.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const percent = (v: number) => `${Math.round(v * 100)}%`;

export function DetWeigh() {
  const hatch = useId();
  const [at, setAt] = useState(SIZES.indexOf(101));
  const d = useMemo(() => weigh(SIZES[at]), [at]);

  const x = (v: number) => PAD + (v / d.numerator) * (W - PAD * 2);
  const parts = [
    { name: "forced primes", value: d.forced, tone: "fill-foreground", swatch: "bg-foreground" },
    { name: "the prime 2", value: d.two, tone: "fill-soft", swatch: "bg-soft" },
    { name: "other primes < 3,000", value: d.split, tone: "fill-faint", swatch: "bg-faint" },
    { name: "primes ≥ 3,000", value: d.large, tone: "fill-muted", swatch: "border border-border bg-muted" },
  ];
  let start = 0;

  return (
    <div className="border border-border bg-card">
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label="The determinant's size, split by prime, then divided by the weights">
        <defs>
          <pattern id={hatch} width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1={0} x2={0} y1={0} y2={6} className="stroke-faint" strokeWidth={1.5} />
          </pattern>
        </defs>
        <text x={PAD} y={22} className="fill-faint font-mono text-[11px]">
          squared determinant, by prime factors
        </text>
        {parts.map((part) => {
          const from = start;
          start += part.value;
          return <rect key={part.name} x={x(from)} y={30} width={Math.max(0, x(start) - x(from))} height={16} className={part.tone} />;
        })}
        <rect x={PAD} y={30} width={W - PAD * 2} height={16} fill="none" className="stroke-border" />

        <text x={W - PAD} y={80} textAnchor="end" className="fill-faint font-mono text-[11px]">
          removed by factorial weights
        </text>
        <rect x={x(d.h)} y={88} width={x(d.numerator) - x(d.h)} height={16} fill={`url(#${hatch})`} />

        <text x={PAD} y={138} className="fill-faint font-mono text-[11px]">
          remaining: H
        </text>
        <rect x={PAD} y={146} width={x(d.h) - PAD} height={16} className="fill-foreground" />
        <line x1={x(d.ceiling)} x2={x(d.ceiling)} y1={140} y2={168} className="stroke-soft" />
        <text x={x(d.ceiling) + 6} y={184} className="fill-faint font-mono text-[11px]">
          ceiling
        </text>
        <line x1={x(d.forced)} x2={x(d.forced)} y1={26} y2={168} className="stroke-soft" strokeDasharray="2 3" />
        <text x={x(d.forced) - 6} y={66} textAnchor="end" className="fill-faint font-mono text-[11px]">
          forced primes
        </text>
      </svg>

      <div className="flex items-center gap-6 border-t border-border px-5 py-4">
        <span className="w-52 font-mono text-sm tabular-nums">
          orders {d.first} to {d.last}
        </span>
        <Slider min={0} max={SIZES.length - 1} step={1} value={[at]} onValueChange={([v]) => setAt(v)} className="flex-1" aria-label="orders used" />
      </div>

      <div className="grid gap-x-10 gap-y-4 border-t border-border px-5 py-4 md:grid-cols-2">
        <dl className="grid grid-cols-[1fr_auto_auto] content-start gap-x-4 gap-y-1 font-mono text-sm">
          {parts.map((part) => (
            <div key={part.name} className="contents">
              <dt className="flex items-center gap-2 text-faint">
                <span aria-hidden className={"size-2 shrink-0 " + part.swatch} />
                {part.name}
              </dt>
              <dd className="text-right tabular-nums">{fixed(part.value)}</dd>
              <dd className="text-right tabular-nums text-faint">{percent(part.value / d.numerator)}</dd>
            </div>
          ))}
        </dl>
        <dl className="grid grid-cols-[1fr_auto] content-start gap-x-4 gap-y-1 font-mono text-sm">
          <dt className="text-faint">squared determinant</dt>
          <dd className="text-right tabular-nums">{fixed(d.numerator)}</dd>
          <dt className="text-faint">factorial weights</dt>
          <dd className="text-right tabular-nums">−{fixed(d.weights)}</dd>
          <dt className="border-t border-border pt-1 text-faint">H</dt>
          <dd className="border-t border-border pt-1 text-right tabular-nums">{fixed(d.h)}</dd>
          <dt className="text-faint">ceiling for H</dt>
          <dd className="text-right tabular-nums">{fixed(d.ceiling)}</dd>
          <dt className="text-faint">forced primes (guaranteed)</dt>
          <dd className="text-right tabular-nums">{fixed(d.guaranteed)}</dd>
        </dl>
      </div>
    </div>
  );
}
