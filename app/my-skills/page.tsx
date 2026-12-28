// app/my-skills/page.tsx — "Automating the brain of product management".
// Text lives in content/skills.ts; graphics in components/skills/ConceptGraphics.tsx.

import type { Metadata } from 'next';
import SkillsCarousel from '@/components/skills/SkillsCarousel';
import { skillSteps, skillsIntro } from '@/content/skills';

export const metadata: Metadata = {
  title: 'Automating the Brain of Product Management | Natalie Cervantes',
  description: skillsIntro.description,
};

export default function SkillsPage() {
  const { heading, subheading, description } = skillsIntro;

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

        <SkillsCarousel steps={skillSteps} />
      </div>
    </main>
  );
}
