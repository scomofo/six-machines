import { useCallback, useEffect, useState } from "react";
import { MACHINE_IDS, type BeatId, type MachineId } from "@/lib/course";

import { emptyBeats, type Store } from "./progress-data.ts";
import { readProgress, recordCompletion, resetCompletions } from "./progress-storage.ts";
export type { Beats } from "./progress-data.ts";

export function useProgress() {
  const [store, setStore] = useState<Store>({ beats: emptyBeats(), capstone: false });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const refresh = () => {
      try { setStore(readProgress(localStorage)); } catch { /* storage can be disabled */ }
    };
    refresh();
    setReady(true);
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);

  const mark = useCallback((id: MachineId, beat: BeatId = "bench") => {
    try {
      setStore(recordCompletion(localStorage, id, beat));
    } catch {
      setStore(current => ({ ...current, beats: { ...current.beats, [id]: { ...current.beats[id], [beat]: true } } }));
    }
  }, []);

  const markCapstone = useCallback(() => {
    try { setStore(recordCompletion(localStorage, "capstone")); }
    catch { setStore(current => ({ ...current, capstone: true })); }
  }, []);

  const reset = useCallback(() => {
    try { resetCompletions(localStorage); } catch { /* retain in-memory reset */ }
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
