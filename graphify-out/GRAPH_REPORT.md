# Graph Report - spendly-frontend  (2026-12-08)

## Corpus Check
- 81 files · ~19,221 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .css 1)

## Summary
- 433 nodes · 1047 edges · 23 communities (17 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d7f80b3f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Route Tree & Routing
- Auth UI & Forms
- App Shell & Navigation
- main.tsx
- Mantine UI Dependencies
- TS App Compiler Config
- CategoryFormModal.tsx
- TS Node Compiler Config
- Build Dev Dependencies
- Vite Build Tooling
- AccountsPage.tsx
- JalaliDatePicker.tsx
- Graphify Agent Workflow
- .oxlintrc.json
- Package Scripts
- TS Config Root
- Auth Token Storage
- React Compiler Note
- TransactionsPage.tsx
- __root.tsx
- dayjs.ts

## God Nodes (most connected - your core abstractions)
1. `@mantine/core` - 24 edges
2. `@tanstack/react-router` - 20 edges
3. `extractErrorMessage()` - 19 edges
4. `compilerOptions` - 19 edges
5. `TransactionsPage()` - 18 edges
6. `react` - 18 edges
7. `lucide-react` - 15 edges
8. `compilerOptions` - 15 edges
9. `TransactionType` - 13 edges
10. `AccountsPage()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `React Logo` --conceptually_related_to--> `react`  [INFERRED]
  src/assets/react.svg → package.json
- `Vite Logo` --conceptually_related_to--> `vite`  [INFERRED]
  src/assets/vite.svg → package.json
- `App()` --references--> `Social Profile Icon Set`  [EXTRACTED]
  src/App.tsx → public/icons.svg
- `Purple Vite Bolt Favicon` --semantically_similar_to--> `Vite Logo`  [INFERRED] [semantically similar]
  public/favicon.svg → src/assets/vite.svg
- `Favicon Link` --references--> `Purple Vite Bolt Favicon`  [EXTRACTED]
  index.html → public/favicon.svg

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Persian RTL UI Stack** — index_html_rtl_persian_shell, ref_fontsource_variable_vazirmatn, ref_mantine_core [INFERRED 0.75]
- **Vite Brand Assets** — src_assets_vite_svg_vite_logo, public_favicon_svg_vite_bolt_favicon, ref_vite [INFERRED 0.85]
- **Vite Entry Bootstrap Flow** — index_html_vite_entry_document, index_html_root_mount_point, src_main, src_app_app [INFERRED 0.85]

## Communities (23 total, 6 thin omitted)

### Community 0 - "Route Tree & Routing"
Cohesion: 0.07
Nodes (30): Route, Route, Route, Route, Route, Route, Route, Route (+22 more)

### Community 1 - "Auth UI & Forms"
Cohesion: 0.11
Nodes (36): @hookform/resolvers, @mantine/notifications, react-hook-form, @tanstack/react-router, useCompleteRegistration(), useGuestLogin(), useLogout(), useRequestOTP() (+28 more)

### Community 2 - "App Shell & Navigation"
Cohesion: 0.11
Nodes (23): lucide-react, @tanstack/react-query, AppHeader(), AppHeaderProps, MobileNavDrawer(), MobileNavDrawerProps, NAV_ITEMS, NavItem (+15 more)

### Community 3 - "main.tsx"
Cohesion: 0.09
Nodes (17): Favicon Link, Root Mount Point, Vite Entry HTML Document, react-dom@^19.2.8, Purple Vite Bolt Favicon, Social Icon Sprite, Social Profile Icon Set, react-dom (+9 more)

### Community 4 - "Mantine UI Dependencies"
Cohesion: 0.08
Nodes (25): dependencies, axios@^1.20.0, dotenv@^18.0.4, @hookform/resolvers@^5.9.1, lucide-react@^1.48.0, @mantine/charts@^9.6.3, @mantine/core@^9.6.3, @mantine/hooks@^9.6.3 (+17 more)

### Community 5 - "TS App Compiler Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 6 - "CategoryFormModal.tsx"
Cohesion: 0.14
Nodes (27): @mantine/core, react, EmptyState(), EmptyStateProps, PageHeader(), PageHeaderProps, useCreateCategory(), useDeactivateCategory() (+19 more)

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
Cohesion: 0.23
Nodes (18): useAccounts(), useCreateAccount(), useDeactivateAccount(), useInvalidateAccountData(), useSetDefaultAccount(), useUpdateAccount(), accountApi, AccountCard() (+10 more)

### Community 11 - "JalaliDatePicker.tsx"
Cohesion: 0.15
Nodes (29): JalaliCalendar(), JalaliCalendarProps, JalaliDatePicker(), JalaliDatePickerProps, JalaliDateRangePicker(), JalaliDateRangePickerProps, MonthView, PickerShell() (+21 more)

### Community 13 - ".oxlintrc.json"
Cohesion: 0.20
Nodes (9): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema, oxlint@^1.81.0, oxlint-tsgolint, Type-aware Oxlint Rules (+1 more)

### Community 14 - "Package Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 21 - "TransactionsPage.tsx"
Cohesion: 0.10
Nodes (36): ConfirmDialog(), ConfirmDialogProps, useCategories(), useCreateTransaction(), useDeleteTransaction(), useInvalidateTransactionData(), useRestoreTransaction(), useTransactions() (+28 more)

### Community 22 - "__root.tsx"
Cohesion: 0.25
Nodes (7): Persian RTL Document Shell, @fontsource-variable/vazirmatn@^5.3.0, @tanstack/react-router-devtools@^1.167.2, @fontsource-variable/vazirmatn, @tanstack/react-router-devtools, RouterContext, theme

### Community 24 - "dayjs.ts"
Cohesion: 0.40
Nodes (4): dayjs@^1.11.23, jalali-plugin-dayjs@^1.1.4, dayjs, jalali-plugin-dayjs

## Knowledge Gaps
- **6 isolated node(s):** `Wiki Index Navigation`, `React Compiler`, `oxlint-tsgolint`, `@vitejs/plugin-react-swc (SWC)`, `Social Icon Sprite` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 129 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `CategoryFormModal.tsx` to `Auth UI & Forms`, `main.tsx`, `Mantine UI Dependencies`, `Build Dev Dependencies`, `Vite Build Tooling`, `AccountsPage.tsx`, `JalaliDatePicker.tsx`, `TransactionsPage.tsx`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **What connects `Wiki Index Navigation`, `React Compiler`, `oxlint-tsgolint` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Route Tree & Routing` be split into smaller, more focused modules?**
  _Cohesion score 0.07396870554765292 - nodes in this community are weakly interconnected._
- **Why does `@mantine/core` connect `CategoryFormModal.tsx` to `Auth UI & Forms`, `App Shell & Navigation`, `Mantine UI Dependencies`, `Build Dev Dependencies`, `AccountsPage.tsx`, `JalaliDatePicker.tsx`, `TransactionsPage.tsx`, `__root.tsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `Auth UI & Forms` be split into smaller, more focused modules?**
  _Cohesion score 0.10823311748381129 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-router` connect `Auth UI & Forms` to `Route Tree & Routing`, `App Shell & Navigation`, `main.tsx`, `Mantine UI Dependencies`, `CategoryFormModal.tsx`, `Build Dev Dependencies`, `AccountsPage.tsx`, `TransactionsPage.tsx`, `__root.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `App Shell & Navigation` be split into smaller, more focused modules?**
  _Cohesion score 0.10953058321479374 - nodes in this community are weakly interconnected._