---
schema: 1
id: 2026-10-23-agent-governance-layers-and-the-converging-agent
title: Agent governance layers and the converging agent infra stack (Google, AWS, Vercel, Cloudflare)
kind: blog
topic: Agent Runtime
derived_from: convo/2026-10/2026-10-23-agent-governance-layers-and-the-converging-agent.md
captured: "2026-12-04T07:09:13Z"
source_sha256: 415a132eb764bfb1bef48be213fe137080449189ffcd58aca862c4e5712f9a4a
---

# Agent infra converges: session is the new request, the agent splits from its computer, governance sits at the tool gateway

**Questions**
- What does Google's governed layer for custom-built agents look like?
- Which similar platforms exist?
- Where is agent infrastructure converging?
- Where does agent governance actually get enforced?

**Pitch:** Google, AWS, Vercel and Cloudflare are building the same agent stack from their old abstractions: session as the unit of compute, microVM sandboxes with snapshots, harness split from tool machine, and two gateways, with governance enforced at the tool gateway.

**Context:** Cloud providers are building layers to govern the AI agents companies build, and the infrastructure underneath. This conversation compares Google, AWS, Microsoft, Vercel and Cloudflare to see where they converge.

## Exec summary
- **CEO:** The fight is over the agent directory (registry, identity, policy), as Active Directory was for identities; Microsoft leans ahead on org-wide inventory.
- **PM:** An admin sees every agent in one catalog; a security team blocks a call when the user asked to pay $400 and the agent calls $40,000.
- **Architect:** Sandbox (microVM/gVisor + snapshot) → durable session (actor or workflow) → model gateway and tool gateway → harness → registry/identity/policy.

## Concepts
- **Agent Registry:** Google's catalog where deployed ADK agents auto-register with version, framework and MCP tools.
- **Agent Gateway:** sits in the path of tool calls; its semantic governance policy checks a call against what the user asked.
- **New principal:** an agent acting for a user, logged as "agent A acting for user U".
- **Session as compute:** agents run minutes to hours mostly waiting on the model, so pricing and runtimes are built around sessions, not requests.
- **Harness vs tool machine:** the agent loop (brain) separated from the machine it acts on (hands).
- **Model gateway / tool gateway:** routing to models (near-commodity) vs routing to tools via MCP with identity and policy (strategic).
- **Managed harness:** a hosted agent loop with context and memory, sold as the product (ADK, AgentCore Harness, Agents SDK).

## Explain it to a senior engineer
Agent governance reuses IAM + API gateway + service catalog, but allow-lists fail because the risk is in the
arguments: an injected agent calls permitted tools with wrong intent, so the gateway compares the call to the
user's request, which is an LLM judging an LLM. Underneath, isolation is microVM or gVisor with warm pools and
snapshots, which also give fork and rewind. State lives either in an actor (Cloudflare DO, chatty agents) or a
workflow log (Vercel Workflow, auditable pipelines). Many dates and AWS/GKE details came from secondary blogs and are approximate.

## Aha
- Every vendor builds the same agent stack from its old abstraction: Google from Kubernetes, AWS from VMs/IAM, Vercel from serverless, Cloudflare from edge actors.
- Agent governance is IAM + API gateway + service catalog again, with a new principal (an agent acting for a user) and risk in the arguments: an injected agent calls permitted tools with wrong intent.
- The model gateway is near-commodity; the tool gateway (MCP, identity, policy) is strategic and is where agent governance gets enforced.
- The agent and its computer are splitting: harness (brain) separate from tool machine (hands), deciding where data lives.
- Sandbox snapshots matter more for fork and rewind of an agent's machine than for start-up speed.
- Everyone wants to own the agent directory, as Active Directory did for identities.

## Learnings
- Agent infra converges on: session as unit of compute, microVM/gVisor sandboxes with warm pools and snapshots (fork and rewind), two gateways, managed harness as the product.
- Google's governed layer: Agent Registry (auto-registration on deploy) plus Agent Gateway with semantic policy checking a call against what the user asked ($400 asked, $40,000 called → block).
- Judging intent at the agent gateway is an LLM judging an LLM, the least mature part of the stack.
- Agent governance will split in two layers: each cloud keeps enforcement near its runtime, while org-wide inventory and policy move to whoever owns identity.
- Agent state in an actor suits chatty agents; in a workflow log suits auditable pipelines; likely both survive.
- Compute providers add agent harnesses while model vendors add runtimes.
- Most of the agent attack surface is in MCP servers and tools, which the registry also covers.
- Cloudflare's agent stack is the cleanest (the agent is an actor, its sandbox hangs off it); Vercel's the most pragmatic (cheap stateless waiting plus checkpoint/resume).
