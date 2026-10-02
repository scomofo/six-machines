import "./curriculum-loader.mjs";
import test from "node:test";
import assert from "node:assert/strict";
const { FEEL, PREDICT, MACHINE_IDS, feelWork } = await import("../src/lib/course.ts");
const { emptyBeats, sanitize } = await import("../src/lib/progress-data.ts");
test("six machine comparisons conserve ideal work across their full ranges", () => {
  for (const id of MACHINE_IDS) {
    const spec = FEEL[id],
      expected = feelWork(spec, spec.start);
    for (let x = spec.min; x <= spec.max + 1e-9; x += spec.step)
      assert.ok(Math.abs(feelWork(spec, x) - expected) < 1e-9, id);
  }
});
test("every permitted finite wedge achieves the same gap within its length", () => {
  for (let thickness = FEEL.wedge.min; thickness <= FEEL.wedge.max; thickness += 0.1) {
    const depth = FEEL.wedge.distance(thickness);
    assert.ok(depth <= 0.12 + 1e-12);
    assert.ok(Math.abs((depth * thickness) / 12 - 0.02) < 1e-12);
  }
});
test("six prediction answer keys agree with independent calculations", () => {
  const expected = {
    lever: (120 * 0.4) / 1.6,
    wheel: 80 / 5,
    pulley: 4 * 0.5,
    incline: (200 * 1) / 4,
    wedge: (180 * 3) / 12,
    screw: (2 * Math.PI * 40) / 5,
  };
  for (const id of MACHINE_IDS)
    assert.ok(Math.abs(PREDICT[id].answer - expected[id]) <= PREDICT[id].tolerance, id);
});
test("empty, malformed, current and legacy progress preserve distinct beats", () => {
  for (const raw of [null, [], {}, "broken"])
    assert.deepEqual(sanitize(raw), { beats: emptyBeats(), capstone: false });
  const migrated = sanitize({ lever: true, wheel: false });
  assert.deepEqual(migrated.beats.lever, { feel: false, predict: false, bench: true });
  assert.equal(migrated.capstone, false);
  const current = sanitize({
    beats: { lever: { feel: true, predict: true, bench: true }, wheel: { feel: "true" } },
    capstone: true,
  });
  assert.deepEqual(current.beats.lever, { feel: true, predict: true, bench: true });
  assert.equal(current.beats.wheel.feel, false);
  assert.equal(current.capstone, true);
  assert.deepEqual(sanitize({ beats: emptyBeats(), capstone: false }), {
    beats: emptyBeats(),
    capstone: false,
  });
});
