# Graph Report - spendly-frontend  (2026-12-13)

## Corpus Check
- 119 files · ~32,638 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .css 1)

## Summary
- 657 nodes · 1828 edges · 31 communities (23 shown, 8 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 36 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5c7295ec`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- routeTree.gen.ts
- CategoriesPage.tsx
- @mantine/core
- auth/api/hooks.ts
- dependencies
- TS App Compiler Config
- BudgetsPage.tsx
- TS Node Compiler Config
- Build Dev Dependencies
- Vite Build Tooling
- search.ts
- DashboardPage.tsx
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
- recharts@^3.10.1
- @tanstack/react-query
- @tanstack/react-router
- AccountsPage.tsx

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
- `React Logo` --conceptually_related_to--> `react`  [INFERRED]
  src/assets/react.svg → package.json
- `API conventions` --references--> `formatCurrency()`  [INFERRED]
  AGENTS.md → src/lib/format.ts
- `State & caching` --references--> `requireAuthenticatedUser()`  [INFERRED]
  AGENTS.md → src/features/auth/api/guards.ts
- `Vite Logo` --conceptually_related_to--> `vite`  [INFERRED]
  src/assets/vite.svg → package.json

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Persian RTL UI Stack** — index_html_rtl_persian_shell, ref_fontsource_variable_vazirmatn, ref_mantine_core [INFERRED 0.75]
- **Vite Brand Assets** — src_assets_vite_svg_vite_logo, public_favicon_svg_vite_bolt_favicon, ref_vite [INFERRED 0.85]
- **Vite Entry Bootstrap Flow** — index_html_vite_entry_document, index_html_root_mount_point, src_main, src_app_app [INFERRED 0.85]

## Communities (31 total, 8 thin omitted)

### Community 0 - "routeTree.gen.ts"
Cohesion: 0.08
Nodes (31): Route, Route, Route, Route, Route, Route, Route, Route (+23 more)

### Community 1 - "CategoriesPage.tsx"
Cohesion: 0.12
Nodes (27): useCategories(), useCreateCategory(), useDeactivateCategory(), useInvalidateCategoryData(), useUpdateCategory(), categoryApi, CategoriesPage(), CategoryFormModal() (+19 more)

### Community 2 - "@mantine/core"
Cohesion: 0.07
Nodes (54): API conventions, lucide-react, @mantine/core, @mantine/notifications, react, ConfirmDialog(), ConfirmDialogProps, EmptyState() (+46 more)

### Community 3 - "auth/api/hooks.ts"
Cohesion: 0.10
Nodes (39): @hookform/resolvers@^5.9.1, react-hook-form@^7.89.0, @hookform/resolvers, react-hook-form, AppHeaderProps, useCompleteRegistration(), useGuestLogin(), useLogout() (+31 more)

### Community 4 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, axios@^1.20.0, dayjs@^1.11.23, dotenv@^18.0.4, jalali-plugin-dayjs@^1.1.4, lucide-react@^1.48.0, @mantine/core@^9.6.3, @mantine/hooks@^9.6.3 (+14 more)

### Community 5 - "TS App Compiler Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 6 - "BudgetsPage.tsx"
Cohesion: 0.16
Nodes (20): useBudgetProgress(), useCreateBudget(), useDeleteBudget(), useInvalidateBudgetData(), useUpdateBudget(), budgetApi, BudgetFormModal(), BudgetFormModalProps (+12 more)

### Community 7 - "TS Node Compiler Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 8 - "Build Dev Dependencies"
Cohesion: 0.13
Nodes (21): devDependencies, postcss@^8.5.28, postcss-preset-mantine@^1.18.0, postcss-simple-vars@^7.0.1, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^24.13.3, @types/react@^19.2.18 (+13 more)

### Community 9 - "Vite Build Tooling"
Cohesion: 0.17
Nodes (11): @tanstack/router-plugin@^1.168.40, typescript@~6.0.2, vite@^8.3.0, @vitejs/plugin-react@^6.1.1, React + TypeScript + Vite Template, @vitejs/plugin-react (Oxc), @vitejs/plugin-react-swc (SWC), @tanstack/router-plugin (+3 more)

### Community 10 - "search.ts"
Cohesion: 0.09
Nodes (52): dayjs, JalaliCalendar(), JalaliCalendarProps, JalaliDatePicker(), JalaliDatePickerProps, JalaliDateRangePicker(), JalaliDateRangePickerProps, MonthView (+44 more)

### Community 11 - "DashboardPage.tsx"
Cohesion: 0.07
Nodes (51): @mantine/charts@^9.6.3, @mantine/charts, BudgetProgressCard(), BudgetProgressCardProps, formatBudgetMonth(), CashflowSection(), CashflowSectionProps, GRANULARITY_LABEL (+43 more)

### Community 13 - ".oxlintrc.json"
Cohesion: 0.20
Nodes (9): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema, oxlint@^1.81.0, oxlint-tsgolint, Type-aware Oxlint Rules (+1 more)

### Community 14 - "Package Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 18 - "notifications/api/hooks.ts"
Cohesion: 0.11
Nodes (36): applyIncomingNotification(), mapListCaches(), NotificationListData, notificationListPrefix, parseNotificationEvent(), setUnreadCount(), showLiveNotificationToast(), useMarkAllNotificationsRead() (+28 more)

### Community 21 - "App.tsx"
Cohesion: 0.15
Nodes (8): Favicon Link, Purple Vite Bolt Favicon, Social Icon Sprite, Social Profile Icon Set, App(), Isometric Layered Hero Illustration, React Logo, Vite Logo

### Community 22 - "_authenticated.tsx"
Cohesion: 0.18
Nodes (10): State & caching, AppHeader(), MobileNavDrawer(), fetchCurrentUser(), requireAuthenticatedUser(), apiClient, failedQueue, queryKeys (+2 more)

### Community 23 - "graphify-guard.py"
Cohesion: 0.20
Nodes (8): allow(), deny(), emit(), first_time(), graphify_root(), log(), main(), state_dir()

### Community 24 - "main.tsx"
Cohesion: 0.20
Nodes (9): Root Mount Point, Vite Entry HTML Document, react-dom@^19.2.8, react-dom, queryClient, Register, router, @tanstack/react-router (+1 more)

### Community 25 - "Spendly Frontend"
Cohesion: 0.33
Nodes (5): Commands, Feature structure, graphify, Spendly Frontend, UI

### Community 28 - "@tanstack/react-query"
Cohesion: 0.22
Nodes (8): Persian RTL Document Shell, @fontsource-variable/vazirmatn@^5.3.0, @tanstack/react-router-devtools@^1.167.2, @fontsource-variable/vazirmatn, @tanstack/react-query, @tanstack/react-router-devtools, RouterContext, theme

### Community 29 - "@tanstack/react-router"
Cohesion: 0.24
Nodes (5): @tanstack/react-router, MobileNavDrawerProps, NAV_ITEMS, NavItem, Route

### Community 31 - "AccountsPage.tsx"
Cohesion: 0.20
Nodes (19): AmountInput(), useAccounts(), useCreateAccount(), useDeactivateAccount(), useInvalidateAccountData(), useSetDefaultAccount(), useUpdateAccount(), accountApi (+11 more)

## Knowledge Gaps
- **6 isolated node(s):** `Wiki Index Navigation`, `oxlint-tsgolint`, `React Compiler`, `Social Icon Sprite`, `Isometric Layered Hero Illustration` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 187 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@mantine/core` connect `@mantine/core` to `CategoriesPage.tsx`, `auth/api/hooks.ts`, `dependencies`, `BudgetsPage.tsx`, `Build Dev Dependencies`, `search.ts`, `DashboardPage.tsx`, `notifications/api/hooks.ts`, `_authenticated.tsx`, `@tanstack/react-query`, `@tanstack/react-router`, `AccountsPage.tsx`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `formatCurrency()` (e.g. with `API conventions` and `UI`) actually correct?**
  _`formatCurrency()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Wiki Index Navigation`, `oxlint-tsgolint`, `React Compiler` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07777777777777778 - nodes in this community are weakly interconnected._
- **Why does `react` connect `@mantine/core` to `CategoriesPage.tsx`, `auth/api/hooks.ts`, `dependencies`, `BudgetsPage.tsx`, `Build Dev Dependencies`, `Vite Build Tooling`, `search.ts`, `DashboardPage.tsx`, `notifications/api/hooks.ts`, `App.tsx`, `main.tsx`, `AccountsPage.tsx`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `CategoriesPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11740890688259109 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `routeTree.gen.ts`, `CategoriesPage.tsx`, `@mantine/core`, `auth/api/hooks.ts`, `dependencies`, `BudgetsPage.tsx`, `Build Dev Dependencies`, `DashboardPage.tsx`, `notifications/api/hooks.ts`, `_authenticated.tsx`, `main.tsx`, `@tanstack/react-query`, `AccountsPage.tsx`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._