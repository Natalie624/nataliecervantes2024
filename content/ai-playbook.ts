// content/ai-playbook.ts — the AI Playbook page: "Automating the brain of product management".
// Each step is one card in the carousel, in order. `graphic` picks the illustration
// from components/ai-playbook/ConceptGraphics.tsx.

export type PlaybookStep = {
  graphic: 'signals' | 'requirements' | 'living-prd' | 'judgment' | 'roadmap' | 'agents';
  title: string;
  body: string;
};

export const playbookIntro = {
  heading: { before: 'Automating the', highlight: 'Brain', after: 'of Product Management' },
  subheading: 'AI holds the context. I make the calls.',
  description:
    'Product knowledge shouldn’t live in one person’s head. Here’s how I take an idea from first signal to shipped code, with AI doing the heavy lifting and people making the decisions.',
};

export const playbookSteps: PlaybookStep[] = [
  {
    graphic: 'signals',
    title: 'Capture every signal',
    body: 'Meeting notes, customer feedback and business needs land in one place, instead of scattered across docs, chat threads and someone’s memory.',
  },
  {
    graphic: 'requirements',
    title: 'Turn noise into clear requirements',
    body: 'Each signal becomes a small, clear requirement with its source attached, so every “why” can be traced back to where it came from.',
  },
  {
    graphic: 'living-prd',
    title: 'Keep a living PRD',
    body: 'One source of truth that updates as decisions are made. It keeps its history and citations, so it never goes stale.',
  },
  {
    graphic: 'judgment',
    title: 'Keep humans in the loop',
    body: 'AI researches, drafts and flags conflicts. I make the call, and nothing changes without approval.',
  },
  {
    graphic: 'roadmap',
    title: 'Prioritize and roadmap',
    body: 'Approved work is checked against business goals and sorted by how certain we are about it. What’s ready to build goes straight to the agents.',
  },
  {
    graphic: 'agents',
    title: 'Orchestrate agents to ship',
    body: 'Development agents pick up work from the backlog, with tests, automated checks and code review before anything ships.',
  },
];
