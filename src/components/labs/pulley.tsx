import { useRef, useState, type PointerEvent } from "react";
import { CompareBar, Job, Readouts, Segmented, Stage } from "@/components/chrome";
import type { LabProps } from "@/lib/course";
import { clamp, n1 } from "@/lib/format";
import { useMotion } from "@/lib/motion";
import { clientToSvg } from "@/lib/svg";

type System = "fixed" | "movable" | "tackle";

const MA: Record<System, number> = { fixed: 1, movable: 2, tackle: 4 };
const LOAD = 200;
const BUDGET = 50;
const SCALE = 120;
const PASS = 1;

const COPY: Record<System, string> = {
  fixed: "One pulley on the ceiling. The rope only turns a corner. Advantage is 1.",
  movable: "The pulley rides with the load. Two strands share the weight. Advantage is 2.",
  tackle: "Four strands share the load. Advantage is 4. You haul four times the rope.",
};

export function PulleyLab({ passed, onPass }: LabProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const ropeRef = useRef(0);
  const lastY = useRef<number | null>(null);
  const systemRef = useRef<System>("fixed");
  const canRef = useRef(false);
  const onPassRef = useRef(onPass);
  onPassRef.current = onPass;
  const play = useMotion();
  const [system, setSystem] = useState<System>("fixed");
  const [rope, setRope] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const ma = MA[system];
  const effort = LOAD / ma;
  const can = effort <= BUDGET + 0.05;
  canRef.current = can;
  systemRef.current = system;
  const rise = rope / ma;

  function setRopeBoth(next: number) {
    const value = clamp(next, 0, 1.6);
    ropeRef.current = value;
    setRope(value);
    if (canRef.current && value >= PASS - 0.001) onPassRef.current();
  }

  function choose(next: System) {
    setSystem(next);
    systemRef.current = next;
    ropeRef.current = 0;
    setRope(0);
    setError(null);
  }

  function onDown(event: PointerEvent) {
    const svg = svgRef.current;
    if (!svg) return;
    svg.setPointerCapture(event.pointerId);
    const p = clientToSvg(svg, event.clientX, event.clientY);
    lastY.current = p.y;
    if (!canRef.current) {
      setError(`That arrangement still needs ${n1(LOAD / MA[systemRef.current])} N. Add strands.`);
    }
  }

  function onMove(event: PointerEvent<SVGSVGElement>) {
    if (lastY.current == null || !svgRef.current) return;
    const p = clientToSvg(svgRef.current, event.clientX, event.clientY);
    const dy = p.y - lastY.current;
    lastY.current = p.y;
    const signed = systemRef.current === "movable" ? -dy : dy;
    if (signed > 0 && !canRef.current) return;
    setError(null);
    setRopeBoth(ropeRef.current + signed / SCALE);
  }

  function onUp() {
    lastY.current = null;
  }

  function haul() {
    if (!can) {
      setError(
        `Still ${n1(effort)} N. A fixed pulley only redirects force. Four strands bring it to 50 N.`,
      );
      return;
    }
    setError(null);
    const start = ropeRef.current;
    if (start >= PASS) {
      onPass();
      return;
    }
    play(start, PASS, 700, setRopeBoth);
  }

  function slack() {
    ropeRef.current = 0;
    setRope(0);
    setError(null);
  }

  const coach = `Ideal pull is ${n1(effort)} N. You have ${BUDGET} N.`;
  const readyHint =
    rope >= PASS
      ? `The load rose ${n1(rise)} m while you pulled ${n1(rope)} m of rope.`
      : system === "movable"
        ? "50 N will do. Pull up on the free end, about a meter."
        : "50 N will do. Haul about a meter of rope.";
  const hint = error ?? (can ? readyHint : coach);

  return (
    <div className="space-y-6">
      <Segmented
        label="Pulley system"
        value={system}
        onChange={choose}
        options={[
          { value: "fixed", label: "Fixed · 1" },
          { value: "movable", label: "Movable · 2" },
          { value: "tackle", label: "Tackle · 4" },
        ]}
      />
      <p className="text-sm text-pretty text-muted">{COPY[system]}</p>
      <Stage
        label="Pulley system with a load and a free end you can pull"
        viewBox="0 0 720 420"
        svgRef={svgRef}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <line
          x1={80}
          y1={40}
          x2={640}
          y2={40}
          className="stroke-ink"
          strokeWidth={6}
          strokeLinecap="round"
        />
        {system === "fixed" ? <Fixed rope={rope} onDown={onDown} /> : null}
        {system === "movable" ? <Movable rope={rope} onDown={onDown} /> : null}
        {system === "tackle" ? <Tackle rope={rope} onDown={onDown} /> : null}
        <text x={48} y={400} fontSize={14} className="fill-muted">
          {ma === 1 ? "1 strand on the load" : `${ma} strands on the load`}
        </text>
      </Stage>
      <Readouts
        items={[
          { label: "Strands", value: String(ma) },
          { label: "Advantage", value: `${n1(ma)}×`, hot: can },
          { label: "Ideal pull", value: `${n1(effort)} N`, hot: can },
          { label: "Rope hauled", value: `${n1(rope)} m` },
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
      <Job
        hint={hint}
        tone={error ? "bad" : can ? (passed ? "done" : "ready") : "idle"}
        action="Haul"
        onAction={haul}
        done={passed}
        secondary={{ label: "Slack the rope", onClick: slack }}
      >
        The load is 200 N. You can pull with 50 N. Choose a system that can hold it, then haul a
        meter of rope.
      </Job>
    </div>
  );
}

function LoadBox({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect
        x={x - 44}
        y={y}
        width={88}
        height={52}
        rx={8}
        className="fill-bg stroke-ink"
        strokeWidth={2}
      />
      <text
        x={x}
        y={y + 26}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={15}
        className="fill-ink"
      >
        200 N
      </text>
    </g>
  );
}

function Hand({ x, y, onDown }: { x: number; y: number; onDown: (event: PointerEvent) => void }) {
  return (
    <g onPointerDown={onDown} className="cursor-grab">
      <circle cx={x} cy={y} r={22} className="fill-accent" />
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

function Fixed({ rope, onDown }: { rope: number; onDown: (event: PointerEvent) => void }) {
  const loadY = 286 - rope * SCALE;
  const handY = 150 + rope * SCALE;
  return (
    <g>
      <line x1={214} y1={286} x2={258} y2={286} className="stroke-line" strokeDasharray="4 4" />
      <circle cx={300} cy={78} r={30} className="fill-elevated stroke-ink" strokeWidth={3} />
      <circle cx={300} cy={78} r={4} className="fill-ink" />
      <line x1={270} y1={78} x2={270} y2={loadY} className="stroke-ink" strokeWidth={2} />
      <line x1={330} y1={78} x2={330} y2={handY} className="stroke-ink" strokeWidth={2} />
      <LoadBox x={270} y={loadY} />
      <Hand x={330} y={handY} onDown={onDown} />
    </g>
  );
}

function Movable({ rope, onDown }: { rope: number; onDown: (event: PointerEvent) => void }) {
  const pulleyY = 292 - (rope / 2) * SCALE;
  const handY = 150 - rope * SCALE;
  return (
    <g>
      <line x1={196} y1={292} x2={250} y2={292} className="stroke-line" strokeDasharray="4 4" />
      <line x1={218} y1={40} x2={218} y2={pulleyY} className="stroke-ink" strokeWidth={2} />
      <circle cx={246} cy={pulleyY} r={28} className="fill-elevated stroke-ink" strokeWidth={3} />
      <circle cx={246} cy={pulleyY} r={4} className="fill-ink" />
      <line x1={274} y1={pulleyY} x2={274} y2={handY} className="stroke-ink" strokeWidth={2} />
      <LoadBox x={246} y={pulleyY + 30} />
      <Hand x={274} y={handY} onDown={onDown} />
    </g>
  );
}

function Tackle({ rope, onDown }: { rope: number; onDown: (event: PointerEvent) => void }) {
  const blockY = 262 - (rope / 4) * SCALE;
  const handY = 118 + rope * SCALE;
  return (
    <g>
      <rect
        x={170}
        y={262}
        width={220}
        height={32}
        rx={8}
        className="fill-none stroke-line"
        strokeDasharray="4 5"
      />
      <rect
        x={160}
        y={56}
        width={250}
        height={32}
        rx={8}
        className="fill-elevated stroke-ink"
        strokeWidth={2}
      />
      {[190, 240, 290, 340].map((x) => (
        <line key={x} x1={x} y1={88} x2={x} y2={blockY} className="stroke-ink" strokeWidth={2} />
      ))}
      <rect
        x={170}
        y={blockY}
        width={220}
        height={32}
        rx={8}
        className="fill-bg stroke-ink"
        strokeWidth={2}
      />
      <line x1={410} y1={72} x2={520} y2={72} className="stroke-ink" strokeWidth={2} />
      <line x1={520} y1={72} x2={520} y2={handY} className="stroke-ink" strokeWidth={2} />
      <LoadBox x={280} y={blockY + 44} />
      <Hand x={520} y={handY} onDown={onDown} />
    </g>
  );
}
