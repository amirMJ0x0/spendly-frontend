# Graph Report - spendly-frontend  (2026-12-11)

## Corpus Check
- 95 files · ~26,174 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .css 1)

## Summary
- 542 nodes · 1398 edges · 24 communities (18 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 35 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e4956706`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- routeTree.gen.ts
- Auth UI & Forms
- DashboardPage.tsx
- App.tsx
- Mantine UI Dependencies
- TS App Compiler Config
- CategoryFormModal.tsx
- TS Node Compiler Config
- Build Dev Dependencies
- Vite Build Tooling
- AccountsPage.tsx
- search.ts
- Graphify Agent Workflow
- .oxlintrc.json
- Package Scripts
- TS Config Root
- Auth Token Storage
- React Compiler Note
- lucide-react
- TransactionsPage.tsx
- __root.tsx
- graphify-guard.py

## God Nodes (most connected - your core abstractions)
1. `@mantine/core` - 32 edges
2. `extractErrorMessage()` - 24 edges
3. `formatCurrency()` - 24 edges
4. `@tanstack/react-router` - 24 edges
5. `lucide-react` - 22 edges
6. `TransactionType` - 20 edges
7. `react` - 19 edges
8. `compilerOptions` - 19 edges
9. `TransactionsPage()` - 18 edges
10. `DashboardPage()` - 17 edges

## Surprising Connections (you probably didn't know these)
- `UI` --references--> `formatCurrency()`  [INFERRED]
  AGENTS.md → src/lib/format.ts
- `React Logo` --conceptually_related_to--> `react`  [INFERRED]
  src/assets/react.svg → package.json
- `State & caching` --references--> `requireAuthenticatedUser()`  [INFERRED]
  AGENTS.md → src/features/auth/api/guards.ts
- `API conventions` --references--> `formatCurrency()`  [INFERRED]
  AGENTS.md → src/lib/format.ts
- `Vite Logo` --conceptually_related_to--> `vite`  [INFERRED]
  src/assets/vite.svg → package.json

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Persian RTL UI Stack** — index_html_rtl_persian_shell, ref_fontsource_variable_vazirmatn, ref_mantine_core [INFERRED 0.75]
- **Vite Brand Assets** — src_assets_vite_svg_vite_logo, public_favicon_svg_vite_bolt_favicon, ref_vite [INFERRED 0.85]
- **Vite Entry Bootstrap Flow** — index_html_vite_entry_document, index_html_root_mount_point, src_main, src_app_app [INFERRED 0.85]

## Communities (24 total, 6 thin omitted)

### Community 0 - "routeTree.gen.ts"
Cohesion: 0.07
Nodes (31): Route, Route, Route, Route, Route, Route, Route, Route (+23 more)

### Community 1 - "Auth UI & Forms"
Cohesion: 0.12
Nodes (33): @hookform/resolvers, react-hook-form, @tanstack/react-router, useCompleteRegistration(), useGuestLogin(), useLogout(), useRequestOTP(), useUser() (+25 more)

### Community 2 - "DashboardPage.tsx"
Cohesion: 0.07
Nodes (56): lucide-react, @mantine/charts, @mantine/core, BudgetProgressCard(), BudgetProgressCardProps, STATUS_STYLE, CashflowSection(), CashflowSectionProps (+48 more)

### Community 3 - "App.tsx"
Cohesion: 0.08
Nodes (18): Favicon Link, Root Mount Point, Persian RTL Document Shell, Vite Entry HTML Document, react-dom@^19.2.8, Purple Vite Bolt Favicon, Social Icon Sprite, Social Profile Icon Set (+10 more)

### Community 4 - "Mantine UI Dependencies"
Cohesion: 0.08
Nodes (25): dependencies, axios@^1.20.0, dayjs@^1.11.23, dotenv@^18.0.4, @hookform/resolvers@^5.9.1, jalali-plugin-dayjs@^1.1.4, lucide-react@^1.48.0, @mantine/charts@^9.6.3 (+17 more)

### Community 5 - "TS App Compiler Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 6 - "CategoryFormModal.tsx"
Cohesion: 0.14
Nodes (23): useCreateCategory(), useDeactivateCategory(), useInvalidateCategoryData(), useUpdateCategory(), categoryApi, CategoryFormModal(), CategoryFormModalProps, TYPE_OPTIONS (+15 more)

### Community 7 - "TS Node Compiler Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 8 - "Build Dev Dependencies"
Cohesion: 0.13
Nodes (21): devDependencies, postcss@^8.5.28, postcss-preset-mantine@^1.18.0, postcss-simple-vars@^7.0.1, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^24.13.3, @types/react@^19.2.18 (+13 more)

### Community 9 - "Vite Build Tooling"
Cohesion: 0.17
Nodes (11): @tanstack/router-plugin@^1.168.40, typescript@~6.0.2, vite@^8.3.0, @vitejs/plugin-react@^6.1.1, React + TypeScript + Vite Template, @vitejs/plugin-react (Oxc), @vitejs/plugin-react-swc (SWC), @tanstack/router-plugin (+3 more)

### Community 10 - "AccountsPage.tsx"
Cohesion: 0.24
Nodes (17): useAccounts(), useCreateAccount(), useDeactivateAccount(), useInvalidateAccountData(), useSetDefaultAccount(), useUpdateAccount(), accountApi, AccountCard() (+9 more)

### Community 11 - "search.ts"
Cohesion: 0.10
Nodes (45): dayjs, JalaliCalendar(), JalaliCalendarProps, JalaliDatePicker(), JalaliDatePickerProps, JalaliDateRangePicker(), JalaliDateRangePickerProps, MonthView (+37 more)

### Community 13 - ".oxlintrc.json"
Cohesion: 0.20
Nodes (9): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema, oxlint@^1.81.0, oxlint-tsgolint, Type-aware Oxlint Rules (+1 more)

### Community 14 - "Package Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 18 - "lucide-react"
Cohesion: 0.09
Nodes (26): Commands, Feature structure, graphify, Spendly Frontend, State & caching, UI, @tanstack/react-query@^5.104.0, @tanstack/react-query (+18 more)

### Community 21 - "TransactionsPage.tsx"
Cohesion: 0.10
Nodes (44): API conventions, @mantine/hooks, @mantine/notifications, react, ConfirmDialog(), ConfirmDialogProps, EmptyState(), EmptyStateProps (+36 more)

### Community 22 - "__root.tsx"
Cohesion: 0.29
Nodes (6): @fontsource-variable/vazirmatn@^5.3.0, @tanstack/react-router-devtools@^1.167.2, @fontsource-variable/vazirmatn, @tanstack/react-router-devtools, RouterContext, theme

### Community 23 - "graphify-guard.py"
Cohesion: 0.20
Nodes (8): allow(), deny(), emit(), first_time(), graphify_root(), log(), main(), state_dir()

## Knowledge Gaps
- **6 isolated node(s):** `Wiki Index Navigation`, `oxlint-tsgolint`, `React Compiler`, `Social Icon Sprite`, `Isometric Layered Hero Illustration` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 162 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@mantine/core` connect `DashboardPage.tsx` to `Auth UI & Forms`, `Mantine UI Dependencies`, `CategoryFormModal.tsx`, `Build Dev Dependencies`, `AccountsPage.tsx`, `search.ts`, `lucide-react`, `TransactionsPage.tsx`, `__root.tsx`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `formatCurrency()` (e.g. with `API conventions` and `UI`) actually correct?**
  _`formatCurrency()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Wiki Index Navigation`, `oxlint-tsgolint`, `React Compiler` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07073170731707316 - nodes in this community are weakly interconnected._
- **Why does `react` connect `TransactionsPage.tsx` to `Auth UI & Forms`, `DashboardPage.tsx`, `App.tsx`, `Mantine UI Dependencies`, `CategoryFormModal.tsx`, `Build Dev Dependencies`, `Vite Build Tooling`, `AccountsPage.tsx`, `search.ts`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `Auth UI & Forms` be split into smaller, more focused modules?**
  _Cohesion score 0.1184939091915836 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-router` connect `Auth UI & Forms` to `routeTree.gen.ts`, `DashboardPage.tsx`, `App.tsx`, `Mantine UI Dependencies`, `Build Dev Dependencies`, `AccountsPage.tsx`, `lucide-react`, `TransactionsPage.tsx`, `__root.tsx`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._