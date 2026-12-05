---
schema: 1
id: 2026-08-27-twitch-viewer-count-heartbeat-aggregation
title: Twitch viewer counts are sampled heartbeat aggregates, not exact counts
kind: distilled
derived_from: convo/2026-08/2026-08-27-twitch-viewer-count-heartbeat-aggregation.md
captured: "2026-12-04T07:10:00Z"
model: claude-opus-5-5
source_sha256: 1c16bb5dbeb18d2ae7123f61fead416f7d6eb61cc3277c0e91c137e9d8824986
---

### 1 · **user:**

how is viwer count shown in a sytem like twitch

[t1]

### 2 · **assistant:**

Nobody counts exactly. It's a sampled, aggregated, cached estimate.

1. **Heartbeats, not connections.** Each playing client pings a telemetry endpoint every ~30–60s with `(channel_id, session_id, timestamp)`. CDN edges are stateless and a viewer opens many segment requests, so connections are useless.
2. **Edge aggregation.** Regional collectors keep a per-channel HyperLogLog sketch of distinct session_ids: ~KB per channel, even at 500k viewers.
3. **Sliding window.** A concurrent viewer is a distinct session seen in the last ~90s. Sessions that stop pinging age out.
4. **Merge.** HLL sketches merge losslessly, so a central roll-up unions all regions into the global number.
5. **Publish and cache.** The result goes to a hot KV store every 10–60s and is pushed over the chat websocket or polled. One computation, millions of readers.

It's fuzzy by design: HLL has ~1–2% error, the window lags up to a minute, and bots are filtered after the fact.

**The two-tier trick:** the public count is cheap and approximate; the creator dashboard runs a separate batch job over the raw heartbeat log (Kafka → warehouse) hours later for billable, exact-ish numbers. Realtime and correctness are separate systems on purpose.

[t2]

<!-- golden:questions -->
## Think on it

Twitch shows a live viewer count on every stream. This conversation explains how that number is made for millions of viewers, and why it's an estimate.

- Why doesn't Twitch count viewers by their open connections? [t2]
- How can a player pinging every 30 seconds stand in for one viewer? [t2]
- How does a HyperLogLog sketch count 500,000 distinct viewers in a few kilobytes? [t2]
- Why does a viewer who closed the tab keep counting for about 90 seconds? [t2]
- Why is the public count fuzzy, while the creator's billing numbers are exact? [t2]
