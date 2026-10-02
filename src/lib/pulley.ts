export const PULLEY_STRANDS = [1, 2, 3, 4, 5, 6] as const;
export const PULLEY_LOAD = 200;
export const PULLEY_BUDGET = 50;
export const PULLEY_SCALE = 120;
export const PULLEY_TARGET_ROPE = 1;
export const PULLEY_MAX_ROPE = 1.6;

export function pulleyModel(strands: number, rope = 0) {
  if (!(PULLEY_STRANDS as readonly number[]).includes(strands)) {
    throw new RangeError("A pulley needs 1–6 integer supporting strands.");
  }
  const hauled = Math.max(0, Math.min(PULLEY_MAX_ROPE, rope));
  const effort = PULLEY_LOAD / strands;
  return {
    strands,
    effort,
    canLift: effort <= PULLEY_BUDGET + 0.05,
    rope: hauled,
    rise: hauled / strands,
    risePixels: (hauled / strands) * PULLEY_SCALE,
    pullDirection: strands === 2 ? -1 : 1,
  };
}

// Every vertical segment in supports acts on the travelling block. For an odd
// count, the rope starts on that block; for an even count it starts on the beam.
// The final vertical segment is the free end and is never counted as support.
export function compoundPulleyGeometry(strands: number, rope = 0) {
  const model = pulleyModel(strands, rope);
  const odd = strands % 2 === 1;
  const startX = strands >= 5 ? 140 : 190;
  const blockY = 262 - model.risePixels;
  const handY = 118 + model.rope * PULLEY_SCALE;
  const supports = [];
  const sheaves = [];
  let path = `M${startX} ${odd ? blockY : 40}`;
  for (let i = 0; i < strands; i++) {
    const x = startX + i * 50;
    const down = odd ? i % 2 === 1 : i % 2 === 0;
    supports.push({ x, top: !odd && i === 0 ? 40 : 80, bottom: blockY });
    path += `V${down ? blockY : 80}`;
    if (i < strands - 1 || !down) {
      path += `A25 25 0 0 ${down ? 0 : 1} ${x + 50} ${down ? blockY : 80}`;
      sheaves.push({ x: x + 25, y: down ? blockY : 80, travelling: down });
    }
  }
  path += `V${handY}`;
  return {
    ...model,
    odd,
    startX,
    blockY,
    handY,
    handX: startX + strands * 50,
    loadX: startX + ((strands - 1) * 50) / 2,
    loadY: blockY + 44,
    path,
    supports,
    sheaves,
  };
}
