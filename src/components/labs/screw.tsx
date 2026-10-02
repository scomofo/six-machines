import { Bolt, DialMarks, Dimension, ForceArrow, WorkSurface } from "@/components/apparatus";
import { useRef, useState, type PointerEvent } from "react";
import { CompareBar, Job, RangeField, Readouts, Stage } from "@/components/chrome";
import type { LabProps } from "@/lib/course";
import { n1 } from "@/lib/format";
import { useMotion } from "@/lib/motion";
import { clientToSvg, shortestDelta } from "@/lib/svg";

const RESIST = 800;
const BUDGET = 25;
const TARGET_DEPTH = 12;
const DIAL = { x: 530, y: 210 };

export function ScrewLab({ passed, onPass }: LabProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const thetaRef = useRef(0);
  const last = useRef<number | null>(null);
  const canRef = useRef(false);
  const onPassRef = useRef(onPass);
  onPassRef.current = onPass;
  const play = useMotion();
  const [pitch, setPitch] = useState(8);
  const [radius, setRadius] = useState(40);
  const [theta, setTheta] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const ma = (2 * Math.PI * radius) / pitch;
  const effort = RESIST / ma;
  const can = effort <= BUDGET + 0.05;
  canRef.current = can;
  const turns = theta / (2 * Math.PI);
  const depthPx = Math.min(turns * pitch, TARGET_DEPTH) * 4.2;
  const handleR = 48 + (radius - 25) * 1.05;

  const boardTop = 176;
  const shankLen = 112;
  const headH = 16;
  const headTop = boardTop - shankLen - headH + depthPx;
  const shankTop = headTop + headH;
  const tipY = shankTop + shankLen;
  const gap = pitch * 4.2;

  function commit(next: number) {
    const bounded = Math.max(0, Math.min(next, (2 * Math.PI * TARGET_DEPTH) / pitch));
    thetaRef.current = bounded;
    setTheta(bounded);
    if (canRef.current && (bounded * pitch) / (2 * Math.PI) >= TARGET_DEPTH - 0.01)
      onPassRef.current();
  }

  function onDown(event: PointerEvent) {
    const svg = svgRef.current;
    if (!svg) return;
    play.cancel();
    svg.setPointerCapture(event.pointerId);
    const p = clientToSvg(svg, event.clientX, event.clientY);
    last.current = Math.atan2(p.y - DIAL.y, p.x - DIAL.x);
    if (!canRef.current)
      setError(
        `The wood holds. Ideal effort is ${n1(effort)} N. Ease the pitch or lengthen the handle.`,
      );
  }

  function onMove(event: PointerEvent<SVGSVGElement>) {
    if (last.current == null || !svgRef.current) return;
    const p = clientToSvg(svgRef.current, event.clientX, event.clientY);
    const angle = Math.atan2(p.y - DIAL.y, p.x - DIAL.x);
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
      setError(
        `It will not turn. The screw asks for ${n1(effort)} N, and your hand supplies ${BUDGET} N.`,
      );
      return;
    }
    setError(null);
    const start = thetaRef.current;
    play(
      start,
      (2 * Math.PI * TARGET_DEPTH) / pitch,
      800,
      (value) => {
        thetaRef.current = value;
        setTheta(value);
      },
      () => {
        if ((thetaRef.current * pitch) / (2 * Math.PI) >= TARGET_DEPTH - 0.01) onPassRef.current();
      },
    );
  }

  const threads = [];
  for (let y = shankTop + 8; y < tipY - 6; y += gap) {
    threads.push(y);
  }

  const coach = `Ideal effort is ${n1(effort)} N. Shorten the pitch or lengthen the handle until it is ${BUDGET} N or less.`;
  const readyHint =
    turns * pitch >= TARGET_DEPTH - 0.01
      ? `The screw advanced 12 mm in ${n1(turns)} turns. Each turn advances ${n1(pitch)} mm; advantage ${n1(ma)}×.`
      : "Drive to the same 12 mm depth. A finer pitch needs more turns.";
  const hint = error ?? (can ? readyHint : coach);

  return (
    <div className="bench-layout">
      <Stage
        label="Screw entering a board, with a handle you can turn"
        viewBox="0 0 720 420"
        svgRef={svgRef}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <WorkSurface y={382} />
        <text x="64" y="34" className="fill-muted" fontSize="12">
          SECTION VIEW
        </text>
        <rect x="48" y={boardTop} width="250" height="200" rx="6" className="machine-wood" />
        <path
          d={`M48 ${boardTop}l12 12h226l12-12 M286 ${boardTop + 12}V376`}
          fill="none"
          className="stroke-timber-grain"
        />
        <rect
          x="141"
          y={boardTop}
          width="70"
          height="100"
          className="fill-elevated"
          opacity="0.7"
        />
        <path
          d={`M141 ${boardTop}v100h70V${boardTop}`}
          className="stroke-timber-grain"
          fill="none"
          strokeDasharray="3 4"
        />
        <path d={`M154 ${shankTop}h44V${tipY - 12}l-22 12-22-12Z`} className="machine-metal" />
        {threads.map((y) => (
          <g key={y}>
            <path
              d={`M154 ${y}Q176 ${y + gap * 0.15} 198 ${y + gap * 0.55}`}
              className="stroke-muted"
              fill="none"
              strokeWidth="4"
            />
            <path
              d={`M154 ${y - 1}Q176 ${y + gap * 0.15 - 1} 198 ${y + gap * 0.55 - 1}`}
              className="material-highlight"
            />
          </g>
        ))}
        <rect x="132" y={headTop} width="88" height={headH} rx="3" className="machine-metal" />
        <Bolt x={176} y={headTop + 8} r={5} />
        <text x="64" y="349" className="fill-ink" fontSize="12">
          Timber / cutaway
        </text>
        <path
          d={`M321 ${boardTop}V${boardTop + TARGET_DEPTH * 4.2}`}
          fill="none"
          className="stroke-muted"
        />
        {[0, 2, 4, 6, 8, 10, 12].map((mm) => (
          <g key={mm}>
            <path d={`M316 ${boardTop + mm * 4.2}h10`} className="stroke-muted" />
            <text x="333" y={boardTop + mm * 4.2 + 4} className="fill-muted" fontSize="10">
              {mm}
            </text>
          </g>
        ))}
        <path d={`M303 ${tipY}h14`} className="stroke-accent" strokeWidth="3" />
        <text x="322" y="258" className="fill-muted" fontSize="10">
          mm
        </text>
        <ForceArrow x={244} y={headTop + 8} dy={45} output />
        <line x1="379" y1="48" x2="379" y2="360" className="stroke-line" />
        <DialMarks cx={DIAL.x} cy={DIAL.y} radius={handleR + 18} />
        <text x={DIAL.x} y="52" textAnchor="middle" fontSize="12" className="fill-muted">
          HANDLE / TOP VIEW
        </text>
        <text x={DIAL.x} y="76" textAnchor="middle" fontSize="13" className="fill-effort">
          Clockwise advances
        </text>
        <circle cx={DIAL.x} cy={DIAL.y} r="23" className="machine-metal" />
        <g transform={`rotate(${(theta * 180) / Math.PI} ${DIAL.x} ${DIAL.y})`}>
          <line
            x1={DIAL.x - handleR}
            y1={DIAL.y}
            x2={DIAL.x + handleR}
            y2={DIAL.y}
            className="stroke-ink"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <line
            x1={DIAL.x - handleR + 5}
            y1={DIAL.y - 2}
            x2={DIAL.x + handleR - 5}
            y2={DIAL.y - 2}
            className="stroke-metal"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx={DIAL.x + handleR} cy={DIAL.y} r="14" className="control-knob fill-effort" />
          <Bolt x={DIAL.x} y={DIAL.y} r={7} />
        </g>
        <Dimension
          x1={DIAL.x}
          x2={DIAL.x + handleR}
          y={DIAL.y + handleR + 45}
          label={`${n1(radius)} mm radius`}
          input
        />
        <text x={DIAL.x} y="373" textAnchor="middle" className="fill-muted" fontSize="12">
          {n1(turns)} turns · {n1(pitch)} mm per turn
        </text>
        <circle
          cx={DIAL.x}
          cy={DIAL.y}
          r={handleR + 28}
          fill="transparent"
          className="cursor-grab"
          onPointerDown={onDown}
        />
      </Stage>
      <Readouts
        items={[
          { label: "Pitch", value: `${n1(pitch)} mm` },
          { label: "Handle", value: `${n1(radius)} mm` },
          { label: "Advantage", value: `${n1(ma)}×`, hot: can },
          { label: "Ideal effort", value: `${n1(effort)} N`, hot: can },
          { label: "Advance", value: `${n1(turns * pitch)} mm` },
        ]}
      />
      <div className="bench-controls">
        <CompareBar
          value={effort}
          mark={BUDGET}
          valueLabel="Ideal effort at the handle"
          valueText={`${n1(effort)} N`}
          mode="under"
          caption={`Hairline is the ${BUDGET} N your hand can give. The bar has to stay at or left of it.`}
        />
        <div className="space-y-4">
          <RangeField
            label="Pitch"
            min={2}
            max={12}
            step={0.5}
            value={pitch}
            display={`${n1(pitch)} mm per turn`}
            onChange={(value) => {
              play.cancel();
              last.current = null;
              thetaRef.current = 0;
              setTheta(0);
              setPitch(value);
              setError(null);
            }}
          />
          <RangeField
            label="Handle radius"
            min={25}
            max={90}
            step={1}
            value={radius}
            display={`${n1(radius)} mm`}
            onChange={(value) => {
              play.cancel();
              last.current = null;
              thetaRef.current = 0;
              setTheta(0);
              setRadius(value);
              setError(null);
            }}
          />
        </div>
        <Job
          hint={hint}
          tone={error ? "bad" : can ? (passed ? "done" : "ready") : "idle"}
          action="Drive to 12 mm"
          onAction={turn}
          done={passed}
        >
          This is a single-start screw: lead (advance per turn) equals pitch (spacing between
          threads). The wood resists with 800 N along the screw. Keep your effort at 25 N or under,
          then turn clockwise until it advances 12 mm. Counterclockwise retracts to the starting
          surface. Changing pitch or handle radius resets the trial.
        </Job>
      </div>
    </div>
  );
}
