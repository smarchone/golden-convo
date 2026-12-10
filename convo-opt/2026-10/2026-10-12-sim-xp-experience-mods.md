---
schema: 1
id: 2026-10-12-sim-xp-experience-mods
title: Sim-XP — a core simulation engine where seniors encode experience as community mods
kind: distilled
derived_from: convo/2026-10/2026-10-12-sim-xp-experience-mods.md
captured: "2026-12-04T07:10:00Z"
model: claude-opus-5-5
labels: [private]
source_sha256: f1c9bf9cdbc036070d58686d4d2bce9a59d3120e9ad855a06b16995393a228cf
---

### 1 · **user:**

help me do research about @intent.md

[t1]

### 2 · **assistant:**

People are building this, but almost all of it sits in two places, and the "how does it feel to *operate* it" experience is mostly unbuilt. Worth pursuing if you don't build another architecture sandbox.

| Cluster | Examples | What's missing |
|---|---|---|
| **Architecture sandboxes** | SystemForge, System Design Sim, System Design Lab, paperdraw, Breakscale | Crowded free interview-prep tools. Design once, get a score; nothing plays out over time, and the tool colours the bottleneck red so you never *find* it |
| **Incident drills** | Uptime Labs (~£200/user/month, Trainline, Domino's), YouBrokeProd, Wheel of Misfortune | Teams pay; individuals mostly don't (YouBrokeProd: ~200 members, 0 paying). Small scripted libraries, no real system model |
| **Real-infra troubleshooting** | SadServers, KodeKloud | You fix one box, not a system at scale |
| **Agent harnesses** | IncidentLab | Test AI agents, not humans |

**Why build it.** Anthropic's Jan 2026 trial found developers using AI scored ~17% lower on understanding, debugging hit hardest. Gary Klein's expertise research (recognition-primed decisions, Shadowbox) matches the idea of encoding experience. And Uptime Labs shows organisations pay for incident judgement.

**Risks.** simulator transfer tracks the fidelity of the cues that matter. For operations that means noisy signals and real failure behaviour (retry storms, GC spirals); a formula model teaches wrong intuition. Content is both the moat and the bottleneck. Selling to individuals is hard; sell to teams.

**Missing features that matter most.** imperfect observability (lagging metrics, alert storms, red herrings); a campaign mode where consequences persist; Shadowbox-style debriefs against what seniors did; an AI cast (anxious PM, VP asking for an ETA); scenarios generated from real postmortems; importing your own architecture; a Socratic coach; judgement scoring, not pass/fail.

**Next step.** build one experience end to end ("prepare for a flash sale, handle the incident, write the postmortem") and test with 5–10 engineers: did they decide differently the second time?

[t2]

### 3 · **user:**

there is a gap between a junior engineer with theoritical knowledge and little exp and a senior engineer with mid level exp and a general architect and an experienced SRE.
though in above search, companies like uptimelabs are commended, my task is to make the funnel conversion happen faster with less effort.

[t5, t7]

### 4 · **assistant:**

**CEO:** It's not a system design simulator; it's a flight simulator for engineering judgement. And the product isn't drills, it's a promotion engine. Uptime Labs sharpens people already on-call; you move people *up the ladder*: junior → "what's broken", senior → "what to do", architect → "what to build", SRE → "what will break next."

**PM:** "Less effort" for whom? For the learner, every rep must be 15 minutes. For the org, no game master and no scenario authoring. Which is the bottleneck: learner time, or seniors' mentoring time?

**Architect:** Realism lives in the signals, not the topology, so it needs a discrete-event core. And a ladder means you must *measure the rung*: instrument the decisions first, build content second.

**Sharpest question:** what one behaviour in a junior tells you "they think like a senior now"? That behaviour is the core loop.

[t6, t8]

### 5 · **user:**

i thought ai judge has to measure

[t9]

### 6 · **assistant:**

**CEO:** Yes, the AI judge is a product feature: a senior engineer in your pocket. But a judge without a rubric is just someone with opinions.

**PM:** Live judging trains reflexes but becomes a crutch, the very problem you're fighting. Judging after builds independent judgement but slows the loop.

**Architect:** The sim knows the ground truth, so split the scoring. The sim scores outcomes objectively (time to mitigate, blast radius, cost); the AI judge scores *reasoning*. An LLM alone rewards confident, well-written nonsense, so calibrate it against real seniors' playthroughs.

```
 learner actions ──► SIM ────────► outcome score  (objective)
        │                            │
        └─► reasoning log ──► AI JUDGE ──► judgement score
                                 ▲            │
                    senior playthroughs    rung verdict
```

[t10]

### 7 · **user:**

we can explore the detailed product experience later. now we are exploring the idea space.

lets build a core engine, let community collab with mods and extend to add rich experiences and feeling

[t11, t13]

### 8 · **assistant:**

**CEO:** The idea space has three axes: what you simulate (snapshot to decisions over years), who it serves (individual, team, hiring) and who drives it (scripted, AI-generated, your real system). Competitors sit in the scripted, snapshot corners. A core engine plus mods gives it a shape: **Factorio meets postmortems.** Seniors' scar tissue becomes a *mod*, which gets past the content bottleneck.

```
 ┌──────────────── MODS (community) ────────────────┐
 │ "Kafka rebalance hell"  "Black Friday @ 50x"      │
 ├──────────────── MOD API ──────────────────────────┤
 │ components │ faults │ scenarios │ actors │ judges │
 ├──────────────── CORE ENGINE ──────────────────────┤
 │  discrete-event sim · time · signals/obs · state  │
 └───────────────────────────────────────────────────┘
```

**PM:** Modders are the first real users. Why would a staff engineer spend a weekend encoding their worst incident: reputation, teaching, catharsis?

**Architect:** The fidelity trap: a buggy mod teaches wrong intuition that feels right. Engine primitives (queues, saturation, retries, partitions) must be real enough that mods compose physics instead of faking it.

**Sharpest question:** is the smallest mod one YAML file or a code plugin? That decides whether 10 people or 10,000 contribute.

[t12, t14]

### 9 · **user:**

on bad mods : even though it might teach wrong intuition, as there is no real world impact, atleast people will be elevated from novice thinking. in real world i see them being corrected by senior peers.

encoding experiences by seniors is a contribution to the community. instead of re-explaining things to lots of people, they encode their experience to these engines and let lots of engg catch up. atleast they can later have high level discussions on top of it saving time and energy. this is how i see sharing experiences might look like

[t15, t17]

### 10 · **assistant:**

**CEO:** That's the thesis: **experience becomes an artefact.** Open source did this for code; this does it for judgement. Imperfect mods are sparring partners, not textbooks. A war story told 50 times becomes something people play, and the conversation starts at "you've felt it, let's discuss trade-offs."

```
 TODAY                              WITH ENGINE
 senior ──explain──► eng 1          senior ──encode once──► MOD
 senior ──explain──► eng 2                                   │
 senior ──explain──► eng 3       ┌──────────┬──────────┬─────┴────┐
   ... (×50, lossy)              eng 1     eng 2      eng N  (felt it)
                                   └──────────┴────┬─────┘
                                                   ▼
                                  senior ◄── high-level discussion
```

**PM:** Make senior correction a first-class mechanic: annotations like "in prod, this would cascade via connection pools." The first payoff for seniors is local: their own team stops asking the same question.

**Architect:** Corrections must flow back into the mod (forkable, versioned, "battle-tested" rating), or the same wrong lesson ships forever. And seniors will *tell* a story in 20 minutes but won't *program* one for 2 days, so AI drafts the mod from the story and the senior supplies the truth.

[t16, t18]

### 11 · **user:**

ai definitely accelerates the content.

[t19]

### 12 · **assistant:**

**CEO:** Then content stops being scarce and the moat moves to **taste and curation**: whose experience is in the mod, and which scenarios *feel true*.

**PM:** With abundant content, the learner's problem is "what do I play next?", so the engine needs a path personalised to the rung they're climbing.

**Architect:** AI handles the *story* layer; the engine handles the *truth* layer. Generated mods must compile against real sim primitives, so slop can't break physics.

**Sharpest question:** what does a senior contribute that AI *can't* generate: the fault sequence, the misleading signals, or the **decision they got wrong** and what it taught them?

[t20]

<!-- golden:questions -->
## Think on it

The idea: a simulator where engineers gain operations experience by living through failures, instead of reading about them. This conversation surveys rivals and shapes a core engine that seniors extend with mods.

- Interview sandboxes and incident drills exist: why is running a system over time still missing? [t1–t2]
- What one behaviour shows a junior engineer now thinks like a senior? [t5–t8]
- Why should the simulator score outcomes, and an AI judge score the reasoning? [t9–t10]
- Why would a senior engineer spend a weekend turning their worst outage into a mod? [t11–t14]
- Why is a flawed mod still better than having no experience at all? [t15–t18]
- If AI drafts mods quickly, why do taste and curation become the scarce part? [t19–t20]
