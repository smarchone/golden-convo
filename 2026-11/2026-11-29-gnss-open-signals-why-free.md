---
schema: 1
id: 2026-11-29-gnss-open-signals-why-free
title: "GNSS open signals: broadcast physics, MEO vs GEO, and why nations give positioning away free"
why: Why nations give GNSS away free, even to rivals — and why that stays true even if they could switch it off
why_source: suggested
harness: claude-code
harness_version: 2.1.332
model: claude-opus-5-5
session_id: 108610e4-113e-4a42-9a86-548c8ca744d2
source_path: ~/.claude/projects/-Users-smarch-Documents-proj-claude-spark-2ndorder/108610e4-113e-4a42-9a86-548c8ca744d2.jsonl
started: "2026-11-29T17:03:18.352Z"
captured: "2026-11-29T17:24:26Z"
cwd: ~/Documents/proj/claude/spark/2ndorder
turns: 18
complete: true
golden_turns: [4, 18]
labels: [geopolitics, satellites, gnss]
mode: imported-paste
status: raw
---

### 1 · **user:**

Why do GNSS systems provide open positioning services?

*(Started after watching this video: https://www.youtube.com/watch?v=vZphx-HLIa0)*

### 2 · **assistant:**

They're run as a public utility: governments fund them, and anyone can use them for free.

- **Broadcast costs nothing per user.** Satellites only transmit; receivers never talk back. A billion extra phones costs the operator nothing, like listeners to a radio station.
- **Economic growth.** Free positioning and timing underpin logistics, farming, surveying, construction and every maps app.
- **Critical infrastructure.** Power grids, telecom, banking, aviation and shipping all depend on GNSS timing.
- **Adoption.** An open signal gets built into every chip, phone and car.

Operators usually pair the free **open service** (GPS SPS, Galileo OS) with **restricted services**: encrypted military signals or paid high-precision corrections.

### 3 · **user:**

Why do foreign countries provide it for free?

### 4 · **assistant:**

Because the signal can't stop at a border, and having the world depend on your system is worth more than charging for it.

- **Physics.** A satellite at ~20,000 km covers a whole continent at once. Serving foreign users costs nothing; blocking them would need encryption and key management that kills mass-market use.
- **Standards and leverage.** When the world's phones, airlines and networks are built around your GNSS, you set the standard and hold quiet strategic influence.
- **Exports.** Free global signals create a world market for receivers, chips and mapping, often led by the operator's own companies.

That leverage is exactly why India built NavIC: to avoid depending entirely on someone else's system.

### 5 · **user:**

Is NavIC from India stationary, and does it serve only India?

### 6 · **assistant:**

Partly stationary, and not only India.

- **Orbits.** NavIC's satellites sit at ~36,000 km. Three are **geostationary** (fixed over the equator). The others are **inclined geosynchronous**: they stay over the region but trace a figure-8 north–south, which improves the geometry over northern India.
- **Coverage.** India plus about 1,500 km beyond its borders: neighbouring countries, the Arabian Sea and the Bay of Bengal.
- **Open to all.** Like GPS, its civilian service is free for anyone inside that footprint.

The constellation has been short of healthy satellites after atomic-clock failures and the NVS-02 setback in 2025; new NVS satellites are meant to restore it.

### 7 · **user:**

What are other constellations that are not stationary relative to their origin country?

### 8 · **assistant:**

All four global systems. Their satellites circle the whole Earth in **Medium Earth Orbit (MEO)**, about twice a day, so none stays over its home country.

| System | Origin | Altitude | Coverage |
|---|---|---|---|
| GPS | USA | ~20,200 km | Global |
| GLONASS | Russia | ~19,100 km | Global (strong at high latitudes) |
| Galileo | EU | ~23,200 km | Global |
| BeiDou-3 (MEO layer) | China | ~21,500 km | Global |

Japan's **QZSS** is regional like NavIC, but most of its satellites fly a lopsided figure-8 that keeps one nearly overhead Japan, so city buildings don't block it.

### 9 · **user:**

Are there other stationary constellations apart from NavIC?

### 10 · **assistant:**

No navigation system is stationary-only: a 3D fix needs satellites spread across the sky. But several mix in stationary (GEO) satellites:

- **BeiDou (China):** a regional layer of GEO and figure-8 satellites over Asia-Pacific, on top of its global MEO layer. The GEOs also carry short-messaging.
- **QZSS (Japan):** mostly figure-8 satellites plus a GEO.

**Augmentation systems (SBAS)** are almost all GEO. They don't compute position; they broadcast corrections that sharpen GPS, mainly for aviation:

| SBAS | Region |
|---|---|
| WAAS | USA |
| EGNOS | Europe |
| GAGAN | India (ISRO + Airports Authority of India) |
| MSAS | Japan |
| SDCM, BDSBAS, KASS, SouthPAN | Russia, China, South Korea, Australia/NZ |

### 11 · **user:**

Do smartphones that receive GPS use triangulation from different constellations?

### 12 · **assistant:**

They do combine constellations, but the method is **trilateration** (distances), not triangulation (angles).

- **How it works.** Each satellite broadcasts when its signal left. The phone measures the travel time, multiplies by the speed of light to get the distance, and finds where the distance spheres meet. It needs at least **4 satellites**: three for position, one to correct its own clock.
- **Why mix constellations.** In a street lined with tall buildings, GPS alone might leave only 2–3 satellites in view. GPS + Galileo + BeiDou + GLONASS (+ NavIC on supported phones in India) gives dozens to choose from.
- **Resilience.** If one constellation is degraded in a region, the phone quietly uses the others.

### 13 · **user:**

Why MEO for constellations?

### 14 · **assistant:**

It's the sweet spot between how many satellites you need and how strong the signal is.

| | LEO (~500–2,000 km) | MEO (~20,000 km) | GEO (~36,000 km) |
|---|---|---|---|
| Satellites for global coverage | Hundreds or more | ~24–30 | Can't cover the poles |
| Signal at the phone | Strongest | Practical | Weakest |
| Sky geometry | Changes fast | Good spread | One ring over the equator |

- **LEO:** each satellite sees a small patch and crosses the sky in minutes, so you need a huge fleet and constant handovers.
- **GEO:** far away, so weak signals; low on the horizon at high latitudes and invisible at the poles; all in one line, so altitude is hard to pin down.
- **MEO:** each satellite sees a large part of the Earth, so ~24–30 in a few tilted planes keep 6–12 in view anywhere, poles included.

(Startups such as Xona Space Systems are testing LEO navigation as a supplement; MEO remains the backbone.)

### 15 · **user:**

So MEO constellations have to keep moving around their orbital planes?

### 16 · **assistant:**

Yes. Orbital speed is fixed by altitude. At ~20,200 km a satellite must travel about 3.9 km/s and goes round every ~12 hours. Only at ~35,786 km (GEO) does an orbit match Earth's 24-hour spin and look stationary.

The motion is a feature. The orbits are tilted 55–65° and split across several planes, a "birdcage" around the planet:

- satellites reach high latitudes that an equatorial ring never would;
- your sky always has satellites at varied angles, which gives a sharp 3D fix;
- as one sets, another rises, so 8–12 stay in view.

### 17 · **user:**

If a satellite could switch off over non-origin nations, would they have done it?

### 18 · **assistant:**

Not in peacetime. In war, they restrict locally rather than switch off whole countries.

**Why not in peacetime**
- **It hurts the operator.** Their own ships, airlines, companies and forces work abroad every day.
- **It loses the standard.** Countries cut off would just switch to a rival system (GPS → Galileo or BeiDou). Dependence is worth more than denial.
- **It breaks their own market.** Their chipmakers and device makers sell to the whole world.

**What happens in war**
- **Selective Availability.** Until May 2000 the US deliberately degraded civilian GPS worldwide (to ~100 m) while keeping full accuracy for its military. It was switched off because the civilian benefits outweighed the military risk, and differential GPS already worked around it.
- **Local denial.** Today the approach is to jam or deny civilian signals over a specific battlefield while friendly forces use encrypted military signals such as GPS M-code.
- **Kargil, 1999.** India reportedly asked the US for GPS data over the conflict zone and was refused. That is widely cited as a key reason India built NavIC.

**In short:** keeping signals open everywhere gives the operator the most money, influence and safety for its own people abroad. Denial happens only locally, in conflict zones.
