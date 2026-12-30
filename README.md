# golden-convo

Landing zone for golden sessions: conversations with agents worth keeping. Captured with [`/golden`](https://github.com/smarchone/skills/tree/main/productivity/golden).

```
convo/<YYYY-MM>/
  <YYYY-MM-DD>-<slug>.md     frontmatter (why, provenance, labels) + full text of every turn
convo-opt/<YYYY-MM>/
  <YYYY-MM-DD>-<slug>.md     the same conversation distilled for reading: fewer, tighter turns (optional)
blog/<YYYY-MM>/
  <YYYY-MM-DD>-<slug>.md     the same conversation as a blog post: what it found, by section (optional)
index.json                   whitelist: the session paths the site publishes
topics.json                  the topics a blog post can have; the index groups by them
index.html                   the site: renders the .md files in the browser
tools/build-posts.mjs        writes posts.json (each listed session's frontmatter) at deploy time
tools/serve.mjs              local preview: static files plus posts.json built per request
.github/workflows/pages.yml  builds posts.json and deploys to GitHub Pages on every push to main
```

Raw transcripts stay local; `source_path` points at them best-effort.

The sessions live only under `convo/`, so a second brain or notes vault can symlink that one folder (`ln -s <clone>/convo <vault>/golden`) without pulling in the site or tooling.

## Site

The index lists posts by month, then topic, under the title of what each one found; the topics beside it (above it on a narrow screen) filter it. On a wide screen a post opens in a pane beside the list (`#<id>/peek`); `✕` or Esc closes it, and **Transcript** opens the session page in Full (`#<id>`), which has every mode. On a narrow screen a post opens straight on its page. Blog, Full and Slide share one column width. The sun/moon button on the index and on each post page switches between light and dark; until a reader picks one, the site is light from 7:00 to 19:00 on their clock and dark otherwise. In light, a thin trail follows the mouse; dark, touch and reduced motion have none. The index renders from `posts.json`, one small file with each session's titles, topic, why, date, golden turns and tags. A session's `.md` is fetched only when it is opened, then rendered with marked. `posts.json` is built by the pages workflow and never committed; pull requests run the same build, so a listed path that is missing or has broken frontmatter fails the check. A post page has one control, **Blog | Full | Slide**: Blog is what the conversation found (offered only when a post exists, and what the pane shows), Full is every turn of the transcript with golden turns marked, and Slide steps through the full transcript one exchange per screen.

Preview locally with `npm install` once, then `npm run dev`, and open `http://localhost:8000`. It builds `posts.json` on every request, so the preview loads like the deployed site and picks up edits on reload. A plain `python3 -m http.server` also works, but without `posts.json` the page falls back to fetching every listed `.md` up front. The index shows only the sessions listed in `index.json`, so listing one means adding its path there. A session left out stays off the index but is still built into `posts.json` as `unlisted`, so its direct link (`#<id>`) opens; anyone with the link can read it, and the file is public in the repo either way.

Agents can read a post as plain markdown at `<id>.md`, the browser link without the `#` and with `.md` added (for example `https://smarchone.github.io/golden-convo/2026-10-15-storyboard-as-a-new-medium-abstract-stories-dire.md`): the turns only, without frontmatter, built at deploy time for every session, listed or not. A server never sees what follows a `#`, so the browser link can't return markdown itself.

## Blog posts

A session can have a blog post at `blog/<YYYY-MM>/<id>.md`, derived from the transcript and written for someone who wasn't there. It opens with a title that states the finding, at most five short questions the conversation answers, the pitch and a short context, with a caveat when the claims rest on estimates or memory. Then come the sections: Exec summary (CEO, PM, Architect), Concepts, Explain it to a senior engineer, Aha and Learnings. A post never refers to turns; Full is one click away.

`/golden` writes it, and its `--verify-blog` checks the shape (parts, order, limits, no turn references), then stamps the transcript's sha256 (`source_sha256`) so a stale one can be spotted. It doesn't check the facts.

Each post has one `topic:` in its frontmatter, from `topics.json`; the build fails on any other. `#<id>/blog` opens the post, and index titles link there when it exists. The transcript stays the source of truth: `#<id>`, `#<id>-t4` and `<id>.md` always open it. Older links to the distilled version (`#<id>/opt`, `#<id>-d4`) open the post, or Full when there is none. The build also writes the post as `<id>.blog.md`.

## Distilled conversations

A session can also have a distilled version at `convo-opt/<YYYY-MM>/<id>.md`: the same conversation in fewer, tighter turns. The site no longer shows it, but notes vaults can read the folder, and the build still writes it as `<id>.opt.md`. The user's words stay verbatim (cut with `…`); replies are condensed; every turn ends with the transcript turns it came from (`[t4]`, `[t4–t7]`). `/golden` writes it, and `--verify-opt` enforces those rules. `derived_from` names the transcript.

It ends with its questions: after a `<!-- golden:questions -->` marker (hidden in markdown viewers), a `## Think on it` heading, at most two sentences of context, then up to 8 `- <question>? [t4]` lines that follow causally from one another. The blog post uses the same context, but has its own shorter questions.

`.nojekyll` stops GitHub Pages from converting the `.md` files to HTML.
