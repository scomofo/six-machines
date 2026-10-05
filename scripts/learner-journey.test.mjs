import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const journey = fileURLToPath(new URL("./learner-journey.mjs", import.meta.url));
// Exercise the real CLI and its allowlist, stopping at the first filesystem
// write. Tests need neither a browser/server nor permission to create /workspace.
// Preload Playwright before intercepting the journey's mkdirSync call.
const stopBeforeWrite = `
  import ${JSON.stringify(import.meta.resolve("playwright"))};
  import ${JSON.stringify(import.meta.resolve("playwright/test"))};
  import fs from "node:fs";
  import { syncBuiltinESMExports } from "node:module";
  fs.mkdirSync = (path, options) => {
    console.log(JSON.stringify({ path, options }));
    process.exit(0);
  };
  syncBuiltinESMExports();
`;
const preload = `data:text/javascript,${encodeURIComponent(stopBeforeWrite)}`;

function runJourney(output) {
  const result = spawnSync(
    process.execPath,
    [
      "--import",
      preload,
      journey,
      "http://127.0.0.1:5173",
      ...(output === undefined ? [] : [output]),
    ],
    { encoding: "utf8", timeout: 10_000 },
  );
  assert.ifError(result.error);
  return result;
}

for (const output of [undefined, "/workspace/screenshots/six-machines-journey/custom"])
  test(`journey accepts ${output ?? "the default screenshots directory"}`, () => {
    const result = runJourney(output);
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), {
      path: output ?? "/workspace/screenshots/six-machines-journey",
      options: { recursive: true },
    });
  });

for (const output of [
  "/workspace/six-machines",
  "/workspace/screenshots/../six-machines",
  "/workspace/screenshots-other/journey",
  "/workspace/screenshots",
  "/tmp/six-machines-journey",
])
  test(`journey rejects ${output} before creating artifacts`, () => {
    const result = runJourney(output);
    assert.equal(result.status, 1, result.stdout || result.stderr);
    assert.equal(result.stdout, "", "must not reach mkdirSync");
    const verdict = JSON.parse(result.stderr);
    assert.equal(verdict.ok, false);
    assert.match(
      verdict.error,
      /^journey output path must be under \/workspace\/screenshots, got /,
    );
  });
