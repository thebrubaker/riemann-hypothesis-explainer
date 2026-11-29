import { useState } from "react";
import { FigureFrame, whole } from "./layout";
import { chainBound, liftCeiling, liftFloor } from "./math";
import { Button } from "./ui/button";
import { DialSlider } from "./ui/dial";

const W = 640;
const H = 310;
const L = 66;
const R = 16;
const T = 22;
const B = 32;
const X = 10_000;
const ERROR_MAX = 0.06;
const Y_TOP = 1.6;
const Y_BOTTOM = -4.6;

const sx = (error: number) => L + (error / ERROR_MAX) * (W - L - R);
const sy = (v: number) => T + ((Y_TOP - v) / (Y_TOP - Y_BOTTOM)) * (H - T - B);

export function Squeeze() {
  const [mExp, setMExp] = useState(2);
  const m = 10 ** mExp;
  const floor = liftFloor(m, X);
  const allowed = chainBound(m, X);
  const atOptimal = Math.abs(mExp - 2) < 0.025;

  return (
    <FigureFrame
      visual={
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <svg viewBox={`0 0 ${W} ${H}`} className="block w-full">
            <defs>
              <clipPath id="squeeze-clip">
                <rect x={L} y={T} width={W - L - R} height={H - T - B} />
              </clipPath>
            </defs>

            <polygon
              points={`${sx(0)},${sy(liftCeiling(0, m))} ${sx(allowed)},${sy(floor)} ${sx(0)},${sy(floor)}`}
              className="fill-data-1/12"
            />

            <line x1={L} x2={W - R} y1={sy(0)} y2={sy(0)} className="stroke-faint" strokeDasharray="2 4" />
            <text x={L - 8} y={sy(0) + 4} textAnchor="end" className="fill-muted-foreground text-[11px]">
              baseline h
            </text>

            <line x1={L} x2={L} y1={T} y2={H - B} className="stroke-border" />
            <line x1={L} x2={W - R} y1={H - B} y2={H - B} className="stroke-border" />

            {[0, 0.02, 0.04].map((v) => (
              <text
                key={v}
                x={sx(v)}
                y={H - 10}
                textAnchor={v === 0 ? "start" : "middle"}
                className="fill-faint text-[11px] tabular-nums"
              >
                {v}
              </text>
            ))}
            <text x={W - R} y={H - 10} textAnchor="end" className="fill-muted-foreground text-[11px]">
              prime-count error
            </text>

            <g clipPath="url(#squeeze-clip)">
              <line
                x1={sx(0)}
                y1={sy(floor)}
                x2={W - R}
                y2={sy(floor)}
                className="stroke-data-4"
                strokeWidth={1.4}
                strokeDasharray="5 4"
              />
              <line
                x1={sx(allowed)}
                y1={sy(floor)}
                x2={sx(ERROR_MAX)}
                y2={sy(liftCeiling(ERROR_MAX, m))}
                className="stroke-faint"
                strokeWidth={1.25}
                strokeDasharray="2 4"
              />
              <line
                x1={sx(0)}
                y1={sy(liftCeiling(0, m))}
                x2={sx(allowed)}
                y2={sy(floor)}
                className="stroke-data-1"
                strokeWidth={2}
              />
            </g>

            <text x={sx(0) + 10} y={sy(liftCeiling(0, m)) - 8} className="fill-data-1 text-[11px]">
              Ceiling · Theorems A &amp; B
            </text>
            <text x={W - R - 8} y={sy(floor) - 8} textAnchor="end" className="fill-data-4 text-[11px]">
              Floor · Theorem C
            </text>

            <line
              x1={sx(allowed)}
              x2={sx(allowed)}
              y1={sy(floor)}
              y2={H - B}
              className="stroke-foreground"
              opacity={0.35}
            />
            <text
              x={Math.min(W - R - 110, sx(allowed) + 10)}
              y={H - B - 10}
              className="fill-muted-foreground text-[11px]"
            >
              Ruled out past here
            </text>
            <circle cx={sx(allowed)} cy={sy(floor)} r={5.5} className="fill-foreground" />
          </svg>
        </div>
      }
      panel={
        <>
          <div className="flex flex-col gap-2">
            <DialSlider
              label="Chain m"
              min={1.3}
              max={2.3}
              step={0.02}
              value={[mExp]}
              onValueChange={([v]) => setMExp(v)}
              format={(e) => whole(10 ** e)}
            />
            <Button size="sm" className="self-start lg:w-full" disabled={atOptimal} onClick={() => setMExp(2)}>
              Reset to m = 100 (√x)
            </Button>
          </div>

          <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-2 border-t border-border pt-3 text-caption tabular-nums">
            <dt className="text-muted-foreground">Ceiling slope (per unit error)</dt>
            <dd className="font-mono text-foreground">−{whole(m)}</dd>
            <dt className="text-muted-foreground">Floor drop below h</dt>
            <dd className="font-mono text-foreground">{(-floor).toFixed(2)}</dd>
            <dt className="text-foreground">Largest error allowed</dt>
            <dd className="font-mono text-foreground">{allowed.toFixed(3)}</dd>
          </dl>

          <figcaption className="text-caption text-muted-foreground">
            {atOptimal
              ? "At m = 100 (√10,000), the dot sits as far left as it can go. Slide m left or right — either move widens the allowed error."
              : "Notice the dot slid right, allowing a larger error. That is the trade-off from Step 5: a shorter chain tilts the ceiling less; a longer chain sinks the floor too far."}
          </figcaption>
        </>
      }
    />
  );
}
