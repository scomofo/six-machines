import assert from "node:assert/strict";
import test from "node:test";
import { readProgress, recordCompletion, resetCompletions } from "./progress-storage.ts";

test("independent tabs keep both beats and reset supersedes legacy progress", () => {
  const items = new Map([["six-machines-v1", JSON.stringify({ lever: true })]]);
  const storage = {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => items.set(key, value),
    removeItem: (key: string) => items.delete(key),
  } as unknown as Storage;
  assert.equal(readProgress(storage).beats.lever.bench, true);
  recordCompletion(storage, "wheel", "feel");
  recordCompletion(storage, "pulley", "predict");
  assert.equal(readProgress(storage).beats.wheel.feel, true);
  assert.equal(readProgress(storage).beats.pulley.predict, true);
  resetCompletions(storage);
  assert.equal(readProgress(storage).beats.lever.bench, false);
  recordCompletion(storage, "capstone");
  assert.equal(readProgress(storage).beats.wheel.feel, false);
  assert.equal(readProgress(storage).capstone, true);
});
