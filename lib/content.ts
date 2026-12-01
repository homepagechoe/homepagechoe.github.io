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
};

export type PublicationType = 'article' | 'review' | 'book-chapter' | 'preprint' | 'submitted';

export type Publication = {
  doi: string | null;
  title: string;
  authors: string;
  citation: string; // journal, volume, pages as written by the group, e.g. "Nat. Commun. 2025, 16, 7384"
  year: number;
  type: PublicationType;
  note?: string; // e.g. "Inside Front Cover Art", "Selected as Hot Paper"
  noteUrl?: string;
  url?: string; // only when there is no DOI
  image?: string;
  featured?: boolean;
  coverage?: Coverage[];
};

export type Award = {
  date: string; // YYYY-MM or YYYY-MM-DD
  title: string;
  organization: string;
  recipients: string[];
  image?: string;
  coverage?: Coverage[];
};

export type NewsItem = {
  date: string; // YYYY-MM
  day?: string; // "21", "15–20", optional
  type: 'event' | 'member' | 'paper';
  text: string;
  url?: string;
  image?: string;
};

export type GalleryItem = {
  image: string;
  caption: string;
  date?: string;
};

export const site = siteJson;
export const home = homeJson;
export const research = researchJson as ResearchTheme[];
export const professor = professorJson as Professor;
export const members = membersJson as Member[];
export const publications = (publicationsJson as Publication[]).slice().sort((a, b) => b.year - a.year);
export const awards = (awardsJson as Award[]).slice().sort((a, b) => b.date.localeCompare(a.date));
// Newest month first; items within a month keep the order of the file.
export const news = (newsJson as NewsItem[]).slice().sort((a, b) => b.date.localeCompare(a.date));
export const gallery = galleryJson as GalleryItem[];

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
