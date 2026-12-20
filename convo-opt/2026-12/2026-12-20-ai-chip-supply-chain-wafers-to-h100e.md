---
schema: 1
id: 2026-12-20-ai-chip-supply-chain-wafers-to-h100e
title: "AI chips from wafer to H100e: ASML gates the leading edge, final training runs use under 10% of lab compute, and China splits work across Nvidia and Ascend"
kind: distilled
derived_from: convo/2026-12/2026-12-20-ai-chip-supply-chain-wafers-to-h100e.md
captured: "2026-12-20T09:35:29Z"
model: claude-opus-5-5
source_sha256: 4308c2885b5db1968b709ed5047b9471a5bb1f86ce9ca7e12f8bf5d6ca3829e6
---

### 1 · **user:**

sarvam trains models on shakti cloud ?

4K H100 GPUs for 100B model ??

but openai anthropic uses 100K gpus for their model

[t1, t3, t5]

### 2 · **assistant:**

Yes. Sarvam 105B was trained on 4,096 H100s on Yotta's Shakti Cloud, under the IndiaAI Mission. That is enough because it is a Mixture-of-Experts model: 105B total parameters, but only about 9B–10B active per token. Training compute scales with the active ones.

A 100K+ GPU cluster isn't dedicated to one 100B model:

| Factor | Sarvam 105B (4K H100s) | OpenAI / Anthropic (100K+ GPUs) |
| --- | --- | --- |
| Model scale | ~105B total / ~9B active | ~1T–2T+ total (estimated) |
| Cluster purpose | 1–2 flagship runs | Concurrent R&D, RL and global inference |
| Timeline | ~2–3 months per major run | Weeks per frontier run |

[t2, t4, t6]

### 3 · **user:**

how many H100 does openai use to train its model

if openai requires ~300K GPUs for training, why are they planning for >1M GPUs ?

what percentage of GPUs go for training, post-training RL, R&D, inference ?

[t27, t29, t31]

### 4 · **assistant:**

OpenAI doesn't disclose it. Estimates put a GPT-4-scale run at about 8,000 H100s for 90 days, and OpenAI's later fleet in the hundreds of thousands across training and serving.

The fleet is heading past 1M because the flagship run is a small part of demand. Estimates built on Epoch AI's reconstructions:

| Workload | Share of compute |
| --- | --- |
| R&D, experiments and ablations | ~55–65% |
| Production inference | ~25–40% |
| Final pre-training runs | ~5–10% (~7% at OpenAI) |
| Post-training and RL | ~5–15%, counted inside R&D |

Nobody locks 7% of the GPUs in a corner. A lab bursts 200,000–300,000+ GPUs onto one run for 2–3 months, then breaks the cluster into smaller pools. Ordering early also secures power and wafer allocation, since multi-gigawatt sites take 2–4 years to build.

[t28, t30, t32]

### 5 · **user:**

it takes 3 months with 300K gpus for training ?

the training on the cluster runs for 3 months and engineers and researchers just wait monitoring the training to fix faults ?

r&d experiments are also training ??

[t33, t35, t37]

### 6 · **assistant:**

**About 2–3 months is the sweet spot.** Much longer and the architecture and data recipe are outdated at launch. Much faster doesn't work either: beyond roughly 200k–300k GPUs, synchronizing gradients hits latency walls.

**Nobody just waits.** Hardware fails every few hours, but software swaps in spare nodes and resumes from a checkpoint in 2–5 minutes. Meanwhile researchers fork checkpoints at 20%, 40% or 60% to start RL and evals, adjust the data mixture mid-run, and run small experiments for the next model.

**Yes, almost all R&D compute is training too,** on smaller models or shorter runs. Pools of 64 to 16,000 GPUs test data mixes, architectures and RL recipes, because nobody gambles a $100M+ run on an untested idea. Failed runs count in that bucket as well.

[t34, t36, t38]

### 7 · **user:**

is b200 the best gpu

list best gpus by volume

ignore consumer grade.. im interested in the supply chain for ai/lm data centers

[t11, t13, t17]

### 8 · **assistant:**

B200 is not an undisputed best. It wins on large-scale training and FP4 work, but rack-scale GB200/GB300 raises the ceiling, and H200 or H100 can win on price-performance for smaller models.

By volume, Hopper (H100/H200) is described as the largest active fleet, while Blackwell is ramping fastest: about 3.2 million packages shipped through the end of 2025.

How a data-center GPU gets built:

1. **Silicon, memory, packaging:** TSMC makes the chip and does CoWoS packaging. SK Hynix, Micron and Samsung supply the HBM memory.
2. **Boards and trays:** contract manufacturers assemble 8-GPU HGX boards or Grace Blackwell trays.
3. **Racks:** 18 compute trays and 9 NVLink switch trays become one NVL72.
4. **Cluster validation:** multi-rack burn-in with networking before delivery.

There are two buying channels. Hyperscalers go straight to Taiwanese manufacturers (Foxconn, Quanta, Wiwynn, Inventec) at markups of often 2–5%. Neoclouds, enterprises and sovereign buyers pay more to Dell, Supermicro, HPE or Lenovo, who take on validation, financing and maintenance.

[t12, t14, t18]

### 9 · **user:**

which country owns volume of GPUs for AI

[t19]

### 10 · **assistant:**

The US, with roughly 70–75% of the world's AI compute, measured in H100 equivalents (H100e). China is a distant second at about 9–10%, the EU has about 5%, and India about 1.7% (~455k H100e).

- **Chip count misleads.** China has about 18% of the physical chips but only 9–10% of the compute, because export controls push it to weaker chips such as the H20 and Huawei Ascend.
- **Location isn't ownership.** US companies also own or lease much of the capacity sitting in other countries.
- **The lead is widening.** The US has absorbed about 75–78% of newly shipped compute in recent quarters.

[t20]

### 11 · **user:**

India's domestic GPU buildout (breaking down the ~455k H100e across Yotta, Tata, Reliance, and government allocations)

to make its simpler, make it H100 equivalent count

does Global Hyperscalers have local sub contracting data centers ?

[t21, t23, t25]

### 12 · **assistant:**

More than half of India's AI compute belongs to foreign hyperscalers:

| Operator | Live now (H100e) | Share |
| --- | --- | --- |
| AWS, Microsoft, Google in India | ~250,000 | ~55% |
| Reliance Jio | ~65,000 | ~14% |
| Enterprise and captive IT | ~60,000 | ~13% |
| E2E, CtrlS, NxtGen | ~25,000 | ~6% |
| Yotta | ~22,000 | ~5% |
| Tata | ~20,000 | ~4% |
| State clusters | ~13,000 | ~3% |

The IndiaAI Mission's ~50,000 H100e is not extra hardware. It is already counted inside the private operators' rows. The pipeline would take India to about 920,000 H100e.

Hyperscalers do lean on local operators. The partner brings land, grid power, the building and cooling; the hyperscaler brings the servers and chips. Examples are Google with AdaniConneX and Airtel Nxtra in Visakhapatnam (1 GW, $15 billion), and Meta with Reliance in Jamnagar (168 MW).

[t22, t24, t26]

### 13 · **user:**

yotta Shakti Studio current nvidia stockpile

lets normalize the stockpile based on H100 equivalent for simplicity. what the current capacity and what is the projection

[t7, t9]

### 14 · **assistant:**

About 74,200 H100e for training, rising to about 177,000 by FY27–28. But the current figure assumes 8,192 B200s and 20,736 B300s were commissioned on schedule. The chips listed as live are 8,192 H100s and 1,024 L40S, and the India-wide breakdown credits Yotta with only about 22,000 H100e.

The unit also depends on the workload. One B300 counts as 2.27 H100s for training precision (FP8/BF16), but 7.07 for FP4 inference. So the same fleet is 74,200 or 192,400 H100e.

[t8, t10, t22, t24]

### 15 · **user:**

who sells silicon wafers for chip manufacturers

the wafers required for gpus and cpus ?

who has the lithography machines

[t39, t41, t43]

### 16 · **assistant:**

**Wafers:** five companies sell most of them: Shin-Etsu and SUMCO (Japan), GlobalWafers (Taiwan), Siltronic (Germany) and SK Siltron (South Korea). Leading GPUs and CPUs use 300mm prime wafers. Nvidia and AMD don't buy them; foundries such as TSMC do. AI GPUs use extra wafers for the silicon interposers that join the GPU to its memory.

**Lithography machines:** ASML (Netherlands) is the only maker of EUV machines, which leading-edge chips need. They cost about €180 million each, or €380–400 million for High-NA. TSMC runs the largest fleet; Intel, Samsung, SK Hynix and Micron also have them. Nikon, Canon and China's SMEE make older-generation tools.

[t40, t42, t44]

### 17 · **user:**

EUV vs DUV capabilities to produce modern chips

what kind of chips does DUV produces

does india has DUV tech ?

[t45, t47, t49]

### 18 · **assistant:**

| | DUV | EUV |
| --- | --- | --- |
| Light wavelength | 193 nm or 248 nm | 13.5 nm |
| Reach | 28nm and above; 7nm, even 5nm, with repeated exposures | 5nm, 3nm, 2nm and below |
| Trade-off at small sizes | More masks, slower, lower yields | Prints dense layers in one exposure |

DUV still makes most of the world's chips by volume: car microcontrollers, power management, sensors, wireless chips and 3D NAND storage. Even in a 3nm GPU, it prints 70–80% of the upper wiring layers.

India uses DUV but doesn't build the machines. SCL Mohali runs an older 180nm line, and ASML is supplying Tata's planned Dholera fab for 28nm–110nm chips, not cutting-edge GPUs.

[t46, t48, t50]

### 19 · **user:**

did china and japan figure out ways to produce ai gpu chips using their tech

[t53]

### 20 · **assistant:**

**China: yes, at a cost.** SMIC prints 7nm-class dies with DUV, mostly on ASML machines bought before the ban, and is piloting 5nm-class. Huawei's Ascend 910C joins two smaller dies, and thousands of chips are networked to make up for weaker ones. Yields are low, around 20–40%.

**Japan: not for leading-edge GPU logic.** Rapidus bought ASML's EUV machines for its 2nm fab. Nikon and Canon focus on packaging and memory, where EUV isn't strictly needed.

[t54]

### 21 · **user:**

Huawei Ascend 910C/950 specs vs. NVIDIA H100/B200

give me equivalence of ascend vs h100

[t55, t57]

### 22 · **assistant:**

| Huawei chip | Rough real-world H100e |
| --- | --- |
| Ascend 910B | ~0.3–0.4 |
| Ascend 910C | ~0.6–0.8 |
| Ascend 950PR (inference prefill only) | ~0.5–0.6 |
| Ascend 950DT (training and decode) | ~0.8–1.2 |

The ratio moves with the workload. A 910C is about 0.8 of an H100 on 16-bit math but about 0.4 on FP8, which it lacks in hardware. Where memory is the limit it can beat an H100, with 128 GB against 80 GB. The 950 series adds FP8 and FP4, but reaches only about 22% of a B200's FP4 peak.

[t56, t58]

### 23 · **user:**

so even when china doesnt have efficient chips, they can train on ascend chips and run inference with their limited gpu supply

[t59]

### 24 · **assistant:**

Yes, but labs often do the opposite: scarce Nvidia GPUs for pre-training, and Ascend for inference and RL.

| Workload | Preferred hardware in China | Why |
| --- | --- | --- |
| Frontier pre-training | Limited Nvidia GPUs, or huge Ascend 950 clusters | Months-long runs need stable software and FP8 |
| RL and synthetic data | Ascend | Parallel work tolerates weaker chips |
| Serving users | Ascend | A glitch retries one prompt instead of crashing a 10,000-GPU run |

Some models have been fully trained on Ascend, including Huawei's Pangu and Zhipu GLM. That takes bigger clusters, subsidized power (about 20–40% more electricity for the same output) and efficient designs such as Mixture-of-Experts.

[t60]

<!-- golden:questions -->
## Think on it

Five chats with Google AI Mode traced AI chips from silicon wafers to who runs them. Amounts are in H100 equivalents: how many Nvidia H100 chips a fleet is worth.

- Why could Sarvam train a 105B model on 4,096 GPUs while frontier labs gather 100,000 or more? [t4, t6]
- If final training runs use only about 7% of OpenAI's compute, what are a million GPUs for? [t30, t32]
- Why does China hold about 18% of the world's AI chips but only 9–10% of the computing power? [t20]
- If foreign cloud giants hold about 55% of India's AI compute, how sovereign is India's AI buildout? [t24]
- How can Yotta's fleet be worth 74,200 H100s for training but 192,400 for low-precision inference? [t10]
- What happens to AI chips if ASML, the only maker of EUV machines, stops selling to a country? [t44, t54]
- Is a 20–40% yield good enough when China's SMIC must make AI chips without EUV machines? [t54]
- Why do Chinese labs save scarce Nvidia GPUs for training and serve users on Huawei chips? [t60]
