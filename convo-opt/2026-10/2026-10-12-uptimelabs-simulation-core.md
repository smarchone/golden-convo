---
schema: 1
id: 2026-10-12-uptimelabs-simulation-core
title: Uptime Labs origin story — incident training through a simulation core
kind: distilled
derived_from: convo/2026-10/2026-10-12-uptimelabs-simulation-core.md
captured: "2026-12-04T07:10:00Z"
model: claude-opus-5-5
source_sha256: a3343f624b7ae3ac7dfe6e7246156ec1c156c508d2bfa5e1846be7a3792ace27
---

### 1 · **user:**

https://www.uptimelabs.io/

[t1]

### 2 · **assistant:**

**Uptime Labs: a flight simulator for on-call engineers.** Incident response training through simulated drills. Founded 2021 by Hamed Silatani, Joe McKevitt and Jack Moore.

**Pitch:** "Airlines don't teach pilots engine failure recovery during actual transatlantic flights with 300 passengers onboard—why do software companies only train on-call engineers during production Sev1 outages?"

**Insight:** incident command under stress is a perishable human skill. It needs realistic reps against simulated systems, not runbooks or post-mortems.

**Catalyst.** Silatani ran production reliability at trading platform IG Group. Despite heavy spend on observability, major incidents still became chaotic firefighting: the bottleneck was human cognitive load, not telemetry. At his son's birth, a medical emergency was handled with drilled, calm choreography. Aviation, medicine and nuclear power train on simulators; tech trains in production.

**What came before.** Chaos engineering (Chaos Monkey, Gremlin) tests infrastructure, not human decisions. GameDays and Wheel of Misfortune are costly, manual and unrepeatable, and break staging. LMS courses teach theory, not muscle memory.

**v0.1.** Seven months bootstrapped, then a $1M pre-seed in May 2022. Pre-recorded log replay and scripted mockups of Slack and Datadog; hardcoded state machines and scripted chat injects, later replaced by LLM-driven responders.

**Mental model:** a *Scenario Engine* drives failure cascades; a *Synthetic Telemetry Feed* reacts to what the responder does; a *Virtual War Room* simulates chat and roles; a *Competency Rubric* scores time to acknowledge, time to hypothesize, triage and communication. Drills never touch real infrastructure and repeat identically across a cohort.

**Key decisions**
| Chose | Over | Because |
|---|---|---|
| Simulated telemetry | Chaos in client staging | Staging is brittle and costly to maintain |
| Browser SaaS | Local CLI or Docker | No credentials or tooling to provision |
| Scoring incident command | Only checking the fix | Most Sev1 downtime is lost to miscommunication and slow escalation |
| Pre-built failure archetypes | Customers building every scenario | SRE teams lack bandwidth; failure modes are largely universal |

It sits between observability (Datadog, Prometheus) and paging (PagerDuty, Opsgenie). Alternatives: in-house game days, tabletop exercises, and security-focused cyber ranges.

[t2]

### 3 · **user:**

more

[t3]

### 4 · **assistant:**

**Timeline:** IG Group reliability work (2016–20) → founded in London (2021) → $1M pre-seed at $4M valuation (May 2022) → multiplayer incident rooms and scoring rubrics (2023) → enterprise rollouts (Trainline, Domino's, Thomson Reuters) and AI stakeholders (2024–25) → continuous resilience benchmarking (2026).

**Evolution.** v1 was a turn-based log replayer with fixed branches. Today it generates synchronized real-time telemetry, and LLM stakeholders inject panic and escalation noise.

**Pivots**
- **From debugger to incident commander.** Customers showed that process failure (no communication cadence, no delegation, rabbit holes) cost more than finding the bug, so it now scores incident-command behavior alongside root cause.
- **From annual GameDays to continuous benchmarking** in onboarding and quarterly on-call recertification.

**Regret:** simulated dashboards had to closely match Datadog and Grafana conventions, or engineers spent the drill learning the UI.

**Lessons**
| Incident | Lesson |
|---|---|
| Staging trap (2021): drills in customer staging broke and delayed onboarding by weeks | Decouple from real infrastructure; synthetic drills give most of the stress with none of the setup |
| Silent responders (2022): seniors solved it in their heads, juniors were left in the dark | Communication must be a scored metric |
| Over-scripted fatigue (2023): engineers memorized the clue sequence | Drills need non-determinism, false leads and noise |

[t4]

<!-- golden:questions -->
## Think on it

Uptime Labs is a flight simulator for on-call engineers: practice outages against fake systems. This conversation covers why it exists and what it learned.

- Pilots train in simulators: why do engineers learn outages during real ones? [t2]
- If outages fail on people, not dashboards, what should engineers practise? [t2]
- Why fake the systems instead of breaking a customer's test environment? [t2, t4]
- Why score how engineers communicate, not just whether the bug got fixed? [t2, t4]
- Once engineers memorize the clues, why do drills need random false leads? [t4]
- Why must a fake dashboard look exactly like Datadog or Grafana? [t4]
