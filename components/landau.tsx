import { useMemo, useState } from "react";
import { FigureFrame, KeySwatch, Power, whole } from "./layout";
import { normalizedPrimeError, zeroWave } from "./math";
import { Button } from "./ui/button";
import { DialSlider } from "./ui/dial";

const W = 640;
const H = 310;
const L = 44;
const R = 16;
const T = 24;
const B = 28;
const X_FROM = 10;
const X_TO = 1e6;
const Y_MAX = 3.4;
const CEILING = 1;
const STRAY_HEIGHT = 17;

const sx = (x: number) => L + (Math.log10(x / X_FROM) / Math.log10(X_TO / X_FROM)) * (W - L - R);
const sy = (v: number) => T + ((Y_MAX - v) / (2 * Y_MAX)) * (H - T - B);

const buildPath = (points: { x: number; v: number }[]) =>
  points
    .map((p, i) => (i ? "L" : "M") + sx(p.x).toFixed(1) + "," + sy(Math.max(-9, Math.min(9, p.v))).toFixed(1))
    .join("");

export function Landau() {
  const [re, setRe] = useState(0.7);
  const real = useMemo(() => normalizedPrimeError(X_FROM, X_TO, 900), []);
  const stray = useMemo(() => real.map((s) => ({ x: s.x, v: s.error + zeroWave(s.x, re, STRAY_HEIGHT) })), [real, re]);
  const realPath = useMemo(() => buildPath(real.map((s) => ({ x: s.x, v: s.error }))), [real]);
  const strayPath = useMemo(() => buildPath(stray), [stray]);
  const breach = stray.find((s) => s.v > CEILING);
  const onLine = Math.abs(re - 0.5) < 0.005;

  return (
    <FigureFrame
      visual={
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <svg viewBox={`0 0 ${W} ${H}`} className="block w-full">
            <defs>
              <clipPath id="landau-clip">
                <rect x={L} y={T} width={W - L - R} height={H - T - B} />
              </clipPath>
            </defs>
            <rect x={L} y={T} width={W - L - R} height={sy(CEILING) - T} className="fill-muted" />
            <line x1={L} x2={W - R} y1={sy(0)} y2={sy(0)} className="stroke-border" />
            <line x1={L} x2={W - R} y1={sy(CEILING)} y2={sy(CEILING)} className="stroke-foreground" strokeWidth={1.25} />
            <line x1={L} x2={W - R} y1={sy(-CEILING)} y2={sy(-CEILING)} className="stroke-faint" strokeDasharray="3 4" />

            <text x={L - 8} y={sy(CEILING) + 4} textAnchor="end" className="fill-foreground text-[11px] tabular-nums">
              +√x
            </text>
            <text x={L - 8} y={sy(0) + 4} textAnchor="end" className="fill-faint text-[11px] tabular-nums">
              0
            </text>
            <text x={L - 8} y={sy(-CEILING) + 4} textAnchor="end" className="fill-faint text-[11px] tabular-nums">
              −√x
            </text>

            <text x={L + 10} y={T + 15} className="fill-muted-foreground text-[11px]">
              Forbidden zone (above +√x ceiling)
            </text>
            <text x={L + 10} y={sy(-CEILING) + 16} className="fill-faint text-[11px]">
              Lower bound — not needed
            </text>

            {[1, 2, 3, 4, 5, 6].map((e) => (
              <text
                key={e}
                x={sx(10 ** e)}
                y={H - 8}
                textAnchor={e === 1 ? "start" : e === 6 ? "end" : "middle"}
                className="fill-faint text-[11px] tabular-nums"
              >
                <Power e={e} />
              </text>
            ))}

            <g clipPath="url(#landau-clip)" fill="none">
              <path d={realPath} className="stroke-faint" strokeWidth={1.15} strokeLinejoin="round" />
              <path d={strayPath} className="stroke-data-1" strokeWidth={1.55} strokeLinejoin="round" />
            </g>

            {breach && (
              <>
                <line
                  x1={sx(breach.x)}
                  x2={sx(breach.x)}
                  y1={sy(CEILING)}
                  y2={H - B}
                  className="stroke-data-1"
                  opacity={0.45}
                />
                <circle cx={sx(breach.x)} cy={sy(CEILING)} r={5} className="fill-data-1" />
              </>
            )}
          </svg>
        </div>
      }
      panel={
        <>
          <div className="flex flex-col gap-2">
            <DialSlider
              label="Zero Re"
              min={0.5}
              max={1}
              step={0.01}
              value={[re]}
              onValueChange={([v]) => setRe(v)}
              format={(n) => n.toFixed(2)}
            />
            <div className="flex flex-wrap items-center gap-1.5 lg:grid lg:grid-cols-2">
              <Button size="sm" disabled={onLine} onClick={() => setRe(0.5)}>
                On line (0.50)
              </Button>
              <Button size="sm" disabled={Math.abs(re - 0.7) < 0.005} onClick={() => setRe(0.7)}>
                Off line (0.70)
              </Button>
            </div>
          </div>

          <div className="border-t border-border pt-3 text-caption">
            <p className="text-faint">Result up to x = 1,000,000</p>
            <p className="mt-1 text-body text-foreground tabular-nums">
              {breach ? `Breaks ceiling near x = ${whole(breach.x)}` : "Stays safely under the ceiling"}
            </p>
          </div>

          <ul className="space-y-2 border-t border-border pt-3 text-caption">
            <li className="flex items-center gap-2.5 text-foreground">
              <KeySwatch className="stroke-data-1" width={1.75} />
              <span>Real error + hypothetical zero</span>
            </li>
            <li className="flex items-center gap-2.5 text-muted-foreground">
              <KeySwatch className="stroke-faint" width={1.25} />
              <span>Real prime error (ψ(x) − x) / √x</span>
            </li>
          </ul>

          <figcaption className="text-caption text-muted-foreground">
            Everything is divided by √x so the ceiling sits flat. Drag the zero right of 0.50 and watch its wave swell
            equally upward and downward until it punches right through +√x.
          </figcaption>
        </>
      }
    />
  );
}
