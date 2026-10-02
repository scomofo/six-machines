import { Dimension, ForceArrow, WorkSurface } from "@/components/apparatus";
import { useEffect, useRef, useState } from "react";
import { CompareBar, Job, RangeField, Readouts, Stage } from "@/components/chrome";
import type { LabProps } from "@/lib/course";
import { n1 } from "@/lib/format";

const LENGTH = 12;
const RESIST = 200;
const BLOW = 50;

export function WedgeLab({ passed, onPass }: LabProps) {
  const [thickness, setThickness] = useState(5.5);
  const [pen, setPen] = useState(0);
  const [swings, setSwings] = useState(0);
  const [shakes, setShakes] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current != null) clearTimeout(timer.current);
    },
    [],
  );

  const ma = LENGTH / thickness;
  const drive = RESIST / ma;
  const can = drive <= BLOW + 0.05;
  const hits = Math.round(pen * 4);

  const midY = 196;
  const logX = 300;
  const gap = 4 + pen * thickness * 5.5;
  const len = 150;
  const thickPx = thickness * 11;
  const tipX = logX - 6 + pen * 170;
  const backX = tipX - len;

  function strike() {
    setSwings((count) => count + 1);
    if (timer.current != null) clearTimeout(timer.current);
    timer.current = setTimeout(() => setSwings(0), 200);
    if (pen >= 1) return;
    if (!can) {
      setShakes((count) => count + 1);
      setError(`It binds. This wedge needs a ${n1(drive)} N blow, and yours is ${BLOW} N.`);
      return;
    }
    setError(null);
    const next = Math.min(1, +(pen + 0.25).toFixed(2));
    setPen(next);
    if (next >= 1) onPass();
  }

  const coach = `Too thick. Ideal blow is ${n1(drive)} N. Thin the wedge until ${BLOW} N can drive it.`;
  const readyHint =
    pen >= 1
      ? "The log is open. The thin wedge traded depth for a harder sideways push."
      : hits === 0
        ? "Thin enough. Four blows will seat it."
        : `${hits} of 4 blows seated.`;
  const hint = error ?? (can ? readyHint : coach);

  return (
    <div className="bench-layout">
      <Stage label="Wedge driven into a log" viewBox="0 0 720 380">
        <WorkSurface y={311} />
        <text x="48" y="48" fontSize="13" className="fill-muted">
          A long drive becomes a short, powerful split.
        </text>
        <g className="log-pose" style={{ transform: `translateY(${-gap}px)` }}>
          <LogHalf x={logX} y={midY} top />
        </g>
        <g className="log-pose" style={{ transform: `translateY(${gap}px)` }}>
          <LogHalf x={logX} y={midY} />
        </g>
        <g className="wedge-pose" style={{ transform: `translateX(${pen * 170}px)` }}>
          <g key={`shake-${shakes}`} className={shakes > 0 ? "bind-shake" : undefined}>
            <polygon
              points={`${backX - pen * 170},${midY - thickPx / 2} ${backX - pen * 170},${midY + thickPx / 2} ${tipX - pen * 170},${midY}`}
              className="machine-metal"
            />
            <path
              d={`M${backX - pen * 170 + 4} ${midY - thickPx / 2 + 4}L${tipX - pen * 170 - 12} ${midY}`}
              className="material-highlight"
            />
          </g>
        </g>
        <g className="mallet-follow" style={{ transform: `translateX(${pen * 170}px)` }}>
          <g
            key={`swing-${swings}`}
            className={swings > 0 ? "mallet-swing" : undefined}
            style={{ transformOrigin: "74px 110px", transformBox: "view-box" }}
          >
            <path
              d="M74 110L128 196"
              className="stroke-timber-grain"
              strokeWidth="13"
              strokeLinecap="round"
            />
            <path
              d="M74 110L128 196"
              className="stroke-timber"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <rect x="111" y="173" width="31" height="46" rx="5" className="machine-metal" />
            <path d="M115 178V214" className="material-highlight" />
          </g>
        </g>
        <Dimension x1={backX} x2={tipX} y={300} label="12 cm drive length" />
        <ForceArrow x={backX - 83} y={midY + 50} dx={55} dy={0} label="Drive" />
        <ForceArrow x={565} y={midY - 80 - gap} dy={-38} output />
        <ForceArrow x={565} y={midY + 80 + gap} dy={38} output />
      </Stage>
      <Readouts
        items={[
          { label: "Length", value: `${LENGTH} cm` },
          { label: "Thickness", value: `${n1(thickness)} cm` },
          { label: "Advantage", value: `${n1(ma)}×`, hot: can },
          { label: "Ideal blow", value: `${n1(drive)} N`, hot: can },
        ]}
      />
      <div className="bench-controls">
        <CompareBar
          value={drive}
          mark={BLOW}
          valueLabel="Force the blow must deliver"
          valueText={`${n1(drive)} N`}
          mode="under"
          caption={`Hairline is your ${BLOW} N blow. The bar has to stay at or left of it.`}
        />
        <RangeField
          label="Thickness of the wedge"
          min={1.5}
          max={8}
          step={0.1}
          value={thickness}
          display={`${n1(thickness)} cm`}
          onChange={(value) => {
            setThickness(value);
            setError(null);
          }}
        />
        <Job
          hint={hint}
          tone={error ? "bad" : can ? (passed ? "done" : "ready") : "idle"}
          action="Strike"
          onAction={strike}
          done={passed}
          secondary={pen > 0 ? { label: "Reset the log", onClick: () => setPen(0) } : undefined}
        >
          The log resists with 200 N across the split. Each blow you can deliver is 50 N. Thin the
          wedge until it bites, then drive it home.
        </Job>
      </div>
    </div>
  );
}

function LogHalf({ x, y, top = false }: { x: number; y: number; top?: boolean }) {
  const sign = top ? -1 : 1;
  return (
    <g pointerEvents="none">
      <rect x={x} y={top ? y - 72 : y} width="360" height="72" rx="14" className="machine-wood" />
      <path
        d={`M${x} ${y}A30 72 0 0 ${top ? 1 : 0} ${x + 60} ${y}Z`}
        className="fill-timber stroke-timber-grain"
      />
      {[12, 20, 27].map((r) => (
        <path
          key={r}
          d={`M${x + 30 - r} ${y}A${r} ${r * 2.2} 0 0 ${top ? 1 : 0} ${x + 30 + r} ${y}`}
          className="stroke-timber-grain"
          fill="none"
          strokeWidth="1"
          opacity="0.7"
        />
      ))}
      <path
        d={`M${x + 60} ${y + sign * 8}l64 ${sign * 4} 44 ${-sign * 4} 67 ${sign * 6} 54 ${-sign * 5} 63 ${sign * 3}`}
        fill="none"
        className="stroke-timber-grain"
        strokeWidth="2"
      />
      <path
        d={`M${x + 80} ${y + sign * 47}q80 ${sign * 14} 146 0t115 0`}
        className="material-highlight"
      />
    </g>
  );
}
