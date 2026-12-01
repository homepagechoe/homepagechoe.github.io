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
  journal: string;
  year: number;
  volume?: string;
  pages?: string;
  type: PublicationType;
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
  date: string; // YYYY-MM or YYYY-MM-DD
  type: 'group' | 'event' | 'member' | 'paper';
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

export function formatMonth(date: string): string {
  const [y, m] = date.split('-');
  if (!m) return y;
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${names[Number(m) - 1]} ${y}`;
}
