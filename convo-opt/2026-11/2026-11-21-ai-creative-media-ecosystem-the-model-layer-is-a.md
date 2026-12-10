---
schema: 1
id: 2026-11-21-ai-creative-media-ecosystem-the-model-layer-is-a
title: "AI creative media ecosystem: the model layer is a commodity; value is in taste, continuity, distribution and rights — plus Blender kits vs gen video vs Remotion, and Blender→Remotion layering"
kind: distilled
derived_from: convo/2026-11/2026-11-21-ai-creative-media-ecosystem-the-model-layer-is-a.md
captured: "2026-12-04T07:09:12Z"
model: claude-opus-5-5
labels: [private]
source_sha256: 86813de49a2d64e8e77a5add0eb4b77d4a1e8dd967b97bbda548fdb7101094e1
---

### 1 · **user:**

list me best model companies for each creative work
- music - suno ai.... more
- audio - 11labs...
- video - higgsfield....
- comics
- short reels
- short films
- full film
- puppet shows
- more...

would like to understand the current popular way of doing creative work.
open source pipelines (pre stiched or suggested)
leading companies + cost model intuition (buy vs build)
more creaive works that i missed

yes, give me cosst mdoel intuition
as well as more formats that i did not mention (this is more fun, also list where pain points exists without clear solutions)

[t1, t3]

### 2 · **assistant:**

The ecosystem is a stack of layers, not one company per medium.

**How work gets made now: keyframe-first.** An LLM writes the script and shot list, an image model makes character sheets and keyframes, a video model animates each keyframe, then voice, lip-sync, music and the edit. Text-to-video alone gives inconsistent characters. Model labs (Google, Kling, ByteDance, Runway) build models; aggregators (Higgsfield, Krea, Freepik, fal/Replicate) resell many under one subscription. Higgsfield is an aggregator, not a model maker. Platform risk is real: OpenAI shut Sora down in 2026, reportedly Higgsfield's biggest backend.

| Medium | Paid leaders | Open source |
|---|---|---|
| Image / keyframes | GPT Image 2.x, Nano Banana, Midjourney v8, Ideogram | FLUX, Qwen-Image |
| Video | Veo 3.1 (quality), Kling 3.0 (value), Seedance 2.x, Runway Gen-4.5 (control) | Wan 2.2, LTX-2.x, HunyuanVideo 1.5 |
| Music | Suno v6 | ACE-Step 1.5, YuE2 |
| Voice | ElevenLabs, Cartesia, Inworld | Kokoro, Qwen3-TTS, Fish Speech |
| Lip-sync / avatars | HeyGen, Hedra, Sync Labs, Runway Act-Two | Wan Animate, LatentSync |
| Comics | No dominant player; really an image-consistency problem | FLUX + character LoRAs |
| 3D assets | Tripo, Meshy, Rodin | Hunyuan3D, TRELLIS 2 |

Full films are still studio-scale (Critterz reportedly under $30M over 9 months); the hard part is continuity. Puppet shows map to performance transfer (Act-Two, Wan Animate), and no dedicated tool exists. The open-source standard is ComfyUI; a fully open stack is FLUX → Wan 2.2 → Kokoro → ACE-Step → LatentSync → DaVinci Resolve.

**Cost model.** Cost per *kept* second = price per second × rerolls. Reroll rate drives cost more than sticker price.

| Model | ≈ $/sec |
|---|---|
| Veo 3.1 (1080p + audio) | $0.40 |
| Kling 3.0 Pro | ~$0.17 |
| Self-hosted Wan 2.2 on a rented H100 | ~$0.02–0.05 (estimate) |

A 3-minute short at ~5 rerolls: ~$360 all-Veo, ~$150 all-Kling, ~$30 of GPU self-hosted plus days of setup. Video is 80%+ of compute; your editing time is the real bill. So: value goes to whatever cuts rerolls; build vs buy is a time trade, not a price trade (at $100/hr, 20 setup hours buys ~5,000 seconds of Veo); and prices fall 2–4x a year, so don't build infrastructure to save money you'd save by waiting.

**Formats you didn't list:** microdramas (vertical 1-minute-episode soaps), personalized songs, UGC-style ads (probably the biggest revenue category), faceless YouTube channels, memorial and family-history videos, kid-as-hero bedtime stories, audio dramas, webtoons, AI VTubers, VJing, choose-your-own-adventure video, pitch trailers, 3D-printed figurines.

**Pain points without clear solutions:**

| Pain point | Why it's hard |
|---|---|
| Continuity over 50+ shots | Each clip is generated independently; no shared world state |
| Editing one thing without rerolling | Models produce the whole clip at once |
| Several characters touching | Physics + identity + contact is the weakest area |
| Two-speaker dialogue with lip-sync | Tools assume one face, one track |
| Directing a performance | Prompts can't express timing |
| Music-video sync | Video models ignore audio structure |
| Project memory ("git for shots") | Tools are clip-sized; films are project-sized |
| Non-mainstream styles (stop-motion, puppetry) | Training data is mostly live action and anime |
| Rights and licensing | Every model's terms differ and change |

Most unsolved pain sits *between* the clip-level models, at the project, director and continuity layer, where an engineer can build without training models.

[t2, t4]

### 3 · **user:**

what are some good followup questions to this session to catchup on the ecosystem

can you get the answers for above forks into this session ? (merge?)

[t5, t7]

### 4 · **assistant:**

Five follow-ups were run (viral short workflow; film vs short vs microdrama; who earns; a hands-on ComfyUI/Kling/Veo comparison; legal and platform policy). Merged:

**Generation is cheap and commoditized. Value sits in taste, continuity, distribution and rights, and money goes to whoever owns the customer or the audience.**

**Workflow.** A viral short is ~70% concept and editing, 30% generation: hook → **audio first** (pacing comes from the audio) → character and set lock → **keyframes** → image-to-video → fixes → **edit**. A still is ~100x cheaper to reroll than video, so fix problems at the keyframe stage. Start and end frames drive transitions and morphs; multi-image references are the main consistency tool. A 30–60s short takes 1–2 days and ~$20–100. What works virally: one idea readable in 2 seconds with the sound off, then a payoff.

**Hands-on (a simulated paper-puppet fox reel, 6 shots × 5s; estimates, not measured).** Text-to-video gave 6 different foxes; keyframes plus image-to-video fixed it. A paw grabbing a lantern failed 7 times; cutting on the action solved it.

| | ComfyUI (Wan 2.2) | Kling 3.0 | Veo 3.1 |
|---|---|---|---|
| Cash | ~$15 (about half an idle GPU) | ~$13 | ~$32 |
| Your time | ~6 h first reel | ~1.3 h | ~1.2 h |
| Quality | 6.5 | 8 | 8.7 |

Kling is the default, Veo for hero shots. The first ComfyUI reel buys a skill, not a cheaper clip.

**Formats.** The binding constraint differs: reels by the hook, shorts by taste ("beautiful and invisible"), microdramas by throughput, features by continuity, rights and financing. Microdramas are the best commercial fit even though a series runs ~2 hours and 1,500+ shots: it's close-ups and dialogue, which AI does well, and AI can cut production cost 4–10x.

**Who earns.** Higgsfield (the aggregator, ~$1.35B run rate, self-reported) out-earns Runway (the model company, ~$200M ARR). ReelShort made ~$1.05B at a 2–3% margin because ~half goes to buying users. Reportedly only 1.3% of Chinese AI microdrama producers break even, and YouTube cut faceless-channel monetization in July 2026. Creators who earn reliably sell services: UGC-style ads, personalized songs, pitch trailers.

**Legal and platforms.** You own only the human parts; a raw Veo clip is close to public domain (the Supreme Court declined *Thaler*, March 2026). Training lawsuits are undecided (Disney v. Midjourney, NYT v. OpenAI); music is moving to licensing (Warner settled with Suno and Udio). The biggest creator risk is likeness: never clone a real face or voice without written consent. EU labeling is law since Aug 2026. Platforms punish undisclosed realism, impersonation and volume spam, not AI itself.

**Openings:** cast and set continuity tooling for microdramas (studios already pay), project memory for shots, puppet and stop-motion styles, dubbing at scale.

[t8, t10, t12, t14, t16, t18]

### 5 · **user:**

recently i saw shorts with cool visuals. the shorts seem to have a templated pipeline with world component kits and seem to be based on blender.

[t19]

### 6 · **assistant:**

That's probably **3D-first shorts**: a reusable Blender kit (sets, props, camera and light rigs) filled in from a script, rendered, voiced and captioned, often with an agent driving the loop. It's the opposite of generate-and-reroll.

The layers: a template `.blend` (9:16 camera and light rig), world kits (KitBash3D, BlenderKit, Poly Haven, AI meshes), Geometry Nodes generators (where the "cool visuals" come from), an LLM-written JSON scene spec, headless Blender Python or Blender MCP as the driver, EEVEE render, then voice and captions. Open-source versions exist: Kylo 3D Shorts (a Claude Code plugin), 3d-ai-shorts, shorts-kit. A hybrid variant blocks out the scene in Blender and lets ComfyUI (Wan VACE) or Seedance paint the final look.

Why creators move this way: **continuity is free** (the same asset in every shot), **no reroll lottery** (deterministic renders, near-zero cost per short), **precise camera and motion** (including hands on objects and physics), and **the kit is the moat** (each short reuses ~80% of the last). The cost moves upfront into kit-building. Catches: YouTube demonetizes templated mass uploads, organic characters are still weak, and Geometry Nodes takes real skill.

This is the cleanest existing answer to the continuity and physical-interaction pain points.

[t20]

### 7 · **user:**

sketch a minimal kit for cutaway builds

[t21]

### 8 · **assistant:**

**The format:** a 30–45s vertical short. The subject assembles layer by layer in time with narration, a section plane sweeps through to reveal the inside, labels pop up, and the camera orbits slowly.

| # | Part | Notes |
|---|---|---|
| 1 | Stage template (1080×1920, 30fps, backdrop, lights, EEVEE) | A fixed stage is your brand |
| 2 | Camera rigs (`orbit_120`, `push_in`, `top_down`) | Scaled to the subject's bounding box |
| 3 | Build-up animator | Objects drop in with overshoot, staggered 2 frames apart |
| 4 | Cutaway material | Hides everything past an animated `CutPlane` via a shader dot product; back faces render as a flat colour. Cheaper than Booleans. **The core trick** |
| 5 | Interior fillers (`floor_stack`, `pipe_run`, `strata`, `honeycomb`…) | **The real moat.** AI 3D tools only make outer shells; cutaways need insides |
| 6 | Label anchors | Project each layer's centre to screen coords into `anchors.json`; labels drawn in Remotion so text stays sharp |

The LLM writes the spec:

```json
{
  "title": "Inside a Submarine",
  "camera": "orbit_120",
  "beats": [0.0, 3.1, 6.4, 9.8, 13.5, 17.0],
  "layers": [
    {"collection": "keel",  "label": "Keel",          "beat": 0},
    {"collection": "decks", "label": "3 decks",       "beat": 2, "filler": "floor_stack"}
  ],
  "cut": {"axis": "x", "from": 1.0, "to": 0.0, "beat": 5}
}
```

**Do audio first:** the `beats` come from ElevenLabs timestamps, so each part lands when the narration names it. A ~150-line `build.py` run headless keyframes the drops and the cut sweep.

**Effort (estimates):** ~2 weeks to the first short, then 2–4 hours per short, mostly the subject asset. A 40s render is 20–40 minutes in EEVEE. **Build order:** stage, orbit camera and build animator on primitive cubes first, then the cutaway shader, voiceover sync, Remotion labels, and only then real assets. The bottleneck is assets: bought or AI meshes rarely come split into named layers.

[t22]

### 9 · **user:**

so 3 options : 
- generating video from text->storyboard->frame->video (earlier discussed)
- blender based
- remotion based
compare them

[t23]

### 10 · **assistant:**

They aren't rivals. They sit at different points on the control-vs-realism trade, and they stack.

| | Gen video | Blender | Remotion |
|---|---|---|---|
| What it is | A model paints every frame | 3D kit, script assembles it | React components, rendered per frame |
| Best for | Stories, characters, microdramas | Cutaways, what-ifs, product spins | Explainers, quizzes, data, lists |
| Continuity | ❌ drift | ✅ free | ✅ free |
| Determinism | ❌ lottery | ✅ | ✅ |
| Humans and characters | ✅ its strength | ❌ weak | ❌ none |
| Setup | ~0 | ~2 weeks | ~2–5 days |
| Cost per short | $10–100 | ~$0 | ~$0 |
| Your time per short | 1–2 days | 2–4 hrs | 30 min–2 hrs |
| Agent-drivable | Medium | Medium (brittle) | High |
| Moat | None | The kit | Template design |
| Slop/policy risk | High | Medium | Highest (classic faceless format) |

**Picking:** people or emotion → gen video; how a thing is built or works → Blender; information → Remotion. Remotion is the fastest start and your native stack, but the most crowded. Blender is the most defensible. Gen video has the highest ceiling but you compete on taste with everyone.

**Recommendation:** Blender as the visual engine, Remotion as the finishing layer, gen video only for hero shots. That combines a moat, determinism and near-zero marginal cost.

[t24]

### 11 · **user:**

can we compose the assets of blender to generate the base frame layer for further remotion composition ?

[t27]

### 12 · **assistant:**

Yes. Blender renders the base layer, Remotion draws everything on top, and one shared spec keeps them in sync.

```
spec.json + vo.mp3 (beats from voiceover timestamps)
        ├──► Blender (headless)
        │      ├─ frames/base_####.png   ← 3D render (optionally split into layers)
        │      └─ anchors.json           ← screen x,y per tracked 3D point, per frame
        └──► Remotion
               ├─ <BaseLayer>  plays the frames
               ├─ <Labels>     pinned to anchors, following the 3D parts
               ├─ <Captions>   word-by-word
               └─ <Brand>
                    ↓
                 final.mp4
```

Put empties on the parts you want labelled; Blender projects them per frame with `world_to_camera_view`, and Remotion reads `anchors[name][frame]` to place each callout. Separate render passes (background, subject, effects) let Remotion slot text between layers.

**Why split it:** each tool does what it's good at (text rendered in Blender looks worse and is painful to edit); fixing a caption re-renders only the Remotion pass in seconds; one 3D render feeds many versions (languages, hooks, aspect ratios); and an agent edits one spec to change the video.

**Things that will bite:** colour mismatch between Blender's view transform and sRGB (bake colour into frames); dark fringes on transparent PNG edges in Chrome; frame drift unless beats convert to frames in one place only; 1–3 GB PNG sequences (use an MP4 base when you don't need transparency); and anchors behind geometry still counting as "visible" without a raycast check.

[t28]

<!-- golden:questions -->
## Think on it

AI now generates images, video, music, voice and 3D. This conversation maps who leads each layer, what it costs, who earns, and three ways to make short videos.

- If generating clips keeps getting cheaper, where does the value in creative work go? [t1–t4]
- Why do rerolls drive the cost of AI video more than the price per second? [t2, t4]
- Why record the audio first, before making any visuals? [t5–t18]
- Why does an aggregator like Higgsfield earn more than a model maker like Runway? [t8–t18]
- Why does a reusable Blender kit give the consistency that generated video lacks? [t19–t22]
- When should you pick generated video, Blender or Remotion? [t23–t24]
- How can Blender render the scene and Remotion add labels, kept in sync by one spec? [t27–t28]
