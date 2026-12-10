---
schema: 1
id: 2026-10-20-document-to-schema-extraction-where-every-value
title: "Document-to-schema extraction where every value is provable: dual readers, cell pointers, vendor reality check, classical+LLM hybrid"
kind: distilled
derived_from: convo/2026-10/2026-10-20-document-to-schema-extraction-where-every-value.md
captured: "2026-12-04T07:10:00Z"
model: claude-opus-5-5
labels: [private]
source_sha256: 630ca45d6856ceef10641cce8c3cf1aa9bdca89170c43d1c4fa1e14fa4481cd1
---

### 1 · **user:**

i have documents in differnet formats. pdf, images, xls, images in pdf, images in xls etc.. i want to extract rules (data) from it into structured schema for downstream usecases.
im thinking a document extraction and llm for filling the gaps + with schema match validation.
help me ideate.

[t1]

### 2 · **assistant:**

**CEO:** You're building a rule compiler, not document extraction. Format is a distraction; the hard part is semantics. Every field gets a pointer back to the exact pixel or cell it came from. That provenance is the product.

**PM:** What breaks when one rule is wrong? If a wrong rule slips downstream silently, this is a liability, not an accelerator.

**Architect:** Schema validation checks shape, not truth: `{"limit": 5000}` passes when the document says 50,000. "LLM fills the gaps" is hallucination with a nicer name. Gaps should be **flagged with a source citation**, never quietly filled.

[t2]

### 3 · **user:**

schema is fixed.
rules are key values from tables or forms etc.
wrong inference means financial loss

i was thinking of using docling for files to json.

[t3, t5]

### 4 · **assistant:**

**CEO:** Then it's **slot filling against a known form**, and the LLM never *invents* a value. An empty slot is a success; a wrong slot is a loss. Docling is your normalizer and reader A, not the product. And the LLM's job is to **pick a cell ID, not output the number**: the value is copied from Docling's cell. The quiet killer is **context loss**: "($ in thousands)" in a header means a 1000× loss that passes schema validation every time.

**PM:** The promise is "**every number we hand you, we can prove**." Docling keeps page numbers and bounding boxes, exactly the crop your reviewer needs, so don't flatten to markdown. One metric: the **auto-accept rate at ~zero error**. Start at 30% and grow it.

**Architect:** **The extractor can't grade its own work.** Pair Docling with an independent vision-LLM reader B, auto-accept only when they agree and the value is literally in the source, and treat disagreement as your error detector. Watch merged cells, multi-level headers and tables split across pages, where a value slides one row over. Run your 20 worst documents through Docling and count misaligned cells.

```
 file ──► Docling ──► DoclingDocument (text, tables, bbox, page)
   │                        │  LLM mapper → cell ref (never retypes the value)
   └──► page image ──► vision LLM reads the same slot independently
                            │
                      agree + grounded + scale ok ──► accept, else human queue with crop
```

[t4, t6]

### 5 · **user:**

give example for the workflow

[t7]

### 6 · **assistant:**

**CEO:** `acme_rate_card.pdf`: page 1 digital, page 2 a scanned pricing table captioned "Pricing (USD, in thousands)". Docling (reader A) gives cells; the mapper points `unit_price → #/tables/0 cell[2,1]` with a scale hint from the caption; a vision LLM (reader B) reads the same slots.

| field | A | B | agree | grounded | context | verdict |
|---|---|---|---|---|---|---|
| vendor | Acme… | Acme… | ✅ | ✅ | — | **auto** |
| currency | USD | USD | ✅ | ✅ | — | **auto** |
| min_order_qty | 500 | 500 | ✅ | ✅ | units? | **auto** |
| unit_price | 12.5 | 12.5 | ✅ | ✅ | ⚠️ "in thousands" → 12,500? | **human** |
| late_fee_pct | 1.5 | 1.5 | ✅ | ✅ | per month or per year? | **human** |
| effective_date | 01/04/26 | 01/04/26 | ✅ | ✅ | ⚠️ Jan 4 or Apr 1? | **human** |

**PM:** All six values are read correctly and pass the schema, yet **three still go to a human**: the risk is in the *meaning*, not the characters. The reviewer sees the crop, the suggested 12,500, and a "remember: Acme rate cards are always in thousands" checkbox.

**Architect:** That checkbox is how it learns: each decision becomes a per-issuer rule, so next month's Acme document auto-passes.

**CEO:** Had OCR read `12.5` as `125`, the readers would disagree. **Disagreement catches misreads, the context gate catches meaning errors, and human answers become issuer rules.**

[t8]

### 7 · **user:**

do some research to get this thing up and running in no time. what are my options.

whats the accuracy of llamaextract/reducto etc..
for low volume it seems almost free of cost.
whats the data compliance support ?
how do they do it? do they do reader A and B both ?
how do they maintain accuracy/confidence ?

[t11, t13]

### 8 · **assistant:**

Assemble it yourself: Docling as reader A, a hosted API or vision LLM as reader B, a simple review screen. It runs in days and is the only option that keeps "point at a cell, never type the number."

| Option | Time | Falls short |
|---|---|---|
| Build: Docling + LLM mapper + validation | Days | You build reader B, review screen, evals |
| Hosted API: Reducto, Extend, LlamaExtract | Hours | Per-page cost, vendor in data path, disputed confidence |
| Cloud: Google Document AI, Azure DI, AWS | Days–weeks | Labelled samples; Textract has no custom schema |
| Files straight to Claude or Gemini | Minutes | Model retypes values, no cell to point at |

The vendors' answers:
- **Accuracy depends on who ran the benchmark.** Reducto's paid-for benchmark puts it at 99.6% and LlamaExtract at ~80%; the independent ExtractBench ranks LlamaExtract first and Reducto third. None looks like short, money-bearing forms. Only your own 30 hand-checked documents give a number that means anything.
- **Cheap only without compliance.** Reducto ~$0.01/page after free credits, LlamaCloud ~400 free pages/month; zero retention, HIPAA and own-cloud deployment sit on quoted tiers. Compliance claims are mostly marketing: get the SOC 2 report and retention terms in writing.
- **They correct, not check.** Reducto runs OCR then a vision model then a verifier that *fixes* the first output, so the disagreement signal is merged away. Independent readers that don't see each other's answer give a real error signal.
- **Confidence is a hint.** LlamaIndex's own analysis: auto-accepting at ≥ 0.77 gave 97% precision on 66% of fields, so 3 in 100 auto-accepted values are wrong. No vendor publishes calibration data.

Use a vendor as one reader, not the judge. Fastest path: day 1 hand-label 30 documents, day 2 Docling, day 3 the cell-pointer mapper, day 4 a vendor trial as reader B, day 5 a Streamlit review screen, then measure the zero-error auto-accept share.

[t12, t14]

### 9 · **user:**

is there a classical ml workflow ? how good it is ? may be hybrid will result in better results ?

[t15]

### 10 · **assistant:**

Yes, and a hybrid is right. Classical ML **can only copy text already on the page**, and **its confidence can be calibrated** against real accuracy: the two properties that matter when errors cost money.

| Method | Accuracy | Fails on |
|---|---|---|
| Templates / zonal rules | ~100% on known layouts | Layout shifts; setup per template |
| Layout models (LayoutLMv3, LiLT, Donut) | ~90–92 F1 on FUNSD, ~97 on CORD (from memory) | Needs a few hundred labelled docs per type |
| Vision LLM | High but uneven | Invents values, uncalibrated confidence |

Calibrated scores plus conformal risk control can *guarantee* the error rate among auto-accepted fields, which no LLM self-report can. And an OCR-plus-layout model fails differently from a vision LLM, making their disagreement a strong signal.

```
tier 0  native parse (xlsx cells, PDF text)        exact
tier 1  known issuer → template learned from reviews
tier 2  layout model fine-tuned on your reviews    reader A, calibrated
tier 3  vision LLM                                 reader B + scale/locale/period context
        gate: A==B, found in source, context rules, score ≥ conformal threshold → auto, else human
        corrections → templates, layout-model labels, context rules
```

Over time the LLM handles less: by month 3 recurring issuers run on templates and the layout model. Watch that LayoutLMv3 weights are non-commercial, that the layout model needs a few hundred reviewed documents first, and never train it on the LLM's own output. Start with LLM plus Docling and store every human decision as a label.

[t16]

<!-- golden:questions -->
## Think on it

The task: pull rules from PDFs, images and spreadsheets into a fixed schema, where one wrong value costs money. This conversation designs a pipeline that can prove every number it outputs.

- Schema validation checks shape: what catches a value read as 5,000 that is really 50,000? [t1–t2]
- When a wrong value costs money, why is an empty field a success? [t3–t6]
- Why should the AI point at a table cell instead of typing the number? [t4, t6]
- How do two independent readers catch a misread just by disagreeing? [t4, t6]
- Why does "in thousands" in a caption send a correctly read value to a human? [t7–t8]
- Why trust 30 documents you checked by hand over vendors' accuracy benchmarks? [t11–t14]
- Why can a classical layout model's confidence be trusted when an LLM's can't? [t15–t16]
