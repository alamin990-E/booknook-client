<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# BookNook Client

Next.js client for BookNook, a community online library (browse / add / borrow / return books). Plain JavaScript, `src/` dir, no TypeScript. The backend is a **separate Express + MongoDB repo** (deployed; see `NEXT_PUBLIC_API_URL` in `.env`) — it is not in this workspace.

## Commands

- `npm run dev` — dev server (Turbopack) at http://localhost:3000
- `npm run lint` — bare `eslint` (flat config `eslint.config.mjs`, `eslint-config-next/core-web-vitals`)
- `npm run build` — production build; `npm start` serves it

Verification loop is `npm run lint` → `npm run build`. There is **no test framework, no CI, no Prettier, no pre-commit hooks** (no `.github/`, no test/lint-formatter config), and in Next 16 `next lint` is removed and `next build` no longer lints. Package manager is npm (`package-lock.json`).

**Build quirk:** `next build` exits 0 but prints scary `Error fetching books/borrows: Dynamic server usage ...` stack traces — pages wrap data fetching in try/catch and rethrow, which just forces those routes dynamic (they show `ƒ` in the output). Lint/build were both clean as of the last commit; don't chase those traces or assume the build failed.

## Data flow (the part you can't guess)

- All data comes from the external API: `fetch(\`${process.env.NEXT_PUBLIC_API_URL}/books\` ...)` with `cache: "no-store"` — see `src/app/books/page.jsx`, `books/[id]/page.jsx`, `my-books/page.jsx`, `my-borrows/page.jsx`, `components/NewArrivals.jsx`.
- `.env` points `NEXT_PUBLIC_API_URL` at the **deployed** backend, so `npm run dev` works with live data and mutations hit production — be careful running CRUD from a dev session.
- Authenticated API calls send `authorization: Bearer <token>`: server pages use `getTokenFromServer()` (`src/lib/getTokenFromServer.js`), client components use `getTokenFormClient()` — note the **filename typo "Form"**, it's real, import it exactly as-is.
- Cover images are uploaded client-side straight to ImgBB (`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`) in `AddBook.jsx` / `EditMybookButton.jsx`.
- Route protection lives in `src/proxy.js` — **Next 16 renamed middleware to Proxy** (`proxy.js` at `src/` level, same convention as middleware). It's an optimistic session-cookie check with a matcher for `/add-book`, `/my-books`, `/my-borrows`, `/my-profile`, `/books/:path*`; exact `/books` is explicitly exempt (book list is public, book details require login). It sets `callbackUrl`, which the login/register pages preserve after sign-in. **Add new private routes to this matcher.**

## Routes

`/`, `/books`, `/books/[id]`, `/add-book`, `/my-books`, `/my-borrows`, `/my-profile`, `(auth)/login`, `(auth)/register`, `/api/auth/[...all]`, plus per-route `loading.jsx` files. Home (`src/app/page.js`) renders `BannerSlider` (from `components/Banner.jsx`), `NewArrivals` (Suspense-wrapped), `OurMission`, `HowToBorrow`.

## Auth (better-auth) — copy the existing pattern, don't invent one

- Server: `src/lib/auth.js` (`betterAuth` + `mongodbAdapter` → MongoDB db `booknook-auth`, plus `jwt()` plugin and JWT `cookieCache`), handler at `src/app/api/auth/[...all]/route.js` (`toNextJsHandler(auth)`).
- Client: `src/lib/auth-client.js` (`createAuthClient` from `better-auth/react` + `jwtClient()`), used via `authClient.useSession()`, `signIn.email`, `signUp.email`, `signIn.social`, `authClient.token()` — see `Navbar.jsx`, `UserDropdown.jsx`, `LoginForm.jsx`, `Register.jsx`.
- Env keys in `.env` (auto-loaded; build prints `Environments: .env`): `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `MONGODB_URI`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_IMGBB_API_KEY`. Note it's `BETTER_AUTH_URL`, **not** `NEXT_PUBLIC_BETTER_AUTH_URL`; `auth-client.js` passes it as `baseURL` from client code, where only `NEXT_PUBLIC_*` vars get inlined — don't rename env vars without re-checking that file.
- Gotcha: `@better-auth/mongo-adapter` is imported directly in `src/lib/auth.js` but is **not** in `package.json` — it arrives transitively via `better-auth`. If it ever fails to resolve, add it as an explicit dependency.

## Stack & config quirks

- **Next.js 16.4.6** App Router, React 19.3.0, React Compiler enabled (`reactCompiler: true`). `next.config.mjs`: `cacheComponents: false`, `images.unoptimized` with all remote hosts allowed, Turbopack rule mapping `*.css` → `@tailwindcss/turbopack`.
- Bundled Next docs live in `node_modules/next/dist/docs/01-app/` — consult them (esp. `01-getting-started/06-fetching-data.md`, `16-proxy.md`) before adding pages, routes, or data fetching; this Next version differs from your training data.
- **Tailwind CSS 4.3.3**, CSS-first config in `src/app/globals.css` (no `tailwind.config`). Dark mode: class-based via `@custom-variant dark (&:where(.dark, .dark *))` — that directive lives in globals.css, don't recreate it.
- **daisyUI 5** is loaded (`@plugin "daisyui"` in globals.css) and used for utility classes (e.g. `btn btn-square` in the Navbar). Shared button styling is `.custom-btn` / `.btn-original` / `.btn-outline-custom` in globals.css — that's what Navbar/Footer/auth pages use. Section helpers: `.section-heading`, `.section-text`.
- Fonts via `next/font/google`: Inter (`--font-inter`) + Plus Jakarta Sans (`--font-jakarta`); Tailwind `--font-sans` / `--font-heading` map to them. Brand accent is hardcoded orange `#F97316`.
- **shadcn** is configured (`components.json`: style `base-nova`, `tsx: false`, `rsc: true`, Base UI + cva, `iconLibrary: lucide`) but **no components generated** — `src/components/ui/` and `src/lib/utils.js` do not exist and nothing imports them (the `cn` npm package is installed but unused). `npx shadcn add ...` would create them per the aliases in components.json.
- Icons: `react-icons` and `lucide-react` are both in active use; shadcn's default icon lib is lucide.
- `@/*` → `./src/*` (`jsconfig.json`).

## Conventions

- Server Components by default; add `"use client"` only where hooks/browser APIs are needed. Existing client components: all auth/UI-interactive ones (Navbar, forms, buttons, cards, Banner, BooksFilterList, MyProfile, ThemeProvider).
- Root layout `src/app/layout.js` wraps everything in `next-themes` `ThemeProvider` (`attribute="class"`, light default) plus react-hot-toast `<Toaster>` — reuse `authClient`, `useTheme`, and `toast` rather than adding new providers.
- Filename typos are load-bearing: `getTokenFormClient.js`, `DeletMyBookButton.jsx`, `EditMybookButton.jsx`. Don't "fix" them without updating every import.
- `README.md` documents features/tech stack/live URL but has **no setup or env instructions** — trust the code and this file over it.
- The `nextjs-agent-rules` block at the top is rewritten by `next dev`; leave it in place and commit it with your changes.
