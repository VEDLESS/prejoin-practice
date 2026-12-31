# Day 11 – Docker & Containerization

**Status:** Completed (31 December 2026)  
**Coding Warm-Up:** [Group Anagrams](https://leetcode.com/problems/group-anagrams/) (Medium)

## Overview

Day 11 covered multi-stage `Dockerfile` design (`builder` -> `runner`, `USER node`, `HEALTHCHECK`), `.dockerignore`, Docker Compose networking and volumes (`compose.yaml` validated with `docker compose config -q`), a containerizable HTTP health/info service, and **Group Anagrams**.

## Contents

- [NOTES.md](./NOTES.md) — Docker concepts, Compose validation & test outputs, warm-up analysis, self-check answers, and insights.
- [TERMINAL_LOG.md](./TERMINAL_LOG.md) — PowerShell command and output log for Day 11.
- [docker-practice/](./docker-practice/) — Docker manifests & TypeScript service:
  - [Dockerfile](./docker-practice/Dockerfile)
  - [.dockerignore](./docker-practice/.dockerignore)
  - [compose.yaml](./docker-practice/compose.yaml)
  - [.env.example](./docker-practice/.env.example)
  - [package.json](./docker-practice/package.json) & [package-lock.json](./docker-practice/package-lock.json)
  - [tsconfig.json](./docker-practice/tsconfig.json)
  - [src/server.ts](./docker-practice/src/server.ts)
  - [src/warmup_group_anagrams.ts](./docker-practice/src/warmup_group_anagrams.ts)
  - [src/test_day11.test.ts](./docker-practice/src/test_day11.test.ts)

## Validate, Build & Run Tests

```powershell
Set-Location day-11/docker-practice
docker compose config -q
npm ci
npm run typecheck
npm run build
npm test
# When Docker Desktop is running:
# docker compose up --build
```
