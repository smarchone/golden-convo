---
schema: 1
id: 2026-10-23-agent-governance-layers-and-the-converging-agent
title: Agent governance layers and the converging agent infra stack (Google, AWS, Vercel, Cloudflare)
kind: distilled
derived_from: convo/2026-10/2026-10-23-agent-governance-layers-and-the-converging-agent.md
captured: "2026-12-04T07:09:13Z"
model: claude-opus-5-5
source_sha256: 415a132eb764bfb1bef48be213fe137080449189ffcd58aca862c4e5712f9a4a
---

### 1 · **user:**

i think google has a governed layer for managing custom built agents.
help me feel what it looks like.

lets also explore similar platforms

[t1]

### 2 · **assistant:**

Yes: the **Gemini Enterprise Agent Platform**. Its governed layer is an **Agent Registry** and an **Agent Gateway**, with an identity for every agent.

- **Builder:** deploy an ADK agent and it appears in the registry automatically, with version, framework and MCP tool names. No form.
- **Admin:** one console listing every agent in the org, like an app catalog where each entry declares what it can *do*.
- **Security:** the gateway sits in the path of tool calls. Its **semantic governance policy** checks a proposed call against what the user asked: "user asked to pay $400; call says $40,000" → block.

It's IAM + API gateway + service catalog again, with two changes. **The principal is new:** an agent acts *for* a user with unpredictable judgment, so audit logs record "agent A acting for user U". **The risk sits in the arguments:** a prompt-injected agent calls *permitted* tools with *wrong* intent, which allow-lists can't see. Judging intent is an LLM judging an LLM, the least mature part of the stack. The registry also covers MCP servers and tools, where most of the attack surface is.

| Platform | Scope | Distinctive bit |
|---|---|---|
| **Google Gemini Enterprise Agent Platform** | Own cloud, plus partner agents | Semantic policy at the gateway; auto-registration on deploy |
| **AWS Bedrock AgentCore + Agent Registry** | Own cloud | Runtime, identity, gateway and policy on tool calls |
| **Microsoft Agent 365** | Cross-cloud | Extends Entra identity to agents; AWS/GCP sync still in preview |
| **ServiceNow AI Control Tower** | Cross-platform, GRC-flavoured | ~30 connectors; publishes its agents *into* Agent 365 |
| **Traccia, Lyzr, etc.** | Vendor-neutral | Aiming at the gap between hyperscalers |

Everyone wants to own the **agent directory**, as Active Directory / Entra did for identities. Expect two layers: each cloud keeps enforcement near its runtime, while org-wide inventory and policy move to whoever owns identity, today leaning Microsoft. Google details come from Google's docs; much of the rest comes from vendor comparison blogs with conflicting dates, so treat those as likely, not confirmed.

[t2]

### 3 · **user:**

lets compare the infra/platform primitive for agents by google, vercel, cloudflare etc..
i want to see the direction the industry is converging

[t3]

### 4 · **assistant:**

Everyone is building the same stack from different starting points. The unit of compute is moving from the **request** to the **session**, and the product from compute to a **managed harness**.

| Primitive | Google | AWS | Vercel | Cloudflare |
|---|---|---|---|---|
| **Unit of compute** | Agent Engine / Cloud Run; GKE Sandbox | microVM per session | Fluid compute (pay for active CPU) | Durable Object: one actor per agent |
| **Code sandbox** | gVisor, warm pools | Code Interpreter + Browser | Firecracker microVM, snapshots | Sandbox SDK 1.0: container owned by the DO |
| **Durability** | Agent Engine sessions | Runtime sessions | Workflow SDK: checkpoint and resume | DO storage + alarms |
| **Tool gateway / MCP** | Agent Gateway (semantic policy) | AgentCore Gateway | lighter; write it yourself | McpAgent |
| **Identity / registry** | Agent Registry | AgentCore Identity, Agent Registry | thin | thin |
| **Managed harness** | ADK + Agent Platform | AgentCore Harness | Vercel Agent (beta) | Agents SDK |

Each extends the abstraction it already had: Google Kubernetes, AWS VMs/IAM, Vercel serverless, Cloudflare edge actors. Cloudflare's is the cleanest (the agent *is* an actor and its sandbox hangs off it); Vercel's the most pragmatic (stateless functions made cheap while waiting, plus checkpoint/resume).

Where it's converging:
1. **Session is the new request.** Agents run for minutes to hours, mostly waiting on the model; everyone re-priced around that.
2. **Isolation means microVM or gVisor, made fast with warm pools and snapshots.** Snapshots also give fork and rewind of an agent's machine, which will matter more than speed.
3. **The agent and its computer are splitting.** Harness and tool machine separate (Cloudflare: DO = brain, container = hands), which decides where data lives and who sees the logs.
4. **Two gateways.** The model gateway is near-commodity; the tool gateway (MCP, identity, policy) is strategic, and it's where governance gets enforced.
5. **The managed harness is the product.** Compute providers add harnesses; model vendors (Claude Managed Agents, OpenAI Agents API) add runtimes.

```
┌─────────────────────────────────────────────┐
│ Registry · Identity · Policy (governance)    │  ← hyperscalers / Microsoft fight here
├─────────────────────────────────────────────┤
│ Harness (loop, context, memory)              │  ← model vendors vs. platforms
├──────────────────────┬──────────────────────┤
│ Model gateway        │ Tool gateway (MCP)   │
├──────────────────────┴──────────────────────┤
│ Durable session (actor / workflow)           │
├─────────────────────────────────────────────┤
│ Sandbox: microVM/gVisor + snapshot/fork      │
└─────────────────────────────────────────────┘
```

Open questions: will the harness standardise (if so, runtimes become a commodity), and does state live in an actor or a workflow log? Actors suit chatty agents, logs suit auditable pipelines; likely both survive. Several AWS, GKE and managed-agent dates come from secondary blogs and are approximate.

[t4]

<!-- golden:questions -->
## Think on it

Cloud providers are building layers to govern the AI agents companies build, and the infrastructure underneath. This conversation compares Google, AWS, Microsoft, Vercel and Cloudflare to see where they converge.

- When an agent acts for a user, why must the log record both of them? [t1–t2]
- An injected agent pays $40,000 instead of $400 with allowed tools: how is that caught? [t2]
- Why does every vendor want to own the directory of a company's agents? [t2]
- Agents run for hours, mostly waiting: why is the session the new unit of compute? [t3–t4]
- Why are platforms splitting the agent from the computer it works on? [t4]
- Why is the gateway to tools strategic while the gateway to models is a commodity? [t4]
