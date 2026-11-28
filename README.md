# PriceLedger Apex — Black Friday Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/ayangg88/black-friday-deal-finder-01-v5a/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A dense, trading-terminal-style ledger of real Black Friday and Cyber Monday deals: 91 verified listings across 8 stores, each with sale price, usual price, discount, dollars saved, an honest verdict, a check time, and a link to the store. Search, filter by category, store and minimum discount, sort by best discount, biggest saving, lowest price or new lows first — and compare the same product across stores in the Store Showdowns view.

## How to run it

```sh
node serve.ts
```

Then open http://localhost:8080. It is a static site — no build step, no framework, no network requests, no images.

## How the deals were checked

Every price was read from live store listings and Black Friday roundups on 28 Nov 2026 (times in WIB, shown on each card and detail page). “Usual price” is the price the product actually sold at before Black Friday. The verdict is honest on purpose: NEW LOW means the lowest price seen anywhere this season, STRONG is a deep genuine cut, GOOD is a real but modest saving, WAIT means barely a cut — hold for Cyber Monday — and FAKE SALE means the “was” price was inflated. One FAKE SALE is in the board on purpose, so the verdicts can be trusted. Prices move fast, so every detail page says to re-check the store before buying.

Entry on make.fun: https://make.fun/?ref=ye9vf8mj
