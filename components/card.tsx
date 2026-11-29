import { useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { LOOP, primeEstimates } from "./length-math";

// The link card: one loop of the estimate from sketch 04 drawing itself. Opened with ?card, filmed through
// window.__seek(t), and shot at ?card&t=7.5 for the still.
const PERIOD = 10;
const DRAWN = 6.5;
const HELD = 8.5;
const LOW = 2.47;
const HIGH = 2.78;
const W = 1000;
const H = 300;

type Film = { __seek?: (t: number) => void; __length?: number; __ready?: () => boolean };

const ease = (u: number) => 1 - (1 - u) ** 2.2;

export function Card() {
  const primes = useMemo(() => primeEstimates(), []);
  const [time, setTime] = useState(() => Number(new URLSearchParams(window.location.search).get("t") ?? 7.5));
  const [fonts, setFonts] = useState(false);

  useEffect(() => {
    document.fonts.ready.then(() => setFonts(true));
    const film = window as Film;
    film.__length = PERIOD * 3;
    film.__seek = (t) => flushSync(() => setTime(t % PERIOD));
    return () => {
      delete film.__seek;
      delete film.__length;
    };
  }, []);
  useEffect(() => {
    (window as Film).__ready = () => fonts;
  }, [fonts]);

  const last = primes.limit.length - 1;
  const drawn = time < DRAWN ? ease(time / DRAWN) : 1;
  const shown = time < 0.4 ? time / 0.4 : time > HELD ? Math.max(0, 1 - (time - HELD) / (PERIOD - HELD - 0.1)) : 1;
  const at = Math.round(drawn * last);
  const x = (i: number) => (i / last) * W;
  const y = (loop: number) => H - ((loop - LOW) / (HIGH - LOW)) * H;
  const line = primes.loop.map((loop, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(loop).toFixed(1)}`).join("");

  const text = primes.loop[at].toFixed(6);
  const truth = LOOP.toFixed(6);
  let same = 0;
  while (same < text.length && text[same] === truth[same]) same++;

  return (
    <div className="dark">
      <div className="theme-night fixed inset-0 flex flex-col bg-background px-[6vw] pt-[9vh] pb-[8vh] text-foreground">
        <p className="text-[1.25vw] uppercase tracking-[0.24em] text-faint">Riemann, 1859 · Alpöge &amp; Claude, 2026</p>
        <h1 className="mt-[2.5vh] text-[7vw] leading-none font-light tracking-[-0.025em]">The Riemann Hypothesis</h1>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="mt-[6vh] min-h-0 w-full flex-1" aria-hidden>
          <clipPath id="card-drawn">
            <rect x={0} y={0} width={x(at)} height={H} />
          </clipPath>
          <line x1={0} x2={W} y1={y(LOOP)} y2={y(LOOP)} vectorEffect="non-scaling-stroke" className="stroke-faint" strokeWidth={1.5} />
          <g style={{ opacity: shown }}>
            <path d={line} fill="none" clipPath="url(#card-drawn)" vectorEffect="non-scaling-stroke" strokeLinejoin="round" className="stroke-foreground" strokeWidth={2.5} />
          </g>
        </svg>
        <div className="mt-[3vh] flex items-baseline justify-between font-mono text-[1.5vw] tabular-nums" style={{ opacity: shown }}>
          <span className="text-faint">primes counted up to {primes.limit[at].toLocaleString("en-US")}</span>
          <span>
            {text.slice(0, same)}
            <span className="text-faint">{text.slice(same)}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
