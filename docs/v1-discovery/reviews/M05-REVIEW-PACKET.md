You are reviewing the **Metrics library** (Module 5) of **Finioo**, a business-modelling SaaS. It is the single source of truth for every metric that Finioo's templates (SaaS, Supershop/retail, Services/agency), warnings, gauges, the AI and the API use. Metrics are computed deterministically from the engine's double-entry ledger and statements (Module 1, already reviewed). Act as four reviewers in turn:
1. A **SaaS CFO or FP&A lead**, checking MRR/ARR, NRR/GRR, churn, CAC, CAC payback, LTV, burn multiple, Rule of 40, magic number and quick ratio against how market leaders (Bessemer, KeyBanc/Sapphire, a16z, ChartMogul, Baremetrics, SaaS Capital, OpenView) define them.
2. A **chartered accountant / credit analyst in Bangladesh**, checking profitability, working-capital days (DSO, DPO, DIO), cash conversion, DSCR on Bangladesh Bank's form, gross margin and GMROI for retail.
3. A **professional-services finance lead**, checking utilisation, realisation, effective rate, backlog and client concentration (SPI Research, IFRS 8.34).
4. A **product reviewer**, checking whether a non-finance founder will understand each metric, its "not meaningful" states and its thresholds.

IMPORTANT. Do NOT reopen the items under "Already decided"; treat them as fixed. Module 5's own decisions (FD-12, FD-13, FD-17, FD-20, FD-21 and FD-M01 to FD-M11) are NOT decided yet, so you may challenge those.

Find:
- a formula that differs from the cited authority or from common market practice, with a source that proves it;
- edge cases (zero, negative, first months, no history) that return a misleading number;
- thresholds or benchmark bands applied to a metric they don't measure;
- MUST metrics that a one-person V1 doesn't need, or missing metrics that a V1 founder clearly needs;
- arithmetic errors in the test vectors;
- inconsistencies between this module's definitions and its thresholds registry.

Answer ONLY in this format:

| # | Severity (blocker/major/minor) | Spec section / metric ID | Finding | Evidence / source (with link) | Suggested fix |
|---|---|---|---|---|---|

Then, under "Concerns about decided items", at most 3 lines.

Rules:
- Cite a real, checkable source for every definition, benchmark or threshold claim, or say "unsure".
- Don't repeat items the spec already marks UNVERIFIED or lists as a known mismatch (§9) unless you can supply the source or the fix.
- Findings only.

---

# Context: read before the spec

**Finioo** is a business-modelling SaaS: three-statement forecasts, metrics and scenarios. One engineer with an AI assistant is building it as a **side project**. It is Bangladesh-first (BDT, lakh/crore, Bangladesh tax and VAT) and also global.

## Already decided: do not reopen
- **The engine is generic, and templates are configurations of it.** V1 templates: SaaS (flagship), Blank, Supershop/retail and **Services/agency**. Hospital and other templates come after V1.
- **Manual-first.** All maths is deterministic engine code from a verified formula catalogue. The AI only changes input values, switches components on or off, and adds or removes items of types already in the model. It never writes formulas or creates structure, so every metric is engine code, never AI arithmetic.
- **First screen:** chat-first, plus a "Fill it in myself" manual form.
- **IFRS for SMEs** in V1.
- **Reference-first.** Every rule must cite an authoritative source; unsourced items are UNVERIFIED and never ship as defaults.
- **Module 1 decisions are accepted:**
  - one list (dimension) per line;
  - the BD festival bonus is on (up to one month's basic after a year of service);
  - rounding matches Excel;
  - a funding-gap line, never negative cash.
- **Bangladesh VAT:** monthly returns and settlement (restored by the 14 Oct 2026 ordinance). The 4% VAT turnover-tax regime applies to turnover of ৳30–50 lakh. Turnover (income) tax applies when receipts are ≥ ৳50 lakh.
- **DSCR:** Bangladesh Bank form, EBITDA ÷ (interest + principal due).
- **Module 1's services primitives are accepted:** billable hours with a demand cap; contracts recognised straight-line, by % complete, by milestone or at a point in time; retainers; contractors; collection profiles; bad debt labelled as an expected-loss planning forecast (Section 11 uses incurred loss). The golden model G3 (a services agency) is part of Module 1.
- **FX:** in V1, foreign-currency revenue is translated for convenience only; full FX accounting is later.
- **FD-11 burn and runway (accepted):** net burn = max(0, −(CFO + CFI)); runway = months to the first month cash would fall below the minimum.
- **Templates M02 (SaaS), M03 (Supershop) and M04 (Services) are written and under separate review.** Where they disagree with Module 5, Module 5 lists the mismatch in §9 and the templates will be corrected; you don't need to review the templates themselves.

---

# THE SPEC (Module 5: Metrics library)

# Requirements Module 5: the metrics library

| | |
|---|---|
| **Status** | Draft revision 1, for founder approval. Not yet reviewed by other AI models (D14); a review packet follows once the founder has read it |
| **Date** | 2026-10-23 |
| **Module** | 5 of 14 (the metric registry: one definition per metric for every template, detector, gauge, the AI and the MCP/API) |
| **Owner** | Founder (signs). Prepared by the lead product analyst (Claude) |
| **Binding decisions** | `DECISIONS.md`: D2 revised (generic engine; templates are configurations), D9 (manual-first; the AI never computes; every metric is a deterministic engine output), D11 (V1 templates: SaaS, Blank, Supershop/retail, Services/agency), D12 (M01's 24 decisions accepted, including **FD-11**), D13 (side project: lean, every item tagged), D14 (multi-AI review). Reference-first: every definition cites a source; where sources conflict, one is picked, cited and labelled "Finioo policy" with the alternatives named |
| **Reads** | `requirements/M01-engine.md` revision 6 (accounts §6.2, statements §6.4–6.6, funding gap §6.8, identities §6.9, rounding §7.6, calendar §3, golden models §12.4, decisions §14, display contract §19.1); `M02-saas-template.md` revision 2 (§5, §6, §9, §10); `M03-supershop-template.md` (§5, §6, §9, §10); `M04-services-template.md` (§5, §6, §9, §10); `reviews/M01-TRIAGE.md`, `reviews/M02-TRIAGE.md`; `formulas/FORMULA-CATALOGUE.md` and `formulas/sources-*.md`; `competitors/*.md` |
| **Does not edit** | M01–M04. Where their text disagrees with this module, the difference is listed in §9 for their next revision |
| **Not** | Investment, tax or accounting advice. No benchmark here is a promise about any company |

---

## How to read this

**Citation format** (as M01): `[catalogue ID · verdict · source]`. Verdicts: **CONF** confirmed, **CORR** corrected (the corrected rule is used), **CONFLICT** (a founder decision is attached), **NA-E** engine convention or plain arithmetic (proved by tests), **NA-U** an authority should exist but none was found (**UNVERIFIED**), **NEW** (no catalogue entry yet; proposed for catalogue v1, M01 O-21).

**Scope tags** (as M01): **[MUST]** ships in the first release and is never cut; **[SHOULD]** ships only if the D13 re-cut keeps it, with the stated fallback; **[LATER]** V1.x or later.

**IDs used in this module**

| ID form | Meaning |
|---|---|
| `MET-xxx` | A metric. Groups: 0xx statements and profitability, 1xx cash, runway and working capital, 2xx SaaS, 3xx retail, 4xx services, 5xx lending and coverage, 6xx people |
| `M05-<section>.<n>` | A requirement of this module |
| `FD-M01` onward | New founder decisions (§4.3). FD-11, 12, 13, 17, 20 and 21 keep their catalogue numbers (§4.2) |
| `TH-xx` | A row of the thresholds registry (§6) |
| `EG-M01` onward | An engine gap handed to M01 (§8.1) |
| `O-M05-xx`, `P3B-Mxx` | Open items and Phase-3b sources still needed (§8) |

**Engine notation** used in formulas (defined fully in §2.9): `PL[codes](W)` is the amount of those profit-and-loss accounts over window W (income and expense both as positive amounts); `BS[code](t)` is a balance-sheet account's closing balance at the end of month t; `FN[function](W)` is the total of expense lines carrying that function tag; `CF[class](W)` is net cash flow of a class from the direct method (inflows positive); `eng.<name>(t)` is a named engine series (for example `eng.unconstrained_cash`). Account codes are M01 §6.2's.

---

## 0. Summary, V1 scope and build gating

### 0.1 Summary

1. **One registry, one definition per metric** `[H-01 · CONF · a16z]`. Every screen, detector, gauge, pack, the AI and the MCP/API read a metric by its `MET` ID. Templates name IDs; they never restate a formula. This fixes the PoC's "three CACs" (PoC H-1) and is the gap cfo.ai leaves open: "two companies' runway may not mean the same thing" (`competitors/cfo-ai-runway.md` §6.9).
2. **Metrics are engine outputs** (D9). They are pure functions of the ledger, the engine series and model settings, versioned with the engine and included in the determinism hash (EG-M06). The AI reads them; it never computes or redefines them.
3. **Every metric returns a value or a reason.** A missing value is never 0: it carries one of nine statuses ("no denominator", "not burning", "beyond the plan", …) that the screen shows in words (§2.1).
4. **Eighty-four metrics** are catalogued: **54 [MUST]** (7 of them only name an engine series), **27 [SHOULD]**, **3 [LATER]**. MUST means a MUST detector, a MUST Home element or a MUST pack reads it, or another MUST metric needs it (FD-M01).
5. **Burn and runway** follow FD-11 as accepted in D12: net burn = `max(0, −(CFO + CFI))`; the headline runway is the forward count of months to the first month cash would fall below the minimum, read from M01's unconstrained-cash series; "cash ÷ trailing-3-month net burn" sits beside it. M05 adds the counting rules (FD-M03) and a debt-service line.
6. **LTV** is discounted at 10% a year as the headline, with the undiscounted figure beside it (FD-12), on a trailing-12-month churn window. **Rule of 40** uses run-rate ARR growth plus EBITDA margin (FD-13). **Magic number** uses recurring revenue and Leckie's 0.75 (FD-20). **Quick ratio** includes reactivation, labelled (FD-21). The last three become [SHOULD].
7. **GRR and NRR** follow the cohort definition (SaaS Capital, KBCM): the MRR now of the customers who were paying 12 months ago. The engine needs an exact "anchor cohort" series to do this (EG-M01, FD-M02).
8. **Retail** keeps one gross-profit definition: category gross margin includes the category's payment fees, so the categories add up to the statement (FD-M05). Working-capital days use CFA definitions with VAT taken out of both receivables and payables (FD-M06).
9. **DSCR** is Bangladesh Bank's form, EBITDA ÷ (interest + principal due), per fiscal year on all loans, with no default threshold beyond the 1.0 floor (M03 FD-R08). One reading of "principal due" needs a banker's check (FD-M07).
10. **Benchmarks** attach to a metric ID and variant, carry a Primary, Secondary or Finioo-policy badge, and never fill an input or set a threshold unless their population and definition match (§5, FD-M10).
11. **The thresholds registry** (§6) lists 52 thresholds across M01–M04 and finds **eleven inconsistencies**, among them two different "90% utilisation" checks, retail having no runway at all, and "lowest cash" defined on a series that can never go below zero.
12. **Eleven new founder decisions** (FD-M01 to FD-M11), **six engine gaps** (EG-M01 to EG-M06; four MUST, one of them a clarification of golden fixtures), golden-derived test vectors for every MUST metric where M01's tables allow, and a list of the metrics whose golden values M01 does not yet publish (§7.3).

### 0.2 V1 scope at a glance

| Group | [MUST] | [SHOULD] | [LATER] |
|---|---|---|---|
| Statements and profitability | Revenue, recurring revenue, gross margin, EBITDA, profit, break-even revenue | Operating margin, effective tax rate, free cash flow, cash break-even month, expense mix | — |
| Cash, runway, working capital | Cash and funding gap, net burn, debt service, forward and simple runway, lowest cash in 12 months, funding need, raise-by date, raise size, default alive, credit-line headroom, DSO, DIO, DPO, cash conversion cycle | Gross burn, "plan survives without new funding", cash conversion, inventory turnover | — |
| SaaS | MRR, ARR, MRR bridge, customer counts, gross MRR churn, GRR, NRR, ARPA, blended and paid CAC, subscription gross margin, LTV, LTV:CAC, CAC payback, burn multiple, growth rates | Logo churn, net MRR churn, ARPU, trial and free-to-paid conversion, CPA, magic number, Rule of 40, quick ratio, bookings | Cohort retention matrix |
| Retail | Net sales by category and branch, category gross margin, shrinkage rate, branch contribution, branch payback | Shelf margin and markup, average basket, sales per square foot | GMROI |
| Services | Available hours, utilisation, unmet hours and FTE needed, effective bill rate, cost per hour, client contribution and bench, backlog, client concentration, foreign-currency revenue share | Realisation, margin by service line | — |
| Lending and coverage | DSCR (Bangladesh Bank form) | Interest coverage, current and quick ratio, debt to equity | DSCR (CFADS form) |
| People | Headcount and FTE, revenue per billable FTE | Revenue per employee | — |

### 0.3 Build stages

Dates are not commitments (D13). Each M05 stage rides on an M01 stage.

| Stage | What is built | Needs | Exit test |
|---|---|---|---|
| K1 Metric kernel | Result type and statuses, windows, roll-up of rates, display precision, the registry schema (§2) | M01 Stage 1 | §7.2 kernel vectors |
| K2 Cash and statements | MET-0xx, MET-1xx | M01 Stage 2 (funding gap, cash-flow classes) | G1 January vectors, funding-gap kernel |
| K3 SaaS | MET-2xx | M01 Stage 2; EG-M01 for GRR and NRR | G1, G1-B2C vectors |
| K4 Retail, services, lending | MET-3xx to MET-6xx | M01 Stage 3; EG-M02; M04 EG-S01, EG-S04, EG-S10 | G2-V, G2-VB, G3, V-1 to V-4 vectors |
| K5 SHOULD metrics | §3.8 | Re-cut keeps them | One vector each |

---

## 1. Purpose, scope and non-goals

| In scope | Belongs elsewhere |
|---|---|
| The definition, period basis, unit, edge cases and source of every metric any V1 template, detector, gauge or pack shows | How a metric is laid out on a screen (M11), what a detector does with it (M07), sensitivity and goal seek on it (M08) |
| The registry format and how a metric declares what it reads (§2.9) | The engine series themselves (M01) |
| The benchmark policy shared by all templates (§5) | Each template's benchmark entries (M02 §5, M03 §5, M04 §5) |
| One thresholds registry (§6) | Detector triggers and fixes (M02 §9, M03 §9, M04 §9) |
| Resolving FD-11, 12, 13, 17, 20, 21 | DSCR in project-finance packs (FD-07, M09 and the later hospital template) |
| Plan vs actual on a metric (§2.7) | Importing actuals and cohort data (M10) |

**Non-goals (V1).** No user-defined metrics (a person can build a custom line in a Blank model, M01 §4.11, but it is not a registry metric). No cohort retention matrix (H-36, LATER). No valuation multiples (M09). No metric is ever an engine driver: the engine never reads a metric, so metrics cannot create loops.

---

## 2. Conventions that apply to every metric

### 2.1 The result: a value or a reason

| Requirement | Rule | Source |
|---|---|---|
| M05-2.1 **[MUST]** | Every metric evaluation returns `{ value, status, window, certainty }`. `value` is a number or `null`; `status` is `ok` or one of the reasons below; `window` names the months used; `certainty` is `actual`, `forecast` or `mixed` (§2.7) | `[A-12 · CONF · Microsoft floating-point article]`; `[M-10 · NA-E]` |
| M05-2.2 **[MUST]** | **Never 0 for "unknown".** A `null` value is shown as words, never as 0 or a blank. The reasons are fixed: `no_denominator` ("n/a: nothing to divide by"), `not_meaningful` ("n/m": the denominator has the wrong sign, for example a margin on negative revenue), `not_burning`, `beyond_horizon` ("beyond the plan"), `insufficient_history` ("needs N months"), `pre_revenue`, `no_growth`, `snapshot` ("from the totals you gave; detail not entered yet"), `suppressed` (a band or pass/fail withheld on purpose, for example LTV:CAC before actuals) | M01 §19.1 "Undefined values: n/a, never 0"; fixes PoC M-7, M-11 |
| M05-2.3 **[MUST]** | **Division rule.** A ratio is `null` with `no_denominator` when its denominator is exactly 0, and `not_meaningful` when the denominator is below 0 for a metric whose definition assumes a positive base (margins, growth rates, payback, turnover and day ratios). Ratios whose denominator may be negative by nature (none in V1) must say so in their entry | `[A-12 · CONF]` |
| M05-2.4 **[MUST]** | **A term with nothing to measure is 0, not null**, when the business does not have that thing at all: a model with no inventory component has DIO = 0 in its cash conversion cycle, not a null cycle | NA-E |
| M05-2.5 **[MUST]** | Display caps are display only: a value above 999.9% shows "> 999%", a multiple above 99.9 shows "> 99.9×"; the stored value is unchanged | `[M-10 · NA-E]` |

### 2.2 Period basis, windows and annualisation

| Requirement | Rule | Source |
|---|---|---|
| M05-2.6 **[MUST]** | Each metric declares one **period basis**: `point` (a stock at the end of month t: cash, MRR, customers); `month` (the flows of month t); `T3M` (months t−2 … t); `T12M` (t−11 … t, also "trailing 12 months" or TTM); `FYTD` (from the first month of the fiscal year containing t to t); `FQ` (a fiscal quarter); `FY` (a fiscal year); `forward` (months after a reference month, §2.3). Quarters and years come from the dated fiscal calendar, so a 9-month fiscal year is one `FY` window with "9 months" beside it | M01-3.14 to 3.16, 3.24 `[A-07 · CONF]`; FD-22 |
| M05-2.7 **[MUST]** | **Trailing windows include the current month** (M01-3.24). A window that would need months before the model start does not read them as 0 (unlike M01-3.34 for driver formulas): it shrinks to the months that exist and says "from N months" when the metric allows a shorter window, or returns `insufficient_history`. Opening balances count as the balance at the end of month −1 | M01-3.24, 3.34; NA-E (review lesson: PoC H-11 averaged burn over pre-launch months) |
| M05-2.8 **[MUST]** | **Rates over a window are ratios of totals**: `Σ numerator ÷ Σ denominator` over the window, never an average of monthly rates and never a sum. A rate rolled up to a quarter or year is recomputed the same way. A clamp such as `max(0, ·)` applies to the window total, not month by month | `[A-15 · NA-E · Cau §6.3]`; M01-3.23 |
| M05-2.9 **[MUST]** | **Annualisation.** Only run-rates are annualised by multiplying, and only where the metric says so (ARR = 12 × MRR, net new ARR = 12 × net new MRR). Rates are never multiplied: a monthly churn rate converts to a year by compounding, `1 − (1 − m)^12`, and monthly NRR is never × 12 | `[B-12 · CONF · Skok]`; `[H-12 · CONF]` (fixes PoC M-10, H-9) |
| M05-2.10 **[MUST]** | **Day ratios** use the actual days in the window, `D(W) = Σ D(t)` over the months of W (31 for July, 365 or 366 for a year, 273 or so for a 9-month year), never 30 × months and never 365 for a short year | M01-3.19; `[F-09 · CORR · CFA ratios 6, 8, 10]` |

### 2.3 The reference month

| Requirement | Rule |
|---|---|
| M05-2.11 **[MUST]** | Home cards, detectors and packs evaluate metrics at a **reference month r**: the scenario's LastClose when actuals exist, otherwise month −1 (the day-zero balance sheet). "Today's" numbers are at r; "the next 12 months" are r+1 … r+12, clipped at the horizon with the status `beyond_horizon` noted when fewer than 12 months remain |
| M05-2.12 **[MUST]** | Charts evaluate the same metric at every month t; a chart never mixes reference rules. A chart of runway shows "runway as seen from month t" |

### 2.4 Averages versus closing balances

| Requirement | Rule | Source |
|---|---|---|
| M05-2.13 **[MUST]** | A ratio that sets a flow against a balance uses the **average balance of the window**: `(balance at the start of W + balance at the end of W) ÷ 2`, where the start of W is the end of the month before W. This is the CFA convention for turnover and day ratios, ROE and ROA | `[F-09 · CORR · CFA ratios 5–11]`, `[J-21 · CONF · CFA ratios 20–21]` |
| M05-2.14 **[MUST]** | A ratio that sets a stock against a count at the same moment uses **closing values** (ARPA = MRR at the end of t ÷ paying accounts at the end of t). Cost-per-user bases inside the engine keep their own (open + close) ÷ 2 rule (M01-4.19) | `[H-13 · CONF · ChartMogul]` |
| M05-2.15 **[MUST]** | Headcount averages are the mean of month-end headcounts over the window | `[C-17 · NA-U]` (as M01 KPI headcount) |

### 2.5 Signs and direction

| Requirement | Rule |
|---|---|
| M05-2.16 **[MUST]** | Metrics carry their natural sign: profit and margins are negative for a loss; growth is negative when shrinking; burn is a positive amount of cash consumed (0 when not burning); churn and retention are positive rates; variances are Actual − Plan (§2.7) |
| M05-2.17 **[MUST]** | Every metric declares `higher_is_better` (true, false, or none for neutral counts). Colours and "favourable / adverse" words follow that flag, never the sign `[M-14 · NA-E]`, `[L-15 · NA-U · CIMA convention, secondary]` |
| M05-2.18 **[MUST]** | Negatives show with a minus sign on cards, charts and KPIs and in brackets only inside statements (M01 §19.1) `[M-06 · CONF · IAS 1.102–103]` |

### 2.6 Rounding, display units and threshold tests

| Requirement | Rule | Source |
|---|---|---|
| M05-2.19 **[MUST]** | Metrics compute in float64 from **posted (rounded) ledger amounts** and unrounded counts. A money metric that is a sum of posted amounts (burn, debt service, gross profit) is exact to the minor unit; every other metric matches its golden value within 1e-6 relative | M01-7.22, 7.29 |
| M05-2.20 **[MUST]** | Nothing is rounded until display. Decimals follow M01 §19.1: percent 1 decimal, multiples 2 decimals with "×", months 1 decimal, counts 0, money compact on cards | `[M-07 · CONF]`, `[M-10 · NA-E]` |
| M05-2.21 **[MUST]** | **Scale.** BDT views use lakh and crore (`৳45.6 L`, `৳1.23 Cr`); other currencies use K, M, B; one system per view; every table header names its scale ("BDT in lakh") | `[M-01 · CONF · CLDR en-IN]`, `[M-03 · NA-E]`, `[M-12 · CONF]` |
| M05-2.22 **[MUST]** | **Threshold tests use the displayed value.** A detector or gauge compares the metric rounded (half away from zero) to its display precision, so a runway shown as "12.0 months" is never coloured as "below 12". Finioo policy: what the founder reads and what the colour says must agree | FD-01 rounding routine; NA-E |

### 2.7 Plan, actuals and scenarios

| Requirement | Rule | Source |
|---|---|---|
| M05-2.23 **[MUST]** | A metric is evaluated per scenario on that scenario's series. Actual months use actual values (M01-3.27, data wins), so a window that crosses LastClose is `certainty = mixed` and the card says "includes forecast months" | M01-3.26 to 3.31 |
| M05-2.24 **[MUST]** | **Scenario comparison** shows the same metric ID side by side, with differences as Δ in the metric's own unit: months for runway, percentage points (pp) for rates, never "% of a %" | `[L-04 · NA-E]` |
| M05-2.25 **[MUST]** | **Plan vs actual** (M10): `Variance = Actual − Plan`; `Variance% = Variance ÷ |Plan|`, `no_denominator` when Plan = 0; favourable or adverse by `higher_is_better`. "Plan" is a frozen version (M12), never the live scenario | `[L-15 · NA-U · cfo §6.8; CIMA convention secondary]` |
| M05-2.26 **[MUST]** | Metrics that need cohort detail (GRR, NRR) are computed in actual months only when M10 supplies cohort data; otherwise they show `insufficient_history` for windows that include actual months (O-M05-01) | NA-E |

### 2.8 Currency

| Requirement | Rule | Source |
|---|---|---|
| M05-2.27 **[MUST]** | Every money metric is in the **functional currency** (BDT for Bangladeshi models). Lines priced in another currency enter at the month's average rate, as the ledger does | M01-7.35, 7.36 `[C-12 · CONF · IAS 21.21–22]` |
| M05-2.28 **[SHOULD]** | The **USD view** multiplies every money metric by one rate for the whole pack (FD-15); ratios, counts and months are unchanged, so no threshold changes colour when the view changes | `[G-23 · CONF · IAS 21.55, 57]` |
| M05-2.29 **[MUST]** | A benchmark stated in another currency (SaaS Capital's "ACV under $12k", Feld's "$50 million in revenue") is converted to the functional currency at the FX path's closing rate of the reference month, and the card says so ("$12k ≈ ৳14.8 L at ৳123.65") | NA-E; M01-7.37 |
| M05-2.30 **[MUST]** | MRR movements caused by exchange rates are their own bridge line (FX movement) and are **excluded** from net new MRR, net new ARR and every churn, retention and efficiency metric | `[H-04 · CONF · Stripe "adjusting for any foreign currency (FX) impact"]` |

### 2.9 How a metric declares what it reads

| Requirement | Rule |
|---|---|
| M05-2.31 **[MUST]** | Every metric is a registry entry with: `id`, `slug`, `version`, label (English; Bangla optional), unit, kind (`money`, `rate`, `ratio`, `duration`, `count`, `date`, `status`), period basis (§2.2), the series it **reads**, numerator and denominator for rates (so roll-ups recompute, M01-3.23), `higher_is_better`, the statuses it may return, display precision, sources with verdicts, tag, and the benchmark IDs that may be shown beside it (§5) |
| M05-2.32 **[MUST]** | A metric may read only: engine series (`eng.*`), ledger accounts (`PL[...]`, `BS[...]`), function tags (`FN[...]`), cash-flow classes from the direct method (`CF[...]`, `CFout[...]`), model settings (minimum cash, fiscal calendar, LastClose, functional currency, FX path), template inputs flagged `kpi_only` (M04's rate card, M03's till transactions, M02's S-R06 "MRR some months ago"), and other metrics (the graph must be acyclic). A metric never reads a detector setting (covenant, shelf life, target margin): detectors read those |
| M05-2.33 **[MUST]** | The engine never reads a metric. Capacity drivers that look like metrics (M01-4.30 "one engineer per $25,000 of MRR") read the engine's own series, not the registry |

Registry entry sketch:

```jsonc
{
  "id": "MET-105", "slug": "met.runway.forward", "version": 1,
  "label": { "en": "Runway" }, "unit": "month", "kind": "duration",
  "basis": "forward",                       // evaluated at a reference month r
  "reads": ["eng.unconstrained_cash", "model.minimum_cash", "model.last_close"],
  "higher_is_better": true,
  "statuses": ["beyond_horizon"],
  "display": { "decimals": 1 },
  "sources": ["H-25 · CONFLICT · FD-11 (D12)", "J-32 · CONF · ACCA (interpolation)"],
  "benchmarks": [],                          // runway levels are policy thresholds, §6
  "tag": "MUST"
}
```

**Notation.** `PL[c](W)` sums the period amounts of P&L accounts c over W (income and expense as positive amounts; refunds account 4090 positive and subtracted where shown). `BS[c](t)` is the closing balance at the end of t (assets and liabilities positive). `FN[f](W)` sums expense lines tagged with function f (`cost_of_sales`, `sales_and_marketing`, `research_and_development`, `general_and_administrative`). `CF[k](W)` is the net cash flow of class k from the direct method after policy classes resolve (M01-6.8); `CFout[k](W)` is the sum of its outflows only. The actuals true-up (account 9100) is excluded from every metric (M01 §6.4).

### 2.10 Who computes, and how the AI and MCP see metrics

| Requirement | Rule | Source |
|---|---|---|
| M05-2.34 **[MUST]** | Metrics are computed by `@finioo/engine`, in the same pass and the same Web Worker or Node run as the ledger, and their results are part of the operation receipt and `explain()` | D9; M01-7.43 (EG-M06) |
| M05-2.35 **[MUST]** | The registry has a `metrics_version`. A change to any definition is a minor or major engine version under M01-7.49, ships with a before/after diff of every golden model, and never changes silently | M01-7.49; `[brixx §8 Avoid 6]` |
| M05-2.36 **[MUST]** | The AI, MCP clients and API tokens **read** metrics with their status, window, definition ID and version; they never compute a metric from raw series, never paraphrase a definition, and quote the registry's own explanation when asked "how is this calculated?" | D9; FD-33 |

---

## 3. The metric catalogue

Each [MUST] metric has its own block. [SHOULD] and [LATER] metrics are in one table per group (§3.8). "Used by" names templates (M02 SaaS, M03 Retail, M04 Services), detectors, Home elements and packs. "Pass-through" means the metric only names an engine series; it has no arithmetic of its own.

### 3.1 Statements and profitability

#### MET-001 Revenue (net) **[MUST]** · pass-through

| | |
|---|---|
| Meaning | What the business earned from customers in the period, after refunds and discounts, excluding VAT and sales tax |
| Formula | `Rev(W) = PL[4000, 4010, 4020, 4030, 4040, 4050](W) − PL[4090](W)`. Excludes other operating income (4100), finance income (4200) and the true-up (9100) |
| Basis, unit | month, T3M, T12M, FQ, FY; money; flow (sums on roll-up); higher is better |
| Edge cases | Negative only if refunds exceed sales in a month: margins on it are `not_meaningful` |
| Source | `[C-07 · CONF]`; `[G-04 · CORR]`; IFRS for SMEs 5.5 (M01 §6.4) |
| Used by | Every template; denominator of most margins and day ratios |

#### MET-002 Recurring revenue **[MUST]**

| | |
|---|---|
| Meaning | Revenue from subscriptions that renew, the base for subscription margin and the magic number |
| Formula | `RecRev(W) = PL[4020](W)` + the amounts of `revenue.direct` lines classified `recurring = true` (the snapshot, O-M02-09) + the committed-minimum part of usage revenue once M01 §4.1.11 is built − refunds booked against those streams. **Setup fees (4030) are excluded** (FD-M04) |
| Basis, unit | month, T3M, T12M, FQ; money; flow |
| Edge cases | A model with no recurring stream returns 0 and every metric that divides by it returns `no_denominator` |
| Source | `[H-02 · CONF · ChartMogul "MRR excludes one-time fees like setup charges"; Stripe]`; `[B-46 · CORR]`; `[H-17 · CONF · KBCM]` |
| Used by | M02; MET-216, MET-221 |
| Conflicts | M02 §6 does not say whether setup fees are subscription revenue (§9, X-07) |

#### MET-003 Gross profit and gross margin **[MUST]**

| | |
|---|---|
| Meaning | What is left from revenue after the costs of delivering it, in money and as a share of revenue |
| Formula | `GP(W) = Rev(W) − FN[cost_of_sales](W)`; `GM%(W) = GP(W) ÷ Rev(W)`. Cost of sales is every expense line tagged with that function: cost of goods (5000), services, contractors and partner costs (5010), shrinkage and write-downs (5020), payment and store fees (6800 by default), and direct staff with their burden |
| Basis, unit | month, T3M, T12M, FQ, FY; money and %; rate recomputed on roll-up |
| Edge cases | `Rev ≤ 0` → GM% `no_denominator` or `not_meaningful`. Services shows it as **"delivery margin"** (same ID, a label only) |
| Source | `[C-07 · CONF]`; `[C-01 · CONF · IAS 1.103; a16z #3]`; one definition everywhere (fixes PoC C-3, M-5) |
| Used by | M02 Metrics; M03 Home "realised gross margin" (FD-M05); M04 Home "delivery margin"; packs |
| Conflicts | M03 §6 calls the retail Home KPI "realised gross margin" with a different formula (§9, X-11) |

#### MET-004 EBITDA and EBITDA margin **[MUST]**

| | |
|---|---|
| Meaning | Operating profit before depreciation, amortisation and impairment: the cash-like profit lenders start from |
| Formula | `EBITDA(W) = OperatingProfit(W) + PL[6600](W) + PL[6610](W) + PL[6620](W)` (6620 impairment is LATER, so 0 in V1). Operating profit is M01 §6.4's subtotal (it includes other operating income 4100 and losses 6900). Margin = EBITDA ÷ Rev |
| Basis, unit | month, T12M, FY; money and % |
| Edge cases | Label: "EBITDA (operating profit before depreciation, amortisation and impairment)". Never "operating income" (M01 §6.4) |
| Source | `[G-05 · CORR · IFRS 18.118 via BDO (secondary)]` |
| Used by | MET-501 DSCR; MET-222 Rule of 40; M03 Bank-loan KPI; loan and investor packs |

#### MET-006 Profit before tax and profit for the period **[MUST]** · pass-through

| | |
|---|---|
| Meaning | The bottom lines of the profit and loss statement, and net margin |
| Formula | `PBT(W)` and `Profit(W)` are M01 §6.4's subtotals; net margin = Profit ÷ Rev |
| Basis, unit | month, T12M, FY; money and % |
| Source | `[G-04 · CORR]`; `[G-15 · CORR]` |
| Used by | M02 Bootstrap Home "Monthly profit"; M03 and M04 L1 snapshot ("you make about ৳90,000 a month before tax", which is PBT) |

#### MET-009 Break-even revenue **[MUST]**

| | |
|---|---|
| Meaning | The monthly revenue at which the business makes neither profit nor loss, after interest; the operating version beside it |
| Formula | `CM%(W) = (Rev − VarCost) ÷ Rev`; `BE_after_interest(W) = FixedCost(W) ÷ CM%(W)`; `BE_operating(W) = (FixedCost − PL[7000–7020])(W) ÷ CM%(W)`. **Variable costs** are the lines of these component types: `cost.inventory` (5000, 5020), payment and tender fees (6800), `cost.per_unit`, `cost.percent` and `opex.percent` on a revenue base, and hourly contractor lines. **Fixed costs** are every other expense except income tax (8000), including finance costs. Finance income is not netted |
| Basis, unit | month (Home); FY [SHOULD]; money |
| Edge cases | `CM% ≤ 0` → `not_meaningful` with "at this margin no sales level breaks even". Variable/fixed by component type is a labelled Finioo convention |
| Source | `[J-34 · CONF · ACCA CVP: fixed costs ÷ C/S ratio]`; "break-even after interest" label per the J-34 verdict |
| Used by | M03 L1 card and "Run the shop" KPI; M04 L1 card and Results |

### 3.2 Cash, runway and working capital

#### MET-101 Cash, unconstrained cash and funding gap **[MUST]** · pass-through

| | |
|---|---|
| Meaning | Cash at the end of each month; the cash the plan would have if nobody covered a shortfall (negative when short); and the shortfall itself |
| Formula | `Cash(t) = BS[1000](t)`; `UC(t) = eng.unconstrained_cash(t)`; `Gap(t) = BS[2620](t) = max(0, −UC(t))` |
| Basis, unit | point; money |
| Edge cases | `Cash(t) ≥ 0` always (ID-X04), so **every "lowest cash" and "cash-zero" test reads `UC`, never `Cash`** |
| Source | M01 §6.8, M01-6.21 `[D-34 · CONF · IAS 7.8]`, FD-04 |
| Used by | Everything in §3.2 |

#### MET-102 Net burn **[MUST]**

| | |
|---|---|
| Meaning | Cash consumed by running and investing in the business, before any money raised or borrowed |
| Formula | `NB(W) = max(0, −(CF[operating](W) + CF[investing](W))) ÷ months(W)`. Monthly: W = {t}. Trailing: W = T3M, clamped on the window total (M05-2.8) |
| Basis, unit | month and T3M; money per month; higher is **not** better |
| Edge cases | 0 means "not burning" (status `not_burning` on runway and burn multiple). Interest paid sits in CFO or CFF by the model's policy (V1 templates: operating), so the card names the policy |
| Source | `[H-23 · CONFLICT · a16z #12; Carta]` → **FD-11, accepted in D12** |
| Used by | M02 Raise Home KPI "Net burn"; MET-105 to MET-110, MET-220; M04 runway rule |

#### MET-104 Debt service **[MUST]**

| | |
|---|---|
| Meaning | Interest and loan principal paid, shown on its own line beside burn so a founder sees cash leaving for lenders |
| Formula | `DS_paid(W) = cash interest paid (pay_interest lines) + scheduled principal repaid (repay_principal lines)`. For DSCR the **due** form is used: `eng.debt_service_due = interest_due + principal_due` over all term loans and credit lines (M01-4.43). Credit-line draws and sweep repayments are not debt service |
| Basis, unit | month, T12M, FY; money |
| Source | FD-11 addition (`sources-B-C-H.md` H-23: "Report debt service … on a separate line"); `[J-11 · CORR · S&P §B "cash interest expense plus scheduled principal due"]` |
| Used by | M02 Home and Metrics; MET-501; loan pack |

#### MET-105 Forward runway and cash-zero month **[MUST]**

| | |
|---|---|
| Meaning | How many months the current plan lasts before cash would fall below the founder's minimum, and which month that is |
| Formula | From reference month r (§2.3): the **cash-zero month** `z` is the first t > r with `UC(t) < MinCash` (blank minimum = 0). `Runway = (z − r − 1) + f`, with `f = (UC(z−1) − MinCash) ÷ (UC(z−1) − UC(z))`, a share of the last month (0 ≤ f < 1) assuming cash leaves evenly within it. If `UC(r) < MinCash` already, runway = 0. If no such z exists, `beyond_horizon`: "beyond <last month of the plan>" |
| Basis, unit | forward; months (1 decimal) and a month |
| Edge cases | Never negative; never months × 30 (fixes PoC M-7). Committed credit lines count, because UC is after sweeps up to each limit (M01-6.19). A planned raise counts only in the "Planned raise" scenario. **Property:** with constant net burn and no minimum cash, forward runway equals simple runway (MET-106) |
| Source | `[H-25 · CONFLICT · cfo.ai "names the first month the balance falls below your minimum"; a16z; Carta; Graham]` → FD-11 (D12); the part-month interpolation is ACCA's pro-rata rule `[J-32 · CONF]` applied as Finioo policy (FD-M03) |
| Used by | M02 hero (Raise, Operate), A-RUNWAY; M04 hero sub-line when burning (SB-P6); investor pack |
| Conflicts | M02's examples ("cash runs out in September 2027 (11 months)") count whole months from a different start (§9, X-01) |

#### MET-106 Simple runway **[MUST]**

| | |
|---|---|
| Meaning | The investor's quick check: cash above the minimum divided by the recent monthly burn |
| Formula | `SR(r) = max(0, Cash(r) − MinCash) ÷ NB_T3M(r)`. When fewer than 3 model months exist up to r (always so for a model without actuals), the window is the **next** 3 months r+1 … r+3, labelled "next 3 months' burn" (FD-M03) |
| Basis, unit | point at r over a 3-month burn window; months (1 decimal) |
| Edge cases | `NB = 0` → `not_burning`. Shown beside MET-105, never instead of it |
| Source | `[H-25 · CONFLICT · a16z #12; Carta "$700,000 … runway is 10 months"]` → FD-11 (D12); "above the minimum" and the forward fallback are Finioo policy (FD-M03) |
| Used by | M02 hero context line; investor pack |

#### MET-107 Lowest cash in the next 12 months **[MUST]**

| | |
|---|---|
| Meaning | The tightest point of the coming year, and when it comes |
| Formula | `LC = min over t ∈ r+1 … r+12 of UC(t)`, with the first month it occurs. Shown: if `LC ≥ 0`, the amount; if `LC < 0`, "৳0, short by ৳|LC|" (the funding gap). Credit line drawn that month (`BS[2610]`) beside it |
| Basis, unit | forward 12 months; money and a month |
| Edge cases | Window clipped at the horizon (status noted). Reads UC, not closing cash (ID-X04 would hide every shortfall as 0) |
| Source | `[H-26 · NA-E · cfo.ai; LivePlan MCP "cash low point"; Brixx funding requirement]`; FD-04 |
| Used by | M03 and M04 hero; RT-CASH-LOW, RT-EID-CASH, SD-CASH-LOW |
| Conflicts | M03 §6 and M04 §6 say "minimum of closing cash" (§9, X-12, X-25) |

#### MET-108 Funding need **[MUST]**

| | |
|---|---|
| Meaning | The first month the plan runs short, and the largest unfunded amount |
| Formula | First t > r with `Gap(t) > 0`; `PeakGap = max Gap(t)` over r+1 … horizon, with its month |
| Basis, unit | forward to horizon; month and money |
| Source | M01-6.18, 6.21; FD-04 `[D-34 · CONF]` |
| Used by | M01 "Funding gap present" guardrail; RT-CASH-LOW, SD-CASH-LOW; G1-V1 |

#### MET-109 Raise-by date **[MUST]**

| | |
|---|---|
| Meaning | The month to start raising so the money arrives before cash runs short |
| Formula | `RaiseBy = z − L`, L = 6 months (FD-17, editable policy). `z` from MET-105. If z is beyond the horizon: "no raise needed within the plan". If `RaiseBy ≤ r`, the card says "now: N months late" (the value is still the date) |
| Basis, unit | forward; a month, and months from r |
| Source | `[H-28 · NA-U]` → FD-17 (Finioo policy, BM-14) |
| Used by | M02 Raise Home KPI, gauge tick, A-RAISE-TIMING (alert when `RaiseBy − r < 3`) |

#### MET-110 Raise size **[MUST]**

| | |
|---|---|
| Meaning | How much new money keeps cash above the minimum for N months after the round closes, plus a buffer |
| Formula | For close month c and target N months: `RS = max(0, MinCash − min over t ∈ c … c+N of UC(t) + B)`, with buffer `B = 3 × NB over c+1 … c+N` (window-average net burn, FD-17). Default c: the planned close month (S-F04), else RaiseBy; default N = 18 (the warning level of M02-9.1); the founder may choose 24 |
| Basis, unit | forward; money |
| Edge cases | Window clipped at the horizon (labelled). It is a closed form on Main's series "before interest earned on the new money"; M08's goal seek solves the same target exactly in the "Planned raise" scenario and the card shows that result when available |
| Source | `[H-28 · NA-U · LivePlan "largest deficit in the first 12 months, plus a buffer" (LP §6.6 F13)]` → FD-17 |
| Used by | A-RAISE-TIMING and A-RUNWAY fixes; investor pack "the ask" |

#### MET-111 Default alive (Graham test) **[MUST]**

| | |
|---|---|
| Meaning | If spending stays where it is and revenue keeps growing at its recent pace, does the company reach profit before the money runs out? |
| Formula | Inputs at r: `Rev0`; monthly growth `g`; `Exp0`; `Cash0 = Cash(r)`. Projection for k = 1, 2, …: `Profit(k) = Rev0 × (1 + g)^k − Exp0`; `CashP(k) = Cash0 + Σ_{j≤k} Profit(j)`. **Alive** if the first k with `Profit(k) ≥ 0` comes while `CashP(j) ≥ MinCash` for every j < k; otherwise **dead**, with the month CashP first falls below the minimum. Outputs: alive/dead, the month profit turns positive, the projected low point. With ≥ 3 months of actuals: `Rev0` = revenue of month r, `g` = CMGR of MRR over the last n actual months (n = 3 by default, up to 6 as a setting), `Exp0` = average monthly expenses over those 3 months excluding depreciation, amortisation, income tax and the true-up. Before that: `Rev0` = start-month MRR, `g` = CMGR from S-R06, `Exp0` = start-month expenses on the same basis |
| Basis, unit | forward projection (not the plan's own forecast); status and two months |
| Edge cases | `pre_revenue` when Rev0 = 0; `insufficient_history` when S-R06 is blank and there are fewer than 3 actual months: the hero falls back to runway (FD-40). If g ≤ 0 and Profit(1) < 0 the result is dead. Search stops at 120 months ("not profitable within 10 years" = dead), a labelled policy limit. Only this metric may use the words "default alive" |
| Source | `[H-27 · CORR · Graham 2015: "Assuming their expenses remain constant and their revenue growth is what it has been over the last several months"]`; M02 O-M02-02; "expenses" excluding non-cash items is Finioo's reading (P3B-M02) |
| Used by | M02 Bootstrap hero, Raise Home, A-DEFAULT-ALIVE |

#### MET-113 Credit-line headroom **[MUST]**

| | |
|---|---|
| Meaning | How much of the overdraft or cash-credit line is used |
| Formula | Per line: `Drawn% = BS[2610 sub-account](t) ÷ Limit(t)`; headroom = Limit − drawn. Total: Σ drawn ÷ Σ limits |
| Basis, unit | point; % and money |
| Edge cases | No line, or a limit of 0 → `no_denominator` (the detector stays silent) |
| Source | `[D-32 · CONF · S&P]` (0 ≤ balance ≤ limit) |
| Used by | RT-CASH-LOW, RT-EID-CASH, SD-CASH-LOW (90% policy); M03 Bank-loan KPI |

#### MET-120 Days of sales outstanding (DSO) **[MUST]**

| | |
|---|---|
| Meaning | How many days of revenue customers owe on average |
| Formula | `DSO(W) = D(W) × AvgAR(W) ÷ Rev(W)`, `AR_net(t) = BS[1100](t) − BS[1110](t) − VATcontent_AR(t)` (receivables net of the loss allowance and of the VAT or sales tax inside them, EG-M02). Unbilled receivables (1120) and contract assets (1130) are shown beside it, never inside it (FD-M06) |
| Basis, unit | month (Home KPI) and FY (packs); days (1 decimal) |
| Edge cases | Rev ≤ 0 → `no_denominator`/`not_meaningful` |
| Source | `[F-09 · CORR · CFA ratios 5–6: total revenue ÷ average receivables; VAT mismatch noted]` |
| Used by | M04 Home "Manage cash"; M03 and M04 Results; packs |

#### MET-121 Days of inventory on hand (DIO) **[MUST]**

| | |
|---|---|
| Meaning | How many days of stock the business holds |
| Formula | `DIO(W) = D(W) × AvgInv(W) ÷ InvUsed(W)`, `InvUsed = PL[5000] + PL[5020]` (goods sold plus shrinkage and write-downs: the inventory recognised as an expense). Payment fees and other cost-of-sales lines are not in the denominator |
| Basis, unit | month and FY; days |
| Edge cases | No inventory modelled → 0 inside the cash conversion cycle (M05-2.4) |
| Source | `[F-09 · CORR · CFA ratio 8]`; `[F-13 · CONF · IAS 2.34]` (write-downs are expensed inventory) |
| Used by | MET-123; M03 Results and stock chart |
| Conflicts | M03 §6 says "÷ cost of sales", which in M03 includes card fees (§9, X-13) |

#### MET-122 Days of payables (DPO) **[MUST]**

| | |
|---|---|
| Meaning | How many days of purchases the business owes its suppliers |
| Formula | `DPO(W) = D(W) × AvgAP_net(W) ÷ Purch(W)`; `AP_net = BS[2000] − creditable input VAT inside it (EG-M02)`; `Purch(W)` = every amount credited to trade payables (2000) in W, net of creditable input VAT: inventory, non-payroll operating costs, contractor invoices and gateway-charged fees (FD-M06). Capex payables (2010) and payroll are excluded on both sides |
| Basis, unit | month and FY; days |
| Source | `[F-09 · CORR · CFA ratio 9–10: purchases ÷ average trade payables]`; M03 O-M03-03 (VAT basis); the "all supplier purchases" base is Finioo policy |
| Used by | MET-123; M03 Results; RT-CCC |

#### MET-123 Cash conversion cycle **[MUST]**

| | |
|---|---|
| Meaning | Days between paying suppliers and collecting from customers; negative means suppliers fund the stock |
| Formula | `CCC(W) = DIO(W) + DSO(W) − DPO(W)`, all three on the same window |
| Basis, unit | month and FY; days |
| Edge cases | `null` only if DSO or DPO is null for a business that has that balance (M05-2.4 otherwise) |
| Source | `[F-09 · CORR · CFA ratio 11]` |
| Used by | M03 Home "Run the shop" KPI; RT-CCC; loan pack |

### 3.3 SaaS

#### MET-201 MRR **[MUST]**

| | |
|---|---|
| Meaning | Monthly recurring revenue at the end of the month, normalised to a month, excluding VAT |
| Formula | `MRR(t) = Σ streams eng.mrr_close(t)` (M01 §4.1.4: active paying customers × current monthly-normalised term price, including seats and expansion factors, plus committed usage minimums once built) `+ Σ recurring revenue.direct lines' monthly amount ex-VAT` (the labelled snapshot item, O-M02-09) |
| Basis, unit | point; money per month; stock ("as at") |
| Edge cases | Free and trial users carry 0. One-off fees, services, usage overage and GMV are excluded. While the snapshot is on: status `snapshot` on every metric that needs customer detail |
| Source | `[H-02 · CONF · ChartMogul; Stripe "exclude any taxes…, any subscribers on free plans, and any metered … products"; a16z #2]`; `[B-46 · CORR]` |
| Used by | M02 Home (Bootstrap), Metrics, investor pack; MET-202, 203, 210 |

#### MET-202 ARR (run-rate) **[MUST]**

| | |
|---|---|
| Meaning | MRR expressed as a year |
| Formula | `ARR(t) = 12 × MRR(t)`, labelled "ARR (run-rate)"; while the snapshot is on, "from the MRR you told us" |
| Basis, unit | point; money per year |
| Source | `[H-03 · CONF · Skok "Annualized Run Rate = MRR x 12"; ChartMogul]` |
| Used by | M02 Raise Home KPI, investor pack; MET-220, MET-222 |

#### MET-203 MRR bridge, net new MRR and net new ARR **[MUST]**

| | |
|---|---|
| Meaning | Why MRR moved: new, expansion, reactivation, contraction, churn and exchange rates |
| Formula | Components are the engine's bridge outputs (ID-10 closes them exactly): `MRR_close = MRR_open + New + Expansion + Reactivation − Contraction − Churned + FX`. The snapshot item appears only as an opening and closing amount with no movements. `NetNewMRR(t) = New + Expansion + Reactivation − Contraction − Churned` (FX excluded, M05-2.30). `NetNewARR(W) = 12 × Σ_W NetNewMRR` |
| Basis, unit | month (bridge), FQ and T3M (net new ARR); money |
| Edge cases | Conversions out of free or trial plans are **New**, labelled (P3B-11) |
| Source | `[H-04 · CONF · Stripe; ChartMogul; Hsu]`; `[H-05 · CONF]` |
| Used by | M02 `WaterfallChart`, investor pack, Raise Home (via burn multiple); MET-220, 223 |

#### MET-204 Customer counts **[MUST]** · pass-through

| | |
|---|---|
| Meaning | Paying customers, all users (free and trial included), new paying customers and new users |
| Formula | `eng.paying_close`, `eng.users_close`, `eng.new_paying`, `eng.new_users` (M01-4.18) |
| Basis, unit | point (counts) and month (new); customers, shown rounded (FD-14) |
| Source | `[B-09 · CONF]`, `[B-13 · NA-E]` |
| Used by | M02 Home (B2C), Metrics; denominators of MET-210, 213, 214 |

#### MET-206 Gross MRR churn **[MUST]**

| | |
|---|---|
| Meaning | The share of opening MRR lost to cancellations and downgrades, per month |
| Formula | `GMC(W) = Σ_W (Churned + Contraction) ÷ Σ_W MRR_open`, a monthly rate as a ratio of totals. W = month for display, T12M for LTV (the 12 months catch every annual renewal) |
| Basis, unit | month, T12M; % per month |
| Edge cases | `Σ MRR_open = 0` → `no_denominator` |
| Source | `[H-07 · CONF · Janz 2015; Stripe "churned MRR plus total contraction MRR"; a16z #11]` |
| Used by | MET-217 LTV; M02 Metrics |

#### MET-208 Gross revenue retention (GRR) **[MUST]**

| | |
|---|---|
| Meaning | Of the MRR paying customers had 12 months ago, how much is still there, counting only losses (no upsell) |
| Formula | `GRR(t) = AnchorMRR_capped(t) ÷ MRR_paying(t − 12)`, where the anchor cohort is every paying customer at the end of t − 12, followed to t with no new customers and no reactivations, each customer's MRR capped at its MRR at t − 12 (EG-M01) |
| Basis, unit | T12M cohort; %; ≤ 100% |
| Edge cases | Needs t − 12 ≥ −1 (the opening position may anchor); MRR(t − 12) = 0 → `no_denominator`; snapshot → `snapshot`; actual months without cohort data → `insufficient_history` (M05-2.26) |
| Source | `[H-11 · CONF · SaaS Capital "set each customer's 2024 MRR to be less than or equal to their 2023 MRR"; KBCM; BVP]` |
| Used by | M02 investor pack; A-CHURN (B2B, < 90%) |

#### MET-209 Net revenue retention (NRR) **[MUST]**

| | |
|---|---|
| Meaning | Of the MRR paying customers had 12 months ago, how much they pay now, upsell included |
| Formula | `NRR(t) = AnchorMRR(t) ÷ MRR_paying(t − 12)`: the same anchor cohort as GRR without the cap, so expansion, upgrades and price rises count. Customers in free or trial plans at t − 12 are not in the cohort, so their later conversions are New MRR, not retention. Monthly NRR `1 + (Expansion − Contraction − Churned) ÷ MRR_open` is shown only as a labelled diagnostic, never × 12 |
| Basis, unit | T12M cohort; % |
| Edge cases | As GRR |
| Source | `[H-12 · CONF · SaaS Capital "MRR in December of 2024 only from customers who were customers in December 2023 ÷ total MRR in December 2023"; KBCM]` |
| Used by | M02 investor pack, Operate Home (B2B, SHOULD), FD-44's NRR framing |

#### MET-210 ARPA **[MUST]**

| | |
|---|---|
| Meaning | Average MRR per paying account |
| Formula | `ARPA(t) = MRR(t) ÷ Paying_close(t)`, snapshot excluded from both; **new-customer ARPA** over W = `Σ_W New MRR ÷ Σ_W NewPaying` |
| Basis, unit | point (ARPA), window (new-customer ARPA); money per account per month |
| Edge cases | No paying accounts → `no_denominator`; snapshot only → `snapshot` |
| Source | `[H-13 · CONF · ChartMogul "sum of all your customers' MRR / number of customers"]` |
| Used by | MET-217, 219; M02 Metrics |

#### MET-213 Blended CAC **[MUST]**

| | |
|---|---|
| Meaning | Fully loaded sales and marketing cost per new paying customer |
| Formula | `CAC_b(W) = FN[sales_and_marketing](W) ÷ Σ_W NewPaying`: paid media (6100), sales and marketing salaries with burden, bonuses and commissions, and any other line tagged sales and marketing (tools, events, depreciation of their equipment) |
| Basis, unit | month and T3M (display); FQ (payback); T12M (LTV:CAC); money per customer |
| Edge cases | No new paying customers → `no_denominator`. Never an input (fixes PoC H-1). Skok's early-stage "count only part of the salaries" is not applied |
| Source | `[H-14 · CONF · Skok "Sum of all Sales & Marketing expenses / No of new Customers Added"; a16z #8; KBCM "fully-loaded S&M"]` |
| Used by | M02 Operate Home (via payback), Metrics, investor pack; A-CAC-PAYBACK |
| Conflicts | M02 §6 counts "S&M tools", but `opex.tools` is one line on all heads with one function (§9, X-05; EG-M05) |

#### MET-214 Paid CAC **[MUST]**

| | |
|---|---|
| Meaning | Total acquisition cost per customer won through paid channels, so organic customers do not flatter it |
| Formula | `CAC_p(W) = FN[sales_and_marketing](W) ÷ Σ_W NewPaying_paid`, where paid channels are every acquisition mode except organic and referral (FD-M11). With free or trial plans, `NewPaying_paid` needs channel attribution through those plans (M01-4.28, EG-06 SHOULD); until then it is `insufficient_history` with "needs channel attribution", unless every linked channel is paid |
| Basis, unit | As MET-213 |
| Source | `[H-15 · CORR · a16z #8 "total acquisition cost/ new customers acquired through paid marketing"]` |
| Used by | M02 investor pack ("CAC blended and paid") |

#### MET-216 Subscription gross margin **[MUST]**

| | |
|---|---|
| Meaning | Gross margin on the recurring business, the margin LTV and payback use |
| Formula | `SubGM(W) = (RecRev(W) − SubCOGS(W)) ÷ RecRev(W)`. `SubCOGS` = cost of sales less lines that serve non-recurring streams (EG-M04, SHOULD). **MUST fallback:** all cost of sales, labelled "all cost of sales counted against subscriptions" (FD-M04) |
| Basis, unit | month, T3M (payback), T12M (LTV); % |
| Source | `[H-17 · CONF · KBCM "subscription gross margin"; Skok]` |
| Used by | M02 Bootstrap Home KPI, Metrics; MET-217 to 219; LTV:CAC band |

#### MET-217 LTV, discounted and simple **[MUST]**

| | |
|---|---|
| Meaning | The gross profit an average paying account brings over its life: headline discounted at 10% a year, the undiscounted figure beside it |
| Formula | `LTV_disc(t) = ARPA(t) × SubGM_T12M ÷ (c + d)`; `LTV_simple(t) = ARPA(t) × SubGM_T12M ÷ c`, with `c = GMC_T12M` (MET-206) and `d = 1.10^(1/12) − 1 = 0.7974%` a month (BM-13) |
| Basis, unit | point ARPA with T12M margin and churn; money |
| Edge cases | Windows shorter than 12 months use the months available if ≥ 3 ("from N months"), else `insufficient_history`. `c = 0` → simple is `no_denominator` ("no churn yet: undiscounted LTV is unbounded"); discounted stays finite. A negative margin gives a negative LTV, shown (each customer loses money), with no band. Labelled "forecast-based" when the window has no actual months |
| Source | `[H-18 · CONFLICT · Skok 2015 "We recommend using a 10% discount rate"; a16z #5 "present value"]` → FD-12 |
| Used by | M02 Metrics, investor pack (both variants) |

#### MET-218 LTV:CAC **[MUST]**

| | |
|---|---|
| Meaning | Lifetime gross profit per customer over the cost to win one |
| Formula | `LTV_disc ÷ CAC_b(T12M)` and `LTV_simple ÷ CAC_b(T12M)`, each labelled with its LTV variant |
| Basis, unit | as MET-217; multiple |
| Edge cases | CAC null → `no_denominator`. The Skok band (3 × SubGM on the simple variant, only when SubGM ≥ 80%) is `suppressed` until the model has actuals; the value itself is shown with "Skok: relevant once growth is repeatable" |
| Source | `[H-20 · CORR · Skok "assumes … the simpler LTV formula … and a Gross Margin of 80% or higher"]` |
| Used by | M02 investor pack; A-LTV-CAC (SHOULD) |

#### MET-219 CAC payback **[MUST]**

| | |
|---|---|
| Meaning | Months of gross profit from a new customer needed to recover what it cost to win |
| Formula | `Payback(W) = CAC_b(W) ÷ (NewARPA(W) × SubGM(W))`. W = T3M for cards (fewer months: "from N months"), FQ for the detector and the quarterly chart |
| Basis, unit | T3M, FQ; months (1 decimal) |
| Edge cases | `NewARPA × SubGM ≤ 0` → `not_meaningful` ("never pays back at this margin") |
| Source | `[H-21 · CONF · Skok "CAC / (Avg MRR per Customer × Gross Margin %)"; KBCM]` |
| Used by | M02 Operate Home, Metrics, investor pack; A-CAC-PAYBACK |
| Conflicts | The Bessemer bands A-CAC-PAYBACK uses measure an aggregate payback on net new ARR (§6, I-04) |

#### MET-220 Burn multiple **[MUST]**

| | |
|---|---|
| Meaning | Cash burned for each dollar or taka of new ARR added |
| Formula | `BMx(W) = max(0, −Σ_W (CFO + CFI)) ÷ NetNewARR(W)`, W = fiscal quarter (detector, pack) and T3M (Home card) |
| Basis, unit | FQ, T3M; multiple (×) |
| Edge cases | Burn 0 → `not_burning`. Opening ARR = 0 and net new ARR = 0 → `pre_revenue`. Net new ARR ≤ 0 with burn > 0 and opening ARR > 0 → `no_growth` (feeds A-BURN-NO-GROWTH). Snapshot ARR → `snapshot` |
| Source | `[H-24 · CONF · Sacks "Burn Multiple = Net Burn / Net New ARR"]`; net burn per FD-11 |
| Used by | M02 Raise Home KPI, investor pack; A-BURN-MULTIPLE, A-HIRE-TIMING, A-BURN-NO-GROWTH |

#### MET-224 Growth rates **[MUST]**

| | |
|---|---|
| Meaning | Month-on-month, year-on-year and compound monthly growth of any series |
| Formula | `MoM = X(t) ÷ X(t−1) − 1`; `YoY = X(t) ÷ X(t−12) − 1` for stocks and run-rates, `X(T12M ending t) ÷ X(T12M ending t−12) − 1` for flows; `CMGR_n = (X(t) ÷ X(t−n))^(1/n) − 1` |
| Basis, unit | as named; % |
| Edge cases | Base ≤ 0 → `no_denominator`/`not_meaningful` (never cfo.ai's `iferror(…, 0)`). Pre-start months are never read as 0 (`insufficient_history`), except S-R06, a declared founder input |
| Source | `[H-31 · CONF · a16z #10 "CMGR = (Latest Month/ First Month)^(1/# of Months) -1"]` |
| Used by | MET-111 (g), MET-222; M02 investor pack "growth"; M03 "net sales vs last year" |

### 3.4 Retail

#### MET-301 Net sales by category and branch **[MUST]** · pass-through

| | |
|---|---|
| Meaning | Sales excluding VAT, per category line and per branch item |
| Formula | MET-001 by component instance (category) and dimension item (branch); the total equals MET-001 |
| Basis, unit | month, FYTD, T12M; money |
| Source | `[B-07 · NA-E]`, `[E-19, E-20 · CONF]` (net of VAT) |
| Used by | M03 Home, Results, loan pack |

#### MET-302 Gross margin by category and branch **[MUST]**

| | |
|---|---|
| Meaning | Each category's gross profit after goods, shrinkage and its own payment fees, so the categories add up to the statement |
| Formula | `GP_cat(W) = NetSales_cat − PL[5000]_cat − PL[5020]_cat − PL[6800]_cat − other cost-of-sales lines of that category`; `GM_cat = GP_cat ÷ NetSales_cat`. Payment fees are per category line already (M01-7.24b). A sub-line shows **goods margin after shrinkage**, `(NetSales − COGS − shrinkage) ÷ NetSales` (M01 revision 6's label). `Σ GP_cat + unassigned cost of sales = GP` (MET-003) |
| Basis, unit | month, T12M; money and % |
| Source | `[C-07 · CONF]`; `[C-01 · CONF]`; FD-M05 |
| Used by | M03 Results `BarChart` (US context bands RB-01, RB-02); RT-MARGIN; loan pack |
| Conflicts | M03 §6 names it "realised gross margin" and leaves payment fees out (§9, X-11) |

#### MET-304 Shrinkage rate **[MUST]**

| | |
|---|---|
| Meaning | Stock lost or written off, at cost, as a share of the category's net sales |
| Formula | `Shrink%_cat(W) = PL[5020]_cat(W) ÷ NetSales_cat(W)` |
| Basis, unit | month, T12M; % |
| Edge cases | Measured **at cost**; RB-04 (NRF) does not state its basis, and the card says so |
| Source | `[NEW F-17 · NA-U]` (P3B-07); RB-04 basis note (M03-5.4) |
| Used by | M03 Results, loan pack "margins and shrinkage" |

#### MET-305 Branch contribution **[MUST]**

| | |
|---|---|
| Meaning | What a branch earns before head-office costs, depreciation, interest and tax |
| Formula | Per branch item b: `NetSales_b − COGS_b − shrinkage_b − payment fees_b − branch staff (wages, burden, bonus and festival-bonus accruals)_b − rent and rent-advance expense_b − utilities and generator_b − other lines on item b`. Lines without a branch item are head office and are excluded, as are depreciation, finance costs and tax |
| Basis, unit | month, T12M; money; labelled "before head office" |
| Source | `[NEW · NA-E]` (arithmetic on the `branch` dimension; "four-wall" naming not used, no source) |
| Used by | M03 Results by branch (Multi-branch), New-branch KPI; MET-306 |

#### MET-306 Branch payback and branch investment **[MUST]**

| | |
|---|---|
| Meaning | When a new branch has earned back what it cost to open |
| Formula | `Invest_b` = branch capex at cost (excluding creditable VAT, which comes back through the VAT return) + deposits paid + rent advance paid + the branch's inventory build in its first month (Δ`BS[1200]_b`). Months m = 1, 2, … from the branch's first active month: `Cum(m) = Σ_{k≤m} Contribution_b(k) − Invest_b`; payback is the first m* with `Cum(m*) ≥ 0`, reported as `(m* − 1) + (−Cum(m* − 1) ÷ Contribution_b(m*))` |
| Basis, unit | forward from the branch's opening; months (1 decimal); investment in money (the `CostBreakdown`) |
| Edge cases | Not reached by the horizon → `beyond_horizon` with the cumulative position at the last month. Labelled "contribution basis, not full cash flow: working capital beyond opening stock, tax and head-office costs are excluded" |
| Source | `[J-32 · CONF · ACCA pro-rata]` applied to MET-305 (M03 §6) |
| Used by | M03 New-branch KPI, RT-BRANCH-PAYBACK (SHOULD), new-branch case |
| Conflicts | M03 §6 does not say whether capex includes creditable VAT (§9, X-16) |

### 3.5 Services

#### MET-401 Available hours **[MUST]** · pass-through

| | |
|---|---|
| Meaning | Hours the delivery team and billable contractors could work |
| Formula | Per role pool: `Σ billable FTE × hours_per_FTE` (contractors flagged billable included, at the role's planned share once M04 EG-S01 ships) |
| Basis, unit | month; hours |
| Source | `[B-04 · CONF]`; M04 EG-S01 |
| Used by | MET-402, 406, 407 |

#### MET-402 Utilisation **[MUST]**

| | |
|---|---|
| Meaning | The share of available hours actually delivered to clients |
| Formula | `Util(W) = Σ_W delivered client hours ÷ Σ_W available hours`, by role and in total; delivered hours include rate-0 hours lines (M04-3.11). The input that caps capacity is called **planned billable share**, never "utilisation" (FD-M09) |
| Basis, unit | month, next 3 months (gauge), FY; %; rate recomputed on roll-up |
| Edge cases | Hard bound ≤ 100% (M01 §6.10) |
| Source | M01 §4.1.3 output `[B-44 · NA-E]`; SPI's definition "the percentage of available consultant time that is charged to clients" (SB-03, secondary) |
| Used by | M04 Home `Gauge`, SD-UTIL-LOW, SD-UTIL-HIGH, plan pack |
| Conflicts | M01 §4.1.3 uses one name for the input and the output (M04 G-2; §9, X-20) |

#### MET-403 Unmet hours and FTE needed **[MUST]**

| | |
|---|---|
| Meaning | Work the team had to turn away, and the people needed to cover the demand |
| Formula | `Unmet_r(t) = Σ demand − Σ delivered` (by line and role); `FTEneeded_r(t) = ceil(Σ demand_r ÷ (hours_per_FTE × planned share_r))` (whole people, FD-14) |
| Basis, unit | month; hours and people |
| Source | `[C-31 · NA-E]`; `[B-44 · NA-E]` |
| Used by | M04 Plan-hiring KPI; SD-UTIL-HIGH, SD-HIRE-AHEAD |

#### MET-404 Effective bill rate **[MUST]**

| | |
|---|---|
| Meaning | What each delivered hour actually earned |
| Formula | Per client: `client revenue (hourly + contract revenue recognised) ÷ client delivered hours`. Total: the same over clients that have delivered hours. When any contract client has no hours line, the total uses hourly lines only and is labelled "hourly lines only" (M04 G-8) |
| Basis, unit | month, T12M; money per hour |
| Edge cases | No delivered hours → `no_denominator` |
| Source | `[NEW · NA-E]` (O-M04-07) |
| Used by | M04 Home "Manage cash", SD-UNDERPRICED |

#### MET-406 Cost per available hour and per billable hour **[MUST]**

| | |
|---|---|
| Meaning | What an hour of a role costs, and what a sold hour must cover |
| Formula | `CPAH_r = loaded cost_r ÷ available hours_r`, loaded = salaries + burden + performance-bonus and festival-bonus accruals of role r + billable contractors on r (M04 EG-S10). `CPBH_r = CPAH_r ÷ planned share_r` |
| Basis, unit | month; money per hour |
| Source | `[NEW · NA-E]` (M04 §6) |
| Used by | SD-UNDERPRICED; MET-407 |

#### MET-407 Contribution per client and bench cost **[MUST]**

| | |
|---|---|
| Meaning | Each client's revenue less the team time it used, and the cost of team time nobody used |
| Formula | `Contribution_c = client revenue − Σ_r client delivered hours_r × CPAH_r − client receipt fees`; `Bench = Σ_r (available − delivered hours)_r × CPAH_r`. Identity: `Σ_c Contribution_c − Bench = Rev − FN[cost_of_sales]` (T-M04-09) |
| Basis, unit | month, T12M; money; labelled "team cost shared by hours worked" |
| Source | `[NEW · NA-E]`; `[H-33 · CONF · a16z contribution]`; M04 FD-S12 |
| Used by | M04 Results, plan pack |

#### MET-408 Backlog and months of cover **[MUST]**

| | |
|---|---|
| Meaning | Signed work not yet earned, and how many months of revenue it covers |
| Formula | `Backlog(t) = Σ signed contract rows (V − revenue recognised to date)`, excluding expected renewals and hourly work (M04 EG-S04); `Cover(t) = Backlog(t) ÷ average total revenue of t+1 … t+3` (Finioo policy) |
| Basis, unit | point; money and months |
| Source | IFRS 15.120 "remaining performance obligations" as the concept, paragraph text unread (P3B-S08) |
| Used by | M04 Plan-hiring KPI, plan pack |

#### MET-409 Client concentration **[MUST]**

| | |
|---|---|
| Meaning | How much revenue depends on the biggest client, and on the top three |
| Formula | Over T12M ending t: `Top1 = max_c Rev_c ÷ Rev`, `Top3 = Σ of the three largest Rev_c ÷ Rev`, where c ranges over the **named client slots only**: the "All other clients" slot (`c_other`) and pipeline deals are never a client |
| Basis, unit | T12M (forecast months included, labelled); % |
| Edge cases | Fewer than 2 named clients → the KPI shows "name your main clients" |
| Source | Arithmetic `[NA-E]`; the 10% line is IFRS 8.34 (SB-05) |
| Used by | M04 Home KPI, SD-CONCENTRATION |
| Conflicts | M04 §6 does not exclude `c_other` (§9, X-23) |

#### MET-410 Foreign-currency revenue share **[MUST]**

| | |
|---|---|
| Meaning | The share of revenue priced in a currency other than the functional one |
| Formula | `Σ revenue of lines priced in a foreign currency ÷ Rev`, month and T12M |
| Basis, unit | %; shown on Home only when above 0 |
| Source | `[C-12 · CONF · IAS 21.21–22]` |
| Used by | M04 Home KPI, SD-FX (SHOULD) |

### 3.6 Lending and coverage

#### MET-501 DSCR, Bangladesh Bank form **[MUST]**

| | |
|---|---|
| Meaning | Whether a year's operating earnings cover the loan payments due in it |
| Formula | `DSCR_FY = EBITDA_FY ÷ (interest_due_FY + principal_due_FY)`, summed over **all** term loans and credit lines (existing and planned) from `eng.debt_service_due` (M01-4.43). Credit-line draws and sweep repayments are excluded. **Minimum DSCR** = the lowest complete fiscal year with debt service above 0. A partial first year is shown separately and excluded from the minimum unless debt service falls in it |
| Basis, unit | FY; multiple (2 decimals, "×") |
| Edge cases | No debt service → `no_denominator`, shown "no loans". Negative EBITDA gives a negative DSCR, shown. "Principal due" is read as principal falling due in the same fiscal year; Bangladesh Bank's rating spreadsheet uses "current maturities of long-term debt", which may mean the next 12 months (FD-M07) |
| Source | `[J-08 · CORR · BB ICRRS v2.0 §2.2 "EBITDA/Debts to be Serviced"; 2005 manual "EBITDA/Total Interest+CMLTD"]`; `[J-11 · CORR · all debt service]`; `[J-10 · CONFLICT]` (minimum primary; mean and median labelled, SHOULD) |
| Used by | M03 Bank-loan KPI, RT-DSCR, loan pack; M04 Bank-loan purpose (SHOULD) |

### 3.7 People

#### MET-601 Headcount and FTE **[MUST]** · pass-through

| | |
|---|---|
| Meaning | Employees on the last day of the month, their FTE, and contractor FTE shown apart |
| Formula | `eng.headcount_month_end`, `eng.fte`, `eng.contractor_fte` by role, function and branch |
| Basis, unit | point; people (FTE 1 decimal) |
| Source | `[C-17 · NA-U]` (month-end headcount), M01 §4.4 |
| Used by | Hiring plans in every pack; MET-602, 603 |

#### MET-602 Revenue per billable FTE **[MUST]**

| | |
|---|---|
| Meaning | Revenue earned for each person who delivers billable work |
| Formula | `Rev(T12M) ÷ mean month-end billable FTE over the same 12 months`; billable FTE = delivery employees + contractors flagged billable |
| Basis, unit | T12M; money per FTE per year |
| Edge cases | Fewer than 12 months → "from N months", annualised by × 12 ÷ N and labelled |
| Source | `[H-32 · NA-U]` UNVERIFIED (no originator); SB-04 as context |
| Used by | M04 Plan-hiring KPI |

### 3.8 [SHOULD] and [LATER] metrics

| ID | Metric | Formula (engine terms) | Basis, unit | Source | Used by | Tag |
|---|---|---|---|---|---|---|
| MET-005 | Operating profit and margin | M01 §6.4 subtotal; ÷ Rev | month, FY; % | `[G-04 · CORR]` | MET-114 | SHOULD |
| MET-007 | Effective tax rate | `PL[8000] ÷ PBT`, with "turnover tax binding" when the BD turnover tax exceeds regular tax | FY; % | `[E-12 · CORR]` | M03 Results | SHOULD |
| MET-008 | Free cash flow | `CF[operating] − CFout[capex lines]`; labelled with formula and the interest-paid policy | month, FY; money | `[G-16 · NA-U]` (P3B-M09) | Rule of 40 option | SHOULD |
| MET-010 | Cash break-even month | First month where cumulative operating cash inflows ≥ cumulative operating outflows + debt service; named "cash break-even month (after debt service)" | forward; month | `[J-35 · NA-U]` (P3B-M10) | M03 new-branch case | SHOULD |
| MET-011 | Expense mix by function | `FN[f] ÷ Σ FN` | month, FY; % | `[G-06 · CONF]` | `DonutChart` | SHOULD |
| MET-103 | Gross burn | `CFout[operating] + CFout[investing]`, per month and T3M | money | FD-11 `[H-23]` | M02 Metrics | SHOULD |
| MET-112 | Plan survives without new funding | Re-run of the scenario with every equity, SAFE and new-loan inflow after r switched off; "survives" if no funding gap to the horizon. Never called "default alive" | forward; status | `[H-27 · CORR]` (second indicator) | M02 (named indicator) | SHOULD (needs a derived scenario from M08, §8.1 note) |
| MET-114 | Cash conversion | `CFO ÷ operating profit` ("cash to income"); `CFO ÷ profit` only as a labelled variant; `not_meaningful` when operating profit ≤ 0 | FY, T12M; ratio | `[J-22 · CORR · CFA (secondary)]` | M04 Results | SHOULD |
| MET-124 | Inventory turnover | `InvUsed ÷ average inventory` | FY, T12M; × | `[F-09 · CORR · CFA ratio 7]`, `[J-23 · CONF]` | M03 Results | SHOULD |
| MET-205 | Logo churn | `Σ_W churned paying customers ÷ Σ_W Paying_open`; free-user leave rate separate | month; % | `[H-06 · CONF · a16z #11]` | M02 `ComboChart` | SHOULD |
| MET-207 | Net MRR churn | `Σ (Churned + Contraction − Expansion) ÷ Σ MRR_open`; always beside gross | month; % | `[H-08 · CONF]` | M02 Metrics | SHOULD |
| MET-211 | ARPU | `Rev ÷ average users` (all users) | month; money | `[H-13 · CONF · a16z]` | M02 B2C | SHOULD |
| MET-212 | Trial conversion; free-to-paid rate | Converters ÷ trial users reaching term end; moves out of `free` ÷ opening free users | month; % | NEW H-37, H-38 `[NA-E]` (P3B-M06) | M02 `FunnelChart` | SHOULD |
| MET-215 | CPA by channel (B2C: cost per sign-up) | `spend_c ÷ new_customers_c` | month; money | `[B-24 · CONF]`, `[H-15 · CORR]` | M02 Build cards | SHOULD |
| MET-221 | Magic number | `(RecRev_Q − RecRev_{Q−1}) × 4 ÷ FN[sales_and_marketing]_{Q−1}` | FQ; × | `[H-22 · CONFLICT]` → FD-20 | M02 Metrics | SHOULD |
| MET-222 | Rule of 40 | `YoY growth of ARR (run-rate) + EBITDA margin (T12M)`; FCF-margin option; scale note when ARR < $50M equivalent | T12M; % | `[H-29 · CONFLICT]` → FD-13 | M02 Metrics | SHOULD |
| MET-223 | Quick ratio (incl. reactivation) | `(New + Expansion + Reactivation) ÷ (Churned + Contraction)`, over the month and T3M | month; × | `[H-30 · CONFLICT]` → FD-21 | M02 Metrics | SHOULD |
| MET-225 | Bookings, billings and deferred revenue | Contract bookings (M01 §4.1.5), new bookings TCV/ACV (EG-07); billings; `Billings − Revenue = ΔDeferred revenue` | month; money | `[H-34 · CONF · a16z]`, `[H-35 · CONF]` | M02 Metrics | SHOULD |
| MET-226 | Cohort retention matrix | From actual cohorts only (M10), never synthesised | — | `[H-36 · CONF]` | — | LATER |
| MET-303 | Shelf margin and markup | `GM = markup ÷ (1 + markup)` shown both ways on the input | point; % | `[NEW F-16, B-49 · NA-E]` | M03 Build cards | SHOULD |
| MET-307 | Average basket | `NetSales_b ÷ till transactions_b` (`kpi.transactions`) | month; money | `[NEW · NA-E]` | M03 Results | SHOULD |
| MET-308 | Sales per square foot | `NetSales_b ÷ selling area_b` | month; money | `[NEW · NA-U]` (P3B-R06) | M03 Results | SHOULD |
| MET-309 | GMROI | Gross margin ÷ average inventory at cost | — | No source read (P3B-M07) | — | LATER |
| MET-405 | Realisation | `Rev ÷ (delivered hours × rate card)`, only with a rate card; "against your rate card" | month; % | `[NEW · NA-E]` (P3B-S10) | M04 Results | SHOULD |
| MET-411 | Margin by service line | Roles grouped into lines; contract revenue shared by delivered hours, labelled | month; % | `[NEW · NA-E]` | M04 Results | SHOULD |
| MET-502 | Interest coverage | `EBIT ÷ interest expense` (EBIT = operating profit) | FY; × | `[J-14 · CONF · BB ICRRS]` | Loan pack | SHOULD |
| MET-503 | Current and quick ratio | `CA ÷ CL`; quick = `(cash + receivables) ÷ CL` (CFA, not "CA − inventory") | point; × | `[J-19 · CORR · CFA ratios 1–2]` | M03 loan pack | SHOULD |
| MET-504 | Debt to equity | `(BS[2600] + BS[2610]) ÷ equity`; funding gap shown apart, never counted as debt | point; × | `[J-20 · CONF · CFA ratio 31]` | M03 loan pack | SHOULD |
| MET-505 | DSCR, CFADS form | `(EBITDA − tax paid − Δworking capital − maintenance capex) ÷ debt service` | FY; × | `[J-09 · CONF · S&P]`, FD-07 | M09, hospital template | LATER |
| MET-603 | Revenue per employee | `Rev(T12M) ÷ mean month-end headcount` | T12M; money | `[H-32 · NA-U]` | M02 Metrics | SHOULD |

**Considered and not catalogued:** customer retention rate (H-09, no authority; it equals 1 − logo churn + reactivated ÷ opening in Finioo's roll-forward, so it adds nothing), non-renewal rate (H-10, no authority), lagged CAC (H-16, no authority; lag 0 is the definition), contribution per customer (H-33: no template shows it), ACV:CAC (H-35, LATER in the catalogue), ROE, ROA and ROCE (J-21: no V1 template shows them).

---

## 4. Founder decisions

Answer each with **"Yes"** or **"Change to: …"**. Cost: **S** up to 2 days, **M** 3–7 days, **L** more than 7 (founder with Claude).

### 4.1 Summary

| ID | Question in plain words | Recommendation | Cost | Tag |
|---|---|---|---|---|
| FD-11 | Which burn and runway are headlined? | **Decided in D12.** M05 specifies it: net burn before financing; forward runway with part-months; simple runway beside it; debt service on its own line | S | MUST |
| FD-12 | How is customer lifetime value calculated? | Discounted at 10% a year as the headline, undiscounted beside it, on 12 months of churn; no 60-month cap | S | MUST |
| FD-13 | Which Rule of 40? | Run-rate ARR growth + EBITDA margin (12 months); free-cash-flow margin as an option | S | SHOULD |
| FD-17 | How early to raise, and how big a buffer? | Raise 6 months before cash runs short; add 3 months of burn to the round; editable policy | S | MUST |
| FD-20 | Which magic number? | Leckie's: recurring revenue growth × 4 ÷ last quarter's S&M; 0.75 | S | SHOULD |
| FD-21 | Does the quick ratio count win-backs? | Yes, labelled "incl. reactivation" | S | SHOULD |
| FD-M01 | Which metrics must work in the first release? | Those a MUST detector, Home element or pack reads (54); the rest SHOULD | S (saves ~M) | MUST |
| FD-M02 | How are GRR and NRR computed? | Exactly, by following last year's paying customers (EG-M01) | M | MUST |
| FD-M03 | How are runway months counted? | Part-months shown; simple runway uses cash above your minimum; next 3 months' burn until 3 months of history exist | S | MUST |
| FD-M04 | Are setup fees part of subscription revenue for margins? | No; all cost of sales counts against subscriptions until costs can be tagged | S | MUST |
| FD-M05 | Do card fees count in a category's gross margin? | Yes; categories add up to the statement; "goods margin" shown underneath | S | MUST |
| FD-M06 | How are receivable, payable and stock days measured? | CFA ratios with VAT and the bad-debt allowance taken out; all supplier purchases; unbilled work beside DSO | S (+ EG-M02) | MUST |
| FD-M07 | Which year's principal goes into DSCR? | Principal due in the same year; the next-year reading as a labelled variant after banker checks | S | MUST |
| FD-M08 | Should a retail shop that burns cash see runway? | Yes, the Services rule: runway beside lowest cash whenever net burn > 0 | S | MUST |
| FD-M09 | What do we call the utilisation input, and which 90% check applies? | "Planned billable share" for the input; warn on planned share above 90%; delivered above 90% is implied | S | MUST |
| FD-M10 | One benchmark rule for every template? | Yes: M04's rule (secondary only as a badged proposal for planning-policy inputs) everywhere | S | MUST |
| FD-M11 | Which channels count as "paid" for paid CAC? | Every channel with acquisition cost, including sales-led; organic and referral are not paid | S | MUST |

### 4.2 Decisions carried from the catalogue

**FD-11 Burn and runway** · S · [MUST] · **DECIDED (D12)**
- *Question:* Which burn and which runway does Finioo headline?
- *What you'll see:* "Net burn $38K a month · Runway 18.6 months · cash would fall below your minimum in August 2028", with "cash ÷ last 3 months' burn: 17.0 months" beside it and "Debt service $4.2K a month" on its own line.
- *Options (as decided):* burn as −Δcash (includes money raised), −CFO (ignores equipment) or −(CFO + CFI); runway as the forward month or cash ÷ burn.
- *Recommendation:* the D12 choice stands: `NetBurn = max(0, −(CFO + CFI))`; headline = forward runway from M01's unconstrained cash; simple runway beside it. M05 adds three details as FD-M03 and the debt-service line (MET-104), which `sources-B-C-H.md` H-23 recommended.
- *Source:* `[H-23, H-25 · CONFLICT · a16z #12; Carta; Graham]`; cfo.ai forecast-cash guide.

**FD-12 Lifetime value** · S · [MUST]
- *Question:* How should Finioo calculate how much gross profit a customer brings over its life?
- *What you'll see:* "LTV $2,860 (discounted at 10% a year) · $4,000 undiscounted", from ARPA $100, 80% subscription margin and 2% monthly revenue churn.
- *Options:* (a) discounted at 10% a year, headline, with the undiscounted figure beside it; (b) the catalogue's undiscounted formula capped at 60 months; (c) a16z's 12- and 24-month LTV.
- *Recommendation:* **(a)**, with churn and margin over the last 12 months (enough to include every annual renewal; fewer months labelled; under 3 months, not shown). No source supports a 60-month cap; Skok's own fix for runaway LTV is discounting, and the closed form stays finite at zero churn. M02 already displays (a).
- *Source:* `[H-18 · CONFLICT · Skok 2015 "We recommend using a 10% discount rate"; a16z #5; ChartMogul]`.

**FD-13 Rule of 40** · S · [SHOULD] (FD-M01)
- *Question:* Which growth and which profit make up the Rule of 40?
- *What you'll see:* "Rule of 40: 35% (ARR growth 60% + EBITDA margin −25%)", with "meaningful at scale (Feld: at least $50 million in revenue)" when ARR is small.
- *Options:* (a) year-on-year growth of run-rate ARR + EBITDA margin over 12 months, FCF margin as an option; (b) the catalogue's growth of trailing-12-month revenue + EBITDA margin; (c) Bessemer: ARR growth + FCF margin.
- *Recommendation:* **(a)**. Feld and Bessemer both use run-rate growth; no originator uses trailing revenue growth; Feld prefers EBITDA.
- *Source:* `[H-29 · CONFLICT · Feld 2015 "year-over-year growth rate of monthly MRR"; Wilson; BVP]`.

**FD-17 Planning buffers** · S · [MUST]
- *Question:* How early should a founder start raising, and how much spare should the round include?
- *What you'll see:* "Start raising by February 2028 (6 months before cash would run short). Round for 18 months: $1.9M, including 3 months of burn as a buffer." Both numbers are editable in settings and labelled "Finioo policy".
- *Options:* (a) 6-month lead and 3-month buffer, editable; (b) no planner until a source exists; (c) other values (9 and 6 months).
- *Recommendation:* **(a)**, with the alert at 3 months before the raise-by date (M02-9.1). No study sets these numbers; they are labelled policy until P3B-26 is read.
- *Source:* `[H-28 · NA-U]`; LivePlan's "largest deficit plus a buffer" for the size form.

**FD-20 Magic number** · S · [SHOULD]
- *Question:* Which "magic number" does Finioo show?
- *What you'll see:* "Magic number 0.82 (0.75 or more: invest more in sales and marketing, Leckie 2008)".
- *Options:* (a) recurring revenue growth × 4 ÷ last quarter's S&M, threshold 0.75; (b) total revenue (Scale VP), threshold 0.7; (c) net new ARR ÷ S&M.
- *Recommendation:* **(a)**. It is the originator's formula; recurring revenue keeps services from inflating it. Scale's 0.7 is shown as an alternative.
- *Source:* `[H-22 · CONFLICT · Leckie, Hummer Winblad 2008; Scale VP]`.

**FD-21 Quick ratio** · S · [SHOULD]
- *Question:* Should customers who come back count as growth in the quick ratio?
- *What you'll see:* "Quick ratio (incl. reactivation) 4.3 (4 or more is desirable, Hamid)".
- *Options:* (a) include reactivation; (b) exclude it (Hamid's talk, Baremetrics).
- *Recommendation:* **(a)**. Social Capital's own growth accounting includes "resurrected", and Finioo's bridge carries reactivation as its own line, so excluding it would leave the ratio inconsistent with net new MRR.
- *Source:* `[H-30 · CONFLICT · Hamid (SaaStr 2017); Hsu 2015]`.

### 4.3 New decisions

**FD-M01 Which metrics are MUST** · S (saves about M of work) · [MUST]
- *Question:* Which metrics must work in the first release?
- *What you'll see:* Home, every MUST detector and every MUST pack works fully. Results tabs show a smaller set; the magic number, Rule of 40, quick ratio, logo churn, net revenue churn, ARPU, trial and free-to-paid rates, CPA, bookings, inventory turnover, effective tax rate, shelf margin, realisation, cash conversion, gross burn and revenue per employee arrive later.
- *Options:* (a) MUST = read by a MUST detector, a MUST Home element or a MUST pack, or needed by another MUST metric (54 metrics, 7 of them plain engine series); (b) every metric any template lists (about 80).
- *Recommendation:* **(a)**. Each metric costs a definition, a test vector, an explanation and a tooltip; (a) keeps every founder job working. Charts lose a series rather than a view (a `ComboChart` of new customers without the churn line until MET-205 ships).
- *Source:* D13; M02 review #13 (the same cut applied to detectors).

**FD-M02 How GRR and NRR are computed** · M (with EG-M01) · [MUST]
- *Question:* How does Finioo work out how much of last year's revenue it kept?
- *What you'll see:* "NRR 82.8% · GRR 76.4% (customers paying in January 2027, followed to January 2028)", and "needs 12 months" before that.
- *Options:* (a) exact: follow the customers who were paying 12 months ago through the same churn, move and expansion rules, with no new customers (EG-M01); (b) multiply 12 monthly retention rates (cheap, but not the published definition, and wrong when annual renewals and monthly churn mix); (c) show only the monthly diagnostic until real cohort data is imported.
- *Recommendation:* **(a)**. It is SaaS Capital's and KBCM's definition, the investor pack lists both metrics, and FD-44 made NRR the B2B expansion language. The engine reruns its own roll-forward from each anchor month, so no new rule is invented.
- *Source:* `[H-11, H-12 · CONF · SaaS Capital 2025; KBCM 2021]`.

**FD-M03 Counting runway months** · S · [MUST]
- *Question:* How exactly are runway months counted?
- *What you'll see:* "Runway 10.5 months" (not "11" or "10"); "simple runway (cash above your ৳5 lakh minimum ÷ next 3 months' burn): 9.8 months" on a new model.
- *Options:* (a) part-months by assuming cash leaves evenly in the last month; simple runway on cash above the minimum; before 3 months of history, the next 3 months' burn; (b) whole months only, counting the month cash runs short; (c) as (a) but simple runway on all cash.
- *Recommendation:* **(a)**. With steady burn the two runways then agree exactly (a test, §7.2), so the founder never sees two numbers that should match but don't. A new model has no past burn, so the trailing ratio would wrongly say "not burning".
- *Source:* FD-11; `[J-32 · CONF · ACCA pro-rata]`; Carta's cash ÷ net burn.

**FD-M04 Setup fees and subscription margin** · S · [MUST]
- *Question:* When Finioo calculates the subscription margin used for LTV and payback, do onboarding fees count as subscription revenue?
- *What you'll see:* G1 in January 2027: subscription margin 14.9% (setup fees excluded) rather than 26.7%. A note: "all cost of sales counted against subscriptions".
- *Options:* (a) exclude setup fees, count all cost of sales against subscriptions until cost lines can be tagged (EG-M04); (b) include setup fees; (c) exclude setup fees and split cost of sales by revenue share.
- *Recommendation:* **(a)**. MRR already excludes setup fees, and KBCM's subscription margin separates services. (a) is conservative; (c) invents an allocation.
- *Source:* `[H-02 · CONF · ChartMogul]`, `[H-17 · CONF · KBCM]`; P3B-M05.

**FD-M05 Category gross margin** · S · [MUST]
- *Question:* Should the card and QR fees on a category's sales come off that category's gross margin?
- *What you'll see:* "Grocery gross margin 14.4% (goods margin 15.0%, card fees 0.6 points)"; the three categories add up to the statement's gross profit of ৳8,01,556.
- *Options:* (a) include each category's payment fees, show goods margin underneath; (b) M03's text: leave fees out and show them as a separate line.
- *Recommendation:* **(a)**. Fees are already posted per category line; (b) would give a "gross margin" by category that does not add up to the statement, which breaks "one gross-profit definition everywhere".
- *Source:* `[C-07 · CONF]`, `[C-01 · CONF]`; M01 revision 6 finding F-12.

**FD-M06 Working-capital days** · S (+ EG-M02) · [MUST]
- *Question:* How are customer, supplier and stock days measured when receivables and payables include VAT?
- *What you'll see:* "Customers take 38.4 days to pay" for G3 in April 2027 (net of sales tax and the bad-debt allowance), with "plus unbilled work: $…" beside it.
- *Options:* (a) CFA ratios; receivables net of VAT and the allowance; payables net of creditable VAT; purchases = everything suppliers invoiced (not only stock); stock days on goods sold plus shrinkage; unbilled work beside DSO; (b) gross balances; (c) DSO including unbilled work ("lock-up").
- *Recommendation:* **(a)**. VAT at 15% would inflate DSO and DPO by up to 15% (F-09); matching the payables and purchases bases avoids a second mismatch (M03 O-M03-03). "Lock-up" has no source read (O-M04-10).
- *Source:* `[F-09 · CORR · CFA ratios 5–11]`.

**FD-M07 DSCR's principal** · S · [MUST]
- *Question:* In "EBITDA ÷ (interest + principal due)", is the principal the year's own repayments or the amount due in the next 12 months?
- *What you'll see:* "Minimum DSCR 1.35× (FY2028-29): EBITDA ÷ (interest + principal due in the year)", with a note "some banks use next year's current maturities".
- *Options:* (a) principal due in the same fiscal year (S&P; the corrected J-08 text; M03 FD-R08); (b) current maturities at the year end, which is next year's principal (a literal reading of Bangladesh Bank's spreadsheet input); (c) both.
- *Recommendation:* **(a)** as the headline, (b) as a labelled SHOULD variant once two Bangladeshi bankers confirm their practice (V-4, P3B-M01). They differ most in the year repayments start.
- *Source:* `[J-08 · CORR]`, `[J-11 · CORR · S&P]`.

**FD-M08 Runway for a shop** · S · [MUST]
- *Question:* Should a retail model that is losing cash show runway, as SaaS and Services do?
- *What you'll see:* Under "Lowest cash in the next 12 months", the line "Runway 7.2 months" when the shop burns cash; nothing when it does not.
- *Options:* (a) adopt M04's rule (SB-P6) in Retail; (b) lowest cash only.
- *Recommendation:* **(a)**. A new shop or a loss-making branch rollout is exactly when runway matters, and the policy already exists.
- *Source:* M04 FD-S03, SB-P6; M02-9.1.

**FD-M09 Utilisation names and the 90% check** · S · [MUST]
- *Question:* The engine uses "utilisation" for both the share of hours you plan to sell and the share you actually sold. Which name goes where, and which one should warn above 90%?
- *What you'll see:* "Planned billable share 75%" on the input; "Utilisation 65.6%" on the result; a warning "planned share above 90%: no slack for holidays and sales" on the input.
- *Options:* (a) rename the input "planned billable share" (M04 G-2) and keep one 90% check on it, since delivered utilisation can never exceed the planned share; (b) keep M01's check on delivered utilisation; (c) both.
- *Recommendation:* **(a)**. Delivered ≤ planned always, so a check on planned share catches every case M01's catches, earlier. M01's guardrail row should change to match.
- *Source:* M01 §4.1.3, §6.10; M04 G-2, SB-P3.

**FD-M10 One benchmark rule** · S · [MUST]
- *Question:* M02 and M03 forbid secondary benchmarks; M04 allows them, badged, only as proposals for planning-policy inputs. Should one rule apply everywhere?
- *What you'll see:* The same badges (Primary, Secondary, Finioo policy) in every template, and secondary figures offered only for inputs that are policies (planned billable share, target margin), never for facts.
- *Options:* (a) M04's rule everywhere (§5); (b) each template keeps its own.
- *Recommendation:* **(a)**. It is the stricter rule plus one bounded exception, and the AI's research behaviour (M06) then has one policy.
- *Source:* M02 FD-41, M03-5.3, M04 FD-S11.

**FD-M11 What counts as a paid channel** · S · [MUST]
- *Question:* For paid CAC, are customers won by a sales team "paid"?
- *What you'll see:* A sales-led B2B model shows "Paid CAC $6,200 (paid channels: ads and sales)"; organic and referral customers are left out.
- *Options:* (a) every channel with acquisition cost (CPA, funnel, entered sales, sales capacity, pipeline) is paid; organic and referral are not; (b) only paid-media channels (CPA, funnel).
- *Recommendation:* **(a)**. a16z's point is to keep free customers from flattering CAC; under (b) a sales-led model has no paid CAC at all. M01-4.26 hands this choice to M05.
- *Source:* `[H-15 · CORR · a16z #8]`; P3B-M13.

---

## 5. Benchmarks policy (one rule for every template, FD-M10)

| Requirement | Rule | Source |
|---|---|---|
| M05-5.1 **[MUST]** | **A benchmark attaches to a metric, not a screen.** Each entry names: `MET` ID and variant (for example `MET-217 simple`), period basis, value or band, comparator, segment, sample and its size, region, date read, source URL, badge, and allowed use (`context`, `proposal`, `threshold`) | M02-5.4; M03-5.4; M04-5.4 |
| M05-5.2 **[MUST]** | **Badges.** `Primary` (the publisher's own text or data, quoted in a Phase 3 file or read for a module: M02's and M03's VERIFIED); `Secondary` (a published summary of an unread or paid primary, quoted verbatim, publisher named); `Rule pack` (a tax or statutory value with the pack's status); `Finioo policy` (our choice, editable, labelled on every screen). **UNVERIFIED** entries never ship; the AI may still research live and shows its own "unverified" badge (M06) | M02-5.1, 5.3; M04-5.1 |
| M05-5.3 **[MUST]** | **Never a default.** No benchmark fills an input silently; it appears beside the input or the metric as a band | M02-5.2; M03-5.2; M04-5.2 |
| M05-5.4 **[MUST]** | **Proposals.** A Primary entry may be offered as a one-tap proposal for any input it describes. A Secondary entry may be offered only for a planning-policy input (planned billable share, target margin, target runway), never for a founder fact (pay, prices, fees, days to pay, churn) | M04-5.3 (FD-S11), extended by FD-M10 |
| M05-5.5 **[MUST]** | **Thresholds.** A detector or gauge threshold must be one of: arithmetic (a sign or identity, such as DSCR below 1.0); founder-set; Finioo policy (labelled, editable); or a Primary benchmark whose **population matches the model's segment** and whose **definition matches the metric variant**. A Secondary benchmark is never a threshold. A benchmark from another region is a threshold only when the population is defined by business model rather than geography (venture-backed SaaS: Sacks, Bessemer, SaaS Capital); a region-defined population (US listed grocers) is context only | M03-5.5, M04-5.2; FD-R09 |
| M05-5.6 **[MUST]** | **Definition match.** When a benchmark's formula differs from the Finioo metric it sits beside, it is either shown against a variant computed its way, or labelled with the difference ("Bessemer measures payback on net new ARR"). A band whose definition is unknown is not shown | M02-5.4; `[H-20 · CORR]` |
| M05-5.7 **[MUST]** | **Region and sample honesty.** Every non-Bangladesh entry shows its sample and "not verified for Bangladesh"; samples that exclude the user's size say so (SaaS Capital's by-ACV figures exclude companies under $1M ARR) | M02-5.5; M03-5.5; M04-5.5 |
| M05-5.8 **[MUST]** | **Currency.** Money cut-offs in a benchmark are converted at the reference month's closing rate and the card shows both amounts (M05-2.29) | NA-E |

**What this changes.** Nothing in M03 or M04. In M02, two display bands fail M05-5.6 (BM-08's LTV variant is unknown; BM-04/05 measure payback differently) and are listed in §6 (I-04, I-05). Secondary SaaS benchmarks (BM-21, BM-22) may now be shown as context with a badge, still never as thresholds.

---

## 6. Thresholds registry

Every threshold a V1 detector, gauge or guardrail uses, in one place. "Kind": **A** arithmetic, **F** founder-set, **P** Finioo policy (editable), **B** benchmark (Primary), **R** rule pack. Inconsistencies are marked **I-n** and listed after the table.

| TH | Threshold | Metric | Value | Kind and source | Template, detector or gauge |
|---|---|---|---|---|---|
| TH-01 | Runway critical | MET-105 | < 12 months | P · M02-9.1 (BM-28 UNVERIFIED) | M02 A-RUNWAY, gauge red; M04 SB-P6 |
| TH-02 | Runway warning | MET-105 | < 18 months | P · M02-9.1 | M02 A-RUNWAY, gauge amber; M04 SB-P6; A-ROUND-SIZE after close |
| TH-03 | Raise lead | MET-109 | cash-zero month − 6 | P · FD-17, BM-14 | M02 gauge tick, raise-by date |
| TH-04 | Raise alert | MET-109 | raise-by < 3 months away | P · M02-9.1 | M02 A-RAISE-TIMING |
| TH-05 | Raise buffer | MET-110 | 3 months of net burn | P · FD-17 | M02 A-RAISE-TIMING, round size |
| TH-06 | CAC payback, by segment | MET-219 | SMB 12, mid-market 18, enterprise 24 months | B · BM-05 Bessemer (I-04) | M02 A-CAC-PAYBACK (B2B) |
| TH-07 | CAC payback, no segment | MET-219 | 12 months | B · BM-06 Skok | M02 A-CAC-PAYBACK |
| TH-08 | LTV:CAC floor | MET-218 simple | 3 × SubGM when SubGM ≥ 80%; none below | B · BM-07 Skok (arithmetic on the source) | M02 A-LTV-CAC (suppressed until actuals) |
| TH-09 | GRR floor | MET-208 | < 90% | B · BM-02 SaaS Capital | M02 A-CHURN (B2B) |
| TH-10 | Burn multiple before a Series A | MET-220 | warning > 3× | B · BM-09 Sacks | M02 A-BURN-MULTIPLE, A-HIRE-TIMING |
| TH-11 | Burn multiple after a Series A | MET-220 | warning > 2×, critical > 3× | B · BM-09 Sacks | M02 A-BURN-MULTIPLE, A-HIRE-TIMING |
| TH-12 | Burning without ARR growth | MET-220 status | burn > 0, opening ARR > 0, net new ARR ≤ 0 | P (structural) | M02 A-BURN-NO-GROWTH |
| TH-13 | Default dead | MET-111 | dead | A (Graham's definition) | M02 A-DEFAULT-ALIVE |
| TH-14 | Pricing structure | — | one paid plan and no annual plan, or no price change in the first **24 months** | P (24 not labelled, I-07) | M02 A-PRICING |
| TH-15 | Founder dilution floor | M09 ownership | founder's value | F | M02 A-DILUTION |
| TH-16 | Gross margin low | MET-003/216 | none (held: BM-24, RB-30) | — | M02 A-GROSS-MARGIN, M03 RT-MARGIN (b) |
| TH-17 | Minimum cash | MET-105, 107 | founder's value; blank = 0 | F · M02 S-B08 (I-10), M03 SH-B09, M04 SV-B09 | Every cash detector, heroes |
| TH-18 | Funding gap | MET-108 | > 0 | A · FD-04 | M01 guardrail; RT-CASH-LOW; SD-CASH-LOW |
| TH-19 | Credit line nearly full | MET-113 | drawn > 90% of the limit | P · RB-P2, SB-P2 | RT-CASH-LOW, RT-EID-CASH, SD-CASH-LOW |
| TH-20 | Look-ahead window | MET-107 | next 12 months | P | M03 and M04 heroes and cash detectors |
| TH-21 | Festival window | MET-107 | festival month and the 2 before | P · RB-P1 | M03 RT-EID-CASH |
| TH-22 | Stock-out | unmet demand (engine output) | > 0 units | A · B-44 | M03 RT-STOCK (a) |
| TH-23 | Overstock | cover days input | > shelf life | F · SH-I05 | M03 RT-STOCK (b) |
| TH-24 | Cash cycle while growing | MET-123 | > 0 days with sales growing | A · F-09 | M03 RT-CCC |
| TH-25 | Cash cycle lengthening | MET-123 | > 10 days year on year | P | M03 RT-CCC (SHOULD) |
| TH-26 | Category loses money on each sale | MET-302 | category gross margin < its %-of-sales operating costs | A (I-11) | M03 RT-MARGIN (a) |
| TH-27 | New branch: margin check grace | MET-302 | not in a branch's first 3 months | P (not labelled, I-07) | M03 RT-MARGIN |
| TH-28 | VAT registration | MET-001 windows | ৳50 lakh in a fiscal year or any 12 months | R · E-24 (SECONDARY-VERIFIED) | M01 guardrail; M03 RT-VAT-REG; M04 SD-VAT-REG |
| TH-29 | VAT enlistment note | MET-001 | ৳30 lakh | R · floor UNVERIFIED | M03 RT-VAT-REG (info) |
| TH-30 | Lead time for threshold warnings | — | 3 months before a forecast crossing | P · RB-P3 | M03 RT-VAT-REG, RT-TT-INCOME; M04 SD-VAT-REG |
| TH-31 | Income turnover tax | MET-001 (receipts) | ৳50 lakh in an income year | R · E-12 (threshold UNVERIFIED for FA 2026) | M03 RT-TT-INCOME |
| TH-32 | Branch payback target | MET-306 | founder's months; otherwise "within the horizon" | F · SH-F09 / A | M03 RT-BRANCH-PAYBACK |
| TH-33 | DSCR floor | MET-501 | < 1.0× | A · FD-R08 (I-06) | M03 RT-DSCR (critical) |
| TH-34 | DSCR covenant | MET-501 | < the bank's covenant | F · SH-F08 | M03 RT-DSCR (warning) |
| TH-35 | Utilisation low | MET-402 | > 10 points below planned share for 3 consecutive months | P · SB-P1 | M04 SD-UTIL-LOW, gauge amber |
| TH-36 | Planned share too high | planned share input | > 90% | P · SB-P3 (I-01) | M04 SD-UTIL-HIGH (b), gauge red |
| TH-37 | Work turned away | MET-403 | unmet hours in **2** consecutive months | labelled A, actually P (I-07) | M04 SD-UTIL-HIGH (a), gauge red |
| TH-38 | Hiring ahead | MET-403 | planned FTE ≥ FTE needed + 1 for 3 consecutive months | P · SB-P4 | M04 SD-HIRE-AHEAD |
| TH-39 | New-hire grace | MET-402 | not in the first 3 months after a hire | P (not labelled, I-07) | M04 SD-UTIL-LOW |
| TH-40 | Major client | MET-409 | ≥ 10% of T12M revenue (info) | B · SB-05 IFRS 8.34 (text, not an SME rule) | M04 SD-CONCENTRATION (a) |
| TH-41 | Client notice | — | 1 month when blank | P · SB-P5 | M04 SD-CONCENTRATION (b) |
| TH-42 | Underpriced hour | MET-404, 406 | rate < cost per billable hour | A | M04 SD-UNDERPRICED (a) |
| TH-43 | Margin below target | MET-003 by client or role | < founder's target | F · SV-T10 | M04 SD-UNDERPRICED (b) |
| TH-44 | Backlog cover window | MET-408 | next 3 months' average revenue | P | M04 Plan-hiring KPI |
| TH-45 | Delivered utilisation high | MET-402 | > 90% in any month | P · M01 §6.10 (I-01) | M01 guardrail |
| TH-46 | Receivable days drift | year-end AR ÷ revenue × days | differs from the timing profiles by > **15 days** | P, unlabelled (I-07); year-end AR, not MET-120's average | M01 guardrail (SHOULD) |
| TH-47 | Loan fees expensed | — | fees > 1% of the amount drawn | P · M01 §6.10 | M01 guardrail |
| TH-48 | FX move in a month | FX path | > 5% | P · M01-7.36a | M01 guardrail (SHOULD) |
| TH-49 | Advance tax | taxable income | > ৳10 lakh | R | M01 guardrail |
| TH-50 | Turnover tax floor in actuals | income tax ÷ receipts | < 1% with receipts ≥ ৳50 lakh | R · E-12 | M01 guardrail (SHOULD) |
| TH-51 | Expansion counted twice | — | expansion rate > 0 and seat growth > 0 on one plan | A (structural) | M01 guardrail |
| TH-52 | Organic growth unbounded | — | organic % × share to price-0 ≥ free leave + conversion rates | A | M02 §3.5 guardrail (SHOULD) |

**Display bands (context, not thresholds):** NRR 101% median and 98% under $12k ACV (BM-01), 100/110/120% (BM-03), CAC payback 12–18 / 6–12 / 0–6 months (BM-04, I-04), LTV:CAC > 4× later stage (BM-08, I-05), magic number 0.75 and 1.5 (BM-10), quick ratio ≥ 4 (BM-11), Rule of 40 ≥ 40% (BM-12), US retail margins and working-capital days (RB-01 to RB-04), US services margins and receivable days (SB-01, SB-02), SPI utilisation and margins (SB-03, SB-04, Secondary).

**Inconsistencies found**

| # | Inconsistency | Where | Resolution proposed |
|---|---|---|---|
| I-01 | Two different "90% utilisation" checks: M01 warns when **delivered** utilisation exceeds 90%; M04 warns when the **planned** share exceeds 90% and says it is "the M01 rule". Delivered is always ≤ planned, so they fire on different models | M01 §6.10 row "Utilisation high"; M04 SB-P3, §3.3 | FD-M09: one check, on planned share; M01's row changes |
| I-02 | Retail has no runway at all, while SaaS headlines it and Services adds it when burning (SB-P6) | M03 §6, §7.1 | FD-M08: adopt SB-P6 in M03 |
| I-03 | "Lowest cash" is defined as "minimum of closing cash" in M03 and M04, but closing cash can never go below 0 (ID-X04), so a shortfall would read "৳0" | M03 §6, M04 §6 | MET-107 reads unconstrained cash and shows "৳0, short by ৳X" |
| I-04 | A-CAC-PAYBACK compares Finioo's per-customer payback (Skok) with Bessemer bands (BM-04, BM-05) whose payback is aggregate and gross-margin-adjusted on **net** new ARR, so they are not the same measure | M02 §5.2, §9 #4 | Keep the thresholds (Primary, matched population) with the M05-5.6 label "Bessemer measures payback on net new ARR"; read Bessemer's formula (P3B-M04) |
| I-05 | BM-08 (Janz, LTV:CAC > 4×) is shown as a band although the LTV variant behind it is unknown, against M02-5.4 | M02 §5.2 | Withhold BM-08 until P3B-M03 says which LTV it uses |
| I-06 | The catalogue's FD-07 and J-10 suggest a 1.20 DSCR default; M03 FD-R08 ships none (1.20 is only an example in the PPP guide) | `FORMULA-CATALOGUE.md` §4.3, J-10 | M05 follows M03; catalogue v1 corrects FD-07 for V1 (O-M05-04) |
| I-07 | Policy numbers presented as "arithmetic" or without a label: "2 consecutive months" (TH-37), "not in the first 3 months after a hire" (TH-39), "not in a new branch's first 3 months" (TH-27), "24 months" (TH-14), "15 days" (TH-46) | M04 §9, M03 §9, M02 §9, M01 §6.10 | Label each "Finioo policy (editable)" and put it in the template's policy set |
| I-08 | Two runway gauges read different windows: M02's gauge reads forward runway to the horizon; M04's hero colours "Runway N months" by the same levels but shows lowest cash over 12 months, so a firm with 14 months of runway shows amber runway beside "stays above your minimum" | M04 §7.1 | Acceptable (different questions), but M04's hero must show the runway number itself, not only a colour |
| I-09 | M02's L1 and FD-40 examples count runway as whole months from today ("September 2027 (11 months)"), which no definition produces | M02 §8.5, FD-40 | Regenerate examples from MET-105 |
| I-10 | Blank minimum cash: M02 says "runway uses cash below zero", M03 and M04 say "blank = 0"; same effect, different words | M02 §3.3 | Use "blank = 0" everywhere |
| I-11 | RT-MARGIN (a) compares "realised margin after shrinkage" with "payment fees plus %-of-sales costs"; under FD-M05 the same test reads "category gross margin < %-of-sales costs" | M03 §9 #5 | Reword M03 (same result) |

---

## 7. Test vectors

Every MUST metric has at least one vector. Golden-derived values are computed from M01 §12.4 and M02 §10.2 tables only; where a value is derived by hand rather than published there, it says "derived" and the BBA rebuild confirms it. Money that is a sum of posted amounts is exact; ratios within 1e-6 relative (M05-2.19).

### 7.1 Golden-derived vectors

**G1 (SaaS, USD), January and February 2027**

| Metric | Value | Working |
|---|---|---|
| MET-001 Revenue, Jan | 5,760.00 | subscription 4,960.00 + setup fees 800.00 |
| MET-003 Gross profit, margin, Jan | 1,538.59; 26.71% | cost of sales = hosting 80.00 + payment fees 841.41 + support salary 3,000.00 + its burden 300.00 = 4,221.41 |
| MET-004 EBITDA, Jan | −29,211.41 | operating profit −29,294.75 + depreciation 83.34 |
| MET-006 Profit, Jan | −29,294.75 | as M01 (no interest, no tax) |
| MET-101/102 Net burn, Jan | 19,807.41 | Δcash −19,807.41 (250,000.00 → 230,192.59), no financing: CFO −16,807.41 (−29,294.75 + 83.34 + Δcontract liabilities 23,254.00 + tools payable 150.00 − prepayment 11,000.00), CFI −3,000.00 (two laptops) |
| MET-103 Gross burn, Jan (SHOULD) | 48,821.41 | marketing 10,000 + salaries 19,000 + burden 1,900 + hosting 80 + card fees 841.41 + rent 2,000 + professional fees 12,000 + laptops 3,000; receipts 29,014.00 |
| MET-201/202 MRR, ARR, Jan | 4,960.00; 59,520.00 | |
| MET-203 Bridge, Feb | open 4,960.00 + New 5,208.00 + Expansion 37.80 − Churned 92.836 = 10,112.964; net new MRR 5,152.964 | New = 21 × 29 + 8.82 × 99 + 3.78 × 99 + 5.88 × 399 + 2.52 × 399; Expansion = 0.126 moves × (399 − 99); Churned = 0.8 × 29 + 0.252 × 99 + 0.112 × 399 (derived from M01's February checks) |
| MET-204 Paying customers, Feb | 80.836 (shown 81) | 40 + 42 − 1.164 |
| MET-206 Gross MRR churn, Feb | 1.8717% | 92.836 ÷ 4,960; January is `no_denominator` (opening MRR 0) |
| MET-209/208 NRR, GRR, Jan 2028 | **82.81%; 76.43%** (derived) | Anchor = paying customers at end of Jan 2027 (MRR 4,960). Followed 12 months: starter 20 × 0.96¹² = 12.254; pro_m 8.4 × 0.955¹² = 4.834; business_m originals 5.6 × 0.98¹² = 4.394, plus 1.054 who moved up from pro_m (each month 1.5% of pro_m, then 2% churn); pro_a 3.6 × 0.80 = 2.88 and business_a 2.4 × 0.85 = 2.04 at their January 2028 renewal. NRR numerator 4,107.14; GRR counts the movers at 99 (their anchor price): 3,790.80 |
| MET-210 ARPA, Jan / Feb; new-customer ARPA | 124.00 / 125.105; 124.00 | 4,960 ÷ 40; 10,112.964 ÷ 80.836; 5,208 ÷ 42 |
| MET-213 Blended CAC, Jan / Feb | 250.00 / 245.24 | S&M = marketing only (10,000; 10,300) ÷ new paying 40; 42 (assumes rent, tools and professional fees are not S&M: EG-M03) |
| MET-214 Paid CAC, Feb | 250.00 | 10,300 ÷ 41.2 paid-channel customers (organic 0.80 excluded) |
| MET-216 Subscription GM, Jan | 14.89% | (4,960 − 4,221.41) ÷ 4,960; setup fees excluded, all cost of sales counted (FD-M04); 26.71% if setup fees were included |
| MET-217 LTV, Jan | `no_denominator` (gross MRR churn needs opening MRR) | edge-case vector |
| MET-219 CAC payback, Jan | 13.5 months ("from 1 month") | 250 ÷ (124 × 14.891%) = 13.539 |
| MET-224 MRR growth, Feb MoM | 103.89% | 10,112.964 ÷ 4,960 − 1 |
| MET-601 Headcount, Jan | 3 | CEO, CTO, one support person |

**G1-B2C (consumer app, USD), January and February 2027**

| Metric | Value | Working |
|---|---|---|
| MET-201/202 MRR, ARR, Feb | 5,450.00; 65,400.00 | 455 × 10 + 180 × 5 |
| MET-203 New MRR, Feb | 5,450.00 (all conversions, labelled P3B-11) | |
| MET-204 Users / paying / new paying, Feb | 8,750 / 635 / 635 | |
| MET-210 ARPA, Feb | 8.5827 | 5,450 ÷ 635 |
| MET-211 ARPU, Feb (SHOULD) | 0.7927 | 5,450 ÷ ((5,000 + 8,750) ÷ 2) |
| MET-212 Trial conversion; free-to-paid, Feb (SHOULD) | 40.0%; 1.0% | 600 ÷ 1,500; 35 ÷ 3,500 |
| MET-003 Gross profit, margin, Feb | 3,202.94; 58.77% | cost of sales = hosting 687.50 + card fees 178.06 + store fees 1,381.50 |
| MET-213 Blended CAC, Feb | 31.50 | 20,000 ÷ 635 |
| MET-219 CAC payback, Feb | 6.2 months ("from 1 month") | 31.496 ÷ (8.5827 × 58.770%) = 6.244 |
| MET-102 Net burn, Jan / Feb | 35,730.00 / 30,205.56 | Δcash, no investing or financing |
| MET-103 Gross burn, Feb (SHOULD) | 36,345.56 | 20,000 + 14,000 + 1,400 + 80 + 687.50 + 178.06 |
| MET-225 Billings − revenue = Δ deferred revenue, Feb (SHOULD) | 15,350.00 − 5,450.00 = 9,900.00 | |

**G2 and G2-V (supershop, BDT), July 2027**

| Metric | Value | Working |
|---|---|---|
| MET-001/301 Net sales | ৳51,00,000 (৳20,00,000 / ৳16,00,000 / ৳15,00,000) | |
| MET-003 Gross margin: G2 / G2-V | 16.29% / 15.72% | ৳8,30,756 and ৳8,01,556 ÷ ৳51,00,000 |
| MET-302 Category gross margin (G2-V) | grocery 14.36% (৳2,87,120), fresh 17.76% (৳2,84,096), household 15.36% (৳2,30,340); sum ৳8,01,556 = statement | net sales − cost of goods − shrinkage − card fee per line (৳12,880 / ৳10,304 / ৳9,660); goods margins 15.0% / 18.4% / 16.0% |
| MET-304 Shrinkage rate, fresh: G2-V / G2 | 1.60% / 0.40% | ৳25,600 and ৳6,400 ÷ ৳16,00,000 |
| MET-121 DIO (G2-V) | 13.67 days | 31 × average stock ৳18,81,612.91 ÷ (goods ৳42,40,000 + shrinkage ৳25,600); closing stock ৳37,63,225.81, opening 0 |
| MET-120 DSO (G2-V) | 0.41 days | card receivable ৳1,56,400 incl. VAT → ৳1,36,000 net; average ৳68,000; 31 × 68,000 ÷ 51,00,000 |
| MET-122 DPO (G2-V) | 15.50 days (15.44 if the gateway-charged card fee passes through trade payables: EG-M03) | payables net of creditable VAT ৳84,24,325.81 (purchases ৳80,28,825.81 + utilities, marketing and administration ৳3,95,500), all outstanding at month end; opening 0 |
| MET-123 Cash conversion cycle (G2-V) | −1.41 days (−1.35) | 13.67 + 0.41 − 15.50 |
| MET-009 Break-even revenue (G2-V) | after interest ৳81,13,801.80; operating ৳77,85,217.27 | contribution margin 15.217% (net sales − goods − shrinkage − card fees − 0.5% utilities); fixed costs ৳12,34,659.72 = rent 3,00,000 + utilities 1,20,000 + marketing 2,00,000 + administration 50,000 + wages 3,69,000 + depreciation 1,45,659.72 + loan interest 50,000 (no festival-bonus accrual: nobody reaches 12 months' service by the February or May 2028 festivals) |
| MET-104 Term-loan debt service, FY2027-28 (G2) | ৳11,41,666.65 = interest ৳5,86,111.11 + principal ৳5,55,555.54 | interest ৳50,000 a month Jul–Jan, then 1% of the declining balance; six instalments of ৳92,592.59 Jan–Jun 2028. Credit-line interest not included (not derivable) |
| MET-501 DSCR | with an **illustrative** FY EBITDA of ৳30,00,000: 2.63× | 30,00,000 ÷ 11,41,666.65; the real G2 value needs the BBA workbook (§7.3) |

**G2-VB (second branch), from July 2028**

| Metric | Value | Working |
|---|---|---|
| MET-305 Branch contribution `br_02`, Jul 2028 | ৳65,340.00 (M03 §10.3); ৳64,650.00 a month from Aug 2028 (derived) | August card fee ৳10,350 (full month's collections) |
| MET-306 Branch investment; payback | ৳52,33,870.97; **not reached by the horizon** (`beyond_horizon`; cumulative −৳36,81,580.97 at June 2030; month 81 at this pace) | fit-out ৳40,00,000 ex creditable VAT + first-month stock build ৳12,33,870.97 |

**G3 (agency, USD)**

| Metric | Value | Working |
|---|---|---|
| MET-401/402 Available hours, utilisation, Jan 2027 | 960; 40.00% | 6 FTE × 160; 384 delivered |
| MET-402 Utilisation, Apr 2027 | 49.5454% | M01 |
| MET-402 Designers, Jan 2028 | 65.625% against a planned share of 75% | 420 ÷ 640 (the G-2 vector) |
| MET-403 FTE needed, designers 2028 | 4 (planned 4: not hiring ahead) | ceil(420 ÷ (160 × 75%)) = ceil(3.5) |
| MET-404 Effective bill rate, Apr 2027 | 57.50 (hourly lines only); 89.04 on all revenue, labelled "overstated: contract clients have no hours" | 36,465.46 or 56,465.46 ÷ 634.18 hours |
| MET-406 Developer cost per available / billable hour, Apr 2027 | 41.94 / 84.64 → SD-UNDERPRICED (a) fires at a $60 rate | loaded 33,550 (salaries 27,500 + burden 3,300 + bonus accrual 2,750) ÷ 800 hours; ÷ 49.5454%. December 2027 at 75%: 55.92, silent |
| MET-120 DSO, Apr 2027 | 38.41 days (derived) | AR net of 10% tax and allowance: end-April (120,122.73 − 1,338.56) ÷ 1.1 = 107,985.61; end-March (40,793.20 − 535.84) ÷ 1.1 = 36,597.60, where end-March AR is February's open half 13,049.20 + March's 27,744.00, and the allowance is 258.40 + 277.44; 30 × 72,291.61 ÷ 56,465.46 |
| MET-003 Delivery margin, Apr 2027 | 10.33% if the bonus of billable staff is cost of sales; 17.68% if not (EG-M03) | cost of sales 50,630 (salaries 41,500 + burden 4,980 + bonus 4,150) or 46,480 |
| MET-409 Concentration, T12M to Dec 2027 | top client c1 22.33%, c2 11.17% (both ≥ 10%: info); c_other excluded (derived) | 2027 revenue 806,061.82 = hourly 536,061.82 (in `c_other`) + retainer 180,000 + project 90,000 |
| MET-408 Backlog | end April 2027 $460,000; end June $492,000 | M04 V-4 |
| MET-407 Client contribution and bench | M04 V-3: ৳79,384.62, ৳34,769.23, bench ৳32,153.85; Σ − bench = ৳82,000.00 | |
| MET-410 Foreign-currency revenue share | 0% (only a EUR cost) | |
| MET-602 Revenue per billable FTE, 2027 | 97,704.46 (derived) | 806,061.82 ÷ average billable FTE 8.25 (6, 6, 6, 8, 8, 8, 9, 9, 9, 10, 10, 10) |

### 7.2 Kernel vectors (not golden models)

| Metric | Setup | Expected |
|---|---|---|
| MET-105/106 runway | Opening cash 735, minimum 0, net burn 70 every month, no financing | Cash-zero month 11; forward runway 10 + 35 ÷ 70 = **10.5**; simple runway 735 ÷ 70 = **10.5** (the two agree, FD-M03) |
| MET-105/107/108 with a gap | M01 §6.8: opening 0, flows −100, +30, +100 | UC −100, −70, +30; runway 0.0 (cash-zero month 1); lowest cash "৳0, short by 100" in month 1; first gap month 1, peak 100 |
| MET-106 before history | New model, cash ৳50 L, minimum ৳5 L, next three months' net burn ৳4 L, ৳5 L, ৳6 L | (50 − 5) ÷ 5 = 9.0 months, labelled "next 3 months' burn" |
| MET-109 | As the first row, r = 0 | raise-by month 5 (11 − 6); alert from reference month 3 (5 − 3 = 2 months away, fewer than 3) |
| MET-110 | UC over months 0–12 (thousands): 200, 120, 40, −40, −120, −200, −280, −280, −260, −230, −190, −150, −100, i.e. monthly flows −80 × 6, then 0, +20, +30, +40, +40, +50; minimum 0; c = 0, N = 12 | window net burn = 300 ÷ 12 = 25 a month (clamped on the window total, M05-2.8); buffer 3 × 25 = 75; raise = 0 − (−280) + 75 = **355** |
| MET-111 alive | Cash 1,000,000; Rev0 50,000; g 10%; Exp0 100,000 | profit ≥ 0 in month 8; projected low point 821,794.41; alive |
| MET-111 dead | Cash 300,000; g 2%; otherwise as above | cash below 0 in month 7; dead |
| MET-208 constant churn | Monthly plans only, 1% monthly churn, no expansion, no new customers | GRR = NRR = 0.99¹² = 88.64% |
| MET-209 cohort | Base MRR 10,000; over 12 months churn 500, contraction 300, expansion 1,200 | NRR 104.0%; GRR 92.0% |
| MET-217/218 | ARPA 100, SubGM 80%, c = 2%, d = 0.7974%, CAC 1,000 | LTV 2,859.78 discounted, 4,000.00 simple; LTV:CAC 2.86 / 4.00; band 3 × 0.8 = 2.40, simple passes (shown only with actuals) |
| MET-220 | Quarter net burn 300,000; MRR 50,000 → 60,000 | net new ARR 120,000; **2.5×**: silent before a Series A, warning after (T-M02-09) |
| MET-220 statuses | Burn 100,000, opening ARR > 0, net new ARR −5,000 | `no_growth` → A-BURN-NO-GROWTH (T-M02-09); pre-revenue → `pre_revenue` |
| MET-224 | MRR 18,000 now, 12,000 three months ago | CMGR 14.4714% (T-M02-05) |
| MET-113 | Limit ৳20,00,000, drawn ৳18,50,000 | 92.5%: TH-19 fires |
| MET-501 | EBITDA −৳2,00,000, debt service ৳11,41,666.65 | −0.18×, shown (below the 1.0 floor) |
| M05-2.22 | Runway 11.96 months | shows "12.0", tested as 12.0: not critical |
| M05-2.7 | T3M CAC at the model's first month, no actuals | window "from 1 month", value shown |

### 7.3 Golden values M01 does not yet publish

These MUST metrics have no derivable golden value from M01 §12.4's tables. Each is added to the BBA reviewers' workbook comparison (O-M05-09); the kernel vectors above cover the logic meanwhile.

| Metric | Why not derivable | Needed from the BBA rebuild |
|---|---|---|
| MET-105, 108, 109, 110 on G1-V1 | M01 asks to "record its first month and peak" but publishes neither | G1-V1 first gap month, peak, cash-zero month, runway at r = −1 |
| MET-106 on G1 or G1-B2C | Needs three months of net burn; only January and February are published | G1 March net burn |
| MET-107 on G2, G3 | No monthly cash path published beyond the first month | Lowest unconstrained cash in the first 12 months |
| MET-111 | No golden model has actuals or S-R06 | A G1 variant with LastClose = March 2027 |
| MET-208, 209 on G1 | Derived above by hand only; not in M01 | Confirm 82.81% / 76.43% |
| MET-213, 216, 219 for later months | Function tags of G1's rent, tools and professional fees are not stated (EG-M03) | Restated G1 functions |
| MET-217, 218 on G1 | Needs 12 months of churn and margin | December 2027 values |
| MET-220 on G1, G1-B2C | Needs a full quarter of cash flows | Q1 2027 burn multiple |
| MET-501 on G2 | FY EBITDA and credit-line interest not published | FY2027-28 and FY2028-29 DSCR, minimum |
| MET-003 on G3 for April | Function of billable staff's performance bonus not stated (EG-M03) | Restated G3 function |
| MET-122 on G2-V | Whether the gateway-charged card fee posts to trade payables (2000) or accrued expenses (2050) is not stated (EG-M03) | Restated G2 posting |

---

## 8. Engine gaps, open items, UNVERIFIED items and sources

### 8.1 Engine gaps for M01

None is invented here; each asks M01 to add or state something. No published golden value changes under any of them.

| # | Gap | Why M05 needs it | Proposed M01 change | Tag |
|---|---|---|---|---|
| EG-M01 | **Anchor-cohort MRR** | GRR and NRR follow the customers paying at t − 12 (FD-M02) | Per stream and anchor month a ≥ −1: a shadow roll-forward from the paying buckets at the end of a, months a+1 … a+12, with the stream's own churn, moves, expansion, contraction and price-change rules and **no** new customers or reactivations; outputs `anchor_mrr(a, t)` and `anchor_mrr_capped(a, t)` (each bucket valued at no more than its MRR at a). Price-0 buckets are not in the anchor. Memo series, never posted. Linear in customers, so it reuses the roll-forward code; cost about N² × buckets for N months | **[MUST]** |
| EG-M02 | **VAT content of open receivables and payables** | DSO and DPO net of VAT (FD-M06; F-09's VAT mismatch) | Series per month: output VAT or sales tax inside open trade receivables (by invoice line, reduced pro rata as the line is collected or written off), and creditable input VAT inside open trade payables | **[MUST]** |
| EG-M03 | **Golden fixtures that metrics depend on** | Some golden metric values cannot be fixed without them (§7.3) | State: G1's function tags for rent, tools and professional fees; G3's function for the performance bonus of billable roles; G2's account for a gateway-charged tender fee (2000 or 2050); G1-V1's first gap month and peak as published values | **[MUST]** (clarification) |
| EG-M04 | **Cost-of-sales lines tagged to the revenue they serve** | Subscription margin without setup and services costs (FD-M04) | An optional `serves` setting on cost-of-sales components: `recurring` (default) or `non_recurring`; a template preset sets it (wiring, FD-33) | **[SHOULD]** (fallback: all cost of sales against subscriptions, labelled) |
| EG-M05 | **Per-head operating costs split by the heads' function** | "S&M tools" in blended CAC (M02 §6) | `opex.per_head` posts one line per function in proportion to month-end heads by function, instead of one function for the whole line | **[SHOULD]** (fallback: the line's own function; CAC labelled) |
| EG-M06 | **The metric layer inside the engine** | D9: metrics are deterministic engine outputs | Metrics computed in the engine pass; results with status in the receipt and `explain()`; `metrics_version` pinned per model and included in the output hash (extending ID-19); a definition change is an engine version change under M01-7.49 | **[MUST]** |

Not a gap: unconstrained cash and the funding gap (M01-6.21); debt-service series (M01-4.43); customer bases and new paying (M01-4.18); bridge components (ID-10); cash-flow classes per line (M01-6.8); channel modes on acquisition outputs (M01-4.26). MET-112 ("plan survives without new funding", SHOULD) needs a derived scenario with future inflows switched off; that is an M08 operation, not an engine gap.

### 8.2 Open items

| # | Item | Owner | By |
|---|---|---|---|
| O-M05-01 | Cohort MRR in actual months (imports for GRR, NRR): what M10 must accept from Stripe CSV or ChartMogul exports | M10 | Before actuals ship |
| O-M05-02 | Status words, the display caps and the "shown as tested" rule (M05-2.2, 2.5, 2.22) in the number display contract | M11 | Before T4 |
| O-M05-03 | MCP and REST read tools return value, status, window, certainty, definition ID and `metrics_version` (M05-2.36) | M13, M06 | AI layer |
| O-M05-04 | Catalogue v1: add the M05-only entries (H-37, H-38, the retail and services NEW metrics); record the corrections (H-12's "uniform rates" base formula replaced by EG-M01; H-18 no cap; H-29 run-rate growth; FD-07/J-10 no 1.20 default for V1; F-09 inventory consumed; DPO base) | Catalogue (M01 O-21) | Before the next module |
| O-M05-05 | V-4 bank calls: DSCR principal basis (FD-M07), covenant levels, which DSCR Bangladeshi SME desks compute | Founder | Week 8 |
| O-M05-06 | M03's "net sales vs last year" KPI has no last year in a new model: use "year 2 vs year 1 of the plan" or the founder's snapshot × 12, labelled | M03 next revision | Before T4 |
| O-M05-07 | M08's goal seeks (round size, break-even lines on fixes) solve against the M05 definitions, not their own | M08 | Before T4 |
| O-M05-08 | Apply FD-M01's tag changes and §9's wording in M02, M03 and M04 next revisions | Founder, then each module | Next revisions |
| O-M05-09 | Add §7.3's values to the BBA workbooks' compared outputs | D5 reviewers | S2 |

### 8.3 UNVERIFIED items and how each is contained

| Item | Where | Containment |
|---|---|---|
| Runway levels 12 / 18, raise lead 6, buffer 3 | MET-105, 109, 110; TH-01 to TH-05 | "Finioo policy (editable)" (FD-17, M02-9.1) |
| Part-month runway interpolation | MET-105 | ACCA's pro-rata rule applied by analogy; labelled "assumes cash leaves evenly in the month" |
| Graham test's "expenses" without depreciation, tax and the true-up | MET-111 | Labelled "simple projection" (P3B-M02) |
| Revenue per FTE and per employee | MET-602, 603 | `[H-32]` UNVERIFIED label |
| Shrinkage basis (at cost vs at retail) | MET-304 | Basis named on the card; RB-04 note |
| Branch contribution and payback proxy | MET-305, 306 | "Before head office"; "contribution basis, not full cash flow" |
| Backlog as IFRS 15.120 | MET-408 | Concept only; paragraph unread (P3B-S08) |
| Effective rate, realisation, cost per hour, client contribution | MET-404 to 407 | NEW engine arithmetic, labelled |
| Variable/fixed split by component type | MET-009 | Labelled Finioo convention |
| DSCR principal basis | MET-501 | FD-M07; variant later |
| Paid channels including sales-led | MET-214 | FD-M11 label |
| Conversion from free or trial counted as New MRR | MET-203 | M01 label (P3B-11) |
| Free cash flow, cash break-even, GMROI | MET-008, 010, 309 | SHOULD or LATER; formula label |

### 8.4 Phase-3b sources still needed

Numbering is module-scoped (`P3B-M`). M01's P3B-11, M02's P3B-17 to P3B-21, P3B-26, P3B-27, M03's P3B-07, P3B-R03, P3B-R06 and M04's P3B-S06, P3B-S08, P3B-S10, P3B-S11 also apply.

| # | What is missing | Used in | Read first (authority) | Unblocks |
|---|---|---|---|---|
| P3B-M01 | Whether Bangladesh Bank's DSCR "current maturities of long-term debt" means the rating year's principal or the next 12 months'; sample bank appraisal sheets | MET-501, FD-M07 | BB ICRRS v2.0 spreadsheet notes; two Bangladeshi banks' SME appraisal templates (V-4) | The FD-M07 variant |
| P3B-M02 | Trevor Blackwell's "default alive" calculator: which expenses, which growth window | MET-111 | The calculator page linked from Graham 2015 | Dropping the "simple projection" label |
| P3B-M03 | Which LTV Janz's "CLTV/CAC > 4x" uses | BM-08 (I-05) | Janz, "SaaS Funding Napkin" and its linked definitions | Showing BM-08 |
| P3B-M04 | Bessemer's CAC payback formula (an image on "Scaling to $100 Million") | TH-06 (I-04) | BVP "Scaling to $100 Million"; BVP "10 Laws of Cloud" | Restating or relabelling TH-06 |
| P3B-M05 | Whether KBCM/Sapphire's "subscription revenue" excludes implementation and setup fees | FD-M04 | KBCM/Sapphire SaaS survey glossary (2023–2025, gated) | Calling FD-M04 the survey definition |
| P3B-M06 | Definitions of trial conversion and free-to-paid rate | MET-212 | RevenueCat "State of Subscription Apps" methodology; OpenView product benchmarks | H-37, H-38 |
| P3B-M07 | GMROI definition | MET-309 | NRF or a retail-accounting text | GMROI [LATER] |
| P3B-M08 | Revenue per employee (originator or standard) | MET-602, 603 | CFA curriculum; KBCM survey | Dropping `[H-32]`'s label |
| P3B-M09 | Free cash flow definition | MET-008 | CFA curriculum (Level I cash-flow reading) | MET-008 label |
| P3B-M10 | Cash break-even | MET-010 | CIMA Official Terminology; ACCA | MET-010 label |
| P3B-M11 | Professional-services "lock-up" (DSO including work in progress) | FD-M06 option (c) | UK law-society or ICAEW practice-management guidance | Offering lock-up as a variant |
| P3B-M12 | Whether a16z's paid CAC treats sales-led customers as paid | FD-M11 | a16z "16 Startup Metrics" §8 follow-ups; KBCM CAC ratio notes | FD-M11 label |

---

## 9. Cross-module mismatches (text in M01–M04 that disagrees with M05)

Listed for each module's next revision; nothing here edits those files.

| # | Module and place | Their text | M05 | Why |
|---|---|---|---|---|
| X-01 | M02 §8.5 L1, FD-40 | "cash runs out in September 2027 (11 months)" | Runway is counted from the reference month with part-months (MET-105) | No definition produces that example (I-09) |
| X-02 | M02 §6, §7.3 | Magic number, Rule of 40, quick ratio, logo and net revenue churn, ARPU, trial and free conversion, CPA, gross burn, bookings, revenue per employee all sit in MUST views ("Unit-economics figures (§6) [MUST]", `ComboChart`, `FunnelChart`) | [SHOULD] (FD-M01) | Lean MUST rule |
| X-03 | M02 BM-08 | LTV:CAC > 4× shown as a display band | Withheld until its LTV variant is known | M02-5.4 (I-05) |
| X-04 | M02 BM-04, BM-05, A-CAC-PAYBACK | Bessemer bands on Finioo's payback | Labelled "Bessemer measures payback on net new ARR" | Definitions differ (I-04) |
| X-05 | M02 §6 CAC | "paid media + S&M payroll with burden + S&M tools" | All lines tagged sales and marketing; `opex.tools` has one function for all heads | EG-M05 |
| X-06 | M02 §6 LTV, CAC payback, burn multiple | Windows unstated ("c = monthly gross MRR churn", "quarterly") | LTV on T12M; payback on T3M and fiscal quarters; burn multiple on fiscal quarters and T3M | M05-2.6 |
| X-07 | M02 §6 subscription gross margin | Silent on setup fees and cost attribution | Setup fees excluded; all cost of sales counted (FD-M04) | |
| X-08 | M02 §6 LTV:CAC | "suppressed before growth is repeatable and scalable" (the metric) | The **band** is suppressed until actuals; the value shows with Skok's note | Clarification |
| X-09 | M02 §6 default alive | "expenses = the start-month total cost" | Expenses exclude depreciation, amortisation, income tax and the true-up | MET-111 |
| X-10 | M02 §3.3 minimum cash | "Blank means runway uses cash below zero" | "Blank = 0", as M03 and M04 | I-10 |
| X-11 | M03 §6, §7.1 | "Realised gross margin by category … payment fees shown as a separate cost-of-sales line" | Category gross margin includes its payment fees; goods margin shown under it; Home KPI = statement gross margin | FD-M05 |
| X-12 | M03 §6 | Lowest cash = "minimum of closing cash" | Minimum of unconstrained cash | I-03 |
| X-13 | M03 §6 DIO | "÷ cost of sales" | ÷ goods sold + shrinkage (5000 + 5020) | Card fees are cost of sales but not inventory |
| X-14 | M03 §6 DPO | "÷ purchases" (base unstated) | All supplier purchases, both sides net of creditable VAT | FD-M06; O-M03-03 |
| X-15 | M03 §6 | Inventory turnover, effective tax rate, shelf margin and markup tagged MUST | [SHOULD] | FD-M01 |
| X-16 | M03 §6 branch payback | "branch capex paid" | Capex at cost excluding creditable VAT | VAT comes back through the return |
| X-17 | M03 §6 DSCR, FD-R08 | "principal due in the year" | Same, with the next-year reading as a variant pending V-4 | FD-M07 |
| X-18 | M03 §7.1 | No runway | Runway beside lowest cash when burning | FD-M08 (I-02) |
| X-19 | M03 §9 RT-MARGIN (a) | Margin after shrinkage vs payment fees + %-of-sales costs | Category gross margin vs %-of-sales costs (same result) | I-11 |
| X-20 | M01 §4.1.3, M04 SV-T04 | Input knob `utilisation(t)` and output `utilisation` | Input "planned billable share"; output utilisation | FD-M09 (M04 G-2) |
| X-21 | M01 §6.10, M04 SB-P3 | M01 warns on delivered > 90%; M04 on planned > 90% calling it M01's rule | One check on planned share | FD-M09 (I-01) |
| X-22 | M04 §6 | Realisation and cash conversion tagged MUST; revenue per head MUST | Realisation, cash conversion and revenue per employee [SHOULD]; revenue per **billable FTE** [MUST] (Home KPI) | FD-M01 |
| X-23 | M04 §6 concentration | Top client among all client lines | Named client slots only; `c_other` and pipeline deals excluded | In G3 `c_other` is 66.5% of revenue |
| X-24 | M04 §6 DSO | "average trade receivables (net of VAT)" | Also net of the loss allowance; unbilled beside (resolves O-M04-10: excluded) | FD-M06 |
| X-25 | M04 §6 | Lowest cash = "minimum closing cash" | Unconstrained cash | I-03 |
| X-26 | M04 §9 | "2 consecutive months", "first 3 months after a hire" given as arithmetic | Finioo policy, labelled | I-07 |
| X-27 | M01 §6.10 | Receivable-days drift uses year-end AR and an unlabelled 15 days | Label as policy; it is a guardrail, not MET-120 | I-07 |
| X-28 | `FORMULA-CATALOGUE.md` H-12 | "rates apply uniformly … Base(k) = Base(k − 1) × (1 + e − c − ch)" | Exact anchor cohort (EG-M01) | Not exact when plans differ or renewals are annual |
| X-29 | `FORMULA-CATALOGUE.md` FD-07, J-10 | DSCR threshold 1.20 by default | No default for V1 retail; 1.0 floor, covenant if entered | I-06 |
| X-30 | `FORMULA-CATALOGUE.md` FD-12, H-29 | 60-month LTV cap; TTM revenue growth in Rule of 40 | Discounted LTV; run-rate ARR growth | FD-12, FD-13 |

---

## 10. Traceability

| MET | Templates | Detectors and gauges | Screens and packs | Catalogue IDs | Tag |
|---|---|---|---|---|---|
| 001 | M02, M03, M04 | RT-VAT-REG, RT-TT-INCOME, SD-VAT-REG (windows) | Statements, every pack | C-07, G-04, B-07 | MUST |
| 002 | M02 | — | Metrics | H-02, B-46, H-17 | MUST |
| 003 | M02, M03, M04 | SD-UNDERPRICED (b) | M03 Home, M04 Home, packs | C-01, C-07 | MUST |
| 004 | M02, M03, M04 | RT-DSCR (via 501) | M03 Bank loan, loan pack | G-05 | MUST |
| 006 | M02, M03, M04 | — | M02 Bootstrap Home, L1 cards | G-04, G-15 | MUST |
| 009 | M03, M04 | — | L1 cards, M03 Home | J-34 | MUST |
| 101 | All | Every cash detector | Cash charts | D-34, G-14 | MUST |
| 102 | M02, M04 | A-RUNWAY (via 105) | M02 Raise Home, packs | H-23 | MUST |
| 104 | M02, M03 | — | Home, loan pack | H-23, J-11, D-21, D-26 | MUST |
| 105 | M02, M04 (M03 per FD-M08) | A-RUNWAY, gauge, SD-CASH-LOW | Hero | H-25, J-32 | MUST |
| 106 | M02 | — | Hero context, investor pack | H-25 | MUST |
| 107 | M03, M04 | RT-CASH-LOW, RT-EID-CASH, SD-CASH-LOW | Hero | H-26 | MUST |
| 108 | All | M01 guardrail, RT-CASH-LOW, SD-CASH-LOW | Cash chart | D-34 | MUST |
| 109 | M02 | A-RAISE-TIMING, gauge tick | Raise Home | H-28 | MUST |
| 110 | M02 | A-RAISE-TIMING, A-RUNWAY fix, A-ROUND-SIZE | Investor pack "the ask" | H-28 | MUST |
| 111 | M02 | A-DEFAULT-ALIVE | Bootstrap hero, Raise Home | H-27, H-31 | MUST |
| 113 | M03, M04 | RT-CASH-LOW, RT-EID-CASH, SD-CASH-LOW | M03 Bank-loan KPI | D-32 | MUST |
| 120 | M03, M04 | SD-COLLECTIONS (context) | M04 Home, Results | F-09 | MUST |
| 121 | M03 | RT-STOCK (c, context) | Stock chart | F-09, F-13 | MUST |
| 122 | M03 | RT-CCC | Results | F-09 | MUST |
| 123 | M03 | RT-CCC | M03 Home, loan pack | F-09 | MUST |
| 201 | M02 | — | Home, Metrics, pack | H-02, B-46 | MUST |
| 202 | M02 | — | Raise Home, pack | H-03 | MUST |
| 203 | M02 | A-BURN-NO-GROWTH (via 220) | `WaterfallChart`, pack | H-04, H-05 | MUST |
| 204 | M02 | — | B2C Home, Metrics | B-09, B-13 | MUST |
| 206 | M02 | — | Metrics | H-07 | MUST |
| 208 | M02 | A-CHURN | Pack | H-11 | MUST |
| 209 | M02 | — | Pack, Operate Home | H-12 | MUST |
| 210 | M02 | — | Metrics | H-13 | MUST |
| 213 | M02 | A-CAC-PAYBACK (via 219) | Pack | H-14 | MUST |
| 214 | M02 | — | Pack | H-15 | MUST |
| 216 | M02 | A-LTV-CAC band | Bootstrap Home | H-17 | MUST |
| 217 | M02 | — | Pack | H-18, H-19 | MUST |
| 218 | M02 | A-LTV-CAC | Pack | H-20 | MUST |
| 219 | M02 | A-CAC-PAYBACK | Operate Home, pack | H-21 | MUST |
| 220 | M02 | A-BURN-MULTIPLE, A-HIRE-TIMING, A-BURN-NO-GROWTH | Raise Home, pack | H-24 | MUST |
| 224 | M02, M03 | A-DEFAULT-ALIVE (g) | Pack "growth"; M03 "vs last year" | H-31 | MUST |
| 301 | M03 | — | Home, Results, loan pack | B-07, E-19, E-20 | MUST |
| 302 | M03 | RT-MARGIN | Results, loan pack | C-01, C-07 | MUST |
| 304 | M03 | — | Results, loan pack | NEW F-17 | MUST |
| 305 | M03 | RT-BRANCH-PAYBACK (via 306) | Results by branch | NEW | MUST |
| 306 | M03 | RT-BRANCH-PAYBACK | New-branch KPI, `CostBreakdown` | J-32 | MUST |
| 401 | M04 | — | Results | B-04 | MUST |
| 402 | M04 | SD-UTIL-LOW, SD-UTIL-HIGH, gauge | Home, plan pack | B-44 | MUST |
| 403 | M04 | SD-UTIL-HIGH, SD-HIRE-AHEAD | Plan-hiring KPI | C-31, B-44 | MUST |
| 404 | M04 | SD-UNDERPRICED | Home | NEW | MUST |
| 406 | M04 | SD-UNDERPRICED | Results | NEW | MUST |
| 407 | M04 | SD-PROJECT-LOSS (SHOULD) | Results, plan pack | H-33, NEW | MUST |
| 408 | M04 | — | Plan-hiring KPI, plan pack | NEW (IFRS 15.120 concept) | MUST |
| 409 | M04 | SD-CONCENTRATION | Home | NEW (IFRS 8.34 line) | MUST |
| 410 | M04 | SD-FX (SHOULD) | Home | C-12 | MUST |
| 501 | M03 (M04 SHOULD) | RT-DSCR | Bank-loan KPI, loan pack | J-08, J-10, J-11 | MUST |
| 601 | All | SD-HIRE-AHEAD (inputs) | Hiring plans | C-17 | MUST |
| 602 | M04 | — | Plan-hiring KPI | H-32 | MUST |
| 005, 007, 008, 010, 011, 103, 112, 114, 124, 205, 207, 211, 212, 215, 221, 222, 223, 225, 303, 307, 308, 405, 411, 502, 503, 504, 603 | As §3.8 | A-CHURN context, RT-CCC context | Results | As §3.8 | SHOULD |
| 226, 309, 505 | — | — | — | H-36, —, J-09 | LATER |

---

## 11. Revision log

| Revision | Date | Change |
|---|---|---|
| 1 | 2026-10-23 | First draft: 84 metrics (54 MUST, 27 SHOULD, 3 LATER), conventions, FD-11/12/13/17/20/21 resolved, FD-M01 to FD-M11, benchmark policy, 52-row thresholds registry with 11 inconsistencies, golden-derived and kernel vectors, EG-M01 to EG-M06, 30 cross-module mismatches |
