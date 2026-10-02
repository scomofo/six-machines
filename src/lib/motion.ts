import { useCallback, useEffect, useRef } from "react";

export function animateValue(
  from: number,
  to: number,
  ms: number,
  onUpdate: (value: number) => void,
  onDone?: () => void,
) {
  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || ms <= 0) {
    onUpdate(to);
    onDone?.();
    return () => {};
  }
  const t0 = performance.now();
  let raf = 0;
  let stopped = false;
  const frame = (now: number) => {
    if (stopped) return;
    const k = Math.min(1, (now - t0) / ms);
    const eased = 1 - (1 - k) ** 3;
    onUpdate(from + (to - from) * eased);
    if (k < 1) raf = requestAnimationFrame(frame);
    else onDone?.();
  };
  raf = requestAnimationFrame(frame);
  return () => {
    stopped = true;
    cancelAnimationFrame(raf);
  };
}

export function useMotion() {
  const cancelRef = useRef<() => void>(() => {});
  useEffect(() => () => cancelRef.current(), []);
  const play = useCallback(
    (
      from: number,
      to: number,
      ms: number,
      onUpdate: (value: number) => void,
      onDone?: () => void,
    ) => {
      cancelRef.current();
      cancelRef.current = animateValue(from, to, ms, onUpdate, onDone);
    },
    [],
  );
  return Object.assign(play, { cancel: () => cancelRef.current() });
}
