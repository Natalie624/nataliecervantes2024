// lib/content.ts — reads the site's Markdown content files at build time.
// Content lives in /content (see CLAUDE.md). Pages import from here, never from fs directly.

import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const CONTENT_DIR = path.join(process.cwd(), 'content');

export type HomepageSectionData = {
  title: string;
  body: string; // Markdown
  ctaUrl?: string;
  ctaLabel?: string;
  cta?: 'calendly';
};

export type LegalDoc = {
  title: string;
  body: string; // Markdown
};

function readMarkdown(file: string) {
  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  if (typeof data.title !== 'string' || !data.title.trim()) {
    throw new Error(`${path.relative(process.cwd(), file)}: frontmatter "title" is required`);
  }
  return { data, content };
}

// Homepage sections render in filename order (01-…, 02-…).
export function getHomepageSections(): HomepageSectionData[] {
  const dir = path.join(CONTENT_DIR, 'home');
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => {
      const { data, content } = readMarkdown(path.join(dir, f));
      if (data.cta !== undefined && data.cta !== 'calendly') {
        throw new Error(`content/home/${f}: "cta" may only be "calendly"`);
      }
      return {
        title: data.title,
        body: content,
        ctaUrl: data.ctaUrl,
        ctaLabel: data.ctaLabel,
        cta: data.cta,
      };
    });
}

export function getLegalDoc(slug: 'privacy-policy' | 'terms-of-service'): LegalDoc {
  const { data, content } = readMarkdown(path.join(CONTENT_DIR, 'legal', `${slug}.md`));
  return { title: data.title, body: content };
}
