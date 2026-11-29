import { useState } from "react";

// Lines of text per folder in the readable edition of the shortened proof (github.com/lsernau/grh-lean,
// commit 72fead1 of 25 November 2026), counted with wc. Roles follow the headings of its CONTENTS.md.
const NEW = [
  { name: "Enough forms", lines: 59251, role: "Theorem B. Shows there are enough short arrows to fill almost the whole space.", see: "“Filling a space with a few copies” (last step only) and “Folding an endless sum into one cell”" },
  { name: "Short forms", lines: 35318, role: "Theorem A. The ceiling: every arrow is short, by the amount the forced primes guarantee.", see: "“A real determinant, piece by piece”, “Cancelling the half we can’t measure” and “Folding an endless sum into one cell”" },
  { name: "The floor: congruences", lines: 34811, role: "Theorem C. Bounds the primes that can enter the determinant’s denominator.", see: "“Where denominators come from”, “A congruence you can check”, “What a Galois representation remembers” and “Why the cost is a square”" },
  { name: "The floor: the determinant", lines: 21707, role: "Theorem C. The product formula applied to the determinant, one prime at a time.", see: "“A fraction’s size, counted at every prime” and “Why the cost is a square” (the grid of turns)" },
  { name: "The floor: one lift", lines: 17323, role: "Theorem C. What a single link of the chain contributes to the floor.", see: "nothing here yet" },
  { name: "Forced primes", lines: 12391, role: "Why the grid’s numbers are divisible by the primes that stay prime, and at what rate.", see: "“How a grid sorts the primes”, “Shrinking the rounding error”, “Two measurements that almost agree”, “One length, measured three ways” and “No three in a row”" },
  { name: "The reduction", lines: 6153, role: "The frame: a one-sided bound is enough, the prime sum, the final inequality and the square root.", see: "“The curve the proof is about”, “A ceiling with no floor, and one place to hide”, “Cancelling the half we can’t measure” and the proof guide" },
  { name: "Supplement", lines: 4979, role: "Discrete series with a large gap: lower bounds for periods by Laplace’s method.", see: "nothing here yet (the worked examples in “Two measurements that almost agree” and “A real determinant, piece by piece” come from the outline’s appendix, not this folder)" },
];

const KNOWN = [
  { name: "The Weil representation and theta lifts", lines: 34175 },
  { name: "Moduli of abelian varieties", lines: 29422 },
  { name: "General lemmas", lines: 28299 },
  { name: "Adeles, unitary groups, automorphic forms", lines: 27345 },
  { name: "Discrete series", lines: 24620 },
  { name: "Class field theory and Galois cohomology", lines: 23657 },
  { name: "Cohomology of schemes", lines: 20590 },
  { name: "Galois representations", lines: 19133 },
  { name: "p-adic Hodge theory", lines: 17003 },
  { name: "Siegel–Weil and Rallis formulas", lines: 14943 },
  { name: "p-adic comparison theorems", lines: 11766 },
  { name: "GL(n) over finite and local fields", lines: 9565 },
  { name: "Complex multiplication", lines: 8818 },
  { name: "Polynomial representations of GL(n)", lines: 8353 },
  { name: "Cyclotomic fields", lines: 3760 },
  { name: "Analytic number theory", lines: 3545 },
];

const MOST = 59251;
const total = (rows: { lines: number }[]) => rows.reduce((sum, row) => sum + row.lines, 0);
const count = (n: number) => n.toLocaleString("en-US");

export function Lines() {
  const [picked, setPicked] = useState(6);
  const here = NEW[picked];
  return (
    <div className="border border-border bg-card">
      <div className="px-5 py-4">
        <p className="flex items-baseline justify-between font-mono text-sm">
          <span className="text-faint">the new argument</span>
          <span className="tabular-nums">{count(total(NEW))} lines</span>
        </p>
        <div className="mt-3">
          {NEW.map((row, i) => (
            <button
              key={row.name}
              type="button"
              aria-pressed={i === picked}
              onClick={() => setPicked(i)}
              className={
                "grid w-full grid-cols-[minmax(0,13rem)_1fr_4rem] items-center gap-3 border-l-2 py-1.5 pl-3 text-left text-sm outline-none hover:bg-muted/60 focus-visible:bg-muted " +
                (i === picked ? "border-foreground" : "border-transparent")
              }
            >
              <span className={i === picked ? "text-foreground" : "text-soft"}>{row.name}</span>
              <span className="h-2 bg-muted">
                <span className={"block h-full " + (i === picked ? "bg-foreground" : "bg-soft")} style={{ width: `${(row.lines / MOST) * 100}%` }} />
              </span>
              <span className="text-right font-mono tabular-nums">{count(row.lines)}</span>
            </button>
          ))}
        </div>
      </div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 border-t border-border px-5 py-4 text-sm">
        <dt className="font-mono text-faint">what it does</dt>
        <dd className="text-soft">{here.role}</dd>
        <dt className="font-mono text-faint">in this sketchbook</dt>
        <dd className="text-soft">{here.see}</dd>
        <dt className="font-mono text-faint">share</dt>
        <dd className="font-mono tabular-nums">{((here.lines / total(NEW)) * 100).toFixed(1)}% of the new argument</dd>
      </dl>
      <div className="border-t border-border px-5 py-4">
        <p className="flex items-baseline justify-between font-mono text-sm">
          <span className="text-faint">known mathematics the proof had to write out first</span>
          <span className="tabular-nums">{count(total(KNOWN))} lines</span>
        </p>
        <div className="mt-3">
          {KNOWN.map((row) => (
            <div key={row.name} className="grid grid-cols-[minmax(0,13rem)_1fr_4rem] items-center gap-3 py-1 pl-3.5 text-sm">
              <span className="text-faint">{row.name}</span>
              <span className="h-2 bg-muted">
                <span className="block h-full bg-faint" style={{ width: `${(row.lines / MOST) * 100}%` }} />
              </span>
              <span className="text-right font-mono tabular-nums text-faint">{count(row.lines)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
