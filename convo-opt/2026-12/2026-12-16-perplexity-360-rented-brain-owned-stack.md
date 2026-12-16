---
schema: 1
id: 2026-12-16-perplexity-360-rented-brain-owned-stack
title: "Perplexity 360: built for wide work across sources, not deep work in one place"
kind: distilled
derived_from: convo/2026-12/2026-12-16-perplexity-360-rented-brain-owned-stack.md
captured: "2026-12-16T05:37:15Z"
model: claude-opus-5-5
source_sha256: fac4a6c8f481a53b3639542455d065b6f4e99f5bb08d95977971352a0509fc87
---

### 1 · **user:**

/productivity:report-360 perplexity

[t1]

### 2 · **assistant:**

**Perplexity is an answer engine that turned into an AI worker platform.** It finds the facts, picks the AI models and runs the steps in its own sandbox, so people get finished, cited work instead of links.

The vision is that you hand over an outcome, not a question, and AI workers carry it for days while you approve the big steps.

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

The vision is that models become swappable parts, and the system around them is the product.

Full report: [perplexity-architecture-360.md](https://github.com/smarchone/golden-convo/blob/main/reports/2026-12/perplexity-architecture-360.md)

[t6]

### 7 · **user:**

what kind of jobs/tasks does perplexity suited for... give non-trivial examples concisely

so its suited for shallow intelligence but connecting work (across sources)

[t11, t13]

### 8 · **assistant:**

**Connecting work, yes. Shallow, not quite: it's wide rather than deep.** It runs frontier models such as Claude Opus, so each step can reason well. What Perplexity adds is the connecting: search, your apps, the sandbox and memory.

| The hard part is... | Example | Use |
|---|---|---|
| **Finding and joining facts** | Which of 26 jurisdictions conflict with our internal spec? | Perplexity |
| **Thinking hard about facts you already have** | Redesign this system | A frontier model directly |
| **Judgment or taste** | Should we enter this market? | You, with Perplexity gathering the evidence |

Connecting can produce real insight too. "This customer stopped buying" and "they had two bad support tickets" are trivial apart, but together they tell you what to do.

Perplexity fits when the answer already exists but is scattered. It adds less when the answer has to be invented.

[t12, t14]

### 9 · **user:**

how does it sells itself to customers

[t15]

### 10 · **assistant:**

**It sells finished work, not "better AI".** Three messages run through every pitch:

1. **Trust:** cited answers and no ads.
2. **Neutrality:** the best model for each step, not tied to one lab.
3. **Delegation:** hand over an outcome, not a prompt.

A cheap subscription gets you in, then agent work burns paid credits. Over half of revenue is usage-based, by the CEO's account.

**Where the pitch is weak:** it sells outcomes but bills for effort, Claude Opus does 60 to 70% of the agent work, and the headline results are self-reported.

[t16]

### 11 · **user:**

is the mental model like.. bring your source, we provide agent infra to do jobs... ?

but claude also does webserach

[t17, t19]

### 12 · **assistant:**

**Yes, but Perplexity brings the biggest source too: the web.** You bring the goal, your private apps, your methods and the approvals. It's like a staffing agency: you give the new hire a role, logins and house rules, and the agency supplies the person, laptop and training.

**Web search alone doesn't set it apart, though.** Claude, ChatGPT and Gemini all search. For Claude, search is a tool the model calls. For Perplexity it's the core system, with its own index and rankers. That hardly matters for a few lookups, but may for wide research.

What is left as its edge is neutrality between models, search depth and ready-made Teammates. None is a deep moat, and its main supplier, Anthropic, sells a competing worker in Claude Cowork.

[t18, t20]

### 13 · **user:**

so what kind of jobs are we looking at from perplexity

so even though the infra at high level is similar, the way perplexity built it suits a certain catagory of agent work

[t21, t23]

### 14 · **assistant:**

**Jobs that look like filling a big table from the outside world, and keeping it current.** For example (illustrations, not customer cases):

- **Deal screening:** check 80 acquisition targets against the same 12 criteria, with a source for every cell.
- **Vendor risk:** check 200 suppliers for lawsuits, breaches and sanctions, then match the hits to your contracts.

They share four traits: many items, the same questions for each, outside facts that keep changing, and errors you can spot.

**The parts list is similar, but each company tuned it for a different bottleneck.**

| | Built around | So it suits |
|---|---|---|
| **Perplexity** | Finding | Wide work across many outside sources |
| **Claude** | Reasoning | Deep work in one place |

This is a lean, not a wall: at 5 lookups they're about equal, while at 500 the design should start to matter. No independent test seen here proves it.

**The general lesson:** don't compare feature lists, because they all converge. Ask which bottleneck a platform was built to remove, and whether that's the one you have.

[t22, t24]

<!-- golden:questions -->
## Think on it

Perplexity began as a search tool that answers with sources, and now sells AI workers that finish tasks. The conversation asked which jobs suit it, and why you'd choose it over Claude.

- Why would Perplexity, known for answering questions, now want you to hand over whole outcomes that take days? [t2]
- For tracking competitor prices, when is Perplexity's finished deck worth less than Firecrawl's nightly raw data? [t4]
- Why does Perplexity help when an answer is scattered across sources, but less when it must be invented? [t14]
- If Claude Opus does 60 to 70% of Perplexity's agent work, what are customers paying Perplexity for? [t16]
- Claude searches the web too, so when does Perplexity owning its own index actually matter? [t20]
- Why does checking 200 suppliers for lawsuits suit Perplexity better than redesigning one system? [t14, t22]
- Why might Perplexity and Claude tie at 5 lookups but differ at 500? [t24]
- If every agent platform has the same features, which bottleneck was yours built to remove? [t24]
