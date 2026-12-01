import type { Links } from '@/lib/content';

const labels: [keyof Links, string][] = [
  ['scholar', 'Google Scholar'],
  ['orcid', 'ORCID'],
  ['x', 'X'],
  ['bluesky', 'Bluesky'],
  ['web', 'Website'],
  ['cv', 'CV'],
];

// Text links with real names (the Wix site labelled these icons "Chat/Close/Document").
export default function LinkList({ links }: { links?: Links }) {
  if (!links) return null;
  const items = labels.filter(([key]) => links[key]);
  if (items.length === 0) return null;
  return (
    <ul className="link-list">
      {items.map(([key, label]) => (
        <li key={key}>
          <a href={links[key]}>{label}</a>
        </li>
      ))}
    </ul>
  );
}
