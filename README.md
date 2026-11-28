# Checked Deals — Real Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/leekun-poko/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/leekun-poko/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

![The Checked Deals board](screenshots/1-board.jpg)

**Checked Deals** is a static Black Friday deal finder. Its one idea: a deal only earns a place on the board when it was found and checked in a named source — and every card has to prove it, with the product, its store, a link to the product at that store, the sale price, the usual price, the percentage and dollars off, when the price was checked, and where the price was read.

## What it does

- **39 real deals** across TVs, Audio, Laptops, Phones, Gaming, Smart Home, Home & Kitchen and Fashion, from Amazon, Walmart, Best Buy, Target, Newegg and Kate Spade Outlet, checked on 28 November 2026 during the Black Friday–Cyber Monday window (27–30 Nov 2026). Most cards link to the store's own product page, re-checked that evening; where a Friday roundup price had already moved (the 98-inch Hisense), the card shows the store's current price and says so.
- **An honest verdict on every card** — REAL DEAL — new low, STRONG PRICE, FAIR SALE, or THIN CUT — check first — computed only from the numbers on the card itself, so any shopper can re-do the maths. Thin deals (the Switch 2 bundle at about 9% off, the MacBook Neo at about 14%) stay on the board with thin verdicts: a finder that only shows bargains is advertising, not checking.
- **Working tools**: text search, filters by category, store and discount (30%+, 50%+, 60%+), and five sorts — best deal first (a score of percentage off, dollars saved and evidence), biggest % off, biggest $ saved, and price both ways.
- **Cross-store comparison**: a deal page shows the same product at the other stores that carry it — AirPods Pro 3 is listed at Walmart, Amazon and Target, a dollar apart.
- **A strongest-deal banner and a stats strip** on the board, per-category icons and colours drawn in code, and a phone layout that keeps the deals on the first screen.
- **Sold-out policy**: cards stay, with their check time, until the sale window closes; live stock is the store link's job. Nothing is backdated and nothing is carried over from before the sale opened.

## Run it

No build step, no network request: the site is plain files under `app/` and every file it loads lives there too.

```sh
node serve.ts   # then open http://localhost:8080
# hand it in / build the dossier:
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# retake the screenshots (needs a headless Chromium):
CHROME_BIN=<path to chromium> node make-shots.mjs
```

## How it is put together

| File | Job |
| --- | --- |
| `app/data.js` | The deals themselves: product, store, link, both prices, check time, source, note |
| `app/verdict.js` | The verdict, the percentage and the deal score — maths only from the card's own numbers |
| `app/filters.js` | Search, the category / store / discount filters and the five sorts |
| `app/views.js` | The board, the cards, the category icons (inline SVG) and the deal pages |
| `app/main.js` | Hash routing (`#/` and `#/deal/<id>`) and wiring the controls |
| `app/style.css` | The design: ink navy, warm paper, red prices, one accent colour per category |
| `main.ts` | Hands the site in: copies `app/` and `screenshots/` out and writes the dossier |
| `serve.ts` | A tiny local static server for `app/` |
| `make-shots.mjs` | Retakes the four screenshots as real renders of the site |

First load is seven small files, about 12 KB gzipped in total — no framework, no fonts, no images fetched.

## Where the prices were read

First found in named roundups — The Shortcut · Benzinga via TradingView · PC Guide · Yahoo Shopping · PhoneArena · Bob Vila · DealNews — then re-checked on the evening of 28 Nov 2026, most of them on the store's own product page, which is where each card links. Each deal on the site names its own source and check time; prices can change or sell out, so the store link is the live confirmation.

---

<sub>Entered on [make.fun](https://make.fun/?ref=qp6hze5p&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
