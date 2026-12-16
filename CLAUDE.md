# Choe Group homepage — working rules

Lab homepage for the Choe Group (Prof. Wonyoung Choe, Department of Chemistry, UNIST).
Published at https://homepagechoe.github.io/ by GitHub Pages.

## Stack
- Next.js (App Router) with **static export** (`output: 'export'` in `next.config.mjs`). Never remove it: GitHub Pages can only serve static files.
- No server features: no API routes, no server actions, no `next/image` optimization, no runtime data fetching. Everything is resolved at build time.
- Fonts are self-hosted from npm packages imported in `app/layout.tsx` (never load fonts from Google at runtime):
  Montserrat (`@fontsource-variable/montserrat`) for headings, Source Sans 3 (`@fontsource-variable/source-sans-3`) for body text,
  Pretendard (`pretendard`) for Korean. The stacks are `--font-heading` and `--font` in `app/globals.css`.
- `trailingSlash: true` — internal links end with `/` (e.g. `/publications/`).

## Site map (mirrors the original Wix menu)
| Route | Page | Data |
|---|---|---|
| `/` | Home | `data/home.json`, plus research, featured publications, latest news |
| `/research/` | Research | `data/research.json` |
| `/team/` | Team overview | professor + member counts |
| `/team/professor/` | Wonyoung Choe | `data/team/professor.json` |
| `/team/members/` | Members (current + alumni) | `data/team/members.json` |
| `/publications/` | Publications by year | `data/publications.json` |
| `/awards/` | Awards & Honors | `data/awards.json` |
| `/news/` | News timeline by year | `data/news.json` |
| `/gallery/` | Gallery | `data/gallery.json` |
| `/contact/` | Contact, Join us | `data/site.json` |
| `/intern/` | Intern recruiting page (standalone, not in the menu) | `data/intern.json` |

The Wix "More" menu is gone: Polyview and X are footer links; the Twitter Feed page was dropped.

## Intern recruiting page (`/intern/`)
The page the recruiting poster's QR code opens. It is the one exception to several rules below:
- **Standalone.** `app/components/SiteChrome.tsx` hides the banner, header and footer on the routes listed in its
  `STANDALONE` array, so a visitor cannot move from this page into the rest of the site. Do not link to it from the
  menu, and do not add links from it to other pages of this site; its links out are the application form (`formUrl`,
  opens in a new tab) and the lab homepage in `footer.linkUrl`. The apply section lists a visit and the form only:
  the mail row was removed on 2026-12-14 at the lab's request, so do not add a mail address back.
- **Korean.** Its text is Korean (`lang="ko"` on the page root); the "site text is in English" convention does not apply.
- **Own styles.** `app/intern/intern.css`, every selector under `.intern`. It follows the printed poster: signature blue
  `#1e71ba`, Montserrat ExtraBold headline, one centered column (max 560px), and the pipette-shaped "!" after HIRING.
  The headline's font size and the two negative `margin-left` values are tuned to Montserrat's metrics so "WE ARE"
  spans the column and both lines share the same edges; keep them together when changing the type.
- **Motion.** Hero lines rise in, the pipette drips, sections fade up on scroll (`app/intern/InternMotion.tsx`), and a
  light passes over each equipment photo once. All of it is off under `prefers-reduced-motion`.
- **Content** is in `data/intern.json` (type `Intern` in `lib/content.ts`). `formUrl` is the Google Form's
  responder address (`…/forms/d/e/…/viewform`, connected 2026-12-14; the form is edited in the lab's Google account):
  while it is empty the form row shows `apply.formPendingNote` instead of a link.
- **Facts under the hero** (2026-12-16): `facts` holds the activity period and the head count ("00명") only, the same
  two the poster prints. The deadline and the pay were taken out at the lab's request, so do not add them back there.
  Pay appears once, in the "조건" rows of `details`, as "인터뷰 후 결정" (decided after the interview).
- **Equipment** (2026-12-14): one item per row, because three in a row were too small on a phone. Each image fills the
  column in a 4:5 box (`object-fit: cover`) and the kicker, name and summary sit on its lower edge over a dark fade;
  keep the fade at 80% or more behind the text so it stays readable on a bright image. The images in
  `public/images/intern/` are 1200 x 1500 cards: the manufacturers' own product cut-outs (CRYSTAL POWDERDOSE and
  FLEX POWDERDOSE from chemspeed.com/configurable-solutions, D8 DISCOVER from Bruker's product page) placed on a dark
  navy background, with the instrument in the upper two thirds so the text does not cover it. They are Chemspeed's and
  Bruker's images, not the lab's: `equipment.credit` shows the source line under the list, so keep it while they are
  used. The PXRD instrument is named by its model, D8 DISCOVER.
- **"하는 일" pictograms** (2026-12-14): `app/intern/WorkIcon.tsx` replaces the numbers 01 to 03. An item's `icon` in
  `data/intern.json` picks one (`robot-arm`, `framework`, `agent`); an item without `icon` shows its number.

## Where content lives
Content is kept out of the components, in `data/`. Types for every file are in `lib/content.ts`; pages import from there.
- `site.json` — name, tagline, affiliation, `url` (published address), `banner` (the strip above the header on every
  page: recruiting notice linking to `/contact/#join-us`; `short` replaces `text` below 760px; remove `banner` to hide it),
  contact (with `photo`, shown as a circle), join-us text, footer links, `logo` (footer mark)
- `home.json` — intro text, `highlights` (cards next to the intro: the group's cover art, the Nobel collection; `tall: true` for a portrait image)
- `research.json` — research themes
- `team/professor.json` — affiliations, office, links, appointments, education, awards
- `team/members.json` — one flat list; each person has a `group`:
  `postdoc`, `graduate`, `undergraduate` (current) / `phd`, `ms`, `former-postdoc`, `former-researcher`, `hs-intern` (alumni).
  A person who held two roles (e.g. Ph.D. then postdoc) has one entry per role.
- `publications.json` — see schema below
- `awards.json` — `{date, title, organization, recipients[], image?, coverage[]}`; `date` is `YYYY-MM-DD` or `YYYY-MM`.
- `news.json` — `{date: "YYYY-MM", day?: "21" | "15–20", type: event|member|paper, text, url?}`. Newest month first;
  within a month, items show in file order. Awards are announced here as news too, but their record lives in `awards.json`.
- `gallery.json` — `{image, caption, date?}`

Also:
- `team/group-photos.json` — group photo strip on Team/Members.
- `publication-covers.json` — first pages of 6 featured papers `{image, doi}`, shown 3 × 2 on Publications
  (and on Home until papers are marked `featured`). Title and citation come from `publications.json` by DOI.
- `home.json` — `intro` is a list of paragraphs; `site.json` → `contact.joinUs` likewise.
- A current member with `interests` gets a personal page at `/team/members/<name-slug>/`.

Edit content in these files, not in `app/`. Images go in `public/images/<category>/` and are referenced as `/images/...`.

### Images from the old Wix site
`scripts/wix-assets.tsv` lists every image copied from the Wix site (url, fallback url, target path).
`.github/workflows/import-wix-assets.yml` downloads any listed file that is missing, commits it and redeploys.
It runs when that file changes. To add a new image normally, just commit it under `public/images/`.

## Home page: 3D framework
`app/page.tsx` wraps the content in `app/components/home/HomeExperience.tsx`, which loads `mof-scene.ts` (three.js) on demand.
- The scene is a pillared layered MOF after the group's cover art (fluidic actuation paper): square-grid layers, pillars, white guest spheres.
- Scroll drives the camera: from outside the crystal (hero) it dives into an interlayer channel during the first screen,
  then flies along it. The framework repeats along z, so the channel never ends.
- Clicking a link to another page from Home plays a "warp" down the channel; `app/components/RouteFade.tsx` (in the layout)
  covers the jump with light and fades out on the new page.
- Without WebGL, or with `prefers-reduced-motion`, a still of the cover art (`public/images/home/cover-art.jpg`) is shown.
- Only Home has these effects; other pages are plain. Keep text on Home inside `.glass` panels so it stays readable.

## Tab icon and share preview
Chosen 2026-12-07: tab icon option A ("CG" monogram with a white guest sphere on a night tile) and the share preview with
"Choe Group" centered on the cover art. Sources are in `scripts/brand/` (`icon.html`, `og.html`); `python3 scripts/brand/render.py`
(Playwright + Pillow, not part of the build) writes `public/favicon.ico`, `public/apple-touch-icon.png` and
`public/images/brand/` (`icon-32/192/512.png`, `og-image.jpg`). The tags are in `metadata` in `app/layout.tsx`.
The preview image shows the address `homepagechoe.github.io`: render it again if the site moves to another domain.

## Colors
The palette comes from the group's cover art for the fluidic-actuation paper (Nat. Mater., accepted). It is the group's own
artwork, not an official journal cover: never add a journal masthead to it. Tokens are at the top of `app/globals.css`
(`--night`, `--accent`, `--steel`, `--ice`, …). Text tokens meet WCAG AA contrast; keep it that way when adjusting.

### Publication schema
```json
{
  "doi": "10.1038/s41467-025-62247-2",
  "title": "Isoreticular Moiré Metal-Organic Frameworks with Quasiperiodicity",
  "authors": "Kim, J.; Lee, J.; …; Choe, W.",
  "citation": "Nat. Commun. 16, 7384 (2025)",
  "year": 2025,
  "type": "article",
  "note": "optional, e.g. Inside Front Cover Art",
  "noteUrl": "optional link for the note",
  "url": "optional, only when there is no DOI",
  "preprint": { "label": "Preprint", "id": "10.26434/chemrxiv-…", "url": "https://doi.org/…" },
  "coverage": [{ "outlet": "phys.org", "url": "https://…" }],
  "featured": false
}
```
- Migrated from the Wix site on 2026-12-02: 103 entries (1988–2026); 31 had no DOI (pre-2009 papers, Korean articles, submitted manuscripts).
  2026-12-05: 105 entries; the 22 papers from 1988–2004 still have no figure.
- `doi` is the unique key; never add two entries with the same DOI.
- `type`: `article` | `review` | `book-chapter` | `preprint` | `submitted` | `accepted`.
- Order on the page: **Submitted** first, then **Accepted**, then the published papers by year (newest first).
  When a paper is published, change `type` to `article`, add the DOI and the citation.
- `preprint` is shown after the citation as "{label}: {id}" with a link, e.g. "Nat. Mater. 2026, accepted. Preprint: 10.26434/…".
- Authors: `Family, I.I.` joined by `; ` (e.g. `Lee, H.K.†; Nam, J.†; …; Choe, W.*`). † marks co-first authors and
  * corresponding authors, right after the initials; a legend line above the list explains them.
- Citation: `Journal Vol, Pages (Year)` with ISO journal abbreviations and an en dash in page ranges, e.g.
  `Inorg. Chem. 49, 10217–10219 (2010)`; article numbers stand in for pages (`Nat. Commun. 16, 7384 (2025)`).
  Not yet published: `Nat. Mater., accepted (2026)` / `Submitted`. Book chapters: `In Book Title pages (Publisher, Year)`.
  The year is the volume's year; the entry's `year` (its heading on the page) should match it.
- 2026-12-07: citations, author lists and missing DOIs were checked against Crossref (93 of 105 now have a DOI).
- `image` is the figure on the left. Without one, the page shows a tile with the journal and year; replace it with a real
  figure (TOC graphic or Fig. 1) when one is available.
- `featured: true` puts the paper on the home page (keep it to 3).
- Exclude Angewandte German-edition duplicates (`10.1002/ange.*`) when the `anie` DOI exists.

## Deploy
- Every push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `out/` to Pages.
- Repo Settings → Pages → Source must be **GitHub Actions**.
- Check locally with `npm run build` before pushing; the build must succeed.

## Conventions
- Site text is in English.
- Keep pages responsive down to 360px width.
