# sham435 — VH Video Studio

AI video generator landing experience: hero/model picker, how-it-works,
features, testimonials, FAQ, tools, and auth flows (login, register, MFA,
password reset) on a managed backend platform.

- **Live app:** https://vh-video-studio-copy-3e6c5f20.base44.app
- **Source app ID:** `6a27ed4c69b5aefaa5cde1b9` · **Deployed copy ID:** `6b1d6a5795db12303e6c5f20`
- **Source:** exported from the app workspace via the platform CLI `eject` (108 files), verified against the editor code APIs.

## Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite, React Router |
| Styling/UI | Tailwind CSS, Radix UI, Lucide icons, Framer Motion |
| Backend | Managed platform (`@base44/sdk`) — `User` entity only, no custom server functions |
| Tooling | `@base44/vite-plugin`, ESLint, PostCSS |

## Structure

```
base44/
  config.jsonc            # app/site config (build/serve commands)
  entities/
    User.jsonc            # User entity schema
src/
  main.jsx, App.jsx       # entry + routing (auth-gated)
  pages/                  # Home (landing), Login, Register, Mfa, OAuthConsent, password flows
  components/landing/     # Navbar, HeroSection, FeaturesSection, FAQSection, Footer, …
  api/                    # client.js (SDK client), entities.js, integrations.js
  lib/                    # AuthContext, app-params, query-client, utils
```

## Run locally

```bash
npm install
npx -y base44 login          # one-time browser device-auth
npx -y base44 dev --remote   # frontend against the deployed backend
# or plain Vite (backend via .env.local, see .env.example if present):
npm run dev                  # http://localhost:5173
```

> ⚠️ `--remote` writes hit live app data. For throwaway data use `base44 dev` (local backend) instead.

## Environment variables

| Variable | Purpose |
|---|---|
| `VITE_BASE44_APP_ID` | Application ID (public; set by the CLI/eject in `.env.local`) |
| `VITE_BASE44_BACKEND_URL` | SDK backend base URL |
| `VITE_BASE44_APP_BASE_URL` | Origin serving the hosted `/login` page (enables the Vite `/api` proxy) |
| `BASE44_LEGACY_SDK_IMPORTS` | Legacy import compatibility via the vite-plugin |

No secrets belong in env files — tokens are obtained at login and stored by the SDK in browser storage. Never commit a real access token.

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` / `lint:fix` | ESLint |
| `npm run typecheck` | `tsc -p ./jsconfig.json` |

## Deployment

Deploy from this clone with the platform CLI (`base44 deploy`, project is linked via `base44/.app.jsonc`), or publish from the editor. A deployed copy of this release is live at the URL above.
