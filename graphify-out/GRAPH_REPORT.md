# Graph Report - spendly-frontend  (2026-12-13)

## Corpus Check
- 119 files · ~32,561 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .css 1)

## Summary
- 656 nodes · 1829 edges · 38 communities (31 shown, 7 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 36 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9f70e777`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- routeTree.gen.ts
- CategoriesPage.tsx
- TransactionsPage.tsx
- auth/api/hooks.ts
- dependencies
- TS App Compiler Config
- BudgetsPage.tsx
- TS Node Compiler Config
- Build Dev Dependencies
- Vite Build Tooling
- jalali.ts
- @mantine/core
- Graphify Agent Workflow
- .oxlintrc.json
- Package Scripts
- TS Config Root
- Auth Token Storage
- React Compiler Note
- notifications/api/hooks.ts
- App.tsx
- _authenticated.tsx
- graphify-guard.py
- main.tsx
- Spendly Frontend
- layout/types.ts
- extractErrorMessage
- @tanstack/react-query
- MobileNavDrawer.tsx
- @tanstack/react-router
- AccountsPage.tsx
- DashboardPage.tsx
- reports/index.ts
- JalaliDatePicker.tsx
- toPersianDigits
- SummaryCards.tsx
- axios

## God Nodes (most connected - your core abstractions)
1. `@mantine/core` - 41 edges
2. `extractErrorMessage()` - 38 edges
3. `lucide-react` - 30 edges
4. `@tanstack/react-router` - 27 edges
5. `formatCurrency()` - 26 edges
6. `react` - 26 edges
7. `toPersianDigits()` - 22 edges
8. `TransactionType` - 20 edges
9. `compilerOptions` - 19 edges
10. `TransactionsPage()` - 18 edges

## Surprising Connections (you probably didn't know these)
- `UI` --references--> `formatCurrency()`  [INFERRED]
  AGENTS.md → src/lib/format.ts
- `State & caching` --references--> `requireAuthenticatedUser()`  [INFERRED]
  AGENTS.md → src/features/auth/api/guards.ts
- `React Logo` --conceptually_related_to--> `react`  [INFERRED]
  src/assets/react.svg → package.json
- `API conventions` --references--> `formatCurrency()`  [INFERRED]
  AGENTS.md → src/lib/format.ts
- `API conventions` --references--> `toApiDate()`  [INFERRED]
  AGENTS.md → src/lib/format.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Persian RTL UI Stack** — index_html_rtl_persian_shell, ref_fontsource_variable_vazirmatn, ref_mantine_core [INFERRED 0.75]
- **Vite Brand Assets** — src_assets_vite_svg_vite_logo, public_favicon_svg_vite_bolt_favicon, ref_vite [INFERRED 0.85]
- **Vite Entry Bootstrap Flow** — index_html_vite_entry_document, index_html_root_mount_point, src_main, src_app_app [INFERRED 0.85]

## Communities (38 total, 7 thin omitted)

### Community 0 - "routeTree.gen.ts"
Cohesion: 0.09
Nodes (28): Route, Route, Route, Route, Route, Route, Route, AuthCompleteRegistrationRoute (+20 more)

### Community 1 - "CategoriesPage.tsx"
Cohesion: 0.14
Nodes (25): useCategories(), useCreateCategory(), useDeactivateCategory(), useInvalidateCategoryData(), useUpdateCategory(), categoryApi, CategoriesPage(), TYPE_OPTIONS (+17 more)

### Community 2 - "TransactionsPage.tsx"
Cohesion: 0.10
Nodes (35): EmptyState(), EmptyStateProps, useCreateTransaction(), useDeleteTransaction(), useInvalidateTransactionData(), useRestoreTransaction(), useTransactions(), useUpdateTransaction() (+27 more)

### Community 3 - "auth/api/hooks.ts"
Cohesion: 0.10
Nodes (39): @hookform/resolvers, @mantine/notifications, react, react-hook-form, AppHeaderProps, useCompleteRegistration(), useGuestLogin(), useLogout() (+31 more)

### Community 4 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, dayjs@^1.11.23, dotenv@^18.0.4, @hookform/resolvers@^5.9.1, jalali-plugin-dayjs@^1.1.4, lucide-react@^1.48.0, @mantine/charts@^9.6.3, @mantine/core@^9.6.3 (+21 more)

### Community 5 - "TS App Compiler Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 6 - "BudgetsPage.tsx"
Cohesion: 0.12
Nodes (31): useBudgetProgress(), useCreateBudget(), useDeleteBudget(), useInvalidateBudgetData(), useUpdateBudget(), budgetApi, BudgetFormModal(), BudgetFormModalProps (+23 more)

### Community 7 - "TS Node Compiler Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 8 - "Build Dev Dependencies"
Cohesion: 0.13
Nodes (21): devDependencies, postcss@^8.5.28, postcss-preset-mantine@^1.18.0, postcss-simple-vars@^7.0.1, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^24.13.3, @types/react@^19.2.18 (+13 more)

### Community 9 - "Vite Build Tooling"
Cohesion: 0.17
Nodes (11): @tanstack/router-plugin@^1.168.40, typescript@~6.0.2, vite@^8.3.0, @vitejs/plugin-react@^6.1.1, React + TypeScript + Vite Template, @vitejs/plugin-react (Oxc), @vitejs/plugin-react-swc (SWC), @tanstack/router-plugin (+3 more)

### Community 10 - "jalali.ts"
Cohesion: 0.23
Nodes (13): dayjs, buildJalaliMonthGrid(), formatJalaliLong(), fromJalaliDate(), JALALI_MONTHS, JALALI_WEEKDAY_NAMES, JalaliDate, jalaliFirstWeekdayIndex() (+5 more)

### Community 11 - "@mantine/core"
Cohesion: 0.14
Nodes (23): @mantine/charts, @mantine/core, CashflowSection(), GRANULARITY_LABEL, GRANULARITY_OPTIONS, SERIES, DashboardPage(), DOT_PALETTE (+15 more)

### Community 13 - ".oxlintrc.json"
Cohesion: 0.20
Nodes (9): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema, oxlint@^1.81.0, oxlint-tsgolint, Type-aware Oxlint Rules (+1 more)

### Community 14 - "Package Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 18 - "notifications/api/hooks.ts"
Cohesion: 0.12
Nodes (34): lucide-react, applyIncomingNotification(), mapListCaches(), NotificationListData, notificationListPrefix, parseNotificationEvent(), setUnreadCount(), showLiveNotificationToast() (+26 more)

### Community 21 - "App.tsx"
Cohesion: 0.15
Nodes (8): Favicon Link, Purple Vite Bolt Favicon, Social Icon Sprite, Social Profile Icon Set, App(), Isometric Layered Hero Illustration, React Logo, Vite Logo

### Community 22 - "_authenticated.tsx"
Cohesion: 0.20
Nodes (9): AppHeader(), MobileNavDrawer(), fetchCurrentUser(), requireAuthenticatedUser(), apiClient, failedQueue, queryKeys, AuthenticatedLayout() (+1 more)

### Community 23 - "graphify-guard.py"
Cohesion: 0.20
Nodes (8): allow(), deny(), emit(), first_time(), graphify_root(), log(), main(), state_dir()

### Community 24 - "main.tsx"
Cohesion: 0.25
Nodes (7): Root Mount Point, Vite Entry HTML Document, queryClient, Register, router, @tanstack/react-router, routeTree

### Community 25 - "Spendly Frontend"
Cohesion: 0.29
Nodes (6): Commands, Feature structure, graphify, Spendly Frontend, State & caching, UI

### Community 27 - "extractErrorMessage"
Cohesion: 0.12
Nodes (17): API conventions, ConfirmDialog(), ConfirmDialogProps, PageHeader(), PageHeaderProps, ProfileDetailsCard(), ProfileDetailsCardProps, ALLOWED_TYPES (+9 more)

### Community 28 - "@tanstack/react-query"
Cohesion: 0.50
Nodes (3): @tanstack/react-query, RouterContext, theme

### Community 29 - "MobileNavDrawer.tsx"
Cohesion: 0.50
Nodes (3): MobileNavDrawerProps, NAV_ITEMS, NavItem

### Community 30 - "@tanstack/react-router"
Cohesion: 0.22
Nodes (5): @tanstack/react-router, LoginPage(), Route, Route, Route

### Community 31 - "AccountsPage.tsx"
Cohesion: 0.20
Nodes (19): AmountInput(), useAccounts(), useCreateAccount(), useDeactivateAccount(), useInvalidateAccountData(), useSetDefaultAccount(), useUpdateAccount(), accountApi (+11 more)

### Community 32 - "DashboardPage.tsx"
Cohesion: 0.15
Nodes (15): DashboardFilters(), dashboardRoute, DashboardSearch, DatePreset, defaultGranularityForRange(), parseIsoDate(), parsePositiveInt(), rangeLengthDays() (+7 more)

### Community 33 - "reports/index.ts"
Cohesion: 0.20
Nodes (17): CashflowSectionProps, shouldRetryReportError(), useCashflowReport(), useDashboardReport(), useSummaryReport(), reportApi, STATUS_STYLE, BudgetProgressReport (+9 more)

### Community 34 - "JalaliDatePicker.tsx"
Cohesion: 0.25
Nodes (14): JalaliCalendar(), JalaliCalendarProps, JalaliDatePicker(), JalaliDatePickerProps, JalaliDateRangePicker(), JalaliDateRangePickerProps, MonthView, PickerShell() (+6 more)

### Community 35 - "toPersianDigits"
Cohesion: 0.42
Nodes (8): BudgetProgressCard(), BudgetProgressCardProps, formatBudgetMonth(), formatCashflowBucketLabel(), formatPercentValue(), formatJalaliMonthLabel(), toJalaliDate(), toPersianDigits()

### Community 36 - "SummaryCards.tsx"
Cohesion: 0.36
Nodes (6): CardSpec, DeltaBadge(), SummaryCards(), SummaryCardsProps, percentChange(), SummaryReport

### Community 37 - "axios"
Cohesion: 0.30
Nodes (5): Persian RTL Document Shell, axios@^1.20.0, @fontsource-variable/vazirmatn@^5.3.0, axios, @fontsource-variable/vazirmatn

## Knowledge Gaps
- **6 isolated node(s):** `Wiki Index Navigation`, `oxlint-tsgolint`, `React Compiler`, `Social Icon Sprite`, `Isometric Layered Hero Illustration` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 185 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@mantine/core` connect `@mantine/core` to `DashboardPage.tsx`, `CategoriesPage.tsx`, `TransactionsPage.tsx`, `auth/api/hooks.ts`, `dependencies`, `JalaliDatePicker.tsx`, `BudgetsPage.tsx`, `toPersianDigits`, `Build Dev Dependencies`, `SummaryCards.tsx`, `notifications/api/hooks.ts`, `_authenticated.tsx`, `extractErrorMessage`, `@tanstack/react-query`, `MobileNavDrawer.tsx`, `@tanstack/react-router`, `AccountsPage.tsx`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `formatCurrency()` (e.g. with `API conventions` and `UI`) actually correct?**
  _`formatCurrency()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Wiki Index Navigation`, `oxlint-tsgolint`, `React Compiler` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08735632183908046 - nodes in this community are weakly interconnected._
- **Why does `react` connect `auth/api/hooks.ts` to `CategoriesPage.tsx`, `TransactionsPage.tsx`, `JalaliDatePicker.tsx`, `dependencies`, `BudgetsPage.tsx`, `Build Dev Dependencies`, `Vite Build Tooling`, `@mantine/core`, `notifications/api/hooks.ts`, `App.tsx`, `main.tsx`, `extractErrorMessage`, `AccountsPage.tsx`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `CategoriesPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13513513513513514 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `DashboardPage.tsx`, `CategoriesPage.tsx`, `TransactionsPage.tsx`, `auth/api/hooks.ts`, `dependencies`, `toPersianDigits`, `BudgetsPage.tsx`, `routeTree.gen.ts`, `Build Dev Dependencies`, `@mantine/core`, `notifications/api/hooks.ts`, `_authenticated.tsx`, `main.tsx`, `extractErrorMessage`, `@tanstack/react-query`, `MobileNavDrawer.tsx`, `AccountsPage.tsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._