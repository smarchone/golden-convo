---
schema: 1
id: 2026-12-20-ai-chip-supply-chain-wafers-to-h100e
title: "AI chips from wafer to H100e: ASML gates the leading edge, final training runs use under 10% of lab compute, and China splits work across Nvidia and Ascend"
kind: blog
topic: AI Compute
derived_from: convo/2026-12/2026-12-20-ai-chip-supply-chain-wafers-to-h100e.md
captured: "2026-12-20T09:35:29Z"
source_sha256: 4308c2885b5db1968b709ed5047b9471a5bb1f86ce9ca7e12f8bf5d6ca3829e6
---

# AI compute is mostly experiments and serving, and one Dutch company gates the leading edge

**Questions**
- How could Sarvam train a 100B model on 4K GPUs when labs use 100K?
- What share of GPUs goes to training, post-training, R&D and inference?
- Which country owns the most AI compute, and where does India stand?
- Who sells the wafers, and who has the lithography machines?
- Can China train on Ascend chips?

**Pitch:** The GPU race isn't one big training run. Most lab compute goes to experiments and serving, and who gets chips comes down to EUV machines, packaging and power.

**Context:** Five chats with Google AI Mode traced AI chips from silicon wafers to who runs them. Amounts are in H100 equivalents: how many Nvidia H100 chips a fleet is worth.

**Caveat:** All figures are Google AI Mode answers built on estimates.

## Exec summary
- **CEO:** ASML is the only maker of the EUV machines leading-edge chips need. More than half of India's AI compute (~55%) belongs to foreign hyperscalers.
- **PM:** Small active size is what makes a national model affordable: Sarvam 105B activates only ~9–10B parameters per token.
- **Architect:** H100e depends on precision. One B300 counts as 2.27 H100s for training and 7.07 for low-precision inference.

## Concepts
- **H100e:** compute measured in Nvidia H100 chips; not a chip count.
- **Mixture-of-Experts:** a model that uses only a slice of its parameters per token.
- **EUV vs DUV:** 13.5 nm light for the smallest features vs older light that needs repeated exposures.
- **CoWoS:** TSMC's packaging step that joins a GPU to its memory.

## Aha
- The final training run is only ~5–10% of a lab's compute; experiments take most of it, and they are training runs too.
- Chip counts mislead: China holds ~18% of the chips but 9–10% of the compute.
- The same fleet can be worth 74,200 or 192,400 H100e, depending on the precision you count.

## Learnings
- Training compute scales with active parameters, not total, so 4,096 H100s were enough for Sarvam 105B.
- Runs stay near 2–3 months: longer and the recipe is outdated, and past ~200–300K GPUs synchronization hits latency walls.
- China makes 7nm-class AI chips on older DUV tools, at yields of about 20–40%.
- Chinese labs train on scarce Nvidia GPUs and serve on Ascend, because a serving glitch retries one prompt while a training glitch stops the run.
- Nvidia doesn't buy wafers; foundries do, mostly from five suppliers.
- IndiaAI's ~50,000 H100e isn't extra hardware; it's already counted inside private operators' fleets.
