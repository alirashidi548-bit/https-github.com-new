# YouTube Smart Manager

Bun + Hono service foundation for a YouTube management dashboard.

## Run
```bash
bun install
bun run src/index.ts
```

## Endpoints
- `/` Persian RTL status page
- `/health` health check
- `/api/status` integration configuration status (boolean flags only)

## Required Railway variables
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GOOGLE_REDIRECT_URI`

Never commit credentials to this repository. Store them only in Railway's encrypted environment variables. This foundation deliberately does not claim OAuth login or YouTube Data API access is working; the authorization-code flow, secure session storage, consent review, and API scopes still need implementation and testing.