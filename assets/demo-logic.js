// The widget's rating and bar logic for the live demo (/demo.html). No DOM, no network: assets/demo.js
// draws what this returns, test/demo-logic.test.mjs checks it.
//
// This is a copy by hand of the Android app. If one of these changes there, change it here too:
//   Rating.kt          -> rate()
//   WindowSelection.kt -> currentWindow(), bestWindow()
//   TimelineLogic.kt   -> timelineWindows(), colourScale()
//   StripSegments.kt   -> the 12 x 2 h grid in buildProfileBars()
//   ProfileBars.kt     -> buildProfileBars(), levelWord(), headline(), bestWindowLabel()
//   ScoreColor.kt      -> scoreToColor(), relativeScore()
//   PriceSlider.kt     -> PRICE_WEIGHT_LABELS
//
// The demo fixes what the app asks for in its onboarding: a dynamic tariff, so the price counts and a
// window without a published price is neither rated nor ever "best" (ADR-0009).

export const MAX_PRICE_WEIGHT = 4;
export const DEFAULT_PRICE_WEIGHT = 2;
// A visitor may cause at most one request to our API per minute. Only the demo has this rule (the app
// is not browser code); it keeps a crowd of visitors, or one impatient one, off the server.
export const REQUEST_COOLDOWN_MS = 60_000;

/** Milliseconds until the next request is allowed; 0 if one may go now. [lastRequestAt] is null before the first. */
export function waitBeforeRequest(lastRequestAt, now) {
  if (lastRequestAt === null) return 0;
  return Math.min(REQUEST_COOLDOWN_MS, Math.max(0, lastRequestAt + REQUEST_COOLDOWN_MS - now));
}

export const PRICE_WEIGHT_LABELS = ["Nur CO₂", "Eher CO₂", "Ausgewogen", "Eher Preis", "Nur Preis"];
export const PRICE_WEIGHT_SPOKEN = [
  "Nur CO₂ zählt",
  "Eher CO₂, CO₂ zählt mehr als der Preis",
  "Ausgewogen, CO₂ und Preis zählen gleich viel",
  "Eher Preis, der Preis zählt mehr als CO₂",
  "Nur der Preis zählt",
];

const HOUR_MS = 3600 * 1000;
const SLOT_COUNT = 12; // 12 slots of 2 h = 24 h
const SLOT_MS = 2 * HOUR_MS;
const ZONE = "Europe/Berlin";

/** The API's JSON as the logic reads it: start/end as epoch milliseconds, rank and score cleared. */
export function parseWindows(json) {
  return json.map((w) => ({
    start: Date.parse(w.start),
    end: Date.parse(w.end),
    co2: w.co2_average_g_per_kwh,
    price: w.price_ct_per_kwh ?? null,
    gridFee: w.grid_fee_ct_per_kwh ?? null,
    isPartial: w.is_partial,
    score: null,
    rank: null,
  }));
}

function normalized(values) {
  if (values.length === 0) return [];
  const min = Math.min(...values);
  const span = Math.max(...values) - min;
  return values.map((v) => (span > 0 ? (v - min) / span : 0));
}

/**
 * [windows] with `score` and `rank` for slider step [weight] (0 = only CO2, 4 = only price). Only
 * windows with a price take part, the others keep score and rank null. Both axes are min-max
 * normalised over the rated windows, cost = price plus grid fee, a tie goes to the earlier window.
 */
export function rate(windows, weight) {
  const share = Math.min(Math.max(weight, 0), MAX_PRICE_WEIGHT) / MAX_PRICE_WEIGHT;
  const rated = windows.filter((w) => w.price !== null).sort((a, b) => a.start - b.start);
  const co2 = normalized(rated.map((w) => w.co2));
  const cost = share > 0 ? normalized(rated.map((w) => w.price + (w.gridFee ?? 0))) : co2;
  const scored = rated
    .map((w, i) => ({ start: w.start, score: (1 - share) * co2[i] + share * cost[i] }))
    .sort((a, b) => a.score - b.score); // stable: the earlier window wins a tie
  const byStart = new Map(scored.map((s, i) => [s.start, { score: s.score, rank: i + 1 }]));
  return windows.map((w) => ({ ...w, score: byStart.get(w.start)?.score ?? null, rank: byStart.get(w.start)?.rank ?? null }));
}

/** The window containing [now] (start <= now < end), or undefined. Never the earliest one as a fallback. */
export function currentWindow(windows, now) {
  return windows.find((w) => now >= w.start && now < w.end);
}

/** The rank-best window; partial ones only if nothing else is left. */
export function bestWindow(windows) {
  const ranked = windows.filter((w) => w.rank !== null);
  const full = ranked.filter((w) => !w.isPartial);
  const candidates = full.length > 0 ? full : ranked;
  return candidates.reduce((best, w) => (best === undefined || w.rank < best.rank ? w : best), undefined);
}

/** Chronological, not yet ended, none starting 24 h or more after the first, at most 12. */
export function timelineWindows(windows, now) {
  const upcoming = windows.filter((w) => w.end > now).sort((a, b) => a.start - b.start);
  if (upcoming.length === 0) return [];
  const horizon = upcoming[0].start + 24 * HOUR_MS;
  return upcoming.filter((w) => w.start < horizon).slice(0, SLOT_COUNT);
}

/** The scores a colour is read against: the full windows shown, the partial ones if there are no others. */
export function colourScale(shown) {
  const full = shown.filter((w) => !w.isPartial);
  return (full.length > 0 ? full : shown).filter((w) => w.score !== null).map((w) => w.score);
}

// ScoreColor.kt: the status palette, interpolated in HSV.
const STOPS = [
  [0.0, "#0ca30c"], // good
  [0.33, "#fab219"], // warning
  [0.66, "#ec835a"], // serious
  [1.0, "#d03b3b"], // critical
];
export const NEUTRAL_UNKNOWN = "#bdbdbd";

function hexToRgb(hex) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

function rgbToHsv([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b);
  const delta = max - Math.min(r, g, b);
  let h = 0;
  if (delta !== 0) {
    if (max === r) h = 60 * ((((g - b) / delta) % 6 + 6) % 6);
    else if (max === g) h = 60 * ((b - r) / delta + 2);
    else h = 60 * ((r - g) / delta + 4);
  }
  return [h, max === 0 ? 0 : delta / max, max];
}

function hsvToRgb(h, s, v) {
  const c = v * s;
  const hh = h / 60;
  const x = c * (1 - Math.abs((hh % 2) - 1));
  const [r, g, b] =
    hh < 1 ? [c, x, 0] : hh < 2 ? [x, c, 0] : hh < 3 ? [0, c, x] : hh < 4 ? [0, x, c] : hh < 5 ? [x, 0, c] : [c, 0, x];
  const m = v - c;
  return [r, g, b].map((p) => Math.min(Math.max(Math.round((p + m) * 255), 0), 255));
}

function toHex(rgb) {
  return "#" + rgb.map((p) => p.toString(16).padStart(2, "0")).join("");
}

function lerpHsv(from, to, t) {
  if (t <= 0) return from;
  if (t >= 1) return to;
  const [h1, s1, v1] = rgbToHsv(from);
  const [h2, s2, v2] = rgbToHsv(to);
  let dh = h2 - h1;
  if (dh > 180) dh -= 360;
  if (dh < -180) dh += 360;
  return hsvToRgb((((h1 + dh * t) % 360) + 360) % 360, s1 + (s2 - s1) * t, v1 + (v2 - v1) * t);
}

/** 0 = best .. 1 = worst colour, as a "#rrggbb" string. */
export function scoreToColor(score) {
  const clamped = Math.min(Math.max(score, 0), 1);
  let upper = STOPS.findIndex(([at]) => at >= clamped);
  if (upper < 0) upper = STOPS.length - 1;
  const lower = Math.max(upper - 1, 0);
  const [lowerAt, lowerHex] = STOPS[lower];
  const [upperAt, upperHex] = STOPS[upper];
  const t = upperAt === lowerAt ? 0 : (clamped - lowerAt) / (upperAt - lowerAt);
  return toHex(lerpHsv(hexToRgb(lowerHex), hexToRgb(upperHex), t));
}

/** Where [score] sits among [among]: 0 the lowest (best), 1 the highest, 0.5 when nothing tells them apart. */
export function relativeScore(score, among) {
  if (among.length === 0) return 0.5;
  const min = Math.min(...among);
  const span = Math.max(...among) - min;
  return span > 0 ? Math.min(Math.max((score - min) / span, 0), 1) : 0.5;
}

export function windowColor(score, among) {
  return score === null ? NEUTRAL_UNKNOWN : scoreToColor(relativeScore(score, among));
}

/**
 * The widget's 12 bars of 2 h, the first one the window in progress. [windows] are the rated ones
 * (see rate()). A slot without a window is a grey stub (hasData false), never a value. No current
 * window means no bars: old data is not drawn as current.
 */
export function buildProfileBars(windows, now) {
  const anchor = currentWindow(windows, now)?.start;
  if (anchor === undefined) return [];
  const slots = Array.from({ length: SLOT_COUNT }, (_, i) => anchor + i * SLOT_MS);
  const byStart = new Map(windows.map((w) => [w.start, w]));
  // Only windows on the strip's own grid compete: the backend also returns overlapping windows.
  const best = bestWindow(windows.filter((w) => w.end > now && !w.isPartial && slots.includes(w.start)));

  const co2s = slots.filter((s) => byStart.has(s)).map((s) => byStart.get(s).co2);
  const min = Math.min(...co2s);
  const span = Math.max(...co2s) - min;
  const scale = colourScale(timelineWindows(windows, now));

  return slots.map((start, index) => {
    const window = byStart.get(start);
    if (window === undefined) {
      return { start, heightFraction: 0.5, color: NEUTRAL_UNKNOWN, isBest: false, isNow: index === 0, hasData: false, window: null };
    }
    const fraction = span > 0 ? (window.co2 - min) / span : 0.5;
    return {
      start,
      heightFraction: Math.min(Math.max(fraction, 0), 1),
      color: windowColor(window.score, scale),
      isBest: best !== undefined && window.start === best.start,
      isNow: index === 0,
      hasData: true,
      window,
    };
  });
}

/** The current window in a word, from its relative score. It rates the moment, not the electricity. */
export function levelWord(score) {
  return score < 0.33 ? "guter Zeitpunkt" : score < 0.66 ? "geht so" : "besser warten";
}

const price = (ct) => ct.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** "Jetzt · guter Zeitpunkt — 142 g CO₂ · 9,8 ct". */
export function headline(current, windows, now) {
  const scale = colourScale(timelineWindows(windows, now));
  const level = current.score !== null ? ` · ${levelWord(relativeScore(current.score, scale))}` : "";
  const cost = current.price !== null ? ` · ${price(current.price)} ct` : "";
  return `Jetzt${level} — ${Math.round(current.co2)} g CO₂${cost}`;
}

function berlinParts(ms) {
  const parts = new Intl.DateTimeFormat("de-DE", { timeZone: ZONE, weekday: "short", hour: "numeric", hourCycle: "h23" })
    .formatToParts(ms);
  const get = (type) => parts.find((p) => p.type === type).value;
  return { day: get("weekday").replace(/\.$/, ""), hour: Number(get("hour")) };
}

/** "Mi 12–14" in German time; the day keeps tomorrow's window from reading as today's. */
export function bestWindowLabel(window) {
  return `${berlinParts(window.start).day} ${berlinParts(window.start).hour}–${berlinParts(window.end).hour}`;
}

/** "14:05" in German time, for the footer's "Aktualisiert". */
export function clockLabel(ms) {
  return new Intl.DateTimeFormat("de-DE", { timeZone: ZONE, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(ms);
}
