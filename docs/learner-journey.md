# Zero-seed desktop learner journey

Verified 5 October 2026 (UTC), based on main
`bcc132dd4f26c7e631f84f47a1767562f0a29c4f`, with the changes in this PR.

## Repeat the check

Install the locked dependencies with `npm ci` and Chromium with
`npx playwright install chromium`. Start development via `npm run dev`, or build
with `npm run build` and start `npm run preview:restart`. Use the actual reported
URL; no specific port is required.

```sh
npm run test:journey -- <actual-server-url> /workspace/screenshots/six-machines-journey
```

The standalone Playwright script exits nonzero on failure. It writes
`verdict.json`, a trace for each run, pulley and completion screenshots, and a
failure screenshot when applicable. Use distinct output folders for development
and built output. Browser acceptance is a separate command from `npm test` and
requires a running server.

`PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` optionally selects an installed Chromium.
`JOURNEY_QA_ISOLATE_BRIDGE=true` optionally replaces only the external Grok
extensions script with an empty response when that host is unavailable. The
default makes no network substitutions; app code, fonts, storage and all course
interactions remain real in either mode.

## What the journey proves

Each target runs two independent 1440 × 1000 desktop journeys with normal motion:

- **Uninterrupted:** one empty browser context, all six lessons in course order,
  then all six Bargain scenarios. Its first reload occurs after the completed
  review. No imported answers, seeded progress, storage mutation, direct routes,
  DOM evaluation or application callbacks are used to advance learning.
- **Reload checkpoints:** a separate empty context repeats the whole course,
  reloading after each Feel, Predict and Bench award. Earned awards persist;
  the current trial returns to Feel with its initial controls. The pulley
  returns to two strands on reload, as its existing contract specifies.

Assertions cover the locked review and remaining lessons, independent stage
checkmarks, lesson/bench counts, wrong predictions and force-gated bench attempts,
and exact successful readouts/statuses. Machine visits cannot inherit another
machine's controls or stage awards. Leaving a wheel turn before its 800 ms
animation finishes awards neither its bench nor the next machine's bench.

The pulley retains six strands through Feel → Predict → Bench and a visit to
the inclined plane. Its one-metre haul reports a 0.167 m load rise; changing the
bench to five strands updates Feel without removing earned progress. This
complements the existing exhaustive 1–6 strand acceptance script.

After the review, reload restores all 18 stage awards, all six complete lessons,
and the saved Bargain result. The visible reset control clears everything;
another reload and visits to all six machines confirm the empty course persists.
Every visited view must identify exactly one current navigation destination.
Console, page and failed-request errors fail the run.

## Defects found by execution

1. Opening Bargain left Lever highlighted and announced as the current page.
   The first baseline journey failed its current-destination assertion. Navigation
   now compares against the actual route selection and marks Bargain current.
2. The wheel bucket-handle SVG path joined a control-point coordinate to `628`
   without a separator. Completing the real wheel animation emitted malformed
   path errors. A separating space restores the curve. The full journey's clean
   console assertion covers the initial pose and animation.

No further completion-state or pulley continuity defect was observed.

## Recorded results

| Check | Result |
| --- | --- |
| Development: uninterrupted + reload checkpoints | 2/2 passed |
| Production output: uninterrupted + reload checkpoints | 2/2 passed |
| Existing tests | 212 script + 55 TypeScript tests passed |
| Typecheck and production build | Passed |
| Lint | Zero errors; one existing unused-directive warning in `use-current-user.ts` |
| Desktop smoke, 1280 × 800, development and production | Passed; no overflow, console/page errors, brand/auth warnings or baseline divergence |

Execution used Node 24.19.0, Playwright 1.63.0 and local Chromium 153.0.8010.0.
The expected Playwright browser download was unavailable, so a standalone local
Chromium was used without changing dependencies. The external bridge was isolated
with the explicit flag above; production bridge code is unchanged. The smoke
checks used the same browser/bridge accommodation outside the repository.
Completion and desktop screenshots were visually inspected.

This closes the full-course software acceptance gap. It does not establish
mobile coverage, other browser engines, accessibility certification, independent
learner mastery, or new scientific/content certification.
