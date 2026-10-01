import { i as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Check } from "../_libs/lucide-react.mjs";
import { i as MACHINE_IDS, n as Route, r as MACHINES } from "./router-Cea14l-I.mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider } from "../_libs/@radix-ui/react-slider+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BBx5aOEj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function Button({ variant = "primary", className, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cn("press inline-flex h-11 items-center justify-center gap-2 rounded-sm px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-50", variant === "primary" && "w-full bg-accent text-accent-fg hover:opacity-90 sm:w-auto", variant === "ghost" && "bg-transparent text-ink hover:bg-surface", className),
		...props
	});
}
function Segmented({ label, value, onChange, options }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap gap-1 rounded-md border border-line bg-bg p-1",
		role: "tablist",
		"aria-label": label,
		children: options.map((option) => {
			const selected = option.value === value;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				role: "tab",
				"aria-selected": selected,
				onClick: () => onChange(option.value),
				className: cn("h-11 rounded-sm px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink", selected ? "bg-accent text-accent-fg" : "text-muted hover:text-ink"),
				children: option.label
			}, option.value);
		})
	});
}
function RangeField({ label, value, min, max, step, display, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-baseline justify-between gap-3 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-muted tabular-nums",
				children: display
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Slider, {
			className: "relative mt-1 flex h-11 w-full touch-none items-center px-3",
			min,
			max,
			step,
			value: [value],
			onValueChange: ([next]) => onChange(next ?? value),
			"aria-label": label,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderTrack, {
				className: "relative h-1 grow rounded-full bg-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRange, { className: "absolute h-full rounded-full bg-accent" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumb, { className: "relative block size-11 rounded-full bg-transparent before:absolute before:top-1/2 before:left-1/2 before:size-5 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-accent before:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink" })]
		})]
	});
}
function Readouts({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
		className: "grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-elevated px-3 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				className: "text-xs font-medium text-muted",
				children: item.label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
				className: cn("mt-1 font-mono text-lg tabular-nums", item.hot ? "text-accent" : "text-ink"),
				children: item.value
			})]
		}, item.label))
	});
}
function CompareBar({ value, mark, valueLabel, valueText, mode, caption }) {
	const max = Math.max(value, mark, .001) * 1.22;
	const valuePct = Math.min(100, value / max * 100);
	const markPct = Math.min(100, mark / max * 100);
	const clear = mode === "under" ? value <= mark + .051 : value + .051 >= mark;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-baseline justify-between gap-3 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted",
				children: valueLabel
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("font-mono tabular-nums", clear ? "text-ok" : "text-ink"),
				children: valueText
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mt-2 h-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-x-0 top-3 h-2 rounded-full bg-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full rounded-full bg-accent",
					style: { width: `${valuePct}%` }
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute top-1 h-6 w-px bg-ink",
				style: { left: `${markPct}%` }
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs text-muted",
			children: caption
		})
	] });
}
function Job({ children, hint, tone, action, onAction, done, secondary }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-xl border border-line bg-elevated p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-sans text-sm font-medium text-muted",
					children: "The job"
				}), done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1 text-sm font-medium text-ok",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
						className: "size-4",
						"aria-hidden": "true"
					}), "Recorded"]
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-xl text-pretty text-ink",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: cn("mt-3 max-w-xl text-sm text-pretty", tone === "bad" && "text-warn", (tone === "ready" || tone === "done") && "text-ok", tone === "idle" && "text-muted"),
				children: hint
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: onAction,
					children: done ? `${action} again` : action
				}), secondary ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: secondary.onClick,
					children: secondary.label
				}) : null]
			})
		]
	});
}
function Stage({ label, viewBox = "0 0 720 400", svgRef, children, onPointerMove, onPointerUp, onPointerCancel }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "overflow-hidden rounded-xl border border-line bg-elevated",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
			ref: svgRef,
			viewBox,
			role: "img",
			"aria-label": label,
			className: "stage-svg block h-auto w-full touch-none select-none",
			onPointerMove,
			onPointerUp,
			onPointerCancel,
			children
		})
	});
}
function n1(n) {
	if (!Number.isFinite(n)) return "—";
	return (Math.round(n * 10) / 10).toFixed(1);
}
function clamp(n, min, max) {
	return Math.min(max, Math.max(min, n));
}
function animateValue(from, to, ms, onUpdate, onDone) {
	if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches || ms <= 0) {
		onUpdate(to);
		onDone?.();
		return () => {};
	}
	const t0 = performance.now();
	let raf = 0;
	let stopped = false;
	const frame = (now) => {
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
function useMotion() {
	const cancelRef = (0, import_react.useRef)(() => {});
	(0, import_react.useEffect)(() => () => cancelRef.current(), []);
	return (0, import_react.useCallback)((from, to, ms, onUpdate, onDone) => {
		cancelRef.current();
		cancelRef.current = animateValue(from, to, ms, onUpdate, onDone);
	}, []);
}
function clientToSvg(svg, clientX, clientY) {
	const pt = svg.createSVGPoint();
	pt.x = clientX;
	pt.y = clientY;
	const ctm = svg.getScreenCTM();
	if (!ctm) return {
		x: clientX,
		y: clientY
	};
	const p = pt.matrixTransform(ctm.inverse());
	return {
		x: p.x,
		y: p.y
	};
}
/** Clockwise-positive rotation, matching SVG. */
function rot(x, y, cx, cy, deg) {
	const r = deg * Math.PI / 180;
	const dx = x - cx;
	const dy = y - cy;
	const c = Math.cos(r);
	const s = Math.sin(r);
	return {
		x: cx + dx * c - dy * s,
		y: cy + dx * s + dy * c
	};
}
function shortestDelta(from, to) {
	return Math.atan2(Math.sin(to - from), Math.cos(to - from));
}
var LENGTH$1 = 4;
var WEIGHT = 100;
var BUDGET$4 = 40;
var SCALE$1 = 105;
var ORIGIN = {
	x: 64,
	y: 348
};
function InclineLab({ passed, onPass }) {
	const svgRef = (0, import_react.useRef)(null);
	const tRef = (0, import_react.useRef)(0);
	const dragging = (0, import_react.useRef)(false);
	const canRef = (0, import_react.useRef)(false);
	const onPassRef = (0, import_react.useRef)(onPass);
	onPassRef.current = onPass;
	const play = useMotion();
	const [height, setHeight] = (0, import_react.useState)(2.2);
	const [t, setT] = (0, import_react.useState)(0);
	const [error, setError] = (0, import_react.useState)(null);
	const push = WEIGHT * height / LENGTH$1;
	const ma = LENGTH$1 / height;
	const can = push <= 40.05;
	canRef.current = can;
	const geom = (0, import_react.useMemo)(() => {
		const ang = Math.asin(clamp(height / LENGTH$1, 0, .98));
		const run = Math.cos(ang) * LENGTH$1;
		const end = {
			x: ORIGIN.x + run * SCALE$1,
			y: ORIGIN.y - height * SCALE$1
		};
		return {
			end,
			dir: Math.atan2(end.y - ORIGIN.y, end.x - ORIGIN.x) * 180 / Math.PI,
			deg: ang * 180 / Math.PI
		};
	}, [height]);
	const cx = ORIGIN.x + (geom.end.x - ORIGIN.x) * t;
	const cy = ORIGIN.y + (geom.end.y - ORIGIN.y) * t;
	function applyT(next, allowPass) {
		const value = clamp(next, 0, 1);
		if (value > tRef.current + .004 && !canRef.current) {
			setError(`The ramp still asks for ${n1(push)} N. Lower it until the push is ${BUDGET$4} N or less.`);
			return;
		}
		setError(null);
		tRef.current = value;
		setT(value);
		if (allowPass && canRef.current && value >= .98) onPassRef.current();
	}
	function project(event) {
		const svg = svgRef.current;
		if (!svg) return null;
		const p = clientToSvg(svg, event.clientX, event.clientY);
		const dx = geom.end.x - ORIGIN.x;
		const dy = geom.end.y - ORIGIN.y;
		const len2 = dx * dx + dy * dy;
		return ((p.x - ORIGIN.x) * dx + (p.y - ORIGIN.y) * dy) / len2;
	}
	function onDown(event) {
		dragging.current = true;
		svgRef.current?.setPointerCapture(event.pointerId);
		const next = project(event);
		if (next != null) applyT(next, true);
	}
	function onMove(event) {
		if (!dragging.current) return;
		const next = project(event);
		if (next != null) applyT(next, true);
	}
	function onUp() {
		dragging.current = false;
	}
	function roll() {
		if (!can) {
			setError(`Too steep. The push along the ramp is ${n1(push)} N, and you have ${BUDGET$4} N.`);
			return;
		}
		setError(null);
		const start = tRef.current >= .98 ? 0 : tRef.current;
		play(start, 1, 700, (value) => {
			tRef.current = value;
			setT(value);
		}, () => onPassRef.current());
	}
	const coach = `The push is ${n1(push)} N. Drop the height until it falls to ${BUDGET$4} N or below, then roll the crate up.`;
	const readyHint = t >= .98 ? `Up. The crate traveled ${n1(LENGTH$1)} m to gain ${n1(height)} m.` : "The push is light enough. Roll the crate to the top.";
	const hint = error ?? (can ? readyHint : coach);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stage, {
				label: "Ramp with a crate you can roll to the top",
				viewBox: "0 0 720 400",
				svgRef,
				onPointerMove: onMove,
				onPointerUp: onUp,
				onPointerCancel: onUp,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: 40,
						y1: 348,
						x2: 690,
						y2: 348,
						className: "stroke-line",
						strokeWidth: 2
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: ORIGIN.x,
						y1: ORIGIN.y,
						x2: geom.end.x,
						y2: geom.end.y,
						className: "stroke-ink",
						strokeWidth: 8,
						strokeLinecap: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: geom.end.x,
						y1: geom.end.y,
						x2: geom.end.x + 78,
						y2: geom.end.y,
						className: "stroke-ink",
						strokeWidth: 8,
						strokeLinecap: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: geom.end.x + 70,
						y1: geom.end.y,
						x2: geom.end.x + 70,
						y2: 348,
						className: "stroke-muted",
						strokeWidth: 1.5
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
						x: geom.end.x + 80,
						y: (geom.end.y + 348) / 2,
						fontSize: 14,
						className: "fill-muted",
						children: [n1(height), " m"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						transform: `translate(${cx} ${cy}) rotate(${geom.dir})`,
						onPointerDown: onDown,
						className: "cursor-grab",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: -30,
								y: -40,
								width: 60,
								height: 38,
								rx: 6,
								className: "fill-bg stroke-ink",
								strokeWidth: 2
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: 0,
								y: -21,
								textAnchor: "middle",
								dominantBaseline: "middle",
								fontSize: 14,
								className: "fill-ink",
								pointerEvents: "none",
								children: "100 N"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: -40,
								y: -52,
								width: 80,
								height: 58,
								fill: "transparent"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Readouts, { items: [
				{
					label: "Height",
					value: `${n1(height)} m`
				},
				{
					label: "Ramp",
					value: `${n1(LENGTH$1)} m`
				},
				{
					label: "Advantage",
					value: `${n1(ma)}×`,
					hot: can
				},
				{
					label: "Ideal push",
					value: `${n1(push)} N`,
					hot: can
				}
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompareBar, {
				value: push,
				mark: BUDGET$4,
				valueLabel: "Push along the ramp",
				valueText: `${n1(push)} N`,
				mode: "under",
				caption: `Hairline is your ${BUDGET$4} N push. The bar has to stay at or left of it.`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RangeField, {
				label: "Height of the rise",
				min: .8,
				max: 2.6,
				step: .05,
				value: height,
				display: `${n1(height)} m`,
				onChange: (value) => {
					setHeight(value);
					setError(null);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Job, {
				hint,
				tone: error ? "bad" : can ? passed ? "done" : "ready" : "idle",
				action: "Roll up",
				onAction: roll,
				done: passed,
				children: "Raise a 100 N crate. Keep the push along the ramp at 40 N or less, then roll it onto the platform. The ramp is 4 m long."
			})
		]
	});
}
var BEAM = 2;
var LOAD$2 = 120;
var BUDGET$3 = 40;
var LEFT = 110;
var RIGHT = 630;
var BEAM_Y = 196;
var SPAN = 520;
function xOf(meters) {
	return LEFT + meters / BEAM * SPAN;
}
function LeverLab({ passed, onPass }) {
	const svgRef = (0, import_react.useRef)(null);
	const drag = (0, import_react.useRef)(null);
	const play = useMotion();
	const [klass, setKlass] = (0, import_react.useState)("1");
	const [fulcrum, setFulcrum] = (0, import_react.useState)(1);
	const [loadPos, setLoadPos] = (0, import_react.useState)(1.3);
	const [effortPos, setEffortPos] = (0, import_react.useState)(1.4);
	const [angle, setAngle] = (0, import_react.useState)(0);
	const [error, setError] = (0, import_react.useState)(null);
	const loadArm = klass === "1" ? fulcrum : klass === "2" ? loadPos : BEAM;
	const effortArm = klass === "1" ? BEAM - fulcrum : klass === "2" ? BEAM : effortPos;
	const ma = effortArm / loadArm;
	const effort = LOAD$2 / ma;
	const gain = loadArm / effortArm;
	const ready = klass === "3" ? gain + .02 >= 2 : effort <= 40.05;
	const pivot = {
		x: klass === "1" ? xOf(fulcrum) : xOf(0),
		y: BEAM_Y
	};
	const left = rot(LEFT, BEAM_Y, pivot.x, pivot.y, angle);
	const right = rot(RIGHT, BEAM_Y, pivot.x, pivot.y, angle);
	const loadX = klass === "2" ? xOf(loadPos) : klass === "3" ? RIGHT : LEFT;
	const youX = klass === "3" ? xOf(effortPos) : RIGHT;
	const loadPt = rot(loadX, BEAM_Y, pivot.x, pivot.y, angle);
	const youPt = rot(youX, BEAM_Y, pivot.x, pivot.y, angle);
	function resetPose() {
		setAngle(0);
		setError(null);
	}
	function metersFromEvent(event) {
		const svg = svgRef.current;
		if (!svg) return null;
		return (clientToSvg(svg, event.clientX, event.clientY).x - LEFT) / SPAN * BEAM;
	}
	function onDown(which) {
		return (event) => {
			drag.current = which;
			svgRef.current?.setPointerCapture(event.pointerId);
			resetPose();
		};
	}
	function onMove(event) {
		if (!drag.current) return;
		const meters = metersFromEvent(event);
		if (meters == null) return;
		if (drag.current === "1") setFulcrum(clamp(meters, .35, 1.65));
		if (drag.current === "2") setLoadPos(clamp(meters, .4, 1.6));
		if (drag.current === "3") setEffortPos(clamp(meters, .4, 1.6));
	}
	function onUp() {
		drag.current = null;
	}
	function choose(next) {
		setKlass(next);
		resetPose();
	}
	function lift() {
		if (!ready) {
			setError(klass === "3" ? `The load only moves ${n1(gain)}× as far as your hand. Get to 2×.` : `It does not rise. This setup still asks for ${n1(effort)} N.`);
			setAngle(0);
			return;
		}
		setError(null);
		play(0, klass === "1" ? 7 : -8, 480, setAngle, onPass);
	}
	const coach = klass === "3" ? `Reach is ${n1(gain)}×. Move your hand toward the fulcrum until the load travels at least twice as far.` : `Ideal effort is ${n1(effort)} N. You can give ${BUDGET$3} N. ${klass === "1" ? "Slide the fulcrum toward the crate." : "Slide the crate toward the wheel."}`;
	const readyHint = klass === "3" ? `The load will travel ${n1(gain)}× farther than your hand.` : `This clears. Your hand moves ${n1(ma)}× as far as the crate.`;
	const hint = error ?? (ready ? readyHint : coach);
	const tone = error ? "bad" : ready ? passed ? "done" : "ready" : "idle";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
				label: "Class of lever",
				value: klass,
				onChange: choose,
				options: [
					{
						value: "1",
						label: "Class 1"
					},
					{
						value: "2",
						label: "Class 2"
					},
					{
						value: "3",
						label: "Class 3"
					}
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-pretty text-muted",
				children: [
					klass === "1" && "Fulcrum between the load and you. A crowbar or a seesaw.",
					klass === "2" && "Load between the fulcrum and you. A wheelbarrow. The effort arm is the whole beam.",
					klass === "3" && "You between the fulcrum and the load. Tweezers, a fishing rod. You spend force to buy reach."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stage, {
				label: "Lever beam with a movable fulcrum, load, and effort",
				viewBox: "0 0 720 340",
				svgRef,
				onPointerMove: onMove,
				onPointerUp: onUp,
				onPointerCancel: onUp,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: left.x,
						y1: left.y,
						x2: right.x,
						y2: right.y,
						className: "stroke-ink",
						strokeWidth: 8,
						strokeLinecap: "round"
					}),
					klass === "1" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						onPointerDown: onDown("1"),
						className: "cursor-grab",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
								points: `${pivot.x},202 ${pivot.x - 22},244 ${pivot.x + 22},244`,
								className: "fill-accent"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: pivot.x - 34,
								y1: 244,
								x2: pivot.x + 34,
								y2: 244,
								className: "stroke-ink",
								strokeWidth: 3,
								strokeLinecap: "round"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: pivot.x,
								cy: 224,
								r: 36,
								fill: "transparent"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: pivot.x,
						cy: 214,
						r: 16,
						className: "fill-elevated stroke-ink",
						strokeWidth: 3
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: pivot.x,
						cy: 214,
						r: 3,
						className: "fill-ink"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						transform: `translate(${loadPt.x} ${loadPt.y}) rotate(${angle})`,
						onPointerDown: klass === "2" ? onDown("2") : void 0,
						className: klass === "2" ? "cursor-grab" : void 0,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: -40,
								y: -52,
								width: 80,
								height: 46,
								rx: 8,
								className: klass === "2" ? "fill-bg stroke-accent" : "fill-bg stroke-ink",
								strokeWidth: 2
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: 0,
								y: -29,
								textAnchor: "middle",
								dominantBaseline: "middle",
								fontSize: 15,
								className: "fill-ink",
								pointerEvents: "none",
								children: "120 N"
							}),
							klass === "2" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: -48,
								y: -64,
								width: 96,
								height: 70,
								fill: "transparent"
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						onPointerDown: klass === "3" ? onDown("3") : void 0,
						className: klass === "3" ? "cursor-grab" : void 0,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: youPt.x,
								cy: youPt.y,
								r: 20,
								className: "fill-accent"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: youPt.x,
								y: youPt.y,
								textAnchor: "middle",
								dominantBaseline: "middle",
								fontSize: 13,
								className: "fill-accent-fg",
								pointerEvents: "none",
								children: "You"
							}),
							klass === "3" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: youPt.x,
								cy: youPt.y,
								r: 36,
								fill: "transparent"
							}) : null
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Readouts, { items: [
				{
					label: "Load arm",
					value: `${n1(loadArm)} m`
				},
				{
					label: "Effort arm",
					value: `${n1(effortArm)} m`
				},
				{
					label: "Advantage",
					value: `${n1(ma)}×`,
					hot: ready && klass !== "3"
				},
				{
					label: klass === "3" ? "Reach" : "Ideal effort",
					value: klass === "3" ? `${n1(gain)}×` : `${n1(effort)} N`,
					hot: ready
				}
			] }),
			klass === "3" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompareBar, {
				value: gain,
				mark: 2,
				valueLabel: "How far the load moves, compared with your hand",
				valueText: `${n1(gain)}×`,
				mode: "over",
				caption: "Hairline is 2× reach. The bar has to meet or pass it."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompareBar, {
				value: effort,
				mark: BUDGET$3,
				valueLabel: "Ideal effort",
				valueText: `${n1(effort)} N`,
				mode: "under",
				caption: `Hairline is your ${BUDGET$3} N push. The bar has to stay at or left of it.`
			}),
			klass === "1" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RangeField, {
				label: "Fulcrum, from the load",
				min: .35,
				max: 1.65,
				step: .05,
				value: fulcrum,
				display: `${n1(fulcrum)} m`,
				onChange: (value) => {
					setFulcrum(value);
					resetPose();
				}
			}) : null,
			klass === "2" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RangeField, {
				label: "Load, from the fulcrum",
				min: .4,
				max: 1.6,
				step: .05,
				value: loadPos,
				display: `${n1(loadPos)} m`,
				onChange: (value) => {
					setLoadPos(value);
					resetPose();
				}
			}) : null,
			klass === "3" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RangeField, {
				label: "Hand, from the fulcrum",
				min: .4,
				max: 1.6,
				step: .05,
				value: effortPos,
				display: `${n1(effortPos)} m`,
				onChange: (value) => {
					setEffortPos(value);
					resetPose();
				}
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Job, {
				hint,
				tone,
				action: klass === "3" ? "Move it" : "Lift",
				onAction: lift,
				done: passed,
				children: [
					klass === "1" && "The crate is 120 N. You can push with 40 N. Place the fulcrum, then lift.",
					klass === "2" && "Same crate, wheelbarrow arrangement. Move the load toward the wheel until 40 N will lift it.",
					klass === "3" && "Place your hand so the load moves at least twice as far as your hand, then move it."
				]
			})
		]
	});
}
var MA = {
	fixed: 1,
	movable: 2,
	tackle: 4
};
var LOAD$1 = 200;
var BUDGET$2 = 50;
var SCALE = 120;
var PASS = 1;
var COPY = {
	fixed: "One pulley on the ceiling. The rope only turns a corner. Advantage is 1.",
	movable: "The pulley rides with the load. Two strands share the weight. Advantage is 2.",
	tackle: "Four strands share the load. Advantage is 4. You haul four times the rope."
};
function PulleyLab({ passed, onPass }) {
	const svgRef = (0, import_react.useRef)(null);
	const ropeRef = (0, import_react.useRef)(0);
	const lastY = (0, import_react.useRef)(null);
	const systemRef = (0, import_react.useRef)("fixed");
	const canRef = (0, import_react.useRef)(false);
	const onPassRef = (0, import_react.useRef)(onPass);
	onPassRef.current = onPass;
	const play = useMotion();
	const [system, setSystem] = (0, import_react.useState)("fixed");
	const [rope, setRope] = (0, import_react.useState)(0);
	const [error, setError] = (0, import_react.useState)(null);
	const ma = MA[system];
	const effort = LOAD$1 / ma;
	const can = effort <= 50.05;
	canRef.current = can;
	systemRef.current = system;
	const rise = rope / ma;
	function setRopeBoth(next) {
		const value = clamp(next, 0, 1.6);
		ropeRef.current = value;
		setRope(value);
		if (canRef.current && value >= .999) onPassRef.current();
	}
	function choose(next) {
		setSystem(next);
		systemRef.current = next;
		ropeRef.current = 0;
		setRope(0);
		setError(null);
	}
	function onDown(event) {
		const svg = svgRef.current;
		if (!svg) return;
		svg.setPointerCapture(event.pointerId);
		const p = clientToSvg(svg, event.clientX, event.clientY);
		lastY.current = p.y;
		if (!canRef.current) setError(`That arrangement still needs ${n1(LOAD$1 / MA[systemRef.current])} N. Add strands.`);
	}
	function onMove(event) {
		if (lastY.current == null || !svgRef.current) return;
		const p = clientToSvg(svgRef.current, event.clientX, event.clientY);
		const dy = p.y - lastY.current;
		lastY.current = p.y;
		const signed = systemRef.current === "movable" ? -dy : dy;
		if (signed > 0 && !canRef.current) return;
		setError(null);
		setRopeBoth(ropeRef.current + signed / SCALE);
	}
	function onUp() {
		lastY.current = null;
	}
	function haul() {
		if (!can) {
			setError(`Still ${n1(effort)} N. A fixed pulley only redirects force. Four strands bring it to 50 N.`);
			return;
		}
		setError(null);
		const start = ropeRef.current;
		if (start >= PASS) {
			onPass();
			return;
		}
		play(start, PASS, 700, setRopeBoth);
	}
	function slack() {
		ropeRef.current = 0;
		setRope(0);
		setError(null);
	}
	const coach = `Ideal pull is ${n1(effort)} N. You have ${BUDGET$2} N.`;
	const readyHint = rope >= PASS ? `The load rose ${n1(rise)} m while you pulled ${n1(rope)} m of rope.` : system === "movable" ? "50 N will do. Pull up on the free end, about a meter." : "50 N will do. Haul about a meter of rope.";
	const hint = error ?? (can ? readyHint : coach);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
				label: "Pulley system",
				value: system,
				onChange: choose,
				options: [
					{
						value: "fixed",
						label: "Fixed · 1"
					},
					{
						value: "movable",
						label: "Movable · 2"
					},
					{
						value: "tackle",
						label: "Tackle · 4"
					}
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-pretty text-muted",
				children: COPY[system]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stage, {
				label: "Pulley system with a load and a free end you can pull",
				viewBox: "0 0 720 420",
				svgRef,
				onPointerMove: onMove,
				onPointerUp: onUp,
				onPointerCancel: onUp,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: 80,
						y1: 40,
						x2: 640,
						y2: 40,
						className: "stroke-ink",
						strokeWidth: 6,
						strokeLinecap: "round"
					}),
					system === "fixed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fixed, {
						rope,
						onDown
					}) : null,
					system === "movable" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Movable, {
						rope,
						onDown
					}) : null,
					system === "tackle" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tackle, {
						rope,
						onDown
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: 48,
						y: 400,
						fontSize: 14,
						className: "fill-muted",
						children: ma === 1 ? "1 strand on the load" : `${ma} strands on the load`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Readouts, { items: [
				{
					label: "Strands",
					value: String(ma)
				},
				{
					label: "Advantage",
					value: `${n1(ma)}×`,
					hot: can
				},
				{
					label: "Ideal pull",
					value: `${n1(effort)} N`,
					hot: can
				},
				{
					label: "Rope hauled",
					value: `${n1(rope)} m`
				}
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompareBar, {
				value: effort,
				mark: BUDGET$2,
				valueLabel: "Ideal pull",
				valueText: `${n1(effort)} N`,
				mode: "under",
				caption: `Hairline is your ${BUDGET$2} N pull. The bar has to stay at or left of it.`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Job, {
				hint,
				tone: error ? "bad" : can ? passed ? "done" : "ready" : "idle",
				action: "Haul",
				onAction: haul,
				done: passed,
				secondary: {
					label: "Slack the rope",
					onClick: slack
				},
				children: "The load is 200 N. You can pull with 50 N. Choose a system that can hold it, then haul a meter of rope."
			})
		]
	});
}
function LoadBox({ x, y }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
		pointerEvents: "none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: x - 44,
			y,
			width: 88,
			height: 52,
			rx: 8,
			className: "fill-bg stroke-ink",
			strokeWidth: 2
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
			x,
			y: y + 26,
			textAnchor: "middle",
			dominantBaseline: "middle",
			fontSize: 15,
			className: "fill-ink",
			children: "200 N"
		})]
	});
}
function Hand({ x, y, onDown }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
		onPointerDown: onDown,
		className: "cursor-grab",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: x,
				cy: y,
				r: 22,
				className: "fill-accent"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x,
				y,
				textAnchor: "middle",
				dominantBaseline: "middle",
				fontSize: 12,
				className: "fill-accent-fg",
				pointerEvents: "none",
				children: "Pull"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: x,
				cy: y,
				r: 36,
				fill: "transparent"
			})
		]
	});
}
function Fixed({ rope, onDown }) {
	const loadY = 286 - rope * SCALE;
	const handY = 150 + rope * SCALE;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: 214,
			y1: 286,
			x2: 258,
			y2: 286,
			className: "stroke-line",
			strokeDasharray: "4 4"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: 300,
			cy: 78,
			r: 30,
			className: "fill-elevated stroke-ink",
			strokeWidth: 3
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: 300,
			cy: 78,
			r: 4,
			className: "fill-ink"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: 270,
			y1: 78,
			x2: 270,
			y2: loadY,
			className: "stroke-ink",
			strokeWidth: 2
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: 330,
			y1: 78,
			x2: 330,
			y2: handY,
			className: "stroke-ink",
			strokeWidth: 2
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadBox, {
			x: 270,
			y: loadY
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hand, {
			x: 330,
			y: handY,
			onDown
		})
	] });
}
function Movable({ rope, onDown }) {
	const pulleyY = 292 - rope / 2 * SCALE;
	const handY = 292 - rope * SCALE;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: 196,
			y1: 292,
			x2: 250,
			y2: 292,
			className: "stroke-line",
			strokeDasharray: "4 4"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: 210,
			y1: 40,
			x2: 210,
			y2: pulleyY,
			className: "stroke-ink",
			strokeWidth: 2
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: 246,
			cy: pulleyY,
			r: 28,
			className: "fill-elevated stroke-ink",
			strokeWidth: 3
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: 246,
			cy: pulleyY,
			r: 4,
			className: "fill-ink"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: 274,
			y1: pulleyY,
			x2: 460,
			y2: handY,
			className: "stroke-ink",
			strokeWidth: 2
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadBox, {
			x: 246,
			y: pulleyY + 30
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hand, {
			x: 460,
			y: handY,
			onDown
		})
	] });
}
function Tackle({ rope, onDown }) {
	const blockY = 262 - rope / 4 * SCALE;
	const handY = 118 + rope * SCALE;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: 170,
			y: 262,
			width: 220,
			height: 32,
			rx: 8,
			className: "fill-none stroke-line",
			strokeDasharray: "4 5"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: 160,
			y: 56,
			width: 250,
			height: 32,
			rx: 8,
			className: "fill-elevated stroke-ink",
			strokeWidth: 2
		}),
		[
			190,
			240,
			290,
			340
		].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: x,
			y1: 88,
			x2: x,
			y2: blockY,
			className: "stroke-ink",
			strokeWidth: 2
		}, x)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: 170,
			y: blockY,
			width: 220,
			height: 32,
			rx: 8,
			className: "fill-bg stroke-ink",
			strokeWidth: 2
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: 410,
			y1: 72,
			x2: 520,
			y2: 72,
			className: "stroke-ink",
			strokeWidth: 2
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: 520,
			y1: 72,
			x2: 520,
			y2: handY,
			className: "stroke-ink",
			strokeWidth: 2
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadBox, {
			x: 280,
			y: blockY + 44
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hand, {
			x: 520,
			y: handY,
			onDown
		})
	] });
}
var RESIST$1 = 800;
var BUDGET$1 = 25;
var DIAL = {
	x: 530,
	y: 210
};
function ScrewLab({ passed, onPass }) {
	const svgRef = (0, import_react.useRef)(null);
	const thetaRef = (0, import_react.useRef)(0);
	const last = (0, import_react.useRef)(null);
	const canRef = (0, import_react.useRef)(false);
	const onPassRef = (0, import_react.useRef)(onPass);
	onPassRef.current = onPass;
	const play = useMotion();
	const [pitch, setPitch] = (0, import_react.useState)(8);
	const [radius, setRadius] = (0, import_react.useState)(40);
	const [theta, setTheta] = (0, import_react.useState)(0);
	const [error, setError] = (0, import_react.useState)(null);
	const ma = 2 * Math.PI * radius / pitch;
	const effort = RESIST$1 / ma;
	const can = effort <= 25.05;
	canRef.current = can;
	const turns = Math.abs(theta) / (2 * Math.PI);
	const depthPx = Math.min(turns, 3) * pitch * 4.2;
	const handleR = 48 + (radius - 25) * 1.05;
	const boardTop = 176;
	const shankLen = 112;
	const headH = 16;
	const headTop = 48 + depthPx;
	const shankTop = headTop + headH;
	const tipY = shankTop + shankLen;
	const gap = Math.max(8, pitch * 2.1);
	function commit(next) {
		thetaRef.current = next;
		setTheta(next);
		if (canRef.current && Math.abs(next) >= Math.PI * 2 - .03) onPassRef.current();
	}
	function onDown(event) {
		const svg = svgRef.current;
		if (!svg) return;
		svg.setPointerCapture(event.pointerId);
		const p = clientToSvg(svg, event.clientX, event.clientY);
		last.current = Math.atan2(p.y - DIAL.y, p.x - DIAL.x);
		if (!canRef.current) setError(`The wood holds. Ideal effort is ${n1(effort)} N. Ease the pitch or lengthen the handle.`);
	}
	function onMove(event) {
		if (last.current == null || !svgRef.current) return;
		const p = clientToSvg(svgRef.current, event.clientX, event.clientY);
		const angle = Math.atan2(p.y - DIAL.y, p.x - DIAL.x);
		const delta = shortestDelta(last.current, angle);
		last.current = angle;
		if (!canRef.current) return;
		setError(null);
		commit(thetaRef.current + delta);
	}
	function onUp() {
		last.current = null;
	}
	function turn() {
		if (!can) {
			setError(`It will not turn. The screw asks for ${n1(effort)} N, and your hand supplies ${BUDGET$1} N.`);
			return;
		}
		setError(null);
		const start = thetaRef.current;
		play(start, start + Math.PI * 2, 800, (value) => {
			thetaRef.current = value;
			setTheta(value);
		}, () => onPassRef.current());
	}
	const threads = [];
	for (let y = shankTop + 8; y < tipY - 6; y += gap) threads.push(y);
	const coach = `Ideal effort is ${n1(effort)} N. Shorten the pitch or lengthen the handle until it is ${BUDGET$1} N or less.`;
	const readyHint = turns >= 1 ? `One turn advanced the screw ${n1(pitch)} mm. Advantage ${n1(ma)}×.` : "The wood will take it. Turn the handle once around.";
	const hint = error ?? (can ? readyHint : coach);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stage, {
				label: "Screw entering a board, with a handle you can turn",
				viewBox: "0 0 720 420",
				svgRef,
				onPointerMove: onMove,
				onPointerUp: onUp,
				onPointerCancel: onUp,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: 48,
						y: boardTop,
						width: 250,
						height: 200,
						rx: 8,
						className: "fill-bg stroke-line",
						strokeWidth: 2
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: 64,
						y: 198,
						fontSize: 13,
						className: "fill-muted",
						children: "Board"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: 154,
						y: shankTop,
						width: 44,
						height: shankLen,
						className: "fill-elevated stroke-ink",
						strokeWidth: 2
					}),
					threads.map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: 154,
						y1: y,
						x2: 198,
						y2: y + 6,
						className: "stroke-accent",
						strokeWidth: 2,
						strokeLinecap: "round"
					}, y)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: 132,
						y: headTop,
						width: 88,
						height: headH,
						rx: 3,
						className: "fill-ink"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: 360,
						y1: 48,
						x2: 360,
						y2: 380,
						className: "stroke-line",
						strokeWidth: 1
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: DIAL.x,
						cy: DIAL.y,
						r: handleR + 18,
						className: "fill-none stroke-line",
						strokeWidth: 1.5
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: DIAL.x,
						y1: DIAL.y - handleR - 18,
						x2: DIAL.x,
						y2: DIAL.y - handleR - 6,
						className: "stroke-muted",
						strokeWidth: 2
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						transform: `rotate(${theta * 180 / Math.PI} ${DIAL.x} ${DIAL.y})`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: DIAL.x - handleR,
								y1: DIAL.y,
								x2: DIAL.x + handleR,
								y2: DIAL.y,
								className: "stroke-ink",
								strokeWidth: 6,
								strokeLinecap: "round"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: DIAL.x + handleR,
								cy: DIAL.y,
								r: 14,
								className: "fill-accent"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: DIAL.x,
								cy: DIAL.y,
								r: 5,
								className: "fill-ink"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: DIAL.x,
						cy: DIAL.y,
						r: handleR + 28,
						fill: "transparent",
						className: "cursor-grab",
						onPointerDown: onDown
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Readouts, { items: [
				{
					label: "Pitch",
					value: `${n1(pitch)} mm`
				},
				{
					label: "Handle",
					value: `${n1(radius)} mm`
				},
				{
					label: "Advantage",
					value: `${n1(ma)}×`,
					hot: can
				},
				{
					label: "Ideal effort",
					value: `${n1(effort)} N`,
					hot: can
				}
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompareBar, {
				value: effort,
				mark: BUDGET$1,
				valueLabel: "Ideal effort at the handle",
				valueText: `${n1(effort)} N`,
				mode: "under",
				caption: `Hairline is the ${BUDGET$1} N your hand can give. The bar has to stay at or left of it.`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RangeField, {
					label: "Pitch",
					min: 2,
					max: 12,
					step: .5,
					value: pitch,
					display: `${n1(pitch)} mm per turn`,
					onChange: (value) => {
						setPitch(value);
						setError(null);
					}
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RangeField, {
					label: "Handle radius",
					min: 25,
					max: 90,
					step: 1,
					value: radius,
					display: `${n1(radius)} mm`,
					onChange: (value) => {
						setRadius(value);
						setError(null);
					}
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Job, {
				hint,
				tone: error ? "bad" : can ? passed ? "done" : "ready" : "idle",
				action: "Turn once",
				onAction: turn,
				done: passed,
				children: "The wood resists with 800 N along the screw. Keep your effort at 25 N or under, then turn the handle once around."
			})
		]
	});
}
var LENGTH = 12;
var RESIST = 200;
var BLOW = 50;
function WedgeLab({ passed, onPass }) {
	const [thickness, setThickness] = (0, import_react.useState)(5.5);
	const [pen, setPen] = (0, import_react.useState)(0);
	const [swings, setSwings] = (0, import_react.useState)(0);
	const [shakes, setShakes] = (0, import_react.useState)(0);
	const [error, setError] = (0, import_react.useState)(null);
	const timer = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => () => {
		if (timer.current != null) clearTimeout(timer.current);
	}, []);
	const ma = LENGTH / thickness;
	const drive = RESIST / ma;
	const can = drive <= 50.05;
	const hits = Math.round(pen * 4);
	const midY = 196;
	const logX = 300;
	const gap = 4 + pen * thickness * 5.5;
	const len = 150;
	const thickPx = thickness * 11;
	const tipX = 294 + pen * 170;
	const backX = tipX - len;
	function strike() {
		setSwings((count) => count + 1);
		if (timer.current != null) clearTimeout(timer.current);
		timer.current = setTimeout(() => setSwings(0), 200);
		if (pen >= 1) return;
		if (!can) {
			setShakes((count) => count + 1);
			setError(`It binds. This wedge needs a ${n1(drive)} N blow, and yours is ${BLOW} N.`);
			return;
		}
		setError(null);
		const next = Math.min(1, +(pen + .25).toFixed(2));
		setPen(next);
		if (next >= 1) onPass();
	}
	const coach = `Too thick. Ideal blow is ${n1(drive)} N. Thin the wedge until ${BLOW} N can drive it.`;
	const readyHint = pen >= 1 ? "The log is open. The thin wedge traded depth for a harder sideways push." : hits === 0 ? "Thin enough. Four blows will seat it." : `${hits} of 4 blows seated.`;
	const hint = error ?? (can ? readyHint : coach);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stage, {
				label: "Wedge driven into a log",
				viewBox: "0 0 720 380",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: logX,
						y: midY - gap - 72,
						width: 360,
						height: 72,
						rx: 14,
						className: "fill-bg stroke-ink",
						strokeWidth: 2
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: logX,
						y: midY + gap,
						width: 360,
						height: 72,
						rx: 14,
						className: "fill-bg stroke-ink",
						strokeWidth: 2
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
						className: shakes > 0 ? "bind-shake" : void 0,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: `${backX},${midY - thickPx / 2} ${backX},${midY + thickPx / 2} ${tipX},${midY}`,
							className: "fill-accent"
						})
					}, shakes),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						className: swings > 0 ? "mallet-swing" : void 0,
						style: {
							transformOrigin: "92px 150px",
							transformBox: "view-box"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
							x: 48,
							y: 132,
							width: 72,
							height: 26,
							rx: 6,
							className: "fill-ink"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
							x: 78,
							y: 158,
							width: 10,
							height: 64,
							rx: 3,
							className: "fill-ink"
						})]
					}, swings)
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Readouts, { items: [
				{
					label: "Length",
					value: `${LENGTH} cm`
				},
				{
					label: "Thickness",
					value: `${n1(thickness)} cm`
				},
				{
					label: "Advantage",
					value: `${n1(ma)}×`,
					hot: can
				},
				{
					label: "Ideal blow",
					value: `${n1(drive)} N`,
					hot: can
				}
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompareBar, {
				value: drive,
				mark: BLOW,
				valueLabel: "Force the blow must deliver",
				valueText: `${n1(drive)} N`,
				mode: "under",
				caption: `Hairline is your ${BLOW} N blow. The bar has to stay at or left of it.`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RangeField, {
				label: "Thickness of the wedge",
				min: 1.5,
				max: 8,
				step: .1,
				value: thickness,
				display: `${n1(thickness)} cm`,
				onChange: (value) => {
					setThickness(value);
					setError(null);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Job, {
				hint,
				tone: error ? "bad" : can ? passed ? "done" : "ready" : "idle",
				action: "Strike",
				onAction: strike,
				done: passed,
				secondary: pen > 0 ? {
					label: "Reset the log",
					onClick: () => setPen(0)
				} : void 0,
				children: "The log resists with 200 N across the split. Each blow you can deliver is 50 N. Thin the wedge until it bites, then drive it home."
			})
		]
	});
}
var CX = 210;
var CY = 188;
var AXLE = 28;
var LOAD = 80;
var BUDGET = 20;
function WheelLab({ passed, onPass }) {
	const svgRef = (0, import_react.useRef)(null);
	const thetaRef = (0, import_react.useRef)(0);
	const last = (0, import_react.useRef)(null);
	const canRef = (0, import_react.useRef)(false);
	const onPassRef = (0, import_react.useRef)(onPass);
	onPassRef.current = onPass;
	const play = useMotion();
	const [ratio, setRatio] = (0, import_react.useState)(2.5);
	const [theta, setTheta] = (0, import_react.useState)(0);
	const [error, setError] = (0, import_react.useState)(null);
	const effort = LOAD / ratio;
	const can = effort <= 20.05;
	canRef.current = can;
	const wheelR = 54 + (ratio - 2) * 16;
	const turns = Math.abs(theta) / (2 * Math.PI);
	const pose = theta - Math.PI / 2;
	const bucketY = 324 - Math.min(turns, 1) * 120;
	const hx = CX + Math.cos(pose) * wheelR;
	const hy = CY + Math.sin(pose) * wheelR;
	function commit(next) {
		thetaRef.current = next;
		setTheta(next);
		if (canRef.current && Math.abs(next) >= Math.PI * 2 - .03) onPassRef.current();
	}
	function onDown(event) {
		const svg = svgRef.current;
		if (!svg) return;
		svg.setPointerCapture(event.pointerId);
		const p = clientToSvg(svg, event.clientX, event.clientY);
		last.current = Math.atan2(p.y - CY, p.x - CX);
		if (!canRef.current) setError(`The axle still needs ${n1(effort)} N. Widen the wheel until 20 N is enough.`);
	}
	function onMove(event) {
		if (last.current == null || !svgRef.current) return;
		const p = clientToSvg(svgRef.current, event.clientX, event.clientY);
		const angle = Math.atan2(p.y - CY, p.x - CX);
		const delta = shortestDelta(last.current, angle);
		last.current = angle;
		if (!canRef.current) return;
		setError(null);
		commit(thetaRef.current + delta);
	}
	function onUp() {
		last.current = null;
	}
	function turn() {
		if (!can) {
			setError(`It will not budge. Ideal pull is ${n1(effort)} N, and you have ${BUDGET} N.`);
			return;
		}
		setError(null);
		const start = thetaRef.current;
		play(start, start + Math.PI * 2, 800, (value) => {
			thetaRef.current = value;
			setTheta(value);
		}, () => onPassRef.current());
	}
	const coach = `Advantage is ${n1(ratio)}×. The bucket is 80 N, so you need at least 4× before a 20 N pull will lift it.`;
	const readyHint = turns >= 1 ? `The bucket is up. Your hand traveled ${n1(ratio)}× farther than the rope.` : "20 N is enough. Turn the wheel once around.";
	const hint = error ?? (can ? readyHint : coach);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stage, {
				label: "Wheel and axle lifting a bucket",
				viewBox: "0 0 720 400",
				svgRef,
				onPointerMove: onMove,
				onPointerUp: onUp,
				onPointerCancel: onUp,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: 238,
						y1: CY,
						x2: 600,
						y2: CY,
						className: "stroke-ink",
						strokeWidth: 2
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: 600,
						y1: CY,
						x2: 600,
						y2: bucketY,
						className: "stroke-ink",
						strokeWidth: 2
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: 600,
						cy: CY,
						r: 10,
						className: "fill-elevated stroke-ink",
						strokeWidth: 2
					}),
					[
						0,
						1,
						2,
						3,
						4,
						5
					].map((spoke) => {
						const a = pose + spoke * Math.PI / 3;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: CX + Math.cos(a) * 32,
							y1: CY + Math.sin(a) * 32,
							x2: CX + Math.cos(a) * (wheelR - 6),
							y2: CY + Math.sin(a) * (wheelR - 6),
							className: "stroke-line",
							strokeWidth: 2
						}, spoke);
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: CX,
						cy: CY,
						r: wheelR,
						className: "fill-none stroke-ink",
						strokeWidth: 8
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: CX,
						cy: CY,
						r: AXLE,
						className: "fill-elevated stroke-accent",
						strokeWidth: 6
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: CX,
						y1: CY,
						x2: hx,
						y2: hy,
						className: "stroke-ink",
						strokeWidth: 4,
						strokeLinecap: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: hx,
						cy: hy,
						r: 14,
						className: "fill-accent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: CX,
						cy: CY,
						r: wheelR + 24,
						fill: "transparent",
						className: "cursor-grab",
						onPointerDown: onDown
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: 560,
						y: bucketY,
						width: 80,
						height: 52,
						rx: 8,
						className: "fill-bg stroke-ink",
						strokeWidth: 2
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: 600,
						y: bucketY + 26,
						textAnchor: "middle",
						dominantBaseline: "middle",
						fontSize: 15,
						className: "fill-ink",
						children: "80 N"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Readouts, { items: [
				{
					label: "Wheel / axle",
					value: `${n1(ratio)}×`
				},
				{
					label: "Advantage",
					value: `${n1(ratio)}×`,
					hot: can
				},
				{
					label: "Ideal pull",
					value: `${n1(effort)} N`,
					hot: can
				},
				{
					label: "Turns",
					value: n1(Math.min(turns, 9))
				}
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompareBar, {
				value: effort,
				mark: BUDGET,
				valueLabel: "Ideal pull",
				valueText: `${n1(effort)} N`,
				mode: "under",
				caption: `Hairline is your ${BUDGET} N pull. The bar has to stay at or left of it.`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RangeField, {
				label: "Wheel radius",
				min: 2,
				max: 8,
				step: .1,
				value: ratio,
				display: `${n1(ratio)}× the axle`,
				onChange: (value) => {
					setRatio(value);
					setError(null);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Job, {
				hint,
				tone: error ? "bad" : can ? passed ? "done" : "ready" : "idle",
				action: "Turn once",
				onAction: turn,
				done: passed,
				children: "The bucket is 80 N. Your pull is 20 N. Size the wheel, then turn it one full revolution."
			})
		]
	});
}
var KEY = "six-machines-v1";
var EMPTY_PROGRESS = {
	lever: false,
	wheel: false,
	pulley: false,
	incline: false,
	wedge: false,
	screw: false
};
function sanitize(value) {
	const next = { ...EMPTY_PROGRESS };
	if (!value || typeof value !== "object") return next;
	const record = value;
	for (const id of MACHINE_IDS) if (record[id] === true) next[id] = true;
	return next;
}
function useProgress() {
	const [done, setDone] = (0, import_react.useState)(EMPTY_PROGRESS);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(KEY);
			if (raw) setDone(sanitize(JSON.parse(raw)));
		} catch {}
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		localStorage.setItem(KEY, JSON.stringify(done));
	}, [done, ready]);
	return {
		done,
		mark: (0, import_react.useCallback)((id) => {
			setDone((current) => current[id] ? current : {
				...current,
				[id]: true
			});
		}, []),
		reset: (0, import_react.useCallback)(() => {
			setDone({ ...EMPTY_PROGRESS });
		}, []),
		count: MACHINE_IDS.reduce((sum, id) => sum + (done[id] ? 1 : 0), 0)
	};
}
var LABS = {
	lever: LeverLab,
	wheel: WheelLab,
	pulley: PulleyLab,
	incline: InclineLab,
	wedge: WedgeLab,
	screw: ScrewLab
};
function CoursePage() {
	const { m } = Route.useSearch();
	const navigate = useNavigate({ from: "/" });
	const { done, mark, reset, count } = useProgress();
	const machine = MACHINES.find((item) => item.id === m) ?? MACHINES[0];
	const Lab = LABS[machine.id];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-bg text-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "safe-top sticky top-0 z-20 border-b border-line bg-bg",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-6xl items-end justify-between gap-4 px-4 py-4 lg:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-wide text-muted",
					children: "Workshop course"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-2xl font-medium tracking-tight",
					children: "Six Machines"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-mono text-sm text-muted tabular-nums",
					children: [count, " of 6"]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid w-full max-w-6xl gap-8 px-4 py-6 lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-12 lg:px-6 lg:py-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "Machines",
				className: "flex min-w-0 gap-2 overflow-x-auto lg:flex-col lg:gap-1 lg:overflow-visible",
				children: MACHINES.map((item) => {
					const active = item.id === machine.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-current": active ? "page" : void 0,
						onClick: () => navigate({ search: { m: item.id } }),
						className: cn("flex h-12 shrink-0 items-center gap-3 rounded-lg border px-3 text-left whitespace-nowrap lg:w-full", active ? "border-line bg-elevated" : "border-transparent hover:bg-surface"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-6 font-mono text-xs text-muted tabular-nums",
								children: item.index
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: item.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-auto inline-flex w-4 justify-center",
								children: done[item.id] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									className: "size-4 text-ok",
									"aria-label": "Complete"
								}) : null
							})
						]
					}, item.id);
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "min-w-0",
				children: [
					count === 6 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mb-8 rounded-xl border border-line bg-elevated p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-medium",
							children: "The workshop is complete."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-xl text-pretty text-muted",
							children: "The screw is a ramp wrapped around a shaft. The wedge is two ramps back to back. The wheel is a lever that never stops turning. Less force, more distance — the six machines are one bargain."
						})]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs text-muted tabular-nums",
						children: machine.index
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "display mt-1",
						children: machine.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-xl text-pretty text-muted",
						children: machine.sentence
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 inline-block rounded-sm bg-surface px-3 py-2 font-mono text-sm text-ink",
						children: machine.formula
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-xl text-sm text-pretty text-subtle",
						children: machine.trade
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [
							"Seen in ",
							machine.world,
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lab, {
							passed: done[machine.id],
							onPass: () => mark(machine.id)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-md text-sm text-subtle",
							children: "Ideal machines. Friction set aside, so the ratio stays visible."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: reset,
							children: "Reset the six jobs"
						})]
					})
				]
			})]
		})]
	});
}
//#endregion
export { CoursePage as component };
