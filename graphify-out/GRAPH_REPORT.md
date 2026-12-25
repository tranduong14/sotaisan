# Graph Report - fin  (2026-12-25)

## Corpus Check
- 13 files · ~17,082 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .webmanifest 1)

## Summary
- 237 nodes · 478 edges · 13 communities (12 shown, 1 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cfd8d896`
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
- lkSubmit
- package.json
- Sổ tài sản — quản lý tài chính cá nhân
- cfApplyLocal
- vercel.json

## God Nodes (most connected - your core abstractions)
1. `render()` - 24 edges
2. `renderView()` - 21 edges
3. `submitEdit()` - 15 edges
4. `viewType()` - 12 edges
5. `numIn()` - 12 edges
6. `valueOf()` - 11 edges
7. `refreshPrices()` - 10 edges
8. `boot()` - 10 edges
9. `viewCashflow()` - 9 edges
10. `renderHero()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `cashflows_recurring_idx` --indexes--> `public.cashflows`  [EXTRACTED]
  supabase/cf_plans.sql → supabase/cashflows.sql
- `public.cashflows` --references--> `public.assets`  [EXTRACTED]
  supabase/cashflows.sql → supabase/schema.sql
- `public.cashflow_apply()` --writes_to--> `public.assets`  [EXTRACTED]
  supabase/cashflows.sql → supabase/schema.sql
- `public.cf_recurring` --references--> `public.assets`  [EXTRACTED]
  supabase/cf_plans.sql → supabase/schema.sql

## Import Cycles
- None detected.

## Communities (13 total, 1 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.07
Nodes (40): bioRegister(), cashCalc(), cfAccMatch(), cfCalc(), cfDelete(), cfDetectDay(), cfParseDay(), cfQuickGo() (+32 more)

### Community 1 - "auth.users"
Cohesion: 0.11
Nodes (22): cashflow_apply, cashflows_account_idx, cashflows_to_account_idx, cashflows_user_day_idx, public.cashflow_apply(), public.cashflows, cashflows_recurring_idx, cf_recurring_account_idx (+14 more)

### Community 2 - "renderView"
Cohesion: 0.10
Nodes (30): bankBadge(), budCalc(), catColor(), cfDefaultMonth(), cfFiltered(), cfPlanHTML(), cfYearData(), donutSVG() (+22 more)

### Community 3 - "viewType"
Cohesion: 0.13
Nodes (24): autoSnap(), chgOf(), contrib(), costOf(), curSnap(), delAsset(), drawSeries(), flows() (+16 more)

### Community 4 - "lib/prices.js"
Cohesion: 0.19
Nodes (15): { createClient }, clean(), fxCache, getAll(), getCrypto(), getGold(), getJSON(), getStocks() (+7 more)

### Community 5 - "Design System Master File"
Cohesion: 0.12
Nodes (16): Additional Forbidden Patterns, Anti-Patterns (Do NOT Use), Buttons, Cards, Color Palette, Component Specs, Design System Master File, Global Rules (+8 more)

### Community 6 - "boot"
Cohesion: 0.18
Nodes (16): alertBanner(), boot(), doImport(), donutHTML(), openWS(), priceRender(), privApply(), privToggle() (+8 more)

### Community 7 - "lkSubmit"
Cohesion: 0.19
Nodes (14): lkBio(), lkDone(), lkDots(), lkKey(), lkMsg(), lkOpen(), lkRender(), lkShake() (+6 more)

### Community 8 - "package.json"
Cohesion: 0.22
Nodes (9): dependencies, @supabase/supabase-js@^2.45.4, description, engines, node, name, private, version (+1 more)

### Community 9 - "Sổ tài sản — quản lý tài chính cá nhân"
Cohesion: 0.22
Nodes (8): 1. Supabase, 2. Vercel, Chuyển dữ liệu từ Google Sheet, Chạy thử trên máy, Cấu trúc, Ghi chú, Sổ tài sản — quản lý tài chính cá nhân, Triển khai (khoảng 10 phút)

### Community 10 - "cfApplyLocal"
Cohesion: 0.40
Nodes (6): cfApplyLocal(), cfRefreshAccounts(), del(), load(), save(), seed()

### Community 11 - "vercel.json"
Cohesion: 0.33
Nodes (5): maxDuration, crons, functions, api/*.js, regions

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@supabase/supabase-js` connect `package.json` to `lib/prices.js`?**
  _High betweenness centrality (0.006) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `submitEdit()` (e.g. with `app.js` and `maskMoney()`) actually correct?**
  _`submitEdit()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07474747474747474 - nodes in this community are weakly interconnected._
- **Why does `render()` connect `app.js` to `renderView`, `viewType`, `boot`?**
  _High betweenness centrality (0.004) - this node is a cross-community bridge._
- **Should `auth.users` be split into smaller, more focused modules?**
  _Cohesion score 0.11494252873563218 - nodes in this community are weakly interconnected._
- **Should `renderView` be split into smaller, more focused modules?**
  _Cohesion score 0.10344827586206896 - nodes in this community are weakly interconnected._
- **Should `viewType` be split into smaller, more focused modules?**
  _Cohesion score 0.13405797101449277 - nodes in this community are weakly interconnected._