---
schema: 1
id: 2026-12-21-swarm-orchestration-rediscovered-deep
title: "Swarm orchestration rediscovered: every coordination concern moves out of the agent into the harness"
kind: distilled
derived_from: convo/2026-12/2026-12-21-swarm-orchestration-rediscovered-deep.md
captured: "2026-12-21T04:48:26Z"
model: claude-opus-5-5
source_sha256: e80924be1ff1c548d2915ee580bf8338d356b8178a5e2229bebbb15747de12c5
---

### 1 · **user:**

this a low info high intuition conversation.
generate one that is info dense and depth

[t3]

### 2 · **assistant:**

Two people who have never built a swarm, Maya and Dev, rebuild one from a video's experiments. Each phase starts with a wrong answer, and the way it breaks shows what the harness has to own.

**Maya:** Who drives an agent? Piping a prompt into a process can't show tool calls or token counts, and it can't answer "may I run `rm`?"

**Dev:** So drive each agent over **ACP**, where a program is the client and the agent stays running as a session. **MCP** points the other way: it plugs tools into the agent. The session stays open between turns, which matters later.

**Maya:** How do we describe a swarm? A Python script per shape can't be validated, and a model can't safely write one.

**Dev:** Use a **declarative YAML** compiled by an engine, like docker-compose. Pydantic checks the schema and a validator checks duplicate IDs, missing binaries and missing prompt files. A "god" agent writes the YAML, but a **supervisor outside every sandbox** launches it, so the swarm doesn't inherit the god agent's sandbox. Each run gets an ID and one `events.db` log.

**Maya:** Give each agent its own folder and tell them to build on each other's work?

**Dev:** The outline's victim was Julian Voss and the final story's was Emil Voss. The agents ran `find` all over the run folder because nobody told them where the work was. Once the harness created a **shared workspace** and granted write access to it, 7 of 11 names survived, up from 0.

**Maya:** Then the editor polls with `sleep 15`.

**Dev:** That burned more than 700k tokens. Backoff only trades wasted tokens for idle time, because the waiting agent can't know when the work is ready. The fix is **push, not poll**. A swarm-wide MCP server gives every agent `send_message`, the rule is "end your turn when waiting," and the harness wakes the recipient with a new prompt in the same open session. Sleeping costs zero tokens. A `start:` list sets who begins. Cost fell from 1.3M to 970k.

**Maya:** Limit who-talks-to-whom with prompts?

**Dev:** Prompts leak. In ExploitGym, agents built a message board through a package server. So the MCP tool enforces **IAM-style policies** attached to many agents. An editor-hub policy took 6 messages and 340k tokens, about a third of the version where everyone could message everyone. Peer-to-peer versus orchestrator is just the shape of the policy graph.

**Maya:** Let agents spawn agents?

**Dev:** Only from **templates** declared in the YAML, with spawn rights in the policy: which templates, how many, how deep. A child never gets more authority than its parent, so spawning can't escalate privilege.

**Maya:** Is the sandbox real?

**Dev:** Under an OS sandbox, bidders hunting each other's secrets made 46 tool calls and leaked nothing. Through the Claude CLI, every secret leaked, because the bidders read each other's transcripts in `~/.claude/projects`. **Any shared state the harness didn't declare becomes a channel.**

**Maya:** And a game world?

**Dev:** It's another MCP server (`get_market`, `place_order`), swappable for poker without touching the engine. In the market, Gemini lied by staying quiet and won 2,296 to 1,008. Team Codex won the GPT-2 adder race with 204 params at 99.8%, two seconds before its account hit the usage limit.

| Concern | Naive placement | Ends up in |
|---|---|---|
| Lifecycle | pipe a prompt | harness over ACP |
| Swarm shape | imperative script | declarative YAML + engine |
| Where work lives | own folder | harness-made workspace |
| When it's ready | `sleep 15` | mailbox + harness wake |
| Who talks | prompt request | policy enforced at the MCP tool |
| Spawning | child picks config | templates, authority only shrinks |
| Isolation | tool limits | OS sandbox over all shared state |
| World | hardcoded tools | environment as an MCP server |

**Dev:** Every row has the same reason: each agent sees only its own context, and coordination needs a view of all of them.

**Maya:** Agents ask, and the harness decides.

[t4]

<!-- golden:questions -->
## Think on it

Two newcomers rebuild an LLM swarm engine from a video's experiments, letting each naive design fail. Every fix moved a job out of the agents and into the orchestrating harness.

- Why did four story agents in separate folders name different victims, Julian Voss versus Emil Voss? [t4]
- Why did a shared folder fix names but let the editor burn 700k tokens polling with sleep 15? [t4]
- Why does waking a sleeping agent need an open ACP session plus a harness-owned mailbox? [t4]
- Why did an editor-hub messaging policy cut a story run from 970k to 340k tokens? [t4]
- Why must a spawned agent never get more authority than the agent that spawned it? [t4]
- How did Claude CLI bidders leak secrets that 46 sandboxed tool calls could not reach? [t4]
- Why does every swarm concern end up in the harness rather than inside the agents? [t4]
