---
schema: 1
id: 2026-12-12-firecrawl-alexandria-from-scraping-the-web-to-li
title: "Firecrawl Alexandria: from scraping the web to licensing it for agents"
why: Firecrawl's Alexandria moat isn't crawling, it's paying owners so they let agents in — and the bet lives or dies on self-serve supply.
why_source: suggested
harness: claude-code
harness_version: 2.1.346
model: claude-opus-5-5
session_id: b11b4020-c8c1-45ee-8784-a170ec361227
source_path: ~/.claude/projects/-Users-smarch-Documents-proj-claude-spark-ideas/b11b4020-c8c1-45ee-8784-a170ec361227.jsonl
started: "2026-12-12T12:46:19.907Z"
captured: "2026-12-12T17:30:53Z"
cwd: ~/Documents/proj/claude/spark/ideas
mode: "skill:report-panel"
turns: 8
complete: true
golden_turns: [4, 6]
labels: [agents, competitive-analysis, context-infra, simulation]
status: raw
---

### 1 · **user:**

/productivity:report-panel firecrawl alexandria

### 2 · **assistant:**

# Firecrawl Alexandria: one paid connection from an agent to sources it can trust
**Source:** "Introducing Alexandria and our $75M Series B", Firecrawl blog, Sept 22, 2026, no author named ([link](https://www.firecrawl.dev/blog/introducing-alexandria-series-b)). It's a written post of about 9k characters, not a talk. · **For:** general (no reader named, so the CEO note leads)
> Source note: This is a launch post written by the company. There's no transcript, no named speakers and no Q&A. The 21% number comes from Firecrawl's own test, so treat it as *directional*. An edit in November 2026 changed the provider count to 550+. I used only this post, not the news coverage.

## CEO note
- **What's happening:** Firecrawl was a scraping API. It now wants to be the "knowledge library for superintelligence." With Alexandria, an agent can find a source, see what it holds and pull from it, all through one connection. Those sources are paid providers, Firecrawl's own indexes and the live web. Firecrawl raised $75M (led by Smash Capital) and says "a good chunk" of it will go to **buying knowledge**.
- **Why it matters (moat):** The moat isn't crawling, which anyone can do. It's **paid, licensed access** to official data, such as the direct Wikimedia Enterprise deal, plus the trust that comes from paying the people who own the content. ⚑ If owners get paid, they have a reason to plug in here and not block crawlers.
- **The real constraint:** Supply. The self-serve system that pays individuals, creators and organizations is still "soon." Today every provider is a separate deal, and the post gives no payout terms.
- **Opportunity:** A licensed layer for agent data, sold through an API that 1.5M+ users already use. **Threat:** ⚑ Model labs can sign the same licensing deals and put them inside their built-in web tools, which is exactly what Alexandria is compared against. **Watch:** whether self-serve payouts ship, the pricing (not given), and any independent test of the 21% claim.
- **Bottom line:** Firecrawl is moving from scraping the web to licensing it. Whether that works depends on supply it hasn't yet automated.

## The product
**Capabilities**

| Capability | What it does | Where it sits | Status (per source) |
|---|---|---|---|
| Unified source access | Find a source, see what it holds, pull from it | Firecrawl API | Live ("starts today") |
| Research Index | "Tens of millions" of paper abstracts | Firecrawl-owned | Live |
| Developer Index | Documentation, READMEs, issues and merged pull requests ("tens of millions") | Firecrawl-owned | Live |
| Government Index | Laws, regulations and ordinances (no size given) | Firecrawl-owned | Live |
| Official data providers | Licensed access, e.g. Wikimedia Enterprise ("millions" of requests a month) | Third party, paid | Live (550+ as of the Nov edit) |
| Custom connectors / dataset tools | Pull whole datasets, e.g. startup directories, people enrichment | Firecrawl | Live, per the examples given |
| Live web | Read any page | Firecrawl scrape | Live; "better access" is on the roadmap |
| Access surfaces | CLI + skills (`npx -y firecrawl-cli@latest init --all --browser`), MCP, API, web app | Agent side | Live |
| Self-serve provider payouts | Anyone can earn when agents use their knowledge | Supply side | "Soon" |

**How it fits**
```
        Agent (any harness)
            │  CLI + skills / MCP / API
            ▼
   ┌─ Alexandria (one Firecrawl connection) ─┐
   │   find source → inspect → pull          │
   └──┬───────────┬────────────┬──────────┬──┘
      ▼           ▼            ▼          ▼
  Providers   Own indexes   Connectors  Live web
  (550+,      Research /    datasets,   (scrape)
  Wikimedia)  Dev / Gov     enrichment
      │
      ▼
  $ to knowledge owners ◄── self-serve signup (soon)
```
**Loop:** the agent asks → Alexandria sends the request to the best source → the agent gets the answer → the usage pays the provider → ⚑ more providers join → answers improve → more agents use it.

## PM view
- **Experience vision:** Work starts in the agent the user already has. They run one install command and restart, and nothing more. The agent decides whether to search the web, query a provider or pull a whole dataset. ⚑ What goes away is wiring up a separate API for every data source. The post's examples, competitor research and then prospecting, use "the same agent and connection."
- **Impact claimed:** Answer quality **21% higher** than agents using built-in web tools, across 845 tasks, with the same model and prompts, judged blind by an AI. 550+ providers. 1.5M+ Firecrawl users.
- **Novel approaches:** (1) Paying the people who own the knowledge, built into the product rather than added later. (2) The agent picks from several kinds of source through one interface, not just search plus scrape.
- **Gaps / open questions:**
  - No pricing, and no word on whether provider data costs extra.
  - The benchmark doesn't name the verticals, the model, the judge or the baseline tools.
  - Nothing on how users see which source an answer came from or how fresh it is, even though trust is the selling point.
  - Payout terms for providers are missing.

## Architect view
**Layers**

| Component | Key property |
|---|---|
| Access (CLI/skills, MCP, API) | Reuses the existing Firecrawl API key and connection |
| Discovery / routing | Find, then inspect, then pull. ⚑ The agent chooses tools; the post doesn't say whether the server routes for it |
| Owned indexes | Built ahead of time, focused on one domain each, primary sources |
| Provider adapters | Licensed and paid, one contract at a time for now |
| Live web | Fallback that covers everything else |
| Payments ledger | ⚑ Needs to measure usage per provider; the self-serve version isn't built yet |

**Key design decisions**
- **Licensed providers instead of scraping** → better quality and legal standing, but they cost money and every new source needs a deal.
- **Building its own indexes** → control over coverage and speed, but Firecrawl pays to build them and keep them fresh.
- **Exposed as agent tools (MCP/skills)** → works in any agent harness, but ⚑ answer quality now depends on how well the agent picks a tool.

**Hard problems**
- ⚑ Deciding which of 550+ sources to use for a given question.
- ⚑ Counting usage fairly so payouts are right.
- ⚑ Keeping the indexes fresh.
- ⚑ When sources conflict, deciding which to trust and showing the user where each answer came from.

**Extension points:**
- The "become a provider" page, with self-serve signup coming.
- Custom connectors.
- The roadmap: deeper indexes and retrieval, more first-party sources, better live-web access.

Want this as a shareable page, or a segment for another role (investor, designer)?

Sources:
- [Introducing Alexandria and our $75M Series B](https://www.firecrawl.dev/blog/introducing-alexandria-series-b)

### 3 · **user:**

/productivity:intuition only rediscover it

### 4 · **assistant:**

## Rediscover It: Firecrawl Alexandria

**Maya** builds agents for a sales team. **Dev** runs the data infrastructure. Neither has heard of Alexandria.

---

**Maya:** My agent researches competitors. It searches the web, opens the top results and writes a summary. Half the facts are wrong. It quotes a listicle from 2023 instead of the company's own records.

**Dev:** So search is ranking badly. **Use a better search engine.**

**Maya:** I tried. Better ranking still ranks *web pages*. The company record I want isn't on a page that ranks. It's in a startup directory, behind a query box.

**Dev:** Then skip search. **Scrape the directory directly.** We're good at scraping.

**Maya:** That works until the directory blocks us. And for Wikipedia, which my agent hits constantly, scraping is slow, and we're taking from people who are getting nothing back.

**Dev:** Fine, then **crawl everything once and build our own index.** No blocking, no waiting.

**Maya:** For *some* things, yes. Papers, documentation, GitHub issues and laws barely change and are huge. An index of the primary sources beats re-scraping them. But "everything"? People data, company data and live prices go stale the day we crawl them.

**Dev:** So no single method wins. An index is good for big, slow-changing material. Direct access is good for data an owner keeps up to date. The live web covers the long tail.

**Maya:** And my agent can't wire up three systems plus a separate API key for every directory. It needs **one connection**, where it can ask "what sources exist for this, and what's in them?" and then pull from the right one.

**Dev:** One connection solves the plumbing. It doesn't solve the owners. Why would the directory, or Wikipedia, give us clean, direct access instead of blocking us?

**Maya:** …Because we pay them. Every time an agent uses their data, money goes back to them.

**Dev:** Then every new source costs us a deal. That doesn't scale to thousands of sources.

**Maya:** It does if the deal is **self-serve**: anyone who knows something signs up, and agents' usage pays them automatically.

**Dev:** So the only setup that survives everything we've tried:
- **Our own indexes** for the big, slow-changing material.
- **Paid, direct access** for data the owners keep fresh.
- **The live web** as the fallback.
- **One connection** the agent can browse and choose from.
- **A payout to owners**, which is the reason they let us in at all.

**Maya:** And if we drop the payout, the owners start blocking us again, and we're back to scraping listicles.

---

**What the wrong turns ruled out:**
- **Better search** only ranks pages better; it can't reach the data that isn't on a ranking page.
- **Scraping** gets blocked and pays the owners nothing.
- **Indexing everything** goes stale for anything that changes daily.
- **One deal per source** doesn't scale.

Want the other sections too (Key Insight, Negative Space, Levels)?

### 5 · **user:**

/productivity:intuition only apply it simulation

### 6 · **assistant:**

## Apply It: Firecrawl Alexandria

**Setting:** A Series B partner meeting. **Rena**, a skeptical investor, questions **Theo**, a founder who wants to spend "a good chunk" of $75M buying knowledge. Both are made up.

---

**Rena:** You're a scraping company. Scraping is cheap, and now you want to *pay* for data you could take for free. Why would you give up margin?

**Theo:** Because the free version is losing. Agents with built-in web tools quote whatever ranks. In our test, Alexandria agents scored **21% higher on answer quality** across 845 tasks, with the same model and the same prompts.

**Rena:** Your own test, judged by an AI. And which verticals? Show me where it *didn't* win.

**Theo:** Fair. The test is self-reported, and I'll give you the breakdown by vertical. My guess is the gain shows up where official data exists, like papers, code and law, and **shrinks to almost nothing** for long-tail questions that the live web already answers.

**Rena:** So it's not a better search engine. It's an advantage only where a licensed or indexed source exists.

**Theo:** Yes. That's why the money goes to supply. Wikimedia was a direct deal, and millions of requests a month go through it. We have 550+ providers now.

**Rena:** 550 contracts, each negotiated separately. That's a sales org. It doesn't grow like software.

**Theo:** Today, yes. That's **the real cost** of this model. The fix is self-serve: anyone with knowledge signs up and gets paid per use. It isn't live yet. Until it ships, every new source we add is slow and expensive.

**Rena:** Then here's my worry. A model lab signs the same Wikimedia deal and builds it into its default web tool. What do you have left?

**Theo:** One deal is easy to copy. What's hard to copy is **one connection that covers all of it**: our own indexes for papers, docs and law, hundreds of providers, custom connectors, and the live web as the fallback. It works in any agent, through the CLI, MCP or the API. A lab's tool works in that lab's models.

**Rena:** And if self-serve never gets traction?

**Theo:** Then we're a good scraper with some expensive licenses. **Alexandria only beats plain scraping if self-serve payouts bring in sources faster than we can sign them.** That's the bet, and it's what this round pays for.

---

**What came out of the meeting:**
- **It only wins where good sources exist.** The 21% gain isn't universal. It shows up where a licensed or indexed source exists for the question.
- **Supply is the cost.** Until self-serve ships, every source is a negotiated contract.
- **Licenses alone can be copied.** What's harder to copy is the one connection that covers all sources, in any agent.
- **The bet:** self-serve payouts have to bring in sources faster than deals can.

### 7 · **user:**

/productivity:few-shot the above

### 8 · **assistant:**

# Firecrawl Alexandria, distilled
One connection that lets an agent find a source, inspect it and pull from it.

---

## The 5 shots

### 1. A question about developer tools

**Situation**  
An agent is asked why a library's v3 release broke streaming.  
It's connected after running `npx -y firecrawl-cli@latest init --all --browser` and restarting.

**What happens**  
It searches the Developer Index of docs, READMEs, issues and merged PRs, not blog posts. *(unverified: how a source gets chosen)*  
The answer cites the actual issue and the merged PR that fixed it.

**Lesson**  
For big bodies of slow-changing material, Firecrawl's own index of primary sources beats a ranked web page.  
The win comes from where the data came from, not from searching harder.

---

### 2. Wikipedia, paid for

**Situation**  
Millions of agent requests a month need facts from Wikipedia.  
Scraping it would work, technically.

**What happens**  
Firecrawl pays Wikimedia Enterprise for direct access and sends the requests through that.  
The agent gets clean, licensed data, and the owner gets paid for each use.

**Lesson**  
Paying the owner is part of the design, not charity.  
It turns an owner who might block you into a supplier.

---

### 3. Built-in web search (near-miss)

**Situation**  
The same model and prompts run with the agent's built-in web tools instead.  
Across 845 tasks, an AI judge scores the answers blind.

**What happens**  
Alexandria's answers scored 21% higher on quality, according to Firecrawl's own test.  
The baseline cited whatever ranked, which included listicles and stale summaries.

**Lesson**  
Search plus scraping isn't the same thing; it can only reach pages.  
And this number is self-reported: treat it as a direction, not proof.

---

### 4. A long-tail question about fresh news

**Situation**  
A user asks about a pricing change a small SaaS company posted yesterday.  
No index or provider covers that company.

**What happens**  
The agent falls back to reading the live web.  
⚑ That's the same thing a built-in tool would do, so the advantage likely shrinks to almost nothing here.

**Lesson**  
Alexandria wins only where a licensed or indexed source exists.  
Coverage of sources, not the agent, decides how much better it is.

---

### 5. Two jobs, one connection

**Situation**  
A sales team wants competitor research and then a list of prospects for a customer-support tool.  
Before, that meant wiring up separate APIs for a startup directory and for people enrichment.

**What happens**  
One agent pulls company records from directories, compares what each company builds, then finds contacts through enrichment.  
Both jobs use the same connection and key.

**Lesson**  
What's hard to copy is one connection that covers many kinds of source.  
⚑ A model lab can sign one licensing deal, but it's harder to copy the whole set.

---

## The rule

**Where the data comes from beats how well you search.**  
Primary and licensed sources win; ranked pages lose.

**Pay owners so they keep letting you in.**  
The payouts are what keep the supply open.

**It only helps where coverage exists.**  
Without an index or provider, it's the live web like everyone else's.

**One connection, many kinds of source.**  
The agent chooses between index, provider, connector and live web.

**Supply is the bottleneck.**  
Each provider is still a separate deal until self-serve payouts ship.

---

## Your turn

An agent is asked: "What does the current federal regulation say about drone flights over people?"

**Which source does Alexandria use, and does its 21% edge hold up here or shrink?**

*Say **more** for: provider payouts and self-serve signup, custom dataset tools, the Research Index, what pricing is still unknown, and how it competes with model labs.*
