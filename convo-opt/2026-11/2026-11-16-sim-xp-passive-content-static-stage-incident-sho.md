---
schema: 1
id: 2026-11-16-sim-xp-passive-content-static-stage-incident-sho
title: "Sim-XP passive content: static-stage incident Shorts via a Remotion kit, plumbing borrowed from open source"
kind: distilled
derived_from: convo/2026-11/2026-11-16-sim-xp-passive-content-static-stage-incident-sho.md
captured: "2026-12-04T07:09:12Z"
model: claude-opus-5-5
labels: [private]
source_sha256: 75eef90269abebd7838903a4b9cce09738c29ab081bcc0fe5936cab961f9b634
---

### 1 · **user:**

from initial idea of this repo was around the idea of simulated experiences; a paradigm between theory and pracical experience; just like pilot training.

a high effort pitch is to have a full blown interactive simulation with instructor agent, chaos agent, full observability and control center. the operator learns in this env. but this being complicated, i simplified it to observer model where the simulated situation plays and the user just observes and learns.

lets discuss the vide like experience content gen pitch

[t1]

### 2 · **assistant:**

**CEO:** Stop calling it a video. It's a **flight recorder replay**: a real incident played back as a live system, with the reasons narrated over it. "Every postmortem your company ever wrote becomes a sim you can sit through in 6 minutes."

**Architect:** The hard limit is plausibility. If metrics, logs and timing don't hold together, a senior engineer spots it in 10 seconds. Story-to-playbook needs a physics layer the narrative has to obey.

**PM:** The one interaction to add first is **pause-and-predict**: commit to a guess before the reveal. That's what makes pilot training work.

[t2]

### 3 · **user:**

i learned with time that people wont pay or wont adopt unless the product generates some output in their life.
tests getting hiring (recruiters and candidates are willing to pay), 
or a leaderboard to achieve good standing,
or completion of a course etc..
otherwise this is just a glorified burried feature.

[t3]

### 4 · **assistant:**

**CEO:** Harsh but correct: learning alone isn't a product, **proof that you learned** is. The replay becomes the exam room, and the output is a pilot's logbook: "this person has handled 40 production incidents in sim, and here's how they reason under pressure."

**PM:** Pick hiring, the only option where two sides pay. Pausing a candidate at minute 3 of a Kafka freeze to ask "what do you check next?" beats LeetCode for SRE roles.

**Architect:** Once there's an output, the limit becomes assessment integrity: graded decision points, a rubric, and private or generated scenarios, since a candidate can ask ChatGPT about a public postmortem.

**CEO:** You keep the observer model: it's the free study material, and pause points are where it becomes a test.

[t4]

### 5 · **user:**

a full simulator authoring and getting the experience correct will take lot of time.
too much noise will spoil the experience unless there are stakes (which there are few in simulations).

im thinking just chat based basic simulation.
also short video content pipeline for the situations (situation -> incident -> mitigation -> debrief) structured and purposeful and is aligns with the objective of better than theory learning experience and feel.

passive : shot/med length videos
active  : chat based simulations -- i see a lot of potential here (not just engineering)

[t5]

### 6 · **assistant:**

**CEO:** A chat simulation is a **tabletop exercise**, which militaries, hospitals and incident commanders have run for decades with a facilitator and a script. You're replacing the facilitator with an agent.

**PM:** Passive and active aren't two products. They're **one playbook in two modes**:

```
              situation ─► incident ─► mitigation ─► debrief
 PASSIVE      watch        watch       watch         watch          (video)
 ACTIVE       briefed  ─►  you decide ─► consequences ─► scored debrief  (chat)
```

**Architect:** LLMs are people-pleasers; without guardrails the sim agrees with whatever the user does. You need a **hidden world state** (facts, a clock, failure triggers) the narrator can't bend. The model tells the story; the state decides what happens.

**CEO:** That's where the stakes come from: time and irreversibility. "You restarted the broker. 40k orders are now stuck. The clock is running."

[t6]

### 7 · **user:**

lets focus on passive content gen first.
lets close the v3 that ive build accidentally.
may be there are better ways to automate it.
the content has definite structure and predictable segments.
modes : 60 sec and 5 min.
research interesting and popular way of generating this off the shelf.
the stake here is, content upload (for views and learning) -- which could be only for me.

[t7]

### 8 · **assistant:**

**CEO:** Close v3 by **keeping its brain and dropping its body**. The playbook JSON is the valuable part; the browser player was just the first renderer.

**PM:** With fixed acts, every video is the same template with different data. The 60s Short is the hook for views, the 5 min is the lesson, both generated from one playbook.

**Architect:** The default in 2026 is **Remotion** (React → MP4) driven by Claude Code: strongest at templated, data-driven output, free for a solo creator. Pipeline: playbook → TTS → word-level captions → render both lengths → YouTube upload. The rule: **the LLM writes the data, never the video code.** Build the scene components once by hand; every episode is then a JSON file.

**CEO:** One metric: 60s retention past 3 seconds.

[t8]

### 9 · **user:**

i recently saw https://www.youtube.com/shorts/nRGQ4tU0-R0 which was awesome, svg based world generation for narrating educational short form videos. 
i feel short form videos are good marketing front door for customers

how did they do it ?

https://www.youtube.com/@quietly-works - channel

[t9, t11, t13]

### 10 · **assistant:**

**CEO:** *"How a single leaf can stop a train"* is an incident postmortem with a better title: **tiny thing → giant failure → the hidden mechanism.** The funnel: free 60s Short → 5 min episode → chat sim with a score, all from one playbook.

The channel screenshot settles how it's made: **it isn't SVG, it's a real-time 3D render.** Real perspective, individually lit stones, stylized low-detail models, fog, particle leaves, and word-by-word synced captions.

**Architect:** Most likely agent-driven Blender: an LLM writes `bpy` scripts that place objects from a reusable asset kit, set camera and keyframes, then render. That's an inference, not confirmed. Either way the principle holds: **the LLM never draws.** It arranges a hand-made kit. Raw LLM SVG looks like clip art; a kit plus a scene spec looks like a channel.

**CEO:** Don't copy the 3D. Copy the **grammar**: one stylized world, one camera move per beat.

[t10, t12, t14]

### 11 · **user:**

my animations are diagrams, graphs, logs, alerts etc... not 3d

system architecture diagrams need not be zoom in /out. 
its fairly static for me. its the narrative and rich visuals to explain the incidents

[t15, t17]

### 12 · **assistant:**

**CEO:** That's your advantage. For engineers, the **dashboard is the physical world**: a latency graph falling off a cliff hits an SRE the way a sliding train hits everyone else. Your format is a **static stage with a moving story**, like a weather forecast: the map stays put and the meaning moves across it.

**PM:** Your Kafka playbook is already that script: `components` is the stage, `timeline` beats carry `focus` and `notes`, `report` is the debrief. The 5 min version basically exists; the 60s is an opinionated edit of about five beats: the alert, one wrong guess, the cause, the fix, one lesson.

```
9:16 SHORT
┌──────────────────┐
│  STATIC DIAGRAM  │ ← stage, never moves, focus glows
├──────────────────┤
│  EVIDENCE CARD   │ ← graph | log | alert, one per beat
├──────────────────┤
│  captions        │
└──────────────────┘
```

**Architect:** A kit of about 8 primitives, built once: topology diagram, time series, log stream, alert toast, terminal, incident clock, callout, captions. Two constraints: 9:16 means one primitive on screen at a time, and animations must be a function of the frame number, not timers (v3's player has to change). With a static stage, the hard part is **sync**: generate TTS first and pin each beat's `focus` to a word. Sloppy timing looks like a slideshow; tight timing looks produced.

[t16, t18]

### 13 · **user:**

i want a pipeline that can generate this.
what do you recommend. and are there any opensource ones available?

[t19]

### 14 · **assistant:**

**CEO:** **Build your own on Remotion and borrow the plumbing from open source.** No off-the-shelf tool does incident explainers with diagrams, graphs and logs; the open-source generators are built around stock footage, and your visuals are your product.

**Architect:**

| Project | Fit |
|---|---|
| short-video-maker (MIT): Kokoro TTS → Whisper.cpp captions → Pexels → Remotion | Borrow TTS, word timings, captions, render; skip the stock footage. May be stale |
| OpenMontage: Claude Code as director, WhisperX, Remotion | Closest in spirit; probably heavier than needed |
| reelstack: FFmpeg + Playwright | Headless-browser recording, same as recording v3. No |
| Remotion | The engine. Free for individuals |
| Motion Canvas / Revideo | Only for a fully open license; weaker headless |

**PM:**

```
playbook.json ──(you have this)
   ├─► 1. CUT      select beats → 60s / 5min edit (data only)
   ├─► 2. VOICE    TTS per beat ─► whisper word timings
   ├─► 3. SYNC     pin each beat's focus/card to a word timestamp
   ├─► 4. RENDER   Remotion: Stage + EvidenceCard + Captions × {9:16, 16:9}
   └─► 5. SHIP     YouTube Data API (private → you review → public)
```

**Architect:** The one part nobody can sell you is stage 4's component kit. Build it once by hand, frame-driven, porting v3's visuals. Keep uploads private by default: that's your quality gate.

[t20]

<!-- golden:questions -->
## Think on it

The idea: simulated experience for engineers, somewhere between theory and practice, like pilot training. This conversation finds what people would pay for and designs a pipeline for short outage videos.

- If a full simulator is too hard to build, what can watching a replayed outage teach? [t1–t2]
- Why won't people pay to learn unless it gets them hired or ranked? [t3–t4]
- In a chat simulation, how do you stop the AI agreeing with everything you do? [t5–t6]
- If every video has the same structure, why should the AI write data, not video code? [t7–t8]
- Why does a hand-made kit of graphics look better than AI-drawn ones? [t9–t14]
- Why can a falling latency graph grip an engineer like a sliding train grips anyone? [t15–t18]
- With no tool that makes outage videos, why build your own on Remotion? [t19–t20]
