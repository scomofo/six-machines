import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  BEATS,
  COMPOUNDS,
  FEEL,
  FIELD_GUIDE,
  MACHINE_IDS,
  MACHINES,
  PREDICT,
  SCENES,
  isMachineId,
  type MachineId,
} from "./course.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

function nonEmpty(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

describe("course content", () => {
  it("has six machines matching MACHINE_IDS", () => {
    assert.equal(MACHINE_IDS.length, 6);
    assert.deepEqual(MACHINES.map((machine) => machine.id), [...MACHINE_IDS]);
    assert.equal(new Set(MACHINE_IDS).size, 6);
  });

  it("every machine has complete copy", () => {
    for (const machine of MACHINES) {
      assert.ok(nonEmpty(machine.sentence), `${machine.id}: sentence`);
      assert.ok(nonEmpty(machine.formula), `${machine.id}: formula`);
      assert.ok(nonEmpty(machine.trade), `${machine.id}: trade`);
      assert.ok(nonEmpty(machine.world), `${machine.id}: world`);
    }
  });

  it("has the three expected beats", () => {
    assert.deepEqual(
      BEATS.map((beat) => beat.id),
      ["feel", "predict", "bench"],
    );
    for (const beat of BEATS) {
      assert.ok(nonEmpty(beat.name), `${beat.id}: name`);
      assert.ok(nonEmpty(beat.line), `${beat.id}: line`);
    }
  });

  it("feel and predict specs cover every machine", () => {
    for (const id of MACHINE_IDS) {
      assert.ok(FEEL[id], `FEEL missing ${id}`);
      assert.ok(PREDICT[id], `PREDICT missing ${id}`);
    }
  });

  it("predict answers sit inside their control range", () => {
    for (const id of MACHINE_IDS) {
      const spec = PREDICT[id];
      assert.ok(spec.answer >= spec.min && spec.answer <= spec.max, `${id}: answer in range`);
      assert.ok(spec.tolerance >= 0, `${id}: tolerance`);
      assert.ok(nonEmpty(spec.why), `${id}: why`);
      assert.ok(nonEmpty(spec.hint), `${id}: hint`);
    }
  });

  it("bargain scenes are valid", () => {
    assert.equal(SCENES.length, 6);
    const ids = new Set<string>();
    for (const scene of SCENES) {
      assert.ok(nonEmpty(scene.id) && !ids.has(scene.id), `scene id: ${scene.id}`);
      ids.add(scene.id);
      assert.ok(isMachineId(scene.answer), `scene ${scene.id}: answer`);
      assert.ok(nonEmpty(scene.prompt), `scene ${scene.id}: prompt`);
      assert.ok(nonEmpty(scene.nudge), `scene ${scene.id}: nudge`);
      assert.ok(nonEmpty(scene.why), `scene ${scene.id}: why`);
    }
  });

  it("field guide has ten valid items", () => {
    assert.equal(FIELD_GUIDE.length, 10);
    const ids = new Set<string>();
    for (const scene of FIELD_GUIDE) {
      assert.ok(nonEmpty(scene.id) && !ids.has(scene.id), `field guide id: ${scene.id}`);
      ids.add(scene.id);
      assert.ok(isMachineId(scene.answer), `field guide ${scene.id}: answer`);
      assert.ok(nonEmpty(scene.prompt), `field guide ${scene.id}: prompt`);
      assert.ok(nonEmpty(scene.nudge), `field guide ${scene.id}: nudge`);
      assert.ok(nonEmpty(scene.why), `field guide ${scene.id}: why`);
    }
  });

  it("compound machines dissect into real simple machines", () => {
    assert.equal(COMPOUNDS.length, 3);
    assert.deepEqual(
      COMPOUNDS.map((compound) => compound.id),
      ["bicycle", "wheelbarrow", "scissors"],
    );
    for (const compound of COMPOUNDS) {
      assert.ok(nonEmpty(compound.name), `${compound.id}: name`);
      assert.ok(nonEmpty(compound.line), `${compound.id}: line`);
      assert.ok(compound.parts.length >= 2, `${compound.id}: parts`);
      for (const part of compound.parts) {
        assert.ok(nonEmpty(part.part), `${compound.id}: part name`);
        assert.ok(isMachineId(part.machine), `${compound.id} ${part.part}: machine`);
        assert.ok(nonEmpty(part.job), `${compound.id} ${part.part}: job`);
      }
    }
  });

  it("every machine id resolves to a lab component file", () => {
    for (const id of MACHINE_IDS) {
      const file = join(ROOT, "src", "components", "labs", `${id}.tsx`);
      assert.ok(existsSync(file), `missing lab: ${file}`);
    }
  });

  it("the LABS wiring in index.tsx covers every machine id", () => {
    const source = readFileSync(join(ROOT, "src", "routes", "index.tsx"), "utf8");
    for (const id of MACHINE_IDS) {
      const pattern = new RegExp(`^\\s*${id}:\\s*\\w+Lab,`, "m");
      assert.ok(pattern.test(source), `LABS missing ${id}`);
    }
  });

  it("isMachineId rejects junk", () => {
    assert.equal(isMachineId("lever"), true);
    const id: MachineId = "screw";
    assert.equal(isMachineId(id), true);
    assert.equal(isMachineId("catapult"), false);
    assert.equal(isMachineId(null), false);
    assert.equal(isMachineId(undefined), false);
  });
});
