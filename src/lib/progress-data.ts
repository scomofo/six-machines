import { MACHINE_IDS, type BeatId, type MachineId } from "./course.ts";

export type Beats = Record<BeatId, boolean>;

export type Store = {
  beats: Record<MachineId, Beats>;
  capstone: boolean;
};

export function emptyBeats(): Record<MachineId, Beats> {
  return {
    lever: { feel: false, predict: false, bench: false },
    wheel: { feel: false, predict: false, bench: false },
    pulley: { feel: false, predict: false, bench: false },
    incline: { feel: false, predict: false, bench: false },
    wedge: { feel: false, predict: false, bench: false },
    screw: { feel: false, predict: false, bench: false },
  };
}

function readBeats(cell: unknown): Beats {
  const c = cell && typeof cell === "object" ? (cell as Record<string, unknown>) : {};
  return {
    feel: c.feel === true,
    predict: c.predict === true,
    bench: c.bench === true,
  };
}

export function sanitize(value: unknown): Store {
  const beats = emptyBeats();
  if (!value || typeof value !== "object") return { beats, capstone: false };
  const record = value as Record<string, unknown>;
  if (record.beats && typeof record.beats === "object") {
    const raw = record.beats as Record<string, unknown>;
    for (const id of MACHINE_IDS) beats[id] = readBeats(raw[id]);
    return { beats, capstone: record.capstone === true };
  }
  for (const id of MACHINE_IDS) {
    if (record[id] === true) beats[id] = { feel: false, predict: false, bench: true };
  }
  return { beats, capstone: false };
}
