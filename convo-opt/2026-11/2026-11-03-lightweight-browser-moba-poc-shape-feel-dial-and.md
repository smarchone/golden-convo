---
schema: 1
id: 2026-11-03-lightweight-browser-moba-poc-shape-feel-dial-and
title: "Lightweight browser MOBA: POC shape, feel dial, and buildable stack"
kind: distilled
derived_from: convo/2026-11/2026-11-03-lightweight-browser-moba-poc-shape-feel-dial-and.md
captured: "2026-12-04T07:09:22Z"
model: claude-opus-5-5
source_sha256: ea05c5d0a78901a3002cbe1887ae609bcb1d5410840e65e8a87adcda3bb63fd3
---

### 1 · **user:**

can we build a lightweight dota2 on web, while maintaining engagement ?

[t1]

### 2 · **assistant:**

**CEO:** Don't shrink Dota; keep the feeling of outplaying someone with one well-timed spell. Build your own MOBA that fits a 12-minute browser match. The hook is sharing a link and having your friend in the lobby 10 seconds later.

```
 Dota feel            Web-lite feel
 ─────────            ─────────────
 45 min        →      10–12 min
 5v5, 3 lanes  →      3v3, 1 lane + jungle
 100+ heroes   →      ~12 sharp kits
 item tree     →      3 build "paths"
 download      →      click link → in match < 20s
```

**PM:** Who's playing: a lapsed MOBA player on a lunch break, or a genre newcomer? The core loop changes with the answer.

**Architect:** Ping matters more than graphics. Skill-shots need sub-100ms latency or they feel like mud. Netcode first, art second.

[t2]

### 3 · **user:**

thinking of building a POC to test the waters and feel. then extend to 5v5 with full gaming experience

can we have a dial ?

[t3, t5]

### 4 · **assistant:**

**CEO:** Make the POC the smallest thing that can be fun: one lane, 2v2 plus bots, four heroes with three skills each. If 2v2 isn't fun, 5v5 won't save it. "Full gaming experience" is where projects die.

**PM:** Measure one thing: does a player hit "rematch" without being asked?

**Architect:** Design the netcode for 10 players from day one, even if the POC runs 4. Rewriting a 2v2 sync model is a tear-down.

**CEO:** A dial works if it's one knob, not a settings menu. Playtest your way to the sweet spot, then hide it so you don't split players.

```
   COMBAT ◄━━━━━━━━━━●━━━━━━━━━━► STRATEGY
     │                │                │
  skill-shots      hybrid          auto-attacks
  fast TTK         ~8s fights      slow TTK
  dodge/aim        some aim        positioning
  short CDs        mid CDs         long CDs, items matter
  small map        mid map         big map, rotations
```

**PM:** Let playtesters set it and record where they land. If veterans and newcomers cluster apart, you've found your audience split for free.

**Architect:** The dial must move *data*, not code: time-to-kill, cooldowns, projectile speed, hitbox and map scale. If it moves netcode, it's two games. Build for the combat end, which needs the tightest latency, and the strategy end comes free.

[t4, t6]

### 5 · **user:**

if i want to get the same experience of dota2, 5v5 etc.. whats the effort ?
i am on mac and dont want to install 70 GB

[t7]

### 6 · **assistant:**

**CEO:** Two questions. To *play* it on a Mac without 70 GB, try cloud gaming first. Build only if you want something of your own; the browser's edge is instant join on any Mac, so don't spend it chasing Dota's graphics.

**PM:** "Same experience" means ~120 hero kits, thousands of item interactions and ten years of balance. Players feel the depth, not the 5v5. You can't copy that. And filling 10 slots fast needs bots, a project of their own.

**Architect:** Rough tiers for an original browser MOBA:

```
 Tier                         Team      Time        Feel
 ────                         ────      ────        ────
 POC 2v2, 4 heroes            1–2 dev   4–8 wks     "is it fun?"
 Playable 5v5, 10 heroes      3–5       6–12 mo     indie MOBA
 Polished 5v5, 30+ heroes,    15–30     2–3 yrs     real competitor
   ranked, matchmaking, anti-cheat
 Dota-grade depth             100+      10+ yrs     ✗ not a target
```

Hard parts in order: 10-player authoritative netcode with lag compensation, matchmaking, bot AI. Rendering is the easy part.

[t8]

### 7 · **user:**

do some research for any existing core available that we can make use for our web based replica ?

[t9]

### 8 · **assistant:**

**CEO:** There's no ready-made MOBA core to reskin, only pieces to assemble. And aim for an original MOBA with that feel, not a replica: copied heroes, map and art are a legal problem. The genre is open; Valve's content isn't.

**PM:** What exists:

```
 LAYER          OPTION                      VERDICT
 ─────          ──────                      ───────
 MOBA starter   OpenMOBA (Three.js)         early design doc, no releases → reference only
 Renderer       Three.js / Babylon.js       mature, pick one (Babylon = more "engine")
                PlayCanvas / Phaser (2D)    Phaser if you go top-down 2D
 Full engine    Godot (web export)          editor + tooling; heavier first load
 Realtime srv   Colyseus (Node, MIT)        rooms + state sync + matchmaking ✓ POC fit
 Backend        Nakama (Go/TS/Lua)          accounts, chat, leaderboards for later 5v5
 Transport      geckos.io (WebRTC/UDP)      faster than WebSockets, you write the logic
 Netcode        NetplayJS                   rollback works; lockstep still WIP
```

**Architect:** Netcode is the missing piece: no mature JS lockstep library exists. For the POC go **server-authoritative with Colyseus** plus client-side prediction. 2D gets you testing feel within days; 3D costs a month on camera, models and pathing.

**CEO:** POC stack: Three.js or Phaser, Colyseus, TypeScript everywhere. Add Nakama only when you need accounts and matchmaking at scale.

[t10]

<!-- golden:questions -->
## Think on it

The idea: a Dota-like game that runs in a web browser and still feels engaging. This conversation shapes a small first version and checks what tools exist.

- Why aim for 12-minute browser matches instead of a shrunken 45-minute Dota? [t1–t2]
- Why does network lag matter more than graphics in a game about aiming spells? [t2]
- Why start with one lane, two players a side and four heroes? [t3–t6]
- Why should a dial between combat and strategy change numbers, not code? [t4, t6]
- Why would matching Dota's depth take 100+ people and ten years? [t7–t8]
- With no ready-made game core, why is the networking code the part you must write? [t9–t10]
