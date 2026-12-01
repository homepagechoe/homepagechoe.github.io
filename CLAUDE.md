# Choe Group homepage — working rules

Lab homepage for the Choe Group (Prof. Wonyoung Choe, Department of Chemistry, UNIST).
Published at https://homepagechoe.github.io/ by GitHub Pages.

## Stack
- Next.js (App Router) with **static export** (`output: 'export'` in `next.config.mjs`). Never remove it: GitHub Pages can only serve static files.
- No server features: no API routes, no server actions, no `next/image` optimization, no runtime data fetching. Everything is resolved at build time.
- No web fonts loaded from Google at build time; use the system font stack in `app/globals.css` unless fonts are self-hosted in `public/fonts`.
- `trailingSlash: true` — internal links end with `/` (e.g. `/publications/`).

## Site map (mirrors the original Wix menu)
| Route | Page | Data |
|---|---|---|
| `/` | Home | `data/home.json`, plus research, featured publications, latest news/awards |
| `/research/` | Research | `data/research.json` |
| `/team/` | Team overview | professor + member counts |
| `/team/professor/` | Wonyoung Choe | `data/team/professor.json` |
| `/team/members/` | Members (current + alumni) | `data/team/members.json` |
| `/publications/` | Publications by year | `data/publications.json` |
| `/awards/` | Awards & Honors | `data/awards.json` |
| `/news/` | News (news + awards merged) | `data/news.json`, `data/awards.json` |
| `/gallery/` | Gallery | `data/gallery.json` |
| `/contact/` | Contact, Join us | `data/site.json` |

The Wix "More" menu is gone: Polyview and X are footer links; the Twitter Feed page was dropped.

## Where content lives
Content is kept out of the components, in `data/`. Types for every file are in `lib/content.ts`; pages import from there.
- `site.json` — name, tagline, affiliation, contact, join-us text, footer links
- `home.json` — intro text, hero image, highlight banner
- `research.json` — research themes
- `team/professor.json` — affiliations, office, links, appointments, education, awards
- `team/members.json` — one flat list; each person has a `group`:
  `postdoc`, `graduate`, `undergraduate` (current) / `phd`, `ms`, `former-postdoc`, `former-researcher`, `hs-intern` (alumni).
  A person who held two roles (e.g. Ph.D. then postdoc) has one entry per role.
- `publications.json` — see schema below
- `awards.json` — `{date, title, organization, recipients[], image?, coverage[]}`
- `news.json` — `{date, type, text, url?, image?}`. Do not copy awards here; the News page merges `awards.json` in.
- `gallery.json` — `{image, caption, date?}`

Edit content in these files, not in `app/`. Images go in `public/images/<category>/`.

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
