import type { PointerEvent } from "react";
import { Bolt, ForceArrow, LoadBlock, Rope, Sheave, WorkSurface } from "@/components/apparatus";
import { compoundPulleyGeometry, PULLEY_SCALE as SCALE } from "@/lib/pulley";
import { n1 } from "@/lib/format";

export function PulleyRig({
  strands,
  rope = 0,
  onDown,
}: {
  strands: number;
  rope?: number;
  onDown?: (event: PointerEvent) => void;
}) {
  return (
    <g data-pulley-rig data-supporting-strands={strands}>
      <rect x="80" y="26" width="560" height="20" rx="3" className="machine-wood" />
      {[100, 620].map((x) => (
        <g key={x}>
          <rect x={x - 12} y="23" width="24" height="26" rx="2" className="machine-metal" />
          <Bolt x={x} y={36} />
        </g>
      ))}
      <WorkSurface y={380} />
      {strands === 1 ? (
        <Fixed rope={rope} onDown={onDown} />
      ) : strands === 2 ? (
        <Movable rope={rope} onDown={onDown} />
      ) : (
        <Compound strands={strands} rope={rope} onDown={onDown} />
      )}
      <text x="48" y="400" fontSize="13" className="fill-muted">
        {strands} supporting {strands === 1 ? "strand" : "strands"} · advantage {strands}×
      </text>
    </g>
  );
}
function LoadBox({ x, y }: { x: number; y: number }) {
  return (
    <g data-pulley-load transform={`translate(${x} ${y})`}>
      <LoadBlock x={-44} y={0} width={88} height={52} label="200 N" metal />
    </g>
  );
}

function Hand({ x, y, onDown }: { x: number; y: number; onDown?: (event: PointerEvent) => void }) {
  return (
    <g onPointerDown={onDown} className={onDown ? "cursor-grab" : undefined}>
      <circle cx={x} cy={y} r={22} className="control-knob fill-effort" />
      <text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={12}
        className="fill-accent-fg"
        pointerEvents="none"
      >
        Pull
      </text>
      <circle cx={x} cy={y} r={36} fill="transparent" />
    </g>
  );
}

function Fixed({ rope, onDown }: { rope: number; onDown?: (event: PointerEvent) => void }) {
  const loadY = 286 - rope * SCALE;
  const handY = 150 + rope * SCALE;
  return (
    <g>
      <path d="M300 46V78" className="stroke-metal" strokeWidth="10" />
      <Sheave x={300} y={78} r={30} angle={(((rope * SCALE) / 30) * 180) / Math.PI} />
      <Rope d={`M270 ${loadY}V78A30 30 0 0 1 330 78V${handY}`} />
      <LoadBox x={270} y={loadY} />
      <Hand x={330} y={handY} onDown={onDown} />
      <ForceArrow x={369} y={handY - 35} dy={54} label="Pull down" />
      <g data-supporting-strand>
        <ForceArrow x={270} y={loadY - 45} dy={-34} output />
      </g>
      <text x="440" y="155" className="fill-muted" fontSize="13">
        A change of direction.
      </text>
      <text x="440" y="178" className="fill-accent font-mono" fontSize="16">
        1 supporting strand
      </text>
    </g>
  );
}
function Movable({ rope, onDown }: { rope: number; onDown?: (event: PointerEvent) => void }) {
  const pulleyY = 292 - (rope / 2) * SCALE;
  const handY = 150 - rope * SCALE;
  return (
    <g>
      <Bolt x={218} y={40} r={6} />
      <path d={`M246 ${pulleyY}v38`} className="stroke-metal" strokeWidth="8" />
      <Sheave x={246} y={pulleyY} r={28} angle={(((-rope * SCALE) / 56) * 180) / Math.PI} />
      <Rope d={`M218 40V${pulleyY}A28 28 0 0 0 274 ${pulleyY}V${handY}`} />
      <LoadBox x={246} y={pulleyY + 30} />
      <Hand x={274} y={handY} onDown={onDown} />
      <ForceArrow x={313} y={handY + 35} dy={-54} label="Pull up" />
      {[218, 274].map((x) => (
        <g key={x} data-supporting-strand>
          <ForceArrow x={x} y={pulleyY - 46} dy={-32} output />
        </g>
      ))}
      <text x="425" y="220" className="fill-muted" fontSize="13">
        The wheel rises with the load.
      </text>
      <text x="425" y="244" className="fill-accent font-mono" fontSize="16">
        2 supporting strands
      </text>
    </g>
  );
}

function Compound({
  strands,
  rope,
  onDown,
}: {
  strands: number;
  rope: number;
  onDown?: (event: PointerEvent) => void;
}) {
  const g = compoundPulleyGeometry(strands, rope);
  const fixed = g.sheaves.filter((s) => !s.travelling);
  const lower = g.sheaves.filter((s) => s.travelling);
  const upperLeft = fixed[0].x - 34;
  const lowerLeft = g.odd ? g.startX - 12 : lower[0].x - 34;
  const lowerRight = lower[lower.length - 1].x + 34;
  return (
    <g>
      <path
        d={`M${(fixed[0].x + fixed[fixed.length - 1].x) / 2} 46V80`}
        className="stroke-metal"
        strokeWidth="9"
      />
      <rect
        x={upperLeft}
        y="47"
        width={fixed[fixed.length - 1].x + 34 - upperLeft}
        height="64"
        rx="12"
        className="machine-metal"
      />
      <rect
        x={lowerLeft}
        y={g.blockY - 32}
        width={lowerRight - lowerLeft}
        height="64"
        rx="12"
        className="machine-metal"
      />
      {g.sheaves.map((s, i) => (
        <Sheave
          key={i}
          x={s.x}
          y={s.y}
          r={25}
          angle={((((s.travelling ? -1 : 1) * (i + 1) * g.risePixels) / 25) * 180) / Math.PI}
        />
      ))}
      <Rope d={g.path} />
      <Bolt x={g.startX} y={g.odd ? g.blockY : 40} r={5} />
      <path d={`M${g.loadX} ${g.blockY + 32}v12`} className="stroke-metal" strokeWidth="6" />
      <LoadBox x={g.loadX} y={g.loadY} />
      <Hand x={g.handX} y={g.handY} onDown={onDown} />
      <ForceArrow x={g.handX + 42} y={g.handY - 25} dy={50} label={`${n1(g.effort)} N`} />
      {g.supports.map((s) => (
        <g key={s.x} data-supporting-strand>
          <ForceArrow x={s.x} y={g.blockY - 52} dy={-32} output />
        </g>
      ))}
      <text x="412" y="350" className="fill-accent" fontSize="13">
        {strands} strands share 200 N
      </text>
    </g>
  );
}
