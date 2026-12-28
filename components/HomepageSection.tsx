// components/HomepageSection.tsx — one homepage section, rendered from content/home/*.md

import Link from 'next/link';
import ReactMarkdown, { type Components } from 'react-markdown';
import CalendlyButton from '@/components/CalendlyButton';
import type { HomepageSectionData } from '@/lib/content';

const markdownComponents: Components = {
  strong: ({ children }) => <b className="text-[18px] text-violet-500">{children}</b>,
  em: ({ children }) => <i className="text-white font-semibold">{children}</i>,
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
      {children}
    </a>
  ),
  ul: ({ children }) => <ul className="list-disc pl-8 mb-4 text-white text-left">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal pl-8 mb-4 text-white text-left">{children}</ol>,
  li: ({ children }) => <li className="text-left mb-1">{children}</li>,
  h1: ({ children }) => <h1 className="text-[28px] text-white">{children}</h1>,
  h2: ({ children }) => <h2 className="text-[24px] text-violet-500 mb-4 mt-8">{children}</h2>,
  p: ({ children }) => <p className="mb-4 text-white leading-relaxed">{children}</p>,
};

const ctaClasses =
  'rounded-[20px] bg-blue-500 hover:bg-blue-400 px-5 py-3 text-white text-base inline-flex items-center justify-center';

export default function HomepageSection({ section }: { section: HomepageSectionData }) {
  const { title, body, ctaUrl, ctaLabel, cta } = section;

  return (
    <section className="w-full bg-zinc-950 py-16 md:py-24">
      <div className="container mx-auto px-6 md:px-10 lg:px-16 flex flex-col md:flex-row items-center gap-10">
        <div className="w-full flex flex-col mx-0 text-left">
          <h2 className="text-white font-semibold leading-tight text-3xl md:text-5xl">{title}</h2>

          <div className="mt-6 text-white font-family-inter mx-auto max-w-3xl [&_ul]:text-left [&_ol]:text-left [&_li]:text-left">
            <ReactMarkdown components={markdownComponents}>{body}</ReactMarkdown>
          </div>

          <div className="mt-8 justify-center flex">
            {ctaUrl ? (
              <Link href={ctaUrl} className={ctaClasses}>
                {ctaLabel || 'Learn More'}
              </Link>
            ) : cta === 'calendly' ? (
              <CalendlyButton label={ctaLabel || 'Book a Call'} className={ctaClasses} />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
