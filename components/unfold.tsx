import { useState } from "react";
import { Slider } from "./ui/slider";

const W = 720;
const LINE_FROM = -3;
const LINE_TO = 4;
const STEPS = 48;
const TILES = Array.from({ length: 18 }, (_, i) => i - 8);
const CELL_W = 300;
const CELL_H = 190;

export function Unfold() {
  const [centre, setCentre] = useState(0.7);
  const [width, setWidth] = useState(0.55);
  const bump = (x: number) => Math.exp(-((x - centre) ** 2) / (2 * width * width));

  const lx = (x: number) => 16 + ((x - LINE_FROM) / (LINE_TO - LINE_FROM)) * (W - 32);
  const ly = (v: number) => 96 - v * 78;
  const piece = (k: number) => {
    let d = `M${lx(k).toFixed(1)},${ly(0)}`;
    for (let i = 0; i <= STEPS; i++) d += `L${lx(k + i / STEPS).toFixed(1)},${ly(bump(k + i / STEPS)).toFixed(1)}`;
    return d + `L${lx(k + 1).toFixed(1)},${ly(0)}Z`;
  };

  const sums = TILES.map(() => new Array<number>(STEPS + 1).fill(0));
  TILES.forEach((k, t) => {
    for (let i = 0; i <= STEPS; i++) sums[t][i] = (t ? sums[t - 1][i] : 0) + bump(k + i / STEPS);
  });
  const top = sums[TILES.length - 1];
  const tallest = Math.max(1.2, ...top) * 1.08;
  const cx = (u: number) => 40 + u * CELL_W;
  const cy = (v: number) => CELL_H - 24 - (v / tallest) * (CELL_H - 40);
  const band = (t: number) => {
    let d = "";
    for (let i = 0; i <= STEPS; i++) d += `${i ? "L" : "M"}${cx(i / STEPS).toFixed(1)},${cy(sums[t][i]).toFixed(1)}`;
    for (let i = STEPS; i >= 0; i--) d += `L${cx(i / STEPS).toFixed(1)},${cy(t ? sums[t - 1][i] : 0).toFixed(1)}`;
    return d + "Z";
  };
  const area = (values: number[]) => values.reduce((sum, v, i) => sum + (i === 0 || i === STEPS ? v / 2 : v), 0) / STEPS;
  const whole = width * Math.sqrt(2 * Math.PI);
  const tone = (k: number) => (((k % 2) + 2) % 2 ? "fill-faint" : "fill-soft");

  return (
    <div className="border border-border bg-card">
      <svg viewBox={`0 0 ${W} 120`} className="block w-full" role="img" aria-label="A bump on a line, cut at the whole numbers">
        {TILES.filter((k) => k >= LINE_FROM && k < LINE_TO).map((k) => (
          <path key={k} d={piece(k)} className={tone(k)} />
        ))}
        <line x1={16} x2={W - 16} y1={ly(0)} y2={ly(0)} className="stroke-border" />
        {Array.from({ length: LINE_TO - LINE_FROM + 1 }, (_, i) => LINE_FROM + i).map((k) => (
          <g key={k}>
            <line x1={lx(k)} x2={lx(k)} y1={12} y2={ly(0)} className="stroke-border" strokeDasharray="2 4" />
            <text x={lx(k)} y={114} textAnchor="middle" className="fill-faint font-mono text-[11px]">
              {k}
            </text>
          </g>
        ))}
      </svg>
      <div className="grid border-t border-border md:grid-cols-[380px_1fr]">
        <svg viewBox={`0 0 380 ${CELL_H}`} className="block w-full border-b border-border md:border-b-0 md:border-r" role="img" aria-label="Every piece slid into the cell from 0 to 1 and stacked">
          {TILES.map((k, t) => (
            <path key={k} d={band(t)} className={tone(k) + " stroke-card"} />
          ))}
          <line x1={cx(0)} x2={cx(1)} y1={cy(0)} y2={cy(0)} className="stroke-border" />
          <line x1={cx(0)} x2={cx(0)} y1={12} y2={cy(0)} className="stroke-border" strokeDasharray="2 4" />
          <line x1={cx(1)} x2={cx(1)} y1={12} y2={cy(0)} className="stroke-border" strokeDasharray="2 4" />
          <text x={cx(0)} y={CELL_H - 6} textAnchor="middle" className="fill-faint font-mono text-[11px]">
            0
          </text>
          <text x={cx(1)} y={CELL_H - 6} textAnchor="middle" className="fill-faint font-mono text-[11px]">
            1
          </text>
        </svg>
        <dl className="grid content-center grid-cols-[1fr_auto] gap-x-6 gap-y-1 px-5 py-4 font-mono text-sm">
          <dt className="text-faint">area under the bump, whole line</dt>
          <dd className="text-right tabular-nums">{whole.toFixed(4)}</dd>
          <dt className="text-faint">area of the stack, one cell</dt>
          <dd className="text-right tabular-nums">{area(top).toFixed(4)}</dd>
        </dl>
      </div>
      <div className="grid gap-x-10 gap-y-4 border-t border-border px-5 py-4 md:grid-cols-2">
        <div className="grid grid-cols-[5rem_3rem_1fr] items-center gap-3 font-mono text-sm">
          <span className="text-faint">position</span>
          <span className="tabular-nums">{centre.toFixed(2)}</span>
          <Slider min={-50} max={150} step={1} value={[Math.round(centre * 100)]} onValueChange={([v]) => setCentre(v / 100)} aria-label="position" />
        </div>
        <div className="grid grid-cols-[5rem_3rem_1fr] items-center gap-3 font-mono text-sm">
          <span className="text-faint">width</span>
          <span className="tabular-nums">{width.toFixed(2)}</span>
          <Slider min={15} max={80} step={1} value={[Math.round(width * 100)]} onValueChange={([v]) => setWidth(v / 100)} aria-label="width" />
        </div>
      </div>
    </div>
  );
}
