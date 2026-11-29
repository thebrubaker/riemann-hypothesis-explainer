import { useEffect, useMemo, useRef, useState } from "react";
import { FigureFrame } from "./layout";
import { ZEROS, zeta } from "./math";
import { Button } from "./ui/button";
import { cn } from "./ui/cn";

const T_MAX = 60;
const SW = 200;
const SH = 420;
const ST = 26;
const SB = 24;
const RE0 = -0.35;
const RE1 = 1.35;

const PW = 420;
const PH = 420;
const Z0 = [-1.75, 3.25];
const ZI = [-2.5, 2.5];

const sx = (re: number) => ((re - RE0) / (RE1 - RE0)) * SW;
const sy = (t: number) => SH - SB - (t / T_MAX) * (SH - ST - SB);
const px = (x: number) => ((x - Z0[0]) / (Z0[1] - Z0[0])) * PW;
const py = (y: number) => PH - ((y - ZI[0]) / (ZI[1] - ZI[0])) * PH;

function toSvg(svg: SVGSVGElement, e: React.PointerEvent) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  return pt.matrixTransform(svg.getScreenCTM()!.inverse());
}

export function Strip() {
  const [sigma, setSigma] = useState(0.5);
  const [t, setT] = useState(ZEROS[0]);
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef(false);
  const [climbing, setClimbing] = useState(false);
  const tRef = useRef(t);
  tRef.current = t;

  useEffect(() => {
    if (!climbing) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      tRef.current = Math.min(T_MAX, tRef.current + dt * 4);
      setT(tRef.current);
      if (tRef.current >= T_MAX) setClimbing(false);
      else raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [climbing]);

  const move = (e: React.PointerEvent) => {
    if (!svg.current) return;
    const p = toSvg(svg.current, e);
    let re = RE0 + (p.x / SW) * (RE1 - RE0);
    re = Math.min(1.25, Math.max(-0.25, re));
    if (Math.abs(re - 0.5) < 0.045) re = 0.5;
    let im = ((SH - SB - p.y) / (SH - ST - SB)) * T_MAX;
    im = Math.min(T_MAX, Math.max(0.5, im));
    const near = ZEROS.find((g) => Math.abs(g - im) < 0.45);
    if (re === 0.5 && near) im = near;
    setSigma(re);
    setT(im);
  };

  const trace = useMemo(() => {
    let d = "";
    for (let u = 0; u <= t; u += 0.04) {
      const [a, b] = zeta([sigma, u]);
      const x = Math.min(PW + 40, Math.max(-40, px(a)));
      const y = Math.min(PH + 40, Math.max(-40, py(b)));
      d += (d ? "L" : "M") + x.toFixed(1) + "," + y.toFixed(1);
    }
    return d;
  }, [sigma, t]);

  const z = zeta([sigma, t]);
  const mag = Math.hypot(z[0], z[1]);
  const hit = mag < 0.02;
  const onLine = Math.abs(sigma - 0.5) < 0.005;

  return (
    <FigureFrame
      visual={
        /* Column ratio 10:21 matches the 200:420 SVG aspect ratios so both cards stay exact same height at every width */
        <div className="grid grid-cols-[10fr_21fr] items-start gap-3 sm:gap-4">
          <div className="min-w-0 overflow-hidden rounded-lg border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border px-3 py-2 text-meta text-muted-foreground">
              <span>Input s</span>
              <span className="text-faint">drag</span>
            </div>
            <svg
              ref={svg}
              viewBox={`0 0 ${SW} ${SH}`}
              className="block w-full cursor-crosshair touch-none select-none"
              onPointerDown={(e) => {
                setClimbing(false);
                drag.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                move(e);
              }}
              onPointerMove={(e) => drag.current && move(e)}
              onPointerUp={() => (drag.current = false)}
            >
              <rect x={sx(0)} y={ST} width={sx(1) - sx(0)} height={SH - ST - SB} className="fill-muted" />
              <line x1={sx(0)} x2={sx(0)} y1={ST} y2={SH - SB} className="stroke-border" />
              <line x1={sx(1)} x2={sx(1)} y1={ST} y2={SH - SB} className="stroke-border" />
              <line x1={sx(0.5)} x2={sx(0.5)} y1={ST} y2={SH - SB} className="stroke-faint" strokeDasharray="2 4" />
              <text x={sx(0.5)} y={16} textAnchor="middle" className="fill-muted-foreground text-[10px]">
                critical line
              </text>
              {[20, 40, 60].map((v) => (
                <text key={v} x={6} y={sy(v) + 3.5} className="fill-faint text-[10px] tabular-nums">
                  {v}i
                </text>
              ))}
              {ZEROS.filter((g) => g < T_MAX).map((g) => (
                <line
                  key={g}
                  x1={sx(0.5) - 6}
                  x2={sx(0.5) + 6}
                  y1={sy(g)}
                  y2={sy(g)}
                  className="stroke-foreground/65"
                />
              ))}
              <line
                x1={sx(sigma)}
                x2={sx(sigma)}
                y1={sy(t)}
                y2={SH - SB}
                className={onLine ? "stroke-data-1" : "stroke-foreground"}
                opacity={0.45}
                strokeWidth={1.5}
              />
              <circle cx={sx(sigma)} cy={sy(t)} r={6} className={hit ? "fill-data-1" : "fill-foreground"} />
              {[0, 0.5, 1].map((re) => (
                <text
                  key={re}
                  x={sx(re)}
                  y={SH - 7}
                  textAnchor="middle"
                  className="fill-muted-foreground text-[11px] tabular-nums"
                >
                  {re === 0.5 ? "½" : re}
                </text>
              ))}
            </svg>
          </div>

          <div className="min-w-0 overflow-hidden rounded-lg border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border px-3 py-2 text-meta text-muted-foreground">
              <span>Output ζ(s)</span>
              <span className="text-faint">path as t climbs</span>
            </div>
            <svg viewBox={`0 0 ${PW} ${PH}`} className="block w-full overflow-hidden">
              <line x1={0} x2={PW} y1={py(0)} y2={py(0)} className="stroke-border" />
              <line x1={px(0)} x2={px(0)} y1={0} y2={PH} className="stroke-border" />
              <path
                d={trace}
                fill="none"
                className={onLine ? "stroke-data-1" : "stroke-muted-foreground"}
                strokeWidth={1.45}
                strokeLinejoin="round"
              />
              {hit && (
                <circle
                  cx={px(0)}
                  cy={py(0)}
                  r={11}
                  fill="none"
                  className="stroke-data-1"
                  strokeWidth={1.5}
                  opacity={0.7}
                />
              )}
              <circle cx={px(0)} cy={py(0)} r={hit ? 5.5 : 3.5} className={hit ? "fill-data-1" : "fill-faint"} />
              <circle cx={px(z[0])} cy={py(z[1])} r={4.5} className="fill-foreground" />
              <text x={px(0) + 10} y={py(0) + 16} className="fill-muted-foreground text-[11px] tabular-nums">
                0
              </text>
            </svg>
          </div>
        </div>
      }
      panel={
        <>
          <div className="flex items-center justify-between border-b border-border pb-3">
            <span className="text-body text-foreground">Live readout</span>
            <span
              className={cn(
                "rounded-md px-2 py-0.5 text-meta tabular-nums",
                hit
                  ? "bg-primary text-primary-foreground"
                  : onLine
                    ? "bg-control text-foreground"
                    : "bg-control text-muted-foreground",
              )}
            >
              {hit ? "Zero hit" : onLine ? "On Re = ½" : "Off the line"}
            </span>
          </div>

          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-body tabular-nums">
            <dt className="text-muted-foreground">Input s</dt>
            <dd className="text-right font-mono text-caption text-foreground">
              {sigma.toFixed(2)} + {t.toFixed(2)}i
            </dd>
            <dt className="text-muted-foreground">Distance from 0</dt>
            <dd className="text-right font-mono text-caption text-foreground">{mag.toFixed(3)}</dd>
          </dl>

          <div className="flex flex-wrap items-center gap-2 pt-1 lg:flex-col lg:items-stretch">
            <Button
              variant="solid"
              size="sm"
              className="lg:w-full"
              onClick={() => {
                if (!climbing && t >= T_MAX - 0.5) setT(0.5);
                else if (!climbing) setT(0.5);
                setClimbing(!climbing);
              }}
            >
              {climbing ? "Pause climb" : "Climb from t = 0"}
            </Button>

            <div className="flex items-center gap-1.5 lg:grid lg:grid-cols-3">
              {[0, 1, 2].map((idx) => (
                <Button
                  key={idx}
                  size="sm"
                  onClick={() => {
                    setClimbing(false);
                    setSigma(0.5);
                    setT(ZEROS[idx]);
                  }}
                >
                  Zero {idx + 1}
                </Button>
              ))}
            </div>
          </div>

          <figcaption className="text-caption text-muted-foreground">
            {hit
              ? "The curve passes dead-center through 0. Drag slightly left or right off ½ and watch the loops pull away."
              : onLine
                ? "You are on the critical line. Every horizontal tick on the left marks a height where the curve hits 0."
                : "Off the critical line, the spiral swings around 0 without touching it. Try dragging back to ½."}
          </figcaption>
        </>
      }
    />
  );
}
