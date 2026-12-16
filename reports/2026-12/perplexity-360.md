# Perplexity: an answer engine turned AI worker platform
*Researched 16 Dec 2026 · ⚑ = my inference · most numbers are Perplexity's own claims*

> **In one breath:** Knowledge workers have questions and chores spread across the web and a dozen work apps. Perplexity finds the facts, picks the AI models and runs the steps in its own sandbox, so they get finished, cited work instead of links.

## The problem
**Before:** An Nvidia planner spends eight hours matching retailer listings to a product catalog.
**After:** Computer, Perplexity's agent, does it in under an hour and the planner checks the sources. ([case study](https://www.perplexity.ai/hub/customers/nvidia))
Why it was hard to solve before: search engines stopped at links, chatbots guessed, and neither could log in and do the work.

## The vision
**Stated:** "Perplexity's mission is to power the world's curiosity." ([Computer launch post](https://www.perplexity.ai/hub/blog/introducing-perplexity-computer))
**In plain words:** You hand over an outcome, not a question, and AI workers carry it for days while you approve the big steps.
**Read from their moves:** Curiosity is the old story. 74% of this year's tokens went to [agent tasks](https://techcrunch.com/2026/12/14/perplexity-raises-at-35-billion-valuation-with-participation-from-nvidia/), and CEO Aravind Srinivas now says "[the operating system for AI workers](https://singjupost.com/perplexitys-aravind-srinivas-interview-at-tomorrowx-summit-transcript/)".
**Product sense:** People care whether the answer is right, not which model wrote it. So sell accuracy and orchestration, and rent the models.
**Next step toward it:** Ready-made Teammates by job function, sold to enterprises; security came first. ⚑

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
**The loop:** `assign → run → review → Brain learns → assign something bigger`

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

**Cost:** Pro (about $20 a month) has included [a small weekly Computer allowance](https://www.perplexity.ai/hub/blog/perplexity-pro-now-includes-weekly-computer-usage) since November. Max ($200) adds Teammates. Heavy use draws paid credits. Search API: [$5 per 1,000 requests](https://docs.perplexity.ai/docs/getting-started/pricing.md).

**Legal:** Publishers including [Dow Jones, the New York Times and CNN](https://ailawsuittracker.com/companies/perplexity/) are suing over copyright; I found no ruling on the core claims. In August an appeals court [lifted Amazon's injunction](https://www.jonesday.com/en/insights/2026/09/ninth-circuit-vacates-cfaa-injunction-against-perplexitys-comet-ai-agent) against Comet's shopping agent, but the case continues.

## Non-trivial use cases
- **Rules across 26 jurisdictions** — an [Nvidia](https://www.perplexity.ai/hub/customers/nvidia) employee researched self-driving requirements and combined them with internal documents. *Why it's non-obvious:* the value is joining public law to private files, with citations.
- **A security team of agents** — [Perplexity's own team](https://www.perplexity.ai/hub/blog/always-on-defense-with-perplexity-teammates) uses Teammates to triage alerts and bug reports; people approve device locks and code merges. *Why it's non-obvious:* a "search company" trusts agents with its own defense.
- **Privileged files that stay on the Mac** — [Hybrid Compute](https://www.perplexity.ai/hub/blog/introducing-hybrid-compute-on-mac) lets a lawyer's local model read the case file and send only anonymized questions to the cloud. *Why it's non-obvious:* privacy becomes a routing decision. This is Perplexity's example, not a named customer.

## Go deeper
- What happens to margins if Anthropic raises prices or favors Cowork?
- Can Perplexity's own agent model, built on the open GLM model, take real share from Opus?
- If agents do most of the reading, who pays the publishers?
- Does usage-based pricing survive customers who can't predict the bill?
