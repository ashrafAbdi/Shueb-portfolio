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

### Planned testing and delivery
- Vitest
- Playwright
- Supertest
- AWS EC2, Nginx, PM2, GoDaddy domain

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

Optional contact API base URL:

```bash
# client/.env.local
VITE_API_URL=http://localhost:5000
```

Without `VITE_API_URL`, the contact form validates input and reports that the backend is not connected instead of faking a successful send.

## Current status

Feature branch `feature/PORT-004-design-system-layout` delivers the public single-page portfolio:

- Home / Hero
- About
- Skills
- Projects (placeholder cards ready for real work)
- Experience
- Education
- Contact
- Footer
