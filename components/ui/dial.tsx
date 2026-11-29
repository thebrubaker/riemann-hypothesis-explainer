import { ExpandIcon } from "./icons";
import { Collapsible as CollapsiblePrimitive, Slider as SliderPrimitive } from "radix-ui";
import * as React from "react";

import { cn, type CSSVarStyle } from "./cn";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

function DialPanel({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dial-panel" className={cn("flex flex-col gap-1.5", className)} {...props} />;
}

function DialGroup({
  title,
  defaultOpen = true,
  className,
  children,
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.Root> & { title: React.ReactNode }) {
  return (
    <CollapsiblePrimitive.Root
      data-slot="dial-group"
      defaultOpen={defaultOpen}
      className={cn("group/dial flex flex-col", className)}
      {...props}
    >
      <CollapsiblePrimitive.Trigger className="flex h-9 items-center justify-between rounded-md text-control text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/60">
        {title}
        <ExpandIcon className="size-3.5 text-muted-foreground transition-transform group-data-[state=closed]/dial:-rotate-90" />
      </CollapsiblePrimitive.Trigger>
      <CollapsiblePrimitive.Content className="flex flex-col gap-1.5 pb-2">{children}</CollapsiblePrimitive.Content>
    </CollapsiblePrimitive.Root>
  );
}

function DialRow({
  label,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { label: React.ReactNode }) {
  return (
    <div
      data-slot="dial-row"
      className={cn(
        "flex h-9 items-center justify-between gap-3 rounded-lg bg-control px-3 text-control text-muted-foreground",
        className,
      )}
      {...props}
    >
      <span className="truncate">{label}</span>
      <span className="flex min-w-0 items-center gap-2 text-foreground tabular-nums">{children}</span>
    </div>
  );
}

const decimals = (step: number) => (String(step).split(".")[1] ?? "").length;

/** A slider that is its own row: label at the left, value at the right, the amount as a lighter
    fill. The fill starts as a cap the width of the row's corner, so a small amount grows out of
    the corner instead of showing as a sliver. The value can be typed: click it, type, Enter. */
function DialSlider({
  label,
  format,
  className,
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  ...props
}: Omit<React.ComponentProps<typeof SliderPrimitive.Root>, "children"> & {
  label: React.ReactNode;
  format?: (n: number) => string;
}) {
  const [inner, setInner] = React.useState(defaultValue ?? [min]);
  const [draft, setDraft] = React.useState<string | null>(null);
  const shown = value ?? inner;
  const n = shown[0] ?? min;
  const raw = n.toFixed(decimals(step));
  const change = (next: number[]) => {
    setInner(next);
    onValueChange?.(next);
  };
  const commit = () => {
    const typed = Number.parseFloat(draft ?? "");
    if (draft !== null && Number.isFinite(typed)) change([Math.min(max, Math.max(min, typed))]);
    setDraft(null);
  };
  const style: CSSVarStyle = { "--amount": (n - min) / (max - min || 1) };
  return (
    <div data-slot="dial-slider" className={cn("group/slider relative h-9 text-control", className)} style={style}>
      <SliderPrimitive.Root
        value={shown}
        onValueChange={change}
        min={min}
        max={max}
        step={step}
        className="relative flex h-9 w-full cursor-ew-resize touch-none items-center overflow-hidden rounded-lg bg-control select-none has-[[role=slider]:focus-visible]:ring-2 has-[[role=slider]:focus-visible]:ring-ring/60 data-[disabled]:opacity-40"
        {...props}
      >
        <SliderPrimitive.Track className="absolute inset-0">
          <span className="absolute inset-y-0 left-0 w-[calc(var(--radius)+(100%-var(--radius))*var(--amount))] rounded-l-lg bg-control-amount" />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb
          aria-label={typeof label === "string" ? label : undefined}
          className="block h-9 w-px outline-none"
        />
        <span className="pointer-events-none absolute left-3 truncate text-muted-foreground group-hover/slider:text-foreground">
          {label}
        </span>
      </SliderPrimitive.Root>
      <input
        aria-label={typeof label === "string" ? `${label}, typed` : "Typed value"}
        inputMode="decimal"
        value={draft ?? (format ? format(n) : raw)}
        onPointerDown={(e) => e.stopPropagation()}
        onFocus={(e) => {
          const field = e.currentTarget;
          setDraft(raw);
          requestAnimationFrame(() => field.select());
        }}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          const field = e.currentTarget;
          if (e.key === "Enter") field.blur();
          if (e.key === "Escape") {
            setDraft(null);
            requestAnimationFrame(() => field.blur());
          }
        }}
        className="absolute top-1/2 right-1.5 h-6 w-20 -translate-y-1/2 cursor-text rounded-md bg-transparent px-1.5 text-right text-foreground tabular-nums outline-none focus:bg-control-on"
      />
    </div>
  );
}

function DialSegment({
  label,
  options,
  className,
  ...props
}: Omit<React.ComponentProps<typeof ToggleGroup>, "type" | "value" | "defaultValue" | "onValueChange"> & {
  label: React.ReactNode;
  options: readonly string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}) {
  return (
    <div
      data-slot="dial-segment"
      className={cn("flex h-9 items-center justify-between gap-3 rounded-lg bg-control pl-3 text-control text-muted-foreground", className)}
    >
      <span className="truncate">{label}</span>
      <ToggleGroup type="single" className="bg-transparent" {...(props as object)}>
        {options.map((one) => (
          <ToggleGroupItem key={one} value={one}>
            {one}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

function DialSwatch({ color, className, ...props }: React.ComponentProps<"span"> & { color: string }) {
  const style: CSSVarStyle = { "--swatch": color };
  return (
    <span
      data-slot="dial-swatch"
      className={cn("size-4 rounded-[4px] bg-(--swatch) ring-1 ring-foreground/30 ring-inset", className)}
      style={style}
      {...props}
    />
  );
}

/** A curve in a filled well over a quiet grid: a spring, an easing, an envelope.
    `points` run 0 to 1 on both axes, y up; `guide` is a dashed level on the same scale. */
function DialCurve({
  points,
  guide,
  className,
  ...props
}: Omit<React.ComponentProps<"svg">, "points"> & { points: readonly (readonly [number, number])[]; guide?: number }) {
  const y = (v: number) => (1 - v) * 64 + 8;
  const d = points.map(([px, py], i) => `${i ? "L" : "M"}${(px * 100).toFixed(2)},${y(py).toFixed(2)}`).join("");
  return (
    <svg
      data-slot="dial-curve"
      viewBox="0 0 100 80"
      preserveAspectRatio="none"
      aria-hidden
      className={cn("h-20 w-full rounded-lg bg-control", className)}
      {...props}
    >
      {[25, 50, 75].map((x) => (
        <line key={x} x1={x} x2={x} y1={0} y2={80} className="stroke-foreground/8" vectorEffect="non-scaling-stroke" />
      ))}
      {[0, 1].map((v) => (
        <line key={v} x1={0} x2={100} y1={y(v)} y2={y(v)} className="stroke-foreground/8" vectorEffect="non-scaling-stroke" />
      ))}
      {guide !== undefined && (
        <line x1={0} x2={100} y1={y(guide)} y2={y(guide)} className="stroke-foreground/25" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
      )}
      <path d={d} fill="none" className="stroke-foreground" strokeWidth={1.5} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export { DialCurve, DialGroup, DialPanel, DialRow, DialSegment, DialSlider, DialSwatch };
