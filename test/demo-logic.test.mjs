// Run with `node --test`. Checks assets/demo-logic.js against the Android app's rules and a real answer.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  REQUEST_COOLDOWN_MS, bestWindowLabel, buildProfileBars, clockLabel, headline, levelWord, parseWindows, rate, scoreToColor,
  waitBeforeRequest,
} from "../assets/demo-logic.js";

const HOUR = 3600 * 1000;
const real = JSON.parse(readFileSync(new URL("./fixtures/ranking-2026-12-15.json", import.meta.url), "utf8"));
const NOW = Date.parse("2026-12-15T14:02:05Z"); // when the fixture was fetched: inside the 13:00-15:00Z window

/** A window of 2 h starting [hour] hours after midnight UTC 2026-12-15. */
function win(hour, co2, price, extra = {}) {
  const start = Date.UTC(2026, 11, 15, hour);
  return { start, end: start + 2 * HOUR, co2, price, gridFee: null, isPartial: false, score: null, rank: null, ...extra };
}

test("slider step 'Ausgewogen' gives the server's order, as the app's test does", () => {
  const rated = rate(parseWindows(real), 2);
  for (const [i, w] of real.entries()) {
    assert.equal(rated[i].rank, w.rank, `rank of ${w.start}`);
    if (w.rank !== null) assert.ok(Math.abs(rated[i].score - w.score) < 1e-9, `score of ${w.start}`);
  }
});

test("windows without a price take no part, on every step", () => {
  const unpriced = real.filter((w) => w.price_ct_per_kwh === null).length;
  assert.ok(unpriced > 0, "the fixture has no unpriced window: refresh it");
  for (let weight = 0; weight <= 4; weight++) {
    const rated = rate(parseWindows(real), weight);
    assert.equal(rated.filter((w) => w.rank === null).length, unpriced);
    assert.equal(rated.filter((w) => w.price === null && w.score !== null).length, 0);
  }
});

test("'Nur CO₂' orders by CO₂, 'Nur Preis' by price plus grid fee, a tie goes to the earlier window", () => {
  const windows = [win(0, 300, 5, { gridFee: 5 }), win(2, 200, 9), win(4, 200, 8), win(6, 400, 1)];
  const byRank = (rated) => rated.slice().sort((a, b) => a.rank - b.rank).map((w) => w.start);
  const hour = (h) => Date.UTC(2026, 11, 15, h);
  assert.deepEqual(byRank(rate(windows, 0)), [hour(2), hour(4), hour(0), hour(6)]);
  assert.deepEqual(byRank(rate(windows, 4)), [hour(6), hour(4), hour(2), hour(0)]);
});

test("colours match the app's ramp (reference values from an independent HSV interpolation)", () => {
  const expected = { 0: "#0ca30c", 0.165: "#8ecf12", 0.33: "#fab219", 0.5: "#f3923b", 0.66: "#ec835a", 0.83: "#de5f4a", 1: "#d03b3b" };
  for (const [score, hex] of Object.entries(expected)) assert.equal(scoreToColor(Number(score)), hex, `score ${score}`);
  assert.equal(scoreToColor(-1), "#0ca30c");
  assert.equal(scoreToColor(5), "#d03b3b");
});

test("level words split at a third and two thirds", () => {
  assert.deepEqual([0, 0.32, 0.33, 0.65, 0.66, 1].map(levelWord),
    ["guter Zeitpunkt", "guter Zeitpunkt", "geht so", "geht so", "besser warten", "besser warten"]);
});

test("the strip starts at the window in progress, the best bar is the lowest-ranked full one", () => {
  const rated = rate(parseWindows(real), 2);
  const bars = buildProfileBars(rated, NOW);
  assert.ok(bars.length === 12 && bars[0].isNow && bars[0].window.start === Date.parse("2026-12-15T13:00:00Z"));
  const best = bars.filter((b) => b.isBest);
  assert.equal(best.length, 1);
  const onStrip = bars.filter((b) => b.hasData && b.window.rank !== null && !b.window.isPartial);
  assert.equal(best[0].window.rank, Math.min(...onStrip.map((b) => b.window.rank)));
  // Heights: the lowest CO₂ is 0, the highest 1; colours: the best one green, an unrated one grey.
  const withData = bars.filter((b) => b.hasData);
  assert.equal(Math.min(...withData.map((b) => b.heightFraction)), 0);
  assert.equal(Math.max(...withData.map((b) => b.heightFraction)), 1);
  assert.equal(best[0].color, "#0ca30c");
  assert.ok(bars.filter((b) => b.hasData && b.window.rank === null).every((b) => b.color === "#bdbdbd"));
});

test("a gap or the end of the data is a grey stub, never a value", () => {
  const rated = rate([win(12, 200, 5), win(14, 150, 6), win(18, 300, 7)], 2); // 16-18 missing
  const bars = buildProfileBars(rated, Date.UTC(2026, 11, 15, 13));
  assert.deepEqual(bars.slice(0, 4).map((b) => b.hasData), [true, true, false, true]);
  assert.ok(bars.slice(4).every((b) => !b.hasData));
  assert.ok(bars.filter((b) => !b.hasData).every((b) => b.color === "#bdbdbd" && !b.isBest));
});

test("no window in progress means no bars", () => {
  const rated = rate([win(12, 200, 5), win(14, 150, 6)], 2);
  assert.deepEqual(buildProfileBars(rated, Date.UTC(2026, 11, 15, 20)), []);
  assert.deepEqual(buildProfileBars(rated, Date.UTC(2026, 11, 15, 10)), []);
});

test("a partial window is never the best one while a full one exists", () => {
  const rated = rate([win(12, 100, 1, { isPartial: true }), win(14, 300, 9), win(16, 250, 8)], 2);
  const best = buildProfileBars(rated, Date.UTC(2026, 11, 15, 13)).find((b) => b.isBest);
  assert.equal(best.window.start, Date.UTC(2026, 11, 15, 16));
});

test("equal values give middle heights and no NaN", () => {
  const rated = rate([win(12, 200, 5), win(14, 200, 5)], 2);
  const bars = buildProfileBars(rated, Date.UTC(2026, 11, 15, 13)).filter((b) => b.hasData);
  assert.ok(bars.every((b) => b.heightFraction === 0.5));
});

test("headline, window label and clock use German time", () => {
  const rated = rate(parseWindows(real), 2);
  const current = rated.find((w) => w.start === Date.parse("2026-12-15T13:00:00Z"));
  assert.match(headline(current, rated, NOW), /^Jetzt( · (guter Zeitpunkt|geht so|besser warten))? — \d+ g CO₂ · \d+,\d ct$/);
  assert.equal(bestWindowLabel(current), "Di 14–16"); // 13:00Z is 14:00 in Berlin in winter
  assert.equal(bestWindowLabel(win(22, 1, 1)), "Di 23–1");
  assert.equal(clockLabel(Date.parse("2026-07-01T12:05:00Z")), "14:05"); // summer time
});

test("a second request waits a full minute, counted from the first", () => {
  assert.equal(REQUEST_COOLDOWN_MS, 60_000);
  assert.equal(waitBeforeRequest(null, 1_000_000), 0);
  assert.equal(waitBeforeRequest(1_000_000, 1_000_000), 60_000);
  assert.equal(waitBeforeRequest(1_000_000, 1_042_000), 18_000);
  assert.equal(waitBeforeRequest(1_000_000, 1_060_000), 0);
  assert.equal(waitBeforeRequest(1_000_000, 5_000_000), 0);
  assert.equal(waitBeforeRequest(1_000_000, 900_000), 60_000, "a clock set back never waits longer than a minute");
});
