---
schema: 1
id: 2026-12-12-firecrawl-alexandria-from-scraping-the-web-to-li
title: "Firecrawl Alexandria: from scraping the web to licensing it for agents"
kind: distilled
derived_from: convo/2026-12/2026-12-12-firecrawl-alexandria-from-scraping-the-web-to-li.md
captured: "2026-12-12T17:30:10Z"
model: claude-opus-5-5
source_sha256: 62a3b14723104ad96d53d357396519282a9f3f812065b296860df2cd29925dcf
---

### 1 · **user:**

/productivity:report-panel firecrawl alexandria [t1]

### 2 · **assistant:**

Firecrawl is moving from **scraping the web to licensing it**. Alexandria lets an agent find a source, see what it holds and pull from it, all through one connection. The sources behind it are paid providers (550+, including Wikimedia Enterprise), Firecrawl's own indexes (Research, Developer, Government) and the live web. It launched with a $75M Series B, and "a good chunk" of that goes to buying knowledge.

| Layer | Key property |
|---|---|
| Access (CLI + skills, MCP, API) | Reuses the existing Firecrawl key |
| Own indexes | Primary sources that change slowly |
| Providers | Licensed and paid, one contract at a time |
| Live web | Fallback for everything else |
| Payouts | Self-serve version is still "soon" |

- **The moat** isn't crawling. It's **paid, licensed access**: owners who get paid have a reason to let agents in.
- **The constraint** is supply. Until self-serve payouts ship, every provider is a separate deal.
- **Claimed:** answers score 21% higher than with built-in web tools, across 845 tasks. The test is Firecrawl's own, so treat it as directional.
- **Threat:** model labs can sign the same deals for their built-in tools.
- **Gaps:** no pricing, no benchmark details, and nothing on showing users where an answer came from. [t2]

### 3 · **user:**

/productivity:intuition only rediscover it [t3]

### 4 · **assistant:**

Two people with a broken competitor-research agent reason their way to the design without knowing it exists. Every obvious fix fails:

- **Better search** still only ranks web pages. The company record sits in a directory behind a query box.
- **Scraping** the directory gets blocked, and it pays the owners nothing.
- **Indexing everything** works for papers, docs and law, but people and company data go stale the day you crawl them.

What's left is:
- Own indexes for big, slow-changing material.
- Paid direct access for data the owners keep fresh.
- The live web for the long tail.
- **One connection** the agent can browse.

Then: why would owners let us in? **Because we pay them.** One deal per source doesn't scale, so the payouts have to be **self-serve**. "If we drop the payout, the owners start blocking us again, and we're back to scraping listicles." [t4]

### 5 · **user:**

/productivity:intuition only apply it simulation [t5]

### 6 · **assistant:**

In a Series B meeting, a skeptical investor questions the founder, and each benefit comes with its cost said out loud:

- **Why pay for free data?** Agents using it scored 21% higher. But the test is self-reported, and the gain likely **shrinks to almost nothing** on long-tail questions the live web already answers.
- **Its 550 providers mean 550 contracts.** That's a sales org, and it doesn't grow like software until self-serve ships.
- **A model lab can copy one deal.** What's harder to copy is one connection covering indexes, providers, connectors and the live web, in any agent.
- **The bet:** "Alexandria only beats plain scraping if self-serve payouts bring in sources faster than we can sign them." [t6]

### 7 · **user:**

/productivity:few-shot the above [t7]

### 8 · **assistant:**

Five examples, then the rule:

1. **Developer question.** The answer comes from the Developer Index and cites the actual issue and the merged PR, not a blog post.
2. **Wikipedia.** Paying Wikimedia Enterprise turns an owner who might block you into a supplier.
3. **Built-in search (near-miss).** Search plus scraping can only reach pages. The 21% figure is a direction, not proof.
4. **Yesterday's pricing change at a small company.** No source covers it, so the agent falls back to the live web, and the advantage likely shrinks to almost nothing.
5. **Competitor research, then prospecting.** Both jobs run through one connection and one key.

The rule: **where the data comes from beats how well you search.** Pay owners so they keep letting you in. It only helps where coverage exists, and supply stays the bottleneck until self-serve payouts ship. [t8]

<!-- golden:questions -->
## Think on it

Firecrawl's Alexandria gives AI agents one connection to licensed providers, Firecrawl's own indexes and the live web, and pays the owners of the data. The session pulled out how it works, why it is built that way, and where it could fail.

- Why does Firecrawl, a scraping company, spend a chunk of $75M paying owners for data it could scrape? [t2]
- Why do better search, scraping and crawling everything each fail an agent doing competitor research? [t4]
- Why does paying owners, like Wikimedia, turn sites that might block agents into suppliers? [t4, t8]
- Why does Alexandria's claimed 21% quality gain likely shrink to almost nothing on long-tail questions? [t6, t8]
- Why do 550 separate provider contracts grow like a sales org instead of like software? [t6]
- What can a model lab not copy by signing the same Wikimedia deal? [t6]
- Why must self-serve payouts bring in sources faster than deals for Alexandria to beat plain scraping? [t6]
