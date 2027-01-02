# Layer on top of the merged bundle: command palette + site-facts colophon

Base: the pending merged bundle (portfolio-merged.zip, on repo HEAD 48e4665).
Adds: assets/site-layer.css, assets/site-layer.js, and three tags plus a
prerendered colophon block in each of the nine pages.

Copy `site/` over the repo root and push. Nothing else to run.

## What it adds

1. **Command palette.** Ctrl/Cmd+K, or "/" outside a text field, or the
   button in the header, or the "search" link in the colophon. It indexes the
   page sections, the six case studies, the GitHub repositories and the
   contact routes from the page at runtime, and offers copy-email, switch
   language, jump to the terminal and back-to-top. Arrow keys, Enter, Esc,
   ARIA combobox + listbox, RTL aware, and its own strings switch with the
   site's language toggle.
2. **Colophon** under the footer: Lighthouse mobile scores, LCP, CLS, JS
   shipped, public repo count, last push, last updated, and the search
   shortcut. Prerendered in each page's HTML so it costs no layout shift; the
   script only rewrites it when the language actually changes.

## Conflicts with the merged bundle, and how each was resolved

1. **Accessible names.** The merged bundle already fixed both WCAG 2.5.3
   violations properly ("Switch to Arabic: العربية", and the WhatsApp link
   with its aria-label removed so the visible text is the name). My earlier
   fixes for those were dropped; nothing of mine was needed. Verified: axe
   0 violations with label-content-name-mismatch enabled, EN and AR.
2. **Mobile language toggle.** The merged stylesheet fixes the nav, so the
   header toggle is now fully on screen at 320 and 390 (227-296 and 297-366).
   My stopgap colophon toggle was deleted rather than shipped twice.
3. **Bundle set.** The merged bundle deleted six unreferenced build artifacts,
   so only assets/index-CjrQ24Ru.js needed any change; the layer touches no
   bundle at all this time.
4. **DOM timing.** starfield.js and extras.js already wait for hydration.
   site-layer.js follows the same rule: the colophon is in the HTML, and the
   header button is only inserted after the load event, then re-inserted if
   React re-renders the header on a language switch.
5. **New axe violation found on the combined build.** The mobile nav fix makes
   the link list scrollable, and at 320/390 that produced
   scrollable-region-focusable on 5-6 nodes (the nav list, the architecture
   diagrams, the terminal log). site-layer.js now gives any scrollable region
   a tabindex so it is reachable by keyboard. axe is back to 0.

## Verified on the combined build

    320 / 390 / 768 / 1440, English and Arabic
      language toggle: fully on screen at every width
      hero headline: no clipping (scrollWidth == clientWidth)
      horizontal page scroll: none
      particle canvas: present and animating at every width
      palette: opens, 29 entries, correct language
      colophon: renders in both languages, numbers match this build
      axe (WCAG 2.0/2.1 A+AA): 0 violations
      console: 0 exceptions, 0 errors

    Lighthouse, mobile emulation, local server (three runs, 90/90/89):
      performance 90, accessibility 100, best practices 100, SEO 100
      LCP 2.9 s, CLS 0, TBT 80-90 ms, 479 KiB total
    The pre-merge build measured 99 / 1.7 s on the same harness. The particle
    canvas is the main new element on the critical path; if the 90 matters,
    that is the thing to re-test.
