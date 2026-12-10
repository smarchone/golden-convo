---
schema: 1
id: 2026-11-24-memory-systems-compared-tacit-llm-wiki-mem0-meko
title: "Memory systems compared: Tacit, LLM Wiki, Mem0, Meko, second brain — ingest, index, activate"
kind: distilled
derived_from: convo/2026-11/2026-11-24-memory-systems-compared-tacit-llm-wiki-mem0-meko.md
captured: "2026-12-04T07:09:12Z"
model: claude-opus-5-5
labels: [private]
source_sha256: f03892cd97d7f376a8f5acd9e8b57f914038fb0a8ddb9ba8a094e20f042df9bf
---

### 1 · **user:**

fet context of https://tacit.sh/

https://github.com/ketankhairnar/tacit-skills

[t1, t3]

### 2 · **assistant:**

Tacit (by Ketan Khairnar) has two parts.

**The Tacit app** is a local "context manager" for agent sessions. Claude Code, Codex and Gemini write session files to disk; Tacit finds them, builds one local index per project (no account, no cloud), and extracts intent, decisions, blockers and outcomes, deterministically and with no LLM by its own claim. You then search for the reason ("auth decision"), open a handoff and resume. Its example turns 454 messages (2.3MB of JSON lines) into one shareable HTML file. It also claims cross-session decision recall ("why did we pick JWT?"), CLAUDE.md generated from history, and exports.

**Tacit Skills** (v0.2, MIT) are prompt-only Claude Code slash commands for "lonely technical decisions": `/scrutiny` (architecture review), `/verdict` (decision memo), `/autopsy` (postmortem), `/fracture` (spec stress test), `/tradeoff`, `/blindspot` and more, plus a `/tacit` router. Each persona asks 3–7 questions one at a time with 2–4 options, bans hedge words, cites what you said, and stays within 500–1,200 words.

**Why it matters here:** the app overlaps with the brain (recalling decisions, reusing past work), but it's automatic and per project, mining logs instead of relying on hand saves.

[t4]

### 3 · **user:**

how is this different from llm wiki (andrej karpathy) or memory layers (mem0 or yugabyte's mekodata) ?
help me understand what they are and how they are different from each other.

[t5]

### 4 · **assistant:**

They sit at different layers. Two questions separate them: what gets stored, and who reads it back.

- **LLM Wiki** (a Karpathy gist, no code): you add sources to a folder; an LLM compiles them into linked markdown pages and lints them; good answers get filed back. His point against RAG: retrieval "rediscovers knowledge on every query" and nothing compounds.
- **Mem0:** a memory layer inside an app. After each exchange an LLM extracts short facts ("user is vegetarian") and decides to add, update or delete; relevant facts are injected before the model answers.
- **Yugabyte Meko** (May 2026): data infrastructure for many agents on distributed SQL. Its unit, a Datapack, holds each agent's memory and lets agents share knowledge, with an audit trail. Coverage so far is mostly Yugabyte's own.
- **Tacit:** mines your coding-agent session logs into intent, decision and outcome records you search and resume.

| | LLM Wiki | Mem0 | Meko | Tacit |
|---|---|---|---|---|
| Unit of memory | Linked wiki page | Short fact | Agent state in a Datapack | Session record |
| Who writes it | An LLM, at ingest | An LLM, every turn | Agents, via API | A parser, after the session |
| Main reader | You | The app's agent | Many agents | You, the developer |
| Scale | One person | One app, many users | A company's agents | One machine |

The underlying splits: **compile vs. retrieve** (the wiki builds understanding; Mem0 and Meko store state to fetch); **memory for people vs. for agents**; and **distilled vs. extracted** (Mem0 throws away the reasoning, Tacit keeps the "why").

The brain is closest to the LLM Wiki. Tacit is the neighbour worth borrowing from, because it captures session history automatically.

[t6]

### 5 · **user:**

second brain paradign is also a fact retrival pattern for humans ?

[t7]

### 6 · **assistant:**

Partly in practice, not by design.

Forte's **Building a Second Brain** runs Capture → Organize (PARA, by where it'll be used) → Distill (progressive summarization) → Express. The first half is retrieval; the second half compiles, and the aim is output, not remembering facts. **Zettelkasten** is even further from retrieval: one idea per note, linked, valued for the unexpected connections.

What usually goes wrong: people save far more than they process (the "collector's fallacy"), and the system becomes a searchable pile of highlights, basically Mem0 for a person with weaker recall.

| | Retrieval mode | Compile mode |
|---|---|---|
| For agents | Mem0, Meko | — |
| For humans | Second brain as usually practised | Second brain as designed, Zettelkasten, LLM Wiki |

The LLM Wiki is Zettelkasten with an LLM doing the upkeep, and upkeep is why most second brains slide back into a pile. For the brain repo, the question is whether recall sessions push material up into golden notes or just bring old saves back. Only the first compounds.

[t8]

### 7 · **user:**

lets list the purpose of each of the above..
mem0 - recall facts in apps ?
yugabyte - kb and learning layer for agents -- as platform
llm wiki ??
seond brain -- based on activation purpose 

sharing pattern -- (ingest, index and activate) across session

[t9]

### 8 · **assistant:**

- **Mem0:** recall facts inside apps, so an agent personalizes without asking again.
- **Meko:** a shared, audited knowledge and learning layer for many agents, as a platform.
- **LLM Wiki:** turns sources into understanding that grows, so each question starts from earlier synthesis.
- **Second brain:** stores knowledge for activation, organized by when it'll be used.
- **Tacit:** session continuity for developers, with the reasons intact.

| | Ingest | Index | Activate |
|---|---|---|---|
| Mem0 | Every app turn; LLM extracts facts | Facts in a vector store | Automatically at query time, for the agent |
| Meko | Agents write via API | Datapacks in distributed SQL | Agents pull memory while working |
| LLM Wiki | Sources you choose; LLM compiles | Linked pages, plus lint | You ask; answers filed back |
| Second brain | Whatever resonates, by hand | PARA, progressive summarization | When a project needs it |
| Tacit | Session logs, found automatically | Intent/decision/outcome per session | Search, hand off, resume |

**Ingest and index are plumbing; activation decides the purpose:** pulled by a query (Tacit, second brains that became piles), pushed by context (Mem0, Meko), pulled by a project (second brain as designed), or thinking against it (LLM Wiki).

One more step separates systems that compound from ones that only store: **whether anything is written back after activation.** The wiki files answers back and Mem0 updates facts; Tacit and most second brains don't. In the brain, a recall session that produces a golden note is that write-back.

[t10]

### 9 · **user:**

The Layers of Progressive Summarization

• Layer 1 (Captured Notes): Save the raw excerpt, article highlights, thoughts, or meeting notes.
• Layer 2 (Bolded Pass): When revisiting the note, bold the main points or standout passages—often aiming for roughly 30–40% of the text.
…
• Layer 5 (Remix): Reuse the distilled ideas in a new project, presentation, or article

[t11]

### 10 · **assistant:**

The key word is "revisiting": each layer is added only when you come back to a note. Distilling happens because the note gets used, not up front.

| Layer | Compression | Our frame |
|---|---|---|
| 1. Captured | 100% | Ingest |
| 2. Bolded | 30–40%, on a revisit | Index (cheap) |
| 3. Highlighted | 10–20%, on a later revisit | Index (sharper) |
| 4. Summary | A few lines, your words | Index (understanding) |
| 5. Remix | New work | Activate, then write back |

It's **lazy** (a note never revisited is never distilled, so no effort goes to what doesn't matter) and **lossless** (you can always drop back to layer 1).

Against that ladder: Mem0 jumps straight to tiny layer-4 facts and drops layer 1, losing why the fact is true. The LLM Wiki does layers 2–4 at ingest for everything, the opposite of lazy, affordable because it spends LLM time rather than your attention. Tacit does layer 4 per session with a parser and keeps the raw log. Meko takes no position.

So the design choice is **when to distill: at ingest (wiki) or at activation (Forte)**. The brain already follows Forte: `/brain <link>` is layer 1, a recall session is the revisit, a golden note is layer 4. The gap is that layers 2–3 have no home. An agent could bold and highlight the saves just before a recall session, leaving you only layer 4, which needs your judgment.

[t12]

<!-- golden:questions -->
## Think on it

Tacit, Karpathy's LLM Wiki, Mem0 and Yugabyte's Meko are all called "memory" but do different jobs. This conversation compares them, and second-brain note-taking.

- Why do these memory tools differ most in who reads the memory back: you or an agent? [t1–t6]
- What's the difference between compiling notes into understanding and fetching stored facts? [t5–t6]
- Is a second brain for recalling facts, or for producing new work? [t7–t8]
- If saving and indexing are plumbing, why does how you use memory decide each tool's purpose? [t9–t10]
- Why do memory systems that write back after use improve, while others just pile up? [t10]
- Should you summarize a note when you save it, or only when you come back to use it? [t11–t12]
