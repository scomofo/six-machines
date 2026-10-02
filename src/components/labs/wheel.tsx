import { DialMarks, LoadBlock } from "@/components/apparatus";
import { useRef, useState, type PointerEvent } from "react";
import { CompareBar, Job, RangeField, Readouts, Stage } from "@/components/chrome";
import type { LabProps } from "@/lib/course";
import { n1 } from "@/lib/format";
import { useMotion } from "@/lib/motion";
import { clientToSvg, shortestDelta } from "@/lib/svg";

const CX = 252;
const CY = 188;
const AXLE = 20;
const LOAD = 80;
const BUDGET = 20;

export function WheelLab({ passed, onPass }: LabProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const thetaRef = useRef(0);
  const last = useRef<number | null>(null);
  const canRef = useRef(false);
  const onPassRef = useRef(onPass);
  onPassRef.current = onPass;
  const play = useMotion();
  const [ratio, setRatio] = useState(2.5);
  const [theta, setTheta] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const effort = LOAD / ratio;
  const can = effort <= BUDGET + 0.05;
  canRef.current = can;
  const wheelR = AXLE * ratio;
  const turns = theta / (2 * Math.PI);
  const pose = theta - Math.PI / 2;
  const bucketY = 324 - Math.min(turns, 1) * 120;
  const hx = CX + Math.cos(pose) * wheelR;
  const hy = CY + Math.sin(pose) * wheelR;

  function commit(next: number) {
    const bounded = Math.max(0, next);
    thetaRef.current = bounded;
    setTheta(bounded);
    if (canRef.current && bounded >= Math.PI * 2 - 0.03) onPassRef.current();
  }

  function onDown(event: PointerEvent<SVGCircleElement>) {
    const svg = svgRef.current;
    if (!svg) return;
    play.cancel();
    svg.setPointerCapture(event.pointerId);
    const p = clientToSvg(svg, event.clientX, event.clientY);
    last.current = Math.atan2(p.y - CY, p.x - CX);
    if (!canRef.current)
      setError(`The axle still needs ${n1(effort)} N. Widen the wheel until 20 N is enough.`);
  }

  function onMove(event: PointerEvent<SVGSVGElement>) {
    if (last.current == null || !svgRef.current) return;
    const p = clientToSvg(svgRef.current, event.clientX, event.clientY);
    const angle = Math.atan2(p.y - CY, p.x - CX);
    const delta = shortestDelta(last.current, angle);
    last.current = angle;
    if (!canRef.current) return;
    setError(null);
    commit(thetaRef.current + delta);
  }

  function onUp() {
    last.current = null;
  }

  function turn() {
    if (!can) {
      setError(`It will not budge. Ideal pull is ${n1(effort)} N, and you have ${BUDGET} N.`);
      return;
    }
    setError(null);
    const start = thetaRef.current;
    play(
      start,
      start + Math.PI * 2,
      800,
      (value) => {
        thetaRef.current = value;
        setTheta(value);
      },
      () => {
        if (thetaRef.current >= Math.PI * 2 - 0.03) onPassRef.current();
      },
    );
  }

  const coach = `Advantage is ${n1(ratio)}×. The bucket is 80 N, so you need at least 4× before a 20 N pull will lift it.`;
  const readyHint =
    turns >= 1
      ? `The bucket is up. Your hand traveled ${n1(ratio)}× farther than the rope.`
      : "20 N is enough. Turn the wheel once around.";
  const hint = error ?? (can ? readyHint : coach);

  return (
    <div className="space-y-6">
      <Stage
        label="Wheel and axle lifting a bucket"
        viewBox="0 0 720 400"
        svgRef={svgRef}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <DialMarks cx={CX} cy={CY} radius={wheelR + 18} />
        <text x={430} y={42} fontSize={13} className="fill-muted">
          Clockwise winds the rope
        </text>
        <line x1={CX + AXLE} y1={CY} x2={600} y2={CY} className="stroke-ink" strokeWidth={2} />
        <line x1={600} y1={CY} x2={600} y2={bucketY} className="stroke-ink" strokeWidth={2} />
        <circle cx={600} cy={CY} r={10} className="fill-elevated stroke-ink" strokeWidth={2} />
        {[0, 1, 2, 3, 4, 5].map((spoke) => {
          const a = pose + (spoke * Math.PI) / 3;
          return (
            <line
              key={spoke}
              x1={CX + Math.cos(a) * (AXLE + 4)}
              y1={CY + Math.sin(a) * (AXLE + 4)}
              x2={CX + Math.cos(a) * (wheelR - 6)}
              y2={CY + Math.sin(a) * (wheelR - 6)}
              className="stroke-metal"
              strokeWidth={4}
            />
          );
        })}
        <circle cx={CX} cy={CY} r={wheelR} className="fill-none stroke-ink" strokeWidth={8} />
        <circle cx={CX} cy={CY} r={AXLE} className="fill-elevated stroke-accent" strokeWidth={6} />
        <line
          x1={CX}
          y1={CY}
          x2={hx}
          y2={hy}
          className="stroke-ink"
          strokeWidth={4}
          strokeLinecap="round"
        />
        <circle cx={hx} cy={hy} r={14} className="control-knob fill-accent" />
        <circle
          cx={CX}
          cy={CY}
          r={wheelR + 24}
          fill="transparent"
          className="cursor-grab"
          onPointerDown={onDown}
        />
        <path
          d={`M572 ${bucketY}Q600 ${bucketY - 32}628 ${bucketY}`}
          fill="none"
          className="stroke-muted"
          strokeWidth={2}
        />
        <LoadBlock x={560} y={bucketY} width={80} height={52} label="80 N" metal />
      </Stage>
      <Readouts
        items={[
          { label: "Wheel / axle", value: `${n1(ratio)}×` },
          { label: "Advantage", value: `${n1(ratio)}×`, hot: can },
          { label: "Ideal pull", value: `${n1(effort)} N`, hot: can },
          { label: "Turns", value: n1(Math.min(turns, 9)) },
        ]}
      />
      <CompareBar
        value={effort}
        mark={BUDGET}
        valueLabel="Ideal pull"
        valueText={`${n1(effort)} N`}
        mode="under"
        caption={`Hairline is your ${BUDGET} N pull. The bar has to stay at or left of it.`}
      />
      <RangeField
        label="Wheel radius"
        min={2}
        max={8}
        step={0.1}
        value={ratio}
        display={`${n1(ratio)}× the axle`}
        onChange={(value) => {
          play.cancel();
          last.current = null;
          thetaRef.current = 0;
          setTheta(0);
          setRatio(value);
          setError(null);
        }}
      />
      <Job
        hint={hint}
        tone={error ? "bad" : can ? (passed ? "done" : "ready") : "idle"}
        action="Turn once"
        onAction={turn}
        done={passed}
      >
        The bucket is 80 N. Your pull is 20 N. Size the wheel, then turn clockwise one full
        revolution. Counterclockwise unwinds; the bucket stops at its starting floor. Changing
        radius starts a fresh trial. The bucket travel is schematic; the radius ratio is drawn to
        scale.
      </Job>
    </div>
  );
}
