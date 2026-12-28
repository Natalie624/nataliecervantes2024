// app/ai-playbook/page.tsx — "Automating the brain of product management".
// Text lives in content/ai-playbook.ts; graphics in components/ai-playbook/ConceptGraphics.tsx.

import type { Metadata } from 'next';
import PlaybookCarousel from '@/components/ai-playbook/PlaybookCarousel';
import { playbookIntro, playbookSteps } from '@/content/ai-playbook';

const title = 'AI Playbook: Automating the Brain of Product Management | Natalie Cervantes';

export const metadata: Metadata = {
  title,
  description: playbookIntro.description,
  openGraph: {
    title,
    description: playbookIntro.description,
    url: '/ai-playbook',
    siteName: 'Natalie Cervantes',
    type: 'website',
    // A page-level openGraph replaces the site's, so point at the shared preview image (app/opengraph-image.jpg).
    images: [
      {
        url: '/opengraph-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Natalie Cervantes, Product Leadership for the AI Era. Technical Product Leader, AI Platforms.',
      },
    ],
  },
};

export default function AIPlaybookPage() {
  const { heading, subheading, description } = playbookIntro;

  return (
    <main className="min-h-screen w-full bg-violet-950 pt-[130px] pb-16 flex items-center">
      <div className="w-full min-w-0 max-w-7xl mx-auto px-6 md:px-16 flex flex-col gap-12">
        <header className="flex flex-col items-center gap-4 text-center">
          <h1 className="font-semibold text-white text-[34px] md:text-[50px] leading-tight">
            {heading.before}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              {heading.highlight}
            </span>{' '}
            {heading.after}
          </h1>
          <p className="text-[20px] md:text-[24px] font-semibold text-gray-200">{subheading}</p>
          <p className="max-w-3xl text-gray-400 text-[17px] md:text-[19px]">{description}</p>
        </header>

        <PlaybookCarousel steps={playbookSteps} />
      </div>
    </main>
  );
}
