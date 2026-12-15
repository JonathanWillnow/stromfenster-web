// The live demo (/demo.html): on load one GET /ranking, the same query as the app's but without a grid
// operator (region=none), and the widget is drawn from it. The slider re-rates the answer in the
// browser, without another request. A second request is only possible after a minute (the retry button
// after an error counts down); a reload is answered from the browser's HTTP cache (the API says
// max-age=300). The rules are in demo-logic.js.
import {
  DEFAULT_PRICE_WEIGHT, MAX_PRICE_WEIGHT, PRICE_WEIGHT_LABELS, PRICE_WEIGHT_SPOKEN,
  bestWindowLabel, buildProfileBars, clockLabel, currentWindow, headline, parseWindows, rate, waitBeforeRequest,
} from "./demo-logic.js";

const TIMEOUT_MS = 70_000; // a cold answer takes up to about a minute (backend/README.md)
const BAR_AREA_REM = 4.5;

const root = document.getElementById("demo");
const apiBase = root.dataset.api;
const query = "hours_ahead=48&window_hours=2&region=none&include_unpriced=true";

const start = root.querySelector(".demo-start");
const button = start.querySelector("button"); // only shown after a failed load
const status = root.querySelector(".demo-status");

let lastRequestAt = null;
let loading = false;
let countdown = null;
let windows = [];
let fetchedAt = 0;
let weight = DEFAULT_PRICE_WEIGHT;
let widget = null;
let slider = null;

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (name.startsWith("aria-")) node.setAttribute(name, value);
    else node[name] = value;
  }
  node.append(...children);
  return node;
}

function say(text, isError = false) {
  status.textContent = text;
  status.classList.toggle("error", isError);
}

function errorText(error) {
  if (error.name === "AbortError") return "Der Server antwortet gerade nicht rechtzeitig. Bitte versuch es gleich noch einmal.";
  if (error.status === 429) return "Gerade sind zu viele Abrufe eingegangen. Bitte versuch es in einer Minute noch einmal.";
  return "Die Daten sind gerade nicht erreichbar. Bitte versuch es später noch einmal.";
}

/** Shows the retry button; it stays disabled, counting down, until the next request is allowed. */
function offerRetry() {
  button.hidden = false;
  clearInterval(countdown);
  const tick = () => {
    const wait = waitBeforeRequest(lastRequestAt, Date.now());
    button.disabled = wait > 0;
    button.textContent = wait > 0 ? `Nochmal versuchen (in ${Math.ceil(wait / 1000)} s)` : "Nochmal versuchen";
    if (wait === 0) clearInterval(countdown);
  };
  tick();
  countdown = setInterval(tick, 1000);
}

async function load() {
  if (loading || waitBeforeRequest(lastRequestAt, Date.now()) > 0) return;
  loading = true;
  lastRequestAt = Date.now();
  button.hidden = true;
  say("Lade die aktuellen Werte … Das kann beim ersten Abruf am Tag bis zu einer Minute dauern.");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`${apiBase}/ranking?${query}`, { signal: controller.signal });
    if (!response.ok) throw Object.assign(new Error("http"), { status: response.status });
    windows = parseWindows(await response.json());
    fetchedAt = Date.now();
    if (!currentWindow(windows, fetchedAt)) throw new Error("no current window");
  } catch (error) {
    offerRetry();
    say(errorText(error), true);
    return;
  } finally {
    clearTimeout(timer);
    loading = false;
  }
  start.remove();
  say("");
  build();
  render();
}

/** The widget and the slider, built once; render() fills them. */
function build() {
  widget = {
    card: el("div", { className: "widget" }),
    headline: el("p", { className: "widget-headline" }),
    best: el("p", { className: "widget-best" }),
    bars: el("div", { className: "widget-bars", "aria-hidden": "true" }),
    marks: el("div", { className: "widget-marks", "aria-hidden": "true" }),
    summary: el("p", { className: "sr-only", "aria-live": "polite" }),
  };
  const ticks = el("div", { className: "widget-ticks", "aria-hidden": "true" },
    el("span", {}, "jetzt"), el("span", {}, "+12 h"), el("span", {}, "+24 h"));
  const foot = el("p", { className: "widget-foot" }, `Beispiel · Aktualisiert ${clockLabel(fetchedAt)} · Energy-Charts`);
  widget.card.append(widget.headline, widget.best, widget.bars, widget.marks, ticks, foot);

  slider = {
    input: el("input", { type: "range", id: "demo-weight", min: 0, max: MAX_PRICE_WEIGHT, step: 1, value: weight }),
    label: el("output", { htmlFor: "demo-weight" }),
  };
  slider.input.addEventListener("input", () => {
    weight = Number(slider.input.value);
    render();
  });
  const box = el("div", { className: "slider" },
    el("div", { className: "slider-head" }, el("label", { htmlFor: "demo-weight" }, "Was zählt für dich?"), slider.label),
    el("div", { className: "slider-track" },
      el("div", { className: "slider-dots", "aria-hidden": "true" }, ...[0, 1, 2, 3, 4].map(() => el("i"))),
      slider.input),
    el("div", { className: "slider-ends", "aria-hidden": "true" }, el("span", {}, "🍃 CO₂"), el("span", {}, "€ Preis")));
  root.append(widget.card, widget.summary, box);
}

function render() {
  const now = Date.now();
  const rated = rate(windows, weight);
  const current = currentWindow(rated, now);
  const bars = buildProfileBars(rated, now);
  if (!current || bars.length === 0) {
    say("Die geladenen Daten sind nicht mehr aktuell. Bitte lade die Seite neu.", true);
    return;
  }
  const best = bars.find((bar) => bar.isBest)?.window;

  widget.headline.textContent = headline(current, rated, now);
  widget.best.textContent = best ? `Bestes Fenster ${bestWindowLabel(best)}` : "";
  widget.bars.replaceChildren(...bars.map((bar) => {
    const height = bar.hasData ? (BAR_AREA_REM - 0.4) * (0.5 + 0.5 * bar.heightFraction) : 0.25;
    return el("div", {}, el("i", { style: `height:${height}rem;background:${bar.color}`, title: barTitle(bar) }));
  }));
  widget.marks.replaceChildren(...bars.map((bar) => el("span", {}, bar.isBest ? "▲" : "")));
  slider.label.textContent = PRICE_WEIGHT_LABELS[weight];
  slider.input.setAttribute("aria-valuetext", PRICE_WEIGHT_SPOKEN[weight]);
  widget.summary.textContent = `${widget.headline.textContent}. ${widget.best.textContent}. ${PRICE_WEIGHT_SPOKEN[weight]}.`;
}

function barTitle(bar) {
  if (!bar.hasData) return "Für dieses Fenster liegen noch keine Daten vor";
  const { window } = bar;
  const price = window.price === null ? "Preis ab ca. 13 Uhr" : `${window.price.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} ct`;
  return `${bestWindowLabel(window)} Uhr · ${Math.round(window.co2)} g CO₂ · ${price}`;
}

button.addEventListener("click", load);
load(); // without JavaScript the page only shows the screenshot
