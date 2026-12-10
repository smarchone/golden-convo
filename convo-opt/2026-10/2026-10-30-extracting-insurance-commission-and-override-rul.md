---
schema: 1
id: 2026-10-30-extracting-insurance-commission-and-override-rul
title: "Extracting insurance commission and override rules from PDFs/images/XLS: six approaches, failure modes, and the simplest build with costs"
kind: distilled
derived_from: convo/2026-10/2026-10-30-extracting-insurance-commission-and-override-rul.md
captured: "2026-12-04T07:10:00Z"
model: claude-opus-5-5
labels: [private]
source_sha256: 2f76fa7e22eefc61e2319e2b5efdcb0b0b10b4be59a4899a6729e422f983aa69
---

### 1 · **user:**

i want to use commission rules from insurance pdf documents. give me everything about how to extract them. do a research on this. find possible solutions that people follow. give me a technical summary of each solution. consider cost, accuracy and completeness.

[t1]

### 2 · **assistant:**

Extracting a commission *table* is easy; extracting the *rules* is hard. Contracts hold rate grids (product, issue age, premium band, policy year, state), conditions buried in footnotes ("not applicable in NY"), hierarchy overrides (agent, GA, MGA, IMO), clawbacks, and amendments that supersede rows by date. That's three problems: **parsing** the PDF, **structuring** it into typed rules, and proving **completeness**, which most tools ignore. Most vendor "commission AI" handles statements (what was paid), not contracts (the rules).

| Approach | Cost | Accuracy | Completeness | Verdict |
|---|---|---|---|---|
| 1. Manual keying into a comp rules engine | High, linear in docs | Good with maker-checker | Best: a human reads footnotes | The baseline; keep the engine as the target |
| 2. Template OCR per carrier | ~1¢/page plus template upkeep | High on known layouts only | Poor: prose is invisible | Statements, not contracts |
| 3. Layout parser (Docling, Reducto, Azure, Textract) → LLM with schema | Free to ~5¢/page + LLM | High on tables; footnotes get split off | Medium | The workhorse |
| 4. Multimodal LLM reads pages directly | A few cents/page | Competitive; links footnotes on the page | Good per page, drops rows on long docs | Fastest prototype, strong cross-check |
| 5. Vertical SaaS (Nomad Data, Photon, Cassidy…) | Enterprise, unpublished | Unverified | Unverified | Bake-off on 20–30 of your contracts |
| 6. Compile rules to code and back-test against past statements | Engineering up front | The only measured accuracy | Catches rules a reviewer would miss | The step most teams skip |

Research warns that LLMs fill templates at ~98% but extract obligations at ~71%, and conditional rules behave like obligations, so check the prose-to-rule step by execution, not more prompting.

For production, combine 3, 4 and 6: parse two ways, structure into a strict schema where every rule cites page and quote, diff the two paths, run validators (contiguous bands, every footnote bound to a rule, override spreads ≥ 0), resolve amendments by date, and back-test. Keep a coverage ledger: every table and paragraph is mapped to a rule or marked as not one. Chunk per table, never per document. No published benchmark covers contract-to-rule extraction, so your own labelled set plus back-testing is the only number to trust.

[t2]

### 3 · **user:**

what are  merged cells, multi-level headers, scans and rotated pages.

[t3]

### 4 · **assistant:**

A PDF has no tables, only text at coordinates and lines, so parsers rebuild the grid from geometry. These four break that rebuild, silently:

- **Merged cells:** "Term Life 20" printed once across two rows lands in one row; the other rule has no product. Fix: fill values down using the parser's spans.
- **Multi-level headers:** under "Target Premium" and "Excess Premium" both have a "Yr 1" column. Flattened, target (100%) and excess (4%) swap undetectably. Fix: build the full header path (`Target Premium > Yr 1`).
- **Scans:** pixels, no text layer (`pdffonts` lists no fonts). OCR turns `1.5%` into `15%`, and handwritten amendments carry the most important information.
- **Rotated pages:** wide grids printed landscape. Without detection, columns read as rows or the whole table is skipped with no error.

| Problem | Caught by |
|---|---|
| Merged cells | Required-field check, fill-down |
| Multi-level headers | Schema forces `basis` + `policy_year`; plausibility (100% excess is a red flag) |
| Scans | Range checks, parser vs vision diff, back-testing |
| Rotated pages | Coverage ledger, per-page orientation detection |

A vision LLM handles merged cells, nested headers and rotation better because it sees the layout, but still misreads poor scans.

[t4]

### 5 · **user:**

im wrking on contract a dn overriding schedules for insurance commission rules pdfs/images/xls.
whats the simplest thing that i can build that works and how much ot would cost cost.

[t5]

### 6 · **assistant:**

One Claude call per document filling a strict JSON schema, about 100 lines of checks, and a review screen with the source page beside the extracted rows. No parsing vendor, rules engine or agent framework for version 1.

```
upload ─┬─ PDF   → send directly to Claude (text + page image)
        ├─ image → send as image
        └─ XLS   → pandas/openpyxl → text (forward-fill merges, join header paths)
   ▼ Claude Opus 5.5 + structured output
   ▼ checks in code
   ▼ review: page left, rows right, approve or edit
   ▼ Postgres rules table (source page + verbatim quote)
```

The schema gives each rule product, states, age/premium/policy-year ranges, `basis`, `hierarchy_level`, `rate_type` (commission or override), `rate`, `override_calc`, conditions, footnote refs, `source_page`, `source_quote` and confidence, plus an `unmapped_content` list where the model says what it decided wasn't a rule. Citations can't be combined with structured outputs, so the source goes in the schema. For overrides, store both levels and compute the spread yourself.

Checks: required fields, no gaps or overlaps in bands, plausible rates (catches 1.5% → 15%), every footnote marker bound, upline ≥ downline, and row counts (exact for XLS; a PDF table page with zero rules gets flagged).

| | 500 docs/yr | 5,000 docs/yr |
|---|---|---|
| Opus 5.5 API (~$0.30–0.40 per 20-page doc; Batch halves it) | ~$200 | ~$2,000 |
| Hosting | ~$20–50/mo | ~$50–150/mo |
| Human review (~10–20 min/doc vs 1–3 hrs keying) | ~80–170 hrs | ~800–1,700 hrs |
| Build | 1–2 engineer-weeks | same |

Review time is the cost, not the model, so use Opus. Add a layout parser when scans fail checks, a second extraction pass when errors slip through, and statement back-testing as soon as you have statement data (the biggest accuracy gain). Before building, hand-label 20 real documents (contracts, override schedules, a few scans and XLS) and score field-level accuracy: about a day and under $10.

[t6]

<!-- golden:questions -->
## Think on it

Insurance carriers publish commission rules as PDFs, scans and spreadsheets, and someone must turn them into rules a system can run. This conversation compares methods and sizes the simplest build.

- Why is extracting commission rules harder than extracting the commission table? [t1–t2]
- Why do almost no tools prove that no footnote or rule was missed? [t2]
- How do merged cells and two-row headers silently swap commission rates? [t3–t4]
- Which check catches a 1.5% rate misread as 15%? [t4, t6]
- Why is one Claude call per document, plus code checks and a review screen, enough? [t5–t6]
- If human review costs more than the model, why use the best model? [t6]
- Why hand-label 20 real documents before building anything? [t6]
