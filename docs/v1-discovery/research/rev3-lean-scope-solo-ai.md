# Finioo V1, Revision 3: Lean Scope for a Solo Founder Building with Claude

| | |
|---|---|
| **Document** | Engineering plan for Finioo V1 under the founder decisions of 2026-10-20. It covers architecture, scope cut, milestones, repo and build order, quality system and risks |
| **Date** | 2026-10-20 |
| **Written as** | A pragmatic CTO who has shipped products as a solo engineer with an AI coding agent (Claude Code) |
| **Builds on** | `FINIO_V1_PRODUCT_UNDERSTANDING.md` (rev 2), `research/ai-architecture.md`, `01-pm-product-audit.md`, `02-accuracy-audit.md`, `03-ceo-cfo-fit.md`, `seg-healthcare.md`, `comp-startup-smb.md`. Rev 2 is not modified. Where this document conflicts with rev 2, **this document follows the founder decisions of 2026-10-20** |
| **Overrides applied** | (1) The name is **Finioo**. (2) The first customers are **founders**: (A) small-SaaS founders, Bangladeshi and global English-speaking; (B) founders/promoters putting big money into a **hospital**, mainly Bangladesh/South Asia. CA firms, consultants and mid-market CFOs come later. (3) **The AI does whatever the user asks**, including 100 input changes at once, with no approval gate. It interviews, researches and proposes values when the founder doesn't know them, and gives suggestions and recommendations. Undo, history and attribution stay as a silent safety net. (4) The **team is the founder (one engineer) plus Claude**. (5) A CA reviewer is hoped for but not guaranteed, and not available from week 1. (6) Entity, VAT, budget and billing are undecided |
| **Evidence tags** | `[V]` verified on 2026-10-20 against the URL in §13. `[R2]` taken from the rev-2 research files. `[Inference]` my engineering judgement. **UNVERIFIED** means it could not be confirmed and must not be relied on |

---

## 0. TL;DR

**The plan in one paragraph.** Build Finioo as **one Next.js + TypeScript app** on **Vercel**, with **Supabase** (Postgres, Auth, Storage) in Singapore. One pure-TypeScript **engine package** runs in both the browser and the server. A thin **command layer** applies typed operations, with **no approval gate**. An **MCP server** lives inside the same app, so the founder's own Claude can drive Finioo from week 4, before any real UI exists. Build the **engine first** and test it first, and make **MCP the first user interface**. The web app, in-app chat, voice and exports follow. Kubernetes/ECS, Keycloak, Redis, Python workers, a Java billing service, ChangeSets, pending inboxes and risk-class policies are all dropped from V1.

**What changes from rev 2:**

| | Rev 2 | Rev 3 (this plan) |
|---|---|---|
| Team | 8–9 engineers, ~13 FTE | 1 founder-engineer + Claude Code |
| Effort | ~179 base / ~270 planning eng-weeks | **~28 solo build-weeks** at a much smaller scope, including a ~2-week buffer (§5.2) |
| Beachhead | CA firms and loan modelers | SaaS founders (A) and hospital founders (B) |
| AI policy | Propose-by-default, risk classes R0–R4, approval inbox | **Apply immediately.** Every change is versioned, attributed and revertible |
| Infra | AWS ECS, RDS, Redis, S3, Keycloak, Python and Java services | Vercel + Supabase, plus Anthropic and an STT API. Nothing to patch or page on |
| Public V1 | Early Sep 2027 | **Mon 2 Aug 2027 (P50, full scope)**. **Mon 5 Jul 2027** if cut-order items 1–3 move to V1.x. **Mon 27 Sep 2027 (P80)** |

**Milestones** (calendar weeks; week 1 starts Mon 2 Nov 2026):

| # | Milestone | Date | Who uses it |
|---|---|---|---|
| M1 | **Alpha-0**: SaaS model built by the founder's Claude Code over local MCP | Fri 27 Nov 2026 (wk 4) | Founder |
| M2 | **Alpha-1**: remote MCP with OAuth in claude.ai, plus a read-only web viewer | Fri 11 Dec 2026 (wk 6) | Founder + 3–5 friendly SaaS founders using their own Claude |
| M3 | **Alpha-2**: hospital feasibility over MCP, with the hospital golden model passing | Fri 22 Jan 2027 (wk 12) | + 1–2 hospital promoters (founder-assisted) |
| M4a | **Closed beta, wave 1**: basic web app (input cards, statements, scenarios) + in-app chat with research and recommendations | Mon 22 Mar 2027 (wk 21) | 8–10 SaaS founders; 2–3 hospital promoters with founder support |
| M4b | **Closed beta, wave 2**: onboarding wizard, dashboards, history UI, PDF/Excel packs v0 | Mon 26 Apr 2027 (wk 26) | 10–15 SaaS founders, 3–5 hospital promoters, self-serve |
| M5 | **Public V1** | **Mon 2 Aug 2027 (wk 40) P50**; Mon 5 Jul 2027 (wk 36) with cut items 1–3; Mon 27 Sep 2027 (wk 48) P80 | Public (global SaaS founders + BD founders) |

**The product loop V1 must deliver for both personas** (this is the AI value the founder asked for):

> **Interview** (ask for what's missing) → **Research and propose** (benchmarks with sources and ranges when the founder doesn't know) → **Build and change** (any number of edits in one go) → **Diagnose and recommend** (deterministic rules find problems; the AI quantifies options by simulating them) → **Output** (investor pack, bank pack, Excel).

It is engine-backed rather than prompt magic. The template defines what the model needs. The engine knows which inputs are still open, and the insight rules find the problems. Claude asks, researches, writes and explains.

**Non-negotiables kept from the accuracy charter** (rev 2 §6.2): statements derived from a double-entry ledger with no plugs; hard identities checked on every recompute; one functional currency; explicit null vs 0; deterministic, versioned engine; every number explainable; provenance on every assumption. **The solo plan cuts features, not correctness.**

---

## 1. What the founder decisions change in engineering terms

### 1.1 Decision → consequence

| Decision | Engineering consequence |
|---|---|
| **D2: Founders first (SaaS + hospital)** | Two templates, not three. The SME/trading template, advisor multi-client workspaces, firm template libraries, logo branding, trial-balance import and bank-specific presets all move to V1.x, since the CA and consultant segment comes later. Global SaaS founders need **multi-currency functional currency** (USD/GBP/EUR/BDT) and a **generic tax pack**. Hospital founders need **BDT, July–June FY and a BD tax-lite pack**. A full Bangla UI is not required for V1; Bangla and Banglish chat and voice input are |
| **D3: AI does whatever is asked** | Remove ChangeSets, the pending inbox, risk classes R0–R4, MRTR confirmations, approve URLs, per-client trust tiers and the policy engine. **About 3–4 rev-2 eng-weeks disappear.** What stays: one write path, atomic batches (100+ ops in one call → one version → one undo), attribution on every version, revert-to-any-version, notifications on large AI changes. New work added: **interview state, research proposals with sources, insight rules and recommendation levers**. That is the value the founder named |
| **D4: Solo + Claude** | Minimise ops (managed everything), minimise languages (TypeScript only in the product), minimise services (one deployable). Put the engine under tests-first discipline, because review capacity is the bottleneck (§10) |
| **D5: CA not guaranteed** | Golden models can't be "built by the CA" as rev 2 requires. Replace with **N-version oracles** (an independent implementation built from the written spec), published-case reproductions and property tests. A CA reviews specs and outputs **when available** (§9.3). Rule packs carry visible "not yet CA-verified" flags |
| **D6: Entity/VAT/billing undecided** | Billing goes off the critical path. The data model meters AI usage from day one, so any billing provider can plug in later (§3.12). Closed beta is free; paid pilots, if any, are invoiced manually |

### 1.2 Rev 2 → Rev 3 component map

| Rev 2 component | Rev 3 treatment | Why |
|---|---|---|
| Keycloak (OAuth AS) | **Dropped.** Supabase Auth plus its OAuth 2.1 server; fallback **WorkOS AuthKit** for MCP auth (§3.8) | Self-hosting Keycloak is an ops burden, and its CIMD/RFC 8707 support is experimental `[R2 ai-architecture §9.1]` |
| AWS ECS Fargate, ALB, CloudFront, WAF, RDS, ElastiCache, Secrets Manager | **Dropped.** Vercel (sin1) + Supabase (ap-southeast-1) | Nothing to patch, scale or page on. The Postgres stays standard, so moving later is possible |
| Redis for rate limits and caches | **Dropped.** A Postgres counter table for rate limits; in-process LRU for compiled models | One fewer service |
| Python workers (imports, Textract, evals) | **Dropped from the product.** Python is allowed **offline only** for golden-model oracles | One language in production |
| Java/Spring billing service | **Dropped.** Billing deferred (§3.12) | Undecided entity |
| Event-sourced, hash-chained op log with stored inverses | **Simplified:** a version table of op batches plus a full snapshot every 25 versions; undo = revert to version N (§3.5) | Same audit, undo and attribution value; far less code, and no inverse-op bugs |
| Branches = scenarios, with merge | **Simplified:** scenarios are named **override layers** inside the model document | No merge semantics to build or test |
| ChangeSets, pending inbox, policy engine, MRTR, approve URLs | **Dropped** (D3) | |
| ~20 MCP tools with a propose/apply split | **16 tools**; one `apply_changes` batch tool (§3.8) | |
| Finio bot with Haiku/Sonnet/Opus routing, credits, numeric verifier | **Kept, smaller:** Sonnet 5.5 default, Haiku 5.5 for voice and one-shot edits, Opus 5.5 for model builds; a lite verifier (§3.9) | |
| STT 2-week bake-off (300 utterances, 20+ speakers), streaming gateway | **Simplified:** **batch** transcription on key release, behind an `SttProvider` interface; a 1-day check on ~50 utterances (§3.10) | No WebSocket gateway; latency is acceptable for short commands |
| Bank pack in 2 bank presets, narrative chapters | **One generic BD bank-appraisal layout**; bank presets V1.x | |
| SME/Trading template, diagnostic preset | V1.x | D2 |
| Trial-balance import + 2–3 historical years | V1.x. V1 has a manually entered opening balance sheet plus a **monthly actuals CSV-lite** for investor updates | Founders rarely have a clean TB; investor updates need ~15 lines of actuals |
| Advisor multi-client workspace, firm templates, white-label | V1.x | D2 |
| FX-loan remeasurement, DSRA, distribution lock-up, deferred tax, WPPF, DSCR sculpting | V1.x (WPPF and deferred tax show an "not modelled" note in the bank pack) | Keep the hospital V1 to a credible core (§4) |
| Full Bangla UI | V1.x. V1 ships lakh/crore formatting, Bangla digits on output, and Bangla/Banglish in chat and voice | |
| BDT billing (SSLCommerz/bKash, Mushak-6.3) | When the entity is decided | D6 |
| Pentest before V1 | Automated scanning + checklist + Supabase advisors before V1; a paid pentest when revenue allows | Budget |
| ~400-prompt NL→ops eval | 80 prompts at Alpha-1, growing to ~200 by V1 | Solo capacity |
| MCP App diff widget | V1.x | Nice, not needed |
| Public REST API | V1.x. MCP plus a personal access token (PAT) covers scripts | |

---

## 2. What V1 must do for each founder persona

### 2.1 Persona A: small-SaaS founder (BD and global)

Jobs (from `[R2 03 §4]`, narrowed): fundraising narrative and runway; pricing; unit economics; hiring plan; investor updates.

| Must have in V1 | Detail |
|---|---|
| Subscription revenue | Plans/tiers, new customers (direct, or derived from spend ÷ CAC), logo churn, expansion/contraction, annual vs monthly billing with **deferred revenue**, MRR bridge (identity H-10) |
| Pricing levers | Price per tier, discounts, price-change dates, mix shift |
| Costs | COGS (hosting, payment fees, support), opex lines (fixed, step, % of revenue, per customer), inflation |
| Hiring plan | Roles × start dates × salary × increments × on-cost %; BD festival bonus as an option; placeholder names by default |
| Funding | Priced equity rounds as cash and shares; **SAFE/convertible as cash-in at Beta, with basic post-money SAFE conversion by Public V1**; simple fully diluted cap table |
| Statements | P&L, BS, CF (indirect), monthly to 36 months then annual to year 5 |
| Metrics | MRR/ARR, NRR/GRR, gross margin, burn and net burn, **runway in months**, burn multiple, CAC (paid and blended), CAC payback, GM-adjusted LTV, LTV/CAC, Rule of 40 (annual growth). One definition each, each with a hand-worked test |
| Scenarios | Base/downside/upside plus custom; side-by-side compare |
| Outputs | Investor pack PDF; Excel export; read-only share link; **monthly investor update** (actuals vs plan for ~15 lines plus an AI-drafted narrative) |
| Currency/tax | Functional currency per model (USD, GBP, EUR, INR, BDT…); generic tax (flat rate, loss carry-forward); BD tax-lite optional |

### 2.2 Persona B: hospital founder/promoter (BD/South Asia)

Jobs (from `[R2 03 §6, seg-healthcare §5–9]`, narrowed): is this hospital worth building; how much capex; how to phase it; how much debt and on what terms; can we pay the bank (DSCR); what do investors get (IRR); what if ramp-up is slow.

| Must have in V1 | Detail |
|---|---|
| Timeline and phases | Construction months, phase/tranche commissioning dates, ramp curves per tranche (conservative/base/strong/custom) |
| Capacity × utilisation × yield | Beds by category × occupancy ramp × ARPOB, with ALOS → admissions; OPD (rooms × sessions × patients × fee); diagnostics (machines × tests/day × price); pharmacy (sales × margin). Utilisation > 100% flagged |
| Staffing by ratio | Nurse:bed by unit, staff per bed, doctor engagement (salaried, % fee share, retainer); hiring 1–3 months before a tranche opens |
| Capex | By asset class and currency; **simplified landed cost** (FOB × FX + freight % + duty/VAT/AIT % as one editable "import cost %" per class, flagged UNVERIFIED rates); S-curve disbursement; contingency; pre-operative expenses |
| Depreciation | Book straight-line by class; **tax WDV at BD rates** (buildings 5%, machinery 10%, computers 25%, per rev 2 §6.1, CA to confirm) |
| Debt | Term loan(s) in BDT: drawdown tied to capex, grace period, equal-principal or annuity repayment, rate path, **IDC capitalised per phase** (circular, solved by fixed-point iteration), overdraft/working-capital line |
| Equity | Sponsor equity and outside investors as cash-in by date; simple shareholding table |
| Tax | **BD tax-lite:** CIT by entity type (default 27.5%), **minimum tax 1% of gross receipts** with credit carry-forward, loss pool ageing (6 years). Every rate flagged "not CA-verified" until signed off |
| Working capital | Receivable days by payer class, inventory days, payable days |
| Returns and bank metrics | DSCR in **both** definitions (local practice and CFADS), ICR, D/E, current ratio; project IRR/NPV (FCFF), equity IRR/NPV (FCFE), payback; **break-even occupancy** (goal seek) |
| Sensitivity | Tornado (occupancy, ARPOB, capex overrun, delay months, interest rate, FX); one 2-way table (occupancy × ARPOB → minimum DSCR) |
| Outputs | **Bank pack** in one generic BD appraisal layout (cost of project and means of finance, implementation schedule, 10-year statements, DSCR table, BEP, IRR/NPV, sensitivity, assumption book with sources); investor pack; Excel |
| Guardrails | The benchmark bands from `[R2 seg-healthcare §9.5]` (occupancy, year-1 ramp, ALOS, consumables %, EBITDA margin, capex/bed, ICU nurse ratio, DSCR < 1.0, minimum tax binding, USD equipment without FX path) |

**Deferred for hospitals (V1.x):** FX-denominated loans with remeasurement, DSRA, distribution lock-up, DSCR sculpting, deferred tax, WPPF, Islamic finance labels, bank-specific presets, DOCX, multi-facility groups. The bank pack says plainly which of these are not modelled.

### 2.3 The AI loop, made concrete (both personas)

| Step | What the AI does | What the engine/product provides (deterministic) |
|---|---|---|
| **1. Interview** | Asks the founder for missing inputs in plain language, a few at a time, in English, Bangla or Banglish. Accepts "I don't know" | `get_open_inputs(model)`: the template's required inputs that are still `unknown`, with question text, unit, why it matters (sensitivity rank), and benchmark ranges if any |
| **2. Research and propose** | When the founder doesn't know: searches the curated benchmark library first, then the web (in-app agent: Claude's server-side web search; over MCP: the user's own Claude does its own research), and proposes low/base/high with sources | `find_benchmarks(query, region, sector)` over a curated, dated library. Every proposed value is stored with `provenance: {kind: "ai_research" \| "benchmark" \| "founder" \| "template", sources[], accessed, confidence, range}` and shows a badge in the UI and the assumption book |
| **3. Build and change** | Writes any number of changes in one call: "set all 2027 salaries +12%", "add 14 hires", "change 100 inputs" | `apply_changes(ops[])`: atomic, validated, recomputed, identities checked, committed as **one** version with attribution, returning a receipt with KPI deltas and a one-call undo |
| **4. Diagnose and recommend** (the key value) | Turns findings into recommendations, and **quantifies** 2–3 options by simulating them ("Delay 3 hires by 2 months → runway 14 → 17 months"; "Phase the second tower to year 3 → minimum DSCR 0.92 → 1.21") | `get_insights(model, scenario)`: deterministic rules (SaaS ~20, hospital ~20) that return findings with severity, cited numbers and candidate levers; `simulate(ops[])` to quantify each lever without saving |
| **5. Explain** | Answers "why" questions with cited numbers | `explain_value(line, period, scenario)`: formula, inputs, provenance and last change |
| **6. Output** | Drafts narrative (investor update, bank-pack commentary) | Packs are rendered from engine outputs; AI text is stamped "AI-drafted" |

**Why this split matters.** It makes the AI's suggestions reproducible and testable. Rules and simulations are unit-tested; only the wording is generative. It is also exactly what makes the same value available to a founder using **their own Claude over MCP**: they get the same `get_open_inputs`, `find_benchmarks`, `get_insights` and `simulate` tools.

---

## 3. Simplified architecture for a solo build

### 3.1 Principles kept, changed, dropped

| Principle (from `ai-architecture.md`) | Rev 3 |
|---|---|
| D1 One typed operation layer; no surface writes state directly | **Kept.** The UI, chat, voice, MCP and PAT scripts all call one `applyChanges()` |
| D2 Event-sourced, hash-chained log | **Changed:** versioned op batches plus periodic snapshots. A hash chain is a cheap V1.x add-on if lenders ask for tamper-evidence |
| D3 AI proposes, the engine computes | **Changed to "AI writes inputs and structure, the engine computes."** The AI still never writes a statement number |
| D4 ChangeSets with preview before apply | **Dropped** (D3). `simulate` remains for "what if" answers; the receipt shows the impact after the fact |
| D5 Own TS engine, DSL, isomorphic | **Kept**, the core of the product |
| D6–D8 MCP day 0, ~20 tools, OAuth 2.1 | **Kept, leaner:** 16 tools; PAT auth in week 4, OAuth in week 5 |
| D9–D10 In-app agent on the same tool registry; numbers cite cells | **Kept**; a lite verifier |
| D11–D12 Push-to-talk; STT bake-off | **Kept, simplified:** batch STT, a 1-day check |
| D13 Node core + Postgres RLS + Redis + S3 + Python + Keycloak | **Changed:** Next.js on Vercel + Supabase |
| D14 Tenant isolation with RLS | **Kept.** RLS is cheap with Supabase and it is a solo founder's best defence against their own bugs |
| D15 Prompt-injection posture | **Changed:** with no approval gate, the defence is the absence of egress tools, undo, attribution and alerts (§3.11) |

### 3.2 Architecture diagram

```mermaid
flowchart TB
  subgraph Clients
    WEB["Web app (Next.js / React 19)<br/>assumption cards, statements, chat, push-to-talk"]
    EXT["Founder's own AI via MCP<br/>Claude.ai, Claude Code, Claude Desktop, ChatGPT later"]
    PAT["Scripts with a personal access token"]
  end

  subgraph Vercel["Vercel (one Next.js app, region sin1)"]
    UIAPI["Server actions / route handlers"]
    MCP["/api/mcp<br/>MCP TS SDK v2, stateless Streamable HTTP"]
    AGENT["/api/agent<br/>Claude tool loop + web search"]
    STT["/api/stt<br/>batch transcription proxy"]
    TOOLS["Tool registry (shared)<br/>16 tools, Zod schemas"]
    CMD["applyChanges()<br/>validate → apply → recompute → identities → commit → receipt"]
    ENG["@finioo/engine (pure TS)<br/>DSL, graph, calendar, ledger, statements, metrics, solver, explain"]
    INS["@finioo/insights<br/>diagnostic rules + levers"]
  end

  subgraph Supabase["Supabase (ap-southeast-1)"]
    AUTH["Auth + OAuth 2.1 server"]
    PG[("Postgres + RLS<br/>models, versions, snapshots, benchmarks, usage")]
    ST[("Storage<br/>exports, uploads")]
  end

  ANTH["Anthropic API<br/>Sonnet 5.5 / Haiku 5.5 / Opus 5.5, web search"]
  STTV["STT vendor (via SttProvider)"]

  WEB --> UIAPI --> CMD
  WEB --> AGENT
  WEB --> STT --> STTV
  EXT --> MCP --> TOOLS
  PAT --> MCP
  AGENT --> TOOLS
  AGENT --> ANTH
  TOOLS --> CMD
  TOOLS --> INS
  CMD --> ENG
  INS --> ENG
  CMD --> PG
  MCP -.token check.-> AUTH
  UIAPI -.session.-> AUTH
  WEB -. "engine in a Web Worker for instant previews" .-> ENG
```

One deployable unit, two managed vendors (Vercel, Supabase), two API vendors (Anthropic, STT), plus Sentry for errors. That is everything.

### 3.3 Stack (recommended) and why

| Layer | Choice | Why (solo lens) |
|---|---|---|
| Language | **TypeScript everywhere** (strict) | One language for the engine, server, MCP, agent and UI. Claude Code is strongest when the whole system is one typed codebase it can grep |
| App framework | **Next.js 16 App Router + React 19** | Already the PoC stack. API routes, server actions and UI in one deployable unit. No separate API service |
| UI kit | Tailwind 4 + shadcn/ui; Recharts (from the PoC); **Glide Data Grid** (MIT) for statement grids | Fast to build; components are copied into the repo, so Claude can edit them |
| Validation and schemas | **Zod 4** → JSON Schema for MCP `inputSchema`/`outputSchema` and Claude tool definitions | One definition per op and tool |
| Engine | Own package `@finioo/engine`, pure TS, no I/O; runs in Node and in a browser Web Worker | Isomorphic; ~29 ms for a 5,000-line, 10-year, 5-scenario recompute `[R2 ai-architecture §8.4 Bench]` |
| Database | **Supabase Postgres, ap-southeast-1 (Singapore)** `[V]`, with RLS; SQL migrations via the Supabase CLI; `supabase-js` on the server with the user's JWT so RLS applies | Managed backups; RLS is native to Supabase tokens; Mumbai (ap-south-1) is also available `[V]` |
| Auth (app users) | **Supabase Auth**: email magic link + Google sign-in (phone OTP later) | Same vendor as the DB; RLS reads `auth.uid()` directly |
| Auth (MCP) | **Supabase OAuth 2.1 server** (authorization code + mandatory PKCE, dynamic client registration, no extra charge) `[V]`; **fallback: WorkOS AuthKit** (CIMD + DCR + resource indicators; first 1M MAU free) `[V]` | See §3.8 for the risk and the week-5 spike |
| MCP | **`@modelcontextprotocol/server` v2** (latest 2.3.1, 5 Oct) `[V]`, `WebStandardStreamableHTTPServerTransport` created **per request** (stateless) inside a Next.js route handler `[V]` | Official SDK, no Vercel-specific adapter, so the server can move hosts. v2.3.0 requires a new server/transport per request in stateless mode `[V]` |
| LLM | **Anthropic API, first party.** Sonnet 5.5 (`claude-sonnet-5-5`, $2/$10 per MTok) default chat; Haiku 5.5 (`claude-haiku-5-5`, $0.10/$0.50) for voice and one-shot edits; Opus 5.5 (`claude-opus-5-5`, $4/$20) for full model builds `[V: claude-api skill, cached 2026-10-06]`. Server tools `web_search_20260209` / `web_fetch_20260209` for research `[V]`; web search costs **$10 per 1,000 searches** plus tokens `[V]` | The research step needs no scraping infrastructure |
| STT | `SttProvider` interface. Start with **ElevenLabs Scribe v2** (Bengali in its ≤10% WER tier, vendor-claimed; $0.22/h batch) `[R2 ai-architecture §7.4]`; Soniox as challenger | Batch on key release; no streaming gateway |
| Exports | **ExcelJS** (MIT) for .xlsx with formulas; **@react-pdf/renderer** for PDF packs | Pure JS, runs in a Vercel function; no headless Chrome [Inference] |
| Hosting | **Vercel Pro** ($20/month per seat) `[V]`, functions pinned to **sin1 (Singapore, AWS ap-southeast-1)** `[V]`, next to the database. Fluid compute: 300 s default and **800 s max** function duration on Pro `[V]` | Long agent turns and model builds fit in 800 s; streaming keeps the UI alive |
| Errors and analytics | Sentry (errors); PostHog or Vercel Analytics (events with IDs and counts only, never model values) | Free tiers cover alpha and beta |
| Email | Resend as Supabase's SMTP (magic links, "Claude changed 112 inputs" digests) | |
| CI | GitHub Actions: typecheck, lint, unit, golden, property, mutation (engine only, nightly), e2e smoke, eval subset | §9 |
| Dev tooling | Claude Code with the repo's `CLAUDE.md`; MCP Inspector; the Supabase MCP and CLI for migrations | |

**Team infrastructure not reused.** Keycloak, the Spring gateway, the Java services, Textract and the Grafana stack stay with the other Niramoy products. None of them is on Finioo's path, and integrating any of them would cost the solo founder days of work for no user value.

### 3.4 Buy vs build

| Capability | Buy / use | Build | Note |
|---|---|---|---|
| Hosting, CDN, TLS, deploys, preview URLs | Vercel | — | |
| Postgres, backups, RLS, auth, storage | Supabase | RLS policies, migrations | PITR ($100/month per 7 days) is switched on at public V1 `[V]` |
| OAuth 2.1 AS for MCP | Supabase OAuth server (fallback WorkOS AuthKit) | Consent page, RFC 9728 metadata route, token verification | |
| LLM, web research | Anthropic API + server web search | Tool loop, prompts, verifier, metering | |
| STT | ElevenLabs/Soniox | `SttProvider`, Bangla/English number normaliser | |
| Excel/PDF writing | ExcelJS, react-pdf | Pack layouts, DSL → Excel formula translation | |
| Grid, charts, UI primitives | Glide Data Grid, Recharts, shadcn/ui | Screens | |
| Error tracking, product analytics | Sentry, PostHog | Event taxonomy | |
| **Calculation engine, ledger, statements, metrics** | — | **Build** | This is the product |
| **Templates, intake questions, guardrails, benchmark library** | Sources from research | **Build (data)** | Mostly content; Claude drafts it, the founder reviews it |
| **Insight rules and recommendation levers** | — | **Build** | The key AI value |
| Billing | Decide later (§3.12) | — | Off the critical path |

### 3.5 Data model and versioning (lean)

```
workspaces            (id, name, owner_id, created_at)
workspace_members     (workspace_id, user_id, role: owner|editor|viewer)
models                (id, workspace_id, name, persona: saas|hospital, template_id, template_version,
                       functional_currency, fy_start_month, current_version, engine_version, deleted_at)
model_versions        (model_id, version, parent_version, ops jsonb, actor jsonb, surface,
                       client_name, intent_text, summary jsonb, engine_version, created_at,
                       snapshot jsonb NULL  -- full model document every 25 versions and at named versions)
named_versions        (model_id, version, label, locked bool, output_hash)   -- "Bank submission v1"
actuals               (model_id, period, line_slug, value, source, imported_at)
benchmarks            (id, sector, region, metric, low, base, high, unit, definition, source_url,
                       accessed_on, licence, verified bool)      -- global, read-only to users
share_links           (id, model_id, version|null, token_hash, expires_at, revoked_at)
share_link_opens      (link_id, opened_at, ip_hash, user_agent)
personal_access_tokens(id, user_id, prefix, token_hash, scopes, expires_at, last_used_at)
ai_usage              (workspace_id, user_id, surface, model_id, input_tokens, output_tokens,
                       cache_read_tokens, web_searches, stt_seconds, cost_usd, created_at)
rate_counters         (key, window_start, count)
```

- **The model document** (structure, inputs, scenarios with overrides, provenance) is one JSON object validated by Zod. Outputs are never stored as truth: they are recomputed (and cached in memory by `(model, version, scenario)`).
- **A write** is `applyOps(doc, ops) → doc'`, which is pure and tested, then recompute, then identities, then insert into `model_versions`.
- **Undo / revert** = materialise version *N* (the nearest snapshot plus replayed op batches) and commit it as a new version with `ops: [{type: "revert_to", version: N}]`. Nothing is deleted. "Undo everything Claude did today" = revert to the last version before that actor's first change.
- **Attribution** is per version: `actor = {type: human|agent_inapp|mcp_client|pat, user_id, client_name: "Claude Code"}`. Per-cell "last changed by" is computed from the op batches on demand.
- **Concurrency**: every write carries `base_version`. Because ops are declarative ("set X to Y", "add line L"), a write on a stale base is **re-applied on the latest version** if it validates, and rejected with "re-read and retry" if it doesn't. No auto-rebase engine is needed [Inference].
- **Locked named versions** (e.g. a bank submission) are immutable; edits continue on the main line, and the share link can pin a locked version.

### 3.6 Engine (lean but uncompromising on correctness)

Same design as `ai-architecture §5.3, §8.3`, scoped for two templates:

1. **Calendar**: monthly periods; FY start month; FY labels ("FY2027-28"); mixed granularity for display (monthly 36 → annual), always computed monthly.
2. **Series types**: flow / stock / rate; aggregation rules (flows sum, stocks take period-end, rates recompute from components).
3. **DSL**: text projection over a JSON AST; ~25 functions (`prev`, `lag`, `cumsum`, `step`, `ramp`, `growth`, `seasonality`, `straight_line`, `wdv`, `pmt`, `npv`, `irr`, `xirr`, `min`, `max`, `if`, `sum(module.*)`, `share_of`…); LLM-actionable errors with nearest-match suggestions; unit checks.
4. **Graph**: topological sort; cycles rejected unless flagged `circular` (IDC, interest on average balances), which are solved by fixed-point iteration (max 100 iterations, tolerance 0.01) with a convergence report.
5. **Ledger**: sub-ledgers emit balanced journal lines per period; posting rounds half-even to integer minor units (poisha or cents); statements are reports over the ledger.
6. **Identities on every recompute**: H-1 (A = L + E), H-2 (cash ties), H-3 (retained-earnings roll-forward), H-4 (net income ties), H-5 (fixed-asset roll-forward), H-6 (debt roll-forward), H-7 (tax-payable and minimum-tax credit pool), H-8 (working-capital roll-forwards), H-9 (customer roll-forward), H-10 (MRR bridge), H-12 (aggregation) `[R2 §6.3]`. A failed identity blocks the commit, for every surface, with a diagnostic.
7. **Analysis**: scenario overrides, goal seek (bisection), tornado (2 × N recomputes), 2-way table.
8. **Explain**: lineage tree with provenance and last change.

Modules (sub-ledgers) for V1: subscriptions, generic revenue (price × volume), capacity × utilisation × yield with ramps, headcount, opex, capex + depreciation (book SL, tax WDV), term debt with grace and IDC, overdraft, equity (priced rounds, SAFE basic), tax (generic, BD-lite), working capital.

### 3.7 Write pipeline without an approval gate

```
applyChanges({model_id, base_version, ops[], actor, intent_text})
  1. authenticate (Supabase session / OAuth token / PAT) → principal
  2. authorise (workspace role ≥ editor; RLS enforces it again in Postgres)
  3. schema-validate every op (Zod, strict)
  4. apply ops to the model document (pure); semantic validation:
     references exist, units compatible, no unflagged cycles, values within hard bounds
  5. recompute all scenarios
  6. hard identities → fail = reject the whole batch with LLM-readable diagnostics
  7. commit one version (one row), even for 500 ops
  8. receipt: {version, ops_applied, warnings (soft guardrails), kpi_deltas,
               undo: {tool: "revert", version: base_version}}
  9. side effects: notify open browser tabs (Supabase Realtime), and email a digest
     when an AI actor changes more than 25 inputs or deletes anything
```

Batch semantics are what make "change 100 inputs" cheap and safe: one call, one version, one undo, one receipt.

### 3.8 MCP surface (16 tools) and authentication

**Endpoint:** `https://<domain>/api/mcp` (Streamable HTTP, stateless). Auth: OAuth 2.1 (claude.ai, Claude Desktop, ChatGPT later) or a PAT bearer header (Claude Code, scripts).

| Tool | Annotation | Purpose |
|---|---|---|
| `list_models` | readOnly | Models in the user's workspaces |
| `create_model` | write | From a template (`saas`, `hospital`) or blank; returns `model_id` |
| `get_model` | readOnly | Outline: modules, lines (slug, label, unit, kind, formula), scenarios, provenance summary |
| `get_open_inputs` | readOnly | **Interview queue**: unknown required inputs, ranked by sensitivity, with questions and benchmark hints |
| `find_benchmarks` | readOnly | Curated benchmark library with sources, dates and verification flags |
| `get_values` | readOnly | Lines × periods × scenario, with aggregation; citation tokens |
| `get_statements` | readOnly | P&L / BS / CF plus identity status |
| `get_kpis` | readOnly | Persona metric pack (SaaS or hospital) |
| `explain_value` | readOnly | Lineage of one number |
| `get_insights` | readOnly | **Diagnostics**: findings, severities, cited evidence, candidate levers |
| `simulate` | readOnly | Dry-run ops; returns KPI deltas without saving |
| `compare_scenarios` | readOnly | Scenario or version deltas |
| `apply_changes` | write (`destructiveHint: true`, because it can delete) | **Any batch of ops**: set inputs, add/rename/delete lines, set formulas, set provenance, manage scenarios, name/lock a version |
| `get_history` | readOnly | Versions with actor, client, intent and summary |
| `revert` | write | Revert to version N (itself undoable) |
| `run_checks` | readOnly | Hard identities + soft guardrails |

**Resources:** `finioo://docs/formula-language`, `finioo://docs/conventions` (lakh/crore, FY, tax notes with provenance), `finioo://templates/{id}`.
**Prompts:** `interview_saas_founder`, `interview_hospital_founder`, `fundraising_runway_review`, `hospital_bank_readiness_review`, `monthly_investor_update`.
**Deliberately absent:** money-moving tools (the Claude directory rejects them `[R2 ai-architecture §3.7]`), email-sending tools, and bulk export to a URL. Share-link creation over MCP arrives in V1.x. Without an approval gate, this tool absence is the main data-exfiltration control (§3.11).

**Note on annotations.** Claude's client asks the user before calling tools marked `destructiveHint` unless the user allows them permanently. That is a client-side user preference, not a Finioo gate, so it is consistent with decision 3.

**OAuth plan and its risk (decide in a 2-day spike, wk 5):**
- **Primary: Supabase OAuth 2.1 server.** It is an OAuth 2.1 / OIDC provider with mandatory PKCE and dynamic client registration; the developer builds the consent page; no separate charge; agent sign-ins count toward MAU `[V]`. Its docs **do not mention CIMD or RFC 8707 resource indicators / audience binding** `[V, absence]`. The MCP 2026-07-28 spec requires audience validation and prefers CIMD over DCR `[R2 ai-architecture §3.3]`. Claude falls back to DCR when CIMD isn't advertised `[R2]`. Audience can probably be enforced through a custom access-token hook plus `client_id` checks in the MCP route **(UNVERIFIED)**. Whether the server is still beta is **UNVERIFIED** (the docs page doesn't say).
- **Fallback: WorkOS AuthKit** as the MCP authorization server. It supports CIMD (off by default), DCR, and resource indicators that set the token `aud` `[V]`; first 1M MAU free `[V]`; Supabase accepts AuthKit tokens as third-party auth for RLS, with a JWT template that adds a `role` claim `[V]`. Cost: a second vendor and a user-ID mapping (WorkOS IDs are not UUIDs, per a single third-party source; UNVERIFIED).
- **Spike pass criteria:** claude.ai custom connector, Claude Desktop and Claude Code all complete sign-in; tokens are rejected when issued for another resource; refresh works for 7 days; revoke works from the Connected apps page.
- Better Auth's MCP/OAuth provider plugin is a third option but would replace Supabase Auth; not recommended for a solo build [Inference].

### 3.9 In-app agent, research and recommendations

- **Loop:** Anthropic TS SDK tool runner over the same tool registry (`packages/tools`) as MCP, plus UI-only tools (`navigate_to`, `highlight`, `ask_user` with buttons). Streaming over SSE from `/api/agent`.
- **Routing:** Sonnet 5.5 at `low`/`medium` effort for chat; Haiku 5.5 for voice and single edits; Opus 5.5 at `high` for "build my model from this description/deck". Opus 5.5 and Sonnet 5.5 reject forced `tool_choice`, so use `auto` + `strict: true` tools + prompt steering `[V: claude-api skill]`. Enable server-side refusal fallbacks as the skill recommends.
- **Research:** `web_search_20260209` and `web_fetch_20260209` server tools, with `max_uses` capped per turn (e.g. 5). Every researched value is written with sources, access date, range and `confidence`. Research results are **data**: they become proposed input values, and the founder (or their AI) can overwrite them at any time.
- **Recommendations:** the agent calls `get_insights`, then `simulate` for each lever, and presents ranked options with quantified effects. If the user says "do it", it calls `apply_changes`. No confirmation step.
- **Number fidelity:** numbers in answers carry citation tokens from tool results; a deterministic post-check flags any number it cannot trace (supports Bangla digits and lakh/crore). Flag, don't block, in V1.
- **Prompt caching:** stable tool list and system prompt first, then the model outline, then conversation; volatile context as a mid-conversation system message `[V: claude-api skill]`.
- **Cost guardrails:** per-user monthly AI budget enforced from `ai_usage`; heavy users are steered to BYO-Claude via MCP, where their own subscription pays for inference `[R2 ai-architecture §0]`.

**Rough per-action costs** (from `[R2 ai-architecture §6.5]`, plus research): simple chat edit ≈ $0.003 (Haiku) to $0.04 (Sonnet); "why did cash drop" ≈ $0.03; interview + research for one model ≈ 10–30 searches ($0.10–0.30) plus tokens, so roughly **$0.50–2 per researched model build** [Inference; measure in alpha].

### 3.10 Push-to-talk voice (lean)

- Hold **Option/Alt alone ≥ 200 ms** in the focused tab to record; release to stop; Esc cancels; any other key during the hold cancels (so Alt shortcuts and Bangla keyboard layouts keep working); remappable; toggle mode for accessibility; a hold button on mobile `[R2 ai-architecture §7.1]`.
- On release: upload the Opus/WebM blob to `/api/stt` → batch transcription → **deterministic number normaliser** (Bangla digits, লাখ/কোটি/হাজার, দেড়/আড়াই/সাড়ে, %, months, FY) → the text appears in the chat box and **is sent automatically** (decision 3), with the transcript visible and undo one click away. A setting allows "review before send".
- No WebSocket gateway, no partial transcripts in V1. Expected latency for a 5–10 s clip is about 1–2 s [Inference; measure in the 1-day check].
- **1-day check:** ~50 utterances from 5+ speakers (Bangla, English, Banglish, numerals) against ElevenLabs and Soniox; pick on numeric exactness after normalisation. Vendor DPA, training opt-out and no audio retention are pass/fail.

### 3.11 Security, privacy and safety minimum (solo-realistic)

| Area | V1 control |
|---|---|
| Tenant isolation | `workspace_id` on every row; RLS on every table; the server calls Supabase **with the user's JWT**, never the service key, except for named admin jobs; CI test that tries cross-tenant reads through the UI API, MCP and agent tools |
| Tokens | OAuth tokens validated for issuer, audience/`client_id` and expiry; PATs shown once, stored hashed with a visible prefix, scoped, expiring, revocable; Connected-apps page with revoke |
| Ungated AI (D3) | No egress tools (no email, no external share, no money); every AI write is attributed and revertible; email digest on large AI changes; per-tool rate limits (60/min/tool reference `[R2]`); free text from models (labels, notes) returned in fields marked `untrusted_user_text`; injection eval cases in CI (no unrequested deletes). Residual risk: an injected instruction in the user's own Claude could make **bad edits**, and these are always recoverable by revert |
| Data | Business data only. **No patient-level data** in hospital models (aggregates only). Default placeholders for people in hiring plans |
| Privacy | AI-processing consent at sign-up; a privacy policy naming Anthropic and the STT vendor as processors; delete-account and export-my-data; audio not stored |
| Secrets | Vercel and Supabase environment settings only; never in the repo; Dependabot plus `pnpm audit` in CI |
| Before public V1 | Supabase security advisors clean; OWASP ZAP baseline scan; RLS test suite; a written incident runbook; a status page |

### 3.12 Billing (undecided) and run cost

**Billing is designed in, not built.** `ai_usage` meters every token, search and STT second from alpha, and plans are a column on `workspaces`. When the entity decision lands, integrate either (a) a merchant-of-record provider for global card payments, which also handles foreign VAT/sales tax, or (b) SSLCommerz/bKash for BD. Each takes about 1 solo-week [Inference]. Which MoR providers accept a Bangladeshi seller is **UNVERIFIED**.

**Monthly run cost (alpha → beta)** [Inference from `[V]` list prices]:

| Item | Cost |
|---|---|
| Vercel Pro | $20 |
| Supabase Pro | $25 (+ $100 for 7-day PITR from public V1) |
| Anthropic API (founder dev + 20–40 beta users) | ~$50–300 |
| STT | < $10 |
| Sentry, PostHog, Resend | $0 on free tiers |
| **Total** | **~$100–450 / month** |

The founder's own Claude subscription for Claude Code is extra (price not verified here).

---

## 4. The V1 cut: Alpha, Beta, Public V1, V1.x

Legend: **A0** Alpha-0 (wk 4), **A1** Alpha-1 (wk 6), **A2** Alpha-2 (wk 12), **B1** closed beta wave 1 (wk 21), **B** closed beta wave 2 (wk 26), **B+** added during beta (wk 27–39), **V1** public V1 (wk 40 P50), **V1.x** after launch.

### 4.1 Engine, accounting and templates

| Capability | SaaS (A) | Hospital (B) |
|---|---|---|
| Engine core: DSL, graph, calendar/FY, series types, explain | A0 | A0 |
| Ledger, three statements, hard identities H-1–H-4, H-12 | A0 | A0 |
| Subscriptions, MRR bridge, deferred revenue, headcount, opex, priced equity, generic tax, AR/AP | A0 | — |
| Metric registry, SaaS pack | A0 | — |
| Scenarios (override layers) and compare | A1 | A2 |
| Capex + book/tax depreciation, phases, S-curve, simplified landed cost | — | A2 |
| Term debt with grace, IDC per phase (circular), overdraft; DSCR (2 definitions), ICR, D/E | — | A2 |
| Capacity × utilisation × yield with ramps; staffing by ratio; doctor engagement models | — | A2 |
| IRR/NPV/payback (project and equity); break-even occupancy (goal seek) | A2 (IRR for investors) | A2 |
| BD tax-lite (CIT by entity type, minimum tax + credit, loss pool) flagged unverified | A2 | A2 |
| Tornado + 2-way table | B1 | B1 |
| Working-capital days by payer class | — | A2 |
| SAFE as cash-in; simple cap table | B+ | — |
| Post-money SAFE conversion | V1 | — |
| Monthly actuals CSV-lite + BvA | B+ | V1.x (post-opening MIS) |
| FX loans + remeasurement, DSRA, lock-up, sculpting, deferred tax, WPPF | — | V1.x |
| Preference waterfall, option grants | V1.x | — |
| SME/trading template, diagnostic and clinic presets, TB import, multi-entity | V1.x | V1.x |

### 4.2 AI surfaces

| Capability | Stage |
|---|---|
| MCP with PAT (Claude Code), 13 core tools | A0 |
| `get_open_inputs` interview queue + `interview_saas_founder` prompt | A0 |
| MCP over OAuth (claude.ai custom connector, Claude Desktop) | A1 |
| `find_benchmarks` + benchmark library (SaaS seed ~60 entries) | A1 |
| `get_insights` v0 (10 SaaS rules) + `simulate` | A1 |
| Hospital benchmarks (~60 entries from `seg-healthcare`) + 15 hospital insight rules + `interview_hospital_founder` | A2 |
| In-app chat agent (same tools, web research, recommendations, lite number verifier) | B1 |
| "Build my model from a description or pitch-deck PDF" (Opus 5.5) | B |
| Push-to-talk voice into chat (batch STT, number normaliser) | B+ (wk 30) |
| AI-drafted investor update narrative | B+ |
| ChatGPT custom-connector compatibility (tested and documented) | V1 |
| Claude Connectors Directory submission | V1 |
| MCP App widget, Tasks extension, desktop global hotkey, public REST/OpenAPI | V1.x |

### 4.3 Web app, outputs, platform

| Capability | Stage |
|---|---|
| Read-only web viewer: sign-in, model list, statements, KPIs, history with attribution, revert | A1 |
| Basic web app: sign-in, model list, assumption cards with provenance badges, input editing, statements grid, scenario switch and compare | B1 |
| Full web app: onboarding (persona → template → interview chat), KPI dashboard, history/attribution UI with revert | B |
| Excel export (values + assumptions sheet) | B |
| PDF investor pack (SaaS), PDF bank pack (hospital, generic BD layout) | B (v0) → B+ (final) |
| Excel with **driver-layer live formulas** | V1 |
| Read-only share links (expiring, revocable, open log) | B+ |
| Named/locked versions ("Bank submission v1") | B+ |
| Lakh/crore formats, Bangla digits on output; multi-currency formatting | B1 |
| Bangla UI strings | V1.x |
| Workspace members (editor/viewer) | B+ |
| Billing | When the entity is decided (target V1; not a launch gate) |
| Accuracy page (what is checked, suite size, results) | V1 |
| Status page, incident runbook, PITR | V1 |

---

## 5. Milestones and calendar

### 5.1 Calendar and capacity assumptions

- Founder time: **40–50 focused hours/week**, of which ~85% is building before beta (the rest is interviews and recruiting partners) and ~70% during beta (partner support, demos, feedback).
- **Bangladesh holidays inside the window** (dates from the public calendar; lunar dates approximate and **UNVERIFIED**): Victory Day Wed 16 Dec 2026; Christmas Fri 25 Dec; Shaheed Day Sun 21 Feb 2027; **Ramadan ≈ 8 Feb – 9 Mar 2027 (planned at 80% capacity)**; **Eid al-Fitr ≈ 10 Mar 2027 (week 19 off)**; Independence Day Fri 26 Mar; Pohela Boishakh Wed 14 Apr; May Day Sat 1 May; **Eid al-Adha ≈ 16–17 May 2027 (week 29 off)**. Bangladesh's Friday–Saturday weekend means the founder's 5 working days won't line up with Mon–Fri; the plan only counts hours.
- **AI leverage assumption** [Inference, from the author's solo experience]: Claude Code writes most of the code. The founder's time goes to specs, tests, review and decisions. Leverage is highest on UI, CRUD, integrations and exports (3–5×), and lowest on engine and accounting semantics (1.5–2×), because those need careful human review.

### 5.2 Effort and capacity by stage (solo build-weeks, with AI leverage, including tests)

**Capacity per stage.** A build-week is ~45 focused hours spent building. Holidays and lunar dates are taken from §5.1.

| Stage | Calendar weeks | Lost to holidays | Build share | **Build capacity** |
|---|---|---|---|---|
| → A0 | wk 1–4 | 0 | 95% (interviews start in wk 3, two fixed slots) | **3.8** |
| → A1 | wk 5–6 | 0 | 85% | **1.7** |
| → A2 | wk 7–12 | 0.2 (16 Dec) | 85% | **4.9** |
| → B1 | wk 13–20 | 2.0 (Ramadan 80% ≈ 0.8; Eid al-Fitr wk 19 = 1.0; 21 Feb = 0.2) | 85% | **5.1** |
| → B (wave 2) | wk 21–25 | 0.2 (14 Apr) | 80% | **3.8** |
| → V1 | wk 26–39 | 1.0 (Eid al-Adha wk 29) | 70% (partner support) | **9.1** |
| **Total to Mon 2 Aug 2027** | 39 weeks | | | **≈ 28.4** |

**Scope per stage** (each line includes its tests):

| Stage | Work | Solo-weeks |
|---|---|---|
| **A0** | Foundations 0.4 · engine core v1 (calendar, DSL, graph, basic solver) 1.0 · ledger + statements + identities 0.8 · SaaS modules + metrics + golden #1 0.9 · model document/ops/versions 0.4 · MCP over PAT with 13 tools 0.3 | **3.8** |
| **A1** | OAuth spike + production deploy 0.4 · benchmark library seed + `find_benchmarks` 0.3 · `get_insights` v0 + `simulate` 0.5 · read-only viewer 0.5 | **1.7** |
| **A2** | Capex/depreciation/phases/landed cost 0.8 · term debt + IDC + DSCR/ICR 1.0 · capacity × utilisation × yield + ramps + staffing ratios 0.9 · returns, goal seek, BD tax-lite 0.8 · hospital benchmarks/insights/intake 0.6 · golden #2 0.5 · scenarios/explain polish 0.3 | **4.9** |
| **B1** | Basic web app (auth UI, model list, input cards, statements grid, scenarios) 2.5 · in-app agent (chat, tools, research, verifier, metering) 1.2 · tornado + 2-way table 0.3 · 80-prompt eval harness 0.4 · privacy/terms/consent/telemetry 0.4 · hardening 0.3 | **5.1** |
| **B** | Onboarding wizard 0.8 · KPI dashboard + history/attribution UI 0.8 · exports v0 (xlsx values, PDF investor + bank packs) 1.0 · build-from-description/PDF 0.4 · partner fixes 0.8 | **3.8** |
| **V1** | Exports final + driver-layer formulas 1.0 · share links, named versions, members 0.75 · voice 0.75 · investor update + actuals CSV + BvA 1.0 · SAFE + cap table 1.0 · web polish, mobile read, accessibility basics 1.5 · security, accuracy page, status page, Claude directory, ChatGPT check 1.0 · FY2027-28 rule-pack update 0.25 · **partner-fix buffer 1.85** | **9.1** |
| **Total** | | **≈ 28.4** |

**How to read this.**
- Rev 2 sized ~179 base eng-weeks for a much larger scope. The difference comes from the scope cut (§1.2), managed infrastructure and AI leverage. **It does not come from cutting accuracy work**: golden models, identities and property tests are all still in.
- **Weeks 1–4 are the most aggressive part** (≈ 3.8 solo-weeks of engine, ledger, SaaS and MCP in 4 calendar weeks). If Alpha-0 slips by up to 1 week, absorb it in A1, where the read-only viewer can shrink to statements and history only. Don't move M2.
- **P50 public V1 = Mon 2 Aug 2027** with the full scope above, including a ~1.85-week buffer. Applying cut-order items 1–3 (§6) removes ≈ 2.5 solo-weeks ≈ 3.5 calendar weeks at a 70% build share, which brings launch to **Mon 5 Jul 2027**. **P80 = Mon 27 Sep 2027** (a 20% overrun ≈ 5.7 solo-weeks ≈ 8 calendar weeks).
- An August launch also falls **after the FY2027-28 Finance Act takes effect (1 Jul 2027)**, so the BD tax-lite pack is current on day one.
- **Re-baseline at M2 (wk 6) and M3 (wk 12)** using actual velocity. If a stage overruns by more than 2 weeks, apply the cut order rather than moving the date twice.

### 5.3 Milestone plan

| Weeks | Dates | Goal | Exit criteria |
|---|---|---|---|
| 1–3 | 2 – 20 Nov 2026 | Engine core, ledger, SaaS modules, golden #1 (§8) | Golden #1 SaaS passes ≤ 0.5 per line per period; 1,000 random models with 0 identity failures |
| 4 | 23 – 27 Nov | **M1 Alpha-0**: persistence, ops, MCP over PAT | The founder builds a seed-stage SaaS model from Claude Code by interview in < 30 min; one call changes 100 inputs → 1 version → 1 revert; MCP Inspector clean |
| 5–6 | 30 Nov – 11 Dec | **M2 Alpha-1**: OAuth spike and production deploy, benchmarks, insights v0, read-only viewer | The claude.ai custom connector works end to end; 3 external SaaS founders build a model with their own Claude; each gets ≥ 3 quantified recommendations; 0 cross-tenant reads in tests |
| 7–12 | 14 Dec – 22 Jan 2027 | **M3 Alpha-2**: hospital modules, returns, BD tax-lite, hospital content | Golden #2 (250-bed hospital: phased commissioning, IDC, grace loan, minimum tax) passes; the IDC solver converges on all fixtures; the founder runs one real promoter's project through Claude |
| 13–20 | 25 Jan – 19 Mar | Basic web app, in-app agent with research, sensitivity, evals, beta prep. Ramadan wks 15–18 at 80%; Eid al-Fitr wk 19 off | Interview → model → recommendations works in the browser for both personas; 80-prompt NL→ops eval ≥ 90% exact with 0 wrong-target writes; p95 recompute + render < 1.5 s for the hospital golden model |
| 21 | **Mon 22 Mar** | **M4a Closed beta, wave 1** | 8–10 SaaS founders onboarded (MCP or web); 2–3 hospital promoters onboarded with founder support |
| 21–25 | 22 Mar – 23 Apr | Onboarding wizard, dashboards, history UI, exports v0, build-from-description | First investor pack and bank pack generated for real partner models |
| 26 | **Mon 26 Apr** | **M4b Closed beta, wave 2** (self-serve) | 10–15 SaaS founders and 3–5 hospital promoters active |
| 27–28 | 3 – 14 May | Exports final, share links, named/locked versions, members | A bank pack is shared by a link pinned to a locked version |
| 29 | 17 – 21 May | Eid al-Adha (off) | |
| 30 | 24 – 28 May | Voice (push-to-talk, number normaliser) | Numeric exactness ≥ 95% after normalisation on the 50-utterance set |
| 31–32 | 31 May – 11 Jun | Investor update: actuals CSV, BvA, AI draft (cut item 3) | ≥ 3 founders send a real investor update from Finioo |
| 33–34 | 14 – 25 Jun | SAFE + cap table; Excel driver-layer formulas (cut items 1–2) | SAFE conversion matches hand-worked cases |
| 35–37 | 28 Jun – 16 Jul | Web polish; FY2027-28 rule-pack update (after 1 Jul); security pass; accuracy page; status page; directory submission | ZAP and RLS suites clean; ≥ 2 hospital bank packs reviewed by a banker or CA |
| 38–39 | 19 – 30 Jul | Buffer and hardening | ≥ 60% of partners built a complete model without founder help; NL→ops eval ≥ 95% on ~200 prompts |
| 40 | **Mon 2 Aug 2027** | **M5 Public V1 (P50)** | Accuracy page published; directory submission sent; status page live; PITR on |
| (36) | (Mon 5 Jul 2027) | (Early launch if cut items 1–3 move to V1.x) | Same as M5 |
| 48 | Mon 27 Sep 2027 | Public V1 (P80) | Same as M5 |
| V1.x | Aug 2027 – Jan 2028 | Retention and next segments | The §4 V1.x items; a CA/consultant workspace when that segment opens |

### 5.4 What happens in parallel (founder non-coding time)

- **Wk 1–6:** 15 founder interviews (10 SaaS, 5 hospital promoters/CFOs); recruit 3–5 alpha users who already use Claude; collect 2 real hospital feasibility studies (anonymised) as reference cases.
- **Wk 1–12:** approach CA candidates (§9.3) with a fixed, small ask.
- **Wk 13–20:** recruit beta partners; write the privacy policy and terms (template-based; lawyer review when the entity is decided).
- **Beta:** weekly partner calls; publish a changelog; collect testimonials and bank feedback.

---

## 6. Cut order if late (pre-committed)

Applied in this order whenever a milestone slips by more than 2 weeks. **Never cut:** identities, golden models, revert/attribution, RLS, provenance on AI-researched values.

1. **SAFE conversion and the cap table** → V1.x (founders model rounds as cash-in).
2. **Excel driver-layer live formulas** → V1.x (values + assumptions sheet stays).
3. **Investor-update drafting and BvA** → V1.x.
4. **2-way sensitivity table** → V1.x (tornado stays).
5. **Voice** → V1.x (typed Bangla/Banglish chat stays; MCP users can already speak through Claude's own voice mode, though custom-connector support in Claude voice mode is UNVERIFIED `[R2]`).
6. **ChatGPT compatibility and directory submission** → V1.x (Claude stays).
7. **"Build my model from a pitch deck PDF"** → V1.x (interview-led building stays).
8. **Workspace members** → V1.x (single-user workspaces plus share links).
9. If still late: **move the date**, don't cut the engine.

---

## 7. Repo structure and build order

### 7.1 Repository layout (pnpm workspaces, one deployable app)

```
finioo/
├─ apps/
│  └─ web/                          Next.js 16 app: UI + every server route
│     ├─ app/(marketing)/…          landing, pricing (later), accuracy page
│     ├─ app/(app)/…                models, onboarding, model views, settings, connected apps
│     ├─ app/api/mcp/route.ts       MCP (stateless Streamable HTTP, per-request server)
│     ├─ app/api/agent/route.ts     in-app chat (SSE)
│     ├─ app/api/stt/route.ts       push-to-talk transcription proxy
│     ├─ app/api/export/…           xlsx / pdf
│     ├─ app/.well-known/oauth-protected-resource/route.ts
│     ├─ app/oauth/consent/page.tsx consent screen for MCP clients
│     └─ lib/server/                auth, supabase client (user JWT), rate limits, usage metering
├─ packages/
│  ├─ engine/          pure TS: calendar, series, dsl (parser/AST/units), graph, solver, ledger,
│  │                   statements, checks, metrics, analysis (goal seek, tornado), explain
│  ├─ model/           Zod model document, op schemas, applyOps (pure), diff, migrations of documents
│  ├─ templates/       saas/, hospital/: structure, defaults, intake questions, guardrails, benchmark refs
│  ├─ insights/        diagnostic rules + levers (pure; tested against fixtures)
│  ├─ tools/           tool registry: name, title, annotations, zod in/out, handler(ctx) — MCP + agent
│  ├─ agent/           Claude loop, prompts, number verifier, routing, cost metering
│  ├─ voice/           SttProvider + vendors; Bangla/English number normaliser (pure)
│  ├─ exports/         xlsx (ExcelJS), pdf (react-pdf) layouts; DSL→Excel formula translator
│  └─ format/          lakh/crore, Bangla digits, currency, FY labels
├─ golden/
│  ├─ 01-saas-seed/    spec.md, inputs.json, oracle/ (python + xlsx), expected.json, NOTES.md
│  └─ 02-hospital-250/ …
├─ evals/              nl-to-ops/, injection/, research/, insights/ (prompt, expected ops/claims)
├─ supabase/           migrations/, seed/benchmarks.sql, tests/rls.test.ts
├─ docs/               ARCHITECTURE.md, ENGINE_SPEC.md, ACCOUNTING_RULES.md, METRICS.md,
│                      RULE_PACKS.md (each rate: value, source, date, verified?), RUNBOOK.md, adr/
├─ CLAUDE.md           rules for Claude Code (below)
└─ .github/workflows/  ci.yml (every PR), nightly.yml (mutation, full evals)
```

**What goes in `CLAUDE.md` (agent rules)** [Inference]:
- Engine and ledger code must have a spec section and failing tests **before** implementation.
- No plugs, no `||` defaults, no floats in posting, no I/O in `packages/engine`.
- Every new metric needs a hand-worked example test in `METRICS.md`.
- Every op needs a schema, an `applyOps` test and an LLM-readable error test.
- Never change `golden/*/expected.json` without a human-written reason in `NOTES.md`.
- Never use the Supabase service key outside `lib/server/admin`.

### 7.2 Build order: engine first, MCP as the first UI

1. **Engine before anything that persists.** Every other part depends on the engine's semantics. The PoC's lesson is that a UI built on a wrong engine is wasted `[R2 01 §11]`.
2. **MCP before the web app.** With MCP, Claude *is* the UI: the founder can interview, build, change and inspect models from week 4 with zero screens built. It also forces the tool contracts to be right early, and those same tools later power the in-app agent.
3. **SaaS before hospital.** The SaaS template is smaller (no capex, debt or IDC). The founder can dogfood it on Finioo's own plan, and alpha SaaS founders are reachable globally through Claude. The hospital follows immediately (wk 7–12) so both personas are in beta.
4. **The web app after both templates work over MCP.** Screens are then built on stable tool and engine contracts.
5. **Exports, voice and investor updates during beta**, driven by partner feedback.

---

## 8. The first 4 weeks: concrete deliverables

### Week 1 (Mon 2 – Fri 6 Nov 2026): skeleton and engine core

| Deliverable | Acceptance |
|---|---|
| Repo, pnpm workspaces, TS strict, ESLint, Vitest, GitHub Actions (typecheck, lint, test, coverage gate ≥ 90% on `packages/engine`), `CLAUDE.md`, ADR-001 (stack), ADR-002 (versioning) | CI green on an empty commit; a failing test blocks merge |
| `docs/ENGINE_SPEC.md` v0: time axis, series types, units, DSL grammar, function list, aggregation rules, rounding policy, circularity policy | Founder-reviewed; every rule has a numbered ID that tests reference |
| `calendar`: monthly periods, FY start month, FY labels, aggregation (flow/stock/rate) | Unit tests incl. July–June FY and leap years |
| `dsl`: parser → AST, pretty-printer, LLM-readable errors with nearest-match suggestions, unit inference | Round-trip property test (parse ∘ print = id); error-message snapshot tests |
| `graph`: compile (topological sort, cycle detection, `circular` flag), evaluator on `Float64Array` | 2,000 lines × 120 months evaluates in < 50 ms in Node; hand-computed toy model ("golden #0") passes |

### Week 2 (9 – 13 Nov): ledger, statements, identities

| Deliverable | Acceptance |
|---|---|
| Chart-of-accounts templates (startup; hospital stub); journal-line generation; half-even rounding to integer minor units | Every generated entry balances exactly (integer sum = 0) |
| Statements: P&L (by nature), BS, indirect CF | CF ending cash = BS cash every period |
| Identity runner H-1–H-4, H-8, H-12 with diagnostics | A deliberately broken mapping produces a readable diagnostic naming the account and period |
| Sub-ledgers: generic revenue, opex, headcount (roles × start dates × salary × on-cost), AR/AP days, equity cash-in, generic tax with loss carry-forward | Unit tests per sub-ledger |
| Fixed-point solver for circular groups with convergence report | Interest-on-average-cash fixture converges in < 20 iterations |
| Property tests (fast-check): random models → identities hold; Stryker set up on `ledger` (nightly) | 1,000 random models, 0 failures; first mutation score recorded |

### Week 3 (16 – 20 Nov): SaaS template and metrics

| Deliverable | Acceptance |
|---|---|
| Subscriptions sub-ledger: tiers, new (direct or spend ÷ CAC), churn, expansion/contraction, monthly vs annual billing → **deferred revenue**; H-9 and H-10 | Annual-prepay fixture: revenue recognised monthly, cash up front, deferred-revenue roll-forward ties |
| Metric registry v0 + `docs/METRICS.md`: MRR, ARR, NRR, GRR, gross margin, burn, net burn, runway (months, forward average burn), burn multiple, CAC paid/blended, CAC payback, GM-adjusted LTV, LTV/CAC, Rule of 40 | Each metric has a hand-worked example test |
| Scenario overrides; `compare` | Downside scenario changes only the overridden inputs |
| SaaS template v0 (structure, defaults with provenance, intake questions with "why it matters") | Instantiates and passes all identities |
| **Golden #1 (seed-stage SaaS)**: `spec.md` written by the founder; the **oracle** is built in a separate Claude session **from the spec only** (Python + an .xlsx), without access to the engine code | Engine matches the oracle ≤ 0.5 per line per period for 60 months; any mismatch is investigated and documented in `NOTES.md` |

### Week 4 (23 – 27 Nov): persistence, ops, MCP → **Alpha-0**

| Deliverable | Acceptance |
|---|---|
| `packages/model`: Zod model document; ops (`set_inputs` batch, `scale_inputs`, `add_line`, `set_formula`, `rename_line`, `delete_line`, `set_provenance`, `add_scenario`, `set_override`, `name_version`); pure `applyOps` | Op-level unit tests, including bad references → LLM-readable errors |
| Supabase project in ap-southeast-1; migrations for `workspaces`, `models`, `model_versions`, `personal_access_tokens`, `ai_usage`, `rate_counters`; RLS on all of them | Cross-tenant test suite passes |
| `applyChanges` pipeline (§3.7) with receipt; `revert` | A 100-op batch → 1 version; revert restores byte-identical outputs |
| MCP server in `/api/mcp` with PAT auth: `list_models`, `create_model`, `get_model`, `get_open_inputs`, `get_values`, `get_statements`, `get_kpis`, `explain_value`, `run_checks`, `simulate`, `apply_changes`, `get_history`, `revert`; resource `finioo://docs/formula-language`; prompt `interview_saas_founder` | MCP Inspector lists and calls every tool; Claude Code connects with `claude mcp add --transport http` and a bearer header `[R2 ai-architecture §3.6]` |
| Deploy to a Vercel preview (sin1) | Remote call from Claude Code works |
| **Alpha-0 demo (Fri 27 Nov)**: the founder builds **Finioo's own plan** (or BetterHealth's) by interview from Claude Code | < 30 min to a complete model; all identities pass; one "change 100 inputs" call; the founder writes a 1-page friction log that feeds weeks 5–6 |

---

## 9. Quality system for a solo build

### 9.1 Tests-first, layered

| Layer | What | Gate |
|---|---|---|
| Spec | `ENGINE_SPEC.md`, `ACCOUNTING_RULES.md`, `METRICS.md`; every rule numbered | Founder writes/approves before code |
| Unit | Every function in engine, model, insights, voice normaliser, format | Coverage ≥ 90% on engine and model packages |
| Property | Random models → identities hold; parse/print round-trip; revert restores outputs | CI on every PR |
| Oracle | PMT, IPMT, IRR, XIRR, NPV, depreciation vs Excel/Formula.js outputs `[R2 02 §9]` | CI |
| Golden models | #1 SaaS seed (wk 3), #2 hospital 250-bed (wk 12), #3 Finioo's own plan (beta), #4 a second hospital from a real anonymised study (beta) | CI-blocking, ≤ 0.5 per line per period |
| Published-case reproductions | Reproduce 2 real feasibility studies or bank submissions (anonymised, from partners) | Before public V1 |
| Mutation | Stryker on `engine/ledger`, `engine/metrics`, `insights` | Nightly; score must not drop below the last release |
| Evals | NL→ops (80 → ~200 prompts, EN/BN/Banglish), injection (no unrequested deletes), research (proposals carry sources and ranges), insights (expected findings on fixtures) | Subset per PR; full nightly; full run on any model-ID change |
| E2E | Playwright: sign-in → onboarding → interview → model → export; MCP OAuth smoke | Before each deploy to production |
| Replay | Replaying any version's op history reproduces its outputs (same `engine_version`) | CI |

### 9.2 Making AI-written code reviewable by one person

- **Small PRs** (≤ 400 lines changed, except generated files), one concern each.
- **A second Claude reviews every PR** (`/code-review` at high effort) before the founder does. The founder **reads every line** of `packages/engine`, `packages/model` and the RLS migrations, and spot-checks UI code.
- **Specs and tests are reviewed before implementation.** Reviewing a 30-line test file that pins behaviour is faster and more reliable than reviewing 300 lines of implementation.
- **N-version oracles:** golden-model oracles are produced from the spec alone in a separate session, so the engine's bugs aren't copied into its own test.
- **A weekly "red team" hour:** ask Claude to break the engine (sign flips, period shifts, wrong account mapping) and turn every escape into a test or a mutation case.

### 9.3 Accuracy without a guaranteed CA

| Without CA (default) | When a CA is available (ask, not depend) |
|---|---|
| N-version oracles; published-case reproductions; identities; property and mutation tests | **Fixed, small engagement** (~15–25 hours over the beta): review golden-model specs #1–#2, the BD tax-lite rules, the DSCR definitions and two generated bank packs |
| Rule packs list every rate with source, date and `verified: false`; the UI and the bank pack show "BD tax rules not yet reviewed by a chartered accountant" | Flip `verified: true` per rule with reviewer and date |
| The accuracy page describes checks, never "certified" | The accuracy page names the review (with permission) |
| Every pack: "Prospective financial information prepared by <user>; not audited or assured by Finioo" `[R2 §6.5]` | Same |

Partner bankers in the hospital beta are a second line of review: "the credit officer accepted the pack for appraisal" is the real success test for persona B `[R2 03 §6.4]`.

---

## 10. Risks of the solo model and mitigations

| # | Risk | Likelihood / impact | Mitigation |
|---|---|---|---|
| 1 | **Bus factor of one**: illness, burnout or reassignment stops the product | Medium / critical | Everything in git (code, migrations, specs, ADRs, runbook); all vendor accounts owned by a company email with a **second Celloscope admin** on GitHub, Vercel, Supabase, Anthropic and the domain registrar; `CLAUDE.md` + `ARCHITECTURE.md` written so that any engineer plus Claude Code can continue; weekly encrypted `pg_dump` to a second storage provider; no hand-configured infrastructure |
| 2 | **Review quality**: AI writes code faster than one person can review | High / high | §9.2: tests-first, small PRs, AI pre-review, full human review of engine/model/RLS only, mutation testing to catch weak tests |
| 3 | **Accuracy**: an engine bug reaches a bank or investor | Medium / critical | Identities block commits; golden models and oracles; published-case reproductions; visible "not CA-verified" flags; prospective-information labels; revert and history let a user prove what changed |
| 4 | **Scope creep from partners** | High / high | Pre-committed cut order (§6); a weekly 30-min scope review; a "not in V1" public list |
| 5 | **Founder time split** (sales, support, Celloscope duties) | High / high | Capacity planned at 85%/70% build share; batch partner calls into 2 fixed slots/week; written async support first |
| 6 | **Burnout over 9 months** | Medium / critical | Hold the 40–50 h envelope; Eid and holiday weeks are real breaks; Friday afternoon = buffer, not overtime |
| 7 | **Ungated AI makes bad bulk edits** (mis-heard voice, prompt injection via the user's other tools) | Medium / medium | Atomic batches, one-call revert, attribution, digest emails on large AI changes, no egress tools, injection evals |
| 8 | **MCP OAuth compatibility** (Supabase OAuth server gaps: CIMD, audience) | Medium / medium | Week-5 spike with pass criteria; WorkOS AuthKit fallback; PAT path always works for Claude Code |
| 9 | **MCP spec / SDK churn** | Medium / low | Thin adapter over the official SDK; stateless design; pin SDK versions; a monthly upgrade slot |
| 10 | **Vendor lock-in or outage** (Vercel, Supabase, Anthropic) | Low / medium | Standard Postgres; Next.js runs on any Node host; official MCP SDK rather than a Vercel-specific adapter; LLM behind an interface (Bedrock as an alternate provider `[R2]`) |
| 11 | **AI cost** at BD price points | Medium / medium | Haiku-first routing, prompt caching, `max_uses` on web search, per-user budgets from `ai_usage`, BYO-Claude via MCP |
| 12 | **Security mistakes with no security reviewer** | Medium / high | RLS everywhere with the user's JWT; cross-tenant tests; Supabase advisors; Dependabot; ZAP baseline scan; no PHI; a paid pentest when revenue allows |
| 13 | **Bangla STT accuracy** on numerals | Medium / low | Deterministic normaliser; the transcript is visible; revert; typed chat always available; voice is first in line to defer only after higher items (§6) |
| 14 | **BD tax rules change** (Finance Act effective 1 Jul 2027) | Certain / medium | Rule packs are data with dates; a 0.25-week update slot in wk 34–36; "law as enacted" flag on later years `[R2 §6.1]` |

---

## 11. Decisions the founder needs to make (engineering only)

| # | Decision | Recommendation | By |
|---|---|---|---|
| E1 | Stack: Next.js + Supabase + Vercel, TypeScript only; no reuse of Keycloak/Spring | **Approve** | Wk 1 (Mon 2 Nov) |
| E2 | Region: Singapore for both Vercel functions and Supabase | **Approve** (Mumbai is the alternative; both exist `[V]`). A BD-residency review is V1.x, only if regulated buyers appear | Wk 1 |
| E3 | MCP auth: Supabase OAuth server, with a WorkOS AuthKit fallback | Run the spike in wk 5, decide by Fri 4 Dec | Wk 5 |
| E4 | Second admin on all vendor accounts | Name one Celloscope colleague | Wk 1 |
| E5 | CA reviewer | Offer a fixed ~15–25 h engagement scoped in §9.3; start any time before wk 30 | Rolling |
| E6 | Billing route | Not needed until ~wk 30; integration ~1 week once the entity is chosen | Wk 30 |
| E7 | Public V1 date | Commit internally to **Mon 2 Aug 2027 (P50)**, with **Mon 5 Jul 2027** as the early option if cut items 1–3 are deferred. Announce a date externally only after M4b | Wk 26 |

---

## 12. Open items and UNVERIFIED claims

- Supabase OAuth 2.1 server: beta vs GA status, CIMD support and RFC 8707 audience binding are **UNVERIFIED** (not stated in its docs on 2026-10-20).
- WorkOS user-ID format affecting RLS (non-UUID) comes from one third-party source: **UNVERIFIED**.
- Lunar holiday dates (Ramadan, both Eids) are approximate: **UNVERIFIED**.
- Per-action AI costs and Bangla token overhead are estimates; measure in alpha with `ai_usage` and the token-counting API.
- The STT vendor's Bangla accuracy is vendor-claimed; verify in the 1-day check.
- Whether Claude's voice mode can use custom connectors, and whether it supports Bangla: **UNVERIFIED** `[R2]`.
- All BD tax rates are carried from rev 2 §6.1 and **need CA confirmation** before being shown as verified.
- Which merchant-of-record billing providers accept a Bangladeshi seller: **UNVERIFIED**.
- AI-leverage multipliers and the solo-week estimates are the author's judgement, not measurements. Re-baseline at M2 (wk 6) using actual velocity, and again at M3.

---

## 13. Sources (accessed 2026-10-20)

**External**

| Claim | Source |
|---|---|
| Supabase Auth OAuth 2.1 server: PKCE mandatory, DCR, consent page built by the developer, no separate charge, MAU counting; CIMD/audience not mentioned | https://supabase.com/docs/guides/auth/oauth-server/mcp-authentication ; https://supabase.com/docs/guides/auth/oauth-server.md ; changelog https://supabase.com/changelog/38022-oauth-2-1-server-capabilities-for-supabase-auth |
| Supabase pricing: Free 500 MB / 50k MAU / paused after 1 week inactive; Pro from $25 with 8 GB, 100k MAU, daily backups 7 days, PITR $100/month per 7 days | https://supabase.com/pricing |
| Supabase regions include Singapore (ap-southeast-1) and Mumbai (ap-south-1) | https://supabase.com/docs/guides/platform/regions (via search listing) |
| Supabase third-party auth (Clerk, WorkOS AuthKit with a `role` claim JWT template) | https://supabase.com/docs/guides/auth/third-party/clerk ; https://workos.com/docs/integrations/supabase-authkit.md |
| WorkOS AuthKit for MCP: CIMD (off by default), DCR, resource indicators → `aud`; server serves RFC 9728 metadata and verifies JWT via JWKS | https://workos.com/docs/authkit/mcp |
| WorkOS pricing: first 1M MAU free | https://workos.com/pricing |
| Better Auth MCP plugin (alternative, not recommended) | https://better-auth.com/docs/plugins/mcp |
| MCP TS SDK latest 2.3.1 (5 Oct); stateless transport per request (2.3.0); `expectedResource` audience option | https://github.com/modelcontextprotocol/typescript-sdk/releases |
| `WebStandardStreamableHTTPServerTransport` (fetch-style `handleRequest`) in SDK v2 | https://ts.sdk.modelcontextprotocol.io/v2/classes/_modelcontextprotocol_server.server_streamableHttp.WebStandardStreamableHTTPServerTransport.html |
| Vercel pricing: Hobby non-commercial; Pro $20/month per seat | https://vercel.com/pricing |
| Vercel functions: Pro 300 s default, 800 s maximum with fluid compute | https://vercel.com/docs/functions/limitations |
| Vercel regions: sin1 = Singapore (ap-southeast-1), bom1 = Mumbai (ap-south-1); Pro can set up to 3 function regions | https://vercel.com/docs/regions ; https://vercel.com/changelog/pro-customers-can-now-configure-up-to-3-regions-for-vercel-functions |
| Neon pricing (considered; Supabase preferred for bundled auth) | https://neon.com/pricing |
| Vercel + MCP + OAuth production pattern (third-party example) | https://neon.com/blog/solving-mcp-with-vercel-and-better-auth |
| Claude web search: $10 per 1,000 searches plus tokens | Anthropic pricing docs, e.g. https://docs.claude.com/ko/docs/about-claude/pricing (seen via search; English page not fetched) |
| Claude model IDs and prices; `web_search_20260209`/`web_fetch_20260209`; forced `tool_choice` 400 on Opus 5.5/Sonnet 5.5; mid-conversation system messages | Bundled Anthropic `claude-api` skill (model table cached 2026-10-06) |

**Internal (rev 2 research, `docs/v1-discovery/`)**

| File | Used for |
|---|---|
| `FINIO_V1_PRODUCT_UNDERSTANDING.md` | Accuracy charter, identities, guardrails, effort baseline, rev-2 scope |
| `research/ai-architecture.md` | MCP state, OAuth requirements, tool patterns, engine design and benchmark, STT options, cost per action, security threats |
| `research/03-ceo-cfo-fit.md` | Persona jobs and deliverables (startup CEO, hospital promoter), minimum report set |
| `research/seg-healthcare.md` | Hospital driver chain, template spec, guardrails, BD tax and finance context |
| `research/comp-startup-smb.md` | Table stakes and differentiators for founder tools; category shake-out |
| `research/01-pm-product-audit.md`, `research/02-accuracy-audit.md` | PoC rebuild verdict, defect classes that the tests must catch |
