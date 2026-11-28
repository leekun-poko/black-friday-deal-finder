# Checked Deals — Real Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/leekun-poko/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/leekun-poko/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**Checked Deals** is a static Black Friday deal finder with 35 real Black Friday and Cyber Monday 2026 deals, each found and checked in a named deals roundup on 28 November 2026. Every card shows the product, its store, a link to the product at that store, the sale price, the usual price, the percentage and dollars off, when the price was checked, where the price was read, and an honest verdict — REAL DEAL, STRONG PRICE, FAIR SALE, or THIN CUT — computed only from the numbers on the card. Search works, and filters by category, store and discount (30%+, 50%+, 60%+) work, with five sorts including best-deal-first and biggest saving. A deal page compares the same product across stores (AirPods Pro 3 is listed at Walmart, Amazon and Target). Thin deals like the Switch 2 bundle (about 9% off) stay on the board with thin verdicts, because a finder that only shows bargains is advertising, not checking. Static files only, no network request, desktop and phone layouts.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
# hand it in / build the dossier:
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Sources for the prices (all read on 2026-11-28): The Shortcut's Black Friday deals 2026 roundup (prices checked Friday afternoon), Benzinga's Black Friday tech deals report of 27 Nov 2026 via TradingView, PC Guide's live Black Friday deals page (prices correct 27 Nov 2026), and Yahoo Shopping's Black Friday roundup as summarised on 22–23 Nov 2026. Each deal on the site names its own source and check time.

---

<sub>Entered on [make.fun](https://make.fun/?ref=qp6hze5p&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
