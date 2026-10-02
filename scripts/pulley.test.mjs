import "./curriculum-loader.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
const { pulleyModel, compoundPulleyGeometry } = await import("../src/lib/pulley.ts");
const { PulleyRig } = await import("../src/components/pulley-rig.tsx");
const { FEEL } = await import("../src/lib/course.ts");

test("every lesson strand count has a matching rig and the same ideal force law", () => {
  for (let strands = FEEL.pulley.min; strands <= FEEL.pulley.max; strands++) {
    const model = pulleyModel(strands, 1);
    assert.equal(model.effort, FEEL.pulley.effort(strands));
    assert.equal(model.canLift, strands >= 4);
    assert.equal(model.rise, 1 / strands);
    assert.ok(Math.abs(model.effort * model.rope - 200 * model.rise) < 1e-10);
    const svg = renderToStaticMarkup(createElement(PulleyRig, { strands, rope: 0 }));
    assert.equal((svg.match(/ data-supporting-strand=/g) || []).length, strands);
    assert.match(svg, new RegExp(`data-supporting-strands="${strands}"`));
    assert.match(svg, /data-pulley-load/);
  }
});

test("compound rope stays continuous and keeps its total length as the load rises", () => {
  for (const strands of [3, 4, 5, 6]) {
    const initial = compoundPulleyGeometry(strands, 0);
    const variableLength = (rig) =>
      rig.supports.reduce((sum, s) => sum + s.bottom - s.top, 0) + rig.handY - 80;
    for (const hauled of [0.25, 1, 1.6]) {
      const rig = compoundPulleyGeometry(strands, hauled);
      assert.equal((rig.path.match(/M/g) || []).length, 1);
      assert.equal(rig.supports.length, strands);
      assert.equal(rig.odd, strands % 2 === 1);
      assert.ok(Math.abs(variableLength(rig) - variableLength(initial)) < 1e-9);
      assert.ok(Math.abs(initial.loadY - rig.loadY - (hauled / strands) * 120) < 1e-9);
      assert.equal(rig.handX, initial.handX);
      assert.equal(rig.handY - initial.handY, hauled * 120);
    }
  }
});

test("pulley motion clamps to the starting floor and rope limit", () => {
  for (const strands of [1, 2, 3, 4, 5, 6]) {
    assert.equal(pulleyModel(strands, -1).rise, 0);
    assert.equal(pulleyModel(strands, 99).rope, 1.6);
    assert.equal(pulleyModel(strands).pullDirection, strands === 2 ? -1 : 1);
  }
  for (const strands of [0, 1.5, 7, NaN]) {
    assert.throws(() => pulleyModel(strands), RangeError);
  }
});
