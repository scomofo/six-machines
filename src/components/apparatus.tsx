import type { MachineId } from "@/lib/course";

// Presentation only: the lab supplies every position and dimension.
export function Bolt({ x, y, r = 4 }: { x: number; y: number; r?: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} className="machine-metal" />
      <path d={`M${x - r / 2} ${y}H${x + r / 2}`} className="stroke-muted" strokeWidth="1.2" />
    </g>
  );
}
export function LoadBlock({
  x,
  y,
  width,
  height,
  label,
  metal = false,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  metal?: boolean;
}) {
  return (
    <g pointerEvents="none">
      <rect
        x={x + 3}
        y={y + 4}
        width={width}
        height={height}
        rx="4"
        className="fill-ink"
        opacity="0.12"
      />
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="4"
        className={metal ? "machine-metal" : "machine-wood"}
      />
      {metal ? (
        <>
          <path
            d={`M${x + 7} ${y + height - 9}H${x + width - 7} M${x + 7} ${y + 9}H${x + width - 7}`}
            className="material-edge"
          />
          <path d={`M${x + 6} ${y + 3}H${x + width - 6}`} className="material-highlight" />
        </>
      ) : (
        <>
          <path
            d={`M${x + 8} ${y + 5}L${x + width - 8} ${y + height - 5} M${x + width - 8} ${y + 5}L${x + 8} ${y + height - 5}`}
            className="crate-brace"
          />
          <path
            d={`M${x + 9} ${y}V${y + height} M${x + width - 9} ${y}V${y + height}`}
            className="crate-band"
          />
        </>
      )}
      <rect
        x={x + width / 2 - 25}
        y={y + height / 2 - 11}
        width="50"
        height="22"
        rx="2"
        className="fill-elevated stroke-line"
      />
      <text
        x={x + width / 2}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="12"
        className="fill-ink font-mono"
      >
        {label}
      </text>
      {[x + 9, x + width - 9].map((cx) => (
        <g key={cx}>
          <Bolt x={cx} y={y + 6} r={2} />
          <Bolt x={cx} y={y + height - 6} r={2} />
        </g>
      ))}
    </g>
  );
}
export function DialMarks({ cx, cy, radius }: { cx: number; cy: number; radius: number }) {
  return (
    <g pointerEvents="none" className="dial-marks">
      <circle cx={cx} cy={cy} r={radius} fill="none" strokeWidth="0.8" />
      {Array.from({ length: 48 }, (_, i) => (
        <path
          key={i}
          d={`M${cx} ${cy - radius}V${cy - radius + (i % 12 === 0 ? 11 : i % 4 === 0 ? 7 : 3)}`}
          transform={`rotate(${i * 7.5} ${cx} ${cy})`}
          strokeWidth={i % 12 === 0 ? 1.5 : 0.7}
        />
      ))}
    </g>
  );
}
export function Rope({ d }: { d: string }) {
  return (
    <g pointerEvents="none">
      <path d={d} className="rope-edge" />
      <path d={d} className="rope-core" />
      <path d={d} className="rope-twist" />
    </g>
  );
}
export function Sheave({
  x,
  y,
  r,
  angle = 0,
}: {
  x: number;
  y: number;
  r: number;
  angle?: number;
}) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} className="machine-metal" strokeWidth="2" />
      <circle cx={x} cy={y} r={r - 4} className="fill-none stroke-muted" strokeWidth="1.2" />
      <g transform={`rotate(${angle} ${x} ${y})`}>
        {[0, 120, 240].map((a) => (
          <path
            key={a}
            d={`M${x} ${y - r + 8}V${y - 8}`}
            transform={`rotate(${a} ${x} ${y})`}
            className="stroke-muted"
            strokeWidth="4"
            strokeLinecap="round"
          />
        ))}
      </g>
      <circle cx={x} cy={y} r="8" className="fill-ink" />
      <Bolt x={x} y={y} r={4} />
    </g>
  );
}
export function ForceArrow({
  x,
  y,
  dx = 0,
  dy = 50,
  label,
  output = false,
}: {
  x: number;
  y: number;
  dx?: number;
  dy?: number;
  label?: string;
  output?: boolean;
}) {
  const angle = Math.round(((Math.atan2(dy, dx) * 180) / Math.PI) * 1000) / 1000;
  return (
    <g pointerEvents="none" className={output ? "force-output" : "force-input"}>
      <path d={`M${x} ${y}l${dx} ${dy}`} fill="none" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M-9 -5L0 0 -9 5"
        transform={`translate(${x + dx} ${y + dy}) rotate(${angle})`}
        fill="none"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {label ? (
        <text x={x + dx + 12} y={y + dy + 4} fontSize="12" stroke="none">
          {label}
        </text>
      ) : null}
    </g>
  );
}
export function Dimension({
  x1,
  x2,
  y,
  label,
  input = false,
}: {
  x1: number;
  x2: number;
  y: number;
  label: string;
  input?: boolean;
}) {
  return (
    <g pointerEvents="none" className={input ? "force-input" : "dimension"}>
      <path
        d={`M${x1} ${y - 4}v8 M${x1} ${y}H${x2} M${x2} ${y - 4}v8`}
        fill="none"
        strokeWidth="1"
      />
      <text x={(x1 + x2) / 2} y={y - 9} textAnchor="middle" fontSize="12" stroke="none">
        {label}
      </text>
    </g>
  );
}
export function WorkSurface({ y, x = 48, width = 624 }: { y: number; x?: number; width?: number }) {
  return (
    <g pointerEvents="none">
      <ellipse
        cx={x + width / 2}
        cy={y + 7}
        rx={width / 2}
        ry="9"
        className="fill-ink"
        opacity="0.06"
      />
      <path d={`M${x} ${y}H${x + width}`} className="stroke-muted" strokeWidth="1" />
      <path d={`M${x} ${y + 3}H${x + width}`} className="stroke-elevated" strokeWidth="2" />
    </g>
  );
}
export function MachineMark({ machine }: { machine: MachineId }) {
  const paths: Record<MachineId, string> = {
    lever: "M5 22H35 M20 23l-6 10h12z M8 13v9 M32 16v6",
    wheel: "M20 6a14 14 0 1 0 0 28 14 14 0 0 0 0-28 M20 12v16 M12 20h16 M20 20l10-10",
    pulley: "M7 5h26 M20 5v5 M12 18a8 8 0 0 1 16 0 M12 18v15h-6 M28 18v16 M13 34h14",
    incline: "M5 32h30 M5 32L31 10v22 M17 21l-4-5 8-7 4 5z",
    wedge: "M4 11h30v8 M4 30h30v-8 M6 20l23-6v12z",
    screw: "M8 6h24 M20 6v28 M14 13l12 4 M14 20l12 4 M14 27l12 4",
  };
  return (
    <svg viewBox="0 0 40 40" className="machine-mark" aria-hidden="true">
      <path
        d={paths[machine]}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
