import { useState } from "react";
import { Slider } from "./ui/slider";

const VIEW = 260;

export function Turns() {
  const [links, setLinks] = useState(5);
  const [wanted, setWanted] = useState(9);
  const area = links * links;
  const turns = Math.min(wanted, area);
  const cell = (VIEW - 20) / links;
  const at = (v: number) => 10 + v * cell;
  const full = Math.floor(turns / links);
  const part = turns % links;
  const row = (r: number) => (r < full ? links : r === full ? part : 0);

  let path = `M${at(0)},${at(links)}`;
  for (let r = links - 1; r >= 0; r--) path += `H${at(row(r))}V${at(r)}`;
  path += `H${at(links)}`;

  return (
    <div className="border border-border bg-card">
      <div className="grid md:grid-cols-[300px_1fr]">
        <div className="border-b border-border p-5 md:border-b-0 md:border-r">
          <svg viewBox={`0 0 ${VIEW} ${VIEW}`} className="mx-auto block w-full max-w-[260px]" role="img" aria-label={`A path crossing a ${links} by ${links} grid, ${turns} squares crossed`}>
            {Array.from({ length: area }, (_, k) => {
              const r = Math.floor(k / links);
              const c = k % links;
              return <rect key={k} x={at(c)} y={at(r)} width={cell} height={cell} className={c < row(r) ? "fill-muted stroke-border" : "fill-none stroke-border"} />;
            })}
            <path d={`M${at(0)},${at(links)}V${at(0)}H${at(links)}`} fill="none" className="stroke-faint" strokeDasharray="3 3" />
            <path d={`M${at(0)},${at(links)}H${at(links)}V${at(0)}`} fill="none" className="stroke-faint" strokeDasharray="3 3" />
            <path d={path} fill="none" className="stroke-foreground" strokeWidth={2} strokeLinejoin="round" />
          </svg>
          <p className="mt-4 text-center font-mono text-sm text-soft">
            {turns} of {area} squares crossed
          </p>
        </div>
        <div className="flex flex-col justify-center gap-4 p-5 font-mono text-sm">
          {[
            { name: "gain: one share per link", value: links, tone: "bg-foreground" },
            { name: "cost: one exchange per square", value: area, tone: "bg-faint" },
          ].map((bar) => (
            <div key={bar.name}>
              <p className="flex justify-between">
                <span className="text-faint">{bar.name}</span>
                <span className="tabular-nums">{bar.value}</span>
              </p>
              <div className="mt-2 h-2 bg-muted">
                <div className={"h-full " + bar.tone} style={{ width: `${(bar.value / 144) * 100}%` }} />
              </div>
            </div>
          ))}
          <p className="text-faint">
            cost ÷ gain <span className="text-foreground tabular-nums">{links}</span>
          </p>
        </div>
      </div>
      <div className="grid gap-x-10 gap-y-4 border-t border-border px-5 py-4 md:grid-cols-2">
        <div className="grid grid-cols-[6.5rem_2.5rem_1fr] items-center gap-3 font-mono text-sm">
          <span className="text-faint">links</span>
          <span className="tabular-nums">{links}</span>
          <Slider min={2} max={12} step={1} value={[links]} onValueChange={([v]) => setLinks(v)} aria-label="links" />
        </div>
        <div className="grid grid-cols-[6.5rem_2.5rem_1fr] items-center gap-3 font-mono text-sm">
          <span className="text-faint">turns made</span>
          <span className="tabular-nums">{turns}</span>
          <Slider min={0} max={area} step={1} value={[turns]} onValueChange={([v]) => setWanted(v)} aria-label="turns made" />
        </div>
      </div>
    </div>
  );
}
