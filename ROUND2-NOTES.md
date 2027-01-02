# Round 2 on top of the merged bundle + palette/colophon layer

Copy `site/` over the repo root and push. Nothing else to run.

## 1. Performance: the particles no longer run on a phone
assets/starfield.js now returns early below 640px (it sets data-stars="off" on
the hero and never creates a canvas). The canvas was the largest element on the
hero, so it was the Largest Contentful Paint candidate and it only appeared
after hydration.

    before this change: performance 90, LCP 2.9 s   (mobile, Lighthouse)
    after:              performance 98-99, LCP 1.7 s
    desktop unchanged:  the particles still run at 640px and up

## 2. Content: real numbers from the repositories
assets/case-facts.js adds a "By the numbers" strip to each of the six case
studies. Every figure was counted from the repository itself on 2 Jan 2027
(file tree and file contents, not estimates):

    petclinic-devsecops-openshift   2 workflows, 84 pipeline steps,
                                    18 manifests, 22 Kubernetes objects
    vulnerability-scanning-on-eks   28 Terraform resources in 5 files,
                                    11 services across 2 Compose stacks,
                                    9 Kubernetes objects
    gitops-azure-devops-to-aks      3 pipeline definitions, 5 Dockerfiles,
                                    17 services across 3 Compose files,
                                    9 Kubernetes objects
    eks-terraform-argocd-prometheus 16 Terraform resources, 29 manifests,
                                    82 Kubernetes objects, 5 Prometheus jobs
    kubernetes-mysql-grafana        6 manifests, 17 Kubernetes objects,
                                    3 Prometheus scrape jobs, 1 StatefulSet
                                    with a volume claim template
    jenkins-sonarqube-pipeline      5 Jenkinsfile stages, 19 pipeline steps,
                                    3 Dockerfiles, 6 Compose services

No durations, percentages or improvements were added. Those have to come from
him, because a repository cannot show them.

## 3. Design pass
assets/design-pass.css, overrides only:
- type: tighter tracking on the hero and section headings, wider tracking on
  the eyebrows, tabular figures, a green selection colour
- rhythm: case study cards get 20/22px padding instead of 12px, consistent
  vertical gaps, a slightly stronger edge and a soft top gradient on the
  result card
- interaction: a hover lift on cards (pointer devices only), a deliberate
  two-pixel focus ring on every control, growing nav underlines
- motion: smooth scrolling, all of it disabled under prefers-reduced-motion

## 4. Two optional palettes, for him to choose
- assets/palette-slate-cyan.css    slate and cyan
- assets/palette-warm-graphite.css warm graphite and amber
Link one after design-pass.css to switch; delete the link to go back. The
default green stays as shipped. All three keep body text at 8:1 or better and
the accent at 7:1 or better on the dark background.

## 5. Fix carried in from the audit
The subpages still carried the old language-button label ("Switch to Arabic"),
which the merged bundle had fixed on index.html only. That was one serious
WCAG 2.5.3 violation on every case study page. Fixed in all eight subpages.

## Verified
320 / 390 / 768 / 1440, English and Arabic: toggle on screen, headline not
clipped, no horizontal scroll, palette opens, colophon correct in both
languages, axe 0, no console errors. Particles: absent below 640px, present and
animating at 768 and 1440.

Lighthouse mobile on the homepage, three runs: 99, 98, 99. LCP 1.7 s, CLS 0,
TBT 80-110 ms, 483 KiB total, 298 kB JS. Accessibility, best practices and SEO
100 in every run. Case study pages: axe 0 in both languages.

## 6. Palette fix (after review)
The two palettes originally recoloured only the utility classes, so the hero
headline kept its hard-coded green gradient, and so did the timeline rail, the
card edge gradient and the Credly verify link. Both palettes now override
.hero-accent-text, .hero-glow, .hero-glow-soft, .hero-grid, .rail, .edge,
.cert-verify, every accent border and text variant, the caret and the selection
colour. starfield.js reads --p-accent so the coloured particles follow the
palette too.

Checked by walking every element's computed styles: with either palette linked,
no element still computes to the shipped green (0 matches, from 205 with the
default palette), and axe stays at 0 for all three.

## 7. The palette he chose is wired in
warm graphite and amber is now linked from all nine pages, right after
design-pass.css. Re-checked on the real build:

    320 / 390 / 768 / 1440, English and Arabic
      accent resolves to #e3a760 everywhere, hero gradient to the amber ramp
      no element anywhere still computes to the shipped green (0 of 205)
      language toggle on screen, headline not clipped, no horizontal scroll
      axe (WCAG 2.0/2.1 A+AA): 0 violations on the homepage, the projects
      index, the 404 page and the case study pages, in both languages
      console: 0 errors
    Lighthouse mobile, homepage, three runs: 99 / 100 / 100 / 100 each time,
    LCP 1.7 s, CLS 0, TBT 70-80 ms, 488 KiB total

Known defect, not from this work: the /projects/ index page throws five React
hydration exceptions (#425, #418 x3, #423) and re-renders on the client. The
same five appear on the merged bundle with this layer removed, so it predates
it. Everything else is clean.

## 8. Palette leftovers inside the command palette
site-layer.css and design-pass.css still hard-coded the green in the palette's
own chrome: the trigger hover border and tint, the selected row background and
its left bar, the toast border, the colophon dot and the chip hover border.
With the amber palette open, the selected row rendered green.

Both palettes now override those with the palette accent, and out-specify
site-layer.css (which loads asynchronously, so source order is not reliable).
Checked with the palette open: 0 elements computing to the shipped green, the
selected row reads rgba(227,167,96,0.14), the toast border amber, axe 0.
