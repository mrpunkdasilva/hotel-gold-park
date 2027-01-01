# CI/CD Pipeline Explained

Standard GitHub Actions pipelines shipped inside `projects/_template/.github/workflows/`.

## 1. Continuous Integration (`ci.yaml`)

Triggers on every `pull_request`, every `push` to `main`, and manual `workflow_dispatch`. Uses `concurrency` cancellation so outdated PR runs stop automatically.

| Job | Checks Executed |
| :--- | :--- |
| **`checks`** | Blocks committed `.env` files (allowing `.env.example`). When running inside the monorepo, executes `check-secrets.sh` and `check-ametista.sh`. |
| **`web`** | When `web/package.json` exists: Node.js 22 with `npm` cache, `npm ci`, `lint`, `typecheck`, `test`, and `build` (`--if-present`). |
| **`api`** | When `api/package.json` exists: Node.js 22 with `npm` cache, `npm ci`, `lint`, `typecheck`, `test`, and `build` (`--if-present`). |

Design principles:
- **Safe on fresh scaffolds**: skips `web`/`api` jobs cleanly when `package.json` has not been created yet.
- **Strict once initialized**: never uses `|| true` on real lint, typecheck, test, or build commands.
- **Portable**: works both inside the `opala-consultoria` monorepo and in a standalone client repository.
- **Least privilege**: `permissions: contents: read`.

## 2. Documentation Build & Deploy (`build-docs.yaml`)

Triggers on `push` to `main` and `workflow_dispatch`.

- **`build`**: compiles `spec/docs/Writerside/ds` using `JetBrains/writerside-github-action@v4` and uploads the generated site zip, `report.json`, and search index artifact.
- **`test`**: downloads the artifact and validates links, structure, and documentation health with `JetBrains/writerside-checker-action@v1`.
- **`deploy`**: unzips the built site and publishes it to **GitHub Pages** (`actions/deploy-pages@v4`).

## 3. Production Deployment (CD)

Hosting varies per client project (e.g., Vercel, Cloudflare Workers, container host). Never commit deploy tokens or credentials to the repository:
- Store secrets exclusively in GitHub Environment Secrets or the hosting provider's secret manager.
- Gate production deploys on passing CI checks and a completed `spec/qa/release-checklist.md`.
- Always document the rollback path (`git tag` or previous deployment URL).
