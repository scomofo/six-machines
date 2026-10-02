import { PulleyRig } from "@/components/pulley-rig";
import {
  pulleyModel,
  PULLEY_STRANDS,
  PULLEY_BUDGET as BUDGET,
  PULLEY_SCALE as SCALE,
  PULLEY_TARGET_ROPE as PASS,
} from "@/lib/pulley";
import { useRef, useState, type PointerEvent } from "react";
import { CompareBar, Job, Readouts, Segmented, Stage } from "@/components/chrome";
import type { LabProps } from "@/lib/course";
import { clamp, n1 } from "@/lib/format";
import { useMotion } from "@/lib/motion";
import { clientToSvg } from "@/lib/svg";

export function PulleyLab({
  passed,
  onPass,
  strands,
  onStrandsChange,
}: LabProps & { strands: number; onStrandsChange: (value: number) => void }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const ropeRef = useRef(0);
  const lastY = useRef<number | null>(null);
  const strandsRef = useRef(strands);
  const canRef = useRef(false);
  const onPassRef = useRef(onPass);
  onPassRef.current = onPass;
  const play = useMotion();
  const [rope, setRope] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const model = pulleyModel(strands, rope);
  const ma = strands;
  const effort = model.effort;
  const can = model.canLift;
  canRef.current = can;
  strandsRef.current = strands;
  const rise = model.rise;

  function setRopeBoth(next: number) {
    const value = clamp(next, 0, 1.6);
    ropeRef.current = value;
    setRope(value);
    if (canRef.current && value >= PASS - 0.001) onPassRef.current();
  }

  function choose(next: string) {
    play.cancel();
    lastY.current = null;
    onStrandsChange(Number(next));
    strandsRef.current = Number(next);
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
      setError(
        `That arrangement still needs ${n1(pulleyModel(strandsRef.current).effort)} N. Add strands.`,
      );
    }
  }

  function onMove(event: PointerEvent<SVGSVGElement>) {
    if (lastY.current == null || !svgRef.current) return;
    const p = clientToSvg(svgRef.current, event.clientX, event.clientY);
    const dy = p.y - lastY.current;
    lastY.current = p.y;
    const signed = dy * pulleyModel(strandsRef.current).pullDirection;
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
        `Still ${n1(effort)} N. ${strands === 1 ? "A fixed pulley only redirects force. " : ""}Use at least four supporting strands to lift this load with 50 N.`,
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
      ? `The load rose ${rise.toFixed(3)} m while you pulled ${n1(rope)} m of rope.`
      : strands === 2
        ? `${n1(effort)} N is enough. Pull up on the free end, about a metre.`
        : `${n1(effort)} N is enough. Haul about a metre of rope.`;
  const hint = error ?? (can ? readyHint : coach);

  return (
    <div className="bench-layout">
      <Segmented
        label="Pulley system"
        value={String(strands)}
        onChange={choose}
        options={PULLEY_STRANDS.map((n) => ({
          value: String(n),
          label: n === 1 ? "Fixed · 1" : n === 2 ? "Movable · 2" : `Tackle · ${n}`,
        }))}
      />
      <p className="text-sm text-pretty text-muted">
        Your {strands}-strand setup carries through from Feel.{" "}
        {strands === 1
          ? "A fixed pulley only redirects force."
          : `${strands} supporting strands share the load. Advantage is ${strands}.`}{" "}
        The bench task is to haul 1 m of rope with a 50 N pull available.
      </p>
      <Stage
        label="Pulley system with a load and a free end you can pull"
        viewBox="0 0 720 420"
        svgRef={svgRef}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <PulleyRig strands={strands} rope={rope} onDown={onDown} />
      </Stage>
      <Readouts
        items={[
          { label: "Strands", value: String(ma) },
          { label: "Advantage", value: `${n1(ma)}×`, hot: can },
          { label: "Ideal pull", value: `${n1(effort)} N`, hot: can },
          { label: "Rope hauled", value: `${n1(rope)} m` },
          { label: "Load rise", value: `${rise.toFixed(3)} m` },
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
