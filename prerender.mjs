// Build step: render every route to static HTML, and give each route its own
// head (title, description, canonical, preview tags).
//
// GitHub Pages is a plain file host. Writing one real HTML file per route means
// a direct link such as /projects/kubernetes-mysql-grafana/ is a real file, not a
// 404, so it works with JavaScript off and previews correctly when shared. The
// last route is written to 404.html, which the host serves for unknown paths.
//
// The mount node is matched tolerantly and its absence is not fatal: if
// dist/index.html already carries rendered markup (for example because a built
// page was copied over the source index.html), the step reports that and leaves
// the build green instead of failing on a placeholder it was never going to find.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname } from 'node:path';
import { PROJECTS, SITE } from './src/lib/content.js';

const ORIGIN = 'https://abd-elrahman-mohamed-anter.github.io';
const NAME = SITE.profile.name;

const bail = message => {
  console.warn(`\n[prerender] ${message}\n[prerender] skipped, build continues with dist/index.html as it is.\n`);
  rmSync('dist-ssr', { recursive: true, force: true });
  process.exit(0);
};

let shell;
try {
  shell = readFileSync('dist/index.html', 'utf8');
} catch {
  bail('dist/index.html is missing, so there is nothing to prerender.');
}

// Attributes and whitespace inside the tag are allowed, and so is markup that is
// already inside it (the second case is what the caller below checks for).
const MOUNT = /<div\s+id=["']root["'][^>]*>([\s\S]*?)<\/div>/i;
const mount = shell.match(MOUNT);
if (!mount) {
  bail('no <div id="root"> found in dist/index.html. The source index.html is probably a rendered page rather than the app shell; restore it from the source zip (an empty <div id="root"></div>) and rebuild.');
}
if (mount[1].trim() !== '') {
  bail('dist/index.html already contains rendered markup, so the page is already prerendered.');
}
const openTag = mount[0].slice(0, mount[0].indexOf('>') + 1);

const { render } = await import('./dist-ssr/entry-server.js');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function withHead(html, { title, description, path }) {
  const url = ORIGIN + path;
  const t = esc(title), d = esc(description);
  let out = html;
  // Each swap works on the result of the one before it. A tag that is missing is
  // reported and skipped rather than stopping the build.
  const swap = (pattern, value, label) => {
    if (!pattern.test(out)) {
      console.warn(`[prerender] head: ${label} not found, left as it is`);
      return;
    }
    out = out.replace(pattern, value);
  };
  swap(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`, 'title');
  swap(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${d}" />`, 'description');
  swap(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${t}" />`, 'og:title');
  swap(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${d}" />`, 'og:description');
  swap(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${esc(url)}" />`, 'og:url');
  swap(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${t}" />`, 'twitter:title');
  swap(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${d}" />`, 'twitter:description');
  swap(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${esc(url)}" />`, 'canonical');
  return out;
}

const projects = PROJECTS.filter(p => p.visible !== false).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

const routes = [
  // The home page keeps the head written in index.html.
  { url: '/', out: 'dist/index.html' },
  {
    url: '/projects',
    out: 'dist/projects/index.html',
    head: {
      title: `Projects — ${NAME}`,
      description: 'Six DevOps and cloud case studies, each with the problem, the approach, the result and the stack: a vulnerability scanning platform on EKS, GitOps from Azure DevOps to AKS, EKS with Terraform and Argo CD, Kubernetes with MySQL and Grafana, Terraform driven by GitLab CI, and a Jenkins pipeline with a SonarQube gate.',
      path: '/projects/'
    }
  },
  ...projects.map(p => ({
    url: `/projects/${p.slug}`,
    out: `dist/projects/${p.slug}/index.html`,
    head: { title: `${p.title} — ${NAME}`, description: p.desc, path: `/projects/${p.slug}/` }
  })),
  {
    url: '/404',
    out: 'dist/404.html',
    noindex: true,
    head: {
      title: `Page not found — ${NAME}`,
      description: 'That page does not exist. The home page has the projects, the experience and the contact details.',
      path: '/'
    }
  }
];

for (const r of routes) {
  let html = r.head ? withHead(shell, r.head) : shell;
  // Only the 404 page stays out of the index.
  if (r.noindex) {
    if (html.includes('</head>')) {
      html = html.replace('</head>', '  <meta name="robots" content="noindex, follow" />\n</head>');
    } else {
      console.warn('[prerender] head: </head> not found, noindex left out of the 404 page');
    }
  }
  const body = render(r.url);
  mkdirSync(dirname(r.out), { recursive: true });
  writeFileSync(r.out, html.replace(MOUNT, openTag + body + '</div>'));
  console.log('prerendered', r.url, '->', r.out);
}

// The sitemap comes from the same route list, so it cannot drift from what the
// build actually writes. The 404 page is left out.
const locs = routes.filter(r => !r.noindex).map(r => `  <url><loc>${esc(ORIGIN + (r.head ? r.head.path : '/'))}</loc></url>`);
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${locs.join('\n')}
</urlset>
`);
console.log('wrote dist/sitemap.xml with', locs.length, 'routes');

rmSync('dist-ssr', { recursive: true, force: true });
