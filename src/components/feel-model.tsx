import { Stage } from "@/components/chrome";
import {
  Bolt,
  DialMarks,
  Dimension,
  ForceArrow,
  LoadBlock,
  Rope,
  Sheave,
  WorkSurface,
} from "@/components/apparatus";
import { FEEL, type MachineId } from "@/lib/course";
import { n1 } from "@/lib/format";

// These schematic models follow the Feel exercise, whose fixed tasks differ from the benches.
export function FeelModel({ machine, value }: { machine: MachineId; value: number }) {
  const spec = FEEL[machine];
  const effort = n1(spec.effort(value));
  return (
    <Stage label={`${machine} model: ${spec.control} ${spec.format(value)}`}>
      <text x="48" y="48" fontSize="13" className="fill-muted">
        Change the geometry. Watch the bargain.
      </text>
      <WorkSurface y={354} />
      {machine === "lever" ? (
        <>
          <Dimension x1={110} x2={110 + value * 240} y={112} label={`${n1(value)} m load arm`} />
          <Dimension
            x1={110 + value * 240}
            x2={590}
            y={137}
            label={`${n1(2 - value)} m effort arm`}
            input
          />
          <rect x="101" y="239" width="498" height="20" rx="4" className="machine-metal" />
          <path d={`M${110 + value * 240} 252l-35 88h70Z`} className="machine-metal" />
          <rect
            x={65 + value * 240}
            y="338"
            width="90"
            height="16"
            rx="3"
            className="machine-wood"
          />
          <Bolt x={110 + value * 240} y={270} r={8} />
          <LoadBlock x={70} y={182} width={80} height={56} label="120 N" />
          <circle cx="590" cy="249" r="18" className="control-knob fill-effort" />
          <ForceArrow x={590} y={174} dy={48} label={`${effort} N`} />
          <ForceArrow x={52} y={242} dy={-48} output />
        </>
      ) : null}
      {machine === "wheel" ? (
        <>
          <path d="M183 354l27-130h40l27 130Z" className="machine-wood" />
          <DialMarks cx={230} cy={220} radius={value * 15 + 18} />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <path
              key={a}
              d={`M245 220H${230 + value * 15}`}
              transform={`rotate(${a} 230 220)`}
              className="stroke-metal"
              strokeWidth="9"
            />
          ))}
          <circle
            cx="230"
            cy="220"
            r={value * 15}
            className="fill-none stroke-ink"
            strokeWidth="12"
          />
          <circle
            cx="230"
            cy="220"
            r={value * 15}
            className="fill-none stroke-metal"
            strokeWidth="5"
          />
          <Rope d="M230 205H520A15 15 0 0 1 535 220V292" />
          <circle cx="230" cy="220" r="15" className="machine-metal" />
          <Bolt x={230} y={220} r={5} />
          <circle cx={230 + value * 15} cy="220" r="13" className="control-knob fill-effort" />
          <LoadBlock x={495} y={292} width={80} height={56} label="80 N" metal />
          <Dimension
            x1={230}
            x2={230 + value * 15}
            y={value * 15 + 250}
            label={`${n1(value)}× axle radius`}
            input
          />
          <ForceArrow x={603} y={336} dy={-50} label="Lift" output />
        </>
      ) : null}
      {machine === "pulley" ? <PulleyPortrait strands={value} /> : null}
      {machine === "incline" ? (
        <>
          <path
            d={`M84 350L${84 + Math.round(Math.sqrt(value * value - 1) * 80)} 270V350Z`}
            className="fill-surface"
          />
          <path
            d={`M84 350L${84 + Math.round(Math.sqrt(value * value - 1) * 80)} 270h68v12h-64L90 356Z`}
            className="machine-wood"
          />
          <path
            d={`M${84 + Math.round(Math.sqrt(value * value - 1) * 80)} 282v68`}
            className="stroke-metal"
            strokeWidth="8"
          />
          <LoadBlock x={65} y={285} width={72} height={50} label="100 N" />
          <text x="95" y="155" className="fill-muted" fontSize="14">
            {n1(value)} m ramp · fixed 1 m rise
          </text>
          <ForceArrow
            x={165}
            y={310}
            dx={56}
            dy={-56 / Math.sqrt(value * value - 1)}
            label={`${effort} N`}
          />
        </>
      ) : null}
      {machine === "wedge" ? (
        <>
          <rect x="320" y="163" width="328" height="71" rx="12" className="machine-wood" />
          <rect x="320" y="244" width="328" height="71" rx="12" className="machine-wood" />
          <path
            d={`M155 ${239 - value * 8}L339 239 155 ${239 + value * 8}Z`}
            className="machine-metal"
          />
          <path d={`M161 ${243 - value * 8}L315 239`} className="material-highlight" />
          <Dimension x1={155} x2={339} y={338} label="12 cm wedge" />
          <ForceArrow x={73} y={239} dx={60} dy={0} />
          <ForceArrow x={550} y={155} dy={-48} output />
          <ForceArrow x={550} y={326} dy={35} output />
          <text x="390" y="100" className="fill-muted" fontSize="14">
            {n1(value)} cm thick · same 2 cm split
          </text>
        </>
      ) : null}
      {machine === "screw" ? (
        <>
          <rect x="90" y="218" width="235" height="136" rx="6" className="machine-wood" />
          <rect x="183" y="218" width="50" height="65" className="fill-elevated" opacity="0.7" />
          <path d="M190 98h36v155l-18 16-18-16Z" className="machine-metal" />
          {Array.from({ length: Math.floor(150 / (value * 4)) }, (_, i) => (
            <path
              key={i}
              d={`M190 ${108 + i * value * 4}q18 2 36 8`}
              className="stroke-muted"
              strokeWidth="3"
              fill="none"
            />
          ))}
          <rect x="158" y="83" width="100" height="16" rx="4" className="machine-metal" />
          <DialMarks cx={518} cy={220} radius={95} />
          <path d="M438 220h160" className="stroke-ink" strokeWidth="12" strokeLinecap="round" />
          <Bolt x={518} y={220} r={9} />
          <circle cx="598" cy="220" r="14" className="control-knob fill-effort" />
          <ForceArrow x={264} y={119} dy={50} label="Advance" output />
          <text x="518" y="102" textAnchor="middle" className="fill-muted" fontSize="13">
            Same 50 mm handle
          </text>
          <text x="518" y="350" textAnchor="middle" className="fill-muted" fontSize="14">
            {n1(value)} mm per turn
          </text>
        </>
      ) : null}
    </Stage>
  );
}

function PulleyPortrait({ strands }: { strands: number }) {
  const odd = strands % 2 === 1;
  let d = `M120 ${odd ? 245 : 66}`;
  const wheels = [];
  for (let i = 0; i < strands; i++) {
    const x = 120 + i * 50;
    const down = odd ? i % 2 === 1 : i % 2 === 0;
    const y = down ? 245 : 115;
    d += `V${y}`;
    if (i < strands - 1 || !down) {
      d += `A25 25 0 0 ${down ? 0 : 1} ${x + 50} ${y}`;
      wheels.push(
        <g key={i}>
          <path d={`M${x + 25} ${y}V${down ? 278 : 74}`} className="stroke-metal" strokeWidth="7" />
          <Sheave x={x + 25} y={y} r={25} />
        </g>,
      );
    }
  }
  d += "V187";
  const freeX = 120 + strands * 50;
  const middle = 120 + (strands - 1) * 25;
  return (
    <>
      <rect x="88" y="58" width="520" height="16" rx="3" className="machine-wood" />
      <path
        d={`M100 278h${(strands - 1) * 50 + 40}`}
        className="stroke-metal"
        strokeWidth="12"
        strokeLinecap="round"
      />
      {odd ? (
        <path d="M120 245v33" className="stroke-metal" strokeWidth="5" />
      ) : (
        <Bolt x={120} y={66} r={5} />
      )}
      {wheels}
      <Rope d={d} />
      <path d={`M${middle} 278v14`} className="stroke-metal" strokeWidth="5" />
      <LoadBlock x={middle - 40} y={292} width={80} height={56} label="200 N" metal />
      <circle cx={freeX} cy="187" r="18" className="control-knob fill-effort" />
      <ForceArrow x={freeX + 40} y={160} dy={50} />
      <text x="488" y="274" className="fill-accent font-mono" fontSize="20">
        {strands}×
      </text>
      <text x="488" y="296" className="fill-muted" fontSize="12">
        supporting strands
      </text>
    </>
  );
}
