// components/LegalPage.tsx — shared layout for Privacy Policy and Terms (content/legal/*.md)

import ReactMarkdown, { type Components } from 'react-markdown';
import type { LegalDoc } from '@/lib/content';

const markdownComponents: Components = {
  strong: ({ children }) => <b className="text-[18px] text-black">{children}</b>,
  em: ({ children }) => <i className="text-black font-semibold">{children}</i>,
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
      {children}
    </a>
  ),
  ol: ({ children }) => <ol className="list-decimal pl-8 mb-4 text-black">{children}</ol>,
  h1: ({ children }) => <h1 className="text-[28px] text-black">{children}</h1>,
  h2: ({ children }) => <h2 className="text-[24px] text-black mb-4 mt-8">{children}</h2>,
  p: ({ children }) => <p className="mb-4 text-slate-800 leading-relaxed">{children}</p>,
};

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <main className="min-h-screen bg-white px-6 py-24 md:px-20 text-gray-800 pt-[120px]">
      <section className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">{doc.title}</h1>
        <ReactMarkdown components={markdownComponents}>{doc.body}</ReactMarkdown>
      </section>
    </main>
  );
}
