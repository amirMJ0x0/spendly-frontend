# Graph Report - spendly-frontend  (2026-12-01)

## Corpus Check
- Corpus is ~7,564 words - fits in a single context window. You may not need a graph.

## Summary
- 297 nodes · 495 edges · 20 communities (13 shown, 7 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 23 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Route Tree & Routing
- Auth UI & Forms
- App Shell & Navigation
- App Entry & Brand Assets
- Mantine UI Dependencies
- TS App Compiler Config
- Auth Types & Contracts
- TS Node Compiler Config
- Build Dev Dependencies
- Vite Build Tooling
- Date & Currency Formatting
- Lint & Language Tooling
- Graphify Agent Workflow
- Oxlint Rule Configuration
- Package Scripts
- TS Config Root
- Auth Token Storage
- React Compiler Note

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 19 edges
2. `compilerOptions` - 19 edges
3. `compilerOptions` - 15 edges
4. `AuthForm()` - 11 edges
5. `@mantine/core` - 9 edges
6. `react` - 8 edges
7. `CompleteRegistrationForm()` - 8 edges
8. `@tanstack/react-query` - 7 edges
9. `useRegistrationStore` - 7 edges
10. `extractErrorMessage()` - 7 edges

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
- **Vite Entry Bootstrap Flow** — index_html_vite_entry_document, index_html_root_mount_point, src_main, src_app_app [INFERRED 0.85]
- **Persian RTL UI Stack** — index_html_rtl_persian_shell, ref_fontsource_variable_vazirmatn, ref_mantine_core [INFERRED 0.75]
- **Vite Brand Assets** — src_assets_vite_svg_vite_logo, public_favicon_svg_vite_bolt_favicon, ref_vite [INFERRED 0.85]

## Communities (20 total, 7 thin omitted)

### Community 0 - "Route Tree & Routing"
Cohesion: 0.05
Nodes (33): @tanstack/react-router@^1.170.39, @tanstack/react-router, Route, Route, Route, Route, Route, Route (+25 more)

### Community 1 - "Auth UI & Forms"
Cohesion: 0.09
Nodes (34): axios@^1.20.0, @hookform/resolvers@^5.9.1, @mantine/core@^9.6.3, @mantine/notifications@^9.6.3, react-hook-form@^7.89.0, axios, @hookform/resolvers, @mantine/core (+26 more)

### Community 2 - "App Shell & Navigation"
Cohesion: 0.12
Nodes (21): lucide-react@^1.48.0, lucide-react, @tanstack/react-query, AppHeader(), AppHeaderProps, MobileNavDrawer(), MobileNavDrawerProps, NAV_ITEMS (+13 more)

### Community 3 - "App Entry & Brand Assets"
Cohesion: 0.08
Nodes (22): Favicon Link, Root Mount Point, Persian RTL Document Shell, Vite Entry HTML Document, @fontsource-variable/vazirmatn@^5.3.0, react@^19.2.8, react-dom@^19.2.8, Purple Vite Bolt Favicon (+14 more)

### Community 4 - "Mantine UI Dependencies"
Cohesion: 0.11
Nodes (24): dependencies, dotenv@^18.0.4, @mantine/charts@^9.6.3, @mantine/dates@^9.6.3, @mantine/hooks@^9.6.3, @mantine/modals@^9.6.3, recharts@^3.10.1, @tanstack/react-query@^5.104.0 (+16 more)

### Community 5 - "TS App Compiler Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 6 - "Auth Types & Contracts"
Cohesion: 0.24
Nodes (15): AUTH_KEYS, useUser(), authApi, AuthTokens, CompleteRegistrationPayload, CompleteRegistrationResponse, GuestLoginResponse, LogoutResponse (+7 more)

### Community 7 - "TS Node Compiler Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 8 - "Build Dev Dependencies"
Cohesion: 0.15
Nodes (13): devDependencies, postcss@^8.5.28, postcss-preset-mantine@^1.18.0, postcss-simple-vars@^7.0.1, @types/node@^24.13.3, @types/react@^19.2.18, @types/react-dom@^19.2.7, postcss (+5 more)

### Community 9 - "Vite Build Tooling"
Cohesion: 0.20
Nodes (8): @tanstack/router-plugin@^1.168.40, vite@^8.3.0, @vitejs/plugin-react@^6.1.1, @vitejs/plugin-react (Oxc), @vitejs/plugin-react-swc (SWC), @tanstack/router-plugin, vite, @vitejs/plugin-react

### Community 11 - "Lint & Language Tooling"
Cohesion: 0.29
Nodes (7): oxlint@^1.81.0, typescript@~6.0.2, oxlint-tsgolint, Type-aware Oxlint Rules, React + TypeScript + Vite Template, oxlint, typescript

### Community 13 - "Oxlint Rule Configuration"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 14 - "Package Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

## Knowledge Gaps
- **6 isolated node(s):** `Wiki Index Navigation`, `@vitejs/plugin-react-swc (SWC)`, `React Compiler`, `oxlint-tsgolint`, `Isometric Layered Hero Illustration` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 120 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `Route Tree & Routing` to `Auth UI & Forms`, `App Shell & Navigation`, `App Entry & Brand Assets`, `Mantine UI Dependencies`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **What connects `Wiki Index Navigation`, `@vitejs/plugin-react-swc (SWC)`, `React Compiler` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Route Tree & Routing` be split into smaller, more focused modules?**
  _Cohesion score 0.05442176870748299 - nodes in this community are weakly interconnected._
- **Why does `react` connect `App Entry & Brand Assets` to `Auth UI & Forms`, `Lint & Language Tooling`, `Mantine UI Dependencies`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `Auth UI & Forms` be split into smaller, more focused modules?**
  _Cohesion score 0.09408033826638477 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-query` connect `App Shell & Navigation` to `Route Tree & Routing`, `App Entry & Brand Assets`, `Mantine UI Dependencies`, `Auth Types & Contracts`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `App Shell & Navigation` be split into smaller, more focused modules?**
  _Cohesion score 0.11693548387096774 - nodes in this community are weakly interconnected._