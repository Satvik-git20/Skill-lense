# Skill-lense — Full Production Refactor Plan

## Goal
Transform Skill-lense from a SQLite + vanilla JS prototype into a production-ready platform with LinkedIn OAuth, PostgreSQL, React frontend, test coverage, and Docker/Render deployment.

## Phases

| # | Phase | Description | Status |
|---|-------|-------------|--------|
| 1 | LinkedIn OAuth Login | Add real LinkedIn OAuth 2.0 authentication | complete |
| 2 | SQLite → PostgreSQL | Migrate db.js from better-sqlite3 to pg, update all queries & seed | complete |
| 3 | React Frontend | Build React frontend (Vite) replacing vanilla JS, served by Express | complete |
| 4 | Auth Route Tests | Write Jest + Supertest tests for register/login/auth middleware | complete |
| 5 | Docker + Render Deploy | Dockerfile, docker-compose, render.yaml, deployment docs | complete |

## All Phases Complete ✅

## Files Created/Modified

### Modified:
- `dt projject/skill-lence/package.json` — pg, passport, passport-linkedin-oauth2, express-session, connect-pg-simple, cookie-parser, jest, supertest
- `dt projject/skill-lence/server.js` — full async rewrite, LinkedIn OAuth, exports app for testing
- `dt projject/skill-lence/db.js` — pg Pool with get/all/run helpers
- `dt projject/skill-lence/public/index.html` — "Login with LinkedIn" button
- `dt projject/skill-lence/public/dashboard.js` — OAuth callback token handling

### New:
- `dt projject/skill-lence/scripts/seed.js` — async pg seeding
- `dt projject/skill-lence/scripts/reset-db.js` — table-clearing script
- `dt projject/skill-lence/client/` — React + Vite frontend (package.json, vite.config.js, index.html, src/)
- `dt projject/skill-lence/tests/` — Jest + Supertest auth tests
- `dt projject/skill-lence/Dockerfile` — multi-stage build
- `dt projject/skill-lence/docker-compose.yml` — app + postgres
- `dt projject/skill-lence/render.yaml` — Render deployment spec
- `dt projject/skill-lence/.env.example` — environment variables template
