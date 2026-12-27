---
schema: 1
id: 2026-12-27-oratory-voice-agent-sparring-partner-plus-coach
title: "Oratory practice agent: speech-to-speech sparring partner plus a separate coach, and session length drives cost"
kind: distilled
derived_from: convo/2026-12/2026-12-27-oratory-voice-agent-sparring-partner-plus-coach.md
captured: "2026-12-27T17:15:52Z"
model: claude-opus-5-6
source_sha256: 6be0a6d8066cd4bb4fb5aa66912423b1336a2628e0ce1746cdd3e30255811462
---

### 1 · **user:**

i want to build a conversational agent for practicing my oratory skills - explain, negotiate, pursuade, debate, defend, interview etc...

im thinking elevenlabs and gemini live as candidates... WDYT?
what are my options... do some research.

also give me cost mental model for each

remove the assumption of 15 min/day

[t1, t5]

### 2 · **assistant:**

**Start with Gemini Live for the conversation, plus a separate coach model that reviews the recording afterwards.** The sparring partner has to be fast and stay in character. The coach can be slow and smart. ElevenLabs is the better pick if distinctive voices or swapping the LLM matter more than cost.

There are three ways to pay:

- **Flat rate (ElevenLabs, GPT-Live, Grok, Deepgram): a taxi meter.** Minutes × rate.
- **Token-based (Gemini Live, OpenAI Realtime): a snowball.** Each turn pays again for the conversation so far, so doubling a session can nearly quadruple the history cost.
- **Build your own (LiveKit): a grocery bill.** Swap each item, but pay in engineering time.

So session length is what matters. Estimates per session, at one exchange per minute and equal talking time:

| Option | 5 min | 15 min | 30 min | 60 min |
|---|---|---|---|---|
| Gemini Live | $0.07-0.12 | $0.23-0.68 | $0.52-2.38 | $1.24-8.81 |
| LiveKit + your own parts | ~$0.19 | ~$0.57 | ~$1.14 | ~$2.28 |
| OpenAI GPT-Live (backend model extra) | $0.25 | $0.75 | $1.50 | $3.00 |
| OpenAI Realtime 2.1 | $0.24-0.53 | $0.76-3.74 | $1.60-13.97 | $3.52-53.86 |
| ElevenLabs + Sonnet 5.6 | ~$0.43 | ~$1.30 | ~$2.70 | ~$5.80 |

The low end assumes history is fully cached, the high end no caching. Four 15-minute Gemini sessions cost at most about $2.70, versus up to $8.81 for one 60-minute session.

What could break it: good speakers pause, and an agent may take that as the end of a turn (Gemini's default is about 800 ms, adjustable). Models also tend to concede, so give the opponent a hidden goal and a walk-away point.

[t2, t6, t12]

### 3 · **user:**

how much is the free tier for gemini-live-1

[t3]

### 4 · **assistant:**

It's $0 for audio in and out, capped at 20 requests a day, 5 a minute and 65,000 tokens a minute. Google's pages don't say whether a request is a session or an exchange. If it's an exchange, 20 a day is only about 20 minutes of practice at one exchange per minute. Free-tier data is used to improve Google's products, so keep real interview or work details out.

[t4, t6]

### 5 · **user:**

which one are speach to speach models

[t7]

### 6 · **assistant:**

**Speech-to-speech:** Gemini Live, Gemini Duplex, OpenAI Realtime 2.1, GPT-Live and Grok Voice. **Pipeline (speech → text → LLM → speech):** ElevenLabs Agents and Deepgram. LiveKit is a framework that can run either.

In a pipeline the LLM generally sees only text, so tone, hesitation and emphasis are mostly lost. Delivery is part of the skill here, so use speech-to-speech for the sparring partner. Hearing your tone doesn't guarantee good feedback on it, so give the coach the recording as well as the transcript.

[t8]

### 7 · **user:**

build the negotiation mode on gemini live... tell me how its done before implementing it

[t9]

### 8 · **assistant:**

A small local web app: negotiate by voice in the browser, then get a scorecard.

```
Browser (mic + speaker)  ⇄  local server (holds API key)  ⇄  Gemini Live
                                   ↓ session ends
                     recording + transcript → coach → scorecard
```

Each scenario is one file, with a limit you can't see:

```yaml
name: Salary offer
your_brief: You have an offer of $150k. You want $175k.
opponent:
  persona: Friendly but firm hiring manager
  opening: $150k
  limit: $168k          # hidden from you
  concession_rule: Only move for a reason or a trade; never two moves in a row
```

The rules live in the prompt, so the opponent may sometimes cave or leak its limit, and the coach flags it. Open mic waits about 1.2 seconds before replying; push-to-talk waits for the key. The scorecard reveals the limit, scores anchoring, questions, trades and composure, and rewrites three quoted moments.

[t10]

### 9 · **user:**

OpenAI Realtime 2.1 vs GPT live ??

[t11]

### 10 · **assistant:**

**GPT-Live, for this project.** It listens while it speaks, costs $0.05 a minute plus any backend model use, and gives you a stereo recording with each speaker on their own channel. The risk is depth: reasoning is delegated to a separate model, so test whether it holds its limit under pressure.

Realtime 2.1 reasons inside the voice model and gives exact control over pauses, but it's turn-taking and re-sends history each turn.

Still build on Gemini first, for the free tier and likely cheaper short sessions. Test GPT-Live next if Gemini feels too polite or too turn-based.

[t12]

<!-- golden:questions -->
## Think on it

Someone wants a voice AI to practice negotiating, debating and interviewing out loud. The conversation compared the available voice services, their costs, and how a negotiation opponent would work.

- Why should a fast AI play your opponent while a separate, slower AI scores the recording afterwards? [t2]
- Why can one 60-minute Gemini session cost $8.81 when four 15-minute sessions cost at most $2.70? [t6]
- When does GPT-Live's flat $0.05 a minute beat Gemini Live's cheaper but growing bill? [t6, t12]
- If Gemini's free tier allows 20 requests daily, is that 20 sessions or 20 minutes of practice? [t6]
- What does a speaking coach miss when the AI reads your words as text and never hears hesitation? [t8]
- How does an AI tell a speaker's dramatic pause from a finished turn, when Gemini waits only 800 ms? [t2]
- Since AI models tend to concede, would a hidden $168k limit make a salary negotiator push back? [t2, t10]
- Would you trade GPT-Live's ability to talk over you for Realtime 2.1's built-in reasoning? [t12]
