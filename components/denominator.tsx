import { useState } from "react";
import { Slider } from "./ui/slider";

const VIEW = 280;
const REACH = 6.5;
const UNIT = VIEW / 2 / REACH;

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const primeFactors = (n: number) => {
  const found: number[] = [];
  for (let p = 2; p <= n; p++) {
    if (n % p === 0) {
      found.push(p);
      while (n % p === 0) n /= p;
    }
  }
  return found;
};
const mod = (v: number, p: number) => ((v % p) + p) % p;

export function Denominator() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(2);
  const [ux, setUx] = useState(1);
  const [uy, setUy] = useState(0);

  const square = a * a + b * b;
  const dot = ux * a + uy * b;
  const shared = gcd(dot, square);
  const top = dot / shared;
  const bottom = square / shared;
  const shadow: [number, number] = [(dot / square) * a, (dot / square) * b];
  const primes = primeFactors(square).filter((p) => gcd(gcd(a, b), p) === 1);
  const alike = primes.map((p) => {
    let k = 1;
    while (k < p && !(mod(k * b, p) === mod(a, p) && mod(-k * a, p) === mod(b, p))) k++;
    return { p, k };
  });
  const px = (x: number) => x * UNIT;
  const py = (y: number) => -y * UNIT;

  return (
    <div className="border border-border bg-card">
      <div className="grid md:grid-cols-[300px_1fr]">
        <div className="border-b border-border p-5 md:border-b-0 md:border-r">
          <svg viewBox={`${-VIEW / 2} ${-VIEW / 2} ${VIEW} ${VIEW}`} className="mx-auto block w-full max-w-[280px]" role="img" aria-label="Two perpendicular arrows on a grid, a grid point, and its shadow on the first arrow">
            {Array.from({ length: 13 * 13 }, (_, k) => (
              <circle key={k} cx={px((k % 13) - 6)} cy={py(Math.floor(k / 13) - 6)} r={1} className="fill-faint" />
            ))}
            <circle r={2.5} className="fill-soft" />
            <line x1={px(-a * 7)} y1={py(-b * 7)} x2={px(a * 7)} y2={py(b * 7)} className="stroke-border" />
            <line x1={0} y1={0} x2={px(b)} y2={py(-a)} className="stroke-soft" strokeWidth={1.5} />
            <line x1={0} y1={0} x2={px(a)} y2={py(b)} className="stroke-foreground" strokeWidth={2} />
            <line x1={px(ux)} y1={py(uy)} x2={px(shadow[0])} y2={py(shadow[1])} className="stroke-soft" strokeDasharray="2 3" />
            <circle cx={px(b)} cy={py(-a)} r={3} className="fill-soft" />
            <circle cx={px(a)} cy={py(b)} r={3.5} className="fill-foreground" />
            <circle cx={px(ux)} cy={py(uy)} r={3.5} className="fill-foreground" />
            <circle cx={px(shadow[0])} cy={py(shadow[1])} r={4} fill="none" className="stroke-foreground" strokeWidth={1.5} />
          </svg>
        </div>
        <dl className="grid content-center grid-cols-[1fr_auto] gap-x-6 gap-y-1.5 p-5 font-mono text-sm">
          <dt className="text-faint">the arrow, and its quarter turn</dt>
          <dd className="text-right tabular-nums">
            ({a}, {b}), ({b}, {-a})
          </dd>
          <dt className="text-faint">the arrow’s length, squared</dt>
          <dd className="text-right tabular-nums">{square}</dd>
          <dt className="text-faint">
            shadow of ({ux}, {uy}) on the arrow
          </dt>
          <dd className="text-right tabular-nums">{dot === 0 ? "the centre" : bottom === 1 ? `${top} × (${a}, ${b})` : `${top}/${bottom} × (${a}, ${b})`}</dd>
          <dt className="border-t border-border pt-1.5 text-faint">primes at which the two arrows look alike</dt>
          <dd className="border-t border-border pt-1.5 text-right tabular-nums">{primes.length ? primes.join(", ") : "none"}</dd>
          {alike.map(({ p, k }) => (
            <dd key={p} className="col-span-2 text-right tabular-nums">
              <span className="text-faint">modulo {p}: </span>
              {k} × ({b}, {-a}) = ({k * b}, {-k * a}) ≡ ({a}, {b})
            </dd>
          ))}
        </dl>
      </div>
      <div className="grid gap-x-10 gap-y-4 border-t border-border px-5 py-4 md:grid-cols-2">
        {[
          { name: "arrow across", value: a, set: setA, min: 1, max: 5 },
          { name: "arrow up", value: b, set: setB, min: 1, max: 5 },
          { name: "point across", value: ux, set: setUx, min: -5, max: 5 },
          { name: "point up", value: uy, set: setUy, min: -5, max: 5 },
        ].map((dial) => (
          <div key={dial.name} className="grid grid-cols-[7rem_2rem_1fr] items-center gap-3 font-mono text-sm">
            <span className="text-faint">{dial.name}</span>
            <span className="text-right tabular-nums">{dial.value}</span>
            <Slider min={dial.min} max={dial.max} step={1} value={[dial.value]} onValueChange={([v]) => dial.set(v)} aria-label={dial.name} />
          </div>
        ))}
      </div>
    </div>
  );
}
