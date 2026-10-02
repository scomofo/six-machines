import { FeelModel } from "@/components/feel-model";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { Button, RangeField } from "@/components/chrome";
import {
  BEATS,
  FEEL,
  MACHINES,
  PREDICT,
  SCENES,
  feelWork,
  type BeatId,
  type MachineId,
  type PredictSpec,
} from "@/lib/course";
import { cn } from "@/lib/cn";
import { n1 } from "@/lib/format";
import type { Beats } from "@/lib/progress";

export function BeatRail({
  value,
  done,
  onChange,
}: {
  value: BeatId;
  done: Beats;
  onChange: (beat: BeatId) => void;
}) {
  const line = BEATS.find((beat) => beat.id === value)?.line;
  return (
    <div>
      <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Lesson">
        {BEATS.map((beat) => {
          const selected = beat.id === value;
          const complete = done[beat.id];
          return (
            <button
              key={beat.id}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onKeyDown={(event) => {
                const index = BEATS.findIndex((item) => item.id === beat.id);
                const nextIndex =
                  event.key === "ArrowRight"
                    ? (index + 1) % BEATS.length
                    : event.key === "ArrowLeft"
                      ? (index + BEATS.length - 1) % BEATS.length
                      : event.key === "Home"
                        ? 0
                        : event.key === "End"
                          ? BEATS.length - 1
                          : null;
                if (nextIndex === null) return;
                event.preventDefault();
                onChange(BEATS[nextIndex].id);
                (
                  event.currentTarget.parentElement?.children[nextIndex] as
                    HTMLButtonElement | undefined
                )?.focus();
              }}
              onClick={() => onChange(beat.id)}
              className={cn(
                "min-h-11 rounded-lg border px-3 py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                selected
                  ? "border-line bg-elevated"
                  : "border-transparent bg-transparent hover:bg-surface",
              )}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-muted tabular-nums">{beat.index}</span>
                {complete ? <Check className="size-3.5 text-ok" aria-label="Done" /> : null}
              </span>
              <span className="mt-1 block text-sm font-medium">{beat.name}</span>
            </button>
          );
        })}
      </div>
      {line ? <p className="mt-3 text-sm text-pretty text-muted">{line}</p> : null}
    </div>
  );
}

export function TradeBoard({
  machine,
  done,
  onExplored,
  onContinue,
  value: selectedValue,
  onValueChange,
}: {
  machine: MachineId;
  done: boolean;
  onExplored: () => void;
  onContinue: () => void;
  value?: number;
  onValueChange?: (value: number) => void;
}) {
  const spec = FEEL[machine];
  const [localValue, setLocalValue] = useState(spec.start);
  const value = selectedValue ?? localValue;
  const [span, setSpan] = useState({ lo: value, hi: value });
  const reach = spec.max - spec.min;
  const explored = span.lo <= spec.min + reach * 0.08 && span.hi >= spec.max - reach * 0.08;
  const ready = done || explored;
  const effort = spec.effort(value);
  const distance = spec.distance(value);
  const distanceShown = spec.distanceInCm ? distance * 100 : distance;
  const distanceUnit = spec.distanceInCm ? "cm" : "m";
  const effortMax = Math.max(spec.effort(spec.min), spec.effort(spec.max));
  const distanceMax = Math.max(spec.distance(spec.min), spec.distance(spec.max));

  useEffect(() => {
    if (explored) onExplored();
  }, [explored, onExplored]);

  return (
    <div className="space-y-6">
      <p className="max-w-xl text-pretty">{spec.prompt}</p>
      <div className="feel-layout">
        <FeelModel machine={machine} value={value} />
        <div className="feel-controls">
          <RangeField
            label={spec.control}
            min={spec.min}
            max={spec.max}
            step={spec.step}
            value={value}
            display={spec.format(value)}
            onChange={(next) => {
              setLocalValue(next);
              onValueChange?.(next);
              setSpan((current) => ({
                lo: Math.min(current.lo, next),
                hi: Math.max(current.hi, next),
              }));
            }}
          />
          <div className="mt-1 flex justify-between text-xs text-muted">
            <span>{spec.low}</span>
            <span>{spec.high}</span>
          </div>
          <div className="mt-5 space-y-4">
            <Meter
              label={spec.effortLabel}
              text={`${n1(effort)} N`}
              fraction={effort / effortMax}
              tone="accent"
            />
            <Meter
              label={spec.distanceLabel}
              text={`${n1(distanceShown)} ${distanceUnit}`}
              fraction={distance / distanceMax}
              tone="ink"
            />
          </div>
          <dl className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-line bg-line">
            <Readout label={spec.effortLabel} value={`${n1(effort)} N`} />
            <Readout label={spec.distanceLabel} value={`${n1(distanceShown)} ${distanceUnit}`} />
            <Readout label="Work" value={`${n1(feelWork(spec, value))} J`} hot />
          </dl>
        </div>
        <p className="feel-footnote">
          For a constant force along the motion, work (joules, J) = force (newtons, N) × distance
          (metres, m). These comparisons keep the output task fixed and assume slow motion with no
          friction or deformation losses.
        </p>
      </div>
      <p role="status" className={cn("text-sm text-pretty", ready ? "text-ok" : "text-muted")}>
        {ready
          ? "Both ends. The lighter push was paid for in distance."
          : "Drag the control out to both ends."}
      </p>
      {ready ? <Button onClick={onContinue}>Prediction</Button> : null}
    </div>
  );
}

function Meter({
  label,
  text,
  fraction,
  tone,
}: {
  label: string;
  text: string;
  fraction: number;
  tone: "accent" | "ink";
}) {
  const width = `${Math.max(2, Math.min(100, fraction * 100))}%`;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-muted">{label}</span>
        <span className="font-mono text-muted tabular-nums">{text}</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-line">
        <div
          className={cn(
            "meter-fill h-full rounded-full",
            tone === "accent" ? "bg-effort" : "bg-accent",
          )}
          style={{ width }}
        />
      </div>
    </div>
  );
}

function Readout({ label, value, hot }: { label: string; value: string; hot?: boolean }) {
  return (
    <div className="bg-elevated px-3 py-3">
      <dt className="text-xs font-medium text-muted">{label}</dt>
      <dd
        className={cn(
          "mt-1 font-mono text-sm tabular-nums whitespace-nowrap",
          hot ? "text-accent" : "text-ink",
        )}
      >
        {value}
      </dd>
    </div>
  );
}

export function PredictBoard({
  machine,
  done,
  onSolved,
  onContinue,
}: {
  machine: MachineId;
  done: boolean;
  onSolved: () => void;
  onContinue: () => void;
}) {
  const spec = PREDICT[machine];
  return (
    <PredictForm
      key={`${machine}-${done ? "done" : "open"}`}
      spec={spec}
      done={done}
      onSolved={onSolved}
      onContinue={onContinue}
    />
  );
}

function PredictForm({
  spec,
  done,
  onSolved,
  onContinue,
}: {
  spec: PredictSpec;
  done: boolean;
  onSolved: () => void;
  onContinue: () => void;
}) {
  const [value, setValue] = useState(done ? spec.answer : spec.start);
  const [misses, setMisses] = useState(0);
  const [revealed, setRevealed] = useState(done);
  const [verdict, setVerdict] = useState<"idle" | "high" | "low" | "match">(
    done ? "match" : "idle",
  );
  const matched = verdict === "match";

  function lock() {
    const delta = value - spec.answer;
    if (Math.abs(delta) <= spec.tolerance) {
      setVerdict("match");
      setRevealed(true);
      onSolved();
      return;
    }
    setVerdict(delta > 0 ? "high" : "low");
    setMisses((count) => count + 1);
  }

  const status =
    verdict === "match"
      ? "That matches."
      : verdict === "high"
        ? "Too high."
        : verdict === "low"
          ? "Too low."
          : "Set a number, then lock it.";

  return (
    <div className="space-y-6">
      <p className="max-w-xl text-pretty">{spec.prompt}</p>
      <div className="rounded-xl border border-line bg-elevated p-4">
        <RangeField
          label={spec.control}
          min={spec.min}
          max={spec.max}
          step={spec.step}
          value={value}
          display={spec.format(value)}
          onChange={setValue}
        />
        <p
          role="status"
          className={cn(
            "mt-3 text-sm text-pretty",
            matched ? "text-ok" : verdict === "idle" ? "text-muted" : "text-warn",
          )}
        >
          {status}
        </p>
        {misses > 0 && !matched && !revealed ? (
          <p className="mt-2 max-w-xl text-sm text-pretty text-muted">{spec.hint}</p>
        ) : null}
        {revealed && !matched ? (
          <p className="mt-2 max-w-xl text-sm text-pretty text-muted">
            {spec.why} The value is {spec.format(spec.answer)}. Set the control there and lock it.
          </p>
        ) : null}
        {matched ? <p className="mt-2 max-w-xl text-sm text-pretty text-ink">{spec.why}</p> : null}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {matched ? (
            <Button onClick={onContinue}>The bench</Button>
          ) : (
            <Button onClick={lock}>Lock the guess</Button>
          )}
          {!matched && misses > 0 && !revealed ? (
            <Button
              variant="ghost"
              onClick={() => {
                setRevealed(true);
              }}
            >
              Show the working
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function Bargain({
  unlocked,
  remaining,
  done,
  onDone,
  onOpen,
}: {
  unlocked: boolean;
  remaining: { id: MachineId; name: string }[];
  done: boolean;
  onDone: () => void;
  onOpen: (id: MachineId) => void;
}) {
  const [replay, setReplay] = useState(false);
  if (!unlocked) {
    return (
      <section className="max-w-xl">
        <p className="font-mono text-xs text-muted tabular-nums">07</p>
        <h1 className="display mt-1">The bargain</h1>
        <p className="mt-3 text-pretty text-muted">
          Complete Feel, Predict, and Bench for all six machines. This page asks you to name the
          machine that fits a situation.
        </p>
        <ul className="mt-6 space-y-2">
          {remaining.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onOpen(item.id)}
                className="flex min-h-11 w-full items-center justify-between rounded-lg border border-line bg-elevated px-4 text-left hover:bg-surface"
              >
                <span className="font-medium">{item.name}</span>
                <span className="text-sm text-muted">Still open</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    );
  }
  if (done && !replay) {
    return (
      <section className="max-w-xl">
        <p className="font-mono text-xs text-muted tabular-nums">07</p>
        <h1 className="display mt-1">The bargain</h1>
        <p className="mt-3 text-pretty">
          The screw is a ramp wrapped around a shaft. The wedge is two ramps back to back. The wheel
          is a lever that never stops turning. Less force, more distance — the six machines are one
          bargain.
        </p>
        <ul className="mt-6 space-y-3">
          {SCENES.map((scene) => {
            const name = MACHINES.find((item) => item.id === scene.answer)?.name;
            return (
              <li key={scene.id} className="rounded-lg border border-line bg-elevated px-4 py-3">
                <p className="text-pretty">{scene.prompt}</p>
                <p className="mt-2 text-sm font-medium text-ok">{name}</p>
              </li>
            );
          })}
        </ul>
        <div className="mt-6">
          <Button variant="ghost" onClick={() => setReplay(true)}>
            Name them again
          </Button>
        </div>
      </section>
    );
  }
  return (
    <BargainRound
      key={replay ? "replay" : "first"}
      onDone={() => {
        onDone();
        setReplay(false);
      }}
    />
  );
}

function BargainRound({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<MachineId | null>(null);
  const [misses, setMisses] = useState(0);
  const scene = SCENES[step];
  if (!scene) return null;
  const matched = picked === scene.answer;
  const status = matched
    ? scene.why
    : picked == null
      ? "Choose the machine."
      : misses >= 2
        ? scene.why
        : scene.nudge;

  function choose(id: MachineId) {
    if (matched) return;
    setPicked(id);
    if (id !== scene.answer) setMisses((count) => count + 1);
  }

  function next() {
    if (step >= SCENES.length - 1) {
      onDone();
      return;
    }
    setStep((current) => current + 1);
    setPicked(null);
    setMisses(0);
  }

  return (
    <section className="max-w-xl">
      <p className="font-mono text-xs text-muted tabular-nums">
        {String(step + 1).padStart(2, "0")} of 06
      </p>
      <h1 className="display mt-1">The bargain</h1>
      <p className="mt-3 text-pretty">{scene.prompt}</p>
      <div
        className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3"
        role="group"
        aria-label="Machines"
      >
        {MACHINES.map((item) => {
          const correct = matched && item.id === scene.answer;
          const wrong = picked === item.id && !matched;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => choose(item.id)}
              className={cn(
                "min-h-11 rounded-lg border px-3 py-2 text-left text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                correct && "border-ok bg-elevated text-ok",
                wrong && "border-warn text-warn",
                !correct && !wrong && "border-line bg-elevated hover:bg-surface",
              )}
            >
              {item.name}
            </button>
          );
        })}
      </div>
      <p
        role="status"
        className={cn(
          "mt-4 text-sm text-pretty",
          matched ? "text-ok" : picked ? "text-warn" : "text-muted",
        )}
      >
        {status}
      </p>
      {matched ? (
        <div className="mt-4">
          <Button onClick={next}>{step >= SCENES.length - 1 ? "Close the book" : "Next"}</Button>
        </div>
      ) : null}
    </section>
  );
}
