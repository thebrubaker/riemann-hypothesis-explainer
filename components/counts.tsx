import { useMemo, useState } from "react";
import { Slider } from "./ui/slider";
import { primesTo, solutions } from "./deep-math";

const SHOWN = primesTo(61).filter((p) => p > 2);
const ALL = primesTo(199).filter((p) => p > 2);
const VIEW = 260;
const W = 720;
const H = 120;

export function Counts() {
  const [at, setAt] = useState(SHOWN.indexOf(13));
  const p = SHOWN[at];
  const here = useMemo(() => solutions(p), [p]);
  const record = useMemo(() => ALL.map((q) => solutions(q).shortfall), []);
  const half = here.shortfall / 2;
  const other = Math.round(Math.sqrt(p - half * half));
  const cell = VIEW / p;
  const unit = VIEW / 2 / 8.4;
  const bar = (W - 32) / ALL.length;

  return (
    <div className="border border-border bg-card">
      <div className="grid md:grid-cols-2">
        <div className="border-b border-border p-5 md:border-b-0 md:border-r">
          <svg viewBox={`0 0 ${VIEW} ${VIEW}`} className="mx-auto block w-full max-w-[260px]" role="img" aria-label={`Solutions modulo ${p}`}>
            <rect width={VIEW} height={VIEW} fill="none" className="stroke-border" />
            {here.points.map(([x, y]) => (
              <circle key={`${x},${y}`} cx={(x + 0.5) * cell} cy={VIEW - (y + 0.5) * cell} r={Math.max(1.5, Math.min(4, cell * 0.3))} className="fill-foreground" />
            ))}
          </svg>
          <p className="mt-4 text-center font-mono text-sm text-soft">
            {here.count} solutions modulo {p}
          </p>
        </div>
        <div className="p-5">
          <svg viewBox={`${-VIEW / 2} ${-VIEW / 2} ${VIEW} ${VIEW}`} className="mx-auto block w-full max-w-[260px]" role="img" aria-label={`The square grid with a circle of radius √${p}`}>
            {Array.from({ length: 17 * 17 }, (_, k) => {
              const x = (k % 17) - 8;
              const y = Math.floor(k / 17) - 8;
              const on = x * x + y * y === p && Math.abs(x) === Math.abs(half) && here.shortfall !== 0;
              const chosen = on && x === half && y === other;
              const centre = x === 0 && y === 0;
              return <circle key={k} cx={x * unit} cy={-y * unit} r={chosen ? 4 : on || centre ? 2.5 : 1} className={chosen ? "fill-foreground" : on || centre ? "fill-soft" : "fill-faint"} />;
            })}
            <circle r={Math.sqrt(p) * unit} fill="none" className="stroke-soft" />
            {here.shortfall !== 0 && <line x1={0} y1={-other * unit} x2={half * unit} y2={-other * unit} className="stroke-foreground" strokeWidth={1.5} />}
          </svg>
          <p className="mt-4 text-center font-mono text-sm text-soft">
            {here.shortfall === 0 ? `the circle of radius √${p} misses the grid` : `${p} = ${half * half} + ${other * other}, across by ${half}`}
          </p>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full border-t border-border" role="img" aria-label="The shortfall at every prime up to 199">
        <line x1={16} x2={W - 16} y1={H / 2} y2={H / 2} className="stroke-border" />
        {ALL.map((q, i) => {
          const tall = (record[i] / 28) * (H / 2 - 12);
          return (
            <rect
              key={q}
              x={16 + i * bar + 1}
              y={tall >= 0 ? H / 2 - tall : H / 2}
              width={Math.max(1, bar - 2)}
              height={Math.max(record[i] === 0 ? 1 : 0, Math.abs(tall))}
              className={q === p ? "fill-foreground" : record[i] === 0 ? "fill-faint" : "fill-soft"}
            />
          );
        })}
        <text x={16} y={16} className="fill-faint font-mono text-[11px]">
          the shortfall at each prime from 3 to 199
        </text>
      </svg>

      <div className="flex items-center gap-6 border-t border-border px-5 py-4">
        <span className="w-28 font-mono text-sm tabular-nums">prime {p}</span>
        <Slider min={0} max={SHOWN.length - 1} step={1} value={[at]} onValueChange={([v]) => setAt(v)} className="flex-1" aria-label="prime" />
      </div>
      <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-border px-5 py-4 font-mono text-sm">
        <dt className="text-faint">shortfall: {p} minus the number of solutions</dt>
        <dd className="text-right tabular-nums">{here.shortfall}</dd>
        <dt className="text-faint">twice the grid point’s x-coordinate</dt>
        <dd className="text-right tabular-nums">{here.shortfall === 0 ? "no grid point" : 2 * half}</dd>
      </dl>
    </div>
  );
}
