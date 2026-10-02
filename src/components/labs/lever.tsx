import { Bolt, Dimension, ForceArrow, LoadBlock, WorkSurface } from "@/components/apparatus";
import { useRef, useState, type PointerEvent } from "react";
import { CompareBar, Job, RangeField, Readouts, Segmented, Stage } from "@/components/chrome";
import type { LabProps } from "@/lib/course";
import { clamp, n1 } from "@/lib/format";
import { useMotion } from "@/lib/motion";
import { clientToSvg, rot } from "@/lib/svg";

type Klass = "1" | "2" | "3";

const BEAM = 2;
const LOAD = 120;
const BUDGET = 40;
const LEFT = 110;
const RIGHT = 630;
const BEAM_Y = 196;
const SPAN = RIGHT - LEFT;

function xOf(meters: number) {
  return LEFT + (meters / BEAM) * SPAN;
}

export function LeverLab({ passed, onPass }: LabProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const drag = useRef<Klass | null>(null);
  const play = useMotion();
  const [klass, setKlass] = useState<Klass>("1");
  const [fulcrum, setFulcrum] = useState(1);
  const [loadPos, setLoadPos] = useState(1.3);
  const [effortPos, setEffortPos] = useState(1.4);
  const [angle, setAngle] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const loadArm = klass === "1" ? fulcrum : klass === "2" ? loadPos : BEAM;
  const effortArm = klass === "1" ? BEAM - fulcrum : klass === "2" ? BEAM : effortPos;
  const ma = effortArm / loadArm;
  const effort = LOAD / ma;
  const gain = loadArm / effortArm;
  const ready = klass === "3" ? gain + 0.02 >= 2 : effort <= BUDGET + 0.05;

  const pivotX = klass === "1" ? xOf(fulcrum) : xOf(0);
  const pivot = { x: pivotX, y: BEAM_Y };
  const loadX = klass === "2" ? xOf(loadPos) : klass === "3" ? RIGHT : LEFT;
  const youX = klass === "3" ? xOf(effortPos) : RIGHT;
  const loadPt = rot(loadX, BEAM_Y, pivot.x, pivot.y, angle);
  const youPt = rot(youX, BEAM_Y, pivot.x, pivot.y, angle);

  function resetPose() {
    play.cancel();
    setAngle(0);
    setError(null);
  }

  function metersFromEvent(event: PointerEvent) {
    const svg = svgRef.current;
    if (!svg) return null;
    const p = clientToSvg(svg, event.clientX, event.clientY);
    return ((p.x - LEFT) / SPAN) * BEAM;
  }

  function onDown(which: Klass) {
    return (event: PointerEvent) => {
      drag.current = which;
      svgRef.current?.setPointerCapture(event.pointerId);
      resetPose();
    };
  }

  function onMove(event: PointerEvent<SVGSVGElement>) {
    if (!drag.current) return;
    const meters = metersFromEvent(event);
    if (meters == null) return;
    if (drag.current === "1") setFulcrum(clamp(meters, 0.35, 1.65));
    if (drag.current === "2") setLoadPos(clamp(meters, 0.4, 1.6));
    if (drag.current === "3") setEffortPos(clamp(meters, 0.4, 1.6));
  }

  function onUp() {
    drag.current = null;
  }

  function choose(next: Klass) {
    setKlass(next);
    resetPose();
  }

  function lift() {
    if (!ready) {
      setError(
        klass === "3"
          ? `The load only moves ${n1(gain)}× as far as your hand. Get to 2×.`
          : `It does not rise. This setup still asks for ${n1(effort)} N.`,
      );
      setAngle(0);
      return;
    }
    setError(null);
    const target = klass === "1" ? 7 : -8;
    play(0, target, 480, setAngle, onPass);
  }

  const coach =
    klass === "3"
      ? `Reach is ${n1(gain)}×. Move your hand toward the fulcrum until the load travels at least twice as far.`
      : `Ideal effort is ${n1(effort)} N. You can give ${BUDGET} N. ${
          klass === "1"
            ? "Slide the fulcrum toward the crate."
            : "Slide the crate toward the wheel."
        }`;
  const readyHint =
    klass === "3"
      ? `The load will travel ${n1(gain)}× farther than your hand.`
      : `This clears. Your hand moves ${n1(ma)}× as far as the crate.`;

  const hint = error ?? (ready ? readyHint : coach);
  const tone = error ? "bad" : ready ? (passed ? "done" : "ready") : "idle";

  return (
    <div className="bench-layout">
      <Segmented
        label="Class of lever"
        value={klass}
        onChange={choose}
        options={[
          { value: "1", label: "Class 1" },
          { value: "2", label: "Class 2" },
          { value: "3", label: "Class 3" },
        ]}
      />
      <p className="text-sm text-pretty text-muted">
        {klass === "1" && "Fulcrum between the load and you. A crowbar or a seesaw."}
        {klass === "2" &&
          "Load between the fulcrum and you. A wheelbarrow. The effort arm is the whole beam."}
        {klass === "3" &&
          "You between the fulcrum and the load. Tweezers, a fishing rod. You spend force to buy reach."}
      </p>
      <Stage
        label="Lever beam with a movable fulcrum, load, and effort"
        viewBox="0 0 720 340"
        svgRef={svgRef}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <WorkSurface y={248} />
        <Dimension x1={loadX} x2={pivotX} y={91} label={`Load arm · ${n1(loadArm)} m`} />
        <Dimension x1={pivotX} x2={youX} y={115} label={`Effort arm · ${n1(effortArm)} m`} input />
        <g transform={`rotate(${angle} ${pivot.x} ${pivot.y})`} pointerEvents="none">
          <rect
            x={LEFT - 9}
            y={BEAM_Y - 10}
            width={SPAN + 18}
            height="20"
            rx="5"
            className="machine-metal"
          />
          <path d={`M${LEFT} ${BEAM_Y - 6}H${RIGHT}`} className="material-highlight" />
          {Array.from({ length: 21 }, (_, i) => (
            <path
              key={i}
              d={`M${LEFT + i * 26} ${BEAM_Y + 4}v${i % 5 === 0 ? 5 : 3}`}
              className="stroke-muted"
              strokeWidth="1"
            />
          ))}
          <Bolt x={LEFT} y={BEAM_Y} />
          <Bolt x={RIGHT} y={BEAM_Y} />
        </g>
        {klass === "1" ? (
          <g onPointerDown={onDown("1")} className="cursor-grab">
            <polygon
              points={`${pivot.x},${BEAM_Y + 6} ${pivot.x - 22},${BEAM_Y + 48} ${pivot.x + 22},${BEAM_Y + 48}`}
              className="machine-metal"
            />
            <rect
              x={pivot.x - 36}
              y={BEAM_Y + 43}
              width="72"
              height="9"
              rx="2"
              className="machine-wood"
            />
            <Bolt x={pivot.x} y={BEAM_Y + 17} r={6} />
            <Bolt x={pivot.x - 26} y={BEAM_Y + 48} r={2} />
            <Bolt x={pivot.x + 26} y={BEAM_Y + 48} r={2} />
            <circle cx={pivot.x} cy={BEAM_Y + 28} r={36} fill="transparent" />
          </g>
        ) : (
          <g>
            <circle
              cx={pivot.x}
              cy={BEAM_Y + 18}
              r={16}
              className="fill-elevated stroke-ink"
              strokeWidth={3}
            />
            <circle cx={pivot.x} cy={BEAM_Y + 18} r={3} className="fill-ink" />
          </g>
        )}
        <g
          transform={`translate(${loadPt.x} ${loadPt.y}) rotate(${angle})`}
          onPointerDown={klass === "2" ? onDown("2") : undefined}
          className={klass === "2" ? "cursor-grab" : undefined}
        >
          <LoadBlock x={-40} y={-52} width={80} height={46} label="120 N" />
          {klass === "2" ? (
            <rect x={-48} y={-64} width={96} height={70} fill="transparent" />
          ) : null}
        </g>
        <g
          onPointerDown={klass === "3" ? onDown("3") : undefined}
          className={klass === "3" ? "cursor-grab" : undefined}
        >
          <circle cx={youPt.x} cy={youPt.y} r={20} className="control-knob fill-effort" />
          <text
            x={youPt.x}
            y={youPt.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={13}
            className="fill-accent-fg"
            pointerEvents="none"
          >
            You
          </text>
          {klass === "3" ? <circle cx={youPt.x} cy={youPt.y} r={36} fill="transparent" /> : null}
        </g>
        <ForceArrow
          x={youPt.x}
          y={klass === "1" ? youPt.y - 74 : youPt.y + 72}
          dy={klass === "1" ? 43 : -43}
          label="Effort"
        />
        <ForceArrow x={loadPt.x - 55} y={loadPt.y - 20} dy={-48} output />
        <text x={pivot.x} y={279} textAnchor="middle" fontSize="12" className="fill-muted">
          {klass === "1" ? "Drag the bearing" : "Fixed fulcrum"}
        </text>
      </Stage>
      <Readouts
        items={[
          { label: "Load arm", value: `${n1(loadArm)} m` },
          { label: "Effort arm", value: `${n1(effortArm)} m` },
          { label: "Advantage", value: `${n1(ma)}×`, hot: ready && klass !== "3" },
          {
            label: klass === "3" ? "Reach" : "Ideal effort",
            value: klass === "3" ? `${n1(gain)}×` : `${n1(effort)} N`,
            hot: ready,
          },
        ]}
      />
      <div className="bench-controls">
        {klass === "3" ? (
          <CompareBar
            value={gain}
            mark={2}
            valueLabel="How far the load moves, compared with your hand"
            valueText={`${n1(gain)}×`}
            mode="over"
            caption="Hairline is 2× reach. The bar has to meet or pass it."
          />
        ) : (
          <CompareBar
            value={effort}
            mark={BUDGET}
            valueLabel="Ideal effort"
            valueText={`${n1(effort)} N`}
            mode="under"
            caption={`Hairline is your ${BUDGET} N push. The bar has to stay at or left of it.`}
          />
        )}
        {klass === "1" ? (
          <RangeField
            label="Fulcrum, from the load"
            min={0.35}
            max={1.65}
            step={0.05}
            value={fulcrum}
            display={`${n1(fulcrum)} m`}
            onChange={(value) => {
              setFulcrum(value);
              resetPose();
            }}
          />
        ) : null}
        {klass === "2" ? (
          <RangeField
            label="Load, from the fulcrum"
            min={0.4}
            max={1.6}
            step={0.05}
            value={loadPos}
            display={`${n1(loadPos)} m`}
            onChange={(value) => {
              setLoadPos(value);
              resetPose();
            }}
          />
        ) : null}
        {klass === "3" ? (
          <RangeField
            label="Hand, from the fulcrum"
            min={0.4}
            max={1.6}
            step={0.05}
            value={effortPos}
            display={`${n1(effortPos)} m`}
            onChange={(value) => {
              setEffortPos(value);
              resetPose();
            }}
          />
        ) : null}
        <Job
          hint={hint}
          tone={tone}
          action={klass === "3" ? "Move it" : "Lift"}
          onAction={lift}
          done={passed}
        >
          {klass === "1" &&
            "The crate is 120 N. You can push with 40 N. Place the fulcrum, then lift."}
          {klass === "2" &&
            "Same crate, wheelbarrow arrangement. Move the load toward the wheel until 40 N will lift it."}
          {klass === "3" &&
            "Place your hand so the load moves at least twice as far as your hand, then move it."}
        </Job>
      </div>
    </div>
  );
}
