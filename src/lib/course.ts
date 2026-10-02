import { n1 } from "./format.ts";

export const MACHINE_IDS = ["lever", "wheel", "pulley", "incline", "wedge", "screw"] as const;

export type MachineId = (typeof MACHINE_IDS)[number];

export const BEAT_IDS = ["feel", "predict", "bench"] as const;

export type BeatId = (typeof BEAT_IDS)[number];

export const BEATS: { id: BeatId; index: string; name: string; line: string }[] = [
  {
    id: "feel",
    index: "01",
    name: "Feel",
    line: "Drag both ends. Watch the push trade places with distance.",
  },
  {
    id: "predict",
    index: "02",
    name: "Predict",
    line: "Commit to a number, then lock it. The formula above is fair game.",
  },
  {
    id: "bench",
    index: "03",
    name: "Bench",
    line: "Same bargain, with your hands on the machine.",
  },
];

export type LabProps = {
  passed: boolean;
  onPass: () => void;
};

export function isMachineId(value: unknown): value is MachineId {
  return typeof value === "string" && (MACHINE_IDS as readonly string[]).includes(value);
}

export const MACHINES: {
  id: MachineId;
  index: string;
  name: string;
  sentence: string;
  formula: string;
  trade: string;
  world: string;
}[] = [
  {
    id: "lever",
    index: "01",
    name: "Lever",
    sentence: "A rigid bar that turns on a fulcrum.",
    formula: "MA = effort arm ÷ load arm",
    trade: "Lengthen the effort arm and the push shrinks. Your hand pays for it in distance.",
    world: "a crowbar, a seesaw, a wheelbarrow, tweezers",
  },
  {
    id: "wheel",
    index: "02",
    name: "Wheel and axle",
    sentence: "A large wheel fixed to a smaller axle. The handle walks the long circle.",
    formula: "MA = wheel radius ÷ axle radius",
    trade: "A wider wheel multiplies your pull. The rope on the axle climbs a shorter path.",
    world: "a doorknob, a screwdriver handle, a ship's wheel",
  },
  {
    id: "pulley",
    index: "03",
    name: "Pulley",
    sentence: "A grooved wheel and a rope. Extra strands share the load.",
    formula: "MA = strands supporting the load",
    trade: "More strands mean less force, and more rope hauled for the same lift.",
    world: "a flag hoist, a crane, window blinds",
  },
  {
    id: "incline",
    index: "04",
    name: "Inclined plane",
    sentence: "A ramp. The same rise, taken on a longer slant.",
    formula: "MA = ramp length ÷ height",
    trade: "Lower the slope and the push shrinks. The crate rolls farther to gain the height.",
    world: "a loading ramp, a switchback trail, a gangway",
  },
  {
    id: "wedge",
    index: "05",
    name: "Wedge",
    sentence: "Two ramps set back to back, driven into a split.",
    formula: "MA = length ÷ thickness",
    trade: "A thinner wedge needs more depth and answers with a harder push to the sides.",
    world: "an axe, a knife, a doorstop",
  },
  {
    id: "screw",
    index: "06",
    name: "Screw",
    sentence: "An inclined plane wrapped around a cylinder.",
    formula: "MA = 2π × handle radius ÷ pitch",
    trade: "A finer pitch takes more turns and less effort to advance the same depth.",
    world: "a jar lid, a vise, a wood screw",
  },
];

export type FeelSpec = {
  prompt: string;
  control: string;
  min: number;
  max: number;
  step: number;
  start: number;
  format: (value: number) => string;
  low: string;
  high: string;
  effortLabel: string;
  distanceLabel: string;
  /** Display distance in centimeters. The function still returns meters so work stays in joules. */
  distanceInCm?: boolean;
  effort: (value: number) => number;
  distance: (value: number) => number;
};

const joules = (effort: number, distance: number) => effort * distance;

export const FEEL: Record<MachineId, FeelSpec> = {
  lever: {
    prompt:
      "The crate rises 0.2 m. Slide the fulcrum. A shorter load arm lightens the push and lengthens the path of your hand.",
    control: "Fulcrum, from the load",
    min: 0.4,
    max: 1.6,
    step: 0.05,
    start: 1,
    format: (value) => `${n1(value)} m`,
    low: "Near the load",
    high: "Near your hand",
    effortLabel: "Push",
    distanceLabel: "Hand path",
    effort: (fulcrum) => 120 * (fulcrum / (2 - fulcrum)),
    distance: (fulcrum) => 0.2 * ((2 - fulcrum) / fulcrum),
  },
  wheel: {
    prompt:
      "The rope climbs 0.3 m. Widen the wheel. The pull falls. Your hand walks a longer circle.",
    control: "Wheel, in axle radii",
    min: 2,
    max: 8,
    step: 0.1,
    start: 4,
    format: (value) => `${n1(value)}×`,
    low: "Narrow",
    high: "Wide",
    effortLabel: "Pull",
    distanceLabel: "Hand path",
    effort: (ratio) => 80 / ratio,
    distance: (ratio) => 0.3 * ratio,
  },
  pulley: {
    prompt:
      "The load rises 0.4 m. Add strands. Each strand takes a share of the weight and asks for more rope.",
    control: "Strands on the load",
    min: 1,
    max: 6,
    step: 1,
    start: 2,
    format: (value) => String(Math.round(value)),
    low: "One strand",
    high: "Six strands",
    effortLabel: "Pull",
    distanceLabel: "Rope hauled",
    effort: (strands) => 200 / strands,
    distance: (strands) => 0.4 * strands,
  },
  incline: {
    prompt: "The rise is fixed at 1 m. Stretch the ramp. The push eases. The walk gets longer.",
    control: "Length of the ramp",
    min: 1.5,
    max: 6,
    step: 0.1,
    start: 3,
    format: (value) => `${n1(value)} m`,
    low: "Steep",
    high: "Gentle",
    effortLabel: "Push",
    distanceLabel: "Walk",
    effort: (length) => 100 / length,
    distance: (length) => length,
  },
  wedge: {
    prompt:
      "Open a 2 cm gap with a 12 cm-long wedge. Every allowed thickness can achieve this gap. Thin the wedge: the steady push falls, but insertion distance grows.",
    control: "Thickness",
    min: 2,
    max: 8,
    step: 0.1,
    start: 4,
    format: (value) => `${n1(value)} cm`,
    low: "Thin",
    high: "Thick",
    effortLabel: "Push",
    distanceLabel: "Depth",
    distanceInCm: true,
    effort: (thickness) => (200 * thickness) / 12,
    distance: (thickness) => (12 * 0.02) / thickness,
  },
  screw: {
    prompt:
      "Drive 12 mm into the wood. A finer pitch takes more turns of a 50 mm handle, and less force on each one.",
    control: "Pitch",
    min: 2,
    max: 12,
    step: 0.5,
    start: 6,
    format: (value) => `${n1(value)} mm`,
    low: "Fine",
    high: "Coarse",
    effortLabel: "Effort",
    distanceLabel: "Hand path",
    effort: (pitch) => 800 / ((2 * Math.PI * 50) / pitch),
    distance: (pitch) => (12 / pitch) * 2 * Math.PI * 0.05,
  },
};

export function feelWork(spec: FeelSpec, value: number) {
  return joules(spec.effort(value), spec.distance(value));
}

export type PredictSpec = {
  prompt: string;
  control: string;
  min: number;
  max: number;
  step: number;
  start: number;
  answer: number;
  tolerance: number;
  format: (value: number) => string;
  hint: string;
  why: string;
};

export const PREDICT: Record<MachineId, PredictSpec> = {
  lever: {
    prompt:
      "Class 1. The crate is 120 N and sits 0.4 m from the fulcrum. Your hand is 1.6 m from the fulcrum. How hard do you push?",
    control: "Your guess",
    min: 10,
    max: 160,
    step: 1,
    start: 90,
    answer: 30,
    tolerance: 3,
    format: (value) => `${Math.round(value)} N`,
    hint: "Advantage is the long arm divided by the short arm. Then divide the load by that.",
    why: "1.6 ÷ 0.4 = 4. The push is 120 ÷ 4 = 30 N. Your hand moves four times as far as the crate.",
  },
  wheel: {
    prompt: "The wheel is five times the axle. The bucket weighs 80 N. What pull turns the wheel?",
    control: "Your guess",
    min: 4,
    max: 80,
    step: 1,
    start: 48,
    answer: 16,
    tolerance: 2,
    format: (value) => `${Math.round(value)} N`,
    hint: "Advantage is the radius ratio. Divide the load by it.",
    why: "Advantage is 5. The pull is 80 ÷ 5 = 16 N, and your hand travels five times the rope.",
  },
  pulley: {
    prompt: "Four strands hold a 200 N load. You raise it 0.5 m. How much rope do you haul?",
    control: "Your guess",
    min: 0.5,
    max: 4,
    step: 0.1,
    start: 0.5,
    answer: 2,
    tolerance: 0.15,
    format: (value) => `${n1(value)} m`,
    hint: "The load rises once. Each supporting strand must shorten by that same rise.",
    why: "Four strands each shorten 0.5 m, so you haul 2 m of rope. The pull is only 50 N.",
  },
  incline: {
    prompt:
      "The ramp is 4 m long and rises 1 m. The crate weighs 200 N. What is the push along the ramp?",
    control: "Your guess",
    min: 20,
    max: 200,
    step: 1,
    start: 140,
    answer: 50,
    tolerance: 4,
    format: (value) => `${Math.round(value)} N`,
    hint: "Advantage is length divided by height. Divide the weight by that.",
    why: "4 ÷ 1 = 4. The push is 200 ÷ 4 = 50 N. You walk the whole 4 m to gain 1 m.",
  },
  wedge: {
    prompt:
      "The wedge is 12 cm long and 3 cm thick. The log resists with 180 N across the split. What steady input force drives it in the ideal, frictionless model?",
    control: "Your guess",
    min: 15,
    max: 180,
    step: 1,
    start: 120,
    answer: 45,
    tolerance: 4,
    format: (value) => `${Math.round(value)} N`,
    hint: "Advantage is length divided by thickness. Divide the resistance by that.",
    why: "12 ÷ 3 = 4. The input force is 180 ÷ 4 = 45 N. The thin face pays you back by needing more depth.",
  },
  screw: {
    prompt:
      "Pitch is 5 mm. The handle radius is 40 mm. About what advantage does one full turn give?",
    control: "Your guess",
    min: 5,
    max: 80,
    step: 1,
    start: 12,
    answer: 50,
    tolerance: 4,
    format: (value) => `${Math.round(value)}×`,
    hint: "One turn of the hand is a circle, 2π times the radius. Divide that path by the pitch.",
    why: "2π × 40 ÷ 5 is about 50. The screw advances 5 mm while your hand walks roughly 250 mm.",
  },
};

export type Scene = {
  id: string;
  prompt: string;
  answer: MachineId;
  nudge: string;
  why: string;
};

export const SCENES: Scene[] = [
  {
    id: "dock",
    prompt: "A crate must rise onto a dock. You can walk a long way. You cannot lift it.",
    answer: "incline",
    nudge: "The load stays on a surface. You walk the long way up.",
    why: "A ramp. The same rise, taken as a longer, lighter push.",
  },
  {
    id: "nail",
    prompt:
      "A nail sits flush in a board. You need a small push at the far end of a bar to pry it.",
    answer: "lever",
    nudge: "A bar and a pivot. The nail is on the short side.",
    why: "A crowbar is a class 1 lever. Short arm on the nail, long arm in your hands.",
  },
  {
    id: "flag",
    prompt: "A flag must rise a pole. You pull down, and the cloth goes up.",
    answer: "pulley",
    nudge: "The rope reverses. Pull down, the load goes up.",
    why: "A pulley turns the pull around. More strands, if the flag is heavy, mean more rope.",
  },
  {
    id: "log",
    prompt: "A log will not split under your hands. A thin tool driven into the seam will open it.",
    answer: "wedge",
    nudge: "The tool itself is a ramp, driven into the seam.",
    why: "A wedge is two ramps back to back. Depth in becomes a sideways split.",
  },
  {
    id: "lid",
    prompt: "A tight lid must come off with a twist, not a straight pull.",
    answer: "screw",
    nudge: "The ramp is wrapped around the neck. Turning walks it.",
    why: "The thread is an inclined plane wrapped around the neck of the jar.",
  },
  {
    id: "valve",
    prompt: "A valve is stiff on its shaft. A larger wheel on that same shaft lets you turn it.",
    answer: "wheel",
    nudge: "Your hands take the long circle. The shaft takes the short one.",
    why: "Wheel and axle. A bigger radius multiplies the twist on the valve.",
  },
];

export const FIELD_GUIDE: Scene[] = [
  {
    id: "doorknob",
    prompt: "A round knob turns in your palm. The latch bolt slides on a much smaller spindle.",
    answer: "wheel",
    nudge: "Your hand takes the wide circle. The spindle takes the narrow one.",
    why: "Wheel and axle. The knob's wide radius multiplies the twist on the latch spindle.",
  },
  {
    id: "knife",
    prompt: "The blade sinks into the onion. The cutting edge is far thinner than the spine.",
    answer: "wedge",
    nudge: "The blade itself is a ramp, driven down.",
    why: "A kitchen knife is a wedge. A thin edge trades a long cut for a hard sideways push.",
  },
  {
    id: "wheelchair-ramp",
    prompt: "The ramp runs the full length of the steps. Same entrance, longer way in.",
    answer: "incline",
    nudge: "The rise is fixed. The run is stretched.",
    why: "An inclined plane. A long, gentle run trades distance for a push a chair can manage.",
  },
  {
    id: "flagpole",
    prompt: "The halyard runs over the truck at the top of the pole. You haul down; the flag climbs.",
    answer: "pulley",
    nudge: "The rope reverses direction at the top.",
    why: "A pulley turns the pull around. The truck is a grooved wheel; more strands would share a heavier load.",
  },
  {
    id: "jar-lid",
    prompt: "The lid turns a quarter-turn and seals. The glass thread walks it down onto the rim.",
    answer: "screw",
    nudge: "The ramp is wrapped around the neck.",
    why: "The thread is an inclined plane wrapped around the jar. Turning walks the lid down.",
  },
  {
    id: "seesaw",
    prompt: "Two riders, one board, one pivot. The heavier rider scoots inward to balance.",
    answer: "lever",
    nudge: "A bar and a pivot. The heavy side shortens its arm.",
    why: "A class 1 lever. Shortening the load arm balances a heavier rider with the same push.",
  },
  {
    id: "screwdriver",
    prompt: "The fat handle turns in your fist. The tip bites the screw head.",
    answer: "wheel",
    nudge: "Your hand takes the wide circle. The shaft takes the narrow one.",
    why: "Wheel and axle. The handle's wide radius multiplies the twist delivered at the tip.",
  },
  {
    id: "axe",
    prompt: "The head drives into the round. The cheeks force the two halves apart.",
    answer: "wedge",
    nudge: "The head itself is a ramp, driven into the seam.",
    why: "An axe head is a wedge. Depth driven in becomes a splitting push to the sides.",
  },
  {
    id: "crane",
    prompt:
      "The hook hangs from a block. The cable reeves through several sheaves before it reaches the winch.",
    answer: "pulley",
    nudge: "Many strands share the load.",
    why: "Block and tackle. Each supporting strand takes a share of the weight, at the cost of much more cable.",
  },
  {
    id: "staircase",
    prompt: "Each step is a small rise. The whole flight stretches the climb over a long run.",
    answer: "incline",
    nudge: "Many small rises, one long run.",
    why: "A staircase is an inclined plane broken into steps. The long run eases the climb.",
  },
];

export type CompoundPart = {
  part: string;
  machine: MachineId;
  job: string;
};

export type CompoundMachine = {
  id: string;
  name: string;
  line: string;
  parts: CompoundPart[];
};

export const COMPOUNDS: CompoundMachine[] = [
  {
    id: "bicycle",
    name: "Bicycle",
    line: "Three machines in one frame.",
    parts: [
      {
        part: "Wheels",
        machine: "wheel",
        job: "The rim is the wheel, the hub the axle — every turn walks the road.",
      },
      {
        part: "Brake handles",
        machine: "lever",
        job: "A short pull at the grip becomes a hard squeeze at the caliper.",
      },
      {
        part: "Frame bolts",
        machine: "screw",
        job: "Threads turn a twist into a clamping hold.",
      },
    ],
  },
  {
    id: "wheelbarrow",
    name: "Wheelbarrow",
    line: "A lever that rolls.",
    parts: [
      {
        part: "Handles",
        machine: "lever",
        job: "The wheel is the fulcrum; your hands take the long arm.",
      },
      {
        part: "Wheel",
        machine: "wheel",
        job: "Wheel and axle — the barrow rolls instead of dragging.",
      },
    ],
  },
  {
    id: "scissors",
    name: "Scissors",
    line: "Two machines crossing.",
    parts: [
      {
        part: "Handles",
        machine: "lever",
        job: "Two levers sharing one fulcrum at the pivot screw.",
      },
      {
        part: "Blades",
        machine: "wedge",
        job: "Each blade is a wedge; the crossing edges split as they close.",
      },
    ],
  },
];
