# Architecture

## Current shape

```text
Shueb-portfolio/
├── client/          # Vite + React public site
├── server/          # reserved for Express API
└── docs/            # product and architecture notes
```

## Frontend

- React 19 + TypeScript + Vite
- Tailwind CSS v4 design tokens in `client/src/index.css`
- shadcn/ui button primitive via Base UI
- Content lives in `client/src/data/` so copy and project entries stay easy to update
- Sections are reusable components under `client/src/components/`

### Contact integration seam

The contact form posts to `${VITE_API_URL}/api/contact` when the env var is set.

Expected request body:

```json
{
  "name": "string",
  "email": "string",
  "subject": "string",
  "message": "string"
}
```

If `VITE_API_URL` is missing, the UI validates the form and returns an honest error that the API is not connected.

## Planned backend

- Express TypeScript API under `server/`
- MongoDB Atlas for projects and contact messages
- Admin auth for project CRUD and inbox management
- Same CORS origin policy for the deployed client

## Deployment target (planned)

- Client static build served by Nginx
- API on Node with PM2
- Hosted on AWS EC2 with a GoDaddy domain
