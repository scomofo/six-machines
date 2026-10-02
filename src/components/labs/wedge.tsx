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
    <div className="space-y-6">
      <Stage label="Wedge driven into a log" viewBox="0 0 720 380">
        <g className="log-pose" style={{ transform: `translateY(${-gap}px)` }}>
          <rect
            x={logX}
            y={midY - 72}
            width={360}
            height={72}
            rx={14}
            className="machine-wood"
            strokeWidth={2}
          />
        </g>
        <g className="log-pose" style={{ transform: `translateY(${gap}px)` }}>
          <rect
            x={logX}
            y={midY}
            width={360}
            height={72}
            rx={14}
            className="machine-wood"
            strokeWidth={2}
          />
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
        <g
          key={`swing-${swings}`}
          className={swings > 0 ? "mallet-swing" : undefined}
          style={{ transformOrigin: "92px 150px", transformBox: "view-box" }}
        >
          <rect x={48} y={132} width={72} height={26} rx={6} className="machine-metal" />
          <rect x={78} y={158} width={10} height={64} rx={3} className="machine-wood" />
        </g>
      </Stage>
      <Readouts
        items={[
          { label: "Length", value: `${LENGTH} cm` },
          { label: "Thickness", value: `${n1(thickness)} cm` },
          { label: "Advantage", value: `${n1(ma)}×`, hot: can },
          { label: "Ideal blow", value: `${n1(drive)} N`, hot: can },
        ]}
      />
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
  );
}
