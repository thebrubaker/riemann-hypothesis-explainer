import type { ReactNode } from "react";
import { SKETCHES } from "./sketches";

type Stop = { open: string; label: string; role?: string };

const to = (name: string) => {
  const query = new URLSearchParams(typeof window === "undefined" ? "" : window.location.search);
  query.set("sketch", String(SKETCHES.findIndex((sketch) => sketch.name === name) + 1));
  return `?${query}`;
};

function Box({ stop }: { stop: Stop }) {
  return (
    <a
      href={to(stop.open)}
      className="block min-w-0 flex-1 basis-40 border border-border bg-card px-3 py-2.5 outline-none hover:border-soft focus-visible:border-foreground"
    >
      <span className="block text-sm text-foreground">{stop.label}</span>
      {stop.role && <span className="mt-0.5 block text-caption text-faint">{stop.role}</span>}
    </a>
  );
}

function Then({ children }: { children: ReactNode }) {
  return (
    <span className="flex shrink-0 items-center gap-1.5 px-1 text-caption text-faint sm:max-w-[7.5rem] sm:flex-col sm:text-center">
      <span aria-hidden className="sm:order-2">
        <span className="sm:hidden">↓</span>
        <span className="max-sm:hidden">→</span>
      </span>
      <span>{children}</span>
    </span>
  );
}

function Row({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">{children}</div>;
}

function Zone({ name, children }: { name: string; children: ReactNode }) {
  return (
    <section className="space-y-2.5">
      <p className="text-label text-faint uppercase">{name}</p>
      {children}
    </section>
  );
}

export function SketchMap() {
  return (
    <div className="space-y-7">
      <Zone name="The world of the zeros">
        <Row>
          <Box stop={{ open: "The curve the proof is about", label: "The prime error is a wave" }} />
          <Then>a growing wave must hit a ceiling</Then>
          <Box stop={{ open: "A ceiling with no floor, and one place to hide", label: "A ceiling traps every zero" }} />
        </Row>
      </Zone>

      <div className="flex items-center gap-4">
        <span className="h-px flex-1 border-t border-dashed border-soft" />
        <span className="text-caption text-soft">↑ only one thing crosses here: a ceiling of 1/√x</span>
        <span className="h-px flex-1 border-t border-dashed border-soft" />
      </div>

      <Zone name="Sorting primes on a grid">
        <Row>
          <Box stop={{ open: "How a grid sorts the primes", label: "A grid sorts the primes" }} />
          <Then>compare size with primes</Then>
          <Box stop={{ open: "Two measurements that almost agree", label: "Size almost matches the primes" }} />
          <Then>why they match</Then>
          <Box stop={{ open: "One length, measured three ways", label: "Both measure one length" }} />
        </Row>
        <Row>
          <Box stop={{ open: "Shrinking the rounding error", label: "A high order shrinks the rounding", role: "why the grid’s numbers beat Chebyshev’s" }} />
        </Row>
      </Zone>

      <Zone name="The squeeze">
        <Row>
          <Box stop={{ open: "A real determinant, piece by piece", label: "A real determinant keeps the unknown half" }} />
          <Then>so cancel it instead</Then>
          <Box stop={{ open: "Cancelling the half we can’t measure", label: "Cancel the unknown, chain the links" }} />
        </Row>
        <Row>
          <Box stop={{ open: "No three in a row", label: "Sparse spots avoid collisions", role: "keeps both sides equal" }} />
          <Box stop={{ open: "Folding an endless sum into one cell", label: "Unfold a sum into cells", role: "shows the arrows are short" }} />
          <Box stop={{ open: "Filling a space with a few copies", label: "A few copies fill the space", role: "supplies enough arrows" }} />
        </Row>
      </Zone>

      <Zone name="The floor and the square-root wall">
        <Row>
          <Box stop={{ open: "A fraction’s size, counted at every prime", label: "The product formula sets a floor" }} />
          <Then>needs denominators bounded</Then>
          <Box stop={{ open: "Where denominators come from", label: "Look-alike arrows make denominators" }} />
          <Then>at primes where things match</Then>
          <Box stop={{ open: "A congruence you can check", label: "Two lists match modulo 691" }} />
        </Row>
        <Row>
          <Box stop={{ open: "What a Galois representation remembers", label: "Galois matrices track each prime", role: "the tool that bounds those matches" }} />
          <Then>and the bound costs</Then>
          <Box stop={{ open: "Why the cost is a square", label: "Coupled links cost a square", role: "which caps the chain at √x links" }} />
        </Row>
      </Zone>

      <Row>
        <Box stop={{ open: "Where the proof’s lines are", label: "Where the proof’s lines are", role: "how much of the proof all of this covers" }} />
      </Row>
    </div>
  );
}
