import { emptyBeats, sanitize, type Store } from "./progress-data.ts";
import { MACHINE_IDS, type BeatId, type MachineId } from "./course.ts";

const generationKey = "six-machines-v3";
const beats: BeatId[] = ["feel", "predict", "bench"];

function scope(storage: Storage) {
  return storage.getItem(generationKey) || "original";
}

export function readProgress(storage: Storage): Store {
  const generation = scope(storage);
  const prefix = `${generationKey}:${generation}:`;
  let progress: Store = { beats: emptyBeats(), capstone: false };
  if (generation === "original") {
    const old = storage.getItem("six-machines-v2") || storage.getItem("six-machines-v1");
    if (old) {
      try { progress = sanitize(JSON.parse(old)); } catch { /* ignore unreadable legacy data */ }
    }
  }
  for (const id of MACHINE_IDS) {
    for (const beat of beats) {
      if (storage.getItem(prefix + id + ":" + beat)) progress.beats[id][beat] = true;
    }
  }
  if (storage.getItem(prefix + "capstone")) progress.capstone = true;
  return progress;
}

export function recordCompletion(storage: Storage, id: MachineId | "capstone", beat: BeatId = "bench") {
  const item = id === "capstone" ? id : id + ":" + beat;
  storage.setItem(`${generationKey}:${scope(storage)}:${item}`, "1");
  return readProgress(storage);
}

export function resetCompletions(storage: Storage) {
  const previous = scope(storage);
  // A single write drops all prior completions together, including migrated progress.
  storage.setItem(generationKey, globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`);
  const prefix = `${generationKey}:${previous}:`;
  for (const id of MACHINE_IDS) {
    for (const beat of beats) storage.removeItem(prefix + id + ":" + beat);
  }
  storage.removeItem(prefix + "capstone");
}
