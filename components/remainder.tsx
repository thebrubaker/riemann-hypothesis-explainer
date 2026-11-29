import { useEffect, useId, useMemo, useState } from "react";
import { Slider } from "./ui/slider";

const LIMIT = 10_000_000;
const CONSTANT = 0.245609 - 0.5772156649 - 1;
const W = 720;
const H = 260;
const PAD = 48;
const BAND = 0.4;

// R(y) = Σ λ(n)(1/n − 1/y) − log y − c over n ≤ y, for the square grid: λ is 2·log p at odd powers of
// primes p ≡ 3 (mod 4) and log 2 at powers of 2; c is L′/L(1, χ₄) − γ − 1.
let kept: { at: number[]; value: number[] } | null = null;

export function remainder() {
  if (kept) return kept;
  const composite = new Uint8Array(LIMIT + 1);
  const powers: [number, number][] = [];
  for (let k = 2; k <= LIMIT; k *= 2) powers.push([k, Math.LN2]);
  const marks: number[] = [];
  for (let i = 40; i <= 280; i++) marks.push(Math.round(10 ** (i / 40)));
  const at: number[] = [];
  const value: number[] = [];
  let overN = 0;
  let plain = 0;
  let nextPower = 0;
  let nextMark = 0;
  let sorted = false;
  for (let n = 2; n <= LIMIT; n++) {
    if (!composite[n]) {
      if (n <= 3162) for (let k = n * n; k <= LIMIT; k += n) composite[k] = 1;
      if (n % 4 === 3) {
        const weight = 2 * Math.log(n);
        overN += weight / n;
        plain += weight;
        for (let k = n * n * n; k <= LIMIT; k *= n * n) {
          powers.push([k, weight]);
          sorted = false;
        }
      }
    }
    if (!sorted) {
      const rest = powers.slice(nextPower).sort((a, b) => a[0] - b[0]);
      powers.length = nextPower;
      powers.push(...rest);
      sorted = true;
    }
    while (nextPower < powers.length && powers[nextPower][0] === n) {
      overN += powers[nextPower][1] / n;
      plain += powers[nextPower][1];
      nextPower++;
    }
    while (nextMark < marks.length && marks[nextMark] === n) {
      at.push(n);
      value.push(overN - plain / n - Math.log(n) - CONSTANT);
      nextMark++;
    }
  }
  kept = { at, value };
  return kept;
}

const EMPTY = { at: [10], value: [0] };

// Computes after the first paint, so the page shows before the sieve runs.
export function useRemainder() {
  const [data, setData] = useState(kept);
  useEffect(() => {
    if (data) return;
    const timer = window.setTimeout(() => setData(remainder()), 30);
    return () => window.clearTimeout(timer);
  }, [data]);
  return data ?? EMPTY;
}

export function Remainder() {
  const clip = useId();
  const data = useRemainder();
  const [power, setPower] = useState(50);
  const theta = power / 100;
  const sx = (y: number) => PAD + ((Math.log10(y) - 1) / 6) * (W - PAD - 16);
  const sy = (v: number) => 14 + ((BAND - v) / (2 * BAND)) * (H - 44);
  const scaled = data.value.map((v, i) => v * data.at[i] ** theta);
  const line = scaled.map((v, i) => `${i ? "L" : "M"}${sx(data.at[i]).toFixed(1)},${sy(Math.max(-3, Math.min(3, v))).toFixed(1)}`).join("");
  const last = scaled[scaled.length - 1];
  const widest = Math.max(0, ...scaled.slice(40).map(Math.abs));
  const frequency = useMemo(() => {
    let best = 0;
    let most = 0;
    for (let g = 3; g <= 12; g += 0.01) {
      let c = 0;
      let d = 0;
      for (let i = 80; i < data.at.length; i++) {
        const level = data.value[i] * Math.sqrt(data.at[i]);
        c += level * Math.cos(g * Math.log(data.at[i]));
        d += level * Math.sin(g * Math.log(data.at[i]));
      }
      if (c * c + d * d > most) {
        most = c * c + d * d;
        best = g;
      }
    }
    return best;
  }, [data]);

  return (
    <div className="border border-border bg-card">
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label="The remainder multiplied by a power of y, against y on a logarithmic scale">
        <defs>
          <clipPath id={clip}>
            <rect x={PAD} y={8} width={W - PAD - 16} height={H - 38} />
          </clipPath>
        </defs>
        {[-BAND, 0, BAND].map((v) => (
          <g key={v}>
            <line x1={PAD} x2={W - 16} y1={sy(v)} y2={sy(v)} className={v === 0 ? "stroke-soft" : "stroke-border"} strokeDasharray={v === 0 ? undefined : "2 4"} />
            <text x={PAD - 8} y={sy(v) + 4} textAnchor="end" className="fill-faint font-mono text-[11px]">
              {v === 0 ? "0" : v > 0 ? `+${v}` : `−${-v}`}
            </text>
          </g>
        ))}
        <path d={line} fill="none" clipPath={`url(#${clip})`} className="stroke-foreground" strokeWidth={1.5} strokeLinejoin="round" />
        {[1, 2, 3, 4, 5, 6, 7].map((e) => (
          <text key={e} x={sx(10 ** e)} y={H - 8} textAnchor={e === 7 ? "end" : e === 1 ? "start" : "middle"} className="fill-faint font-mono text-[11px]">
            10
            <tspan dy={-5} className="text-[9px]">
              {e}
            </tspan>
          </text>
        ))}
      </svg>
      <div className="flex items-center gap-6 border-t border-border px-5 py-4">
        <span className="w-40 font-mono text-sm tabular-nums">power of y: {theta.toFixed(2)}</span>
        <Slider min={30} max={70} step={1} value={[power]} onValueChange={([v]) => setPower(v)} className="flex-1" aria-label="power of y" />
      </div>
      <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-border px-5 py-4 font-mono text-sm">
        <dt className="text-faint">remainder at ten million</dt>
        <dd className="text-right tabular-nums">{data.value[data.value.length - 1].toExponential(2)}</dd>
        <dt className="text-faint">times ten million to the power {theta.toFixed(2)}</dt>
        <dd className="text-right tabular-nums">{last.toFixed(3)}</dd>
        <dt className="text-faint">widest swing past y = 100</dt>
        <dd className="text-right tabular-nums">{widest.toFixed(3)}</dd>
        <dt className="border-t border-border pt-1 text-faint">frequency of the wobble, measured past y = 1,000</dt>
        <dd className="border-t border-border pt-1 text-right tabular-nums">{frequency.toFixed(2)}</dd>
        <dt className="text-faint">height of the lowest zero for this grid</dt>
        <dd className="text-right tabular-nums">6.02</dd>
      </dl>
    </div>
  );
}
