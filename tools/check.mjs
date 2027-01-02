#!/usr/bin/env node
/* Static checks for the portfolio.
   No dependencies, no browser: it reads the files that will be deployed and
   fails on the things that actually broke before, so a push cannot regress
   them. Run: node tools/check.mjs   (from the repo root)

   Checks per page:
     - <title>, description, canonical, og:title, og:description, twitter:title
     - og:title and twitter:title agree with the page's own <title>
     - every local asset referenced by src/href exists on disk
     - every internal link resolves to a file or directory index
     - every #anchor used inside a page exists on that page
     - no duplicate id
     - aria-labelledby / aria-controls targets exist
     - every JSON-LD block parses
     - the layer is present: palette stylesheet, site-layer.js, colophon
   Plus: the prerendered repo count and the repo list agree with each other.
*/
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';

const ROOT = resolve(process.argv[2] || '.');
const failures = [];
const notes = [];
let checks = 0;

function fail(page, msg) { failures.push(`${page}: ${msg}`); }
function ok() { checks++; }

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === '.git' || name === 'node_modules') continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}

function attr(html, re) {
  const m = html.match(re);
  return m ? m[1] : '';
}

const pages = walk(ROOT).map((p) => ({ file: p, rel: '/' + p.slice(ROOT.length + 1).replace(/index\.html$/, '') }));

// id index for cross-page anchor checks
const ids = new Map();
const html = new Map();
for (const p of pages) {
  const s = readFileSync(p.file, 'utf8');
  html.set(p.file, s);
  ids.set(p.file, new Set([...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

for (const p of pages) {
  const s = html.get(p.file);
  const name = p.rel;

  // --- head metadata
  const title = attr(s, /<title>([^<]*)<\/title>/);
  const desc = attr(s, /<meta name="description" content="([^"]*)"/);
  const canonical = attr(s, /<link rel="canonical" href="([^"]*)"/);
  const ogTitle = attr(s, /<meta property="og:title" content="([^"]*)"/);
  const ogDesc = attr(s, /<meta property="og:description" content="([^"]*)"/);
  const twTitle = attr(s, /<meta name="twitter:title" content="([^"]*)"/);
  if (!title) fail(name, 'no <title>'); else ok();
  if (!desc) fail(name, 'no meta description'); else ok();
  if (!canonical) fail(name, 'no canonical'); else ok();
  if (!ogTitle) fail(name, 'no og:title'); else ok();
  if (!ogDesc) fail(name, 'no og:description'); else ok();
  if (!twTitle) fail(name, 'no twitter:title'); else ok();

  // the share card must describe this page, not another one
  if (title && ogTitle) {
    const pageTitle = title.replace(/\s+—\s+Abdelrahman Mohamed Anter$/, '').trim();
    if (!ogTitle.startsWith(pageTitle)) fail(name, `og:title "${ogTitle.slice(0, 50)}" does not match page title "${pageTitle.slice(0, 50)}"`);
    else ok();
  }
  if (ogTitle && twTitle && ogTitle !== twTitle) fail(name, 'og:title and twitter:title disagree'); else ok();
  if (ogDesc && ogDesc.length > 300) fail(name, 'og:description longer than 300 characters'); else ok();

  // --- local assets and links
  const refs = [...s.matchAll(/(?:src|href)="(\/[^"#?]*)"/g)].map((m) => m[1]);
  for (const ref of new Set(refs)) {
    const target = join(ROOT, ref);
    const found = existsSync(target) || existsSync(join(target, 'index.html'));
    if (!found) fail(name, `missing asset or page: ${ref}`);
    else ok();
  }

  // --- internal anchors
  for (const m of s.matchAll(/href="#([^"]+)"/g)) {
    if (!ids.get(p.file).has(m[1])) fail(name, `anchor #${m[1]} has no target on this page`);
    else ok();
  }

  // --- duplicate ids
  const all = [...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dupes = all.filter((v, i) => all.indexOf(v) !== i);
  if (dupes.length) fail(name, `duplicate id(s): ${[...new Set(dupes)].join(', ')}`); else ok();

  // --- aria references
  for (const m of s.matchAll(/aria-(?:labelledby|controls|describedby|owns)="([^"]+)"/g)) {
    for (const id of m[1].split(/\s+/)) {
      if (!all.includes(id)) fail(name, `aria reference to missing id "${id}"`);
      else ok();
    }
  }

  // --- structured data
  for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); ok(); } catch (e) { fail(name, `invalid JSON-LD: ${e.message}`); }
  }

  // --- the layer
  if (!s.includes('/assets/site-layer.js')) fail(name, 'site-layer.js not referenced'); else ok();
  if (!s.includes('palette-warm-graphite.css')) fail(name, 'palette not referenced'); else ok();
  if (!s.includes('id="sl-colophon"')) fail(name, 'colophon not prerendered'); else ok();
}

// --- the prerendered repo count must match the prerendered repo list
const projectsPage = pages.find((p) => p.rel === '/projects/');
if (projectsPage) {
  const s = html.get(projectsPage.file);
  const count = s.match(/>(\d+)<!-- --> <!-- -->smaller repositories/);
  const links = [...s.matchAll(/<li class="border-t border-line"><a href="https:\/\/(?:github\.com\/abd-elrahman-mohamed-anter|gitlab\.com\/abdoomohamed4567)\//g)].length;
  if (!count) fail('/projects/', 'repo count not found in the prerendered text');
  else if (Number(count[1]) !== links) fail('/projects/', `prerendered count says ${count[1]} but the list has ${links} entries (stale prerender)`);
  else ok();
}

// --- a case study title must read the same in the layer, in the bundle, on its
// own page and on every page that links to it. These drifted apart twice: the
// bundle was edited and the prerendered card was not, which only showed up as a
// React hydration error (#425) in a browser.
const layerSrc = readFileSync(join(ROOT, 'assets/site-layer.js'), 'utf8');
const bundleName = readdirSync(join(ROOT, 'assets')).find((f) => /^index-.*\.js$/.test(f));
const bundleSrc = bundleName ? readFileSync(join(ROOT, 'assets', bundleName), 'utf8') : '';
const studies = [...layerSrc.matchAll(/slug: '([a-z0-9-]+)',\s*\n\s*en: '([^']+)',\s*\n\s*ar: '([^']+)'/g)]
  .map((m) => ({ slug: m[1], en: m[2], ar: m[3] }));
if (!studies.length) fail('/assets/site-layer.js', 'no case studies found in the layer');
for (const st of studies) {
  const pageFile = join(ROOT, 'projects', st.slug, 'index.html');
  if (!existsSync(pageFile)) { fail(st.slug, 'case study page missing'); continue; }
  const ps = readFileSync(pageFile, 'utf8');
  if (!ps.includes(st.en)) fail(st.slug, 'prerendered page title differs from the layer');
  else ok();
  if (bundleSrc && !bundleSrc.includes(`"${st.en}"`)) fail(st.slug, 'bundle title differs from the layer');
  else ok();
  if (bundleSrc && !bundleSrc.includes(`"${st.ar}"`)) fail(st.slug, 'bundle Arabic title differs from the layer');
  else ok();
  const link = new RegExp('href="/projects/' + st.slug + '/?"');
  for (const p of pages) {
    if (p.file === pageFile) continue;
    const s = html.get(p.file);
    if (!link.test(s)) continue;
    if (!s.includes(st.en)) fail(p.rel, `links to ${st.slug} with a stale title`);
    else ok();
  }
}

// --- report
const label = failures.length ? 'FAIL' : 'PASS';
console.log(`${label}  ${pages.length} pages, ${checks} checks, ${failures.length} failure(s)`);
for (const f of failures) console.log('  x ' + f);
for (const n of notes) console.log('  · ' + n);
process.exit(failures.length ? 1 : 0);
