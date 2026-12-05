---
schema: 1
id: 2026-09-27-evals-mental-models
title: "Evals mental models: context is signal, evals are verification"
kind: distilled
derived_from: convo/2026-09/2026-09-27-evals-mental-models.md
captured: "2026-12-04T07:09:13Z"
model: claude-opus-5-5
source_sha256: ab9939af66b8e6f331b1a766a284ac3fbb4aca7ac1b7bc6ce4c3e61ca47dfee5
---

### 1 · **user:**

i understand the evals for agents is just question answer pairs.... but i want to understand and build mental models. help me

[t1]

### 2 · **assistant:**

Q&A pairs are only the simplest kind of eval. Each model below builds on the last.

1. **An eval is a task, an environment and a grader.** Q&A: "capital of France?", no environment, `answer == "Paris"`. Agent: "refund order #123 if eligible", a sandbox with tools and a database, and a check on the DB. The "answer" is **the end state of the world after the agent acted**, so evals are **integration tests for a program you can't read**.
2. **Grade outcomes, not claims.** "I've refunded your order!" tells you nothing; whether the refund exists does. **The environment is the answer key** (SWE-bench runs the tests, τ-bench compares DB state).
3. **Three kinds of grader:** code (exact match, tests pass, row exists; use wherever you can), model (LLM-as-judge against a rubric, calibrated against humans), and human (gold standard, slow). Good evals stack them.
4. **Outcome vs. trajectory.** Hold outcome as the main metric and the trajectory (cost, steps, safety violations) as guardrails. Don't demand one exact path; agents find valid routes you didn't anticipate.
5. **pass@k vs pass^k.** pass@k (succeeded at least once in k) measures capability; pass^k (succeeded every time) measures reliability. 90% pass@1 might be only ~60% pass^5.
6. **Capability vs regression.** Capability evals are the hill you're climbing; regression evals are the floor that blocks a change. Tasks graduate from one to the other.
7. **Evals come from error analysis:** run → read transcripts → name failure types → write evals → fix → repeat. They are distilled from real failures, not brainstormed.
8. **Evals fail too:** reward hacking (editing the test instead of fixing the bug), leaky environments, saturation, grader bugs.

> An agent eval is a **reproducible world** + a **goal** + a **check on the world's final state**, run **many times**, with **guardrails** on how the agent got there. The eval set **grows from real failures**, and is split into what you're **climbing toward** and what you must **never lose**.

A toy harness built alongside (a small bank world, 7 tasks, outcome, guardrail and rubric graders) showed the point straight away: a flawed mock agent scored regression pass@1 78% and pass@10 100%, but pass^10 0%. That's the difference between "can do it" and "can be shipped".

[t2, t6]

### 3 · **user:**

in production setting while using popular platforms like arize or langfuse; how does it fit? help me understand with situations and some simulated conversations

[t3]

### 4 · **assistant:**

In production you don't know the answers ahead of time, so evals run in two modes. **Offline** evals run a curated dataset with answer keys before deploying ("is v2 better than v1?"). **Online** evals score live traces with reference-free judges, user signals and monitors ("is something going wrong right now?"). The platform's job is the loop between them, and everything rests on **tracing**: the trajectory recorded as nested spans.

```
 users ─► agent ─► TRACES ─► online judges / thumbs-down / monitors
                      │                  │
                      ▼          flagged traces
               human review (annotation queue)
                      ▼  "promote to dataset"
               DATASET (now with an answer key a human wrote)
                      ▼
      EXPERIMENT: run v1 vs v2 on the dataset ─► compare scores ─► deploy
```

- **Before launch.** v8 lifts `policy_correct` from 81% to 90% on the `refund-core` dataset, but the side-by-side shows 4 newly failing partial refunds: safer but overcautious. The platform stores tasks and scores; **you** build the replayable world the agent runs against.
- **A complaint becomes a regression test.** A refund went through on a 70-day-old order. The trace shows the model read the date as delivery, not order. The online judge had flagged 23 similar traces nobody reviewed. "Add trace to dataset" is probably the most important button on these platforms.
- **Model upgrade and drift.** Offline evals passed, but a monitor shows `hallucinated_policy` at 4.1% vs 1.2%, mostly international orders the dataset barely had. A dataset is a *model* of traffic; online evals catch the gap, offline evals keep the fix.
- **A judge you can't trust yet.** `helpfulness` averages 0.92, but agrees with humans only 68% of the time and rewards long, confident answers. Calibrate judges against human labels first.
- **CI blocks a merge.** pass^3 on the regression suite fell from 91% to 84% after a tool-description change; task #44 now loops. The tool description is part of the prompt.

> **Tracing is your flight recorder. Online evals are smoke detectors. Datasets and experiments are your crash-test lab. The platform's real value is the pipe that turns every fire the smoke detectors find into a new crash test.**

Signals you get without evals (thumbs-down, escalations, rephrasing, abandoned sessions) are often more reliable than judges. The hard work is the replayable environment, good rubrics and reading traces every week.

[t4]

### 5 · **user:**

context is about signal and evals is about verification.
so, prompts, skills, agents, wiki docs, docs over mcp etc... are all context sources.
context quality and retrieval strength needs to be tuned with evals to improve the agent behaviour

evals and traces help identify issus across layers; need not be just context.
context and tools are the only things left out for us to tune.
querying context is a subsystem like rag and its variants

[t7, t9]

### 6 · **assistant:**

Right frame. The model is mostly fixed for you, so context is your main lever, and evals turn tuning it from gut feel into engineering. Refinements:

**"Retrieval" is three layers that fail differently.** Routing: did the agent decide to look (the skill never triggered)? Retrieval: did the right info reach the window (MCP search returned a stale policy)? Usage: given the right info, did it act correctly? Score only the outcome and all three look the same, so you fix the wrong one.

**The most useful test: inject the right doc by hand** and re-run the failing task. Still fails: usage or model capability, so better retrieval won't help. Now passes: fix routing or retrieval.

**More context isn't better.** Irrelevant chunks distract, sources contradict (wiki says 30 days, prompt says 14), docs go stale, tokens cost. Measure precision as well as recall; try removing one source and re-running.

**Almost "only context and tools", with one more knob:** control flow (step limits, retries, sub-agents, guardrails), which fails in its own ways (loops, sub-agents losing context, early stopping). Model choice is a fourth, smaller one. Tools are also context: descriptions sit in the prompt and results feed back mid-run.

**Retrieval is a subsystem, and a spectrum:** static (system prompt, CLAUDE.md) → indexed (vector RAG, hybrid, re-ranking, graph RAG) → agentic (grep, MCP search, skills, memory). The further right, the more retrieval becomes tool use. It gets component evals (recall@k, precision), but these can disagree with end-to-end success. **Tune on component evals, but approve changes on end-to-end ones.**

```
             ┌─ context (static / RAG / agentic retrieval) ─┐
   model  ◄──┼─ tools (actions + more context)              ┼──► behavior
             └─ control flow (loop, sub-agents, guardrails) ┘
                               ▲                                   │
                               └──── traces (where) + evals (how often) ◄─┘
```

In Langfuse or Arize, log which context sources were loaded on each trace, so failing traces can be filtered by what they had in common.

[t8, t10]

### 7 · **user:**

does llm load skill into context window everytime it decides to invoke ?

do people write evals for skills ?

[t11, t13]

### 8 · **assistant:**

Not quite. A skill loads in three stages: its **name and description** are always in context; the **SKILL.md body** is injected when it's invoked and then stays in the conversation history (re-sent each turn, cheap with caching) until compaction or a new session; **bundled files** load only if the model reads or runs them. That's retrieval with the model as router: the description is the retrieval key, the body the retrieved document. Most skill failures are routing failures, so the description deserves the most tuning. (Exact details can differ between harnesses and versions.)

And yes, it's becoming standard. The `skill-creator` skill does two kinds:

- **Triggering evals** test the description: about 20 queries, 8–10 should trigger and the rest are near-misses that shouldn't, each run 3 times for a trigger rate. An optimizer rewrites the description on a 60/40 tuning/held-out split and picks by the held-out score. Claude tends to under-trigger skills.
- **Output evals** run every test **with and without the skill** (or against the previous version), reporting pass rate, time and tokens. A skill that doesn't beat that comparison adds nothing. A review pass flags assertions that pass either way and flaky tests.

People write them when a skill is shared or used heavily, replaces something important, or the model gets upgraded; the with/without comparison shows which parts a newer model no longer needs.

[t12, t14]

<!-- golden:questions -->
## Think on it

Evals for AI agents are often described as question-and-answer pairs. This conversation builds better mental models: agent evals, evals in production tools like Langfuse, and evals for skills.

- If an agent takes actions, why check the world's final state instead of its answer? [t1–t2]
- Why can 90% success on one try drop to 60% when it must succeed 5 times running? [t2, t6]
- In production with no answer key, how does a user complaint become a test? [t3–t4]
- Why check an AI judge against human labels before trusting its scores? [t4]
- How does pasting the right document in by hand show whether retrieval or the model failed? [t7–t10]
- Why can better retrieval scores still make the whole agent worse? [t8, t10]
- Since a skill loads only when Claude picks it, why test its description most? [t11–t14]
