import {
  useId,
  useEffect,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from "react";
import * as Slider from "@radix-ui/react-slider";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" }) {
  return (
    <button
      type={type}
      className={cn(
        "press inline-flex h-11 items-center justify-center gap-2 rounded-sm px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "w-full bg-accent text-accent-fg hover:opacity-90 sm:w-auto",
        variant === "ghost" && "bg-transparent text-ink hover:bg-surface",
        className,
      )}
      {...props}
    />
  );
}

export function Segmented<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div
      className="flex flex-wrap gap-1 rounded-md border border-line bg-bg p-1"
      role="tablist"
      aria-label={label}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "h-11 rounded-sm px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
              selected ? "bg-accent text-accent-fg" : "text-muted hover:text-ink",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function RangeField({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}) {
  // Radix discovers its thumb index from the mounted collection. Reserve the
  // track during SSR so its transient hidden form input cannot mismatch HTML.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <div className="block">
      <span className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium">{label}</span>
        <span className="font-mono text-muted tabular-nums">{display}</span>
      </span>
      {mounted ? (
        <Slider.Root
          className="relative mt-1 flex h-11 w-full touch-none items-center px-3"
          min={min}
          max={max}
          step={step}
          value={[value]}
          onValueChange={([next]) => onChange(next ?? value)}
          aria-label={label}
        >
          <Slider.Track className="relative h-1 grow rounded-full bg-line">
            <Slider.Range className="absolute h-full rounded-full bg-accent" />
          </Slider.Track>
          <Slider.Thumb
            aria-label={label}
            className="relative block size-11 rounded-full bg-transparent before:absolute before:top-1/2 before:left-1/2 before:size-5 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-accent before:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          />
        </Slider.Root>
      ) : (
        <div aria-hidden="true" className="relative mt-1 flex h-11 items-center px-3">
          <div className="h-1 w-full rounded-full bg-line" />
        </div>
      )}
    </div>
  );
}

export function Readouts({ items }: { items: { label: string; value: string; hot?: boolean }[] }) {
  return (
    <dl
      className="bench-readouts grid gap-px overflow-hidden rounded-lg border border-line bg-line"
      style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
    >
      {items.map((item) => (
        <div key={item.label} className="bg-elevated px-3 py-3">
          <dt className="text-xs font-medium text-muted">{item.label}</dt>
          <dd
            className={cn(
              "mt-1 font-mono text-lg tabular-nums",
              item.hot ? "text-accent" : "text-ink",
            )}
          >
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function CompareBar({
  value,
  mark,
  valueLabel,
  valueText,
  mode,
  caption,
}: {
  value: number;
  mark: number;
  valueLabel: string;
  valueText: string;
  mode: "under" | "over";
  caption: string;
}) {
  const max = Math.max(value, mark, 0.001) * 1.22;
  const valuePct = Math.min(100, (value / max) * 100);
  const markPct = Math.min(100, (mark / max) * 100);
  const clear = mode === "under" ? value <= mark + 0.051 : value + 0.051 >= mark;
  return (
    <div className="force-budget">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-muted">{valueLabel}</span>
        <span className={cn("font-mono tabular-nums", clear ? "text-ok" : "text-ink")}>
          {valueText}
        </span>
      </div>
      <div className="relative mt-2 h-8">
        <div className="absolute inset-x-0 top-3 h-2 rounded-full bg-line">
          <div
            className={cn("h-full rounded-full", clear ? "bg-ok" : "bg-effort")}
            style={{ width: `${valuePct}%` }}
          />
        </div>
        <div className="absolute top-1 h-6 w-px bg-ink" style={{ left: `${markPct}%` }} />
      </div>
      <p className="mt-1 text-xs text-muted">{caption}</p>
    </div>
  );
}

export function Job({
  children,
  hint,
  tone,
  action,
  onAction,
  done,
  secondary,
}: {
  children: ReactNode;
  hint: string;
  tone: "idle" | "ready" | "bad" | "done";
  action: string;
  onAction: () => void;
  done: boolean;
  secondary?: { label: string; onClick: () => void };
}) {
  return (
    <section
      className={cn("bench-job rounded-xl border border-line bg-elevated p-4", `job-${tone}`)}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-sans text-sm font-medium text-muted">Your experiment</h2>
        {done ? (
          <span className="inline-flex items-center gap-1 text-sm font-medium text-ok">
            <Check className="size-4" aria-hidden="true" />
            Recorded
          </span>
        ) : null}
      </div>
      <p className="mt-2 max-w-xl text-pretty text-ink">{children}</p>
      <p
        role="status"
        className={cn(
          "mt-3 max-w-xl text-sm text-pretty",
          tone === "bad" && "text-warn",
          (tone === "ready" || tone === "done") && "text-ok",
          tone === "idle" && "text-muted",
        )}
      >
        {hint}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button onClick={onAction}>{done ? `${action} again` : action}</Button>
        {secondary ? (
          <Button variant="ghost" onClick={secondary.onClick}>
            {secondary.label}
          </Button>
        ) : null}
      </div>
    </section>
  );
}

export function Stage({
  label,
  viewBox = "0 0 720 400",
  svgRef,
  children,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
}: {
  label: string;
  viewBox?: string;
  svgRef?: RefObject<SVGSVGElement | null>;
  children: ReactNode;
  onPointerMove?: (event: PointerEvent<SVGSVGElement>) => void;
  onPointerUp?: (event: PointerEvent<SVGSVGElement>) => void;
  onPointerCancel?: (event: PointerEvent<SVGSVGElement>) => void;
}) {
  const id = useId();
  const [vx, vy, width, height] = viewBox.split(" ").map(Number);
  return (
    <div className="machine-stage overflow-hidden rounded-xl border border-line bg-elevated">
      <div className="stage-caption">
        <span>WORKSHOP / LIVE MODEL</span>
        <span>
          <i className="legend-effort" /> Input <i className="legend-output" /> Output
        </span>
      </div>
      <svg
        ref={svgRef}
        viewBox={viewBox}
        role="img"
        aria-label={label}
        className="stage-svg block h-auto w-full touch-none select-none"
        style={
          {
            "--machine-wood": `url(#${id}-wood)`,
            "--machine-metal": `url(#${id}-metal)`,
          } as CSSProperties
        }
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      >
        <defs>
          <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="var(--color-elevated)" />
            <stop offset="0.32" stopColor="var(--color-surface)" />
            <stop offset="1" stopColor="var(--color-metal)" />
          </linearGradient>
          <pattern id={`${id}-wood`} width="96" height="24" patternUnits="userSpaceOnUse">
            <rect width="96" height="24" fill="var(--color-timber)" />
            <path
              d="M0 5Q24 1 48 5T96 5 M0 17Q32 23 64 17T96 17"
              fill="none"
              stroke="var(--color-timber-grain)"
              strokeWidth="0.7"
              opacity="0.35"
            />
          </pattern>
          <pattern id={`${id}-grid`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M24 0H0V24"
              fill="none"
              stroke="var(--color-line)"
              strokeWidth="0.55"
              opacity="0.6"
            />
          </pattern>
        </defs>
        <rect
          x={vx}
          y={vy}
          width={width}
          height={height}
          fill={`url(#${id}-grid)`}
          pointerEvents="none"
        />
        <rect
          x={vx + 16}
          y={vy + 16}
          width={width - 32}
          height={height - 32}
          rx="4"
          fill="none"
          className="stroke-line"
          strokeWidth="0.6"
          pointerEvents="none"
        />
        {children}
      </svg>
    </div>
  );
}
