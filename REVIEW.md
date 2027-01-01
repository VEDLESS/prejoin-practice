# Pre-joining exercises and open items

The original folders record the first pass. This follow-up uses an in-memory API, Python's standard library and synthetic AWS events so the main examples work without containers, cloud accounts or a database server.

## Try the lightweight examples first

From the repository root with Node 24+ and Python 3.10+:

```text
python day-02/documents.py
python -m unittest discover -s day-02
node day-03/summary.js
node day-04/files.js day-03
```

The CSV script writes documents.json and counts six done pages and one todo page. The last command starts a loopback server. Visit /health, /files and /summary on http://127.0.0.1:3001 then stop with Ctrl+C. PORT changes the port.

## Exercise map

| Day | Evidence and limitations |
| --- | --- |
| 1 | [Setup record](day-01/NOTES.md). Antigravity with ESLint and Prettier was used. Standalone VS Code was missing in the recorded check. |
| 2 | [CSV conversion](day-02/documents.py) and branch history. The separate public fork PR and deliberate conflict exercise still need personal practice. |
| 3–4 | [20 documents](day-03/documents.json), [array operations](day-03/summary.js), [parallel JSON reads and HTTP routes](day-04/files.js). Five freeCodeCamp challenge completions are unverified. |
| 5–6 | [Strict TS](day-05/summary.ts), [file server](day-05/files.ts), [unknown input validation and Result](day-06/parse.ts). Root ESLint checks the projects. |
| 7–8 | [Three extractors](day-07/extract.ts), [factory, storage adapters and service](day-08/service.ts), [Vitest](day-08/service.spec.ts). The original 60-line refactoring exercise is separate practice. |
| 9 | [Express](day-09/api.ts), [collection](day-09/tasks.postman_collection.json), [Axios](day-09/public.ts). A loopback test exercises the collection requests. All three public API requests returned parsed records. Manual Postman use is unverified. The original HTTP server also has a regression test for rejected updates. |
| 10 | [Vite client](day-10/web/main.tsx) with React and Tailwind. List, add, toggle and delete call the Express API. Browser walkthrough pending. |
| 11 | Existing Docker examples cover an API and Redis. Running Docker and the requested frontend/API/Postgres stack was deferred because of local hardware and storage limits. |
| 12 | [Read-only bucket](day-12/cloud-iam-compute/policies/read-bucket.json) and [one-table write](day-12/cloud-iam-compute/policies/write-table.json). Examples only. No live AWS or Skill Builder completion claimed. |
| 13 | Offline DynamoDB design in [notes](day-13/NOTES.md). [SQL practice](day-13/practice.sql) runs in SQLite. SQLBolt lessons 1–6 and the Postgres run remain unverified. |
| 14 | [Handler](day-14/handler.ts) and [Vitest](day-14/handler.spec.ts) with a synthetic SQS batch. No deployment. |
| 15 | [System sketch](day-15/NOTES.md) and [Actions](.github/workflows/ci.yml). Check the latest run for verified results. |

## Optional integrated run

With space for the root dependencies, run npm ci once. The older nested projects have their own lockfiles. GitHub Actions installs those on the hosted runner.

1. In PowerShell set a throwaway key using `$env:API_KEY = [guid]::NewGuid().ToString()`. View it locally with `$env:API_KEY`, then run `npm run api`. The service listens on 127.0.0.1:3000. Its data resets on restart.
2. In another terminal run `npm run web`. Open the Vite URL and enter that local key. The development proxy forwards /api to port 3000. The built frontend needs an equivalent reverse proxy.
3. Import the collection into Postman and set apiKey locally. Run requests in order so Create supplies the ID. Keep keys out of exports. The optional command `node day-09/public.ts` contacts three public services without that key.
4. Run `npm run lint`, `npm run typecheck`, `npm run build` and `npm test -- --maxWorkers=1` or read the hosted checks. Coverage thresholds apply only to day-08/service.ts.

The 13 warm-up files are study examples. Personal practice means explaining the algorithm, tracing an edge case and solving a similar problem independently. The original ratings and written answers should be revisited after that practice.
