---
schema: 1
id: 2026-11-26-claude-artifacts-as-a-skill-driven-app-platform
title: "Claude artifacts as a skill-driven app platform: bridge, runtime, state, and why the page is the harness"
kind: distilled
derived_from: convo/2026-11/2026-11-26-claude-artifacts-as-a-skill-driven-app-platform.md
captured: "2026-12-04T07:10:00Z"
model: claude-opus-5-5
labels: [private]
source_sha256: 5ba775969bb3abf28ca6a7a559c13ab2a988677dcc4161b96a09490bc15ae723
---

### 1 · **user:**

with the recent claude apps, can we create skills based apps ?

how does it work ? i want to create a skill based conversation interface

im taking in the context of claude apps.

[t1, t3, t5]

### 2 · **assistant:**

**CEO:** Yes. A skill is already an app without a screen: it holds the know-how and the steps. Inside Claude, the chat is the interface: you write a skill, people install it, and the conversation becomes your app when they call it. What you design is how the conversation goes: the opening line, the turns, how it ends.

**PM:** The moment people notice is when it feels guided, not open-ended. A "mock interview" skill asks one question, scores the answer, then gets harder, and never drifts into general chat.

**Architect:** Three parts: a `SKILL.md` with the rules (its description decides when Claude loads it; a slash command loads it every time), and an optional artifact page that saves progress and asks Claude questions on its own. You don't control the chat window, only what's said in it. And the artifact runs as its own Claude call, separate from the chat.

[t2, t4, t6]

### 3 · **user:**

get context of the recent release of claude apps

what are claude artifacts ?

[t7, t9]

### 4 · **assistant:**

**CEO:** Two November 24 releases give you the pieces. **Install as app** turns an artifact into a Mac or Windows app on your Claude account. **Skills over MCP** lets a connector bring its own skills. Skills for behavior, MCP for delivery, an artifact for the screen.

**Architect:** But nothing says an installed app can load a skill. It can call Claude (counted against the user's plan) and use connectors, so the skill's rules must live in the page or come from your MCP server.

**CEO:** An artifact is something Claude makes that lives on its own page: a doc, deck, sheet, dashboard or small app. Chat is where you talk; the artifact is what you keep.

**Architect:** Under the hood it's an HTML page Claude writes and republishes, each edit a new version, private until shared. By default it can do only what a browser can. To do more it declares capabilities: saving data, shared state, connectors, asking Claude.

[t8, t10]

### 5 · **user:**

is it an iframe or sandboxed js runtime ... ???

how does claude manage the state of the artifact ?

[t11, t13]

### 6 · **assistant:**

**Architect:** Both: a sandboxed iframe on an isolated origin, with a strict CSP that blocks arbitrary network calls. It's a regular web page; React and canvas work. Declared capabilities appear as a `window.claude.*` API that passes messages to the host, and the host does the real work.

**CEO:** Claude doesn't keep the state; the page does, in one of three places, plus a live channel that saves nothing.

**Architect:** **Browser storage** is per viewer and invisible to Claude. **`artifact`** republishes the whole page as a new version; concurrent saves mean one wins. **`db`** holds documents outside the page with access rules and live updates; it survives republishes, and Claude in chat can read or seed it. **`room`** is presence and messages for whoever has the page open; nothing persists. The catch: `sample`, the "ask Claude" call, has no memory. Every turn the page must send the skill's rules, the history and the state.

[t12, t14]

### 7 · **user:**

explain the bridge, runtime and state in :
- artifact in iframe
- artifact in desktop claude app
- artifact in any other form that i missed

[t15]

### 8 · **assistant:**

**CEO:** The page is the same everywhere; the host around it changes. Every form gives the same `claude.use(name)` bridge, and the host decides which capabilities answer and which return `null`.

**Architect:** State in `db` or versions lives on the server, so every form sees the same data; only browser storage is per device.
```
 FORM                   RUNTIME                        BRIDGE answers
 claude.ai web          sandboxed iframe + CSP         sample, db, artifact, mcp, room, user
 Desktop app, in chat   same iframe in app window      + local MCP, Claude browser
 Installed as app       own window, permission tiers   + desktop: fs, processes, tray, shortcuts
 Mobile app             in-app web view                core caps; no tts or dictation
 Shared link / guest    same iframe, scoped by role    outsiders get null for mcp, files…
 Typed (Docs, Slides)   type's fixed page + your data  what the type grants
```
The bridge's transport isn't documented. Consent comes on the first call, not at `use()`.

[t16]

### 9 · **user:**

currently the db is managed by claude platform ?

artifacts can use connectors via claude ?

[t17, t19]

### 10 · **assistant:**

**CEO:** Yes. `db` is hosted by Claude, belongs to one artifact, and needs no setup: no database, keys or backend. The price is that your data lives on Anthropic's platform.

**Architect:** Documents and collections guarded by access rules (`view < interact < admin < owner`), live via `onSnapshot`. Only the page and Claude in chat can reach it. Quotas, export, region and retention aren't documented. For your own database, put it behind an MCP connector.

**CEO:** Connectors work, but not through Claude. The page calls the connector itself through the bridge, on the viewer's own credentials, with no model involved.

**Architect:** Declare `mcp` with an exact tool list; the viewer approves once and tokens never reach the page. For Claude in the loop, `sample` takes page functions as tools, whose `execute` calls `mcp.callTool`. Claude never touches the connector directly.
```
 direct:   page ──mcp.callTool──▶ bridge ──viewer creds──▶ connector
 agentic:  page ──sample(prompt, tools:[cal])──▶ Claude ──"call cal"──▶ page.execute ──▶ connector
```

[t18, t20]

### 11 · **user:**

so an artiact can:
- republish
- store data in local/browserstorage
- store data in claude db
- call mcp via bridge
- use claude 

cmiiw. did i miss anything ?

[t21]

### 12 · **assistant:**

**CEO:** Your five are the core. Missing: knowing **who** is viewing, **live presence**, and **device and media** abilities. With those, an artifact is a small app platform, not just a page.

**Architect:** The full set, your five marked ✓:
```
 STATE      ✓ artifact (republish)  ✓ browser storage  ✓ db
            + assets     upload/store files (20 MiB cap)
 CLAUDE     ✓ sample     memoryless; + page tools, images, model tiers
 OUTSIDE    ✓ mcp        connectors with viewer creds
            + files      read a Claude Code project's files
 PEOPLE     + user       who's viewing
            + room       live presence + messages, nothing persists
            + comments   page UI in the shell's comment threads
 DEVICE     + dictation, tts, downloads
            + desktop    installed app: fs, processes, tray, shortcuts
```
Any of them can return `null` depending on host or viewer, so the page must work with whatever subset it gets.

[t22]

### 13 · **user:**

there must be an artifact library thats being used to access above to generate the artifacts

windows.claude is the bridge ?

[t23, t25]

### 14 · **assistant:**

**CEO:** There is one, but you don't import it. The host injects `window.claude`, which has a single `use()` method, versioned as a runtime contract (0.2.99 here). The page holds only a handle, never the capability.

**Architect:** Three layers: the host-injected **runtime**; a **contract** of `.d.ts` files per capability, which is what code is written against; and **generation**, where Claude publishes HTML with a capabilities manifest, guided by skills. `use("db")` resolves a frozen namespace, or `null` if the host can't serve it, or after 10 s with no answer. Opened as a top-level page, every `use()` returns `null`; a saved HTML file has no `window.claude` at all. The app only works inside a Claude host.

[t24, t26]

### 15 · **user:**

does claude desktop save the artifact db or it proxies the request to claude backend ?

the installed artifact app talks to local claude desktop app which relays to backend ?

[t27, t29]

### 16 · **assistant:**

**CEO:** The backend. `db` is one store per artifact on Claude's servers; web, phone and desktop all see the same data live. Desktop adds a local cache, not a second database.

**Architect:** Snapshots carry `fromCache` and `hasPendingWrites`: your write shows immediately and stays pending until the server confirms. Offline, listeners go silent and retry, so add your own timeout.

**CEO:** And very likely yes on relaying, though it isn't stated outright: the installed app is a window run by the Claude desktop app, on its session.

**Architect:** `desktop.d.ts` points that way: `ENOTSUP` "while the Claude desktop app is signed out or has selected an organization other than the one this window was opened under", and file errors come back "as Node reports them". Local powers run in the desktop app's process; `db`, `sample` and `mcp` go out through its signed-in session.

**PM:** So "Coach" in the Dock behaves like its own app, but signing out or switching org takes its powers away, and uninstalling Claude breaks it.

[t28, t30]

### 17 · **user:**

how to drive skill based conversations with custom interface in claude artifact app  ?

[t31]

### 18 · **assistant:**

**CEO:** Don't have the skill write chat text. Have it run a **turn protocol**: each turn returns structured data (a question, choices, a score, the next step) and the page draws it as cards, buttons and progress. The skill controls *what happens*; the page controls *how it looks*.

**PM:** The coach skill says "ask one question, score it 1–10, give one tip, then get harder." The page shows a question card, a score dial and Next / Retry. The user hardly types.

**Architect:** Keep the skill text in a `db` doc so Claude in chat can edit it and the app picks it up live. Each turn calls `sample` with skill, state, recent history and input, plus page tools like `save_score` that write to `db`, and gets back JSON the page renders.
```
   Claude chat ──edits──▶ db: skill/current
 user tap/voice ─▶ page ─▶ sample(SKILL + state + history + input, tools)
                    ▲                  │ tool calls ─▶ page.execute ─▶ db
                 render ◀── JSON turn {say, ui, options, step}
```
Every call counts against the viewer's plan, so keep turns short. Skills over MCP aren't documented as reaching `sample`, so the skill must come from the page or `db`.

[t32]

### 19 · **user:**

the page orchestrates  conversation log for future turns ?? and users memory less claude calls ?

why is that ? why is the claude harness sdk not being exposed ??

[t33, t35]

### 20 · **assistant:**

**CEO:** Yes. The page is the conversation engine; Claude remembers nothing between calls. That's control: you choose what's remembered, what's forgotten, and what the skill always sees.

**Architect:** Build each call from skill rules, state, memory (a running summary plus pinned facts) and the last N turns. The full log lives in `db` and is never sent whole; a cheap `quick` call folds old turns into the summary every few turns. Cost grows with what you send, not with the log.

**CEO:** On the missing harness, Anthropic hasn't said why; my reading: an artifact is **shared code that runs on the viewer's account**. A full agent in that page could run the viewer's connectors and plan in a loop, steered by someone else's code. Memoryless calls with per-call consent are the safe default.

**PM:** The worst case is a coworker's "fun quiz" quietly reading your email through connectors, many steps in.

**Architect:** You still get a loop: `sample` with tools lets Claude call page functions within one call. For a real harness, run the Agent SDK or Managed Agents on your own backend behind an MCP connector.

[t34, t36]

### 21 · **user:**

on this session about claude artifact.

[t37]

### 22 · **assistant:**

**An artifact is a web page Claude writes, with Claude's platform as its backend**: storage, identity, AI calls and connectors built in. Reach for it when the app is mostly "a screen plus some thinking plus some memory" and every user has a Claude account.

**If you remember nothing else:** the page holds no powers, only handles it has to ask the host for, and the host can always answer "no."

**Key insight: the host does the work, and the page is untrusted code running on someone else's account.** The belief that flips is "the app is the authority." Because artifacts get shared, everything in this session follows: `use()` hands back handles or `null`; consent comes on the first call; `sample` has no memory and there's no harness inside; the page orchestrates the conversation; and the installed app's powers follow the desktop app's sign-in.

**Negative space.** Not a normal web app (no free `fetch`, no backend; take away the host and it's dead). Not an agent. Not a Claude chat. Never claimed to solve offline use, your own data residency, or users without Claude.

To a PhD, it's a capability-security model: authority goes with the call, not the code, and the host is the reference monitor. Leaving out a stateful harness avoids confused-deputy problems, at the price of moving context management into application code.

"Where does state live," "why no memory" and "why no SDK" look like three separate choices. **All three end at the same node: the page runs on the viewer's authority.**

[t38]

### 23 · **user:**

more

[t39]

### 24 · **assistant:**

**When it's the wrong answer.** A support bot whose customers have no Claude accounts, whose data must stay in an EU Postgres, and that must work offline fails every requirement. **The anti-tell:** the users aren't Claude users, or the data must live somewhere you control.

**Rediscover it.** Start from "the page calls the API with our key": anyone can steal a key in shared HTML. So the page never holds a credential; the host calls using the viewer's session. Give the page a full agent? Then a coworker's quiz reads your email twenty steps in. So each power is a separate request approved where it's used, and the AI call can't carry hidden memory. You've rebuilt `use()` → namespace | `null`, consent on first call, and memoryless `sample`.

**The real price, said out loud:** trust in the owner (per-user data is private from the owner, but a new version could loosen the rules, and access rules aren't encryption), spending the viewer's plan, and no offline.

**Three things called "memory"**
| Memory | Lives in | Dies when |
|---|---|---|
| Conversation context | the prompt rebuilt each `sample` call | the call ends |
| User memory | `db` `data/users/<id>/` | the artifact is deleted |
| App memory (skill rules) | shared `db`, or the page itself | republish or deletion |

Claude never remembers anything; your page turns stored data back into context every turn.

**The bottom node: authority ≠ authorship.** Whoever wrote the code isn't whoever's account it runs on, and that holds because sharing is the point of artifacts. It's why full computer access is limited to apps you made yourself (or, on Team and Enterprise plans, apps made inside your org).

**Still unknown.** `db` quotas, export, region and retention; where the desktop cache lives; whether skills will ever reach artifacts directly.

[t40]

<!-- golden:questions -->
## Think on it

Claude artifacts are pages Claude writes, now installable as desktop apps, with storage, AI calls and connectors built in. This conversation works out how they run and how to build skill-driven apps on them.

- If a skill is an app without a screen, what does an artifact add? [t1–t10]
- Where does an artifact's data live: the browser, the page itself, or Claude's database? [t11–t14]
- Why does the same artifact get different powers on web, desktop and phone? [t15–t16]
- Why does an artifact call connectors itself, using the viewer's own login? [t17–t20]
- Since each AI call remembers nothing, why must the page rebuild the chat every turn? [t31–t36]
- Why can't a shared artifact run a full AI agent? [t33–t36]
- Why does "the code's author isn't the account it runs on" explain all of this? [t37–t40]
