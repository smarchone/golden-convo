---
schema: 1
id: 2026-11-27-signals-packs-reusable-executive-decision-module
title: "Signals packs: reusable executive-decision modules; learning layers are commoditizing"
kind: distilled
derived_from: convo/2026-11/2026-11-27-signals-packs-reusable-executive-decision-module.md
captured: "2026-12-04T07:10:00Z"
model: claude-opus-5-5
labels: [private]
source_sha256: fc0c9f96d31e6c60b61c4a8d02474d28b5ffa8e45321f6ceaa9d40828faa31a0
---

### 1 · **user:**

is there any similar idea of decision layer for coding agents that people are working on ?

yes, dig into Lockstep and PROJECTMEM

[t1, t3]

### 2 · **assistant:**

Yes, in four groups, and none combines what signals does:
1. **ADR tooling for agents** (adr-kit, ECC's ADR skill, Nimbalyst): architecture-only, mostly no approval step.
2. **Gated decision or memory layers:** Lockstep and PROJECTMEM.
3. **Spec-driven development** (Spec Kit's `constitution.md`, Kiro): top-down and up front; little flows back from the build.
4. **Plain rules files** (CLAUDE.md, AGENTS.md): no structure, owners or conflict detection.

**Lockstep is the real neighbour** (from its own launch post, not an independent review). It's a "decision layer" covering product, billing and architecture; each decision has an owner, scope, status, reason and rejected options; agents pull decisions via MCP before coding. But capture comes from team tools like Slack, not the build; conflicts are checked at the PR; it has one owner field, no roles; and it admits rules "guide behavior; they don't enforce it." Lockstep is top-down team SaaS; signals is a bottom-up skill. The clearest difference is where decisions come from.

**PROJECTMEM is a debugging memory**: an append-only event log, written by the agent with no human approval, whose `precheck_file(path)` warns about past failed fixes and fragile files. It doesn't check decisions. Worth borrowing: a cheap deterministic precheck.

**What signals still has to itself:** decisions owned by roles (CEO, PM, Architect); the agent asks the store before choosing and gets "Undecided"; a batch review after the build; conflicts shown in the session for you to resolve.

[t2, t4]

### 3 · **user:**

i think integrating failures as mem is an interesting idea to extend signals. these failures (experiences / learnings - agent & human) can fuel not just current project! -- logging what did not work and what worked !

[t5]

### 4 · **assistant:**

It fits if it stays executive-level. A decision records what you chose; a learning records what you tried and what happened. The store already holds weak versions: a rejected option is a learning without its outcome.

**The risk is flooding.** Keep only learnings that change an executive decision. "Tried JWT, refresh-token handling got out of hand, moved to server sessions" belongs; "the regex was off by one" doesn't.

**Cross-project use is the big idea and the risky part.** "SQLite was fine" holds for a single-user tool, not multi-tenant SaaS. So every learning records its conditions; learnings from other projects are evidence, never decisions, and still go through the gate; and they move to a global `~/.signals/` only when you mark them.

Agent learnings are technical; human learnings are about product and market ("nobody paid for tier 2"). The human kind is what no coding-agent memory captures.

**Smallest version:** record the outcome when a decision is superseded; add "tried / didn't work" to the `/signals update` review; later, a global store of promoted learnings.

[t6]

### 5 · **user:**

what can we learn from PROJECTMEM and Lockstep  that are interesting to integrate in signals ?

why MCP server and hosted storage ?? how does it help ?

[t7, t9]

### 6 · **assistant:**

**Worth taking, best first:**
1. **A file-based check before edits** (from PROJECTMEM). A PreToolUse hook on Edit/Write matches the file against each decision's `code:` globs and shows the agent what applies. No model call; it turns "ask the store before choosing" from a hope into the default.
   ```
   signals: editing src/auth/session.ts → arch/auth#server-sessions (30-day idle, no JWT)
   ```
2. **Drift as a PR check** (from Lockstep): warn by default, block only if opted in.
3. **Remember rejected proposals** as `not:` lines, so the agent doesn't propose them again.
4. **Seed the store from git history** into one batch review, removing the empty-store barrier.
5. **Repeated rewrites as a hint** of an undecided choice ("auth flow rewritten 3×").

Suggested order: 3, then 1, then 4.

**MCP and hosted storage have a real case.** MCP works in any agent without the skill, enforces rules in code, and answers lookups without loading files. Hosting lets several repos share one store (key for cross-project learnings), lets non-git people approve from the web or Slack, allows approvals outside a session, and adds access control.

**But wait.** Markdown in the repo is the edge: diffable, versioned with the code, no install. The hook and a pre-commit check give most of the enforcement cheaply, and hosted benefits are team benefits. Revisit if cross-project learnings become real, a non-coder must approve, or agents without skill support need it. The middle path: a local MCP server over the same `.signals/*.md` files.

[t8, t10]

### 7 · **user:**

what are some interesting non-trivial ways to monetise signals ?

starter decision packs is awesome !

[t15, t17]

### 8 · **assistant:**

The skill is Apache-2.0, so money has to come from what a fork can't copy:
1. **Audit trail for AI-written code** (money now): signed exports proving human oversight, for SOC 2, ISO 27001 or the EU AI Act.
2. **Shared learnings across teams** (the long-term moat): "7 projects like yours tried X; 5 reverted." Needs many users first.
3. **Decision dossiers** for handovers and due diligence.
4. **Approvals routed to real people** per role, per seat.
5. **Starter decision packs:** expert-written stores like "B2B SaaS: auth, billing, multi-tenancy."

**Why packs fit:** they remove the empty store, the biggest adoption barrier; installing one loads its decisions as proposals into a batch review, so the gate stays intact; and their `not:` and `revisit:` lines carry learnings. Each decision needs a "holds when" line, since a decision made for 10k users is wrong for a hobby app. Packs alone are a small market: free starter packs bring people in, paid compliance packs lead to the audit trail.

[t16, t18]

### 9 · **user:**

how are packs different from skills or documentations

pack pivot : 
if working only on exec decision layer works, packs can be modular thing that can be reused across.
yes there might be compatibility checks before using it.

if not marketplace of packs, atleast it a good dev exp.

[t19, t21]

### 10 · **assistant:**

Docs tell you what's possible, a skill tells the agent how to do something, and a pack proposes what this project should choose. Only a pack becomes binding, and only after you approve it.

| | Docs | Skill | Pack |
|---|---|---|---|
| Says | what's possible | how to do a task | what to choose here |
| Binding? | no | shapes how the agent acts | yes, once approved |
| Checked against code? | no | no | yes, by drift and conflict checks |

For auth: docs compare JWT and sessions; a skill implements session auth in Express; a pack says "Server sessions, 30-day idle timeout, no JWT. Why: SMB users hate logging in again. Not: JWT, because revocation is hard. Revisit: if you add a mobile app." Without signals, a pack is just opinionated docs: signals is the engine, packs are the content. Skills can be the delivery channel.

**The pivot holds** because most of the compatibility check already exists: installing a pack is a batch review of outside decisions, and the review already runs conflict checks. A modular pack also needs:
1. **Requires:** assumed decisions ("has a server"); if missing, it's incompatible up front.
2. **Source tag** (`from: auth-sessions@1`), which makes upgrades possible.
3. **Upgrades** shown as a review, keeping your local edits.
4. **Packs that link** through `serves:`.

The developer-experience win: `/signals pack arch/auth` exports a partition from project A into project B. That's also how learnings move between projects. One mechanism covers both ideas; a marketplace is just packs other people publish.

[t20, t22]

### 11 · **user:**

is it worth to build my own software factory ?

is it worth to build my own software factory with signals ?
will i be able to compete in that space just with signals experience ?

should i just opensource it ?

[t25, t27]

### 12 · **assistant:**

Build a factory for your own projects, yes. Compete commercially on signals alone, no. Make signals the decision layer factories plug into.

Rivals own the models (Anthropic, OpenAI, GitHub, plus Devin, Factory, Replit, Lovable), and a factory is mostly infrastructure signals doesn't cover. But steering is every factory's weak spot, and model-neutral markdown works with whichever factory wins.

1. **Decision layer for every factory** (recommended).
2. **Your own factory as a test bed**, 1–2 weekends, for learning, not as a product.
3. **A niche factory** (agencies, with packs and handover dossiers), only after 2 works.
4. **A general commercial factory:** not on signals experience alone.

It's already open source (`smarchone/signals`, Apache-2.0). Keep the engine and free packs open: adoption needs it, and a closed decision layer isn't neutral. Charge later for what a fork can't copy: hosted audit trail, the shared learnings pool, paid packs, team approval routing. Anyone can fork it commercially; that's the trade for adoption. The name matters more than the license.

[t26, t28]

### 13 · **user:**

are there any learning and experience layers in the market ? 
that dreams on sessions and creates the layers useful for future sessions ?
opensource or commercial

[t29]

### 14 · **assistant:**

Yes, and it's crowded.

- **Platforms:** Anthropic Dreaming (Managed Agents, research preview) rewrites a memory store from up to 100 past sessions; Codex CLI consolidates memories; Letta's sleep-time agents reorganize memory between sessions.
- **Open source:** agent-dream "applies nothing until you approve"; Beacon turns approved lessons into skills; OpenReflex learns from verified outcomes; Hindsight consolidates evidence-backed observations; projectmem.

(From READMEs and blogs; not tested.)

**For signals:** a general learning layer is becoming a commodity, so don't build one, and "gated" alone is no longer unique. What's open is the executive level: roles, conflict checks against stored decisions, reusable packs. They learn what happened; signals decides what should hold. **Use dreaming as an input**: a dream pass over sessions proposes decisions and learnings into the `/signals update` review, and signals stays the gate and source of truth.

[t30]

<!-- golden:questions -->
## Think on it

Signals is the user's decision layer for coding agents: it stores executive decisions and checks the build against them. This conversation compares rivals, then explores learnings, decision packs and money.

- Lockstep also stores decisions: why is where decisions come from the clearest difference? [t1–t4]
- Should lessons from failures become memory, without flooding it with trivia? [t5–t6]
- Why might "SQLite was fine" hold for one project but not another? [t6]
- How could a hook before every edit show the agent which decisions apply? [t7–t10]
- If signals is open source, what can you charge for that a fork can't copy? [t15–t18]
- How is a pack of decisions different from a skill or documentation? [t19–t22]
- Why be the decision layer every software factory plugs into, rather than a factory? [t25–t30]
