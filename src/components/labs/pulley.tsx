import { Bolt, ForceArrow, LoadBlock, Rope, Sheave, WorkSurface } from "@/components/apparatus";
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
    play.cancel();
    lastY.current = null;
    setSystem(next);
    systemRef.current = next;
    ropeRef.current = 0;
    setRope(0);
    setError(null);
  }

  function onDown(event: PointerEvent) {
    const svg = svgRef.current;
    if (!svg) return;
    play.cancel();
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
    play.cancel();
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
    <div className="bench-layout">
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
        <rect x="80" y="26" width="560" height="20" rx="3" className="machine-wood" />
        {[100, 620].map((x) => (
          <g key={x}>
            <rect x={x - 12} y="23" width="24" height="26" rx="2" className="machine-metal" />
            <Bolt x={x} y={36} />
          </g>
        ))}
        <WorkSurface y={380} />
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
      <div className="bench-controls">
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
    </div>
  );
}

function LoadBox({ x, y }: { x: number; y: number }) {
  return <LoadBlock x={x - 44} y={y} width={88} height={52} label="200 N" metal />;
}

function Hand({ x, y, onDown }: { x: number; y: number; onDown: (event: PointerEvent) => void }) {
  return (
    <g onPointerDown={onDown} className="cursor-grab">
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

function Fixed({ rope, onDown }: { rope: number; onDown: (event: PointerEvent) => void }) {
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
      <ForceArrow x={210} y={loadY + 28} dy={-50} output />
      <text x="440" y="155" className="fill-muted" fontSize="13">
        A change of direction.
      </text>
      <text x="440" y="178" className="fill-accent font-mono" fontSize="16">
        1 supporting strand
      </text>
    </g>
  );
}
function Movable({ rope, onDown }: { rope: number; onDown: (event: PointerEvent) => void }) {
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
      <ForceArrow x={180} y={pulleyY + 40} dy={-48} output />
      <text x="425" y="220" className="fill-muted" fontSize="13">
        The wheel rises with the load.
      </text>
      <text x="425" y="244" className="fill-accent font-mono" fontSize="16">
        2 supporting strands
      </text>
    </g>
  );
}
function Tackle({ rope, onDown }: { rope: number; onDown: (event: PointerEvent) => void }) {
  const blockY = 262 - (rope / 4) * SCALE;
  const handY = 118 + rope * SCALE;
  return (
    <g>
      <path d="M300 46V80" className="stroke-metal" strokeWidth="9" />
      <rect x="231" y="47" width="169" height="64" rx="12" className="machine-metal" />
      <rect x="181" y={blockY - 32} width="168" height="64" rx="12" className="machine-metal" />
      <Sheave x={265} y={80} r={25} angle={(((rope * SCALE) / 25) * 180) / Math.PI} />
      <Sheave x={365} y={80} r={25} angle={(((rope * SCALE) / 25) * 180) / Math.PI} />
      <Sheave x={215} y={blockY} r={25} angle={(((-rope * SCALE) / 50) * 180) / Math.PI} />
      <Sheave x={315} y={blockY} r={25} angle={(((-rope * SCALE) / 50) * 180) / Math.PI} />
      <Rope
        d={`M190 40V${blockY}A25 25 0 0 0 240 ${blockY}V80A25 25 0 0 1 290 80V${blockY}A25 25 0 0 0 340 ${blockY}V80A25 25 0 0 1 390 80V${handY}`}
      />
      <Bolt x={190} y={40} r={5} />
      <path d={`M265 ${blockY + 32}v12h15`} fill="none" className="stroke-metal" strokeWidth="6" />
      <LoadBox x={280} y={blockY + 44} />
      <Hand x={390} y={handY} onDown={onDown} />
      <ForceArrow x={432} y={handY - 25} dy={50} label="50 N" />
      {[190, 240, 290, 340].map((x) => (
        <ForceArrow key={x} x={x} y={blockY - 52} dy={-32} output />
      ))}
      <text x="412" y="350" className="fill-accent" fontSize="13">
        4 strands share 200 N
      </text>
    </g>
  );
}
