# Six Machines

An interactive course in the six classic simple machines — lever, wheel and
axle, pulley, inclined plane, wedge, and screw. Every machine is taught the
same way: one idea, stated as a bargain. You trade force for distance, and the
course makes you feel the trade, predict its size, and then work it with your
hands before it counts as learned.

React 19 + TanStack Start. All curriculum content is data in
`src/lib/course.ts`; progress is stored in the browser (`localStorage`), no
account or database is involved.

## Run it

```sh
npm ci
npm run dev   # Vite dev server, port 5173 by default
```

Development defaults to 5173 and the built preview to 4173, each with
automatic fallback to an available port. Configure with `DEV_PORT` / `PORT`
(dev), `PREVIEW_PORT` / `PORT` (preview), or `npm run dev -- --port 5300`.
Use the URL Vite actually reports. See `AGENTS.project.md` and
`docs/dev-launcher.md` for the launch contract. The course is a single page;
the machine is selected with the `?m=` query parameter (`lever`, `wheel`,
`pulley`, `incline`, `wedge`, `screw`, or `bargain` for the review).

## The six machines

| # | Machine | Mechanical advantage | The trade |
| --- | --- | --- | --- |
| 01 | Lever | effort arm ÷ load arm | Lengthen the effort arm and the push shrinks; your hand pays in distance |
| 02 | Wheel and axle | wheel radius ÷ axle radius | A wider wheel multiplies your pull; the rope climbs a shorter path |
| 03 | Pulley | strands supporting the load | More strands, less force — and more rope hauled for the same lift |
| 04 | Inclined plane | ramp length ÷ height | A lower slope pushes lighter; the crate travels farther to gain the height |
| 05 | Wedge | length ÷ thickness | A thinner wedge needs more depth and answers with a harder sideways push |
| 06 | Screw | 2π × handle radius ÷ pitch | A finer pitch takes more turns and less effort for the same depth |

Each machine also names where you already know it from — a crowbar, a
doorknob, a flag hoist, a loading ramp, an axe, a jar lid.

## How a lesson runs

Every lesson is three beats, in order:

1. **Feel** — one slider drives the machine's key dimension (fulcrum position,
   wheel-to-axle ratio, strand count, slope, wedge thickness, screw pitch).
   Two readouts move against each other — effort in newtons and the distance
   your hand travels — while the work, effort × distance, stays in joules.
   The point lands physically before any formula is named.
2. **Predict** — a worked scenario with real numbers ("The crate is 120 N and
   sits 0.4 m from the fulcrum. Your hand is 1.6 m from the fulcrum. How hard
   do you push?"). You commit to a number on a slider and lock it; an answer
   inside the stated tolerance passes. A hint is available, and the "why"
   shows the full calculation afterwards.
3. **Bench** — the hands-on rig for that machine: drag, turn, haul or drive
   the apparatus itself and complete the task it sets.

Finishing all three beats completes the lesson. Progress — each beat of each
machine, plus the capstone — persists in `localStorage` under
`six-machines-v2` (a legacy `six-machines-v1` record is migrated on load), and
can be reset from the page.

### The pulley bench

The pulley gets the fullest rig (`src/components/pulley-rig.tsx`,
`src/lib/pulley.ts`). The load is 200 N and your pull budget is 50 N, so one
to three strands cannot lift it — the rig tells you the effort the arrangement
still needs and refuses the haul. Rig 4, 5 or 6 supporting strands (the rope
geometry, including which end the rope starts from and which segment is the
free end, is computed per strand count), then haul a full metre of rope by
dragging; the load rises by rope ÷ strands. Note the 2-strand case pulls the
other way.

### The Bargain (capstone)

After the lessons, **The bargain** presents six short scenes — a crate that
must rise onto a dock, a flush nail, a flag, a log that will not split, a
tight lid, a stiff valve — and asks which machine each one is. Answering all
six completes the course.

## Files

```
src/
├── routes/index.tsx        The course page (?m= selects the machine)
├── lib/
│   ├── course.ts           Machines, Feel/Predict specs, Bargain scenes
│   ├── pulley.ts           Pulley model + compound-rig rope geometry
│   ├── progress.ts         Progress hook (localStorage, v1 migration)
│   ├── progress-data.ts    Store shape and sanitising
│   ├── motion.ts           Animation helper used by the labs
│   └── format.ts           Number formatting
└── components/
    ├── lesson.tsx          Beat rail, Feel/Predict boards, the Bargain
    ├── apparatus.tsx       Machine marks / apparatus drawings
    ├── chrome.tsx          Shared lab chrome (stage, readouts, controls)
    ├── feel-model.tsx      The Feel beat's effort/distance model view
    ├── pulley-rig.tsx      The draggable pulley rig
    └── labs/               One bench per machine:
        lever.tsx  wheel.tsx  pulley.tsx  incline.tsx  wedge.tsx  screw.tsx
docs/
├── learner-journey.md      The Playwright learner-journey acceptance check
├── curriculum-corrections.md   What the Oct 2026 correction pass changed, and how it was verified
├── pulley-continuity-fix.md
├── workshop-redesign.md
├── visual-style-pass.md
└── dev-launcher.md
scripts/                    Dev launcher, preview and check tools (shared scaffold)
```

The `src/lib/auth`, `src/lib/app-data` and most of `scripts/` are the shared
App Builder scaffold the project was exported with; the course itself runs
entirely in the browser.

## Quality checks

```sh
npm test            # node --test over scripts/**/*.test.mjs (includes the
                    # curriculum, pulley and learner-journey unit tests),
                    # plus the app-data and auth TypeScript tests
npm run typecheck   # tsc --noEmit
npm run lint        # eslint
npm run check:auth  # auth-invariant check over the scaffold
```

The curriculum tests execute the actual TypeScript course modules through the
installed TypeScript compiler (`scripts/curriculum-loader.mjs`), so the
numbers in `course.ts` and the pulley model are checked as shipped, not as a
copy.

Browser acceptance is separate from `npm test` and needs a running server:

```sh
npm run test:journey -- <actual-server-url> /workspace/screenshots/six-machines-journey
```

It drives two full desktop journeys in Chromium — one uninterrupted run
through all six lessons and all six Bargain scenes, and one that reloads after
every awarded beat to prove progress persists — and writes a verdict, traces
and screenshots. The full contract is in `docs/learner-journey.md`.

---

Exported from a Grok App Builder project.
