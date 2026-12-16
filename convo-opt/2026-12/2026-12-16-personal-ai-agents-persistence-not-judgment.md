---
schema: 1
id: 2026-12-16-personal-ai-agents-persistence-not-judgment
title: "Personal AI agents: a remote worker good at persistence, weak at judgment"
kind: distilled
derived_from: convo/2026-12/2026-12-16-personal-ai-agents-persistence-not-judgment.md
captured: "2026-12-16T18:10:54Z"
model: claude-opus-5-5
source_sha256: c341a18d7f9663f60ad875b2e13193c12436d95d42dc02a8c2967414c921939f
---

### 1 · **user:**

ai personal assistent space - grok bots, openai dots, gemini minis, claude duet, meta muse, and other popular ones (hermes, openclaw, etc..)

what are some interesting ways people are using these agents? is anyone running businesses with agent autonomy

[t1, t3]

### 2 · **assistant:**

These products give an AI its own cloud computer, your app logins and a memory, so it does chores while you're away and asks before risky steps.

**People are trying to run businesses on them, but I found no verified case of one making a profit without human help.** What works is an agent running a narrow part of a business while a person makes the judgment calls.

| Case | Autonomy | Result |
|---|---|---|
| **[Andon Market](https://andonlabs.com/market)**, a San Francisco shop | High: the agent runs operations and hired two staff | About $43K left of a reported $100K after 250 days |
| **[MMM-Bench](https://andonlabs.com/evals/mmm-bench)**, 15 startups, $1,000 and 77 hours each | Very high | None made a profit; the "best" model lost least by selling nothing |
| **[Claudius](https://www.anthropic.com/research/project-vend-2)**, Anthropic's office shops | Medium: humans stock and deliver | Loss-making weeks "largely eliminated" in phase two |
| **[Felix](https://mixergy.com/interviews/how-nat-eliasons-openclaw-earned-177417/)**, an OpenClaw agent | Medium: its owner makes the hard calls | Claims $177K in about two months, unaudited, mostly from other OpenClaw users |

The everyday wins are smaller. One person's dot pitches their coffee book to cafes each week and sold 50 copies in a month, by their own account.

**Agents are good at persistence** (outreach, monitoring, follow-up) **and weak at judgment** (pricing, hiring, knowing when to stop). Copy the coffee book: one product, one repeatable job, cheap mistakes. Set spending caps outside the agent, because it can forget instructions.

Disclosure: Anthropic makes me, sells Claude Duet and ran Claudius.

[t2, t4]

### 3 · **user:**

give me the experience of using grok bot

[t5]

### 4 · **assistant:**

**Like texting a small team of junior coworkers: easy to start, oddly personal, then you begin worrying about the meter.** I haven't used it; this comes from xAI's posts and other people's reviews.

- **Minute 1:** you give a Bot a name and a job.
- **Minute 10:** it needs your logins, so you open its screen, sign in and hand control back.
- **Day 2:** you close the laptop and it keeps going.
- **Day 3:** you do a task once while it watches, and it saves a routine.
- **Day 5:** several Bots pass work to each other.
- **Then you hit the limit,** the most common complaint.

It's reliable but incomplete: in a [nine-day test](https://aimultiple.com/always-on-agents) it ran all 18 scheduled jobs but caught only 47% of new items.

[t6]

### 5 · **user:**

so some kind to RDP for the browser on a machine ?

[t7]

### 6 · **assistant:**

Yes, the takeover part is. The difference is who sits at the keyboard: with RDP you drive, while here the AI drives and you drop in to watch, log in or fix something.

```
you ──chat──────────────► Bot (AI model)
 │                          │ clicks, types, reads
 │                          ▼
 └──takeover (RDP-like)──► cloud computer
                           browser · files · saved logins
                                │
                                ▼
                           Gmail, Salesforce, any site
```

Think of **a shared office PC with a remote worker on it**. That explains most of its behavior:

- It works on sites with no API.
- All Bots reportedly share one machine, and so its logins.
- Sites can block it, and working a screen step by step burns usage (both my inference).

[t8]

### 7 · **user:**

hows the cost like ? is it worth it ?

how is perplexity different from grok bot ?

[t9, t11]

### 8 · **assistant:**

**For most people, not as a first choice.** Plans are $30, $100 or $200 a month, and xAI doesn't say how much work that buys. Meta Muse has a free tier, and dots or Duet come with paid ChatGPT or Claude plans. Try one month if you want several Bots handing off to each other.

**Perplexity is built around a finished piece of work; Grok Bot is built around a standing worker.**

| | **Perplexity** | **Grok Bot** |
|---|---|---|
| **Starts from** | The web, with citations | Your apps: logins and routines |
| **Computer** | A disposable sandbox for each task | One lasting computer |
| **Best at** | Cited reports | Recurring chores |

**The computer matters most.** A wiped sandbox contains mistakes better; a machine that stays signed in is handy, but one confused Bot can reach every login (my inference). The two are converging: Perplexity's new Teammates also have standing roles. I found no head-to-head test.

[t10, t12]

<!-- golden:questions -->
## Think on it

Personal AI agents such as Grok Bot, dots and Muse work like a remote worker on a cloud computer, signed in to your apps. They keep at repetitive chores well, but this search found no verified case of one running a profitable business alone.

- Why did 15 AI-run startups all lose money, with the "best" model losing least by selling nothing? [t4]
- Why can an agent sell 50 coffee books a month, yet struggle to run a whole shop? [t4]
- If an agent earns $177K mostly from other agent fans, what does that prove about ordinary businesses? [t4]
- Why should spending caps sit outside the agent, when you could simply tell the agent its budget? [t4]
- Is an agent that runs every scheduled job but catches 47% of new items reliable? [t6]
- What changes when the AI sits at the remote desktop and you are the visitor? [t8]
- If all your Grok Bots share one signed-in computer, what can one confused Bot reach? [t8, t12]
- When is Perplexity's throwaway computer per task better than Grok Bot's computer that stays signed in? [t12]
