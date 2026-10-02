# Pulley lesson-to-bench continuity

Choosing up to six strands in Feel previously had no effect on the bench. Feel owned its slider value, while the bench independently started as a fixed one-strand pulley and offered only 1, 2 and 4 strands.

The course now owns the pulley strand count. That value survives Feel → Predict → Bench, returning to earlier steps, and navigation to another machine and back. A bench change also updates the next Feel view. Reset restores the initial two-strand setup. This configuration lasts while the course page is open and resets on a full page reload; completed lesson progress continues to use the existing progress store.

The bench accepts all counts from 1 through 6. Feel and Bench share `PulleyRig`, so the drawn supporting strands agree with the selection. Fixed and movable arrangements retain their existing pull directions. Compound rigs add the previously absent three-, five- and six-strand arrangements. Odd counts attach the first rope end to the travelling block; even counts attach it to the beam. The free end is never counted as a supporting strand. The continuous rope route keeps its length constant as the load rises, and each sheave rotates with the local rope travel.

The existing ideal model remains: pull = 200 N / strands and rise = rope hauled / strands. A 50 N available pull clears counts 4, 5 and 6. The bench explicitly identifies its one-metre haul task, distinct from the Feel task of raising the load 0.4 m. The prediction still explicitly asks about its separate four-strand example. A new load-rise readout gives three decimal places: six strands and a 1 m haul produce a 0.167 m rise.

Changing the setup or slacking the rope cancels motion and starts a fresh trial. Pointer controls, force gates and reduced motion remain active.

## Verification

- `npm test`: 267 tests pass (212 script tests and 55 TypeScript tests), zero failures.
- Typecheck and production build pass. Lint has zero errors and one existing unused ESLint directive warning in `src/lib/auth/use-current-user.ts`.
- New unit regressions cover all six lesson counts, matching visible supporting strands, ideal work conservation, compound rope-length conservation, travel ratios and motion bounds.
- `node scripts/pulley-browser-acceptance.mjs <actual URL>` passes against both development and built output. It explores Feel, solves the separate prediction and enters the bench through the actual progression buttons for each of 1–6 strands. It verifies selection, visible supporting strands, effort, rejection below four strands, exact load motion, return to Feel, machine navigation, setup reset, six-strand pointer hauling, cancellation during motion, and reduced motion.
- Desktop smoke, branding, auth configuration invariant and development/build baseline comparison pass.

Playwright is used because `agent-browser` is unavailable. The external Grok extensions host is blocked here; QA isolates only that request via an explicit opt-in harness flag. Production bridge code is unchanged. App bundles and locally bundled fonts are real in both browser checks.
