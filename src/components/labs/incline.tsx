import { useMemo, useRef, useState, type PointerEvent } from "react";
import { CompareBar, Job, RangeField, Readouts, Stage } from "@/components/chrome";
import type { LabProps } from "@/lib/course";
import { clamp, n1 } from "@/lib/format";
import { useMotion } from "@/lib/motion";
import { clientToSvg } from "@/lib/svg";

const HEIGHT = 1.5;
const WEIGHT = 100;
const BUDGET = 40;
const SCALE = 75;
const ORIGIN = { x: 64, y: 348 };

export function InclineLab({ passed, onPass }: LabProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const tRef = useRef(0);
  const dragging = useRef(false);
  const canRef = useRef(false);
  const onPassRef = useRef(onPass);
  onPassRef.current = onPass;
  const play = useMotion();
  const [length, setLength] = useState(2.5);
  const [t, setT] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const push = (WEIGHT * HEIGHT) / length;
  const ma = length / HEIGHT;
  const can = push <= BUDGET + 0.05;
  canRef.current = can;

  const geom = useMemo(() => {
    const ang = Math.asin(clamp(HEIGHT / length, 0, 0.98));
    const run = Math.cos(ang) * length;
    const end = { x: ORIGIN.x + run * SCALE, y: ORIGIN.y - HEIGHT * SCALE };
    const dir = (Math.atan2(end.y - ORIGIN.y, end.x - ORIGIN.x) * 180) / Math.PI;
    return { end, dir, deg: (ang * 180) / Math.PI };
  }, [length]);

  const cx = ORIGIN.x + (geom.end.x - ORIGIN.x) * t;
  const cy = ORIGIN.y + (geom.end.y - ORIGIN.y) * t;

  function applyT(next: number, allowPass: boolean) {
    const value = clamp(next, 0, 1);
    if (value > tRef.current + 0.004 && !canRef.current) {
      setError(
        `The ramp still asks for ${n1(push)} N. Lengthen it until the push is ${BUDGET} N or less.`,
      );
      return;
    }
    setError(null);
    tRef.current = value;
    setT(value);
    if (allowPass && canRef.current && value >= 0.98) onPassRef.current();
  }

  function project(event: PointerEvent) {
    const svg = svgRef.current;
    if (!svg) return null;
    const p = clientToSvg(svg, event.clientX, event.clientY);
    const dx = geom.end.x - ORIGIN.x;
    const dy = geom.end.y - ORIGIN.y;
    const len2 = dx * dx + dy * dy;
    return ((p.x - ORIGIN.x) * dx + (p.y - ORIGIN.y) * dy) / len2;
  }

  function onDown(event: PointerEvent) {
    dragging.current = true;
    svgRef.current?.setPointerCapture(event.pointerId);
    const next = project(event);
    if (next != null) applyT(next, true);
  }

  function onMove(event: PointerEvent<SVGSVGElement>) {
    if (!dragging.current) return;
    const next = project(event);
    if (next != null) applyT(next, true);
  }

  function onUp() {
    dragging.current = false;
  }

  function roll() {
    if (!can) {
      setError(`Too steep. The push along the ramp is ${n1(push)} N, and you have ${BUDGET} N.`);
      return;
    }
    setError(null);
    const start = tRef.current >= 0.98 ? 0 : tRef.current;
    play(
      start,
      1,
      700,
      (value) => {
        tRef.current = value;
        setT(value);
      },
      () => onPassRef.current(),
    );
  }

  const coach = `The push is ${n1(push)} N. Lengthen the ramp until it falls to ${BUDGET} N or below, then roll the crate up.`;
  const readyHint =
    t >= 0.98
      ? `Up. The crate traveled ${n1(length)} m to gain ${n1(HEIGHT)} m.`
      : "The push is light enough. Roll the crate to the top.";
  const hint = error ?? (can ? readyHint : coach);

  return (
    <div className="space-y-6">
      <Stage
        label="Ramp with a crate you can roll to the top"
        viewBox="0 0 720 400"
        svgRef={svgRef}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <line x1={40} y1={348} x2={690} y2={348} className="stroke-line" strokeWidth={2} />
        <line
          x1={ORIGIN.x}
          y1={ORIGIN.y}
          x2={geom.end.x}
          y2={geom.end.y}
          className="stroke-ink"
          strokeWidth={8}
          strokeLinecap="round"
        />
        <line
          x1={geom.end.x}
          y1={geom.end.y}
          x2={geom.end.x + 78}
          y2={geom.end.y}
          className="stroke-ink"
          strokeWidth={8}
          strokeLinecap="round"
        />
        <line
          x1={geom.end.x + 70}
          y1={geom.end.y}
          x2={geom.end.x + 70}
          y2={348}
          className="stroke-muted"
          strokeWidth={1.5}
        />
        <text x={geom.end.x + 80} y={(geom.end.y + 348) / 2} fontSize={14} className="fill-muted">
          {n1(HEIGHT)} m
        </text>
        <g
          transform={`translate(${cx} ${cy}) rotate(${geom.dir})`}
          onPointerDown={onDown}
          className="cursor-grab"
        >
          <rect
            x={-30}
            y={-40}
            width={60}
            height={38}
            rx={6}
            className="fill-bg stroke-ink"
            strokeWidth={2}
          />
          <text
            x={0}
            y={-21}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={14}
            className="fill-ink"
            pointerEvents="none"
          >
            100 N
          </text>
          <rect x={-40} y={-52} width={80} height={58} fill="transparent" />
        </g>
      </Stage>
      <Readouts
        items={[
          { label: "Height", value: `${n1(HEIGHT)} m` },
          { label: "Ramp", value: `${n1(length)} m` },
          { label: "Advantage", value: `${n1(ma)}×`, hot: can },
          { label: "Ideal push", value: `${n1(push)} N`, hot: can },
        ]}
      />
      <CompareBar
        value={push}
        mark={BUDGET}
        valueLabel="Push along the ramp"
        valueText={`${n1(push)} N`}
        mode="under"
        caption={`Hairline is your ${BUDGET} N push. The bar has to stay at or left of it.`}
      />
      <RangeField
        label="Ramp length (fixed 1.5 m rise)"
        min={2}
        max={6}
        step={0.05}
        value={length}
        display={`${n1(length)} m`}
        onChange={(value) => {
          play.cancel();
          dragging.current = false;
          tRef.current = 0;
          setT(0);
          setLength(value);
          setError(null);
        }}
      />
      <Job
        hint={hint}
        tone={error ? "bad" : can ? (passed ? "done" : "ready") : "idle"}
        action="Roll up"
        onAction={roll}
        done={passed}
      >
        Raise a 100 N crate through the same 1.5 m height. Keep the push along the ramp at 40 N or
        less, then roll it onto the platform. The destination stays 1.5 m high; changing ramp length
        starts a fresh trial.
      </Job>
    </div>
  );
}
