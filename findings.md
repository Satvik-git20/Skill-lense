# Skill-lense Refactor — Findings

## Current State
- Repo: C:\New folder
- App dir: dt projject\skill-lence\
- Stack: Express + better-sqlite3 (SQLite) + vanilla JS frontend
- Auth: JWT + bcryptjs, roles: student/developer/recruiter/admin
- Latest commit: 43c9f09 (README added)
- Branch: main (ahead of origin by 0, clean)

## Key Observations
1. db.js uses synchronous better-sqlite3 with `?` placeholders — must switch to async pg with `$1, $2...`
2. server.js route handlers are synchronous — must become async for pg
3. LinkedIn OAuth requires: LinkedIn App (client_id, client_secret), redirect URI, scopes (r_liteprofile, r_emailaddress)
4. React frontend will need to be built and served as static files by Express, or proxied in dev

## Decisions
- Use `pg` (node-postgres) for PostgreSQL
- Use `passport` + `passport-linkedin-oauth2` for LinkedIn OAuth
- React built with Vite, output served by Express static middleware
- Jest + Supertest for auth route testing
- Multi-stage Dockerfile (build React, run Node)
