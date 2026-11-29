import { useState } from "react";
import { FigureFrame, KeySwatch, Power, whole } from "./layout";
import { bestChain, chainBound, costPerLink, sharedError } from "./math";
import { Button } from "./ui/button";
import { DialSlider } from "./ui/dial";

const W = 640;
const H = 340;
const L = 52;
const R = 18;
const T = 28;
const B = 32;
const M_MAX = 1e6;
const Y_TOP = 3;
const Y_BOTTOM = 3e-4;

const small = (v: number) => (v >= 0.1 ? v.toFixed(2) : v.toPrecision(2));

const mx = (m: number) => L + (Math.log10(m) / Math.log10(M_MAX)) * (W - L - R);
const vy = (v: number) =>
  T + ((Math.log10(Y_TOP) - Math.log10(v)) / (Math.log10(Y_TOP) - Math.log10(Y_BOTTOM))) * (H - T - B);

function buildCurve(f: (m: number) => number) {
  let d = "";
  for (let e = 0; e <= 6.0001; e += 0.03) {
    const m = 10 ** e;
    d += (d ? "L" : "M") + mx(m).toFixed(1) + "," + vy(f(m)).toFixed(1);
  }
  return d;
}

export function Balance() {
  const [xExp, setXExp] = useState(4);
  const [mExp, setMExp] = useState<number | null>(null);
  const x = 10 ** xExp;
  const best = bestChain(x);
  const m = mExp === null ? best : Math.min(10 ** mExp, x);
  const atBest = Math.abs(Math.log10(m) - Math.log10(best)) < 0.03;

  return (
    <FigureFrame
      visual={
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <svg viewBox={`0 0 ${W} ${H}`} className="block w-full">
            <defs>
              <clipPath id="balance-clip">
                <rect x={L} y={T} width={W - L - R} height={H - T - B} />
              </clipPath>
            </defs>

            {[0, -1, -2, -3].map((e) => (
              <g key={e}>
                <line x1={L} x2={W - R} y1={vy(10 ** e)} y2={vy(10 ** e)} className="stroke-border" />
                <text x={L - 10} y={vy(10 ** e) + 4} textAnchor="end" className="fill-faint text-[11px] tabular-nums">
                  <Power e={e} />
                </text>
              </g>
            ))}

            {[0, 1, 2, 3, 4, 5, 6].map((e) => (
              <text
                key={e}
                x={mx(10 ** e)}
                y={H - 10}
                textAnchor={e === 6 ? "end" : "middle"}
                className="fill-faint text-[11px] tabular-nums"
              >
                <Power e={e} />
              </text>
            ))}
            <line x1={L} x2={W - R} y1={H - B} y2={H - B} className="stroke-border" />

            <line x1={mx(x)} x2={mx(x)} y1={T} y2={H - B} className="stroke-border" strokeDasharray="2 4" />
            <line x1={mx(best)} x2={mx(best)} y1={T} y2={H - B} className="stroke-faint" strokeDasharray="3 4" />
            <text x={mx(best)} y={T - 10} textAnchor="middle" className="fill-foreground text-[11px]">
              m = √x
            </text>
            <text x={mx(x)} y={T - 10} textAnchor="middle" className="fill-faint text-[11px]">
              x
            </text>

            <g clipPath="url(#balance-clip)" fill="none">
              <path d={buildCurve(sharedError)} className="stroke-muted-foreground" strokeWidth={1.25} />
              <path
                d={buildCurve((v) => costPerLink(v, x))}
                className="stroke-data-4"
                strokeWidth={1.25}
                strokeDasharray="5 4"
              />
              <path
                d={buildCurve((v) => chainBound(v, x))}
                className="stroke-data-1"
                strokeWidth={2}
                strokeLinejoin="round"
              />
            </g>

            <text x={12} y={T - 10} className="fill-faint text-[11px]">
              bound
            </text>
            <text x={12} y={H - 10} className="fill-faint text-[11px]">
              m
            </text>

            <line
              x1={mx(m)}
              x2={mx(m)}
              y1={vy(chainBound(m, x))}
              y2={H - B}
              className="stroke-data-1"
              opacity={0.4}
            />
            <circle cx={mx(m)} cy={vy(chainBound(m, x))} r={5.5} className="fill-data-1" />
          </svg>
        </div>
      }
      panel={
        <>
          <div className="flex flex-col gap-2">
            <DialSlider
              label="Scale x"
              min={2}
              max={6}
              step={0.02}
              value={[xExp]}
              onValueChange={([v]) => setXExp(v)}
              format={(e) => whole(10 ** e)}
            />
            <DialSlider
              label="Chain m"
              min={0}
              max={xExp}
              step={0.02}
              value={[Math.log10(m)]}
              onValueChange={([v]) => setMExp(v)}
              format={(e) => whole(10 ** e)}
            />
            <Button size="sm" className="self-start lg:w-full" disabled={mExp === null} onClick={() => setMExp(null)}>
              Snap to sweet spot (m = √x)
            </Button>
          </div>

          <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-2 border-t border-border pt-3 text-caption tabular-nums">
            <dt className="flex items-center gap-2 text-muted-foreground">
              <KeySwatch className="stroke-muted-foreground" width={1.25} />
              <span>Shared error (1/m)</span>
            </dt>
            <dd className="font-mono text-foreground">{small(sharedError(m))}</dd>
            <dt className="flex items-center gap-2 text-muted-foreground">
              <KeySwatch className="stroke-data-4" width={1.25} dash="5 4" />
              <span>Bookkeeping cost (m/x)</span>
            </dt>
            <dd className="font-mono text-foreground">{small(costPerLink(m, x))}</dd>
            <dt className="flex items-center gap-2 text-foreground">
              <KeySwatch className="stroke-data-1" width={2} />
              <span>Total bound</span>
            </dt>
            <dd className="font-mono text-foreground">{small(chainBound(m, x))}</dd>
            <dt className="text-faint">Sweet spot (2/√x)</dt>
            <dd className={atBest ? "font-mono text-foreground" : "font-mono text-faint"}>{small(2 / Math.sqrt(x))}</dd>
          </dl>

          <figcaption className="text-caption text-muted-foreground">
            {atBest ? (
              <>
                Right at the bottom of the valley: 1/m and m/x match at m = √x, leaving a bound proportional to x
                <sup>−½</sup>.
              </>
            ) : m < best ? (
              "Too few links — the shared error 1/m still dominates."
            ) : (
              "Too many links — the quadratic bookkeeping cost m/x takes over."
            )}
          </figcaption>
        </>
      }
    />
  );
}
