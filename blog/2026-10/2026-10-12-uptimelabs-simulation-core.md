---
schema: 1
id: 2026-10-12-uptimelabs-simulation-core
title: Uptime Labs origin story — incident training through a simulation core
kind: blog
topic: Learning
derived_from: convo/2026-10/2026-10-12-uptimelabs-simulation-core.md
captured: "2026-12-04T07:10:00Z"
source_sha256: a3343f624b7ae3ac7dfe6e7246156ec1c156c508d2bfa5e1846be7a3792ace27
---

# Incidents fail on people, not telemetry, so train incident command on simulated systems

**Questions**
- What is Uptime Labs, and where did it come from?
- Why do incidents actually fail?
- How do you train incident command without touching production or staging?
- What makes a drill work?

**Pitch:** Uptime Labs is a flight simulator for on-call engineers: synthetic telemetry that reacts to the responder, a virtual war room, and a rubric that scores incident command, because Sev1s are lost to cognitive load and miscommunication, not missing dashboards.

**Context:** Uptime Labs is a flight simulator for on-call engineers: practice outages against fake systems. This conversation covers why it exists and what it learned.

## Exec summary
- **CEO:** Organisations pay for incident judgement (Trainline, Domino's, Thomson Reuters); the business moved from annual GameDays to continuous benchmarking and quarterly on-call recertification.
- **PM:** An on-call engineer runs a browser drill with no credentials or staging to set up, against pre-built failure archetypes, while LLM stakeholders inject panic and escalation noise.
- **Architect:** A Scenario Engine drives failure cascades, a Synthetic Telemetry Feed reacts to actions, a Virtual War Room simulates chat and roles, a Competency Rubric scores the response.

## Concepts
- **Incident command:** the human process of an outage: cadence, delegation, escalation, communication.
- **Synthetic telemetry:** generated metrics and logs that react to what the responder does, with no real infrastructure.
- **Competency rubric:** scores time to acknowledge, time to hypothesize, triage and communication.
- **GameDay / Wheel of Misfortune:** manual failure drills: costly, unrepeatable, and they break staging.
- **Failure archetypes:** pre-built, largely universal failure modes customers don't have to author.

## Explain it to a senior engineer
v1 was a turn-based log replayer with fixed branches and hardcoded state machines; today it generates
synchronized real-time telemetry, with LLM-driven responders and stakeholders. Drills run in the browser,
decoupled from customer infrastructure, so they repeat identically across a cohort. It sits between
observability (Datadog, Prometheus) and paging (PagerDuty), testing human decisions where chaos engineering
tests infrastructure. Failure modes it learned: over-scripted drills get memorized, and a UI unlike
Datadog/Grafana turns the drill into learning the UI.

## Aha
- The bottleneck in incidents is human cognitive load, not telemetry; aviation and medicine train on simulators, tech trains in production.
- What Uptime Labs is really about: sharing experiences and accelerating learning through a simulation core.
- Uptime Labs pivoted from debugger to incident commander: process failure (no cadence, no delegation) cost more than finding the bug.

## Learnings
- Incident command under stress is a perishable human skill that needs realistic reps, not runbooks or post-mortems.
- Uptime Labs decoupled drills from customer staging, which broke and delayed onboarding; synthetic drills give the stress without the setup.
- Communication must be a scored metric: seniors solved silently and juniors were left behind.
- Drills need non-determinism and false leads, or engineers memorize clues.
- Simulated dashboards must match Datadog/Grafana or the drill becomes learning the UI.
- Uptime Labs ships pre-built failure archetypes because SRE teams lack bandwidth to author scenarios and failure modes are largely universal.
- Chaos engineering (Chaos Monkey, Gremlin) tests infrastructure, not human decisions; that is the gap Uptime Labs fills.
- Uptime Labs moved from annual GameDays to continuous benchmarking and recertification.
