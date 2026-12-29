---
schema: 1
id: 2026-12-12-palantir-semantic-control-plane
title: "Palantir: a central semantic and control plane over federated data"
kind: blog
topic: Product Strategy
derived_from: convo/2026-12/2026-12-12-palantir-semantic-control-plane.md
captured: "2026-12-12T18:19:54Z"
source_sha256: 84e89beb4b961fd88ac04973474644ef5317b16d45108149411a41c124a402a1
---

# Palantir owns the meaning and the actions, and leaves the data where it is

**Questions**
- What is Palantir's Ontology, and why would I want Foundry?
- How did Palantir evolve?
- Is it centralized analytics on top of fragmented data systems?
- Does it run on Databricks, and where is it hosted?
- Is it a product or a services company?

**Pitch:** Palantir is a central semantic and control plane over federated data: one model of the business that people, apps and agents read through and act through.

**Context:** What Palantir actually is: how its Ontology works, how it evolved from Gotham to AIP, how it sits on Databricks and the clouds, and whether it's a product or services company.

**Caveat:** Details came from Google AI Mode answers and memory, so figures need checking.

## Exec summary
- **CEO:** Services-led growth: pay for engineers on site early, win lock-in, then earn product margins. The test is what remains when the customer leaves; Palantir keeps what it learned.
- **PM:** It fits large organizations with dozens of systems and governance that can't be skipped. It's far too much for one domain, at six to seven figures a year.
- **Architect:** Objects and links are the nouns, actions and functions the verbs. An agent never touches the database; it calls typed actions with validation, permissions and an audit log.

## Concepts
- **Ontology:** business objects, links and actions mapped onto raw tables.
- **Kinetic half:** the actions and functions, as opposed to the semantic half (objects and links).
- **Write-back:** a decision made in Palantir changes the source system.
- **Virtual table:** a pointer that queries data where it lives.
- **FDE:** an engineer who builds inside the customer's site; useful code goes back into the product.
- **Apollo:** the delivery system that runs one product in clouds, classified networks and disconnected sites.

## Explain it to a senior engineer
Storage and heavy compute stay in Databricks, Snowflake or the ERP; virtual tables push queries down to
them. On top sits an object model whose actions carry parameters, preconditions and write-back. Apps and
LLM agents use the same actions, so permissions and audit live in one place. The trade is cost, lock-in
and a long setup to model the business before anything pays off.

## Aha
- Write-back is the hinge. Trino plus a BI tool reads federated data; Palantir lets a decision change the source.
- A decade spent refining objects, links and actions became the tool list LLM agents needed.
- Palantir doesn't need to own data or infrastructure; it owns the layer where meaning and action live.

## Learnings
- An agent that can act only through typed actions inherits validation, permissions and audit for free.
- Palantir runs on top of Databricks, not instead of it: one stores and computes, the other holds meaning and actions.
- It went from a graph analysts searched, to a model that writes back, to a governed world agents act in.
- Product or service? Ask what's left when the customer leaves. A services client keeps the code; a Palantir client loses the platform.
