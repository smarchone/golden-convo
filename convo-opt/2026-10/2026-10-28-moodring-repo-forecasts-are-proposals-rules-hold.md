---
schema: 1
id: 2026-10-28-moodring-repo-forecasts-are-proposals-rules-hold
title: "MoodRing repo: forecasts are proposals, rules hold authority — learned without trading background"
kind: distilled
derived_from: convo/2026-10/2026-10-28-moodring-repo-forecasts-are-proposals-rules-hold.md
captured: "2026-12-04T07:09:12Z"
model: claude-opus-5-5
labels: [private]
source_sha256: 3246acc65d5f7defdac21c78f862960e71994cbfffe7e905f712550e445a71be
---

### 1 · **user:**

explain the repo

this repo

[t1, t3]

### 2 · **assistant:**

MoodRing is a local, virtual-money stock-trading simulator. **A forecast is a proposal, not an order:** anyone can propose a trade, but only fixed rules can say yes, and they only ever say "no" or "less."

- **The caller supplies the forecast; `DecisionEngine` decides.** Publishing a signal and trading it are separate steps.
- **The smallest cap wins.** On a fresh $10k account the engine allows $10,000, but the policy's default 2% of equity caps it at **$200**.
- **A forecast that doesn't cover round-trip costs gets no trade.** With `mu=0.002`, net edge is 0.002 − 0.003 ≤ 0, so the verdict is `PASS / NEGATIVE_EXPECTED_NET_EDGE`, stored with its reason.
- **Time is validated.** Lookahead forecasts get a 400; stale quotes block new entries with a 503 rather than a placeholder price.
- **Writes are safe to retry.** The same idempotency key returns the original trade; reusing it with a different body is a 409.
- **Research is quarantined.** The transformer, regime detector and sentiment pipelines aren't imported by the trading path. You could delete `src/models/` and the API would still work.

The key flip: usual trading code reads the model's output and buys (`if prob_up > 0.6: buy(...)`), so the model holds authority. Here the prediction is an **untrusted claim with a timestamp**, and authority lives in deterministic code that can only subtract. "The model is wrong", "the price is late" and "the request arrived twice" all reduce to one issue: the ledger accepting claims it can't verify.

What it isn't: an ML trading bot, a realistic broker (fills are quote plus fixed basis points, no liquidity or partial fills), or a judge of whether your forecast is any good. It makes a bad forecast safe and visible, not profitable. The bill: it's conservative and sits out outages.

[t2, t4]

### 3 · **user:**

what is publish_signal... i have no domain understanding of trading

[t5]

### 4 · **assistant:**

| Word | Plain meaning |
|---|---|
| **Scenario** | A practice account with fake money, e.g. $10,000 |
| **Ticker** | A stock's short name, like `AAPL` |
| **Quote** | The current price, with the time it was observed |
| **Prediction** | A guess: "probably goes up, by about 2%, and here's how sure I am" |
| **Signal** | A prediction that's been submitted, checked and saved with a verdict |
| **Position / trade** | Shares you actually hold after buying |

`publish_signal` is the **"here's my guess, what do you think?"** step. No money moves. Like a student pilot asking to take off: the instructor checks the weather and fuel and writes *approved* or *not approved, because of the crosswind* in the logbook, but the plane hasn't moved.

It cleans up the ticker, checks the scenario is yours, looks up the price, then judges the guess: is it from the future or based on later data (reject)? too old (expired)? still positive after ~0.3% round-trip fees (else **PASS**)? confident enough? If it passes, the verdict is **BUY** with a suggested amount and a stop-loss. Everything is saved, **even a PASS**, so you can see later why you were told no.

```
publish_signal  →  "Is this guess sensible?"   saves a verdict, no money moves
execute_trade   →  "OK, actually buy it."      checks again with a fresh price,
                                               applies account limits, spends fake cash
```

[t6]

### 5 · **user:**

publish signal is for learning, execute_trade also does the same checks followed by trade execution

[t7]

### 6 · **assistant:**

Partly right. Two corrections.

**`publish_signal` isn't optional.** `execute_trade` doesn't take a prediction, only a `signal_id`. Its main job is to lock in the guess, so the trade step works from a fixed, dated claim rather than whatever the caller sends at buy time.

**`execute_trade` does more than repeat the checks.** It reruns the guess check with a fresh price, then adds checks publish never makes:

| Check | Publish | Execute |
|---|---|---|
| Future guess, expired, fees too high, low confidence | ✅ | ✅ (new price) |
| Price fresh enough (≤ 15 min)? | ❌ | ✅ |
| Price older than one already recorded? | ❌ | ✅ |
| Already own this stock? Signal already used? | ❌ | ✅ |
| Account limits (2% per trade, keep 10% cash, pause after a 20% loss) and cash | ❌ | ✅ |
| Retry with the same key? | ❌ | ✅ |

`publish_signal` checks whether the **guess** is sensible. `execute_trade` checks whether **this account can act on it right now**, then buys.

[t8]

### 7 · **user:**

so what does close_trade do

[t9]

### 8 · **assistant:**

It **sells the whole position** back into fake cash, the opposite of `execute_trade`.

It needs an idempotency key (so shares can't be sold twice), checks the trade is yours and still open, then gets a price that must be fresh, for the right stock, and not older than the last one recorded. If not, 503 and nothing is sold: it won't sell at a price it can't trust, even when you're trying to get out.

| | Price | You pay / get |
|---|---|---|
| Buy | quote $100 → you pay $100.05 | **$200.00** including fee |
| Sell | quote $102 → you get $101.95 | **$203.39** after fee |
| Result | stock up 2% | **+$3.39 (1.7%)** |

The missing 0.3% is slippage and fees both ways, the round-trip cost `publish_signal` checks for.

You can close manually, or the price checker closes automatically at the stop-loss or take-profit set at buy time. No partial sells, and no decision engine or account limits run here: **only buying is gated, because buying adds risk and selling removes it.**

[t10]

### 9 · **user:**

what do you mean by price orlder than recrded;  Lookahead and stale data are refused

[t11]

### 10 · **assistant:**

Three separate timing checks. Every price and guess carries a timestamp, and each check asks a different question of it.

**Stale: is this price too old to use now?**
```
09:00 price $100 ──── 20 min ────► 09:20 you buy   limit 15 min → refused (503)
```
The stock might be at $97 now. Filling at $100 would record a trade that couldn't have happened.

**Out of order: is it older than one already used?**
```
         10:05 price $102 ── already recorded
10:00 price $100 ── arrives late
```
Neither is stale, but accepting the 10:00 price would move the account backwards in time, and your fill would depend on which response happened to arrive last. The clock only moves forward.

**Lookahead: did the guess use information from after it was made?**
```
OK:       data 09:55  →  guess 10:00
Refused:  guess 10:00  →  data 10:30
```
This usually happens by accident in research code: a model predicting Monday uses a price published Monday evening because it sits in the same table. It looks brilliant because it's reading tomorrow's newspaper. Refused at `publish_signal` with a 400.

**What they share:** the app never pretends to know something it couldn't have known at that moment. When it can't be sure, it refuses rather than guesses.

[t12]

<!-- golden:questions -->
## Think on it

MoodRing is a local stock-trading simulator with fake money, where a forecast can only propose a trade and fixed rules decide. This conversation explains it to someone new to trading.

- Why treat a model's forecast as a suggestion that fixed rules can only reject or shrink? [t1–t4]
- Why does a fresh $10,000 practice account get capped at a $200 trade? [t2, t4]
- Why check whether a guess makes sense before any money moves? [t5–t6]
- After a guess passes, why check a fresh price and account limits again before buying? [t7–t8]
- Why are buys checked by the rules but sells are not? [t9–t10]
- What's the difference between a stale price, a late price and a guess that saw the future? [t11–t12]
