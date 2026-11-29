import { useId, useState } from "react";
import { Button } from "./ui/button";
import { Slider } from "./ui/slider";
import { useRemainder } from "./remainder";

const W = 720;
const H = 260;
const PAD = 48;
const BAND = 0.6;
const CEILING = 0.3;
const HEIGHT = 14.13;
const SIZE = 0.05;

export function Ceiling() {
  const clip = useId();
  const data = useRemainder();
  const [offset, setOffset] = useState(15);
  const [hidden, setHidden] = useState(false);
  const real = 0.5 + offset / 100;

  const sx = (y: number) => PAD + ((Math.log10(y) - 2) / 5) * (W - PAD - 16);
  const sy = (v: number) => 14 + ((BAND - v) / (2 * BAND)) * (H - 44);
  const level = data.value.map((v, i) => {
    const y = data.at[i];
    const base = v * Math.sqrt(y);
    const wave = hidden || offset === 0 ? 0 : SIZE * y ** (real - 0.5) * Math.cos(HEIGHT * Math.log(y));
    return base + wave;
  });
  const line = level
    .map((v, i) => (i < 40 ? "" : `${i > 40 ? "L" : "M"}${sx(data.at[i]).toFixed(1)},${sy(Math.max(-2, Math.min(2, v))).toFixed(1)}`))
    .join("");
  const crossed = level.findIndex((v, i) => i > 40 && v > CEILING);

  return (
    <div className="border border-border bg-card">
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label="The scaled remainder with a made-up zero added, against the ceiling">
        <defs>
          <clipPath id={clip}>
            <rect x={PAD} y={8} width={W - PAD - 16} height={H - 38} />
          </clipPath>
        </defs>
        <line x1={PAD} x2={W - 16} y1={sy(0)} y2={sy(0)} className="stroke-border" />
        <line x1={PAD} x2={W - 16} y1={sy(CEILING)} y2={sy(CEILING)} className="stroke-soft" strokeDasharray="5 4" />
        <text x={W - 16} y={sy(CEILING) - 7} textAnchor="end" className="fill-faint font-mono text-[11px]">
          the proof’s ceiling
        </text>
        <path d={line} fill="none" clipPath={`url(#${clip})`} className={crossed >= 0 ? "stroke-destructive" : "stroke-foreground"} strokeWidth={1.5} strokeLinejoin="round" />
        {[2, 3, 4, 5, 6, 7].map((e) => (
          <text key={e} x={sx(10 ** e)} y={H - 8} textAnchor={e === 7 ? "end" : e === 2 ? "start" : "middle"} className="fill-faint font-mono text-[11px]">
            10
            <tspan dy={-5} className="text-[9px]">
              {e}
            </tspan>
          </text>
        ))}
      </svg>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border px-5 py-4">
        <div className="grid min-w-[16rem] flex-1 grid-cols-[auto_3rem_1fr] items-center gap-3 font-mono text-sm">
          <span className="text-faint">made-up zero at</span>
          <span className="tabular-nums">{real.toFixed(2)}</span>
          <Slider min={0} max={30} step={1} value={[offset]} onValueChange={([v]) => setOffset(v)} aria-label="where the made-up zero sits" />
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant={hidden ? "outline" : "default"} aria-pressed={!hidden} onClick={() => setHidden(false)}>
            Nothing hides it
          </Button>
          <Button size="sm" variant={hidden ? "default" : "outline"} aria-pressed={hidden} onClick={() => setHidden(true)}>
            A second zero cancels it
          </Button>
        </div>
      </div>
      <p className={"border-t border-border px-5 py-4 font-mono text-sm " + (crossed >= 0 ? "text-destructive" : "text-soft")}>
        {offset === 0
          ? "On the line: the curve stays level under the ceiling"
          : crossed >= 0
            ? `Through the ceiling near y = ${data.at[crossed].toLocaleString("en-US")}: this zero cannot exist`
            : hidden
              ? "Hidden: the ceiling cannot see this zero"
              : "Under the ceiling as far as ten million, and still growing"}
      </p>
    </div>
  );
}
