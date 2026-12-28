# Graph Report - sotaisan  (2026-12-28)

## Corpus Check
- 15 files · ~18,619 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .webmanifest 1)

## Summary
- 254 nodes · 514 edges · 15 communities (12 shown, 3 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `23190b4d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- auth.users
- renderView
- viewType
- lib/prices.js
- Design System Master File
- boot
- render
- package.json
- Sổ tài sản — quản lý tài chính cá nhân
- public.goals
- vercel.json
- goalInfo
- CLAUDE.md

## God Nodes (most connected - your core abstractions)
1. `render()` - 26 edges
2. `renderView()` - 22 edges
3. `submitEdit()` - 16 edges
4. `valueOf()` - 13 edges
5. `numIn()` - 13 edges
6. `viewType()` - 12 edges
7. `refreshPrices()` - 10 edges
8. `boot()` - 10 edges
9. `curSnap()` - 9 edges
10. `viewCashflow()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `cashflows_recurring_idx` --indexes--> `public.cashflows`  [EXTRACTED]
  supabase/cf_plans.sql → supabase/cashflows.sql
- `public.cashflow_apply()` --writes_to--> `public.assets`  [EXTRACTED]
  supabase/cashflows.sql → supabase/schema.sql
- `public.cashflows` --references--> `public.assets`  [EXTRACTED]
  supabase/cashflows.sql → supabase/schema.sql
- `public.cf_recurring` --references--> `public.assets`  [EXTRACTED]
  supabase/cf_plans.sql → supabase/schema.sql

## Import Cycles
- None detected.

## Communities (15 total, 3 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.07
Nodes (38): bioRegister(), cfAccMatch(), cfApplyLocal(), cfCalc(), cfDetectDay(), cfParseDay(), cfQuickGo(), cfQuickKeep() (+30 more)

### Community 1 - "auth.users"
Cohesion: 0.11
Nodes (22): cashflow_apply, cashflows_account_idx, cashflows_to_account_idx, cashflows_user_day_idx, public.cashflow_apply(), public.cashflows, cashflows_recurring_idx, cf_recurring_account_idx (+14 more)

### Community 2 - "renderView"
Cohesion: 0.11
Nodes (29): bankBadge(), budCalc(), catColor(), cfDefaultMonth(), cfFiltered(), cfPlanHTML(), cfYearData(), donutSVG() (+21 more)

### Community 3 - "viewType"
Cohesion: 0.11
Nodes (28): autoSnap(), chgOf(), contrib(), costOf(), curSnap(), delAsset(), drawSeries(), flows() (+20 more)

### Community 4 - "lib/prices.js"
Cohesion: 0.19
Nodes (15): { createClient }, clean(), fxCache, getAll(), getCrypto(), getGold(), getJSON(), getStocks() (+7 more)

### Community 5 - "Design System Master File"
Cohesion: 0.12
Nodes (16): Additional Forbidden Patterns, Anti-Patterns (Do NOT Use), Buttons, Cards, Color Palette, Component Specs, Design System Master File, Global Rules (+8 more)

### Community 6 - "boot"
Cohesion: 0.18
Nodes (16): alertBanner(), boot(), doImport(), donutHTML(), openWS(), priceRender(), privApply(), privToggle() (+8 more)

### Community 7 - "render"
Cohesion: 0.13
Nodes (26): cashCalc(), cfDelete(), gmanDelete(), goalDelete(), goalRef(), goldAdjustBank(), goldDelete(), maskMoney() (+18 more)

### Community 8 - "package.json"
Cohesion: 0.22
Nodes (9): dependencies, @supabase/supabase-js@^2.45.4, description, engines, node, name, private, version (+1 more)

### Community 9 - "Sổ tài sản — quản lý tài chính cá nhân"
Cohesion: 0.20
Nodes (9): 1. Supabase, 2. Vercel, Chuyển dữ liệu từ Google Sheet, Chạy thử trên máy, Cấu trúc, Ghi chú, Graphify (sơ đồ code cho AI), Sổ tài sản — quản lý tài chính cá nhân (+1 more)

### Community 11 - "vercel.json"
Cohesion: 0.33
Nodes (5): maxDuration, crons, functions, api/*.js, regions

### Community 13 - "goalInfo"
Cohesion: 1.00
Nodes (3): goalCard(), goalInfo(), viewGoals()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@supabase/supabase-js` connect `package.json` to `lib/prices.js`?**
  _High betweenness centrality (0.005) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `submitEdit()` (e.g. with `app.js` and `maskMoney()`) actually correct?**
  _`submitEdit()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.0660377358490566 - nodes in this community are weakly interconnected._
- **Why does `render()` connect `render` to `app.js`, `renderView`, `viewType`, `boot`?**
  _High betweenness centrality (0.004) - this node is a cross-community bridge._
- **Should `auth.users` be split into smaller, more focused modules?**
  _Cohesion score 0.11494252873563218 - nodes in this community are weakly interconnected._
- **Should `renderView` be split into smaller, more focused modules?**
  _Cohesion score 0.10837438423645321 - nodes in this community are weakly interconnected._
- **Should `viewType` be split into smaller, more focused modules?**
  _Cohesion score 0.11375661375661375 - nodes in this community are weakly interconnected._