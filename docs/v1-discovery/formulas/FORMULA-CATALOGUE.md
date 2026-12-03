# Finioo V1 Formula Catalogue

| | |
|---|---|
| **Status** | Phase 2 draft (catalogue). Phase 3 fills in the authoritative sources; Phase 4 turns each entry into a spec and tests |
| **Date** | 2026-10-21 |
| **Owner** | Founder (signs); prepared by the financial-modelling analyst (Claude) |
| **Inputs** | `competitors/{cfo-ai-runway, liveplan, causal, brixx, carta-pulley, ai-plan-generators}.md`; `research/02-accuracy-audit.md`; `research/seg-healthcare.md`; `research/rev3-accuracy-without-ca.md`; `FINIO_V1_PRODUCT_UNDERSTANDING.md` §4.6 and §6; `DECISIONS.md` |
| **Scope** | Every formula or rule the V1 engine needs for the SaaS, Healthcare (hospital) and Generic templates, plus funding, statements, metrics, scenarios and actuals |
| **Not** | Tax or legal advice. Rates quoted for Bangladesh keep the verification status given in the research files |

---

## 1. How to read this

**What this file is.** One list of every calculation the Finioo engine must perform, with no duplicates. Each entry says what the formula is, which market leaders already do it (and where we read that), where they disagree, what Finioo will do by default and why, and what kind of official source must confirm it before we ship.

**The rule behind it.** You asked for one thing: never invent financial logic. So every entry either:
1. copies what a market leader documents, citing the section of our teardown; or
2. where no competitor documents it, is marked **[GAP]** and must be taken straight from a standard (IFRS, Excel function docs, YC's SAFE documents, NBR law, a banking or hospital convention). Section 5 lists all the gaps.

Where leaders disagree, the entry lists the options and proposes a default. Where the choice changes numbers a banker or investor will look at, and the evidence does not settle it, the entry is marked **FOUNDER DECISION** and collected in §4.3 with a recommendation.

**How an entry is laid out.**

```
### B-09 Subscription customer roll-forward · V1-core       ← ID, name, priority
- Formula:  the calculation, with every variable defined
- Who:      products that do it, with the teardown section (see codes below)
- Differ:   where they disagree, and the options (omitted when they agree)
- Default:  what Finioo does, and a one-line reason ("Why")
- Fixes:    the PoC defect ID from the accuracy audit, if any
- Source needed: the kind of authoritative source Phase 3 must find
```

**Priority.**
- **V1-core**: needed by the first working slice of either persona (SaaS founder core or hospital project core, `PU §4.6.9`). Without it, a golden model cannot pass.
- **V1**: in the first public release, but not on the critical path.
- **Later**: V1.x or later. Listed so the design leaves room for it.

**Four kinds of ID appear in this file; do not mix them up.**
- **Catalogue IDs** always have two digits: `B-07`, `H-12`. They are this file's entries.
- **PoC defect IDs** from the accuracy audit have no leading zero and appear after "Fixes:", after "Aud", or in §4.1: `C-4`, `H-12`, `M-14`, `L-1`.
- **Hard identities** from the accuracy charter are written with the word "identity": "identity H-14" (PU §6.3).
- **Parity-checklist rows** from the product understanding always follow "PU": "PU §4.6.3 B-25" or "PU C-18".

**Product codes in "Who".**

| Code | Product | Teardown file |
|---|---|---|
| cfo | cfo.ai "Ari" (formerly Runway Financial; "Runway" means the legacy product) | `competitors/cfo-ai-runway.md` |
| LP | LivePlan (BPP = its predecessor Business Plan Pro) | `competitors/liveplan.md` |
| Cau | Causal (now Lucanet xP&A) | `competitors/causal.md` |
| Brx | Brixx (IB = IdeaBuddy, Appendix A of the same file) | `competitors/brixx.md` |
| Carta, Pul | Carta, Pulley (YC = the YC SAFE documents quoted there) | `competitors/carta-pulley.md` |
| Upm, PAI, 15MP, VK, BZ, PH | AI generators: Upmetrics, PrometAI, 15 Minute Plan, Venturekit, Bizplanr; ProjectionHub | `competitors/ai-plan-generators.md` |
| Aud | PoC accuracy audit (defect IDs C-, H-, M-, L-; engine requirements E1–E10) | `research/02-accuracy-audit.md` |
| Seg | Healthcare segment research | `research/seg-healthcare.md` |
| Rev3 | Accuracy without a CA (identities H-13 to H-19, metamorphic tests M1–M10) | `research/rev3-accuracy-without-ca.md` |
| PU | Product understanding (accuracy charter §6; parity checklist §4.6) | `FINIO_V1_PRODUCT_UNDERSTANDING.md` |

A reference such as "LP §6.1 R4" means section 6.1, row R4 of the LivePlan teardown. "Cau §9.20" means item 20 of Causal's section 9.

**Notation used in formulas.**

| Symbol | Meaning |
|---|---|
| `t` | A model period (one calendar month). `t−1` is the previous month |
| `D(t)` | Days in month `t` |
| `FY(t)` | The fiscal year that contains month `t` |
| `X_open(t)`, `X_close(t)` | Opening and closing balance of a stock. Always `X_open(t) = X_close(t−1)` |
| `Σ` | Sum |
| `max(a, b)`, `min(a, b)` | Larger, smaller of two values |
| `1[condition]` | 1 if the condition is true, else 0 |
| `r` | An annual rate; `i` a per-period rate |
| `null` | "No value entered" (different from zero; see A-11) |

**Source codes in "Source needed"** (Phase 3 fills in the exact document, paragraph, URL and date):

| Code | Meaning |
|---|---|
| IFRS / IAS / IFRS for SMEs | The named standard and paragraph (paragraph numbers here are our best reading; Phase 3 must quote them) |
| XL | Microsoft Excel function documentation (PMT, IPMT, PPMT, XIRR, XNPV, NPV, IRR, SLN, DB, ROUND, YEARFRAC) |
| YC | YC Post-Money SAFE User Guide and the SAFE forms |
| SaaS | A canonical SaaS-metric source (a16z "16 Startup Metrics", David Skok "SaaS Metrics 2.0", SaaS Capital, the metric's originator) |
| PF | Project-finance or bank convention (FAST Standard, Ed Bodmer, Bangladesh bank credit-appraisal practice) |
| HOSP | Hospital KPI definitions (WHO hospital statistics, Indian listed-hospital investor reporting, DGHS) |
| NBR | Income Tax Act 2023, Finance Act 2026, VAT & Supplementary Duty Act 2012, Customs Act 2023 |
| LAB | Bangladesh Labour Act 2006 and Labour Rules 2015 |
| BB | Bangladesh Bank circulars |
| CoA94 | Companies Act 1994 (Bangladesh) |
| CLDR | Unicode CLDR number-formatting data (Indian and Bangla grouping) |
| FMC | ICAEW Financial Modelling Code / FAST Standard (modelling conventions) |
| Engine | No outside standard exists. Defined by Finioo's own spec and proven by property and metamorphic tests (Rev3 §4) |

---

## 2. Domains

### A. Engine rules (time, roll-ups, overrides, actuals vs forecast, rounding, blanks, circularity, precedence)

### A-01 Period calendar · V1-core
- **Formula:** The model is a list of calendar months `t = 0 … N−1`, each with a real start date, end date and `D(t)`. Model start is the 1st of a month. Horizon `N ≤ 180` months (15 years).
- **Who:** Cau §6.2 (time steps indexed from 0, `daysinmonth`); cfo §6.3; LP §4.5 (3 or 5 years); Brx §5.2 (months are atomic; ≤ 10 years).
- **Differ:** Horizon limits differ (Brx 10 years, LP 5). Cau also allows days, weeks and quarters.
- **Default:** Months only, up to 15 years. *Why:* the hospital bank case needs 10–15 years (Seg §9.2); months are the unit every competitor uses.
- **Fixes:** L-5 (no calendar); Aud E2.
- **Source needed:** FMC (timeline conventions).

### A-02 Fiscal year · V1-core
- **Formula:** `FY(t)` = the 12-month window that starts in `fiscal_start_month`. Label = start year–end year, e.g. "FY2026-27" for July 2026–June 2027.
- **Who:** LP §4.5 (fiscal-year start month); Brx §5.2 (financial year end); Cau §6.2 (`fiscalmonth`, `fiscalyear`); cfo §6.3 (calendar years only).
- **Differ:** cfo has no fiscal-year setting.
- **Default:** Configurable. BDT models default to July–June; USD models to January–December. *Why:* the Bangladesh income year runs July–June; cfo's calendar-only design is listed as a gap for Bangladesh (cfo §8 Avoid 3).
- **Fixes:** L-5; Aud E2.
- **Source needed:** NBR (ITA 2023 definition of "income year"); CoA94 (financial year).

### A-03 One timeline, mixed display granularity · V1-core
- **Formula:** The engine always computes monthly for the whole horizon. Reports show months for the first `N_m` months (default 36 for SaaS; the construction phase plus year 1 for hospitals) and fiscal years after that, using the roll-up rules in A-14.
- **Who:** LP §4.5 (monthly detail for 1–5 years, then annual); PH and 15MP (AIG §5 "Time" row: year 1 monthly, then annual).
- **Differ:** Competitors do not say whether later years are computed monthly or annually.
- **Default:** Compute monthly always; only the display switches. *Why:* one code path, and annual figures then equal the sum of months by construction (Rev3 M6).
- **Fixes:** M-8 (different tabs used 36 and 60 months).
- **Source needed:** FMC.

### A-04 Partial first period · V1
- **Formula:** An event dated inside a month (start date, commissioning date, termination) is prorated: `share(t) = days_active_in_t / D(t)`.
- **Who:** cfo §6.5 (salary proration by employment dates); Brx §5.2 (plan start assumed at the start of the month).
- **Default:** The model itself starts on the 1st; events inside a month are prorated by days. *Why:* matches cfo's documented proration and keeps the model start simple, as Brx does.
- **Source needed:** FMC.

### A-05 Period offset (lag) reference · V1-core
- **Formula:** `X[t−k]` reads variable X, k months earlier, at the same dimension items. Before the model start: stocks read their opening balance; flows read 0 and raise a warning if the formula needs pre-start history.
- **Who:** cfo §6.1 and §9.3 (`X[-n]`); Cau §6.2 and §9.3 (`t−k`; out of range returns empty).
- **Differ:** Cau returns "empty" out of range; cfo does not say.
- **Default:** As above. *Why:* a stock before the start genuinely equals the opening balance; returning 0 would break roll-forwards.
- **Source needed:** Engine.

### A-06 Self-reference must be explicit · V1-core
- **Formula:** A formula may read its own variable only at `[t−k]` with `k ≥ 1`. A same-period self-read is a circular error (A-29).
- **Who:** Cau §6.2 and §9.2 (a self-reference silently means "previous"); Runway (cfo §6.1: self defaulted to "last month"); cfo §6.8 (`[-1]` is not circular).
- **Differ:** Causal and Runway make self = previous implicitly; cfo requires the explicit `[-1]`.
- **Default:** Explicit `[-1]`. *Why:* an AI editing names reads explicit offsets reliably; implicit rules hide intent.
- **Source needed:** Engine.

### A-07 Date-range aggregation (TTM, YTD, QTD, trailing N) · V1-core
- **Formula:** `TTM(t) = Σ X[t−11 … t]`; `YTD(t) = Σ X from the first month of FY(t) to t`; `trailing_avg_N(t) = Σ X[t−N … t−1] / N`. Ranges include both ends; a reversed range is empty.
- **Who:** cfo §6.1 and §9.4 (calendar YTD); Cau §6.2 (spans must be aggregated).
- **Differ:** cfo's YTD is calendar-year only.
- **Default:** YTD and QTD follow the fiscal year. *Why:* Bangladesh FY.
- **Source needed:** Engine.

### A-08 Named variables and dimension matching · V1-core
- **Formula:** A formula names variables, not cells. A plain reference reads the other variable at the same period and the same dimension items as the cell being calculated. Filters (`X[Dept = "ICU"]`, `X[Dept in {…}]`, `X[Dept in any]`) narrow it; unnamed dimensions follow the cell.
- **Who:** cfo §6.1 and §9.1–9.2; Cau §6.4 and §9.1.
- **Default:** Adopt as documented. *Why:* both leaders agree; it is the basis of an AI-editable model (PU A-1).
- **Source needed:** Engine.

### A-09 Lookup and absolute reference · V1
- **Formula:** `X$` does not follow the row or period; `X$[Key = this.Key]` looks up one item; a reference across a linked dimension (Product → Product group) resolves through the mapping automatically.
- **Who:** cfo §6.1 and §9.5; Cau §6.4 and §9.13.
- **Default:** Adopt. *Why:* replaces VLOOKUP, which both leaders removed.
- **Source needed:** Engine.

### A-10 Which formula fills a cell (precedence ladder) · V1-core
- **Formula:** For each cell, first match wins: (1) actual value inside the actuals range (A-23); (2) value or formula typed into that one cell; (3) formula for a named item; (4) formula for a group of items; (5) the line's default formula; ties go to the most recently saved. Formulas the system or AI generated rank below anything the founder saved. A founder-confirmed value is never changed by AI regeneration, only by an explicit instruction.
- **Who:** cfo §6.2 and §9.6 (5-rule ladder; generated formulas rank lower); Runway (cfo §6.2: hard-codes always win); Cau §5 and §9.1 (overrides with "reset"); PAI (AIG §8.2 D9: regeneration overwrote user numbers; vendor's fix).
- **Differ:** Runway fell back to "repeat last month"; Cau treats data as un-overridable.
- **Default:** cfo's ladder plus the "founder-confirmed wins" rule. *Why:* without a fixed ladder an AI and a human editing the same model fight; PAI shows the trust cost.
- **Source needed:** Engine.

### A-11 Blank is not zero · V1-core
- **Formula:** Every input is either a number (including 0) or `null`. A required driver left `null` is a typed validation error, never a silent default. In arithmetic, an optional `null` counts as 0 in sums but is excluded from average, min, max, median and count. `x / null` is an error. A comparison with `null` is `null`.
- **Who:** cfo §6.1 and §9.7–9.8 (`null + 1 = 1`; divide by null is an error; uncovered number cells read 0); Cau §6.1 and §9.5 (blank = 0 except in averages); Runway (cfo §6.2: default "self × last month").
- **Differ:** cfo reads an uncovered cell as 0 (and warns on close); Runway flat-lined it.
- **Default:** As above; never repeat last month, never substitute a default. *Why:* the PoC's `||` fallbacks turned "0% premium" into 100% (audit H-7); an AI setting 0 must get 0.
- **Fixes:** H-7; H-11 (`initialCash || 100000000`); Aud E7.
- **Source needed:** Engine (Rev3 M3 "zero equals absent").

### A-12 Division guard · V1-core
- **Formula:** `ratio = num / den` if `den ≠ 0`, else `null` (shown "n/a"). Never 0, never infinity.
- **Who:** cfo §6.4 (`if(Revenue <> 0, …, 0)`) and §6.7 ("calculate margins only when the denominator exists and is nonzero"); Cau §6.1 (`if_error`).
- **Differ:** cfo's example returns 0; its own skill rule says not to compute.
- **Default:** `null`. *Why:* a 0% margin on zero revenue is a false statement.
- **Fixes:** M-11 (division by `totalDoctors = 0`); H-2 (no guard for churn = 0).
- **Source needed:** Engine.

### A-13 Operators and conditionals · V1
- **Formula:** `+ − × ÷`, `^`, `50% = 0.5`, comparisons, `and`/`or` (short-circuit), `if(c, a, b)` with the else branch required. A chain such as `2 ^ 3 ^ 2` without brackets is rejected.
- **Who:** cfo §6.1 and §9.9 (`^` is right-associative: 512); Cau §6.1 and §9.6 (`else` mandatory).
- **Differ:** cfo evaluates `^` right to left; Excel evaluates it left to right (64).
- **Default:** Require brackets for chained `^`. *Why:* Excel export parity (PU R18) and cfo disagree; refusing ambiguity avoids both errors.
- **Source needed:** XL (operator precedence).

### A-14 Typed series and time roll-up · V1-core
- **Formula:** Each series is declared `flow`, `stock`, `rate` or `average`. Quarter/FY value: flow = `Σ months`; stock = value of the last month (a missing last month stays empty); rate = recomputed from the rolled-up components (A-15); average = day-weighted mean. A series without a declared type cannot roll up (error, never 0).
- **Who:** cfo §6.8 and §9.38 (SUM, LAST, AVERAGE; no rollup reads 0 and is flagged); Cau §6.3 and §9.9 (Sum, Final, Initial, Average, Formula); Aud §0 (PoC's stock/flow handling was correct).
- **Differ:** cfo shows 0 for a series with no rollup.
- **Default:** As above, with an error instead of 0. *Why:* typed series is Aud E4; silent 0 hides mistakes.
- **Fixes:** H-9 (Rule of 40 from monthly figures); L-5; Aud E4.
- **Source needed:** FMC.

### A-15 Ratios aggregate as a ratio of totals · V1-core
- **Formula:** A parent or period total of a ratio = the ratio recomputed on summed components, e.g. `GM%(total) = (Σ Revenue − Σ COGS) / Σ Revenue`. Never the sum or plain average of child ratios.
- **Who:** Cau §6.3 (worked example: Sum 60% and Average 30% are wrong; Formula gives 46.4%) and §9.8; cfo §6.8 and §9.37 ("cfo.ai does not average rates").
- **Default:** Adopt. *Why:* both agree; occupancy summed across wards is the classic hospital error.
- **Fixes:** M-5 (three gross margins).
- **Source needed:** Engine.

### A-16 Breakdown totals · V1-core
- **Formula:** `Parent = Σ direct children`; a source roll-up is never added to its own children.
- **Who:** cfo §6.8 and §9.37; Cau §6.3 (dimension Sum); LP §4.4 (Forecast Groups).
- **Default:** Adopt.
- **Source needed:** Engine.

### A-17 Import aggregation · V1
- **Formula:** Imported rows inside one period combine by `Sum` (transactions) or `Last` (balances, attributes). A sparse attribute (e.g. salary) carries forward its last non-null value; an explicit 0 replaces it.
- **Who:** cfo §6.8 and §9.39; Cau §6.3 and §9.10 (Sum, Average, Median, Initial, Final, Count).
- **Default:** Sum for flows, Last for balances and attributes.
- **Source needed:** Engine.

### A-18 Spreading an annual amount into months · V1-core
- **Formula:** Equal spread `monthly = annual / 12`, or day-weighted `monthly(t) = annual / 365 × D(t)` (366 in a leap year).
- **Who:** Cau §6.2 and §9.11 ("going down a level is done by division"); cfo §6.6 and §9.29 (`Annual Fee / 365 × daysin(month)`).
- **Differ:** Equal vs day-weighted.
- **Default:** Equal spread, with day-weighted as a per-line option (rent, insurance). *Why:* equal spread is what founders expect and matches an annual total exactly; day-weighting is offered where contracts accrue daily.
- **Source needed:** FMC.

### A-19 Amount-by-frequency · V1-core
- **Formula:** An input "per month / per quarter / per year / one-off" maps to months in two separate ways: **recognition** (P&L) spreads a quarterly or annual amount evenly over the months it covers; **payment** (cash) can be a lump in the payment month (see F-01).
- **Who:** Brx §4.4 and §6.3 (frequency dropdown; lump vs spread not documented for operating costs); LP §5 (entry patterns).
- **Differ:** Brx does not say whether a quarterly cost is a lump or spread.
- **Default:** Spread for P&L, lump (or terms) for cash, shown separately. *Why:* the accrual basis requires the expense in the period it relates to.
- **Source needed:** IAS 1 / IFRS 18 (accrual basis).

### A-20 Entry patterns · V1-core
- **Formula:** Every driver can be: constant from a start month; a month-by-month grid; a % of total revenue or of one stream; a one-time dated amount; a % of net profit (dividends only); or "same month last year × (1 + g)".
- **Who:** LP §5 entry-pattern table; Brx §4.4; Upm §6.2 U4.
- **Default:** Adopt these six patterns. *Why:* LP's founders learn one mental model; they map 1:1 to AI tool arguments (LP §8 Copy 2).
- **Source needed:** Engine.

### A-21 Fill series · V1
- **Formula:** Linear `x_k = A + k × S`; compound `x_k = A × (1 + p)^k`, where k counts periods of a stated length (month or year).
- **Who:** Brx §6.1 (Fill; `>100i10`, `>100g10`) and §9.9; Upm §6.2 U4 (compounding period not documented); AIG §9.4.
- **Default:** Both, always stating the compounding period. *Why:* Upm's undocumented compounding is the warning.
- **Source needed:** Engine.

### A-22 Top-down allocation ("splash") · V1
- **Formula:** A total `T` entered on a parent is split to items by: equal split `T / n`; pro rata `T × v_i / Σ v`; or repeat (each item gets T). Rounding residue goes to the last item (A-28).
- **Who:** Cau §4 step 4 and §9.12 (Equal, Pro-Rata, Repeat all leaves, Repeat).
- **Default:** Equal and pro rata; "repeat" only for rates.
- **Source needed:** Engine.

### A-23 Actuals vs forecast (Last close) · V1-core
- **Formula:** `value(t) = actual(t)` for `t ≤ LastClose` where an actual exists; otherwise the forecast formula. `LastClose` is stored per scenario and moves only by a user action; moving it rewrites no formula. The original plan stays in a frozen snapshot (L-02) for plan-vs-actual.
- **Who:** cfo §6.3 and §9.10; Cau §4 step 6 and §9.7 (data wins where it exists; cannot be overridden); LP §4.7 ("Show actuals through"; the forecast is never overwritten); Brx §4.6.
- **Differ:** LP overlays actuals without replacing the forecast; Cau replaces the forecast with data up to the Last actual date.
- **Default:** cfo/Cau behaviour, plus a frozen plan snapshot so the LP-style comparison still works. *Why:* forecasts must continue from real balances (A-25) while the plan stays comparable.
- **Source needed:** Engine (FP&A practice).

### A-24 Missing-formula warning on close · V1
- **Formula:** When LastClose moves, list every variable that has no formula (or no actual) in the months that changed side.
- **Who:** cfo §6.3 and §9.11.
- **Default:** Adopt.
- **Source needed:** Engine.

### A-25 Opening seam after the last actual month · V1-core
- **Formula:** For every stock, `X_open(LastClose + 1) = actual X_close(LastClose)`. Flows follow their forecast formulas.
- **Who:** cfo §6.3 ("a formula that reads the previous month… starts from the last Actuals month"); Brx §4.6 (actuals-to-date carry cumulative lines forward).
- **Default:** Adopt.
- **Source needed:** Engine.

### A-26 Run-rate seed · V1
- **Formula:** `Forecast X(t) = average of X over the N months ending at LastClose`, `N ∈ {3, 6, 12}`, the same for every forecast month.
- **Who:** cfo §6.3 and §9.12; Cau §6.8 and §9.18 (`avg(X[lastActualDate−2 : lastActualDate])`).
- **Default:** Offer N = 3, 6, 12; default 3; warn when the last month is unusual (cfo §6.4).
- **Source needed:** Engine.

### A-27 Posting precision and rounding · V1-core · FOUNDER DECISION (FD-01)
- **Formula:** Drivers compute in float64. Each journal line is rounded once, at posting, to integer minor units (poisha or cents) **half away from zero**; the credit side is the exact negative of the debit side. Display rounding happens only at render.
- **Who:** None of the competitors documents a rounding rule [GAP]. Carta §6.2 (share-rounding order matters: floor once at the end).
- **Differ:** Revision 2 chose half-even; Rev3 §3.4 and PU §6.2.6 recommend half away from zero (Excel `ROUND` parity).
- **Default:** Half away from zero (decision R1, awaiting your confirmation). *Why:* every Excel cross-check becomes exact to the poisha.
- **Fixes:** M-14; Aud E3.
- **Source needed:** XL (ROUND); ISO 4217 (minor units).

### A-28 Allocation remainder · V1-core · [GAP]
- **Formula:** When an amount `T` is split into n rounded parts, round each part, then add `T − Σ parts` to the last part so the parts sum exactly to T.
- **Who:** None documented.
- **Default:** Residual to the last period or item. *Why:* keeps totals exact (deferred revenue, loan schedules, splashes).
- **Fixes:** M-14 (displayed users × ARPU ≠ revenue).
- **Source needed:** FMC.

### A-29 Circularity detection · V1-core
- **Formula:** Build the dependency graph per period. A cycle (two variables reading each other in the same period, a same-period self-read, a parent reading its children) is error `#CIRC` unless every node in the cycle is flagged `circular` (A-30). Reads of `[t−1]` never form a cycle.
- **Who:** cfo §6.8 and §9.33; Aud §6.6.
- **Default:** Adopt.
- **Source needed:** Engine.

### A-30 Iterative solver for declared circularity · V1-core
- **Formula:** For a flagged cycle, iterate `x_{k+1} = F(x_k)` from `x_0` = the previous period's values until `max |x_{k+1} − x_k| < 0.01` minor units or 100 iterations; report iterations and residual; non-convergence is an error.
- **Who:** Pul §4.2 (Excel export uses iterative calculation and a "circuit breaker" cell); Carta §6.15 (iterative conversion maths); cfo §6.1 avoids circularity entirely (reads `[-1]`).
- **Differ:** cfo forbids circularity; Carta/Pulley solve it.
- **Default:** PU §6.2.7 rule (100 iterations, 0.01 tolerance, visible convergence report). *Why:* IDC, interest on average balances and some SAFE conversions are genuinely circular (Aud §6.6).
- **Fixes:** Aud E10.
- **Source needed:** PF (Bodmer on circular IDC); XL (iterative calculation).

### A-31 Determinism · V1-core
- **Formula:** Same inputs + same `engine_version` ⇒ identical output hash (identity H-19).
- **Who:** cfo §2 ("the math is always deterministic"); Rev3 §3.3.
- **Default:** Adopt; hash every snapshot.
- **Fixes:** M-13 (engine drifted from its tests); Aud E9.
- **Source needed:** Engine.

### A-32 Money and unit typing · V1-core
- **Formula:** Every money value is stored as `{amount, currency}` in the model's functional currency (or a line's own currency, converted by G-24). Every input carries unit, period behaviour (flow/stock/rate) and valid range.
- **Who:** Aud §7.1 E5 and E7; cfo §6.6 (FX as an explicit assumption); Cau §6.13.
- **Default:** Adopt.
- **Fixes:** C-8 (inputs converted twice; costs ×12–29 in USD mode).
- **Source needed:** IAS 21 (functional currency).

### A-33 Zero equals absent · V1-core
- **Formula:** A line whose volume is 0 produces outputs identical to deleting the line (metamorphic test M3).
- **Who:** Rev3 §4.3 M3.
- **Default:** Enforce in tests.
- **Fixes:** H-7.
- **Source needed:** Engine.

### A-34 Scale and currency invariance · V1-core
- **Formula:** Multiplying every money input by k multiplies every money output by k (within 1 minor unit per posting); ratios are unchanged. Switching presentation currency changes no stored number (Rev3 M1, M2).
- **Who:** Rev3 §4.3.
- **Default:** Enforce in tests.
- **Fixes:** C-8.
- **Source needed:** Engine.

### A-35 Operation log, undo and replay · V1-core
- **Formula:** Every change is an operation with attribution. Undo of change C also undoes later changes to the same objects; Restore(t) is itself a recorded change. Applying N operations then undoing N returns the original hash (Rev3 M10).
- **Who:** cfo §5.3 and §9.44; Brx §4.8 (Restore adds a version).
- **Default:** Adopt.
- **Fixes:** Aud E8.
- **Source needed:** Engine.

### A-36 Identity failure handling · V1-core
- **Formula:** After every batch, run the hard identities (G-22). If any fails, roll back the whole batch, report "Finioo found an internal inconsistency; nothing was saved", and file a defect. Invalid inputs get a typed error the AI can act on. Soft guardrails never block.
- **Who:** PU §6.2.12; Rev3 §3.3.
- **Default:** Adopt.
- **Fixes:** C-1 (the tautological "balanced" badge).
- **Source needed:** Engine.

### A-37 Explain any number · V1-core
- **Formula:** `explain(line, period, scenario)` returns the formula, its inputs with values, the journal lines behind it, each input's provenance (founder / template / benchmark / web research / AI estimate / import) and its last change.
- **Who:** cfo §2 and §6 ("each figure prints its lineage back to the source line"); Brx §4.5 ("every figure… can be traced back to its source component").
- **Default:** Adopt.
- **Source needed:** Engine.

### A-38 Model-size budget · V1
- **Formula:** `cells = variables × dimension items × periods × scenarios`; enforce a limit and show usage.
- **Who:** Cau §5 and §9.48 (150M per organisation in xP&A; 1M in Causal 2025).
- **Default:** Adopt with a limit set after performance testing.
- **Source needed:** Engine.

### A-39 Weekly / 13-week cash view · Later
- **Formula:** A separate weekly timeline for the next 13 weeks with weekly formulas; weeks roll into the month of their start date.
- **Who:** cfo §6.7 (formulas written for months do not fill weeks); Cau §6.2 (weeks roll into the month of the week's start).
- **Default:** Later (PU C-18).
- **Source needed:** Engine.

---

### B. Revenue

### B-01 Revenue stream types · V1-core
- **Formula:** Every revenue line is a typed stream: `unit`, `service` (per customer or per service), `hourly`, `subscription`, `usage`, `contract`, `capacity` (beds, rooms, machines; see K), or `revenue-only` (direct amount or % of another stream). Each type has its own inputs; the engine posts each type through the same recognition (B-16) and cash (F-01) rules.
- **Who:** LP §5 (unit sales, billable hours, recurring charges, revenue only); Upm §5 (5 types); IB (unit sales, service charges, billable hours, occupancy rates, subscription); Brx §5.1 (Income, Subscription, Rental); cfo §6.4 (method by revenue type).
- **Differ:** Only IB offers "occupancy rates"; no one offers a hospital capacity type (AIG §5 observation).
- **Default:** The LP/Upm taxonomy plus `capacity` and `contract`. *Why:* the de facto standard founders expect, plus the hospital driver chain nobody ships.
- **Source needed:** IFRS 15 (revenue recognised per performance obligation).

### B-02 Unit sales · V1-core
- **Formula:** `Revenue(t) = Units(t) × Price(t)`.
- **Who:** LP §6.1 R1; Brx §6.1 ("Income per unit"); Upm §6.2 U1; PAI §6.1 P1; cfo §6.4 (usage: volume × price); IB.
- **Default:** Adopt.
- **Source needed:** IFRS 15 (transaction price).

### B-03 Per-customer or per-service charge (and service mix) · V1
- **Formula:** `Revenue(t) = Customers(t) × Charge`. Service-mix variant: `Revenue(t) = Patients(t) × Σ_s (share_s × Rate_s × Units_per_patient_s)`, where `share_s` is the % of patients needing service s.
- **Who:** Upm §6.2 U2; IB (service charges); PH §6.6 H9 (home health: patients × % needing each service × hourly rate × hours per week).
- **Default:** Adopt both forms.
- **Source needed:** IFRS 15.

### B-04 Billable hours · V1
- **Formula:** `Revenue(t) = Hours(t) × Rate`; capacity form `Hours(t) = Staff(t) × Hours_per_staff × Utilisation`.
- **Who:** LP §6.1 R2; Upm §6.2 U3; IB ("HourlyRate × Hours × Staff × Utilisation", inferred); cfo §6.4 (projects or billable people × rate).
- **Default:** Adopt both forms.
- **Source needed:** IFRS 15.

### B-05 Usage revenue · V1
- **Formula:** `Revenue(t) = Volume(t) × Price`; tiered: `Σ_tiers min(max(Volume − lower_k, 0), upper_k − lower_k) × Price_k`.
- **Who:** cfo §6.4 and §9.18 ("volume times price"). Tiered pricing: none documented [GAP].
- **Default:** Flat price in V1-core; tiers V1.
- **Source needed:** IFRS 15 (variable consideration).

### B-06 Revenue linked to another stream · V1
- **Formula:** `Revenue(t) = p(t) × Revenue_source(t)`.
- **Who:** LP §6.1 R3 and §9.3; VK (AIG §5 "Revenue Only").
- **Default:** Adopt.
- **Source needed:** Engine.

### B-07 Direct-amount revenue · V1-core
- **Formula:** `Revenue(t)` = the amount entered (constant, grid, or annual total split by B-39).
- **Who:** LP §6.1 (revenue only); Brx §6.1 (Income mode).
- **Default:** Adopt, labelled "top-down" so the AI can propose a driver-based replacement.
- **Source needed:** Engine.

### B-08 Refunds, discounts and returns · V1
- **Formula:** `Net revenue(t) = Gross revenue(t) − Refunds(t) − Discounts(t)`, with `Refunds(t) = refund% × New billings(t)` (subscriptions) or `× Gross revenue(t)` (other streams). Refunds are contra-revenue, never an expense.
- **Who:** LP §6.1 R14 (negative revenue allowed); Upm §6.2 U5 and AIG §9.6 (net = gross × (1 − refund%)); Brx §6.1 (refunds as % of new subscription purchases; whether recognised revenue is reversed is not documented).
- **Differ:** Base of the % (new purchases vs all revenue).
- **Default:** % of new billings for subscriptions (Brx), % of gross revenue otherwise (Upm). A refund liability for expected returns (IFRS 15 Ex. 22) is Later.
- **Source needed:** IFRS 15 (refund liabilities; Illustrative Example 22).

### B-09 Subscription customer roll-forward · V1-core · FOUNDER DECISION (FD-14, fractional customers)
- **Formula:** `Cust_close(t) = Cust_open(t) − Churned(t) + New(t) + Reactivated(t)`; `Churned(t) = churn_m × Cust_open(t)`, applied to opening customers before new ones are added; `Cust_open(t) = Cust_close(t−1)`. Kept per plan.
- **Who:** LP §6.1 R4 and §9.4; Upm §6.2 U6 ("customers you have at the beginning of the period before new signups"); cfo §6.4 and §9.14; Cau §9.20 (`Customers[t−1] + New − Customers[t−1] × churn%`).
- **Differ:** All agree for monthly plans. None says whether customers are whole numbers (LP §6.1 R8: fractional customers undocumented).
- **Default:** As written. Customers are kept fractional internally and shown rounded (FD-14). *Why:* every leader churns the opening base; fractional customers avoid lumpy step artefacts in small models.
- **Fixes:** H-10 (MRR bridge did not reconcile); H-6.
- **Source needed:** SaaS (customer roll-forward); identity H-9.

### B-10 Churn on non-monthly plans happens at renewal only · V1-core
- **Formula:** For a plan billed every `R` months, `Churned(t) = churn_renewal × Renewing(t)`, where `Renewing(t)` = customers whose term ends in t (B-11). No churn in the months between renewals.
- **Who:** LP §6.1 R5 ("the churn rate applies only to quarterly renewals"); Brx §6.1 ("churn will only affect subscriptions which are up for renewal"); Upm §6.2 U6 ("during each renewal period").
- **Default:** Adopt. A monthly churn input on an annual plan is converted with B-12 and shown as both.
- **Source needed:** SaaS.

### B-11 Renewal cohorts · V1-core
- **Formula:** `Renewing(t) = Σ_k subscriptions started or last renewed at month t − R × k` that are still active; each renewal starts a new term of R months.
- **Who:** Brx §6.1 (inferred: renewals = subscriptions whose last payment was R months ago).
- **Default:** Adopt; tracked per plan and billing frequency.
- **Source needed:** Engine.

### B-12 Churn-rate conversions · V1-core
- **Formula:** Annual retention `= (1 − m)^12`; monthly churn from annual churn `a`: `m = 1 − (1 − a)^(1/12)`. Never `annual = 12 × monthly`.
- **Who:** Cau §6.8 (2%/month "equates to a 78% annual retention rate"; 0.98^12 = 0.785); Aud M-10 (PoC said "84%/yr" for 7%/month; correct is 58.1%).
- **Default:** Compound conversion everywhere.
- **Fixes:** M-10; H-9 (NRR mixed monthly churn × 12).
- **Source needed:** SaaS.

### B-13 Plan mix · V1-core
- **Formula:** `New_i(t) = New(t) × share_i`, with `Σ_i share_i = 1` validated (error otherwise). Free users are a separate stream with price 0, not a split of paying customers.
- **Who:** cfo §6.4 (customers by plan); Cau §6.8 (Modeler plan inputs).
- **Differ:** Not validated in any product documentation [GAP for the check].
- **Default:** Adopt with validation. *Why:* PoC tier caps could make shares ≠ 100% and silently create or destroy users.
- **Fixes:** M-12; H-6 (paying users re-split into a free tier).
- **Source needed:** Engine.

### B-14 Subscription billings · V1-core
- **Formula:** `Billings(t) = Σ_plans [ (New_i(t) + Renewing_i(t) − Churned_i(t)) × Price_i × R_i ] + New(t) × SetupFee`, where `Price_i` is the monthly price and `R_i` the billing period in months. A customer who cancels is not billed for that period. New customers are billed in their first month for a full period in advance.
- **Who:** LP §6.1 R6 (`Renewing × RenewalCharge + New × UpfrontFee`; first-month charge undocumented); Brx §6.1 (cash at each renewal); Upm §6.2 U6.
- **Differ:** LP does not say whether a new customer pays in the signup month.
- **Default:** Billed in advance in the signup month. *Why:* standard SaaS practice and Brx's documented example (cash each January for a 12-month plan).
- **Source needed:** IFRS 15 (billing vs recognition); SaaS.

### B-15 Subscription revenue (monthly-normalised) · V1-core
- **Formula:** `SubscriptionRevenue(t) = Σ_i ActiveCustomers_i(t) × Price_i` (monthly price), for customers active in month t, recognised ratably whatever the billing frequency.
- **Who:** cfo §6.4 and §9.15 (`Customers × Average Subscription Price`); Brx §6.1 (Price / RenewalPeriod per month).
- **Default:** Adopt; "active" = opening customers less churned plus new (new customers count from their start month).
- **Source needed:** IFRS 15 (performance obligation satisfied over time).

### B-16 Ratable recognition of contracts and prepayments · V1-core
- **Formula:** For a contract of value `V` and term `n` months starting at month `s`: `Revenue(t) = V / n` for `s ≤ t < s + n`, with the A-28 remainder rule. Cash follows billing (B-14) and terms (F-01), not recognition.
- **Who:** cfo §6.4 and §9.19 (Runway recipe); LP §6.1 R9 (spread multi-month charges); Brx §6.1 (revenue "spread over the renewal period").
- **Differ:** LP lets the user "recognise immediately" (cash basis).
- **Default:** Always ratable; a cash-basis view is a report only (B-19).
- **Fixes:** H-8 (no deferred revenue); C-1 (deferred revenue as 25% of monthly revenue).
- **Source needed:** IFRS 15 (satisfaction over time; Illustrative Example 18).

### B-17 Deferred revenue (contract liability) roll-forward · V1-core
- **Formula:** `DR_close(t) = DR_open(t) + Billings_exVAT(t) − Revenue_recognised(t)`; `DR ≥ 0` always (identity H-14). Unbilled revenue recognised before billing is a contract asset, never negative DR.
- **Who:** Brx §6.1 ("the subscription shows as a liability, which reduces"); LP §6.1 R9 (Prepaid Revenue; Change in Prepaid Revenue in cash flow); cfo §6.4 (line names only; "no formula documented").
- **Default:** Adopt with the identity check.
- **Fixes:** H-8; C-1.
- **Source needed:** IFRS 15 (contract liabilities and contract assets).

### B-18 Non-distinct setup and onboarding fees · V1
- **Formula:** Bill and collect at signup; recognise `SetupFee / n_benefit` per month over the benefit period, default the contract term (12 months in G1).
- **Who:** LP §6.1 R6 (upfront fee; recognition undocumented); Upm §6.2 U6 (one-time setup fee); Cau §6.6 (spread example with a $100 signup fee).
- **Differ:** No product documents the recognition period.
- **Default:** Contract term. *Why:* IFRS 15 treats a non-distinct upfront fee as an advance payment for future services (Rev3 §5.2 G1 mirrors IFRS 15 Ex. 53).
- **Source needed:** IFRS 15 (non-refundable upfront fees; Illustrative Example 53).

### B-19 Cash-basis revenue view · V1
- **Formula:** A report that shows collections instead of recognised revenue. It never changes the ledger.
- **Who:** LP §4.5 ("Multi-month charges: spread (accrual) or recognise immediately (cash)").
- **Default:** Report only. *Why:* LP's toggle changes the statements; Finioo keeps one accrual ledger.
- **Source needed:** IAS 1 / IFRS 18 (accrual basis).

### B-20 Expansion and contraction through plan moves · V1-core
- **Formula:** For each pair of plans, `Moves_{i→j}(t) = move_rate_{i→j} × Cust_open_i(t)`. `ExpansionMRR(t) = Σ_{P_j > P_i} Moves × (P_j − P_i)`; `ContractionMRR(t) = Σ_{P_j < P_i} Moves × (P_i − P_j)`. Simple alternative: `Expansion(t) = upsell% × MRR_open(t)`, `Contraction(t) = downsell% × MRR_open(t)`.
- **Who:** Cau §6.8 and §9.21 (Operating SaaS model: upsell % and downsell % of beginning MRR); Rev3 §5.2 (G1: 1.5% of Pro moves to Business each month); Aud H-10 (PoC used invented 2.5% / 1.5% constants).
- **Differ:** Plan moves vs % of MRR.
- **Default:** Plan moves when there are plans; % of MRR otherwise. *Why:* plan moves reconcile customers and MRR together; the PoC's constants did not.
- **Fixes:** H-10.
- **Source needed:** SaaS (expansion MRR definition).

### B-21 Reactivation · V1
- **Formula:** `Reactivated(t) = react% × churned pool` or an entered count; adds to customers (B-09) and to reactivation MRR (H-04).
- **Who:** Aud §5 (roll-forward includes reactivation); PU §6.3 H-9.
- **Default:** Optional input, default 0.
- **Source needed:** SaaS.

### B-22 Seat-based pricing · V1
- **Formula:** `MRR(t) = Accounts(t) × Seats_per_account(t) × Price_per_seat`; seat growth on existing accounts counts as expansion.
- **Who:** Rev3 §9.1 ("plans, seats"); none of the teardowns documents it [GAP].
- **Default:** Adopt.
- **Source needed:** SaaS.

### B-23 Price changes for existing customers · V1 · [GAP]
- **Formula:** A new price applies to new customers from its effective date; existing customers move to it at their next renewal (default) or immediately (option).
- **Who:** cfo §6.4 (pricing blog lists drivers but no formula).
- **Default:** At next renewal. *Why:* matches contract terms for annual plans; immediate change on monthly plans is an option.
- **Source needed:** IFRS 15 (contract modifications).

### B-24 Paid acquisition funnel by channel · V1-core
- **Formula:** `NewPaid_c(t) = Spend_c(t) / CPA_c`, or `Spend_c / CPC_c × visit→signup × signup→paid`. Marketing spend is the input; CAC is an output (H-14, H-15). Either a budget or a target CAC drives a channel, never both.
- **Who:** Aud §6.1–6.2 (CAC must be an output; spend → CPA); Rev3 §5.2 (G1: spend → CPA → new customers); Cau §7.1 (Marketing-driven SaaS template; formulas not published).
- **Default:** Adopt.
- **Fixes:** H-1 (CAC meant cost per signup); C-5 (marketing budget and CAC charged together).
- **Source needed:** SaaS.

### B-25 Free-to-paid conversion with a lag · V1
- **Formula:** `NewPaid(t) = Σ_k Signups(t − k) × conv × lag_k`, with `Σ_k lag_k = 1`.
- **Who:** Aud §6.1 (explicit funnel with a conversion-lag distribution).
- **Default:** Adopt.
- **Fixes:** H-6.
- **Source needed:** SaaS.

### B-26 Referral (viral) acquisition on new users only · V1
- **Formula:** `Referred(t) = Σ_k New(t − k) × invites_per_user × invite_conv × cycle_k`, with `Σ cycle_k = 1`; applied to new users only, not the whole base.
- **Who:** Aud §6.3 and M-1.
- **Default:** Adopt.
- **Fixes:** M-1 (K-factor applied to the entire base every month).
- **Source needed:** SaaS (K-factor definition).

### B-27 Market saturation cap · V1
- **Formula:** `New(t) ≤ max(0, SAM × max_share − Cust_open(t))`; logistic option `Cust(t) = Cap / (1 + e^{−k(t − t_mid)})`.
- **Who:** Aud §6.4 (every growth driver needs a TAM/SAM ceiling); Cau §6.6 (`logistic_ramp`); Rev3 §5.2 (organic with a saturation cap).
- **Default:** Hard cap in V1-core inputs; logistic as an option.
- **Fixes:** M-1.
- **Source needed:** SaaS (Bass diffusion / logistic adoption).

### B-28 Sales-capacity bookings · V1
- **Formula:** `NewCustomers(t) = Σ_reps Quota_month × ramp(months_since_start) × attainment% / ACV_per_customer` (or new customers per rep per month); `ramp` = 0 during a cliff, then linear to 100%.
- **Who:** cfo §6.5 and §9.26 (2-month cliff, 6 months to full ramp; 25/50/75% productivity); Cau §6.8 (one salesperson, two new customers per month each).
- **Default:** Adopt; ramp curve entered explicitly.
- **Source needed:** SaaS.

### B-29 Pipeline-weighted bookings · Later
- **Formula:** `Bookings(m) = Σ won deals closed in m + Σ open deals × probability`, placed in their expected close month; revenue then follows each contract's start date and term (B-30).
- **Who:** cfo §6.4 and §9.17.
- **Default:** Later (CRM import is V1.x).
- **Source needed:** SaaS.

### B-30 Dated B2B contracts · V1
- **Formula:** Each contract has start month, term, value, renewal probability and price escalation; revenue by B-16; renewal at end `× renew%` with `× (1 + escalation)`.
- **Who:** cfo §6.4 (Runway recognition recipe with start and end dates).
- **Default:** Adopt.
- **Fixes:** M-2 (B2B ramp keyed off the absolute month and flat forever).
- **Source needed:** IFRS 15.

### B-31 Convolution ("spread") for cohorts, schedules and payment plans · V1
- **Formula:** `spread(x, y)(t) = Σ_{k=0..t} x(k) × y(t − k)`, where `x` is a count by start month and `y` a per-unit profile by age. Cohort revenue: `New(c) × Revenue_per_customer(t − c)`.
- **Who:** Cau §6.6 and §9.14 (`spread`; maths inferred from the example); Cau §6.8 and §9.16 (cohorts, `t − cohort`).
- **Default:** Provide the primitive in V1; a full cohort engine is Later (PU C-17).
- **Source needed:** Engine.

### B-32 Seasonality that preserves the annual total · V1
- **Formula:** `X(m) = AnnualTotal × w_m`, `Σ_m w_m = 1`.
- **Who:** LP §6.1 R12 and §9.8 (MCP "apply seasonal patterns without changing annual totals"); Cau §6.8 and §9.17(a) (`AnnualTarget × Seasonality%[month − 1]`).
- **Default:** For inputs given as annual totals.
- **Source needed:** FMC.

### B-33 Seasonality index · V1
- **Formula:** `X(t) = Base(t) × idx_{month(t)}`, with the 12 indices averaging exactly 1.
- **Who:** Cau §6.8 and §9.17(b) (normal months 100%, peaks 120%, troughs 90%); cfo §6.4 (Runway quarterly pattern).
- **Default:** For growth-driven series; indices normalised to a mean of 1.
- **Source needed:** FMC.

### B-34 Seasonality from history · Later
- **Formula:** `factor(m) = X(m) / Σ X(m − 11 … m)`; forecast factor = factor 12 months earlier.
- **Who:** cfo §6.4 and §9.20 (Runway).
- **Default:** Later (needs 13+ months of actuals).
- **Source needed:** FMC.

### B-35 Period-over-period growth · V1-core
- **Formula:** `X(t) = X(t − 1) × (1 + g_month)`; reported growth `g(t) = X(t)/X(t − 1) − 1` (null if `X(t−1) = 0`).
- **Who:** cfo §6.4 and §9.13; Cau §6.8 (compound growth); Upm §6.2 U4; VK (AIG §6.4).
- **Default:** Adopt.
- **Source needed:** Engine.

### B-36 Year-over-year growth and inflation on the same month · V1-core
- **Formula:** `X(m, Y) = X(m, Y − 1) × (1 + g_Y)`, applied from the first month of the second fiscal year; year 1 keeps its seasonal shape. If the founder chooses "smooth", `g_month = (1 + g_Y)^(1/12) − 1` is applied monthly instead.
- **Who:** LP §6.1 R10 and §9.7; Brx §6.1 drivers ("take effect from the start of your next financial year"; year-1 seasonality carries through); PH §6.6 H6 (inflation 2–3%/yr).
- **Differ:** Brx adds an adjustment % and a lump; whether they compound is undocumented.
- **Default:** YoY on the same month, with "smooth" as an option, never converted silently. *Why:* LP and Brx agree and both preserve seasonality.
- **Source needed:** FMC.

### B-37 Adjust a fiscal year by x% · V1
- **Formula:** `X(m) ← X(m) × (1 + x)` for every month of the chosen FY.
- **Who:** LP §6.1 R11 and §9.7.
- **Default:** Adopt as a scenario operation (L-01), not an input rewrite.
- **Source needed:** Engine.

### B-38 Seed a forecast from actuals (rate of change) · Later
- **Formula:** `r = Σ overlap months this year / Σ same months last year − 1`; `F(m) = LastYearActual(m) × (1 + r)`; with fewer than 13 months, copy the latest values.
- **Who:** LP §6.11 B1f–B2f and §9.44; Brx §4.2 (extrapolate the last 12 Xero months ± %).
- **Default:** Later (needs accounting connectors).
- **Source needed:** Engine.

### B-39 Splitting an annual total into months · V1
- **Formula:** `X(m) = AnnualTotal × w_m` with an explicit profile; default flat `w_m = 1/12`.
- **Who:** 15MP §6.3 F5 (hidden geometric ramp: January ≈ annual/20) as the anti-example; AIG §9.39.
- **Default:** Flat unless the founder picks a profile; never a hidden ramp.
- **Source needed:** FMC.

### B-40 Ramp curves · V1-core · [GAP for the equations]
- **Formula:** Linear `r(t) = a + (b − a) × clamp((t − s)/(e − s), 0, 1)`; S-curve `r(t) = a + (b − a) × (L(t) − L(s)) / (L(e) − L(s))` with `L(t) = 1 / (1 + e^{−k(t − (s + e)/2)})`, so the curve starts exactly at a and ends exactly at b; normalised ramp `Σ_t r(t) = 1` for distributing a fixed amount; yearly step table as a third option.
- **Who:** Cau §6.6 and §9.15 (`ramp`, `logistic_ramp`, `ramp_normalized`; curve equations and the meaning of "steepness" not documented).
- **Default:** The three forms above, steepness `k` default 1 per month (Phase 3 to confirm a convention).
- **Source needed:** Engine (documented equation); FMC.

### B-41 Principal vs agent per stream · V1-core · FOUNDER DECISION (FD-09, doctor fees)
- **Formula:** Gross (principal): `Revenue = amount billed to the customer`; partner share is cost of sales. Net (agent): `Revenue = billed − partner share`; no partner expense; the partner's share is a pass-through liability (B-42). Profit and cash are identical either way (Rev3 M8).
- **Who:** None of the six competitors documents it [GAP]. Aud C-4 (PoC booked net revenue **and** expensed the doctor share); Seg §9.3 (doctor fee model); Rev3 §4.3 M8.
- **Default:** A per-stream setting, required for any stream with a partner share. Hospital consultant fees default to gross (FD-09). *Why:* the Indian listed comparables report professional fees inside expenses (Seg §4.2), so gross keeps benchmarks comparable.
- **Fixes:** C-4.
- **Source needed:** IFRS 15 (principal vs agent application guidance; Illustrative Examples 45–48A).

### B-42 Pass-through collections (agent) · V1-core
- **Formula:** `Payable_to_partner_close = open + partner share collected − paid to partner`; it never touches revenue or expense.
- **Who:** Aud C-4 (fix: "payout is a pass-through liability").
- **Default:** Adopt.
- **Fixes:** C-4.
- **Source needed:** IFRS 15 (amounts collected on behalf of third parties).

### B-43 Marketplace GMV and take rate · V1
- **Formula:** `NetRevenue(t) = GMV(t) × take_rate` (agent); GMV is a KPI, never revenue or MRR.
- **Who:** Aud §5 (MRR excludes GMV); Seg §10 (marketplace column).
- **Default:** Adopt.
- **Fixes:** H-9 (ARR included GMV and consults).
- **Source needed:** IFRS 15.

### B-44 Capacity-limited volume · V1-core
- **Formula:** `Delivered(t) = min(Demand(t), Capacity(t))`; every KPI and revenue line uses `Delivered`; unmet demand is reported separately.
- **Who:** Aud M-3 (KPIs used uncapped demand while revenue used the cap); LP §5 (no capacity constraints; users fake them with 100% churn).
- **Default:** Adopt.
- **Fixes:** M-3; C-5 (supply unrelated to demand).
- **Source needed:** Engine.

### B-45 Generic capacity × occupancy × rate (rooms, rentals, seats) · V1
- **Formula:** `Revenue(t) = Units × Occupancy(t) × Rate × D(t)` (daily rate) or `× Rate_month` (monthly rate); voids reduce occupancy; non-payment goes through bad debt (F-05).
- **Who:** IB (occupancy model, inferred: capacity × occupancy% × rate × days); Brx §6.1 (Rental: rate × units; voids % and bad debt % as attached direct costs); PH §6.6 H10 (rooms × price × occupancy).
- **Differ:** Brx books voids and bad debt as direct costs; Finioo reduces occupancy for voids and uses an expected-credit-loss expense for bad debt.
- **Default:** As written. *Why:* a void is unearned revenue, not a cost (IFRS 15 recognises only what is earned).
- **Source needed:** IFRS 15; IFRS 9 (credit losses).

### B-46 Non-recurring revenue lines · V1-core
- **Formula:** Ads, e-commerce, consultations, services and setup fees are revenue but flagged `recurring = false`, so they are excluded from MRR, ARR and SaaS ratios (H-02).
- **Who:** cfo §6.9 (blog: "set clear rules for what counts"); Aud §5.
- **Default:** Every stream carries a recurring flag; only subscription and contracted usage are recurring.
- **Fixes:** H-9; H-11 ("MRR" = total revenue).
- **Source needed:** SaaS.

---

### C. Costs and people

### C-01 What counts as cost of sales · V1-core
- **Formula:** A cost is cost of sales (COGS) if it would not exist when nothing is sold or delivered. SaaS COGS = hosting, third-party APIs and video, payment fees, customer support, partner payouts on gross streams. Hospital COGS = consumables, drugs, reagents, consultant fees on gross streams.
- **Who:** LP §6.2 D1 ("if you sold no product at all this month, would you still have this cost?"); Brx §6.2 (Cost of Sales vs Inventory); Aud M-5 (PoC COGS excluded hosting and AI APIs but included fixed SMS).
- **Default:** LP's test, with the SaaS list above as template defaults.
- **Fixes:** M-5; C-3 (a fake 25% COGS added on top of real COGS).
- **Source needed:** IAS 1 / IFRS 18 (cost of sales by function); SaaS (gross-margin conventions).

### C-02 Cost as a % of revenue · V1-core
- **Formula:** `Cost(t) = p × Revenue_base(t)`, where the base is total revenue, one stream or a group of streams.
- **Who:** LP §6.2 D3 and §9.11; Brx §6.2 and §9.10 (group version: 25% × Σ incomes in the group); Upm §6.2 U8; cfo §6.4 ("only a cost that really moves with revenue").
- **Default:** Adopt, with a detector when a fixed cost (rent, salaries, depreciation, interest) is entered as a %.
- **Source needed:** Engine.

### C-03 Cost per unit · V1-core
- **Formula:** `Cost(t) = Units(t) × UnitCost(t)`.
- **Who:** LP §6.2 D4 (BPP; LivePlan option unverified); Brx §6.2; Upm §6.2 U8; BZ (variable cost per unit).
- **Default:** Adopt.
- **Source needed:** IAS 2 (cost of inventories) where stock is held.

### C-04 Cost per active customer or user · V1-core
- **Formula:** `Cost(t) = rate × (Cust_open(t) + Cust_close(t)) / 2`.
- **Who:** cfo §6.4 ("hosting follows customers or usage"); Rev3 §5.2 (G1: hosting per active customer).
- **Differ:** Neither says opening, closing or average customers.
- **Default:** Average of opening and closing. *Why:* customers are present for part of the month on average.
- **Fixes:** M-6 (flat infrastructure cost); H-5 (support cost per user missing from total costs).
- **Source needed:** Engine.

### C-05 Cost per employee · V1
- **Formula:** `Cost(t) = rate × Headcount(t)`.
- **Who:** Upm §6.2 U8 (per employee); Cau §6.10 (`rate × Headcount`).
- **Default:** Adopt.
- **Source needed:** Engine.

### C-06 Cost as a % of another cost · V1
- **Formula:** `Cost(t) = p × OtherCost(t)`.
- **Who:** Upm §6.2 U8 (% of other cost-of-sales); Brx §3 (users complain "expenses can't be based on other expenses").
- **Default:** Adopt.
- **Source needed:** Engine.

### C-07 Gross profit and gross margin · V1-core
- **Formula:** `GP(t) = Revenue(t) − COGS(t)`; `GM%(t) = GP(t) / Revenue(t)` (null if revenue is 0). One definition, used by every view.
- **Who:** cfo §6.4 and §9.21; LP §6.2 D2; Upm §6.2 U7; PAI §6.1 P3; Cau §6.8.
- **Differ:** LP calls GP "Gross Margin".
- **Default:** Standard names: gross profit (amount) and gross margin (%).
- **Fixes:** C-3; M-5.
- **Source needed:** IAS 1 / IFRS 18.

### C-08 Fixed operating cost · V1-core
- **Formula:** `Cost(t)` = amount by frequency (A-19), active between start and end dates (A-22).
- **Who:** LP §6.4 E1; Brx §6.3; Upm (Constant); 15MP (fixed % of revenue, anti-example).
- **Default:** Adopt.
- **Source needed:** Engine.

### C-09 Revenue-dependent spend without circularity · V1
- **Formula:** If revenue depends on the spend (marketing → customers → revenue), `Spend(t) = p × Revenue(t − 1)`; otherwise same-period `p × Revenue(t)` is allowed.
- **Who:** Aud §6.6 ("once marketing spend depends on cash or revenue, the engine needs explicit lagging or an iterative solver"); cfo §6.8 (`[-1]` reads are not circular).
- **Default:** Lag by one month when a cycle would form; otherwise same month.
- **Source needed:** Engine.

### C-10 Step-fixed cost · V1 · [GAP]
- **Formula:** `Cost(t) = ceil(Driver(t) / capacity_per_step) × cost_per_step`.
- **Who:** PU §4.6.3 B-9 ("step") lists it; no competitor documents a formula.
- **Default:** Adopt.
- **Source needed:** FMC.

### C-11 Inflation and escalation · V1-core
- **Formula:** `Cost(m, Y) = Cost(m, Y − 1) × (1 + inflation_Y)` from the first month of FY2 (or the line's anniversary month).
- **Who:** PH §6.6 H6 ("Variable Expenses Tied to Inflation… 2 to 3% each year"); Brx §6.1 drivers; AIG §9.13.
- **Default:** As B-36 (same rule for costs and prices). Bangladesh rates are a sourced input (CPI 9.4% in May 2026, Seg §3), never a hidden constant.
- **Fixes:** M-6 (no inflation or salary increments).
- **Source needed:** BB (inflation data) for default ranges.

### C-12 Foreign-currency cost lines · V1-core
- **Formula:** `Cost_functional(t) = Cost_foreign(t) × FX(t)`, with `FX(t)` the period's average rate from the FX path (G-24).
- **Who:** cfo §6.6 (convert at a rate you choose, kept as an assumption); Cau §6.13 (rates per period; actual vs plan rates); Runway (cfo §6.6: average or month-end rates).
- **Default:** Average rate for flows. *Why:* IAS 21 allows an average rate to approximate transaction-date rates.
- **Fixes:** M-6 (no FX exposure on AWS/AI vendors); C-8.
- **Source needed:** IAS 21 (transaction-date rate; average-rate approximation).

### C-13 Prepaid expenses · V1
- **Formula:** A payment covering n future months creates a prepayment: `Prepaid_close = open + paid in advance − expensed`; `Expense(t) = amount / n` over the covered months.
- **Who:** LP §6.5 A5 (current-asset amortisation over 1–12 months); Brx §5.4 (prepayment assets in the opening balance); Aud C-1 (PoC prepaid = 5% of costs).
- **Default:** Adopt.
- **Fixes:** C-1.
- **Source needed:** IAS 1 / Conceptual Framework (accrual basis).

### C-14 Payment-gateway fees on gross collections · V1
- **Formula:** `Fee(t) = rate_channel × Gross collections through that channel(t)` (including the partner share collected on agent streams; excluding bank-transfer streams).
- **Who:** Aud M-4 (PoC charged fees on total revenue and on the net commission); Rev3 §5.2 (G1: payment fees as a % of billings, not revenue).
- **Default:** % of collections per channel.
- **Fixes:** M-4.
- **Source needed:** Engine.

### C-15 Development cost · V1
- **Formula:** Salaried developers are payroll (C-17 onward). Outsourced development is a separate vendor line. Maintenance is an explicit line or a % of cumulative development spend. All expensed in V1; capitalisation under IAS 38 is Later.
- **Who:** Aud H-4 (maintenance always 0) and H-14 (feature cost double-counted against the dev team); Rev3 §9.1 (IAS 38 capitalisation V1.x).
- **Default:** As written.
- **Fixes:** H-4; H-14.
- **Source needed:** IAS 38 (development cost criteria) for the Later option.

### C-16 Capitalised development (IAS 38) · Later
- **Formula:** Development cost meeting the criteria → intangible asset; amortised straight line from available-for-use date.
- **Who:** Aud §7.2 and C-1 (PoC invented 30% capitalisation while expensing 100%).
- **Default:** Later.
- **Fixes:** C-1 (prevents creating an asset out of nothing).
- **Source needed:** IAS 38.

### C-17 Employee roster and active flag · V1-core
- **Formula:** `active(e, t) = 1[start_e ≤ end of t and (end_e = null or end_e ≥ start of t)]`. Headcount metric = employees active on the last day of the month (option: anyone employed at any point in the month).
- **Who:** cfo §6.5 and §9.22 (counts anyone employed in the month; month-end is an option); Cau §6.9 and §9.31 (active 0/1 flag); Runway (cfo §6.5 count with start and termination dates).
- **Differ:** cfo counts both the start and termination months as full heads.
- **Default:** Month-end headcount for KPIs; cost by days employed (C-19). *Why:* month-end is the usual base for ratios such as revenue per employee; cost must still be exact.
- **Fixes:** H-13 (hiring phases switched on revenue thresholds; no per-role start dates).
- **Source needed:** FMC.

### C-18 Group roles and FTE · V1-core
- **Formula:** `Pay(t) = FTE(t) × full-time salary per FTE`; part-time is a fractional FTE at the full-time salary.
- **Who:** LP §6.3 P2–P3 and §9.12 ("$1,500/month at 0.5 is entered as $3,000"); Upm §6.2 U9; Brx §6.3; Cau §6.9 (FTE from HiBob).
- **Default:** Adopt.
- **Source needed:** Engine.

### C-19 Monthly salary and proration · V1-core
- **Formula:** Full month `= Annual / 12` (or the monthly rate as given). Start month `= Annual / 12 × (days from start date to month end, inclusive) / D(t)`. Leaving month `= Annual / 12 × (days from month start to end date, inclusive) / D(t)`.
- **Who:** cfo §6.5 and §9.23 ("partial months follow the employment dates"; Runway proration reconstructed from text); Cau §6.9 (flag × salary / 12, no proration).
- **Differ:** Cau charges a full month.
- **Default:** Prorate by calendar days. *Why:* matches cfo and is exact.
- **Source needed:** LAB (wage period); FMC.

### C-20 Hourly pay · V1
- **Formula:** `Pay(t) = hourly rate × hours(t)`.
- **Who:** cfo §6.5 ("needs an hours assumption"); LP §6.3 P4 (not supported).
- **Default:** Adopt.
- **Source needed:** Engine.

### C-21 Annual increment · V1-core
- **Formula:** From the increment month in year Y: `Salary_Y = Salary_{Y−1} × (1 + raise_Y)`.
- **Who:** LP §6.3 P1 and P5 (timing within the year undocumented); Upm §6.2 U9 (monthly or yearly increase); Brx §6.3 (one step per component); Cau §4 (prompt "salary increase % that applies from April").
- **Differ:** Timing is undocumented everywhere.
- **Default:** One increment month per role, default the first month of the fiscal year (July for Bangladesh models).
- **Fixes:** M-6 (no salary increments).
- **Source needed:** LAB (no statutory increment; practice); FMC.

### C-22 Planned hires and placeholders · V1
- **Formula:** Planned hires are separate rows with start dates; they sum with actual staff; a hire that joins replaces its placeholder.
- **Who:** cfo §6.5 ("Placeholder hire 1"); Cau §6.9 (planned-hires workflow).
- **Default:** Adopt.
- **Source needed:** Engine.

### C-23 Employer burden as a percentage · V1-core
- **Formula:** `Burden(t) = burden% × Wages(t)` for on-staff employees only; contractors carry 0.
- **Who:** LP §6.3 P6 and §9.14 (20% example; on-staff only); Upm §6.2 U10 (burden rate); Cau §6.9 (single overhead %, "25% is a reasonable estimate"); cfo §6.5 (blog: base-salary budgets are "short… by 30 to 40%"; no formula).
- **Differ:** Suggested defaults 20% (LP), 25% (Cau), 30–40% (cfo).
- **Default:** No silent default. The AI proposes a sourced range per country; Bangladesh uses itemised statutory items (C-26, C-27). *Why:* three leaders give three numbers; the rule is never to invent one.
- **Source needed:** LAB (statutory employer costs); market salary surveys (benchmarks).

### C-24 Itemised employer costs · V1
- **Formula:** Each item is a % of wages (`p × Wages`) or a fixed amount per head (`amount × Headcount`), e.g. benefits per employee, payroll processing fee `(salary + bonus) × fee%`, country rule `if country = X then salary × % else headcount × flat`.
- **Who:** LP §6.3 P7 (7.65% payroll tax plus $17,250/year health premium); Cau §6.9 and §9.34–9.36; Brx §6.3 (pension %).
- **Default:** Adopt.
- **Source needed:** LAB / local payroll law per country.

### C-25 Threshold-based employer levy · Later
- **Formula:** Per employee per month: `Levy = Low% × min(S, T) + High% × max(0, S − T)`.
- **Who:** Brx §6.3 and §9.18 (UK National Insurance example: £33.40).
- **Default:** Later (no Bangladesh equivalent identified).
- **Source needed:** Country payroll law.

### C-26 Bangladesh festival bonus · V1-core · FOUNDER DECISION (FD-18) · [GAP]
- **Formula:** Two bonuses a year, each `k × basic wage` (default k = 1, verify), with `basic = basic_share × gross salary` (founder input). P&L: accrue `2 × k × basic / 12` per month. Cash: paid in the two festival months the founder sets.
- **Who:** None of the competitors. Aud §7.2 and §8 ("2 festival bonuses"); Seg §5.4 (customarily two per year); PU §6.1 (toggle in V1).
- **Default:** Toggle on for Bangladesh models; accrue monthly, pay in festival months. *Why:* the expense belongs to the months worked; cash leaves at Eid.
- **Source needed:** LAB (Labour Rules 2015, festival-bonus rule; eligibility after one year's service, verify).

### C-27 Provident fund, gratuity and WPPF · Later · [GAP]
- **Formula:** PF: `employer% × basic`; gratuity: accrued per year of service × basic; WPPF: `5% × net profit` above thresholds, circular with profit.
- **Who:** None of the competitors. Seg §5.4 and §5.8; PU §6.1 (V1.x; packs say "WPPF not modelled").
- **Default:** Later; show "not modelled" on packs.
- **Source needed:** LAB (WPPF chapter; gratuity definition).

### C-28 Burden follows the wage · V1-core
- **Formula:** Direct labour and its burden go to cost of sales; indirect labour and its burden go to operating expenses.
- **Who:** Upm §6.2 U11 (direct labour → cost of sales); LP §6.3 P8–P9 (wages split, but all burden lands in operating expenses); Brx §6.3 ("Change to direct cost").
- **Differ:** LP puts direct-labour burden in operating expenses.
- **Default:** Burden follows its wage. *Why:* the cost of employing a direct worker is a cost of delivering the service; LP's split understates cost of sales.
- **Source needed:** IAS 2 (conversion costs) / IFRS 18 (function classification).

### C-29 Performance bonus · V1
- **Formula:** Annual bonus `= salary × bonus% × eligibility`, eligible if `tenure ≥ 6 months` at the bonus month; P&L accrues 1/12 each month of the plan year; cash in the bonus month.
- **Who:** Cau §6.9 and §9.35 (paid in January, ≥ 6 months' tenure).
- **Differ:** Cau expenses it in the payment month.
- **Default:** Accrue monthly. *Why:* the obligation builds over the year.
- **Source needed:** IAS 19 (profit-sharing and bonus plans).

### C-30 Sales commission · V1
- **Formula:** `Commission = rate(deal type) × deal value` (or `% × revenue of a stream`); expensed when the related revenue or booking is recognised; paid `delay` days after close.
- **Who:** cfo §6.5 and §9.27 (8% new / 3% other; paid close + 90 days); LP §6.3 P10 and §9.15 (% of revenue as direct labour, burdened if on staff).
- **Default:** Adopt; capitalising commissions (IFRS 15 incremental costs) is not offered in V1 (the ≤ 1-year practical expedient).
- **Source needed:** IFRS 15 (costs to obtain a contract; practical expedient).

### C-31 Capacity-driven headcount · V1-core · FOUNDER DECISION (FD-14, whole people)
- **Formula:** `HC_dept(t) = ceil(Driver(t) / units_per_head)` (or `HC_per_unit × units`). Optional decaying ratio: `g(t) = g(t − 1) × decay`, `ratio(t) = ratio(t − 1) × (1 + g(t))`.
- **Who:** cfo §6.5 and §9.25 (headcount from capacity; ratio decay ~0.94); Cau §6.8 (1 support per 16 customers; 1 engineer per $25k MRR); Seg §5.4 (nurses per occupied bed).
- **Differ:** cfo's sample keeps fractions; Cau's "max of 16 customers" implies rounding up.
- **Default:** Round up to whole heads (option: fractional FTE).
- **Fixes:** H-13; C-5 (doctors compounded regardless of demand).
- **Source needed:** Engine; HOSP for healthcare ratios (K-21, K-22).

### C-32 Hiring lead time · V1
- **Formula:** A role triggered for month T starts at `T − lead`; salaries before T are pre-opening cost.
- **Who:** Seg §9.3 (hire 1–3 months before a tranche opens).
- **Default:** Adopt.
- **Source needed:** Engine.

### C-33 New-hire flag and one-off hire costs · V1
- **Formula:** `new_hire(e, t) = 1[t = start month]`; one-off cost per hire (laptop, recruiting fee) `= amount × new_hire`.
- **Who:** Cau §6.9 and §9.32 ("New Hire Capex (e.g. Laptops)").
- **Default:** Adopt; laptops go to assets (D-01) when above the capitalisation threshold.
- **Source needed:** Engine.

### C-34 Payroll cash timing · V1
- **Formula:** Salary paid in month `t + delay_s`; employer levies and benefits paid at `t + delay_b`; the difference sits in "employee costs payable".
- **Who:** Brx §6.3 and §9.19 (separate delays for salary and NI/pension).
- **Default:** Salary paid in the same month; levies per their own delay.
- **Source needed:** LAB (wage payment timing).

### C-35 Payroll withholding (salary TDS) · Later · [GAP]
- **Formula:** Tax deducted from salary is a liability until deposited; cash effect only.
- **Who:** None. Aud §8 (TDS on salaries).
- **Default:** Later.
- **Source needed:** NBR (deduction at source on salaries).

---

### D. Assets, loans and financing

#### Assets

### D-01 Capital expenditure creates an asset at cost · V1-core
- **Formula:** A purchase of a long-lived item posts `Asset (cost) += price + directly attributable costs + non-recoverable taxes` and cash or payables `−=` the same. Capex is always an explicit input; it is never derived as a % of operating cost.
- **Who:** LP §6.5 A1–A2; Brx §6.4 (purchase to balance sheet, depreciation to P&L); Upm (AIG §5 "Assets": one-time, recurring, varying).
- **Default:** Adopt, with a capitalisation threshold per class (founder input).
- **Fixes:** C-1 (PPE = 10% of every cost); C-2 (capex = 10% of costs, never paid).
- **Source needed:** IAS 16 (recognition and elements of cost).

### D-02 When depreciation starts · V1-core
- **Formula:** Depreciation starts in the month the asset is available for use (for hospitals, the commissioning date of its tranche), prorated by days when a date inside the month is given, otherwise a full month.
- **Who:** None of the competitors documents it [GAP].
- **Default:** As written. *Why:* the standard ties depreciation to "available for use", not to purchase; construction-period assets must not depreciate before opening.
- **Source needed:** IAS 16 (depreciation begins when available for use).

### D-03 Straight line over useful life · V1-core
- **Formula:** `Dep(t) = (Cost − Residual) / (Life_years × 12)` until `NBV = Residual`.
- **Who:** LP §6.5 A4 and §9.18 (derived: Element Health assets reproduce $87,524/yr); Upm §6.2 U13 (`($21,500 − $0) / 20 years`); Brx §6.4 (to zero over the timeline bar); PH §6.6.
- **Differ:** Upm subtracts salvage; LP and Brx do not mention it.
- **Default:** Include residual value (default 0).
- **Source needed:** IAS 16 (depreciable amount; straight-line method); XL (SLN).

### D-04 Straight line as a % of cost · V1
- **Formula:** `Dep(t) = Cost × rate / 12` until `NBV = 0` (equivalent to D-03 with `Life = 1 / rate`).
- **Who:** Brx §6.4 and §9.20 ("a percentage of the initial value").
- **Default:** Accept as an input form, converted to a life.
- **Source needed:** IAS 16.

### D-05 Reducing balance · V1
- **Formula:** Monthly book version `Dep(t) = NBV_open(t) × rate / 12`. (The annual tax version is E-15.)
- **Who:** Brx §6.4 and §9.21 ("a % of the latest value").
- **Differ:** Whether the rate is annual or monthly is undocumented at Brx.
- **Default:** Annual rate applied monthly as `rate / 12`.
- **Source needed:** IAS 16 (diminishing-balance method); XL (DB/DDB for comparison).

### D-06 Assets that are not depreciated · V1-core
- **Formula:** Land and assets marked "do not depreciate" carry `Dep = 0`.
- **Who:** LP §6.5 A3 ("Forever (do not depreciate)"); Upm §6.2 U13.
- **Default:** Land is never depreciated.
- **Source needed:** IAS 16 (land has an unlimited life).

### D-07 Useful lives by asset class · V1-core
- **Formula:** Each class carries a default life used by D-03 (e.g. hospital building 40–60 years, medical equipment 10–15, IT 3–5, furniture 8–10, vehicles 8), editable.
- **Who:** Seg §5.7 (book lives); Upm §6.2 U13 (computers 5, autos 8, fencing 20); LP §7 (Element Health: leasehold 120 months, equipment 60, furniture 84, IT 36).
- **Differ:** Lives differ by source.
- **Default:** Template defaults from Seg §5.7, each with its source and a range.
- **Source needed:** IAS 16 (useful-life review); industry practice tables.

### D-08 Fixed-asset roll-forward · V1-core
- **Formula:** `Cost_close = Cost_open + Additions − Disposals_cost`; `AccDep_close = AccDep_open + Dep − Disposals_accdep`; `NBV = Cost − AccDep`; `AccDep ≤ Cost − Residual` (identity H-5).
- **Who:** LP §6.5 A8 (BPP accumulated depreciation = Σ depreciation); Brx §4.2 (Xero split into cost and accumulated depreciation).
- **Default:** Adopt.
- **Fixes:** C-1 (PPE never depreciated); C-2 (depreciation as 5% of costs).
- **Source needed:** IAS 16 (reconciliation of carrying amount).

### D-09 Disposal and gain or loss · V1
- **Formula:** `Gain/Loss = Proceeds − NBV_at_sale` in the P&L in the sale month; proceeds in investing cash flow; the gain is removed from operating cash flow (G-11).
- **Who:** LP §6.5 A6 and §9.20; Brx §6.4 and §9.23 (sell at NBV, sell at a custom value, write off).
- **Differ:** Brx's custom-value gain or loss line is undocumented.
- **Default:** As written; "sell at NBV" is just Proceeds = NBV.
- **Source needed:** IAS 16 (derecognition); IAS 7 (investing activities).

### D-10 Write-off and impairment · V1 (write-off) / Later (impairment)
- **Formula:** Write-off: `Loss = NBV`, no cash. Impairment: `Loss = NBV − recoverable amount` when lower.
- **Who:** Brx §6.4 (write-off); Aud §7.2 (impairment flag).
- **Default:** Write-off in V1; impairment Later.
- **Source needed:** IAS 16; IAS 36.

### D-11 Existing assets at the opening date · V1-core
- **Formula:** Enter original cost, accumulated depreciation and remaining life; depreciation continues on `(NBV − Residual) / remaining months`.
- **Who:** Brx §6.4 and §9.24 (enter the current value only, e.g. £7,000); LP §6.9 S5 (long-term assets and accumulated depreciation).
- **Differ:** Brx takes NBV only; LP takes cost and accumulated depreciation.
- **Default:** LP's form (cost + accumulated depreciation + remaining life). *Why:* the tax computation and the asset note need cost.
- **Source needed:** IAS 16.

### D-12 Component classes · V1
- **Formula:** A building project is split into classes (structure, MEP, medical equipment, IT, furniture) each with its own life.
- **Who:** Aud §7.2 ("component depreciation"); Seg §5.5 (capex split).
- **Default:** Adopt for the hospital template.
- **Source needed:** IAS 16 (separate depreciation of significant parts).

### D-13 Replacement capex · V1
- **Formula:** At end of life, `Replacement = Original cost × (1 + capex inflation)^(years elapsed)`, posted as a new addition; or maintenance capex as % of revenue.
- **Who:** Seg §5.5 (refresh every 7–10 years; maintenance capex 2–4% of revenue, unverified) and §9.3.
- **Default:** Both forms; template uses the replacement cycle.
- **Source needed:** PF.

### D-14 Construction spend curve (S-curve) · V1-core · [GAP]
- **Formula:** `Capex(t) = Total × (S(t) − S(t − 1))`, where `S` is a cumulative curve from 0 to 1 over the construction months (linear, S-curve per B-40, or a month table).
- **Who:** None of the competitors. Aud §7.3 (S-curve drawdown); Seg §9.3; Rev3 §5.3 (G2).
- **Default:** S-curve with an editable table.
- **Source needed:** PF (FAST/Bodmer construction-phase conventions).

### D-15 Contingency · V1-core
- **Formula:** `Contingency = c% × hard cost`, spent pro rata with hard cost (or held unspent as a sensitivity).
- **Who:** Seg §5.5 (5–10%, unverified) and §9.2.
- **Default:** Spent pro rata, shown as its own line in sources and uses.
- **Source needed:** PF.

### D-16 Pre-operating (start-up) costs · V1-core · FOUNDER DECISION (FD-19)
- **Formula:** Book: expense as incurred (P&L). Shown as a line in "cost of project" (J-01). Tax: amortised at 20% a year (E-15).
- **Who:** Seg §5.5 (3–5% of project, in the cost of project); Rev3 §5.3 (pre-operating ৳16 cr in G2 capex); LP §6.6 F14 (BPP start-up expenses become an opening loss).
- **Differ:** Banks' cost-of-project tables include pre-operating costs; IFRS expenses most start-up costs.
- **Default:** Expense in the books, include in cost of project. *Why:* IFRS does not allow start-up costs to be capitalised; the bank table is a funding view, not the balance sheet.
- **Source needed:** IAS 38 (start-up activities expensed); IAS 16 (costs that are not part of an asset); NBR (pre-commencement amortisation).

### D-17 Landed cost of imported equipment · V1-core · [GAP]
- **Formula:** `Cost_functional = FOB_foreign × FX(date) × (1 + duty% + other levies% + LC/charges%)`, plus import VAT and advance taxes unless creditable (E-26).
- **Who:** None of the competitors. PU §6.1 and B-11 (simplified landed cost); Seg §5.5 (CD, RD, SD, VAT 15%, AIT 5%, AT 7.5%).
- **Default:** Simplified stack with per-line %; supplier quotation can replace it.
- **Source needed:** NBR (Customs Act 2023, VAT & SD Act import stage); IAS 16 (import duties and non-refundable taxes are part of cost).

### D-18 Leases · Later
- **Formula:** IFRS 16: right-of-use asset and lease liability (PV of payments), depreciation and interest. V1 models leases as rent expense.
- **Who:** Seg §5.4 (rent if leased, IFRS 16); PU §6.1 (V1.x).
- **Default:** Later; V1 labels lease payments "rent (IFRS 16 not applied)".
- **Source needed:** IFRS 16; IFRS for SMEs (leases section).

### D-19 Financial investments held · Later
- **Formula:** `V(t) = V(t − 1) + Invested(t) + g% × V(t − 1) − Sold(t)`; growth is a non-cash gain; fees `= f% × V`.
- **Who:** Brx §6.5 and §9.25.
- **Default:** Later (not a founder need).
- **Source needed:** IFRS 9.

#### Loans and credit lines

### D-20 Loan roll-forward · V1-core
- **Formula:** `Bal_close = Bal_open + Drawdown + Capitalised interest − Principal repaid` (identity H-6); a loan is fully repaid at maturity unless a balloon is set.
- **Who:** LP §6.6 F1; Brx §6.6; Upm §6.2 U14.
- **Default:** Adopt.
- **Fixes:** C-6 (no debt at all).
- **Source needed:** PF.

### D-21 Level-payment (annuity) loan · V1-core
- **Formula:** `PMT = P × i / (1 − (1 + i)^−n)`; per period `Interest = Bal_open × i`, `Principal = PMT − Interest`.
- **Who:** LP §6.6 F2 and §9.21 (standard annuity, inferred); Brx §6.6 and §9.27 ("fixed payments", inferred: ≈ £1,027.29 on £12k/12m/5%); Cau §6.5 (`pmt`, `ipmt`, `ppmt`); 15MP calculator (AIG §6.3).
- **Default:** Adopt; test against Excel and Rev3 §4.1 (৳100 cr, 3%/quarter, 28 instalments: PMT ৳5.329323 cr).
- **Source needed:** XL (PMT, IPMT, PPMT).

### D-22 Equal-principal (decreasing payment) loan · V1-core
- **Formula:** `Principal = P / n`; `Interest = Bal_open × i`; payment falls each period. Total interest `= P × i × (n + 1) / 2`.
- **Who:** Brx §6.6 and §9.26 (documented: `L/n + Bal × r/12/100`); Seg §9.2 (hospital default: equal principal, quarterly).
- **Default:** Hospital template default; SaaS venture debt uses D-23 then D-21.
- **Source needed:** PF (Bangladesh term-loan practice).

### D-23 Interest-only, bullet and balloon · V1-core
- **Formula:** Interest-only months: `Interest = Bal × i`, principal 0. Bullet: all principal at maturity. Balloon B: `PMT = (P − B × (1 + i)^−n) × i / (1 − (1 + i)^−n)`, final payment adds B.
- **Who:** LP §6.6 F5 (interest-only months, 0% periods, balloon); Brx §6.6 and §9.28 (bullet); Upm §6.2 U15 (deferred, interest-only, balloon via manual financing).
- **Default:** Adopt.
- **Source needed:** XL (PMT with future value); PF.

### D-24 Grace period: interest paid or capitalised · V1-core
- **Formula:** During grace, either interest is paid in cash, or it is added to the balance (`Bal += Interest`). Repayment starts at `grace_end + 1` over the remaining instalments.
- **Who:** Upm §6.2 U14–U15 (repayment start date; interest "continue[s] accruing during the deferred payment period"); Seg §6.2 (Labaid: 10-year tenor incl. 3-year grace); Rev3 §4.1 (grace + equal principal vector: grace interest ৳24.0 cr).
- **Default:** Interest paid during an operating grace; during construction, see IDC (J-05 to J-07).
- **Source needed:** PF.

### D-25 Drawdown schedule · V1-core · [GAP]
- **Formula:** `Draw(t)` = an entered schedule, or `= debt share × eligible capex(t)` (pro rata), or the residual after equity is used up (equity first, J-03); `Σ Draw ≤ facility`.
- **Who:** None of the competitors. Seg §9.3; Rev3 §5.3.
- **Default:** Linked to J-03.
- **Source needed:** PF.

### D-26 Repayment frequency and accrued interest · V1-core
- **Formula:** Interest accrues monthly in the P&L (`Bal × i_month`); it is paid on payment dates (monthly, quarterly, half-yearly); between dates it is "interest payable". Principal instalments fall on payment dates.
- **Who:** Seg §9.2 (quarterly instalments); Brx §6.6 ("payments will always occur monthly").
- **Differ:** Brx supports monthly payments only.
- **Default:** Frequency per loan; accrual monthly.
- **Source needed:** PF.

### D-27 Interest-rate convention and day count · V1-core · FOUNDER DECISION (FD-02)
- **Formula:** Options: nominal monthly `i = r / 12`; Actual/365 `i(t) = r × D(t) / 365`; 30/360. For a per-payment rate on quarterly loans, `i_q = r × 3 / 12` (nominal) unless the loan states otherwise.
- **Who:** LP §6.6 F3 (`APR/12`, BPP $7,000 × 10%/12 = $58); Brx §6.6 (`r/12/100`); Carta §6.7 (Actual/365, 30/360, Actual/360 for notes); PAI §6.1 P4 (`P × r × time`).
- **Differ:** Monthly nominal vs actual days. Bangladeshi bank practice is unverified (Rev3 §3.5).
- **Default:** `r / 12` for loans; the instrument's own convention for notes. Confirm with two Bangladeshi banks.
- **Source needed:** PF (Bangladesh bank loan agreements); XL (YEARFRAC bases).

### D-28 Floating rate and re-amortisation · V1
- **Formula:** A rate path `r(t)`; at each change, recompute the annuity payment on the remaining balance and remaining term.
- **Who:** LP §6.6 F4 ("adjusts interest and principal"); Brx §6.6 and §9.29 (rate table by year, quarter or month); Seg §6.1 (Bangladesh lending is market-based).
- **Default:** Re-amortise on each change; equal-principal loans just change interest.
- **Source needed:** PF.

### D-29 Loan fees · V1 · [GAP]
- **Formula:** Upfront fee posted as a finance cost when paid (V1 simplification, labelled); effective-interest amortisation is Later.
- **Who:** None of the competitors. Aud §7.2 ("fees").
- **Default:** Expense at drawdown, labelled "simplified".
- **Source needed:** IFRS 9 (effective interest method).

### D-30 Current and non-current split · V1-core
- **Formula:** `Current portion(t) = principal scheduled in months t + 1 … t + 12`; non-current = balance − current portion.
- **Who:** LP §6.6 F7 and §9.23; Upm §6.2 U16.
- **Default:** Adopt.
- **Source needed:** IAS 1 (classification of liabilities).

### D-31 Existing loan at the opening date · V1-core
- **Formula:** Enter remaining balance, remaining term, rate and repayment type; the schedule continues from there.
- **Who:** Brx §6.6 and §9.29; LP §4.5 (initial balances).
- **Default:** Adopt.
- **Source needed:** PF.

### D-32 Line of credit or revolver · V1
- **Formula:** `Bal_close = Bal_open + Draw − Repay`, `0 ≤ Bal ≤ Limit`; interest only on the drawn balance. Optional auto-sweep: draw when cash would fall below the minimum, repay when cash exceeds minimum + buffer.
- **Who:** LP §6.6 F8 and §9.24; Brx §6.6 (overdraft).
- **Default:** Manual draws, auto-sweep as an option.
- **Source needed:** PF.

### D-33 Overdraft and savings interest · V1 · FOUNDER DECISION (FD-03)
- **Formula:** `InterestPaid(t) = max(0, −Cash_base) × r_od / 12`; `InterestEarned(t) = max(0, Cash_base) × r_sav / 12`. `Cash_base` = previous month's closing cash (no circularity) or the month's average `(open + close) / 2` (circular; A-30).
- **Who:** Brx §6.6 and §9.33 ("based on your plan's cash balance at the end of each period"; opening vs closing undocumented); cfo §6.6 and §9.32 (`Cash Balance[-1] × rate` to avoid a loop).
- **Differ:** Prior close vs average balance.
- **Default:** Average balance, solved iteratively, for credit lines and overdrafts; prior close for savings interest. *Why:* PU A-19 promises correct circularity for interest on average balances; prior close is cfo's workaround.
- **Source needed:** PF; XL (iterative calculation).

### D-34 Negative cash without a facility · V1-core · FOUNDER DECISION (FD-04)
- **Formula:** If cash would be negative and no facility is available, `Cash = 0` and `Funding gap(t) = −(unconstrained cash)` is shown as a separate current liability line, with no interest and a hard warning.
- **Who:** Aud C-1 and C-6 (negative cash shown as an asset); Brx §6.6 (negative cash automatically bears overdraft interest); PU §6.3 (soft guardrail: "negative cash… shown as a funding gap, never as an asset").
- **Differ:** Brx treats any negative cash as an overdraft.
- **Default:** Funding-gap line. *Why:* inventing an overdraft the founder does not have hides the funding need.
- **Fixes:** C-1; C-6.
- **Source needed:** IAS 7 (bank overdrafts as cash equivalents only when part of cash management); Engine.

### D-35 Islamic financing labels · Later
- **Formula:** Same cash engine; HPSM, ijara and murabaha schedules relabel "interest" as profit or rent.
- **Who:** Seg §6.2 and §9.2.
- **Default:** Later.
- **Source needed:** AAOIFI / BB Islamic banking guidelines.

### D-36 Foreign-currency loans · Later
- **Formula:** Balance remeasured at the closing rate; exchange difference to P&L.
- **Who:** PU §6.1 (V1.x; the Labaid IFC loan was in taka).
- **Default:** Later.
- **Source needed:** IAS 21 (monetary items).

#### Equity and distributions

### D-37 Equity issuance · V1-core
- **Formula:** `Cash += Amount`; `Share capital += Shares × par value`; `Share premium += Amount − Shares × par`. Generic models may show one "paid-in capital" line. Never touches the P&L.
- **Who:** LP §6.6 F11 and §9.26 (Paid-In Capital); Brx §6.6 and §9.30 (`Shares × Price` to share capital); Carta §6 (price per share).
- **Differ:** LP and Brx use one line; Bangladeshi companies report share capital and share premium separately.
- **Default:** Split for BDT company models; one line allowed for generic. Linked to cap-table rounds (I-38).
- **Fixes:** C-6; C-1 (hard-coded ৳10 Cr share capital).
- **Source needed:** IAS 32; CoA94 (share premium).

### D-38 Share issue costs · Later
- **Formula:** Directly attributable issue costs reduce equity (share premium), not profit.
- **Who:** None documented [GAP].
- **Default:** Later.
- **Source needed:** IAS 32 (transaction costs of equity).

### D-39 Owner capital and drawings · V1
- **Formula:** Introduce: `Cash +X, Owner capital +X`; withdraw: `Cash −X, Owner capital −X`.
- **Who:** Brx §6.6 and §9.32.
- **Default:** For proprietorships and partnerships in the Generic template.
- **Source needed:** Engine.

### D-40 Dividends · V1
- **Formula:** Fixed amount, per share (`DPS × Shares`), or `% × PAT of the fiscal year`. Declared after the FY closes, only up to distributable profit (`RE ≥ 0` after the dividend); dividend payable until paid; reduces retained earnings and cash; never in the P&L.
- **Who:** LP §6.6 F12 and §9.27 (% of net profit; subtracted from retained earnings); Brx §6.6 and §9.31 (per share or % of post-tax profit, yearly; caveat that it ignores actual profit); Upm §6.2 U21; VK (AIG §6.4).
- **Differ:** Timing and the profit test are undocumented.
- **Default:** As written. *Why:* a dividend cannot exceed distributable profits; a dividend declared after year end is not a liability at year end.
- **Source needed:** IAS 10 (dividends declared after the reporting period); CoA94 (dividends out of profits).

---

### E. Tax

Bangladesh rules apply to entries marked **BD**. Every BD rate is a dated parameter in a rule pack (E-01), never a constant in code.

### E-01 Tax rule packs as dated data · V1-core · [GAP]
- **Formula:** Each parameter is a record `{value, applies_to, condition, primary_source, secondary_source, verified_as_of, status, expires}`. Status ladder: UNVERIFIED → SECONDARY-VERIFIED → PRIMARY-VERIFIED → CA-REVIEWED. Every output shows the lowest status used. CI fails on an expired parameter.
- **Who:** None of the competitors (cfo §6.6: "Do not invent tax rates"). Rev3 §6.1; PU §6.1.
- **Default:** Adopt.
- **Fixes:** C-7.
- **Source needed:** NBR (each parameter's section).

### E-02 Generic income tax · V1-core
- **Formula:** `Tax_FY = rate_FY × max(0, TaxableProfit_FY − LossesUtilised_FY)`.
- **Who:** LP §6.7 T1 and §9.28 (one overall rate; no tax in loss periods); Upm §6.2 U18 (a rate per year); Brx §6.7 (corporation tax); 15MP §6.3 F3 (20% of monthly EBT, no loss rule, anti-example).
- **Differ:** See E-03 for losses.
- **Default:** Annual computation per fiscal year, a rate per year (E-08).
- **Fixes:** C-7; C-3 (no tax line).
- **Source needed:** IAS 12 (current tax); the country's tax law.

### E-03 Loss carry-forward pool · V1-core
- **Formula:** `Pool_close = Pool_open + Loss_FY − Utilised_FY − Expired_FY`; `Utilised_FY = min(non-expired pool, TaxableProfit_FY × cap%)`, oldest losses first; losses older than the limit expire; no carry-back; a loss never produces a tax refund (identity H-17).
- **Who:** LP §6.7 T2–T3 and §9.28 ("offset its past losses… before any tax is due"; unlimited); Brx §6.7 and §9.37 (in-year negative accrual, carried forward); Upm §6.2 U18 ("enter 0… offset by a loss carryforward", manual); BPP (LP §6.7 T6: negative tax, anti-example).
- **Differ:** BPP books negative tax; Brx nets losses within the year; LP has no expiry.
- **Default:** Generic pack: unlimited years, no cap (user-settable). BD pack: 6 years (E-14). *Why:* matches LP's worked example ($125, then $250) and Rev3 §6.3.
- **Source needed:** IAS 12; NBR (loss carry-forward period).

### E-04 Taxable profit · V1-core
- **Formula:** `TaxableProfit = PBT + non-deductible expenses + book depreciation − tax depreciation ± other adjustments`.
- **Who:** Brx §6.7 ("profit before tax, with depreciation expenses excluded… the only item excluded"; no capital allowances); Seg §5.7 (book vs tax depreciation).
- **Differ:** Brx adds back depreciation without deducting any tax allowance, which overstates tax for asset-heavy businesses.
- **Default:** Generic pack: PBT plus a user list of non-deductibles. BD pack: replace book depreciation with tax depreciation (E-15).
- **Source needed:** NBR (computation of business income; depreciation schedule).

### E-05 Monthly tax expense inside a year · V1
- **Formula:** Options: (a) annual effective rate: `Tax(t) = (Tax_FY / PBT_FY) × PBT(t)`; (b) year-to-date: `Tax(t) = Tax_on_YTD(t) − Tax_on_YTD(t − 1)`; (c) whole-year tax in the last month. When the effective rate is undefined (minimum tax with a loss), spread by revenue share.
- **Who:** LP §6.7 T3 (cumulative within the plan); Brx §6.7 (monthly rate × monthly profit, negative adjustments accrued within the FY).
- **Differ:** All three exist; annual totals are identical.
- **Default:** (a), the annual effective rate. *Why:* the standard for interim periods; it avoids front-loading tax into profitable months.
- **Source needed:** IAS 34 (interim income tax at the estimated annual effective rate).

### E-06 Tax payment timing · V1-core
- **Formula:** Generic: the FY's tax is paid in a chosen month after the FY ends (default month 6), or in instalments. BD: final tax paid by the company tax day after the income year (date to verify); advance-tax instalments Later (E-29).
- **Who:** LP §6.7 T4 and §9.29 (monthly, quarterly, annual or custom; year-end accruals paid next year); Brx §6.7 ("pay this tax after the financial year has ended, in a month of your choosing").
- **Default:** Annual payment after year end, month configurable.
- **Source needed:** NBR (tax day for companies; advance tax).

### E-07 Tax payable roll-forward · V1-core
- **Formula:** `TaxPayable_close = open + current tax expense − tax paid − advance tax credited` (identity H-7).
- **Who:** LP §6.7 T5; Brx §6.9.
- **Default:** Adopt.
- **Source needed:** IAS 12.

### E-08 Rate changes by year · V1-core
- **Formula:** `rate_FY` from a dated table; the rate in force for the income year applies.
- **Who:** Brx §6.7 (future rate changes with effective dates); Upm §6.2 U18.
- **Default:** Adopt.
- **Source needed:** NBR (Finance Act each year).

### E-09 Opening tax position · V1-core
- **Formula:** Opening tax payable (or receivable), opening loss pool by year of origin, opening minimum-tax credit pool.
- **Who:** Brx §5.4 (Corporation Tax Owed, negative = losses carried forward); LP §4.5 (taxes payable).
- **Default:** Adopt, with loss years so expiry works.
- **Source needed:** NBR.

### E-10 Non-deductible expenses · V1
- **Formula:** Lines flagged non-deductible are added back in E-04 (e.g. penalties, kickbacks; referral commissions flagged by the healthcare template).
- **Who:** Seg §5.8 and §11 (bribes, kickbacks and penalties are non-deductible).
- **Default:** Flag per line; template warns on referral commissions.
- **Source needed:** NBR (inadmissible expenses).

### E-11 BD company income-tax rate selection · V1-core · BD · [GAP]
- **Formula:** `rate = 27.5%` for a non-listed company; `25%` only with an explicit "all receipts and payments through banks" attestation; listed-company rates from the table; rates set for AY 2026-27 to 2030-31.
- **Who:** None of the competitors. Seg §5.8; Rev3 §6.2 (SECONDARY-VERIFIED, PwC reviewed 31 Jul 2026); PU §6.1.
- **Default:** 27.5% unless attested.
- **Fixes:** C-7.
- **Source needed:** NBR (Finance Act 2026; ITA 2023 rate schedule).

### E-12 BD minimum tax on gross receipts · V1-core · BD · [GAP]
- **Formula:** `MT_FY = rate_MT × GrossReceipts_FY` (1% general; 0.2% for manufacturing in its first 3 years); `Tax_FY = max(RegularTax_FY, MT_FY)`, payable even in a loss year.
- **Who:** None of the competitors. Seg §5.8 and §9.7 (binds for 7 of 10 years in the illustrative hospital); Rev3 §4.1 (vector: revenue ৳80.5 cr, loss → tax ৳0.805 cr).
- **Default:** Adopt.
- **Fixes:** C-7.
- **Source needed:** NBR (minimum tax provision; definition of gross receipts).

### E-13 BD minimum-tax credit pool · V1-core · BD · [GAP]
- **Formula:** `MTpool_close = open + max(0, MT_FY − Regular_FY) − Used_FY`; `Used_FY = min(MTpool_open, max(0, Regular_FY − MT_FY))` (identity H-18). Conditions and any time limit are unverified.
- **Who:** None of the competitors. Rev3 §6.2 ("Turnover tax paid in excess of regular tax… allowed to be carried forward", PwC); PU §6.1.
- **Default:** Adopt, labelled with its status.
- **Source needed:** NBR (carry-forward of excess minimum tax; conditions).

### E-14 BD loss and unabsorbed-depreciation pools · V1-core · BD · [GAP]
- **Formula:** Business losses carry forward 6 assessment years (FIFO expiry); unabsorbed depreciation is a separate pool with no expiry. Set-off order (current depreciation, then brought-forward losses, then unabsorbed depreciation) to be confirmed.
- **Who:** None of the competitors. Seg §5.8; Rev3 §6.2.
- **Default:** As written; ordering flagged unverified.
- **Source needed:** NBR (set-off and carry-forward of losses; unabsorbed depreciation).

### E-15 BD tax depreciation (written-down value) · V1-core · BD · [GAP]
- **Formula:** Per class: `TaxDep_FY = rate × TaxWDV_open`; `TaxWDV_close = open + additions − TaxDep − disposals`. Rates: buildings 5%, machinery 10%, computers 25%, furniture 10%, software 20% or 10%, vehicles 10% with cost capped at ৳6 million; pre-commencement expenditure amortised at 20%. Treatment of additions in the year of purchase is unverified.
- **Who:** None of the competitors. Seg §5.7; Rev3 §6.2.
- **Default:** Adopt; year-of-acquisition rule flagged.
- **Source needed:** NBR (depreciation schedule of ITA 2023).

### E-16 BD ICT/ITES exemption toggle · V1 · BD · [GAP]
- **Formula:** If on and the income qualifies, taxable income from that activity = 0 up to 30 June 2027; switched off automatically from FY2027-28 unless a later Act extends it. Whether minimum tax still applies is unverified.
- **Who:** None of the competitors. Rev3 §6.2 (UNVERIFIED for Finance Act 2026); PU §6.1.
- **Default:** Off.
- **Source needed:** NBR (Sixth Schedule exemption list; Finance Act 2026).

### E-17 Hospital tax-holiday toggle · Later · BD · [GAP]
- **Formula:** If enacted and conditions are met (beds, location), exempt income for the holiday period.
- **Who:** Seg §5.8 (2021 proposal; enactment unverified).
- **Default:** Later; off.
- **Source needed:** NBR.

### E-18 Deferred tax · Later
- **Formula:** `DeferredTax = (carrying amount − tax base) × rate` per temporary difference (mainly book vs tax depreciation; losses if recoverable).
- **Who:** Aud §3.4; Seg §9.3 (book vs tax → deferred tax); PU §4.6.3 B-30 (Later).
- **Default:** Later; packs say "deferred tax not modelled".
- **Source needed:** IAS 12.

### E-19 VAT or sales tax charged on top of the price · V1-core
- **Formula:** `Tax = Net × rate`; invoice = `Net + Tax`; revenue = Net; the tax is a liability, never revenue.
- **Who:** Brx §6.7 and §9.34 (£100 → £100 + £20); LP §6.1 R13 and §9.9; Upm §6.2 U19.
- **Default:** Adopt.
- **Fixes:** C-7.
- **Source needed:** IFRS 15 (amounts collected on behalf of third parties are excluded); NBR (VAT & SD Act 2012).

### E-20 VAT included in the price · V1-core
- **Formula:** `Net = Gross / (1 + rate)`; `Tax = Gross − Net`.
- **Who:** Brx §6.7 and §9.35 (£100 → £83.33 + £16.67).
- **Default:** Per stream; consumer-price streams default to "included".
- **Source needed:** NBR (VAT & SD Act 2012, VAT-inclusive pricing rules).

### E-21 Output VAT, input VAT and settlement · V1-core
- **Formula:** For each return period: `NetVAT = Σ OutputVAT(invoice date) − Σ creditable InputVAT(invoice date)`. Positive → paid at period end + lag. Negative → carried forward as a credit (BD) or refunded (option). Customer VAT is collected with the invoice (F-01); supplier VAT is paid with the purchase. `VATpayable_close = open + output − creditable input − paid` (identity H-7).
- **Who:** Brx §6.7 and §9.36 (settlement on invoice dates, cash lines on cash dates; Q1 example: pay £600, not £400); Upm §6.2 U19 (monthly to annual filing with timing; reclaim or keep as cost); LP §6.1 R13 (one net rate, "25% with a 5% credit gives a 20% net rate", anti-example).
- **Differ:** Brx refunds a negative balance; LP collapses VAT into a single net rate.
- **Default:** Full output/input mechanics; BD carries credits forward; monthly returns for BD (filing date to verify). *Why:* LP's net rate cannot model input credit; Bangladesh has multiple rates.
- **Source needed:** NBR (VAT & SD Act 2012: return period, due date, credit carry-forward).

### E-22 Non-creditable input VAT · V1-core
- **Formula:** Input VAT on an exempt activity, or on a non-registered business, is part of the cost: added to the expense, or to the asset's cost for capex.
- **Who:** Upm §6.2 U19 ("it stays in my costs"); Seg §5.8 (if hospital services are exempt, input VAT becomes a cost).
- **Default:** Adopt, driven by each line's VAT status (E-23).
- **Source needed:** NBR (input-tax credit rules); IAS 16 (non-refundable purchase taxes in cost).

### E-23 VAT status per line · V1-core · BD
- **Formula:** Each revenue and cost line is `standard`, `reduced (rate)`, `zero-rated`, `exempt` or `out of scope`, with input credit allowed or not.
- **Who:** PU §6.1 (VAT treatment per revenue and cost line); Brx §6.7 (two default rates or custom).
- **Default:** Adopt; BD standard rate 15% (SECONDARY-VERIFIED).
- **Source needed:** NBR (VAT & SD Act 2012 schedules).

### E-24 BD turnover-tax regime for small businesses · V1 · BD · [GAP]
- **Formula:** If annual turnover is between ৳30 lakh and ৳50 lakh and the business is enlisted: `TurnoverTax = 4% × turnover`, no input credit. Above ৳50 lakh, VAT registration is compulsory (E-21).
- **Who:** None of the competitors. Rev3 §6.2 (PwC reviewed 31 Jul 2026; sources partly conflict; the old ≈৳3 Cr threshold is out of date).
- **Default:** Founder picks the regime; a detector warns when forecast turnover crosses a threshold.
- **Source needed:** NBR (VAT & SD Act 2012 as amended in 2025; turnover-tax thresholds).

### E-25 Hospital and diagnostic VAT exemption · V1-core · BD · FOUNDER DECISION (FD-10) · [GAP]
- **Formula:** If exempt: no output VAT on hospital, clinical and diagnostic services; input VAT on their purchases is a cost (E-22). Pharmacy and other lines keep their own status.
- **Who:** None of the competitors. Seg §5.8 ("widely understood" to be exempt; UNVERIFIED); PU §6.5 (CA trigger 3).
- **Default:** Exempt with input VAT as cost, labelled UNVERIFIED (FD-10).
- **Source needed:** NBR (VAT & SD Act 2012 First Schedule).

### E-26 Import-stage taxes and their creditability · V1 · BD · [GAP]
- **Formula:** Import VAT is creditable if the business makes taxable supplies, else it is cost; advance income tax (AIT 5%) is a prepaid income tax (asset, credited against the year's tax) if creditable; advance tax (AT 7.5%) is creditable or cost per its rule. Customs duty, regulatory duty and supplementary duty are cost.
- **Who:** None of the competitors. Seg §5.5 (import stack); PU §6.1 (creditability toggle).
- **Default:** Per-component toggle, defaults from PwC's illustrative template (status SECONDARY).
- **Source needed:** NBR (Customs Act 2023; ITA 2023 advance tax at import; VAT & SD Act AT rules).

### E-27 Tax year alignment · V1-core · BD · [GAP]
- **Formula:** Tax is computed on the statutory income year (July–June in Bangladesh), even if the model's reporting FY differs; monthly results are re-grouped into income years for E-02 to E-15.
- **Who:** None of the competitors. Aud §8 (income year July–June).
- **Default:** Adopt.
- **Source needed:** NBR (income year definition).

### E-28 Withholding and VAT deducted at source · Later · BD · [GAP]
- **Formula:** Customer withholds `w% × invoice` (VDS or TDS); cash received is reduced and a creditable tax asset is booked.
- **Who:** None. Aud §8; PU §6.1 (V1.x).
- **Default:** Later.
- **Source needed:** NBR.

### E-29 Advance income-tax instalments · Later · BD · [GAP]
- **Formula:** Quarterly instalments based on the last assessed income above a threshold; credited against the year's tax.
- **Who:** None. Aud §8.
- **Default:** Later.
- **Source needed:** NBR.

### E-30 Generic sales-tax pass-through for global founders · V1-core
- **Formula:** As E-19 and E-21 with one user-set rate and lag; no minimum tax; labelled "generic: set by you".
- **Who:** Rev3 §6.3; Upm §6.2 U19.
- **Default:** Adopt.
- **Source needed:** None (user-set); label only.

---

### F. Working capital and cash timing

### F-01 One payment-terms engine · V1-core
- **Formula:** For any amount recognised or invoiced in month s: `Cash(t) = Σ_k Amount(t − k) × w_k`, with `Σ_k w_k + unpaid% = 1`. The same engine drives customer collections, supplier payments, payroll, VAT and tax payments.
- **Who:** Brx §6.8 and §9.3 (1–13 month delays or a custom split, including an unpaid share); LP §6.8 C1–C2 and §9.31–9.32; Upm §6.2 U20.
- **Default:** Adopt.
- **Fixes:** C-2 (ΔAR as −2% of revenue); C-1 (AR as 15% of revenue).
- **Source needed:** Engine.

### F-02 Converting "days" into monthly weights · V1-core
- **Formula:** For a delay of D days on a 30-day month: `k = floor(D / 30)`, `f = (D − 30k) / 30`; month `t + k` receives `1 − f`, month `t + k + 1` receives `f`.
- **Who:** LP §6.8 C6 and §9.31 (derived from BPP: for 30 < D < 60, `(60 − D)/30` at t+1 and `(D − 30)/30` at t+2; D = 44 reproduces $1,333, $3,833 and $7,667 exactly); Brx (whole months only); cfo §6.7 (instruction only).
- **Differ:** Brx allows whole-month delays only.
- **Default:** BPP's 30-day linear split, generalised. *Why:* it reproduces a published worked example exactly.
- **Source needed:** Engine (BPP worked example as the oracle).

### F-03 Cash and credit sales split · V1-core
- **Formula:** `CashSales(t) = Sales(t) × (1 − credit%)`; `CreditSales(t) = Sales(t) × credit%` follow F-01.
- **Who:** LP §6.8 C1 and C5 (BPP $5,000 × 50% = $2,500); Upm §6.2 U20.
- **Default:** Adopt.
- **Source needed:** Engine.

### F-04 Receivables roll-forward · V1-core
- **Formula:** `AR_close = AR_open + Invoices incl. VAT − Collections − Write-offs` (identity H-8).
- **Who:** Brx §6.8 (inferred: recognised minus settled); Upm §6.2 U20.
- **Default:** Adopt.
- **Fixes:** C-1; C-2.
- **Source needed:** IFRS 9.

### F-05 Bad debts (expected credit loss) · V1-core
- **Formula:** `BadDebtExpense(t) = loss% × credit invoices(t)` recognised at invoicing as an allowance against AR; the allowance is used (written off) when the unpaid share falls due; recoveries reverse it.
- **Who:** Upm §6.2 U20 (average bad-debt %); Brx §6.8 (an "unpaid" share that never becomes cash; write-off undocumented) and §6.1 (rental bad debt as a direct cost); Seg §9.2 (bad debt by payer).
- **Differ:** Brx leaves the unpaid share sitting in AR; Brx rental books it as a direct cost.
- **Default:** Expense at invoicing as an operating expense, allowance against AR. *Why:* keeps AR at what will be collected.
- **Source needed:** IFRS 9 (simplified approach for trade receivables).

### F-06 Payables · V1-core
- **Formula:** Purchases on credit follow F-01 with the supplier's terms; `AP_close = AP_open + Credit purchases incl. VAT − Payments` (identity H-8). The AP base is non-payroll operating costs, inventory purchases and capex on supplier credit; payroll, tax and interest have their own schedules.
- **Who:** LP §6.8 C2, C8–C9 (BPP's AP base included payroll, interest and taxes; its split could not be reproduced); Upm §6.2 U20; Brx §6.8.
- **Differ:** BPP put payroll and taxes into AP.
- **Default:** As written. *Why:* salaries, tax and interest are not owed to suppliers; their timing is set by their own rules.
- **Source needed:** Engine.

### F-07 Accrued payroll and other accruals · V1
- **Formula:** `Accrued_close = open + expense recognised − paid` for payroll, bonuses (C-26, C-29), interest (D-26).
- **Who:** Brx §5.4 (employee cost payable); Aud C-1 (accruals as 10% of costs).
- **Default:** Adopt.
- **Fixes:** C-1.
- **Source needed:** IAS 1 / IFRS 18.

### F-08 Collection terms by payer or customer class · V1-core
- **Formula:** Each payer class has its own F-01 profile, discount and bad-debt % (K-19).
- **Who:** Brx §6.8 (per-component overrides); Seg §9.3 (self-pay 2 days, corporate 60, insurance 45, government 120; UNVERIFIED).
- **Default:** Adopt; healthcare defaults labelled UNVERIFIED.
- **Source needed:** HOSP / PF (local payer practice).

### F-09 Working-capital day ratios · V1
- **Formula:** `DSO = days_in_period × average AR / credit sales in period`; `DPO = days × average AP / credit purchases`; `DIO = days × average inventory / COGS`; `cash conversion cycle = DSO + DIO − DPO`. Average = (opening + closing) / 2.
- **Who:** LP §6.8 C7–C8 and §9.41 (`365 × avg AR ÷ annual credit sales`; Barnum = 44 days); LP §6.10 M6–M7 (AR turnover on ending AR; inventory turnover on average inventory).
- **Differ:** LP's AR turnover uses ending AR.
- **Default:** Average balances throughout.
- **Source needed:** Standard ratio definitions (CFA curriculum or equivalent).

### F-10 Inventory roll-forward · V1
- **Formula:** `Inv_close = Inv_open + Purchases − Used (COGS) − Write-offs`; opening stock is used first.
- **Who:** LP §6.8 C10; Brx §6.2 and §9.11; Upm §6.2 U12.
- **Default:** Adopt.
- **Source needed:** IAS 2.

### F-11 Inventory reorder by months of cover · V1
- **Formula:** `If Inv_open − Use(t) < M × Use(t) then Buy(t) = max(MinOrder, M × Use(t) − (Inv_open − Use(t))) else 0`.
- **Who:** LP §6.8 C10–C11 and §9.33 (documented by example: 3 months, $1,500 minimum, $1,000/month → $3,500); Brx §6.2 and §9.13 ("cover sales in advance… including the current month", inferred formula); Upm §6.2 U12 (cover current sales or minimum order, whichever is larger).
- **Differ:** LP uses current usage; Brx looks forward; Brx's own example is ambiguous.
- **Default:** LP's formula; forward-looking cover (Σ of the next M months' usage) as an option for seasonal lines. *Why:* LP's is the one reproduced by a published example.
- **Source needed:** IAS 2; Engine.

### F-12 Inventory min/max reorder · V1
- **Formula:** `If Stock < DropBelow then Buy = max(Max − Stock, MinOrder)`.
- **Who:** Brx §6.2 and §9.12 ("Set stock levels").
- **Default:** Option alongside F-11.
- **Source needed:** Engine.

### F-13 Inventory write-off and expiry · V1
- **Formula:** `WriteOff(t) = w% × Stock(t)`; optional automatic repurchase of the written-off amount.
- **Who:** Brx §6.2 and §9.14.
- **Default:** Adopt (pharmacy expiry).
- **Source needed:** IAS 2 (write-down to net realisable value).

### F-14 Unwinding opening working-capital balances · V1-core
- **Formula:** Opening AR, AP, inventory and accruals are settled in the months the founder specifies (default: by the line's own terms).
- **Who:** Brx §5.4 (AR with a collection month; AP with a delay); LP §6.9 S5 (opening AR with collection timing).
- **Default:** Adopt.
- **Source needed:** Engine.

### F-15 Customer deposits and advances · V1
- **Formula:** Cash received before service is a contract liability (B-17) until the service is delivered (e.g. hospital package deposits).
- **Who:** Aud §7.2 (package deals, deposits).
- **Default:** Adopt through B-17.
- **Source needed:** IFRS 15 (contract liabilities).

---

### G. Statements and integrity

### G-01 Double-entry posting core · V1-core
- **Formula:** Every economic event is posted by one of about 40 posting rules (e.g. `bill_subscription`, `recognise_deferred_revenue`, `accrue_salary`, `pay_vat`, `capitalise_idc`, `draw_loan`, `convert_safe`). Each rule returns journal lines with `Σ debits = Σ credits`; the credit is computed as the exact negative of the debit. No plug lines. Statements are reports over the ledger; no operation writes a statement value.
- **Who:** Brx §6.9 ("full double-entry accounting under the hood"; each component posts both sides); Rev3 §3.1; PU §6.2.1–6.2.2; Aud §7.1 E1.
- **Default:** Adopt.
- **Fixes:** C-1; C-2; C-3; H-5 (a cost in COGS but not in total costs cannot happen when each cost posts once).
- **Source needed:** IASB Conceptual Framework; Engine.

### G-02 Trial balance · V1-core
- **Formula:** For every period, `Σ all account balances = 0`.
- **Who:** Rev3 §4.2 (property 1).
- **Default:** Adopt as a property test.
- **Source needed:** Engine.

### G-03 Chart of accounts and mapping · V1-core
- **Formula:** Each account maps to exactly one statement line; a catch-all line keeps unmapped imported accounts visible so statements still sum to the ledger.
- **Who:** cfo §6.1 and §9.40 (dimension mapping with a catch-all; "a new account needs one new mapping row"); LP §4.7 (unmapped accounts red until mapped or excluded); Brx §4.2 (Xero matching).
- **Default:** Template charts of accounts (SaaS, hospital, generic); mapping for imported actuals.
- **Source needed:** IFRS 18 / IAS 1 (line items).

### G-04 Income statement structure · V1-core
- **Formula:** `Revenue − COGS = Gross profit`; `− operating expenses (by function) = EBITDA`; `− depreciation and amortisation = EBIT (operating profit)`; `± other income/expense`; `− finance costs + finance income = PBT`; `− income tax = Net profit (PAT)`.
- **Who:** PAI §6.1 P3; LP §6.9 S1 and §6.4 E4 ("Operating Income is also referred to as EBITDA"); cfo §6.7 (row order); AIG §9.9.
- **Differ:** LP labels EBITDA as operating income, which accountants read as EBIT.
- **Default:** Standard names, EBITDA and EBIT both shown. *Why:* LP §8 Avoid 9.
- **Fixes:** C-3 (EBITDA below net profit; no D&A, interest or tax).
- **Source needed:** IFRS 18 (effective 1 Jan 2027: required operating-profit subtotal; EBITDA as a management-defined measure); IAS 1 for earlier periods.

### G-05 EBITDA · V1-core
- **Formula:** `EBITDA = EBIT + depreciation + amortisation`. No add-backs. "Adjusted EBITDA" (e.g. + share-based payment) is Later.
- **Who:** cfo §6.7 (Adjusted EBITDA = net income + D&A + SBC + other; exact formula not stated).
- **Default:** As written.
- **Fixes:** C-3.
- **Source needed:** IFRS 18 (management-defined performance measures).

### G-06 Expenses by function and by nature · V1
- **Formula:** Each expense line carries a function (cost of sales, sales and marketing, R&D, G&A) and a nature (staff, depreciation, materials, other). The P&L shows by function; a note shows by nature.
- **Who:** Aud §7.2 ("P&L (nature and function views)").
- **Default:** Function view first.
- **Source needed:** IFRS 18 / IAS 1 (presentation by nature or function).

### G-07 Balance sheet structure · V1-core
- **Formula:** Current and non-current assets; current and non-current liabilities; equity (share capital, share premium, other equity, retained earnings, current-year earnings).
- **Who:** LP §6.9 S3; Brx §6.9.
- **Default:** Adopt.
- **Source needed:** IAS 1 (current/non-current classification).

### G-08 Retained earnings · V1-core
- **Formula:** `RE(t) = RE(t − 1) + NetIncome(t) − Dividends(t)` every month (identity H-3). Presentation: "Retained earnings brought forward" + "Current-year earnings" (YTD), rolled into RE at year end: `CYE(t) = NI(t)` in the first FY month, else `CYE(t − 1) + NI(t)`.
- **Who:** LP §6.9 S4 and §9.35 (BPP check −$6,550 + $4,539 = −$2,011); Cau §6.11 and §9.37–9.38 (current-year earnings and RE formulas); Brx §6.9 and §9.39.
- **Differ:** Brx shows one retained-profit line.
- **Default:** Identity monthly; two presentation lines.
- **Fixes:** C-1 (RE back-solved as a plug, wrong by ৳7–10 Cr).
- **Source needed:** IAS 1 (statement of changes in equity).

### G-09 Statement of changes in equity · V1
- **Formula:** For each equity component: `opening + profit + issues − dividends ± conversions = closing`.
- **Who:** Aud §7.2.
- **Default:** Adopt.
- **Source needed:** IAS 1 (statement of changes in equity).

### G-10 Balance check · V1-core
- **Formula:** `Total assets − (Total liabilities + Total equity) = 0` every period (identity H-1). On failure, report the amount, the period and the accounts involved (and treat it as A-36).
- **Who:** cfo §6.7 and §9.34; Cau §6.11 and §9.39; Brx §5.4; LP §4.5 (banner).
- **Default:** Adopt.
- **Fixes:** C-1 (tautological check always showed "balanced").
- **Source needed:** Engine.

### G-11 Cash flow statement, indirect method · V1-core
- **Formula:** `CFO = Net income + D&A + other non-cash items − gains on disposal + losses − ΔAR − ΔInventory − ΔPrepayments + ΔAP + ΔAccruals + ΔDeferred revenue + ΔTax payable + ΔVAT payable`; `CFI = − capex + disposal proceeds`; `CFF = equity issued + debt drawn − principal repaid − dividends paid` (interest per G-13). Sign rule: an increase in an asset uses cash; an increase in a liability provides cash.
- **Who:** LP §6.9 S2 and §9.34; Cau §6.11 and §9.40 (sign rule; `ΔWC = (CA[t−1] + CL[t]) − (CA[t] + CL[t−1])`); cfo §6.7 (row order).
- **Default:** Adopt, built from balance-sheet movements.
- **Fixes:** C-2 (fabricated cash flow; phantom ৳10 Cr raise).
- **Source needed:** IAS 7 (indirect method).

### G-12 Cash flow statement, direct method · V1-core
- **Formula:** Classify every journal line that touches a cash account by the category of its counter-account (operating, investing, financing). Direct CFO, CFI and CFF must equal the indirect ones, per category, per period (identity H-13).
- **Who:** Rev3 §3.2; PAI §4.1 (direct and indirect methods since v4.3.2); Cau §3 (a reviewer asked for a direct cash-flow template).
- **Default:** Adopt as a second, independent derivation.
- **Fixes:** C-2.
- **Source needed:** IAS 7 (direct method).

### G-13 Where interest and dividends go in the cash flow · V1-core
- **Formula:** Full IFRS from 1 Jan 2027 (IFRS 18 amendments to IAS 7): interest paid and dividends paid → financing; interest and dividends received → investing. IFRS for SMEs: interest paid in operating (default) or financing, stated.
- **Who:** LP §6.9 S2 (interest inside net profit, i.e. operating); cfo §6.7 (rows do not show interest).
- **Differ:** LP keeps interest in operating.
- **Default:** Driven by the model's reporting framework. *Why:* projections run from FY2027 onward, when IFRS 18 removes the choice for full-IFRS entities.
- **Source needed:** IFRS 18 (consequential amendments to IAS 7); IAS 7 (classification of interest and dividends); IFRS for SMEs (cash flow section).

### G-14 Cash tie-out · V1-core
- **Formula:** `CFO + CFI + CFF = Cash(t) − Cash(t − 1)`; balance-sheet cash = cash-flow closing cash; `Cash_open(t) = Cash_close(t − 1)` (identity H-2).
- **Who:** cfo §6.7 and §9.35; LP §6.9 S2; Cau §6.11 and §9.41; Brx §6.9 and §9.39.
- **Default:** Adopt.
- **Fixes:** C-2 (computed reconciliation thrown away; Y1 gap ৳9.9 Cr).
- **Source needed:** IAS 7.

### G-15 Net income agrees across statements · V1-core
- **Formula:** Net income on the P&L = net income at the top of the indirect cash flow (identity H-4).
- **Who:** PU §6.3 H-4.
- **Default:** Adopt.
- **Source needed:** Engine.

### G-16 Free cash flow (KPI) · V1
- **Formula:** `FCF = CFO − capex`.
- **Who:** cfo §6.7 and §9.36 (by row order).
- **Default:** Adopt as a KPI; valuation uses FCFF and FCFE (J-24, J-25).
- **Source needed:** Standard finance definition.

### G-17 Opening balance sheet · V1-core · FOUNDER DECISION (FD-05)
- **Formula:** The founder enters opening cash, AR, inventory, prepayments, fixed assets (D-11), AP, accruals, tax payable (E-09), loans (D-31), deferred revenue, SAFEs, share capital and premium. Then `Opening RE = Total assets − Total liabilities − other equity`, labelled "balancing figure".
- **Who:** LP §6.9 S5 and §9.36 (debt, prepaid revenue and retained earnings are calculated; retained earnings acts as the balancing item); Brx §5.4 and §9.38 (a balance check; retained profit is an editable row); Upm §6.2 U22 ("Assets = Liabilities + Equity" must hold).
- **Differ:** LP derives RE; Brx and Upm make the user balance it.
- **Default:** Derive opening RE and show it, with a warning if it looks implausible (e.g. positive for a pre-revenue company). *Why:* equity is the residual of assets less liabilities by definition; this is the only place a residual is allowed, and it is labelled.
- **Fixes:** C-1 (no hidden plug after the opening date).
- **Source needed:** IASB Conceptual Framework (equity as the residual interest).

### G-18 Opening rows derived from components · V1-core
- **Formula:** Loans, fixed assets, inventory, deferred revenue, tax and VAT balances at the opening date come from their component inputs and are shown read-only on the opening screen with a link to the source.
- **Who:** Brx §5.4 (indirectly editable rows with a magnifier link).
- **Default:** Adopt.
- **Source needed:** Engine.

### G-19 Pre-revenue months inside the model · V1
- **Formula:** A new venture starts the model at its first cost month; pre-revenue spending flows through the normal statements rather than a separate start-up table.
- **Who:** Brx §4.2 ("ramp-up plan… on the first month you think you will start incurring costs"); LP §6.6 F14 (BPP start-up table: loss at start-up becomes opening RE).
- **Differ:** BPP collapses pre-revenue months into an opening position.
- **Default:** Model them as months. *Why:* hospital construction and SaaS build months need their own cash, IDC and runway; the start-up table becomes a report (J-01, J-02).
- **Source needed:** Engine.

### G-20 Generic roll-forward invariant · V1-core
- **Formula:** For every balance account: `closing = opening + increases − decreases`, and `opening(t) = closing(t − 1)`. Named instances (identity numbers from PU §6.3): fixed assets (H-5), debt (H-6), VAT and tax (H-7), AR/AP/inventory (H-8), customers (H-9), MRR (H-10), cap table (H-11), deferred revenue (H-14), share ledger (H-15), sources and uses (H-16), loss pool (H-17), minimum-tax credit (H-18).
- **Who:** PU §6.3; Rev3 §3.3 and §4.2.
- **Default:** Adopt; every roll-forward is a property test.
- **Fixes:** Aud E6.
- **Source needed:** Engine.

### G-21 Aggregation identity · V1-core
- **Formula:** Monthly → quarterly → fiscal year is consistent for July–June and January–December years: flows sum, stocks take period-end values, rates recompute (identity H-12).
- **Who:** PU §6.3 H-12; cfo §6.8; Cau §6.3.
- **Default:** Adopt.
- **Fixes:** L-5.
- **Source needed:** Engine.

### G-22 Hard identity list (H-1 to H-19) · V1-core
- **Formula:** The 19 identities in PU §6.3 run on every recalculation and are returned to the UI, the AI and MCP. Failure handling is A-36.
- **Who:** PU §6.3; Rev3 §3.3.
- **Default:** Adopt.
- **Fixes:** Aud E6.
- **Source needed:** Engine.

### G-23 Functional and presentation currency · V1-core · FOUNDER DECISION (FD-15)
- **Formula:** One functional currency per model (stored). Presentation in another currency, option (a) convenience translation: every line × one rate per period (or one closing rate for the whole pack), labelled; option (b) IAS 21: assets and liabilities at closing rate, income and expenses at average rate, equity at historical rates, difference in a translation reserve.
- **Who:** cfo §6.6 and §9.45 (average rate for flows, end-of-month for balances; divide or multiply by direction); Cau §6.13 and §9.45 (auto rates; actual vs plan rate sets); LP §5 (currency symbol only, no conversion).
- **Differ:** Runway's split rates need a translation reserve to keep the balance sheet balanced; LP has no conversion.
- **Default:** (a) convenience translation in V1; (b) Later. *Why:* (a) keeps every identity intact and is honest when labelled; (b) needs a reserve account and policy choices.
- **Fixes:** C-8.
- **Source needed:** IAS 21 (translation to a presentation currency).

### G-24 FX rate path · V1
- **Formula:** `FX(t)` per currency pair: average rate for flows, closing rate for balances, with separate actual and plan rate sets split at LastClose; a drift option `FX(t) = FX(0) × (1 + d)^(t/12)`.
- **Who:** cfo §6.6 (Runway: average or end-of-month rates); Cau §6.13 (actual vs plan rates, since 2026-09-30); Seg §9.2 (123.65 + 4%/yr drift, unverified).
- **Default:** Adopt; rates are sourced inputs (Bangladesh Bank for BDT).
- **Source needed:** IAS 21; BB (exchange rates).

### G-25 Consolidation · Later
- **Formula:** `Group = Σ entities − eliminations`, with eliminations as explicit lines.
- **Who:** cfo §6.6 and §9.46; Cau §6.13 and §9.46.
- **Default:** Later (PU B-33, B-34).
- **Source needed:** IFRS 10.

---

### H. Startup and SaaS metrics

### H-01 One definition per metric · V1-core
- **Formula:** Every KPI lives in a registry with one formula, a period basis (month, quarter, TTM), an aggregation rule (A-14) and two worked examples; every screen and export reads from it.
- **Who:** cfo §6.9 (no metrics library; "two companies' runway may not mean the same thing"); PU §4.6.4 C-1.
- **Default:** Adopt; definitions are public.
- **Fixes:** H-1 (three incompatible CACs); M-5.
- **Source needed:** SaaS (each metric's canonical definition).

### H-02 MRR · V1-core
- **Formula:** `MRR(t) = Σ active recurring subscriptions × monthly-normalised recurring price` at the end of month t. Excludes one-off fees, services, ads, GMV and uncontracted usage (B-46).
- **Who:** Aud §5; cfo §6.9 (blog: decide "subscription only vs. including services"); Cau §6.8 (Modeler: MRR = customers × ARPU).
- **Default:** Recurring only.
- **Fixes:** H-9 and H-11 (MRR = total revenue).
- **Source needed:** SaaS.

### H-03 ARR · V1-core
- **Formula:** `ARR(t) = 12 × MRR(t)`.
- **Who:** Aud §5; Cau §6.8 and §9.21.
- **Default:** Adopt.
- **Fixes:** H-9 (ARR = total revenue × 12).
- **Source needed:** SaaS.

### H-04 MRR bridge · V1-core
- **Formula:** `MRR_close = MRR_open + New + Expansion + Reactivation − Contraction − Churned`; the gap must be exactly 0 (identity H-10).
- **Who:** Aud §5; cfo §6.9 (blog: new, expansion, churn, net); Cau §6.8 and §9.21.
- **Default:** Adopt; each component comes from B-09 to B-21, not from separate constants.
- **Fixes:** H-10 (gap of −62.4K by M60).
- **Source needed:** SaaS.

### H-05 Net new MRR · V1-core
- **Formula:** `NetNewMRR = New + Expansion + Reactivation − Contraction − Churned`.
- **Who:** cfo §6.9 (blog "net ARR"); Cau §6.8 (net new ARR).
- **Default:** Adopt.
- **Source needed:** SaaS.

### H-06 Logo churn rate · V1-core
- **Formula:** `LogoChurn(t) = customers lost in t / customers at the start of t`.
- **Who:** cfo §6.4 and §9.16; Cau §6.8 and §9.22; LP §6.1 R7; Upm §6.2 U6.
- **Default:** Adopt; annualise only with B-12.
- **Source needed:** SaaS.

### H-07 Gross revenue churn · V1-core
- **Formula:** `GrossMRRChurn(t) = (Churned MRR + Contraction MRR) / MRR_open(t)`.
- **Who:** Aud §5; Cau §6.8 (revenue churn = churned ARR / beginning ARR; contraction not included).
- **Differ:** Cau leaves out contraction.
- **Default:** Include contraction.
- **Source needed:** SaaS.

### H-08 Net revenue churn · V1
- **Formula:** `NetMRRChurn(t) = (Churned + Contraction − Expansion) / MRR_open(t)` (negative means net expansion).
- **Who:** Cau §6.8 (warns that "net churn" can mislead).
- **Default:** Shown next to gross churn, never alone.
- **Source needed:** SaaS.

### H-09 Customer retention rate · V1
- **Formula:** `Retention = (Customers_end − New) / Customers_begin`.
- **Who:** Cau §6.8 and §9.23.
- **Default:** Adopt.
- **Source needed:** SaaS.

### H-10 Non-renewal rate · V1
- **Formula:** `NonRenewal = customers lost / customers up for renewal in the period`.
- **Who:** Cau §6.8 and §9.22.
- **Default:** For annual and quarterly plans.
- **Source needed:** SaaS.

### H-11 Gross revenue retention (GRR) · V1-core
- **Formula:** For the customers active 12 months earlier: `GRR(t) = min(1, (MRR of that base at t, counting only churn and contraction) / MRR of that base at t − 12)`.
- **Who:** Aud §5 (capped at 100%).
- **Default:** Trailing 12 months on the base cohort (see H-12 for how the base is tracked).
- **Source needed:** SaaS.

### H-12 Net revenue retention (NRR) · V1-core
- **Formula:** `NRR(t) = MRR at t from customers active at t − 12 / MRR of those customers at t − 12`. In Finioo's driver model, rates apply uniformly to existing customers, so the base is tracked exactly as `Base(k) = Base(k − 1) × (1 + e_k − c_k − ch_k)` from `t − 11` to `t` (e = expansion rate, c = contraction rate, ch = revenue churn rate on existing MRR). Monthly NRR `= 1 + (Expansion − Contraction − Churned) / MRR_open` is also shown.
- **Who:** Aud §5 (per cohort, trailing 12 months); Cau §6.8 and §9.24 (`(Beginning ARR − Churned ARR + Expansion ARR) / Beginning ARR`; no contraction); cfo §6.9 (blog: 110–130%).
- **Differ:** Cau omits contraction; the PoC invented an expansion constant.
- **Default:** Trailing-12 base-cohort NRR including contraction.
- **Fixes:** H-9 (NRR fabricated; monthly churn × 12).
- **Source needed:** SaaS.

### H-13 ARPA and ARPU · V1-core
- **Formula:** `ARPA(t) = MRR(t) / paying accounts at end of t`; `ARPU(t) = Revenue(t) / average users in t`; plan-weighted, never a typed input.
- **Who:** Cau §6.8 (ARPU = revenue / users); Aud H-2 (LTV used the input ARPU, not the tier-weighted one).
- **Default:** Both, clearly labelled; LTV and payback use ARPA.
- **Fixes:** H-2.
- **Source needed:** SaaS.

### H-14 Blended CAC · V1-core
- **Formula:** `CAC_blended(period) = (paid marketing + sales and marketing payroll incl. burden + sales and marketing tools) / new paying customers in the same period`, shown monthly and trailing 3 months; null if there are no new customers.
- **Who:** Aud §5; Cau §6.8 ("direct Marketing Spend and Sales/Marketing Staff Costs"); LP §6.4 E3 ("LivePlan does not calculate your customer acquisition cost").
- **Default:** As written.
- **Fixes:** H-1 (input "CAC" was cost per signup; three definitions disagreed by 14×).
- **Source needed:** SaaS (a16z; David Skok).

### H-15 Paid CAC · V1-core
- **Formula:** `CAC_paid = paid media spend / paid-attributed new customers` (from B-24).
- **Who:** Aud §5.
- **Default:** Adopt.
- **Fixes:** H-1.
- **Source needed:** SaaS.

### H-16 Lagged CAC · V1
- **Formula:** `CAC(t) = S&M cost(t − lag) / New customers(t)`; sales-cycle variant: `Marketing(t − cycle) + average(Sales(t − cycle + 1 … t))`.
- **Who:** Cau §6.8 and §9.25 ($1m spend in January, 4 customers in March → $250k).
- **Default:** Lag 0 by default; lag as a setting.
- **Source needed:** SaaS.

### H-17 Subscription gross margin · V1-core
- **Formula:** `SubscriptionGM% = (subscription revenue − subscription COGS) / subscription revenue`; services margin shown separately.
- **Who:** Aud §5 and M-5; C-07.
- **Default:** LTV and payback use subscription gross margin.
- **Fixes:** M-5.
- **Source needed:** SaaS.

### H-18 LTV (gross-margin adjusted) · V1-core · FOUNDER DECISION (FD-12)
- **Formula:** `LTV = ARPA × SubscriptionGM% × min(1 / monthly gross MRR churn, cap_months)`; if churn is 0, use `cap_months`.
- **Who:** Aud §5 and H-2 (ARPA × GM% / revenue churn, cap at 5 years); Cau §6.8 and §9.28 (`(order size × orders × contract length) / churn`, no margin); Cau §6.7 (simulation when churn depends on age).
- **Differ:** Cau ignores margin; churn basis (logo vs revenue) and the cap vary.
- **Default:** Gross MRR churn, 60-month cap (FD-12).
- **Fixes:** H-2 (LTV not margin-adjusted; no guard for churn = 0).
- **Source needed:** SaaS (David Skok; a16z).

### H-19 LTV with age-dependent churn · Later
- **Formula:** `LTV = Σ_{m=1..H} S(m) × margin(m) / (1 + d)^m`, `S(m) = Π_{j<m} (1 − c_j)`.
- **Who:** Cau §6.7 and §9.29 (simulated; closed form is Finioo's choice).
- **Default:** Later (needs churn curves by age).
- **Source needed:** SaaS.

### H-20 LTV : CAC · V1-core
- **Formula:** `LTV / CAC_blended`; guidance bands (≥ 3 healthy, < 1 loses money on each customer) are guidance, not rules.
- **Who:** Cau §6.8 and §9.28 ("3:1 is considered an ideal ratio"); Aud M-11 (PoC said < 1.5 loses money).
- **Default:** Adopt with sourced bands.
- **Fixes:** M-11.
- **Source needed:** SaaS.

### H-21 CAC payback · V1-core
- **Formula:** `Payback_months = CAC_blended / (new-customer ARPA × SubscriptionGM%)`.
- **Who:** Cau §6.8 and §9.26; Aud §5 and H-3.
- **Default:** Adopt.
- **Fixes:** H-3 (no margin; per-signup CAC; 1.87 months shown vs ~12).
- **Source needed:** SaaS.

### H-22 Magic number · V1-core
- **Formula:** `Magic = (Recurring revenue_Q − Recurring revenue_{Q−1}) × 4 / S&M expense_{Q−1}`.
- **Who:** Aud §5; Cau §6.8 and §9.27 (`(New + Expansion − Churned ARR) / CAC`, bands < 0.5, 0.5–0.75, > 0.75).
- **Differ:** Cau divides by CAC, which is a per-customer amount; the standard uses the prior quarter's S&M spend.
- **Default:** The standard form.
- **Fixes:** H-9 (static legacy denominator).
- **Source needed:** SaaS (Scale Venture Partners, originator).

### H-23 Gross and net burn · V1-core · FOUNDER DECISION (FD-11)
- **Formula:** `GrossBurn(t) = total operating and investing cash outflows`; `NetBurn(t) = max(0, −(CFO(t) + CFI(t)))`, i.e. cash used before any financing. Reported monthly and as a trailing-3-month average.
- **Who:** LP §9.46 (gap: `Burn = −ΔCash/month`); cfo §6.9 (not defined); Cau §6.8 (burn multiple uses −net operating cash flow).
- **Differ:** −ΔCash includes financing; Cau excludes capex.
- **Default:** Net burn before financing, including capex (FD-11).
- **Fixes:** H-11 (burn averaged over pre-launch months).
- **Source needed:** SaaS.

### H-24 Burn multiple · V1-core
- **Formula:** `BurnMultiple(Q) = NetBurn(Q) / NetNewARR(Q)`; null when net new ARR ≤ 0.
- **Who:** Cau §6.8 and §9.30 (`−Net operating cash flow / Net New ARR`; bands < 1 amazing … > 3 bad); Aud §5 (same period, quarter or TTM).
- **Default:** Quarterly, with Cau's bands as guidance.
- **Fixes:** H-9.
- **Source needed:** SaaS (David Sacks, Craft Ventures).

### H-25 Runway · V1-core · FOUNDER DECISION (FD-11)
- **Formula:** (a) Forward runway: months from now to the first month where projected `Cash(t) < Minimum cash` (or 0); "beyond the horizon" if never. (b) Simple runway: `Cash / trailing-3-month NetBurn`; "not burning" if net burn ≤ 0. Never negative; never months × 30 as days.
- **Who:** cfo §6.7 and §9.31 (first month below the minimum or zero); Cau §6.11 and §9.42 (months until cash < 0; `cash / monthly expenses` as the crude form); LP §9.46 (gap: `Cash ÷ Burn`); Brx §6.10 (funding requirement).
- **Differ:** Forward vs ratio.
- **Default:** (a) as the headline, (b) next to it (FD-11).
- **Fixes:** M-7 (runway −1,589 days; ×30); H-11 (runway used the funding deficit as cash).
- **Source needed:** SaaS.

### H-26 Cash-zero date and cash low point · V1-core
- **Formula:** `CashZero = first t with Cash(t) < Minimum`; `LowPoint = min_t Cash(t)` and its month.
- **Who:** cfo §6.7 and §9.31; LP §4.10 (MCP "cash low point"); Brx §6.10 and §9.42 (funding requirement = deepest overdraft).
- **Default:** Adopt.
- **Fixes:** M-7.
- **Source needed:** Engine.

### H-27 Default alive · V1-core
- **Formula:** On the current plan with no new funding, `default alive` if the first month with `NetBurn ≤ 0` that holds to the horizon comes before `CashZero`; otherwise `default dead`.
- **Who:** Cau §6.11 and §9.42 ("current growth rate implies they will reach profitability before using up their runway"); PU C-7.
- **Default:** Adopt, computed on a "no new funding" copy of the scenario.
- **Source needed:** SaaS (Paul Graham, "Default Alive or Default Dead", 2015).

### H-28 Fundraising planner (raise-by date and raise size) · V1-core · FOUNDER DECISION (FD-17)
- **Formula:** `RaiseBy = CashZero − fundraising lead time` (default 6 months); `RaiseSize(N) = Σ NetBurn over the next N months + buffer − current cash`; LP form: `Need = |min(Cash over the first 12 months)| + buffer`.
- **Who:** LP §6.6 F13 and §9.38 (largest deficit in the first 12 months, plus a buffer); PU §4.6.4 C-7.
- **Default:** Lead time 6 months, buffer 3 months of net burn (FD-17).
- **Fixes:** H-11 (raise date and status badges not based on the model).
- **Source needed:** SaaS.

### H-29 Rule of 40 · V1 · FOUNDER DECISION (FD-13)
- **Formula:** `Rule40 = YoY revenue growth % (TTM vs prior TTM) + EBITDA margin % (TTM)`; FCF margin as an option.
- **Who:** Aud §5 (YoY growth + EBITDA or FCF margin, TTM); Brx §6.10 (blog only).
- **Default:** EBITDA margin (FD-13).
- **Fixes:** H-9 (computed −152 from month-on-month figures).
- **Source needed:** SaaS (Brad Feld / Fred Wilson, Rule of 40).

### H-30 SaaS quick ratio · V1
- **Formula:** `Quick = (New + Expansion + Reactivation MRR) / (Churned + Contraction MRR)`; null if the denominator is 0.
- **Who:** Aud §5.
- **Default:** Adopt.
- **Fixes:** H-9 (used net new MRR as gross new).
- **Source needed:** SaaS (Mamoon Hamid, Social Capital).

### H-31 Growth rates · V1-core
- **Formula:** MoM `X(t)/X(t − 1) − 1`; YoY `X(t)/X(t − 12) − 1`; CMGR over n months `(X(t)/X(t − n))^(1/n) − 1`.
- **Who:** cfo §6.4 and §9.13 (`iferror(Revenue / Revenue[-1] − 1, 0)`).
- **Differ:** cfo returns 0 on error.
- **Default:** null on error (A-12).
- **Source needed:** Standard.

### H-32 Revenue per employee · V1
- **Formula:** `TTM revenue / average headcount over the same 12 months`.
- **Who:** cfo §6.5 (diagnostic, no formula); LP §6.10 M9 (sales per employee).
- **Default:** Adopt.
- **Source needed:** Standard.

### H-33 Contribution per customer (unit economics) · V1
- **Formula:** `Contribution per customer per month = ARPA × SubscriptionGM% − variable cost per customer not in COGS`; shown with CAC, payback and LTV as one unit-economics card.
- **Who:** Aud §5 ("unit economics").
- **Default:** Adopt.
- **Source needed:** SaaS.

### H-34 Bookings, billings and revenue kept apart · V1
- **Formula:** Bookings = contract value signed; Billings = invoices issued (B-14); Revenue = recognised (B-15/B-16); `Billings − Revenue = ΔDeferred revenue`.
- **Who:** Rev3 §4.6 T8 (a16z: bookings vs revenue; recurring vs total).
- **Default:** Adopt.
- **Source needed:** SaaS (a16z "16 Startup Metrics").

### H-35 ACV and ACV : CAC · Later
- **Formula:** `ACV = annual contract value per new customer`; `ACV / CAC`.
- **Who:** Cau §6.8.
- **Default:** Later (B2B contract focus).
- **Source needed:** SaaS.

### H-36 Cohort retention matrix · Later
- **Formula:** Retention of each signup cohort by age, from the cohort engine (B-31), never synthetic.
- **Who:** Aud §5 and M-10 (synthetic cohorts); Cau §6.8 (cohort import formats).
- **Default:** Later; V1 removes synthetic cohorts.
- **Fixes:** M-10.
- **Source needed:** SaaS.

---

### I. Fundraising and cap table

Worked golden case used throughout (Carta §6, G1): founders 9,000,000 common; unissued pool 1,000,000; $500,000 post-money SAFE at a $5M cap; Series A $3M at $15M pre-money.

### I-01 Share ledger · V1-core
- **Formula:** Holdings are `holder × class × shares`; `Σ holder shares = issued shares` per class; `granted + unissued = authorised pool`; a converted SAFE leaves a 0 balance (identity H-15).
- **Who:** Carta §5 (concept table); PU §4.6.3 B-20.
- **Default:** Adopt.
- **Fixes:** H-12 (`shares: 0`, no price per share).
- **Source needed:** CoA94 (share register); YC.

### I-02 Fully diluted and outstanding share counts · V1-core
- **Formula:** `FD = issued stock + outstanding options + promised options + unissued pool (+ convertibles as converted, in a pro forma)`; `Outstanding = FD − unissued pool`. Show both.
- **Who:** Carta §6.9 and §9.23 (YC tables show both); Pul (P-GUIDE: "legal documents list share counts").
- **Default:** Both, labelled.
- **Fixes:** H-12; L-2.
- **Source needed:** YC.

### I-03 Ownership per holder · V1-core
- **Formula:** `FD% = holder shares / FD`; `Outstanding% = holder shares / Outstanding`; always recomputed from current shares, never summed from at-issue percentages.
- **Who:** Carta §6.9 (golden: founders 67.50% FD vs 72.97% outstanding after the Series A).
- **Default:** Adopt.
- **Fixes:** L-2 ("total investor ownership" summed at-issue %).
- **Source needed:** YC.

### I-04 Pre-money and post-money · V1-core
- **Formula:** `Post = Pre + New money`; `New investor % = New / Post`.
- **Who:** Carta §6.1 and §9.1 (YC, Carta and Pulley agree; golden $15M + $3M = $18M, 16.67%).
- **Default:** Adopt.
- **Source needed:** YC (User Guide p.3).

### I-05 Round price per share, percentage-ownership method · V1-core
- **Formula:** `PPS = Pre / (PreFD + PoolIncrease + ConvertedShares)`.
- **Who:** Carta §6.2, §6.10 and §9.2 ("most common"); YC (User Guide p.20); Pul (SAFE money "included in the pre-money").
- **Default:** Default method, named on every output. Golden: $15M / 11,111,111 = $1.3500.
- **Fixes:** H-12.
- **Source needed:** YC; Carta round-modelling guide.

### I-06 Round price, pre-money ("post-financing dilution") method · V1
- **Formula:** `PPS = Pre / (PreFD + PoolIncrease)`; `Post = Pre + New + value of converted shares`.
- **Who:** Carta §6.10 and §9.3 (golden: $1.50; founders 68.64%; post $19.67M).
- **Default:** Option.
- **Source needed:** Carta round-modelling guide.

### I-07 Round price, dollars-invested method · Later
- **Formula:** `PPS = Pre / (PreFD + PoolIncrease + ConvertedShares − Shares from convertible principal)`.
- **Who:** Carta §6.10 and §9.4 (not in the founder tool).
- **Default:** Later.
- **Source needed:** Carta.

### I-08 New shares for new money · V1-core
- **Formula:** `NewShares = floor(New money / PPS)`, with PPS held at a fixed precision (YC uses 4 decimal places).
- **Who:** Carta §6.2 and §9.5 (golden: 2,222,222).
- **Default:** Adopt with I-37.
- **Source needed:** YC.

### I-09 Option-pool top-up inside the pre-money (the "shuffle") · V1-core
- **Formula:** For a target available pool `p` after the round: `X = [p × (Post/Pre) × PreFD − Unissued] / [1 − p × (Post/Pre)]`; `PPS = Pre / (PreFD + X)`.
- **Who:** Carta §6.3 and §9.6 (rule documented by Carta and Pulley; algebra in the teardown; YC Ex. 1 check: X = 1,694,570, YC rounds to 1,695,000; PPS $1.1144); Pul (pool input is the size after the round).
- **Default:** Pre-money method as the default. Golden 10% target: X = 378,788; PPS $1.3055; founders 65.27%.
- **Fixes:** H-12 (ESOP added post-money diluted the new investor: 27% instead of 30%).
- **Source needed:** YC (User Guide Example 1); Carta round-modelling guide.

### I-10 Option-pool top-up after the money · V1
- **Formula:** The pool increase is issued after the round, excluded from the PPS denominator; everyone, including the new investor, is diluted.
- **Who:** Carta §6.3 and §9.7 (Example C: investor 9%, existing 81%).
- **Default:** Option.
- **Source needed:** Carta.

### I-11 Post-money SAFE ownership · V1-core
- **Formula:** `own_i = Purchase_i / PostMoneyCap_i`.
- **Who:** Carta §6.2 and §9.9 (golden: $500k / $5M = 10%); YC.
- **Default:** Adopt.
- **Source needed:** YC (post-money SAFE form).

### I-12 Company Capitalization for post-money SAFEs · V1-core
- **Formula:** `CC = ExistingFD / (1 − Σ own_i)`, where ExistingFD = issued stock + outstanding options + promised options + unissued pool + shares from converting securities that are not post-money SAFEs; excludes the round's pool increase unless promised options exceed the unissued pool. `Shares_i = floor(CC × own_i)`.
- **Who:** Carta §6.2 and §9.8 (YC: 10,000,000 / 0.85 = 11,764,705; golden 11,111,111 → 1,111,111 shares); Pul ("Price per share = Valuation Cap / Company Capitalization").
- **Default:** Adopt.
- **Source needed:** YC (definition of Company Capitalization; User Guide Appendix II).

### I-13 Safe Price · V1-core
- **Formula:** `SafePrice = PostMoneyCap / CC` (golden $0.4500).
- **Who:** Carta §9.10; YC.
- **Default:** Adopt.
- **Source needed:** YC.

### I-14 "Greater of" conversion · V1-core
- **Formula:** `Shares = max(Purchase / StandardPPS, Purchase / SafePrice)`. If the standard leg wins, the holder receives Standard Preferred and the PPS solve becomes circular (solved with A-30).
- **Who:** Carta §6.5 and §9.11 (flat round at $4.5M pre: S = 1,250,000 at $0.40); YC §1(a).
- **Default:** Always evaluate both legs.
- **Source needed:** YC (SAFE §1(a); User Guide §B.2–B.3, §D.3).

### I-15 Pre-money SAFE and note cap price · V1
- **Formula:** `CapPrice = PreMoneyCap / (Pre-financing FD + PoolIncrease)`, excluding all SAFEs and notes.
- **Who:** Carta §6.4 and §9.12 (YC Ex. 2: $3,800,000 / 11,700,000 = $0.3248 → 615,763 shares); Pul (pool increase "commonly omitted in error").
- **Default:** Adopt.
- **Source needed:** YC (User Guide Example 2).

### I-16 Mixed stacks · V1
- **Formula:** Convert pre-money instruments first; their shares then enter the post-money SAFEs' Company Capitalization.
- **Who:** Carta §6.4 and §9.13 (YC Ex. 2: CC = 11,795,292).
- **Default:** Adopt, with a warning that mixed stacks need careful review (YC §F.4).
- **Source needed:** YC.

### I-17 Discount price · V1-core
- **Formula:** `DiscountPrice = StandardPPS × (1 − discount)`; `Shares = Purchase / DiscountPrice` (circular when the shares enter the PPS denominator).
- **Who:** Carta §6.5 and §9.14 (discount-only golden: S = 434,783, PPS $1.4375); YC discount-only form.
- **Default:** Adopt.
- **Source needed:** YC (discount-only SAFE).

### I-18 Conversion price with cap and discount · V1-core
- **Formula:** `ConversionPrice = min(CapPrice, DiscountPrice, StandardPPS)`.
- **Who:** Carta §6.5 and §9.15 ("Convertible Price = MIN(…)"); Pul ("lower price wins"). YC removed the combined post-money form in v1.1, but notes and non-YC SAFEs still use it.
- **Default:** Adopt.
- **Source needed:** Carta; YC (User Guide Appendix III).

### I-19 MFN SAFE · V1
- **Formula:** An MFN SAFE adopts in full the terms of the best later convertible issued before conversion (no cherry-picking, once); with none, it converts at the round price; in a sale before conversion it gets its purchase amount.
- **Who:** Carta §6.6 and §9.16 (worked: $375k MFN + $500k at $5M cap → CC 12,121,212; founders 74.25%); YC MFN form; YC standard deal.
- **Default:** Adopt (cuttable per decision R6).
- **Source needed:** YC (MFN SAFE form).

### I-20 Fixed-percentage convertible (YC 7%) · V1
- **Formula:** `Shares = CC × fixed%` with a stated capitalization type and target class.
- **Who:** Carta §6.6 and §9.17.
- **Default:** Adopt.
- **Source needed:** YC (standard deal); Carta.

### I-21 Convertible-note interest · V1
- **Formula:** `Days` from issue to the closing date per the note's day count (Actual/365, 30/360, Actual/360). Simple: `P × r × Days / basis`; annual compounding: `P × ((1 + r)^(Days/365) − 1)`. `ConversionAmount = P + interest`; `Shares = ConversionAmount / min(cap price, discount price, PPS)`, with the pre-money cap formula (I-15).
- **Who:** Carta §6.7 and §9.18 (golden: 488 days; $40,109.59 simple vs $40,000.00 on 30/360 vs $40,509.83 compound); Pul (interest accrues to the closing date).
- **Default:** Convention stored per note.
- **Source needed:** Carta (day-count guide); the note agreement.

### I-22 Convertible note on the balance sheet · V1
- **Formula:** A note is debt: `Note_close = open + principal + accrued interest`; interest is a finance cost. On conversion: `Note → 0`, `Equity += principal + accrued interest`.
- **Who:** LP §6.6 F10 and §9.25 (loan repaid with interest, offset by an investment of the same amount); Upm §6.2 U17; Pul (enter "debt cancelled" so the money is not double-counted).
- **Default:** Adopt.
- **Source needed:** IAS 32; IFRS 9.

### I-23 SAFE on the balance sheet before conversion · V1-core · FOUNDER DECISION (FD-08) · [GAP]
- **Formula:** Cash received posts to a "SAFE (unconverted)" line at the purchase amount, with no interest and no fair-value remeasurement; on conversion it moves to share capital and premium.
- **Who:** None of the competitors documents it (LP, Upm and Brx have no SAFE; Carta and Pulley do not model the company's accounts).
- **Differ:** Options: (a) liability at cost; (b) equity before conversion.
- **Default:** (a) liability at cost, labelled "simplified: not remeasured to fair value" (FD-08). *Why:* a SAFE converts into a variable number of shares, which the standard generally treats as a liability.
- **Source needed:** IAS 32 (definition of a financial liability); IFRS 9.

### I-24 YC pro rata right · V1
- **Formula:** `ProRataShare = SAFE conversion shares / CC`; right to buy that share of the Standard Preferred sold, at the Standard PPS (no discount); ends at the initial closing.
- **Who:** Carta §6.8 and §9.19 (golden: 10% → 222,222 shares for $300,000).
- **Default:** Adopt.
- **Source needed:** YC (pro rata side letter).

### I-25 NVCA investor pro rata · V1
- **Formula:** `ProRata = holder's FD + converting shares / total FD + converting shares`.
- **Who:** Carta §6.8 and §9.20.
- **Default:** Adopt.
- **Source needed:** NVCA model documents; Carta.

### I-26 Pro rata sits inside the stated round · V1
- **Formula:** Pro rata purchases are part of "total new money"; if the round size changes, recompute everything.
- **Who:** Carta §6.8 and §9.21 (Pulley: "Total New Money… includes… the pro-rata").
- **Default:** Adopt.
- **Source needed:** Pul.

### I-27 YC pro rata backsolve · Later
- **Formula:** `Extra% = N / (1 − P) − N`; inverse cap `P_max = 1 − N / TotalRound%` (N = new investors' %, P = SAFEs with pro rata).
- **Who:** Carta §6.8 and §9.22 (YC: 25% / 85% − 25% = 4.41%).
- **Default:** Later.
- **Source needed:** YC.

### I-28 Dilution factor · V1
- **Formula:** `Dilution = 1 − %after / %before` per holder per event.
- **Who:** Carta §6.9 and §9.24 (founders: 10% by the SAFE, 16.67% by the Series A, 25% total).
- **Default:** Adopt.
- **Source needed:** Carta.

### I-29 Liquidation preference amount · V1
- **Formula:** `Pref = original issue price × outstanding shares × multiple + accrued dividends`.
- **Who:** Carta §6.11 and §9.25.
- **Default:** Adopt (1× default).
- **Fixes:** H-12 (no liquidation preference).
- **Source needed:** NVCA; Carta waterfall guide.

### I-30 Exit waterfall (breakpoints) · V1
- **Formula:** Pay in order: (1) debt, including notes as debt (principal + interest + any change-of-control premium); (2) preferred by seniority, pari passu classes split in proportion to their preference; (3) common, adding each group when it comes "in the money": options at their strike (net of exercise cost; vested only unless accelerated), convertibles when converting beats their debt payout, non-participating preferred when the common price per share exceeds its per-share preference; (4) the final tier shares pro rata. The unissued pool receives nothing.
- **Who:** Carta §6.11 and §9.26 (breakpoints; golden at $3M: founders $0; at $10M: $6,230,770; at $50M: $36,486,487).
- **Default:** 1× non-participating, single preferred class plus SAFE preferred in V1 (decision R6: cuttable).
- **Fixes:** H-12 (pure pro rata; unissued pool paid out; founders overstated by ~৳0.4–0.6 Cr).
- **Source needed:** Carta waterfall guide; NVCA certificate of incorporation.

### I-31 Participating preferred with a cap · Later
- **Formula:** Preference plus a pro rata share of the remainder, stopping at the cap multiple.
- **Who:** Carta §6.11 and §9.27.
- **Default:** Later (PU B-24).
- **Source needed:** NVCA.

### I-32 SAFE in a sale before a priced round · V1
- **Formula:** `Payout = max(Purchase amount, Purchase / LiquidityPrice)`, `LiquidityPrice = PostMoneyCap / LiquidityCapitalization` (excludes the unissued pool and SAFEs taking cash). The SAFE ranks with preferred, junior to debt.
- **Who:** Carta §6.11 and §9.28 (golden: $3M sale → SAFE takes $500k cash; $10M sale → converts, $1.0M).
- **Differ:** Carta's waterfall tool treats SAFEs as debt.
- **Default:** Follow the YC instrument.
- **Source needed:** YC (SAFE §1(b), §1(d), §2).

### I-33 Safe Preferred liquidation amount · V1
- **Formula:** Liquidation preference per Safe Preferred share = Safe Price, so the class's total preference equals the purchase amount (1×).
- **Who:** Carta §9.29 (golden: A-1 preference $0.5M).
- **Default:** Adopt.
- **Source needed:** YC (User Guide §B.1–B.2).

### I-34 Unissued pool gets nothing · V1-core
- **Formula:** In any distribution, unissued options receive 0 (identity H-11).
- **Who:** Carta §6.11 and §9.30.
- **Default:** Adopt.
- **Fixes:** H-12.
- **Source needed:** YC (Liquidity Capitalization); Carta.

### I-35 Common-stock valuation input (409A) · Later
- **Formula:** Fair market value per common share and its report date stored as inputs; invalid after 12 months or a material event.
- **Who:** Carta §6.12 and §9.31 (do not compute 409As).
- **Default:** Later (a US requirement).
- **Source needed:** US Treasury Regulations §409A (only for US entities).

### I-36 Anti-dilution · Later
- **Formula:** `ConversionRatio = OIP / ConversionPrice`; broad-based weighted average `CP2 = CP1 × (A + B) / (A + C)`; full ratchet `CP2 = new price`.
- **Who:** Carta §6.13 and §9.32 (weighted-average formula from general knowledge, unverified).
- **Default:** Later (down rounds are out of V1 scope).
- **Source needed:** NVCA model documents.

### I-37 Share-maths precision · V1-core
- **Formula:** Use exact fractions through every circular solve; compute `shares = CC × ownership`; round shares down once, at the end; hold PPS at the stated precision.
- **Who:** Carta §6.2 and §9.33 (flooring CC first gives 1,111,110 instead of 1,111,111).
- **Default:** Adopt; the golden tests T-1 to T-6 (Carta §9) are acceptance tests.
- **Source needed:** YC (rounding shown in its examples).

### I-38 Rounds reach the cash model · V1-core
- **Formula:** A SAFE posts cash and the SAFE line (I-23) on its signing date; a priced round posts cash, share capital and premium (D-37) on its closing date and converts outstanding SAFEs and notes; the pool top-up changes share counts only.
- **Who:** Aud C-6 (cap-table rounds never reached cash); Carta §8 ("connected to the cash model" is the gap); cfo §6.7 (raises considered vs raised kept separate).
- **Default:** Adopt; a "considered" raise lives in a scenario, not Main.
- **Fixes:** C-6.
- **Source needed:** Engine; IAS 32.

### I-39 Round larger than pre-money · V1
- **Formula:** `New ≥ Pre` is allowed with a warning (bridge or distressed rounds).
- **Who:** Aud L-4 (PoC blocked it).
- **Default:** Warn, do not block.
- **Fixes:** L-4.
- **Source needed:** Engine.

### I-40 Vesting and share-based payment · Later
- **Formula:** Vested options by schedule (e.g. 4 years, 1-year cliff, monthly); IFRS 2 expense = grant-date fair value over the vesting period.
- **Who:** Carta §6.11 (vested only in the waterfall); Rev3 §9.1 (IFRS 2 V1.x).
- **Default:** Later.
- **Source needed:** IFRS 2.

### I-41 Returns by shareholder class · Later
- **Formula:** Dividends and exit proceeds per class (sponsors, doctor-investors), with per-class IRR (J-21).
- **Who:** PU §4.6.3 B-26.
- **Default:** Later (promoted if validation shows doctor-shareholders are common).
- **Source needed:** Engine.

---

### J. Project finance and valuation

### J-01 Cost of project and means of finance (sources = uses) · V1-core · [GAP]
- **Formula:** `Uses = land + building and MEP + equipment (landed, D-17) + IT + furniture + pre-operating costs + contingency + IDC + working-capital margin + initial DSRA`; `Sources = equity + term debt + other`. In every construction period `Σ sources = Σ uses` (identity H-16).
- **Who:** None of the competitors (LP §6.6 F14 has a start-up requirements table: start-up expenses + start-up assets). Seg §6.3 and §9.4; Rev3 §3.3 H-16 and §5.3.
- **Default:** Adopt; the table is a report over the ledger, not separate inputs.
- **Source needed:** PF (Bangladesh bank appraisal format; FAST).

### J-02 Use of funds for a raise · V1
- **Formula:** Allocate the raise to categories = planned spend by category over the runway the raise buys (H-28), plus a reserve.
- **Who:** LP §4.6 (lender tables: Funding Sources, Startup Costs); PU §4.6.4 C-8.
- **Default:** Adopt.
- **Source needed:** Engine.

### J-03 Funding order during construction · V1-core
- **Formula:** Equity first: `Equity(t) = min(uses(t), equity remaining)`, `Debt(t) = uses(t) − Equity(t)`. Pro rata: `Debt(t) = D% × uses(t)`.
- **Who:** Rev3 §5.3 (G2: "equity first, then pro-rata"); Seg §9.2 (D:E 60:40); Bodmer (Rev3 T4: up-front or pro-rata equity).
- **Default:** Equity first; pro rata as an option. *Why:* G2's spec and common lender practice; confirm with Bangladeshi lenders.
- **Source needed:** PF (Bodmer funding exercise; lender term sheets).

### J-04 Sponsor equity-call schedule · V1-core · [GAP]
- **Formula:** `Call_s(t) = share_s × Equity(t)` for each sponsor class s, by quarter, from J-03.
- **Who:** None of the competitors. PU §4.6.3 B-25.
- **Default:** Adopt.
- **Source needed:** PF.

### J-05 Interest during construction (IDC) · V1-core · FOUNDER DECISION (FD-06) · [GAP]
- **Formula:** `IDC(t) = Bal_open(t) × i (+ commitment fee on the undrawn facility)` for construction months. Policy A (full IFRS): capitalise IDC into the qualifying asset until that part is substantially ready. Policy B (IFRS for SMEs): expense it. Cash effect is identical (Rev3 M9).
- **Who:** None of the competitors. Seg §5.5 (IDC computed, then capitalised); Rev3 §1 and §5.3 (run both policies); PU §6.1 (toggle; default by framework).
- **Default:** Driven by the reporting framework: full IFRS (likely for a large hospital, a public-interest entity) capitalises; IFRS for SMEs expenses (FD-06).
- **Source needed:** IAS 23 (borrowing costs on qualifying assets); IFRS for SMEs (borrowing costs section, expense).

### J-06 IDC funded by the loan (circular) · V1-core
- **Formula:** `Debt = D% × (Capex + IDC)` while `IDC` depends on the debt balance; solved with A-30.
- **Who:** Bodmer (Rev3 T4: "IDC (circular)"); Aud §6.6.
- **Default:** Adopt.
- **Source needed:** PF (Bodmer).

### J-07 Capitalisation stops per tranche · V1-core
- **Formula:** For a project completed in parts, stop capitalising the borrowing cost of a tranche on its commissioning date; interest after that date is expensed.
- **Who:** Rev3 §5.3; PU §6.1.
- **Default:** Adopt.
- **Source needed:** IAS 23 (cessation of capitalisation; parts completed separately).

### J-08 DSCR, local practice · V1-core · FOUNDER DECISION (FD-07) · [GAP]
- **Formula:** `DSCR_local(FY) = (Net profit after tax + Depreciation + Interest) / (Principal + Interest)` for the fiscal year.
- **Who:** None of the competitors. PU §6.1 ("local practice") and §4.6.3 B-15.
- **Default:** Shown in every pack; which definition is primary is FD-07.
- **Source needed:** PF (Bangladeshi bank credit-appraisal formats; BB credit risk grading guidance).

### J-09 DSCR, cash available for debt service (CFADS) · V1-core · FOUNDER DECISION (FD-07)
- **Formula:** `CFADS = EBITDA − tax paid − Δworking capital − maintenance capex` (DSRA movements excluded); `DSCR = CFADS / (Principal + Interest)` per period.
- **Who:** PH §6.6 H1 (net operating income ÷ total debt service, principal + interest; SBA lenders want ≥ 1.25); 15MP calculator (operating cash flow, EBITDA ÷ annual debt service); LP §6.10 M16 (table exists; formula undocumented); Upm §6.2 U26 (EBIT ÷ principal only: wrong on both sides, AIG §6.7).
- **Differ:** Numerator (NOI, EBITDA, CFADS, EBIT) and denominator (with or without interest).
- **Default:** CFADS ÷ (P + I) as the international definition, alongside J-08 (FD-07). Upm's form is never offered.
- **Source needed:** PF (project-finance DSCR convention; Bodmer).

### J-10 DSCR minimum and average · V1-core
- **Formula:** Over the loan life after grace: `DSCR_min = min_FY DSCR`, `DSCR_avg = average of yearly DSCRs`; flag years below the selected threshold (default 1.20, unverified; FD-07).
- **Who:** Seg §6.3 (yearly, minimum, average) and §9.5 (DSCR < 1.0 error-level flag).
- **Default:** Adopt.
- **Source needed:** PF.

### J-11 Forward DSCR on a proposed loan · V1
- **Formula:** `DSCR_y = NOI_y / debt service of the new loan in year y`.
- **Who:** PH §6.6 H2 ($1M, 10 years, 8%: 1.91 in year 1, below 1.25 in years 2–3).
- **Default:** Adopt.
- **Source needed:** PF.

### J-12 Maximum loan at a target DSCR · V1
- **Formula:** `L_max = Σ_k (NOI_k / DSCR_target) / (1 + i)^k` over the tenor, with interest-only months handled by D-23; equivalently `PV(i, n, −NOI/target)` for level NOI.
- **Who:** 15MP calculator (AIG §6.3: largest loan at the target DSCR; stressed DSCR).
- **Default:** Adopt.
- **Source needed:** PF; XL (PV).

### J-13 DSCR-sculpted repayment · Later
- **Formula:** `Principal(t) = CFADS(t) / DSCR_target − Interest(t)`.
- **Who:** Bodmer (Rev3 T4); Seg §9.2 (repayment profile option).
- **Default:** Later (PU B-18).
- **Source needed:** PF (Bodmer sculpting).

### J-14 Interest coverage ratio · V1-core
- **Formula:** `ICR = EBIT / interest expense`; EBITDA-based variant shown separately.
- **Who:** Upm §6.2 U25 (EBIT / interest); LP §6.10 M5 (BPP PBIT / interest = 10.26).
- **Default:** EBIT-based.
- **Source needed:** Standard ratio definitions.

### J-15 LLCR · Later
- **Formula:** `LLCR(t) = NPV of CFADS from t to loan maturity, at the loan rate / debt outstanding at t`.
- **Who:** Aud §7.2; PU §4.6.4 C-5 (V1.x).
- **Default:** Later.
- **Source needed:** PF.

### J-16 Debt service reserve account (DSRA) · V1
- **Formula:** `Target(t) = debt service due in the next N months` (N set in quarters); funded from cash after debt service; `DSRA_close = open + funding − release`; released at final maturity.
- **Who:** Seg §6.3 and §9.2 (DSRA of 1–2 quarters indicative; default 0); PU §4.6.3 B-14; Bodmer (Rev3 T4).
- **Default:** N = 0 unless set; a detector suggests a DSRA when DSCR is weak.
- **Source needed:** PF.

### J-17 Debt-to-equity and cap check · V1-core
- **Formula:** `D/E = total borrowings / total equity`; project gearing `Debt / (Debt + Equity)` vs the cap (default 60:40).
- **Who:** PU §4.6.3 B-15; Seg §6.1 (D:E rule for foreign-owned firms 60:40).
- **Default:** Adopt.
- **Source needed:** BB (debt-equity rules); PF.

### J-18 Security coverage · V1
- **Formula:** `SecurityCover = collateral value / loan outstanding`.
- **Who:** PU §4.6.3 B-15.
- **Default:** Adopt.
- **Source needed:** PF (bank security requirements).

### J-19 Liquidity ratios · V1
- **Formula:** `Current = CA / CL`; `Quick = (CA − inventory) / CL`; `Cash ratio = cash / CL`.
- **Who:** LP §6.10 M1–M3 and §9.40 (BPP 6.08, 4.96, 4.55); Upm §6.2 U24.
- **Default:** Adopt.
- **Source needed:** Standard ratio definitions.

### J-20 Leverage ratios · V1
- **Formula:** `Debt / EBITDA` (borrowings, not total liabilities); `Net debt = borrowings − cash`; `Debt / net worth`.
- **Who:** Upm §6.2 U28 (uses total liabilities; corrected in AIG §9.29); LP §6.10 M9.
- **Default:** Borrowings only.
- **Source needed:** Standard ratio definitions.

### J-21 Return ratios · V1
- **Formula:** `ROE = net profit / average equity`; `ROA = net profit / average total assets`; `ROCE = EBIT / (total assets − current liabilities)`.
- **Who:** LP §6.10 M8 (BPP ROE on net worth); Upm §6.2 U28 (ROE on average equity; ROCE); Rev3 §4.7 (Square Hospitals ROE 19.5% on average equity).
- **Default:** Averages of opening and closing balances.
- **Source needed:** Standard ratio definitions.

### J-22 Cash-flow margin and cash conversion · V1
- **Formula:** `CashFlowMargin = CFO / revenue`; `CashConversion = CFO / net income` (labelled as such).
- **Who:** Upm §6.2 U27 (calls CFO / net income "cash flow margin": wrong name, AIG §6.2); AIG §9.28.
- **Default:** Both, correctly named.
- **Source needed:** Standard ratio definitions.

### J-23 Efficiency ratios · V1
- **Formula:** `Asset turnover = revenue / average total assets`; inventory turnover and AR turnover from F-09.
- **Who:** LP §6.10 M6–M7, M9.
- **Default:** Adopt.
- **Source needed:** Standard ratio definitions.

### J-24 Project cash flows (unlevered, FCFF) · V1-core
- **Formula:** `FCFF(t) = EBITDA − tax on EBIT (unlevered) − Δworking capital − capex (excluding IDC)`; terminal value per J-29.
- **Who:** Seg §9.3 (project IRR on FCFF); Cau §6.12 (IRR functions; no project definition).
- **Default:** Adopt.
- **Source needed:** Standard corporate finance (FCFF definition).

### J-25 Equity cash flows (FCFE) · V1-core
- **Formula:** `FCFE(t) = −equity calls + dividends and other distributions to shareholders`, plus equity terminal value (or residual equity value) in the last period.
- **Who:** Seg §9.3 (equity IRR on FCFE).
- **Default:** Distributions-based. *Why:* that is what a sponsor actually receives.
- **Source needed:** Standard corporate finance; PF.

### J-26 XIRR and XNPV · V1-core
- **Formula:** Solve `Σ_i CF_i / (1 + r)^((d_i − d_1)/365) = 0`; Newton's method with bisection fallback, tolerance 1e-8; report "no IRR" when cash flows do not change sign and list all roots when they change sign more than once. `XNPV = Σ_i CF_i / (1 + r)^((d_i − d_1)/365)`. Dated flows use the last day of each month.
- **Who:** Cau §6.5 (`finance.xirr(values, timesteps, steps_per_year)`); Rev3 §4.1 (Microsoft example: 0.373362535).
- **Default:** Adopt; mid-period convention as an explicit option (Rev3 §3.5).
- **Source needed:** XL (XIRR, XNPV).

### J-27 Periodic IRR and NPV · V1
- **Formula:** Periodic IRR solves `Σ_t CF_t / (1 + r)^t = 0`; annualise a monthly IRR as `(1 + r_m)^12 − 1`. `NPV = Σ_{t=0..N} CF_t / (1 + r)^t`, with the first flow undiscounted. (Excel's NPV discounts the first value; Finioo's export must add it outside.)
- **Who:** Cau §6.5 (`finance.NPV(rate, initial investment, cash flows)`; rate passed in percent; `finance.IRR`).
- **Default:** Adopt, warning on Excel's NPV convention.
- **Source needed:** XL (NPV, IRR).

### J-28 Discount rate · V1
- **Formula:** User-set hurdle rate, or `WACC = E/(D + E) × Ke + D/(D + E) × Kd × (1 − tax rate)`. Startup or project risk is applied to value (J-31), never by multiplying the rate by a survival probability.
- **Who:** Cau §6.5 (`finance.WACC`); PAI §6.1 P6 (rate × survival: backwards, anti-example) and P8.
- **Default:** Hurdle rate input; WACC helper.
- **Source needed:** Standard corporate finance (CFA curriculum).

### J-29 Terminal value · V1-core · FOUNDER DECISION (FD-16)
- **Formula:** Gordon growth `TV_N = CF_N × (1 + g) / (r − g)`, requiring `r > g`; exit multiple `TV_N = EBITDA_N × multiple`. Every IRR and NPV is shown with and without TV.
- **Who:** PAI §6.1 P5 and AIG §9.35 (Gordon; long-term growth 1–5%); PH §6.6 H12 (DCF at 10% and 4% growth; its worked arithmetic is wrong); Seg §9.7 (exit at 8× EBITDA; IRR 14.5% with TV vs 4.4% without).
- **Differ:** Gordon vs exit multiple.
- **Default:** Hospital packs: exit multiple (a sourced input); SaaS valuation helper: Gordon or revenue multiples (FD-16). Always with and without.
- **Source needed:** Standard corporate finance (Gordon growth model); PF.

### J-30 MOIC · V1-core
- **Formula:** `MOIC = (total distributions + equity terminal value) / total equity invested`.
- **Who:** Seg §2 and §9.3; PU §4.6.4 C-4.
- **Default:** Adopt, with and without TV.
- **Source needed:** Standard private-equity definition.

### J-31 Survival or risk haircut on value · V1
- **Formula:** `Risk-adjusted value = Value × probability of success` (or a higher discount rate); never `rate × probability`.
- **Who:** PAI §6.1 P6 (anti-example) and P8 ($4,959k → $2,479k after a 50% haircut); AIG §9.36.
- **Default:** Adopt for the valuation helper.
- **Source needed:** Venture-capital method literature.

### J-32 Payback period · V1-core
- **Formula:** First period where cumulative cash flow ≥ 0; within that period `fraction = −Cum(t − 1) / CF(t)`, so `Payback = (t − 1) + fraction`.
- **Who:** Seg §6.3 and §9.3.
- **Default:** Adopt.
- **Source needed:** Standard corporate finance.

### J-33 Discounted payback · V1-core
- **Formula:** As J-32 on discounted cash flows `CF_t / (1 + r)^t`.
- **Who:** Seg §6.3.
- **Default:** Adopt.
- **Source needed:** Standard corporate finance.

### J-34 Break-even (accounting, contribution margin) · V1-core
- **Formula:** `Break-even units = Fixed costs / (Price − Variable cost per unit)`; `Break-even revenue = Fixed costs / contribution margin %`; interest counted as a fixed cost.
- **Who:** LP §6.10 M15 and §9.39 ($1,000 / ($25 − $10) = 67 units); Upm §6.2 U23 ($1000 / ($50 − $10) = 25); PH §6.6 H3–H4 (overhead / gross profit per unit; "including interest").
- **Default:** Adopt; units round up.
- **Source needed:** Standard management accounting.

### J-35 Cash break-even · V1
- **Formula:** First month where cumulative cash inflows from operations ≥ cumulative cash outflows for operations plus debt service (principal + interest).
- **Who:** Brx §6.10 and §9.43 (cash-based; counts loan capital as an operating cost).
- **Differ:** Brx mixes debt principal into "operating costs" and gives no accounting break-even.
- **Default:** Shown next to J-34 with clear labels.
- **Source needed:** Standard management accounting.

### J-36 Valuation helper (VC method and comparables) · V1 · [GAP]
- **Formula:** VC method: `Post-money = Exit value / (1 + target IRR)^years` (or `/ target multiple`), adjusted for expected dilution; `Pre = Post − raise`. Comparables: `Value = metric × sourced multiple range`. DCF from J-24 and J-29.
- **Who:** None documented in the teardowns (PAI lists DCF and multiples as "TBA"). PU §4.6.4 C-9.
- **Default:** Adopt, every multiple cited.
- **Source needed:** Venture-capital method literature; comparables data with dates.

### J-37 CAGR · V1
- **Formula:** `CAGR = (End / Begin)^(1 / years) − 1`.
- **Who:** Cau §6.5 (`finance.CAGR`).
- **Default:** Adopt.
- **Source needed:** Standard.

### J-38 Working-capital reserve in the funding ask · V1
- **Formula:** `Reserve = N × average monthly operating cash costs` (default N = 6 for hospitals; FD-17).
- **Who:** PH §6.6 H7 (6 months of operating costs); Seg §5.5 (working-capital margin in cost of project).
- **Default:** Adopt.
- **Source needed:** PF (lender practice).

---

### K. Healthcare operations

No competitor ships hospital drivers (cfo §7, LP §7, Cau §7.4, Brx §7, AIG §7.2). Every entry in this domain is a **[GAP]** unless a competitor reference is given, and must be confirmed against hospital-statistics definitions and the Seg benchmarks.

### K-01 Operational beds by category and tranche · V1-core · [GAP]
- **Formula:** `OpBeds_c(t) = Σ_tranches beds_{c,tr} × open_share_tr(t)`, where `open_share = 0` before commissioning, the day-prorated share in the commissioning month (A-04), then 1. Categories: ward, cabin, ICU/HDU, NICU, day-care and others.
- **Who:** None. Seg §5.1 (licensed vs built vs operational beds) and §9.3; Rev3 §5.3 (150 beds at month 25, +100 at month 49).
- **Default:** Adopt.
- **Source needed:** HOSP (bed definitions: licensed, available, operational).

### K-02 Occupied bed-days · V1-core
- **Formula:** `OBD_c(t) = OpBeds_c(t) × D(t) × Occupancy_c(t)`.
- **Who:** Seg §5.2; Cau §7.4 (illustrative: `Beds × Occupancy % × daysinmonth × Tariff`); IB (occupancy model); PH §6.6 H10 and AIG §9.30 (capacity × utilisation).
- **Default:** Adopt.
- **Source needed:** HOSP (inpatient days; bed occupancy rate).

### K-03 Occupancy ramp per tranche and blended occupancy · V1-core · [GAP]
- **Formula:** `Occ_tr(t) = ramp_tr(months since that tranche opened)` (B-40 or a yearly step table); blended `Occ(t) = Σ OBD / Σ (OpBeds × D(t))`, computed, never typed. Each new tranche starts its own ramp, so blended occupancy dips when beds are added.
- **Who:** None (PH §6.6 H10: monthly capacity growth "until you reach near capacity"). Seg §4.3 (ramp evidence; default curves 35/55/65/72/75%, conservative 20–30% in year 1) and §9.3.
- **Default:** Seg's base curve with the bank case as a scenario (L-06).
- **Source needed:** HOSP; Seg evidence (CRISIL, listed operators).

### K-04 Occupancy cap and guardrails · V1-core · [GAP]
- **Formula:** Occupancy ≤ 100% is a hard limit. Soft guardrails: steady state > 85% warns, > 95% strong warning; greenfield year 1 > 55% warns.
- **Who:** Seg §9.5; PU §6.3.
- **Default:** Adopt; guardrails never block.
- **Source needed:** Seg benchmarks (listed comparables 60–75%).

### K-05 Admissions from length of stay · V1-core · [GAP]
- **Formula:** `Admissions_c(t) = OBD_c(t) / ALOS_c` (by category or blended).
- **Who:** None. Seg §5.2.
- **Default:** Adopt.
- **Source needed:** HOSP (ALOS definition).

### K-06 ALOS from actuals · V1 · [GAP]
- **Formula:** `ALOS = inpatient days / discharges` for the period.
- **Who:** None. Seg §4.1 (Narayana 4.3 days).
- **Default:** Adopt.
- **Source needed:** HOSP.

### K-07 Bed turnover · V1 · [GAP]
- **Formula:** `Bed turnover rate = discharges / average operational beds`; `Turnover interval = (available bed-days − OBD) / discharges`.
- **Who:** None.
- **Default:** KPI only.
- **Source needed:** HOSP (WHO hospital statistics; Pabón Lasso indicators).

### K-08 ARPOB (all-in) · V1-core · [GAP]
- **Formula:** `ARPOB = total hospital revenue (inpatient + outpatient) / OBD`; top-down revenue option `Revenue = ARPOB × OBD`. The definition is stored with every benchmark value.
- **Who:** None of the competitors. Seg §4.1 ("ARPOB = total hospital revenue (IP + OP) ÷ occupied bed-days. It is not room tariff").
- **Default:** All-in definition.
- **Source needed:** HOSP (Indian listed-hospital investor reporting definition).

### K-09 ARPOB reconciliation · V1 · [GAP]
- **Formula:** When revenue is built bottom-up, flag if `|ARPOB_benchmark × OBD − Σ departmental revenue| / Σ departmental revenue > 5%`.
- **Who:** None. Seg §5.2 (top-down cross-check within ±5%).
- **Default:** Soft guardrail.
- **Source needed:** Seg.

### K-10 Inpatient revenue, bottom-up · V1-core · [GAP]
- **Formula:** `IP revenue = Σ_c tariff_c × OBD_c + Σ_packages price × cases + professional fees + IP pharmacy and consumables per OBD × OBD`.
- **Who:** None (Brx §7: inpatient as a flat £500/night × 10 beds). Seg §5.3.
- **Default:** Adopt; package cases are a share of admissions.
- **Source needed:** HOSP.

### K-11 Outpatient visits · V1-core · [GAP]
- **Formula:** Capacity: `Visits(t) = rooms × sessions/day × patients/session × OPD days(t) × utilisation(t)` (310 OPD days a year by default); or demand: `catchment × visit rate × market share`; delivered = min (B-44).
- **Who:** None (PH §6.6 H8: visits from "capacity and marketing efforts"; LP §7 Element Health: 8 → 48 visits/day). Seg §5.1–5.2.
- **Default:** Capacity form, ramped.
- **Source needed:** HOSP.

### K-12 Outpatient-to-inpatient conversion · V1 · [GAP]
- **Formula:** `Admissions from OPD = Visits × conversion%` (default 3%, unverified), used as a cross-check against K-05.
- **Who:** None. Seg §5.2 and §9.2.
- **Default:** Cross-check only.
- **Source needed:** HOSP.

### K-13 Operating-theatre capacity · V1 · [GAP]
- **Formula:** `Cases capacity = OTs × hours/day × days × utilisation / (average case minutes + turnaround minutes) × 60`.
- **Who:** None. Seg §5.1.
- **Default:** Adopt; surgeries above capacity raise a hard error.
- **Source needed:** HOSP.

### K-14 Surgeries · V1 · [GAP]
- **Formula:** `Surgeries = Admissions × surgical share + day-care cases`.
- **Who:** None. Seg §5.2.
- **Default:** Adopt.
- **Source needed:** HOSP.

### K-15 Diagnostic volumes with machine caps · V1-core · [GAP]
- **Formula:** `Tests_m(t) = Visits × tests/visit_m + Admissions × tests/admission_m + walk-in_m`; capped by `machines × tests/day × days × utilisation`; utilisation above 100% is a hard error.
- **Who:** None. Seg §5.2 and §9.3.
- **Default:** Adopt.
- **Source needed:** HOSP.

### K-16 Diagnostic revenue and reagent cost · V1 · [GAP]
- **Formula:** `Revenue = Σ_tests volume × price`; `Reagents = Σ volume × cost per test` (or % of lab revenue), currency-tagged when imported.
- **Who:** None. Seg §8.1.
- **Default:** Adopt.
- **Source needed:** HOSP.

### K-17 Pharmacy revenue and margin · V1 · [GAP]
- **Formula:** IP pharmacy `= drugs per OBD × OBD`; OP pharmacy `= Visits × attach rate × basket` (or footfall × conversion × basket); `Gross margin = MRP − procurement cost` (trade commission %).
- **Who:** None. Seg §5.2 and §8.3.
- **Default:** Adopt; inventory via F-10 to F-13.
- **Source needed:** HOSP; DGDA (MRP rules).

### K-18 Emergency visits · V1 · [GAP]
- **Formula:** `Admissions from emergency = ER visits × admission conversion%`.
- **Who:** None. Seg §5.1.
- **Default:** Adopt.
- **Source needed:** HOSP.

### K-19 Payer mix, realisation and collections · V1-core
- **Formula:** For payer p: `Gross_p = Gross × share_p`; `Net_p = Gross_p × (1 − discount_p)`; `BadDebt_p = Net_p × loss_p` (F-05); cash per the payer's collection days (F-08). `Σ share_p = 1`.
- **Who:** PH §6.6 H8 and AIG §9.31 (fees × "% successfully collected"); LP §7 (Element Health: four payer streams with net revenue per visit); PAI §7.2 (narrative: "billed charges are not collected revenue").
- **Differ:** PH collapses discount, denial and bad debt into one "% collected".
- **Default:** Separate discount, bad debt and days by payer (Bangladesh default mostly self-pay: Seg §9.2, unverified split).
- **Source needed:** HOSP; IFRS 15 (price concessions as variable consideration).

### K-20 Doctor engagement models · V1-core · [GAP]
- **Formula:** Per specialty: salaried `= headcount × salary`; fee-for-service `= share% × professional fees billed`; retainer + incentive `= retainer + incentive% × fees above a threshold`; minimum guarantee `= max(MG, share% × fees)`.
- **Who:** None. Seg §1 item 8, §5.4 and §9.3 (Medanta salaried vs Fortis/GPT fee-for-service).
- **Default:** Adopt; revenue treatment of the fee per B-41 (FD-09).
- **Fixes:** C-4 (double count); C-5 (doctor supply ignored demand).
- **Source needed:** HOSP; IFRS 15 (principal vs agent).

### K-21 Nurse staffing by ratio · V1-core · [GAP]
- **Formula:** `Nurses_unit = ceil(average occupied beds_unit / patients per nurse per shift_unit) × shifts × (1 + leave reserve)`, with a minimum per open unit.
- **Who:** None (cfo §6.5 capacity pattern is the generic form, C-31). Seg §5.4 (SIU ward 1:3 = 1:9 per shift, ICU 1:1 = 1:3 per shift, +30% leave reserve; BD national standard 1:4; all secondary).
- **Default:** Adopt; ratios labelled with their source and status.
- **Source needed:** HOSP (Bangladesh nursing council or DGHS norms; Indian Nursing Council norms).

### K-22 Other staff by ratio · V1 · [GAP]
- **Formula:** Technicians per modality, OT staff per OT, pharmacists per pharmacy, non-clinical staff per bed, each `ceil(driver / ratio)`.
- **Who:** None. Seg §5.4.
- **Default:** Adopt.
- **Source needed:** HOSP.

### K-23 Variable costs per bed-day or per test · V1-core
- **Formula:** `Consumables = % of revenue` or `cost per OBD × OBD`; `Lab reagents = cost per test × tests`.
- **Who:** Seg §4.2 and §5.4 (consumables 19–23% of revenue at listed comparables); LP §7 (Element Health: supplies 8%, lab 4.5%).
- **Default:** Adopt.
- **Source needed:** HOSP; Seg benchmarks.

### K-24 Equipment maintenance after warranty · V1 · [GAP]
- **Formula:** `AMC(t) = rate × equipment cost / 12 × 1[t > warranty end]`.
- **Who:** None. Seg §5.4 (5–8% of equipment cost per year after warranty; unverified).
- **Default:** Adopt.
- **Source needed:** HOSP (vendor AMC/CMC practice).

### K-25 Hospital KPI set · V1
- **Formula:** Revenue per operational bed, EBITDA per bed, cost per OBD, staff per bed, nurses per occupied bed, OT utilisation, tests per day, payer mix %, AR days.
- **Who:** Seg §9.4; Brx §6.10 (template "Patient Revenue per Consultation", no formula).
- **Default:** Adopt, each from its component formulas.
- **Source needed:** HOSP.

### K-26 Break-even occupancy (EBITDA) · V1-core · [GAP]
- **Formula:** Goal seek (L-11) for `Occ*` with `EBITDA(Occ*) = 0` in a given year; when costs are linear, `Occ* = Fixed costs / (OpBeds × days × (ARPOB − variable cost per OBD))`.
- **Who:** None. Seg §6.3 and §9.3 (illustrative ~40% at year-5 prices).
- **Default:** Adopt.
- **Source needed:** Standard management accounting; Seg.

### K-27 Cash break-even occupancy (with debt service) · V1-core · [GAP]
- **Formula:** Goal seek for `Occ*` with `CFADS(Occ*) = Principal + Interest` in a given year (DSCR = 1).
- **Who:** None. Seg §9.3 (illustrative ~67%).
- **Default:** Adopt.
- **Source needed:** PF.

### K-28 Capex-per-bed cross-check · V1 · [GAP]
- **Formula:** `Capex per bed = total project capex / licensed beds`; soft warning outside ৳0.8–3.0 crore.
- **Who:** Seg §5.5 (Labaid ≈ ৳1.66 cr/bed) and §9.5.
- **Default:** Guardrail.
- **Source needed:** Seg benchmarks.

### K-29 Implied market share · V1 · [GAP]
- **Formula:** `Share = admissions / (catchment population × hospitalisation rate)`; flag above ~15–20% for a new entrant (unverified rule of thumb).
- **Who:** None. Seg §5.2.
- **Default:** Guardrail.
- **Source needed:** HOSP (national hospitalisation rates).

### K-30 Free or charity beds · V1 · [GAP]
- **Formula:** `Paid OBD = OBD × (1 − free bed share)`; free beds carry cost but no revenue.
- **Who:** Seg §9.2.
- **Default:** Adopt.
- **Source needed:** DGHS licence conditions (if any).

### K-31 Feeder clinic contribution · Later · [GAP]
- **Formula:** A feeder unit's value shows as visits and admissions referred to the hub (`referrals × conversion`), not in its own P&L.
- **Who:** Seg §8.2.
- **Default:** Later.
- **Source needed:** HOSP.

### K-32 Other healthcare modules (dialysis, IVF, reagent rental) · Later · [GAP]
- **Formula:** Dialysis `= stations × shifts × sessions/week`; reagent rental: committed reagent spend replaces machine capex.
- **Who:** Seg §8.1 and §8.4.
- **Default:** Later.
- **Source needed:** HOSP.

---

### L. Scenarios, sensitivity, goal seek, plan vs actual

### L-01 Scenario as overrides on the base · V1-core
- **Formula:** `value_S(cell) = override_S(cell)` if one exists, else the base (Main) value. Setting a value equal to the inherited one stores nothing. Actuals and connected data are shared by all scenarios. All scenarios use the same horizon and engine.
- **Who:** cfo §5.3 and §9.43; Cau §4 step 7 (pink cells, "Reset override"); LP §4.8 (full copies; all share one start date); Brx §4.7 (copies and toggles; no scenario object).
- **Differ:** LP and Brx copy whole plans, which drift apart.
- **Default:** Overrides (cfo/Cau).
- **Fixes:** M-8 (horizons of 36 vs 60 months); M-12.
- **Source needed:** Engine.

### L-02 Frozen snapshots · V1-core
- **Formula:** A snapshot pins a scenario at a moment (e.g. "Bank submission v3", the approved budget); later edits and syncs do not reach it; it carries the determinism hash.
- **Who:** cfo §5.3 (Snapshot); Cau §4 step 6 (Named Versions, read-only); Brx §4.8 (version history; restore adds a version).
- **Default:** Adopt.
- **Source needed:** Engine.

### L-03 Merging a scenario · V1
- **Formula:** Merge applies every override to Main; if Main changed the same cell after the scenario branched, report a conflict instead of overwriting.
- **Who:** cfo §5.3 (merge, undoable); Runway (cfo §5.3: last writer wins).
- **Default:** Conflict detection.
- **Source needed:** Engine.

### L-04 Scenario comparison · V1-core
- **Formula:** `Variance = Compared − Viewed`; `Variance% = Variance / |Viewed|` (null if 0); colour by the line's "higher is better" flag.
- **Who:** cfo §6.8 and §9.42 (divides by the viewed value).
- **Differ:** cfo divides by the signed value here but by the absolute budget in BvA.
- **Default:** Absolute value in both. *Why:* keeps the sign right for negative bases.
- **Source needed:** Engine.

### L-05 Stress multipliers · V1
- **Formula:** Revenue × (1 ± a), costs × (1 ± b), applied as scenario overrides; report profit, cash low point (H-26) and minimum DSCR (J-10).
- **Who:** PAI §4.1 and AIG §9.37 (revenue ±15%, costs ±20%); Aud §0 (PoC stress multipliers rated reasonable).
- **Default:** Adopt.
- **Source needed:** Engine.

### L-06 Default downside cases · V1-core
- **Formula:** Hospital "bank case": +300 bps on floating rates, the conservative ramp (K-03), a construction delay (months added to D-14 and J-05). SaaS downside: lower conversion and higher churn presets.
- **Who:** PU §6.6; Seg §6.3 (sensitivity list: occupancy, ARPOB, capex overrun, 6–12 month delay, +200 bp, FX).
- **Default:** Created automatically with every hospital model.
- **Source needed:** PF (lender sensitivity practice).

### L-07 Scenario timing shift · V1
- **Formula:** Shift a scenario's start by k months either keeping the sequence of events ("move timeline, keep order") or keeping calendar dates ("move period, keep dates").
- **Who:** VK (AIG §4.4 and §9.38).
- **Default:** Adopt; used for construction-delay cases.
- **Source needed:** Engine.

### L-08 Toggle items on or off · V1
- **Formula:** A switched-off item posts nothing; switching a group switches its children.
- **Who:** Brx §4.7 (toggles grey the item and stop it "sending any numbers").
- **Default:** Adopt as a scenario override.
- **Source needed:** Engine.

### L-09 Tornado sensitivity · V1-core
- **Formula:** For each driver d: `ΔOutput_d± = Output(d × (1 ± x)) − Output(base)`, all else fixed; rank by `max(|Δ+|, |Δ−|)`. A driver with no path to the output is reported as "no effect" and removed.
- **Who:** Seg §9.3 (tornado on occupancy, ARPOB, ALOS, salary inflation, capex overrun, delay, rate, FX); PU §4.6.4 C-13; Aud M-9 (a sensitivity variable had zero effect).
- **Default:** Adopt, with the dependency check.
- **Fixes:** M-9.
- **Source needed:** Engine.

### L-10 Two-way data table · V1
- **Formula:** `Output(a_i, b_j)` over a grid of two drivers (e.g. occupancy × ARPOB → minimum DSCR).
- **Who:** Seg §9.3; PU C-13.
- **Default:** Adopt.
- **Source needed:** XL (data tables) for parity.

### L-11 Goal seek · V1-core
- **Formula:** Find input x such that `Output(x) = target` (or is maximised or minimised) inside a bracket, by bisection (Brent optional); for a time-series input, apply the change uniformly or to one period, as chosen; report "no solution in range" when the bracket does not contain one.
- **Who:** Cau §6.14 (beta: constants only; result shown for you to hard-code); PU §4.6.2 A-18 (raise needed, occupancy for DSCR 1.3, growth for default alive).
- **Default:** Adopt; the result is proposed as a scenario, not written into Main.
- **Source needed:** XL (Goal Seek) for parity.

### L-12 Preview sliders · V1
- **Formula:** At default positions a preview must reproduce the baseline exactly; sliders never write to the model; ratio method `sim_i = base_i × g^i`, `g = Π(1 + x_live) / Π(1 + x_default)`, or a full re-run.
- **Who:** cfo §6.11 and §9.48; Cau §4 step 4 (viewers' changes are not saved).
- **Default:** Full re-run (the engine is fast enough); invariant tested.
- **Source needed:** Engine.

### L-13 Monte Carlo · Later
- **Formula:** Inputs as distributions (`a to b` = symmetric triangle; uniform; normal from an interval); run N samples; report the mean and an interval.
- **Who:** Cau §6.7 and §9.47 (discontinued after August 2026).
- **Default:** Later; deterministic sensitivity first.
- **Source needed:** Statistics texts.

### L-14 Tagged plan adjustments · Later
- **Formula:** `Cell = base + Σ tagged adjustments`; a `+Δ` stretched over n months adds `Δ/n` each month; an `=v` repeats v.
- **Who:** cfo §5.2 and §9.47 (Runway Plans; not in cfo.ai).
- **Default:** Later.
- **Source needed:** Engine.

### L-15 Budget vs actual variance · V1-core
- **Formula:** `Variance = Actual − Budget`; `Variance% = Variance / |Budget|` (null if Budget = 0); favourable when the sign matches the line's "higher is better" flag.
- **Who:** cfo §6.8 and §9.41; Brx §6.10 and §9.40 (`(Actual − Forecast) / Forecast × 100`, colour by favourability); LP §6.10 M14 (undocumented); Upm and PH (AIG §9.40).
- **Differ:** Brx divides by the signed forecast.
- **Default:** cfo's absolute-value form.
- **Source needed:** Engine (FP&A practice).

### L-16 Price, volume and mix variance · V1 · [GAP]
- **Formula:** `Volume effect = (V_a − V_b) × P_b`; `Price effect = (P_a − P_b) × V_a`; mix effect across lines `= Σ (share_a − share_b) × V_a,total × (P_b − P̄_b)`; the effects sum to the total variance.
- **Who:** None. Seg §9.4 (MIS: variance drivers by volume, price, mix, cost).
- **Default:** Adopt.
- **Source needed:** Standard management accounting (variance analysis).

### L-17 Comparing a month in progress · V1
- **Formula:** Compare actual-to-date with `Budget × elapsed days / total days`; "on pace for" `= Actual-to-date × total days / elapsed days`.
- **Who:** LP §6.10 M12–M13 and §9.45.
- **Default:** Adopt.
- **Source needed:** Engine.

### L-18 Reforecast after a close · V1-core
- **Formula:** Remaining months recompute from the latest actual balances (A-25) using the same forecast formulas; rates can be re-seeded (A-26) only by an explicit choice; the plan snapshot is untouched.
- **Who:** Brx §4.6 and §9.41 (Actuals-to-Date: cumulative lines roll from the last actual month; tax re-forecast); LP §4.7 (rolling forecast is manual); Upm (AIG §9.40).
- **Default:** Adopt.
- **Source needed:** Engine.

### L-19 Rolling the plan start forward · Later
- **Formula:** "Move" shifts everything; "Roll" trims past months, extends the end, and turns components that started earlier into opening balances.
- **Who:** Brx §4.6 and §9.44.
- **Default:** Later (PU C-19).
- **Source needed:** Engine.

### L-20 Mapping imported actuals · V1
- **Formula:** Each imported account or column maps to one model line; unmapped items stay visible ("excluded" is an explicit choice); summary actuals cover revenue, cost categories, cash, customers and MRR (hospital: capex spent, drawdowns, equity received, occupancy).
- **Who:** LP §4.7 (map; unmapped shown in red); Upm §4.2 (exclude or add stream); cfo §6.1 (mapping with catch-all); PU D-1.
- **Default:** Adopt.
- **Source needed:** Engine.

### L-21 Trend comparisons on the dashboard · V1
- **Formula:** Each KPI against plan, the previous period and the same period last year, using A-14 roll-ups.
- **Who:** LP §6.10 M12.
- **Default:** Adopt.
- **Source needed:** Engine.

### L-22 Pricing test · V1 · [GAP]
- **Formula:** `Volume_new = Volume × (1 + elasticity × ΔPrice%)` (or an explicit volume lift input), `Revenue_new = Price × (1 + ΔPrice%) × Volume_new`, run as a scenario; margin recomputed.
- **Who:** cfo §6.4 (blog example: 5% discount, 12% volume lift → revenue +6.4%; 0.95 × 1.12 = 1.064; no formula). PU §4.6.4 C-11.
- **Default:** Adopt with the elasticity as a cited assumption.
- **Source needed:** Standard economics (price elasticity of demand).

---

### M. Display and number formatting

### M-01 Lakh and crore for BDT · V1-core · [GAP]
- **Formula:** Indian grouping: the last three digits, then groups of two (`1,23,45,678`). Units: lakh = 100,000; crore = 10,000,000. Compact form: `৳1.23 Cr`, `৳45.6 L`.
- **Who:** Cau §4 step 3 (magnitude units include lakh and crore; display only); LP §3 (users complain of "no Crore or Lakh").
- **Default:** BDT models use lakh/crore by default.
- **Fixes:** L-3 (M/K in some views, lakh/crore in others).
- **Source needed:** CLDR (en-IN / bn-BD number patterns).

### M-02 International grouping · V1-core
- **Formula:** Groups of three (`12,345,678`); compact `K`, `M`, `B`.
- **Who:** Brx §4.5 (scale to thousands or millions).
- **Default:** For non-BDT currencies.
- **Source needed:** CLDR.

### M-03 One compact style per view · V1-core
- **Formula:** A view uses one grouping and one compact unit system for its currency; mixing M/K with lakh/crore in the same view is not allowed.
- **Who:** Aud L-3.
- **Default:** Adopt.
- **Fixes:** L-3.
- **Source needed:** Engine.

### M-04 Bangla digits · V1
- **Formula:** Optional rendering of 0–9 as ০–৯; never stored.
- **Who:** PU R11 (Bangla digits on output).
- **Default:** Off by default.
- **Source needed:** CLDR (Bengali digits).

### M-05 Parsing lakh, crore and Bangla numbers · V1-core · [GAP]
- **Formula:** Normalise "1.5 cr", "১৫০ লাখ", "দেড় কোটি", "15,000,000" and similar to one number (15,000,000.00 BDT); fractions such as দেড় = 1.5 and আড়াই = 2.5.
- **Who:** None. Rev3 §4.1 (parser vector); PU F-8.
- **Default:** Deterministic parser, no AI involved.
- **Source needed:** CLDR; Bangla number words (dictionary).

### M-06 Negative numbers · V1 · [GAP]
- **Formula:** Statements show negatives in brackets `(1,23,456)`; inputs, charts and KPIs use a minus sign.
- **Who:** None documented.
- **Default:** As written.
- **Source needed:** Accounting presentation practice (IFRS illustrative statements).

### M-07 Display rounding · V1-core
- **Formula:** Values are rounded only when shown; totals are computed from unrounded posted amounts, so displayed rows may not add to the displayed total by a rounding unit; packs carry the note "totals may not add due to rounding".
- **Who:** Aud M-14; Brx §4.5 (decimals setting).
- **Default:** As written; no "rounding difference" line.
- **Fixes:** M-14.
- **Source needed:** Accounting presentation practice.

### M-08 Period and date labels · V1-core
- **Formula:** Fiscal years "FY2026-27"; quarters "Q1 FY27" (July–September for a July start); dates DD/MM/YYYY for BDT models.
- **Who:** PU §6.1 (local conventions).
- **Default:** Adopt.
- **Fixes:** L-5 ("Q1" and "Year 1" relative labels).
- **Source needed:** CLDR (en-BD date patterns).

### M-09 Stocks and flows in period columns · V1-core
- **Formula:** A quarter or year column shows flows as sums and stocks as the period-end value (A-14), and labels stocks "as at".
- **Who:** cfo §6.8; Cau §6.3.
- **Default:** Adopt.
- **Source needed:** FMC.

### M-10 Percentages, multiples and "n/a" · V1
- **Formula:** Rates as % with one decimal; multiples with "×" (e.g. DSCR 1.24×); undefined values as "n/a", never 0.
- **Who:** cfo §6.7 (margins only when the denominator exists).
- **Default:** Adopt.
- **Source needed:** Engine.

### M-11 Currency symbol and code · V1-core
- **Formula:** Every money figure carries its currency; the presentation currency is applied at render (G-23) and labelled.
- **Who:** LP §5 (symbol only, no conversion); PU §6.2.3.
- **Default:** Adopt.
- **Fixes:** C-8.
- **Source needed:** ISO 4217.

### M-12 Scale selector · V1
- **Formula:** Units, thousands, lakh, crore, millions; the scale is shown in the header of every table.
- **Who:** Brx §4.5 (scale to thousands or millions); Cau §4 step 3 (magnitudes).
- **Default:** Adopt.
- **Source needed:** Engine.

### M-13 Units in messages · V1-core
- **Formula:** Validation and AI messages use the same unit and scale as the number tested (a ৳50,00,000 test is described as "৳50 lakh").
- **Who:** Aud L-1 ("less than ৳5 Lakh" when the test was ৳50 lakh).
- **Default:** Adopt.
- **Fixes:** L-1.
- **Source needed:** Engine.

### M-14 Favourable and unfavourable colours · V1
- **Formula:** Each line has a "higher is better" flag; variances are coloured by it, not by sign.
- **Who:** cfo §6.8; Brx §6.10; Cau §4 step 3 ("Lower is better").
- **Default:** Adopt.
- **Source needed:** Engine.

### M-15 Lakh/crore in Excel exports · V1 · [GAP]
- **Formula:** Excel custom number format for Indian grouping, e.g. `[>=10000000]##\,##\,##\,##0;[>=100000]##\,##\,##0;##,##0`, applied to BDT cells.
- **Who:** None.
- **Default:** Adopt; values stay unformatted numbers.
- **Source needed:** XL (custom number formats).

---

## 3. Entry counts

| Domain | Entries | V1-core | V1 | Later | Gap entries (no competitor documents them) |
|---|---|---|---|---|---|
| A. Engine rules | 39 | 29 | 9 | 1 | 2 |
| B. Revenue | 46 | 21 | 22 | 3 | 6 |
| C. Costs and people | 35 | 16 | 15 | 4 | 4 |
| D. Assets, loans and financing | 40 | 23 | 11 | 6 | 6 |
| E. Tax | 30 | 21 | 5 | 4 | 14 |
| F. Working capital and cash timing | 15 | 8 | 7 | 0 | 0 |
| G. Statements and integrity | 25 | 19 | 5 | 1 | 0 |
| H. Startup and SaaS metrics | 36 | 24 | 9 | 3 | 0 (8 partial, §5.7) |
| I. Fundraising and cap table | 41 | 17 | 17 | 7 | 1 |
| J. Project finance and valuation | 38 | 19 | 17 | 2 | 5 |
| K. Healthcare operations | 32 | 15 | 15 | 2 | 28 |
| L. Scenarios, sensitivity, plan vs actual | 22 | 8 | 11 | 3 | 2 |
| M. Display and number formatting | 15 | 9 | 6 | 0 | 4 |
| **Total** | **414** | **229** | **149** | **36** | **72** |

D-10 (write-off V1, impairment Later) is counted under Later. The total is slightly above the 250–400 estimate because hospital operations (K) and Bangladesh tax (E) had to be written out in full: no competitor documents them.

---

## 4. Coverage check

### 4.1 Every PoC defect mapped to a catalogue entry

| Audit ID | Defect (short) | Fixed by |
|---|---|---|
| C-1 | Balance sheet is a plug; RE back-solved; negative cash as an asset; ৳10 Cr fake share capital | G-01, G-08, G-10, G-17, D-01, D-08, D-34, D-37, B-17, C-13, F-04, F-07, A-36 |
| C-2 | Cash flow fabricated; phantom raise; % based D&A, ΔWC, capex | G-11, G-12, G-14, D-01, D-08, F-01, F-04 |
| C-3 | Fake 25% COGS; EBITDA below net profit; no D&A, interest, tax | G-04, G-05, C-01, C-07, E-02 |
| C-4 | Telemedicine booked net and the doctor share also expensed | B-41, B-42, K-20 |
| C-5 | Doctor supply compounding regardless of demand; CAC on organic doctors; budget and CAC both charged | C-31, B-44, B-24, K-20 |
| C-6 | No financing layer; rounds never reach cash; negative cash not flagged | I-38, D-37, D-20, D-34, H-26 |
| C-7 | No tax at all (CIT, minimum tax, VAT, withholding) | E-01, E-02, E-11 to E-15, E-19 to E-25 (withholding Later: E-28) |
| C-8 | Results change with display currency; double conversion; saved edits wiped | A-32, A-34, G-23, C-12, M-11 |
| H-1 | "CAC" was cost per signup; three CAC definitions | H-01, H-14, H-15, B-24 |
| H-2 | LTV on the wrong ARPU, no margin, no churn = 0 guard | H-18, H-13, H-17, A-12 |
| H-3 | Payback without gross margin; wrong CAC | H-21 |
| H-4 | Maintenance cost always 0 | C-15 |
| H-5 | Support cost in COGS but not in total costs | G-01, C-04 |
| H-6 | Double conversion funnel; paying users re-split into a free tier | B-13, B-25, B-09 |
| H-7 | "OR" fallback defaults make zero impossible | A-11, A-33 |
| H-8 | No accrual or deferred-revenue layer | B-16, B-17 |
| H-9 | Rule of 40, ARR, magic number, NRR, quick ratio all wrong | H-02, H-03, H-12, H-22, H-29, H-30, B-12, B-43, B-46, A-14 |
| H-10 | MRR waterfall does not reconcile; invented expansion constants | H-04, B-20, B-09 |
| H-11 | Runway uses the funding deficit; burn averaged pre-launch; MRR = total revenue | H-23, H-25, H-28, H-02, A-11 |
| H-12 | ESOP post-money; no shares or PPS; no SAFEs; pro-rata exit pays the unissued pool | I-01, I-02, I-05, I-09, I-11 to I-14, I-29, I-30, I-34 |
| H-13 | Hiring phases switch on revenue thresholds | C-17, C-31, C-21 |
| H-14 | Development cost double-counted against the dev team | C-15 |
| M-1 | K-factor on the whole base; no saturation | B-26, B-27 |
| M-2 | B2B ramp keyed off the absolute month | B-30 |
| M-3 | KPIs use uncapped demand | B-44 |
| M-4 | Payment fees on total revenue and net commission | C-14 |
| M-5 | Gross margin defined three ways | C-01, C-07, H-17, A-15, H-01 |
| M-6 | Flat infra; no FX on USD vendors; no inflation or increments | C-04, C-11, C-12, C-21 |
| M-7 | Negative runway; ×30 days; profitable-month bug | H-25, H-26 |
| M-8 | Horizons of 36 vs 60 months in different tabs | L-01, A-03 |
| M-9 | A sensitivity variable with zero effect | L-09 |
| M-10 | Synthetic cohorts; linear annual churn text | B-12, H-36 |
| M-11 | Wrong LTV/CAC warning; divide by zero | H-20, A-12 |
| M-12 | Ad-hoc stress; tier shares can ≠ 100% | B-13, L-01, L-05 |
| M-13 | 10 of 36 engine tests fail (drift) | A-31, A-33, A-34, I-37 (golden tests); test discipline in Rev3 §8 |
| M-14 | Float money; no rounding policy; users × ARPU ≠ revenue | A-27, A-28, M-07 |
| L-1 | "৳5 Lakh" message for a ৳50 lakh test | M-13, M-01 |
| L-2 | Investor ownership summed at-issue % | I-03, I-02 |
| L-3 | M/K in some views, lakh/crore in others | M-01, M-03 |
| L-4 | Round ≥ pre-money blocked | I-39 |
| L-5 | Relative "Q1"/"Year 1"; no fiscal year | A-01, A-02, A-14, G-21, M-08 |
| L-6 | Dead fallback code in the cap-table view | Not a formula: removed in the rebuild; no entry needed |

**Audit engine requirements E1–E10 (§7.1):** E1 → G-01; E2 → A-01, A-02; E3 → A-27; E4 → A-14; E5 → A-32, G-23; E6 → G-20, G-22; E7 → A-11; E8 → A-35; E9 → A-31; E10 → A-30.

### 4.2 Every teardown §9 item mapped

#### cfo.ai / Runway (`cfo-ai-runway.md` §9, 48 items)

| # | Item | Catalogue | # | Item | Catalogue |
|---|---|---|---|---|---|
| 1 | Implicit address matching | A-08 | 25 | Capacity-driven headcount | C-31 |
| 2 | Bracket filters and sets | A-08 | 26 | Sales ramp and capacity | B-28 |
| 3 | Period offset | A-05 | 27 | Commissions | C-30 |
| 4 | Date-range aggregation | A-07 | 28 | Percent-of-revenue cost | C-02 |
| 5 | Absolute reference | A-09 | 29 | Day-count spreading | A-18 |
| 6 | Formula precedence | A-10 | 30 | Running balance | G-14, A-25 |
| 7 | Uncovered cell default | A-11 | 31 | Cash-out month | H-26, H-25 |
| 8 | Null arithmetic | A-11 | 32 | Interest without circularity | D-33 |
| 9 | Operator rules | A-13 | 33 | Circular-reference detection | A-29 |
| 10 | Actuals and Forecast ranges | A-23 | 34 | Balance check | G-10 |
| 11 | Missing-formula warning | A-24 | 35 | Cash tie-out | G-14 |
| 12 | Run rate | A-26 | 36 | Free cash flow | G-16 |
| 13 | Growth | B-35, H-31 | 37 | Breakdown totals; % not summed | A-16, A-15 |
| 14 | Customer roll-forward | B-09 | 38 | Time rollups | A-14 |
| 15 | Subscription revenue | B-15 | 39 | Source aggregation | A-17 |
| 16 | Churn rate | H-06 | 40 | Account mapping | G-03 |
| 17 | Pipeline bookings | B-29 (Later) | 41 | BvA variance | L-15 |
| 18 | Usage and services revenue | B-05, B-04 | 42 | Scenario variance | L-04 |
| 19 | Straight-line revenue recognition | B-16 | 43 | Scenario inheritance | L-01 |
| 20 | Seasonality factor | B-34 (Later) | 44 | Undo semantics | A-35 |
| 21 | Gross profit and margin | C-07, A-12 | 45 | FX translation | G-23, G-24 |
| 22 | Headcount active in month | C-17 | 46 | Consolidation | G-25 (Later) |
| 23 | Salary proration | C-19 | 47 | Plan-tag adjustments | L-14 (Later) |
| 24 | Loaded personnel cost | C-23 | 48 | Simulation invariant | L-12 |

cfo's "not documented anywhere" list is covered by: burn H-23; runway H-25; MRR/ARR H-02, H-03; NRR H-12; CAC H-14; LTV H-18; payback H-21; PMT D-21; depreciation D-03 to D-05; tax E-02 to E-15; DSO/DPO F-02, F-09; deferred revenue B-17; Adjusted EBITDA G-05 (Later); cap table and SAFE maths I-01 to I-38.

#### LivePlan (`liveplan.md` §9, 46 items)

| # | Item | Catalogue | # | Item | Catalogue |
|---|---|---|---|---|---|
| 1 | Unit revenue | B-02 | 24 | Line of credit | D-32 |
| 2 | Hourly revenue | B-04 | 25 | Convertible note | I-22 |
| 3 | Linked revenue | B-06 | 26 | Equity | D-37 |
| 4 | Subscription customers | B-09, B-10 | 27 | Dividends | D-40 |
| 5 | Subscription billing | B-14 | 28 | Income tax with loss offset | E-03, E-05 |
| 6 | Deferred revenue | B-16, B-17 | 29 | Tax payable timing | E-06, E-07 |
| 7 | YoY growth; Adjust FY | B-36, B-37 | 30 | Cash sales | F-03 |
| 8 | Seasonality | B-32 | 31 | AR collection | F-01, F-02 |
| 9 | Sales tax / VAT | E-19, E-21 (LP's single net rate not adopted) | 32 | AP payment | F-06 |
| 10 | Gross margin | C-07 | 33 | Inventory reorder | F-11 |
| 11 | Direct cost drivers | C-02, C-03 | 34 | Cash flow (indirect) | G-11 |
| 12 | Group payroll; part-time | C-18 | 35 | Balance sheet identity; RE | G-08, G-10 |
| 13 | Raises | C-21 | 36 | Opening position | G-17, G-18 |
| 14 | Payroll burden | C-23, C-24, C-28 | 37 | Start-up table | J-01, G-19 |
| 15 | Commission | C-30 | 38 | Funding need | H-28 |
| 16 | Expense drivers | C-08, C-02 | 39 | Break-even | J-34 |
| 17 | Operating income | G-04 (named EBITDA, not "operating income") | 40 | Liquidity ratios | J-19 |
| 18 | Straight-line depreciation | D-03 | 41 | Efficiency ratios | F-09, J-23 |
| 19 | Current-asset amortisation | C-13 | 42 | Return and coverage ratios | J-21, J-14 |
| 20 | Asset sale | D-09 | 43 | Debt service coverage | J-08, J-09 (LP's inferred form not adopted) |
| 21 | Loan payment | D-21, D-23, D-28 | 44 | Seed from actuals | B-38 (Later) |
| 22 | Interest | D-26, D-27 | 45 | BvA proration | L-17 |
| 23 | Debt split | D-30 | 46 | Gaps Finioo must add | H-23, H-25, H-02, H-03, H-18, H-21, I-01 to I-38, K-01 to K-03, K-19, E-21, E-23, M-01 |

#### Causal (`causal.md` §9, 48 items)

| # | Item | Catalogue | # | Item | Catalogue |
|---|---|---|---|---|---|
| 1 | One formula per variable; overrides | A-08, A-10 | 25 | Lagged CAC | H-16 |
| 2 | Self-reference = previous | A-06 (made explicit) | 26 | CAC payback | H-21 |
| 3 | Time modifiers | A-05, A-07 | 27 | Magic number | H-22 (Causal's ÷ CAC form not adopted) |
| 4 | Time index and helpers | A-01, A-02 | 28 | LTV simple; LTV:CAC | H-18, H-20 |
| 5 | Blank semantics | A-11 | 29 | LTV with age-dependent churn | H-19 (Later) |
| 6 | If syntax | A-13 | 30 | Burn multiple | H-24 |
| 7 | Data precedence | A-23 | 31 | Active-employee flag | C-17 |
| 8 | Dimension aggregation | A-15, A-16 | 32 | New-hire flag | C-33 |
| 9 | Time aggregation | A-14 | 33 | Monthly salary | C-19 |
| 10 | Data aggregation | A-17 | 34 | Employer overheads | C-23, C-24 |
| 11 | Granularity conversion | A-18 | 35 | Bonus | C-29 |
| 12 | Splashing | A-22 | 36 | Benefits; payroll fee | C-24 |
| 13 | Implicit lookup | A-09 | 37 | Current-year earnings | G-08 |
| 14 | Spread (convolution) | B-31 | 38 | Retained earnings | G-08 |
| 15 | Ramps | B-40 | 39 | Balance check | G-10 |
| 16 | Cohort revenue | B-31, H-36 (Later) | 40 | Indirect cash flow | G-11 |
| 17 | Seasonality | B-32, B-33 | 41 | Ending cash | G-14 |
| 18 | Historical average | A-26 | 42 | Runway; default alive | H-25, H-27 |
| 19 | Actual-vs-forecast switch | A-23 | 43 | Loan maths | D-21, D-22 |
| 20 | Customers roll-forward | B-09 | 44 | Investment maths | J-26, J-27, J-28, J-37 |
| 21 | MRR roll-forward | B-20, H-04, H-03 | 45 | FX | G-24 |
| 22 | Logo, revenue churn, non-renewal | H-06, H-07, H-10 | 46 | Consolidation | G-25 (Later) |
| 23 | Customer retention | H-09 | 47 | Uncertainty | L-13 (Later) |
| 24 | NRR | H-12 (contraction added) | 48 | Cell budget | A-38 |

#### Brixx and IdeaBuddy (`brixx.md` §9, 44 items)

| # | Item | Catalogue | # | Item | Catalogue |
|---|---|---|---|---|---|
| 1 | Unit revenue | B-02 | 23 | Asset disposal | D-09, D-10 |
| 2 | Revenue vs cash split | B-16, F-01 | 24 | Existing asset opening value | D-11 (cost + accumulated depreciation instead of NBV) |
| 3 | Collection / payment terms | F-01, F-02 | 25 | Investment value | D-19 (Later) |
| 4 | Subscription deferral | B-16, B-17 | 26 | Loan, decreasing payments | D-22 |
| 5 | Subscription churn; refunds | B-10, B-08 | 27 | Loan, fixed payment | D-21 |
| 6 | Subscription direct cost paid at start | F-01, C-13 (cash per terms; an advance payment is a prepayment) | 28 | Interest only (bullet) | D-23 |
| 7 | Rental with voids and bad debt | B-45, F-05 | 29 | Manual, rate table, existing loan | D-27, D-28, D-31 |
| 8 | Drivers | B-36, C-11 | 30 | Equity raise | D-37 |
| 9 | Fill series | A-21 | 31 | Dividends | D-40 |
| 10 | Cost of sales | C-02, C-03 | 32 | Owner capital | D-39 |
| 11 | Inventory roll-forward | F-10 | 33 | Overdraft / savings interest | D-33 |
| 12 | Set stock levels | F-12 | 34 | Sales tax on top | E-19 |
| 13 | Cover sales in advance | F-11 (option) | 35 | Sales tax included | E-20 |
| 14 | Inventory write-off | F-13 | 36 | VAT settlement | E-21 |
| 15 | Operating cost frequency | A-19 | 37 | Corporation tax | E-02 to E-05 (depreciation add-back replaced by E-04) |
| 16 | Payroll | C-18 | 38 | Opening balance check | G-17 |
| 17 | Employer pension | C-24 | 39 | Three-statement integrity | G-01, G-08, G-14 |
| 18 | Threshold employer levy | C-25 (Later) | 40 | Variance | L-15 |
| 19 | Payroll cash delay; direct-cost flag | C-34, C-28 | 41 | Actuals-to-date reforecast | L-18 |
| 20 | Straight line on cost | D-04 | 42 | Funding requirement | H-26, D-34 |
| 21 | Reducing balance | D-05 | 43 | Cash breakeven | J-35 |
| 22 | Straight line over the timeline | D-03 | 44 | Roll forward | L-19 (Later) |

IdeaBuddy's five revenue models (Appendix A): unit sales → B-02; service charges → B-03; billable hours → B-04; occupancy rates → B-45, K-02; subscription → B-09.

#### Carta and Pulley (`carta-pulley.md` §9, 33 items)

| # | Catalogue | # | Catalogue | # | Catalogue |
|---|---|---|---|---|---|
| 1 Post-money | I-04 | 12 Pre-money SAFE cap price | I-15 | 23 Fully diluted vs outstanding | I-02 |
| 2 PPS, percentage-ownership | I-05 | 13 Mixed stack order | I-16 | 24 Dilution factor | I-28 |
| 3 PPS, pre-money method | I-06 | 14 Discount price | I-17 | 25 Liquidation preference | I-29 |
| 4 PPS, dollars-invested | I-07 (Later) | 15 Convertible price (MIN) | I-18 | 26 Waterfall order | I-30 |
| 5 New shares | I-08 | 16 MFN | I-19 | 27 Participating preferred | I-31 (Later) |
| 6 Pool top-up, pre-money | I-09 | 17 Fixed-% convertible | I-20 | 28 SAFE in a liquidity event | I-32 |
| 7 Pool top-up, post-money | I-10 | 18 Note interest | I-21 | 29 Safe Preferred amount | I-33 |
| 8 Company Capitalization | I-12 | 19 YC pro rata | I-24 | 30 Unissued pool gets 0 | I-34 |
| 9 Post-money SAFE ownership | I-11 | 20 NVCA pro rata | I-25 | 31 409A as an input | I-35 (Later) |
| 10 Safe Price | I-13 | 21 Pro rata inside the round | I-26 | 32 Anti-dilution | I-36 (Later) |
| 11 Greater-of conversion | I-14 | 22 YC pro rata backsolve | I-27 (Later) | 33 Precision rule | I-37 |

Carta's acceptance tests T-1 to T-6 become golden tests attached to I-37.

#### AI plan generators and ProjectionHub (`ai-plan-generators.md` §9, 40 items)

| # | Item | Catalogue | # | Item | Catalogue |
|---|---|---|---|---|---|
| 1 | Units revenue | B-02 | 21 | Opening balance check | G-17 |
| 2 | Per-service revenue | B-03 | 22 | Break-even units | J-34 |
| 3 | Billable hours | B-04 | 23 | DSCR (bank convention) | J-09 |
| 4 | Constant-with-change series | A-21, B-35 | 24 | Forward DSCR | J-11 |
| 5 | Subscription roll-forward | B-09, B-14 | 25 | Max loan at target DSCR | J-12, L-05 |
| 6 | Refunds and sales tax | B-08, E-19, E-21 | 26 | Liquidity ratios | J-19 |
| 7 | Cost-of-sales methods | C-02 to C-06 | 27 | Interest coverage | J-14 |
| 8 | Gross margin | C-07 | 28 | Cash-flow margin (correct) | J-22 |
| 9 | Income-statement chain | G-04 | 29 | Leverage and return ratios | J-20, J-21 |
| 10 | Group headcount | C-18, C-21 | 30 | Capacity-ramp revenue | K-02, K-03, B-45 |
| 11 | Payroll burden | C-23 | 31 | Collected revenue by payer | K-19 |
| 12 | Labour classification | C-28 | 32 | Service-mix revenue | B-03 |
| 13 | Inflation-tied expenses | C-11 | 33 | Working-capital reserve | J-38 |
| 14 | Straight-line depreciation | D-03, D-06 | 34 | Acquisition funding stack (SBA 90/5/5) | **Out of scope:** a US SBA business-acquisition structure; not a job of either V1 persona. The generic debt engine (D-20 to D-26) can still model a seller note |
| 15 | Inventory roll-forward | F-10, F-11 | 35 | Terminal value | J-29 |
| 16 | Receivables and payables | F-01 to F-06 | 36 | Risk on value, not rate | J-31 |
| 17 | Loan schedule | D-20 to D-24, D-30 | 37 | Stress test | L-05 |
| 18 | Simple interest check | D-27 | 38 | Scenario timing shift | L-07 |
| 19 | Income tax | E-02, E-03, E-08 | 39 | Year-1 seasonal split | B-39 |
| 20 | Dividends | D-40 | 40 | Plan vs actual | L-15, L-18 |

**Result:** 259 of 259 teardown §9 items are mapped; 1 is out of scope (AIG #34), with the reason given.

### 4.3 Founder decisions

These are the places where leaders disagree or nobody documents the rule, and the choice changes numbers an investor or banker will see. Each has a recommendation; nothing below is built until you confirm or change it.

| ID | Decision | Entries | Options | Recommendation |
|---|---|---|---|---|
| FD-01 | Rounding at posting | A-27 | Half-even (revision 2) or half away from zero | **Half away from zero**, to integer poisha/cents. Matches Excel `ROUND`, so every Excel cross-check is exact (decision R1, awaiting your confirmation) |
| FD-02 | Loan interest day count | D-27 | Rate ÷ 12; actual days ÷ 365; 30/360 | **Rate ÷ 12 for loans**; each convertible note keeps the convention in its agreement. Confirm with two Bangladeshi banks during the bank interviews (V-4) |
| FD-03 | Interest on overdrafts and credit lines | D-33 | Previous month's closing balance (no circularity) or the month's average (iterative) | **Average balance, solved iteratively**, for overdrafts and credit lines (PU A-19 promises it); previous close for savings interest |
| FD-04 | Cash going below zero with no facility | D-34 | Automatic overdraft with interest (Brixx) or a "funding gap" line | **Funding-gap line** with no interest and a hard warning. An invented overdraft hides the funding need |
| FD-05 | Opening retained earnings | G-17 | Derived as the balancing figure (LivePlan) or the founder must balance it (Brixx, Upmetrics) | **Derive it, label it "balancing figure"**, and warn if it looks implausible. Equity is the residual by definition; this is the only residual allowed |
| FD-06 | Interest during construction | J-05 | Capitalise (IAS 23) or expense (IFRS for SMEs) | **Follow the model's reporting framework**; the hospital template defaults to full IFRS (capitalise per tranche), SaaS to expense. Toggle always visible (decision R2) |
| FD-07 | DSCR definition and threshold | J-08, J-09, J-10 | Local practice (NP + Dep + Int) ÷ (P + I); CFADS ÷ (P + I); threshold 1.20, 1.25 or per lender | **Bangladesh hospital packs: local practice first, CFADS shown beside it; global models: CFADS first. Threshold 1.20** until banks confirm. Never EBIT ÷ principal |
| FD-08 | SAFE on the balance sheet before conversion | I-23 | Liability at cost, or equity | **Liability at cost**, labelled "simplified: not remeasured". A SAFE converts into a variable number of shares |
| FD-09 | Hospital consultant fees: gross or net | B-41, K-20 | Principal (gross revenue + fee as cost) or agent (net revenue) | **Gross for consultant fees billed by the hospital** (matches the Indian listed comparables used as benchmarks); **net for visiting doctors' chamber fees collected on their behalf**. Per-stream toggle |
| FD-10 | Hospital and diagnostic VAT | E-25 | Exempt (input VAT becomes cost) or taxable | **Exempt, with input VAT as cost, badge "UNVERIFIED"** until the VAT Act First Schedule is read (and a CA reviews it, PU §6.5 trigger 3) |
| FD-11 | Burn and runway | H-23, H-25 | Burn = −Δcash, −operating cash flow, or −(operating + investing); runway = forward cash-zero month or cash ÷ burn | **Net burn = −(CFO + CFI)**; **headline runway = months to the forward cash-zero date**, with cash ÷ trailing-3-month net burn shown beside it |
| FD-12 | LTV basis and cap | H-18 | Logo or revenue churn; no cap, 36, 60 months | **Gross MRR churn, capped at 60 months** (audit's recommendation) |
| FD-13 | Rule of 40 margin | H-29 | EBITDA margin or free-cash-flow margin | **EBITDA margin**, FCF margin as an option |
| FD-14 | Whole or fractional units | B-09, C-31 | Fractional throughout, or whole numbers | **Fractional customers** (smooth small models; shown rounded); **whole people** when headcount comes from a ratio |
| FD-15 | Showing the model in another currency | G-23 | Convenience translation at one rate, or full IAS 21 with a translation reserve | **Convenience translation in V1**, clearly labelled; full IAS 21 later |
| FD-16 | Terminal value | J-29 | Gordon growth or exit multiple | **Hospital: exit multiple (cited input); SaaS valuation helper: Gordon or revenue multiples.** Every IRR and NPV shown with and without terminal value |
| FD-17 | Planning buffers | H-28, J-38 | Lead time, cash buffer and reserve sizes | **SaaS: raise 6 months before cash-zero, buffer 3 months of net burn. Hospital: working-capital reserve of 6 months' operating costs** |
| FD-18 | Bangladesh festival bonus | C-26 | Off/on; bonus size; expense when paid or accrued | **On for Bangladesh models; two bonuses of one basic wage each; basic wage share entered by the founder (no default); accrued monthly, paid in the festival months** |
| FD-19 | Pre-operating costs | D-16 | Expense (IFRS) or capitalise (common in older local project reports) | **Expense in the accounts, show in the cost-of-project table**; tax amortises them at 20% |

**Count: 19 founder decisions.**

---

## 5. Gaps: formulas no competitor documents

None of the six teardowns gives a usable formula for the items below. They must come straight from the authoritative source named; Phase 3 should start here.

### 5.1 Hospital capacity and operations (28 entries)
K-01 operational beds by tranche; K-03 per-tranche ramp and blended occupancy; K-04 occupancy guardrails; K-05 admissions from ALOS; K-06 ALOS; K-07 bed turnover; K-08 ARPOB definition; K-09 ARPOB reconciliation; K-10 bottom-up inpatient revenue; K-11 outpatient capacity; K-12 OPD-to-IPD conversion; K-13 operating-theatre capacity; K-14 surgeries; K-15 diagnostic volumes and machine caps; K-16 diagnostic revenue and reagents; K-17 pharmacy; K-18 emergency; K-20 doctor engagement models; K-21 nurse staffing ratios; K-22 other staff ratios; K-24 maintenance after warranty; K-26 EBITDA break-even occupancy; K-27 cash break-even occupancy; K-28 capex per bed; K-29 implied market share; K-30 free beds; K-31 feeder clinics; K-32 other modules.
**Source needed:** WHO hospital-statistics definitions (occupancy, ALOS, bed turnover); Indian listed-hospital investor-reporting definitions (ARPOB); DGHS licence and staffing norms; Bangladesh Nursing and Midwifery Council and Indian Nursing Council staffing ratios; then 5–10 Bangladeshi hospital CFO interviews for local values (Seg §11).

### 5.2 Project finance (8 entries)
D-14 construction S-curve; D-17 landed cost; D-25 drawdown schedule; J-01 sources = uses; J-04 sponsor equity calls; J-05 IDC (both policies); J-08 local DSCR; J-36 valuation helper.
**Source needed:** IAS 23 and the IFRS for SMEs borrowing-costs section; FAST Standard and Ed Bodmer's funding exercise; Bangladeshi bank credit-appraisal formats and Bangladesh Bank credit risk grading guidance; Customs Act 2023 for landed cost.

### 5.3 Bangladesh tax and labour (17 entries)
E-01 dated rule packs; E-11 CIT rate selection; E-12 minimum tax; E-13 minimum-tax credit; E-14 loss and unabsorbed-depreciation pools; E-15 tax depreciation (WDV); E-16 ITES exemption; E-17 hospital tax holiday; E-24 turnover-tax regime; E-25 hospital VAT exemption; E-26 import-stage taxes; E-27 income-year alignment; E-28 withholding and VDS; E-29 advance tax; C-26 festival bonus; C-27 PF, gratuity, WPPF; C-35 salary TDS. (Also D-16's 20% pre-commencement amortisation and D-17's import stack.)
**Source needed:** Income Tax Act 2023 (NBR authentic English text) plus Finance Act 2026; VAT & Supplementary Duty Act 2012 (English text, as amended 2025) and its First Schedule; Customs Act 2023; Labour Act 2006 and Labour Rules 2015. PwC Tax Summaries (reviewed 31 Jul 2026) is the secondary cross-check.

### 5.4 Local number formatting (4 entries)
M-01 lakh/crore grouping; M-05 lakh/crore/Bangla parser; M-06 negative-number convention; M-15 lakh/crore in Excel exports. (Causal offers lakh and crore only as display magnitudes, Cau §4 step 3.)
**Source needed:** Unicode CLDR number patterns for en-IN and bn-BD; Excel custom number-format documentation; IFRS illustrative statements for bracket convention.

### 5.5 Engine and accounting conventions (7 entries)
A-27 posting rounding; A-28 allocation remainder; D-02 depreciation start date; D-29 loan fees; D-38 share issue costs; I-23 SAFE classification; B-41 principal vs agent.
**Source needed:** Excel `ROUND` documentation; IAS 16 (depreciation start); IFRS 9 (effective interest); IAS 32 (liability vs equity; issue costs); IFRS 15 (principal vs agent application guidance and Illustrative Examples 45–48A).

### 5.6 Revenue and analysis formulas nobody writes out (8 entries)
B-05 tiered usage pricing; B-13 plan-mix validation; B-22 seats; B-23 price changes for existing customers; B-40 ramp-curve equations; C-10 step-fixed cost; L-16 price/volume/mix variance; L-22 pricing elasticity.
**Source needed:** IFRS 15 (variable consideration; contract modifications); standard management-accounting variance analysis; FMC for curve conventions.

### 5.7 Partial gaps: metrics most competitors leave undefined (8 entries)
cfo.ai defines none of its metrics (cfo §6.9) and LivePlan does not document burn or runway (LP §6.10 M10–M11). Only Causal documents some, partly differently from the standard: H-11 GRR, H-12 NRR (with contraction), H-15 paid CAC, H-22 magic number (standard form), H-23 burn, H-25 runway, H-29 Rule of 40, H-30 quick ratio.
**Source needed:** each metric's originator or canonical write-up (Scale Venture Partners for the magic number; David Sacks for the burn multiple; Mamoon Hamid for the quick ratio; Brad Feld for the Rule of 40; Paul Graham for default alive; a16z "16 Startup Metrics" and David Skok for CAC, LTV and payback).

