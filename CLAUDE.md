# Choe Group homepage — working rules

Lab homepage for the Choe Group (Prof. Wonyoung Choe, Department of Chemistry, UNIST).
Published at https://homepagechoe.github.io/ by GitHub Pages.

## Stack
- Next.js (App Router) with **static export** (`output: 'export'` in `next.config.mjs`). Never remove it: GitHub Pages can only serve static files.
- No server features: no API routes, no server actions, no `next/image` optimization, no runtime data fetching. Everything is resolved at build time.
- No web fonts loaded from Google at build time; use the system font stack in `app/globals.css` unless fonts are self-hosted in `public/fonts`.
- `trailingSlash: true` — internal links end with `/` (e.g. `/publications/`).

## Where content lives
Content is kept out of the components, in `data/`:
- `data/site.json` — name, tagline, intro, contact, links
- `data/research.json` — research themes shown on the home page
- `data/publications.json` — publication list (see schema below)
- `data/members.json` — people
- `data/news.json` — news and awards (one list; awards are news items with `"type": "award"`)

Edit content in these files, not in `app/`. Images go in `public/images/`.

### Publication schema
```json
{
  "doi": "10.1038/s41467-025-62247-2",
  "title": "…",
  "authors": "…",
  "journal": "Nature Communications",
  "year": 2025,
  "type": "article",
  "featured": false
}
```
- `doi` is the unique key; never add two entries with the same DOI.
- `type`: `article` | `review` | `book-chapter` | `preprint` | `submitted`.
- `featured: true` puts the paper on the home page (keep it to 3).
- Exclude Angewandte German-edition duplicates (`10.1002/ange.*`) when the `anie` DOI exists.

## Deploy
- Every push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `out/` to Pages.
- Repo Settings → Pages → Source must be **GitHub Actions**.
- Check locally with `npm run build` before pushing; the build must succeed.

## Conventions
- Site text is in English.
- Keep pages responsive down to 360px width.
