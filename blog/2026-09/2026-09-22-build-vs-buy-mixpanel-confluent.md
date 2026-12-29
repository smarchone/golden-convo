---
schema: 1
id: 2026-09-22-build-vs-buy-mixpanel-confluent
title: "Build vs buy: buy Mixpanel; buy managed Kafka but unbundle Confluent"
kind: blog
topic: Product Strategy
derived_from: convo/2026-09/2026-09-22-build-vs-buy-mixpanel-confluent.md
captured: "2026-12-04T07:10:00Z"
source_sha256: b6194498b8e247794e57c709703078618b7450a51231646205e966cc9f7d5370
---

# Engineer time, not subscription price, decides build vs buy; own the data path to keep the exit

**Questions**
- Should we buy Mixpanel or build our own product analytics?
- Should we buy Confluent, run Kafka ourselves, or use another managed Kafka?
- What is the real risk of buying?
- How do we keep the exit open after buying?
- When does building win?

**Pitch:** Building Mixpanel or running Kafka yourself saves a subscription but costs an engineer forever; buy Mixpanel, buy managed Kafka (MSK), and keep your exit by owning the raw events and the client wrappers.

**Context:** Two build-or-buy calls for a 60-person company: product analytics (Mixpanel) and event streaming (Kafka). Both come down to engineer time, not subscription price.

**Caveat:** The costs use assumed baselines for a 60-person company.

## Exec summary
- **CEO:** "Spending $110k of engineer time to save $11k is the trap"; for Confluent you pay for three products and use one.
- **PM:** A ~60-person company with 100M events/month and ~15 services, no infra team: buy both, and spend engineering time on event taxonomy instead.
- **Architect:** Wrap the vendor SDK/client, land raw events in your own storage first, keep schemas in git; the vendor becomes a downstream subscriber.

## Concepts
- **Subscriber, not source of truth:** Mixpanel receives events downstream of your own storage, so history stays yours.
- **Identity resolution:** stitching anonymous and logged-in users; done wrong, it quietly corrupts retention numbers.
- **Confluent bundle:** managed Kafka + Schema Registry + 120+ connectors + ksqlDB/Flink.
- **AWS MSK:** Amazon's managed Kafka, ~$60k/yr against Confluent Cloud's ~$180k at ~50 TB/month.
- **Flip conditions:** reselling the capability, air-gapped/on-prem, sub-5ms p99, or spend past a threshold (~$150k/yr Mixpanel, ~$300k/yr Kafka).

## Explain it to a senior engineer
The lock-in isn't the API, it's the data: put an owned event pipeline (own `track()`, raw events to your
storage) in front of the vendor, and Mixpanel becomes a replaceable sink. For Kafka, wrap the client so no
service code touches raw Kafka, treat the schema registry as a deployment target with schemas in git, and
write the 2-3 connectors you need (e.g. Debezium). The cost model: MSK vs self-host is $25k vs a $165k ops
engineer, so self-hosting loses; Confluent vs MSK is ~$120k/yr for connectors and stream processing you may
not use. Watch Confluent egress: a new consumer group doubles it on that topic.

## Aha
- Mixpanel's $11k saving vs an engineer's $110k+/yr shows build vs buy is decided by engineer time, not subscription price.
- Buying Mixpanel's real risk is history, not price: make Mixpanel a subscriber, not the source of truth, by landing raw events in your own storage first.
- Confluent is a bundle (managed Kafka + Schema Registry + connectors + ksqlDB/Flink); pay for the bundle only if you use more than one part.

## Learnings
- Wrapping vendor SDKs/clients (own `track()`, no raw Kafka in service code) and keeping schemas in git keeps vendors swappable.
- Kafka self-hosting means owning on-call; the real decision is which managed service.
- Build-vs-buy flips to build when the thing is your product, air-gapped/on-prem is required, or spend passes a threshold.
- Homemade analytics fails on the UI and identity resolution, not the database: PMs ignore the internal dashboard.
- Engineering time freed by buying analytics belongs in event taxonomy and CI checks that reject unregistered events.
- Writing the few Kafka connectors you need (e.g. Debezium) beats buying Confluent's connector catalog as lock-in.
