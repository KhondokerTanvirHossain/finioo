# 01 — PM Product Audit: Where the Product Stands Before Finio V1

| | |
|---|---|
| **Audit date** | 2026-10-20 |
| **Subject** | `business-model/healthbuddy-calculator` (repo name `niramoy-calculator`, v0.1.0); last commits Feb 2026 |
| **Auditor lens** | Senior PM (B2B SaaS / FP&A), with a CFO/accountant check on the numbers |
| **Method** | Read all of `app/`, `components/`, `lib/` (104 source files, ~28.8K LOC excluding tests). Ran `npm run test:run`, `tsc --noEmit`, `eslint`. Ran the calculation engine on all 5 preset scenarios with throwaway probe scripts kept in the session scratchpad; no repo code was changed. Read ~45 strategy/plan docs (~28K lines). |
| **Bottom line** | The PoC is a useful **prototype of one company's pitch model**: Niramoy's digital-health business. It is **not** a base for a generic, accountant-grade, multi-user, AI-operable SaaS. Keep the concepts, research, UX patterns and some UI components. **Rebuild** the model engine, data model, accounting core, state/command layer and backend. |

---

## 0. Executive summary (read this if nothing else)

1. **What exists.** There is one Next.js page with 13 tabs: a 5-scenario healthtech forecast (122 input fields, 83 monthly output series), dashboards, unit economics, MRR waterfall, sensitivity, synthetic cohorts, a "three-statement" view, a cap table, fundraising/runway, Niramoy's own pricing page and a static pitch deck. It runs only in the browser. There is no backend, login, saving of models (only the currency preference is stored), sharing or API.
2. **It is hard-wired to one business.** Of 122 inputs, **20 (16%) are explicitly healthtech** (doctors, consultations, diagnostics, medical licensing). **50 (41%) assume a digital B2C subscription or marketplace startup** (signup → conversion → churn funnel, Facebook/Google ad lines, freemium/basic/premium tiers, K-factor). **52 (43%) are generic finance items**, but they sit in rigid structures: 3 fixed team "phases" with fixed job titles, switched on by hard-coded ৳500K and ৳2M revenue triggers. A hospital, a factory or a consulting firm **cannot be modelled at all** because the structure lives in code, not data. The words "patient" and "doctor" appear 1,029 times across 34+ files.
3. **The numbers are not accountant-grade. Several are simply wrong.** All of these were verified by running the engine:
   - **USD mode corrupts the model.** Switching currency in the full-screen editor throws away the user's edits and re-runs the engine on USD-converted inputs. The ৳ thresholds stay unconverted and 2 money fields are never converted. Result: **5-year costs are overstated 6x–28x** (measured on all 5 presets).
   - **Doctor payouts are counted twice.** Revenue is booked net of the doctor share, then the doctor share is also deducted as a cost.
   - **`||` default fallbacks make zero impossible.** Setting Premium share to 0% makes 100% of users premium (tier shares then add up to 200%). Setting ad display to 0% silently becomes 60%.
   - **Maintenance cost is always 0**, and CAC means different things in different places. The engine reports a blended CAC of ৳5,210 when the input CAC is ৳300.
   - **The "three-statement model" is a facade.** The balance sheet balances only because retained earnings is a plug. COGS is a hard-coded 25% of revenue. Share capital is a hard-coded ৳10 Cr. Capex and D&A are fixed % of costs. Cash flow does not reconcile to engine cash. There is **no tax, no VAT, no working capital, no debt and no depreciation** in the engine.
   - Under the engine, **none of the 5 presets breaks even within 5 years**, yet the static pitch deck says "Break-even Year 5".
4. **AI-readiness is near zero.** There is no runtime schema, no typed command layer, no undo, no audit trail, no server, and percent units are inconsistent (most rates are decimals like 0.07, two are 0–100). Validation rules are JavaScript closures that cannot be serialised for an LLM tool schema. An agent today could only overwrite a 122-key object blindly.
5. **UX is built for one person (the Niramoy founder pitching investors).** It has 4 overlapping input surfaces (one dead, one never opened), no first-run flow, no "what business are you?" step, healthtech-specific benchmark warnings, "Month 7" instead of calendar dates, and the browser tab title is still **"Create Next App"**.
6. **Engineering signals favour a rebuild of the core.** Tests: **10 of 99 fail** (stale against the engine). `tsc` fails. ESLint reports **109 problems (63 errors)**. CI has no test or lint gate. About **12% of LOC is dead**. Metric logic (ARPU, LTV, CAC, runway) is re-derived in **8+ places** with different formulas.
7. **Verdict.**
   - **KEEP:** the stack (Next/React/Tailwind/Recharts), the metric catalogue, Bangladesh benchmark research, the live-impact editing pattern, the scenario stress-test concept, chart and UI-kit pieces, and the cap-table UI shell.
   - **REWRITE:** the model engine (generic, driver-based, data-defined), units and currency, the accounting core (real 3 statements), scenarios/versioning, the cap table maths, and validation.
   - **BUILD NEW:** auth, multi-tenancy, persistence, the command layer with MCP/REST/chat/voice on top, and templates.
   - **DROP:** the Niramoy pricing pages, the static pitch deck content, the synthetic cohorts, the fake balance sheet, and the dead input surfaces.
   - Estimated reusable code is **~10–20% of LOC**. The research and product thinking are worth far more than the code.

---

## 1. Feature inventory (what a user can actually do today)

Maturity scale:
- **Working**: correct for its narrow purpose.
- **Partial**: works but has material gaps or bugs.
- **Mock**: looks real but the numbers are synthetic, static or hard-coded.
- **Stub/Dead**: present in code but not reachable, or does nothing.

### 1.1 Shell & navigation

| Capability | Maturity | Where | Notes |
|---|---|---|---|
| Single-page app, 13-item sidebar nav | Working | `app/page.tsx` (909 LOC "god component"), `components/Sidebar.tsx` | Tabs: Dashboard, Detailed Breakdowns, Scenario Comparison, Advanced Metrics, Sensitivity, Cohorts, MRR, Plans & Pricing, Cap Table, Fundraising, Financial Statements, Pitch Deck, Methodology, FAQ. Content pages are mixed in with analysis. |
| Header with marketing badges ("90+ Parameters", "Investor-Ready") | Working (but wrong) | `app/page.tsx:229-266` | The real count is 122 fields. These are marketing claims inside the product UI. |
| Page metadata / title | Stub | `app/layout.tsx:16-19` | `title: "Create Next App"`. `lang="en"` only. |
| Mobile sidebar (hamburger) | Partial | `components/Sidebar.tsx:155-175` | Desktop-first. Wide tables scroll horizontally. |

### 1.2 Modeling inputs & editing

| Capability | Maturity | Where | Notes |
|---|---|---|---|
| 5 preset scenarios (SaaS-First, Telemedicine-First, Community-First, B2B-First, Bootstrap) | Working | `lib/scenarios.ts` (906 LOC; `createBaseInputs` + overrides) | All Niramoy healthtech strategies. Defaults are "case-study validated" (Arogga, Pathao, Chaldal, ShopUp, DocTime). |
| `ModelInputs`: 122 flat fields | Working (rigid) | `lib/types.ts:12-193` | Docs say "61" (CLAUDE.md) or "90+" (UI). The actual count is 122. 10 fields are not read by the engine (§4.2). |
| Full-Screen Input Editor (15 categories, 89 fields, sliders, benchmarks, validation, live impact panel, mini-charts, Reset) | Partial | `components/full-screen-editor/*` (3,128 LOC; field metadata in `categoryConfig.ts`, 1,487 LOC) | The best UX asset in the repo. It has no undo/history and no change list. Its currency toggle triggers the USD corruption bug (§4.1 #1). |
| Live Edit Mode (5 sliders + 4 live metric cards + 2 charts, baseline vs live) | Partial | `app/page.tsx:339-617`, `KeyInputSlider.tsx`, `LiveMetricCard.tsx` | Dashboard tab only. The "Initial Marketing Budget" slider edits only `facebookAdsM1`, so it is mislabelled. Validation rules are copy-pasted from `categoryConfig`. |
| Legacy InputsSidebar (61 fields) | **Dead** | `components/InputsSidebar.tsx` (1,457 LOC) | Rendered, but `setShowInputsSidebar(true)` is never called, so it can never open. |
| InputPanel | **Dead** | `components/InputPanel.tsx` (1,183 LOC) | Imported in `page.tsx` but never rendered. |
| Projection horizon 1–N years; Monthly/Quarterly/Yearly toggle | Working | `TimePeriodSelector.tsx`, `lib/aggregation.ts` | Periods are "Month 1..N", not calendar dates. There is no fiscal-year concept (Bangladesh's FY runs July–June). |
| Real-time validation alerts (errors/warnings/suggestions) | Partial | `lib/validation.ts`, `ValidationAlerts.tsx` | Rules are healthtech-specific ("Most healthtech apps see 5–15% churn"). Some messages are factually overstated: an LTV/CAC below 1.5 shows "You lose money on every customer!". |
| Saving the user's edited model | **Missing** | — | `customInputs` lives only in React state, so **a refresh loses all edits**. Only `niramoy-currency` and `niramoy-conversion-rate` are stored in localStorage. CLAUDE.md claims debounced localStorage persistence of inputs; that code does not exist. |

### 1.3 Outputs & analysis

| Capability | Maturity | Where | Notes |
|---|---|---|---|
| Monthly projection engine (signups → paying → churn, 7 revenue streams, team/marketing/infra/ops costs, cumulative cash) | Partial | `lib/calculations.ts` (514 LOC) | Pure function, fast and deterministic, which is good. It has multiple correctness defects (§4). |
| KPI cards (Cash Needed, Break-even, LTV/CAC, Customers) + formula tooltips | Partial | `app/page.tsx:631-667`, `lib/formulas.ts`, `InfoTooltip.tsx` | The tooltip formulas don't match the engine (e.g. the CAC text says "spend ÷ new customers"; the engine divides by the ending customer base). |
| Investor metrics bar (YC-style) | Partial | `InvestorMetricsBar.tsx` | Re-derives runway locally. Gives negative runway when cash is negative. |
| Revenue / Customer / Cash-flow charts | Working | `components/charts/*` (522 LOC, Recharts) | Reusable. |
| Period data table | Working | `app/page.tsx:714-755` | Customers, revenue, costs, profit, cash only. |
| Detailed Breakdowns (Revenue, Customers, Costs, Profitability, Unit Economics tabs + monthly table) | Partial | `components/detailed-breakdown/*` (2,755 LOC) | Recomputes ARPU, LTV and CAC locally with yet another definition (`marketingCosts / totalSignups`). |
| Advanced metrics (Rule of 40, Magic Number, Burn Multiple, NRR, Quick Ratio, CAC payback) | Partial | `lib/advanced-metrics.ts`, `AdvancedMetricsSection.tsx`, `GrowthHealthSection.tsx`, `UnitEconomicsCard.tsx` | Several are built on assumptions, not inputs: "expansion = 10% of net new ARR"; gross margin = revenue × 0.8. |
| MRR movement waterfall + tier transitions + NRR/Quick Ratio insights | Partial | `lib/mrr-movements.ts`, `MRRMovementSection.tsx`, `MRRWaterfallChart.tsx` | Expansion 2.5%, contraction 1.5% and tier moves of 5%/3%/2% are hard-coded constants, not user inputs. |
| Sensitivity analysis (5 variables, ±range) | Partial | `components/SensitivityAnalysis.tsx` | The "Marketing Budget (Month 1)" variable is a **no-op**: the engine doesn't read `marketingBudgetM1` (verified). Horizon is hard-coded to 36 months. Uses its own LTV formula. No tornado chart or multi-variable view. |
| Cohort analysis (retention/revenue heatmap) | **Mock** | `components/CohortAnalysis.tsx` | Synthetic: each cohort is "10% of total customers" decayed by a constant churn rate. It does not use the engine's actual new-customer flow. |
| Scenario comparison (5 presets side by side) | Partial | `ScenarioComparison.tsx` | Always compares **built-in presets at 36 months**. It ignores the user's edits and you cannot save your own scenario. |
| Worst/Base/Best generator (stress factors) | Working (preset-only) | `lib/scenarios.ts:735-900`, `ScenarioGenerator.tsx`, `ScenarioSummaryTable.tsx` | A good concept. The stress factors are fixed constants. |
| "Three-statement model" (IS, BS, CF by year) | **Mock** | `components/financial-statements/*` (928 LOC) | Uses magic ratios, has a plugged balance sheet and hard-coded ৳10 Cr equity. See §4.3. |
| Cap table (rounds, dilution, ESOP, ownership pie/history, exit waterfall, CSV) | Partial | `components/cap-table/*` (1,709 LOC), `lib/capTableCalculations.ts` | %-only maths: no share counts, price per share, SAFEs/notes, pre-money option-pool shuffle or liquidation preferences. The waterfall is pro-rata. State is not saved. |
| Fundraising timeline, milestones, runway calculator | Partial | `components/fundraising/*` (1,071 LOC) | Defaults to ৳10 Cr cash when `initialCash` is 0, while the engine uses 0, so the two runway figures disagree. State is not saved. |
| Plans & Pricing (Niramoy's own subscription tiers, features, bundles, telemedicine and B2B prices) | Working, but not a modelling feature | `components/plans-pricing/*` (1,233 LOC), `lib/pricing-data.ts` (896 LOC) | This is BetterHealth/Niramoy product marketing, not a business-modelling capability. |
| Investor pitch deck (23 slides, presentation/fullscreen mode) | **Mock** | `components/pitch-deck/*` (1,737 LOC) | `PitchDeckSection` takes **no props**, so the content is static Niramoy copy ("Raising ৳10 Crore", "Break-even Year 5"). The competitive doc says "Auto-populate from model ✅ UNIQUE". That claim is false. |
| Methodology, FAQ | Working (static) | `MethodologySection.tsx`, `FAQSection.tsx` | Help content, healthtech-specific. |

### 1.4 Data in/out, platform

| Capability | Maturity | Where | Notes |
|---|---|---|---|
| CSV export (monthly + summary) | Partial | `lib/export.ts` | Omits B2B and diagnostics revenue columns. Labels say "(3Y)" whatever the horizon. Default rate is 122 while the app uses 120. |
| Cap table CSV export | Working | `lib/capTableCalculations.ts:6-100` | |
| BDT/USD display toggle | **Broken** | `app/page.tsx:73-192`, `lib/currency.ts`, `full-screen-editor/*` | Two conflicting strategies exist side by side (§4.1 #1). |
| Excel / PDF / PPTX export, import | Missing | — | Planned in roadmap (Phase 10). |
| Docker + GitLab CI → EC2 | Working | `Dockerfile`, `../.gitlab-ci.yml` | Builds and deploys `:latest` only, with **no test or lint stage** and no versioned tags for rollback. |

---

## 2. Healthtech hard-coding vs. genuinely reusable

### 2.1 Inputs (122 fields in `ModelInputs`)

| Bucket | Count | % | Fields (abridged) | Reusable for Finio? |
|---|---:|---:|---|---|
| **C. Explicitly healthtech/Niramoy** | 20 | 16% | `includeDoctors, initialDoctors, doctorGrowthRate, targetDoctors, doctorCAC, doctorChurn, doctorMarketingM1, doctorMarketingGrowth, activeDoctorRate, patientsPerDoctor, consultationsPerDoctor, consultationFee, platformCommission, consultationsPerPatient, includeDiagnostics, diagnosticCommission, testsPerPatient, videoCosts, medicalLicensing, phase3MedicalAdvisor` | No. It becomes one template ("Digital health marketplace"). |
| **B. Digital B2C/SaaS-startup shaped** | 50 | 41% | Funnel (`initialSignups, organicGrowth, patientCAC, conversionRate, patientChurn, referralRate`); 7 hard-named ad channels (`facebookAdsM1…prMediaM1`); 3 fixed tiers (`freemium/basic/premiumRate`, ARPUs, `saasARPU`); content, ads, e-com, corporate seats; `invitesPerUser, inviteConversionRate`; `salesQuotaPerRep…`; infra lines (`cloudHosting, cdn, aiApiCosts…`); `featureDevelopmentCost…` | The **concepts** are reusable (funnel, subscription, marketplace take-rate, viral loop, sales capacity). The **implementation** is not: names, counts and channels are fixed in code. |
| **A. Generic financial** | 52 | 43% | `developmentTimeline, revenueStartMonth, initialCash, projectionYears, paymentFeeRate`; 41 team fields in 3 phases; `officeRent, internetUtilities, legalAccounting, insurance, licensesPermits` (+ dead `opsCostBase`) | The concepts are reusable. The structure is not: 3 phases × fixed job titles × ৳-threshold triggers. |

**What a hospital needs and the model completely lacks:** construction/pre-opening period with capex draw-down, equipment and depreciation schedules, term loans and interest, beds × occupancy × ALOS × tariff, OPD visits × fee, OT utilisation, pharmacy/lab/diagnostic departments, payor mix, doctor revenue-share contracts, staffing ratios per bed, working capital, VAT/tax. Realistically **~10–15 of 122 fields (cash, payment fees, office/legal/insurance, salaries)** apply to a hospital. That is **under 15% effective reusability for non-digital businesses**.

**Dead or ignored inputs (not read by the engine):** `marketingBudgetM1, marketingGrowth, referralRate, targetDoctors, phase1/2/3TeamCost, infraCostBase, opsCostBase`, plus `salesRampMonths`, which is read but never used (`calculations.ts:306-308`, "assume all reps are ramped").

### 2.2 Outputs (`MonthlyResults`, 83 numeric series)

- About **16 of 83 (19%)** are explicitly healthtech: doctors, active doctors, telemedicine revenue, diagnostics revenue, consultations, consultations per doctor, revenue per doctor, doctor marketing/acquisition/payouts, video, medical licensing.
- Every user metric is named "patients" (`newPayingPatients, churnedPatients, totalPatients`).
- The rest are generic in concept but fixed in list: there are exactly 7 revenue streams and 9 infra lines, and you cannot add an eighth.

### 2.3 Code & copy

| Signal | Count |
|---|---|
| "patient" occurrences | 461 in 34 files |
| "doctor" occurrences | 568 in 29 files |
| "telemedicine" | 141 in 22 files |
| "Niramoy" | 22 in 11 files |
| "healthtech" | 28 in 8 files |
| "৳" literals (incl. thresholds/messages) | 464 in 40 of 104 files |
| Hard-coded FX constants (120/122) | 15 sites, in 4+ files with their own `CONVERSION_RATE` |

**By LOC:** roughly 4,700 LOC are Niramoy-only product content with no modelling value: pricing (2,129), pitch deck (1,737) and FAQ/Methodology. Another ~3,600 LOC are dead. About **29% of the codebase is either Niramoy-specific content or dead**, before counting the healthtech assumptions inside the engine and editor.

---

## 3. Product-architecture gaps to become a multi-user SaaS

| Area | Today | Gap for V1 (market-ready) | Severity |
|---|---|---|---|
| **Auth & identity** | None | Sign-up/login (email + Google; phone OTP is important in BD), SSO later, sessions, MFA for finance data | Blocker |
| **Multi-tenancy** | None | Organisation → Workspace → Model hierarchy, tenant isolation (row-level security), per-tenant quotas | Blocker |
| **Persistence** | User edits are lost on refresh; only currency is stored in localStorage | Server DB (Postgres per house standard), model documents, autosave, offline-tolerant drafts | Blocker |
| **Model structure as data** | Structure is TypeScript code (122 fixed keys) | Driver/line-item graph stored as data: add or remove revenue streams, cost lines, hires, departments, loans | Blocker (core of "different users, different reasons") |
| **Templates** | 5 healthtech presets in code | Template library: SaaS, marketplace, D2C/e-com, hospital/clinic, diagnostic centre, pharmacy, restaurant, manufacturing SME, agency, plus BetterHealth's own. Template = data, versioned | Blocker |
| **Versioning** | None | Named versions/snapshots, diff between versions, restore, branch scenarios from versions | High |
| **Scenarios** | 5 presets + fixed worst/best multipliers; can't save own | User-defined scenarios as overrides on a base, side-by-side, diffable, with notes | High |
| **Collaboration** | None | Share with roles (owner/editor/commenter/viewer), comments on cells/assumptions, presence, activity feed | High |
| **Sharing / publishing** | None | Read-only investor link (expiring, watermarked), present mode, embed | High |
| **Permissions** | None | RBAC per workspace/model; field-level locks ("only CFO can edit tax rate") | Medium |
| **Audit log** | None | Immutable log of every change: who/what/when/why, including AI agent and MCP client identity. Needed for trust in AI edits | Blocker given the AI-first vision |
| **Import** | None | Excel/CSV import of assumptions and actuals; chart-of-accounts mapping | High |
| **Export** | CSV (incomplete) | Excel with live formulas, PDF report, PPTX/deck generated from the model, JSON | High |
| **Integrations (actuals)** | None | Actuals vs budget. In BD that means **Tally** (very common), Excel uploads, bank statement CSV; internationally Xero/QuickBooks, Stripe | Medium for V1, High for "run the business" persona |
| **Billing** | None | Plans, trials, invoices; **bKash/Nagad/SSLCommerz** for BD, Stripe internationally; VAT on invoices | Blocker for revenue |
| **Localization** | English only, ৳ symbol, en-IN digit grouping | Bangla UI + Bangla numerals option, lakh/crore formatting (partly present), multi-currency with FX tables, fiscal-year settings (BD FY Jul–Jun), DD/MM/YYYY | High (BD-first) |
| **Tax/regulatory** | None | Corporate income tax, VAT (BD standard 15%), withholding (AIT/TDS), depreciation per tax rules. All configurable per country | Blocker for "accurate" |
| **Mobile** | Desktop-first; responsive sidebar only | Read/approve/ask-AI on mobile; full editing desktop-first is fine for V1 | Medium |
| **Onboarding** | None; lands on "SaaS-First (AI-Powered EMR)" | "What are you modelling and why?" → template → 5–10 key questions (or a chat with Finio bot) → first model in under 10 min | Blocker |
| **Help/docs** | Static FAQ/Methodology inside app | Help centre, contextual explanations generated from the model's own formulas | Medium |
| **Observability/ops** | `:latest` image, no gates | CI gates (tests, typecheck, lint), versioned releases, error tracking, backups, uptime | High |
| **Security/compliance** | N/A (no data) | Encryption at rest, backups, data-residency stance, DPA/ToS/Privacy policy. Financial plans are commercially sensitive | High |
| **Public API** | None | REST/JSON API over the same command layer as MCP | High (enables MCP) |

---

## 4. Accuracy audit (CFO/accountant lens)

The founder's #1 requirement is "accurate". These findings were verified by reading code and running the engine (`calculateProjections`) on presets.

### 4.1 Correctness defects in the engine and app

| # | Defect | Evidence | Impact |
|---|---|---|---|
| 1 | **USD mode corrupts the model.** The full-screen editor's toggle is "display only" (commit `4949739`). On Save it calls `onCurrencyChange`, and `page.tsx:166-176` then **converts the preset defaults** into `customInputs`. That (a) discards the user's edits and (b) runs the engine on USD values while thresholds (`500000`, `2000000` revenue triggers) stay in ৳. `doctorMarketingGrowth` and `diagnosticCommission` are never converted. Reopening the editor divides by 120 again. | 5-year total costs, USD-mode ×120 vs BDT: SaaS-First **+1,258%**, Telemedicine **+2,855%**, Community +634%, B2B +1,358%, Bootstrap +959% | Critical |
| 1b | If a USD preference was saved, the next page load shows **৳ values with a $ sign** (no conversion: `formatUSD` doesn't divide; `customInputs` is null). | `app/page.tsx:78-91`, `lib/utils.ts` | Critical (120x overstatement) |
| 2 | **Doctor payouts double-counted.** `teleRevenue` is already net (fee × commission), but `doctorPayouts` (fee × (1 − commission)) is also added to `totalCosts`. | Telemedicine-First month 24: net tele revenue ৳91K while ৳324K of payouts are deducted | Critical (losses overstated) |
| 3 | **`||` fallbacks make 0 impossible.** `premiumRate || 1`, `adDisplayRate || 0.6`, `activeDoctorRate || 0.65`, `doctorChurn || 0.04`, `doctorGrowthRate || 0.08`, `initialDoctors || 10`, `maintenanceRate || 0.15`. | premiumRate=0 → **100% of users premium** while basic+free also count, so tiers add up to 200%. adDisplayRate=0 → ad revenue still ৳40.7K/month | Critical |
| 4 | **Maintenance cost is always 0.** It is `developmentCosts × rate` but `developmentCosts` is 0 after the build period. | `calculations.ts:277-280`; probe: no month > 0 | High |
| 5 | **CAC is defined three different ways.** Input `patientCAC` is used as cost per *signup* (`paid signups = budget / CAC`, then × conversion). The engine's reported CAC is *all marketing* (incl. doctor marketing, PR, content) ÷ *ending customer base*. The Breakdown tab uses marketing ÷ signups. | Telemedicine: input ৳300, engine ৳5,210, spend÷new-paying ৳2,612 | High (headline LTV/CAC is wrong) |
| 6 | **LTV is revenue-based, not margin-based.** It uses the `saasARPU` input instead of the tier mix and ignores gross margin. It is computed differently in 4+ places. | `calculations.ts:460-469`, `SensitivityAnalysis.tsx:53-57`, `UnitEconomicsTab.tsx:88-90` | High |
| 7 | **Reported consultations ≠ billed consultations.** Revenue uses `min(demand, supply)`; `totalConsultations` and `consultationsPerDoctor` report uncapped demand. | `calculations.ts:135` vs `:350-353` | Medium |
| 8 | **Team "phases" switch on the previous month's revenue (৳ hard-coded)** and can flip back and forth (hire/fire oscillation). There is no hiring plan by date and no ramp. | `calculations.ts:173-180` | High (not how CFOs plan headcount) |
| 9 | **B2B contracts ramp is keyed to calendar month ≤ 12**, not months since launch, and is flat forever after year 1. | `calculations.ts:153-159` | Medium |
| 10 | **Viral K-factor applied every month to the whole paying base** (0.18 new signups per user per month, forever). | `calculations.ts:28,45` | Medium (compounding over-optimism) |
| 11 | **Runway goes negative** (e.g. −648 days) when cumulative cash is negative. `999` is a sentinel for "infinite". `initialCash` defaults to 0. | probe: all presets negative runway | Medium |
| 12 | **Sensitivity "Marketing Budget" does nothing** because `marketingBudgetM1` is unused by the engine. | probe: +50% → identical revenue | Medium |
| 13 | **Inconsistent percent units.** Most rates are decimals (0.07); `inviteConversionRate` (10) and `quotaAttainmentRate` (70) are 0–100. | `lib/scenarios.ts:189-191` | High for AI/API use |
| 14 | **No calendar.** "Month 1" isn't a date, there is no fiscal year, and no seasonality. | engine-wide | High for CFO/accountant use |

### 4.2 Things a CFO would ask for that don't exist

- Cash is equal to cumulative profit (accrual = cash). There is no receivables/payables timing, deferred revenue, inventory or prepaid expenses.
- No corporate income tax, VAT, withholding, or tax-loss carry-forward.
- No capex or fixed-asset register, so no depreciation or amortisation (except the fake ratios in the statements UI).
- No debt (term loans, interest, repayment schedules, covenants) and no equity injections over time. Only `initialCash` exists. A hospital project is mostly a debt + capex model.
- No actuals and no budget-vs-actual variance.
- No currency/FX model (the toggle is a single fixed rate).
- No goal-seek ("what CAC do I need to break even in month 24?") and no Monte Carlo.

### 4.3 The "Three-Statement Model" is presentation only

| Statement | What the code does | Why an accountant would reject it |
|---|---|---|
| Income Statement (`IncomeStatement.tsx:26-36`) | COGS = **25% of revenue** (hard-coded). EBITDA = gross profit − **totalCosts**. Net profit = engine `monthlyProfit`. | It ignores the engine's own COGS, deducts COGS twice inside EBITDA, and EBITDA → net profit has no D&A, interest or tax bridge. |
| Balance Sheet (`BalanceSheet.tsx:31-72`) | AR = 15% of revenue, prepaid = 5% of costs, PP&E = 10% of cumulative costs, intangibles = 30% of dev cost, AP = 20%, accrued = 10%, deferred revenue = 25%, share capital = **৳10 Cr hard-coded**, **retained earnings = assets − liabilities − share capital (plug)**. | It "balances" by construction, and none of these balances flow into the engine's cash. |
| Cash Flow (`CashFlowStatement.tsx:35-90`) | D&A = 5% of costs, capex = 10% of costs, ΔAR/ΔAP fixed %, equity = ৳10 Cr in year 1. | Ending cash ≠ engine `cumulativeCash` (the UI computes both, and they will not reconcile). |

### 4.4 Headline consequence

With the current engine, at 60 months **none of the 5 presets ever has a profitable month** (`breakEvenMonth = 0` for all). LTV/CAC runs 0.48–1.84 and cash needed runs ৳10.4–30.5 Cr. Some of this is real business risk and some is the bugs above. The static pitch deck tells investors "Break-even Year 5". **The product currently can't be trusted to tell you which.** That is the central accuracy problem V1 must fix.

---

## 5. AI-readiness: could an agent safely read and change a model today?

**Short answer: no.** It could read the 122-key object and overwrite it. It couldn't do anything structural, safe, explainable or reversible.

| Requirement for AI-driven editing (chat, voice, MCP, API) | Today | Gap |
|---|---|---|
| **Machine-readable model schema** (types, units, ranges, descriptions) | A TypeScript interface only (compile-time). Field metadata is in `categoryConfig.ts` (89 of 122 fields) with **closures** for validation, which can't be serialised to JSON Schema | Need a runtime schema (e.g. Zod → JSON Schema) as the single source for UI, API, MCP tool schemas and docs |
| **Unit discipline** (currency, %, count, months, per-period vs per-unit) | Implicit. Two percent conventions. Currency is a global toggle | Every quantity carries a unit and period. Currency is part of the value or the model, not a display hack |
| **Structural operations** (add revenue stream, add hire, add loan, split a channel) | Impossible: the structure is code | Model-as-data graph (entities → drivers → line items → formulas) |
| **Typed command layer** (`setDriver`, `addLineItem`, `createScenario`…) with validation | None. `setCustomInputs(wholeObject)` in `page.tsx` | One command bus used by UI, chat, voice, REST and MCP alike, so AI edits are identical to human edits |
| **Preview / dry-run + confirm** | Live Edit Mode has a baseline-vs-live idea (good seed) | Every AI change set shows a diff and impact on KPIs before commit; batch changes are atomic |
| **Undo/redo, version history** | None (Reset only) | Event-sourced change log → undo, restore, "what did the bot change?" |
| **Audit & attribution** | None | Actor (user / Finio bot / external MCP client + model) on each change, plus the prompt or "reason" text |
| **Explainability** | `formulas.ts` prose that partly contradicts the engine | Calculation trace: for any cell, show formula, inputs and dependency tree. The AI's explanations must come from the trace, not from prose |
| **Server-side engine** | Engine is pure TS and isomorphic, which **is a plus**, but it runs only in the browser | Engine must run server-side for MCP/API; one shared package for client and server |
| **AuthZ for agents** | N/A | OAuth for MCP clients, scoped tokens (read-only vs edit), per-model permissions, rate limits |
| **Determinism & speed** | Good: a 60-month run is milliseconds | Keep. It enables agent loops such as goal-seek and scenario sweeps |
| **Guardrails** | Benchmarks and validation rules exist (healthtech-only) | Template-aware validation the agent must run after each change. The agent should say "this breaks X" rather than silently comply |

**Implications for the vision:**
- "Every change AI-driven" is only safe if the **command layer + schema + audit log + undo** exist first. MCP is then a thin adapter over the same commands.
- A web app can't capture a *system-wide* Option/Alt hotkey; it works only while the Finio tab is focused. On macOS, Option + letter types special characters, so push-to-talk should trigger on **press-and-hold of the bare modifier** with a short delay, should be ignored inside text inputs, and should be remappable for accessibility. A desktop wrapper would be needed for a global hotkey.

---

## 6. UX audit

### 6.1 Who the UI is actually designed for

One persona: the **Niramoy founder presenting a digital-health fundraising model to investors** (it matches the "meeting scenario" in `docs/CFO_PERSPECTIVE_REQUIREMENTS_v2.md` §7.1). Everything assumes that context: the default scenario "SaaS-First (AI-Powered EMR)", "patients/doctors", investor badges, the pitch deck, Niramoy pricing.

| V1 persona (from founder brief) | Job to be done | Served today? |
|---|---|---|
| Startup founder raising money (BD) | Credible plan, runway, cap table, investor-ready export | Partly, and only for digital-health B2C |
| Hospital/clinic sponsor (new build) | Feasibility: capex, loans, occupancy ramp, DSCR, payback/IRR | **No** |
| SME owner / CEO running the business | Budget, cash forecast, actuals vs plan, "can I afford this hire?" | **No** |
| CFO / accountant / consultant building for clients | Accurate 3 statements, tax, templates, multi-client workspaces, Excel export | **No** |
| Investor / lender / board reviewer | Read-only share, assumptions transparency, scenario toggle | **No** (no sharing) |
| BetterHealth internal | Model its own SaaS | Partly (Niramoy-era assumptions) |
| AI power user (own Claude via MCP) | Build or modify models conversationally | **No** |

### 6.2 Information architecture

- **13 flat tabs mixing three kinds of things:** (a) analysis (Dashboard, Breakdowns, Advanced, Sensitivity, Cohorts, MRR, Statements), (b) planning tools (Cap Table, Fundraising, Scenario Comparison), (c) static content (Pricing, Pitch Deck, Methodology, FAQ). There is no "Model / Assumptions" home and no "Reports" home.
- **Overlapping metric surfaces.** LTV/CAC, runway and burn appear on Dashboard, Investor bar, Advanced, Breakdowns → Unit Economics, Sensitivity and Fundraising, often with **different numbers** because each computes its own.
- **Recommended V1 IA** (for the UI/UX phase):
  - **Home** (model health + AI summary)
  - **Assumptions** (drivers by section, editable, with sources)
  - **Plan** (P&L / BS / CF, departments, headcount, revenue builds)
  - **Scenarios**
  - **Metrics** (template-aware KPI set)
  - **Funding** (cap table, rounds, debt)
  - **Reports/Share**
  - **Actuals** (later)
  - **Finio bot**, docked everywhere.

### 6.3 The input problem (122 fields, misreported as "61")

- **Four input surfaces for one model:**
  1. Live Edit (5 sliders)
  2. Full-Screen Editor (89 fields / 15 categories)
  3. legacy InputsSidebar (never opens)
  4. InputPanel (never rendered)

  Plus the TimePeriodSelector writes `projectionYears` into the model.
- **33 of the 122 fields are not editable anywhere** in the active UI (calculated, legacy or dead).
- **The structure forces irrelevant questions.** A B2B SaaS user must think about doctors and Facebook ads. A hospital can't express beds or loans at all.
- **It is all-or-nothing granularity.** No progressive disclosure such as "one revenue number" → "price × volume" → "full cohort build".
- **Benchmarks and validation are healthtech-BD-specific.** Shown to other industries, they would mislead.
- **What works (keep):** slider + numeric input + benchmark band + source note + inline validation + live impact panel. This pattern is good and should carry into V1 as the "assumption card".

### 6.4 First-run experience

There is none. The user lands on a filled-in healthtech scenario with 7 marketing badges, a scenario dropdown and three action buttons. There is no "what are you modelling?", no template picker, no guided setup, no sample-vs-mine distinction, and no explanation of what is editable. **Refreshing the page loses everything**, which is the single worst first-run failure.

### 6.5 Navigation & interaction details

- Live Edit Mode exists only on the Dashboard tab.
- "Apply & Exit" is the only commit path, with no named save.
- Periods are labelled "Month 7", or "Q1…Qn" across years with no year label.
- Status colours (red/green) carry the meaning with no text or icon fallback in many tables.
- Only 21 `aria-*` attributes across 73 components.
- `lang="en"` only.
- Marketing copy appears inside the app ("Investor-Ready", "90+ Parameters").
- The footer says "Tailored for Bangladesh Healthtech Startups".

---

## 7. Code-quality signals (rebuild vs. evolve)

### 7.1 Measured

| Check | Result |
|---|---|
| `npm run test:run` | **99 tests: 89 pass, 10 fail** (all in `lib/__tests__/calculations.test.ts`: patient acquisition, doctor acquisition, marketing/doctor costs, "Real Scenario" month 1/12). The tests encode an older engine (e.g. "acquire doctors evenly over 12 months", signups before launch). The suite and the engine have drifted apart, and nobody noticed because CI doesn't run tests. |
| Test scope | Engine + scenarios only. **0 tests** for currency, statements, cap table, MRR, advanced metrics, validation, export, or any component. No e2e. |
| `tsc --noEmit` | **Fails**: 2 errors (`initialDoctors` typed `number \| undefined` in test fixtures vs `number` in `ModelInputs`). CLAUDE.md says to "ignore if build passes". |
| `eslint` | **109 problems: 63 errors, 46 warnings.** 30× `no-explicit-any`, 17× React "Cannot create components during render", 3× "access variable before declared", setState-in-effect, impure call during render, 44× unused vars. |
| CI | Build + deploy only. No test/typecheck/lint gate. Image tag `latest` only. |

### 7.2 Structural

| Signal | Finding |
|---|---|
| **Engine–UI coupling** | The engine (`lib/calculations.ts`) is a pure function, which is good. But **business logic leaks into at least 10 components**: statements (magic ratios in TSX), cohorts (synthetic maths in TSX), sensitivity (own runner + LTV), fundraising (own runway), cap table section (own burn), Detailed Breakdown tabs (own CAC/LTV/ARPU), InvestorMetricsBar (own runway). |
| **Duplicated logic** | ARPU/LTV derived in **8+ places** (`calculations.ts`, `advanced-metrics.ts`, `mrr-movements.ts`, `SensitivityAnalysis.tsx`×2, `UnitEconomicsTab.tsx`×3, `UnitEconomicsCard.tsx`, `CohortAnalysis.tsx`). Validation rules are duplicated between `page.tsx` and `categoryConfig.ts`. Field metadata exists in **3 copies** (InputsSidebar, InputPanel, categoryConfig). FX rate constants in 4+ files (120 vs 122). |
| **Magic numbers** | Phase triggers ৳500K/৳2M; MRR 2.5%/1.5%/5%/3%/2%; statements 25/15/5/10/20/10/25/30%; ৳10 Cr equity; cohort 10%; gross margin 80% in advanced metrics. |
| **God component** | `app/page.tsx` (909 LOC) holds all state, 3 parallel engine runs, currency logic, the live-edit UI and a local `MetricCard`. |
| **State management** | `useState` only. There is no reducer/actions, so there is nothing for undo, audit or AI to hook into. |
| **Dead code** | `InputPanel.tsx` (1,183), `InputsSidebar.tsx` (1,457, unreachable), `CostBreakdownSection.tsx` (304), `lib/design-tokens.ts` (507), `CurrencyToggle.tsx` (185, used only by dead sidebar). About **3,600 LOC ≈ 12%**. |
| **Docs ↔ code drift** | CLAUDE.md references `lib/cohorts.ts` and `lib/sensitivity.ts` (they don't exist), says "61 inputs" and localStorage input persistence (both untrue), and says tests are "future" (they exist and fail). |
| **Stack** | Next 16.0.10, React 19.2, Tailwind 4, Recharts 3, Vitest 4, all current. **No reason to change the frontend stack.** It aligns with the company's Next/React usage (Niramoy Arch is React 19). |

### 7.3 Rebuild vs. evolve verdict

The parts that must change for V1 are the **core**: data model, engine, units/currency, accounting, state/commands, persistence. In an evolve path, every one of the 73 components would still be touched because they all consume the flat `ModelInputs`/`MonthlyResults` shapes. **Recommendation: a new core (engine + schema + command layer + backend) built test-first, with a new app shell.** Then *port* selected UI pieces. The current healthtech model becomes the **first template**, and its outputs (after the bug fixes in §4) serve as a regression fixture to prove the new engine reproduces it.

---

## 8. Strategy-docs audit (the research is valuable but needs a correctness pass)

| Finding | Evidence | Action |
|---|---|---|
| **Order-of-magnitude errors in market sizing.** `TAM_SAM_SOM_CORRECTED_CALCULATION.md` / `CRITICAL_CORRECTION_SUMMARY.md` convert $849.30M to "৳103,533 Crore". At 122 BDT/USD that is about **৳10,362 Cr** (1 Cr = 10M). SOM "60–100K users × ৳4,200 = ৳252–420 Cr" is really **৳25–42 Cr**. Both are 10x high. | `business-model/CRITICAL_CORRECTION_SUMMARY.md` §"Corrected TAM/SAM/SOM" | Re-verify every number that goes into investor material. Build unit-aware money formatting (lakh/crore) into Finio itself. |
| **Competitor set is stale.** `FINANCIAL_CALCULATOR_COMPETITIVE_ANALYSIS.md` (Dec 2025) benchmarks Finmark, Causal, LivePlan, Jirav and PlanGuru. Finmark (acquired by BILL) and Causal (acquired by LucaNet) are reportedly no longer independent self-serve products. Newer AI-native FP&A and planning tools are missing. | doc §"Competitive Feature Matrix" | Redo in the competitor workstream (separate report). |
| **Claims that overstate the product.** "Pitch deck auto-populates from model ✅ UNIQUE" (false), "Save scenarios ❌" (correct), "Three-Statement ✅" (a facade). | same doc vs §1 | Treat the internal feature matrix as aspirational. |
| **A lot of planning relative to shipping.** About 45 plan/review docs (~28K lines) against ~29K LOC. The roadmap has many phases started and few finished to a production bar. | `docs/`, `healthbuddy-calculator/docs/` | For V1, prefer fewer, decision-oriented docs: PRD, model spec, accounting spec, API/MCP spec. |
| **Valuable assets to carry forward:** BD salary/CAC/churn benchmarks with sources (`BANGLADESH_REALISTIC_DEFAULTS.md`, `DATA_SOURCES_REFERENCE.csv`), local case studies (Arogga, Chaldal, Pathao, ShopUp, telemedicine), BD health-sector geography data, the CFO "actor-based modelling" concept (CFO_PERSPECTIVE_REQUIREMENTS_v2 §2), the "meeting mode" use case (§7.1), YC metric definitions. | listed docs | Turn them into a sourced **benchmark library** in Finio (dated, with region and industry), not hard-coded defaults. |

---

## 9. CEO/CFO fit check: would a CEO or CFO adopt it today?

| Question a CEO/CFO asks | Answer today |
|---|---|
| "Can I model *my* business?" | Only if it is a BD digital-health B2C app. |
| "Do the statements tie out?" | No: the balance sheet is plugged and cash flow doesn't reconcile. |
| "Where are tax and VAT?" | Absent. |
| "Can I put in my loan and equipment?" | No debt, no capex, no depreciation. |
| "What happens if I hire 3 engineers in March?" | No date-based hiring. Headcount jumps on revenue triggers. |
| "Compare plan to actual last month?" | No actuals. |
| "Send to my board / bank?" | No share link, no PDF/Excel. CSV is incomplete. |
| "Will my numbers be there tomorrow?" | No: a refresh loses edits. |
| "Can my accountant and I both work on it?" | No accounts, no collaboration. |
| "Show me why EBITDA changed." | No calculation trace or version diff. |

**Verdict:** a CFO would use it as a *conversation aid*, not as a *model of record*. For Finio's positioning ("your business companion") V1 must reach **model-of-record** quality for at least the forecast use case.

---

## 10. Verdict: KEEP / REWRITE / DROP for V1

### 10.1 KEEP (carry forward, possibly refactored)

| Asset | Where | Why |
|---|---|---|
| Frontend stack (Next 16, React 19, Tailwind 4, Recharts 3, Vitest) | `package.json` | Modern, team-familiar, fine for V1. |
| **Live-impact editing pattern** (assumption card: slider + input + benchmark band + source + validation + KPI delta + sparkline) | `components/full-screen-editor/EnhancedInputSlider.tsx`, `ImpactPanel.tsx`, `ImpactMetricCard.tsx`, `ImpactMiniChart.tsx`, `useImpactCalculation.ts` (uses `useDeferredValue`) | The best UX idea in the repo. It is also the natural "preview before AI commits" surface. |
| Metric catalogue & explanations | `lib/formulas.ts`, `InfoTooltip.tsx` | Seed for the metric library. Formulas must be re-aligned to the new engine and generated from the trace. |
| Advanced/YC metric set (Rule of 40, Burn multiple, Magic number, NRR, Quick ratio, CAC payback) | `lib/advanced-metrics.ts` | Right KPI list for SaaS templates; reimplement on real inputs. |
| Scenario stress-test concept (worst/base/best via factors) | `lib/scenarios.ts:735-900`, `ScenarioGenerator.tsx` | Generalise to "scenario = override set" with factor presets. |
| BD benchmark research + sourcing | `docs/BANGLADESH_REALISTIC_DEFAULTS.md`, `DATA_SOURCES_REFERENCE.csv`, case studies | Differentiator: localized benchmark library. |
| The current healthtech model **as a template + regression fixture** | `lib/scenarios.ts`, `lib/calculations.ts` | Becomes the "Digital health marketplace" template and BetterHealth's own model, after fixing §4. |
| Chart components, UI kit primitives | `components/charts/*`, `components/ui/*` (Badge, Button, Card, EmptyState, Skeleton, Sparkline) | Port and restyle under the new design system. |
| Cap table UI shell (rounds input, ownership chart, history, dilution table) | `components/cap-table/*` | Good layouts. Replace the maths underneath. |
| Live baseline-vs-current concept | `app/page.tsx:117-127` | Becomes "draft vs committed" for human and AI changes. |
| Lakh/crore aware formatting idea | `lib/utils.ts`, `capTableCalculations.ts:formatBDT` | Formalise in a locale/number package (Bangla numerals optional). |
| Docker/standalone build | `Dockerfile`, `next.config.ts` | Keep; add CI gates and versioned tags. |

### 10.2 REWRITE (concept stays, implementation replaced)

| Area | Why rewrite |
|---|---|
| **Model engine** → generic, data-defined driver graph (entities, drivers, line items, formulas, time axis with calendar + fiscal year, units) | The current engine is a hard-coded 7-stream / 3-phase healthtech loop with defects (§4.1). |
| **Accounting core** → true integrated P&L / Balance Sheet / Cash Flow (ledger-style), tax/VAT/withholding, capex & depreciation, working capital (DSO/DPO/inventory), debt schedules, equity events | The current statements are a facade (§4.3). This is the core of "accountant-grade". |
| **Units & currency** → typed quantities, model base currency, FX tables by date, display conversion only at the edge | The current toggle corrupts data (§4.1 #1). |
| **Scenarios & versions** → override layers, named versions, diffs, branch/merge | Today they are presets only and cannot be saved. |
| **Validation & benchmarks** → serialisable rule engine, template- and region-aware, sourced and dated | Today's rules are closures, healthtech-specific and duplicated. |
| **Cap table & funding** → share-based (classes, price per share, option pool pre/post), SAFEs/convertibles, liquidation-preference waterfall, debt rounds; linked to the cash forecast | Today's maths is % only with a pro-rata waterfall, so it would mislead founders at exit. |
| **Sensitivity** → any driver(s), tornado, two-way tables, goal-seek; later Monte Carlo | Today: 5 fixed variables, one of them a no-op. |
| **Cohorts & MRR** → driven by the subscription module's real cohort/tier state | Today's are synthetic or constant-driven. |
| **Exports** → Excel with live formulas, PDF report, deck generated from model | CSV is incomplete; the deck is static. |
| **App shell & IA** | God component, 13 flat tabs, 4 input surfaces. |

### 10.3 BUILD NEW (doesn't exist at all)

Auth; orgs/workspaces/RBAC; Postgres persistence; **command layer** (typed operations: the single write path for UI, Finio chat, push-to-talk voice, REST API and **MCP server**); event log → undo/redo, audit, attribution (human vs bot vs external agent); calculation trace / explain; onboarding and template gallery; sharing/present mode/investor links; comments; billing (bKash/Nagad/SSLCommerz + Stripe); Bangla localization; actuals import (Excel/CSV first, Tally next); observability and CI gates.

### 10.4 DROP (don't port)

| Item | Where | Reason |
|---|---|---|
| Niramoy Plans & Pricing pages + pricing data | `components/plans-pricing/*`, `lib/pricing-data.ts` (~2.1K LOC) | BetterHealth product marketing, not a Finio feature. Move to the BetterHealth website if needed. |
| Static pitch-deck content | `components/pitch-deck/slides-data.ts` (+ renderer copy) | Replace with a deck **generated from the model** (keep the presentation-mode idea). |
| Static FAQ / Methodology pages | `FAQSection.tsx`, `MethodologySection.tsx` | Move to help centre; generate explanations from the model. |
| Synthetic cohort heatmap | `CohortAnalysis.tsx` | Fake data in an "accurate" product destroys trust. |
| Fake balance sheet / cash-flow ratios | `components/financial-statements/*` logic | Replaced by the accounting core. |
| Dead/duplicate input surfaces | `InputPanel.tsx`, `InputsSidebar.tsx`, `CurrencyToggle.tsx`, `CostBreakdownSection.tsx`, `lib/design-tokens.ts` | ~3.6K LOC of dead weight. |
| Revenue-triggered team phases, hard-named ad channels, fixed 3 tiers | `lib/types.ts`, `lib/calculations.ts` | Replaced by date-based headcount plans and user-defined channels and tiers. |
| `||` default pattern, global FX constants, `999` sentinels | engine-wide | They are the source of silent errors. |
| In-app marketing badges, "Create Next App" metadata | `app/page.tsx`, `app/layout.tsx` | Polish. |

---

## 11. What this means for Phase 2 / V1 planning (inputs to the next workstreams)

1. **Product thesis to validate.** Finio = an *AI-operable, accountant-grade business model of record* with localized (BD-first) templates and benchmarks. It is used three ways: **(a) validate a new venture** (startup, hospital, clinic), **(b) raise money** (founder ↔ investor/lender), **(c) run the business** (budget/forecast, later actuals). V1 should nail (a) and (b) with forecast-quality accounting. (c) can start with Excel/CSV actuals.
2. **The foundation must come before features.** Competitor parity (the founder's "whatever they have, we must have") is a sensible **floor**, but parity features sit *on top of* the model engine, accounting core and command layer. Building parity features on the current core would repeat the PoC's problem.
3. **AI-first means command-first.** Design the typed operation set and schema before any screen. The UI, Finio bot, voice and MCP are four clients of one API. Day-zero MCP is then cheap. Without that order it is unsafe.
4. **Templates are the product for "different users, different reasons".** V1 template candidates: SaaS/subscription, marketplace (generalising the current doctor/patient model), D2C/e-commerce, **hospital/clinic (new build)**, diagnostic centre/pharmacy, services/agency, plus BetterHealth's own model.
5. **Accuracy needs a test oracle.** Build a golden-file suite: hand-built Excel models (reviewed by an accountant) for each template, with Finio required to match to the taka. Add statement integrity checks (BS balances *without plugs*, CF ties to BS cash, retained earnings roll-forward) as invariants in CI.

### 11.1 Open questions for the founder (decisions needed before UI/UX)

| # | Question | Why it matters |
|---|---|---|
| 1 | Primary V1 persona: founder-fundraising, hospital/SME feasibility, or CFO running the business? (Pick one primary, one secondary.) | Drives IA, onboarding, template order. |
| 2 | Is **actuals vs plan** in V1, or V1.1? Which source first: Excel/CSV, Tally, bank statements? | Big scope driver; Tally is the BD reality. |
| 3 | How deep does hospital modelling go in V1 (capex, construction period, loans/DSCR, IRR/NPV, occupancy ramp)? | It defines the accounting-core scope (debt, capex, depreciation are mandatory for it). |
| 4 | Bangla UI at launch or fast-follow? Bangla numerals? | Localization architecture from day one either way. |
| 5 | AI cost model: Finio-paid tokens in plans, bring-your-own key, or both? Which model provider(s) for the in-house bot? | Pricing and margin; MCP users bring their own AI anyway. |
| 6 | Data sensitivity stance: where is data hosted, encryption, and do we let AI providers see model data? | Trust for CFOs, banks and hospitals. |
| 7 | Pricing and billing rails (bKash/Nagad/SSLCommerz vs Stripe) and BD VAT on SaaS invoices. | Needed for "market-ready". |
| 8 | Brand: Finio as a BetterHealth product or a standalone brand/domain? | Affects the marketing site, legal and positioning outside healthcare. |
| 9 | Desktop app for a *global* push-to-talk hotkey, or in-tab only for V1? | Browser limits (§5). |
| 10 | Will the existing healthtech model be kept as BetterHealth's live plan (needs §4 fixes now) or frozen? | Short-term internal use vs rebuild timeline. |

---

### Appendix A — Evidence index (file:line)

- Flat input model, 122 fields: `healthbuddy-calculator/lib/types.ts:12-193`
- Engine loop & defects: `lib/calculations.ts:43` (CAC per signup), `:117-123` (`||` tier fallbacks), `:138-139` + `:282` (payout double count), `:153-159` (B2B calendar ramp), `:173-180` (revenue-triggered phases), `:277-280` (maintenance = 0), `:460-489` (LTV/CAC/runway definitions)
- Currency conflict: `app/page.tsx:73-192`; `components/full-screen-editor/FullScreenInputEditor.tsx:93-107`; `lib/currency.ts:34-122` (missing `doctorMarketingGrowth`, `diagnosticCommission`); `lib/utils.ts` (`formatUSD` does not convert)
- No input persistence: `app/page.tsx:57-97` (only currency is stored)
- Statements facade: `components/financial-statements/IncomeStatement.tsx:26-36`, `BalanceSheet.tsx:31-72`, `CashFlowStatement.tsx:35-90`
- Sensitivity no-op variable: `components/SensitivityAnalysis.tsx:39` (`marketingBudgetM1`)
- Synthetic cohorts: `components/CohortAnalysis.tsx:42-53`
- Static pitch deck: `app/page.tsx:768` (`<PitchDeckSection />` with no props), `components/pitch-deck/slides-data.ts:28-45`
- Dead code: `app/page.tsx:27` (InputPanel import), `:828-838` (InputsSidebar never opened)
- Tests/lint/tsc output: run on 2026-10-20 in `healthbuddy-calculator/` (Vitest 99 tests / 10 failed; tsc 2 errors; ESLint 63 errors / 46 warnings)
- CI without gates: `business-model/.gitlab-ci.yml`
- Docs errors: `business-model/CRITICAL_CORRECTION_SUMMARY.md`, `TAM_SAM_SOM_CORRECTED_CALCULATION.md`; overstated matrix: `healthbuddy-calculator/docs/FINANCIAL_CALCULATOR_COMPETITIVE_ANALYSIS.md`

### Appendix B — Engine probe results (5 presets, 60 months, BDT)

| Preset | Total costs 5y | USD-mode costs ×120 | Δ | LTV/CAC | Cash needed | First profitable month | Runway (days) |
|---|---:|---:|---:|---:|---:|---:|---:|
| SaaS-First | ৳30.13 Cr | ৳409.28 Cr | +1,258% | 1.34 | ৳18.60 Cr | none | −1,589 |
| Telemedicine-First | ৳37.92 Cr | ৳1,120.53 Cr | +2,855% | 0.77 | ৳30.53 Cr | none | −694 |
| Community-First | ৳22.63 Cr | ৳165.99 Cr | +634% | 1.84 | ৳14.85 Cr | none | −2,866 |
| B2B-First | ৳25.78 Cr | ৳375.82 Cr | +1,358% | 1.68 | ৳16.99 Cr | none | −1,104 |
| Bootstrap | ৳13.08 Cr | ৳138.45 Cr | +959% | 0.48 | ৳10.40 Cr | none | −1,276 |

Additional probes (Telemedicine-First, 36 months): month-24 net tele revenue ৳91,408 vs doctor payouts deducted ৳324,085; premiumRate=0 → premium users = 100% of base; adDisplayRate=0 → ad revenue ৳40,701/mo; marketingBudgetM1 +50% → no change; engine CAC ৳5,210 vs input ৳300; maintenance cost > 0 in any month: false.
