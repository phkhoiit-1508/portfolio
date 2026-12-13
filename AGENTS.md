<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portfolio

Single-page portfolio landing site for Pham Hung Khoi (Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS v4, lucide-react). Deployed on Vercel.

## Commands
- `npm run dev` — dev server
- `npm run check` — lint + typecheck + build

## Structure
- `src/app/` — layout, page, `globals.css` (theme tokens + animation classes)
- `src/components/portfolio/data.ts` — all content (profile, experience, projects, skills)
- `src/components/portfolio/<section>.tsx` — one file per section; `client.tsx` holds the interactive pieces; `ui.tsx` shared helpers

## Code Style
- TypeScript strict, no `any`; named exports; 2-space indentation
- Tailwind utilities; inline styles only for dynamic values; mobile-first
