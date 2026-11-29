import { ZEROS } from "./math";

const W = 160;
const H = 72;

function Zeros() {
  const x = (height: number) => 8 + ((height - 10) / 42) * 144;
  return (
    <>
      <rect x={0} y={18} width={W} height={36} className="fill-muted" />
      <line x1={0} x2={W} y1={36} y2={36} className="stroke-faint" strokeDasharray="2 4" />
      {ZEROS.slice(0, 10).map((height) => (
        <circle key={height} cx={x(height)} cy={36} r={2.5} className="fill-foreground" />
      ))}
    </>
  );
}

function Trade() {
  const span = Math.log(10_000);
  const x = (u: number) => 8 + u * 144;
  const y = (v: number) => 8 - (v / span) * 56;
  const sum = Array.from({ length: 49 }, (_, i) => {
    const u = i / 48;
    return `${i ? "L" : "M"}${x(u).toFixed(1)},${y(Math.log(Math.exp(-u * span) + Math.exp((u - 1) * span))).toFixed(1)}`;
  }).join("");
  return (
    <>
      <line x1={x(0)} y1={y(0)} x2={x(1)} y2={y(-span)} className="stroke-faint" />
      <line x1={x(1)} y1={y(0)} x2={x(0)} y2={y(-span)} className="stroke-faint" />
      <path d={sum} fill="none" className="stroke-foreground" strokeWidth={1.5} />
      <circle cx={x(0.5)} cy={y(Math.LN2 - span / 2)} r={3} className="fill-foreground" />
    </>
  );
}

function Grid() {
  const dots = [];
  for (let i = 0; i <= 12; i++) {
    for (let j = 0; j <= 4; j++) {
      const reach = (i - 6) ** 2 + (j - 2) ** 2;
      dots.push(
        <circle
          key={`${i},${j}`}
          cx={8 + 12 * i}
          cy={12 + 12 * j}
          r={reach === 5 ? 2.5 : reach === 0 ? 1.75 : 1}
          className={reach === 5 ? "fill-foreground" : reach === 0 ? "fill-soft" : "fill-faint"}
        />,
      );
    }
  }
  return (
    <>
      <circle cx={80} cy={36} r={Math.sqrt(5) * 12} fill="none" className="stroke-soft" />
      {dots}
    </>
  );
}

function Ledger() {
  const rows = [6, 6, 4];
  const lens = [[40, 30, 36, 24, 34, 28], [34, 26, 38, 30, 22, 32], [36, 28, 32, 20]];
  return (
    <>
      {rows.map((count, c) =>
        Array.from({ length: count }, (_, r) => {
          const x = 8 + c * 52;
          const y = 12 + r * 10;
          return (
            <g key={`${c},${r}`}>
              {c === 0 && <circle cx={x + 2.5} cy={y} r={2.5} className="fill-foreground" />}
              {c === 1 && <circle cx={x + 2.5} cy={y} r={2.25} fill="none" className="stroke-foreground" />}
              {c === 2 && <circle cx={x + 2.5} cy={y} r={2.25} fill="none" className="stroke-faint" strokeDasharray="1.5 1.2" />}
              <line x1={x + 9} x2={x + 9 + lens[c][r]} y1={y} y2={y} className={c === 0 ? "stroke-soft" : "stroke-faint"} />
            </g>
          );
        }),
      )}
    </>
  );
}

const MARKS = { question: Zeros, proof: Trade, sketchbook: Grid, notes: Ledger };

export function PartMark({ part, className }: { part: keyof typeof MARKS; className?: string }) {
  const Mark = MARKS[part];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden className={className}>
      <Mark />
    </svg>
  );
}
