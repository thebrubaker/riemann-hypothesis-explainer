import { useId, useState } from "react";
import { Slider } from "./ui/slider";

const X = 10_000;
const SURPLUS = [0.005, 0.0075, 0.01, 0.015, 0.02, 0.025, 0.03, 0.04, 0.05, 0.075, 0.1, 0.15, 0.2];
const LINKS = [1, 2, 3, 5, 7, 10, 15, 20, 30, 50, 70, 100, 150, 200, 300, 500, 700];

const VIEW = 280;
const CELL = 30;
const REACH = VIEW / 2 / CELL;

const ROD_W = 420;
const ROD_H = 104;
const PER_DOUBLING = 30;

const signed = (v: number) => (v < 0 ? "−" : "+") + Math.abs(v).toFixed(2);

function Grid({ radius, ratio, impossible }: { radius: number; ratio: number; impossible: boolean }) {
  const points: { x: number; y: number; inside: boolean; centre: boolean }[] = [];
  const columns = Math.ceil(REACH / ratio);
  const rows = Math.ceil(REACH * ratio);
  for (let i = -columns; i <= columns; i++) {
    for (let j = -rows; j <= rows; j++) {
      const x = i * ratio;
      const y = j / ratio;
      points.push({ x, y, inside: x * x + y * y <= radius * radius + 1e-9, centre: i === 0 && j === 0 });
    }
  }
  const inside = points.filter((point) => point.inside && !point.centre);
  const directions = radius + 1e-9 >= Math.max(ratio, 1 / ratio) ? 2 : inside.length > 0 ? 1 : 0;

  return (
    <div>
      <svg viewBox={`${-VIEW / 2} ${-VIEW / 2} ${VIEW} ${VIEW}`} className="block w-full" role="img" aria-label="Grid points and the disc the arrows must fit in">
        <rect x={0} y={-CELL / ratio} width={CELL * ratio} height={CELL / ratio} className="fill-muted" />
        <circle r={CELL} fill="none" className="stroke-faint" strokeDasharray="2 4" />
        {points.map((point) => (
          <circle
            key={`${point.x},${point.y}`}
            cx={point.x * CELL}
            cy={-point.y * CELL}
            r={point.centre ? 2.5 : point.inside ? 3 : 1.25}
            className={point.centre ? "fill-soft" : point.inside ? "fill-foreground" : "fill-faint"}
          />
        ))}
        <circle r={Math.max(2, Math.min(radius * CELL, 400))} fill="none" strokeWidth={1.25} className={impossible ? "stroke-destructive" : "stroke-foreground"} />
      </svg>
      <p className="mt-4 text-center font-mono text-sm text-soft">
        {inside.length} {inside.length === 1 ? "point" : "points"} inside,{" "}
        {directions === 2 ? "in two directions" : directions === 1 ? "all on one line" : "only the centre fits"}
      </p>
    </div>
  );
}

function Rods({ tip, unknown, impossible }: { tip: number; unknown: number; impossible: boolean }) {
  const hatch = useId();
  const shared = 150 + unknown * 1.5;
  const reach = shared + Math.max(-3.2, Math.min(3.2, tip)) * PER_DOUBLING;
  return (
    <svg viewBox={`0 0 ${ROD_W} ${ROD_H}`} className="block w-full" role="img" aria-label="The longest the arrows can be against the shortest they must be">
      <defs>
        <pattern id={hatch} width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} x2={0} y1={0} y2={6} className="stroke-faint" strokeWidth={1.5} />
        </pattern>
      </defs>
      <text x={0} y={12} className="fill-faint font-mono text-[11px]">
        longest the size bound allows
      </text>
      <rect x={0} y={20} width={Math.min(shared, reach)} height={14} fill={`url(#${hatch})`} />
      {reach > shared && <rect x={shared} y={20} width={reach - shared} height={14} className="fill-foreground" />}
      {impossible && <rect x={reach} y={20} width={shared - reach} height={14} className="fill-destructive" />}
      <text x={0} y={64} className="fill-faint font-mono text-[11px]">
        shortest the grid requires
      </text>
      <rect x={0} y={72} width={shared} height={14} fill={`url(#${hatch})`} />
      <line x1={shared} x2={shared} y1={14} y2={92} className="stroke-soft" strokeDasharray="2 3" />
    </svg>
  );
}

function Dial({ name, value, children }: { name: string; value?: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7.5rem_3.5rem_1fr] items-center gap-3 font-mono text-sm">
      <span className="text-faint">{name}</span>
      <span className="tabular-nums">{value}</span>
      {children}
    </div>
  );
}

export function Cancel() {
  const [surplusAt, setSurplusAt] = useState(SURPLUS.indexOf(0.05));
  const [linksAt, setLinksAt] = useState(0);
  const [shape, setShape] = useState(0);
  const [unknown, setUnknown] = useState(40);

  const surplus = SURPLUS[surplusAt];
  const links = LINKS[linksAt];
  const cost = (links * links) / X;
  const gain = links * surplus;
  const tip = 1 + cost - gain;
  const impossible = tip < -1e-9;

  return (
    <div className="border border-border bg-card">
      <div className="grid md:grid-cols-[280px_1fr]">
        <div className="border-b border-border p-5 md:border-b-0 md:border-r">
          <div className="mx-auto max-w-[280px]">
            <Grid radius={2 ** tip} ratio={2.5 ** (shape / 100)} impossible={impossible} />
          </div>
        </div>
        <div className="flex flex-col justify-between gap-6 p-5">
          <Rods tip={tip} unknown={unknown} impossible={impossible} />
          <div>
            <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 font-mono text-sm">
              <dt className="text-faint">starting margin</dt>
              <dd className="text-right tabular-nums">+1.00</dd>
              <dt className="text-faint">overhead of {links} {links === 1 ? "link" : "links"}</dt>
              <dd className="text-right tabular-nums">{signed(cost)}</dd>
              <dt className="text-faint">surplus × links</dt>
              <dd className="text-right tabular-nums">{signed(-gain)}</dd>
              <dt className="border-t border-border pt-1 text-faint">{impossible ? "shortfall" : "margin left"}</dt>
              <dd className={"border-t border-border pt-1 text-right tabular-nums " + (impossible ? "text-destructive" : "")}>
                {Math.abs(tip).toFixed(2)}
              </dd>
            </dl>
            <p className={"mt-3 font-mono text-sm " + (impossible ? "text-destructive" : "text-soft")}>
              {impossible ? "This surplus is ruled out" : "This surplus is not ruled out"}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-x-10 gap-y-4 border-t border-border px-5 py-4 md:grid-cols-2">
        <Dial name="surplus" value={String(surplus)}>
          <Slider min={0} max={SURPLUS.length - 1} step={1} value={[surplusAt]} onValueChange={([v]) => setSurplusAt(v)} aria-label="surplus" />
        </Dial>
        <Dial name="links" value={String(links)}>
          <Slider min={0} max={LINKS.length - 1} step={1} value={[linksAt]} onValueChange={([v]) => setLinksAt(v)} aria-label="links" />
        </Dial>
        <Dial name="grid shape">
          <Slider min={-100} max={100} step={1} value={[shape]} onValueChange={([v]) => setShape(v)} aria-label="grid shape" />
        </Dial>
        <Dial name="unknown part">
          <Slider min={0} max={100} step={1} value={[unknown]} onValueChange={([v]) => setUnknown(v)} aria-label="unknown part" />
        </Dial>
      </div>
    </div>
  );
}
