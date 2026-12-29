---
schema: 1
id: 2026-12-27-oratory-voice-agent-sparring-partner-plus-coach
title: "Oratory practice agent: speech-to-speech sparring partner plus a separate coach, and session length drives cost"
kind: blog
topic: Learning
derived_from: convo/2026-12/2026-12-27-oratory-voice-agent-sparring-partner-plus-coach.md
captured: "2026-12-27T17:15:52Z"
source_sha256: 6be0a6d8066cd4bb4fb5aa66912423b1336a2628e0ce1746cdd3e30255811462
---

# Split the voice coach in two, and keep sessions short because some bills snowball

**Questions**
- ElevenLabs or Gemini Live for practising oratory, and what are my options?
- What is the cost mental model for each?
- Which models are speech-to-speech?
- How would the negotiation mode work?
- OpenAI Realtime 2.1 or GPT-Live?

**Pitch:** Use a fast speech-to-speech partner to argue with you and a slower coach to review the recording. Session length decides the cost and hearing your delivery decides the model.

**Context:** Someone wants a voice AI to practice negotiating, debating and interviewing out loud. The conversation compared the available voice services, their costs, and how a negotiation opponent would work.

**Caveat:** Costs are estimates.

## Exec summary
- **CEO:** Three ways to pay: a taxi meter (per minute), a snowball (tokens, history re-billed each turn) or a grocery bill (assemble the parts yourself).
- **PM:** You negotiate out loud, then a scorecard reveals the limit you never saw and rewrites three of your moments.
- **Architect:** Browser, a local server holding the key, and a live model. When the session ends, the recording and transcript go to a coach. Each scenario is one file.

## Concepts
- **Taxi meter vs snowball:** minutes times a flat rate vs each turn paying again for the conversation so far.
- **Speech-to-speech:** one model takes audio in and gives audio out, so tone survives.
- **Hidden limit:** the opponent's walk-away point, kept from you until the scorecard.

## Explain it to a senior engineer
Token-billed live models resend history every turn, so cost grows roughly with the square of session
length unless history is cached. Four 15-minute Gemini sessions cost at most about $2.70; one 60-minute
session can reach $8.81. Pipelines pass only text to the LLM, so hesitation and emphasis are lost.
Splitting partner from coach lets one optimize latency and the other quality. The weak point is that
concession rules live in the prompt, so the partner can still cave.

## Aha
- Voice agents bill as a taxi meter or a snowball, so session length, not the rate card, decides the cost.
- Partner and coach want opposite things: one must be fast and in character, the other slow and smart.

## Learnings
- If delivery is part of the skill, use speech-to-speech. A pipeline's LLM reads your words and never hears the hesitation.
- Hearing tone doesn't guarantee good feedback on it, so give the coach the recording as well as the transcript.
- Models tend to concede. Give the opponent a hidden limit and a rule: move only for a reason or a trade.
- A good speaker's pause can look like the end of a turn; Gemini waits about 800 ms by default, adjustable.
- Each scenario is a small file, so a new practice case needs no code.
- Free-tier audio may be used to improve the vendor's products, so keep real interview and work details out.
