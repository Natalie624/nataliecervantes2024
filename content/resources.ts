// content/resources.ts — cards on the /resources page, in display order.
// To add one: put the PDF in public/resources/ and add an entry here.

export type Resource = {
  title: string;
  description: string;
  file: string; // path under public/, e.g. /resources/my-guide.pdf
  gradientClass: string; // Tailwind gradient for the card
};

export const resources: Resource[] = [
  {
    title: 'Scrum Is Dead',
    description: 'How to lead product when AI agents write the code',
    file: '/resources/scrum-is-dead.pdf',
    gradientClass: 'bg-gradient-to-r from-blue-500 to-teal-500',
  },
  {
    title: 'The AI Product-Market Disconnect',
    description: 'How to build AI products people actually need',
    file: '/resources/product-market-disconnect.pdf',
    gradientClass: 'bg-gradient-to-r from-purple-500 to-cyan-500',
  },
  {
    title: 'Building a Disciplined Product Vision at Scale',
    description: 'How to say no, prioritize what matters, and protect your roadmap',
    file: '/resources/disciplined-product-vision-at-scale.pdf',
    gradientClass: 'bg-gradient-to-r from-purple-500 to-cyan-500',
  },
  {
    title: 'Read The Room: Decoding Your Stakeholders',
    description: 'How to welcome pushback, listen well, and uncover what people really want',
    file: '/resources/read-the-room.pdf',
    gradientClass: 'bg-gradient-to-r from-indigo-500 to-purple-500',
  },
];
