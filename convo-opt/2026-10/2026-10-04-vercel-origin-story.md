---
schema: 1
id: 2026-10-04-vercel-origin-story
title: "Vercel origin story: from ZEIT now to the AI cloud"
kind: distilled
derived_from: convo/2026-10/2026-10-04-vercel-origin-story.md
captured: "2026-12-04T07:10:00Z"
model: claude-opus-5-5
source_sha256: e6e1e99f11eaf404931520552c4932b28b0963330e8ca69ca1365893dea6c074
---

### 1 · **user:**

vercel

[t1]

### 2 · **assistant:**

**Vercel: a frontend cloud.** git push → global preview URL → production. Founded 2015 as ZEIT by Guillermo Rauch, Tony Kovanen and Naoyuki Kanezawa.

**The insight: the framework should decide the infrastructure.** Vercel owns Next.js, so it can read your routes and rendering modes and turn them into CDN, functions and cache rules automatically. Next.js is the funnel; hosting is the business.

**Before → after**
| Before | After |
|---|---|
| A frontend dev needed an ops person to get a URL running | `now` in any directory gave a live HTTPS URL in seconds |
| One shared staging server | Every commit gets its own permanent preview URL |
| Rollback meant redeploying and hoping | Deploys are immutable; rollback moves the domain alias back |
| Server-rendering React meant hand-built Express and webpack | Next.js: a file in `pages/` is server-rendered, no config |

**Catalyst.** Rauch (creator of Socket.IO) watched, at Automattic, how much of the web ran on PHP's "drop a file and it's live" model. JavaScript had the better UI model but no equivalent way to deploy. Heroku sold long-running dynos; AWS was full of chores; neither treated *the deploy itself* as the product. ZEIT launched the `now` CLI in 2016, then Next.js on Oct 25, 2016, whose launch post admits PHP "was actually more suited for the 'server rendering of HTML' job."

**Lineage.** Heroku nailed developer experience but stopped evolving. Meteor locked users into its data layer: own the conventions, not the data. Netlify shipped git deploys and previews first but had no flagship framework, so it competes on price. Timing: npm, React, Docker, Lambda and Let's Encrypt all landed 2013–16.

**Mental model: a compiler whose target is a CDN.** Framework code is the source. Each deploy is an immutable versioned build with a permanent URL; production is just an alias pointing at one. That gives instant rollback, previews for every commit and zero config. It doesn't give long-running processes or a first-party database, and usage pricing brings bill-shock risk.

**Key decisions**
| Chose | Over | Because |
|---|---|---|
| Immutable deploy URLs | Updating a server in place | Previews, rollback and caching come free |
| Serverless lambdas (Now 2.0, 2018) | Docker containers | Scale-to-zero fits frontends; angered some v1 users |
| Owning Next.js | Neutral hosting | Conventions decide infrastructure, and it's a free funnel |
| "Frontend cloud" rebrand (Apr 2020) | General PaaS | Sells to frontend teams |
| Reselling AWS, Neon, Upstash | Own data centers | Focus on developer experience, at the cost of margin dependence |

**Today.** Turborepo, the AI SDK and v0 (AI UI generator that deploys to Vercel) sit on top; competitors include Netlify, Cloudflare, Amplify, Render, Railway, Fly.io and self-hosted Next.js. $300M Series F (Sept 2025) at $9.3B, and a reported ~$340M revenue run-rate by March 2026.

[t2]

<!-- golden:questions -->
## Think on it

Vercel, started in 2015 as ZEIT, turns a git push into a live website. This conversation tells how it began and the choices that shaped it.

- Why was putting a JavaScript app online harder than dropping a PHP file on a server? [t2]
- Why let the Next.js framework decide which servers and caches to create? [t2]
- Why give every single deploy its own permanent URL? [t2]
- If production is just a pointer to one build, why is rollback instant? [t2]
- Netlify shipped git deploys first: why did owning Next.js matter more? [t2]
- What does Vercel give up: long-running servers, its own database, predictable bills? [t2]
