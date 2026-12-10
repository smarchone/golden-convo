---
schema: 1
id: 2026-11-14-connect-the-dots-simulated-experience-with-level
title: "Connect the dots: simulated experience with leveled expert ghost runs"
kind: distilled
derived_from: convo/2026-11/2026-11-14-connect-the-dots-simulated-experience-with-level.md
captured: "2026-12-04T07:09:22Z"
model: claude-opus-5-5
labels: [private]
source_sha256: 389de1015947bda272467c8a58d75c6c0d08bcc6c3ea98402aab3a291fddf7db
---

### 1 · **user:**

lets discuss @connect-the-dots.md

[t1]

### 2 · **assistant:**

**CEO:** This isn't an RCA trainer. It's a **flight simulator for judgment**: hidden truth, scattered evidence, a clock, someone breathing down your neck. Every variant is one engine turned along two dials, past vs future and one truth vs judgment, plus a third: is someone hiding the truth?

```
                 PAST (what happened?)            FUTURE (what will happen?)
              ┌──────────────────────────────┬──────────────────────────────┐
  ONE TRUTH   │ RCA / incident (SRE)         │ Pre-mortem (structural eng:  │
  (findable)  │ Diagnosis (doctor, mechanic) │   "where does this fail?")   │
              │ Forensic audit (accountant)  │ Safety review (nuclear)      │
              ├──────────────────────────────┼──────────────────────────────┤
  NO SINGLE   │ "Why did the metric drop?"   │ Forecast / thesis (economist,│
  TRUTH       │   (data analyst: Simpson's,  │   fin analyst: build a call, │
  (judgment)  │   mix shift, bad joins)      │   world reveals later)       │
              └──────────────────────────────┴──────────────────────────────┘
  + third dial: ADVERSARY. Is someone hiding the truth?
    (fraud, due diligence, intel analyst)  → the evidence lies on purpose
```

**PM:** Where there's no answer key, you grade the **reasoning trail**, not the conclusion. And what does the player do between dots? If each dot must be *asked for* at a cost, it's investigation; if it's pushed, it's a story.

**Architect:** The hard part is **generating the world**: a hidden truth that leaves consistent fingerprints across many observations, with believable noise. If the world contradicts itself once, the player stops trusting it.

[t2]

### 3 · **user:**

i think there can be a third row - few truths (few options)
i think we can create a platform to curate experience blocks and interview blocks

instead of world vs room, can we frame it as situation vs stakes?

[t3, t5]

### 4 · **assistant:**

**CEO:** The middle row is where real life happens: **three live hypotheses you have to rank**. It teaches *weighing*, the skill seniors have and juniors don't. And Situation vs Stakes is better than world vs room, because it names what the player feels.

```
  SITUATION (what's true)            STAKES (what it costs to be wrong)
  ───────────────────────            ──────────────────────────────────
  domain, hidden truth(s)            who's watching: peer / VP / regulator
  1 | few | none                     clock: none / 30 min / live outage
  dots, noise, reveal rules          cost per question asked
  adversary? (someone lies)          consequence: learn / lose face / lose the job
```

**PM:** The few-truths move is "what evidence would split A from B?" That one question might be the whole grading criteria. One thing stakes drops: the **purpose**. A coach and a hiring interviewer can share stakes and still be different products, and the hiring version is the one companies already pay for.

**Architect:** The situation **owns the facts**, the stakes **own the pressure**: stakes can speed the clock, never change a dot. Stakes are cheap to author, so a few profiles reuse across hundreds of situations. Few-truths also needs at least one dot that separates the hypotheses, or it's a coin flip pretending to be a puzzle.

[t4, t6]

### 5 · **user:**

lets reassess the abstractions:
connect the dots -- (liesurely, leaderboard) practice exercices mode, interview mode (new age interviews)

for a domain and a role, a connection needs to be made given a situation. a grader generates report.
dots will be given, the user interactively tries to make connection.
grader compares  (it may contain rubric) users connection work againt a hidden connection (can be optional).

… things can be made challenging -- adversaries (noise, irrelevent dots, incorrect dots, types, ladders etc..)
dots can be visual as well (to make it more engaging and cognitive friendly)

lets discuss and understand how it feels and validate the idea

[t7]

### 6 · **assistant:**

**CEO:** It holds together. Five nouns cover the space, **Domain·Role → Situation → Dots → Connection → Grader**, and everything else is a dial or a mode. Practice mode is **Duolingo for judgment**; interview mode is **the take-home that can't be faked**.

**PM:** Visual dots plus the name give you the core interaction: **the user literally draws the lines**, with a "because" on each edge.

```
   [p99 latency ↑]───because───▶[deploy 14:02]
          │                            │
       because                      ✗ red herring
          ▼                            ▼
   [conn pool maxed]◀──because──[new retry config]   ← hidden truth
```

Practice needs many situations; interview needs a few calibrated ones. Volume vs rigor splits your authoring.

**Architect:** A **graph is gradable**: edges matched, missed, false, red herrings followed. Free text only gets vibe-grading. The three truth types become three scoring functions on one grader. Interview mode adds leak resistance and grader defensibility.

[t8]

### 7 · **user:**

content generation for practices demands platform -- authors create packs and practitioners use them over a catalog (but this is a distant one).

simplest one is I build one pack and pilot it.

interview mode is just a hiden pack to test how the candidate deals with situations.

this is more like simulated experience.

[t9]

### 8 · **assistant:**

**CEO:** "Simulated experience" is the real name: **ten years of incidents compressed into ten evenings.** Interview mode becomes "show me your simulated experience on a pack you haven't seen".

```
  PACK = situations for one domain·role, laddered
     │
     ├── public  → practice   (play, replay, leaderboard)
     └── hidden  → interview  (one shot, graded report)
```

**PM:** Build what you can judge yourself: an **SRE/backend RCA pack, one-truth row, 5 situations, laddered**, played by 3–5 juniors. The test: do they want to play situation #2?

**Architect:** Hand-written static dots, chat plus a simple connect step, an LLM grader against the hidden truth. No generation, no visuals, no leaderboard. You're testing whether the experience teaches, not whether an LLM can invent worlds.

**CEO:** The trap: five one-truth puzzles can feel like escape rooms. What makes it experience is the **debrief**, showing what a senior would have checked first. The report is the product.

[t10]

### 9 · **user:**

report is how an expert (levels) could have done, i like it

to have better experience, the packs needs to be carefully curated. or the taste needs to be carefully encoded as skill.

its all the experience part and the learning part that matters for this to be successful.

[t11, t13]

### 10 · **assistant:**

**CEO:** That's the hook: **ghost runs**, as in racing games. You finish, then watch how an L3, an L5 and a staff engineer worked the same situation.

```
  YOUR PATH    dot1 → dot4 → dot2 → (red herring 8 min) → dot6 → ✓ 34 min
  L3 ghost     dot1 → dot2 → dot4 → dot6 → ✓ 22 min
  L5 ghost     dot1 → dot6 → ✓ 9 min     "checked what changed first"
  STAFF ghost  dot6 → ✓ 4 min            "asked for the deploy diff before looking"
                                          ▲
                              the habit worth stealing
```

**PM:** The loop is **play → see the ghost one level above you → replay**, so the skill ladder comes for free. "Beat the L5 ghost" is a goal people return for.

**Architect:** Ghosts are paths, not answers: about 3× the authoring. The shortcut is to **record real engineers at each level** playing the pack, and those recordings are captured judgment nobody writes down, a moat.

**CEO:** On taste: both, in order. **Curate by hand first, then encode it.** You can't write down taste you haven't exercised. Hand-build 5, playtest, ask why #3 landed and #5 flopped, and that list becomes the skill.

**PM:** A first guess to argue with:

```
  1. ONE SEPARATING DOT      there is a moment where it clicks, and it's earned
  2. TEMPTING RED HERRING    wrong in a way a real junior would be wrong
  3. GHOST GAP > SCORE GAP   the L5 path teaches a habit, not just a faster answer
  4. FEELS LIKE A TUESDAY    situations from real life, not puzzles built to trick you
  5. REPLAY REVEALS MORE     the second run shows something the first one didn't
```

**Architect:** A linter can check structure (a separating dot exists, ghost paths are valid). It can't check whether the player learned. That stays a human playtest gate.

**CEO:** The experience *is* the product. If one situation doesn't make a junior say "oh, that's how seniors think," nothing else helps. Make your own war story situation #1.

[t12, t14]

<!-- golden:questions -->
## Think on it

The idea: "connect the dots", a game where you link scattered evidence to a hidden truth, for practice or as an interview. This conversation shapes it and finds that the debrief is the product.

- What do debugging an outage, auditing a fraud and making a forecast have in common? [t1–t2]
- With no single right answer, why grade the reasoning trail instead of the conclusion? [t2]
- Why is ranking three live hypotheses the skill seniors have and juniors lack? [t3–t6]
- Why does drawing lines between dots make a player's thinking gradable? [t7–t8]
- Why pilot one hand-made pack of 5 outage puzzles with a few junior engineers? [t9–t10]
- Why show "ghost runs" of how a senior solved the same puzzle? [t11–t14]
- Why curate puzzles by hand before trying to write down what good taste is? [t12, t14]
