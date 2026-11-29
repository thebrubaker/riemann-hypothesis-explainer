import { useMemo, useState } from "react";
import { parseAsInteger, parseAsStringLiteral } from "nuqs";
import { useRouteState } from "@theruntime/sdk";
import { Button } from "./ui/button";
import { Slider } from "./ui/slider";
import { A_MAX, GRIDS, ROW_PRIMES, hit, ladder, type GridId, type Ladder } from "./lattice-math";

const GRID_IDS = ["square", "hex"] as const;

const VIEW = 280;
const UNIT = 18;
const POINTS: [number, number][] = [];
for (let y = -8; y <= 8; y++) for (let x = -13; x <= 13; x++) POINTS.push([x, y]);

const ROW_W = 480;
const ROW_H = 24;
const ROW_BASE = 21;

const grouped = (value: bigint) => value.toLocaleString("en-US").replaceAll(",", " ");
const percent = (share: number) => `${Math.round(share * 100)}%`;

function GridView({ grid, p }: { grid: GridId; p: number }) {
  const { place, norm } = GRIDS[grid];
  return (
    <svg viewBox={`${-VIEW / 2} ${-VIEW / 2} ${VIEW} ${VIEW}`} className="block w-full" role="img" aria-label={`${GRIDS[grid].name} grid with a circle of radius √${p}`}>
      <circle r={Math.sqrt(p) * UNIT} fill="none" className="stroke-soft motion-safe:transition-[r] motion-safe:duration-300" />
      {POINTS.map(([x, y]) => {
        const [px, py] = place(x, y);
        const on = norm(x, y) === p;
        const centre = x === 0 && y === 0;
        return (
          <circle
            key={`${x},${y}`}
            cx={px * UNIT}
            cy={-py * UNIT}
            r={on ? 3.5 : centre ? 2.5 : 1.25}
            className={
              "motion-safe:transition-[cx,cy,r] motion-safe:duration-300 " +
              (on ? "fill-foreground" : centre ? "fill-soft" : "fill-faint")
            }
          />
        );
      })}
    </svg>
  );
}

function Row({
  row,
  steps,
  index,
  selected,
  onSelect,
}: {
  row: Ladder["rows"][number];
  steps: number[];
  index: number;
  selected: boolean;
  onSelect: () => void;
}) {
  const x = (a: number) => ((a / A_MAX) * ROW_W).toFixed(1);
  const y = (count: number) => (ROW_BASE - (count / row.top) * 17).toFixed(1);
  let stairs = `M0,${ROW_BASE}`;
  steps.forEach((a, i) => {
    stairs += `H${x(a)}V${y(row.counts[i])}`;
  });
  stairs += `H${ROW_W}`;
  const count = row.counts[index];

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={
        "grid w-full grid-cols-[1.75rem_1fr_2.75rem] items-center gap-3 border-l-2 px-4 text-left outline-none hover:bg-muted/60 focus-visible:bg-muted " +
        (selected ? "border-foreground" : "border-transparent")
      }
    >
      <span className={"font-mono text-sm tabular-nums " + (selected ? "text-foreground" : "text-faint")}>{row.p}</span>
      <svg viewBox={`0 0 ${ROW_W} ${ROW_H}`} preserveAspectRatio="none" className="block h-6 w-full" aria-hidden>
        {row.kind === "forced" && <path d={`${stairs}V${ROW_BASE}H0Z`} className="fill-muted" />}
        <path
          d={stairs}
          fill="none"
          vectorEffect="non-scaling-stroke"
          strokeDasharray={row.kind === "own" ? "2 3" : undefined}
          className={row.kind === "forced" ? "stroke-foreground" : "stroke-faint"}
        />
        <line x1={x(steps[index])} x2={x(steps[index])} y1={0} y2={ROW_H} vectorEffect="non-scaling-stroke" className="stroke-soft" />
      </svg>
      <span className="text-right font-mono text-sm tabular-nums">
        {count > 0 ? (
          <span className={row.kind === "forced" ? "text-foreground" : "text-faint"}>
            {row.p}
            <sup>{count}</sup>
          </span>
        ) : (
          <span className="text-faint">·</span>
        )}
      </span>
    </button>
  );
}

export function GridPrimes() {
  const [grid, setGrid] = useRouteState("grid", parseAsStringLiteral(GRID_IDS).withDefault("square"));
  const [chosen, setChosen] = useRouteState("p", parseAsInteger.withDefault(5));
  const [a, setA] = useState(A_MAX);

  const p = ROW_PRIMES.includes(chosen) ? chosen : 5;
  const data = useMemo(() => ladder(grid), [grid]);
  const index = data.steps.reduce((best, step, i) => (Math.abs(step - a) < Math.abs(data.steps[best] - a) ? i : best), 0);
  const point = hit(grid, p);
  const share = data.share[index];
  const own = GRIDS[grid].own.join(" and ");
  const rest = Math.max(0, 1 - share.forced - share.own);

  return (
    <div>
      <div className="border border-border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-border px-5 py-4">
          <div className="flex gap-2">
            {GRID_IDS.map((id) => (
              <Button key={id} size="sm" variant={id === grid ? "default" : "outline"} aria-pressed={id === grid} onClick={() => setGrid(id)}>
                {GRIDS[id].name}
              </Button>
            ))}
          </div>
          <p className="truncate font-mono text-sm text-faint">
            {data.first.slice(0, 4).map(grouped).join(", ")}, …
          </p>
        </div>

        <div className="grid md:grid-cols-[280px_1fr]">
          <div className="border-b border-border p-5 md:border-b-0 md:border-r">
            <div className="mx-auto max-w-[280px]">
              <GridView grid={grid} p={p} />
            </div>
            <p className="mt-4 text-center font-mono text-sm">
              {point ? (
                <>
                  {p} = {GRIDS[grid].sum(point[1], point[0])}
                </>
              ) : (
                <span className="text-soft">√{p} misses every point</span>
              )}
            </p>
          </div>
          <div className="py-3">
            {data.rows.map((row) => (
              <Row key={row.p} row={row} steps={data.steps} index={index} selected={row.p === p} onSelect={() => setChosen(row.p)} />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6 border-t border-border px-5 py-4">
          <span className="w-36 font-mono text-sm tabular-nums">order a = {data.steps[index]}</span>
          <Slider
            min={0}
            max={data.steps.length - 1}
            step={1}
            value={[index]}
            onValueChange={([i]) => setA(data.steps[i])}
            className="flex-1"
            aria-label="a"
          />
        </div>

        <div className="border-t border-border px-5 py-4">
          <p className="font-mono text-sm">
            <span className="tabular-nums">{data.digits[index].toLocaleString("en-US")}</span>{" "}
            <span className="text-faint">digits at this order, by where they come from</span>
          </p>
          <div className="mt-3 flex h-1.5 bg-muted">
            <span className="h-full bg-foreground" style={{ width: percent(share.forced) }} />
            <span className="h-full bg-faint" style={{ width: percent(share.own) }} />
          </div>
          <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-1 font-mono text-sm">
            {[
              { name: "forced primes", value: share.forced, tone: "bg-foreground" },
              { name: `powers of ${own}`, value: share.own, tone: "bg-faint" },
              { name: "other", value: rest, tone: "border border-border bg-muted" },
            ].map((part) => (
              <div key={part.name} className="flex items-center gap-2">
                <span aria-hidden className={"size-2 " + part.tone} />
                <dt className="text-faint">{part.name}</dt>
                <dd className="tabular-nums">{percent(part.value)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <p className="mt-4 font-mono text-sm text-faint">
        {data.checked} forced-prime checks up to order {A_MAX}: {data.below} below the predicted rate, {data.exact} exactly on it
      </p>
    </div>
  );
}
