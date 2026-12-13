# CLAUDE.md

## What this repo is

The public website for **Stromfenster**, an app that says when in the next 24 hours it is best to run
flexible household loads, ranked by CO₂ intensity, §14a grid-fee tier and day-ahead price. It is built
for Android first and an iPhone version is planned: don't describe the product as an "Android app".

Content only: a static Jekyll site, published by GitHub Pages at the root of `https://stromfenster.app`
(file `CNAME`, `baseurl: ""`). The app links `/`, `/datenschutz.html` and `/impressum.html`, so those
paths must never move.

**Everything committed here is public.** No planning documents, open decisions or internal notes.

## Rules

- No accounts, no analytics or tracking scripts, no content loaded from other servers.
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
- Data from Energy-Charts (CC BY 4.0), the Bundesnetzagentur's SMARD (the price data, CC BY 4.0) and
  ENTSO-E carries its attribution wherever it is shown.

## Conventions

Content in German; code, identifiers and comments in English. The start page says "du", like the app;
the legal pages say "Sie".
