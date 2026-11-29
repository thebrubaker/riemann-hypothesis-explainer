import { useMemo, useState } from "react";
import { FigureFrame } from "./layout";
import { binomialExponent, centralBinomial, lnBig, primesBetween } from "./math";
import { DialSlider } from "./ui/dial";

const W = 640;
const H = 74;
const PAD = 16;

function BigNumber({ value }: { value: bigint }) {
  const digits = value.toString();
  if (digits.length <= 13) return <>{value.toLocaleString("en-US")}</>;
  return (
    <>
      {digits[0]}.{digits.slice(1, 3)} × 10<sup>{digits.length - 1}</sup>
    </>
  );
}

export function Chebyshev() {
  const [n, setN] = useState(10);
  const { binomial, caught, product, factors, fourN } = useMemo(() => {
    const caughtPrimes = primesBetween(n, 2 * n);
    return {
      binomial: centralBinomial(n),
      caught: caughtPrimes,
      product: caughtPrimes.reduce((acc, p) => acc * BigInt(p), 1n),
      factors: primesBetween(1, 2 * n)
        .map((p) => ({ p, e: binomialExponent(n, p) }))
        .filter((f) => f.e > 0),
      fourN: 4n ** BigInt(n),
    };
  }, [n]);

  const sx = (v: number) => PAD + (v / (2 * n)) * (W - PAD * 2);
  const scale = lnBig(fourN);
  const share = lnBig(product) / lnBig(binomial);

  const rows = [
    { key: "primes", name: <>Primes from {n + 1} to {2 * n}, multiplied</>, value: product, accent: true },
    { key: "binom", name: <>Binomial ({2 * n} choose {n})</>, value: binomial, accent: false },
    { key: "ceil", name: <>Upper ceiling 4<sup>{n}</sup></>, value: fourN, accent: false },
  ];

  return (
    <FigureFrame
      visual={
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <svg viewBox={`0 0 ${W} ${H}`} className="block w-full">
            <rect x={sx(n)} y={0} width={sx(2 * n) - sx(n)} height={H - 22} className="fill-muted" />
            <text x={sx(n) + 8} y={14} className="fill-data-1 text-[10px]">
              Primes caught in (2n choose n)
            </text>
            <line x1={PAD} x2={W - PAD} y1={H - 22} y2={H - 22} className="stroke-border" />
            {primesBetween(1, 2 * n).map((p) => (
              <line
                key={p}
                x1={sx(p)}
                x2={sx(p)}
                y1={p > n ? 22 : H - 31}
                y2={H - 22}
                className={p > n ? "stroke-data-1" : "stroke-faint"}
                strokeWidth={p > n ? 1.5 : 1}
              />
            ))}
            {[0, n, 2 * n].map((v, i) => (
              <text
                key={i}
                x={sx(v)}
                y={H - 6}
                textAnchor={i === 0 ? "start" : i === 2 ? "end" : "middle"}
                className="fill-faint text-[11px] tabular-nums"
              >
                {i === 0 ? "0" : i === 1 ? `n = ${n}` : `2n = ${2 * n}`}
              </text>
            ))}
          </svg>

          <div className="border-t border-border px-4 py-3 font-mono text-caption leading-6">
            <span className="text-faint">
              ({2 * n} choose {n}) ={" "}
            </span>
            {factors.map((f, i) => (
              <span key={f.p} className={f.p > n ? "text-data-1" : "text-muted-foreground"}>
                {i > 0 && <span className="text-faint"> · </span>}
                {f.p}
                {f.e > 1 && <sup>{f.e}</sup>}
              </span>
            ))}
          </div>

          <div className="space-y-3 border-t border-border px-4 py-4">
            {rows.map((row) => (
              <div key={row.key} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-4 text-caption">
                  <span className={row.accent ? "text-foreground" : "text-muted-foreground"}>{row.name}</span>
                  <span className="font-mono text-foreground tabular-nums">
                    <BigNumber value={row.value} />
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-control">
                  <div
                    className={row.accent ? "h-full rounded-full bg-data-1" : "h-full rounded-full bg-muted-foreground/60"}
                    style={{ width: `${Math.max(1.5, (lnBig(row.value) / scale) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      }
      panel={
        <>
          <DialSlider label="Size n" min={2} max={100} step={1} value={[n]} onValueChange={([v]) => setN(v)} />

          <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-2 border-t border-border pt-3 text-caption tabular-nums">
            <dt className="text-muted-foreground">Primes caught ({n + 1}..{2 * n})</dt>
            <dd className="text-foreground">{caught.length}</dd>
            <dt className="text-muted-foreground">Target primes’ share</dt>
            <dd className="text-foreground">{Math.round(share * 100)}%</dd>
            <dt className="text-muted-foreground">Smaller-prime leftover</dt>
            <dd className="text-muted-foreground">{100 - Math.round(share * 100)}%</dd>
          </dl>

          <figcaption className="text-caption text-muted-foreground">
            Bars compare length in digits (logarithmic scale). Even as n grows, smaller primes keep taking up a big
            chunk of the number — that leftover baggage is why Chebyshev’s bound stays coarse.
          </figcaption>
        </>
      }
    />
  );
}
