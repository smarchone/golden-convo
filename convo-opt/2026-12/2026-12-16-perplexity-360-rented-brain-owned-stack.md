---
schema: 1
id: 2026-12-16-perplexity-360-rented-brain-owned-stack
title: "Perplexity 360: built for wide work across sources, not deep work in one place"
kind: distilled
derived_from: convo/2026-12/2026-12-16-perplexity-360-rented-brain-owned-stack.md
captured: "2026-12-16T05:37:15Z"
model: claude-opus-5-5
source_sha256: 20b1922b38a8c4a380a87d6f85243164ecf825199ffd04f1567d8a024103d451
---

### 1 · **user:**

/productivity:report-360 perplexity

[t1]

### 2 · **assistant:**

**Perplexity is an answer engine that turned into an AI worker platform.** It finds the facts, picks the AI models and runs the steps in its own sandbox, so people get finished, cited work instead of links.

The vision is that you hand over an outcome, not a question, and AI workers carry it for days while you approve the big steps.

<details>
<summary><strong>Read the full report</strong></summary>

# Perplexity: an answer engine turned AI worker platform
*Researched 16 Dec 2026 · ⚑ = my inference · most numbers are Perplexity's own claims*

> **In one breath:** Knowledge workers have questions and chores spread across the web and a dozen work apps. Perplexity finds the facts, picks the AI models and runs the steps in its own sandbox, so they get finished, cited work instead of links.

## The problem
**Before**: An Nvidia planner spends eight hours matching retailer listings to a product catalog.  
**After**: Computer, Perplexity's agent, does it in under an hour and the planner checks the sources. ([case study](https://www.perplexity.ai/hub/customers/nvidia))  
Why it was hard to solve before: search engines stopped at links, chatbots guessed, and neither could log in and do the work.

## The vision
**Stated**: "Perplexity's mission is to power the world's curiosity." ([Computer launch post](https://www.perplexity.ai/hub/blog/introducing-perplexity-computer))  
**In plain words**: You hand over an outcome, not a question, and AI workers carry it for days while you approve the big steps.  
**Read from their moves**: Curiosity is the old story. 74% of this year's tokens went to [agent tasks](https://techcrunch.com/2026/12/14/perplexity-raises-at-35-billion-valuation-with-participation-from-nvidia/), and CEO Aravind Srinivas now says "[the operating system for AI workers](https://singjupost.com/perplexitys-aravind-srinivas-interview-at-tomorrowx-summit-transcript/)".  
**Product sense**: People care whether the answer is right, not which model wrote it. So sell accuracy and orchestration, and rent the models.  
**Next step toward it**: Ready-made Teammates by job function, sold to enterprises; security came first. ⚑

## How it got here
- `2022 — Answer engine:` cited answers instead of ten links set the accuracy-first habit.
- `2025 — Comet browser:` AI that acts inside web pages. It also brought the Amazon lawsuit.
- `Feb 2026 — Computer, and ads dropped:` the product moves from answering to doing; [ads go](https://searchengineland.com/perplexity-stops-testing-advertising-469452) because they make users doubt answers.
- `Nov 2026 — Teammates and Orchestrator API:` agents get standing jobs; developers get the model-routing layer.
- `Dec 2026 — $35B valuation, Nvidia investing:` enterprise is now 48% of revenue, and over half of revenue is [usage-based](https://siliconangle.com/2026/12/14/perplexity-ai-reveals-nvidia-backed-it-with-fresh-funding-at-a-cool-35b-valuation/).

## The mental model now
1. **Search** — its own web index plus citations → facts you can check.
2. **+ Computer** — splits a goal into tasks, gives each to a suitable model, runs them in a sandbox with files and a browser → finished work.
3. **+ Projects, skills, connectors** — your files, your methods, your apps → work that fits your company.
4. **+ [Brain](https://www.perplexity.ai/hub/blog/self-improving-memory-for-agents)** — reviews past sessions, corrections and failures → fewer repeated mistakes (launched as a research preview).
5. **+ [Teammates](https://www.perplexity.ai/hub/blog/teammates-are-agents-for-complex-ongoing-work)** — agents with a role that direct Computer sessions and each other → jobs that keep going after you leave.

```
          you: goal, approvals
                  │
                  ▼
             Teammates  (standing role)
                  │ direct
                  ▼
 Brain ◄────► Computer ◄──── Projects, skills,
 (lessons)        │           connectors
        ┌─────────┼─────────┐
        ▼         ▼         ▼
     Search    Models    Sandbox
```
**The loop**: `assign → run → review → Brain learns → assign something bigger`

## In the ecosystem
```
 UPSTREAM    Claude · GPT · Gemini · open models · Nvidia · the open web
                              │
 BESIDE                       ▼
 Claude Cowork,  ─────── [ PERPLEXITY ] ─────── Google Search,
 ChatGPT Work                 │                 Microsoft Copilot
                              ▼
 DOWNSTREAM  Slack · Salesforce · Shopify · apps built on its APIs
```
- **Wins when:** work mixes web research with company data, and no single model is best at every step.
- **Loses when:** one lab's model is good enough for everything; Claude Cowork or ChatGPT then does it without a middleman. ⚑
- **The bet:** models keep leapfrogging each other, so a neutral picker stays worth paying for.

## Three lenses
- **CEO** — **Moat:** web index, orchestration know-how and Brain's memory of your work ⚑ · **Threat:** its main supplier is a rival: Claude Opus does "[60 to 70%](https://singjupost.com/perplexitys-aravind-srinivas-interview-at-tomorrowx-summit-transcript/)" of agent work · **Bet on it?** Watch: past a $1B run rate at 56% gross margin by its CEO's account, but supplier dependence is unsolved.
- **PM** — **Job it owns:** "research this, then make the thing" · **Delight:** a cited, finished draft you didn't assemble · **Gap:** unpredictable credit burn; [reviewers](https://karozieminski.substack.com/p/perplexity-computer-review) want to know the cost before a run.
- **Architect** — **Core design choice:** rents frontier models and post-trains open ones; flexible, but with less control over cost and supply · **Hard problem:** stopping long-running agents from overreaching when they hand work to each other ⚑ · **Build on it:** [seven APIs, one key](https://docs.perplexity.ai/docs/getting-started/overview.md); Orchestrator accepts OpenAI and Anthropic formats, so leaving is easy. Brain's memory is the stickier part. ⚑

**Cost**: Pro (about $20 a month) has included [a small weekly Computer allowance](https://www.perplexity.ai/hub/blog/perplexity-pro-now-includes-weekly-computer-usage) since November. Max ($200) adds Teammates. Heavy use draws paid credits. Search API: [$5 per 1,000 requests](https://docs.perplexity.ai/docs/getting-started/pricing.md).

**Legal**: Publishers including [Dow Jones, the New York Times and CNN](https://ailawsuittracker.com/companies/perplexity/) are suing over copyright; I found no ruling on the core claims. In August an appeals court [lifted Amazon's injunction](https://www.jonesday.com/en/insights/2026/09/ninth-circuit-vacates-cfaa-injunction-against-perplexitys-comet-ai-agent) against Comet's shopping agent, but the case continues.

## Non-trivial use cases
- **Rules across 26 jurisdictions** — an [Nvidia](https://www.perplexity.ai/hub/customers/nvidia) employee researched self-driving requirements and combined them with internal documents. *Why it's non-obvious:* the value is joining public law to private files, with citations.
- **A security team of agents** — [Perplexity's own team](https://www.perplexity.ai/hub/blog/always-on-defense-with-perplexity-teammates) uses Teammates to triage alerts and bug reports; people approve device locks and code merges. *Why it's non-obvious:* a "search company" trusts agents with its own defense.
- **Privileged files that stay on the Mac** — [Hybrid Compute](https://www.perplexity.ai/hub/blog/introducing-hybrid-compute-on-mac) lets a lawyer's local model read the case file and send only anonymized questions to the cloud. *Why it's non-obvious:* privacy becomes a routing decision. This is Perplexity's example, not a named customer.

## Go deeper
- What happens to margins if Anthropic raises prices or favors Cowork?
- Can Perplexity's own agent model, built on the open GLM model, take real share from Opus?
- If agents do most of the reading, who pays the publishers?
- Does usage-based pricing survive customers who can't predict the bill?

</details>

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

<details>
<summary><strong>Read the full report</strong></summary>

# Perplexity: a search index that grew an agent runtime
*Researched 16 Dec 2026 · angle: architecture · ⚑ = my inference · benchmarks are Perplexity's own unless noted · company view: [perplexity-360.md](https://github.com/smarchone/golden-convo/blob/main/reports/2026-12/perplexity-360.md)*

> **In one breath:** Teams building agents must solve retrieval, model choice, safe execution and memory separately. Perplexity runs all four as one stack and rents most of the frontier reasoning, so its users get cited work without building the plumbing.

## The problem
**Before**: An engineer wires a search API, an LLM, a sandbox and a vector store together, then watches raw pages flood the context window.  
**After**: The model writes a short program that searches, filters and joins inside a sandbox, and reads only the result.  
Why it was hard to solve before: each search was one model turn, so every page cost tokens whether it was useful or not.

## The vision
**Stated**: "The most powerful AI system isn't built on any single model or family, it's the one that can orchestrate all of them." ([Computer launch post](https://www.perplexity.ai/hub/blog/introducing-perplexity-computer))  
**In plain words**: Models become swappable parts, and the system around them is the product.  
**Read from their moves**: They own whatever runs on every request (index, rankers, sandbox, small models) and rent the hardest thinking. ⚑  
**Product sense**: An agent's reader is a model, not a person. So return the few passages that matter, not ten links.  
**Next step toward it**: Move more agent work from rented Claude Opus to their own post-trained open models. ⚑

## How it got here
- `2025 — Own search index and API:` retrieval becomes [infrastructure they control](https://www.perplexity.ai/hub/blog/architecting-and-evaluating-an-ai-first-search-api) and sell.
- `Feb 2026 — Computer:` the unit of work grows from one query to a long-running task with files and a browser.
- `Jun 2026 — Search as Code, Brain:` models [program the search engine](https://www.perplexity.ai/hub/blog/rethinking-search-as-code-generation); past work becomes memory.
- `Jul 2026 — SPACE replaces a vendor sandbox:` they own execution, then [open-source it](https://www.perplexity.ai/hub/blog/open-sourcing-space) in October.
- `Nov 2026 — Orchestrator and Multiagent:` model routing becomes an API, and up to 16 agents can share one job.

## The mental model now
1. **Index** — 200B+ tracked URLs, split into passages. Keyword and meaning search run together, then rankers of rising cost → a few good passages, in 358 ms at the median (2025 figure).
2. **+ Search as Code** — search steps exposed as a Python library → one model turn can run thousands of operations. In one security case, tokens fell 85%.
3. **+ SPACE** — a disposable Firecracker microVM per task; credentials and network rules live outside it → agents can run code without being trusted.
4. **+ Orchestration** — a strong lead model plans and hands routine parts to cheaper ones → near-frontier quality for less.
5. **+ Brain and skills** — background jobs turn past sessions into a wiki and reusable skills → the next run starts smarter.

```
              goal
               │
               ▼
        Lead model (plans) ──briefs──► helper models
               │                            │
               └──────────┬─────────────────┘
                          ▼
     ┌──── SPACE microVM (untrusted) ────┐
     │  code · files · browser · wiki    │
     └───────┬───────────────────▲───────┘
             ▼                   │ loaded at start
     gate: network, secrets    Brain + skills
        │            │           ▲
        ▼            ▼           │ background review
     Search      your apps    session history
     index
```
**The loop**: `plan → run in sandbox → log the session → distill lessons → load them next time`

## In the ecosystem
```
 UPSTREAM    Claude · GPT · Gemini · Grok      GLM · DeepSeek · Qwen
             (rented frontier)                 (open, some post-trained)
             Nvidia GPUs · Vespa (retrieval) · Firecracker
                              │
 BESIDE                       ▼
 Exa, Brave, Tavily ──── [ PERPLEXITY ] ──── OpenRouter (routing)
 (search APIs)                │              E2B (sandboxes)
                              ▼
 DOWNSTREAM  Computer · Teammates · Comet · outside apps via 7 APIs
```
- **Wins when:** a task needs many lookups, mixed models and code execution in one run.
- **Loses when:** you need only one layer; a specialist such as Exa or OpenRouter is simpler to adopt. ⚑
- **The bet:** designing search, execution and models together keeps beating parts bought separately.

## Three lenses
- **CEO** — **Moat:** index plus real agent sessions to learn from; the sandbox is now open source, so it isn't the moat ⚑ · **Threat:** labs putting search, sandbox and memory beside their own models · **Bet on it?** Watch: strong plumbing, rented brain.
- **PM** — **Job it owns:** choosing models so users don't have to; they set effort from Light to Ultra · **Delight:** skills that improve unasked; tool-call failures fell 11% in an [eight-week randomized test](https://www.perplexity.ai/hub/blog/self-improving-skills) · **Gap:** cost is still hard to predict before a run.
- **Architect** — **Core design choice:** assume the model will misbehave and enforce limits outside it; the price is an extra gate on every network call ⚑ · **Hard problem:** prompt injection, where they [admit no silver bullet](https://www.perplexity.ai/hub/blog/browsesafe-plus-plus) · **Build on it:** SPACE is Apache 2.0 and Orchestrator speaks OpenAI and Anthropic formats; the index and Brain stay closed.

## Design decisions worth stealing
- **Delegate, don't route.** Gemini 4 Neon handing work to DeepSeek scored [53.1% at $3.32 a task](https://www.perplexity.ai/hub/blog/collaboration-beats-routing), against 53.0% at $6.32 alone and 41.4% at $7.06 for OpenRouter's router. One run each, and Perplexity sells a rival to OpenRouter.
- **Separate the session from the machine.** Snapshots let a task pause, resume or branch on a new VM.
- **Use tiny models as guards.** Two 0.8B detectors screen a page for about 0.15 GPU-seconds. Even so, persistent attackers still beat one screened agent on 84% of tasks.
- **Cap what memory can add.** Each user gets at most 10 auto-created skills, because a long list clogs the context.
- **Split reading from writing.** [Separate GPUs](https://www.perplexity.ai/hub/blog/hosting-qwen-on-blackwell) process the prompt and generate the answer, so each can be tuned alone.

## Non-trivial use cases
- **Patching its own sandbox** — Perplexity set AI models loose on SPACE. [None escaped the VM](https://www.perplexity.ai/hub/blog/escaping-space-part-ii), but some got past network rules through DNS tricks and shared CDNs. *Why it's non-obvious:* the weak spot was the network, not the VM; 8 of 10 other sandboxes had similar flaws.
- **Search engine as a library** — in the security case, a model wrote code to gather and filter vulnerability records. *Why it's non-obvious:* the saving came from what the model never read.
- **A judge without a chatbot** — [Decider](https://www.perplexity.ai/hub/blog/perplexity-decider), an open-weight model, returns yes/no probabilities in one pass. Perplexity used it to review 7,000 sessions and fix 14 security rules. *Why it's non-obvious:* many "LLM judge" jobs need no generated text.

## Go deeper
- How much of the delegation saving survives repeated runs on someone else's benchmark?
- Who catches a wrong lesson before Brain loads it into every later session?
- With SPACE open, could you rebuild most of this using Exa, OpenRouter and your own memory?
- If agents search by writing code, do ranked results still matter, or only fast primitives?

</details>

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

**Perplexity fits when the answer already exists but is scattered.** It adds less when the answer has to be invented.

**Quick test:** if a smart intern with a browser, your logins and a day could do it, and you could check the result in ten minutes, it's a good fit.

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

Perplexity is built for wide work: the same questions asked about many items, with answers scattered across outside sources. Claude leans toward deep work in one place, and since both search the web, what separates them is the bottleneck each was built to remove.

- Why does Perplexity help when an answer is scattered across sources, but less when it must be invented? [t14]
- Why can two trivial facts, a lost customer and two bad support tickets, become an insight once joined? [t14]
- Why is checking 200 suppliers for lawsuits a better Perplexity job than redesigning one system? [t14, t22]
- If Claude also searches the web, why might Perplexity's own index matter at 500 lookups but not 5? [t20, t24]
- If Claude Opus does 60 to 70% of Perplexity's agent work, what are customers paying Perplexity for? [t16]
- What happens to Perplexity if Anthropic, its main supplier, wins customers with its own worker, Claude Cowork? [t20]
- Perplexity sells finished outcomes but bills for effort, so who pays when a run disappoints? [t16]
- If agent platforms' feature lists all converge, which bottleneck should you compare them on? [t24]
