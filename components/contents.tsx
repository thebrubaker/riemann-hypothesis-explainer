import { useLayoutEffect, useRef, useState } from "react";
import { cn, type CSSVarStyle } from "./ui/cn";

export type Entry = { id: string; title: string; number?: string; depth: 0 | 1; href?: string };

// Where the rail starts and ends: a row's cap height and baseline, per size. Change a row's type or padding and these move.
const SIZES = {
  desk: { row: "py-1 text-body", gap: "mt-1", sub: "-mt-0.5", top: 8.5, end: 10 },
  phone: { row: "py-[11px] text-phone-body", gap: "", sub: "", top: 15.5, end: 17 },
} as const;

export function Contents({
  entries,
  at,
  size = "desk",
  onPick,
}: {
  entries: Entry[];
  at: string;
  size?: keyof typeof SIZES;
  onPick?: (id: string) => void;
}) {
  const s = SIZES[size];
  const list = useRef<HTMLOListElement>(null);
  const [fill, setFill] = useState(0);
  useLayoutEffect(() => {
    const row = at === "" ? null : list.current?.querySelector<HTMLElement>(`[data-entry="${at}"]`);
    setFill(row == null ? 0 : row.offsetTop + row.offsetHeight - s.end - s.top);
  }, [at, s, entries]);
  const rail: CSSVarStyle = { "--rail-top": `${s.top}px`, "--rail-end": `${s.end}px`, "--fill": `${fill}px` };
  return (
    <div className="relative" style={rail}>
      <span aria-hidden className="absolute top-(--rail-top) bottom-(--rail-end) left-0 w-px bg-border" />
      <span aria-hidden className="absolute top-(--rail-top) left-0 h-(--fill) w-px bg-foreground transition-[height] duration-300 ease-out" />
      <ol ref={list} className="relative grid pl-4">
        {entries.map((e, i) => {
          const on = e.id === at;
          return (
            <li key={e.id} data-entry={e.id} className={cn(e.depth === 0 && i > 0 && s.gap, e.depth === 1 && s.sub)}>
              <a
                href={e.href ?? `#${e.id}`}
                aria-current={on ? "location" : undefined}
                onClick={
                  onPick === undefined
                    ? undefined
                    : (ev) => {
                        if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
                        ev.preventDefault();
                        onPick(e.id);
                      }
                }
                className={cn(
                  "-mx-2 grid grid-cols-[1.5rem_minmax(0,1fr)] items-baseline rounded-md px-2 outline-none hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring",
                  s.row,
                  on ? "text-foreground" : "text-muted-foreground",
                )}
              >
                <span className={cn("tabular-nums", on ? "text-foreground" : "text-faint")}>{e.number ?? ""}</span>
                <span>{e.title}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
