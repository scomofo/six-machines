import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/chrome";
import { InclineLab } from "@/components/labs/incline";
import { LeverLab } from "@/components/labs/lever";
import { PulleyLab } from "@/components/labs/pulley";
import { ScrewLab } from "@/components/labs/screw";
import { WedgeLab } from "@/components/labs/wedge";
import { WheelLab } from "@/components/labs/wheel";
import { isMachineId, MACHINES, type LabProps, type MachineId } from "@/lib/course";
import { cn } from "@/lib/cn";
import { useProgress } from "@/lib/progress";

const LABS: Record<MachineId, (props: LabProps) => ReactNode> = {
  lever: LeverLab,
  wheel: WheelLab,
  pulley: PulleyLab,
  incline: InclineLab,
  wedge: WedgeLab,
  screw: ScrewLab,
};

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => ({
    m: isMachineId(search.m) ? search.m : "lever",
  }),
  component: CoursePage,
});

function CoursePage() {
  const { m } = Route.useSearch();
  const navigate = useNavigate({ from: "/" });
  const { done, mark, reset, count } = useProgress();
  const machine = MACHINES.find((item) => item.id === m) ?? MACHINES[0];
  const Lab = LABS[machine.id];

  return (
    <div className="min-h-dvh bg-bg text-ink">
      <header className="safe-top sticky top-0 z-20 border-b border-line bg-bg">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-4 py-4 lg:px-6">
          <div>
            <p className="text-xs font-medium tracking-wide text-muted">Workshop course</p>
            <p className="font-display text-2xl font-medium tracking-tight">Six Machines</p>
          </div>
          <p className="font-mono text-sm text-muted tabular-nums">
            {count} of 6
          </p>
        </div>
      </header>
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-6 lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-12 lg:px-6 lg:py-8">
        <nav aria-label="Machines" className="flex min-w-0 gap-2 overflow-x-auto lg:flex-col lg:gap-1 lg:overflow-visible">
          {MACHINES.map((item) => {
            const active = item.id === machine.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => navigate({ search: { m: item.id } })}
                className={cn(
                  "flex h-12 shrink-0 items-center gap-3 rounded-lg border px-3 text-left whitespace-nowrap lg:w-full",
                  active ? "border-line bg-elevated" : "border-transparent hover:bg-surface",
                )}
              >
                <span className="w-6 font-mono text-xs text-muted tabular-nums">{item.index}</span>
                <span className="font-medium">{item.name}</span>
                <span className="ml-auto inline-flex w-4 justify-center">
                  {done[item.id] ? <Check className="size-4 text-ok" aria-label="Complete" /> : null}
                </span>
              </button>
            );
          })}
        </nav>
        <main className="min-w-0">
          {count === 6 ? (
            <section className="mb-8 rounded-xl border border-line bg-elevated p-4">
              <h2 className="font-display text-2xl font-medium">The workshop is complete.</h2>
              <p className="mt-2 max-w-xl text-pretty text-muted">
                The screw is a ramp wrapped around a shaft. The wedge is two ramps back to back. The wheel is a
                lever that never stops turning. Less force, more distance — the six machines are one bargain.
              </p>
            </section>
          ) : null}
          <p className="font-mono text-xs text-muted tabular-nums">{machine.index}</p>
          <h1 className="display mt-1">{machine.name}</h1>
          <p className="mt-3 max-w-xl text-pretty text-muted">{machine.sentence}</p>
          <p className="mt-4 inline-block rounded-sm bg-surface px-3 py-2 font-mono text-sm text-ink">
            {machine.formula}
          </p>
          <p className="mt-3 max-w-xl text-sm text-pretty text-subtle">{machine.trade}</p>
          <p className="mt-2 text-sm text-muted">Seen in {machine.world}.</p>
          <div className="mt-6">
            <Lab passed={done[machine.id]} onPass={() => mark(machine.id)} />
          </div>
          <div className="mt-10 flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-sm text-subtle">Ideal machines. Friction set aside, so the ratio stays visible.</p>
            <Button variant="ghost" onClick={reset}>
              Reset the six jobs
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}
