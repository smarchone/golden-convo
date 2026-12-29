---
schema: 1
id: 2026-08-27-twitch-viewer-count-heartbeat-aggregation
title: Twitch viewer counts are sampled heartbeat aggregates, not exact counts
kind: blog
topic: System Design
derived_from: convo/2026-08/2026-08-27-twitch-viewer-count-heartbeat-aggregation.md
captured: "2026-12-04T07:10:00Z"
source_sha256: 1c16bb5dbeb18d2ae7123f61fead416f7d6eb61cc3277c0e91c137e9d8824986
---

# A live viewer count is a cheap estimate; exact numbers live in a separate batch system

**Questions**
- How is the viewer count shown in a system like Twitch?
- Why not just count open connections?
- How do you count distinct viewers across regions cheaply?
- Is the public count the same number creators get paid on?

**Pitch:** "Nobody counts viewers exactly: client heartbeats, aggregated and cached, give a sampled estimate." Twitch splits the fast fuzzy public number from the slow exact billing number on purpose.

**Context:** Twitch shows a live viewer count on every stream. This conversation explains how that number is made for millions of viewers, and why it's an estimate.

## Exec summary
- **CEO:** The public count only needs to feel live; money (creator payouts) runs on a separate exact-ish batch number.
- **Architect:** Client heartbeats → regional HyperLogLog sketches per channel → lossless merge → hot KV cache pushed over the chat websocket; raw heartbeats also flow Kafka → warehouse for billing.

## Concepts
- **Heartbeat:** a ping from each playing client every ~30-60s with `(channel_id, session_id, timestamp)`.
- **HyperLogLog (HLL):** a sketch that estimates distinct counts in ~KB with ~1-2% error and merges losslessly.
- **Concurrent viewer:** a distinct session seen in the last ~90s (about two missed heartbeats of grace).
- **Two-tier count:** a realtime approximate number for the UI and a batch exact-ish number for creator billing.

## Explain it to a senior engineer
Connections are the wrong unit: CDN edges are stateless and one viewer opens many segment requests. So
clients heartbeat to regional collectors, which keep a per-channel HLL over a sliding window; sketches
union across regions into a global count, written to a hot KV every 10-60s and fanned out over the chat
pubsub, so one computation serves millions of readers. The cost is fuzziness: ~1-2% HLL error, up to a
minute of lag, bots filtered later. Correctness comes from a separate batch job over the raw heartbeat
log hours later.

## Aha
- Twitch's realtime count and its creator-billing count are separate systems on purpose: realtime buys speed with fuzziness, correctness comes later in batch.

## Learnings
- Twitch counts heartbeats, not connections: stateless CDN edges and many segment requests per viewer make connections useless.
- HyperLogLog sketches count distinct sessions in ~KB per channel and merge losslessly across regions.
- A Twitch "concurrent viewer" is a session seen in a ~90s sliding window; one computation is cached and read by millions.
- A viewer who closes the tab keeps counting until their session ages out of the window.
