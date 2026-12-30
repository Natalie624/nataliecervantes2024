# nataliecervantes.com

Personal site for Natalie Cervantes. Next.js (App Router) + Tailwind, hosted on Netlify.
There is no CMS: all content lives in this repo and is edited here (often by Claude).

## Where content lives

| What | File(s) |
|---|---|
| Homepage hero (headline, intro, buttons) | `app/page.tsx` |
| Homepage sections below the hero | `content/home/*.md` — one file per section, shown in filename order (`01-…`, `02-…`) |
| Privacy Policy / Terms of Service | `content/legal/privacy-policy.md`, `content/legal/terms-of-service.md` |
| Resources page cards | `content/resources.ts`; the PDFs are in `public/resources/` |
| AI Playbook page (`/ai-playbook`, "Automating the Brain of Product Management") | text in `content/ai-playbook.ts`; illustrations in `components/ai-playbook/ConceptGraphics.tsx` |
| Nav links | `constants/index.ts` (`NavLinks`) |

`lib/content.ts` reads the Markdown files at build time. Pages never read files directly.

## Editing rules

- Change content files, not components, unless the request is about layout or design.
- Homepage section frontmatter: `title` (required); `ctaUrl` + `ctaLabel` for a link button,
  or `cta: calendly` + `ctaLabel` for the Book a Call button. The build fails if `title` is missing.
- Markdown supported in sections: paragraphs, **bold**, _italic_, links, bulleted and numbered lists.
- To add a section, add a new numbered file in `content/home/`. Renumber files to reorder.
- To add a resource: put the PDF in `public/resources/` (lowercase-hyphenated name) and add an
  entry to `content/resources.ts`. Gradient classes must be full Tailwind class names.
- `read-the-room.pdf` and `scrum-is-dead.pdf` are generated from the matching HTML files in `resources-src/`
  (not published). Edit the HTML, then print it to PDF with Chrome (no headers/footers) over the file in
  `public/resources/`.
- Images: save as `.webp`, about 1600px wide max, under ~200 KB, in `public/`. Don't commit large PNGs.
- Keep the voice: direct, plain, first person.
- Don't name employers' internal tools or confidential projects without Natalie's say-so.

## Checking changes

- `npm run dev` runs the site locally at http://localhost:3000.
- `npm run build` must pass before opening a pull request. It also regenerates the sitemap.
- `npx tsc --noEmit` type-checks. (`npm run lint` is broken on Next 16; use `npx eslint app components lib`.)
- Every pull request gets a Netlify Deploy Preview. Review there before merging to `main`.

## History

- Dec 2026: moved off Contentful. A full export (including the retired blog posts) is kept
  outside the repo. `/blogs/*` redirects to `/` (see `next.config.mjs`).
- Dec 2026: the Skills page became the AI Playbook; `/my-skills` redirects to `/ai-playbook`.
