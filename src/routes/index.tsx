import { MachineMark } from "@/components/apparatus";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/chrome";
import { InclineLab } from "@/components/labs/incline";
import { LeverLab } from "@/components/labs/lever";
import { PulleyLab } from "@/components/labs/pulley";
import { ScrewLab } from "@/components/labs/screw";
import { WedgeLab } from "@/components/labs/wedge";
import { WheelLab } from "@/components/labs/wheel";
import {
  isMachineId,
  MACHINES,
  FEEL,
  type BeatId,
  type LabProps,
  type MachineId,
} from "@/lib/course";
import { cn } from "@/lib/cn";
import { useProgress } from "@/lib/progress";

import { Bargain, BeatRail, PredictBoard, TradeBoard } from "@/components/lesson";

const LABS: Record<Exclude<MachineId, "pulley">, (props: LabProps) => ReactNode> = {
  lever: LeverLab,
  wheel: WheelLab,
  incline: InclineLab,
  wedge: WedgeLab,
  screw: ScrewLab,
};

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => ({
    m: search.m === "bargain" ? ("bargain" as const) : isMachineId(search.m) ? search.m : "lever",
  }),
  component: CoursePage,
});

function CoursePage() {
  const { m } = Route.useSearch();
  const navigate = useNavigate({ from: "/" });
  const { beats, capstone, mark, markCapstone, reset, count, benchCount } = useProgress();
  const [beat, setBeat] = useState<BeatId>("feel");
  const [pulleyStrands, setPulleyStrands] = useState(FEEL.pulley.start);
  const [resetEpoch, setResetEpoch] = useState(0);
  const machine = MACHINES.find((item) => item.id === m) ?? MACHINES[0];
  const Lab = machine.id === "pulley" ? null : LABS[machine.id];

  return (
    <div className="min-h-dvh bg-bg text-ink">
      <header className="safe-top sticky top-0 z-20 border-b border-line bg-bg">
        <div className="mx-auto flex max-w-[1500px] items-end justify-between gap-4 px-4 py-4 lg:px-6">
          <div>
            <p className="text-xs font-medium tracking-wide text-muted">Workshop course</p>
            <p className="font-display text-2xl font-medium tracking-tight">Six Machines</p>
          </div>
          <p className="font-mono text-sm text-muted tabular-nums">
            {count} of 6 lessons · {benchCount} benches
          </p>
        </div>
      </header>
      <div className="mx-auto grid w-full max-w-[1500px] gap-8 px-4 py-6 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-8 lg:px-6 lg:py-8">
        <nav
          aria-label="Machines"
          className="machine-nav flex min-w-0 gap-2 overflow-x-auto lg:flex-col lg:gap-2 lg:overflow-visible"
        >
          {MACHINES.map((item) => {
            const active = item.id === m;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  setBeat("feel");
                  navigate({ search: { m: item.id } });
                }}
                className={cn(
                  "flex h-16 shrink-0 items-center gap-3 rounded-lg border px-3 text-left whitespace-nowrap lg:w-full",
                  active ? "border-line bg-elevated" : "border-transparent hover:bg-surface",
                )}
              >
                <MachineMark machine={item.id} />
                <span>
                  <span className="block text-[10px] font-mono text-muted">BENCH {item.index}</span>
                  <span className="font-medium">{item.name}</span>
                </span>
                <span className="ml-auto inline-flex w-4 justify-center">
                  {Object.values(beats[item.id]).every(Boolean) ? (
                    <Check className="size-4 text-ok" aria-label="Complete" />
                  ) : null}
                </span>
              </button>
            );
          })}
          <Button
            variant="ghost"
            aria-current={m === "bargain" ? "page" : undefined}
            className={m === "bargain" ? "bg-elevated" : undefined}
            onClick={() => navigate({ search: { m: "bargain" } })}
          >
            The bargain{capstone ? " ✓" : ""}
          </Button>
        </nav>
        <main className="min-w-0">
          {m === "bargain" ? (
            <Bargain
              unlocked={count === 6}
              remaining={MACHINES.filter((item) => !Object.values(beats[item.id]).every(Boolean))}
              done={capstone}
              onDone={markCapstone}
              onOpen={(id) => {
                setBeat("feel");
                navigate({ search: { m: id } });
              }}
            />
          ) : (
            <div key={`${machine.id}-${resetEpoch}`}>
              {count === 6 ? (
                <section className="mb-8 rounded-xl border border-line bg-elevated p-4">
                  <h2 className="font-display text-2xl font-medium">The workshop is complete.</h2>
                  <p className="mt-2 max-w-xl text-pretty text-muted">
                    The screw is a ramp wrapped around a shaft. The wedge is two ramps back to back.
                    The wheel is a lever that never stops turning. Less force, more distance — the
                    six machines are one bargain.
                  </p>
                </section>
              ) : null}
              <div className="lesson-header">
                <div>
                  <p className="font-mono text-xs text-effort tabular-nums">
                    THE SIX MACHINES / {machine.index}
                  </p>
                  <h1 className="display mt-2">{machine.name}</h1>
                  <p className="mt-3 max-w-2xl text-pretty text-muted">{machine.sentence}</p>
                  <p className="mt-3 text-xs text-muted">Seen in {machine.world}.</p>
                </div>
                <div className="lesson-formula">
                  <p>{machine.formula}</p>
                  <p>{machine.trade}</p>
                </div>
              </div>
              <div>
                <BeatRail value={beat} done={beats[machine.id]} onChange={setBeat} />
                <div className="mt-6" key={`${machine.id}-${beat}`}>
                  {beat === "feel" ? (
                    <TradeBoard
                      machine={machine.id}
                      value={machine.id === "pulley" ? pulleyStrands : undefined}
                      onValueChange={machine.id === "pulley" ? setPulleyStrands : undefined}
                      done={beats[machine.id].feel}
                      onExplored={() => mark(machine.id, "feel")}
                      onContinue={() => setBeat("predict")}
                    />
                  ) : null}
                  {beat === "predict" ? (
                    <PredictBoard
                      machine={machine.id}
                      done={beats[machine.id].predict}
                      onSolved={() => mark(machine.id, "predict")}
                      onContinue={() => setBeat("bench")}
                    />
                  ) : null}
                  {beat === "bench" && machine.id === "pulley" ? (
                    <PulleyLab
                      strands={pulleyStrands}
                      onStrandsChange={setPulleyStrands}
                      passed={beats.pulley.bench}
                      onPass={() => mark("pulley", "bench")}
                    />
                  ) : null}
                  {beat === "bench" && Lab ? (
                    <Lab
                      passed={beats[machine.id].bench}
                      onPass={() => mark(machine.id, "bench")}
                    />
                  ) : null}
                </div>
              </div>
            </div>
          )}
          <details className="model-assumptions">
            <summary>About this ideal model</summary>
            <p>
              Mechanical advantage (MA) is output force divided by input force; it has no units. The
              ratios assume ideal, frictionless machines, steady motion, perpendicular lever forces
              and vertical supporting pulley strands. A single-start screw has lead equal to pitch.
              Use the same units for both lengths.
            </p>
          </details>
          <div className="mt-10 flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-sm text-subtle">
              Ideal machines. Friction set aside, so the ratio stays visible.
            </p>
            <Button
              variant="ghost"
              onClick={() => {
                reset();
                setPulleyStrands(FEEL.pulley.start);
                setResetEpoch((value) => value + 1);
                setBeat("feel");
                navigate({ search: { m: "lever" } });
              }}
            >
              Reset the six jobs
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}
