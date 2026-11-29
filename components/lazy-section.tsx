import { useEffect, useRef, useState, type ReactNode } from "react";

/** Mounts its children once they come within `margin` of the viewport, and keeps them. Until then it holds `reserve` px. */
export function LazySection({
  children,
  reserve,
  force = false,
  margin = "1200px 0px",
}: {
  children: ReactNode;
  reserve: number;
  force?: boolean;
  margin?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(force);
  useEffect(() => {
    if (force) setShown(true);
  }, [force]);
  useEffect(() => {
    if (shown || !box.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setShown(true);
      },
      { rootMargin: margin },
    );
    io.observe(box.current);
    return () => io.disconnect();
  }, [shown, margin]);
  return (
    <div ref={box} style={shown ? undefined : { minHeight: reserve }}>
      {shown ? children : null}
    </div>
  );
}

/** Scrolls an element to the top and holds it there while content above it mounts, until the reader scrolls or 2 s pass. */
export function land(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView();
  let held = true;
  const stop = () => {
    held = false;
  };
  const opts = { passive: true, once: true } as const;
  window.addEventListener("wheel", stop, opts);
  window.addEventListener("touchstart", stop, opts);
  window.addEventListener("keydown", stop, opts);
  const ro = new ResizeObserver(() => {
    if (held) el.scrollIntoView();
  });
  ro.observe(document.body);
  setTimeout(() => {
    held = false;
    ro.disconnect();
  }, 2000);
}
