---
schema: 1
id: 2026-09-22-build-vs-buy-mixpanel-confluent
title: "Build vs buy: buy Mixpanel; buy managed Kafka but unbundle Confluent"
kind: distilled
derived_from: convo/2026-09/2026-09-22-build-vs-buy-mixpanel-confluent.md
captured: "2026-12-04T07:10:00Z"
model: claude-opus-5-5
source_sha256: b6194498b8e247794e57c709703078618b7450a51231646205e966cc9f7d5370
---

### 1 · **user:**

mixpanel

i have adhd. please reformat

[t1, t5]

### 2 · **assistant:**

**Buy Mixpanel. Not close.** (Assumed baseline: ~60 people, 100M events/month, one data engineer with spare capacity.)

- Mixpanel ~$35k/yr vs DIY infra ~$24k/yr: you save **$11k**.
- An engineer maintaining it costs **$110k+/yr, forever**, after a **$400k–650k** build (2–3 engineers × ~9 months, and it's never 9).
- The hard parts aren't the database: the **UI is the project** (PMs ignore the internal one), and identity resolution quietly produces wrong retention numbers.

The real risk of buying is **history**, not price: years of events living only in Mixpanel mean you can never leave. So make Mixpanel a subscriber, not the source of truth:

1. **Wrap the SDK.** Product code calls your own `track()`.
2. **Land raw events in your own storage first.** Mixpanel is one downstream destination.

Spend engineering time on event taxonomy and CI checks that reject unregistered events. Revisit when spend passes ~$150k/yr or volume ~1B events/month. It flips to build if you resell analytics to your customers, or need air-gapped/on-prem.

[t4, t6]

### 3 · **user:**

confluent. ive adhd

[t7]

### 4 · **assistant:**

**Buy managed Kafka, but probably not full Confluent.** (Assumed: ~50 TB/month, ~15 services, no infra team.)

| | /yr |
|---|---|
| Confluent Cloud | ~$180k |
| AWS MSK | ~$60k |
| Self-managed on EC2 | ~$35k |
| Kafka ops engineer | ~$165k |

Confluent vs self-host ($145k gap vs $165k maintenance) is a coin flip. MSK vs self-host ($25k vs $165k) is obvious. So the real question is which managed. Self-hosting means owning the on-call: rebalancing, dead brokers at 2am, live upgrades.

Confluent bundles managed Kafka, Schema Registry, and 120+ connectors plus ksqlDB/Flink. If you don't use the connectors and stream processing, you're overpaying ~$120k/yr. Watch its networking charges: a new consumer group doubles egress on that topic.

What to do:
1. Wrap the client; no raw Kafka in service code.
2. Keep schemas in git; the registry is a deployment target.
3. Buy MSK unless you really use connectors and stream processing.
4. Write the 3 connectors you need (e.g. Debezium) instead of buying lock-in.

It flips to build for air-gapped/on-prem, sub-5ms p99, or if data infra is your product. Revisit past ~$300k/yr or once you have a platform team.

[t8]

<!-- golden:questions -->
## Think on it

Two build-or-buy calls for a 60-person company: product analytics (Mixpanel) and event streaming (Kafka). Both come down to engineer time, not subscription price.

- Mixpanel costs $35k a year and servers $24k: why does building still cost more? [t4, t6]
- Why is the dashboard, not the database, the hard part of homemade analytics? [t4, t6]
- If you buy Mixpanel, why are years of locked-in event history the real risk? [t4, t6]
- How does sending events to your own storage first keep you free to leave? [t4, t6]
- For Kafka, why choose between managed services rather than run it yourself? [t7–t8]
- When is Confluent worth about $120k a year more than AWS's managed Kafka? [t8]
