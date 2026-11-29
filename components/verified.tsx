const TIMELINE: { day: string; what: string }[] = [
  { day: "20 Nov", what: "Levent Alpöge releases the proof as Lean code only: 175,187 files." },
  {
    day: "21 Nov",
    what: "The Lean FRO and the Mathlib Initiative certify both the statement and the proof. A sandboxed rebuild matches byte for byte.",
  },
  { day: "25 Nov", what: "Sernau and colleagues publish a dramatically shorter proof of the same five theorems." },
  {
    day: "26 Nov",
    what: "Six kernel checkers accept the shorter proof — four of them built completely separately from Lean’s own kernel.",
  },
  {
    day: "27 Nov",
    what: "Michael Rubinstein’s human-readable outline reaches version 1.5: 45 pages mapping out how the argument works.",
  },
];

const EDITIONS = [
  { name: "Original release", lines: 15_531_759, note: "20 Nov · 175,187 files" },
  { name: "Readable edition", lines: 299_902, note: "52× shorter" },
  { name: "Compact edition", lines: 76_149, note: "204× shorter in five days" },
];

const SPLIT = { known: 177_492, fresh: 122_410 };

const count = (v: number) => v.toLocaleString("en-US");

export function Verified() {
  const readableTotal = SPLIT.known + SPLIT.fresh;
  const knownPct = (SPLIT.known / readableTotal) * 100;

  return (
    <div className="my-2 grid gap-y-8 border-y border-border py-8 lg:col-span-2 lg:grid-cols-subgrid">
      <div className="space-y-8">
        <ol className="divide-y divide-border border-y border-border">
          {TIMELINE.map((entry) => (
            <li key={entry.day} className="grid grid-cols-[4.75rem_1fr] gap-x-4 py-3.5">
              <span className="pt-0.5 text-caption text-faint tabular-nums">{entry.day}</span>
              <span className="text-prose text-soft">{entry.what}</span>
            </li>
          ))}
        </ol>

        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <div className="space-y-3.5 p-5">
            <p className="text-caption text-muted-foreground">Lines of Lean code across the three releases</p>
            {EDITIONS.map((row) => (
              <div key={row.name} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-4 text-caption">
                  <span className="text-foreground">
                    {row.name} <span className="text-faint">· {row.note}</span>
                  </span>
                  <span className="font-mono text-foreground tabular-nums">{count(row.lines)}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-control">
                  <div
                    className="h-full min-w-[3px] rounded-full bg-foreground"
                    style={{ width: `${(row.lines / EDITIONS[0].lines) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border p-5">
            <p className="text-caption text-muted-foreground">Inside the readable edition (299,902 lines)</p>
            <div className="mt-2.5 flex h-2 overflow-hidden rounded-full bg-control">
              <div className="h-full bg-muted-foreground/70" style={{ width: `${knownPct}%` }} />
              <div className="ml-0.5 h-full flex-1 bg-data-1" />
            </div>
            <div className="mt-3 flex flex-wrap justify-between gap-4 text-caption">
              <span className="text-muted-foreground">
                <span className="font-mono text-foreground tabular-nums">{count(SPLIT.known)}</span> lines of known results
                Mathlib lacked ({Math.round(knownPct)}%)
              </span>
              <span className="text-muted-foreground">
                <span className="font-mono text-data-1 tabular-nums">{count(SPLIT.fresh)}</span> lines of new argument (
                {100 - Math.round(knownPct)}%)
              </span>
            </div>
          </div>
        </div>
      </div>

      <aside className="flex flex-col gap-3 rounded-lg border border-border bg-card/60 px-4 py-3 text-sm leading-6 text-muted-foreground lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:pt-1 lg:text-caption">
        <p className="text-body text-foreground">Machine-checked, not yet human-read</p>
        <p>
          A Lean proof kernel only checks logic — it cannot be fooled by hand-waving, which is why six
          checkers agreeing settles correctness.
        </p>
        <p>
          What is still missing is human intuition: a peer-reviewed paper, a referee report, and mathematicians who have
          internalized every lemma. For now, the Clay Mathematics Institute still lists the problem as open.
        </p>
      </aside>
    </div>
  );
}
