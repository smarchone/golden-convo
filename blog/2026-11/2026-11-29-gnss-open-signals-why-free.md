---
schema: 1
id: 2026-11-29-gnss-open-signals-why-free
title: "GNSS open signals: broadcast physics, MEO vs GEO, and why nations give positioning away free"
kind: blog
topic: Product Strategy
derived_from: convo/2026-11/2026-11-29-gnss-open-signals-why-free.md
captured: "2026-12-04T07:30:00Z"
source_sha256: 7eefc419b186425cf480173206a11ee5b709e621637d1c37484c3fbb3fbf3aa1
---

# Broadcast costs nothing per user, and the world depending on your system is worth more than charging

**Questions**
- Why do GNSS systems provide open positioning, and why do foreign countries give it away free?
- Is NavIC stationary?
- Why medium Earth orbit, and must those satellites move?
- If a satellite could switch off over non-origin nations, would its operator do it?

**Pitch:** Nations give GNSS positioning away free, even to rivals, because a broadcast signal costs nothing per receiver and global dependence buys standard-setting and export markets; even with an off switch, dependence is worth more than denial.

**Context:** GPS and its rivals (Galileo, BeiDou, India's NavIC) are paid for by governments but free for anyone. This conversation asks why, and how the satellites are arranged.

## Exec summary
- **CEO:** Free GNSS is a leverage play: the world's phones, airlines and networks built around your system make you the standard, and your companies sell the chips.
- **Architect:** ~24-30 satellites in MEO (~20,000 km, ~12 h orbits, tilted "birdcage" planes) keep 6-12 in view anywhere; the signal is one-way broadcast, so receivers add no load.

## Concepts
- **GNSS:** global navigation satellite systems: GPS, GLONASS, Galileo, BeiDou.
- **MEO:** medium Earth orbit, ~20,000 km, where all four global systems fly.
- **NavIC:** India's regional system at ~36,000 km, mixing geostationary and figure-8 orbits; covers India plus ~1,500 km.
- **Birdcage:** the pattern of tilted MEO orbital planes that reaches high latitudes.
- **Correction systems (SBAS):** WAAS, EGNOS, GAGAN: mostly geostationary satellites that sharpen GPS for aviation.
- **Selective Availability:** the US's worldwide degradation of civilian GPS, dropped in 2000.

## Explain it to a senior engineer
Satellites only transmit timing signals; receivers compute position from ranges to at least four satellites, so
the system is a pure broadcast with zero marginal cost per user and no way to meter or exclude without encrypting
the civil signal. A 3D fix needs geometric diversity across the sky, which rules out a stationary-only constellation
and favors MEO: few enough satellites for global coverage, strong enough signal, and motion that varies angles.
Mixing constellations keeps enough satellites in view in urban canyons. Denial is done locally by jamming civil
signals while forces use encrypted military codes.

## Aha
- GNSS is free because broadcast has zero marginal cost per receiver and global dependence buys standard-setting leverage and export markets; blocking foreigners would need encryption that kills mass-market use.
- For GNSS operators, dependence is worth more than denial: cutting others off hurts the operator's own ships and airlines abroad and pushes countries to a rival system.
- That same dependence on someone else's GNSS is why India built NavIC: Kargil 1999, when India was reportedly refused GPS data.

## Learnings
- MEO (~20,000 km) is the GNSS sweet spot: ~24-30 satellites keep 6-12 in view anywhere; LEO needs hundreds, GEO is weak and can't see the poles.
- MEO satellites must move (~12 h orbits); tilted planes form a "birdcage" reaching high latitudes.
- No navigation system can be stationary only: a 3D fix needs satellites spread across the sky; NavIC mixes geostationary and figure-8 orbits over India + ~1,500 km.
- In war GNSS operators jam locally over a battlefield; the US dropped worldwide Selective Availability in 2000.
- GNSS operators keep encrypted military signals and paid precision services for themselves while the civil signal stays free.
- A phone mixes constellations (GPS, Galileo, BeiDou) so a street of tall buildings still leaves at least 4 satellites in view.
- GNSS correction systems (WAAS, EGNOS, GAGAN) are almost all stationary.
