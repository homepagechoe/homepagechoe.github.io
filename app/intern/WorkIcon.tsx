import type { ReactNode } from 'react';

// Pictograms for the "하는 일" list, in place of the numbers 01 to 03. 48 x 48 grid, one colour (currentColor).
// The robot arm and the framework are filled shapes, the same family as the pipette "!" of the headline;
// the agent is drawn with lines and dots (chosen 2026-12-14). An item of data/intern.json picks one with its `icon`.
export type WorkIconName = 'robot-arm' | 'framework' | 'agent';

const ICONS: Record<WorkIconName, ReactNode> = {
  // Robot arm: base, shoulder, elbow, forearm and a two-finger gripper above a vial.
  'robot-arm': (
    <>
      <mask id="wi-arm" maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48">
        <rect width="48" height="48" fill="#fff" />
        <circle cx="16" cy="27" r="2.3" fill="#000" />
        <circle cx="26" cy="9.5" r="2.1" fill="#000" />
      </mask>
      <rect x="4" y="38" width="24" height="6" rx="2.5" />
      <rect x="12.5" y="30" width="7" height="9" />
      <g mask="url(#wi-arm)">
        <path d="M16 27L26 9.5" fill="none" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M26 9.5L39 16.5" fill="none" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="16" cy="27" r="6" />
        <circle cx="26" cy="9.5" r="5.5" />
      </g>
      <path d="M33.5 19H44.5V27.5Q44.5 29 43 29Q41.5 29 41.5 27.5V22.5H36.5V27.5Q36.5 29 35 29Q33.5 29 33.5 27.5Z" />
      <rect x="35.75" y="32" width="6.5" height="11" rx="2.6" />
    </>
  ),
  // Framework (MOF): one pore of a square net. Nodes, linkers that continue outwards, a guest in the pore.
  framework: (
    <>
      <path
        d="M12 12H36V36H12ZM12 12V3M12 12H3M36 12V3M36 12H45M12 36V45M12 36H3M36 36V45M36 36H45"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="6.2" y="6.2" width="11.6" height="11.6" rx="2.8" />
      <rect x="30.2" y="6.2" width="11.6" height="11.6" rx="2.8" />
      <rect x="6.2" y="30.2" width="11.6" height="11.6" rx="2.8" />
      <rect x="30.2" y="30.2" width="11.6" height="11.6" rx="2.8" />
      <circle cx="24" cy="24" r="5.6" />
    </>
  ),
  // Agent: an AI spark that hands work out to three tools.
  agent: (
    <>
      <path d="M13.5 14.5C14.69 20.58 16.92 22.81 23 24C16.92 25.19 14.69 27.42 13.5 33.5C12.31 27.42 10.08 25.19 4 24C10.08 22.81 12.31 20.58 13.5 14.5Z" />
      <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M25 24H36.5" />
        <path d="M25 24C31.5 24 30 9.5 36.5 9.5" />
        <path d="M25 24C31.5 24 30 38.5 36.5 38.5" />
      </g>
      <circle cx="40.3" cy="9.5" r="3.3" />
      <circle cx="40.3" cy="24" r="3.3" />
      <circle cx="40.3" cy="38.5" r="3.3" />
    </>
  ),
};

export default function WorkIcon({ name }: { name: WorkIconName }) {
  return (
    <svg className="intern-work-icon" viewBox="0 0 48 48" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}
