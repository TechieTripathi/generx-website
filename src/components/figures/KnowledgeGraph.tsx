import React from 'react';

type Kind = 'event' | 'place' | 'person';

const nodes: Record<string, { x: number; y: number; name: string; kind: Kind }> = {
  uprising: { x: 310, y: 205, name: 'Uprising of 1857', kind: 'event' },
  jhansi: { x: 130, y: 115, name: 'Jhansi', kind: 'place' },
  lakshmibai: { x: 110, y: 290, name: 'Rani Lakshmibai', kind: 'person' },
  kanpur: { x: 310, y: 60, name: 'Kanpur', kind: 'place' },
  nana: { x: 490, y: 90, name: 'Nana Sahib', kind: 'person' },
  delhi: { x: 525, y: 225, name: 'Delhi', kind: 'place' },
  zafar: { x: 475, y: 340, name: 'Bahadur Shah Zafar', kind: 'person' },
  lucknow: { x: 280, y: 350, name: 'Lucknow', kind: 'place' },
};

const links = [
  ['uprising', 'jhansi'],
  ['jhansi', 'lakshmibai'],
  ['uprising', 'kanpur'],
  ['kanpur', 'nana'],
  ['uprising', 'delhi'],
  ['delhi', 'zafar'],
  ['uprising', 'lucknow'],
  ['uprising', 'lakshmibai'],
  ['uprising', 'nana'],
  ['uprising', 'zafar'],
];

/** An example of how facts are linked. White is an event, a ring is a place and grey is a person. Blue and amber are left out because they mean machine and person-checked elsewhere. */
export const KnowledgeGraph: React.FC<{ alt?: string; className?: string }> = ({ alt, className = '' }) => (
  <svg
    viewBox="0 0 632 412"
    className={`block h-full w-full bg-night ${className}`}
    role={alt ? 'img' : undefined}
    aria-label={alt}
    aria-hidden={alt ? undefined : true}
  >
    {links.map(([a, b]) => (
      <line key={a + b} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke="#5a636d" strokeWidth={2.5} />
    ))}
    {Object.values(nodes).map(({ x, y, name, kind }) => (
      <g key={name}>
        <circle
          cx={x}
          cy={y}
          r={kind === 'event' ? 16 : 10}
          fill={kind === 'event' ? '#fff' : kind === 'place' ? '#0B0D10' : '#8E96A0'}
          stroke={kind === 'place' ? '#fff' : 'none'}
          strokeWidth={3}
        />
        <text
          x={x}
          y={y + (kind === 'event' ? 38 : 32)}
          textAnchor="middle"
          fontSize={18}
          fontWeight={kind === 'event' ? 600 : 400}
          fill="#fff"
          stroke="#0B0D10"
          strokeWidth={5}
          paintOrder="stroke"
        >
          {name}
        </text>
      </g>
    ))}
  </svg>
);
