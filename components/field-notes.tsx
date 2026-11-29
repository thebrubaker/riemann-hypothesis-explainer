import { useId, type MouseEvent } from "react";
import type { Entry } from "./contents";
import { FALSE_TRAILS, LEAD, LEDGER, NOT_CLAIMED, QUESTIONS, ROOMY, SLACK_CAVEAT, SLACK_LEAD, SLACK_SCALES, SOURCE, STOPS, TAKEAWAYS, TIGHT } from "./field-notes-data";
import { SKETCHES } from "./sketches";
import { cn } from "./ui/cn";

export const NOTES_NAV: Entry[] = [
  { id: "takeaways", number: "01", title: "Four takeaways", depth: 0 },
  { id: "ledger", number: "02", title: "What we checked, and what we took on trust", depth: 0 },
  { id: "stops", number: "03", title: "Six stops in the source", depth: 0 },
  { id: "false-trails", title: "Three false trails", depth: 1 },
  { id: "slack", number: "04", title: "Where the proof is tight, and where it has room", depth: 0 },
  { id: "open", number: "05", title: "Still open", depth: 0 },
];

const W = 160;
const H = 72;

function Wave() {
  const ceiling = 14;
  const mid = 42;
  const d = Array.from({ length: 145 }, (_, i) => {
    const t = (i / 144) * 4 * Math.PI;
    const v = 0.5 * Math.sin(1.5 * t) + 0.3 * Math.sin(2.55 * t + 1) + 0.2 * Math.sin(3.6 * t + 2);
    return `${i ? "L" : "M"}${(8 + i).toFixed(1)},${(mid - v * 25).toFixed(1)}`;
  }).join("");
  return (
    <>
      <line x1={0} x2={W} y1={ceiling} y2={ceiling} className="stroke-soft" strokeDasharray="3 3" />
      <path d={d} fill="none" className="stroke-foreground" strokeWidth={1.5} strokeLinejoin="round" />
    </>
  );
}

function Balance() {
  const hatch = useId();
  const shared = 96;
  return (
    <>
      <defs>
        <pattern id={hatch} width={5} height={5} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} x2={0} y1={0} y2={5} className="stroke-faint" strokeWidth={1.5} />
        </pattern>
      </defs>
      <rect x={8} y={18} width={shared} height={12} fill={`url(#${hatch})`} />
      <rect x={8 + shared} y={18} width={22} height={12} className="fill-foreground" />
      <rect x={8} y={42} width={shared} height={12} fill={`url(#${hatch})`} />
      <rect x={8 + shared} y={42} width={36} height={12} className="fill-foreground" />
      <line x1={8 + shared} x2={8 + shared} y1={10} y2={62} className="stroke-soft" strokeDasharray="2 3" />
    </>
  );
}

function Area() {
  const n = 6;
  const cell = 9;
  const x0 = 8;
  const y0 = 9;
  const side = n * cell;
  const lines = [];
  for (let i = 0; i <= n; i++) {
    lines.push(<line key={`v${i}`} x1={x0 + i * cell} x2={x0 + i * cell} y1={y0} y2={y0 + side} className="stroke-faint" />);
    lines.push(<line key={`h${i}`} x1={x0} x2={x0 + side} y1={y0 + i * cell} y2={y0 + i * cell} className="stroke-faint" />);
  }
  const steps = [0, 1, 1, 2, 3, 3, 4, 5, 5, 6];
  let path = `M${x0},${y0 + side}`;
  let col = 0;
  for (let i = 1; i < steps.length; i++) {
    const row = steps[i];
    if (row === steps[i - 1]) col++;
    path += ` H${x0 + Math.min(n, col + 1) * cell}`;
    path += ` V${y0 + side - row * cell}`;
  }
  path += ` H${x0 + side}`;
  const lx = 92;
  const ly = y0 + side;
  return (
    <>
      {lines}
      <path d={path} fill="none" className="stroke-foreground" strokeWidth={1.5} strokeLinejoin="round" />
      <line x1={lx} x2={lx + side} y1={ly} y2={ly} className="stroke-foreground" strokeWidth={1.5} />
      <line x1={lx} x2={lx} y1={ly - 4} y2={ly + 4} className="stroke-foreground" />
      <line x1={lx + side} x2={lx + side} y1={ly - 4} y2={ly + 4} className="stroke-foreground" />
    </>
  );
}

function Arrow({ dx, dy, o }: { dx: number; dy: number; o: [number, number] }) {
  const [ox, oy] = o;
  const tx = ox + dx;
  const ty = oy + dy;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const head = 6;
  const back = (s: number) => `${(tx - ux * head + s * uy * 3.5).toFixed(2)},${(ty - uy * head - s * ux * 3.5).toFixed(2)}`;
  return (
    <>
      <line x1={ox} y1={oy} x2={tx - ux * 2} y2={ty - uy * 2} className="stroke-foreground" strokeWidth={1.5} />
      <path d={`M${back(1)} L${tx},${ty} L${back(-1)} Z`} className="fill-foreground" />
    </>
  );
}

function Arrows() {
  const s = 14;
  const o: [number, number] = [66, 43];
  const dots = [];
  for (let i = -4; i <= 6; i++) {
    for (let j = -2; j <= 2; j++) {
      dots.push(<circle key={`${i},${j}`} cx={o[0] + i * s} cy={o[1] + j * s} r={1} className="fill-faint" />);
    }
  }
  const u = 3.5 / Math.sqrt(5);
  const corner = `M${o[0] + u * 1},${o[1] - u * 2} L${o[0] + u * 1 + u * 2},${o[1] - u * 2 + u * 1} L${o[0] + u * 2},${o[1] + u * 1}`;
  return (
    <>
      {dots}
      <path d={corner} fill="none" className="stroke-soft" />
      <Arrow dx={s} dy={-2 * s} o={o} />
      <Arrow dx={2 * s} dy={s} o={o} />
      <circle cx={o[0]} cy={o[1]} r={2} className="fill-foreground" />
    </>
  );
}

const PICTURES = { wave: Wave, balance: Balance, area: Area, arrows: Arrows };

/** A ledger column's mark: what kind of knowing it is. Solid, ring, dashed ring. */
export function KnowMark({ kind, className }: { kind: 0 | 1 | 2; className?: string }) {
  return (
    <svg viewBox="0 0 10 10" aria-hidden className={cn("size-2.5 shrink-0", className)}>
      {kind === 0 && <circle cx={5} cy={5} r={4} className="fill-foreground" />}
      {kind === 1 && <circle cx={5} cy={5} r={3.5} fill="none" className="stroke-foreground" strokeWidth={1.25} />}
      {kind === 2 && <circle cx={5} cy={5} r={3.5} fill="none" className="stroke-faint" strokeWidth={1.25} strokeDasharray="2 1.6" />}
    </svg>
  );
}

const sketchNumber = (name: string) => SKETCHES.findIndex((s) => s.name === name) + 1;

function Heading({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="scroll-mt-20 text-headline font-light text-foreground lg:col-span-2">
      {children}
    </h2>
  );
}

export function NotesPart({ openSketch }: { openSketch: (n: number) => (event: MouseEvent) => void }) {
  return (
    <>
      <div className="lg:col-span-2">
        <p className="text-label text-faint uppercase">Part 04</p>
        <h1 className="mt-4 text-display font-light text-foreground max-sm:text-headline">Field notes</h1>
      </div>

      <p className="text-prose text-pretty text-foreground lg:col-start-1">{LEAD}</p>

      <section className="mt-10 grid gap-y-6 lg:col-span-2 lg:grid-cols-subgrid">
        <Heading id="takeaways">Four takeaways</Heading>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          {TAKEAWAYS.map((t) => {
            const Picture = PICTURES[t.picture];
            return (
              <li key={t.title} className="flex flex-col rounded-xl border border-border bg-card p-6">
                <svg viewBox={`0 0 ${W} ${H}`} aria-hidden className="block h-[72px] w-40">
                  <Picture />
                </svg>
                <h3 className="mt-6 text-title text-foreground">{t.title}</h3>
                <p className="mt-2 text-prose text-pretty text-soft">{t.text}</p>
                <ul className="mt-auto space-y-1 pt-5">
                  {t.opens.map((name) => {
                    const n = sketchNumber(name);
                    return (
                      <li key={name}>
                        <a
                          href={`?part=sketchbook&sketch=${n}`}
                          onClick={openSketch(n)}
                          className="text-body text-foreground underline decoration-border underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-1 focus-visible:ring-ring"
                        >
                          {name}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-10 grid gap-y-6 lg:col-span-2 lg:grid-cols-subgrid">
        <Heading id="ledger">What we checked, and what we took on trust</Heading>
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-3 lg:col-span-2">
          {LEDGER.map((col, k) => (
            <div key={col.column} className={cn("border-t pt-4", k === 0 ? "border-foreground" : k === 1 ? "border-soft" : "border-dashed border-faint")}>
              <h3 className="flex items-center gap-2 text-body text-foreground">
                <KnowMark kind={k as 0 | 1 | 2} />
                {col.column}
              </h3>
              <ul className={cn("mt-4 space-y-3 text-body text-pretty", k === 0 ? "text-foreground" : k === 1 ? "text-soft" : "text-muted-foreground")}>
                {col.items.map((item) => (
                  <li key={item} className="grid grid-cols-[10px_minmax(0,1fr)] gap-x-2.5">
                    <KnowMark kind={k as 0 | 1 | 2} className="mt-[5px]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-y-6 lg:col-span-2 lg:grid-cols-subgrid">
        <Heading id="stops">Six stops in the source</Heading>
        <p className="text-caption text-muted-foreground lg:col-start-1">{SOURCE}</p>
        <ol className="border-b border-border lg:col-start-1">
          {STOPS.map((s) => (
            <li key={s.where} className="border-t border-border py-4">
              <p className="font-mono text-caption text-muted-foreground [overflow-wrap:anywhere]">{s.where}</p>
              <p className="mt-1.5 text-prose text-pretty text-soft">{s.what}</p>
            </li>
          ))}
        </ol>
        <h3 id="false-trails" className="mt-6 scroll-mt-20 text-title text-foreground lg:col-start-1">
          Three false trails
        </h3>
        <ul className="space-y-2.5 border-l lg:col-start-1 border-border pl-5 text-prose text-pretty text-soft">
          {FALSE_TRAILS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10 grid gap-y-6 lg:col-span-2 lg:grid-cols-subgrid">
        <Heading id="slack">Where the proof is tight, and where it has room</Heading>
        <p className="text-prose text-pretty text-soft lg:col-start-1">{SLACK_LEAD}</p>
        <p className="text-caption text-pretty text-muted-foreground lg:col-start-1">{SLACK_SCALES}</p>
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:col-span-2">
          {[
            { title: "Tight", rows: TIGHT, tight: true },
            { title: "Room to spare", rows: ROOMY, tight: false },
          ].map((list) => (
            <div key={list.title} className={cn("border-t pt-4", list.tight ? "border-t-2 border-foreground" : "border-dashed border-faint")}>
              <h3 className={cn("text-title", list.tight ? "text-foreground" : "text-soft")}>{list.title}</h3>
              <ul className={cn("mt-4", list.tight ? "space-y-3" : "space-y-7")}>
                {list.rows.map((row) => (
                  <li key={row.what} className="grid grid-cols-[10px_minmax(0,1fr)] gap-x-2.5">
                    <KnowMark kind={row.read ? 1 : 2} className="mt-[5px]" />
                    <div>
                      <p className={cn("text-body text-pretty", list.tight ? "text-foreground" : "text-soft")}>{row.what}</p>
                      <p className="mt-1 font-mono text-caption text-muted-foreground [overflow-wrap:anywhere]">{row.where}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="flex flex-wrap gap-x-5 gap-y-1 text-caption text-muted-foreground lg:col-span-2">
          <span className="inline-flex items-center gap-2"><KnowMark kind={1} />read for this page</span>
          <span className="inline-flex items-center gap-2"><KnowMark kind={2} />reported by Gemini Neon, not read here</span>
        </p>
        <p className="text-caption text-pretty text-muted-foreground lg:col-start-1">{SLACK_CAVEAT}</p>
      </section>

      <section className="mt-10 grid gap-y-6 lg:col-span-2 lg:grid-cols-subgrid">
        <Heading id="open">Still open</Heading>
        <ol className="space-y-4 lg:col-start-1">
          {QUESTIONS.map((q, i) => (
            <li key={q} className="grid grid-cols-[2rem_minmax(0,1fr)] items-baseline">
              <span className="font-mono text-caption text-faint tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-prose text-pretty text-soft">{q}</span>
            </li>
          ))}
        </ol>
      </section>

      <p className="mt-10 border-t border-border pt-5 text-caption text-pretty text-muted-foreground lg:col-start-1">{NOT_CLAIMED}</p>
    </>
  );
}
