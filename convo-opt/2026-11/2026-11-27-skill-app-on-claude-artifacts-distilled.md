---
schema: 1
id: 2026-11-27-skill-app-on-claude-artifacts-distilled
title: Hosting a skill-based conversation app on Claude artifacts
kind: distilled
derived_from: convo/2026-11/2026-11-27-skill-app-on-claude-artifacts-distilled.md
captured: "2026-12-04T07:09:22Z"
model: claude-opus-5-5
source_sha256: 2e2fb1023683fa9804c2dac59b1eb7f453e53501f2a7480b3b949d4ea37a6014
---

### 1 · **user:**

Artifacts can now be installed on desktop as standalone apps. I want to deploy my skill-based conversation app as a Claude artifact. The skill goes in the db, case state and conversations in browser storage, and the artifact page handles the conversation log along with the system prompt for making the Claude calls. WDYT?

[t2]

### 2 · **assistant:**

It works, with one rule broken: **the page is the server, and nothing it sends is secret.**

- The page calls Claude through `sample`, which **bills the viewer**, not you, with no API key.
- `sample` is memoryless and has no system-prompt field, so the page sends the skill on the first user turn and resends the whole conversation every turn. A history format that already rebuilds the chat from a stored transcript carries over unchanged.
- The streaming callback returns the whole reply so far, so logic that reads the model's own output markers still works.
- Desktop install is just a declaration: `desktop: {}` plus an install button.

The blocker: hidden content can't stay hidden. Whatever the page sends, the viewer can read in devtools, and moving it to the db doesn't help, because the page must read it to send it.

[t1, t3]

### 3 · **user:**

Instead of integrating with the existing app, let's create a Claude artifact variant as a PoC. WDYT?

Keep the skill and its content in the db. Store a thumbs up or down per run per user in the db, and if Google Analytics works in artifacts, drop that. Claude Sonnet is the only model. What exactly should the PoC answer?

[t4, t6]

### 4 · **assistant:**

Better call. The conflicting rules (hidden content server-side, operator billing, cookie sessions) are scoped to the existing app, so a PoC in its own folder changes none of them. It still shares the run-logic module, which has no imports and runs in the browser unchanged, so inline it at build time rather than fork it. If it fails, you delete one folder.

What the PoC should answer:
1. **Can outside viewers play and vote?** This can sink it. People outside the artifact's organization can never write its db, so their votes can't be saved, and inviting them as editors lets them edit the artifact. They read the db only when signed in through a public link or invite. Only released models answer for them. Test from a second, personal account.
2. **Does it feel live?** Expect a consent dialog on the first call. Turn off answer caching (`cache: false`), or an identical input within 5 minutes replays the stored answer.
3. **Does the skill behave the same** arriving as a user turn instead of a system prompt?
4. **Can Google Analytics run?** Probably not: the sandbox loads scripts only from a few CDNs and blocks fetch to other hosts.
5. **Does browser storage persist in the installed desktop app,** and is it shared with a browser tab?
6. **Is the db sync painless** without a republish?

[t5, t7]

### 5 · **user:**

Remove saving feedback for now, and no GA. What's the limit on turn message size?

Can we have a bundle step that packages for artifact upload, so imports from the existing app are protected and we don't package the whole app? Correct me if I'm wrong.

[t8, t10]

### 6 · **assistant:**

The limit is **256 KiB per call for the whole conversation**, instructions included, because every turn resends everything. This app uses about 15 KB for a long finished run, roughly 6% of the cap. Replies have no fixed cap but can come back `truncated: true`. Replace the old operator-bill caps with about 2,000 characters per typed message and a total-bytes check before each call.

The bundle shape is right: one self-contained `dist/index.html`, built from an allowlist (the pure run-logic module plus a markdown renderer and sanitizer); anything else fails the build. One correction: the skill isn't in the bundle. **No script can write an artifact's db; only Claude can.** So code changes go build then publish, and skill changes go "ask Claude to sync", with no republish.

[t9, t11]

### 7 · **user:**

Build it.

[t12]

### 8 · **assistant:**

Built, published and synced. What the build taught:
- **`confirm()` and `alert()` do nothing in the artifact frame**, so confirmations are an in-page dialog.
- **Browser storage can throw or come back empty**, so every access has try/catch and an in-memory fallback.
- **No bundler needed:** the shared module has no imports, so the build strips `export` and inlines it, and fails if it ever gains an import.
- **db rules:** root `read: view, write: owner`, verified by reading at `view` and being refused a write at `interact`.
- **Sync is diff-first:** when the db already matched the local files, nothing was written.
- **Republish by rebuilding**, never by patching `dist` in place.
- **Open:** the UI files are a copy, because the allowlist excludes the stylesheet, so UI fixes in the existing app won't reach the PoC.

[t13]

<!-- golden:questions -->
## Think on it

Claude artifacts can now be installed as desktop apps. This conversation tries rebuilding a skill-based conversation app as an artifact, and learns what that platform allows.

- If the web page sends the prompt to Claude, why can't the skill stay secret? [t1–t3]
- Why does each Claude call bill the person viewing, not the app's owner? [t1–t3]
- Why build a separate proof of concept instead of porting the whole app? [t4–t7]
- Why can't people outside your organization save votes in an artifact? [t5, t7]
- Why does resending the whole chat every turn run into a 256 KB limit? [t8–t11]
- If no script can write the artifact's database, how do skill updates get in? [t9, t11]
- What broke when browser pop-ups and storage didn't behave as usual? [t12–t13]
