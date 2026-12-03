# 03 — CEO / CFO / Hospital-Promoter Fit Study for Finio V1

**Workstream:** V1 discovery, research track 03 (persona fit, segment ranking, core object model)
**Date:** 2026-10-20
**Product:** Finio, "your business companion". It replaces the BetterHealth (formerly Niramoy, formerly HealthBuddy) revenue calculator PoC.
**Lenses used:** product manager, business accountant / modeler, and three role-plays: startup CEO, FP&A CFO, hospital promoter/CFO
**Scope rule:** read-only. No product code was changed. One scratch probe test was run against the engine and then deleted.

---

## 0. TL;DR (read this if nothing else)

1. **Nobody can buy the PoC as it stands.** It is a well-presented, single-company, single-vertical demo. Every input belongs to one healthtech business model (patients, doctors, telemedicine, ads, e-commerce, B2B wellness, diagnostics). There is no backend, no login, and no save: edited inputs are lost on refresh, and only the currency preference is stored. It cannot model any other business.
2. **Its numbers would not survive a finance review.** I ran the engine on all 5 built-in scenarios:
   - None breaks even within 36 months.
   - Every scenario has LTV/CAC below 2x (0.54x to 1.71x).
   - "Runway" comes out negative (-648 to -910 days).
   - The P&L shows EBITDA *below* net profit in every scenario, which cannot happen.
   - The Balance Sheet balances only because retained earnings is a plug.
   - The Cash Flow Statement adds a hard-coded ৳10 Cr equity injection that the engine never received (engine `initialCash = 0`).
   - Doctor payouts are subtracted from revenue that was already booked net of them.
   - Maintenance cost is always 0 because of a logic bug.
   - 10 of 99 unit tests fail.

   Section 3 has the details. **Reuse the PoC as UX and content inspiration only. The engine must be rebuilt.**
3. **Fit by persona today (approximate share of each persona's must-have deliverables the PoC produces credibly):**
   - Startup CEO raising Seed/Series A: **~15% credible, ~40% "looks like it"**
   - CFO of a 50–300 person company: **~3%**
   - Promoter/CFO of a 250-bed hospital project: **~0–2%** (wrong model type entirely)
4. **"Copy whatever competitors have" needs a qualifier.** These three personas buy from three different competitor sets:
   - Startup planning: Causal (now Lucanet), Runway, LivePlan, ProjectionHub, Foresight templates.
   - SMB/mid-market FP&A: Fathom, Jirav, Cube, Datarails, Pigment, Abacum, Mosaic.
   - Project finance: Excel plus consultants. There is effectively no SaaS here.

   Copying all three sets means building Anaplan. **Pick the competitor set of the beachhead and match it. Copy the other sets only where the core object model needs to support them later.**
5. **Recommended V1 beachhead:** *the Bangladesh "model builder"*. That is startup founders **plus the advisors who build models for them**: chartered-accountant firms, freelance modelers, accelerators. Ship one generic, accountant-grade driver engine and a **template library**. The flagship templates should be (a) SaaS/marketplace startup and (b) **healthcare facility feasibility** (clinic, diagnostic centre, hospital). BetterHealth has a real right to win in (b), and it is where the hospital persona's pain and willingness to pay are highest. V1 needs actuals-lite: Excel/CSV import plus budget vs actual (BvA). Full FP&A (Tally connector, consolidation, approvals) moves to V1.x/V2.
6. **The core object model** has to be general from day zero (Section 9):
   - Workspace › Entity › Model › Version › Scenario › Module › Driver / Line item (with dimensions) › Period series › Account mapping › Actuals.
   - Specialised sub-ledgers: Headcount, Fixed assets, Debt, Equity/cap table, Tax, Subscriptions/cohorts.
   - Outputs: Metrics, Reports, Decks.
   - A single **Command/Change-set API** is the only way state changes. UI, chat, voice, REST and MCP all go through it. That is how "every change is AI-driven" stays auditable and reversible.
7. **The calculation core must be double-entry.** Statements are *derived* from generated journal entries, so the Balance Sheet balances by construction and never by a plug. This is the single biggest step from "calculator" to "accountant-grade".

---

## 1. Method and evidence

| Source | What I took from it |
|---|---|
| `healthbuddy-calculator/lib/calculations.ts` (514 lines) | Full engine logic, read line by line |
| `healthbuddy-calculator/lib/types.ts` | `ModelInputs` (~110 fields incl. calculated), `MonthlyResults` |
| `components/financial-statements/*` | How P&L, BS and CF are produced |
| `lib/capTableCalculations.ts`, `components/cap-table/*`, `components/fundraising/*` | Cap table, dilution, waterfall, runway logic |
| `lib/validation.ts`, `lib/scenarios.ts`, `lib/export.ts`, `app/page.tsx` | Rules, 5 scenarios plus worst/best, CSV export, tabs, persistence |
| `components/pitch-deck/slides-data.ts` | Deck content (static Niramoy text) |
| `docs/CFO_PERSPECTIVE_REQUIREMENTS_v2.md` (1,842 lines) | Original "CFO" requirements. In practice a healthtech-founder spec. |
| `healthbuddy-calculator/docs/FINANCIAL_CALCULATOR_COMPETITIVE_ANALYSIS.md` | Earlier feature matrix vs Finmark/Causal/LivePlan/Jirav/PlanGuru |
| `healthbuddy-calculator/docs/COMPREHENSIVE_ROADMAP.md` | Phases 5–12 vision ("financial operating system") |
| `healthbuddy-calculator/CLAUDE.md`, `docs/README.md`, `docs/CRITICAL_CHANGES_NEEDED.md`, git log | History, intent, claimed vs actual behaviour |
| `npx vitest run` | **10 failed / 89 passed (99 tests)** |
| Scratch probe (vitest, deleted after run) | Engine outputs for all 5 scenarios, quoted in §3 |
| Web checks (Oct 2026) | Causal→Lucanet (Oct 2024); Pigment ships an MCP server for Claude; Fathom/Jirav/LivePlan price points; BD debt-equity norms; BD CIT rates; BD hospital capex anchors |

---

## 2. Where the product is (product-manager lens)

### 2.1 Inventory: what exists

| Surface (tab) | What it does | Real or facade? |
|---|---|---|
| Dashboard plus Live Edit Mode / Full-screen editor | 8 quick sliders, 61-field editor, impact panel | **Real UX, best asset**. The impact preview pattern is worth keeping. |
| Breakdowns | Revenue/cost/customer/unit-economics tabs, monthly tables | Real, but shows only the hard-wired model |
| Financial Statements | P&L, BS, CF by year | **Facade**: percentages and plugs (§3) |
| Cap Table | Rounds, dilution, ESOP, ownership history, exit waterfall | Partial: % math only, no share counts, no SAFEs/notes, no liquidation preferences |
| Fundraising | Runway, milestone triggers, timeline | Partial: depends on broken runway/cash |
| Comparison / Scenario generator | 5 scenarios plus worst/best stress factors | Real mechanism, healthtech-only content |
| Sensitivity, Cohorts, MRR waterfall, Advanced (YC metrics) | Charts and metrics | Real but simplified. Expansion/contraction are fixed constants (2.5% / 1.5%). |
| Pitch Deck | ~23 slides, presentation mode | **Static Niramoy content**, not bound to model outputs |
| Pricing / FAQ / Methodology | BetterHealth's own pricing pages and docs | Company-specific. Not a product feature for Finio. |
| Export | CSV of monthly rows | Real, minimal. No Excel or PDF. |
| Currency | BDT/USD display toggle | Real. Display-only, with a fixed rate. |

### 2.2 Structural constraints that block "market-ready"

| Constraint | Consequence |
|---|---|
| Client-only, no backend, no auth | No accounts, sharing, collaboration, billing, audit trail, AI agent or MCP |
| No persistence of model edits (`customInputs` is `useState` only) | Users lose work on refresh. CLAUDE.md claims otherwise. |
| Fixed schema (`ModelInputs` with named healthtech fields) | Cannot model a hospital, a restaurant, a SaaS without doctors, or a distributor |
| Single entity, single currency of record, month index (not calendar) | No fiscal year (BD = July–June), no dates, no multi-entity, no FX |
| Formulas in TypeScript code | Users cannot add a line item, a driver or a custom KPI. AI can only twiddle 61 knobs. |
| Statements computed in React components with hard-coded % | Two sources of truth, and the statements are not integrated |
| No actuals object | Cannot do BvA, rolling forecast or investor updates |

### 2.3 PM verdict

The PoC proved three things:
- **Demand for an opinionated, local, visual model works in a meeting.** The live-edit and impact preview is the strongest UX idea.
- **BD benchmark content is a differentiator.** That covers salary bands, CAC and case studies (Arogga, Chaldal, Pathao, ShopUp).
- **Founders want deck plus model plus cap table in one place.**

It did **not** prove accuracy, generality, retention or willingness to pay. Phase 2 / V1 is a **new product** that inherits UX patterns and content. The healthtech model becomes the first **template**. It is not the product.

---

## 3. Accuracy audit (business-accountant lens)

### 3.1 Probe results (engine run on the 5 shipped scenarios, 36 months)

| Scenario | Y1 revenue | P&L "EBITDA" shown | P&L "Net profit" shown | EBITDA < Net? | Tele net revenue (36m) | Doctor payouts also expensed (36m) | Maintenance (36m) | LTV/CAC | Blended CAC vs input CAC | Break-even month | "Runway" (days) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| SaaS-First | ৳0.63M | -৳27.47M | -৳27.31M | **yes** | ৳0.86M | **৳3.42M** | **0** | 1.19 | ৳5,930 vs ৳450 | never | **-910** |
| Telemedicine-First | ৳0.72M | -৳24.06M | -৳23.88M | **yes** | ৳2.49M | **৳8.84M** | **0** | 0.66 | ৳5,210 vs ৳300 | never | **-648** |
| Community-First | ৳0.16M | -৳21.99M | -৳21.95M | **yes** | ৳0.97M | **৳3.43M** | **0** | 0.65 | ৳5,088 vs ৳200 | never | **-778** |
| B2B-First | ৳0.34M | -৳20.63M | -৳20.54M | **yes** | ৳1.10M | **৳3.88M** | **0** | 1.71 | ৳6,591 vs ৳400 | never | **-813** |
| Bootstrap | ৳0.30M | -৳15.89M | -৳15.81M | **yes** | ৳0.40M | **৳1.62M** | **0** | 0.54 | ৳6,041 vs ৳280 | never | **-898** |

These results contradict the CFO-v2 doc and the pitch deck. Those promise break-even in 10–24 months and LTV/CAC of 4–6x.

### 3.2 Defect register

| # | Defect | Where | Severity | Accountant's comment |
|---|---|---|---|---|
| A1 | Telemedicine revenue is booked **net** (commission only), but `doctorPayouts` (gross × (1−commission)) is **also** added to `totalCosts` | `calculations.ts` L137–139, L282 | Critical | Double-counted cost. Choose principal (gross revenue plus COGS) or agent (net revenue, no payout cost) per IFRS 15. Never both. |
| A2 | Balance Sheet: `retainedEarnings = assets − liabilities − shareCapital` | `BalanceSheet.tsx` | Critical | Retained earnings is a plug, so the "balance check" is a tautology. AR 15% of revenue, AP 20% of costs, PPE = 10% of all costs, intangibles 30% of dev cost: all invented and not flowing through cash. |
| A3 | Share capital hard-coded ৳10 Cr. CF adds ৳10 Cr equity in Y1, but the engine uses `initialCash = 0` | `BalanceSheet.tsx`, `CashFlowStatement.tsx`, `scenarios.ts` L182 | Critical | Statements disagree with the engine and with each other. CF ending cash cannot tie to BS cash. |
| A4 | P&L: COGS = 25% of revenue (hard-coded), then EBITDA = gross profit − **total costs** (which already contain payouts, payment fees and SMS). Net profit = revenue − costs. | `IncomeStatement.tsx` | Critical | EBITDA comes out below net profit with no D&A, interest or tax. That is impossible. No tax line at all. |
| A5 | CF depreciation = 5% of costs, capex = 10% of costs, ΔAR/ΔAP = fixed % | `CashFlowStatement.tsx` | High | Non-cash items are invented and inconsistent with BS PPE (10% of costs cumulative, never depreciated). |
| A6 | `maintenanceCosts = month > devTimeline ? developmentCosts * rate : 0`, but `developmentCosts` is 0 when `month > devTimeline` | `calculations.ts` L277–280 | Medium | Maintenance is always 0. |
| A7 | Blended CAC = total marketing ÷ **ending customer stock** (net of churn), not ÷ new customers acquired | `calculations.ts` L472–474 | High | Overstates CAC 10–20x (table above). Every LTV/CAC alert is therefore wrong. |
| A8 | LTV = ARPU × 1/churn using `inputs.saasARPU`, not gross-margin-adjusted and not tier-blended | L460–469 | High | Investors expect LTV on gross margin. ARPU here also ignores the tier mix the engine actually uses. |
| A9 | `runway = cumulativeCash / lastMonthBurn × 30` in **days**, using the last month only | L488–489 | High | Negative when cash is already negative. It should be months of cash at average forward burn, with a "cash-out date". |
| A10 | `profitableMonth = first month cumulativeCash > 0`. With any positive opening cash it returns month 1. | L485 | Medium | Mislabelled metric. Cumulative cash > 0 is not profitability. |
| A11 | Team phase switches on previous-month revenue with no hysteresis | L173–180 | Medium | A dip in revenue fires the whole team for free, and a spike hires instantly. No severance, notice period or hiring lag. |
| A12 | Paid signups = budget ÷ CAC, then × conversion. The input "CAC" is really cost per signup. | L43, L50 | Medium | Definitions are ambiguous. CAC per paying customer = CAC/conversion. |
| A13 | Free/basic/premium split is applied to **paying** patients | L117–123 | Medium | A "freemium paying patient" is a contradiction. Users and customers must be separate populations. |
| A14 | B2B contracts ramp `contracts/12 × month` from month 1, ignoring launch month. Flat after Y1. | L153–159 | Medium | Revenue before the product exists. No growth after year 1. |
| A15 | `totalConsultations` output uses demand, but revenue uses min(demand, supply) | L131–135 vs L350 | Low | The reported KPI and the revenue driver disagree. |
| A16 | Cap table is % only (no share counts, price per share, option pool shuffle, SAFEs/notes). ESOP top-up dilutes the new investor (post-money pool). Waterfall is pure pro-rata. | `capTableCalculations.ts` | High (for raise) | Seed/Series A terms hinge on pre-money pool, SAFE conversion and 1x non-participating preference. Pro-rata exit payout is wrong whenever exit < preference stack. |
| A17 | No taxes (CIT, minimum tax, VAT, AIT/TDS, WPPF), no salary increments, festival bonuses, PF, gratuity, inflation, FX path | everywhere | High (BD) | A BD lender or CA flags this on page one (§12). |
| A18 | Month index rather than calendar/fiscal dates | engine | High | BD FY runs July–June. Board packs, budgets and tax are fiscal-year based. |
| A19 | 10/99 unit tests failing | `lib/__tests__/calculations.test.ts` | Medium | Tests and engine drifted apart. No golden-file (reference workbook) tests exist. |
| A20 | Pitch deck figures are static strings ("Break-even Year 5", "Raising ৳10 Crore") not bound to the model | `slides-data.ts` | High (trust) | The deck contradicts the model's own output. An investor who checks both loses trust. |

### 3.3 Accuracy requirements for V1 (non-negotiable invariants)

| Invariant | How the engine guarantees it |
|---|---|
| Assets = Liabilities + Equity every period, **no plug** | Statements are derived from generated double-entry journals. Cash is the result, never the balancing item. |
| CF ending cash = BS cash | Indirect-method CF derived from BS deltas plus P&L non-cash items |
| Net income flows to retained earnings | Closing-entry rule per fiscal year |
| Revenue recognition explicit (gross vs net, deferred revenue for annual prepaid) | Each revenue line declares a recognition policy |
| Every KPI has one definition, documented, unit-tested | Metric registry with formula, units, benchmark band, source |
| Model passes a **check sheet** (integrity flags shown in UI and returned via MCP) | Built-in checks: BS balances, no unflagged negative cash, debt ≥ 0, headcount ≥ 0, dates in horizon, circularity resolved |
| Reproducibility | Each version is immutable once locked. Recompute from the same inputs gives a byte-identical output hash. |
| Reference tests | Golden models (SaaS, hospital, retail) cross-checked against an independently built Excel workbook to ±0.01% |

---

## 4. Persona 1: Startup CEO preparing a Seed / Series A raise

**Role-play:** "I'm Rafi, founder-CEO of a 14-person B2B SaaS / marketplace in Dhaka. We have ৳1.2M MRR. I'm raising $1.5M seed from a mix of a Singapore VC, two local angels and maybe Startup Bangladesh Ltd. We'll probably flip to a Singapore HoldCo. My co-founder is the CTO. I have no CFO, just a part-time accountant who runs Tally."

### 4.1 Jobs-to-be-done

| JTBD | Frequency | Pain today |
|---|---|---|
| Build a defensible 3–5 year plan that ties to the raise amount and use of funds | Per raise (every 12–24 months), intense for 2–3 months | Templates are US-centric. Freelance modelers are slow and black-box. |
| Answer investor diligence questions live ("what if churn is 4%?", "what if CAC doubles?") | Daily during raise | Excel breaks; founder can't explain formulas |
| Show runway and milestones the money buys | Per raise plus monthly | Runway maths done by hand |
| Model the round: pre/post money, option pool, SAFE/convertible conversion, pro-forma cap table, dilution | Per raise | Lawyers and VCs send spreadsheets; founders don't understand the option-pool shuffle |
| Produce the financial slides of the deck | Per raise | Copy-paste from Excel and charts go stale |
| Send monthly/quarterly investor updates (KPIs, BvA, cash) after the raise | Monthly | Manual. This is the retention hook after the raise. |
| Decide hiring pace and pricing | Monthly | Gut feel |

### 4.2 Deliverables they must produce

| Deliverable | What "good" looks like to a VC analyst |
|---|---|
| Investor financial model (Excel) | Monthly for 24–36 months, then annual to year 5. Integrated 3 statements. Separate assumptions tab. Live formulas, no hard-codes. Base/downside/upside. |
| KPI and unit-economics pack | CAC (blended and paid), payback, GM-adjusted LTV, cohort retention, NRR/GRR, burn multiple, MRR bridge |
| Use of funds and runway | Raise amount, months of runway, milestones reached by cash-out, next-round metrics |
| Pro-forma cap table | Fully diluted shares, price per share, pool shuffle, SAFE/notes converted, waterfall at exit values with 1x non-participating prefs |
| Valuation support | Comparable multiples, VC method; DCF rarely at seed |
| Deck financial slides | Revenue/burn/cash charts, KPI table, ask slide, all bound to the model |
| Data room | Model, historicals (last 12–24 months actuals), cap table, monthly MIS |
| Post-raise investor update | Monthly KPI vs plan, highlights, asks |

### 4.3 PoC today vs required

| Need | PoC today | Gap |
|---|---|---|
| Model *my* business | Healthtech template only | **Deal-breaker.** Needs a driver/line-item builder plus templates (SaaS, marketplace, e-commerce, fintech, services). |
| Integrated 3 statements | Facade (§3) | **Deal-breaker** once an analyst opens it |
| Scenarios and sensitivity | Mechanism exists | Must work on user-defined drivers. Needs tornado and goal-seek. |
| Cap table | % only | Share-based ledger, SAFEs/notes, pool shuffle, liquidation prefs, pro-forma round modelling |
| Excel export with live formulas | CSV values only | **Deal-breaker for VCs.** Analysts re-cut the model themselves. |
| Deck bound to model | Static text | Must bind charts and numbers to snapshots |
| Save, share link, version | None | **Deal-breaker** |
| Actuals and BvA | None | Needed for credibility (historicals) and retention (updates) |
| USD presentation with FX path | Static display toggle | Model in BDT with USD reporting currency and FX assumption per period. Required for foreign VCs. |
| HoldCo + OpCo (flip) | Single entity | V1.x: two entities plus simple consolidation and intercompany service fee |
| AI help ("build my model from my deck", "why is runway shorter?") | None | Core differentiator (§13) |

### 4.4 Deal-breakers (ranked)

1. Cannot represent their business model (hard-wired schema).
2. Numbers don't reconcile when a VC analyst checks the BS/CF.
3. No Excel export with formulas, which VCs expect.
4. Work not saved or shareable. No read-only investor link.
5. Data confidentiality: unclear where data lives, who sees it, whether AI providers train on it.

### 4.5 What makes them pay, and how much

| Trigger | Value | Willingness to pay (BD founder) |
|---|---|---|
| Raise in the next 90 days | Saves ৳1–5 lakh of consultant/freelancer fees and weeks of time | **৳2,000–6,000/month** self-serve (≈ $16–50). Founders accept a **৳15,000–40,000 one-off "Raise Pack"** (3 months plus expert review) more readily than a subscription. |
| Ongoing investor updates and BvA | Saves 1–2 days a month | ৳1,500–3,000/month retention tier |
| Expert review (CA/advisor marketplace) | Credibility stamp | ৳10,000–50,000 per review, revenue-shared with the advisor |

**Seasonality warning:** founder demand spikes around raises and churns afterwards. That is why actuals-lite and investor updates must be in V1: they are the retention mechanism.

**Payment friction is a BD advantage.** Many BD founders struggle to pay USD SaaS (card limits, dual-currency cards). Billing in BDT via bKash, Nagad, SSLCommerz or bank transfer is a real moat against Causal, Runway and LivePlan. B2B buyers will also ask for a VAT invoice (Mushak 6.3). Verify the issuance requirements with a VAT advisor.

### 4.6 What they use instead

| Alternative | Typical cost | Why they'd switch |
|---|---|---|
| Google Sheets / Excel templates (Foresight-style SaaS models, accelerator templates) | Free–$300 | Templates break, aren't local, and have no BD tax or salary data |
| Freelance financial modeler (Upwork/Fiverr/local) | $300–2,000 per model; ৳50k–2 lakh local | Black box, slow, can't iterate live in investor meetings |
| Local consultancies (e.g. LightCastle-type advisory) and CA firms | ৳2–10 lakh | Expensive and slow |
| Causal (Lucanet since Oct 2024), Runway, LivePlan (~$20/mo entry), ProjectionHub, Finmark (status under BILL: verify) | $20–$500+/mo, USD card | Rarely used in BD: USD price, US tax/payroll assumptions, no BDT/fiscal-year/VAT |
| Carta / Pulley / Cake for cap tables | $0–$3,000+/yr | Overkill or unavailable for BD entities; no link to the operating model |
| ChatGPT/Claude plus spreadsheet | ~$20/mo | Fast but unverifiable. Our angle: "AI that edits a model that is guaranteed to balance". |

### 4.7 Fit verdict

**Today:** ~15% credible, ~40% visually present. **With V1 as recommended:** strong fit. This is the persona closest to the PoC and to the founder's own experience.

---

## 5. Persona 2: CFO of a 50–300 person company running monthly FP&A

**Role-play:** "I'm Nasrin, CFO of a 180-person Dhaka group: a software services company, a small distribution subsidiary and a newly opened diagnostic centre. Tally Prime in two entities, Odoo in one. FY is July–June. I report monthly to the MD and quarterly to the board, and I have a term loan with covenants. My budget lives in a 40-tab Excel file that only I understand."

### 5.1 Jobs-to-be-done

| JTBD | Cadence | Pain today |
|---|---|---|
| Annual budget (FY Jul–Jun): revenue, headcount, opex by department, capex, financing | Yearly (Mar–Jun), 6–10 weeks | Collecting department inputs by email, version chaos |
| Monthly close → MIS pack → **budget vs actual** with variance commentary | Monthly, days 5–15 | Exporting Tally trial balances, re-mapping, pasting into Excel |
| **Rolling forecast** (3+9, 6+6) | Monthly/quarterly | Rebuilding formulas every time |
| **13-week cash forecast**, LC/import payments, payroll, VAT/AIT payment dates | Weekly | Treasury in a separate sheet |
| Headcount plan and payroll cost (increments, 2 festival bonuses, PF, gratuity) | Monthly | HR and finance data disconnected |
| **Covenant tests** (DSCR, debt/equity, current ratio, ICR) and bank reporting | Quarterly | Manual. Breach found late. |
| Board pack (P&L, BS, CF, KPIs, commentary, forecast) | Monthly/quarterly | 2–3 days of formatting |
| Multi-entity **consolidation** with intercompany eliminations | Monthly/quarterly | Manual eliminations, errors |
| Scenario/what-if for MD ("if USD/BDT goes to 135", "if we open branch 3") | Ad hoc | Slow |
| Tax planning: CIT provision, minimum tax on turnover, advance tax, VAT position, WPPF | Quarterly/yearly | Separate workbooks |

### 5.2 Deliverables

Monthly MIS pack; BvA and forecast-vs-actual variance report by account, department and entity; rolling forecast; 13-week cash forecast; annual budget book; consolidated statements; covenant compliance certificate; board deck; departmental budget-owner reports; headcount report; capex tracker.

### 5.3 PoC today vs required

| Need | PoC today | Gap |
|---|---|---|
| Chart of accounts, account mapping | None | **Deal-breaker** |
| Actuals import (Tally/Odoo/Excel trial balance, GL) | None | **Deal-breaker.** Tally Prime is the BD default, so a Tally import (XML/ODBC export or Excel TB template) is a top must-have in BD and absent from every global competitor. |
| Dimensions (department, cost centre, branch, product, entity) | None | **Deal-breaker** |
| Versions (Budget FY27 locked, Forecast 3+9, Actuals) and BvA | None | **Deal-breaker** |
| Fiscal calendar Jul–Jun, dates | Month index | **Deal-breaker** |
| Multi-entity consolidation, intercompany, FX translation | None | Deal-breaker for groups (very common in BD) |
| Roles/permissions, budget-owner input, approval workflow, audit trail | None | Deal-breaker for 50+ person orgs |
| Debt schedule and covenants | None | High |
| 13-week cash forecast | None | High |
| Board pack export (PDF/PPT/Excel) | CSV | High |
| Security (SSO, data residency answer, encryption, backup, access logs) | None | Procurement gate |

### 5.4 Deal-breakers (ranked)

1. No actuals ingestion from their accounting system (Tally/Odoo/Excel).
2. No CoA mapping or dimensions, so the tool doesn't speak their ledger.
3. No versions/BvA or rolling forecast.
4. No permissions, audit trail or approvals. An auditor or MD asks "who changed this?"
5. Cannot round-trip with Excel. CFOs will not abandon Excel; they need import/export and probably an Excel add-in later.
6. Data-security posture is unclear (where hosted, who at Celloscope can see data, whether the AI vendor sees ledgers).

### 5.5 What makes them pay, and how much

| Value | WTP (BD mid-market) | Global reference |
|---|---|---|
| MIS pack in hours instead of days, BvA automated, consolidation | **৳15,000–60,000/month** per company (≈ $125–500), or ৳2–6 lakh/year | Fathom ~$53/mo per company entry (reporting); Jirav ~$10k–15k/yr plus implementation; Cube/Datarails/Pigment/Abacum mid-five to six figures USD/yr |
| Implementation/onboarding (CoA mapping, templates) | ৳50,000–3 lakh one-time | Common in FP&A |
| Covenant monitoring for bank reporting | Bundled; strong upsell | — |

### 5.6 What they use instead

Excel (dominant), Tally/Odoo built-in reports, Power BI on top of Excel, occasionally SAP B1/Oracle reports. In larger groups: consultants for budgeting models. Global FP&A SaaS adoption in BD mid-market is low because of USD price, implementation cost and no Tally connectors.

### 5.7 Fit verdict

**Today ~3%.** The CFO persona needs actuals, mapping, dimensions, versions, permissions and consolidation, which together are an FP&A product. **Do not make this persona the V1 beachhead**, but **design the object model for it now** (accounts, dimensions, versions, actuals) so V1.x can grow into it without a rewrite. V1 should ship the *lite* path: Excel/CSV trial-balance import, account mapping, BvA report and rolling forecast for one entity. That serves post-raise founders and small CFOs alike.

---

## 6. Persona 3: Promoter/CFO of a group building a 250-bed private hospital in Dhaka

**Role-play:** "I'm the group CFO for a family business group sponsoring a 250-bed multidisciplinary hospital in Dhaka (Purbachal/Bashundhara side). Land is owned. Construction takes ~30 months, followed by phased commissioning. We need a term loan from a consortium of local banks plus an NBFI, and equity from sponsors and two outside investors. The bank wants a feasibility study with 10-year projections, DSCR, IRR and sensitivities. Last time we paid a consultancy and it took 4 months."

### 6.1 Jobs-to-be-done

| JTBD | Notes |
|---|---|
| Size the project: land, civil, MEP, medical equipment (CT, MRI, cath lab, OT, ICU), HIS/IT, furniture, pre-operative expenses, contingency, **interest during construction (IDC)**, initial working capital | Capex by asset class with a disbursement S-curve |
| Design financing: debt/equity split, tranches, drawdown, grace/moratorium, tenor, repayment profile, rate | BD norms reference 70:30 general cap, 50:50 when the lender is a local bank (Chambers 2025; verify per bank policy). Sponsors also look at IFC/FMO-type lenders (e.g. IFC's loan to Labaid's 100-bed Uttara hospital). |
| Build an operating model from **hospital drivers** | Beds by category (general ward, cabin, ICU/CCU/NICU/HDU), occupancy ramp, ALOS, ARPOB, OPD visits per day × consultation fee share, diagnostics test mix × price, OT procedures, pharmacy sales and margin, emergency, ambulance, ancillary rent |
| Model staffing and costs | Staff per bed, nurse:bed ratios by unit, doctor/consultant revenue-share vs salaried, consumables % of revenue, utilities incl. generator diesel, AMC on equipment (5–8% of equipment value), insurance, marketing, bad debts / corporate & insurance receivables |
| Produce bank-grade outputs | 10-year P&L/BS/CF, loan schedule, **DSCR, ICR, D/E, current ratio**, **project IRR, equity IRR, NPV**, payback, **break-even occupancy**, sensitivity (occupancy −10/−20%, ARPOB −10%, capex +15%, 6–12 month delay, rate +200 bps) |
| Satisfy different readers | Bank credit committee, sponsors/board, outside investors, possibly regulators (DGHS licensing), auditors |
| After opening: monitor actual vs feasibility; report to lenders | Turns into the FP&A persona after go-live |

### 6.2 Deliverables

1. Feasibility study / detailed project report (DPR): market, technical, financial, management, risk sections.
2. Sources & uses of funds; capex schedule; construction timeline.
3. 10-year projected financial statements (annual; monthly during ramp-up for cash).
4. Loan amortisation and drawdown schedule, including IDC capitalisation.
5. Ratio and covenant table (DSCR by year, minimum and average).
6. IRR/NPV/payback for project and equity; sensitivity and scenario tables; break-even analysis.
7. Depreciation schedule (book per IAS 16 and tax depreciation per BD tax rules, giving deferred tax).
8. Bank-specific formats. Each bank/NBFI has its own appraisal template, so mapping to it is a real job.
9. Investor memorandum (shorter, IRR-focused).

### 6.3 PoC today vs required

| Need | PoC today | Gap |
|---|---|---|
| Project-phase timeline (construction → commissioning → ramp-up → steady state) | "Development phase" months only | Needs phases with calendar dates and per-phase driver behaviour |
| Capex by asset class, S-curve, depreciation, IDC | None | **Deal-breaker** |
| Debt facilities, drawdown, grace, repayment, DSCR/ICR, covenants | None | **Deal-breaker** |
| Hospital drivers (beds, occupancy, ALOS, ARPOB, OPD, diagnostics, pharmacy) | Patients/doctors for telemedicine | **Deal-breaker** (needs a template plus a generic driver engine) |
| 10-year annual horizon | `projectionYears` exists, but monthly-only engine and statements stop at year 5 | Needs mixed granularity (monthly → annual) |
| IRR/NPV/payback, break-even occupancy, sensitivity tables | None (sensitivity only on 4 fixed vars) | **Deal-breaker** |
| Tax (CIT, minimum tax, deferred tax, VAT treatment of medical services: verify) | None | High |
| Bank report output (DOCX/PDF in a structured feasibility format) | None | **Deal-breaker** |
| Multi-stakeholder sharing (bank analyst read-only, consultant editor) | None | High |

### 6.4 Deal-breakers

1. No capex/debt/IRR/DSCR, so it's not a feasibility tool.
2. The output is not in a format the bank accepts. **The buyer's real success criterion is "the credit committee accepted it".**
3. No audit trail or assumption sourcing. Bankers ask "where does 70% occupancy in year 3 come from?" Every assumption needs a source/benchmark and an owner.
4. Numbers don't tie (BS plug), so the bank's analyst rejects it.

### 6.5 What makes them pay, and how much

| Value | WTP |
|---|---|
| Replace or shorten a 3–4 month, ৳5–30 lakh consultancy engagement (verify range with 3–5 BD consultancies) | **Per-project licence ৳50,000–3,00,000**, or ৳1–5 lakh for a "Feasibility Pack" including expert review and bank-format export |
| Lender acceptance (pre-agreed format with 2–3 banks/NBFIs) | Premium. The bank partnership is itself a channel. |
| Post-opening monitoring (actual vs feasibility, lender reporting) | Converts to an FP&A subscription (persona 2) |

Anchors for scale (to sanity-check templates, not to use as defaults): a planned 250-bed cancer hospital in Dhaka at ~৳250 Cr (≈ ৳1 Cr/bed); Apollo Chattogram 350 beds with ৳240 Cr invested at the time of reporting. Capex per bed varies 5–10x between public general and private tertiary hospitals, so the template must force explicit capex by asset class, never a "per bed" shortcut.

### 6.6 What they use instead

Consultancies and CA firms (Big-4 affiliates and local CA firms), the bank's own appraisal templates, in-house Excel, occasionally international advisers for IFC/FMO-type lenders. No dedicated SaaS serves this need in BD, which means **no competitor to copy, but also no habit to displace except Excel plus consultant**.

### 6.7 Fit verdict

**Today ~0–2%.** Strategically important, though. It is BetterHealth's natural domain (healthcare facilities), WTP per job is high, and it's an underserved niche. The same engine serves clinics, diagnostic centres and pharmacies, which are BetterHealth's own SaaS customers (cross-sell). **Recommend it as the flagship vertical template in V1**, with a smaller scope first: a single-facility feasibility template covering capex, debt, DSCR, IRR, sensitivity and a PDF/DOCX report. Bank-specific formats and the consultant-review marketplace follow.

---

## 7. Cross-persona capability fit matrix

Legend: **M** = must for V1 for this persona · S = should · L = later · – = not needed · ✔ = PoC credibly has it · ◐ = PoC partly/facade · ✗ = absent

| Capability | Startup CEO | FP&A CFO | Hospital promoter | PoC today |
|---|---|---|---|---|
| Generic drivers / line items / formulas (user-defined) | M | M | M | ✗ |
| Template library (SaaS, marketplace, e-com, services, healthcare facility) | M | S | M | ◐ (1 healthtech) |
| Calendar and fiscal year (BD Jul–Jun) | M | M | M | ✗ |
| Mixed granularity (monthly → quarterly → annual), 3–10+ years | M (5y) | M (1–3y) | M (10y+) | ◐ |
| Double-entry integrated P&L / BS / CF | M | M | M | ◐ facade |
| Revenue recognition (gross/net, deferred) | S | M | S | ✗ |
| Headcount planning (roles, start dates, increments, bonuses, PF, gratuity) | M | M | M | ◐ (phases) |
| Capex and depreciation (book and tax) | S | M | **M** | ✗ |
| Debt facilities, interest, IDC, covenants | S | M | **M** | ✗ |
| Equity: cap table (shares, SAFEs/notes, pool, prefs, waterfall) | **M** | L | S | ◐ |
| Tax: CIT, minimum tax, VAT, AIT, WPPF | S | M | M | ✗ |
| Working capital (DSO/DPO/inventory days) | S | M | M | ◐ facade |
| Scenarios and sensitivity, goal seek | M | M | M | ◐ |
| IRR / NPV / payback / break-even | S | S | **M** | ✗ |
| SaaS metrics (MRR bridge, NRR, cohorts, burn multiple) | **M** | S | – | ◐ |
| Actuals import (Excel/CSV TB; Tally later) | S (post-raise) | **M** | L (post-opening) | ✗ |
| Versions, lock, BvA, rolling forecast | S | **M** | S | ✗ |
| Dimensions (department, branch, product) | S | **M** | S | ✗ |
| Multi-entity consolidation, FX | L (HoldCo flip) | M | L | ✗ |
| Multi-currency reporting (BDT functional, USD presentation) | **M** | S | S | ◐ toggle |
| Roles, permissions, audit trail, approvals | S | **M** | M | ✗ |
| Share links (read-only, expiry, watermark) | **M** | S | **M** | ✗ |
| Excel export with live formulas | **M** | **M** | **M** | ✗ (CSV values) |
| PDF/DOCX reports, deck/board pack bound to model | **M** | M | **M** | ◐ static deck |
| Assumption sourcing / benchmark library (BD) | M | S | **M** | ◐ (docs only) |
| Integrity check sheet | M | M | **M** | ✗ |
| AI chat / voice that edits the model via commands | M (differentiator) | S | S | ✗ |
| MCP server (bring-your-own Claude) | S | S | S | ✗ |
| BDT local billing (bKash/Nagad/SSLCommerz), VAT invoice | **M** | **M** | **M** | ✗ |
| Bangla UI and Bangla voice | S | S | S | ✗ |

---

## 8. Other user segments and V1 beachhead ranking

### 8.1 Segments

| # | Segment | JTBD | Why they matter | Risks |
|---|---|---|---|---|
| S1 | **Startup founders (pre-seed → Series A), BD** | Raise model, cap table, investor updates | Closest to PoC; founder knows them; community reach (accelerators, Facebook/LinkedIn groups) | Low WTP, seasonal |
| S2 | **Model builders for others**: CA firms, freelance modelers, small advisory firms, MBA-grad consultants | Build many client models fast; brand them; hand to banks/investors | **Multiplier**: one user, many models. Pays for productivity. Brings clients. | Need multi-client workspace, white-label, client handoff |
| S3 | **Accelerators / incubators / VCs / angel networks** (portfolio standardisation) | Same template across cohort; monitor portfolio KPIs | Distribution channel (B2B2C); per-cohort licences | Long sales cycles; few buyers |
| S4 | **Banks / NBFIs / DFIs (credit analysts)** | Receive standardized, verifiable models; stress test | Ultimate gatekeeper for S5/S6; channel and endorsement | Very slow procurement; security demands |
| S5 | **Healthcare facility promoters** (hospital, clinic, diagnostic centre, pharmacy chain) | Feasibility, bank loan, post-opening monitoring | BetterHealth domain plus customer base; high WTP per project | Low volume; very high accuracy bar |
| S6 | **Other SME project promoters** (factory expansion, restaurant chain, school, hotel) | Feasibility for bank loans | Same engine as S5; large population | Needs more templates; lower sophistication |
| S7 | **CFOs / finance managers of 50–300 person companies** | FP&A, BvA, cash, covenants | Highest recurring WTP; sticky | Needs actuals, consolidation, permissions, Tally. Heavy product. |
| S8 | **SME owners (micro/small)** | "Am I making money? Can I afford a hire? Loan?" | Huge population; Bangla voice plus AI could unlock | Very low WTP; support cost; accuracy expectations differ |
| S9 | **Students and educators** (BBA/MBA, ICAB/ICMAB trainees) | Learn modelling; case assignments | Funnel and brand; future users | Near-zero WTP |
| S10 | **Investors / angels** (receivers) | Review founder models; compare | Viral loop (founders share links with them) | They won't pay early |
| S11 | **NGOs / development projects / social enterprises** | Donor budgets, grant financial plans | Sizeable in BD | Different templates (fund accounting) |
| S12 | **BetterHealth itself (dogfood)** | Run its own SaaS model and investor reporting | Free design partner; proves the product | Biased if it's the only user |

### 8.2 Scoring (1–5, higher = better for a V1 beachhead)

| Segment | Pain | WTP | Reachability for Celloscope | Fit with existing assets | V1 build cost (5 = cheap) | Accuracy bar (5 = forgiving) | AI/MCP leverage | Network effect | **Total /40** |
|---|---|---|---|---|---|---|---|---|---|
| S1 Founders | 4 | 2 | 5 | 5 | 4 | 3 | 5 | 4 (share links → investors, advisors) | **32** |
| S2 Model builders (CA/consultants/freelancers) | 4 | 4 | 3 | 3 | 3 | 2 | 5 | 5 (each brings many clients/models) | **29** |
| S5 Healthcare facility promoters | 5 | 5 | 4 (BetterHealth network) | 3 | 2 | 1 | 3 | 3 (banks, consultants) | **26** |
| S3 Accelerators/VC | 3 | 3 | 4 | 4 | 4 | 3 | 3 | 4 | **28** |
| S7 Mid-market CFO | 5 | 5 | 2 | 1 | 1 | 1 | 3 | 2 | **20** |
| S6 Other SME project promoters | 4 | 3 | 2 | 2 | 2 | 2 | 3 | 3 | **21** |
| S8 SME owners | 3 | 1 | 2 | 1 | 3 | 4 | 5 | 2 | **21** |
| S4 Banks/NBFIs | 3 | 4 | 1 | 1 | 1 | 1 | 2 | 5 | **18** |
| S9 Students | 2 | 1 | 4 | 3 | 5 | 5 | 4 | 3 | **27** (funnel only, not revenue) |
| S12 BetterHealth | 4 | 0 | 5 | 5 | 5 | 3 | 5 | 1 | design partner |

### 8.3 Recommendation

**V1 beachhead = "model builders in Bangladesh": S1 founders + S2 advisors/consultants, distributed through S3 accelerators. Flagship vertical template = S5 healthcare facility feasibility.**

Reasoning:
- S1 is the fastest path to usage and feedback, and the PoC's content/UX transfers. S1 alone is low-WTP and seasonal.
- S2 converts the same product into recurring revenue. Advisors build models every month for many clients, and they **are** the people founders and hospital promoters currently pay. Equipping them, rather than competing with them, also covers the accuracy gap: a CA's review is the credibility stamp.
- S5 gives a high-ticket, differentiated wedge where no SaaS competitor exists and BetterHealth has domain credibility. It forces the engine to be accountant-grade early (capex, debt, DSCR, tax), which raises quality for everyone.
- S7 (FP&A CFO) is the long-term revenue engine but needs Tally/consolidation/permissions/approvals. **Design for it now (object model) and build the lite version (TB import plus BvA) in V1. Full FP&A comes in V1.x/V2.**
- S8/S9 come later, via the AI/voice Bangla experience and a free tier. They are fed by the template library.

**Competitor set to match for V1** ("whatever they have, we must have" applied to the beachhead):
- Startup tools: Causal/Lucanet, Runway, LivePlan, ProjectionHub, Foresight templates.
- Cap-table basics from Carta/Pulley/Cake.
- FP&A-lite from Fathom.
- Bank-feasibility outputs: no SaaS competitor exists, so the benchmark is consultant Excel deliverables.

AI parity check: **Pigment already ships an MCP server for Claude** (pigment.com/ai/mcp-server; KB "connect common MCP clients"). A secondary source also lists Datarails, Cube and OneStream as having MCP offerings (verify). "MCP from day zero" is now parity at the enterprise end, but **it is not common among startup/SMB tools**. That is where Finio can lead.

---

## 9. Core object model (must serve all personas from day zero)

### 9.1 Hierarchy

```
Workspace (tenant: billing, plan, members, roles, SSO later, data region)
 └─ Entity (legal entity: country, functional currency, fiscal-year start month, tax regime, CoA)
     └─ Model (purpose: startup | fp&a | project-feasibility | custom; template origin; horizon; granularity profile)
         ├─ Calendar (periods: month/quarter/FY; actuals cut-off date; phase markers e.g. Construction/Ramp-up/Steady)
         ├─ Dimension sets (Department, Cost centre, Branch/Facility, Product/Service line, Channel, Customer segment, Ward type…)
         ├─ Modules (Revenue, Headcount, Opex, Capex, Financing, Tax, Working capital, Custom…)
         │    ├─ Driver / Assumption (typed, unit, time-varying, dimensioned, sourced, owned, benchmark-banded)
         │    └─ Line item (formula over drivers/line items, dimensioned, mapped to Account, recognition policy)
         ├─ Sub-ledgers (structured objects that generate line items)
         │    ├─ Headcount: Role → Position → (Planned hire | Employee) with start/end, salary, increments, bonus rules, PF, gratuity, allocation by dept
         │    ├─ Fixed assets: Asset class → Asset/Capex item (cost, S-curve, in-service date, book & tax depreciation, disposal)
         │    ├─ Debt: Facility (type, limit, drawdowns, rate/base+margin, grace, repayment profile, fees, IDC capitalisation, covenants)
         │    ├─ Equity: Security class → Shareholder → Issuance/Round; SAFE/Convertible; Option pool, Grants, Vesting; Liquidation prefs
         │    ├─ Subscriptions/cohorts: Plan/Tier, Cohort, retention curve, expansion/contraction → MRR schedule
         │    └─ Tax: CIT, minimum tax on turnover, VAT (output/input), AIT/TDS/VDS, WPPF, deferred tax (optional)
         ├─ Version (Draft | Budget FY27 | Forecast 3+9 | Bank-submission v3 | Board-approved; lockable, immutable snapshot)
         │    └─ Scenario (override layer on a version: Base/Downside/Upside/custom; diffable)
         ├─ Actuals dataset (imported TB/GL/KPIs by period × account × dimension; source; mapping rules; lock per period)
         ├─ Ledger (engine output: journal entries per period → Accounts)
         ├─ Metric registry (KPI definitions: formula, unit, direction, benchmark bands, source)
         ├─ Outputs: Report (template + layout), Dashboard, Deck/Document (narrative blocks bound to metric snapshots), Export job
         └─ Collaboration: Comment/Annotation (on any object/cell), Task, Share link (scope, role, expiry, watermark)
Cross-cutting:
 - Account / Chart of Accounts (type: asset/liability/equity/revenue/expense; statement section; cash-flow class; tax mapping)
 - Benchmark library (BD data points: value/range, unit, date, source URL, sector, confidence)
 - Template library (Model blueprint = modules + drivers + formulas + reports + guided questions)
 - Change set / Command log (every mutation: actor = user | Finio-bot | MCP client | API key; before/after; rationale; approval state)
 - Audit log (read/write/export/share events; security)
```

### 9.2 Key objects and their essential fields

| Object | Essential fields | Persona driving it |
|---|---|---|
| Workspace | id, name, plan, billing (BDT/USD), members[], roles (Owner/Admin/Editor/Commenter/Viewer/External-reviewer), data region | All |
| Entity | legal name, country, functional currency, reporting currencies, FY start month (default 7 for BD), tax regime, CoA id, parent entity, ownership % | CFO, CEO (HoldCo) |
| Model | purpose, template id, start date, horizon, granularity profile (e.g. 24m monthly + 3y annual), base currency, status | All |
| Calendar/Period | period id, start/end, type, FY label (FY2026-27), is_actual, phase tag | All (hospital: phases) |
| Dimension / Member | name, members (hierarchical), attributes | CFO, hospital (wards) |
| Driver | key, label (en/bn), type (currency/percent/count/ratio/date/bool/enum), unit, value model (constant / per-period series / growth curve / step schedule / lookup), dimensions, min/max, benchmark ref, source/citation, owner, confidence, notes | All |
| Line item | key, label, formula (DSL), dimensions, account mapping, recognition policy, sign, cash-timing rule (e.g. collected 30 days), tax flag | All |
| Account | code, name, type, statement section, CF class (operating/investing/financing), tax treatment | All (accuracy) |
| Version | name, type, base version, locked_at, locked_by, hash | CFO, hospital (bank submission) |
| Scenario | name, version id, overrides[] (driver → value/series), description | All |
| Actuals dataset | source (Excel/CSV/Tally/Odoo/API), period, rows (account × dim × amount), mapping rule set, import log | CFO, CEO post-raise |
| Position (headcount) | role, department, location, start/end, base salary, increment %, increment month, festival bonuses, PF %, gratuity rule, allocation | All |
| Capex item | asset class, amount, currency, spend curve, in-service date, useful life, book method/rate, tax rate (BD third-schedule rates), salvage | Hospital, CFO |
| Debt facility | lender, type (term/WC/LC/overdraft), limit, drawdown schedule, base rate + margin, fees, grace months, repayment (equal principal / annuity / custom), IDC capitalise flag, covenants[] (metric, threshold, test frequency) | Hospital, CFO |
| Security/Round | class, shares, price, pre/post money, pool top-up (pre/post), SAFE/note terms (cap, discount, MFN, interest), preference (multiple, participating, cap), seniority | CEO |
| Metric | key, formula, unit, aggregation (sum/avg/end-of-period), direction, benchmark bands (green/yellow/red with BD source) | All |
| Report | template (P&L by nature/function, BS, CF indirect, BvA, covenant table…), period selection, version/scenario columns, layout, language | All |
| Document/Deck | blocks (text, chart, table, metric) bound to snapshot (model, version, scenario, as-of) | CEO, hospital |
| Change set | id, actor type & id, commands[], diff, rationale (AI explanation), status (proposed/applied/reverted), approvals | All, essential for AI |

### 9.3 Design rules that make the model accountant-grade and AI-safe

1. **One command API for every mutation.** Examples: `create_model_from_template`, `set_driver`, `add_line_item`, `add_position`, `add_capex_item`, `add_debt_facility`, `add_round`, `create_scenario`, `import_actuals`, `lock_version`, `generate_report`. The UI, Finio-bot (chat/voice), the public REST API and the MCP server are thin clients over this. This gives undo/redo, audit, permissions and AI parity for free.
2. **AI proposes, the human disposes, by default.** Each AI change set is shown as a diff with impact (Δ cash-out date, Δ DSCR min, Δ IRR) before apply. Workspace setting "auto-apply for drafts" is allowed; locked versions are never auto-applied.
3. **The engine is deterministic and pure.** `compute(model, version, scenario) → ledger → statements → metrics`. It runs server-side (authoritative, for MCP/API/exports) and optionally client-side (instant preview, as in the PoC's impact panel), from the same code.
4. **Statements are derived, never authored.** Users author drivers and line items. Accounts determine statement placement. Double entry guarantees balance.
5. **Every number explains itself.** Trace from any cell to its formula, inputs and source (the "why is this ৳X?" button). The MCP tool `explain_value` returns the same thing to Claude.
6. **Provenance on assumptions.** Each driver carries a source, owner and confidence. Benchmark deviations raise flags, as the PoC's validation alerts did, generalised.
7. **Localisation in data, not code.** Fiscal year, tax rules, payroll rules, number format (lakh/crore), language (en/bn) are entity/workspace settings plus rule packs (a "Bangladesh 2026-27" rule pack, versioned by Finance Act year).

---

## 10. Minimum report set for V1

| Report | CEO | CFO-lite | Hospital | Notes |
|---|---|---|---|---|
| Assumptions book (all drivers with sources, owners, scenario values) | ✔ | ✔ | ✔ | Bank and VC both ask for it |
| Income Statement (by nature; by function optional), monthly/quarterly/FY | ✔ | ✔ | ✔ | EBITDA → D&A → EBIT → interest → PBT → tax → PAT; WPPF where applicable |
| Balance Sheet | ✔ | ✔ | ✔ | Derived from ledger; no plug |
| Cash Flow Statement (indirect, IAS 7) | ✔ | ✔ | ✔ | Ties to BS cash |
| Revenue build (by stream/driver/dimension) | ✔ | ✔ | ✔ | Hospital: IPD/OPD/diagnostics/pharmacy |
| Headcount and payroll report | ✔ | ✔ | ✔ | Bonuses, PF, gratuity shown |
| Opex by department/category | ✔ | ✔ | ✔ | |
| Capex and depreciation schedule (book and tax) | ○ | ✔ | ✔ | |
| Debt schedule (drawdown, interest, IDC, repayment) | ○ | ✔ | ✔ | |
| Ratios and covenants (DSCR, ICR, D/E, current ratio, headroom) | ○ | ✔ | ✔ | Min/avg DSCR highlighted |
| Feasibility summary: sources & uses, project IRR, equity IRR, NPV, payback, break-even (occupancy/volume) | ○ | ○ | ✔ | |
| Sensitivity (tornado, 2-way tables) and scenario comparison | ✔ | ✔ | ✔ | |
| Unit economics (CAC paid/blended, GM-adjusted LTV, payback, contribution margin) | ✔ | ○ | ○ | Correct definitions (§3) |
| SaaS metrics (MRR bridge, NRR/GRR, cohorts, burn multiple, quick ratio, rule of 40) | ✔ | ○ | – | Only when a subscription module exists |
| Runway and cash-out date, use of funds | ✔ | ✔ (13-week cash in V1.x) | ✔ (construction cash) | Months, not days. Forward average burn. |
| Cap table pro forma and exit waterfall | ✔ | – | ○ | Shares, SAFEs, prefs |
| Budget vs Actual variance (single entity, TB import) | ✔ (post-raise) | ✔ | ○ (post-opening) | V1-lite |
| KPI dashboard (configurable) | ✔ | ✔ | ✔ | Hospital: occupancy, ALOS, ARPOB, revenue/bed, staff/bed |
| Integrity check sheet | ✔ | ✔ | ✔ | Shown in UI and via MCP `run_checks` |
| Tax schedule (CIT, minimum tax, VAT position summary) | ○ | ✔ | ✔ | Rule-pack driven |
| Exports: Excel **with live formulas**, PDF, DOCX (feasibility), PPTX (deck/board pack) | ✔ | ✔ | ✔ | Excel formulas are a VC and bank must |
| Investor update / board pack (narrative plus bound charts) | ✔ | ✔ | ○ | AI drafts the narrative from variances |

✔ = V1 must · ○ = useful/optional · – = not relevant

---

## 11. Persona journeys mapped onto the object model (V1 acceptance scenarios)

| # | Journey | Objects touched | Acceptance test |
|---|---|---|---|
| J1 | Founder: "Build my seed model from my deck PDF and last 12 months of Tally TB" (chat or MCP) | Model from SaaS template, drivers, Actuals import, Version "Raise plan", Scenarios | Model balances; actual months match the TB to the taka; 3 scenarios; Excel export opens with formulas |
| J2 | Founder in an investor meeting: press Alt, say "what if churn is 4% and we hire 3 sales reps in March?" | Change set on scenario, positions | Diff shown in <2s with Δ runway, Δ cash-out date; one-click revert |
| J3 | Founder: model a $1.5M seed with a 10% pre-money pool and 2 SAFEs converting | Round, SAFE, pool | Pro-forma fully diluted cap table and price per share match a reference spreadsheet |
| J4 | CA consultant: 5 client models in one workspace, white-labelled PDF | Workspace roles, templates, report branding | Client sees read-only link, can comment, cannot see other clients |
| J5 | Hospital CFO: 250-bed feasibility, 30-month construction, 70:30 debt, 10-year projections | Capex items with S-curve, debt facility with IDC/grace, hospital template drivers, phases | DSCR/IRR/NPV computed; sensitivity table; DOCX feasibility report; integrity checks pass |
| J6 | Bank analyst receives a share link | Share link (external reviewer), comments, version lock | Can stress-test in a sandbox scenario without altering the submitted version |
| J7 | Small CFO: monthly BvA | Actuals import, account mapping, versions | BvA by account/department; AI drafts variance commentary |

---

## 12. Bangladesh localisation checklist (accuracy-critical)

| Area | Requirement | Status of fact |
|---|---|---|
| Fiscal year | Income year 1 July – 30 June for most companies (banks/insurers/FIs and some foreign subsidiaries may differ) | Well established; confirm edge cases with a tax adviser |
| Corporate income tax | Non-listed company 27.5% (25% if conditions met, AY 2025-26); listed lower. Rates change with each Finance Act, so ship as a rule pack. | PwC Tax Summaries (2025/26–2027/28); verify against the final Finance Ordinance |
| Minimum tax on gross receipts | 0.6% reported for turnover > ৳3 Cr; a possible rise to 1% was reported pre-budget | Verify enacted rate |
| VAT | Standard 15%; reduced/exempt categories (verify treatment of hospital/medical services and SaaS); Mushak forms; VDS | Verify per sector |
| Withholding (AIT/TDS/VDS) | Affects cash timing on receipts and payments | Rule pack |
| Payroll | Two festival bonuses/year (typically 1× basic each), PF, gratuity, annual increments; WPPF 5% of net profit for applicable companies under the Labour Act | Verify applicability rules |
| Number format | Lakh/crore grouping (১২,৩৪,৫৬৭), Bangla numerals optional | UX |
| Currency/FX | BDT functional; USD presentation for foreign investors; FX path assumption per period; import-cost sensitivity | Model feature |
| Lending | Debt-equity norms (70:30 general; 50:50 when the lender is a local bank, per Chambers 2025; 60:40 for certain foreign-owned firms); grace periods; quarterly repayments; market-based rates | Verify with 2–3 BD banks |
| Accounting framework | IFRS-based (FRC Bangladesh); IAS 16 depreciation, IFRS 15 revenue, IAS 7 cash flow | Design basis |
| Accounting systems | Tally Prime (dominant SME/mid), Odoo, SAP B1, custom ERPs → Excel TB template in V1; Tally XML/ODBC connector in V1.x | Market reality; validate in interviews |
| Payments for Finio | bKash, Nagad, SSLCommerz, bank transfer; VAT invoice for B2B buyers | Commercial must |

---

## 13. AI-driven and MCP implications per persona

| Persona | Most valuable AI jobs | MCP tools that must exist (thin wrappers on the command API) | Guardrails |
|---|---|---|---|
| Startup CEO | Build a model from a deck, notes or bank statements; answer "what if"; explain metrics; draft investor update; benchmark assumptions vs BD data; fix integrity issues | `list_models`, `get_model_summary`, `create_model_from_template`, `set_driver`, `add_line_item`, `create_scenario`, `compare_scenarios`, `run_checks`, `explain_value`, `get_report`, `export_excel`, `model_round` | Diffs before apply; never fabricate benchmarks (must cite benchmark id); warn on optimistic assumptions (generalised PoC validation rules) |
| FP&A CFO | Map TB accounts to CoA; draft variance commentary; reforecast from actuals; spot anomalies; answer MD's questions from the board pack | `import_actuals`, `suggest_account_mapping`, `get_variance`, `create_forecast_from_actuals`, `lock_version`, `get_covenant_status` | Read-only by default for locked versions; role-scoped tokens; full audit; data never used for training |
| Hospital promoter | Scaffold the feasibility from a few facts (beds, location, capex budget); find break-even occupancy; size debt to hit DSCR ≥ target (goal seek); write the narrative sections of the DPR | `goal_seek`, `run_sensitivity`, `add_capex_item`, `add_debt_facility`, `generate_document` | Assumption provenance mandatory for anything in a bank-submission version |

Product consequences:
- **Voice (Option/Alt push-to-talk)** must handle mixed Bangla-English ("churn টা 4% করো, March থেকে ৩ জন sales hire করো"). It maps to the same commands and shows the same diff.
- **The MCP server is a product surface, not just a dev tool.** Scope OAuth per workspace and model, rate-limit, and tag every MCP change set with the client name, so a CFO can see that "Claude Desktop (Rafi) changed churn 6%→4%".
- **AI cost** must be modelled into Finio's own pricing tiers (AI credits). Finio can dogfood its own SaaS template for this.

---

## 14. What this means for the "follow the competitor" stance

| Principle | Concrete rule |
|---|---|
| Follow competitors **per segment**, not globally | V1 parity list = startup planning tools (Causal/Runway/LivePlan/ProjectionHub) plus cap-table basics plus Fathom-style reporting-lite plus consultant feasibility deliverables |
| Copy the *object model* of the most complete competitor, even if you don't ship all features | Accounts, dimensions, versions, actuals, sub-ledgers exist in the schema from day 0 (so FP&A/consolidation can come without a rewrite) |
| Win where competitors structurally can't | BDT billing and local payments, BD rule packs (tax/payroll/FY), Tally import, Bangla voice, healthcare facility templates, bank-format feasibility outputs, consultant marketplace, MCP for SMB |
| Never copy the PoC's mistakes | No hard-coded %, no plugs, no healthtech fields in the core schema, no static deck numbers |

---

## 15. Open questions and validation plan (before UI/UX)

| # | Question | How to validate | Owner/when |
|---|---|---|---|
| Q1 | Will CA firms/consultants adopt a tool that speeds up client models, or see it as a threat? | 8 interviews (CA firms, freelance modelers, advisory firms) | Before V1 scope freeze |
| Q2 | Which 2–3 banks/NBFIs would pre-accept a Finio feasibility report format? | Meetings with credit heads; collect their appraisal templates | Parallel |
| Q3 | Founders' WTP: subscription vs Raise Pack | Pricing page test plus 15 founder interviews (via accelerators) | Before pricing |
| Q4 | Tally TB export variants in practice (Tally Prime versions, XML vs Excel) | Collect 10 anonymised TB exports | Before importer build |
| Q5 | Exact tax rule pack for FY2026-27 (CIT, minimum tax, VAT on medical services and SaaS, WPPF applicability) | Engage a BD tax adviser; version the rule pack | Before engine freeze |
| Q6 | Hospital benchmark ranges (capex by asset class, ARPOB, occupancy ramp, staff/bed) for Dhaka | 3–5 hospital CFO interviews plus published IPO prospectuses of listed BD hospitals/diagnostics | Before hospital template |
| Q7 | Data-residency and AI-vendor concerns of CFOs and banks | Security questionnaire with 5 prospects | Before CFO/bank sales |
| Q8 | Do investors accept a share link instead of Excel? | Ask 5 VCs/angels | Early |

---

## Appendix A. Reusable assets from the PoC

| Asset | Reuse as |
|---|---|
| Live Edit / Full-screen editor with impact panel (`components/full-screen-editor/*`) | UX pattern for the scenario diff preview, including for AI change sets |
| Validation alerts concept (`lib/validation.ts`) | Generalised "assumption health" rules engine with benchmark bands |
| Worst/best stress factors (`lib/scenarios.ts`) | Scenario generator presets (user-editable) |
| Advanced metrics list (`lib/advanced-metrics.ts`) | Seed list for the metric registry, each to be re-specified and unit-tested |
| BD benchmarks and case studies (`docs/BANGLADESH_REALISTIC_DEFAULTS.md`, `docs/case-studies/*`, salary bands) | Benchmark library entries (each with source and date) |
| Healthtech scenarios | "Healthtech platform" template in the library |
| Pitch deck presentation mode | Document/Deck renderer, rebuilt to bind to snapshots |
| Pricing pages (`components/plans-pricing/*`) | BetterHealth-specific; **not** a Finio feature |

## Appendix B. Sources (web, checked Oct 2026)

- Lucanet press release: Causal joins Lucanet Group (31 Oct 2024). https://www.lucanet.com/en/press-releases/causal-joins-the-lucanet-group-31-10-2024/
- Pigment MCP server. https://www.pigment.com/ai/mcp-server ; https://kb.pigment.com/docs/mcp-server ; https://kb.pigment.com/docs/connect-common-mcp-clients.md
- Aleph (secondary, vendor-authored) MCP-compatible FP&A platforms. https://www.getaleph.com/answers/mcp-compatible-fpa-platforms
- Runway comparison blog (Runway vs Abacum vs Mosaic vs Causal). https://runway.com/blog/best-modern-fpa-software-runway-vs-abacum-vs-mosaic-vs-causal
- LivePlan pricing (G2). https://g2.com/products/liveplan/pricing
- Fathom / Jirav pricing comparisons (third-party). https://eightx.co/blog/fathom-vs-jirav-vs-liveflow-reporting ; https://coefficient.io/finance-automation/finance-planning-tools
- Chambers Project Finance 2025 (Bangladesh debt-equity norms). https://practiceguides.chambers.com/practice-guides/comparison/1102/17468/27418-27419-27420-27421-27422-27423-27424-27425-27426
- Prothom Alo: Bangladesh Bank debt-equity change for foreign-owned firms. https://en.prothomalo.com/amp/story/business/local/dvmtxcnlgt
- IFC disclosure: Labaid Cardiac and General Hospital (100-bed, Uttara). https://disclosures.ifc.org/project-detail/SII/42687/labaid-cardiac-and-general-hospital-limited
- FMO case: international-quality teaching hospital in Bangladesh. https://da.fmo.nl/2020/case-studies/international-quality-teaching-hospital-in-bangladesh
- PwC Tax Summaries: Bangladesh corporate income tax. https://taxsummaries.pwc.com/bangladesh/corporate/taxes-on-corporate-income
- Financial Express: corporate tax/turnover tax changes (pre-budget 2025-26). https://thefinancialexpress.com.bd/economy/tax-ceiling-up-corporate-rates-rise
- Daily Star: 250-bed cancer hospital, ৳250 Cr. https://online-d11.thedailystar.net/news-detail-134083
- Daily Star: Apollo Chattogram 350 beds, ৳240 Cr invested. https://www.thedailystar.net/business/apollo-transforming-healthcare-152563

*Items marked "verify" are directional. They must be confirmed with primary sources (NBR Finance Ordinance, bank credit policies, vendor pricing pages) before they enter a rule pack or benchmark library.*
