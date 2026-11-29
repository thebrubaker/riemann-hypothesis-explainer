import type { ReactNode } from "react";
import { cn } from "./ui/cn";

export type Grasp = "textbook" | "outlined" | "lean";

export const GRASP_META: Record<Grasp, { short: string; detail: string }> = {
  textbook: {
    short: "Textbook math",
    detail: "Classical result, taught in standard textbooks.",
  },
  outlined: {
    short: "In the outline",
    detail: "Worked through in Rubinstein's human-readable outline.",
  },
  lean: {
    short: "Lean only",
    detail: "Verified by Lean checkers; human write-up is still a sketch.",
  },
};

export function ProseBlock({
  children,
  note,
  lede = false,
}: {
  children: ReactNode;
  note?: ReactNode;
  lede?: boolean;
}) {
  return (
    <div className="grid gap-y-3 lg:col-span-2 lg:grid-cols-subgrid">
      <p className={cn("text-prose text-pretty", lede ? "text-foreground" : "text-soft")}>{children}</p>
      {note !== undefined && (
        <aside className="relative pl-6 text-prose text-pretty text-muted-foreground lg:pt-1.5 lg:pl-0 lg:text-caption">
          <span aria-hidden className="absolute top-[7.5px] bottom-[9px] left-0 w-px bg-border lg:hidden" />
          {note}
        </aside>
      )}
    </div>
  );
}

/** A quotation set off from the running text: indented 24 px, its opening mark hanging in the indent. */
export function Quotation({ children, by }: { children: ReactNode; by: ReactNode }) {
  return (
    <figure className="py-2 pl-6 lg:col-start-1">
      <blockquote className="text-prose text-pretty text-foreground">
        <p className="relative">
          <span aria-hidden className="absolute right-full">“</span>
          {children}
          <span aria-hidden>”</span>
        </p>
      </blockquote>
      <figcaption className="mt-3 text-caption text-muted-foreground">{by}</figcaption>
    </figure>
  );
}

export function FigureFrame({
  visual,
  panel,
  className,
}: {
  visual: ReactNode;
  panel: ReactNode;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "my-2 grid gap-y-6 border-y border-border py-8 lg:col-span-2 lg:grid-cols-subgrid lg:items-start",
        className,
      )}
    >
      <div className="min-w-0">{visual}</div>
      <div className="flex min-w-0 flex-col gap-4">{panel}</div>
    </figure>
  );
}

export function GraspBadge({ grasp }: { grasp: Grasp }) {
  return (
    <span className="inline-flex items-center gap-2 text-caption text-muted-foreground">
      <span
        aria-hidden
        className="relative inline-block size-2.5 shrink-0 rounded-[2px] border border-muted-foreground bg-background"
      >
        {grasp !== "lean" && (
          <span
            className={cn(
              "absolute inset-y-0 left-0 bg-foreground",
              grasp === "textbook" ? "w-full" : "w-1/2",
            )}
          />
        )}
      </span>
      <span>{GRASP_META[grasp].short}</span>
    </span>
  );
}

export function StepHeading({
  id,
  number,
  title,
  source,
  grasp,
}: {
  id: string;
  number: number;
  title: string;
  source: string;
  grasp: Grasp;
}) {
  return (
    <div id={id} className="mt-10 scroll-mt-20 lg:col-span-2 lg:grid lg:grid-cols-subgrid">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="text-label text-faint uppercase">Step {number}</span>
          <span className="text-caption text-faint">{source}</span>
        </div>
        <h3 className="mt-2 text-headline font-light text-foreground">{title}</h3>
      </div>
      <div className="mt-2 flex items-start lg:mt-0 lg:justify-start lg:pt-1">
        <GraspBadge grasp={grasp} />
      </div>
    </div>
  );
}

export function Power({ e }: { e: number }) {
  if (e === 0) return <>1</>;
  if (e === 1) return <>10</>;
  return (
    <>
      10
      <tspan dy={-4.5} className="text-[9px]">
        {e < 0 ? "−" : ""}
        {Math.abs(e)}
      </tspan>
    </>
  );
}

export function KeySwatch({
  className,
  width = 1.75,
  dash,
}: {
  className: string;
  width?: number;
  dash?: string;
}) {
  return (
    <svg width={22} height={8} aria-hidden className="shrink-0">
      <line x1={0} x2={22} y1={4} y2={4} className={className} strokeWidth={width} strokeDasharray={dash} />
    </svg>
  );
}

export const whole = (v: number) => Math.round(v).toLocaleString("en-US");
