import { Slider as SliderPrimitive } from "radix-ui";
import { useMemo, useState } from "react";
import { FigureFrame, KeySwatch } from "./layout";
import { PRIMES, ZEROS, psi, psiFromZeros } from "./math";
import type { CSSVarStyle } from "./ui/cn";
import { ToggleGroup, ToggleGroupItem } from "./ui/toggle-group";

const W = 640;
const H = 300;
const L = 12;
const R = 12;
const T = 14;
const B = 28;

const MAX_ZEROS = ZEROS.length; // 200
const ZERO_PRESETS = [0, 5, 25, 100, 200] as const;
const SCALES = [50, 100, 200] as const;

// Smooth log mapping between slider position [0..100] and integer zero count [0..200].
const posToZeros = (pos: number) => Math.round((MAX_ZEROS + 1) ** (pos / 100) - 1);
const zerosToPos = (k: number) => (Math.log(k + 1) / Math.log(MAX_ZEROS + 1)) * 100;

function buildPath(f: (x: number) => number, from: number, xMax: number, sx: (x: number) => number, sy: (y: number) => number) {
  let d = "";
  const step = xMax / 560;
  for (let x = from; x <= xMax; x += step) {
    d += (d ? "L" : "M") + sx(x).toFixed(1) + "," + sy(f(x)).toFixed(1);
  }
  return d;
}

export function Staircase() {
  const [k, setK] = useState(5);
  const [xMax, setXMax] = useState<(typeof SCALES)[number]>(50);

  const sx = (x: number) => L + (x / xMax) * (W - L - R);
  const sy = (y: number) => H - B - (y / (xMax * 1.04)) * (H - B - T);

  const stair = useMemo(() => buildPath(psi, 1, xMax, sx, sy), [xMax]);
  const smooth = useMemo(() => buildPath((x) => x, 0, xMax, sx, sy), [xMax]);
  const wave = useMemo(() => buildPath((x) => psiFromZeros(x, k), 1.2, xMax, sx, sy), [k, xMax]);

  const ticks = useMemo(() => {
    const step = xMax === 50 ? 10 : xMax === 100 ? 20 : 40;
    const list: number[] = [];
    for (let v = 0; v <= xMax; v += step) list.push(v);
    return list;
  }, [xMax]);

  const sliderPos = zerosToPos(k);
  const fillStyle: CSSVarStyle = { "--amount": sliderPos / 100 };

  return (
    <FigureFrame
      visual={
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <svg viewBox={`0 0 ${W} ${H}`} className="block w-full">
            {PRIMES.filter((p) => p <= xMax).map((p) => (
              <line key={p} x1={sx(p)} x2={sx(p)} y1={H - B} y2={H - B + 5} className="stroke-faint" />
            ))}
            <line x1={L} x2={W - R} y1={H - B} y2={H - B} className="stroke-border" />
            {ticks.map((x) => (
              <text
                key={x}
                x={sx(x)}
                y={H - 7}
                textAnchor={x === 0 ? "start" : x === xMax ? "end" : "middle"}
                className="fill-faint text-[11px] tabular-nums"
              >
                {x}
              </text>
            ))}
            <path d={smooth} fill="none" className="stroke-border" strokeWidth={1.25} strokeDasharray="3 4" />
            <path d={stair} fill="none" className="stroke-muted-foreground" strokeWidth={1.25} />
            <path d={wave} fill="none" className="stroke-data-1" strokeWidth={1.65} strokeLinejoin="round" />
          </svg>
        </div>
      }
      panel={
        <>
          <div className="flex flex-col gap-2">
            {/* Logarithmic dial-style slider so 0..20 is fine-grained and 20..200 sweeps smoothly */}
            <div className="group/slider relative h-9 text-control" style={fillStyle}>
              <SliderPrimitive.Root
                value={[sliderPos]}
                onValueChange={([pos]) => setK(posToZeros(pos))}
                min={0}
                max={100}
                step={0.25}
                className="relative flex h-9 w-full cursor-ew-resize touch-none items-center overflow-hidden rounded-lg bg-control select-none has-[[role=slider]:focus-visible]:ring-2 has-[[role=slider]:focus-visible]:ring-ring/60"
              >
                <SliderPrimitive.Track className="absolute inset-0">
                  <span className="absolute inset-y-0 left-0 w-[calc(var(--radius)+(100%-var(--radius))*var(--amount))] rounded-l-lg bg-control-amount" />
                </SliderPrimitive.Track>
                <SliderPrimitive.Thumb aria-label="Zeros added (log scale)" className="block h-9 w-px outline-none" />
                <span className="pointer-events-none absolute left-3 text-muted-foreground group-hover/slider:text-foreground">
                  Zeros added
                </span>
                <span className="pointer-events-none absolute right-3 text-foreground tabular-nums">{k}</span>
              </SliderPrimitive.Root>
            </div>

            <ToggleGroup
              type="single"
              value={ZERO_PRESETS.includes(k as (typeof ZERO_PRESETS)[number]) ? String(k) : ""}
              onValueChange={(v) => v && setK(Number(v))}
              className="w-full"
            >
              {ZERO_PRESETS.map((n) => (
                <ToggleGroupItem key={n} value={String(n)} className="flex-1 tabular-nums">
                  {n}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>

            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-caption text-muted-foreground">Range</span>
              <ToggleGroup
                type="single"
                value={String(xMax)}
                onValueChange={(v) => v && setXMax(Number(v) as (typeof SCALES)[number])}
              >
                {SCALES.map((s) => (
                  <ToggleGroupItem key={s} value={String(s)} className="px-2.5 tabular-nums">
                    x ≤ {s}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </div>

          <ul className="space-y-2 border-t border-border pt-3 text-caption">
            <li className="flex items-center gap-2.5 text-foreground">
              <KeySwatch className="stroke-data-1" width={2} />
              <span>Wave sum ({k === 1 ? "1 zero" : `${k} zeros`})</span>
            </li>
            <li className="flex items-center gap-2.5 text-muted-foreground">
              <KeySwatch className="stroke-muted-foreground" width={1.35} />
              <span>Actual prime staircase ψ(x)</span>
            </li>
            <li className="flex items-center gap-2.5 text-faint">
              <KeySwatch className="stroke-border" width={1.25} dash="3 4" />
              <span>Straight trend y = x</span>
            </li>
          </ul>

          <figcaption className="text-caption text-muted-foreground">
            {k === 0
              ? "With zero waves added, you only have the smooth trend line — none of the prime steps appear."
              : k < 12
                ? "A handful of waves already trace the broad shape. Sweep toward 200 (or zoom out to x ≤ 200) to watch the steps sharpen."
                : k < 80
                  ? "Higher-frequency zeros start carving sharp vertical risers at every prime."
                  : "With over a hundred zeros stacked together, smooth waves lock tightly onto the exact jumps of the primes."}
          </figcaption>
        </>
      }
    />
  );
}
