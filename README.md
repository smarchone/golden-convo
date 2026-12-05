# golden-convo

Landing zone for golden sessions: conversations with agents worth keeping. Captured with [`/golden`](https://github.com/smarchone/skills/tree/main/productivity/golden).

```
convo/<YYYY-MM>/
  <YYYY-MM-DD>-<slug>.md     frontmatter (why, provenance, labels) + full text of every turn
convo-opt/<YYYY-MM>/
  <YYYY-MM-DD>-<slug>.md     the same conversation distilled for reading: fewer, tighter turns (optional)
index.json                   whitelist: the session paths the site publishes
index.html                   the site: renders the .md files in the browser
tools/build-posts.mjs        writes posts.json (each listed session's frontmatter) at deploy time
tools/serve.mjs              local preview: static files plus posts.json built per request
.github/workflows/pages.yml  builds posts.json and deploys to GitHub Pages on every push to main
```

Raw transcripts stay local; `source_path` points at them best-effort.

The sessions live only under `convo/`, so a second brain or notes vault can symlink that one folder (`ln -s <clone>/convo <vault>/golden`) without pulling in the site or tooling.

## Site

The index renders from `posts.json`, one small file with each listed session's title, why, date, golden turns and tags. A session's `.md` is fetched only when it is opened, then rendered with marked. `posts.json` is built by the pages workflow and never committed; pull requests run the same build, so a listed path that is missing or has broken frontmatter fails the check. A post has one control, **Short | Full | Slide**: Short is the distilled conversation (offered only when one exists, and the default from the index), Full is every turn of the transcript with golden turns marked, and Slide steps through the full transcript one exchange per screen.

Preview locally with `npm install` once, then `npm run dev`, and open `http://localhost:8000`. It builds `posts.json` on every request, so the preview loads like the deployed site and picks up edits on reload. A plain `python3 -m http.server` also works, but without `posts.json` the page falls back to fetching every listed `.md` up front. The index shows only the sessions listed in `index.json`, so listing one means adding its path there. A session left out stays off the index but is still built into `posts.json` as `unlisted`, so its direct link (`#<id>`) opens; anyone with the link can read it, and the file is public in the repo either way.

Agents can read a post as plain markdown at `<id>.md`, the browser link without the `#` and with `.md` added (for example `https://smarchone.github.io/golden-convo/2026-10-15-storyboard-as-a-new-medium-abstract-stories-dire.md`): the turns only, without frontmatter, built at deploy time for every session, listed or not. A server never sees what follows a `#`, so the browser link can't return markdown itself.

## Distilled conversations

A session can have a distilled version beside it at `convo-opt/<YYYY-MM>/<id>.md`. It is the same conversation in fewer, tighter turns, written for a person who wasn't there and derived from the transcript. The user's words stay verbatim (cut with `…`); replies are condensed; every turn ends with the transcript turns it came from (`[t4]`, `[t4–t7]`). `/golden` writes it from the extracted transcript, and its `--verify-opt` check enforces those rules, then stamps the transcript's sha256 (`source_sha256`) so a stale one can be spotted. `derived_from` names the transcript.

The transcript stays the source of truth, and every existing link still opens it: `#<id>`, `#<id>-t4` and `<id>.md` are unchanged. The distilled version adds links of its own: `#<id>/opt` opens Short (index titles link there when it exists), `#<id>-d4` is its turn 4, each `t4` chip opens that transcript turn, and its "Derived from" line opens Full. The page points agents only at the transcript's `<id>.md`; the build also writes the short version as `<id>.opt.md`, unlinked. It doesn't list a session: listing still follows `index.json`, and a distilled file with no transcript of the same id is ignored. Sessions without one show Full and Slide only.

A distilled file can end with its questions: after a `<!-- golden:questions -->` marker (hidden in markdown viewers), a `## Think on it` heading and one `- <question>? [t4]` per line. They are the conversation as questions, in the order it went and with no answers, so a reader can think them through before reading and still get what it was about. The section opens with at most two sentences of context, and the questions (8 at most) flow causally, each following from the one before. The site splits on the marker: the questions never show as part of the last turn; they open Short, inside its summary card, as plain bullets without the turn references, so a reader gets the gist and thinks before reading.

`.nojekyll` stops GitHub Pages from converting the `.md` files to HTML.
