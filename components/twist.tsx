import { useMemo, useState } from "react";
import { FigureFrame, KeySwatch } from "./layout";
import { PROOF_D, primePowerJumps, primesUpTo, splits } from "./math";
import { ToggleGroup, ToggleGroupItem } from "./ui/toggle-group";

const LIMIT = 300;
const W = 640;
const PAD = 16;
const COMB_H = 88;
const H = 260;
const B = 26;

const sx = (x: number) => PAD + (x / LIMIT) * (W - PAD * 2);
const sy = (v: number) => H - B - (v / 320) * (H - B - 12);

function stairs(jumps: { n: number; size: number }[]) {
  let level = 0;
  let d = `M${sx(1).toFixed(1)},${sy(0).toFixed(1)}`;
  for (const jump of jumps) {
    if (jump.size === 0) continue;
    d += `H${sx(jump.n).toFixed(1)}`;
    level += jump.size;
    d += `V${sy(level).toFixed(1)}`;
  }
  return d + `H${sx(LIMIT).toFixed(1)}`;
}

export function Twist() {
  const [d, setD] = useState<number>(PROOF_D[0]);
  const primes = useMemo(() => primesUpTo(LIMIT), []);
  const jumps = useMemo(() => primePowerJumps(d, LIMIT), [d]);
  const plain = useMemo(() => stairs(jumps.map((j) => ({ n: j.n, size: j.plain }))), [jumps]);
  const twisted = useMemo(() => stairs(jumps.map((j) => ({ n: j.n, size: j.twisted }))), [jumps]);
  const inert = primes.filter((p) => splits(p, d) === -1);

  return (
    <FigureFrame
      visual={
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <svg viewBox={`0 0 ${W} ${COMB_H}`} className="block w-full">
            <text x={PAD} y={15} className="fill-data-1 text-[10px]">
              ↑ Stays prime in ℚ(√−d) — kept &amp; counted twice
            </text>
            <text x={PAD} y={COMB_H - 6} className="fill-faint text-[10px]">
              ↓ Splits into smaller factors — skipped
            </text>
            <line x1={PAD} x2={W - PAD} y1={COMB_H / 2} y2={COMB_H / 2} className="stroke-border" />
            {primes.map((p) =>
              splits(p, d) === -1 ? (
                <line
                  key={p}
                  x1={sx(p)}
                  x2={sx(p)}
                  y1={COMB_H / 2}
                  y2={22}
                  className="stroke-data-1"
                  strokeWidth={1.35}
                />
              ) : (
                <line
                  key={p}
                  x1={sx(p)}
                  x2={sx(p)}
                  y1={COMB_H / 2}
                  y2={COMB_H - 20}
                  className="stroke-faint"
                  strokeWidth={1}
                />
              ),
            )}
          </svg>
          <svg viewBox={`0 0 ${W} ${H}`} className="block w-full border-t border-border">
            <line x1={PAD} x2={W - PAD} y1={H - B} y2={H - B} className="stroke-border" />
            {[0, 100, 200, 300].map((x) => (
              <text
                key={x}
                x={sx(x)}
                y={H - 7}
                textAnchor={x === 0 ? "start" : x === 300 ? "end" : "middle"}
                className="fill-faint text-[11px] tabular-nums"
              >
                {x}
              </text>
            ))}
            <line x1={sx(0)} y1={sy(0)} x2={sx(LIMIT)} y2={sy(LIMIT)} className="stroke-border" strokeDasharray="3 4" />
            <path d={plain} fill="none" className="stroke-muted-foreground" strokeWidth={1.25} />
            <path d={twisted} fill="none" className="stroke-data-1" strokeWidth={1.75} />
          </svg>
        </div>
      }
      panel={
        <>
          <div className="space-y-2">
            <span className="block text-caption text-muted-foreground">Choose parameter d</span>
            <ToggleGroup
              type="single"
              value={String(d)}
              onValueChange={(v) => v && setD(Number(v))}
              className="grid w-full grid-cols-2 gap-1"
            >
              {PROOF_D.map((choice) => (
                <ToggleGroupItem key={choice} value={String(choice)} className="w-full tabular-nums">
                  {choice.toLocaleString("en-US")}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-2 border-t border-border pt-3 text-caption tabular-nums">
            <dt className="flex items-center gap-2 text-foreground">
              <KeySwatch className="stroke-data-1" width={1.75} />
              <span>Stay prime (×2)</span>
            </dt>
            <dd className="text-foreground">
              {inert.length} of {primes.length}
            </dd>
            <dt className="flex items-center gap-2 text-muted-foreground">
              <KeySwatch className="stroke-muted-foreground" width={1.25} />
              <span>All primes</span>
            </dt>
            <dd className="text-muted-foreground">{primes.length}</dd>
          </dl>

          <figcaption className="text-caption text-muted-foreground">
            Notice that roughly half of the primes stay prime. Double-counting that half traces the same straight trend
            line as all primes — giving the proof a fresh staircase it can bound directly.
          </figcaption>
        </>
      }
    />
  );
}
