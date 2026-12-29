// Builds posts.json: the frontmatter of every session, so the index renders from one small file and a session's .md
// is fetched only when it is opened. Sessions listed in index.json show on the index; every other session file is
// emitted with `unlisted: true`, so its #id link still opens while the index leaves it out.
// Fails on a listed path that is missing or has no frontmatter; an unlisted file with broken frontmatter is skipped.
// It also writes <id>.md next to the output (the same id as the #<id> link): each session's markdown without its frontmatter, a plain URL for agents.
// A session with a distilled version (convo-opt/<YYYY-MM>/<id>.md: the same conversation in fewer, tighter turns) gets
// opt: <path>, written as <id>.opt.md; the site doesn't show it. It never adds a session: one without a transcript is ignored.
// A session with a blog post (blog/<YYYY-MM>/<id>.md: what the conversation found, by section) gets blog: <path>, opened
// at #<id>/blog, and it is written as <id>.blog.md.
// Usage: node tools/build-posts.mjs [out]   (npm install first, for js-yaml). tools/serve.mjs reuses buildPosts().
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

const KEEP = ['title', 'why', 'captured', 'turns', 'golden_turns', 'labels', 'model', 'status', 'mode'];

function post(path) {
  const m = readFileSync(path, 'utf8').match(/^---\n([\s\S]*?)\n---/);
  if (!m) throw new Error(`${path}: no frontmatter`);
  const fm = yaml.load(m[1]) || {};
  if (!fm.title || !fm.captured) throw new Error(`${path}: frontmatter needs title and captured`);
  const meta = Object.fromEntries(KEEP.filter(k => fm[k] != null).map(k => [k, fm[k]]));
  const opt = optPath(path), blog = blogPath(path);
  return { path, id: fm.id || path.split('/').pop().replace(/\.md$/, ''), fm: meta, ...(existsSync(opt) && { opt }), ...(existsSync(blog) && { blog, ...blogMeta(blog) }) };
}

// Every convo/<YYYY-MM>/<file>.md in the repo.
const CONVO = 'convo';
// The distilled version that sits beside a session: convo/2026-12/x.md -> convo-opt/2026-12/x.md
export const optPath = path => path.replace(/^convo\//, 'convo-opt/');
// Its blog post: convo/2026-12/x.md -> blog/2026-12/x.md
export const blogPath = path => path.replace(/^convo\//, 'blog/');
const TOPICS = JSON.parse(readFileSync('topics.json', 'utf8'));
// What the index shows for a post: its title (what the conversation found) and its one topic, from topics.json.
function blogMeta(path) {
  const raw = readFileSync(path, 'utf8'), m = raw.match(/^---\n([\s\S]*?)\n---/), title = raw.match(/^# (.+)$/m);
  const topic = m && (yaml.load(m[1]) || {}).topic;
  if (!title) throw new Error(`${path}: no '# ' title`);
  if (!TOPICS.includes(topic)) throw new Error(`${path}: topic must be one of topics.json, found ${topic}`);
  return { blogTitle: title[1], topic };
}
function sessionFiles() {
  return readdirSync(CONVO, { withFileTypes: true })
    .filter(d => d.isDirectory() && /^\d{4}-\d{2}$/.test(d.name))
    .flatMap(d => readdirSync(join(CONVO, d.name)).filter(f => f.endsWith('.md')).map(f => `${CONVO}/${d.name}/${f}`));
}

// A session's markdown with the frontmatter removed: just the turns.
export function rawBody(path) {
  return readFileSync(path, 'utf8').replace(/^---\n[\s\S]*?\n---\n?/, '').trim() + '\n';
}

export function buildPosts() {
  const listed = JSON.parse(readFileSync('index.json', 'utf8'));
  const posts = listed.map(post);
  for (const path of sessionFiles()) {
    if (listed.includes(path)) continue;
    try { posts.push({ ...post(path), unlisted: true }); }
    catch (err) { console.warn(`skipped unlisted ${err.message}`); }
  }
  return posts;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = process.argv[2] || 'posts.json';
  const posts = buildPosts();
  const dir = dirname(out);
  mkdirSync(dir, { recursive: true });
  writeFileSync(out, JSON.stringify(posts) + '\n');
  for (const p of posts) {
    writeFileSync(join(dir, `${p.id}.md`), rawBody(p.path));
    if (p.opt) writeFileSync(join(dir, `${p.id}.opt.md`), rawBody(p.opt));
    if (p.blog) writeFileSync(join(dir, `${p.id}.blog.md`), rawBody(p.blog));
  }
  const hidden = posts.filter(p => p.unlisted).length, distilled = posts.filter(p => p.opt).length, blogs = posts.filter(p => p.blog).length;
  console.log(`${out}: ${posts.length - hidden} listed, ${hidden} unlisted sessions, ${distilled} distilled, ${blogs} blog posts; raw markdown as <id>.md, <id>.opt.md and <id>.blog.md`);
}
