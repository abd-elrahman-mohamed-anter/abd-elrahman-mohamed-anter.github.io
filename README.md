# Portfolio — Abdelrahman Mohamed Anter

A single-page portfolio: React, Vite, Tailwind and a Three.js hero scene.
No backend, no database, no admin panel. Every word and number on the site lives in
`src/lib/content.js`, so editing the site means editing one file.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/
npm run preview  # serve the built dist
```

## Edit the content

`src/lib/content.js` exports `SITE` and `PROJECTS`:

- `SITE.profile` — name, title, headline, bio, location, contact links
- `SITE.stats` — the four numbers in the About grid. Keep them defensible.
- `SITE.profile.cv` — path of the CV PDF in `public/`
- `SITE.experience` — work, training and education entries (`tag` is optional: Training, Education)
- `SITE.skills`, `SITE.certs`, `SITE.learning`
- `PROJECTS` — one object per case study: `title`, `tags`, `desc`, `problem`, `approach`, `result`, `link`

Two sections keep their own copy because it is prose, not data: the production block
(`src/components/Infra.jsx`: incident flow, production stack, runbook commands) and the
restore drill (`src/components/Restore.jsx`: the five steps, their commands and their
pass conditions).

A photo can be dropped in later: put the file in `public/` and set `profile.photo` to
`/photo.jpg` (or `./photo.jpg`). Until then the initials tile is used.

## Deploy (GitHub Pages)

1. Push this folder to the repository `abd-elrahman-mohamed-anter.github.io` (or any repo).
2. Repo → Settings → Pages → Source: **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`: install, build, upload the
   artifact, deploy. The workflow uses `npm ci`, so `package-lock.json` must be committed.

For a repository that is not `<user>.github.io`, `base: './'` in `vite.config.js` already
keeps asset paths relative, so no change is needed.

## Language

`SITE.theme.lang` switches the interface strings between `en` and `ar` (`src/lib/i18n.js`)
and flips the document to RTL. Section headings and all body copy come from
`content.js` and stay as written, so Arabic mode is a partial translation.
