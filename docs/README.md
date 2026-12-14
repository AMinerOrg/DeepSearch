# Project page — What Makes a Good Deep Search? (KDD 2027)

Static site (no build step). Bulma + Font Awesome + KaTeX are loaded from jsDelivr.

```
index.html              page content
static/css/index.css    styles
static/js/index.js      leaderboard data/sorting, human-alignment chart, BibTeX copy
static/images/          figures (PNG, rendered at 300–600 dpi from the camera-ready PDFs)
.nojekyll               lets GitHub Pages serve the folder as-is
```

Deploy target: https://jacko-chen.github.io/deepsearch/

Because `Jacko-chen/deepsearch` is the code repository, the site is published from its
`docs/` folder:

1. Copy the contents of this folder (including `.nojekyll` and `static/`) into
   `docs/` at the root of `Jacko-chen/deepsearch`, then commit and push to `main`.
2. In the repository: Settings → Pages → Source "Deploy from a branch" → branch `main`,
   folder `/docs`.
3. The site appears at https://jacko-chen.github.io/deepsearch/ (first build takes 1–2 min).
4. Later edits are made in `docs/`; every push rebuilds the page.

All paths in the page are relative, so it also works unchanged at any other base URL.

Leaderboard numbers live in `LB_MAIN` in `static/js/index.js` (best/second marks are computed).
