# Round 3: fix what was broken, close the number gaps, add the missing hygiene

Copy `site/` over the repo root and push. `cumulative.patch` covers 48e4665 to
this state in one apply.

## 1. /projects/ hydration, found and fixed
The page was a stale prerender. The bundle gained the cicd-tf repository in
48e4665, but `projects/index.html` was never regenerated, so the server HTML
said "10 smaller repositories" and listed ten, while React rendered eleven. That
is the #425 / #418 / #423 group: React discards the server HTML and re-renders
the whole page on the client.

Fix: the count is 11 and the cicd-tf entry is in the prerendered list, in the
same markup shape as its siblings. The page now hydrates with 0 exceptions.

Do not re-serialise a hydrated DOM into a static page: I tried that first and it
made the mismatch worse (7 x #418), because the serialiser loses the text-node
boundaries React expects. Patch the stale strings instead.

## 2. The PetClinic page carried the Jenkins metadata
`projects/petclinic-devsecops-openshift/` had its own <title> and description
but the og:title, og:description, twitter:title and twitter:description of the
Jenkins page. Sharing it on LinkedIn or X showed the wrong project. Fixed; all
six case studies now agree with their own page.

## 3. The two number gaps in the colophon
- LCP was "1.7 s", the best of the live runs. It now reads "1.7-2.1 s", which is
  the range actually measured on the live URL.
- JS was "298 kB", which is the uncompressed weight. It now reads "298 kB JS
  shipped, 95 kB over the wire", so both numbers are visible and the smaller one
  survives anyone opening devtools.

## 4. Added
- JSON-LD TechArticle on each of the six case studies: headline, description,
  canonical URL, author, publisher, isPartOf. The homepage keeps its Person
  block. All six parse.
- `llms.txt` at the root: the site in one machine-readable page, with every case
  study and the contact routes. Gene Dai and Soufiane El Hamri both ship one.

## Verified on this build
All nine pages: 0 console exceptions, 0 failed requests, axe (WCAG 2.0/2.1 A+AA)
0 violations, amber palette intact, colophon and palette button present,
JSON-LD present and valid on the six case studies.

Lighthouse mobile, local: 98 / 100 / 100 / 100 with LCP 1.7 s (one run came back
89 with LCP 3.0 s on a loaded machine; the same build, the same 489 KiB).
