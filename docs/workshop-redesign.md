# Workshop visual redesign

Six Machines now presents each experiment as a mechanical apparatus on warm drafting paper. The desktop layout puts the drawing, calibrated readouts, controls and job together, with a compact lesson header and illustrated machine navigation. The Feel step includes a live schematic that follows its own control and fixed task; it does not reuse the different bench parameters.

## Apparatus

- Lever: a graduated steel beam, bolted bearing and timber foot, braced load crate, model arm dimensions and directional effort/output arrows. All three lever classes retain their existing input positions and gates.
- Wheel and axle: a supported winch, metal rim and spokes, calibrated dial, grooved axle, continuous rope and redirect sheave. The wheel/axle radius ratio remains drawn to scale; bucket travel remains schematic.
- Pulley: one continuous rope wraps over or under the actual sheaves. The tackle has exactly four supporting strands, two fixed sheaves and two travelling sheaves. The free end moves down; the movable system's free end moves up.
- Incline: a timber deck, structural supports, platform and fixed-height dimension. The crate still follows the original projected ramp path.
- Wedge: split timber with end grain and fracture lines, a bevelled steel wedge, and a mallet that follows the advancing striking face. Strike, bind and separation motion respects reduced motion.
- Screw: a timber cutaway, threaded shaft and pointed tip, calibrated depth scale and separate handle view. Thread spacing and depth advance use the same 4.2 px/mm schematic scale. Pitch, radius and the 12 mm target retain the existing model.

Input uses rust orange; output uses petrol blue. Timber, steel, rope and framing use shared materials and deterministic SVG geometry. The diagrams remain native interactive SVG so the lab coordinates and pointer hit regions stay tied to the model. Fonts are bundled locally.

## Controls and rendering

The readout grid fits its item count, including all five screw readings. Effort bars turn green when the existing force/reach threshold clears. Radix sliders receive explicit accessible thumb names and mount after a reserved SSR track, avoiding their transient hidden-input hydration mismatch. Model assumptions remain available in an expandable note.

The browser smoke branding check now resolves this repository's root instead of assuming `/workspace`. Port configuration and automatic port fallback are unchanged. Desktop is the target; mobile-specific work was not added.

## Verification

- `npm test`: 264 passing tests (209 script tests and 55 TypeScript tests), zero failures. The scientific-correction fixture isolation is already merged into main.
- `npm run typecheck`: pass.
- `npm run lint`: zero errors; one existing unused ESLint directive warning in `src/lib/auth/use-current-user.ts`.
- `npm run build`: pass, including the database migration wrapper (no configured remote database).
- Project startup helper, development desktop smoke, branding check and auth configuration invariant: pass.
- Project preview restart, built desktop smoke against the development baseline, and scoped preview stop: pass; no baseline divergence.
- Playwright desktop review at 1280, 1440 and 1600 px: all six Feel models and benches render without overflow or hydration errors. Both ends of every Feel slider still unlock progression.
- Development and built interaction checks: all lever class gates and fulcrum dragging; wheel radius gate, clockwise dragging and reverse unwinding; pulley MA 1/2/4 gates, tackle dragging, one metre hauled, 0.25 m rise and slack reset; ramp force gate, pointer roll and geometry reset; wedge binding, four strikes and log reset; screw pitch/radius gate, pointer advance/retraction, 12 mm target and reset.
- Reduced-motion review: mallet/follow transitions disabled; animated button actions reach their target immediately.

`agent-browser` is unavailable in this environment, so browser QA uses Playwright. The external `https://grok.com/grok-app-builder/extensions.js` host is blocked here; the QA harness isolates only that request. Application bundles, fonts, material definitions and all interactions are real. The production Grok bridge is unchanged and its host integration has not been verified here.
