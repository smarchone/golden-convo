---
schema: 1
id: 2026-11-27-skill-app-on-claude-artifacts-distilled
title: Hosting a skill-based conversation app on Claude artifacts
kind: blog
topic: Agent Runtime
derived_from: convo/2026-11/2026-11-27-skill-app-on-claude-artifacts-distilled.md
captured: "2026-12-04T07:09:22Z"
source_sha256: 2e2fb1023683fa9804c2dac59b1eb7f453e53501f2a7480b3b949d4ea37a6014
---

# On artifacts the page is the server and nothing it sends is secret; the viewer pays and outsiders can't write

**Questions**
- Can a skill-based conversation app run as a Claude artifact?
- What should a proof of concept answer?
- How large can a conversation get?
- Can a bundle step package only what the artifact needs?

**Pitch:** A skill-driven chat app runs as a Claude artifact if the page builds the prompt and calls Claude itself; the price is that hidden skill content is visible, each call bills the viewer, and viewers outside the org can't write the db.

**Context:** Claude artifacts can now be installed as desktop apps. This conversation tries rebuilding a skill-based conversation app as an artifact, and learns what that platform allows.

## Exec summary
- **CEO:** Running on artifacts removes the API bill (the viewer pays) but breaks the existing app's hidden-content rule, so it ships as a separate PoC, not an integration.
- **PM:** The PoC must answer whether outside viewers can play, whether it feels live, and whether the skill behaves the same as a user turn.
- **Architect:** One allowlisted `dist/index.html` with the pure run-logic module inlined; skill in `db` (synced by Claude, never by script), conversation in browser storage, the whole history resent per `sample` call under 256 KiB.

## Concepts
- **`sample`:** the artifact's Claude call: bills the viewer, needs no API key, memoryless, no system-prompt field; replies can come back `truncated: true`.
- **Answer caching:** identical inputs within 5 minutes replay the stored answer unless `cache: false`.
- **db rules:** access levels per path; here root `read: view, write: owner`.
- **Bundle allowlist:** the build includes only named modules (run logic, markdown renderer, sanitizer) and fails on anything else.
- **Diff-first sync:** Claude writes the skill to db only where it differs from local files.

## Explain it to a senior engineer
The page is a thick client acting as its own server: it holds the skill text (read from db), the transcript (in
browser storage) and assembles a full prompt each turn, since `sample` keeps no state. Anything the page sends is
readable in devtools, so secrecy is impossible by construction. The 256 KiB per-call cap bounds total conversation
size (~15 KB for a long run here), so add a per-message cap and a bytes check before each call. Writes to db are
Claude-only, which splits the deploy path: code is build-then-publish, content is "ask Claude to sync". Failure
modes: blocked `confirm()`/`alert()`, browser storage that throws, and caching that silently replays answers.

## Aha
- On an artifact the page is the server, and nothing it sends is secret: hidden skill content is readable in devtools even from the db, because the page must read it to send it.
- No script can write an artifact's db, only Claude can: code changes go build then publish; skill changes go "ask Claude to sync".
- For a proof of concept, build a separate artifact variant instead of integrating, so the existing app's rules (hidden content, operator billing) stay untouched; if it fails, delete one folder.

## Learnings
- Artifact `sample` bills the viewer, not the owner, with no API key; it is memoryless with no system-prompt field, so the skill rides the first user turn and the whole conversation resends every turn.
- Outside viewers can never write an artifact's db; inviting them as editors lets them edit the artifact.
- The artifact limit is 256 KiB per call for the whole conversation; a long run used ~15 KB.
- Bundle an artifact into one self-contained `dist/index.html`, built from an allowlist of files.
- Turn off artifact answer caching (`cache: false`) or identical inputs within 5 minutes replay.
- Artifact build lessons: `confirm()`/`alert()` do nothing in the frame; browser storage can throw; db rules `read: view, write: owner`; sync is diff-first; republish by rebuilding.
- A history format that already rebuilds the chat from a stored transcript carries over to `sample` unchanged, and the streaming callback returns the whole reply so far, so output-marker logic still works.
- Desktop install for an artifact is just a declaration: `desktop: {}` plus an install button.
