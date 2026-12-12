# Graph Report - spendly-frontend  (2026-12-12)

## Corpus Check
- 110 files · ~30,039 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .css 1)

## Summary
- 610 nodes · 1671 edges · 26 communities (20 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 36 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d37beeb9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- routeTree.gen.ts
- @mantine/core
- TransactionsPage.tsx
- auth/api/hooks.ts
- Mantine UI Dependencies
- TS App Compiler Config
- BudgetsPage.tsx
- TS Node Compiler Config
- Build Dev Dependencies
- Vite Build Tooling
- AccountFormModal.tsx
- DashboardPage.tsx
- Graphify Agent Workflow
- .oxlintrc.json
- Package Scripts
- TS Config Root
- Auth Token Storage
- React Compiler Note
- auth/api/hooks.ts
- App.tsx
- React + TypeScript + Vite Template
- graphify-guard.py
- search.ts
- @tanstack/react-router-devtools

## God Nodes (most connected - your core abstractions)
1. `@mantine/core` - 38 edges
2. `extractErrorMessage()` - 34 edges
3. `formatCurrency()` - 26 edges
4. `lucide-react` - 26 edges
5. `@tanstack/react-router` - 25 edges
6. `react` - 24 edges
7. `TransactionType` - 20 edges
8. `compilerOptions` - 19 edges
9. `toPersianDigits()` - 18 edges
10. `TransactionsPage()` - 18 edges

## Surprising Connections (you probably didn't know these)
- `UI` --references--> `formatCurrency()`  [INFERRED]
  AGENTS.md → src/lib/format.ts
- `React Logo` --conceptually_related_to--> `react`  [INFERRED]
  src/assets/react.svg → package.json
- `API conventions` --references--> `extractFieldErrors()`  [INFERRED]
  AGENTS.md → src/lib/errors.ts
- `API conventions` --references--> `formatCurrency()`  [INFERRED]
  AGENTS.md → src/lib/format.ts
- `State & caching` --references--> `requireAuthenticatedUser()`  [INFERRED]
  AGENTS.md → src/features/auth/api/guards.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Persian RTL UI Stack** — index_html_rtl_persian_shell, ref_fontsource_variable_vazirmatn, ref_mantine_core [INFERRED 0.75]
- **Vite Brand Assets** — src_assets_vite_svg_vite_logo, public_favicon_svg_vite_bolt_favicon, ref_vite [INFERRED 0.85]
- **Vite Entry Bootstrap Flow** — index_html_vite_entry_document, index_html_root_mount_point, src_main, src_app_app [INFERRED 0.85]

## Communities (26 total, 6 thin omitted)

### Community 0 - "routeTree.gen.ts"
Cohesion: 0.06
Nodes (41): Root Mount Point, Persian RTL Document Shell, Vite Entry HTML Document, @fontsource-variable/vazirmatn@^5.3.0, @fontsource-variable/vazirmatn, queryClient, Register, router (+33 more)

### Community 1 - "@mantine/core"
Cohesion: 0.08
Nodes (41): API conventions, @mantine/core, @mantine/notifications, react, react-hook-form, ConfirmDialog(), ConfirmDialogProps, EmptyState() (+33 more)

### Community 2 - "TransactionsPage.tsx"
Cohesion: 0.13
Nodes (30): useCreateTransaction(), useDeleteTransaction(), useInvalidateTransactionData(), useRestoreTransaction(), useTransactions(), useUpdateTransaction(), transactionApi, faNumber (+22 more)

### Community 3 - "auth/api/hooks.ts"
Cohesion: 0.11
Nodes (38): @hookform/resolvers, @tanstack/react-router, useCompleteRegistration(), useGuestLogin(), useLogout(), useRemoveProfileImage(), useRequestOTP(), useUpdateProfile() (+30 more)

### Community 4 - "Mantine UI Dependencies"
Cohesion: 0.07
Nodes (28): dependencies, axios@^1.20.0, dayjs@^1.11.23, @hookform/resolvers@^5.9.1, jalali-plugin-dayjs@^1.1.4, lucide-react@^1.48.0, @mantine/charts@^9.6.3, @mantine/core@^9.6.3 (+20 more)

### Community 5 - "TS App Compiler Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 6 - "BudgetsPage.tsx"
Cohesion: 0.13
Nodes (30): useBudgetProgress(), useCreateBudget(), useDeleteBudget(), useInvalidateBudgetData(), useUpdateBudget(), budgetApi, BudgetFormModal(), BudgetFormModalProps (+22 more)

### Community 7 - "TS Node Compiler Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 8 - "Build Dev Dependencies"
Cohesion: 0.13
Nodes (21): devDependencies, postcss@^8.5.28, postcss-preset-mantine@^1.18.0, postcss-simple-vars@^7.0.1, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^24.13.3, @types/react@^19.2.18 (+13 more)

### Community 9 - "Vite Build Tooling"
Cohesion: 0.18
Nodes (9): Favicon Link, @tanstack/router-plugin@^1.168.40, vite@^8.3.0, @vitejs/plugin-react@^6.1.1, Purple Vite Bolt Favicon, @tanstack/router-plugin, vite, @vitejs/plugin-react (+1 more)

### Community 10 - "AccountFormModal.tsx"
Cohesion: 0.20
Nodes (19): AmountInput(), useAccounts(), useCreateAccount(), useDeactivateAccount(), useInvalidateAccountData(), useSetDefaultAccount(), useUpdateAccount(), accountApi (+11 more)

### Community 11 - "DashboardPage.tsx"
Cohesion: 0.06
Nodes (57): lucide-react, BudgetProgressCard(), BudgetProgressCardProps, formatBudgetMonth(), CashflowSection(), CashflowSectionProps, GRANULARITY_LABEL, GRANULARITY_OPTIONS (+49 more)

### Community 13 - ".oxlintrc.json"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 14 - "Package Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 18 - "auth/api/hooks.ts"
Cohesion: 0.09
Nodes (26): Commands, Feature structure, graphify, Spendly Frontend, State & caching, UI, @tanstack/react-query, AppHeader() (+18 more)

### Community 21 - "App.tsx"
Cohesion: 0.20
Nodes (5): Social Icon Sprite, Social Profile Icon Set, App(), Isometric Layered Hero Illustration, React Logo

### Community 22 - "React + TypeScript + Vite Template"
Cohesion: 0.22
Nodes (9): oxlint@^1.81.0, typescript@~6.0.2, oxlint-tsgolint, Type-aware Oxlint Rules, React + TypeScript + Vite Template, @vitejs/plugin-react (Oxc), @vitejs/plugin-react-swc (SWC), oxlint (+1 more)

### Community 23 - "graphify-guard.py"
Cohesion: 0.20
Nodes (8): allow(), deny(), emit(), first_time(), graphify_root(), log(), main(), state_dir()

### Community 24 - "search.ts"
Cohesion: 0.09
Nodes (45): dayjs, JalaliCalendar(), JalaliCalendarProps, JalaliDatePicker(), JalaliDatePickerProps, JalaliDateRangePicker(), JalaliDateRangePickerProps, MonthView (+37 more)

### Community 25 - "@tanstack/react-router-devtools"
Cohesion: 0.33
Nodes (4): dotenv@^18.0.4, @tanstack/react-router-devtools@^1.167.2, dotenv, @tanstack/react-router-devtools

## Knowledge Gaps
- **6 isolated node(s):** `Wiki Index Navigation`, `React Compiler`, `Social Icon Sprite`, `Isometric Layered Hero Illustration`, `oxlint-tsgolint` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 170 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@mantine/core` connect `@mantine/core` to `routeTree.gen.ts`, `TransactionsPage.tsx`, `auth/api/hooks.ts`, `Mantine UI Dependencies`, `BudgetsPage.tsx`, `Build Dev Dependencies`, `AccountFormModal.tsx`, `DashboardPage.tsx`, `auth/api/hooks.ts`, `search.ts`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `formatCurrency()` (e.g. with `API conventions` and `UI`) actually correct?**
  _`formatCurrency()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Wiki Index Navigation`, `React Compiler`, `Social Icon Sprite` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05585106382978723 - nodes in this community are weakly interconnected._
- **Why does `react` connect `@mantine/core` to `routeTree.gen.ts`, `TransactionsPage.tsx`, `auth/api/hooks.ts`, `Mantine UI Dependencies`, `BudgetsPage.tsx`, `Build Dev Dependencies`, `AccountFormModal.tsx`, `App.tsx`, `React + TypeScript + Vite Template`, `search.ts`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `@mantine/core` be split into smaller, more focused modules?**
  _Cohesion score 0.07878787878787878 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-router` connect `auth/api/hooks.ts` to `routeTree.gen.ts`, `@mantine/core`, `TransactionsPage.tsx`, `Mantine UI Dependencies`, `BudgetsPage.tsx`, `Build Dev Dependencies`, `AccountFormModal.tsx`, `DashboardPage.tsx`, `auth/api/hooks.ts`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._