---
schema: 1
id: 2026-09-27-evals-mental-models
title: "Evals mental models: context is signal, evals are verification"
kind: blog
topic: Verification
derived_from: convo/2026-09/2026-09-27-evals-mental-models.md
captured: "2026-12-04T07:09:13Z"
source_sha256: ab9939af66b8e6f331b1a766a284ac3fbb4aca7ac1b7bc6ce4c3e61ca47dfee5
---

# Context is the lever you tune; evals and traces tell you which layer failed

**Questions**
- Are agent evals just question-answer pairs, and what mental models make them click?
- If context is signal and evals are verification, what is left for us to tune?
- How do evals fit production platforms like Arize and Langfuse?
- Do people write evals for skills?

**Pitch:** Context is signal and evals are verification: an agent eval is a reproducible world, a goal and a check on its final state, grown from real failures, and it tells you which layer (context, tools, control flow) to tune.

**Context:** Evals for AI agents are often described as question-and-answer pairs. This conversation builds better mental models: agent evals, evals in production tools like Langfuse, and evals for skills.

## Exec summary
- **CEO:** With the model mostly fixed, context and tools are what a team can tune; evals turn that tuning from gut feel into engineering.
- **PM:** A refund agent approved a 70-day-old order; the trace shows why, and "add trace to dataset" turns the complaint into a regression test.
- **Architect:** Traces record trajectories as spans; online judges flag live traces, humans promote them into datasets, and offline experiments compare versions before deploy.

## Concepts
- **Eval = task + environment + grader:** for agents, the answer is the world's end state after acting.
- **pass@k vs pass^k:** succeeded at least once in k (capability) vs every time in k (reliability).
- **Capability vs regression evals:** the hill you're climbing vs the floor that blocks a change; tasks graduate from one to the other.
- **Offline vs online evals:** a curated dataset with answer keys before deploy vs reference-free judges and monitors on live traces.
- **Routing / retrieval / usage:** the three layers where retrieval fails: did it look, did the right info arrive, did it act on it.
- **Triggering vs output evals:** tests of a skill's description (does it fire) vs its body (does it beat running without it).

## Explain it to a senior engineer
Treat evals as integration tests for a program you can't read. Each test is a replayable sandbox
(tools + DB), a goal, and graders stacked from code checks to calibrated LLM judges to humans; outcome is
the metric, trajectory (cost, steps, safety) the guardrail. In production, tracing feeds online judges and
user signals; flagged traces go to an annotation queue and become dataset rows, and CI runs pass^k on the
regression set. Failure modes: reward hacking, leaky environments, uncalibrated judges (68% human agreement,
rewarding length), and datasets that model only part of real traffic.

## Aha
- Prompts, skills, agents, wiki docs and docs over MCP are all context sources; context quality and retrieval strength get tuned with evals; context and tools are the only things left to tune.
- Agent evals are integration tests for a program you can't read: the environment, not a stored answer, is the answer key.
- A skill is retrieval with the model as router: the description is the retrieval key, the body the retrieved document, so most skill failures are routing failures.
- Production eval platforms' real value is the pipe that turns every flagged trace into a new regression test ("add trace to dataset").

## Learnings
- An agent eval is a task, an environment and a grader; the answer is the world's end state, so the environment is the answer key.
- pass@k measures capability, pass^k reliability: 90% pass@1 can be ~60% pass^5; a mock agent hit pass@10 100% and pass^10 0%.
- Agent evals should grade outcomes, not trajectories: agents find valid routes you didn't anticipate, so the path is a guardrail, not the metric.
- Evals come from error analysis of real transcripts, not brainstorming.
- Retrieval fails in three layers (routing, retrieval, usage); injecting the right doc by hand shows which.
- More context isn't better: measure precision too; tune on component evals, approve on end-to-end ones.
- Skill evals: triggering evals for the description, output evals run with vs without the skill.
- LLM judges must be calibrated against human labels before their scores are trusted.
