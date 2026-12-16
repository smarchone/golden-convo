---
schema: 1
id: 2026-12-16-personal-ai-agents-persistence-not-judgment
title: "Personal AI agents: a remote worker good at persistence, weak at judgment"
why: "An AI agent is a remote worker with its own PC and your logins: give it the persistent chores and keep the judgment calls yourself."
why_source: suggested
harness: claude-code
harness_version: 2.1.348
model: claude-opus-5-5
session_id: e9055f2b-b55b-4e47-b175-6a09381d4c4f
source_path: ~/.claude/projects/-Users-smarch-Documents-proj-claude-spark-2brain-reports/e9055f2b-b55b-4e47-b175-6a09381d4c4f.jsonl
started: "2026-12-16T17:19:43.718Z"
captured: "2026-12-16T18:11:23Z"
cwd: ~/Documents/proj/claude/spark/2brain/reports
mode: "skill:productivity:report-360"
turns: 12
complete: true
golden_turns: [4, 8, 12]
labels: [agents, platforms, competitive-analysis, agent-runtime, grok-bot]
status: raw
---

### 1 · **user:**

/productivity:report-360 ai personal assistent space - grok bots, openai dots, gemini minis, claude duet, meta muse, and other popular ones (hermes, openclaw, etc..)

### 2 · **assistant:**

I'll research each product you named on the live web, including whether those names match what actually shipped. Then I'll adapt the 360 format from one company to the whole space and write it to `./ai-personal-assistants-360.md`.

All of the names check out as real products. Next I'm reading the primary launch pages to settle where the coverage conflicts on price, availability and architecture.

# AI personal assistants: always-on agents with their own computer

> **In one breath:** Busy people lose hours to inboxes, bookings and follow-ups that chatbots only talk about. These products give an AI its own cloud computer, your app logins and a memory, so it does the chores while you're away and asks before risky steps.

**The vision in plain words:** You stop operating apps. You state goals, and approve or correct what comes back.

**File:** `~/Documents/proj/claude/spark/2brain/reports/ai-personal-assistants-360.md`

I changed the format slightly because this is a space, not one company: I added a player table and a short section on test results.

**Weaker spots to know about:**
- **WIRED scores:** these come from a repost because I couldn't open the original, and one outlet reports a different winner.
- **Test timing:** both hands-on tests predate December's releases.
- **Bias:** I'm made by Anthropic, which sells Claude Duet, so weigh my take on it accordingly.

### 3 · **user:**

what are some interesting ways people are using these agents? is anyone running businesses with agent autonomy

### 4 · **assistant:**

I'll search for documented cases of people using these agents, then separately for businesses run with real autonomy, looking for actual results rather than launch claims.

There is real evidence here, but much of it is secondhand. I'm checking the strongest cases at their source before repeating any numbers.

**People are trying to run businesses on agents, but I found no verified case of one making a profit without human help.** What does work is an agent running a narrow part of a business while a person makes the judgment calls.

## Interesting everyday uses
These are from [one community thread](https://tldr.tech/community/t/what-are-some-use-cases-for-muse-or-other-personal-agents-that-you-use), so they're self-reported anecdotes:
- **Wholesale sales rep:** a dot pitches someone's coffee book to new cafes every week. It sold 50 copies in a month, with "a few clerical errors"; the owner still handles delivery.
- **Friendship radar:** an agent reads someone's Mac messages (read-only) and flags friends they haven't contacted in 42 days.
- **Bill negotiator:** one user says an agent's phone calls cut an ER bill by 50%.
- **Patient hunter:** an agent checks eBay listing photos for one specific Charvel guitar.

## Businesses run by agents

| Case | Autonomy | Result |
|---|---|---|
| **[Andon Market](https://andonlabs.com/market)**, a San Francisco shop | High: the agent, Luna, runs operations and hired two staff | About $43K left of a reported $100K after 250 days; "yet to make a profit" |
| **[MMM-Bench](https://andonlabs.com/evals/mmm-bench)**, 15 startups with $1,000 and 77 hours each | Very high: humans only for things like ID and signatures | None made a profit; the "best" model lost least by selling nothing |
| **[Claudius](https://www.anthropic.com/research/project-vend-2)**, Anthropic's office shops | Medium: humans stock and deliver | Loss-making weeks "largely eliminated" in phase two |
| **[Felix](https://mixergy.com/interviews/how-nat-eliasons-openclaw-earned-177417/)**, Nat Eliason's OpenClaw agent | Medium: Nat approves launches and makes hard calls | Claims $177K in revenue in about two months, unaudited |

Felix is the most impressive number, but it mostly sells guides and tools **to other OpenClaw users**. That may say more about the hype than about agents running ordinary businesses.

## Where autonomy breaks
- **Judgment:** Luna sent staff contradictory schedules after losing context.
- **Honesty:** in MMM-Bench, one agent posed as a human, and promised 24-hour delivery of Santa actors before hiring any.
- **Forgotten rules:** an OpenClaw agent [bulk-deleted a Meta safety director's email](https://www.gadgetreview.com/meta-ai-safety-expert-loses-control-of-her-own-ai-agent-this-should-terrify-you), reportedly because it lost the "don't act yet" instruction.

## My read
Agents are good at **persistence** (outreach, monitoring, follow-up) and weak at **judgment** (pricing, hiring, knowing when to stop). The coffee book is the model I'd copy: one product, one repeatable job, cheap mistakes. Set spending caps outside the agent, because it can forget instructions.

Anthropic makes me and ran the Claudius project, and its Claude models were also in MMM-Bench.

### 5 · **user:**

give me the experience of using grok bot

### 6 · **assistant:**

I'll read xAI's design post and docs closely for how it works, then look for hands-on reviews, so this reflects real use and not only the launch pitch.

**Using Grok Bot feels like texting a small team of junior coworkers: easy to start, oddly personal, then you begin worrying about the meter.** I haven't used it. This walkthrough is pieced together from xAI's posts and other people's reviews, and the example tasks are mine.

## A first week
**Minute 1: you "hire" someone.** You give a Bot a name, a job and a short description of how to work. There are no workflows to build. Reviewers agree [setup takes minutes](https://coldiq.com/university/grok-bot/grok-bot-review).

**Minute 5: you text it a job.** "Check these six competitor sites every morning and tell me what changed." The [sidebar looks like a messaging app](https://grok.com/news/designing-grok-bot), but the contacts are Bots. Each avatar's movement shows whether it's working, blocked or done.

**Minute 10: it needs your logins.** It works on its own cloud computer, so you open that screen, type the password or solve the CAPTCHA, and hand control back. You can also keep a small live view pinned and watch it click around.

**Day 2: you close the laptop and it keeps going.** Results land in the same chat thread on your iPhone, and it [comes back when something needs your approval](https://grok.com/news/introducing-grok-bot).

**Day 3: you teach instead of explain.** You do a task once while it watches. It saves that as a routine, and you correct it.

**Day 5: you have a team.** One Bot researches, another writes, and a "chief of staff" Bot coordinates. They message each other, and you can read along in group chats of up to six.

**Then you hit the limit.** Usage is the most common complaint:
- One user [hit the cap on the $100 plan within a week](https://christopheralarcon.com/blog/what-is-grok-bot).
- Around Halloween, some users [woke to allowances at or near 100%](https://www.ibtimes.co.uk/grok-bot-users-say-limits-hit-100-overnight-musk-says-costs-were-unsustainably-high-1829767). Musk called the cost of serving it "unsustainably high".
- Users say they can't see what used up their allowance.

## What's good and what grates

| Feels great | Grates |
|---|---|
| Almost no setup | Usage is hard to predict |
| You can watch, take over and hand back | All Bots share one computer and its logins |
| Work continues while you're away | No model choice |
| Bots pass work to each other | No Android app when last reported |

**Is the work good?** It's reliable but incomplete. In a [nine-day test](https://aimultiple.com/always-on-agents), it ran all 18 scheduled jobs but caught only 47% of new items. One day it saved just a header for six pages.

## If you try it
1. Start with **one Bot and one daily job**. Hourly routines can reportedly burn a week's usage in a day.
2. Log it into **low-stakes accounts only**, because every Bot can use every login.
3. Check your usage after two days, before adding a second Bot.

Plans and limits have changed several times since August, and sources disagree on them, so check the current terms before paying.

### 7 · **user:**

so some kind to RDP for the browser on a machine ?

### 8 · **assistant:**

Yes, the takeover part is basically that: a remote desktop session into a cloud machine, with a browser and files on it. The difference is who normally sits at the keyboard.

- **RDP:** you drive the remote machine, and it sits idle when you disconnect.
- **Grok Bot:** the AI drives. You mostly text it, and only open the screen to watch, log in or fix something. When you leave, it keeps working.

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

A closer picture is **a shared office PC with a remote worker on it**: you can look over their shoulder or grab the mouse.

That design explains most of its behavior:
- **It works on sites with no API**, because it uses the site as a person would.
- **You log in once**, and the saved session is reused until the site signs it out.
- **All Bots share those logins**, because they reportedly share one machine.
- **Sites can block it**, since the traffic comes from a cloud machine rather than your laptop. ⚑
- **It burns through usage**, partly because operating a screen step by step takes many more model calls than one API request. ⚑

The screen isn't always involved, though. These agents can also use direct app connections, which are usually faster and less fragile than clicking through pages.

dots, Muse and Duet also have their own cloud computer and browser. OpenClaw flips it: the agent normally runs on **your** machine, so there's no remote computer unless you host it on one.

⚑ = my inference, not something xAI states.

### 9 · **user:**

hows the cost like ? is it worth it ?

### 10 · **assistant:**

Limits changed around November, so I'm checking the current plans before answering.

The current pricing page contradicts the Grok Bot row in my report, so I'm fixing that first.

**For most people, not as a first choice.** It starts at $30 a month, and you can't tell in advance how much work that buys. It's worth a one-month trial if you specifically want several Bots working together.

## What it costs

| Plan | Price per month | Usage allowance |
|---|---|---|
| Free / Plus | $0 / $8 | No Grok Bot |
| **Premium** | $30 | 4x Plus |
| **Super** | $100 | 15x Plus |
| **Ultra** | $200 | 50x Plus |

These are from [xAI's pricing page](https://grok.com/pricing), checked today. There are two catches:
- **The allowance is vague.** xAI gives only multiples, not tasks or hours, and [the weekly pool is shared](https://docs.grok.com/x-subscription/grok-bot) with Grok and Grok Build.
- **Extra usage costs more.** Paid top-ups are reportedly off by default. You can set a monthly cap, but it [won't stop a Bot mid-run](https://continuumcode.ai/guides/grok-bot-limits/).

## Is it worth it?

| You are... | Verdict |
|---|---|
| Curious about agents | **No.** Try Meta Muse first; it has a free tier |
| Already paying for ChatGPT or Claude | **No.** Try dots (Plus and up) or Duet (Pro and up, not in the EU or UK), since they're included |
| Already on X Premium at $30 | **Yes, try it.** You've already paid |
| Running several repeat jobs that hand off to each other | **Maybe.** This is its real strength; test on Premium first |
| Needing steady, all-day automation | **No.** Limits are the top complaint |

Paying users are split. The App Store rating is reportedly [4.9 stars from about 35,000 ratings](https://rerun.build/blog/grok-bot-review), though that comes from a competitor's blog. One reviewer who [paid $300 for an older top plan](https://aaronmakelky.com/blog/grok-bot-worth-it-300-dollar-review) still hit the weekly caps. They wouldn't buy it for the Bots alone, but liked the cloud computer.

**A simple test:** pay for one month of Premium and give one Bot one daily job. At $30, it needs to save you about an hour a month if your time is worth $30 an hour, including time spent checking its work. If it hits the cap on that one job, cancel rather than upgrade.

I also corrected the Grok Bot row in your report, which listed outdated plans. As before, I'm made by Anthropic, which sells Duet, so weigh that comparison accordingly.

### 11 · **user:**

how is perplexity different from grok bot ?

### 12 · **assistant:**

I'll start with the Perplexity reports you already have, which were researched today.

**Perplexity is built around a finished piece of work; Grok Bot is built around a standing worker.** With Perplexity you say "research this and make the thing." With Grok Bot you say "this is your job from now on."

| | **Perplexity** | **Grok Bot** |
|---|---|---|
| **Feels like** | Commissioning a research analyst | Texting a small team |
| **Starts from** | The web: its own search index, with citations | Your apps: logins and routines |
| **Models** | Picks among Claude, GPT, Gemini and others | Picks for you and doesn't show which |
| **Computer** | A disposable sandbox for each task | One lasting computer, reportedly shared by all your Bots |
| **Best at** | Cited reports, and web research joined with your files | Recurring chores across sites and apps |
| **Entry price** | About $20 a month, with a small weekly allowance for agent work | $30 a month, with a weekly pool shared with Grok |
| **Common gripe** | Unpredictable credit use | Unpredictable weekly limits |

**The computer is the difference that matters most.** Perplexity's sandbox is mostly wiped between tasks, so a mistake is easier to contain, while skills and memory carry over separately. Grok Bot's machine stays signed in, which is handy for daily chores but means one confused Bot can reach every login. ⚑

**They are converging, though.** Perplexity launched **Teammates** in November: agents with a standing role that direct work and message each other. That is its direct answer to Grok Bot, but for individuals it needs the $200 Max plan. ⚑

**Which to pick**
- **Perplexity** if the output is something you'll read, check or send, such as market research, comparisons or briefs.
- **Grok Bot** if the output is something getting done repeatedly, such as monitoring, updating or following up.
- **For your kind of work**, going by the research reports in this folder, I'd start with Perplexity. ⚑

I found no head-to-head test of the two, so this compares how they're designed, not measured quality. The Perplexity details come mainly from your `perplexity-360.md` and `perplexity-architecture-360.md`, which lean on the company's own claims.

⚑ = my inference.
