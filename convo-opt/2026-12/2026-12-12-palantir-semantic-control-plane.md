---
schema: 1
id: 2026-12-12-palantir-semantic-control-plane
title: "Palantir: a central semantic and control plane over federated data"
kind: distilled
derived_from: convo/2026-12/2026-12-12-palantir-semantic-control-plane.md
captured: "2026-12-12T18:19:54Z"
model: claude-opus-5-5
source_sha256: 84e89beb4b961fd88ac04973474644ef5317b16d45108149411a41c124a402a1
---

### 1 · **user:**

what is palantir ontology

why would i want to use palantir foundry ? [t1, t3]

### 2 · **assistant:**

The Ontology is the core of Foundry. It maps raw tables onto **business objects** that people, apps and LLMs work with, instead of rows and SQL.

| Part | Code analogy |
|---|---|
| Object types (`Aircraft`, `Order`), backed by datasets | Classes |
| Properties | Fields |
| Link types (`Order → Customer`) | Relations |
| Action types: parameters, validation, submission criteria, write-back | Methods with preconditions |
| Functions (TypeScript or Python) | Domain logic |

The nouns (objects, links) are the **semantic** half. The verbs (actions, functions) are the **kinetic** half. In AIP an LLM never touches the database: it can **only act through typed actions**, each wrapped in validation, permissions and an audit log.

**Who Foundry is for:** large organisations with data spread over dozens of systems, where governance can't be skipped (lineage, row- and column-level security, classified environments), and which want operational apps and LLM agents on live data quickly.

**Why not:** contracts of six to seven figures a year, lock-in, a proprietary platform, and too much setup for a single domain. [t2, t4]

### 3 · **user:**

extract how palantie evolved [t5]

### 4 · **assistant:**

It went from a graph that analysts searched, to a model of the business that writes back, to a governed world model that AI agents act in.

| Era | Platform | What it added |
|---|---|---|
| 2003–2009 | Gotham | A knowledge graph of entities, events and relationships, analysed by people |
| 2010–2015 | Metropolis | Finance and risk analysis, still analytical |
| 2016–2022 | Foundry | **The Ontology** over data left where it lives, with **bidirectional write-back** |
| In parallel | Apollo | Continuous delivery to cloud, on-prem, classified and edge environments |
| 2023 onward | AIP | **LLMs anchored to the Ontology**, acting under permission guardrails |

Three shifts made each step possible:
1. **Analytical to operational (2016):** write-back is the hinge.
2. **The Ontology as the asset:** a decade of refining objects, links and actions put Palantir in position when LLMs arrived.
3. **FDEs (forward-deployed engineers) as the delivery engine:** code built on-site was folded back into the product.

These details come from Google AI Mode answers and are worth checking. [t6]

### 5 · **user:**

so palantie is centralized analaytics (operations, financial etc..) on top of federated/fragmented data systems ? [t7]

### 6 · **assistant:**

Mostly yes, with two corrections. The data does stay federated (virtual tables, compute pushdown), and the meaning is centralised in one Ontology.

- **It's operations, not just analytics.** BI on federated data is basically Trino plus Looker. Palantir adds actions and write-back, so a decision made in Palantir changes the source ERP.
- **It centralises control as well as meaning.** Permissions, PII markings and lineage sit over every source, and AIP agents act through the same layer.

> Palantir is a **centralised semantic and control plane over federated data**. It has one model of the business that people, apps and AI agents read through *and act through*.

| Tool | What it centralises |
|---|---|
| Trino | Federated queries, read-only |
| dbt Semantic Layer / Cube | Metrics, read-only |
| Fabric IQ | An ontology, mostly for reading and AI grounding |
| Palantir | Ontology plus actions plus governance, read and write |

[t8]

### 7 · **user:**

does palantir operate on databricks /

whre does palantir host their systems ? [t9, t11]

### 8 · **assistant:**

**Palantir runs on top of Databricks rather than replacing it.** Foundry's virtual tables query Databricks tables where they live, and Ontology objects can be backed by Databricks data without a copy. The two companies announced a partnership in 2025 (from memory; verify the scope).

| Layer | Owner |
|---|---|
| Storage, pipelines, heavy compute, ML training | Databricks |
| Meaning, actions, write-back, apps, governed agents | Palantir |

**Hosting follows the same logic.** Palantir runs as managed SaaS mainly on AWS (also Azure and GCP), in the customer's own cloud, in government and classified regions, on-prem and air-gapped, and at the edge. Apollo is what lets one product run everywhere, including disconnected sites.

Palantir doesn't need to own the data or the infrastructure. It owns the software layer (meaning, actions, deployment) and runs wherever the data and the compliance rules are. [t10, t12]

### 9 · **user:**

is palantir a product or service based company ? [t13]

### 10 · **assistant:**

**A product company that uses a services-heavy way to land customers.**

- **Product:** revenue comes from subscriptions, not billable hours. Palantir keeps the IP and folds field code back into the platform. Margins are software-like (around 80%, worth verifying), and revenue grows faster than headcount.
- **Looks like services:** FDEs build pipelines, Ontologies and apps on-site. Critics long called it "consulting dressed as software". AIP bootcamps are partly meant to cut that dependence.

The usual label is **services-led growth**: pay services margin early to win and lock in customers, then earn product margin.

**The test:** when the customer leaves, what remains? With TCS, the customer keeps custom code. With Palantir, the customer loses the platform, and Palantir keeps everything it learned for the next customer. [t14]

<!-- golden:questions -->
## Think on it

What Palantir actually is: how its Ontology works, how it evolved from Gotham to AIP, how it sits on Databricks and the clouds, and whether it's a product or services company.

- Why does Palantir's Ontology let AIP's LLMs act only through typed actions, never raw database access? [t2]
- Why was Foundry's 2016 write-back to source ERPs the hinge from analytics to running operations? [t6]
- How is Palantir a centralised control plane over federated data, not just Trino plus Looker? [t8]
- Why does Palantir sit on Databricks as the semantic plane instead of owning storage? [t10]
- How does Apollo let one Palantir product run in clouds, classified networks and air-gapped edge sites? [t12]
- If FDEs build on-site like TCS, why does Palantir still count as a product company? [t14]
