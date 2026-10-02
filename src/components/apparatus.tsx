// Presentation only: the lab supplies every position and dimension.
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
        x={x}
        y={y}
        width={width}
        height={height}
        rx="6"
        className={metal ? "machine-metal" : "machine-wood"}
      />
      <path
        d={`M${x + 4} ${y + 9}V${y + height - 7} M${x + width - 4} ${y + 9}V${y + height - 7}`}
        className="material-edge"
      />
      <path d={`M${x + 7} ${y + 3}H${x + width - 7}`} className="material-highlight" />
      <rect
        x={x + width / 2 - 26}
        y={y + height / 2 - 11}
        width="52"
        height="22"
        rx="3"
        className="fill-elevated"
        opacity="0.9"
      />
      <text
        x={x + width / 2}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="13"
        className="fill-ink"
      >
        {label}
      </text>
      {[x + 9, x + width - 9].map((cx) => (
        <circle key={cx} cx={cx} cy={y + height - 7} r="1.5" className="fill-muted" />
      ))}
    </g>
  );
}

export function DialMarks({ cx, cy, radius }: { cx: number; cy: number; radius: number }) {
  return (
    <g pointerEvents="none" className="dial-marks">
      <circle cx={cx} cy={cy} r={radius} fill="none" strokeWidth="0.8" />
      {Array.from({ length: 24 }, (_, i) => (
        <path
          key={i}
          d={`M${cx} ${cy - radius}V${cy - radius + (i % 6 === 0 ? 9 : 4)}`}
          transform={`rotate(${i * 15} ${cx} ${cy})`}
          strokeWidth={i % 6 === 0 ? 1.5 : 0.8}
        />
      ))}
    </g>
  );
}
