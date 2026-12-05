# Graph Report - spendly-frontend  (2026-12-05)

## Corpus Check
- 64 files · ~14,263 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .css 1)

## Summary
- 352 nodes · 756 edges · 22 communities (15 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 24 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `87bd7fa9`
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
- React + TypeScript + Vite Template
- Graphify Agent Workflow
- .oxlintrc.json
- Package Scripts
- TS Config Root
- Auth Token Storage
- React Compiler Note
- __root.tsx
- @mantine/modals@^9.6.3

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 19 edges
2. `compilerOptions` - 19 edges
3. `@mantine/core` - 18 edges
4. `extractErrorMessage()` - 15 edges
5. `react` - 15 edges
6. `compilerOptions` - 15 edges
7. `AccountsPage()` - 13 edges
8. `FileRoutesByPath` - 12 edges
9. `CategoriesPage()` - 10 edges
10. `AuthForm()` - 10 edges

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

## Communities (22 total, 7 thin omitted)

### Community 0 - "Route Tree & Routing"
Cohesion: 0.07
Nodes (31): Route, LoginPage(), Route, Route, Route, Route, Route, Route (+23 more)

### Community 1 - "Auth UI & Forms"
Cohesion: 0.13
Nodes (31): @hookform/resolvers, useCompleteRegistration(), useGuestLogin(), useLogout(), useRequestOTP(), useUser(), useVerifyOTP(), authApi (+23 more)

### Community 2 - "App Shell & Navigation"
Cohesion: 0.12
Nodes (21): lucide-react, @tanstack/react-query, @tanstack/react-router, AppHeader(), AppHeaderProps, MobileNavDrawer(), MobileNavDrawerProps, NAV_ITEMS (+13 more)

### Community 3 - "main.tsx"
Cohesion: 0.09
Nodes (17): Favicon Link, Root Mount Point, Vite Entry HTML Document, react-dom@^19.2.8, Purple Vite Bolt Favicon, Social Icon Sprite, Social Profile Icon Set, react-dom (+9 more)

### Community 4 - "Mantine UI Dependencies"
Cohesion: 0.08
Nodes (26): dependencies, axios@^1.20.0, dayjs@^1.11.23, dotenv@^18.0.4, @hookform/resolvers@^5.9.1, lucide-react@^1.48.0, @mantine/charts@^9.6.3, @mantine/core@^9.6.3 (+18 more)

### Community 5 - "TS App Compiler Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 6 - "CategoryFormModal.tsx"
Cohesion: 0.14
Nodes (26): @mantine/core, react, react-hook-form, EmptyState(), EmptyStateProps, PageHeader(), PageHeaderProps, useCategories() (+18 more)

### Community 7 - "TS Node Compiler Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 8 - "Build Dev Dependencies"
Cohesion: 0.13
Nodes (21): devDependencies, postcss@^8.5.28, postcss-preset-mantine@^1.18.0, postcss-simple-vars@^7.0.1, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^24.13.3, @types/react@^19.2.18 (+13 more)

### Community 9 - "Vite Build Tooling"
Cohesion: 0.20
Nodes (8): @tanstack/router-plugin@^1.168.40, vite@^8.3.0, @vitejs/plugin-react@^6.1.1, @vitejs/plugin-react (Oxc), @vitejs/plugin-react-swc (SWC), @tanstack/router-plugin, vite, @vitejs/plugin-react

### Community 10 - "AccountsPage.tsx"
Cohesion: 0.15
Nodes (22): ConfirmDialog(), ConfirmDialogProps, useAccounts(), useCreateAccount(), useDeactivateAccount(), useInvalidateAccountData(), useSetDefaultAccount(), useUpdateAccount() (+14 more)

### Community 11 - "React + TypeScript + Vite Template"
Cohesion: 0.29
Nodes (7): oxlint@^1.81.0, typescript@~6.0.2, oxlint-tsgolint, Type-aware Oxlint Rules, React + TypeScript + Vite Template, oxlint, typescript

### Community 13 - ".oxlintrc.json"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 14 - "Package Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 18 - "__root.tsx"
Cohesion: 0.20
Nodes (9): Persian RTL Document Shell, @fontsource-variable/vazirmatn@^5.3.0, @mantine/notifications@^9.6.3, @tanstack/react-router-devtools@^1.167.2, @fontsource-variable/vazirmatn, @mantine/notifications, @tanstack/react-router-devtools, RouterContext (+1 more)

## Knowledge Gaps
- **6 isolated node(s):** `Social Icon Sprite`, `Isometric Layered Hero Illustration`, `Wiki Index Navigation`, `React Compiler`, `oxlint-tsgolint` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 116 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `CategoryFormModal.tsx` to `Auth UI & Forms`, `main.tsx`, `Mantine UI Dependencies`, `Build Dev Dependencies`, `AccountsPage.tsx`, `React + TypeScript + Vite Template`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **What connects `Social Icon Sprite`, `Isometric Layered Hero Illustration`, `Wiki Index Navigation` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Route Tree & Routing` be split into smaller, more focused modules?**
  _Cohesion score 0.06829268292682927 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-router` connect `App Shell & Navigation` to `Route Tree & Routing`, `Auth UI & Forms`, `main.tsx`, `Mantine UI Dependencies`, `CategoryFormModal.tsx`, `Build Dev Dependencies`, `AccountsPage.tsx`, `__root.tsx`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Should `Auth UI & Forms` be split into smaller, more focused modules?**
  _Cohesion score 0.1294871794871795 - nodes in this community are weakly interconnected._
- **Why does `@mantine/core` connect `CategoryFormModal.tsx` to `Route Tree & Routing`, `Auth UI & Forms`, `App Shell & Navigation`, `Mantine UI Dependencies`, `Build Dev Dependencies`, `AccountsPage.tsx`, `__root.tsx`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `App Shell & Navigation` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._