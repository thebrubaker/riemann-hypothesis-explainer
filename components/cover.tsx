import { useMemo, useState } from "react";
import { Slider } from "./ui/slider";

const SIDE = 20;
const CELLS = SIDE * SIDE;
const MOST = 80;
const W = 420;
const H = 240;
const PAD = 44;
const FLOOR = 0.002;

function scatter(size: number) {
  let seed = 7919 * size + 13;
  const random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const first = new Int16Array(CELLS).fill(-1);
  const missing = [1];
  let covered = 0;
  for (let copy = 0; copy < MOST; copy++) {
    const picked = new Set<number>();
    while (picked.size < size) picked.add(Math.floor(random() * CELLS));
    for (const cell of picked) {
      if (first[cell] < 0) {
        first[cell] = copy;
        covered++;
      }
    }
    missing.push(1 - covered / CELLS);
  }
  return { first, missing };
}

export function Cover() {
  const [size, setSize] = useState(24);
  const [copies, setCopies] = useState(12);
  const data = useMemo(() => scatter(size), [size]);

  const sx = (t: number) => PAD + (t / MOST) * (W - PAD - 12);
  const sy = (share: number) => 14 + (Math.log(Math.max(share, FLOOR)) / Math.log(FLOOR)) * (H - 44);
  const curve = (rate: number) => Array.from({ length: MOST + 1 }, (_, t) => `${t ? "L" : "M"}${sx(t).toFixed(1)},${sy((1 - rate) ** t).toFixed(1)}`).join("");
  const actual = data.missing.map((share, t) => `${t ? "L" : "M"}${sx(t).toFixed(1)},${sy(share).toFixed(1)}`).join("");
  const left = data.missing[copies];

  return (
    <div className="border border-border bg-card">
      <div className="grid md:grid-cols-[260px_1fr]">
        <div className="border-b border-border p-5 md:border-b-0 md:border-r">
          <div className="mx-auto grid max-w-[220px] grid-cols-[repeat(20,minmax(0,1fr))] gap-px" role="img" aria-label="The space, one square per dimension, filled in by the copies so far">
            {Array.from(data.first, (copy, cell) => (
              <span key={cell} className={"aspect-square " + (copy < 0 || copy >= copies ? "bg-muted" : copy === copies - 1 ? "bg-foreground" : "bg-faint")} />
            ))}
          </div>
          <p className="mt-4 text-center font-mono text-sm text-soft">{(left * 100).toFixed(left < 0.1 ? 1 : 0)}% still missing</p>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full self-center" role="img" aria-label="The share still missing after each copy, on a logarithmic scale">
          {[1, 0.1, 0.01].map((v) => (
            <g key={v}>
              <line x1={PAD} x2={W - 12} y1={sy(v)} y2={sy(v)} className="stroke-border" strokeDasharray={v === 1 ? undefined : "2 4"} />
              <text x={PAD - 8} y={sy(v) + 4} textAnchor="end" className="fill-faint font-mono text-[11px]">
                {v * 100}%
              </text>
            </g>
          ))}
          <path d={curve((0.4 * size) / CELLS)} fill="none" className="stroke-faint" strokeDasharray="4 3" />
          <path d={curve(size / CELLS)} fill="none" className="stroke-faint" />
          <path d={actual} fill="none" className="stroke-foreground" strokeWidth={1.5} strokeLinejoin="round" />
          <line x1={sx(copies)} x2={sx(copies)} y1={10} y2={H - 30} className="stroke-soft" />
          {[0, 20, 40, 60, 80].map((t) => (
            <text key={t} x={sx(t)} y={H - 10} textAnchor={t === 0 ? "start" : t === 80 ? "end" : "middle"} className="fill-faint font-mono text-[11px]">
              {t}
            </text>
          ))}
        </svg>
      </div>
      <div className="grid gap-x-10 gap-y-4 border-t border-border px-5 py-4 md:grid-cols-2">
        <div className="grid grid-cols-[8rem_2.5rem_1fr] items-center gap-3 font-mono text-sm">
          <span className="text-faint">copies</span>
          <span className="tabular-nums">{copies}</span>
          <Slider min={0} max={MOST} step={1} value={[copies]} onValueChange={([v]) => setCopies(v)} aria-label="copies" />
        </div>
        <div className="grid grid-cols-[8rem_2.5rem_1fr] items-center gap-3 font-mono text-sm">
          <span className="text-faint">size of a copy</span>
          <span className="tabular-nums">{size}</span>
          <Slider min={8} max={80} step={4} value={[size]} onValueChange={([v]) => setSize(v)} aria-label="size of a copy" />
        </div>
      </div>
      <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-border px-5 py-4 font-mono text-sm">
        <dt className="text-faint">copies × size, as a multiple of the {CELLS} dimensions</dt>
        <dd className="text-right tabular-nums">{((copies * size) / CELLS).toFixed(1)}</dd>
        <dt className="flex items-center gap-3 text-faint">
          <svg width={30} height={8} aria-hidden className="shrink-0">
            <line x1={0} x2={30} y1={4} y2={4} className="stroke-faint" />
          </svg>
          what even scattering would leave
        </dt>
        <dd className="text-right tabular-nums">{(((1 - size / CELLS) ** copies) * 100).toFixed(1)}%</dd>
        <dt className="flex items-center gap-3 text-faint">
          <svg width={30} height={8} aria-hidden className="shrink-0">
            <line x1={0} x2={30} y1={4} y2={4} className="stroke-faint" strokeDasharray="4 3" />
          </svg>
          the most the proof’s rate would leave
        </dt>
        <dd className="text-right tabular-nums">{(((1 - (0.4 * size) / CELLS) ** copies) * 100).toFixed(1)}%</dd>
      </dl>
    </div>
  );
}
