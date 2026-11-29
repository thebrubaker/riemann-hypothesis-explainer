import { useRef, useState } from "react";
import { FigureFrame } from "./layout";
import { area, hadamard, type Vec } from "./math";
import { ToggleGroup, ToggleGroupItem } from "./ui/toggle-group";

const SIZE = 360;
const REACH = 6;
const UNIT = SIZE / (2 * REACH + 1);
const sx = (v: number) => SIZE / 2 + v * UNIT;
const sy = (v: number) => SIZE / 2 - v * UNIT;
const point = (v: Vec) => `${sx(v[0])},${sy(v[1])}`;
const GRID = Array.from({ length: 2 * REACH + 1 }, (_, i) => i - REACH);

const onLattice = (v: Vec, p: number): Vec => {
  const limit = Math.floor(REACH / p) * p;
  const fit = (c: number) => Math.max(-limit, Math.min(limit, Math.round(c / p) * p));
  const next: Vec = [fit(v[0]), fit(v[1])];
  return next[0] === 0 && next[1] === 0 ? [p, 0] : next;
};

export function Gram() {
  const [p, setP] = useState(1);
  const [a, setA] = useState<Vec>([4, 1]);
  const [b, setB] = useState<Vec>([1, 3]);
  const svg = useRef<SVGSVGElement>(null);
  const dragging = useRef<"a" | "b" | null>(null);

  const at = (e: React.PointerEvent): Vec => {
    const pt = svg.current!.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const local = pt.matrixTransform(svg.current!.getScreenCTM()!.inverse());
    return [(local.x - SIZE / 2) / UNIT, (SIZE / 2 - local.y) / UNIT];
  };

  const move = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const next = onLattice(at(e), p);
    if (dragging.current === "a") setA(next);
    else setB(next);
  };

  const det = area(a, b);
  const ceiling = hadamard(a, b);
  const floor = p * p;
  const turn = a[0] * b[1] - a[1] * b[0] >= 0 ? 1 : -1;
  const lengthB = Math.hypot(b[0], b[1]);
  const lengthA = Math.hypot(a[0], a[1]);
  const upright: Vec = [(-a[1] / lengthA) * lengthB * turn, (a[0] / lengthA) * lengthB * turn];
  const sum = (u: Vec, v: Vec): Vec => [u[0] + v[0], u[1] + v[1]];

  const rows = [
    { name: "Floor (one grid cell)", value: floor, text: String(floor), accent: false },
    { name: "Determinant (parallelogram area)", value: det, text: String(det), accent: true },
    { name: "Ceiling (lengths multiplied)", value: ceiling, text: ceiling.toFixed(1), accent: false },
  ];

  return (
    <FigureFrame
      visual={
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-3.5 py-2 text-meta text-muted-foreground">
            <span>2D lattice model of a determinant</span>
            <span className="text-faint">drag either square handle</span>
          </div>
          <div className="flex justify-center p-4">
            <svg
              ref={svg}
              viewBox={`0 0 ${SIZE} ${SIZE}`}
              className="block w-full max-w-[360px] touch-none select-none"
              onPointerDown={(e) => {
                const [x, y] = at(e);
                dragging.current = Math.hypot(x - a[0], y - a[1]) <= Math.hypot(x - b[0], y - b[1]) ? "a" : "b";
                e.currentTarget.setPointerCapture(e.pointerId);
                move(e);
              }}
              onPointerMove={move}
              onPointerUp={() => (dragging.current = null)}
            >
              {GRID.map((i) =>
                GRID.map((j) => {
                  const coarse = i % p === 0 && j % p === 0;
                  return (
                    <circle
                      key={`${i},${j}`}
                      cx={sx(i)}
                      cy={sy(j)}
                      r={coarse ? 1.85 : 0.9}
                      className={coarse ? "fill-muted-foreground" : "fill-border"}
                    />
                  );
                }),
              )}
              {/* Hadamard ceiling rectangle */}
              <polygon
                points={[[0, 0] as Vec, a, sum(a, upright), upright].map(point).join(" ")}
                fill="none"
                className="stroke-faint"
                strokeDasharray="4 4"
              />
              {/* Parallelogram area */}
              <polygon
                points={[[0, 0] as Vec, a, sum(a, b), b].map(point).join(" ")}
                className="fill-data-1/15 stroke-data-1"
                strokeWidth={1.25}
              />
              {/* Unit lattice cell (floor) */}
              <rect
                x={sx(0)}
                y={sy(p)}
                width={p * UNIT}
                height={p * UNIT}
                fill="none"
                className="stroke-foreground/75"
                strokeWidth={1.25}
              />
              <line x1={sx(0)} y1={sy(0)} x2={sx(a[0])} y2={sy(a[1])} className="stroke-foreground" strokeWidth={1.75} />
              <line x1={sx(0)} y1={sy(0)} x2={sx(b[0])} y2={sy(b[1])} className="stroke-foreground" strokeWidth={1.75} />
              {[a, b].map((v, i) => (
                <rect
                  key={i}
                  x={sx(v[0]) - 5.5}
                  y={sy(v[1]) - 5.5}
                  width={11}
                  height={11}
                  rx={2}
                  className="cursor-grab fill-foreground"
                />
              ))}
            </svg>
          </div>
        </div>
      }
      panel={
        <>
          <div className="space-y-2">
            <span className="block text-caption text-muted-foreground">Force every coordinate divisible by</span>
            <ToggleGroup
              type="single"
              value={String(p)}
              onValueChange={(v) => {
                if (!v) return;
                const next = Number(v);
                setP(next);
                setA(onLattice(a, next));
                setB(onLattice(b, next));
              }}
              className="w-full"
            >
              {[1, 2, 3].map((choice) => (
                <ToggleGroupItem key={choice} value={String(choice)} className="flex-1 tabular-nums">
                  {choice}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <div className="space-y-3 border-t border-border pt-3">
            {rows.map((row) => (
              <div key={row.name} className="space-y-1">
                <div className="flex items-baseline justify-between gap-3 text-caption">
                  <span className={row.accent ? "text-foreground" : "text-muted-foreground"}>{row.name}</span>
                  <span className="font-mono text-foreground tabular-nums">{row.text}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-control">
                  <div
                    className={row.accent ? "h-full rounded-full bg-data-1" : "h-full rounded-full bg-muted-foreground/60"}
                    style={{ width: `${Math.min(100, ceiling > 0 ? (row.value / ceiling) * 100 : 0)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <figcaption className="text-caption text-muted-foreground">
            {det === 0
              ? "The two arrows line up, collapsing the area to zero. The proof ensures its vectors stay independent."
              : "Switch divisibility from 1 to 3 and watch the grid cell grow 9×. Divisibility pushes the floor up; vector length holds the dashed ceiling down."}
          </figcaption>
        </>
      }
    />
  );
}
