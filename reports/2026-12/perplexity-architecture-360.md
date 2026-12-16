# Perplexity: a search index that grew an agent runtime
*Researched 16 Dec 2026 · angle: architecture · ⚑ = my inference · benchmarks are Perplexity's own unless noted · company view: [perplexity-360.md](./perplexity-360.md)*

> **In one breath:** Teams building agents must solve retrieval, model choice, safe execution and memory separately. Perplexity runs all four as one stack and rents most of the frontier reasoning, so its users get cited work without building the plumbing.

## The problem
**Before:** An engineer wires a search API, an LLM, a sandbox and a vector store together, then watches raw pages flood the context window.
**After:** The model writes a short program that searches, filters and joins inside a sandbox, and reads only the result.
Why it was hard to solve before: each search was one model turn, so every page cost tokens whether it was useful or not.

## The vision
**Stated:** "The most powerful AI system isn't built on any single model or family, it's the one that can orchestrate all of them." ([Computer launch post](https://www.perplexity.ai/hub/blog/introducing-perplexity-computer))
**In plain words:** Models become swappable parts, and the system around them is the product.
**Read from their moves:** They own whatever runs on every request (index, rankers, sandbox, small models) and rent the hardest thinking. ⚑
**Product sense:** An agent's reader is a model, not a person. So return the few passages that matter, not ten links.
**Next step toward it:** Move more agent work from rented Claude Opus to their own post-trained open models. ⚑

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
**The loop:** `plan → run in sandbox → log the session → distill lessons → load them next time`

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
