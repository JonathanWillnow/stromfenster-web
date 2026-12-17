# CLAUDE.md

## What this repo is

The public website for **Stromfenster**, an app that says when today or tomorrow it is best to run
flexible household loads, ranked by CO₂ intensity, §14a grid-fee tier and day-ahead price. It is built
for Android first and an iPhone version is planned: don't describe the product as an "Android app".

Content only (plus the demo's script, see below): a static Jekyll site, published by GitHub Pages at the root of `https://stromfenster.app`
(file `CNAME`, `baseurl: ""`). The app links `/`, `/datenschutz.html` and `/impressum.html`, so those
paths must never move.

**Everything committed here is public.** No planning documents, open decisions or internal notes.

## Rules

- No accounts, no analytics or tracking scripts, no content loaded from other servers. One exception:
  `/demo.html` reads our own API (`api_url` in `_config.yml`) when the page opens (the visitor chose
  it by following the Demo link), and only that page's content security policy allows it.
  Datenschutzerklärung section 4 says so; keep them in step.
- No leaderboards or social comparison.
- Don't overclaim: grid fees exist for a handful of registered grid operators plus the user's own
  tariff, not nationally; no "self-hostable" claim; don't imply the app is released if it isn't.
- The Impressum (§ 5 DDG) and the Datenschutzerklärung (Art. 13 GDPR) are legal requirements. One
  Datenschutzerklärung covers the app, the API server and this website; Google Play links to it. When
  the data flows, the server's logging or retention, or a provider changes, update it in the same
  change, and its `stand` date with it.
- Operator details live once, in `_data/betreiber.yml`.
- For truncated IP addresses say "gekürzt", never "anonymisiert", and never claim that nothing personal
  is stored server-side.
- Data from Energy-Charts (CC BY 4.0), the Bundesnetzagentur's SMARD (the price data and the fallback mix, CC BY 4.0) and
  ENTSO-E carries its attribution wherever it is shown.

## The demo page

`/demo.html` redraws the Android widget with live data: `assets/demo-logic.js` is a hand copy of the
app's rating and bar logic (the Kotlin files it mirrors are listed at its top; a change there has to be
made here), `assets/demo.js` draws it. `node --test` checks it against a real `/ranking` answer
(`test/`); CI runs that. A visitor causes one `/ranking` request per page load, a retry only after a minute
(`REQUEST_COOLDOWN_MS`), and a reload is served from the browser cache (the API says `max-age=300`); keep
it that way, the server is one small VPS shared with the app. It fixes a dynamic tariff and no grid operator (`region=none`), so there is no grid fee. Without
Ruby, preview a page with any Liquid renderer; CI's Jekyll build is the one that counts.

## Conventions

Content in German; code, identifiers and comments in English. The start page says "du", like the app;
the legal pages say "Sie".
