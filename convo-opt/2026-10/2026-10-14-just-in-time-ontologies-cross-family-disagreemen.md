---
schema: 1
id: 2026-10-14-just-in-time-ontologies-cross-family-disagreemen
title: "Just-in-time ontologies: cross-family disagreement turns agent misreadings into definitions"
kind: distilled
derived_from: convo/2026-10/2026-10-14-just-in-time-ontologies-cross-family-disagreemen.md
captured: "2026-12-04T07:09:13Z"
model: claude-opus-5-5
source_sha256: 520b4d70f6a0bddb7e2d3c8abb1a8165f97011cb26c01e8417f86bb430514bb6
---

### 1 · **user:**

https://www.youtube.com/watch?v=Fa3hQVIKShw

get the transcript

[t1, t3]

### 2 · **assistant:**

A 21-minute AI Engineer talk by Hrishi Olickel (Southbridge AI), from the auto-generated transcript. Its claim: because intelligence is now cheap, build a schema at the moment a decision is made, not ahead of time.

| Situation | What happens | Lesson |
|---|---|---|
| Define "customer" once, company-wide | Billing means whoever pays, support whoever calls, compliance whoever we're on the hook for | No customer exists apart from the question you're asking |
| Ohio campaign-finance entity resolution, 203,317 cases, projected ~$10k | Cost $795; checking took $545, first answers $128 | Put the budget into verification |
| Decision model says a confident "no" to all 9 household links | Rewriting only the question (what counts as enough evidence) flipped them to "yes" | The definition was the problem, not the model |
| Source stores loan amounts as negatives | Runs dropped the sign; a $784k net became $5.3M of debt, validated by multiple models | The model's prior is a schema of its own; reconciling totals don't prove correctness |
| Two model families cross-check 200 held-out families | They agreed on 194, none wrong; every error was in the 6 disagreements. Elsewhere, 4 families shared the same wrong sign convention | Cross-family disagreement locates errors; shared priors get past it |

The rules: schemas belong to decisions, not data; the model's prior is a fourth schema you didn't write (after source, storage and decision); separate the designer, worker and optimizer roles; spend most of the budget on checking; and every ontology is valid if it keeps its receipts.

[t4]

### 3 · **user:**

what does it mean " you should build a schema at the moment a decision is made, not ahead of time" ? give examples

you are saying schema is infered just in time from the facts, sources and decision

[t5, t7]

### 4 · **assistant:**

The talk's wording: *"Doing that merge when the decision space is known instead of ahead of time is what I mean by a just-in-time ontology"*, merging the context a fact was recorded in with the context of the decision that uses it.

| Data | Ahead of time | Just in time |
|---|---|---|
| Customer records | A `customer` table merged by email; a reseller buying for 40 users becomes one customer | **"Refund order #8812?"** needs `payer`, `payment_method`, `days_since_purchase`: the customer is whoever paid, so the reseller is right |
| The same records | Same table reused | **"Extend $50k more credit?"** needs `legal_entity`, `parent_guarantor`: now accounts #1 kept apart may merge |
| Temperature log | `{value, timestamp}` | Weather maps need device and location; the stored schema already dropped them |

An ahead-of-time schema bakes in one decision's interpretation and often throws away fields others need. It isn't recompute-every-time: the just-in-time schema is cached with its receipts and reused. Unlike schema-on-read, where a human writes a fixed view, a model interprets messy sources against the question. Fixed, frequent, regulated decisions (ledger, payroll) still suit ahead-of-time.

Yes on your summary, with refinements. The decision sets what's needed, the sources what's possible; anything missing shows up as a gap you can name. The inferring model's prior always mixes in, so an inferred schema is a hypothesis, checked by a second model family, a hand-checked slice and a list of errors all LLMs share. And it's iterated: the Ohio household definition took 12+ rounds.

**The schema is derived when the decision is known, from what the decision needs and what the sources hold, then checked against failures so the model's prior doesn't slip in.**

[t6, t8]

### 5 · **user:**

what exactly does schema mean ? what does it have to do with ontology

[t9]

### 6 · **assistant:**

A **schema** is the *shape* of data (fields, types, keys, constraints). An **ontology** is what it *means* (concepts, relations, rules for identity and membership). The talk uses them almost interchangeably.

| Case | Schema | Ontology |
|---|---|---|
| Billing and support have identical `customer` tables | Same | Different: payer vs caller. Why migrations "succeed" and still give wrong answers |
| `amount = -784000` vs `{amount: 784000, direction: "repayment"}` | Different | Same; ordinary ETL |
| An LLM stores `-784000` as `784000` | Still valid | Broken; the talk's main class of error |

Ontology decides what "customer" means; schema decides how that meaning gets stored. The talk's claim is that the first can't be fixed ahead of time, so the second shouldn't be either.

[t10]

### 7 · **user:**

so this is for data agents which can infer things wrongly. to improve them (as they are expected to run repeatedly) we are using cross model signal (the disagreements) to fish out wrong interpretations. with all the iterations we eventually set a good ontology for our decisions ?

[t11]

### 8 · **assistant:**

Mostly yes, with four corrections.

1. **Disagreement is one signal of three:** a failure surface set before starting (hand-checked slice), cross-family disagreement (cheap, points where to look), and a list of errors all LLMs share, which disagreement can't catch.
2. **What gets fixed is the definitions, not the models.** Each of the 12+ rounds settled one definition. Disagreement points at an ambiguity in the ontology; making it explicit is how the ontology gets built.
3. **You end with one ontology per decision class**, not one good one. Donor entity resolution gets reused for the next state at near-zero audit cost; a credit decision over the same donors builds a different one.
4. **After it's correct, iterations go on cost.** A hill-climber agent does "Pareto surfing", swapping in cheaper models against verified results. That's how $10k became $795.

Data agents get meaning wrong because of their priors. We catch it with a failure surface, cross-family disagreement and shared-error checks. Each catch becomes an explicit definition, and over iterations that gives a verified ontology *for that decision class*, reused and made cheaper.

[t12]

### 9 · **user:**

just the simulation aspect of the above

[t13]

### 10 · **assistant:**

*Ana and Ravi run an agent that turns 400k vendor invoices into a weekly spend ledger. Last week's total was $2.1M too high and no check flagged it.*

**Ana:** Credit notes are negative in the source. The agent decided the minus sign was a formatting artifact. Row counts matched and the schema validated. A bigger model did the same thing and *defended* it.

**Ravi:** Then have the model check its own work.

**Ana:** It'll say yes. It's checking against the same belief that made the mistake.

**Ravi:** So the checker has to *believe different things*. A model from another lab. We only look where they disagree.

**Ana:** On 200 hand-checked invoices they agree on 191, all correct. Every error is in the 9 disagreements.

**Ravi:** Six are credit notes. **Our instructions never said what a credit note means.**

**Ana:** So the fix is one sentence: "a credit note reduces spend; keep the sign." Now 198 agree.

**Ravi:** The other 2 still have both models wrong: both read "net 30" as a discount. Disagreement can't catch that.

**Ana:** Then that goes on a list of mistakes all models make, with its own check. And **the baseline has to exist before the first run.**

*Later, in a budget review, a VP Finance wants to cut the checking ($545 vs $128) and force one donor model on every team.*

**Mei:** The $545 found the loan bug that turned $784k into $5.3M. The second opinion must come from a *different family*; distilled pairs disagree too rarely. And one model for everyone means someone's question gets the wrong definition. New *kinds* of question need new rounds; the same question in the next state costs near zero.

**Dan:** Then budget the checking explicitly, and show me which definition each fix added. If the list of definitions stops growing, the checking budget comes down.

[t14]

<!-- golden:questions -->
## Think on it

A conference talk argues that data should get its structure when a decision is made, not in advance, now that AI is cheap. This conversation unpacks how, and how disagreement between models finds errors.

- Billing, support and compliance each mean something different by "customer": can one definition serve all? [t1–t4]
- Why does a schema designed in advance quietly drop fields other decisions need? [t5–t8]
- A schema is data's shape and an ontology its meaning: why does that matter? [t9–t10]
- Why does a model checking its own work agree with its own mistake? [t13–t14]
- Why do two models from different labs disagree right where the errors are? [t3–t4, t11–t12]
- Why can't disagreement catch a mistake that every model shares? [t12, t14]
- Why spend more on checking ($545) than on the first answers ($128)? [t4, t14]
