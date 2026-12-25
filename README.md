# MoHoLocal

The local directory for Mountain House, Tracy, Lathrop and Manteca, California: businesses and services, events, community posts, and lost and found pets.

Live site: https://www.moholocal.com

## How it is built

- Next.js 15, React and TypeScript, styled with Tailwind CSS
- Supabase for the database, sign-in and file storage
- Cloudflare Workers for hosting (`moho-web`, built with OpenNext) and for scheduled jobs (`moho-ingestion`, in `workers/`)

## Run it locally

Needs Node 22 or newer. Copy `.env.example` to `.env.local` and fill in the values. Never commit that file.

```bash
npm ci
npm run dev
```

## Check a change

```bash
npm test            # database tests need PostgreSQL 16 on 127.0.0.1:55439
npm run typecheck
npm run cf:build
```

Merging to `main` deploys the site. `/build-info.json` on the live site shows the deployed commit.

## Project documents

| Document | What it is for |
|---|---|
| [docs/OPERATIONS.md](docs/OPERATIONS.md) | How the project runs today: ownership, rules, release steps |
| [PLAYBOOK.md](PLAYBOOK.md) | Short daily routine |
| [docs/BACKLOG.md](docs/BACKLOG.md) | Current work queue |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Done, now and next |
| [docs/SPRINTS.md](docs/SPRINTS.md) | Sprint record and definitions of done |
| [docs/REFRESH_LOG.md](docs/REFRESH_LOG.md) | Directory changes by date |

`CLAUDE.md`, `BIBLE.md` and the other March 2026 documents are history where they conflict with `docs/OPERATIONS.md`.

This repository is public. Keep secrets, private evidence and people's contact details out of it.
