---
schema: 1
id: 2026-12-20-nvidia-gpu-stockpile-who-owns-who-rents
title: "Who holds the AI chips: five US clouds own most, labs rent, and 1M H100e is about 1.1 GW and $32B"
why: "Nobody publishes who holds the AI chips, but you can triangulate it: five clouds own the pile, labs rent it, and every headline needs the question running, contracted or announced?"
why_source: suggested
harness: claude-code
harness_version: 2.1.353
model: claude-opus-5-5
session_id: 766ab6bd-2579-4771-810b-55a656ae7a64
source_path: ~/.claude/projects/-Users-smarch-Documents-proj-claude-spark-2brain-reports/766ab6bd-2579-4771-810b-55a656ae7a64.jsonl
started: "2026-12-20T07:09:09.827Z"
captured: "2026-12-20T09:07:12Z"
cwd: ~/Documents/proj/claude/spark/2brain/reports
mode: "skill:productivity:report-360"
turns: 14
complete: true
golden_turns: [4, 6, 8, 10, 14]
labels: [platforms, competitive-analysis, geopolitics]
status: raw
---

### 1 · **user:**

/productivity:report-360 nvidia gpu distribution for AI/LLMs

### 2 · **assistant:**

I'm reading "distribution" as how Nvidia's AI GPUs get allocated and reach buyers (channels, customers, financing), not distributed training.

Some big surprises here: a CEO exit, chips leased rather than sold, and China halted. I'm checking those against primary sources next.

The 10-Q confirms the financing side. Last pass: the exact allocation quote, the official revenue split, and the enterprise route.

# Nvidia GPU distribution: who gets AI's scarcest chips

> **In one breath:** AI labs and clouds need more compute than anyone can make. Nvidia books the factories years ahead, queues the buyers, and increasingly guarantees the buildings, so they get working AI capacity and Nvidia keeps every route to market open.

**Vision in plain words:** Computing power becomes a utility with many suppliers, nearly all running on Nvidia.

**File:** `~/Documents/proj/claude/spark/2brain/reports/nvidia-gpu-distribution-360.md`

I read "distribution" as who gets the GPUs and how, not distributed training across GPUs. If you meant the second, that's a different report.

The weakest figures are JPMorgan's 28% share and the GPU rental prices, which come from secondary sites. The customer percentages come from a search summary of Nvidia's quarterly filing, so check them there before quoting.

---

*The content of `nvidia-gpu-distribution-360.md`, added when this session was saved.*

# Nvidia GPU distribution: who gets AI's scarcest chips
*Researched 20 Dec 2026 · angle: how GPUs travel from Nvidia to the people building and running LLMs · ⚑ = my inference · written by Claude, whose maker Anthropic buys Nvidia compute and has taken Nvidia investment*

> **In one breath:** AI labs and clouds need more compute than anyone can make. Nvidia books the factories years ahead, queues the buyers, and increasingly guarantees the buildings, so they get working AI capacity and Nvidia keeps every route to market open.

## Where the chips go

| Route | Who | Size | What to know |
|---|---|---|---|
| **Hyperscale** | The largest clouds and internet companies | [$60.1B last quarter, up 71% in a year](https://6ix.com/news/nvidia-third-quarter-2027-cfo-commentary) | Also building their own chips |
| **Everyone else** | AI clouds ("neoclouds"), industry, enterprise | $47.5B, up 195% | Was 31% of data center sales a year ago; now 44% |
| **China** | Licensed buyers of older chips | $2.4B, [since stopped](https://www.cnbc.com/2026/11/19/nvidia-amd-china-chip-sales-congress.html) | Forecast assumes zero data center compute sales |

- **Few hands:** three direct customers made up [14%, 11% and 11% of revenue](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000101/nvda-20261025.htm). Direct buyers include server makers and distributors, so they aren't always the end user.
- **Ownership:** five US giants (Amazon, Google, Meta, Microsoft, Oracle) owned [about 60% of all Nvidia AI compute](https://epoch.ai/data-insights/hyperscalers-control-most-compute) at the end of 2025, by Epoch AI's estimate.
- **Volumes by customer and country:** see nvidia-gpu-supply-chain.md.
- **Owner ≠ user:** OpenAI and Anthropic get most of their compute by renting from clouds.

## The problem
**Before**: A young cloud company has AI customers waiting, but no bank will fund its data center.  
**After**: Nvidia promises to rent back some capacity, the bank lends, and the GPUs ship.  
Why it was hard to solve before: chips, memory, power, buildings and credit must all arrive together, and one gap strands the rest.

## The vision
**Stated**: "We should do as much as needed, as little as possible." ([Jensen Huang, Apr 2026](https://www.dwarkesh.com/p/jensen-huang))  
**In plain words**: Computing power becomes a utility with many suppliers, nearly all running on Nvidia.  
**Read from their moves**: "As little as possible" is getting large. Huang said he'd rather not "be a financier"; Nvidia now carries [up to $118B in guarantees](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000101/nvda-20261025.htm). ⚑  
**Product sense**: The scarce thing isn't only the chip. It's a **finished site** with power and funding.  
**Next step toward it**: leasing spreads beyond regional clouds, making Nvidia a landlord of its own hardware. ⚑  

## How it got here
- `2023 — ChatGPT shortage:` access to H100s becomes a competitive edge, and neoclouds like CoreWeave take off.
- `2024–25 — From chips to racks:` the unit of sale grows to a 72-GPU cabinet, so buyers need serious power and cooling.
- `Aug 2026 — The OpenAI guarantee:` Nvidia backs leases for about 4.25 GW in Ohio, and the site hosts Nvidia gear almost exclusively.
- `Nov 2026 — Shock month:` Huang resigns on the 12th over a personal relationship that raised security questions, and is [reinstated on the 23rd](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nov23pressrelease.htm). Sales of H200 chips to China stop.
- `10 Dec 2026 — Sell becomes lend:` Huang tells Congress that regional clouds will get the new Vera Rubin systems [only if Nvidia keeps ownership](https://www.techradar.com/pro/nvidia-will-halt-gpu-sales-to-some-regional-cloud-providers-as-jensen-huang-says-chipmaker-will-instead-provide-integrated-computer-systems).

## The mental model now
Think of five gates. A GPU reaches you only after passing all of them.
1. **Supply** — [$390B committed to suppliers](https://6ix.com/news/nvidia-third-quarter-2027-cfo-commentary), up from $279B a quarter earlier, mostly for memory → there is something to allocate.
2. **+ Queue** — "First in, first out. You've got to place a PO." → an order counts, talk doesn't.
3. **+ Readiness** — if your data center isn't ready, "we might decide to serve another customer first" → power can beat your place in line.
4. **+ Credit** — guarantees, rent-back deals and equity stakes → weaker buyers can get funded.
5. **+ Permission** — export licences, named end users, inspections, location-checking software → governments get a say.

```
 memory, chipmaking ──► [ NVIDIA ] ──► server makers ──► enterprises
                          │     │
          queue + site    │     │  credit + permission
                          ▼     ▼
                 hyperscalers   neoclouds, regional clouds
                          │     │
                          └──┬──┘
                             ▼
                 AI labs, startups (mostly rent)
```
**The loop**: `book supply early → fill ready sites → customers grow → bigger orders → book more supply`  

**About the queue**: that's Huang's account. Nvidia says it never sells to the highest bidder, but outsiders can't audit who was moved up.  

## In the ecosystem
```
 UPSTREAM      TSMC (chips) · SK Hynix, Samsung, Micron (memory) · power
                                   │
 BESIDE                            ▼
 Google TPU, AWS Trainium ──── [ NVIDIA ] ──── AMD, Broadcom custom chips
                                   │
 DOWNSTREAM    clouds · neoclouds · AI labs · banks lending against GPUs
```
- **Wins when:** buyers want capacity soon, on hardware that runs any model and can be re-rented.
- **Loses when:** a giant has steady work and its own chip. JPMorgan reportedly puts Nvidia at [28% of the compute AI labs have contracted for](https://fourweekmba.com/ai-jpmorgan-cuts-nvidias-share-of-ai-lab-compute-deals-to-28/), though its estimates have moved.
- **The bet:** AI revenue arrives before the 20-year leases and the debt come due.

## Three lenses
- **CEO** — **Moat:** reserved supply that rivals can't quickly match · **Threat:** its biggest customers' own chips · **Bet on it?** Yes on demand, watch the balance sheet; $105B of the guarantees sits with one OpenAI project.
- **PM** — **Job it owns:** "get me working AI capacity by this date" · **Delight:** the same software works at nearly every cloud · **Gap:** small teams never meet Nvidia; they take the rental market's price.
- **Architect** — **Core design choice:** sell whole racks · faster to deploy, but harder to fit into ordinary data centers · **Hard problem:** matching chips, memory, power and cooling on one date ⚑ · **Build on it:** keep model code portable; CUDA, Nvidia's software layer, is the real lock-in.

## What it means if you need GPUs
- **Renting a few:** compare quotes. December H100 prices ran from [$1.74](https://fastgpu.co/blog/b200-vs-h200-vs-h100-cloud-cost-2027) to [$2.85](https://www.beri.net/article/gpu-rental-prices-december-2026-ornn-b200-h100-down-12-percent-silicon-data-list-prices-up-neocloud-reservation-repricing-checklist) an hour, depending on the source.
- **Reserving many:** avoid long lock-ins at today's rate. One index has newer B200s at $8.53 an hour, down 12% in 30 days.
- **Buying racks:** secure power first; it decides your real delivery date. ⚑
- **Running a non-US cloud:** plan for leasing and disclosure. Nvidia hasn't published prices or defined "regional".

## Non-trivial use cases
- **The order as collateral** — a neocloud uses Nvidia's promise to rent capacity to win a bank loan. *Why it's non-obvious:* [up to $32B](https://6ix.com/news/nvidia-third-quarter-2027-cfo-commentary) of these promises start only if the financing closes.
- **Guarantee for exclusivity** — Nvidia backs a building's lease, and the building hosts its gear. *Why it's non-obvious:* it wins the sale years before any chip ships.
- **Ownership as export control** — regional clouds can't resell systems they don't own. *Why it's non-obvious:* a smuggling fix also creates rental income, and moves the risk of ageing hardware to Nvidia.

## Go deeper
- If AI demand dips, who takes the loss first: neoclouds, their banks, or Nvidia?
- Does the leasing rule reach US hyperscalers? Nvidia hasn't said.
- How much of Nvidia's growth comes from customers it helps fund?
- Can Google's TPUs become a true open-market rival, not just a Google Cloud one?

### 3 · **user:**

im also interested in the suppy chain - who at large scale are customers of nvidia, volumes owned, reserved, etc.. split by country

### 4 · **assistant:**

I'll look for volumes by customer and by country, and keep installed, ordered and announced chips separate, since they often get mixed together.

Epoch has real per-owner counts. I still need Nvidia's own country table and a solid installed-by-country source, so I'm pulling those documents directly.

Epoch's country file may split Nvidia from other chips, so I'm checking that and the totals before writing.

Nvidia-only figures by country are available, so I'm computing those now.

I wrote this up as a companion report and linked it from the first one. It covers who owns the chips, who has reserved more, where they sit by country, who pays Nvidia, and how a GPU gets made.

Nvidia doesn't publish chips per customer or per country. The counts below are Epoch AI's estimates, and I added up the Nvidia-only totals myself.

**Who owns them (end of 2025, about 10.3M Nvidia chips)**

| Owner | Nvidia chips | Share of Nvidia compute |
|---|---|---|
| Microsoft | 2.11M | 23% |
| Meta | 1.20M | 14% |
| Amazon | 0.91M | 11% |
| Google | 0.82M | 9% |
| Oracle | 0.61M | 8% |
| CoreWeave | 0.51M | 6% |
| xAI | 0.34M | 4% |
| All Chinese firms | 1.81M | 3% (mostly weaker chips) |
| Everyone else | 2.03M | 22% |

OpenAI and Anthropic mostly rent, so their chips count under their cloud providers.

**Where the chips are (arrivals from 2022 to June 2026)**

| Place | Nvidia chips | Share of compute |
|---|---|---|
| US | 6.93M | 66% |
| China | 2.52M | 9% |
| EU | 0.64M | 6% |
| Malaysia | 0.51M | 5% |
| India, Australia, Japan, UK | about 0.2M each | about 2% each |

**Reserved or promised**
- **Amazon:** more than 3M GPUs for 2026–28, the largest public number.
- **Meta:** "millions", with no exact figure.
- **South Korea:** up to 260,000 announced, but only about 53,000 are estimated to have arrived since 2022.
- **Google, Oracle and xAI:** I found no public unit counts for future orders.

**What to be careful with**
- **Don't add the tables together.** Owned, promised and arrived are different measures with different dates.
- **Non-US country figures are rough**, because they're inferred from trade records.
- **Nvidia's revenue by country misleads.** Taiwan shows 26%, probably because its server makers buy chips and ship finished racks elsewhere.
- **Less checked:** I read the revenue split and supplier shares through search summaries, not the original documents.

The report is at `~/Documents/proj/claude/spark/2brain/reports/nvidia-gpu-supply-chain.md`.

---

*The content of `nvidia-gpu-supply-chain.md`, added when this session was saved.*

# Nvidia GPU supply chain: who holds what, and where
*Researched 20 Dec 2026 · companion to nvidia-gpu-distribution-360.md · next: ai-compute-stockpile.md · ⚑ = my inference or arithmetic · written by Claude, whose maker Anthropic is an Nvidia customer and investee*

> **In one breath:** Five US companies own roughly 60–65% of Nvidia's AI compute, and about two-thirds of it sits in the US. Outside the US, the big announced numbers are mostly still plans.

**Read this first**
- Nvidia doesn't publish chips per customer or per country. Counts below are **Epoch AI's estimates**, unless a company is named as the source.
- **Owned, ordered and announced are different things.** They get separate tables, and shouldn't be added up.
- **H100e** = computing power measured in H100 chips. One newer B300 counts as about 2.5.

## 1. Who owns them (end of 2025)

| Owner | HQ | Nvidia chips | Likely range | Compute (H100e) | Share of Nvidia compute ⚑ |
|---|---|---|---|---|---|
| **Microsoft** | US | 2.11M | 1.62–2.77M | 3.15M | 23% |
| **Meta** | US | 1.20M | 0.91–1.55M | 1.84M | 14% |
| **Amazon** | US | 0.91M | 0.70–1.18M | 1.43M | 11% |
| **Google** | US | 0.82M | 0.63–1.07M | 1.24M | 9% |
| **Oracle** | US | 0.61M | 0.44–0.83M | 1.03M | 8% |
| **CoreWeave** | US | 0.51M | 0.49–0.53M | 0.83M | 6% |
| **xAI** (Colossus) | US | 0.34M | not given | 0.55M | 4% |
| **All Chinese firms** | China | 1.81M | 1.42–2.30M | 0.40M | 3% |
| **Everyone else** | Mixed | 2.03M | 1.58–2.56M | 2.97M | 22% |
| **Total** ⚑ | | **10.3M** | | **13.5M** | 100% |

Source: [Epoch AI chip owners data](https://epoch.ai/data/ai-chip-owners), latest full quarter. Shares exclude an estimated 466,000 smuggled chips in China (range 213,000 to 1.07M).

- **Owner ≠ user.** OpenAI and Anthropic barely appear because they mostly rent, so their chips count under their clouds.
- **China has many chips, little power.** Most were weaker, export-legal models.
- **Google leans least on Nvidia.** Its own TPUs hold about three times the compute of its Nvidia fleet.

## 2. What's reserved or promised

| Buyer | Commitment | Period | How firm |
|---|---|---|---|
| **Amazon** | [More than 3M GPUs](https://www.semimedia.cc/aws-to-deploy-2-million-additional-nvidia-gpus-in-2027-and-2028/) | 2026–28 | Announced by both; value undisclosed |
| **Meta** | ["Millions" of GPUs](https://infotechlead.com/networking/nvidias-biggest-ai-customers-in-2026-aws-meta-microsoft-and-openai-drive-gpu-boom-98443) | Multi-year | Announced; no exact number |
| **Microsoft** | [About 200,000, via Nscale](https://newclawtimes.com/articles/nscale-2b-series-c-european-neocloud-ai-infrastructure-sovereign-compute/) | Multi-year | Contract; Texas, Portugal, UK, Norway |
| **OpenAI** | [About 4.25 GW of leased sites in Ohio](https://6ix.com/news/nvidia-third-quarter-2027-cfo-commentary) | First phase fiscal 2029 | Nvidia guarantees the leases, up to $105B |
| **CoreWeave** | [More than 5 GW with Nvidia](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000019/q4fy26pr.htm) | By 2030 | Joint plan, not an order |
| **South Korea** | [Up to 260,000 GPUs](https://www.koreatimes.co.kr/business/20261113/nvidia-confirms-planned-supply-of-gpus-to-s-korea-despite-jensen-huangs-resignation-science-minister) | Multi-year | Reaffirmed Nov 2026; government has secured about 21,000 |
| **Saudi Arabia** (Humain) | [About 27,000 GPUs](https://nglobenews.com/en/article/saudi-humain-nvidia-84mw-27000-gpus-gtc-berlin-2026-10-23) | From Q4 2026 | Signed, "up to" |
| **UAE** (G42) | Up to 35,000 GB300-class | Not stated | An export licence, not a delivery |

**No public unit counts found**: Google, Oracle and xAI forward orders.  

## 3. Where the chips are (by June 2026)

Nvidia chips that arrived since 2022, by country:

| Place | Nvidia chips | Compute (H100e) | Share |
|---|---|---|---|
| **United States** | 6.93M | 12.16M | 66.3% |
| **China** | 2.52M | 1.59M | 8.7% |
| **European Union** | 642,000 | 1.10M | 6.0% |
| **Malaysia** | 513,000 | 883,000 | 4.8% |
| **India** | 201,000 | 375,000 | 2.0% |
| **Australia** | 202,000 | 368,000 | 2.0% |
| **Japan** | 223,000 | 323,000 | 1.8% |
| **United Kingdom** | 202,000 | 310,000 | 1.7% |
| **Indonesia** | 106,000 | 203,000 | 1.1% |
| **Canada** | 75,000 | 128,000 | 0.7% |
| **Norway** | 72,000 | 120,000 | 0.7% |
| **Thailand** | 88,000 | 119,000 | 0.7% |
| **South Korea** | 53,000 | 95,000 | 0.5% |
| **Iceland** | 55,000 | 89,000 | 0.5% |
| **UAE** | 85,000 | 84,000 | 0.5% |
| **Singapore** | 41,000 | 40,000 | 0.2% |
| **Saudi Arabia** | 6,600 | 13,000 | 0.1% |
| **World** | **12.3M** | **18.4M** | 100% |

Source: totals I added up from [Epoch AI chip imports data](https://epoch.ai/data/ai-chip-imports), Nvidia rows only ⚑.

- **Weak spots:** it's built from trade records, so non-US figures are rough. South Korea's all-brand range runs from 35,000 to 924,000 H100e.
- **Taiwan is missing,** because chips made and kept there never cross a border.
- **Arrived ≠ switched on,** and location ≠ owner. US clouds own many chips abroad.
- **Fast climber:** India took about 4.6% of compute arriving in Q2 2026, over twice its running share.
- **Cross-check:** a separate [December study](https://techstatecraft.org/wp-content/uploads/2026/12/A-US-China-Net-Assessment-in-AI-Compute_Pilz-and-Khan_December-2026_2026-12-04_1348-ET.pdf) projects all-brand compute at end-2026 as US 75%, China 7%, Europe 5.5%, Southeast Asia 4%.

## 4. Who pays Nvidia (Aug–Oct 2026)

| Direct customer's HQ | Revenue | Share |
|---|---|---|
| **United States** | $72.9B | 62.9% |
| **Taiwan** | $30.3B | 26.2% |
| **China and Hong Kong** | $11.1B | 9.5% |
| **Other** | $1.6B | 1.4% |

Source: [Nvidia's supplemental figures](https://www.marketscreener.com/news/nvidia-third-quarter-2027-supplemental-financial-information-ce785edcdc81f52d), read through a search summary. Covers all products.

- **Taiwan is mostly a waypoint:** its server makers buy chips, build racks and ship them on. ⚑
- **China's $11.1B isn't chips landing in China.** Nvidia reported only $2.4B of data center shipments there. The rest probably includes overseas sites and gaming. ⚑

## 5. How a GPU gets made

```
 memory: South Korea, US ─────┐
                              ▼
 chips: Taiwan, Arizona ─► packaging: Taiwan ─► racks: Taiwanese firms ─► data centers
        (TSMC)                (TSMC)             (Foxconn, Quanta, Wistron)   66% US
```
- **Packaging** — TSMC joins chip and memory. Nvidia reportedly takes about 60% of this capacity, and waits run about a year.
- **Memory** — SK Hynix leads, then Samsung and Micron. Estimates of SK Hynix's share run from the mid-50s to 70%.
- **The choke point is Taiwan.** Even chips made in Arizona fly there for packaging; no US line is expected before 2028.
- Supplier shares here are press and analyst estimates from a search summary; I didn't open the originals.
- **Nvidia's own reservation:** [$390B of supply commitments](https://6ix.com/news/nvidia-third-quarter-2027-cfo-commentary), with $203B falling in fiscal 2028.

## So what
- **Concentration is the story.** One of the big five pausing orders matters more than any country's AI plan. ⚑
- **Discount national headlines.** South Korea announced 260,000 GPUs; about 53,000 Nvidia chips are estimated to have arrived since 2022.
- **Watch Malaysia.** It ranks third among single countries, and it's central to the smuggling debate.

### 5 · **user:**

lets have a report on stockpile perspective, country, foundation model companies, neolabs, inference companies, hyper scaler clouds etc..

### 6 · **assistant:**

I have owner and country data already. What's missing is the labs, neolabs and inference companies, which mostly rent, so I'll look for their access as well as ownership.

Epoch also tracks chips by *user*, not just owner, which suits this question well. Pulling that, plus neolabs, inference companies and Chinese firms.

Last check: whether the owner data has anything newer, and totals for large running sites by owner.

I've written the stockpile report, covering hyperscalers, foundation model labs, neolabs, inference companies, neoclouds and countries. **Cloud giants own most of the chips, and most AI labs rent them.** There's little sign of firms hoarding idle chips; what they lock up is power, sites and future orders.

Sizes are in H100-equivalents, meaning computing power measured in Nvidia H100 chips. Most are Epoch AI estimates with wide ranges.

| Group | Size of the pile | Own or rent |
|---|---|---|
| **Hyperscalers** (end of 2025) | Google 5.0M, Microsoft 3.4M, Amazon 2.4M, Meta 2.3M, Oracle 1.1M | Own |
| **Foundation model labs** (end of 2025) | OpenAI 1.7M, Google DeepMind 1.6M, Anthropic 1.2M, Meta's lab 1.0M, SpaceXAI (formerly xAI) 0.6M | OpenAI and Anthropic mostly rent; the rest use their own or their parent's |
| **Neoclouds** | CoreWeave 0.8M; most others undisclosed | Own, often with debt |
| **Neolabs** | Mistral has 13,800 GB300 chips; most others undisclosed | Mostly rent |
| **Inference companies** | Almost no chip counts published | Rent; Fal is buying, and Together plans to own |

**What stood out**
- **SpaceXAI is now a landlord.** Anthropic rents all of its Colossus 1 site, and shares Colossus 2 with Reflection, Cursor and SpaceXAI itself.
- **Neolab headlines run far ahead of cash.** Thinking Machines announced at least 1 GW, but Wing VC estimates its confirmed funding rents about 23 MW for three years.
- **Some stock does look stuck.** About 600,000 H200s meant for China were reportedly sitting in Hong Kong.

**Where the data is weak**
- **Inference companies and neoclouds** are the thinnest sections, based mostly on press reports and third-party trackers.
- **Malaysia and the UAE** are probably undercounted, because Epoch's own datasets disagree on them.
- **Don't add the groups together.** The same chip can count once for its owner and again for the lab using it.
- **Possible bias:** Anthropic, which makes me, is one of the companies covered.

The report is at `~/Documents/proj/claude/spark/2brain/reports/ai-compute-stockpile.md`, and the supply chain report now links to it.

---

*The content of `ai-compute-stockpile.md`, added when this session was saved. It is the final version, so it already holds the power and cost section asked for in turn 7.*

# The AI compute stockpile: who is sitting on what
*Researched 20 Dec 2026 · third in the set after distribution and supply chain · ⚑ = my inference or arithmetic · written by Claude, whose maker Anthropic appears below as a buyer, so weigh that part accordingly*

> **In one breath:** Cloud giants and a few builders own the pile. Most AI labs rent it. Neolabs and inference companies rent smaller slices, and some are now trying to own.

**How to read the numbers**
- **H100e** = computing power measured in Nvidia H100 chips. It lets you compare different chips; it isn't a chip count.
- **Own** = on their books. **Use** = what they can run, often someone else's. The same chip can appear in both, so **don't add tables together**.
- Most figures are Epoch AI estimates with wide ranges. These companies rarely publish counts.

## The stockpile ladder

| Tier | Who | Scale each (H100e) | Own or rent? |
|---|---|---|---|
| **1. Hyperscalers** | Google, Microsoft, Amazon, Meta, Oracle | 1–5 million | Own |
| **2. Frontier labs** | OpenAI, Anthropic, SpaceXAI | 0.6–1.7 million at end of 2025, more now | Mostly rent; SpaceXAI owns |
| **3. Neoclouds** | CoreWeave, Nebius, Crusoe, Nscale | CoreWeave 0.8 million; most undisclosed | Own chips, often on debt |
| **4. Funded challengers** | Mistral, Reflection, Thinking Machines | Mistral about 35,000; others undisclosed | Mostly rent |
| **5. Inference companies** | Together, Fireworks, Baseten, Modal, Fal | Mostly undisclosed | Rent, starting to buy |

## Translate chips into power and money

**Rule of thumb: 1M H100e of today's Nvidia chips (Blackwell) ≈ 400,000 chips ≈ 1.1 GW ≈ $32B to build.**

What 1M H100e takes, by chip:

| Built with | Chips needed | Power, whole site | Cost to build | Confidence |
|---|---|---|---|---|
| **H100** (2022) | 1,000,000 | 1.9 GW | about $54B | Medium; few sites |
| **Blackwell B200 / B300** (2025) | 396,000 | 1.1 GW | **about $32B** | Best; 34 sites |
| **Rubin R200** (late 2026) | 113,000 | about 0.5 GW ⚑ | about $16B ⚑ (12–18) | Low; my estimate |
| **Google TPU v7** | 429,000 | 0.8 GW | not reliable | One site |
| **Amazon Trainium2** | 1,524,000 | 1.5 GW | not reliable | Four sites |
| **Nvidia H20** (China version) | 6,690,000 | 6.4 GW | not reliable | One site |

Real sites, to check it against:

| Site | Compute | Power, whole site | Cost to build |
|---|---|---|---|
| **Colossus 2** (SpaceXAI) | 1.48M | 1.7 GW | $47B |
| **Stargate Abilene** (OpenAI uses, Oracle owns) | 1.02M | 1.2 GW | $31B |
| **Mistral, near Paris** | 0.035M | 0.04 GW | $1.2B |
| **All 81 running sites Epoch tracks** | 17.5M | 21 GW | $623B |

**Going the other way**: 1 GW of Blackwell site ≈ 0.9M H100e ≈ 350,000 chips ≈ $28B.  

- **What's included:** chips, servers, networking, building, power and cooling gear. For Blackwell, about $22B is computing equipment and $10B is construction.
- **Not included:** running costs, roughly $0.8B a year per 1M H100e for Blackwell.
- **Watch the word "GW".** Whole-site power is about a third more than the computers alone use. By computer power only, Blackwell is 0.85 GW per 1M, and sites cost about $38B per GW.
- **Where it comes from:** [Epoch's site data](https://epoch.ai/data/ai-data-centers), in 2025 dollars, averaged by me ⚑. Epoch's costs track power at a flat rate, so they're modelled, not invoices. That's why I left out costs for non-Nvidia and H20 chips.
- **Cross-check:** 5,500 Blackwell racks at Morgan Stanley's reported $4M each is also $22B.
- **Rubin estimate:** 1,570 racks at about 220 kW and $7.8M each (analyst figures, range $5–9M), plus construction at Blackwell's rate.
- **The catch:** H100e counts raw low-precision math, not memory speed, so real-world gains from newer chips can be smaller.

## 1. Hyperscalers: the owners

| Company | Total owned | of which Nvidia | Own-design chips | Now running at big tracked sites |
|---|---|---|---|---|
| **Google** | 5.0M | 1.2M | 3.8M (TPU) | 4.2M across 18 sites |
| **Microsoft** | 3.4M | 3.2M | not counted | 1.7M across 6 |
| **Amazon** | 2.4M | 1.4M | 1.0M (Trainium) | 1.5M across 5 |
| **Meta** | 2.3M | 1.8M | not counted | 3.0M across 14 |
| **Oracle** | 1.1M | 1.0M | none | 1.1M across 2 |

All in H100e. Owned: [Epoch chip owners](https://epoch.ai/data/ai-chip-owners), end of 2025. Running: [Epoch data centers](https://epoch.ai/data/ai-data-centers), December 2026, large sites only, so it's a floor.

- **Meta is the purest hoarder:** it uses what it owns. The other four rent much of theirs out. ⚑
- **Google is the least exposed to Nvidia,** with three-quarters of its stock in its own chips.

## 2. Foundation model companies: the users

| Lab | Compute used, end of 2025 | Likely range | Growth in 2025 ⚑ | Where it sits |
|---|---|---|---|---|
| **OpenAI** | 1.74M | 1.25–2.19M | 4.5x | Oracle, Microsoft, CoreWeave |
| **Google DeepMind** | 1.58M | 1.01–2.55M | 3.8x | Google's own |
| **Anthropic** | 1.19M | 0.84–1.72M | 5.7x | Amazon, Google, SpaceXAI, Microsoft |
| **Meta** (AI lab only) | 1.00M | 0.61–1.64M | 4.0x | Meta's own |
| **SpaceXAI** | 0.63M | 0.59–0.79M | 3.1x | Its own Colossus sites |

In H100e, all chip brands. Source: [Epoch chip users](https://epoch.ai/data/ai-chip-users).

**What has changed in 2026**
- **OpenAI** — its Abilene, Texas site alone now holds about 1.0M H100e, or roughly 400,000 Nvidia chips. Oracle owns it.
- **Anthropic** — expects [just over 3.5 GW by year-end](https://finance.yahoo.com/technology/ai/articles/anthropic-targets-doubling-computing-capacity-133220675.html), reportedly down from a 5 GW forecast in September. It uses four chip families, not just Nvidia.
- **SpaceXAI** — now a landlord too. Anthropic rents all of Colossus 1 (about 230,000 Nvidia chips), and shares Colossus 2 (about 585,000) with Reflection, Cursor and SpaceXAI itself.

## 3. Neolabs: big promises, small piles
"Neolab" here means an independent lab training its own models, outside the giants.

| Lab | What's secured | Status |
|---|---|---|
| **Mistral** (France) | [13,800 Nvidia GB300s](https://www.datacenterdynamics.com/en/news/mistral-ai-raises-830m-in-debt-financing-for-data-center-in-paris-france/), bought with $830M of debt | Running, by Epoch's tracking |
| **Reflection** | [$150M a month of Colossus 2](https://www.cnbc.com/2026/06/22/spacex-ai-colossus-data-center-reflection.html) to 2029, about $6.3B | Renting since July; reportedly cancellable |
| **Thinking Machines** | [At least 1 GW of Vera Rubin](https://finance.yahoo.com/news/nvidia-to-provide-1-gigawatt-of-ai-chips-make-significant-investment-in-openai-rival-thinking-machines-labs-155432367.html) | Starts 2027 |
| **Safe Superintelligence** | Google TPUs, rented | Amount undisclosed |
| **Recursive** | $410M AWS deal | Rented |

- **The reality gap:** [Wing VC](https://www.wing.vc/content/where-56-billion-of-neolab-money-goes) estimates Thinking Machines' confirmed funding rents about 23 MW for three years, against a 1 GW headline.
- **The sector:** 50 neolabs have raised $56B, and about $37B of it will go on compute, by Wing's estimate.
- **Who they lean on:** 22 have named a provider. Google Cloud has seven, AWS five, CoreWeave three.

## 4. Inference companies: renters turning buyers
They run other people's models for customers, so chips are their main cost.

| Company | What's known | Stance |
|---|---|---|
| **Together AI** | [200 MW in North America](https://aimagazine.com/news/together-ai-open-source-ai-cloud-hits-us-8-3bn-valuation), plus a Saudi deal for 250 MW and 120,000 chips (brand unconfirmed), mostly 2027 | Moving to own |
| **Fal** | Buying Nvidia chips for leased data centers | Buying |
| **Baseten** | No count; reportedly looking to buy | Considering |
| **Modal** | No count; spread over up to 30 neoclouds after failing to get Blackwells on its terms | Renting widely |
| **Fireworks** | No count; calls hardware a commodity | Staying a renter |

Stances: [Dealroom, Nov 2026](https://dealroom.co/news/info-13e9ojq-ai-inference-startups-are-quietly-buying-their-own-chips/), summarizing The Information; partly unnamed sources.

- **Why buy now:** their suppliers have become rivals. CoreWeave launched its own inference service.
- **A different pile:** Cerebras runs its own non-Nvidia chips, with [750 MW promised to OpenAI](https://www.cerebras.ai/blog/openai-partners-with-cerebras-to-bring-high-speed-inference-to-the-mainstream).

## 5. Neoclouds: the rental pile

| Company | Running | Contracted | Note |
|---|---|---|---|
| **CoreWeave** | about 1.7 GW | about 4.6 GW | 512,000 Nvidia chips at end of 2025 |
| **Crusoe** | not found | 4.9–6 GW | Sources disagree |
| **Nebius** | not found | about 4 GW | Microsoft is a major customer |
| **IREN** | about 0.1 GW | 0.3 GW | Claims 5 GW of secured power |

From third-party trackers read through search summaries, so treat these as rough. **Contracted power isn't chips.**

## 6. Countries

| Place | Nvidia chips | Nvidia compute (H100e) | Whose pile is it really? ⚑ |
|---|---|---|---|
| **US** | 6.93M | 12.2M | Its own companies' |
| **China** | 2.52M | 1.59M | Its own, mostly weaker chips, plus Huawei's |
| **EU** | 0.64M | 1.10M | Mix of US clouds and locals |
| **Malaysia** | 0.51M | 0.88M | Largely foreign tenants, including ByteDance |
| **India** | 0.20M | 0.38M | Growing fastest of the larger holders lately |
| **Australia, Japan, UK** | 0.20–0.22M each | 0.31–0.37M each | Mixed |
| **South Korea** | 0.05M | 0.10M | Far below its 260,000 pledge |
| **UAE** | 0.09M | 0.08M | Includes sites built for US labs |

Arrivals from 2022 to June 2026, added up from [Epoch chip imports](https://epoch.ai/data/ai-chip-imports) ⚑. The supply chain report has 17 places.

- **Sources clash on Malaysia and the UAE.** Epoch's site tracker shows more running there by December (1.4M and 0.25M H100e, all brands) than its trade data shows arriving by June. The true numbers are probably higher than this table.
- **China's hidden pile:** about 466,000 smuggled chips by end of 2025 (range 213,000 to 1.07M).
- **China's blocked pile:** ByteDance and Alibaba [sought over 1.1M chips](https://www.digitimes.com/news/a20261120VL205/ai-chip-alibaba-bytedance-nvidia-usa-china.html) for Southeast Asian sites. None of those requests were approved.

## Is anyone really stockpiling?
- **Mostly no.** Chips lose value as new ones arrive, so idle stock is expensive. Firms hoard **power, sites and future orders** instead. ⚑
- **The likely exception is stuck stock:** an estimated [600,000 H200s meant for China](https://www.gsmarena.com/nvidia_halts_its_h200_chip_sales_to_china_-news-75528.php) were reportedly sitting in Hong Kong.
- **Nvidia holds some itself:** [$39.7B of inventory](https://6ix.com/news/nvidia-third-quarter-2027-cfo-commentary) in October, to prepare for Rubin. Most was parts and unfinished chips.

## So what
- **Ownership is power in a shortage.** A renter's landlord can be its competitor: Google and Microsoft rent to labs they compete with. ⚑
- **Most fragile:** neolabs whose headline deals far exceed their cash. ⚑
- **Most flexible:** buyers who can run on several chip types. ⚑
- **Best test of any claim:** ask if it's *running*, *contracted* or *announced*. South Korea's pledge is about five times what has arrived; Thinking Machines' headline is over 40 times what its confirmed cash can rent. ⚑

## Go deeper
- If AI demand dips, which renters can walk away, and who is left holding the chips?
- How long does an H100 stay worth running?
- Does renting to rivals make SpaceXAI a cloud company?
- Which country's pile would still work if US export rules tightened again?

### 7 · **user:**

add a table to translate chips to power usage and price.
1M H100e uses x GW and cost y B$

### 8 · **assistant:**

I can derive this from the Epoch data I already downloaded: real sites for power and cost, and per-chip specs as a cross-check.

I added the table near the top of the stockpile report, right after the ladder.

**For today's Nvidia chips (Blackwell), 1M H100e is about 400,000 chips, uses about 1.1 GW and costs about $32B to build.**

| 1M H100e built with | Chips needed | Power, whole site | Cost to build |
|---|---|---|---|
| **H100** (2022) | 1,000,000 | 1.9 GW | about $54B |
| **Blackwell B200 / B300** (2025) | 396,000 | 1.1 GW | about $32B |
| **Rubin R200** (late 2026) | 113,000 | about 0.5 GW | about $16B |
| **Google TPU v7** | 429,000 | 0.8 GW | not reliable |
| **Amazon Trainium2** | 1,524,000 | 1.5 GW | not reliable |
| **Nvidia H20** (China version) | 6,690,000 | 6.4 GW | not reliable |

**Going the other way:** 1 GW of Blackwell site holds about 0.9M H100e, or 350,000 chips, and costs about $28B.

- **What the cost covers:** chips, servers, networking, building, power and cooling. Running the site adds roughly $0.8B a year per 1M H100e for Blackwell.
- **Real examples:** OpenAI's Abilene site is about 1.0M H100e, 1.2 GW and $31B. SpaceXAI's Colossus 2 is about 1.5M, 1.7 GW and $47B.

**How far to trust it**
- **Blackwell is the solid row.** It averages 34 sites tracked by Epoch AI, and the equipment cost matches a separate estimate based on rack prices.
- **Rubin is my own estimate** from analyst rack figures; the cost could be $12–18B.
- **Costs are modelled, not invoices.** Epoch's figures scale directly with power, which is why I left out costs for the non-Nvidia and H20 chips.
- **"GW" can mean two things.** These figures are for the whole site; counting only the computers, Blackwell is about 0.85 GW per 1M H100e.

The report is at `~/Documents/proj/claude/spark/2brain/reports/ai-compute-stockpile.md`.

### 9 · **user:**

so us has 17M gpus

### 10 · **assistant:**

Not quite. The 17.5M is **worldwide**, and it measures computing power (H100e), not a count of GPUs. It covers only the 81 large running sites that Epoch AI tracks.

For the US, Epoch's estimates are:

| US, chips arrived 2022 to June 2026 | Actual chips | Computing power (H100e) |
|---|---|---|
| **Nvidia GPUs only** | **about 6.9M** | about 12.2M |
| **All AI chips** (adds Google TPUs, Amazon Trainium, AMD and others) | about 15.9M | about 19.4M |

So the US has **about 7M Nvidia GPUs**, or about 16M AI chips of all kinds. Many of those are Google and Amazon chips, which aren't GPUs.

- **Why the two columns differ:** one newer Nvidia B200 or B300 counts as about 2.5 H100e, so computing power runs ahead of the chip count.
- **How the 17.5M splits:** about 14.9M H100e of it is at US sites.
- **The real number today is higher:** the table stops at June 2026. It also counts chips that arrived, not chips confirmed to be running.
- **It's an estimate:** for all AI chips, Epoch's US range is 13.8M to 24.5M H100e.

### 11 · **user:**

/golden along with the report as chat turns

### 12 · **assistant:**

Earlier 360 sessions are already in the repo, so I'm checking how those included their report, to match.

Past sessions embed the full report in the turn that delivered it, with a note, and fold it in the distilled version. I'm doing the same with all three reports.

Verified, with nothing private found beyond the home paths the script already shortened. Publishing now.

The session is saved, merged and public, with all three reports included in the chat turns.

- **Blog:** https://smarchone.github.io/golden-convo/#2026-12-20-nvidia-gpu-stockpile-who-owns-who-rents/opt (a new page can take a minute or two to appear)
- **PR:** https://github.com/smarchone/golden-convo/pull/117 (its Revert button undoes everything)

**How the reports appear**
- **Full transcript:** each report follows the reply that delivered it, with a note saying it was added when the session was saved.
- **Distilled version:** each report is folded under a "Read the full report" toggle.
- **Small edits to those copies:** links between the three reports became plain text, because they would be dead on the site. I also adjusted some bold labels so they don't show up as speakers.
- **Stockpile report:** this is the final version, so it already has the power and cost table you asked for a turn later.

**The why is my wording**, marked as suggested because you didn't give one:

> Nobody publishes who holds the AI chips, but you can triangulate it: five clouds own the pile, labs rent it, and every headline needs the question running, contracted or announced?

**Redactions:** I made none by hand. The script shortened your home folder to `~`, and my check for your name, email and other private paths found only the usual session path in the header.

From here on, I'll split slow commands into independent parts and run them in parallel, without skipping any checks.

### 13 · **user:**

whats the throughput of tsmc for nvidia chip manufacturing

### 14 · **assistant:**

I'll look up current wafer and packaging figures, and cross-check them against the chip shipments I already have.

**TSMC currently turns out roughly 0.5M Nvidia AI chips a month, and its packaging capacity could support about 1M a month by the end of 2026.** TSMC and Nvidia publish neither figure. The first is based on Epoch AI's estimate of chips arriving, and the second is my calculation from analyst estimates.

| Measure | Rate | Basis |
|---|---|---|
| **Nvidia AI chips delivered** | 1.43M in Q2 2026, or about 480,000 a month | Epoch AI estimate |
| **Growth** | up 42% in a year (1.01M in Q2 2025) | Same data |
| **TSMC packaging capacity, all customers** | about 130,000 wafers a month by end of 2026 (estimates run 105,000–140,000) | Analysts |
| **Nvidia's share of it** | about 60%, or roughly 78,000 wafers a month | Analysts, my arithmetic |
| **What that share could yield** | about 1M chips a month | My estimate, at about 13 chips per wafer |

**Where the limit is**
- **Packaging is the tighter step.** This is CoWoS, where TSMC joins the processor to its memory. TSMC said in October that it's still short of this capacity.
- **Making the processors takes fewer wafers.** Each Nvidia chip uses two large dies, and a wafer gives about 50–60 good ones. So 480,000 chips need only about 16,000–19,000 wafers a month.

**In power terms:** Q2's chips equal about 3.6M H100e, enough to fill roughly 4 GW of data centers in one quarter.

**How far to trust it**
- **The 1M is a ceiling, not a forecast.** Memory supply, yields and the switch to Rubin all hold output below it. Some of the packaging may also go to other Nvidia products.
- **Deliveries lag production** by a few months, so today's output is probably above 480,000 a month.
- **Chips per wafer is the weakest input.** I derived it from a JPMorgan estimate of about 8M chips from 595,000 wafers in 2026. Rubin's number may differ.
- **Nvidia's 2026 wafer total is disputed.** Estimates run from 595,000 to 850,000.

Sources: [packaging capacity](https://www.ancapex.io/research/cowos-capacity-2026-2027), [Nvidia's allocation](https://markets.financialcontent.com/stocks/article/tokenring-2026-1-23-the-great-packaging-surge-tsmc-targets-150000-cowos-wafers-to-fuel-nvidias-rubin-revolution), [chips per wafer](https://x.com/jstwng/status/2043548372016279859), [TSMC's Q3 call](https://www.vlsi.kr/en/tsmc-q3-2026-earnings-18-facts-en/), [Epoch chip arrivals](https://epoch.ai/data/ai-chip-imports). I read all but Epoch's data through search summaries, so check the originals before quoting them.
