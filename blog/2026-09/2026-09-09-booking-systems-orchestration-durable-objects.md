---
schema: 1
id: 2026-09-09-booking-systems-orchestration-durable-objects
title: "Booking systems from contention up: hold policy, per-leg inventory, intervals, orchestration vs choreography, Durable Objects vs durable execution"
kind: blog
topic: System Design
derived_from: convo/2026-09/2026-09-09-booking-systems-orchestration-durable-objects.md
captured: "2026-12-04T07:10:00Z"
source_sha256: b707660c1bf064778fa84f79ee6c8c29f0cd88d53c779b1bf8824fdfe9797e42
---

# Orchestrate what you must undo, choreograph what you announce; route by data identity

**Questions**
- How do movie, train, Tatkal and Airbnb bookings differ, and what intuition do they build?
- For Airbnb, should the calendar be materialized, or each booking stored as an interval with a no-overlap constraint?
- Should auxiliary systems be event-driven (choreographed) while an orchestrator keeps the core under one owner?
- Do durable execution engines like Cloudflare Workflows or Temporal provide the infra that makes simpler abstractions possible?
- Are Durable Objects actors, and how do they differ from Lambda?

**Pitch:** Built up from movie, train, Tatkal and Airbnb bookings: "Orchestrate what you must undo, choreograph what you merely announce; a Durable Object is a durable this, durable execution is a durable program counter."

**Context:** Movie seats, train berths, India's Tatkal tickets and Airbnb stays are all bookings, but each fails differently. This conversation builds intuition from them, then moves to how backend systems coordinate multi-step work.

## Exec summary
- **CEO:** Booking design is set by what a wrong hold costs, not by contention: Airbnb, with the fewest buyers per unit, needs the strictest commitment rules.
- **PM:** Per booking step, ask "if this step fails, is the booking still correct?": charge, booking row, calendar and payout are orchestrated; notifications, iCal and marketing listen for events.
- **Architect:** A Durable Object serializes a contended key (per-leg counters, a chat room); durable execution owns the multi-step saga and calls it; both follow from routing by data identity.

## Concepts
- **Hold policy:** whether inventory is committed while someone browses; a product decision on a human timescale.
- **Per-leg inventory:** a train berth is N units, one per leg between consecutive stops.
- **Charting:** IRCTC's final berth assignment ~4 hours before departure; berths shown at booking are provisional.
- **Exclusion constraint:** a Postgres `EXCLUDE USING gist` rule that makes overlapping `daterange`s impossible per listing.
- **Orchestration:** one owner (a saga) drives the steps and compensates on failure.
- **Choreography:** services react to published events with no central owner.
- **Durable Object (DO):** a single-instance, single-threaded virtual actor with colocated storage, addressed by name.
- **Durable execution:** a journal of completed steps replayed after a crash (Cloudflare Workflows, Temporal); workflow code must be deterministic.
- **WebSocket hibernation:** a DO is evicted while its sockets stay open, so idle connections cost nothing.
- **Route by identity vs by load:** send every request for key K to one owner vs to any free node.

## Explain it to a senior engineer
Two orthogonal fixes for what stateless serverless removed. A DO restores a single owner for state:
`idFromName(key)` routes every request to one single-threaded instance with colocated storage, so the
read-check-write race on a Tatkal counter or a chat room's ordering is free; input and output gates keep
storage awaits consistent. The cost is one writer's throughput, and cross-object queries or
transactions need an index or a saga. Durable execution restores a call stack that survives crashes: a
journal, one runner per workflow id, a durable timer and a replay dispatcher, so a 90-day saga with
compensation is a linear function with `try/catch`; the price is determinism outside `step.run`. They
compose: the workflow owns the saga and calls the DO that owns the contended counters.

## Aha
- Booking hold policy is a product decision on a human timescale, separate from optimistic vs pessimistic locking at commit; the real axis is what a wrong hold costs.
- Choreography exists for decoupling: independent teams share the cognitive load and evolve without getting in each other's way; a shared codebase is itself a contended resource.
- Durable Objects are virtual actors: they bring the clients to the state. Routing by data identity, not by load, makes the inside of a partition free; durable execution makes crossing a partition survivable.
- Stateless serverless removed the process, which had given both a single owner for state and a call stack that outlives a crash; DOs and durable execution each give one back.
- Durable execution engines (Cloudflare Workflows, Temporal) provide the infrastructure under a simpler abstraction: a saga becomes a linear function again.
- Airbnb, with the lowest contention, has the strictest commitment rules because one unsold night can never resell.
- Hand-rolling a saga builds an interpreter for a language with one program in it: a `step` column as program counter, locals in `jsonb`, a poller and a reverse `switch` for undo.

## Learnings
- The per-step orchestration test: "if this step fails, is the booking still correct?" No = orchestrate (charge, booking row, calendar, payout); yes = choreograph (notifications, iCal, marketing).
- A train seat is N units of inventory, one per leg; availability depends only on per-leg counts, so IRCTC sells against counters and packs berths once at charting (interval graphs: greedy is optimal).
- Airbnb bookings belong as intervals with an exclusion constraint; a 60-day bitmap is a derived read model and prefilter, not truth.
- Durable Objects remove contention but cap throughput at one writer; cross-object queries and transactions need indexes and sagas.
- Lambda is pure route-by-load; a Durable Object is pure route-by-identity (Workers ~ Lambda).
- Durable execution is a journal, one runner per workflow id, a durable timer and a replay dispatcher; determinism is the price of emulated persistent continuations.
- Choreography isn't only organizational: temporal decoupling and fan-out to consumers not yet invented are technical reasons for it.
- Airbnb's per-night table holds host-authored price and rules, never bookings, or occupancy gets two sources of truth.
