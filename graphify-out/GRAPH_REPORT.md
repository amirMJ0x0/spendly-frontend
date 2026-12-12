# Graph Report - spendly-frontend  (2026-12-11)

## Corpus Check
- 105 files · ~28,996 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .css 1)

## Summary
- 588 nodes · 1597 edges · 31 communities (25 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 36 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3f6eaf94`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- routeTree.gen.ts
- Auth UI & Forms
- JalaliDatePicker.tsx
- App.tsx
- Mantine UI Dependencies
- TS App Compiler Config
- CategoryFormModal.tsx
- TS Node Compiler Config
- Build Dev Dependencies
- Vite Build Tooling
- TransactionsPage.tsx
- DashboardPage.tsx
- Graphify Agent Workflow
- .oxlintrc.json
- Package Scripts
- TS Config Root
- Auth Token Storage
- React Compiler Note
- _authenticated.tsx
- reports/types/index.ts
- __root.tsx
- graphify-guard.py
- month.ts
- formatCurrency
- reports/index.ts
- jalali.ts
- BudgetProgressCard.tsx
- lucide-react
- DashboardFilters.tsx

## God Nodes (most connected - your core abstractions)
1. `@mantine/core` - 35 edges
2. `extractErrorMessage()` - 28 edges
3. `formatCurrency()` - 26 edges
4. `@tanstack/react-router` - 25 edges
5. `lucide-react` - 24 edges
6. `react` - 22 edges
7. `TransactionType` - 20 edges
8. `compilerOptions` - 19 edges
9. `TransactionsPage()` - 18 edges
10. `toPersianDigits()` - 18 edges

## Surprising Connections (you probably didn't know these)
- `UI` --references--> `formatCurrency()`  [INFERRED]
  AGENTS.md → src/lib/format.ts
- `React Logo` --conceptually_related_to--> `react`  [INFERRED]
  src/assets/react.svg → package.json
- `API conventions` --references--> `extractFieldErrors()`  [INFERRED]
  AGENTS.md → src/lib/errors.ts
- `State & caching` --references--> `requireAuthenticatedUser()`  [INFERRED]
  AGENTS.md → src/features/auth/api/guards.ts
- `API conventions` --references--> `formatCurrency()`  [INFERRED]
  AGENTS.md → src/lib/format.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Persian RTL UI Stack** — index_html_rtl_persian_shell, ref_fontsource_variable_vazirmatn, ref_mantine_core [INFERRED 0.75]
- **Vite Brand Assets** — src_assets_vite_svg_vite_logo, public_favicon_svg_vite_bolt_favicon, ref_vite [INFERRED 0.85]
- **Vite Entry Bootstrap Flow** — index_html_vite_entry_document, index_html_root_mount_point, src_main, src_app_app [INFERRED 0.85]

## Communities (31 total, 6 thin omitted)

### Community 0 - "routeTree.gen.ts"
Cohesion: 0.08
Nodes (29): Route, Route, Route, Route, Route, Route, Route, Route (+21 more)

### Community 1 - "Auth UI & Forms"
Cohesion: 0.12
Nodes (33): @hookform/resolvers, @tanstack/react-router, useCompleteRegistration(), useGuestLogin(), useLogout(), useRequestOTP(), useUser(), useVerifyOTP() (+25 more)

### Community 2 - "JalaliDatePicker.tsx"
Cohesion: 0.21
Nodes (16): JalaliCalendar(), JalaliCalendarProps, JalaliDatePicker(), JalaliDatePickerProps, JalaliDateRangePicker(), JalaliDateRangePickerProps, MonthView, PickerShell() (+8 more)

### Community 3 - "App.tsx"
Cohesion: 0.09
Nodes (17): Favicon Link, Root Mount Point, Vite Entry HTML Document, react-dom@^19.2.8, Purple Vite Bolt Favicon, Social Icon Sprite, Social Profile Icon Set, react-dom (+9 more)

### Community 4 - "Mantine UI Dependencies"
Cohesion: 0.08
Nodes (24): dependencies, axios@^1.20.0, dayjs@^1.11.23, dotenv@^18.0.4, @hookform/resolvers@^5.9.1, jalali-plugin-dayjs@^1.1.4, lucide-react@^1.48.0, @mantine/charts@^9.6.3 (+16 more)

### Community 5 - "TS App Compiler Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 6 - "CategoryFormModal.tsx"
Cohesion: 0.09
Nodes (39): useCreateCategory(), useDeactivateCategory(), useInvalidateCategoryData(), useUpdateCategory(), categoryApi, CategoryFormModal(), CategoryFormModalProps, TYPE_OPTIONS (+31 more)

### Community 7 - "TS Node Compiler Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 8 - "Build Dev Dependencies"
Cohesion: 0.13
Nodes (21): devDependencies, postcss@^8.5.28, postcss-preset-mantine@^1.18.0, postcss-simple-vars@^7.0.1, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^24.13.3, @types/react@^19.2.18 (+13 more)

### Community 9 - "Vite Build Tooling"
Cohesion: 0.17
Nodes (11): @tanstack/router-plugin@^1.168.40, typescript@~6.0.2, vite@^8.3.0, @vitejs/plugin-react@^6.1.1, React + TypeScript + Vite Template, @vitejs/plugin-react (Oxc), @vitejs/plugin-react-swc (SWC), @tanstack/router-plugin (+3 more)

### Community 10 - "TransactionsPage.tsx"
Cohesion: 0.09
Nodes (54): API conventions, zod@^4.6.5, @mantine/core, @mantine/hooks, @mantine/notifications, react, react-hook-form, zod (+46 more)

### Community 11 - "DashboardPage.tsx"
Cohesion: 0.12
Nodes (21): @mantine/charts, CashflowSection(), CashflowSectionProps, GRANULARITY_LABEL, GRANULARITY_OPTIONS, SERIES, dashboardRoute, DashboardSearch (+13 more)

### Community 13 - ".oxlintrc.json"
Cohesion: 0.20
Nodes (9): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema, oxlint@^1.81.0, oxlint-tsgolint, Type-aware Oxlint Rules (+1 more)

### Community 14 - "Package Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 18 - "_authenticated.tsx"
Cohesion: 0.11
Nodes (22): Commands, Feature structure, graphify, Spendly Frontend, State & caching, UI, @tanstack/react-query, AppHeader() (+14 more)

### Community 21 - "reports/types/index.ts"
Cohesion: 0.17
Nodes (17): ExpenseBreakdownCardProps, SummaryCardsProps, reportApi, BalanceListProps, STATUS_STYLE, AccountBalanceReportRow, BudgetProgressReportRow, BudgetStatus (+9 more)

### Community 22 - "__root.tsx"
Cohesion: 0.25
Nodes (7): Persian RTL Document Shell, @fontsource-variable/vazirmatn@^5.3.0, @tanstack/react-router-devtools@^1.167.2, @fontsource-variable/vazirmatn, @tanstack/react-router-devtools, RouterContext, theme

### Community 23 - "graphify-guard.py"
Cohesion: 0.20
Nodes (8): allow(), deny(), emit(), first_time(), graphify_root(), log(), main(), state_dir()

### Community 24 - "month.ts"
Cohesion: 0.13
Nodes (27): useBudgetProgress(), useCreateBudget(), useDeleteBudget(), useInvalidateBudgetData(), useUpdateBudget(), budgetApi, BudgetFormModal(), BudgetsPage() (+19 more)

### Community 25 - "formatCurrency"
Cohesion: 0.26
Nodes (11): DOT_PALETTE, ExpenseBreakdownCard(), PALETTE, CardSpec, DeltaBadge(), SummaryCards(), percentChange(), formatCompactNumber() (+3 more)

### Community 26 - "reports/index.ts"
Cohesion: 0.25
Nodes (9): DashboardPage(), RecentTransactions(), shouldRetryReportError(), useCashflowReport(), useDashboardReport(), useSummaryReport(), BalanceList(), ReportCard() (+1 more)

### Community 27 - "jalali.ts"
Cohesion: 0.23
Nodes (13): dayjs, buildJalaliMonthGrid(), formatJalaliLong(), fromJalaliDate(), JALALI_MONTHS, JALALI_WEEKDAY_NAMES, JalaliDate, jalaliFirstWeekdayIndex() (+5 more)

### Community 28 - "BudgetProgressCard.tsx"
Cohesion: 0.43
Nodes (5): BudgetProgressCard(), BudgetProgressCardProps, formatBudgetMonth(), formatJalaliMonthLabel(), toJalaliDate()

### Community 29 - "lucide-react"
Cohesion: 0.33
Nodes (5): lucide-react, SummaryMetric(), SummaryMetricProps, TransactionSummaryStrip(), TransactionSummaryStripProps

### Community 30 - "DashboardFilters.tsx"
Cohesion: 0.29
Nodes (5): DashboardFilters(), DashboardFiltersProps, PRESET_OPTIONS, TYPE_OPTIONS, DatePreset

## Knowledge Gaps
- **6 isolated node(s):** `Wiki Index Navigation`, `oxlint-tsgolint`, `React Compiler`, `Social Icon Sprite`, `Isometric Layered Hero Illustration` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 164 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@mantine/core` connect `TransactionsPage.tsx` to `Auth UI & Forms`, `JalaliDatePicker.tsx`, `Mantine UI Dependencies`, `CategoryFormModal.tsx`, `Build Dev Dependencies`, `DashboardPage.tsx`, `_authenticated.tsx`, `__root.tsx`, `formatCurrency`, `reports/index.ts`, `BudgetProgressCard.tsx`, `lucide-react`, `DashboardFilters.tsx`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `formatCurrency()` (e.g. with `API conventions` and `UI`) actually correct?**
  _`formatCurrency()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Wiki Index Navigation`, `oxlint-tsgolint`, `React Compiler` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07539118065433854 - nodes in this community are weakly interconnected._
- **Why does `react` connect `TransactionsPage.tsx` to `Auth UI & Forms`, `JalaliDatePicker.tsx`, `App.tsx`, `Mantine UI Dependencies`, `CategoryFormModal.tsx`, `Build Dev Dependencies`, `Vite Build Tooling`, `reports/index.ts`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `Auth UI & Forms` be split into smaller, more focused modules?**
  _Cohesion score 0.12070874861572536 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-router` connect `Auth UI & Forms` to `routeTree.gen.ts`, `App.tsx`, `Mantine UI Dependencies`, `Build Dev Dependencies`, `TransactionsPage.tsx`, `DashboardPage.tsx`, `_authenticated.tsx`, `__root.tsx`, `month.ts`, `reports/index.ts`, `BudgetProgressCard.tsx`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._