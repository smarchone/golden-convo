---
schema: 1
id: 2026-12-12-palantir-semantic-control-plane
title: "Palantir: a central semantic and control plane over federated data"
why: "Palantir is a central semantic and control plane over federated data: one model of the business that people, apps and agents read and act through."
why_source: suggested
harness: claude-code
harness_version: 2.1.346
model: claude-opus-5-5
session_id: ca83d825-221f-48c0-89b2-77e2496a1932
source_path: ~/.claude/projects/-Users-smarch-Documents-proj-claude-spark-ideas/ca83d825-221f-48c0-89b2-77e2496a1932.jsonl
started: "2026-12-12T17:37:14.378Z"
captured: "2026-12-12T18:21:39Z"
cwd: ~/Documents/proj/claude/spark/ideas
turns: 14
complete: true
golden_turns: [6, 8, 14]
labels: [platforms, competitive-analysis, origin-story, context-infra]
status: raw
---

### 1 · **user:**

what is palantir ontology

### 2 · **assistant:**

## Palantir Ontology

It's the core layer of Palantir Foundry, their data platform. It maps a company's raw tables onto **business objects** that apps, people and LLMs work with, instead of rows and SQL.

**What it's made of**

| Part | What it is | Code analogy |
|---|---|---|
| **Object types** | `Aircraft`, `Order`, `Patient`, each backed by one or more datasets | Classes |
| **Properties** | Typed fields on an object | Fields |
| **Link types** | `Order → Customer`, `Flight → Aircraft` | Relations or foreign keys |
| **Action types** | `reassignFlight(...)`: parameters, validation rules, submission criteria, side effects such as writeback or webhooks | Methods with preconditions |
| **Functions** | TypeScript or Python logic that runs over objects | Domain logic |
| **Interfaces** | Shared shapes across object types | Interfaces |

Palantir describes two halves:
- **Semantic:** nouns. Objects, properties and links.
- **Kinetic:** verbs. Actions and functions that change the world.

Their AI product, AIP, doesn't let an LLM touch the database directly. The LLM sees the Ontology and can **only act through typed actions**. Validation, permissions and an audit log wrap every change. That's an industrial version of "semantic layer as the interface to an LLM."

### 3 · **user:**

why would i want to use palantir foundry ?

### 4 · **assistant:**

Foundry is enterprise software. It's worth its cost for a specific kind of buyer.

**Who it's for**
- **Large organisations with data in dozens of systems** (ERP, MES, CRM, spreadsheets) that need one model of the business on top. Think airlines, defence, pharma, manufacturing.
- **Places where governance can't be skipped:** row- and column-level security, data lineage, audit trails, classified environments. That is Palantir's real moat.
- **Teams that want operational apps quickly.** Once the Ontology exists, building dashboards, workflows and LLM agents (through AIP) on top is fast.
- **Organisations that want LLMs acting on live data safely,** through governed actions rather than raw database access.

**Why not**
- **Cost:** enterprise contracts, typically six to seven figures a year.
- **Lock-in:** your Ontology, apps and logic all live inside their platform.
- **Proprietary:** you can't fork it or extend its core model.
- **Heavyweight:** too much setup for a single domain or a prototype.

### 5 · **user:**

extract how palantie evolved

### 6 · **assistant:**

## How Palantir evolved, from your Aug 9 research

**In one line:** a graph that analysts searched, then a model of the business that can write back, then a governed world model that AI agents act in. At each stage it cared more about what the data *means* and how to act on it than where it's stored.

| Era | Platform | Problem | System answer | Output |
|---|---|---|---|---|
| **2003–2009** | Gotham | Intelligence data siloed in incompatible formats (phone logs, wire transfers, imagery) | A central knowledge graph of **entities, events and relationships** | Investigation by analysts on a visual canvas |
| **2010–2015** | Metropolis (originally Palantir Finance) | Banks needed trading, risk and insider-threat analysis (JPMorgan, Thomson Reuters) | Combine commercial, proprietary and public data | Still analytical: used by desk analysts, not to run operations |
| **2016–2022** | Foundry | Enterprises had to coordinate thousands of moving parts across ERPs and factory floors | **The Ontology:** a model of the whole business built over data left where it lives, with hundreds of connectors and **bidirectional write-back** | Operational: "re-route the supply chain now", with the change written back to the ERP (Airbus, BP) |
| **In parallel** | Apollo | Shipping updates to SaaS, on-prem, classified and edge environments | Deployment kept separate from the apps; autonomous continuous delivery | Zero-downtime upgrades across isolated environments |
| **2023 onward** | AIP | Pointing an LLM at raw data through RAG led to hallucinations | **The LLM is anchored to the Ontology** and treated as a reasoning engine inside a governed world model | Agents that analyse, write back and run multi-step operations under permission guardrails |

**Three shifts that made each step possible**
1. **Analytical to operational (2016):** before, it answered "what happened and who did it". After, it answered "what should we do right now". Write-back is the hinge.
2. **The Ontology as the asset:** about a decade of refining objects, links and actions put Palantir in position for LLMs when they arrived.
3. **FDEs as the delivery engine:** engineers embedded on-site wrote production code, and what they built was folded back into the core product.

These details come from Google AI Mode answers, so check them against primary sources before you rely on them.

### 7 · **user:**

so palantie is centralized analaytics (operations, financial etc..) on top of federated/fragmented data systems ?

### 8 · **assistant:**

**Mostly yes, with two corrections.**

**What's right**
- **The data stays federated.** It connects to data lakes, ERPs and CRMs through virtual tables and compute pushdown, and can optionally copy data in.
- **The semantics are centralised.** There's one Ontology, so "Customer", "Flight" and "Part" mean the same thing everywhere.

**Correction 1: it's operations, not just analytics.** The 2016 shift was exactly this. A BI tool on federated data is basically Trino plus Looker. Palantir adds **actions and write-back**: a decision made in Palantir changes the source ERP. That's how it went from showing what happened to running the business.

**Correction 2: it centralises control as well as meaning.** Governance (permissions, PII markings, lineage) sits on top of every source, and AIP agents act through that same layer.

**A sharper one-liner:**

> Palantir is a **centralised semantic and control plane over federated data**. It has one model of the business that people, apps and AI agents read through *and act through*.

Compared with neighbours from your research:
- **Trino:** federated *queries*. Read-only and SQL-shaped.
- **dbt Semantic Layer / Cube:** centralised *metrics*. Read-only.
- **Fabric IQ:** centralised *ontology*, mostly for reading and AI grounding.
- **Palantir:** centralised *ontology plus actions plus governance*. Read and write.

### 9 · **user:**

does palantir operate on databricks /

### 10 · **assistant:**

**Yes. Palantir runs on top of Databricks rather than replacing it.**

- **Virtual Tables:** Foundry can point at Databricks tables (Delta and Unity Catalog) and query them where they live, using compute pushdown. Your Aug 9 research named Databricks explicitly as a source.
- **A formal partnership:** Palantir and Databricks announced one in 2025. It integrates Unity Catalog with Foundry and AIP, aiming at zero-copy access and governance that stays in sync between the two. *I'm working from memory here; check their announcements for the current scope.*
- **Ontology backed by Databricks:** Ontology objects can be backed by Databricks data, so a `Customer` object reads its history straight from a Databricks pipeline without a duplicate copy.

**How the work splits**

| Layer | Owner |
|---|---|
| Storage, pipelines, heavy compute, ML training | Databricks (Delta, Lakeflow, Spark) |
| Meaning, actions, write-back, operational apps, governed AI agents | Palantir (Ontology, Workshop, AIP) |

So the common enterprise pattern is **Databricks as the data plane and Palantir as the semantic and control plane**. I believe Snowflake has a similar arrangement, but verify that.

This also confirms your earlier framing: Palantir increasingly doesn't need to own the data, only its meaning and the actions taken on it.

### 11 · **user:**

whre does palantir host their systems ?

### 12 · **assistant:**

**Mostly on the big public clouds, plus customers' own on-prem and air-gapped environments, with Apollo deploying to all of them.** This answer is from my general knowledge, not your research, so check the details.

**Deployment models**

| Model | Where it runs | Typical customer |
|---|---|---|
| **Palantir-managed SaaS** | Palantir's own accounts on public clouds, mainly **AWS**, also Azure and GCP | Most commercial Foundry and AIP customers |
| **In the customer's cloud** | The customer's own AWS, Azure, GCP or Oracle tenancy | Enterprises with data-residency or control requirements |
| **Government cloud** | AWS GovCloud, Azure Government, classified regions (Secret, Top Secret) | US DoD and intelligence; accreditations such as FedRAMP High and IL5/IL6 |
| **On-prem and air-gapped** | The customer's data centres, with no internet connection | Defence and classified networks |
| **Edge** | Vehicles, ships, field servers | Military operations |

**How one product runs everywhere: Apollo.** It handles continuous delivery across all of these environments, including disconnected ones. That's why Apollo appears as its own era in the evolution table: without it, Palantir couldn't operate in that many isolated places.

**Cloud partnerships (from memory, worth verifying):**
- AWS is the longest-standing partner.
- Microsoft for Azure Government and classified regions (2024).
- Oracle Cloud (2024).
- Google Cloud.

**How this fits your model:** Palantir doesn't need its own infrastructure. It owns the software layer (meaning, actions, deployment) and runs wherever the data and the customer's compliance rules require. It's the same pattern as Databricks.

### 13 · **user:**

is palantir a product or service based company ?

### 14 · **assistant:**

**Palantir is a product company that uses a services-heavy way to land customers.**

**Why it counts as a product company**
- **Revenue comes from software subscriptions** (Foundry, AIP, Gotham), not billable hours.
- **Palantir keeps the IP.** Code that FDEs write in the field gets generalised back into the core platform. *← your Aug 9 research (FDE vs TCS)*
- **Gross margins are software-like.** I believe they're around 80%, which is far above IT services firms like TCS or Infosys. Worth verifying.
- **Revenue grows without headcount growing at the same rate.** TCS has to add engineers to add revenue; Palantir doesn't.

**Why it looks like a services company**
- **FDEs sit on-site** and build pipelines, Ontologies and apps for each customer.
- **For years critics called it "consulting dressed as software,"** because every deployment was heavily custom.
- **Bootcamps:** with AIP, Palantir started short, hands-on workshops in which customers build a use case themselves, partly to cut that services dependence.

**The usual label for this is "services-led growth"** (a phrase from a16z). You invest in services margin early to win customers and lock them in, then earn product margin over time. *← your research*

**The test you can apply:** when the customer leaves, what remains?
- With TCS, the customer keeps custom code.
- With Palantir, the customer loses the platform, and Palantir keeps everything it learned for the next customer.
