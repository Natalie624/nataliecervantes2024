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
    title: 'The AI Product-Market Disconnect',
    description: 'How to build AI products people actually need',
    file: '/resources/product-market-disconnect.pdf',
    gradientClass: 'bg-gradient-to-r from-purple-500 to-cyan-500',
  },
  {
    title: 'Building a Disciplined Product Vision at Scale',
    description: 'PDF Guide',
    file: '/resources/disciplined-product-vision-at-scale.pdf',
    gradientClass: 'bg-gradient-to-r from-purple-500 to-cyan-500',
  },
  {
    title: 'Case Study: FineTune AI',
    description: 'PDF Guide',
    file: '/resources/case-study-finetune-ai.pdf',
    gradientClass: 'bg-gradient-to-r from-blue-500 to-teal-500',
  },
  {
    title: 'Read The Room: Decoding Your Stakeholders',
    description: 'PDF Guide',
    file: '/resources/read-the-room.pdf',
    gradientClass: 'bg-gradient-to-r from-indigo-500 to-purple-500',
  },
];
