import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Contents, type Entry } from "./components/contents";
import { parseAsInteger, parseAsString, parseAsStringLiteral } from "nuqs";
import { useRouteState } from "@theruntime/sdk";
import { ProofPart, QuestionPart } from "./components/guide-parts";
import { NOTES_NAV, NotesPart } from "./components/field-notes";
import { PartMark } from "./components/part-marks";
import { PROOF_STEPS } from "./components/proof-machine";
import { LazySection, land } from "./components/lazy-section";
import { SketchMap } from "./components/sketch-map";
import { SKETCHES } from "./components/sketches";
import { cn, type CSSVarStyle } from "./components/ui/cn";
import { BackIcon, ExpandIcon, GoIcon } from "./components/ui/icons";
import { PhoneSheet } from "./components/ui/phone/sheet";

const PART_IDS = ["question", "proof", "sketchbook", "notes"] as const;
type PartId = (typeof PART_IDS)[number];

const PARTS: { id: PartId; title: string; blurb: string }[] = [
  {
    id: "question",
    title: "What it claims",
    blurb:
      "Start here for a refresher. Two interactive figures show why the primes behave like waves and what Riemann’s line at ½ means.",
  },
  {
    id: "proof",
    title: "The 2026 proof",
    blurb:
      "Jump here if you already know the hypothesis. A six-step walkthrough of the argument, and what the machine checkers verified.",
  },
  {
    id: "sketchbook",
    title: "Claude’s sketchbook",
    blurb:
      "Small experiments where Claude, the AI that built these pages, works through pieces of the proof and recomputes its numbers.",
  },
  {
    id: "notes",
    title: "Field notes",
    blurb:
      "What this exploration found, what it checked for itself, and what is still open. Read this if you want the short version.",
  },
];

const QUESTION_NAV: Entry[] = [
  { id: "staircase", number: "01", title: "Primes as waves", depth: 0 },
  { id: "zeta", number: "02", title: "The zeta function", depth: 0 },
];

const PROOF_NAV: Entry[] = [
  { id: "proof", number: "01", title: "The 2026 proof", depth: 0 },
  ...PROOF_STEPS.map((s) => ({ id: s.id, title: s.title, depth: 1 as const })),
  { id: "verified", number: "02", title: "Checked by machine", depth: 0 },
];

const num = (i: number) => String(i + 1).padStart(2, "0");

function useNav() {
  const [part, setPart] = useRouteState("part", parseAsStringLiteral(PART_IDS));
  const [, setSketch] = useRouteState("sketch", parseAsInteger);
  const [, setGrid] = useRouteState("grid", parseAsString);
  const [, setP] = useRouteState("p", parseAsInteger);
  const go = (next: PartId | null) => (event?: MouseEvent) => {
    if (event && (event.metaKey || event.ctrlKey || event.shiftKey)) return;
    event?.preventDefault();
    setSketch(null);
    setGrid(null);
    setP(null);
    setPart(next);
    window.scrollTo({ top: 0 });
  };
  return { part, go };
}

function useReading(ref: React.RefObject<HTMLElement | null>, items: Entry[]) {
  const [state, setState] = useState({ progress: 0, active: items[0]?.id ?? "" });

  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const span = el.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
      const progress = span <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / span));
      let active = items[0]?.id ?? "";
      for (const item of items) {
        const node = document.getElementById(item.id);
        if (node && node.getBoundingClientRect().top < Math.min(window.innerHeight * 0.35, 320)) {
          active = item.id;
        }
      }
      setState({ progress, active });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref, items]);

  return state;
}

export function App() {
  const { part, go } = useNav();
  if (!part) return <Index go={go} />;
  return <Part part={part} go={go} />;
}

function Index({ go }: { go: ReturnType<typeof useNav>["go"] }) {
  return (
    <main className="min-h-full bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-6 pt-20 pb-28 sm:px-8 sm:pt-28">
        <h1 className="text-display font-light text-foreground max-sm:text-headline">The Riemann Hypothesis</h1>
        <p className="mt-5 max-w-xl text-prose text-pretty text-soft">
          In November 2026 Levent Alpöge announced a machine-checked proof, found with Claude, of one of the most
          famous open problems in mathematics, 167 years after Riemann posed it. There are four ways in.
        </p>
        <ol className="mt-14 border-b border-border">
          {PARTS.map((p, i) => (
            <li key={p.id} className="border-t border-border">
              <a
                href={`?part=${p.id}`}
                onClick={go(p.id)}
                className="group -mx-3 grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-5 rounded-lg px-3 py-7 outline-none transition-colors hover:bg-control/60 focus-visible:ring-1 focus-visible:ring-ring sm:grid-cols-[3.5rem_minmax(0,1fr)_10rem_auto] sm:gap-x-6 sm:py-9"
              >
                <PartMark part={p.id} className="col-start-2 block w-40 self-start sm:col-start-3 sm:row-start-1 sm:self-center" />
                <span className="col-start-1 row-start-2 font-mono text-caption text-faint tabular-nums sm:row-start-1">{num(i)}</span>
                <span className="col-start-2 row-start-2 sm:row-start-1">
                  <span className="block text-headline font-light text-foreground">
                    {p.title}
                  </span>
                  <span className="mt-2 block max-w-xl text-prose text-pretty text-soft">{p.blurb}</span>
                </span>
                <GoIcon className="col-start-3 row-start-2 size-4 self-center text-faint transition-colors group-hover:text-foreground sm:col-start-4 sm:row-start-1" />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}

function Part({ part, go }: { part: PartId; go: ReturnType<typeof useNav>["go"] }) {
  const index = PARTS.findIndex((p) => p.id === part);
  const next = PARTS[(index + 1) % PARTS.length];

  return (
    <div className="min-h-full bg-background text-foreground">
      {part === "sketchbook" ? <SketchbookPart go={go} /> : <GuidePart part={part} go={go} />}
      {part === "notes" ? (
        <nav aria-label="Back to the start" className="mx-auto max-w-3xl px-6 pb-28 sm:px-8">
          <a
            href="?"
            onClick={go(null)}
            className="group -mx-3 grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-3 rounded-lg border-t border-border px-3 py-8 outline-none transition-colors hover:bg-control/60 focus-visible:ring-1 focus-visible:ring-ring sm:grid-cols-[3.5rem_minmax(0,1fr)]"
          >
            <BackIcon className="size-4 self-center text-faint transition-colors group-hover:text-foreground" />
            <span className="text-headline font-light text-foreground">The Riemann Hypothesis</span>
          </a>
        </nav>
      ) : (
        <nav aria-label="Next part" className="mx-auto max-w-3xl px-6 pb-28 sm:px-8">
          <a
            href={`?part=${next.id}`}
            onClick={go(next.id)}
            className="group -mx-3 grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-x-3 rounded-lg border-t border-border px-3 py-8 outline-none transition-colors hover:bg-control/60 focus-visible:ring-1 focus-visible:ring-ring sm:grid-cols-[3.5rem_minmax(0,1fr)_auto]"
          >
            <span className="font-mono text-caption text-faint tabular-nums">{num(PARTS.indexOf(next))}</span>
            <span className="text-headline font-light text-foreground">{next.title}</span>
            <GoIcon className="size-4 self-center text-faint transition-colors group-hover:text-foreground" />
          </a>
        </nav>
      )}
    </div>
  );
}

function Bar({ part, go, contents }: { part: PartId; go: ReturnType<typeof useNav>["go"]; contents?: ReactNode }) {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-sidebar">
      <div className="mx-auto flex h-12 max-w-[1248px] items-center justify-between gap-4 px-6 text-body sm:px-8">
        <a
          href="?"
          onClick={go(null)}
          aria-label="The Riemann Hypothesis"
          className={cn(
            "flex min-w-0 items-center gap-2 text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground",
            contents !== undefined && "max-lg:shrink-0",
          )}
        >
          <BackIcon className="size-4 shrink-0" />
          <span className={cn("truncate", contents !== undefined && "max-lg:hidden")}>The Riemann Hypothesis</span>
        </a>
        {contents !== undefined && <div className="flex min-w-0 flex-1 lg:hidden">{contents}</div>}
        <nav aria-label="Parts" className="flex shrink-0 items-center gap-1">
          {PARTS.map((p, i) => (
            <a
              key={p.id}
              href={`?part=${p.id}`}
              onClick={go(p.id)}
              aria-current={p.id === part ? "page" : undefined}
              className={cn(
                "rounded-md px-2 py-1 outline-none transition-colors hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring",
                p.id === part ? "bg-control text-foreground" : "text-muted-foreground",
              )}
            >
              <span className="font-mono tabular-nums sm:hidden">{num(i)}</span>
              <span className="max-sm:hidden">{p.title}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function ReadBar({ progress }: { progress: number }) {
  const barStyle: CSSVarStyle = { "--read": `${progress * 100}%` };
  return <span className="fixed top-12 left-0 z-10 -mt-px h-px w-(--read) bg-foreground" style={barStyle} />;
}

function GuidePart({ part, go }: { part: "question" | "proof" | "notes"; go: ReturnType<typeof useNav>["go"] }) {
  const article = useRef<HTMLElement>(null);
  const items = part === "question" ? QUESTION_NAV : part === "proof" ? PROOF_NAV : NOTES_NAV;
  const [, setPart] = useRouteState("part", parseAsStringLiteral(PART_IDS));
  const [, setSketch] = useRouteState("sketch", parseAsInteger);
  const openSketch = (n: number) => (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    setSketch(n);
    setPart("sketchbook");
    window.scrollTo({ top: 0 });
  };
  const { progress, active } = useReading(article, items);
  const toQuestion: ReactNode = (
    <a
      href="?part=question"
      onClick={go("question")}
      className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
    >
      the first part
    </a>
  );

  return (
    <>
      <Bar part={part} go={go} contents={<ContentsButton entries={items} at={active} />} />
      <ReadBar progress={progress} />
      <div className="mx-auto grid max-w-[1248px] gap-x-12 px-6 pt-14 pb-20 sm:px-8 lg:grid-cols-[196px_minmax(0,40rem)_264px]">
        <nav aria-label="Contents" className="sticky top-24 self-start pt-[1.5px] max-lg:hidden">
          <Contents entries={items} at={active} />
        </nav>

        <article ref={article} className="grid gap-y-6 lg:col-span-2 lg:grid-cols-subgrid">
          {part === "question" ? <QuestionPart /> : part === "proof" ? <ProofPart toQuestion={toQuestion} /> : <NotesPart openSketch={openSketch} />}
        </article>
      </div>
    </>
  );
}

/** Below desk width the index lives in a sheet, opened from the section named in the bar. */
function ContentsButton({ entries, at, onPick }: { entries: Entry[]; at: string; onPick?: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const [going, setGoing] = useState<string | null>(null);
  useEffect(() => {
    if (open || going === null) return;
    if (onPick) onPick(going);
    else document.getElementById(going)?.scrollIntoView();
    setGoing(null);
  }, [open, going, onPick]);
  const entry = entries.find((e) => e.id === at) ?? entries[0];
  const parent = entry.depth === 1 ? undefined : entry.number;
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Contents. You are in ${parent ? `${parent} ` : ""}${entry.title}`}
        className="-mx-2 flex min-w-0 items-center gap-1.5 rounded-md px-2 py-1 text-foreground outline-none focus-visible:ring-1 focus-visible:ring-ring"
      >
        {parent !== undefined && <span className="mr-0.5 text-faint tabular-nums">{parent}</span>}
        <span className="truncate">{entry.title}</span>
        <ExpandIcon className="size-4 shrink-0 text-faint" />
      </button>
      <PhoneSheet open={open} onClose={() => setOpen(false)} title="Contents" description="The sections of this part. Pick one to go to it.">
        <nav aria-label="Contents" className="mt-3 pb-2">
          <Contents
            entries={entries}
            at={entry.id}
            size="phone"
            onPick={(id) => {
              setGoing(id);
              setOpen(false);
            }}
          />
        </nav>
      </PhoneSheet>
    </>
  );
}

// Measured heights of each sketch's body (title excluded), desk and phone, so the page holds its length before a sketch mounts.
const RESERVE: [number, number][] = [
  [1250, 1700], [1350, 1900], [1590, 2530], [1390, 1780], [1560, 1880], [1470, 2100], [1620, 2230], [2050, 3250], [1330, 1900], [1280, 1800], [1400, 2120], [1170, 1550], [1300, 1900], [1270, 1580], [1400, 2110], [1300, 1850], [1900, 2540],
];

const SKETCH_NAV: Entry[] = SKETCHES.map((sketch, i) => ({
  id: `sketch-${i + 1}`,
  number: num(i),
  title: sketch.name,
  depth: 0,
}));

function SketchbookPart({ go }: { go: ReturnType<typeof useNav>["go"] }) {
  const [linked, setLinked] = useRouteState("sketch", parseAsInteger);
  const [target] = useState(() => (linked !== null && linked >= 1 && linked <= SKETCHES.length ? linked : null));
  const article = useRef<HTMLElement>(null);
  const { progress, active } = useReading(article, SKETCH_NAV);
  const desk = typeof window !== "undefined" && window.innerWidth >= 640;
  useEffect(() => {
    if (target !== null && target > 1) land(`sketch-${target}`);
    if (linked !== null) setLinked(null);
  }, []);

  return (
    <>
      <Bar part="sketchbook" go={go} contents={<ContentsButton entries={SKETCH_NAV} at={active} onPick={land} />} />
      <ReadBar progress={progress} />
      <div className="mx-auto grid max-w-[1248px] gap-x-12 px-6 pt-14 pb-20 sm:px-8 lg:grid-cols-[196px_minmax(0,40rem)_264px]">
        <nav aria-label="Contents" className="sticky top-24 self-start pt-[1.5px] max-lg:hidden">
          <Contents entries={SKETCH_NAV} at={active} onPick={land} />
        </nav>
        <article ref={article} className="grid max-w-3xl gap-y-24 lg:col-span-2">
          <section aria-label="Map of the sketches">
            <SketchMap />
            <p className="mt-7 max-w-xl text-prose text-soft">
              Start at the top to see what the proof traps, follow the lower half to see how it builds the ceiling
              without ever looking at a zero, and click any box to open its sketch.
            </p>
          </section>
          {SKETCHES.map((sketch, i) => (
            <section key={sketch.name} aria-labelledby={`sketch-${i + 1}-title`}>
              <div id={`sketch-${i + 1}`} className="scroll-mt-20">
                <p className="text-label text-faint uppercase">{num(i)} · {SKETCHES[i].group}</p>
                <h2 id={`sketch-${i + 1}-title`} className="mt-2 text-headline font-light text-foreground">
                  {sketch.name}
                </h2>
              </div>
              <LazySection reserve={(RESERVE[i] ?? [1500, 2200])[desk ? 0 : 1]} force={i === 0 || i + 1 === target}>
                <div className="[&>article>header>h1]:hidden">{sketch.view}</div>
              </LazySection>
            </section>
          ))}
        </article>
      </div>
    </>
  );
}
