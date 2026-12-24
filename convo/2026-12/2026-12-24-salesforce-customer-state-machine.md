---
schema: 1
id: 2026-12-24-salesforce-customer-state-machine
title: "Salesforce is a customer state machine: AI eases configuration, so data, process and trust become the bottleneck"
why: Salesforce is a business state machine around a shared customer record; AI shrinks the configuration work, so the bottleneck moves to data quality, process decisions and trust in agents.
why_source: suggested
harness: claude-code
harness_version: 2.1.346
model: claude-opus-5-5
session_id: b566f770-b8f0-44e1-aa48-beb94ed4fff9
source_path: ~/.claude/projects/-Users-smarch-Documents-proj-claude-spark-golden-convo/b566f770-b8f0-44e1-aa48-beb94ed4fff9.jsonl
started: "2026-12-12T18:47:03.203Z"
captured: "2026-12-24T21:09:24Z"
cwd: ~/Documents/proj/claude/spark/golden-convo
mode: "skill:systems:evolve"
turns: 14
complete: true
golden_turns: [8, 14, 18]
labels: [platforms, saas, agents, competitive-analysis]
status: raw
---

### 1 · **user:**

/systems:evolve salesforce

### 2 · **assistant:**

# Salesforce: evolution
Multi-tenant CRM suite and app platform, now adding a data lakehouse and AI agents · ~$37.9B revenue (FY2025, ended Jan 2025), ~150K customers · founded March 1999

*From knowledge, not freshly researched. Dates are launch or announcement years, and rollouts often took much longer.*

## Business ↔ Tech
- **End solution:** a hosted system of record for sales, service, marketing and commerce, which customers reshape without running servers or forking code.
- **Revenue model:** mostly per-user subscriptions by edition, often multi-year and billed annually. Consumption pricing now sits on top: Data Cloud credits, and Agentforce at $2/conversation (2024), then ~$0.10/action (2025).

| Business need | Tech answer |
|---|---|
| Serve small and huge customers at software margins | Shared schema, with every row keyed by `OrgID` |
| Let each customer differ without forks | Metadata-driven runtime: objects, fields and logic are data |
| Ship 3 upgrades/year without breaking customers | One codebase, versioned APIs, customers' Apex tests run before release |
| Stop one tenant from hurting others | Governor limits on queries, CPU and rows; pods cap the blast radius |
| Sell more products per account | Acquisitions, then a shared data layer to join them |

## Architecture Evolution
On-prem CRM → hosted multi-tenant app → metadata platform → pods → polyglot storage → component UI → public cloud → lakehouse → agents

### 1999–2002 · Software as a service (on-prem CRM → one shared app)
**Forced by:** Siebel-style CRM needed servers, licences and months of rollout. Salesforce launched at about $50/user/month.
```
BEFORE (customer runs it, ×N customers)
  Windows client → App server → Customer's DB

AFTER (Salesforce runs it, ×1)
  *Browser* → *Shared Java app* → *Shared Oracle DB*
                                  (rows keyed by OrgID)
```
| | Before | After |
|---|---|---|
| Time to start | Months | Sign up online |
| Upgrades | Per-customer project | Everyone at once |
| Cost | Large upfront licence | Monthly, per user |

**Trade-off:** one schema for everyone, yet every sales team works differently. → Customization has to live inside the shared schema.

### 2003–2008 · App becomes platform (fixed CRM → metadata runtime)
**Forced by:** enterprise deals needed custom objects and logic, and per-tenant DDL doesn't scale to thousands of tenants.
```
BEFORE
  Browser → Shared Java app → Shared Oracle DB
            (CRM logic)       (CRM tables + OrgID)

AFTER
  Browser ──┐
  *API* ────┴→ *Metadata runtime* → Shared Oracle DB
               (CRM + *Apex*,       (*metadata tables +
                *Visualforce*)       generic data table +
                                     pivot tables for indexes*)
```
| | Before | After |
|---|---|---|
| New custom object | Vendor schema change | Metadata insert, no DDL |
| Custom logic | Outside, via API | Apex in the shared runtime (GA 2007) |
| Distribution | Direct sales | Plus AppExchange (launched 2005–06) |

- Custom values sit in generic string "flex" columns. Typed pivot tables provide indexes and uniqueness.
- The platform's own optimizer uses tenant-level statistics, since database-wide ones mislead.

**Trade-off:** Oracle becomes a storage engine beneath a home-built database layer. All tenants also share its failures. → Isolation.

### 2005–2009 · Pods (one big stack → many identical instances)
**Forced by:** outages in late 2005 and early 2006, notably one of several hours on Dec 20, 2005. The base had already reached ~13,900 customers (Jan 2005).
```
BEFORE
  All orgs → Metadata runtime → Shared Oracle DB

AFTER
  Org → *Instance lookup*
          ├→ *Pod NA1*: runtime → Oracle RAC + search + files
          ├→ *Pod EU1*: runtime → Oracle RAC + search + files
          └→ *Pod …*
               └→ *replica in a second data center*
```
| | Before | After |
|---|---|---|
| Blast radius | Most customers | One pod (thousands of orgs) |
| Scaling | Bigger database | Add pods, move orgs |
| Transparency | Little public status | trust.salesforce.com (2006) |

**Trade-off:** each pod is still bounded by one relational cluster, and hot pods need org migrations. Oracle is also a poor home for logs and history. → Other stores.

### 2010–2014 · Polyglot storage, multiple clouds (Oracle for all → right store per job)
**Forced by:** append-heavy data (audit history, events, archives) growing faster than CRM records, plus expansion by acquisition: Heroku (2010, ~$212M), ExactTarget (2013, ~$2.5B).
```
BEFORE
  Pod: runtime → Oracle RAC + search + files

AFTER
  Pod: runtime ─┬→ Oracle RAC (CRM records)
                ├→ search (*Solr*) + files
                └→ *HBase + Phoenix* (history, events)

  *Heroku*            → own stack (AWS)
  *Marketing Cloud*   → own stack (SQL Server)
```
| | Before | After |
|---|---|---|
| Large, cold data | Costly relational storage | Commodity HBase clusters |
| Access to HBase | n/a | SQL through Phoenix (open-sourced 2013) |
| Product scope | Mostly one platform | Several stacks, separate identities and data models |

**Trade-off:** "one platform" is now partly branding, as customer records are duplicated across clouds. The more visible pain came first: a dated page-based UI. → Lightning.

### 2014–2019 · Lightning (server-rendered pages → component client)
**Forced by:** mobile use and a UI whose basic model dated from the early 2000s.
```
BEFORE
  Browser ← full HTML pages ← runtime (Visualforce) → stores

AFTER
  *Browser / mobile app*
    *component framework + client cache*
        ⇅ *JSON*
  *UI API / Apex controllers* → runtime → stores
```
| | Before | After |
|---|---|---|
| Interaction | Page reload | Partial updates in a single-page app |
| Customization | Write a page | Drag components in App Builder |
| Framework | Visualforce | Aura (2014), then standards-based LWC (2019) |

**Trade-off:** Aura was heavy, hence LWC. Classic, Visualforce, Aura and LWC all still need support. Underneath, pods remained tied to owned data centers. → Public cloud.

### 2016–2024 · Hyperforce (own data centers → public cloud)
**Forced by:** data-residency demands and slow hardware-bound expansion. The May 2016 NA14 failure also lost several hours of customer writes. AWS was named preferred cloud provider in 2016, and Hyperforce was announced in Dec 2020.
```
BEFORE
  Owned data center pair
    Pod: runtime → Oracle RAC + HBase + search
         └→ replica in second data center

AFTER
  *Public cloud region (mainly AWS)*
    *Cell across 3 availability zones*
      runtime *+ services on Kubernetes*
        → *SalesforceDB* + HBase + search
           └→ *cloud object storage*
```
| | Before | After |
|---|---|---|
| New geography | Build or lease a data center | Deploy into an existing region |
| Infrastructure changes | Patched in place | Immutable images, infrastructure as code |
| Relational engine | Oracle | SalesforceDB: Postgres-derived, log-structured (LSM) storage |

- The Oracle exit ran for years alongside the cloud move, and the two were not a single cutover. Exact completion status *(unverified)*.

**Trade-off:** hardware capex becomes a cloud bill, and orgs must be migrated in waves. It moves the core but doesn't unify the acquired clouds. → A shared data layer.

### 2020–2024 · Data Cloud (siloed clouds → shared lakehouse)
**Forced by:** customer data split across CRM, Marketing, Commerce (Demandware, 2016, ~$2.8B), MuleSoft (2018, ~$6.5B), Tableau (2019, ~$15.7B) and Slack (2021, ~$27.7B), plus outside warehouses.
```
BEFORE
  CRM core → SalesforceDB
  Marketing → own DB      } joined by nightly sync / ETL
  Commerce  → own DB

AFTER
  CRM ─┐
  Mktg ┼→ *ingest (batch + stream)* → *Lakehouse*
  Web ─┘                              *(Iceberg/Parquet)*
  *Snowflake, BigQuery…* ⇄ *zero-copy* ⇄ │
                                      *Identity resolution*
                                         ↓
                              *Profiles → CRM, flows, ads*
```
| | Before | After |
|---|---|---|
| Freshness | Often daily syncs | Near real time for streamed sources |
| Scale model | Rows in a transactional DB | Object storage with separate compute |
| Pricing | Mostly seats | Consumption credits |

- Names: Customer 360 Audiences → CDP → Genie (2022) → Data Cloud (2023) → Data 360 (2025).

**Trade-off:** a second data model beside CRM objects, harder-to-predict bills, and identity matching that needs tuning. The unified data still waits for a human to act. → Agents.

### 2024–today · Agentforce (humans click → agents act)
**Forced by:** LLMs threaten per-seat pricing: if agents do the work, customers need fewer seats. Agentforce went GA in Oct 2024.
```
BEFORE
  Human → Lightning UI → runtime → SalesforceDB
                                 → Lakehouse

AFTER
  Human ───→ Lightning UI / *Slack* ─┐
  *Customer* → *Agent (Atlas engine)*┤
                 │  ↑                ↓
                 │  └ *retrieval* ← Lakehouse *+ vectors*
                 ↓
     *Trust layer* → *LLMs (OpenAI, Anthropic, own…)*
                 ↓
     *Actions = existing Flows, Apex, APIs* → runtime → DB
```
| | Before | After |
|---|---|---|
| Unit of value | Seat | Conversation or action, plus seats |
| Control flow | Deterministic Flow/Apex | LLM plans, deterministic actions execute |
| Adoption | n/a | ~$540M Agentforce ARR (late 2025) |

- **The old bet pays off:** metadata already describes each org's objects, permissions and actions, so agents get a ready-made tool catalogue.
- Informatica (closed Nov 2025, ~$8B) adds catalogue, quality and governance for the data that agents rely on.

**Trade-off:** probabilistic behavior inside a system of record, variable LLM cost per task, and a larger attack surface (prompt injection, over-broad permissions). The open question is whether usage revenue grows faster than seats shrink.

### 3 · **user:**

for a startup, what does it solve ? give elevator pitch

### 4 · **assistant:**

**Elevator pitch:** "Your customer relationships live in founders' inboxes, a spreadsheet and Slack. Salesforce puts every lead, deal and conversation in one place, so you know what will close this quarter, nothing gets dropped, and a new sales rep can pick up where the last one left off. And you won't have to replace it as you grow."

**What it solves for a startup**

| Pain | What you get |
|---|---|
| Leads go cold because nobody owns the follow-up | Every lead has an owner, a stage and a next step |
| "What will we close this quarter?" is a guess | Pipeline and forecast from live deals |
| A rep leaves and the relationships go too | Account history stays with the company |
| Sales, support and billing each see a different customer | One shared customer record |
| Enterprise deals bring approvals, custom pricing and audits | Workflows, permissions and a large app marketplace |

**When it's worth it**
- **Too early:** founder-led sales with a handful of deals. Use a spreadsheet, or a lighter CRM such as HubSpot or Attio.
- **Starts to fit:** several reps, a repeatable sales process, and deals involving multiple people or approvals.
- **Strong fit:** you sell to enterprises, or your product must integrate with Salesforce because your customers use it.

**The catch:** the licence is often not the main cost. Setup, admin time and keeping data clean are, and heavy customization early on becomes debt. There are cheaper starter plans, but the flexibility that makes Salesforce worthwhile mostly sits in the higher tiers.

**My take:** most startups should start lighter and switch when sales complexity, not headcount alone, forces it. Start on Salesforce if you're enterprise sales-led from day one and have someone to own it.

### 5 · **user:**

what is app marketplace ?

### 6 · **assistant:**

It's Salesforce's app store, called **AppExchange** (launched 2005-06). Other companies build add-ons for Salesforce, and you install them into your account instead of building the feature yourself.

**What's in it**

| Need | Example apps |
|---|---|
| E-signatures on contracts | DocuSign |
| Generate quotes and documents | Conga |
| Clean up duplicate records | Cloudingo, DemandTools |
| Accounting and billing inside Salesforce | Certinia (formerly FinancialForce) |

**Example:** a rep closes a deal. With DocuSign installed, they send the contract from the deal page, and the signed status shows up on that same record. No copy-pasting between tools.

**How it works:** an app is a package of data objects, screens and logic that runs inside your Salesforce account, connects to the vendor's own servers, or does both. Salesforce security-reviews listed apps. Some are free, but many charge per user per month on top of your Salesforce licence.

**Why it matters to a startup, two ways**
- **As a buyer:** you fill gaps quickly, but each app adds cost and another vendor with access to your customer data.
- **As a seller:** if your customers use Salesforce, a listing puts you where they already shop and eases their security concerns. In return, you typically share revenue with Salesforce (historically around 15% for standard partner apps) and must pass the review. A listing alone rarely brings customers, so you still have to do your own selling.

### 7 · **user:**

so salesforce is a rich ecosystem of saas apps, workflows, data and agents to manage customer lifecycle ?

### 8 · **assistant:**

Yes, with one refinement: the center is the **shared customer record**, and everything else works off it.

- **Data:** who the customer is and everything that has happened with them
- **Apps:** where people work on that data: Sales, Service, Marketing, Commerce, plus AppExchange add-ons
- **Workflows:** rules that move work along, e.g. "discount over 20% needs manager approval"
- **Agents:** software that reads the data and triggers those same workflows, e.g. resolving a support ticket

There's also a fifth piece, the **platform**: companies can build their own objects, screens and logic, so many also use it for things beyond the customer lifecycle, such as loan processing, grant management or recruiting.

"Rich ecosystem" is also a little generous on integration. Several of the products were acquired (Marketing Cloud, Tableau, Slack, MuleSoft), so they don't all share one database, and connecting them can take real work.

**In one line:** Salesforce is a customizable system of record for customers, with apps, automation and agents built around it.

### 9 · **user:**

walk me through one customer's lifecycle in salesforce

### 10 · **assistant:**

Say you sell payroll software, and Maya, HR head at a 200-person company called Acme, becomes a customer. *(Made-up example, typical setup.)*

| Stage | What happens | In Salesforce |
|---|---|---|
| **1. Interest** | Maya fills in your demo form | A **Lead** is created; a workflow assigns it to Sam, a rep |
| **2. Qualify** | Sam calls and finds real need and budget | The Lead is *converted* into an **Account** (Acme), a **Contact** (Maya) and an **Opportunity** (the deal) |
| **3. Sell** | Demo, pricing, negotiation | The Opportunity moves through stages, and its $30K feeds the forecast |
| **4. Quote** | Maya asks for 25% off | A **Quote** is created; the discount triggers manager approval |
| **5. Close** | The contract is signed through DocuSign | The Opportunity becomes *Closed Won*; a **Contract** or **Order** is recorded, and billing and onboarding are notified |
| **6. Support** | A payroll run fails | A **Case** is opened; an agent answers if it's a known issue, otherwise a human takes over with Acme's history in view |
| **7. Renew and grow** | The contract ends in 90 days | A workflow opens a renewal **Opportunity**; Sam sees the open Cases before calling, then pitches a time-tracking add-on |

**What to notice**
- **The Account is the anchor.** From stage 2 on, the deals, contracts, cases and people all link to Acme, so support can see what was sold and sales can see what broke.
- **Records trigger the work.** A changed field, such as stage, discount or end date, starts the next step.
- **It's a loop.** Stage 7 goes back to stage 3 with a new Opportunity on the same Account.

**In practice:** little of this is fully automatic on day one. Someone has to set up the assignment rules, approvals and renewal workflow, and the picture is only as good as what reps log. Quoting, support and agents may also need separate products or higher tiers.

### 11 · **user:**

how does it fit and integrate with tech ecosystem (most popular) ?

### 12 · **assistant:**

Salesforce usually sits in the middle as the **customer system of record**. Other tools feed it, read from it, or act on its events.

```
 Website, ads, marketing      Email, calendar, Slack
 (HubSpot, Marketo)           (Gmail, Outlook)
            │ leads                 ↕ activity
            ▼                       ▼
        ┌──────────────────────────────┐
        │          SALESFORCE          │
        │ accounts, deals, cases       │
        └──────────────────────────────┘
          │ closed deals  ↕ tickets  ↕ data
          ▼               ▼          ▼
     ERP / billing    Support, dev   Warehouse, BI
     (NetSuite, SAP,  (Zendesk,      (Snowflake, BigQuery,
      Stripe)          Jira)          Databricks, Tableau)
```

**Common integrations**

| Tool | What typically flows |
|---|---|
| Gmail / Outlook | Emails and meetings logged on the contact |
| Slack | Deal alerts and approvals |
| Marketo / HubSpot | Leads in, deal outcomes back |
| NetSuite / SAP | Closed deal out, invoice and payment status back |
| Snowflake / BigQuery | CRM data out for analysis, scores such as churn risk back |
| Okta / Microsoft Entra ID | Single sign-on and user provisioning |

**Ways to connect, simplest first**
1. **Prebuilt connector:** a native or AppExchange app. Start here.
2. **Automation tool:** Zapier or Workato for light workflows between apps.
3. **Data pipeline:** Fivetran to load a warehouse, Hightouch or Census to push results back.
4. **Integration platform:** MuleSoft (owned by Salesforce) or Boomi, for many enterprise systems.
5. **Custom code:** REST API for individual records, Bulk API for large loads, and Platform Events or Change Data Capture to react to changes.

**What usually goes wrong**
- **No clear owner per field:** two systems overwrite each other. Decide, for example, that billing address belongs to the ERP.
- **Duplicates:** the same company arrives from three tools without a shared ID.
- **API limits:** calls are capped daily by edition and licences, so constant polling can exhaust them. Use events or bulk loads.
- **Over-broad access:** a connected app with full permissions can expose all your customer data if its token is stolen.

**For a startup:** email, Slack, your lead form and billing are usually enough at first. Add a warehouse when you need to combine CRM data with product usage.

### 13 · **user:**

so saleforce is a business state machine to manage customer lifecycle. it brings rich connections along with the state machine with central system of records and analytics layers.
i feel databricks might eat away this space.. WDYT ?

### 14 · **assistant:**

Your state machine model is good. I'd add that it's a state machine **with people, permissions and an audit trail attached**, and that part is hard to displace.

**My take: Databricks can eat the analytics and intelligence layers, but probably not the state machine itself.** The bigger risk to Salesforce is becoming the plumbing beneath someone else's agents.

| Layer | Databricks threat | Why |
|---|---|---|
| Analytics, scoring, customer 360 | **High** | Data from product, billing and support often already lands there; CRM is just one source |
| Agents | **Medium to high** | Agents need broad context, which the lakehouse has, but also safe ways to act |
| Custom internal apps | **Medium** | Lakebase (its managed Postgres) and Databricks Apps make these feasible |
| Core CRM workflow | **Low** | Needs rep-facing UI, approvals, forecasting, integrations and years of customer-specific logic |

**Why the core is sticky**
- **Different buyer:** Databricks sells mainly to data and engineering teams, Salesforce to sales and service leaders.
- **Different job:** a lakehouse is good at working out *what is likely*. A CRM records *what was agreed, by whom, and what happens next*.
- **Switching cost:** the hard part to move is the rules, integrations and habits, not the rows.

They're also partners: zero-copy sharing lets each use the other's data. Both are moving toward the middle, Salesforce down into data (Data 360, Informatica) and Databricks up into apps and agents.

**Who could threaten the core?**
- **AI-native CRMs** such as Attio, which capture activity automatically, starting with startups.
- **Microsoft**, which has a CRM, Office, Teams and a data platform.
- **Custom builds:** AI makes software cheaper to write, though someone still has to maintain it.

**What would change my mind:** Databricks shipping packaged sales or service apps that business teams buy directly, or large companies making the lakehouse the place where deals are *updated*, not just analyzed. My knowledge of its latest launches may be incomplete, so check those before betting on this.

The question to watch is **where the agent's write lands**. As long as "mark this deal closed" is written to Salesforce, it keeps the core, though it may lose the seats and the margin around it.

### 15 · **user:**

is salesforce moving towards FDE model ?

### 16 · **assistant:**

**Yes, for Agentforce, but as an adoption tactic, not a company-wide model.** Salesforce has been building a forward deployed engineer (FDE) team that works inside customer accounts to get agents into production. I recall a stated target of around 1,000 FDEs in 2025 *(unverified)*, and I haven't checked for recent changes.

**Why now**
- **Agents are harder to roll out than CRM.** They need clean data, well-defined actions, testing and tuning on real cases, so demos are easy and production is hard.
- **Pricing changed.** A seat earns money once sold, while usage pricing earns only when the agent does real work. That gives Salesforce a direct reason to get deployments live.
- **Competition.** Palantir popularized the model, and OpenAI and Anthropic also put engineers with customers.
- **Product feedback.** FDEs see what breaks and can feed it back into the product.

**How it differs from Palantir**

| | Palantir | Salesforce |
|---|---|---|
| Role of FDEs | Historically central to selling and building | Focused on agents and larger accounts |
| Who does most implementation | Largely its own engineers | Partners such as Accenture and Deloitte, plus its own services team |
| Starting point | Often a custom problem | An existing CRM setup to extend |

**The tension**
- **Margins:** engineers on site don't scale like software. It pays off only if each engagement produces reusable templates and features.
- **Partners:** consultancies earn their living from Salesforce implementations, so a large FDE force would compete with them. I expect FDEs to prove the pattern at big accounts and partners to repeat it.

**My read:** it's a bridge while the product matures. If FDEs are still essential for routine deployments in a few years, that suggests Agentforce is closer to a services business than a self-serve product.

**For a startup**, you're unlikely to get FDE time unless you're a strategic account. It does leave an opening, though: narrow agents that work without an on-site engineer.

### 17 · **user:**

salesforce initially built a central platform and let service partners do the integration and onboarding etc... now that agentforce in place and made the integration simpler, only thing left is the learning curve for operators.. CMIIW

### 18 · **assistant:**

Your first half is right: Salesforce built the platform and partners did most of the implementation. The second half I'd correct: **Agentforce made *building on top* simpler, not integration itself.** The learning curve is real, but it isn't the only thing left, or usually the hardest.

| Work | Did AI make it easier? | What's still hard |
|---|---|---|
| Configuration (fields, flows, code) | **Yes, a lot** | Reviewing and maintaining what was generated |
| Connecting systems | **Somewhat**, through connectors, MuleSoft and MCP | Legacy systems, permissions, which system owns which field |
| Data cleanup | **Somewhat** | Deciding which of three "Acme" records is right |
| Process design | **Little** | Getting sales, finance and legal to agree on the rules |
| Trust and testing | **No, this is new work** | Proving the agent behaves, and deciding who is accountable when it doesn't |
| Operator learning | **Mixed** | Less clicking to learn, but new skills in supervising agents |

**Example:** you want an agent to handle refunds. Setting up the agent may take an afternoon. The slow part is everything around it:
- What is the refund policy, including the unwritten exceptions?
- Is the order data in Salesforce or the ERP, and is it current?
- What amount can it approve without a human?
- How do you catch a wrong refund?

None of those are about learning the tool. Agents also raise the stakes: a person works around messy data and vague rules, while an agent may act on them confidently.

That's also why the FDEs exist. If only the learning curve remained, training would be enough, and Salesforce wouldn't need engineers inside customer accounts.

**A tighter version of your statement:** *Salesforce built the platform and partners did the implementation. AI is now shrinking the configuration work, so the bottleneck moves to data quality, process decisions and trust in agents.*

For partners, that means less billing for setup hours and more value in industry knowledge, data work and running agents over time.

### 19 · **user:**

for the users of salesforce perspective, once the system is integrated, the service partners are of no use to the company right ?

### 20 · **assistant:**

Not quite. The need **drops sharply after go-live, but rarely to zero**, because the business keeps changing and Salesforce has to change with it.

**What still comes up after go-live**
- **Business changes:** new product, pricing, territories, or an acquired company with its own CRM
- **Platform changes:** three Salesforce releases a year, plus retired features to migrate off
- **Integration breakage:** another system changes its API or fields
- **Expansion:** adding Service, Data 360 or Agentforce is a new project
- **Cleanup:** years of unused fields and overlapping automations slow every change

**Who does that work depends on size**

| Company | Typical setup |
|---|---|
| Small | Part-time admin or a freelancer, with a partner called in occasionally |
| Mid-size | One or more in-house admins, with a partner for bigger projects |
| Enterprise | Internal Salesforce team, plus partners for large programs or ongoing managed services |

So the healthy pattern is: **your own people handle day-to-day changes, and partners handle spikes and specialist work.**

If you can't add a field or change an approval rule without calling the partner, that's a warning sign. It usually means poor handover, missing documentation or too much custom code. To avoid it:
- Have your own admin involved from the start of the project, not at the end.
- Make documentation and training part of the contract.
- Prefer standard features over custom code where they do the job.
- Keep ownership of admin access, code and integration accounts.

AI should shrink the routine part further, since an in-house admin can do more alone. That makes your instinct **more right over time for small changes**, but less so for big redesigns, messy data and multi-system work.
