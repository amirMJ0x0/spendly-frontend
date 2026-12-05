# Spendly Frontend

Persian (RTL) personal-finance SPA. React 19 + Vite + TypeScript, TanStack Router
(file-based routes), TanStack Query v5, Mantine v9, Tailwind CSS v4, zod + react-hook-form,
axios, dayjs, zustand.

## Commands

- `npm run dev` — Vite dev server on http://127.0.0.1:3000; proxies `/api` to `VITE_API_BASE_URL`
- `npm run build` — `tsc -b && vite build`
- `npm run lint` — oxlint
- `graphify query "..."` / `graphify update .` — see the graphify section at the end

## API conventions

- Contract: `docs/api/spendly-api.yaml` (OpenAPI 3.0.3). It is the source of truth; do not paste it here.
- `src/lib/axios.ts` uses `baseURL: "/api"`; Vite proxies `/api` to `VITE_API_BASE_URL`, which already ends in `/v1/`.
  **Call paths relative and without `v1/`**: `accounts/`, `accounts/{id}/`, `categories/?type=INCOME`.
- Auth: httpOnly cookies (`withCredentials`), 401 → refresh + replay queue. Tokens never live in JS storage.
- Money is an integer Rial (int64, no decimals). Dates are `YYYY-MM-DD` (`src/lib/format.ts`: `formatCurrency`, `toApiDate`).
- DRF errors: `extractErrorMessage` / `extractFieldErrors` (`src/lib/errors.ts`); field errors go inline via
  `applyFieldErrors` (`src/lib/form-errors.ts`), otherwise show a notification.
- List shapes: `accounts/` and `categories/` return plain arrays; `transactions/` and `notifications/` are paginated
  `{ count, next, previous, results }` with `page` / `page_size`.

## Feature structure

```
src/features/<domain>/
  api/index.ts       transport only (axios calls, typed against the contract)
  api/hooks.ts       TanStack Query hooks / query options
  types/index.ts     API types (mirror the contract)
  schemas/index.ts   zod schemas + Persian messages
  components/        UI, one concern per file
  index.ts           public surface of the feature
```

Route files in `src/routes` stay thin: `createFileRoute(...)` plus a component imported from the feature.

## State & caching

- Query keys come only from `src/lib/query-keys.ts` (`queryKeys.*`). Never inline key arrays anywhere else.
- Mutations invalidate by prefix (`queryKeys.accounts.all`) plus the keys they affect across domains
  (categories → `transactions.all`, `reports.all`; accounts → `reports.all`).
- Route guards live in `requireAuthenticatedUser` (`features/auth/api/guards.ts`); do not repeat `getMe` in
  route `beforeLoad` hooks, the layout already guards.

## UI

- Mantine v9 + Tailwind v4 (PostCSS). Both are configured; don't add new build config.
- Look: light theme, `bg-[#f6f7fb]`, white cards with `border-slate-200`, `rounded-xl`, primary `blue-600`,
  Vazirmatn font, `dir="rtl"`.
- Copy is Persian (fa-IR); numbers go through `formatCurrency` / `Intl.NumberFormat("fa-IR")`.
- No `ModalsProvider`: use Mantine `Modal` directly (`components/ui/ConfirmDialog`).
- Reusable primitives: `components/ui/*` (`PageHeader`, `EmptyState`, `ConfirmDialog`).

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
- Only the canonical artifacts are tracked (`graph.json`, `manifest.json`, `GRAPH_REPORT.md`, `cost.json`, `graph.html`, `wiki/`, the small root/label files). Run state (`.graphify_build_state.json`, `.graphify_labels*.pending.json`, `*.json.sig`), `cache/` and per-run `graphify-out/YYYY-MM-DD/` snapshots are gitignored: they are machine-specific or rewritten every run, so do not commit them.
