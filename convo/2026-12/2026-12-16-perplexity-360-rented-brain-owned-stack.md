---
schema: 1
id: 2026-12-16-perplexity-360-rented-brain-owned-stack
title: "Perplexity 360: built for wide work across sources, not deep work in one place"
why: Agent platforms all have the same parts; what matters is which bottleneck each was built to remove. Perplexity's is finding and joining scattered facts.
why_source: suggested
harness: claude-code
harness_version: 2.1.348
model: claude-opus-5-5
session_id: 10001b82-9352-4b28-9bbd-39d0a303944c
source_path: ~/.claude/projects/-Users-smarch-Documents-proj-claude-spark-2brain-reports/10001b82-9352-4b28-9bbd-39d0a303944c.jsonl
started: "2026-12-16T04:54:44.331Z"
captured: "2026-12-16T06:17:18Z"
cwd: ~/Documents/proj/claude/spark/2brain/reports
mode: "skill:productivity:report-360"
turns: 24
complete: true
golden_turns: [14, 18, 20, 22, 24]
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

---

*The content of `perplexity-360.md`, added when this session was saved:*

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

---

*The content of `perplexity-architecture-360.md`, added when this session was saved:*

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

### 7 · **user:**

/golden

### 8 · **assistant:**

I'll capture the session as a local draft first, check it for anything private, and publish only after that.

### 9 · **user:**

/golden along with the reports

### 10 · **assistant:**

Including both reports this time. First I'll check how earlier report sessions, such as elevenlabs-360, were stored in the repo, and draft the capture.

The session and both reports are merged into your public golden repo. The site was still deploying when I checked, so the blog link may take a minute to work.

- **Blog:** https://smarchone.github.io/golden-convo/#2026-12-16-perplexity-360-rented-brain-owned-stack/opt
- **Session:** [PR #111](https://github.com/smarchone/golden-convo/pull/111), with the full transcript and a distilled version about half as long
- **Reports:** [PR #110](https://github.com/smarchone/golden-convo/pull/110), with [the company view](https://github.com/smarchone/golden-convo/blob/main/reports/2026-12/perplexity-360.md) and [the architecture view](https://github.com/smarchone/golden-convo/blob/main/reports/2026-12/perplexity-architecture-360.md)

**Why (my suggestion, since you didn't give one):** "Perplexity rents the frontier brain and owns everything around it: the index, the sandbox, the routing and the memory."

- **Redactions:** none needed. I found no secrets, private names or client details in the transcript or reports.
- **New folder:** the repo had no place for reports, so I added `reports/2026-12/`. The distilled version links to both files; they don't get their own entries on the site.
- **Two PRs:** the golden script only commits session files, so the reports went in separately.
- **Link fix:** the "Brain" link in the company report pointed to a dead address. I corrected it in your local copy too.

### 11 · **user:**

what kind of jobs/tasks does perplexity suited for... give non-trivial examples concisely

### 12 · **assistant:**

**Perplexity suits work that starts with finding facts across many sources and ends in something you can check.** It's strongest when the job mixes the public web with your own files or apps.

| Job type | Non-trivial example |
|---|---|
| **Public rules + private docs** | Research self-driving requirements across 26 jurisdictions, then combine them with internal documents (Nvidia) |
| **Messy matching** | Map retailer listings to a product catalog: eight hours down to under one (Nvidia) |
| **Scattered status → one report** | Pull Slack, email and Teams into a cited weekly leadership report (Nvidia) |
| **Watch and act** | Notice a regular customer stopped buying, check their order and support history, then draft an offer |
| **Standing triage** | Investigate security alerts and draft containment plans, with a person approving each big step (Perplexity's own team) |
| **Sensitive research** | A local model reads privileged legal files, and only anonymized questions go to the cloud |
| **Bulk lookups** | Gather and filter hundreds of vulnerability records with code, instead of reading every page ⚑ |

The Nvidia results are self-reported, and the customer and legal rows are Perplexity's own examples, not named customers. ⚑ marks my estimate of the scale.

**Poor fit** (my judgment)
- **Fixed, repeated pipelines:** the same 500 pages every night is cheaper with a scraper or script.
- **Deep work in one codebase:** a coding agent fits better.
- **Tight budgets:** credit use is hard to predict before a run.
- **Unreviewed, high-stakes actions:** it can still be wrong or be tricked by a malicious page.

**Quick test:** if a smart intern with a browser, your logins and a day could do it, and you could check the result in ten minutes, it's a good fit.

### 13 · **user:**

so its suited for shallow intelligence but connecting work (across sources)

### 14 · **assistant:**

Half right: **connecting work, yes; shallow, not quite.** I'd call it **wide rather than deep**.

- **The intelligence isn't shallow.** It runs frontier models such as Claude Opus, so each step can reason as well as those models do elsewhere.
- **Its edge is in the connecting.** Search, your apps, the sandbox and memory are what Perplexity adds. If a job doesn't need those, you're paying for a middleman.

So ask what makes the job hard:

| The hard part is... | Example | Use |
|---|---|---|
| **Finding and joining facts** | Which of 26 jurisdictions conflict with our internal spec? | Perplexity |
| **Thinking hard about facts you already have** | Redesign this system, or find the flaw in this proof | A frontier model directly |
| **Judgment or taste** | Should we enter this market? | You, with Perplexity gathering the evidence |

Connecting can also produce real insight. "This customer stopped buying" and "they had two bad support tickets" are each trivial facts, but together they tell you what to do.

**In one line:** Perplexity fits when the answer already exists but is scattered; it adds less when the answer has to be invented.

### 15 · **user:**

how does it sells itself to customers

### 16 · **assistant:**

**It sells finished work at a visible price, not "better AI".** The pitch changes by buyer:

| Buyer | The pitch | The hook |
|---|---|---|
| **Individuals** | Accurate answers with sources, and no ads | Free, then Pro at about $20, then Max at $200 for Teammates |
| **Enterprises** | A digital worker across your apps, with approvals, audit logs and compliance (SOC 2, FedRAMP) | Proof from big names: Nvidia's "eight hours to under one" |
| **Specific teams** | Ready-made workers for security, finance or e-commerce | Your job and your tools already wired in |
| **Developers** | One key for search, agents and 85+ models | Pay per use, in OpenAI and Anthropic formats, so switching is easy |

**Three messages run through all of it**
1. **Trust:** cited answers. It dropped ads because they make users "suspicious of everything".
2. **Neutrality:** you get the best model for each step and aren't tied to one lab.
3. **Delegation:** hand over an outcome, not a prompt.

**How the money grows:** a cheap subscription gets you in, then agent work burns paid credits. Over half of revenue is now usage-based, and enterprise is 48% of the total, by the CEO's account.

**How it reaches people:** partners such as HP (PCs) and American Express (growing businesses), plus a hands-on enterprise push. TechCrunch describes that as "FDE-driven", which I read as engineers working inside customer teams. ⚑

**Where the pitch is weak**
- **Cost:** it sells outcomes but bills for effort, so a failed or disappointing run can still cost you.
- **Neutrality:** Claude Opus does 60 to 70% of the agent work, so "best of every model" is partly "mostly Claude, well orchestrated". ⚑
- **Proof:** the headline results are self-reported, and Nvidia is also an investor.

### 17 · **user:**

is the mental model like.. bring your source, we provide agent infra to do jobs... ?

### 18 · **assistant:**

Yes, with one fix: **they bring the biggest source too, the web.**

> **Bring your goal, your apps and your rules. Perplexity brings the web, the models and the agent infrastructure, and returns finished work.**

| You bring | Perplexity brings |
|---|---|
| The goal | Planning: splits it into tasks |
| Private sources (Slack, Salesforce, files) | Public sources (its own web index) |
| Your methods, as skills | Models, picked per step |
| Approvals on big steps | Sandbox, browser and memory |

"Agent infra" is also only half of what it sells:
- **To developers, it is infra:** search, sandboxed agents and model routing through APIs. You build the worker.
- **To everyone else, it's the worker:** Computer and Teammates. You never see the infra, just as you don't think about servers when you use Gmail.

**A closer analogy is a staffing agency.** You give the new hire a role, logins and house rules. The agency supplies the person, their laptop and their training, and bills by usage.

The web index is what sets this apart from generic agent infra. Without it, "bring your source, we run the agent" would describe Claude Cowork or ChatGPT about as well. ⚑

### 19 · **user:**

but claude also does webserach

### 20 · **assistant:**

You're right, and that weakens my last point: **web search alone doesn't set Perplexity apart.** Claude, ChatGPT and Gemini all search the web. The difference is one of degree:

| | Claude | Perplexity |
|---|---|---|
| **Search is...** | A tool the model calls | The core system, with its own index and rankers |
| **Best at** | Reasoning, coding, working in your files, with search when needed | Jobs with hundreds of lookups, where finding is the hard part |
| **Models** | Claude only | Claude, GPT, Gemini and open models |

**Does owning the index matter?**
- **For a few lookups, hardly.** You probably wouldn't notice a difference.
- **For wide research, perhaps.** Perplexity lets a model write code that runs thousands of search operations in one turn and reads only the filtered result. It reports better scores and far fewer tokens, but those are its own tests.

**So what is really left as its edge?** ⚑
1. **Neutrality:** it can switch to whichever model is best, which Anthropic has little reason to offer.
2. **Search depth:** real, but labs can narrow the gap.
3. **Packaging:** ready-made Teammates for people who don't want to set anything up.

None of these is a deep moat. Perplexity's main supplier, Anthropic, also sells a competing worker in Claude Cowork.

**In practice:** if you already use Claude with your tools connected, Perplexity has to earn its place on wide research or model choice. Try the same research-heavy task in both and compare the sources, the errors and the cost.

### 21 · **user:**

so what kind of jobs are we looking at from perplexity

### 22 · **assistant:**

**Jobs where someone spends hours gathering and cross-checking before they can decide anything.** The CEO names finance, legal, and corporate strategy and development as its top customer areas, which fits.

**Where I'd pick it over Claude** ⚑
- **Deal screening (finance):** check 80 possible acquisition targets against the same 12 criteria, with a source for every cell.
- **Regulatory tracking (legal):** follow rule changes across 26 jurisdictions and flag which ones break your current policy.
- **Market monitoring (strategy):** watch 40 competitors' pricing, hiring and launches, and report only what changed.
- **Vendor risk (procurement):** check 200 suppliers for lawsuits, breaches and sanctions, then match the hits to your contracts.

These are my illustrations, not customer cases. They share four traits:
1. **Many items:** dozens or hundreds, not three.
2. **Same questions for each:** so the work splits across parallel agents.
3. **Outside facts that keep changing:** so fresh search matters.
4. **Errors you can spot:** every claim has a source to check.

**Where I'd stay with Claude:** coding, writing, analyzing files you already have, or research that takes only a few searches.

**In one line:** Perplexity is for **filling a big table from the outside world, and keeping it current**. If your job doesn't look like that table, you probably don't need it.

### 23 · **user:**

so even though the infra at high level is similar, the way perplexity built it suits a certain catagory of agent work

### 24 · **assistant:**

Yes. **The parts list is similar, but each company tuned it for a different bottleneck.**

| | Built around | So it suits |
|---|---|---|
| **Perplexity** | Finding: its own index, searches run as code, many agents in parallel | Wide work across many outside sources |
| **Claude** | Reasoning: one strong model working in your files and code | Deep work in one place |

You can see it in Perplexity's design choices:
- **Search as code:** thousands of lookups in one turn, with only the useful results reaching the model.
- **Lead and helpers:** a strong model plans and cheaper ones do the repetitive parts, which pays off when a job splits into many similar pieces.
- **Passages, not pages:** the index returns the relevant snippets, so the context doesn't fill up.

**This is a lean, not a wall.** Claude can run parallel agents and search, and Perplexity can write code. The gap shows mostly at scale: at 5 lookups they're about equal, while at 500 the design should start to matter. ⚑ I haven't seen an independent test that proves it.

**The general lesson:** when comparing agent platforms, don't compare feature lists, because they all converge. Ask **which bottleneck it was built to remove**, and whether that's the one you have.
