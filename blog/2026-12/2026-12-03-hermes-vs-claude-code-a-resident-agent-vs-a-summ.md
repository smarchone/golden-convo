---
schema: 1
id: 2026-12-03-hermes-vs-claude-code-a-resident-agent-vs-a-summ
title: "Hermes vs Claude Code: a resident agent vs a summoned power tool"
kind: blog
topic: Agent Runtime
derived_from: convo/2026-12/2026-12-03-hermes-vs-claude-code-a-resident-agent-vs-a-summ.md
captured: "2026-12-03T03:04:42Z"
source_sha256: 4a53aeac66d5da0022c7d8446c5894906af561590709492fe49cd2b63b8cb85a
---

# Claude Code sharpens a session; Hermes keeps living after you close the laptop

**Questions**
- How does a day with Hermes differ from a day with Claude Code?
- How does Hermes learn if no model weights change?
- Does "always on" mean one endless session?
- Could Hermes serve as a customer chatbot?
- How can Claude Code borrow its self-learning habit?

**Pitch:** Claude Code is a power tool you pick up; Hermes is a resident you can text. Both learn by writing markdown, so what separates them is who edits the notes: you, or the agent.

**Context:** Claude Code is a coding agent you open in a repo; Nous Research's Hermes lives on a server, always reachable, and writes its own skills. This conversation compares the two.

**Caveat:** Hermes's internals are described from general understanding. The conversation cites no sources for them.

## Exec summary
- **CEO:** Claude Code learns by curation: you stay the editor. Hermes learns by accretion: it decides what to keep. Curation is precise but takes work; accretion grows by itself and gets messy.
- **PM:** Close your laptop and text "check if the deploy finished". Hermes on a server answers. Claude Code suits the other job: "refactor auth, run the tests", then you review the diff.
- **Architect:** Claude Code puts its depth into the workspace: files, git, hooks, MCP and subagents in one folder. Hermes puts it into persistence: a chat gateway, cron, a memory store and skills it writes itself.

## Concepts
- **Always on:** always reachable and able to wake itself, not always thinking.
- **Gateway:** a long-running process that waits for chat messages and starts a fresh agent run for each.
- **Curation vs accretion:** a person decides what is remembered vs the agent does.
- **Recursive harness:** an agent system that rewrites its own loop (code, tools, prompts) and keeps the versions that score best on a benchmark.

## Explain it to a senior engineer
Hermes is a daemon that turns chat messages and cron ticks into short-lived runs, joined by stored state: per-chat
sessions, memory files and search over past sessions. After a hard task it is nudged to save the steps as a skill, and it
patches a skill that fails. No weights change; it is recall at prompt time. The failure mode is that nothing checks a
skill is correct, only that the task seemed to succeed. You also run the server, so you are the security team and on call.

## Aha
- An agent that writes its own skills doesn't get smarter. It gets less surprised.
- "Always on" is a series of short runs joined by stored state, so last Tuesday survives only as a summary or a search hit.
- Hermes rewrites the notebook; a recursive harness rewrites the loop. The first gets better for you, the second gets better in general.
- Without a grader you trust, self-improvement isn't evolution, just drift.

## Learnings
- Hermes's learning loops grade their own work, so a lucky run gets saved as truth and a stale skill runs old steps with confidence.
- A personal agent is the wrong base for a customer chatbot: shared memory leaks one customer's order to another, and strangers reach a real shell.
- Strip the shell, global memory and self-learning out of Hermes for customers and only a chat loop is left. A purpose-built agent is easier.
- Claude Code can borrow the habit: a Stop hook spots a long session, a skill drafts the steps into a drafts folder, and you approve or delete.
- That Stop hook fires on every stop, so it needs a tool-call threshold and an "already drafted" flag.
- Every remembered fact costs tokens on every turn, so memory that is never pruned becomes noise.
- A wiki tended by an unattended agent needs git history and a "pending review" folder, because a wrong page becomes the source for later ones.
- Claude Desktop also has hands on your machine and can drive your real apps, but it sleeps when the laptop does.
