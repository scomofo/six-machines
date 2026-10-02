// Usage: node scripts/pulley-browser-acceptance.mjs <actual dev or preview URL>
// Optional QA-only bridge isolation for environments that block the external host.
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { checkedUrl } from "./browser-guard.mjs";

const url = checkedUrl(process.argv[2]);
const browser = await chromium.launch({
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH }
    : {}),
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const errors = [];
const folder = "/workspace/screenshots/pulley-continuity";
mkdirSync(folder, { recursive: true });
async function page(options = {}) {
  const p = await browser.newPage({ viewport: { width: 1440, height: 1000 }, ...options });
  if (process.env.PULLEY_QA_ISOLATE_BRIDGE === "true") {
    await p.route("https://grok.com/grok-app-builder/extensions.js", (route) =>
      route.fulfill({ status: 200, contentType: "application/javascript", body: "" }),
    );
  }
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.goto(`${url.replace(/\/$/, "")}/?m=pulley`);
  await p.getByRole("slider", { name: "Strands on the load", exact: true }).waitFor();
  return p;
}
async function setStrands(p, strands) {
  const slider = p.getByRole("slider", { name: "Strands on the load", exact: true });
  await slider.focus();
  await slider.press("Home");
  for (let i = 1; i < strands; i++) await slider.press("ArrowRight");
}
async function rig(p, strands) {
  assert.equal(
    await p.locator("[data-pulley-rig]").getAttribute("data-supporting-strands"),
    String(strands),
  );
  assert.equal(await p.locator("[data-supporting-strand]").count(), strands);
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
}
async function reading(p, label) {
  return p
    .locator(".bench-readouts > div")
    .filter({ has: p.locator("dt", { hasText: label }) })
    .locator("dd")
    .innerText();
}
async function loadY(p) {
  const transform = await p.locator("[data-pulley-load]").getAttribute("transform");
  return Number(transform.match(/translate\([^ ]+ ([^)]+)\)/)[1]);
}
function option(strands) {
  return strands === 1 ? "Fixed · 1" : strands === 2 ? "Movable · 2" : `Tackle · ${strands}`;
}
try {
  for (let strands = 1; strands <= 6; strands++) {
    const p = await page();
    // Explore both ends, retain the chosen rig, solve the separate four-strand prediction,
    // and enter the bench through the real course buttons.
    await setStrands(p, 6);
    await setStrands(p, strands);
    await rig(p, strands);
    await p.getByRole("button", { name: "Prediction", exact: true }).click();
    const guess = p.getByRole("slider", { name: "Your guess", exact: true });
    await guess.focus();
    await guess.press("Home");
    for (let i = 0; i < 15; i++) await guess.press("ArrowRight");
    await p.getByRole("button", { name: "Lock the guess", exact: true }).click();
    await p.getByRole("button", { name: "The bench", exact: true }).click();
    await rig(p, strands);
    assert.equal(
      await p
        .getByRole("tab", { name: option(strands), exact: true })
        .getAttribute("aria-selected"),
      "true",
    );
    assert.equal(await reading(p, "Strands"), String(strands));
    assert.equal(await reading(p, "Ideal pull"), `${(200 / strands).toFixed(1)} N`);
    const initialY = await loadY(p);
    await p.getByRole("button", { name: "Haul", exact: true }).click();
    await p.waitForTimeout(800);
    if (strands < 4) {
      assert.match(await p.locator("body").innerText(), /Still .* N/);
      assert.equal(await reading(p, "Rope hauled"), "0.0 m");
      assert.equal(await loadY(p), initialY);
    } else {
      assert.equal(await reading(p, "Rope hauled"), "1.0 m");
      assert.equal(await reading(p, "Load rise"), `${(1 / strands).toFixed(3)} m`);
      assert.ok(Math.abs(initialY - (await loadY(p)) - 120 / strands) < 1e-9);
    }
    if (strands === 6) {
      await p.evaluate(() => window.scrollTo(0, 0));
      await p.screenshot({ path: `${folder}/six-strand-bench.png`, fullPage: true });
      await p.getByRole("button", { name: "Slack the rope", exact: true }).click();
      const svg = p.locator("svg.stage-svg");
      await svg.scrollIntoViewIfNeeded();
      const box = await svg.boundingBox();
      const at = (x, y) => ({
        x: box.x + (x / 720) * box.width,
        y: box.y + (y / 420) * box.height,
      });
      const from = at(440, 118),
        to = at(440, 238);
      await p.mouse.move(from.x, from.y);
      await p.mouse.down();
      await p.mouse.move(to.x, to.y, { steps: 12 });
      await p.mouse.up();
      assert.equal(await reading(p, "Rope hauled"), "1.0 m");
      assert.equal(await reading(p, "Load rise"), "0.167 m");
      await p.getByRole("button", { name: "Slack the rope", exact: true }).click();
      await p.getByRole("button", { name: /^Haul/ }).click();
      await p.waitForTimeout(70);
      await p.getByRole("tab", { name: "Fixed · 1", exact: true }).click();
      await p.waitForTimeout(800);
      assert.equal(await reading(p, "Rope hauled"), "0.0 m");
      await rig(p, 1);
    }
    const next = strands === 6 ? 5 : 6;
    await p.getByRole("tab", { name: option(next), exact: true }).click();
    assert.equal(await reading(p, "Rope hauled"), "0.0 m");
    await p.getByRole("tab", { name: /Feel/ }).click();
    assert.equal(await p.getByRole("slider").getAttribute("aria-valuenow"), String(next));
    await rig(p, next);
    await p.getByRole("tab", { name: /Bench/ }).click();
    await rig(p, next);
    await p
      .getByRole("navigation", { name: "Machines" })
      .getByRole("button", { name: /Lever/ })
      .click();
    await p
      .getByRole("navigation", { name: "Machines" })
      .getByRole("button", { name: /Pulley/ })
      .click();
    assert.equal(await p.getByRole("slider").getAttribute("aria-valuenow"), String(next));
    await p.getByRole("button", { name: "Reset the six jobs", exact: true }).click();
    await p
      .getByRole("navigation", { name: "Machines" })
      .getByRole("button", { name: /Pulley/ })
      .click();
    assert.equal(await p.getByRole("slider").getAttribute("aria-valuenow"), "2");
    await p.close();
  }
  const reduced = await page({ reducedMotion: "reduce" });
  await setStrands(reduced, 6);
  await reduced.getByRole("tab", { name: /Bench/ }).click();
  await reduced.getByRole("button", { name: "Haul", exact: true }).click();
  assert.equal(await reading(reduced, "Rope hauled"), "1.0 m");
  assert.equal(await reading(reduced, "Load rise"), "0.167 m");
  await reduced.close();
  assert.deepEqual(errors, []);
  console.log(
    "PASS: all 1–6 strand lesson → prediction → bench flows; exact supporting strand counts; force and travel gates; bidirectional continuity; pointer haul; cancellation; reset; reduced motion; clean console.",
  );
} finally {
  await browser.close();
}
