---
schema: 1
id: 2026-12-25-langchain-360-free-tools-paid-control-room
title: "LangChain 360: free tools to build agents, a paid control room to run and fix them"
kind: distilled
derived_from: convo/2026-12/2026-12-25-langchain-360-free-tools-paid-control-room.md
captured: "2026-12-25T09:22:23Z"
model: claude-opus-5-6
source_sha256: aff1c741be184b52b91af2bbd7fa0ce75c666c1dbc949a56383d094cdfa39d04
---

### 1 · **user:**

/productivity:report-360 langchain

[t1]

### 2 · **assistant:**

**LangChain gives away the code to build AI agents and sells LangSmith, the platform to run, watch and fix them.** Teams can get a demo working in a day, then can't tell why it fails with real users.

- **The bet:** companies keep using more than one model, so a neutral layer stays worth paying for.
- **The threat:** model makers are building in what once set LangChain apart.
- **The unknown:** it raised $300M at a $3B valuation in November 2026, but the report found no 2026 revenue figure.
- **Leaving:** the frameworks are easy to leave, the run history less so.

<details>
<summary><strong>Read the full report</strong></summary>

# LangChain: free agent-building tools, paid agent operations
*Researched 25 Dec 2026 · ⚑ = my inference · written by Claude, whose maker Anthropic sells competing agent tools (Claude Agent SDK, Claude Managed Agents), so weigh those parts accordingly*

> **In one breath:** Teams building AI agents can get a demo working in a day, then can't tell why it fails with real users. LangChain gives away the code to build agents and sells LangSmith, the platform to run, watch and fix them, so teams can ship agents without tying themselves to one model maker.

## The problem
**Before:** An engineer's support agent gives a customer a wrong answer, and nobody can see which of its 40 steps went wrong. ⚑
**After:** They open the recorded run, find the bad step, fix it, and test the fix against past failures. ⚑
Why it was hard to solve before: the same input can produce different behavior each time, so ordinary logs and tests miss the cause. ⚑

## The vision
**Stated:** "Our mission is to enable every company to own their intelligence." ([About page](https://www.langchain.com/about))
**In plain words:** Your company's agents, and everything they learn on the job, belong to you. You can swap the model underneath without starting over.
**Read from their moves:** They want to be the control room for all of a company's agents, whoever built them. ⚑
**Where it diverges:** You own the agent code, but LangSmith is [closed source](https://langfuse.com/compare/langsmith), and [self-hosting it](https://www.langchain.com/pricing) needs an Enterprise contract.
**Product sense:** The model matters less than **what you feed it**. Founder Harrison Chase traced most failures to [the wrong context](https://www.langchain.com/blog/three-years-langchain), so he sold a way to see it.
**Next step toward it:** Agents that improve themselves from their own run history, with LangSmith charging for the loop. ⚑

## How it got here
- `2022 — langchain:` a side project of about 800 lines, released a month before ChatGPT, becomes a default way to build AI apps.
- `2023 — LangSmith:` the paid product, deliberately [separate from the framework](https://www.langchain.com/blog/three-years-langchain).
- `2024 — LangGraph:` the answer to developers who found langchain too rigid; [Octomind publicly dropped it](https://octomind.dev/blog/why-we-no-longer-use-langchain-for-building-our-ai-agents) that June.
- `2025 — Deep Agents, then langchain 1.0:` [generalizes what made Claude Code work](https://www.langchain.com/blog/deep-agents), then rebuilds the original on LangGraph.
- `2026 — from watching agents to running them:` [$300M at a $3B valuation](https://www.langchain.com/blog/series-c) in November, then [Managed Agents](https://www.langchain.com/blog/langsmith-managed-agents) in December.

## The mental model now
The first three are free and open source ([their own definitions](https://docs.langchain.com/oss/python/concepts/products)). The last two are paid.
1. **LangGraph** (runtime) — runs an agent step by step and saves its state → it survives crashes and can wait for a human.
2. **+ LangChain** (framework) — ready-made parts for models, tools and the agent loop → a simple agent, quickly.
3. **+ Deep Agents** (harness) — adds planning, files and helper agents → long, messy jobs.
4. **+ LangSmith** (platform) — records every run, scores it and hosts the agent → you can see and fix what happens.
5. **+ Engine** (improvement) — an agent that reads those records and proposes fixes → less manual debugging.

```
  FREE   Deep Agents  ─ harness
         LangChain    ─ framework      other frameworks
         LangGraph    ─ runtime               │
              │                               │
              └────────── your agent ─────────┘
                              │ every run recorded
  PAID   ┌──────────────── LANGSMITH ────────────────┐
         │ run it   →   see & score it   →   fix it  │
         │ Managed      Observability,       Engine  │
         │ Agents       Evaluation                   │
         └───────────────────────────────────────────┘
```
**The loop:** `ship an agent → record its runs → find failures → fix and test → ship again`

**How you pay:** [$39 per person a month](https://www.langchain.com/pricing), plus usage for recorded runs, hosting and Engine. Solo use starts free.

## Is it working?
- **Adoption, yes:** it claims [7,000+ organizations on LangSmith](https://www.langchain.com/blog/series-c) and [35% of the Fortune 500](https://www.langchain.com/about). It doesn't say how many pay.
- **Revenue, unknown:** I found no 2026 figure. A 2025 report said $12–16M a year; the company called that [low, and said it wasn't profitable](https://fortune.com/2025/10/20/exclusive-early-ai-darling-langchain-is-now-a-unicorn-with-a-fresh-125-million-in-funding/).
- **The newer bet, early:** Deep Agents gets about [12M downloads a month](https://pypistats.org/packages/deepagents), against 175M for langchain. Automated installs inflate both. ⚑

## In the ecosystem
```
 UPSTREAM      OpenAI, Anthropic, Google, open models · cloud hosts
                                  │
 BESIDE                           ▼
 build: Claude Agent SDK,    [ LANGCHAIN ]    watch: Langfuse,
 OpenAI Agents SDK, CrewAI        │           Braintrust, Arize
                                  ▼
 DOWNSTREAM    in-house agents (Toyota, Stripe) · AI products (Harvey, Clay)
```
- **Wins when:** a company runs many agents across several models and needs one place to check them all. ⚑
- **Loses when:** one model maker's kit is enough (Anthropic, OpenAI ⚑), or open source and cost come first (Langfuse, which [claims to be about 6x cheaper](https://langfuse.com/compare/langsmith) on its own worked example).
- **The bet:** companies keep using more than one model, so a neutral layer stays worth paying for. ⚑

## Three lenses
- **CEO** — **Moat:** free tools that bring developers in, then years of run history that are painful to move ⚑ · **Threat:** model makers [building in what once set LangChain apart](https://fortune.com/2025/10/20/exclusive-early-ai-darling-langchain-is-now-a-unicorn-with-a-fresh-125-million-in-funding/) · **Bet on it?** Watch: the position is smart, but the price can't be checked without revenue.
- **PM** — **Job it owns:** "why did my agent do that?", starting at a recorded run · **Delight:** seeing the exact step that broke ⚑ · **Gap:** three frameworks and a long list of paid parts; newcomers must learn the map first ⚑.
- **Architect** — **Core design choice:** layers you can drop down through; you gain control but have more to learn · **Hard problem:** agent runs are now huge, so it [built its own database, SmithDB](https://langfuse.com/compare/langsmith) · **Build on it:** the frameworks are easy to leave, the run history less so: cloud records last [180 days at most](https://www.langchain.com/pricing), and a rival says [bulk export is Enterprise-only](https://langfuse.com/compare/langsmith).

## Non-trivial use cases
All results are reported by LangChain or its customers.
- **Diagnose a stopped production line** — Toyota technicians ask GearPal why a robot failed; diagnosis fell from [5–6 hours to 2–3 minutes](https://www.langchain.com/blog/how-toyota-north-america-put-enterprise-ai-on-the-balance-sheet-with-deep-agents-and-langsmith). *Why it's non-obvious:* it also keeps what retiring experts know.
- **Give every employee a coding-style agent, minus the code** — Stripe built the first version of Kai [in one week](https://www.langchain.com/blog/how-stripe-built-their-knowledge-ai-platform-on-deep-agents). *Why it's non-obvious:* the value is the 1,000+ skills written by 100+ teams, not the agent.
- **Hand a patient between specialist agents** — Included Health passes [a summary plus the full conversation file](https://www.langchain.com/blog/how-included-health-built-federated-agents-for-healthcare-navigation-with-deep-agents-and-langgraph) at each handoff. *Why it's non-obvious:* the hard part was one consistent voice across teams.

## Go deeper
- If you left LangSmith tomorrow, what would you actually lose: the code, the history or the tests?
- Can Engine's fixes be trusted without a human reading each one?
- How do LangSmith Managed Agents and Claude Managed Agents compare on cost and control?
- When is a plain loop around a model's API better than any framework?

</details>

[t2]

<!-- golden:questions -->
## Think on it

LangChain makes free tools for building AI agents, programs that take actions using a language model. It sells LangSmith, a service that records what agents do so teams can find and fix failures.

- Why can a team demo an AI agent in a day, yet not explain its failures with real users? [t2]
- Why does LangChain give away three frameworks and charge for recording what agents do? [t2]
- Why is years of run history harder to leave behind than LangChain's code? [t2]
- If companies settled on one model maker, what would LangChain's neutral layer still be worth? [t2]
- How should anyone judge a $3B valuation when LangChain's 2026 revenue isn't public? [t2]
- Why was the value of Stripe's agent in 1,000+ employee-written skills, not the agent itself? [t2]
