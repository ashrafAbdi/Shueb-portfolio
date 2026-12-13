# Shueb Abdirizak | Software Developer

Professional developer portfolio for **Shueb Abdirizak**.

## Developer

Shueb Abdirizak  
Software Developer / Frontend Developer

## Technology stack

### Frontend
- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- shadcn/ui

### Planned backend
- Node.js
- Express
- TypeScript
- MongoDB Atlas

### Planned testing
- Vitest
- Playwright
- Supertest

## Project structure

- `client/` — public portfolio frontend
- `server/` — future Express API (not started)
- `docs/` — architecture and requirements

## Local development

```bash
cd client
npm install
npm run dev
```

Other client scripts:

```bash
npm run build
npm run lint
npm run preview
```

## Environment variables

Copy `client/.env.example` to `client/.env.local` when you need local overrides.

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | No | Public base URL of the future contact API (no trailing slash). |

`VITE_*` values are embedded in the client bundle. Do not put secrets in them.

Without `VITE_API_URL`, the contact form still validates input and reports that the API is not connected. Message delivery requires a future backend (or email service) that accepts `POST /api/contact`.

## Deploy on Vercel

The site is a static Vite app under `client/`.

1. Import the GitHub repository in Vercel.
2. Set **Root Directory** to `client`.
3. Use these settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install` (default)
4. Leave environment variables empty for a frontend-only deploy.
5. When a contact API exists, add `VITE_API_URL` in the Vercel project settings and redeploy.

`client/vercel.json` sets security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`). SPA hash links do not need rewrite rules.

Custom domains can be attached in Vercel when ready.

## Current status

PORT-004 public portfolio is on `main`.

PORT-005 prepares deployment:

- Vercel root/build/output documentation
- Optional `VITE_API_URL` example env file
- Open Graph and Twitter metadata
- `robots.txt`
- Security headers via `vercel.json`

Contact message delivery remains blocked until a backend is added. Backend work stays out of scope for this phase.
