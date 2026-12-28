// components/ai-playbook/ConceptGraphics.tsx — line illustrations for the AI Playbook steps.
// Decorative only (aria-hidden): each card's title and text carry the meaning.

import type { PlaybookStep } from '@/content/ai-playbook';

const PURPLE = '#a855f7';
const CYAN = '#06b6d4';
const LINE = 'rgba(255,255,255,0.75)';
const FAINT = 'rgba(255,255,255,0.3)';

function Frame({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 240 160"
      className="w-full h-auto"
      aria-hidden="true"
      focusable="false"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={PURPLE} />
          <stop offset="100%" stopColor={CYAN} />
        </linearGradient>
      </defs>
      {children}
    </svg>
  );
}

const Arrowhead = ({ x, y, color = LINE }: { x: number; y: number; color?: string }) => (
  <path d={`M${x - 7} ${y - 6} L${x} ${y} L${x - 7} ${y + 6}`} stroke={color} strokeWidth={2} />
);

// 1. Meeting notes, user input and business needs converge into one inbox.
function Signals() {
  const g = 'url(#grad-signals)';
  return (
    <Frame id="grad-signals">
      {/* meeting notes */}
      <rect x="22" y="18" width="34" height="38" rx="5" stroke={LINE} strokeWidth={2} />
      <path d="M29 30h20M29 38h20M29 46h12" stroke={FAINT} strokeWidth={2} />
      {/* user feedback */}
      <path d="M22 70h34a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H36l-8 7v-7h-6a5 5 0 0 1-5-5V75a5 5 0 0 1 5-5z" stroke={LINE} strokeWidth={2} />
      <circle cx="30" cy="82" r="2" fill={LINE} />
      <circle cx="39" cy="82" r="2" fill={LINE} />
      <circle cx="48" cy="82" r="2" fill={LINE} />
      {/* business need */}
      <rect x="22" y="115" width="34" height="28" rx="5" stroke={LINE} strokeWidth={2} />
      <path d="M31 115v-5h16v5M22 127h34" stroke={LINE} strokeWidth={2} />
      {/* converging flows */}
      <path d="M66 37C110 37 112 80 146 80" stroke={g} strokeWidth={2} strokeDasharray="4 5" />
      <path d="M68 82H146" stroke={g} strokeWidth={2} strokeDasharray="4 5" />
      <path d="M66 129C110 129 112 80 146 80" stroke={g} strokeWidth={2} strokeDasharray="4 5" />
      {/* inbox */}
      <circle cx="180" cy="80" r="32" fill={g} opacity={0.18} />
      <circle cx="180" cy="80" r="24" stroke={g} strokeWidth={2.5} />
      <path d="M166 82h8l3 5h6l3-5h8v8a3 3 0 0 1-3 3h-22a3 3 0 0 1-3-3z" stroke="#fff" strokeWidth={2} />
      <path d="M169 82l3-11h16l3 11" stroke="#fff" strokeWidth={2} />
    </Frame>
  );
}

// 2. Messy input becomes neat requirement records, each linked to its source.
function Requirements() {
  const g = 'url(#grad-requirements)';
  return (
    <Frame id="grad-requirements">
      <path d="M18 50c8-12 14 10 22-2s14 12 22 0 12 8 18 2" stroke={FAINT} strokeWidth={2} />
      <path d="M22 80c6 10 12-12 20-2s10 14 18 2 10-8 20 4" stroke={FAINT} strokeWidth={2} />
      <path d="M16 112c10-10 14 8 24-2s12 10 20 0 8-6 14 2" stroke={FAINT} strokeWidth={2} />
      <path d="M92 81h28" stroke={LINE} strokeWidth={2} />
      <Arrowhead x={121} y={81} />
      {[26, 66, 106].map((y, i) => (
        <g key={y}>
          <rect x="138" y={y} width="86" height="30" rx="7" stroke={g} strokeWidth={2} fill="rgba(255,255,255,0.04)" />
          <circle cx="151" cy={y + 15} r="4" fill={i === 2 ? PURPLE : CYAN} />
          <path d={`M162 ${y + 15}h${i === 1 ? 30 : 38}`} stroke={LINE} strokeWidth={2} />
          {/* source link */}
          <path d={`M207 ${y + 11}h7v7M214 ${y + 11}l-7 7`} stroke={FAINT} strokeWidth={1.75} />
        </g>
      ))}
    </Frame>
  );
}

// 3. A document that keeps a history of versions and cites its sources.
function LivingPrd() {
  const g = 'url(#grad-living-prd)';
  return (
    <Frame id="grad-living-prd">
      <rect x="56" y="16" width="92" height="128" rx="9" stroke={g} strokeWidth={2.5} fill="rgba(255,255,255,0.04)" />
      <path d="M70 36h46" stroke="#fff" strokeWidth={4} />
      {[
        [56, 52],
        [70, 44],
        [84, 58],
        [98, 40],
        [112, 50],
        [126, 30],
      ].map(([y, w]) => (
        <g key={y}>
          <path d={`M70 ${y}h${w}`} stroke={FAINT} strokeWidth={2} />
          {(y === 56 || y === 84 || y === 112) && <circle cx={70 + w + 7} cy={y} r="3" fill={CYAN} />}
        </g>
      ))}
      {/* version history */}
      <path d="M190 30v100" stroke={FAINT} strokeWidth={2} />
      <circle cx="190" cy="36" r="6" stroke={LINE} strokeWidth={2} fill="#2e1065" />
      <circle cx="190" cy="72" r="6" stroke={LINE} strokeWidth={2} fill="#2e1065" />
      <circle cx="190" cy="112" r="9" fill={g} />
      <path d="M186 112l3 3 5-6" stroke="#fff" strokeWidth={2} />
      <path d="M152 112h26" stroke={g} strokeWidth={2} strokeDasharray="3 4" />
    </Frame>
  );
}

// 4. AI proposes; a person approves or rejects each suggestion.
function Judgment() {
  const g = 'url(#grad-judgment)';
  return (
    <Frame id="grad-judgment">
      <rect x="16" y="50" width="60" height="60" rx="16" stroke={g} strokeWidth={2.5} fill="rgba(255,255,255,0.04)" />
      <path d="M46 62c2 10 6 14 16 18-10 4-14 8-16 18-2-10-6-14-16-18 10-4 14-8 16-18z" fill={g} />
      {[
        { y: 36, ok: true },
        { y: 71, ok: true },
        { y: 106, ok: false },
      ].map(({ y, ok }) => (
        <g key={y} opacity={ok ? 1 : 0.4}>
          <path d={`M80 80C88 80 86 ${y + 9} 94 ${y + 9}`} stroke={FAINT} strokeWidth={1.5} />
          <rect x="96" y={y} width="50" height="18" rx="5" stroke={LINE} strokeWidth={2} />
          <path d={`M104 ${y + 9}h22`} stroke={FAINT} strokeWidth={2} />
          {ok ? (
            <path d={`M132 ${y + 9}l3 3 5-6`} stroke={CYAN} strokeWidth={2} />
          ) : (
            <path d={`M132 ${y + 5}l7 8M139 ${y + 5}l-7 8`} stroke={LINE} strokeWidth={2} />
          )}
        </g>
      ))}
      <path d="M152 80h12" stroke={LINE} strokeWidth={2} />
      <Arrowhead x={166} y={80} />
      {/* person deciding */}
      <circle cx="196" cy="64" r="13" stroke={LINE} strokeWidth={2} />
      <path d="M174 108a22 22 0 0 1 44 0" stroke={LINE} strokeWidth={2} />
      <circle cx="214" cy="104" r="11" fill={g} />
      <path d="M209 104l3.5 3.5 6-7" stroke="#fff" strokeWidth={2} />
    </Frame>
  );
}

// 5. A ranked list becomes a roadmap timeline.
function Roadmap() {
  const g = 'url(#grad-roadmap)';
  return (
    <Frame id="grad-roadmap">
      {[
        { y: 30, w: 80 },
        { y: 58, w: 64 },
        { y: 86, w: 50 },
        { y: 114, w: 36 },
      ].map(({ y, w }, i) => (
        <g key={y}>
          <circle cx="22" cy={y + 8} r="7" stroke={i === 0 ? CYAN : FAINT} strokeWidth={2} />
          <rect x="36" y={y} width={w} height="16" rx="8" fill={i === 0 ? g : 'none'} stroke={i === 0 ? 'none' : LINE} strokeWidth={2} />
        </g>
      ))}
      <path d="M126 80h12" stroke={LINE} strokeWidth={2} />
      <Arrowhead x={140} y={80} />
      {/* timeline */}
      <path d="M150 132h76" stroke={LINE} strokeWidth={2} />
      {[150, 175, 200, 225].map((x) => (
        <path key={x} d={`M${x} 128v8`} stroke={LINE} strokeWidth={2} />
      ))}
      <rect x="150" y="36" width="40" height="14" rx="7" fill={g} />
      <rect x="166" y="62" width="44" height="14" rx="7" stroke={LINE} strokeWidth={2} />
      <rect x="186" y="88" width="38" height="14" rx="7" stroke={FAINT} strokeWidth={2} />
      <path d="M160 26v100" stroke={CYAN} strokeWidth={1.5} strokeDasharray="3 4" />
    </Frame>
  );
}

// 6. An orchestrator hands work to several coding agents, and the result ships.
function Agents() {
  const g = 'url(#grad-agents)';
  const agents: [number, number][] = [
    [36, 34],
    [24, 92],
    [56, 136],
    [130, 26],
    [138, 134],
  ];
  return (
    <Frame id="grad-agents">
      {agents.map(([x, y]) => (
        <path key={`l${x}`} d={`M92 80L${x} ${y}`} stroke={FAINT} strokeWidth={1.75} strokeDasharray="3 4" />
      ))}
      {agents.map(([x, y]) => (
        <g key={`a${x}`}>
          <circle cx={x} cy={y} r="14" fill="#2e1065" stroke={LINE} strokeWidth={2} />
          <path d={`M${x - 3} ${y - 5}l-5 5 5 5M${x + 3} ${y - 5}l5 5-5 5`} stroke={LINE} strokeWidth={1.75} />
        </g>
      ))}
      <circle cx="92" cy="80" r="30" fill={g} opacity={0.18} />
      <circle cx="92" cy="80" r="22" fill={g} />
      <path d="M92 66c1.5 8 4.5 11 12.5 14-8 3-11 6-12.5 14-1.5-8-4.5-11-12.5-14 8-3 11-6 12.5-14z" fill="#fff" />
      <path d="M122 80h46" stroke={g} strokeWidth={2.5} />
      <Arrowhead x={170} y={80} color={CYAN} />
      <rect x="180" y="58" width="44" height="44" rx="11" stroke={g} strokeWidth={2.5} fill="rgba(255,255,255,0.04)" />
      <path d="M192 80l7 7 13-14" stroke="#fff" strokeWidth={2.5} />
    </Frame>
  );
}

const graphics: Record<PlaybookStep['graphic'], () => React.JSX.Element> = {
  signals: Signals,
  requirements: Requirements,
  'living-prd': LivingPrd,
  judgment: Judgment,
  roadmap: Roadmap,
  agents: Agents,
};

export default function ConceptGraphic({ name }: { name: PlaybookStep['graphic'] }) {
  const Graphic = graphics[name];
  return <Graphic />;
}
