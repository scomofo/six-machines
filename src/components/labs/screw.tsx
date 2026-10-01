import { useRef, useState, type PointerEvent } from "react";
import { CompareBar, Job, RangeField, Readouts, Stage } from "@/components/chrome";
import type { LabProps } from "@/lib/course";
import { n1 } from "@/lib/format";
import { useMotion } from "@/lib/motion";
import { clientToSvg, shortestDelta } from "@/lib/svg";

const RESIST = 800;
const BUDGET = 25;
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
  const turns = Math.abs(theta) / (2 * Math.PI);
  const shown = Math.min(turns, 3);
  const depthPx = shown * pitch * 4.2;
  const handleR = 48 + (radius - 25) * 1.05;

  const boardTop = 176;
  const shankLen = 112;
  const headH = 16;
  const headTop = boardTop - shankLen - headH + depthPx;
  const shankTop = headTop + headH;
  const tipY = shankTop + shankLen;
  const gap = Math.max(8, pitch * 2.1);

  function commit(next: number) {
    thetaRef.current = next;
    setTheta(next);
    if (canRef.current && Math.abs(next) >= Math.PI * 2 - 0.03) onPassRef.current();
  }

  function onDown(event: PointerEvent) {
    const svg = svgRef.current;
    if (!svg) return;
    svg.setPointerCapture(event.pointerId);
    const p = clientToSvg(svg, event.clientX, event.clientY);
    last.current = Math.atan2(p.y - DIAL.y, p.x - DIAL.x);
    if (!canRef.current) setError(`The wood holds. Ideal effort is ${n1(effort)} N. Ease the pitch or lengthen the handle.`);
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
      setError(`It will not turn. The screw asks for ${n1(effort)} N, and your hand supplies ${BUDGET} N.`);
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
      () => onPassRef.current(),
    );
  }

  const threads = [];
  for (let y = shankTop + 8; y < tipY - 6; y += gap) {
    threads.push(y);
  }

  const coach = `Ideal effort is ${n1(effort)} N. Shorten the pitch or lengthen the handle until it is ${BUDGET} N or less.`;
  const readyHint =
    turns >= 1
      ? `One turn advanced the screw ${n1(pitch)} mm. Advantage ${n1(ma)}×.`
      : "The wood will take it. Turn the handle once around.";
  const hint = error ?? (can ? readyHint : coach);

  return (
    <div className="space-y-6">
      <Stage
        label="Screw entering a board, with a handle you can turn"
        viewBox="0 0 720 420"
        svgRef={svgRef}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <rect x={48} y={boardTop} width={250} height={200} rx={8} className="fill-bg stroke-line" strokeWidth={2} />
        <text x={64} y={boardTop + 22} fontSize={13} className="fill-muted">
          Board
        </text>
        <rect x={154} y={shankTop} width={44} height={shankLen} className="fill-elevated stroke-ink" strokeWidth={2} />
        {threads.map((y) => (
          <line
            key={y}
            x1={154}
            y1={y}
            x2={198}
            y2={y + 6}
            className="stroke-accent"
            strokeWidth={2}
            strokeLinecap="round"
          />
        ))}
        <rect x={132} y={headTop} width={88} height={headH} rx={3} className="fill-ink" />
        <line x1={360} y1={48} x2={360} y2={380} className="stroke-line" strokeWidth={1} />
        <circle
          cx={DIAL.x}
          cy={DIAL.y}
          r={handleR + 18}
          className="fill-none stroke-line"
          strokeWidth={1.5}
        />
        <line
          x1={DIAL.x}
          y1={DIAL.y - handleR - 18}
          x2={DIAL.x}
          y2={DIAL.y - handleR - 6}
          className="stroke-muted"
          strokeWidth={2}
        />
        <g transform={`rotate(${(theta * 180) / Math.PI} ${DIAL.x} ${DIAL.y})`}>
          <line
            x1={DIAL.x - handleR}
            y1={DIAL.y}
            x2={DIAL.x + handleR}
            y2={DIAL.y}
            className="stroke-ink"
            strokeWidth={6}
            strokeLinecap="round"
          />
          <circle cx={DIAL.x + handleR} cy={DIAL.y} r={14} className="fill-accent" />
          <circle cx={DIAL.x} cy={DIAL.y} r={5} className="fill-ink" />
        </g>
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
        ]}
      />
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
            setRadius(value);
            setError(null);
          }}
        />
      </div>
      <Job hint={hint} tone={error ? "bad" : can ? (passed ? "done" : "ready") : "idle"} action="Turn once" onAction={turn} done={passed}>
        The wood resists with 800 N along the screw. Keep your effort at 25 N or under, then turn the handle once around.
      </Job>
    </div>
  );
}
