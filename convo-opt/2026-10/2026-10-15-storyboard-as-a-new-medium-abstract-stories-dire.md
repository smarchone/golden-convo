---
schema: 1
id: 2026-10-15-storyboard-as-a-new-medium-abstract-stories-dire
title: "Storyboard as a new medium: abstract stories, director mods as personalities"
kind: distilled
derived_from: convo/2026-10/2026-10-15-storyboard-as-a-new-medium-abstract-stories-dire.md
captured: "2026-12-04T07:09:22Z"
model: claude-opus-5-5
labels: [private]
source_sha256: 44157868f25d00a929bc145c61a326e7430a270071de5eb0dbce1cbdd1108527
---

### 1 · **user:**

lets discuss a product that im interest to build. storyboard. there is a core engine with director mod, that creates a storyboard as if it were a director. the core renders the storyboard. core: how to render a story mod : what story to tell wdyt ?

[t1]

### 2 · **assistant:**

**CEO:** The product is the separation, not the storyboard. One engine, many directors: a Wes Anderson mod and a Michael Bay mod turn the same script into two films. Directors become the content.

**PM:** Who presses "go": a writer, a YouTuber needing pre-viz, or a fan who wants "Tarantino directs Pride & Prejudice"? Each is a different product.

**Architect:** It hinges on the contract between mod and core, a shot language. Too thin and every director looks the same; too rich and the core can't render it. And the same character must look the same in every panel, or you have a mood board.

[t2]

### 3 · **user:**

im thinking of rendering abstract storyboard, not a concrete one. story telling with reaskistic concrete details removes imagination.

… this tool is intended to help people share their stories in interesting ways with low cognitive effort. value is to have fun sharing stories or narrate stories that people love and to inspire them.

eg: stickman storyboard can be simplest version.

both, but start with stories people love. applications: content generation - for entertainment, culture, social activism, criticism, journalism, etc.. hope : this will be a new and  interesting form of expression.

it would be helpfull if the core draws the story deterministically (saves tokens). but not a hard constraint. if llm agent draws, its more flexible (upside).

[t3, t5]

### 4 · **assistant:**

**CEO:** Closer to xkcd than Pixar. Abstraction is the feature: the viewer fills in the faces, so the story becomes *their* memory. The director is now the friend who always tells the story better than you, and mods are storytelling personalities: the dramatic one, the deadpan one, the bedtime-story one. "A new form of expression" means you're building a **medium**, and a medium is defined by its constraint, like "any story in 6 stickman panels".

**PM:** Starting with stories people love removes the blank page: "the Odyssey, deadpan" is easy to type. But expression needs a point of view, so where does the user's voice go in? And abstraction is a superpower for activism and journalism: you can show a raid or a war without gore or faces.

**Architect:** Stickmen remove the consistency problem and move the hard part to **beat selection**: which few moments of a ramble become panels, and what's left out. The gaps are where imagination happens. Go hybrid on rendering:

```
  story + angle ──▶ [ DIRECTOR / LLM ] ──▶ scene grammar ───────▶ [ CORE ] ──▶ panels
                                           pose, prop, arrow,     deterministic,
                                           caption, emphasis      fast, free
                                                │
                                   unknown prop? ──▶ LLM draws glyph ──▶ vocabulary cache
                                                                         (grows with use)
```

A story becomes data, so "same story, different director" re-renders instantly and nearly free.

[t4, t6]

### 5 · **user:**

so, i create a platform/tool, users create culture

[t7]

### 6 · **assistant:**

**CEO:** Yes: you build the instrument, users make the music. But culture starts on someone else's platform. The first strips live on X, TikTok and group chats; yours is where they point back to.

**PM:** Every culture-making medium had a **remix verb**. Here it falls out of the design: *same story, new director* and *same director, new story*.

**Architect:** Three layers, each openable separately:

```
  LANGUAGE   glyphs, poses, props        ← grows from use (the cache)
  DIRECTORS  storytelling personalities  ← you seed them... then users?
  STORIES    what people post            ← users, from day one
```

**CEO:** If users can make directors, *a way of telling* becomes something people follow, like a fandom around a voice.

[t8]

### 7 · **user:**

is anyone doing this already ?

[t9]

### 8 · **assistant:**

Partly. The pieces exist, but nobody I found combines them (three quick searches, vendors' own pages):

| Group | Examples | Difference |
|---|---|---|
| Film storyboards | Storyboarder.ai, Drawstory, Adobe Firefly Boards | Script-first, aiming for realism |
| Text-to-comic | LlamaGen, Pollo, Fotor, Komiko | Visual style dropdown, no storytelling personality or remix |
| Stick-figure tools | Stickify Tales, LlamaGen's generator | Closest in look; small prompt-to-panel tools |
| Comics with a feed | Commix | Closest in shape: AI cartoon feed with "persona packs". Look here first. |

Unclaimed: the **director as the product** (a personality choosing beats, not a visual style), **abstraction as the point** rather than a cheap style, a **grammar with a deterministic renderer** so stories are data, and a **format with a built-in remix verb**.

The risk: in a demo the gap is easy to miss. You only stand out if two directors are obviously different within one strip.

[t10]

### 9 · **user:**

may be we can pitch as a study for filmmakers. how would quntin make this story or quntin vs wes on same story

launch demo, not the category. thats why we have mods. people can add mods of who ever they want. mod is just a skill i guess which can be generated

[t11, t13]

### 10 · **assistant:**

**CEO:** "Quentin vs Wes" is a great hook and a weak market. Use it as the trailer for the medium. If stickmen make both directors recognizable, you've proved directors live in decisions, not pixels.

**Architect:** A director's signature lives mostly in structure, which stickmen show perfectly well:

```
             TARANTINO                         WES ANDERSON
  order:     ch.3 → ch.1 → ch.2 (out of order)  in order, with title cards
  framing:   low trunk shot, close-ups          dead-center, symmetric, flat
  beats:     long talk → sudden violence        tidy, deadpan, small heartbreak
  gaps:      skips the event, shows the fallout  narrator tells you what's missing
```

Using real names in marketing is a right-of-publicity problem; plan for "in the style of…".

**PM:** The share format is a side-by-side split people argue about. If a mod is a generated skill, creating one must be as easy as telling a story: "make a director who tells everything like a nature documentary". The risk is that generated mods all drift to the same polished LLM voice.

**CEO:** Mods are to this medium what fonts are to type. "Quentin vs Wes" gets people in; "make a director out of your grandma" makes them stay, and activists, critics and teachers build the voices you'd never predict.

**Architect:** A mod is a skill whose output is the scene grammar, its only contract with the core. That gives a built-in quality check: render a standard set of stories through each new mod and score how far it lands from the others. Distinctiveness is the score, not polish.

[t12, t14]

<!-- golden:questions -->
## Think on it

The idea: a storyboard engine where swappable "director" mods decide how to tell a story, drawn as simple stick figures. This conversation shapes it into a new way to share stories.

- If one script can be told by many directors, why is the director the product? [t1–t2]
- Why could stick figures leave more room for imagination than realistic art? [t3–t6]
- With stick figures, why does choosing which moments to show become the hard part? [t4, t6]
- Why do "same story, new director" and "same director, new story" make stories remixable? [t7–t8]
- Text-to-comic tools already exist: what is still unclaimed? [t9–t10]
- How can stick figures still show Tarantino's style versus Wes Anderson's? [t11–t14]
- How do you stop AI-generated director mods from all sounding the same? [t12, t14]
