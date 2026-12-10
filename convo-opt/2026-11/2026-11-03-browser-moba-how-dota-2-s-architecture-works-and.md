---
schema: 1
id: 2026-11-03-browser-moba-how-dota-2-s-architecture-works-and
title: "Browser MOBA: how Dota 2's architecture works and which existing pieces to stitch together"
kind: distilled
derived_from: convo/2026-11/2026-11-03-browser-moba-how-dota-2-s-architecture-works-and.md
captured: "2026-12-04T07:09:12Z"
model: claude-opus-5-5
labels: [private]
source_sha256: 0112c8df553792d100f92eaf303c15bd4e199984d50dae59144dcef775d34bad
---

### 1 · **user:**

in order to build minimal but not simple version of dota2 what would it take ?
if i want to play dota2, i need a big pc with good graphics and storage. this adds a lot of overhead.
i want to make it web based. i might loose some flexibility optimizations, but atleast i want to replicate experience.

[t1]

### 2 · **assistant:**

**CEO:** You don't want Dota 2, you want the *Dota feeling*: last-hit tension, a teamfight that turns on one spell, the comeback at minute 40. "Open a tab, you're in lane in 10 seconds" is the whole pitch.

**PM:** "Not simple" means depth per hero, not hero count. And is a match 5v5 for 40 minutes, or 3v3 for 15? Commuters with a browser tab won't sit through 40.

**Architect:** Graphics are the easy part; stylized low-poly runs on any laptop. The hard part is netcode: a server-authoritative sim at a fixed tick rate. The "big PC" cost moves from your GPU to our server. One rule from day one: fog of war is computed on the server. It's the one constraint you can't add later.

**PM:** The first build is one lane, one hero, creeps, one tower. If last-hitting feels good in a browser, everything else follows.

[t2]

### 3 · **user:**

whats the current dota2 architecture like ? matchmaking engine, game server, state sync, client side optimizations etc..

[t3]

### 4 · **assistant:**

**CEO:** Dota 2 isn't peer-to-peer lockstep like StarCraft. It's a client-server shooter architecture (Source 2) running a strategy game.

**Architect:** From what's publicly known:

```
Game Coordinator   party, role queue, MMR, region → builds a lobby, reserves a server
       ▼
Steam Datagram Relay   hides the server IP, routes over Valve's backbone
       ▼
Dedicated server   sim @ 30 ticks/s · per-team visibility · delta snapshots
                   same stream → replays + delayed spectator feed
       ▼ snapshots      ▲ orders
Client   interpolates, renders slightly behind · little real prediction
         instant cosmetic feedback: click marker, voice, animation
```

- **State sync:** snapshots with only changed fields per tick; a reconnect gets a full snapshot.
- **Fog of war:** decided per team on the server; hidden enemies are never sent, which mostly killed map hacks.
- **Abilities:** data-driven definitions plus C++; heroes are mostly data, not bespoke code.
- **Client weight:** the 50GB+ is mostly cosmetics, voice and textures. The sim is tiny.

**PM:** The surprise: Dota barely predicts. Latency hides inside the game design. A 50 ms round trip disappears inside a 0.3 s cast animation.

**Architect:** For the web, matchmaking, server and client map over almost 1:1. Transport doesn't: browsers have no raw UDP, so use WebTransport (QUIC datagrams) with WebSocket as fallback.

**Your call:** mask latency with animations like Dota (simpler server), or shooter-style client prediction (snappier, much more complex)?

[t4]

### 5 · **user:**

mask latency with animations, like dota... i like it.
do a research to stitch existing solutions to make this

[t5]

### 6 · **assistant:**

**CEO:** Every layer except the game itself exists off the shelf. No open-source browser MOBA has solved the sim (OpenMOBA is an early alpha), so that part is yours.

**Architect:** The stack:

| Layer | Pick | Watch out |
|---|---|---|
| Rendering | Three.js WebGPURenderer, auto-fallback to WebGL2 | Instanced skinned crowds need the bone-texture trick |
| Netcode + rooms | Colyseus 0.18 (authoritative, delta sync, queue matchmaking) | WebTransport still beta; ship on WebSocket first |
| Sim core | bitECS (TypedArray ECS) | You write the delta and visibility layer yourself |
| Pathing | recast-navigation-js (WASM, Node and browser, Crowd for creeps) | Bake the navmesh offline |
| Matchmaking | Colyseus queue → Nakama (parties, MMR) | Open Match 2 + Agones is overkill until you're big |
| Hosting | Edgegap or regional VMs | Hathora and Unity Multiplay both shut down in 2026 |
| Art | KayKit, Quaternius, 100 Avatars (CC0 low-poly) | Check each pack's license |

**PM:** Your choice is what makes this work. With no client prediction, Colyseus's plain "server sends state, client interpolates" is enough, and you skip the rollback work that sinks most indie netcode.

**Architect:** One warning: Carlini's JS MOBA found a naive authoritative loop unplayable at 200ms. Masking only works if every action's wind-up is longer than the round trip. Turn rate, cast points and attack windups are netcode parameters, not just balance numbers.

**CEO:** What you build yourself is where the game's identity lives: the MOBA sim (creeps, towers, last-hit, gold), a data-driven ability engine (hero #10 is a JSON file), server-side fog, and the feel layer that hides the wait.

**PM:** First milestone: 1 hero, 1 lane, creeps, 1 tower, 2 browser tabs, 150ms of fake lag. If last-hitting still feels good, the stack is proven.

[t6]

<!-- golden:questions -->
## Think on it

The idea: a deep but minimal Dota 2 that runs in a browser, so no gaming PC is needed. This conversation studies how Dota 2 works and which existing parts could build it.

- Why aim for Dota's feel, like last-hit tension, rather than all of Dota? [t1–t2]
- In a browser game, why does the heavy cost move from your graphics card to the server? [t2]
- Why must the server decide what's hidden in fog of war, never the player's machine? [t2, t4]
- How does Dota feel responsive while hiding network lag inside spell animations? [t3–t4]
- Why must every action's wind-up last longer than the network round trip? [t5–t6]
- Which parts, like Colyseus and Three.js, can you take off the shelf? [t6]
- Why first test one hero, one lane and 150 ms of fake lag? [t6]
