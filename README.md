# Stromfenster — website

Static site for Stromfenster, served by GitHub Pages at `https://stromfenster.app` (file `CNAME`).
Content only: no backend and no app code.

Four pages: Start, Demo, Datenschutzerklärung and Impressum. The operator details for the last two are in
`_data/betreiber.yml`.

The Demo page (`demo.md`, `assets/demo*.js`) draws the widget from the live API when it opens. Its rating
logic is tested with `node --test` (no dependencies, Node 20 or newer).

Licences: code under Apache-2.0 (`LICENSE`), content under CC BY 4.0 (`LICENSE-CONTENT`). The Figtree
font in `assets/fonts/` is under the SIL Open Font License 1.1 (`assets/fonts/OFL-Figtree.txt`).
