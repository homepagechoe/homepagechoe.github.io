// Placeholder artwork for the hero: an abstract framework of metal nodes
// joined by organic linkers. Replace with a VESTA render of a real structure
// (put the PNG in /public/images and swap this component for an <img>).

const COLS = 4;
const ROWS = 4;
const GAP = 92;
const OFFSET = 46;

export default function Lattice() {
  const nodes: { x: number; y: number; key: string }[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      nodes.push({ x: OFFSET + c * GAP, y: OFFSET + r * GAP, key: `${r}-${c}` });
    }
  }
  const links: { x1: number; y1: number; x2: number; y2: number; key: string }[] = [];
  for (const n of nodes) {
    if (n.x + GAP <= OFFSET + (COLS - 1) * GAP) links.push({ x1: n.x, y1: n.y, x2: n.x + GAP, y2: n.y, key: `h${n.key}` });
    if (n.y + GAP <= OFFSET + (ROWS - 1) * GAP) links.push({ x1: n.x, y1: n.y, x2: n.x, y2: n.y + GAP, key: `v${n.key}` });
  }
  const size = OFFSET * 2 + (COLS - 1) * GAP;

  return (
    <svg
      className="lattice"
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label="Abstract framework of metal nodes linked by organic struts"
    >
      <g className="lattice-links">
        {links.map((l) => (
          <line key={l.key} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} />
        ))}
      </g>
      <g className="lattice-linkers">
        {links.map((l) => (
          <circle key={`m${l.key}`} cx={(l.x1 + l.x2) / 2} cy={(l.y1 + l.y2) / 2} r={5} />
        ))}
      </g>
      <g className="lattice-nodes">
        {nodes.map((n) => (
          <rect key={n.key} x={n.x - 13} y={n.y - 13} width={26} height={26} rx={5} transform={`rotate(45 ${n.x} ${n.y})`} />
        ))}
      </g>
    </svg>
  );
}
