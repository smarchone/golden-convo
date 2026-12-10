---
schema: 1
id: 2026-10-28-repo-report-panel-on-moodring-adhd-friendly-rewr
title: Repo report panel on MoodRing, ADHD-friendly rewrite, and USP check against paper-trading apps
kind: distilled
derived_from: convo/2026-10/2026-10-28-repo-report-panel-on-moodring-adhd-friendly-rewr.md
captured: "2026-12-04T07:09:12Z"
model: claude-opus-5-5
labels: [private]
source_sha256: 985c77aa613fccda37a5b67722cdbfd9cf711f4fb1622f7d4bbee586eff99207
---

### 1 · **user:**

this repo

i have adhd

[t1, t3]

### 2 · **assistant:**

**Bottom line:** MoodRing is a practice stock-trading app with fake money. It's carefully built, but there's nothing yet for a beginner to click on.

**CEO**
- **Strength:** it's honest. A deterministic rules engine decides every trade, AI can't override it, and stale prices can't be traded on. Every claim in the docs is labelled implemented, planned or excluded.
- **Blocker:** there's no free stock feed it's allowed to redistribute (Alpha Vantage's free tier is 25 requests a day for 100 tickers), so it runs on synthetic prices.
- **Risk:** the last ~10 PRs went into SEC, PostgreSQL and capacity plumbing, not into what a learner sees.

**Product**
- **Works now:** independent practice scenarios, buying and selling with costs, risk limits and sizing, replaying past prices, comparing scenarios.
- **Not yet:** a dashboard, automatic predictions, the news-mood feature the name promises, public hosting.

**PM**
- **Best idea:** it explains why a trade was refused. Replay gives every signal a final status (`traded`, `expired`, `rejected`, `never_eligible`), so learners see why ideas didn't trade, not just P&L.
- **Gap:** to use it you set up Python and paste a token into Swagger. Too hard for a beginner.

**Architect**
- One rules engine has the final say on every trade.
- Two separate databases: a ledger for trades, PostgreSQL for research.
- **Hard parts:** using only data available at the time, the legal right to store and replay market data, and multi-user login.

**Suggested next move** (a suggestion, not something the repo says): build a simple beginner screen before adding more data.

[t2, t4]

### 3 · **user:**

how is this local-first when there is api

[t5]

### 4 · **assistant:**

Having an API doesn't mean it runs in the cloud.

- **The API runs on your own computer,** at `127.0.0.1:8000`, which only your machine can reach.
- **Your data stays local,** in a SQLite file, with no account and no remote server.
- **It works offline,** on synthetic prices by default.
- **It isn't on the web.** The README: "Keep the server local; public hosting is not supported yet."

The API is just how you talk to the app. Local-first is about where it lives. Fair criticism, though: local still means setting up Python and pasting a token, so it isn't easy.

[t6]

### 5 · **user:**

validate this project idea against current ecosystem. i want to see the USP of this as a product or value

[t7]

### 6 · **assistant:**

Not much is unique yet, but one strong angle exists.

| Type | Examples | They already do |
|---|---|---|
| Broker practice modes | Webull, Thinkorswim, TradingView, eToro | Free, polished, real prices |
| AI learning apps | Finademy, TradeScan AI, Finelo | Lessons, an AI coach, trade reviews |
| Open-source, local | TradingCLI, Open Paper Trading MCP, QuantDinger | Fake-money trading, backtesting, local SQLite |

MoodRing loses on real prices and polish (brokers), on running locally (others already do), and on AI coaching (its AI isn't connected yet).

**The real USP:** *a practice coach that tells you exactly why your trade was refused, and AI can't overrule it.* Fixed rules check cash, size, losses and stale prices and explain each refusal; you see what costs did to your result. None of the apps found clearly teach risk this way: their AI explains charts, not why the rules said no. With regulators warning about misleading AI investing products, "AI explains but never decides" may matter more now (an inference).

**Verdict:** the value is real, the product isn't there yet. Build one screen showing the refusal explanation and test it with 5 beginners.

Caveat: most sources were affiliate reviews or app-store listings.

[t8]

<!-- golden:questions -->
## Think on it

MoodRing is a practice stock-trading app with fake money. This conversation reviews the repo as a product and looks for what makes it stand out.

- Why does a carefully built trading app fail beginners when there's nothing to click? [t1–t4]
- Why is a rules engine that AI can't overrule MoodRing's best feature? [t2, t4]
- Does an app with an API run in the cloud, or can it stay on your laptop? [t5–t6]
- Against free broker practice apps, why is "explains why your trade was refused" the unique part? [t7–t8]
- Why test one screen with 5 beginners before building anything more? [t8]
