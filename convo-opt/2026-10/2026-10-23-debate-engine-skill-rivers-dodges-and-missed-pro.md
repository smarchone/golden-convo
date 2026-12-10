---
schema: 1
id: 2026-10-23-debate-engine-skill-rivers-dodges-and-missed-pro
title: "Debate engine skill: rivers, dodges, and missed progress"
kind: distilled
derived_from: convo/2026-10/2026-10-23-debate-engine-skill-rivers-dodges-and-missed-pro.md
captured: "2026-12-04T07:09:13Z"
model: claude-opus-5-5
labels: [private]
source_sha256: 550487355891b435fc2b741122e09e9a5bd60f5cf1c04d0372c00ecc9b59b1e1
---

### 1 · **user:**

in @blog/chess-engine-for-debates.md, lets ideate on generating a skill

lets build a core report which can be adjusted as per the target reader.
progress : an outcome where people from different POV converged into with actionables to move forward instead of getting stuck at the same place. it can be an agrement or a proof or an experiment or concession etc.. (list more in this direction)

[t1, t3]

### 2 · **assistant:**

**CEO:** The skill is **a replay engine**: feed it a transcript, and it returns the game you *should* have played next to the one you played. With progress defined as **movement toward a shared next step**, the report's one number is distance moved: where the POVs started, ended, and could have ended.

**PM:** The core report is the same for everyone; only the lens changes. The coach reads a tape review, the citizen an "is this worth trusting" check, the moderator a list of where to step in.

**Architect:** Without a fixed definition of progress, every "blunder" is the model's opinion; chess works because the board is objective. So each progress type needs a **detectable signature** in the transcript.

```
CONVERGENCE            EVIDENCE               STRUCTURE
agreement              proof / citation       crux identified
concession             experiment proposed    term defined (shared)
partial agreement      data request agreed    scope narrowed
steelman accepted      prediction / bet       claim split into parts
position update        falsifier agreed       disagreement localized
ACTION                 PROCESS
next step owned        tabled w/ condition
pilot / trial          referee/arbiter named
compromise             agree-to-disagree (explicit, bounded)
trade-off accepted     values vs facts separated
```

[t2, t4]

### 3 · **user:**

getting much better clarity on disagreements can also be considered progress

why only resolution and not both ?

[t5, t7]

### 4 · **assistant:**

**CEO:** Both, scored separately. Convergence is the best outcome and clarity is the floor every debate should reach. A debate that gets neither is the real failure.

**PM:** The reader gets a scorecard, not a verdict: *"You converged on 2 issues, clarified 3 more, and left 1 as noise."* "They disagree on values, not facts" is the most useful thing a viewer can learn.

**Architect:** The engine keeps a **disagreement map** of labelled nodes (fact, value, definition, prediction), and each node ends in exactly one state. Progress is the change in states.

```
  fog ──► clarified ──► converged
   │          │              ▲
   │          └── bounded ───┘  (agree-to-disagree, named + scoped)
   └──► (stayed fog = no progress)

  node                  happened      possible
  cost data      fact   clarified  →  converged   ← MISSED: experiment
  liberty/safety value  bounded       bounded     ✓
  "harm"         def    fog        →  converged   ← MISSED: define early
```

[t6, t8]

### 5 · **user:**

there can be multiple topics discussed in a debate. questions from one side to another (being answered genuinely or being dodged by distracting). related discussion forms a COT that flows like a river. so there can be multiple COT in a debate. i think missed should be at a COT level. so must be any distraction/debate analysis

judge by outcome, but flag the dodge separately

[t9, t11]

### 6 · **assistant:**

**CEO:** Now the unit is the **river**. A debate is a delta of rivers: each reaches the sea, dries up, or gets diverted. And there are **two ledgers**: the river ledger judges outcomes, the conduct ledger judges moves. A dodge that happens to spawn a great river still gets logged. Lucky isn't the same as good.

**PM:** Questions are the key moves inside a river: "Q asked at 12:04, dodged, the river died" is the accountability moment. The lenses fall out: coach reads conduct, citizen reads rivers, moderator reads where they cross.

**Architect:** The hard problem is **segmentation**: rivers interleave and resume 20 minutes later, and getting that wrong makes every return look like a distraction. Annotate moves chess-style and both ledgers come for free.

```
  !!  progress move that converged a node
  !   genuine answer / good question
  ?!  dodge that accidentally led somewhere useful
  ?   dodge / distraction, river stalled
  ??  dodge that killed a river with a reachable outcome
```

[t10, t12]

### 7 · **user:**

whats the diff ? replying whole vs branching at ? or  ??

just like a chess game, a single branch can take the conversation to a different path.
how is that different from replay ?

i see that conversation or COT is a path, and there are multiple paths leading to multiple outcomes.
this is a search problem. there is no single outcome to compare against

[t13, t15, t17]

### 8 · **assistant:**

**CEO:** It isn't different. **A replay is just a branch at move 0.** There's one mechanism, a fork, and the only variable is where. And with no single outcome, the ideal becomes an **outcome landscape**: "you finished in the bottom third of what was reachable."

**PM:** "The question nobody asked" is just a fork at a quiet position, what chess calls an *inaccuracy*. And a move isn't wrong because it differs from the one true line; it's wrong because it **closed off good paths**.

**Architect:** The tree explodes, so this would need sampled search with several rollouts per fork, and outcomes form a frontier, not a point.

[t14, t16, t18]

### 9 · **user:**

this is getting out of hand. we dont have to do all computations to arrive at a practical solution.
the goal is not to cover all paths, the goal is to see the missed outcomes.
each dodge point, can be analysed for accountability and also near missed opportunity (within the grasp).
a replay would give example of a near ideal path (can add to missed opportunity).
may be we should do both and accumulate insights and report

llm will do analaysis at each dodge point to get missed opportunities (irrespective of moves) -- just find progress with what we have (we are not doing deep research).
lets simplify the above model.

[t19, t21]

### 10 · **assistant:**

**CEO:** Agreed, we were building Stockfish when you asked for a coach. **A dodge point is a moment where progress was on the table and didn't happen.** At each, the LLM asks one question: *"Given only what's been said so far, what progress was available here?"* No move counting, no rollouts, no research.

**PM:** Each dodge yields one card a reader scans in five seconds. The replay stays as one "model game" per river.

**Architect:** The near miss must be built only from what's already in the transcript up to that point. That keeps it cheap and stops the LLM inventing a smarter debate than the participants could have had.

```
 1. RIVERS     split into COTs (topic threads)
 2. DODGES     for each → LLM: "with what's on the table, what progress was available?"
 3. REPLAY     per river: one rational rerun → model path
 4. REPORT     per river: happened → missed (dodges) → model path
               overall: progress made · dodges by who · % time distracted
               lens: coach | citizen | moderator

DODGE CARD
  COT-2 "harm" · 12:04 · B
  asked:    "What do you mean by harm?"
  dodged:   pivoted to A's past statements
  on table: A's cost data, B's safety claim
  missed:   shared definition → clarified
```

[t20, t22]

### 11 · **user:**

both, unacknowledged points count as dodges too

i feel anything irrational is dodging the conversation. WDYT ?

[t23, t25]

### 12 · **assistant:**

**CEO:** Then a dodge is any **unanswered bid**: a question *or* a point put on the table that the other side doesn't engage. But I'd flip your second claim: **every dodge is irrational, but not every irrational move is a dodge.** Loaded framing, moving goalposts, cherry-picking and strawmen are irrationality on *offense*; nobody dodged, yet the river got poisoned.

**PM:** One umbrella for the reader: **distraction** = anything that pulls a river away from progress. Dodges have a clear victim, the person whose bid went unanswered; offense distractions victimize the river itself.

**Architect:** Only flag points **directed at the other side** and **load-bearing for the river**, or every passing remark becomes a hit. And emotion isn't automatically irrational: "this affects my family" often reveals the real value node. Judge by effect on the river.

```
DISTRACTION
  ├─ DEFENSE = dodge   (response to a bid)
  │     deflected · attacked · ignored · diluted
  └─ OFFENSE = bad bid (unprompted)
        loaded framing · goalpost move · cherry-pick
        bad-faith question · strawman · escalation
 NOT a distraction: emotion that surfaces a stake/value
```

[t24, t26]

<!-- golden:questions -->
## Think on it

The idea: a skill that reviews a debate like a chess engine reviews a game, showing where the debaters could have made progress. This conversation defines progress and simplifies the model.

- In a debate, what counts as progress: agreement, a proof, an agreed experiment? [t1–t4]
- Why does getting clear on a disagreement count as progress, even with no agreement? [t5–t8]
- Why judge missed chances per topic thread, since a debate runs several at once? [t9–t12]
- If a dodge happens to help the debate, why still log it against the dodger? [t10, t12]
- Why is replaying a whole debate just branching it at the very first move? [t13–t18]
- At each dodge, why ask only what progress was on the table at that moment? [t19–t22]
- Every dodge is irrational, but can someone derail a debate without dodging? [t23–t26]
