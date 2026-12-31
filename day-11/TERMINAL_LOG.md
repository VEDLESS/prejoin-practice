# Day 11 – Terminal Log

This log records the PowerShell commands and terminal outputs executed on 31 December 2026 for Day 11 (Docker, Docker Compose validation, containerizable Node.js service, and the Group Anagrams coding warm-up).

## 1. Docker CLI & Daemon Status Check

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> docker --version
Docker version 29.10.1, build c48360f

PS C:\Users\adity\revvity-preparation\prejoin-practice> docker compose version
Docker Compose version v5.8.1

PS C:\Users\adity\revvity-preparation\prejoin-practice> docker info --format "{{.ServerVersion}}"
docker : failed to connect to the docker API at npipe:////./pipe/dockerDesktopLinuxEngine; check if the path is correct and if the daemon is running: open //./pipe/dockerDesktopLinuxEngine: The system cannot find the file specified.
DOCKER_EXIT:1
```

## 2. Feature Branch, Compose Validation, Build & Unit Tests

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch -c feat/day-11-docker-containers
Switched to a new branch 'feat/day-11-docker-containers'

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-11\docker-practice> npm install --save-dev typescript @types/node
added 4 packages, and audited 5 packages in 23s
found 0 vulnerabilities

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-11\docker-practice> docker compose config -q
COMPOSE_EXIT:0

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-11\docker-practice> npm run typecheck
> day-11-docker-practice@1.0.0 typecheck
> tsc --noEmit

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-11\docker-practice> npm run build
> day-11-docker-practice@1.0.0 build
> tsc

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-11\docker-practice> npm test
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

## 3. Feature Branch Commit, Diff, Merge & Cleanup

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git add day-11/docker-practice/
PS C:\Users\adity\revvity-preparation\prejoin-practice> git commit -m "feat: add day 11 dockerfile, compose manifest, service, and group anagrams warmup"
[feat/day-11-docker-containers 2b60602] feat: add day 11 dockerfile, compose manifest, service, and group anagrams warmup
 10 files changed, 709 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch main
Switched to branch 'main'
Your branch is up to date with 'origin/main'.

PS C:\Users\adity\revvity-preparation\prejoin-practice> git merge --no-ff feat/day-11-docker-containers -m "merge: integrate day 11 docker and containerization branch"
Merge made by the 'ort' strategy.
 10 files changed, 709 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch -d feat/day-11-docker-containers
Deleted branch feat/day-11-docker-containers (was 2b60602).
```
