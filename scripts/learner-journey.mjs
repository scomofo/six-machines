// Usage: npm run test:journey -- <actual dev or built-preview URL>
// Fresh browser contexts only: no seeded completion, storage writes, internal
// callbacks, page evaluation, or route shortcuts. All learning uses visible UI.
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";
import { expect as baseExpect } from "playwright/test";
import { checkedOutputPath, checkedUrl } from "./browser-guard.mjs";

const url = checkedUrl(process.argv[2]);
const folder = checkedOutputPath(
  process.argv[3] ?? "/workspace/screenshots/six-machines-journey",
  ["/workspace/screenshots"],
  "journey output",
);
mkdirSync(folder, { recursive: true });
const expect = baseExpect.configure({ timeout: 10_000 });

// Independent answers to the displayed tasks, intentionally not imported from
// the application's answer keys. Slider movement is via real keyboard events.
const lessons = [
  {
    name: "Lever",
    feel: "Fulcrum, from the load",
    start: "1",
    answer: 30,
    min: 10,
    step: 1,
    control: "Fulcrum, from the load",
    end: "Home",
    action: "Lift",
    result: /This clears/,
  },
  {
    name: "Wheel and axle",
    feel: "Wheel, in axle radii",
    start: "4",
    answer: 16,
    min: 4,
    step: 1,
    control: "Wheel radius",
    end: "End",
    action: "Turn once",
    reading: ["Turns", "1.0"],
  },
  {
    name: "Pulley",
    feel: "Strands on the load",
    start: "2",
    answer: 2,
    min: 0.5,
    step: 0.1,
    action: "Haul",
    reading: ["Load rise", "0.167 m"],
  },
  {
    name: "Inclined plane",
    feel: "Length of the ramp",
    start: "3",
    answer: 50,
    min: 20,
    step: 1,
    control: "Ramp length (fixed 1.5 m rise)",
    end: "End",
    action: "Roll up",
    result: /Up\. The crate traveled/,
  },
  {
    name: "Wedge",
    feel: "Thickness",
    start: "4",
    answer: 45,
    min: 15,
    step: 1,
    control: "Thickness of the wedge",
    end: "Home",
    action: "Strike",
    hits: 4,
    result: /The log is open/,
  },
  {
    name: "Screw",
    feel: "Pitch",
    start: "6",
    answer: 50,
    min: 5,
    step: 1,
    control: "Pitch",
    end: "Home",
    action: "Drive to 12 mm",
    reading: ["Advance", "12.0 mm"],
  },
];
const review = ["Inclined plane", "Lever", "Pulley", "Wedge", "Screw", "Wheel and axle"];
const report = {
  url,
  desktop: { width: 1440, height: 1000 },
  bridgeIsolated: process.env.JOURNEY_QA_ISOLATE_BRIDGE === "true",
  runs: [],
  passed: false,
};
const browser = await chromium.launch({
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH }
    : {}),
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

async function journey(reloads) {
  const mode = reloads ? "reloads" : "uninterrupted";
  const run = { mode, checkpoints: [], errors: [], passed: false };
  report.runs.push(run);
  const context = await browser.newContext({
    viewport: report.desktop,
    reducedMotion: "no-preference",
  });
  assert.deepEqual(await context.storageState(), { cookies: [], origins: [] });
  await context.tracing.start({ screenshots: true, snapshots: true, sources: true });
  const page = await context.newPage();
  page.setDefaultTimeout(10_000);
  if (report.bridgeIsolated) {
    // Only the optional external host bridge; never intercept app/data requests.
    await page.route("https://grok.com/grok-app-builder/extensions.js", (route) =>
      route.fulfill({ status: 200, contentType: "application/javascript", body: "" }),
    );
  }
  page.on("pageerror", (error) => run.errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") run.errors.push(message.text());
  });
  page.on("requestfailed", (request) =>
    run.errors.push(`${request.url()}: ${request.failure()?.errorText}`),
  );
  const nav = page.getByRole("navigation", { name: "Machines", exact: true });
  const main = page.getByRole("main");
  const rail = () => page.getByRole("tablist", { name: "Lesson", exact: true });
  const tab = (name) => rail().getByRole("tab", { name: new RegExp(name) });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const navMachine = (name) =>
    nav.getByRole("button", { name: new RegExp(`BENCH \\d+ ${name}(?: Complete)?$`) });
  const checkpoint = (name) => {
    run.checkpoints.push(name);
    console.log(`${mode}: ${name}`);
  };

  async function progress(completed, stageCount = null) {
    await expect(page.getByRole("banner")).toContainText(
      `${completed} of 6 lessons · ${completed} benches`,
    );
    for (let i = 0; i < lessons.length; i++) {
      await expect(navMachine(lessons[i].name).getByLabel("Complete", { exact: true })).toHaveCount(
        i < completed ? 1 : 0,
      );
    }
    if (stageCount !== null) {
      for (const [i, name] of ["Feel", "Predict", "Bench"].entries()) {
        await expect(tab(name).getByLabel("Done", { exact: true })).toHaveCount(
          i < stageCount ? 1 : 0,
        );
      }
    }
  }
  async function current(name) {
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(name);
    await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
    await expect(
      name === "The bargain" ? nav.getByRole("button", { name: /^The bargain/ }) : navMachine(name),
    ).toHaveAttribute("aria-current", "page");
  }
  async function sliderEnd(name, key) {
    const slider = page.getByRole("slider", { name, exact: true });
    await slider.focus();
    await slider.press(key);
  }
  async function reading(label, value) {
    await expect(
      page
        .locator(".bench-readouts > div")
        .filter({ has: page.locator("dt", { hasText: new RegExp(`^${label}$`) }) })
        .locator("dd"),
    ).toHaveText(value);
  }
  async function bargain(completed) {
    await nav.getByRole("button", { name: /^The bargain/ }).click();
    await current("The bargain");
    await progress(completed);
    await expect(main.getByRole("button", { name: /Still open$/ })).toHaveCount(6 - completed);
    if (completed < 6) {
      await expect(main.getByRole("group", { name: "Machines" })).toHaveCount(0);
      for (const lesson of lessons.slice(completed))
        await expect(
          main.getByRole("button", { name: `${lesson.name} Still open`, exact: true }),
        ).toBeVisible();
    }
  }
  async function reloadStage(lesson, completed, stages) {
    if (!reloads) return;
    await page.reload();
    await current(lesson.name);
    await expect(tab("Feel")).toHaveAttribute("aria-selected", "true");
    await progress(completed, stages);
    await expect(page.getByRole("slider", { name: lesson.feel, exact: true })).toHaveAttribute(
      "aria-valuenow",
      lesson.start,
    );
    checkpoint(`${lesson.name}: reload preserves ${stages} earned stages; trial returns to Feel`);
  }
  try {
    await page.goto(url);
    await expect(page.getByRole("slider", { name: lessons[0].feel, exact: true })).toBeVisible();
    await current("Lever");
    await progress(0, 0);
    await expect(button("Prediction")).toHaveCount(0);
    checkpoint("clean start: no lessons, benches or stage awards");
    await bargain(0);

    for (const [index, lesson] of lessons.entries()) {
      await main.getByRole("button", { name: `${lesson.name} Still open`, exact: true }).click();
      await current(lesson.name);
      await expect(tab("Feel")).toHaveAttribute("aria-selected", "true");
      await progress(index, 0);
      await expect(page.getByRole("slider", { name: lesson.feel, exact: true })).toHaveAttribute(
        "aria-valuenow",
        lesson.start,
      );
      await expect(button("Prediction")).toHaveCount(0);
      await sliderEnd(lesson.feel, "Home");
      await expect(button("Prediction")).toHaveCount(0);
      await sliderEnd(lesson.feel, "End");
      await expect(button("Prediction")).toBeVisible();
      await progress(index, 1);
      await reloadStage(lesson, index, 1);
      // Reload deliberately resets the trial, so choose six through the slider
      // again before following the real course controls into the pulley bench.
      if (lesson.name === "Pulley") await sliderEnd(lesson.feel, "End");
      await button("Prediction").click();
      await expect(tab("Predict")).toHaveAttribute("aria-selected", "true");
      const guess = page.getByRole("slider", { name: "Your guess", exact: true });
      await sliderEnd("Your guess", "Home");
      await button("Lock the guess").click();
      await expect(main.getByRole("status")).toHaveText("Too low.");
      await expect(button("The bench")).toHaveCount(0);
      await progress(index, 1);
      for (let n = 0; n < Math.round((lesson.answer - lesson.min) / lesson.step); n++)
        await guess.press("ArrowRight");
      await button("Lock the guess").click();
      await expect(main.getByRole("status")).toHaveText("That matches.");
      await progress(index, 2);
      await reloadStage(lesson, index, 2);
      if (reloads) {
        if (lesson.name === "Pulley") await sliderEnd(lesson.feel, "End");
        await button("Prediction").click();
        await expect(main.getByRole("status")).toHaveText("That matches.");
      }
      await button("The bench").click();
      await expect(tab("Bench")).toHaveAttribute("aria-selected", "true");
      await expect(main.getByText("Recorded", { exact: true })).toHaveCount(0);

      if (lesson.name === "Pulley") {
        await expect(page.getByRole("tab", { name: "Tackle · 6", exact: true })).toHaveAttribute(
          "aria-selected",
          "true",
        );
        await reading("Strands", "6");
        await reading("Ideal pull", "33.3 N");
        // Visit the next machine while this one is unfinished. Its controls and
        // awards must be untouched, and returning must preserve the six-strand rig.
        await navMachine("Inclined plane").click();
        await current("Inclined plane");
        await progress(index, 0);
        await expect(
          page.getByRole("slider", { name: "Length of the ramp", exact: true }),
        ).toHaveAttribute("aria-valuenow", "3");
        await navMachine("Pulley").click();
        await expect(page.getByRole("slider", { name: lesson.feel, exact: true })).toHaveAttribute(
          "aria-valuenow",
          "6",
        );
        await progress(index, 2);
        await button("Prediction").click();
        await button("The bench").click();
        await reading("Strands", "6");
        await page.getByRole("tab", { name: "Fixed · 1", exact: true }).click();
      }
      // Defaults cannot perform these jobs; an unsuccessful trial must not award
      // the bench or any other machine's completion.
      await button(lesson.action).click();
      await expect(page.locator(".bench-job")).toHaveClass(/job-bad/);
      await progress(index, 2);
      await expect(main.getByText("Recorded", { exact: true })).toHaveCount(0);
      if (lesson.name === "Pulley")
        await page.getByRole("tab", { name: "Tackle · 6", exact: true }).click();
      else await sliderEnd(lesson.control, lesson.end);
      if (lesson.name === "Wheel and axle") {
        // Leave during the 800 ms turn. A late completion callback must not
        // award this unfinished bench or the next machine after unmounting.
        await button(lesson.action).click();
        await navMachine("Pulley").click();
        await current("Pulley");
        await page.waitForTimeout(1_000);
        await progress(index, 0);
        await expect(
          page.getByRole("slider", { name: "Strands on the load", exact: true }),
        ).toHaveAttribute("aria-valuenow", "2");
        await navMachine(lesson.name).click();
        await progress(index, 2);
        await button("Prediction").click();
        await button("The bench").click();
        await reading("Turns", "0.0");
        await expect(main.getByText("Recorded", { exact: true })).toHaveCount(0);
        await sliderEnd(lesson.control, lesson.end);
        checkpoint("unfinished wheel animation cannot award either machine after navigation");
      }
      for (let hit = 0; hit < (lesson.hits ?? 1); hit++) await button(lesson.action).click();
      await expect(main.getByText("Recorded", { exact: true })).toBeVisible();
      await progress(index + 1, 3);
      if (lesson.reading) await reading(...lesson.reading);
      if (lesson.result)
        await expect(page.locator(".bench-job").getByRole("status")).toContainText(lesson.result);
      if (lesson.name === "Pulley") {
        await reading("Rope hauled", "1.0 m");
        await page.screenshot({ path: `${folder}/${mode}-pulley.png`, fullPage: true });
        await page.getByRole("tab", { name: "Tackle · 5", exact: true }).click();
        await reading("Rope hauled", "0.0 m");
        await tab("Feel").click();
        await expect(page.getByRole("slider", { name: lesson.feel, exact: true })).toHaveAttribute(
          "aria-valuenow",
          "5",
        );
        await progress(index + 1, 3);
      }
      checkpoint(`${lesson.name}: Feel → Predict → Bench earned; other machines isolated`);
      await reloadStage(lesson, index + 1, 3);
      await bargain(index + 1);
    }

    await expect(nav.getByRole("button", { name: "The bargain", exact: true })).toBeVisible();
    for (const [index, answer] of review.entries()) {
      await expect(
        main.getByText(`${String(index + 1).padStart(2, "0")} of 06`, { exact: true }),
      ).toBeVisible();
      const choices = main.getByRole("group", { name: "Machines", exact: true });
      const advance = button(index === 5 ? "Close the book" : "Next");
      await expect(advance).toHaveCount(0);
      await choices
        .getByRole("button", { name: answer === "Lever" ? "Wedge" : "Lever", exact: true })
        .click();
      await expect(advance).toHaveCount(0);
      await choices.getByRole("button", { name: answer, exact: true }).click();
      await advance.click();
      checkpoint(`Bargain ${index + 1}/6: ${answer}`);
    }
    await expect(button("Name them again")).toBeVisible();
    await expect(nav.getByRole("button", { name: "The bargain ✓", exact: true })).toBeVisible();
    await expect(main.getByRole("listitem")).toHaveCount(6);
    await progress(6);
    await page.screenshot({ path: `${folder}/${mode}-complete.png`, fullPage: true });
    checkpoint("course and all six Bargain answers complete");
    // First reload in the uninterrupted run occurs only after the entire course.
    await page.reload();
    await current("The bargain");
    await expect(button("Name them again")).toBeVisible();
    await expect(nav.getByRole("button", { name: "The bargain ✓", exact: true })).toBeVisible();
    await progress(6);
    for (const lesson of lessons) {
      await navMachine(lesson.name).click();
      await current(lesson.name);
      await progress(6, 3);
    }
    checkpoint("reload restores all 18 stage awards, six lessons and Bargain result");
    await button("Reset the six jobs").click();
    await current("Lever");
    await progress(0, 0);
    await expect(nav.getByRole("button", { name: "The bargain ✓", exact: true })).toHaveCount(0);
    await page.reload();
    await progress(0, 0);
    // The empty SSR progress matches immediately; wait for the interactive
    // slider to mount before clicking navigation after a clean-state reload.
    await expect(page.getByRole("slider", { name: lessons[0].feel, exact: true })).toBeVisible();
    await bargain(0);
    for (const lesson of lessons) {
      await navMachine(lesson.name).click();
      await progress(0, 0);
      await expect(page.getByRole("slider", { name: lesson.feel, exact: true })).toHaveAttribute(
        "aria-valuenow",
        lesson.start,
      );
    }
    checkpoint("visible reset clears all awards and survives reload");
    assert.deepEqual(run.errors, [], "Browser console, page and request errors");
    run.passed = true;
  } catch (error) {
    run.failure = String(error.stack ?? error);
    await page
      .screenshot({ path: `${folder}/${mode}-failure.png`, fullPage: true })
      .catch(() => {});
    throw error;
  } finally {
    await context.tracing.stop({ path: `${folder}/${mode}-trace.zip` });
    await context.close();
  }
}
try {
  await journey(false);
  await journey(true);
  report.passed = true;
  console.log(
    "PASS: zero-seed uninterrupted and reload journeys, all six lessons and Bargain, machine isolation, persistence and reset.",
  );
} finally {
  writeFileSync(`${folder}/verdict.json`, JSON.stringify(report, null, 2));
  await browser.close();
}
