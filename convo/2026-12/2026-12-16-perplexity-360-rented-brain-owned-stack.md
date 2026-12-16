---
schema: 1
id: 2026-12-16-perplexity-360-rented-brain-owned-stack
title: "Perplexity 360: rents the frontier model, owns the stack around it"
why: "Perplexity rents the frontier brain and owns everything around it: the index, the sandbox, the routing and the memory."
why_source: suggested
harness: claude-code
harness_version: 2.1.348
model: claude-opus-5-5
session_id: 10001b82-9352-4b28-9bbd-39d0a303944c
source_path: ~/.claude/projects/-Users-smarch-Documents-proj-claude-spark-2brain-reports/10001b82-9352-4b28-9bbd-39d0a303944c.jsonl
started: "2026-12-16T04:54:44.331Z"
captured: "2026-12-16T05:38:03Z"
cwd: ~/Documents/proj/claude/spark/2brain/reports
mode: "skill:productivity:report-360"
turns: 6
complete: true
golden_turns: [2, 4, 6]
labels: [agents, platforms, competitive-analysis, agent-runtime]
status: raw
---

### 1 · **user:**

/productivity:report-360 perplexity

### 2 · **assistant:**

I'll research Perplexity's current products, vision and recent moves on the web, then write the report to `./perplexity-360.md`.

The company has shifted a lot this year: Teammates, the Orchestrator API and a $35B round. Next I'm reading the primary pages.

Funding, products and APIs are covered. One last pass fills the gaps: real use cases, Brain, plan access, Comet's status and the publisher lawsuits.

The claim that Claude Opus does most of the agent work matters a lot for this report, so I'm checking it against the interview transcript before I write.

# Perplexity: an answer engine turned AI worker platform

> **In one breath:** Knowledge workers have questions and chores spread across the web and a dozen work apps. Perplexity finds the facts, picks the AI models and runs the steps in its own sandbox, so they get finished, cited work instead of links.

**The vision in plain words:** You hand over an outcome, not a question, and AI workers carry it for days while you approve the big steps.

**File:** `~/Documents/proj/claude/spark/2brain/reports/perplexity-360.md`

### 3 · **user:**

how is perplexity different from firecrawl ?

### 4 · **assistant:**

**Perplexity gives you the answer or the finished work. Firecrawl gives your software the raw web pages to work from.**

| | Perplexity | Firecrawl |
|---|---|---|
| **What it is** | Answer engine and AI worker, plus APIs | Web scraping and crawling API |
| **Main user** | Knowledge workers, then developers | Developers building AI apps |
| **You give it** | A question or a goal | A URL, a site or a search query |
| **You get back** | A cited answer, or a finished report or task | Clean markdown, structured JSON or screenshots |
| **Who does the thinking** | Perplexity picks and runs the models | Mostly your own model or code |
| **Where pages come from** | Largely its own web index | Mostly fetched live from the site |
| **Openness** | Closed product | Open-source core you can self-host, plus a paid cloud |

**Example: tracking competitor prices**
- **Perplexity:** "Compare these five competitors' pricing and make me a deck." You get the deck.
- **Firecrawl:** scrape those five pricing pages every night into JSON. You build the database, alerts and deck.

**Where they overlap:** the developer APIs. Perplexity sells search, page fetching and page monitoring, while Firecrawl has added search and agent-style extraction. For an agent that just needs web access, they are real alternatives.

**Which to pick**
- **Perplexity:** you want an answer, or ranked results from across the web.
- **Firecrawl:** you know which sites you want and need their full content in a fixed format.
- **Both:** Perplexity's Search API finds the pages, and Firecrawl extracts them in depth.

The Perplexity side comes from today's research. The Firecrawl side is from my background knowledge, so check its current features and pricing before you choose. I can also run `/productivity:report-360 firecrawl` for a sourced version.

### 5 · **user:**

/productivity:report-360 perplexity architecture

### 6 · **assistant:**

I'll research how Perplexity works under the hood: index, retrieval, inference, model routing, sandbox and memory. This one goes in its own file, `./perplexity-architecture-360.md`, so the first report stays intact.

Search, routing and sandboxing are well covered. One more read for memory, prompt-injection defense and model serving.

# Perplexity: a search index that grew an agent runtime

> **In one breath:** Teams building agents must solve retrieval, model choice, safe execution and memory separately. Perplexity runs all four as one stack and rents most of the frontier reasoning, so its users get cited work without building the plumbing.

**The vision in plain words:** Models become swappable parts, and the system around them is the product.

**File:** `~/Documents/proj/claude/spark/2brain/reports/perplexity-architecture-360.md`
