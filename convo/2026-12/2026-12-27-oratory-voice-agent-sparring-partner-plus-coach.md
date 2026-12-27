---
schema: 1
id: 2026-12-27-oratory-voice-agent-sparring-partner-plus-coach
title: "Oratory practice agent: speech-to-speech sparring partner plus a separate coach, and session length drives cost"
why: Voice agents bill two ways, a taxi meter or a snowball, so session length decides the cost, and hearing my delivery decides the model.
why_source: suggested
harness: claude-code
harness_version: 2.1.358
model: claude-opus-5-6
session_id: f87e7151-d237-4477-baf6-553365943238
source_path: ~/.claude/projects/-Users-smarch-Documents-proj-claude-spark-2brain-reports/f87e7151-d237-4477-baf6-553365943238.jsonl
started: "2026-12-26T11:39:39.687Z"
captured: "2026-12-27T17:16:16Z"
cwd: ~/Documents/proj/claude/spark/2brain/reports
turns: 12
complete: true
golden_turns: [2, 6, 8]
labels: [agents, platforms, build-vs-buy, product-idea]
status: raw
---

### 1 · **user:**

i want to build a conversational agent for practicing my oratory skills - explain, negotiate, pursuade, debate, defend, interview etc...

im thinking elevenlabs and gemini live as candidates... WDYT?
what are my options... do some research.

also give me cost mental model for each

### 2 · **assistant:**

I'll pull current pricing first, since voice API rates change often.

Secondary sources agree on the headline rates. I'll check them against vendor pages, including whether re-sent context changes the real cost.

The largest open cost question is whether Gemini re-bills history every turn. I'll check that, along with Hume's status.

**Start with Gemini Live for the conversation, plus a separate coach model that reviews the recording afterwards.** ElevenLabs is the better pick if distinctive voices or swapping the LLM matter more than cost. I'm assuming this is mainly for your own use, about 15 minutes a day.

## Why split it in two
- **Sparring partner (live):** plays the hostile interviewer, the tough buyer or the debate opponent. It needs speed and has to stay in character.
- **Coach (after the session):** scores structure, evidence, concessions, filler words and pace. It can be slow and smart, and costs about $0.03 per session with Claude Sonnet 5.6 on the transcript. To judge tone, send the audio to a model that accepts it, such as Gemini Flash.

## Your options and what they cost
Estimates assume a 15-minute session, one exchange per minute and equal talking time.

| Option | How you pay | 15 min | 450 min/month | Best for |
|---|---|---|---|---|
| **Gemini Live** (`gemini-live-1`) | Tokens; history re-billed each turn | $0.23–0.68 | $7–20 | Cheapest start; has a free tier |
| **LiveKit + your own STT/LLM/TTS** | Sum of the parts | ~$0.57 | ~$17 | Full control, most work |
| **OpenAI GPT-Live** | $0.05/min | $0.75 | ~$23 | Predictable bill |
| **OpenAI Realtime 2.1** | Tokens; history re-sent each turn | $0.76 if cached, up to $3.74 | $23–112 | Speech-to-speech with token-level control |
| **Deepgram Voice Agent** | $0.075/min | $1.13 | ~$34 | Bundled voice pipeline |
| **Grok Voice** | $0.08/min | $1.20 | ~$36 | Another flat-rate option |
| **ElevenLabs Agents** | $0.08/min + LLM | ~$1.30 | ~$40 | Voices, choice of LLM, little plumbing |
| **Gemini Duplex** | $0.09/min + thinking | $1.35+ | $41+ | Listens while it speaks |

I left out Hume because its docs no longer showed its voice agent product or a price.

## Cost mental models
- **Flat rate (ElevenLabs, GPT-Live, Grok, Deepgram): a taxi meter.** Cost is minutes × rate, and silence probably counts too.
- **Token-based (Gemini Live, OpenAI Realtime): a snowball.** Each turn pays again for the conversation so far, so doubling the session can nearly quadruple the history cost. Caching or context compression limits this. The low Gemini figure assumes full caching, which isn't guaranteed.
- **Build your own (LiveKit): a grocery bill.** You can swap each item, but you pay in engineering time.

At your volume, the gap is roughly $7 versus $40 a month, so **practice quality should matter more than price**.

## What could make or break it
1. **Pauses:** good speakers pause, and voice agents may read that as "your turn is over". Gemini's default is about 800 ms, but it's adjustable. Add a push-to-talk mode for speeches.
2. **Interruptions:** Gemini Live lets you interrupt it, but it's turn-based, so it won't naturally cut you off. For debate, test Duplex or GPT-Live.
3. **Niceness:** models tend to concede. Give the opponent a hidden goal, a walk-away point and rules for when it may yield.
4. **Privacy:** Gemini's free tier uses your data to improve Google's products; the paid tier doesn't. Avoid real interview or work details on the free tier.
5. **Session limits:** Gemini audio sessions stop at 15 minutes unless you turn on compression.

## What I'd do
1. Try **Yoodli** first. It already does AI roleplay, has 5 free sessions, and is reportedly about $8/month billed annually. Note what it lacks.
2. Build one mode, **negotiation**, on Gemini Live with a post-session scorecard.
3. Run the same scenario on ElevenLabs' 15 free minutes and compare realism, pauses and pushback.
4. Add other modes as configuration: persona, hidden goal and scoring rubric.

Is this just for you, or a product for others? For a product, I'd weigh ElevenLabs and the flat-rate options more heavily, because predictable cost per user matters more.

**Sources:** vendor pages, except Yoodli's price, which comes from a third-party review. Session costs are my calculations.
- [ElevenLabs Agents pricing](https://elevenlabs.io/pricing/agents)
- [Gemini pricing](https://aistudio.google.com/docs/pricing), [Live billing](https://aistudio.google.com/docs/live-api/best-practices), [Live capabilities](https://aistudio.google.com/docs/live-api/capabilities) and [session limits](https://aistudio.google.com/docs/live-api/session-management)
- [OpenAI pricing](https://developers.openai.com/api/docs/pricing) and [Realtime costs](https://developers.openai.com/api/docs/guides/realtime-costs)
- [Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [LiveKit pricing](https://livekit.com/pricing)
- [Deepgram pricing](https://deepgram.com/pricing)
- [xAI models](https://docs.grok.com/docs/models)
- [Yoodli review](https://makerstack.co/reviews/yoodli-review/)

### 3 · **user:**

how much is the free tier for gemini-live-1

### 4 · **assistant:**

The price is $0, but I haven't checked the usage cap yet, so I'll look at Google's rate-limit page.

**It's $0 for both audio in and audio out, with usage caps rather than a dollar credit.** Google's published free-tier limits for `gemini-live-1` are:

| Limit | Free tier | Paid Tier 1 |
|---|---|---|
| Requests per day | **20** | 5,000 |
| Requests per minute | 5 | 150 |
| Tokens per minute | 65,000 | 250,000 |
| Concurrent sessions | 5 | 100 |

Google publishes no daily minutes cap. Limits apply per project, and the daily count resets at midnight Pacific.

**For your 15 minutes a day, it depends on what counts as a "request":**
- **If it's one session:** 20 a day is far more than you need.
- **If it's one exchange:** 20 a day is about one 15-20 minute session at one exchange per minute, and less for a rapid debate.

The pages I checked don't say which it is. Run one test session, then see how far the count moves in your [AI Studio rate limit dashboard](https://aistudio.google.com/rate-limit).

**Other catches:**
- Free-tier data is used to improve Google's products, so keep real interview or work details out.
- If history counts towards the token limit as it does for billing, fast exchanges late in a session could approach 65,000 per minute. Context compression would help.
- Google says these limits aren't guaranteed, and some projects need verification.

If you outgrow it, my earlier estimate for the paid tier was about **$7-20 a month** at 15 minutes a day. Paid-tier data isn't used to improve Google's products.

**Sources:** [Gemini rate limits](https://aistudio.google.com/docs/rate-limits), [gemini-live-1 model page](https://aistudio.google.com/docs/models/gemini-live-1), [Gemini pricing](https://aistudio.google.com/docs/pricing)

### 5 · **user:**

remove the assumption of 15 min/day

### 6 · **assistant:**

Without a fixed daily amount, **session length** is what matters, because token-based options cost more per minute as a conversation goes on. These are my estimates per session, still assuming one exchange per minute and equal talking time:

| Option | 5 min | 15 min | 30 min | 60 min |
|---|---|---|---|---|
| **Gemini Live** | $0.07-0.12 | $0.23-0.68 | $0.52-2.38 | $1.24-8.81 |
| **LiveKit + your own parts** | ~$0.19 | ~$0.57 | ~$1.14 | ~$2.28 |
| **OpenAI GPT-Live** | $0.25 | $0.75 | $1.50 | $3.00 |
| **OpenAI Realtime 2.1** | $0.24-0.53 | $0.76-3.74 | $1.60-13.97 | $3.52-53.86 |
| **Deepgram** | $0.38 | $1.13 | $2.25 | $4.50 |
| **Grok Voice** | $0.40 | $1.20 | $2.40 | $4.80 |
| **ElevenLabs + Sonnet 5.6** | ~$0.43 | ~$1.30 | ~$2.70 | ~$5.80 |
| **Gemini Duplex** (plus thinking) | $0.45+ | $1.35+ | $2.70+ | $5.40+ |

For ranges, the low end means history is fully cached and the high end means no caching. Gemini Live needs context compression past 15 minutes, which should also pull its high end down.

**Monthly cost = cost per session × sessions per month.** For example, 20 sessions of 30 minutes would be about $10-48 on Gemini Live, $30 on GPT-Live, or $54 on ElevenLabs.

**What changes:**
- **Short drills (5-15 min):** Gemini Live is cheapest, or close to it even without caching.
- **Long sessions (30+ min):** Gemini Live is only reliably cheap if caching or compression works. GPT-Live is the safer predictable choice.
- **Many short sessions beat one long one:** four 15-minute Gemini sessions cost at most about $2.70, versus up to $8.81 for one 60-minute session.

**On Gemini's free tier**, the cap is 20 requests a day. If a request is a session, that's 20 sessions. If it's an exchange, that's only about 20 minutes of practice in total at this pace, so check that before relying on it.

My recommendation is still to start with Gemini Live, using short sessions with a scorecard after each one.

### 7 · **user:**

which one are speach to speach models

### 8 · **assistant:**

**Speech-to-speech** (the model takes in audio and produces audio directly):
- **Gemini Live** (`gemini-live-1`)
- **Gemini Duplex** (`gemini-live-duplex-1`), which also listens while it speaks
- **OpenAI Realtime 2.1** and its mini version
- **OpenAI GPT-Live**
- **Grok Voice 3.0**

**Pipeline** (speech → text → LLM → speech):
- **ElevenLabs Agents**
- **Deepgram Voice Agent**

**Either: LiveKit** is a framework, not a model. My cost estimate assumed a pipeline, but it can also run speech-to-speech models such as Grok Voice.

**Why it matters for oratory practice:**

| | Speech-to-speech | Pipeline |
|---|---|---|
| **Hears your delivery** (tone, hesitation, emphasis) | Potentially, since it gets the audio | Mostly lost, since the LLM generally sees only text |
| **Conversation feel** | Usually faster and more natural | Often a bit slower, with more handoffs |
| **Choice of LLM** | Locked to the vendor's model | Your pick, including Claude |
| **Voice choice** | Vendor's set | Much wider, especially ElevenLabs |
| **Debugging and control** | Harder | Easier, with text at each step |

For this project, I'd use **speech-to-speech for the sparring partner**, because delivery and timing are part of the skill. Hearing your tone doesn't guarantee good feedback on it, though, so keep the separate coach and give it **the recording as well as the transcript**.

That still points to **Gemini Live first**. Try **Duplex or GPT-Live** if you want an opponent that can talk over you.

### 9 · **user:**

build the negotiation mode on gemini live

build the negotiation mode on gemini live... tell me how its done before implementing it

### 10 · **assistant:**

It would be a small local web app: you negotiate by voice in the browser, then get a scorecard. Nothing has been built yet.

## How it works
```
Browser (mic + speaker)  ⇄  local server (holds API key)  ⇄  Gemini Live
                                   ↓ session ends
                     recording + transcript → coach → scorecard
```

1. **Set up:** you pick a scenario and difficulty. You see your brief, but not the opponent's.
2. **Negotiate:** the server streams audio both ways. You can interrupt, and playback stops when you do.
3. **End:** you click End or hit the 12-minute limit, which stays under Gemini's 15-minute cap.
4. **Debrief:** Gemini 3.8 Flash reviews the audio and transcript, so you only need one API key.

## What makes it a real negotiation
Each scenario is one file, so adding more needs no code:

```yaml
name: Salary offer
your_brief: You have an offer of $150k. You want $175k.
opponent:
  persona: Friendly but firm hiring manager
  opening: $150k
  limit: $168k          # hidden from you
  hidden_priority: Needs you to start in 3 weeks
  concession_rule: Only move for a reason or a trade; never two moves in a row
```

The rules live in the prompt, so the opponent may sometimes cave or leak its limit. The coach will flag that, so we know whether stricter controls are needed.

## Handling pauses
- **Open mic:** waits about 1.2 seconds before replying, up from the default of roughly 0.8.
- **Push-to-talk:** it replies only when you release the key.

## Scorecard
- Result compared with the opponent's hidden limit, now revealed
- Scores for anchoring, questions asked, trades versus giveaways, and composure
- Three quoted moments, each with a stronger line
- One thing to practice next time

## Build choices
- **Stack:** Python server and one plain HTML page, with no database
- **Storage:** recordings, transcripts and scorecards stay in a local folder, though audio still goes to Google
- **Starting scenarios:** salary, vendor contract renewal, and a scope/deadline dispute
- **Left out:** accounts, hosting, other modes and progress charts

I'd build it in this order: voice loop, scenarios, then scorecard. Writing it should take me a few minutes. The real test is you talking to it, because I can't judge the pauses or realism for you.

**You'd need** a Gemini API key set as `GEMINI_API_KEY` (don't paste it here) and headphones to prevent echo. On the free tier, use made-up details, since Google can use that data to improve its products.

Should I build this in a new folder, `~/Documents/proj/claude/spark/negotiation-coach`, with those three scenarios?

### 11 · **user:**

OpenAI Realtime 2.1 vs GPT live ??

### 12 · **assistant:**

I have pricing for both, but not enough on how they behave, so I'll check OpenAI's docs.

**For this project I'd choose GPT-Live.** It can listen while it speaks, costs a predictable amount, and gives you the recording for your coach. Realtime 2.1 is better if you want tight control over turns and reasoning inside the voice model.

| | **GPT-Live 1.2** | **Realtime 2.1** |
|---|---|---|
| **Conversation** | Full duplex: both sides can speak at once | Turn-taking, and you can interrupt it |
| **Reasoning** | Handed to a separate backend model | Built into the voice model |
| **Pauses** | Low/medium/high eagerness; low gives you more time | Exact silence length, detection based on your words, or manual turns |
| **Push-to-talk** | Not documented | Possible with manual turns |
| **Recording** | Downloadable stereo WAV with each speaker on their own channel, kept 30 days | No full-session download found; you'd record it yourself |
| **Session limit** | Has one, but I couldn't find the length | 60 minutes |
| **Cost** | $0.05/min, plus any backend model use | Tokens, with history re-sent each turn |
| **15 min** | $0.75 + backend | $0.76-3.74 |
| **30 min** | $1.50 + backend | $1.60-13.97 |

My earlier GPT-Live estimates left out the backend charge. It could be small if the opponent rarely needs to delegate, but I don't have a figure.

**For negotiation:**
- **GPT-Live** is closer to a real, messy conversation with overlap. The risk is depth: since reasoning is delegated, test whether it holds its limit and trades sensibly under pressure.
- **Realtime 2.1** may be better at strategy because it reasons within the conversation. More reasoning can add delay and cost, though.

**Compared with Gemini Live:** I'd still build on Gemini first, because it has a free tier and is likely cheaper for short sessions. I found no free API tier for either OpenAI model. GPT-Live is the one I'd test next, using the same scenario, if Gemini feels too polite or too turn-based.

I can keep the voice connection separate from the scenarios and scorecard, so adding GPT-Live later doesn't mean a rewrite.

**Sources:** [GPT-Live 1.2](https://developers.openai.com/api/docs/models/gpt-live-1.2), [Realtime 2.1](https://developers.openai.com/api/docs/models/gpt-realtime-2.1), [GPT-Live conversations](https://developers.openai.com/api/docs/guides/live-conversations), [Realtime guide](https://developers.openai.com/api/docs/guides/realtime)

Should I go ahead and build the Gemini Live version in `~/Documents/proj/claude/spark/negotiation-coach`, with a swappable voice connection?
