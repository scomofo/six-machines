import { useCallback, useEffect, useState } from "react";
import { MACHINE_IDS, type BeatId, type MachineId } from "@/lib/course";

const KEY = "six-machines-v2";
const LEGACY_KEY = "six-machines-v1";

import { emptyBeats, sanitize, type Store } from "./progress-data.ts";
export type { Beats } from "./progress-data.ts";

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
    try {
      localStorage.setItem(KEY, JSON.stringify(store));
    } catch {
      /* storage may be unavailable */
    }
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

  const benchCount = MACHINE_IDS.reduce((sum, id) => sum + (store.beats[id].bench ? 1 : 0), 0);
  const count = MACHINE_IDS.filter((id) => Object.values(store.beats[id]).every(Boolean)).length;

  return {
    ready,
    beats: store.beats,
    capstone: store.capstone,
    mark,
    markCapstone,
    reset,
    count,
    benchCount,
  };
}
