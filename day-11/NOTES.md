# Day 11 – Docker & Containerization

## Date

- **Completion date:** 31 December 2026
- **Completion status:** Completed
- **Folder overview:** [README.md](./README.md)
- **Terminal session log:** [TERMINAL_LOG.md](./TERMINAL_LOG.md)

## Learning Objectives

- Write a production-ready multi-stage `Dockerfile` (`builder` -> `runner`), `.dockerignore`, and `compose.yaml` (`api` + `redis` services on a shared bridge network with named volume and healthcheck).
- Understand image layers, cache-friendly `COPY package*.json` ordering, non-root `USER node`, `EXPOSE` vs. port publishing, and container healthchecks.
- Validate `compose.yaml` with `docker compose config -q`, build and test the containerizable Node.js HTTP service locally, and document Docker engine status accurately.
- Solve and test the Day 11 daily coding warm-up problem (`Group Anagrams`).

## Concepts Learned

- **Multi-stage Docker builds:** Compiling TypeScript inside `FROM node:22-alpine AS builder` and copying only `dist/` plus production dependencies (`npm ci --omit=dev`) into `AS runner` keeps final images small and avoids shipping compilers (`typescript`, `@types/node`) in production.
- **Layer caching & `.dockerignore`:** Copying `package.json` and `package-lock.json` before `src/` lets Docker reuse cached dependency layers when only application code changes, while `.dockerignore` excludes `node_modules`, `dist`, `.env`, and `.git` from the build context.
- **Non-root container execution & healthchecks:** Switching to `USER node` enforces least privilege inside the container, and `HEALTHCHECK` probes `/health` so orchestrators can detect unhealthy containers automatically.
- **Docker Compose networking & volumes:** Defining `app-net` (`bridge`) lets `api` reach `cache` by service name (`redis:7-alpine`), while `app-data` persists data independently of container lifecycles.

## Practical Exercises

Implemented and verified in `day-11/docker-practice/`:

1. [Dockerfile](./docker-practice/Dockerfile) — Multi-stage `node:22-alpine` build with `npm ci`, `npm ci --omit=dev`, `USER node`, and `HEALTHCHECK`.
2. [.dockerignore](./docker-practice/.dockerignore) — Excludes `node_modules`, `dist`, `.git`, `.env`, logs, and `coverage` while keeping `.env.example`.
3. [compose.yaml](./docker-practice/compose.yaml) — Defines `api` + `cache` (`redis:7-alpine`), `app-net` bridge network, `app-data` volume, and healthcheck; validated via `docker compose config -q` (`COMPOSE_EXIT:0`).
4. [.env.example](./docker-practice/.env.example) — Safe example configuration template.
5. [src/server.ts](./docker-practice/src/server.ts) — Containerizable HTTP service (`0.0.0.0`, `/health`, `/info`) configured from `PORT` and `APP_ENV`.
6. [src/warmup_group_anagrams.ts](./docker-practice/src/warmup_group_anagrams.ts) — Implements `groupAnagrams` (`Group Anagrams`).
7. [src/test_day11.test.ts](./docker-practice/src/test_day11.test.ts) — 3 tests verifying live `/health`, `/info`, `404`, `Dockerfile`/`.dockerignore` directives, and `groupAnagrams`.

## Commands or Code Practised

```powershell
docker --version
docker compose version
docker info --format "{{.ServerVersion}}"
git switch -c feat/day-11-docker-containers
npm install --save-dev typescript @types/node
docker compose config -q
npm run typecheck
npm run build
npm test
git add day-11/docker-practice/
git commit -m "feat: add day 11 dockerfile, compose manifest, service, and group anagrams warmup"
git switch main
git merge --no-ff feat/day-11-docker-containers -m "merge: integrate day 11 docker and containerization branch"
git branch -d feat/day-11-docker-containers
```

Verified `docker compose config -q`, `npm run typecheck`, `npm run build`, and `npm test` output (`Docker 29.10.1`, `Docker Compose v5.8.1`, `Node.js v26.14.0`):

```text
=== compose config ===
COMPOSE_EXIT:0

> day-11-docker-practice@1.0.0 typecheck
> tsc --noEmit

> day-11-docker-practice@1.0.0 build
> tsc

> day-11-docker-practice@1.0.0 test
> node --test --test-reporter=spec dist/test_day11.test.js

▶ Day 11 Containerizable Service & Docker Manifests
  ✔ responds 200 OK on /health and /info and 404 on unknown routes (225.6331ms)
  ✔ Dockerfile follows multi-stage, non-root, and healthcheck best practices (1.892ms)
✔ Day 11 Containerizable Service & Docker Manifests (255.2143ms)
▶ Day 11 Warm-Up: groupAnagrams
  ✔ groups anagrams together and handles single/empty strings (10.6133ms)
✔ Day 11 Warm-Up: groupAnagrams (11.0653ms)
ℹ tests 3
ℹ suites 2
ℹ pass 3
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 563.6629
```

## Daily Coding Warm-Up

- **Problem name:** Group Anagrams
- **Problem link:** https://leetcode.com/problems/group-anagrams/
- **Difficulty:** Medium
- **My initial approach:** Two strings are anagrams if and only if sorting their characters produces the exact same canonical string signature; use that sorted signature as a key in a `Map<string, string[]>`.
- **Solution explanation:** Initialize `groups = new Map<string, string[]>()`. For each `word` in `strs`, compute `signature = [...word].sort().join("")`. Append `word` to `groups.get(signature)` if present, otherwise initialize `[word]`. Return `[...groups.values()]`. Implemented in [src/warmup_group_anagrams.ts](./docker-practice/src/warmup_group_anagrams.ts).
- **Time complexity:** `O(n * k log k)` where `n` is the number of strings and `k` is the maximum string length.
- **Space complexity:** `O(n * k)` to store grouped strings and signature keys in the `Map`.
- **Edge cases:** Single empty string (`[""]` -> `[[""]]`), single-character string (`["a"]` -> `[["a"]]`), and multiple single-word buckets (`["bat"]`).
- **AI assistance used, if any:** Used Antigravity to scaffold the multi-stage `Dockerfile`, `compose.yaml`, HTTP health service, `groupAnagrams`, and test suite; verified `docker compose config -q` and Node tests locally.

## Self-Check Questions

1. **Why does copying `package.json` and `package-lock.json` before `COPY src ./src` speed up Docker builds?**
   - Docker caches each instruction layer top-to-bottom; if `package*.json` hasn't changed, `RUN npm ci` hits the cache and skips reinstalling dependencies whenever only `src/` code changes.

2. **Why is `.dockerignore` important alongside `.gitignore`?**
   - Docker does not read `.gitignore`; without `.dockerignore`, `COPY . .` or large build contexts would upload `node_modules/`, `dist/`, `.git/`, or local `.env` secrets into the Docker daemon.

3. **Why must a containerized server listen on `0.0.0.0` rather than `127.0.0.1`?**
   - Inside a container, `127.0.0.1` binds only to the container's internal loopback interface, making published host ports (`-p 3000:3000`) unreachable from outside the container; binding to `0.0.0.0` accepts traffic routed through Docker's bridge network.

## Key Learning Insights (3–5)

1. **`docker compose config -q` catches manifest errors even without a running daemon:** Compose syntax, interpolation (`${PORT:-3000}`), networks, and volumes can be validated offline (`COMPOSE_EXIT:0`).
2. **Keep `.env.example` allowed in both `.gitignore` and `.dockerignore`:** Negating `!.env.example` documents required environment variables safely without tracking real `.env` secrets.
3. **Structured JSON startup logs (`console.log(JSON.stringify(...))`) integrate cleanly with `docker logs`:** Single-line JSON logs are easy to parse in local containers and cloud log aggregators alike.
4. **Checking `fileURLToPath(import.meta.url) === process.argv[1]` lets `server.ts` act as both an importable module in tests and a container entrypoint (`CMD ["node", "dist/server.js"]`).**

## Challenges Faced and Resolutions

1. **Docker Desktop daemon not running (`dockerDesktopLinuxEngine` pipe not found):**
   - *Challenge:* Running `docker info` returned `open //./pipe/dockerDesktopLinuxEngine: The system cannot find the file specified` (`DOCKER_EXIT:1`) because Docker Desktop's engine was stopped.
   - *Resolution:* Validated `compose.yaml` with `docker compose config -q` (`COMPOSE_EXIT:0`) and tested the compiled HTTP service + `Dockerfile`/`.dockerignore` checks in `node:test`; `docker build` / `docker compose up --build` can be run as soon as Docker Desktop is started.

## Topics to Revisit

- Launch Docker Desktop and run `docker compose up --build` inside `day-11/docker-practice/` to observe live container image layers and Redis bridge networking.
- Practise Cloud Basics, AWS IAM (users, roles, least-privilege policies), and Compute (EC2 vs. ECS/Fargate vs. Lambda) on Day 12.

## Completion Status

- [x] Day 11 completed (31 December 2026)
