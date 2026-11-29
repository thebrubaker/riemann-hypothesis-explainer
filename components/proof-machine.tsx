import { useMemo, useRef, useState } from "react";
import { GraspBadge, type Grasp } from "./layout";
import { zeroWave } from "./math";
import { cn } from "./ui/cn";
import { DialSlider } from "./ui/dial";
import { ToggleGroup, ToggleGroupItem } from "./ui/toggle-group";

export type StepMeta = {
  n: number;
  id: string;
  title: string;
  summary: string;
  grasp: Grasp;
};

export const PROOF_STEPS: StepMeta[] = [
  {
    n: 1,
    id: "step-1",
    title: "Only the ceiling matters",
    summary: "Cap the upward error at +√x and every off-line zero is ruled out.",
    grasp: "textbook",
  },
  {
    n: 2,
    id: "step-2",
    title: "Count a friendlier half",
    summary: "Keep the primes that stay prime in ℚ(√−d) so Step 3 can grab them.",
    grasp: "outlined",
  },
  {
    n: 3,
    id: "step-3",
    title: "Catch primes in one number",
    summary: "Force those primes to divide CM theta derivatives of known size.",
    grasp: "outlined",
  },
  {
    n: 4,
    id: "step-4",
    title: "Pack into a determinant",
    summary: "Combine vectors so the unknown baseline h cancels on both sides.",
    grasp: "outlined",
  },
  {
    n: 5,
    id: "step-5",
    title: "Chain √x lifts together",
    summary: "Repeat divisibility m times; balancing error and cost lands at m = √x.",
    grasp: "outlined",
  },
  {
    n: 6,
    id: "step-6",
    title: "Three theorems close the trap",
    summary: "Theorems A & B tilt the ceiling under C’s floor, ruling out large error.",
    grasp: "lean",
  },
];

const CW = 240;
const CH = 200;
const C_L = 30;
const C_R = 210;
const C_T = 18;
const C_B = 166;
const cx = (re: number) => C_L + re * (C_R - C_L);

const WW = 400;
const WH = 200;
const W_PAD = 14;
const W_MID = 126;
const W_CEIL = 76;

export function ProofClampDemo() {
  const [re, setRe] = useState(0.72);
  const stripSvg = useRef<SVGSVGElement>(null);
  const dragging = useRef(false);

  const onLine = Math.abs(re - 0.5) < 0.015;
  const effRe = onLine ? 0.5 : re;
  const effectiveRightRe = Math.max(effRe, 1 - effRe);

  const waveData = useMemo(() => {
    const scaleY = 21;
    let d = "";
    let breachPt: { x: number; y: number } | null = null;
    const N = 220;
    for (let i = 0; i <= N; i++) {
      const frac = i / N;
      const valX = 10 * 1e5 ** frac;
      const v = 0.28 * Math.sin(12 * Math.log(valX)) + zeroWave(valX, effectiveRightRe, 15) * 2.5;
      const px = W_PAD + frac * (WW - W_PAD * 2);
      const py = Math.max(20, Math.min(WH - 14, W_MID - v * scaleY));
      d += (i === 0 ? "M" : "L") + px.toFixed(1) + "," + py.toFixed(1);
      if (!breachPt && py <= W_CEIL) breachPt = { x: px, y: W_CEIL };
    }
    return { d, breachPt };
  }, [effectiveRightRe]);

  const moveZero = (e: React.PointerEvent) => {
    if (!stripSvg.current) return;
    const pt = stripSvg.current.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const local = pt.matrixTransform(stripSvg.current.getScreenCTM()!.inverse());
    let next = (local.x - C_L) / (C_R - C_L);
    next = Math.min(0.92, Math.max(0.08, next));
    if (Math.abs(next - 0.5) < 0.045) next = 0.5;
    setRe(Number(next.toFixed(2)));
  };

  return (
    <figure className="my-2 border-y border-border py-8 lg:col-span-2">
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        {/* Header bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-body text-foreground">Why a +√x ceiling kills off-line zeros</span>
            <span
              className={cn(
                "rounded-md px-2 py-0.5 text-meta tabular-nums",
                onLine ? "bg-primary text-primary-foreground" : "bg-control text-data-4",
              )}
            >
              {onLine ? "Re = 0.50 · Allowed" : `Re = ${effRe.toFixed(2)} · Ruled out`}
            </span>
          </div>

          <ToggleGroup
            type="single"
            value={onLine ? "on" : Math.abs(effRe - 0.72) < 0.02 ? "off" : ""}
            onValueChange={(v) => {
              if (v === "off") setRe(0.72);
              if (v === "on") setRe(0.5);
            }}
          >
            <ToggleGroupItem value="off" className="px-3 tabular-nums">
              Off line (0.72)
            </ToggleGroupItem>
            <ToggleGroupItem value="on" className="px-3 tabular-nums">
              On line (0.50)
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        {/* Left: Interactive Critical Strip Input -> Right: Prime-Error Clamp Result */}
        <div className="grid gap-4 p-5 md:grid-cols-[1fr_auto_1.55fr] md:items-stretch">
          {/* Interactive input on the LEFT */}
          <div className="flex flex-col rounded-lg border border-border bg-background/50 p-4">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-meta text-foreground uppercase tracking-wider">1 · Drag a test zero</span>
              <span className="text-meta text-faint">in the critical strip</span>
            </div>

            <div className="mt-3 flex flex-1 items-center overflow-hidden rounded-md border border-border bg-card">
              <svg
                ref={stripSvg}
                viewBox={`0 0 ${CW} ${CH}`}
                className="block w-full cursor-ew-resize touch-none select-none"
                onPointerDown={(e) => {
                  dragging.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  moveZero(e);
                }}
                onPointerMove={(e) => dragging.current && moveZero(e)}
                onPointerUp={() => (dragging.current = false)}
              >
                <rect x={C_L} y={C_T} width={C_R - C_L} height={C_B - C_T} className="fill-muted stroke-border" />
                <line x1={cx(0.5)} x2={cx(0.5)} y1={C_T} y2={C_B} className="stroke-faint" strokeDasharray="3 4" />

                {[42, 68, 124, 148].map((zy) => (
                  <circle key={zy} cx={cx(0.5)} cy={zy} r={3} className="fill-data-1/75" />
                ))}

                {onLine ? (
                  <g>
                    <circle cx={cx(0.5)} cy={96} r={16} fill="none" className="stroke-data-1" strokeWidth={1.25} opacity={0.45} />
                    <circle cx={cx(0.5)} cy={96} r={7.5} className="fill-data-1" />
                  </g>
                ) : (
                  <g>
                    <line
                      x1={cx(0.5)}
                      x2={cx(effRe)}
                      y1={96}
                      y2={96}
                      className="stroke-data-4/50"
                      strokeDasharray="2 3"
                    />
                    <circle cx={cx(effRe)} cy={96} r={11} fill="none" className="stroke-data-4" strokeWidth={1.75} />
                    <line x1={cx(effRe) - 11} x2={cx(effRe) + 11} y1={85} y2={107} className="stroke-data-4" strokeWidth={2} />
                    <line x1={cx(effRe) + 11} x2={cx(effRe) - 11} y1={85} y2={107} className="stroke-data-4" strokeWidth={2} />
                  </g>
                )}

                {[
                  { re: 0, label: "0" },
                  { re: 0.5, label: "½" },
                  { re: 1, label: "1" },
                ].map((tick) => (
                  <text
                    key={tick.label}
                    x={cx(tick.re)}
                    y={CH - 10}
                    textAnchor="middle"
                    className={cn("text-[12px] tabular-nums", tick.re === 0.5 ? "fill-foreground" : "fill-faint")}
                  >
                    {tick.label}
                  </text>
                ))}
              </svg>
            </div>

            <div className="mt-3">
              <DialSlider
                label="Zero Re"
                min={0.08}
                max={0.92}
                step={0.01}
                value={[effRe]}
                onValueChange={([v]) => setRe(Math.abs(v - 0.5) < 0.025 ? 0.5 : v)}
                format={(n) => n.toFixed(2)}
              />
            </div>
          </div>

          {/* Arrow: Input -> Effect */}
          <div aria-hidden className="flex items-center justify-center text-faint">
            <svg width={18} height={18} viewBox="0 0 18 18" className="rotate-90 md:rotate-0">
              <line x1={1} y1={9} x2={13} y2={9} className="stroke-muted-foreground" strokeWidth={1.25} />
              <polyline points="9,5 14,9 9,13" fill="none" className="stroke-muted-foreground" strokeWidth={1.25} />
            </svg>
          </div>

          {/* Live Effect on the RIGHT */}
          <div className="flex flex-col rounded-lg border border-border bg-background/50 p-4">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-meta text-foreground uppercase tracking-wider">2 · Effect on prime-count error</span>
              <span className="text-meta text-muted-foreground">clamped at +√x by the proof</span>
            </div>

            <div className="mt-3 flex flex-1 items-center overflow-hidden rounded-md border border-border bg-card">
              <svg viewBox={`0 0 ${WW} ${WH}`} className="block w-full">
                <defs>
                  <clipPath id="machine-wave-clip">
                    <rect x={W_PAD} y={14} width={WW - W_PAD * 2} height={WH - 24} />
                  </clipPath>
                </defs>

                <rect x={0} y={0} width={WW} height={W_CEIL} className="fill-muted" />
                <text x={W_PAD} y={24} className="fill-faint text-[11px]">
                  Forbidden zone — ruled out by the proof’s +√x ceiling
                </text>

                <line x1={0} x2={WW} y1={W_CEIL} y2={W_CEIL} className="stroke-foreground" strokeWidth={1.25} />
                <text x={W_PAD} y={W_CEIL - 7} className="fill-foreground text-[11px]">
                  +√x ceiling
                </text>

                <line x1={0} x2={WW} y1={W_MID} y2={W_MID} className="stroke-border" strokeDasharray="3 3" />

                <g clipPath="url(#machine-wave-clip)">
                  <path
                    d={waveData.d}
                    fill="none"
                    className={onLine ? "stroke-data-1" : "stroke-data-4"}
                    strokeWidth={1.75}
                    strokeLinejoin="round"
                  />
                </g>

                {waveData.breachPt && (
                  <circle cx={waveData.breachPt.x} cy={waveData.breachPt.y} r={5} className="fill-data-4" />
                )}
              </svg>
            </div>

            <p className={cn("mt-3 text-caption", onLine ? "text-data-1" : "text-data-4")}>
              {onLine
                ? "Zero sits on Re = ½ — its wave stays safely under the +√x ceiling."
                : "Off-line zero — its wave swells past +√x, contradicting the proof’s ceiling, so this zero cannot exist."}
            </p>
          </div>
        </div>
      </div>
    </figure>
  );
}

function StepMiniVisual({ n }: { n: number }) {
  return (
    <svg viewBox="0 0 120 44" aria-hidden className="block h-11 w-full rounded bg-background/70">
      {n === 1 && (
        <>
          <rect x={0} y={0} width={120} height={15} className="fill-muted" />
          <line x1={4} x2={116} y1={15} y2={15} className="stroke-foreground" strokeWidth={1} />
          <path
            d="M6,28 Q16,22 24,29 T42,27 T60,29 T78,24 T96,12 T112,34"
            fill="none"
            className="stroke-data-1"
            strokeWidth={1.4}
          />
          <circle cx={93} cy={15} r={2.5} className="fill-data-1" />
        </>
      )}
      {n === 2 && (
        <>
          <line x1={8} x2={112} y1={22} y2={22} className="stroke-border" />
          {[14, 22, 30, 38, 46, 54, 62, 70, 78, 86, 94, 102].map((x, i) => {
            const up = i >= 4 && i % 2 === 0;
            return (
              <line
                key={x}
                x1={x}
                x2={x}
                y1={22}
                y2={up ? 8 : 34}
                className={up ? "stroke-data-1" : "stroke-faint"}
                strokeWidth={up ? 1.5 : 1}
              />
            );
          })}
        </>
      )}
      {n === 3 && (
        <>
          <rect x={10} y={10} width={58} height={5} rx={2.5} className="fill-data-1" />
          <rect x={10} y={20} width={82} height={5} rx={2.5} className="fill-muted-foreground/60" />
          <rect x={10} y={30} width={100} height={5} rx={2.5} className="fill-faint/50" />
        </>
      )}
      {n === 4 && (
        <>
          <rect x={36} y={9} width={48} height={26} fill="none" className="stroke-faint" strokeDasharray="3 2" />
          <polygon points="36,35 76,30 88,9 48,14" className="fill-data-1/20 stroke-data-1" strokeWidth={1.25} />
          <rect x={36} y={27} width={8} height={8} fill="none" className="stroke-foreground/70" strokeWidth={1} />
        </>
      )}
      {n === 5 && (
        <>
          <line x1={16} y1={8} x2={98} y2={38} className="stroke-muted-foreground" strokeWidth={1} />
          <line x1={22} y1={38} x2={104} y2={8} className="stroke-data-4" strokeWidth={1} strokeDasharray="3 2" />
          <path d="M16,8 Q60,34 104,8" fill="none" className="stroke-data-1" strokeWidth={1.6} />
          <circle cx={60} cy={21} r={2.5} className="fill-data-1" />
        </>
      )}
      {n === 6 && (
        <>
          <line x1={10} x2={110} y1={28} y2={28} className="stroke-data-4" strokeWidth={1.25} strokeDasharray="3 2" />
          <polygon points="10,10 66,28 10,28" className="fill-data-1/18" />
          <line x1={10} y1={10} x2={66} y2={28} className="stroke-data-1" strokeWidth={1.6} />
          <line x1={66} y1={28} x2={106} y2={41} className="stroke-faint" strokeDasharray="2 2" />
          <circle cx={66} cy={28} r={2.75} className="fill-foreground" />
        </>
      )}
    </svg>
  );
}

export function ProofStoryboard() {
  return (
    <div className="my-2 lg:col-span-2">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PROOF_STEPS.map((step) => (
          <div key={step.n} className="flex flex-col gap-2.5 rounded-lg border border-border bg-card p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-meta text-faint uppercase">Step {step.n}</span>
              <GraspBadge grasp={step.grasp} />
            </div>
            <StepMiniVisual n={step.n} />
            <div>
              <p className="text-body text-foreground">{step.title}</p>
              <p className="mt-1 text-caption text-muted-foreground">{step.summary}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
