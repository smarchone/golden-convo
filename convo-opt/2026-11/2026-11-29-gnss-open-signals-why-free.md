---
schema: 1
id: 2026-11-29-gnss-open-signals-why-free
title: "GNSS open signals: broadcast physics, MEO vs GEO, and why nations give positioning away free"
kind: distilled
derived_from: convo/2026-11/2026-11-29-gnss-open-signals-why-free.md
captured: "2026-12-04T07:30:00Z"
model: claude-opus-5-5
source_sha256: 7eefc419b186425cf480173206a11ee5b709e621637d1c37484c3fbb3fbf3aa1
---

### 1 · **user:**

Why do GNSS systems provide open positioning services?

Why do foreign countries provide it for free?

[t1, t3]

### 2 · **assistant:**

Because broadcasting costs nothing per user, and having the world depend on your system is worth more than charging for it.

- **Physics.** Satellites only transmit. One at ~20,000 km covers a continent, so a billion extra receivers, foreign or not, cost nothing. Blocking foreigners would need encryption that kills mass-market use.
- **Leverage.** When the world's phones, airlines and networks are built around your system, you set the standard.
- **Exports.** A free global signal creates a world market for chips and receivers, often led by the operator's own companies.

Operators keep encrypted military signals and paid precision services for themselves. That dependence is exactly why India built its own system, NavIC.

[t2, t4]

### 3 · **user:**

Is NavIC from India stationary, and does it serve only India?

Are there other stationary constellations apart from NavIC?

[t5, t9]

### 4 · **assistant:**

Partly stationary, and not only India. NavIC's satellites sit at ~36,000 km over the region: some geostationary, some tracing a figure-8. It covers India plus ~1,500 km beyond.

No navigation system is stationary only, since a 3D fix needs satellites spread across the sky. BeiDou and Japan's QZSS mix in stationary satellites regionally. The correction systems that sharpen GPS for aviation (WAAS, EGNOS, India's GAGAN) are almost all stationary.

[t6, t10]

### 5 · **user:**

Why MEO for constellations?

So MEO constellations have to keep moving around their orbital planes?

[t13, t15]

### 6 · **assistant:**

MEO (~20,000 km) is the sweet spot. Low orbits need hundreds of satellites. Stationary ones are weak, sit in one line over the equator, and can't see the poles. In MEO, ~24–30 satellites keep 6–12 in view anywhere. That's why GPS, GLONASS, Galileo and BeiDou all fly there.

And yes, they must move: at that altitude a satellite circles the Earth every ~12 hours. The motion is a feature. Tilted orbits form a "birdcage" that reaches high latitudes and keeps satellites at varied angles in your sky.

Your phone measures distances to at least 4 of them, across constellations, so a street lined with tall buildings still leaves enough in view.

[t8, t12, t14, t16]

### 7 · **user:**

If a satellite could switch off over non-origin nations, would they have done it?

[t17]

### 8 · **assistant:**

Not in peacetime. Cutting others off hurts the operator: its own ships, airlines and companies work abroad, and cut-off countries would simply switch to a rival system. Dependence is worth more than denial.

In war, they restrict locally:
- **Selective Availability:** until 2000 the US degraded civilian GPS worldwide, then dropped it because the benefits outweighed the risk.
- **Local denial:** today civilian signals are jammed over a specific battlefield, while friendly forces use encrypted military signals.
- **Kargil, 1999:** India was reportedly refused GPS data over the conflict zone. That is widely cited as the reason NavIC exists.

[t18]

<!-- golden:questions -->
## Think on it

GPS and its rivals (Galileo, BeiDou, India's NavIC) are paid for by governments but free for anyone. This conversation asks why, and how the satellites are arranged.

- Why do governments give GPS away free, even to rival countries? [t1–t4]
- A satellite's signal covers a whole continent: why would blocking foreigners cost more than serving them? [t3–t4]
- If the world can use GPS free, why did India build its own system, NavIC? [t4–t6]
- Why can't navigation satellites just hover over one country? [t9–t10]
- Why do GPS satellites orbit at about 20,000 km, not lower or higher? [t13–t14]
- Why does your phone mix GPS, Galileo and BeiDou to find where you are? [t11–t12]
- In a war, does an operator switch GPS off for a country, or jam one battlefield? [t17–t18]
