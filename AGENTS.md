<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# BookNook Client

Next.js client for BookNook, a small community online library (add / borrow / return books). Early stage: the home page renders an essentially empty `<div>`, and none of the linked routes exist yet.

## Commands

- `npm run dev` — dev server (Turbopack) at http://localhost:3000
- `npm run build` / `npm start` — production build / serve it
- `npm run lint` — bare `eslint` with flat config `eslint.config.mjs` (`eslint-config-next/core-web-vitals`); passes clean today — use it as the baseline check

There is **no test framework and no CI** (no `.github/`, no test config). In Next 16 `next lint` is removed and `next build` no longer lints, so the entire verification loop is `npm run lint` → `npm run build`. Package manager is npm (`package-lock.json`).

## Stack

- **Next.js 16.4.6** App Router, `src/` dir, plain JavaScript (no TypeScript). React 19.3.0 with the React Compiler enabled (`reactCompiler: true` in `next.config.mjs` + `babel-plugin-react-compiler`).
- `next.config.mjs`: `cacheComponents: true`, `partialPrefetching: true`, Turbopack rule mapping `*.css` → `@tailwindcss/turbopack`. `cacheComponents` changes data-fetching/fetch semantics — check this Next version's bundled docs in `node_modules/next/dist/docs/01-app` (for `cacheComponents`, `partialPrefetching`, route/data conventions) before adding pages, routes, or async data.
- **Tailwind CSS 4.3.3**, CSS-first config in `src/app/globals.css` (no `tailwind.config`); dark mode is class-based (`.dark` + `@custom-variant dark (&:is(.dark *))`). `next-themes`, `swiper`, `react-hot-toast`, and `lucide-react` are installed but imported **nowhere** in `src/` — don't assume they're wired: there's no `ThemeProvider`, and the Navbar theme icon currently has no toggle handler.
- **shadcn** (`components.json`: style `base-nova`, `tsx: false`, `rsc: true`, Base UI primitives + cva): UI components go in `src/components/ui`. `cn` is a real npm dependency — `@/lib/utils.js` re-exports `cn` from the `cn` package; do **not** add `clsx`/`tailwind-merge`.
- Fonts via `next/font/google`: Inter (`--font-inter`) + Plus Jakarta Sans (`--font-jakarta`); Tailwind `--font-sans` / `--font-heading` map to them. Brand accent is hardcoded orange `#F97316`.
- Icons in use: `react-icons` + `@base-ui/react`; `lucide-react` only via shadcn defaults.
- `@/*` → `./src/*` (`jsconfig.json`).

## Project state & conventions

- Routes linked from `src/components/Navbar.jsx` don't exist yet: `/all-books` (the href is currently `/all- books` with a stray space — fix it when building that route), `/add-book`, `/my-books`, `/my-borrows`, `/login`, `/register`.
- Key files: `src/app/layout.js` (root layout: fonts, metadata, renders `Navbar`), `src/app/page.js` (home), `src/components/Navbar.jsx` + `NavLinks.jsx` (both `"use client"`), `src/components/ui/button.jsx`.
- Server Components by default; add `"use client"` only where hooks/browser APIs are needed (`useState`, `usePathname`).
- Reuse `Button` / `buttonVariants` from `@/components/ui/button`; compose classes with `cn(buttonVariants({ ... }), "...")` as the Navbar does. Don't fork `src/components/ui/*` for one-off styling — pass `className`.
- `README.md` is stock create-next-app and stale (mentions Geist fonts and `app/` without `src/`) — trust the code, not the README.
- The `nextjs-agent-rules` block at the top is rewritten by `next dev`; leave it in place and commit it with your changes.
