---
schema: 1
id: 2026-12-16-perplexity-360-rented-brain-owned-stack
title: "Perplexity 360: rents the frontier model, owns the stack around it"
kind: distilled
derived_from: convo/2026-12/2026-12-16-perplexity-360-rented-brain-owned-stack.md
captured: "2026-12-16T05:37:15Z"
model: claude-opus-5-5
source_sha256: ad53d089811487848d179538a85fb654fbc81836003a25f487d1179d7b5ff3f5
---

### 1 · **user:**

/productivity:report-360 perplexity

[t1]

### 2 · **assistant:**

**Perplexity is an answer engine that turned into an AI worker platform.** It finds the facts, picks the AI models and runs the steps in its own sandbox, so people get finished, cited work instead of links.

**The vision:** you hand over an outcome, not a question, and AI workers carry it for days while you approve the big steps.

Full report: [perplexity-360.md](https://github.com/smarchone/golden-convo/blob/main/reports/2026-12/perplexity-360.md)

[t2]

### 3 · **user:**

how is perplexity different from firecrawl ?

[t3]

### 4 · **assistant:**

**Perplexity gives you the answer or the finished work. Firecrawl gives your software the raw web pages to work from.**

| | Perplexity | Firecrawl |
|---|---|---|
| **You give it** | A question or a goal | A URL, a site or a search query |
| **You get back** | A cited answer or a finished task | Clean markdown, JSON or screenshots |
| **Who does the thinking** | Perplexity picks and runs the models | Mostly your own model or code |
| **Where pages come from** | Largely its own web index | Mostly fetched live |

**Example, tracking competitor prices:** Perplexity makes you the deck. Firecrawl scrapes the pricing pages into JSON every night, and you build the rest.

**They overlap in the developer APIs.** You can also use both: Perplexity's Search API finds the pages, and Firecrawl extracts them in depth.

The Firecrawl side came from background knowledge, not fresh research.

[t4]

### 5 · **user:**

/productivity:report-360 perplexity architecture

[t5]

### 6 · **assistant:**

**Under the hood, Perplexity is a search index that grew an agent runtime.** Teams building agents must solve retrieval, model choice, safe execution and memory separately. Perplexity runs all four as one stack and rents most of the frontier reasoning.

**The vision:** models become swappable parts, and the system around them is the product.

Full report: [perplexity-architecture-360.md](https://github.com/smarchone/golden-convo/blob/main/reports/2026-12/perplexity-architecture-360.md)

[t6]

<!-- golden:questions -->
## Think on it

Perplexity began as a search tool that answers questions with sources, and now sells AI workers that finish tasks. The conversation covered what it became, how it differs from the web scraper Firecrawl, and how it is built.

- Why would Perplexity, known for answering questions, now want you to hand over whole outcomes that take days? [t2]
- If AI workers run for days, which big steps should still wait for your approval? [t2]
- For tracking competitor prices, when is Perplexity's finished deck worth less than Firecrawl's nightly raw data? [t4]
- Why might one AI agent use Perplexity to find pages and Firecrawl to extract them? [t4]
- Why does Perplexity run search, model choice, safe execution and memory as one stack instead of buying four tools? [t6]
- If Perplexity rents most of its frontier reasoning, what stops the AI labs from replacing it? [t6]
- When AI models become swappable parts, is the system around them the real product? [t6]
