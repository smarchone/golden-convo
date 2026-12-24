# Salesforce: the customer system of record, courting agents
*Researched 24 Dec 2026 · ⚑ = my inference · written by Claude, whose maker Anthropic is a Salesforce partner (Claudeforce), so weigh those parts accordingly*

> **In one breath:** Companies that sell to and support many customers have those relationships scattered across inboxes, spreadsheets and teams. Salesforce keeps the shared record, the rules and the workflows in one rented system, so people, and now AI agents, can act on the same facts.

## The problem
**Before:** A rep quits, and their deals leave with them, in a private inbox and a spreadsheet. ⚑
**After:** The next rep, or an agent, opens the account and sees every contact, quote and complaint. ⚑
Why it was hard to solve before: customer software meant buying servers and a long install; Salesforce rented it through a browser.

## The vision
**Stated:** "Why should you ever log into Salesforce again?" (co-founder Parker Harris, [Headless 360 launch](https://www.salesforce.com/news/stories/salesforce-headless-360-announcement/), Apr 2026)
**In plain words:** You stop visiting the CRM. You ask in Slack, Claude or wherever you work, and agents read and update it for you.
**Read from their moves:** They're giving up the *screen* to keep the *record and the rules*, then charging agents at the door. ⚑
**Product sense:** Let customers reshape the software **without code**, and it turns into how the company runs.
**Next step toward it:** Agent traffic becomes a revenue line of its own, reported beside seats. ⚑

## How it got here
- `2000 — "The End of Software" launch:` [CRM as a website](https://www.salesforce.com/news/stories/the-history-of-salesforce/), not an install.
- `2005–08 — AppExchange, then Force.com:` others build on it, so a product becomes a platform.
- `2021 — Slack:` buys the place where work conversations happen.
- `2024–25 — Agentforce, then Informatica:` sells agents that do the work, then [buys the data plumbing](https://www.salesforce.com/news/press-releases/2025/11/18/salesforce-completes-acquisition-of-informatica/) they need.
- `2026 — Headless 360, Fin, AIforce:` opens everything to outside agents, buys [Fin (formerly Intercom) for about $3.6B](https://www.businesswire.com/news/home/20260615943200/en/Salesforce-Signs-Definitive-Agreement-to-Acquire-Fin), and puts Salesforce [inside Claude and Slack](https://www.salesforce.com/news/stories/aiforce-announcement/).

## The mental model now
The first four are [Salesforce's own layers](https://www.salesforce.com/news/stories/salesforce-headless-360-announcement/).
1. **Data 360** (context) — customer data joined up, often read in place from Snowflake and others → one view of the customer.
2. **+ Customer 360** (work) — the sales, service, marketing and commerce apps → your rules and processes, not just data.
3. **+ Agentforce** (agency) — agents that use that data and those rules → work gets done, not just logged.
4. **+ Slack** (engagement) — where people and agents meet → approvals and handoffs in one thread.
5. **+ AIforce** (any surface) — live Salesforce views inside other tools → the CRM comes to you.

```
   Claude · Slack · Lightning · other agents
                    │
              [ AIFORCE ]         any surface
                    │
             [ AGENTFORCE ]       does the work
                    │
            [ CUSTOMER 360 ]      rules, workflows, permissions
                    │
              [ DATA 360 ]        joined-up customer data
                    │
      Snowflake · AWS · ERP · web · email
```
**The loop:** `record the customer → automate the process → agents act → every action is recorded → better context for the next one`

**How you pay:** three meters at once.
- **Seats:** per user, still the core of the business.
- **Agent work:** [$0.10 a standard action](https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/), or [flat multi-year deals](https://www.theregister.com/software/2025/12/12/salesforce-opts-for-seat-based-ai-licensing/1997517) for buyers who want predictable bills.
- **Outside agents:** rates published 2 Dec, [reportedly 1¢ for a simple action and 10¢ for a complex one](https://salesforcedevops.net/index.php/2026/12/03/salesforce-agent-identity-memory-pricing/). I couldn't confirm when billing starts.

## Is it working?
- **The business, yes:** Q3 revenue was [$11.6B, up 13%](https://www.salesforce.com/news/press-releases/2026/12/02/fy27-q3-earnings/). Without Informatica's $470M, that's roughly 9%. ⚑
- **The agents, unclear:** the Q3 release gave no Agentforce recurring revenue, a figure [reported at over $1.5B a quarter earlier](https://thebayareabrief.com/articles/salesforce-q3-fiscal-2027-stops-reporting-agentforce-arr-agentic-work-units-guidance-stock-falls-dec-2026). It led with 7.2B "Agentic Work Units" instead, which count activity, not money.
- **The opening-up, early signs:** weekly calls to its MCP servers (how outside agents connect) grew more than 6x in a quarter, from an undisclosed base.

## In the ecosystem
```
 UPSTREAM      AWS, Google Cloud · Claude, Gemini, NVIDIA · Snowflake
                                   │
 BESIDE                            ▼
 Microsoft, HubSpot ───────── [ SALESFORCE ] ───────── ServiceNow, AI-native tools
                                   │
 DOWNSTREAM    sales, service, marketing teams · consultancies · AppExchange apps
```
- **Wins when:** the company is large, its processes are odd, and permissions and audit matter.
- **Loses when:** the team is small and wants it simple (HubSpot ⚑), or already lives in Microsoft's bundle ⚑.
- **The bet:** agents still need a governed system of record, and will pay to use *this* one rather than a copy of its data. ⚑

## Three lenses
- **CEO** — **Moat:** 20 years of each customer's own rules and fields, painful to rebuild elsewhere ⚑ · **Threat:** AI budgets raiding software budgets; in KeyBanc's December survey, [38% of CIOs expect to cut traditional software for AI-native tools](https://247wallst.com/investing/2026/12/17/salesforce-stock-is-down-57-and-just-got-a-sell-rating/), up from 14% · **Bet on it?** Watch: the base is solid, but the agent revenue just got harder to see.
- **PM** — **Job it owns:** "what's going on with this customer, and what's next?", starting at the account record · **Delight:** the update writes itself from the conversation ⚑ · **Gap:** reps have long treated data entry as a chore done for managers ⚑.
- **Architect** — **Core design choice:** [everyone shares one platform, and customizations are stored as metadata](https://architect.salesforce.com/fundamentals/architecture-basics); upgrades are painless, but hard limits cap what your code can do · **Hard problem:** mixing agents that guess with records that must be right · **Build on it:** APIs, MCP tools and CLI cover nearly everything, but [Slack's terms bar bulk export and model training](https://www.cloudspress.com/salesforces-slack-api-rules-restrict-bulk-exports-and-llm-training-but-not-all-ai-search/).

**Open, with a toll:** Salesforce welcomes outside agents to *act* through its doors, but restricts them from *taking the data home*. ⚑

## Non-trivial use cases
All results are reported by the vendor or its customers.
- **Identify a material from a photo** — Bolton Adhesives customers upload a picture, and an agent picks the right glue from 200+ products, with [93% recommendation accuracy](https://www.salesforce.com/news/stories/unique-ways-companies-use-agentforce/). *Why it's non-obvious:* it's product expertise, not CRM.
- **Match donated goods to charities** — Good360 has agents rank the best recipients and nearest drop-off for each donation. *Why it's non-obvious:* the "customer" is a truckload looking for a home.
- **Untangle airline name changes** — Southwest splits one request among [specialist agents](https://www.salesforceben.com/complete-roundup-of-the-agentforce-keynote-at-dreamforce-26/) for intake, document checks and refunds. *Why it's non-obvious:* the hard part is routing, not chatting.

## Go deeper
- If agents replace some users, can per-action fees make up for the lost seats?
- What does an "Agentic Work Unit" actually count, and does it track value?
- If Claude or Slackbot becomes the front door, who owns the customer relationship?
- What would it really take to move a 15-year-old Salesforce setup somewhere else?
