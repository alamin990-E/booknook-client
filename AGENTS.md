<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# BookNook Client

Next.js client for BookNook, a small community online library (add / borrow / return books). Plain JavaScript, `src/` dir, no TypeScript.

## Commands

- `npm run dev` — dev server (Turbopack) at http://localhost:3000
- `npm run lint` — bare `eslint` (flat config `eslint.config.mjs`, `eslint-config-next/core-web-vitals`)
- `npm run build` — production build; `npm start` serves it

There is **no test framework and no CI** (no `.github/`, no test config). In Next 16 `next lint` is removed and `next build` no longer lints, so the entire verification loop is `npm run lint` → `npm run build`. Both pass clean as of the last commit. Package manager is npm (`package-lock.json`).

## Stack & config quirks

- **Next.js 16.4.6** App Router, React 19.3.0, React Compiler enabled (`reactCompiler: true`).
- `next.config.mjs`: `cacheComponents: true`, `partialPrefetching: true` (these change data-fetching/fetch semantics — check this version's bundled docs in `node_modules/next/dist/docs/01-app` before adding pages, routes, or async data), `images.unoptimized` with all remote hosts allowed, Turbopack rule mapping `*.css` → `@tailwindcss/turbopack`.
- **Tailwind CSS 4.3.3**, CSS-first config in `src/app/globals.css` (no `tailwind.config`). Dark mode: class-based via `@custom-variant dark (&:where(.dark, .dark *))` — note `@custom-variant` lives in globals.css, don't recreate it.
- **daisyUI 5** is loaded (`@plugin "daisyui"` in globals.css) and used for utility classes (e.g. `btn btn-square` in the Navbar).
- Shared button styling is the `.custom-btn` / `.btn-original` / `.btn-outline-custom` classes in globals.css — that's what Navbar/Footer/auth pages use.
- **shadcn** is configured (`components.json`: style `base-nova`, `tsx: false`, `rsc: true`, Base UI + cva, `iconLibrary: lucide`) but **no components have been generated yet** — `src/components/ui/` and `src/lib/utils.js` do not exist, and nothing imports them. The `cn` npm package is installed but unused so far. Running `npx shadcn add ...` will create `src/components/ui/*` and `src/lib/utils.js` per the aliases in components.json.
- Fonts via `next/font/google`: Inter (`--font-inter`) + Plus Jakarta Sans (`--font-jakarta`); Tailwind `--font-sans` / `--font-heading` map to them. Brand accent is hardcoded orange `#F97316`.
- Icons: `react-icons` and `lucide-react` are both in active use; shadcn's default icon lib is lucide.
- `@/*` → `./src/*` (`jsconfig.json`).

## Auth (better-auth)

Auth is wired end to end — don't guess the pattern, copy it:

- Server: `src/lib/auth.js` (`betterAuth` + `mongodbAdapter` → MongoDB db `booknook-auth`), handler at `src/app/api/auth/[...all]/route.js` (`toNextJsHandler(auth)`).
- Client: `src/lib/auth-client.js` (`createAuthClient` from `better-auth/react`), used via `authClient.useSession()`, `signIn.email`, `signUp.email`, `signIn.social` — see `src/components/Navbar.jsx`, `UserDropdown.jsx`, and the pages in `src/app/(auth)/`.
- Env vars are in `.env` (loaded automatically; build prints `Environments: .env`): `BETTER_AUTH_SECRET`, `NEXT_PUBLIC_BETTER_AUTH_URL`, `MONGODB_URI`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.
- Gotcha: `@better-auth/mongo-adapter` is imported directly in `src/lib/auth.js` but is **not** in `package.json` — it arrives transitively via `better-auth`. If it ever fails to resolve, add it as an explicit dependency.

## Project state

- Routes that exist: `/`, `/books`, `/login`, `/register`, `/my-profile`, `/api/auth/[...all]`. Still **missing** (linked or stubbed but no route file): `/add-book`, `/my-books`, `/my-borrows` — components for some exist unwired (`src/components/Addbook.jsx`, `BookDetails.jsx`, `MyBorrow.jsx` are untracked WIP and not rendered by any route; `page.js` imports `Addbook`/`BookDetails` but renders neither).
- Home page (`src/app/page.js`) renders `BannerSlider` (swiper), `HowToBorrow`, `OurMission`.
- No data layer yet: nothing in `src/` calls `fetch()` — book CRUD/API base URL is still to be built.
- Server Components by default; add `"use client"` only where hooks/browser APIs are needed (`useState`, `useTheme`, `usePathname`).
- Root layout `src/app/layout.js` wraps everything in `next-themes` `ThemeProvider` (`attribute="class"`, light default) plus react-hot-toast `<Toaster>` — use `authClient`, `useTheme`, and `toast` rather than adding new providers.
- `README.md` is stock create-next-app and stale (mentions Geist fonts and `app/` without `src/`) — trust the code, not the README.
- The `nextjs-agent-rules` block at the top is rewritten by `next dev`; leave it in place and commit it with your changes.
