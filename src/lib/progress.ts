import { useCallback, useEffect, useState } from "react";
import { MACHINE_IDS, type BeatId, type MachineId } from "@/lib/course";

const KEY = "six-machines-v2";
const LEGACY_KEY = "six-machines-v1";

export type Beats = Record<BeatId, boolean>;

type Store = {
  beats: Record<MachineId, Beats>;
  capstone: boolean;
};

function emptyBeats(): Record<MachineId, Beats> {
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

function sanitize(value: unknown): Store {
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

function load(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return sanitize(JSON.parse(raw));
    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy) return sanitize(JSON.parse(legacy));
  } catch {
    /* ignore broken storage */
  }
  return { beats: emptyBeats(), capstone: false };
}

export function useProgress() {
  const [store, setStore] = useState<Store>({ beats: emptyBeats(), capstone: false });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setStore(load());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify(store));
  }, [store, ready]);

  const mark = useCallback((id: MachineId, beat: BeatId = "bench") => {
    setStore((current) => {
      if (current.beats[id][beat]) return current;
      return {
        ...current,
        beats: {
          ...current.beats,
          [id]: { ...current.beats[id], [beat]: true },
        },
      };
    });
  }, []);

  const markCapstone = useCallback(() => {
    setStore((current) => (current.capstone ? current : { ...current, capstone: true }));
  }, []);

  const reset = useCallback(() => {
    setStore({ beats: emptyBeats(), capstone: false });
  }, []);

  const count = MACHINE_IDS.reduce((sum, id) => sum + (store.beats[id].bench ? 1 : 0), 0);

  return { ready, beats: store.beats, capstone: store.capstone, mark, markCapstone, reset, count };
}
