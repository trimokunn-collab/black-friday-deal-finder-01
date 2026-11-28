# Bargain Beacon — Black Friday 2026 deals, checked

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/trimokunn-collab/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/trimokunn-collab/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal finder for Black Friday 2026: twenty real deals, each checked on
28 November 2026 at its store or in a deals roundup that names the store, with
search and filters by category, store and discount, sorting, and an honest verdict
on every deal — new low, great price, good deal, or modest cut — with the evidence
for it.

## How it is built

- `app/index.html` — the page shell: header, search, filters, deal grid.
- `app/style.css` — all styling, system fonts only, no network loads.
- `app/deals.js` — the twenty deals: product, store, sale and usual prices, store
  link, where the price was read, verdict and evidence. Discounts are computed
  from the two prices, never typed in.
- `app/app.js` — renders the deals and wires up search, category chips, store and
  discount filters, and sorting.
- `main.ts` — the entrypoint: copies `app/` and `screenshots/` to the output path
  the grader reads (`MAKEFUN_OUTPUT_DIR`, default `/output`) and writes
  `/output/dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.
- `vendor/makefun-frontend.ts` — make.fun's dossier library, copied from the kit
  unchanged.

## The deals

20 deals across 10 categories (Audio, TVs, Laptops, Gaming, Phones, Smart Home,
Home & Kitchen, Wearables, E-Readers) from Amazon, Best Buy, Walmart and Target.
Total savings across the twenty: $5,816. Biggest cut: 68% off the Hisense 98-inch
QD5 TV at Best Buy. Two all-time lows: AirPods Pro 3 at $149 and Apple Watch
Series 12 at $299.

Every price was read on 28 November 2026. Three Best Buy prices were read on the
store's own product pages (Hisense QD5, LG C6 OLED, Sony WH-1000XM5); the Target
MacBook Neo price was read on Target's own search page; the rest come from deals
roundups that name the store (The Shortcut, iClarified, Popular Science), each
named on its card.

## Entry

- Competition: [black-friday-deal-finder-01](https://make.fun/c/black-friday-deal-finder-01)
- Prize: $250 shared by the 20 best entries ($50 / $35 / $25 / $10 / $7)
- Entries close: Sunday 29 November 2026, 07:42 WIB
- Result: Monday 14 December 2026

License: MIT (see `LICENSE`).
