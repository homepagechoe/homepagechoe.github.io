// Typed access to everything in data/. Pages import from here, never from
// data/ directly, so the shape of each content type is defined in one place.

import siteJson from '@/data/site.json';
import homeJson from '@/data/home.json';
import researchJson from '@/data/research.json';
import professorJson from '@/data/team/professor.json';
import membersJson from '@/data/team/members.json';
import publicationsJson from '@/data/publications.json';
import awardsJson from '@/data/awards.json';
import newsJson from '@/data/news.json';
import galleryJson from '@/data/gallery.json';
import groupPhotosJson from '@/data/team/group-photos.json';
import coversJson from '@/data/publication-covers.json';
import internJson from '@/data/intern.json';

export type Links = {
  scholar?: string;
  orcid?: string;
  x?: string;
  bluesky?: string;
  web?: string;
  cv?: string;
};

export type Coverage = { outlet: string; url: string };

export type ResearchTheme = {
  id: string;
  title: string;
  summary: string;
  image: string | null;
};

export type Research = {
  overviewImage: string | null; // the research figure from the Wix Research page
  themes: ResearchTheme[];
};

export type Highlight = {
  tag: string; // small label above the title, e.g. "Cover art"
  tall?: boolean; // portrait image: the card gets its own column
  title: string;
  caption: string | null;
  image: string | null;
  url: string | null;
};

export type Home = {
  welcomeHeading: string;
  intro: string[]; // paragraphs
  ledBy: string;
  highlights: Highlight[]; // cards next to the welcome text, e.g. a journal cover
};

export type Site = {
  name: string;
  tagline: string;
  affiliation: string;
  pi: string;
  url: string; // where the site is published; base for share-preview links
  // Strip above the header on every page (recruiting notice). Leave it out to hide the strip.
  banner?: {
    tag: string; // small pill, e.g. "Join us"
    text: string;
    short: string; // shown instead of text on narrow screens
    linkText: string;
    href: string;
  };
  logo?: string; // footer mark
  xHandle?: string;
  contact: {
    heading: string;
    photo?: string; // shown as a circle next to the heading
    address: string[];
    phone: string;
    email: string;
    joinUsTitle: string;
    joinUs: string[];
  };
  links: { x: string; polyview: string };
};

export type ImageLink = { image: string; url?: string };

// First page of a featured paper, shown in the 3 × 2 grid on Publications.
export type PublicationCover = { image: string; doi?: string; url?: string };

export type Professor = {
  name: string;
  title: string;
  photo: string | null;
  affiliations: string[];
  office: string;
  lab: string;
  email: string;
  links: Links;
  appointments: { position: string; institution: string; period?: string }[];
  education: { degree: string; field: string; institution: string; year?: number }[];
  awards: { date: string; title: string; organization: string }[];
};

export type MemberGroup =
  | 'postdoc'
  | 'graduate'
  | 'undergraduate'
  | 'phd'
  | 'ms'
  | 'former-postdoc'
  | 'former-researcher'
  | 'hs-intern';

export type Member = {
  name: string;
  group: MemberGroup;
  photo?: string;
  start?: string; // YYYY-MM, current members
  program?: string;
  period?: string; // alumni, e.g. "2022–2024"
  year?: number; // degree year, alumni
  thesis?: string;
  degrees?: string[];
  position?: string; // current position, alumni
  email?: string;
  note?: string;
  awards?: string[];
  links?: Links;
  interests?: string[]; // shown on a personal page, if any
  profilePhoto?: string;
};

export type PublicationType = 'article' | 'review' | 'book-chapter' | 'preprint' | 'submitted' | 'accepted';

// Not published yet: listed above the published papers on the Publications page.
export const pendingTypes: PublicationType[] = ['submitted', 'accepted'];

export type Publication = {
  doi: string | null;
  title: string;
  authors: string;
  citation: string; // "Journal Vol, Pages (Year)", e.g. "Nat. Commun. 16, 7384 (2025)"; "Nat. Mater., accepted (2026)"; "Submitted"
  year: number;
  type: PublicationType;
  note?: string; // e.g. "Inside Front Cover Art", "Selected as Hot Paper"
  noteUrl?: string;
  url?: string; // only when there is no DOI (for a submitted paper: its preprint)
  preprint?: { label: string; id: string; url: string }; // shown after the citation, e.g. "Preprint: 10.26434/…"
  image?: string; // graphical abstract / cover thumbnail
  badges?: ImageLink[]; // extra images, e.g. a collection badge
  featured?: boolean;
  coverage?: Coverage[];
};

// Link for a DOI. Old Wiley DOIs contain < and >, so encode them.
export const doiUrl = (doi: string) => `https://doi.org/${encodeURI(doi)}`;

export type Award = {
  date: string; // YYYY-MM or YYYY-MM-DD
  title: string;
  organization: string;
  recipients: string[];
  images?: string[];
  coverage?: Coverage[];
};

export type NewsItem = {
  date: string; // YYYY-MM
  day?: string; // "21", "15–20", optional
  type: 'event' | 'member' | 'paper';
  text: string;
  url?: string;
  linkText?: string; // headline of the linked article
  detail?: string[]; // extra paragraphs, e.g. award certificate wording
  image?: string;
};

export type GalleryItem = {
  image: string; // full size
  thumb: string; // square thumbnail
  caption: string;
};

// Standalone recruiting page at /intern/ (Korean; no site header or footer).
export type Intern = {
  title: string;
  subtitle: string;
  description: string; // share preview and search snippet
  formUrl: string; // Google Form address; while empty the form row reads formPendingNote instead of linking
  facts: { label: string; value: string; note?: string }[]; // the figures under the hero, two to a row
  equipment: {
    heading: string;
    intro: string;
    // One per row; images are 4:5 cards (1200 x 1500) under public/images/intern/.
    items: { kicker: string; name: string; summary: string; image: string; alt: string }[];
    credit?: string; // source line under the list, for images that are not the lab's own
  };
  // `icon` is a pictogram of app/intern/WorkIcon.tsx; without it the item shows its number (01, 02, …).
  work: { title: string; icon?: 'robot-arm' | 'framework' | 'agent'; items: string[] }[];
  details: { title: string; rows: { label: string; value: string; highlight?: boolean }[]; note?: string }[];
  apply: { visit: string; formLabel: string; formPendingNote: string };
  footer: { text: string; linkLabel: string; linkUrl: string }; // the page's only link out
};

export const site = siteJson as Site;
export const intern = internJson as Intern;
export const home = homeJson as Home;
export const research = researchJson as Research;
export const professor = professorJson as Professor;
export const members = membersJson as Member[];
export const publications = (publicationsJson as Publication[]).slice().sort((a, b) => b.year - a.year);
export const submittedPublications = publications.filter((p) => p.type === 'submitted');
export const acceptedPublications = publications.filter((p) => p.type === 'accepted');
export const publishedPublications = publications.filter((p) => !pendingTypes.includes(p.type));
export const awards = (awardsJson as Award[]).slice().sort((a, b) => b.date.localeCompare(a.date));
// Newest month first; items within a month keep the order of the file.
export const news = (newsJson as NewsItem[]).slice().sort((a, b) => b.date.localeCompare(a.date));
export const gallery = galleryJson as GalleryItem[];
export const groupPhotos = groupPhotosJson as ImageLink[];
export const publicationCovers = coversJson as PublicationCover[];

export function publicationByDoi(doi: string | undefined): Publication | undefined {
  return doi ? publications.find((p) => p.doi === doi) : undefined;
}

// Gallery photos grouped into albums: consecutive photos with the same caption.
export function galleryAlbums(): { caption: string; items: GalleryItem[] }[] {
  const albums: { caption: string; items: GalleryItem[] }[] = [];
  for (const g of gallery) {
    const last = albums[albums.length - 1];
    if (last && last.caption === g.caption) last.items.push(g);
    else albums.push({ caption: g.caption, items: [g] });
  }
  return albums;
}

export function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const currentGroups: { id: MemberGroup; label: string }[] = [
  { id: 'postdoc', label: 'Postdoctoral researchers' },
  { id: 'graduate', label: 'Graduate students' },
  { id: 'undergraduate', label: 'Undergraduate students' },
];

export const alumniGroups: { id: MemberGroup; label: string }[] = [
  { id: 'phd', label: 'Ph.D. awarded' },
  { id: 'ms', label: 'M.S. awarded' },
  { id: 'former-postdoc', label: 'Former postdocs & research professors' },
  { id: 'former-researcher', label: 'Former researchers' },
  { id: 'hs-intern', label: 'Former high school interns' },
];

export function membersIn(group: MemberGroup): Member[] {
  return members.filter((m) => m.group === group);
}

export function groupByYear<T extends { year: number }>(items: T[]): [number, T[]][] {
  const map = new Map<number, T[]>();
  for (const item of items) {
    const list = map.get(item.year) ?? [];
    list.push(item);
    map.set(item.year, list);
  }
  return [...map.entries()].sort((a, b) => b[0] - a[0]);
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "2025-10" -> "Oct 2025", "2025-10-23" -> "Oct 23, 2025"
export function formatMonth(date: string): string {
  const [y, m, d] = date.split('-');
  if (!m) return y;
  return d ? `${MONTHS[Number(m) - 1]} ${Number(d)}, ${y}` : `${MONTHS[Number(m) - 1]} ${y}`;
}

// News date: "Oct 22–24" (year shown by the section heading) or "Oct" when no day is given.
export function formatNewsDate(item: { date: string; day?: string }): string {
  const m = MONTHS[Number(item.date.split('-')[1]) - 1];
  return item.day ? `${m} ${item.day}` : m;
}
