# 02 — Calculation Engine Accuracy Audit (Finio V1 Discovery)

**Auditor role:** Chartered accountant / financial modeller (IFRS, startup and corporate FP&A)
**Subject:** `business-model/healthbuddy-calculator` PoC calculation engine and the financial-statement, cap-table, fundraising and detailed-breakdown views
**Date:** 2026-10-20
**Scope:** Read-only. No repository code was modified. Throwaway test harnesses were run from the session scratchpad and called the real `lib/*.ts` functions through esbuild.

---

## 0. Executive verdict

| Area | Score (0–10) | Verdict |
|---|---|---|
| Growth / funnel engine (`calculations.ts` patients, signups, churn) | 4 | Mechanically consistent but semantically wrong (CAC means "per signup", paying users then pass through a second free-tier funnel, viral K is applied to the whole base every month, nothing caps growth) |
| Revenue engine | 3 | Cash basis only. Telemedicine is booked net and the doctor share is also expensed. B2B ramp keys off the absolute month. Zero inputs are silently replaced by defaults |
| Cost engine | 3 | Doctor acquisition is charged twice, organic doctors also pay CAC, maintenance cost is always 0, variable support cost never reaches the P&L, dev cost is double-counted against the dev payroll |
| Income statement view | 2 | Adds a fake 25% COGS on top of costs that already include COGS, so **EBITDA ends up below Net Profit**. No D&A, interest or tax |
| Balance sheet view | **0** | **A plug.** Retained earnings = Assets − Liabilities − a hard-coded ৳10 Cr. It always "balances" by construction. Every line except cash is a percentage of that month's revenue or cost |
| Cash flow view | 1 | Not derived from P&L plus balance-sheet movements. Puts a fake ৳10 Cr raise into Year 1 that never reaches cash. Its own reconciliation is computed and then thrown away |
| SaaS metrics (LTV, CAC, payback, NRR, Rule of 40, magic number, burn multiple, quick ratio) | 2 | Most are formula-wrong or use fabricated constants. Three CAC definitions disagree with each other by up to 14× |
| MRR waterfall / cohorts | 1 | Expansion and contraction rates are invented constants, the waterfall does not reconcile, and cohorts are synthetic |
| Cap table / waterfall | 3 | Pre/post arithmetic is fine. The ESOP is a post-money pool that dilutes the new investor. No shares or price per share, no SAFEs or notes, no liquidation preference |
| Scenarios / sensitivity | 5 | Stress multipliers are reasonable. Horizons are inconsistent (36 vs 60 months). One sensitivity variable is dead (it has no effect) |
| Aggregation (month → quarter → year) | 7 | Stocks and flows are handled correctly. No fiscal year (Bangladesh FY runs July–June) and no calendar dates |
| Currency | 2 | Results are not invariant to the display currency: costs inflate 6–29× in USD mode. Two conflicting conversion paradigms co-exist, and saving can wipe user edits |
| Test suite | — | **10 of 36 engine unit tests currently fail.** The engine has drifted from its own spec without anyone noticing |

**Overall accuracy rating: 2.5 / 10 — "illustrative PoC, not decision-grade".**
None of the three financial statements is fit to show an investor, a bank (for a hospital loan) or an auditor. The engine has no double-entry core, no calendar, no financing, no tax and no accrual layer. **Recommendation: do not patch it. Rebuild the engine as a driver-based model posting to a double-entry ledger.** Keep the PoC as a reference for UX and for the driver catalogue only. The rest of this document gives the evidence and the V1 specification.

---

## 1. Method

1. Read the following line by line: `lib/calculations.ts`, `formulas.ts`, `advanced-metrics.ts`, `mrr-movements.ts`, `capTableCalculations.ts`, `aggregation.ts`, `scenarios.ts`, `validation.ts`, `currency.ts`, `types.ts`, and the components `financial-statements/*`, `cap-table/*`, `fundraising/*`, `detailed-breakdown/tabs/*`, `InvestorMetricsBar.tsx`, `CohortAnalysis.tsx`, `SensitivityAnalysis.tsx`, `app/page.tsx` and `full-screen-editor/FullScreenInputEditor.tsx`.
2. Bundled the real engine with the project's own esbuild into a scratchpad harness (`audit.ts`, `audit2.ts`, `audit3.ts`). Ran `calculateProjections` for all 5 shipped scenarios over 60 months (the UI default is `projectionYears: 5`), then:
   - re-implemented the exact formulas of the three statement components and tested the accounting identities;
   - ran zero-value, currency-invariance, K-factor, cap-table and MRR-reconciliation probes.
3. Ran the repository's own unit tests (`npx vitest run lib/__tests__`).

All figures below are BDT unless stated, `initialCash = 0` (the shipped default), and the horizon is 60 months.

---

## 2. Baseline: what the shipped scenarios currently produce

| Scenario | Y1 Rev | Y5 Rev | Y5 Costs | 60-m cumulative cash | Paying users M60 | Engine LTV/CAC | Phase 2 / 3 start |
|---|---|---|---|---|---|---|---|
| SaaS-First | 0.63 M | 57.5 M | 102.4 M | **−186.0 M** | 20,072 | 1.34 | M20 / M38 |
| Telemedicine-First | 0.72 M | 36.3 M | 163.6 M | **−305.3 M** | 21,291 | 0.77 | M23 / M47 |
| Community-First | 0.16 M | 50.6 M | 84.0 M | −148.5 M | 45,157 | 1.84 | M30 / M48 |
| B2B-First | 0.34 M | 43.4 M | 94.7 M | −169.9 M | 11,315 | 1.68 | M23 / M42 |
| Bootstrap | 0.30 M | 11.9 M | 40.0 M | −104.0 M | 7,655 | 0.48 | M37 / never |

No scenario reaches a profitable month in 5 years (`breakEvenMonth = 0` for all). Part of that is genuine, but a large part comes from the defects below: telemedicine double-counting, doctor CAC explosion and development cost double-counting. Scenario descriptions promise "৳15–25M Year 1" (`scenarios.ts:208`). The engine delivers ৳0.63M. The marketing copy and the model disagree by ~30×.

---

## 3. Three-statement integrity (the core accountant question)

### 3.1 Does the balance sheet balance? — Only because it is forced to

`components/financial-statements/BalanceSheet.tsx`

| Line | Code | Problem |
|---|---|---|
| 31 | `cash = monthData.cumulativeCash` | Cash goes negative (−186 M) and is still shown as a current **asset**. Negative cash is an overdraft (a liability) or a funding gap. It is not an asset |
| 32 | `AR = totalRevenue × 0.15` | AR is a fixed % of that month's revenue. There are no receivable days and no roll-forward |
| 33 | `prepaid = totalCosts × 0.05` | Arbitrary |
| 38 | `PPE = Σ totalCosts × 10%` | Every taka of cost (salaries, ads) creates 10% PPE. **No capex input exists in the engine.** No depreciation is ever deducted, so PPE only grows |
| 42–43 | `intangibles = Σ(dev+maint) × 30%` | 30% "capitalised", yet the same amount is **still fully expensed** in the P&L. That creates an asset out of nothing |
| 50–53 | AP 20%, accruals 10%, deferred revenue 25% of the *month* | Deferred revenue at 25% of monthly revenue has no link to annual-plan billing, which does not exist in the engine |
| 61 | `shareCapital = 100000000` | A ৳10 Cr equity that was never raised in the engine's cash |
| **67** | `retainedEarnings = totalAssets − totalLiabilities − shareCapital` | **The plug.** Retained earnings is not the cumulative net income |
| 71–72 | `balanceCheck = |A − (L + E)|` | Tautological: it is always 0, so the green "✓ Balance Sheet is balanced" badge is always shown |

**Executed test: retained-earnings roll-forward (RE_t = RE_{t-1} + NI_t)**

| Year | Cumulative net income (engine) | RE shown on BS (plug) | Unexplained difference |
|---|---|---|---|
| SaaS-First Y1 | −27.31 M | −122.42 M | **−95.11 M** |
| Y3 | −94.73 M | −181.57 M | −86.84 M |
| Y5 | −185.98 M | −256.15 M | −70.16 M |
| Bootstrap Y1 | −15.81 M | −113.18 M | −97.36 M |
| Bootstrap Y5 | −104.02 M | −190.62 M | −86.60 M |

The "balanced" balance sheet hides an error of ~৳7–10 Cr in equity. **Severity: Critical.**

### 3.2 Is cash flow derived from P&L plus balance-sheet changes? — No, it is fabricated

`components/financial-statements/CashFlowStatement.tsx`

| Line | Code | Problem |
|---|---|---|
| 38 | `depreciation = costs × 5%` | Not linked to any PPE balance. The balance sheet never deducts it |
| 39–40 | ΔAR = −2% revenue, ΔAP = +3% costs | Not the change in the BS balances (which are 15% / 20%) |
| 45 | `capex = −costs × 10%` | Matches the BS PPE build, but nothing in the P&L/engine pays for it: cash in the engine never decreases for capex |
| **49** | `equityRaised = 100000000` in Y1 month 1 | A fake raise. It is **not in `cumulativeCash`** |
| 89 | `endingCash = cumulativeCash` | Ending cash comes from the engine and is not computed from the statement |
| **90** | `calculatedEndingCash = beginning + netChange` | Computed, **never rendered or checked** |

**Executed test: beginning cash + net change = ending cash**

| SaaS-First | CF "net change in cash" | Actual Δ cash (engine) | Gap |
|---|---|---|---|
| Y1 | **+72.04 M** | −27.31 M | **+99.35 M** |
| Y2 | −31.49 M | −30.55 M | −0.94 M |
| Y5 | −48.26 M | −44.91 M | −3.35 M |

The statement shows **positive** Year-1 cash generation for a company burning ৳2.7 Cr. **Severity: Critical.**

### 3.3 Income statement — EBITDA below Net Profit

`components/financial-statements/IncomeStatement.tsx:26–36`

- `cogs = revenue × 0.25` is a hard-coded assumption. It is **subtracted again on top of** `operatingExpenses = month.totalCosts`, which already contains doctor payouts, payment fees and SMS (the engine's own COGS, `calculations.ts:292`).
- `ebitda = grossProfit − totalCosts`, while `netProfit = monthlyProfit = revenue − totalCosts`. So **Net Profit = EBITDA + 25% of revenue**. That is impossible in a correct P&L, where NP = EBITDA − D&A − interest − tax ± other.

| SaaS-First | EBITDA shown | Net profit shown |
|---|---|---|
| Y1 | −27.47 M | −27.31 M |
| Y5 | **−59.28 M** | **−44.91 M** |

There are no D&A, interest, tax, other income or exceptional lines. The `grossMargin` and `grossMarginPercent` that the engine computes (86.1% and 71.6% at M60) are ignored in favour of a hard-coded 75%. **Three different gross margins are displayed in the app.**

### 3.4 Accrual vs cash, revenue recognition, working capital, tax, debt, equity

| Requirement | Present? | Evidence |
|---|---|---|
| Accrual accounting (revenue ≠ cash collected) | **No.** Revenue = cash, cost = cash in the same month | `calculations.ts:286–287` `cumulativeCash += monthlyProfit` |
| IFRS 15 subscription recognition (annual / prepaid plans → contract liability, released ratably) | **No.** Only monthly ARPU; `PricingTier.annualPrice` (`types.ts:423`) is never used by the engine | — |
| Principal vs agent (marketplace) | **Wrong** (see C-4) | `calculations.ts:138–139` |
| Receivable / payable days, inventory days | No | — |
| Capex, fixed-asset register, depreciation (IAS 16) | No capex input. BS/CF fake it as % of cost | BS:38, CF:38,45 |
| Capitalised development (IAS 38) and amortisation | No. BS invents 30% while the P&L expenses 100% | BS:42–43 |
| Corporate income tax, minimum tax, loss carry-forward, deferred tax (IAS 12) | **None** | entire `calculations.ts` |
| VAT (output/input, VDS), turnover tax | **None** | — |
| Withholding (TDS on salaries/vendors, AIT) | None | — |
| Debt, interest, grace periods, repayments | None (`longTermDebt = 0`, BS:56) | — |
| Equity injections / SAFEs into cash | **None.** Only `initialCash` (default 0). Cap-table rounds never reach cash | `calculations.ts:11` |
| Opening balance sheet | No | — |
| Calendar dates, fiscal year | No (month index 1..N) | `aggregation.ts:41,80` |

---

## 4. Severity-ranked defect list

IDs: **C** = Critical (wrong numbers that would mislead a CEO/CFO/investor/bank), **H** = High, **M** = Medium, **L** = Low. "Evidence" is from the executed harness unless marked "code".

### Critical

| ID | Defect | Location | Evidence / impact | Fix in V1 |
|---|---|---|---|---|
| **C-1** | Balance sheet is a plug. Retained earnings is back-solved, the balance check is tautological, every non-cash line is a fixed % of the month's P&L, and share capital is a hard-coded ৳10 Cr | `BalanceSheet.tsx:31–72` | RE wrong by −70 M to −97 M every year; negative cash shown as an asset | Generate the BS from a double-entry ledger; RE = Σ NI − dividends; overdraft reclassified to liabilities |
| **C-2** | Cash flow statement fabricated: phantom ৳10 Cr equity, % based D&A, ΔWC and capex, reconciliation discarded | `CashFlowStatement.tsx:38–49, 88–90` | Y1 shows +72.0 M net cash vs actual −27.3 M (gap 99.4 M) | Indirect-method CF derived from NI + Δ balance-sheet accounts; hard check BS cash = CF ending cash every period |
| **C-3** | P&L: fake 25% COGS on top of real COGS; EBITDA < Net Profit; no D&A, interest or tax | `IncomeStatement.tsx:26–36` | SaaS-First Y5 EBITDA −59.3 M vs NP −44.9 M | Proper P&L hierarchy: Revenue → COGS → GP → OpEx by function → EBITDA → D&A → EBIT → finance cost → PBT → tax → PAT |
| **C-4** | **Telemedicine double count.** Revenue is booked net (commission = agent) **and** the doctors' 78% share is booked as an expense | `calculations.ts:137–139, 282–283` | Telemedicine-First: 38.8 M of phantom cost over 60 m. At M36, +185.6 K revenue vs −658.2 K payout means every consult loses money. **Turning telemedicine off improves 60-m profit from −305.3 M to −107.3 M** | Choose one of two treatments: agent (net revenue, no payout expense, payout is a pass-through liability) or principal (gross revenue + COGS). Make it a per-stream setting |
| **C-5** | **Doctor supply engine.** Doctors compound at 8–10%/month regardless of demand; *every* new doctor (organic included) is charged `doctorCAC`; the doctor marketing budget is charged as well. Acquisition is double-counted | `calculations.ts:82–95, 244, 249` | Telemedicine-First at M60: 27,244 doctors for 21,291 patients, capacity utilisation **0.9%**. Doctor CAC = **36.3% of all 60-m costs** (137.7 M) | Demand-driven supply (hire doctors to hit target utilisation); CAC only on paid-acquired doctors; marketing budget **or** CAC, not both |
| **C-6** | No financing layer: no equity rounds, SAFEs, debt or interest; `initialCash` defaults to 0; cap-table and fundraising rounds never reach cash; negative cash is not flagged as a funding gap per month | `calculations.ts:11, 287`; `CapTableSection.tsx` isolated | Cumulative cash of −186 M is displayed as "cash" | Financing module: rounds with dates → cash and share capital; debt schedules; minimum-cash covenant; automatic funding-gap line |
| **C-7** | **No tax at all**: corporate income tax, minimum tax on gross receipts, VAT (output/input/VDS), withholding | whole engine | For a BD SME or hospital, VAT and minimum tax are material from the first taka of revenue | Tax module (see §8) |
| **C-8** | **Currency is not invariant.** `page.tsx` converts the stored inputs to USD; `CURRENCY_FIELDS` omits `doctorMarketingGrowth` and `diagnosticCommission`; phase triggers are hard-coded BDT thresholds. The full-screen editor assumes the values are BDT and divides by a hard-coded 120, so values are converted twice. Saving with a currency change calls `handleCurrencyChange`, which **re-converts the scenario defaults and discards the user's saved edits** | `page.tsx:147–155, 166–190`; `currency.ts:34–124`; `calculations.ts:176–180`; `FullScreenInputEditor.tsx:95–98`; `EnhancedInputSlider.tsx:17,31–46` | USD run ×120 vs BDT run: costs **+1,258%** (SaaS-First), **+2,855%** (Telemedicine). Revenue matches within 0.5%. Phase 2 is never reached in USD. Doctors at M60: 6,729 (BDT) vs 485,921 (USD) | One functional currency in storage; presentation currency is applied at render time only; FX rate table per period (IAS 21); every money field carries a typed `Money{amount, currency}` |

### High

| ID | Defect | Location | Evidence / impact |
|---|---|---|---|
| **H-1** | `patientCAC` is really *cost per signup*: `paidSignups = budget / patientCAC`, then ×10% conversion. Three incompatible CAC definitions are displayed | `calculations.ts:43, 50, 472–474`; `UnitEconomicsTab.tsx:25, 115, 144`; `advanced-metrics.ts:173` | SaaS-First 36 m: input "CAC" 450; true blended CAC (spend / new paying) **3,517**; paid CAC 3,750; engine `metrics.cac` (cumulative spend / **ending** stock of users) 5,930; UI tab (spend / signups) 422. Validation warns on the input value (`validation.ts:48`) |
| **H-2** | LTV uses the `saasARPU` input instead of the tier-weighted ARPU, includes uncapped telemedicine demand, is **not gross-margin adjusted**, and uses `1/churn` with no guard for churn = 0 | `calculations.ts:460–469`; `UnitEconomicsTab.tsx:24, 74, 90` | Engine blended ARPU 424 vs actual 302. Tier-weighted SaaS ARPU 227.5 vs input 350. Engine LTV 7,068 vs margin-adjusted 3,554. Correct LTV/CAC ≈ **1.01** vs 1.19–1.34 shown |
| **H-3** | Payback = CAC / ARPU (no gross margin) in the engine; `advanced-metrics` uses a hard-coded 80% GM and the per-signup CAC | `calculations.ts:480`; `advanced-metrics.ts:164–176` | Payback shown as 1.87 months vs ~12+ months when correct |
| **H-4** | `maintenanceCosts` is always 0: it multiplies `developmentCosts`, which is 0 in exactly the months where maintenance applies | `calculations.ts:277–280` | 9.0 M development, 0 maintenance over 60 m |
| **H-5** | `supportCostPerUser × patients` is in COGS but **not in `totalCosts`**, so gross profit and net profit are inconsistent | `calculations.ts:292` vs `282–283` | 13.4 M of variable cost (SaaS-First, 60 m) missing from net profit and cash |
| **H-6** | Double conversion funnel: signups × conversion = "paying" patients, then 35–65% of those are put on a free tier paying ৳0. Ads, content and e-commerce are computed only on the "paying" base | `calculations.ts:50, 117–123, 143–150` | Users are under-counted for ads/infra and ARPU is mis-stated. The model cannot represent "free users → paid conversion" honestly |
| **H-7** | `\|\|` fallbacks make **zero impossible**: `premiumRate \|\| 1`, `basicARPU \|\| saasARPU×0.7`, `doctorChurn \|\| 0.04`, `initialDoctors \|\| 10`, `adDisplayRate \|\| 0.6`, `doctorCAC \|\| 4000`, `consultationsPerDoctor \|\| 20`, etc. | `calculations.ts:78, 82, 88, 94, 99, 102, 119, 122–123, 131, 146, 342–347` | premiumRate = 0 gives **100% premium**: SaaS revenue 1.91 M vs 0.27 M at 0.0001. adDisplayRate = 0 still yields 35.8 K ad revenue. An AI/MCP agent that sets 0 will silently get a different model |
| **H-8** | No accrual or deferred-revenue layer (see §3.4). The BS "deferred revenue" is 25% of monthly revenue with no billing basis | `BalanceSheet.tsx:52` | Annual plans, which are common in BD B2B and clinic SaaS, cannot be modelled |
| **H-9** | Advanced SaaS metrics are wrong:<br>• **Rule of 40** uses *MoM* growth plus *monthly* margin, so it reads −152 when YoY growth is +120%<br>• ARR = total revenue × 12 (includes ads, e-commerce, consults)<br>• Magic number denominator = legacy `marketingBudgetM1` (static 400 K, unused by the engine) vs actual S&M of 2.34 M<br>• NRR invents "10% of net new ARR is expansion" and mixes monthly churn × 12<br>• Quick ratio uses *net* new MRR as gross new<br>• "Capital efficiency" is an arbitrary score | `advanced-metrics.ts:36–52, 142–147, 157–161, 164–166, 179–182, 189–195` | M36 SaaS-First: Rule of 40 = −152.3, magic number 3.16, CAC payback 1.87 months. All misleading |
| **H-10** | The MRR waterfall does not reconcile. Expansion (2.5%) and contraction (1.5%) are hard-coded constants unrelated to the tier model. Ending MRR is forced to total revenue (non-recurring included). Tier transition rates (5% / 3% / 2%) are invented | `mrr-movements.ts:20–49, 110–141` | Start + new + expansion − contraction − churn ≠ end: gap −1.7 K (M12) … **−62.4 K (M60)** |
| **H-11** | Fundraising and investor bar: `initialCash \|\| 100000000` turns 0 into ৳10 Cr; burn is averaged over months 1–3 (pre-launch); `useState` initial values never update when inputs change; the investor-bar **runway uses `cashNeeded` (the funding deficit) as cash on hand**; "MRR" = total revenue | `FundraisingSection.tsx:20–35`; `InvestorMetricsBar.tsx:124–130` | Runway, raise date and status badges are not based on the model |
| **H-12** | Cap table:<br>• ESOP is added *post-money*, which dilutes the incoming investor (they pay for 30% and receive 27%; implied post-money ৳5.56 Cr vs the agreed ৳5 Cr)<br>• No option-pool shuffle (pre-money pool)<br>• `shares: 0`, no price per share, no fully-diluted count<br>• No SAFE, convertible note, discount/cap, pro-rata or anti-dilution<br>• Exit waterfall is pure pro-rata: no liquidation preference, and the **unissued ESOP pool is paid out** | `capTableCalculations.ts:106–193`; `CapTableSection.tsx:79–101` | Exit at ৳3 Cr: investor gets 0.81 Cr (0.54×). With a standard 1× non-participating preference they would get 1.5 Cr. Founders are shown 1.89 Cr but would receive 1.29–1.50 Cr (overstated by ~0.4–0.6 Cr) |
| **H-13** | Hiring "phases" switch on the *previous month's revenue* (৳500 K / ৳2 M hard-coded in BDT). Types and the CFO spec say time-based (Months 1–6 / 7–12 / 13+). The whole team flips in one month (+৳515–570 K salary step), with no ramp or hysteresis and no per-role start dates. Bootstrap never reaches phase 3 | `calculations.ts:173–232`; `types.ts:94, 105, 121`; `docs/CFO_PERSPECTIVE_REQUIREMENTS_v2.md` §4.3 | The phase logic conflicts with its spec and breaks in USD (C-8). It is a revenue-triggered cost step with no feedback guard (stable today only because revenue does not depend on costs) |
| **H-14** | Development cost is double-counted: `featureDevelopmentCost × features / timeline` (৳1.5 M/month) is added on top of the salaried dev team (৳615 K/month) during the build | `calculations.ts:277–278` | 9.0 M extra pre-launch burn in SaaS-First, unless it means outsourced work, which is not labelled |

### Medium

| ID | Defect | Location | Evidence / impact |
|---|---|---|---|
| M-1 | K-factor applied to the **entire** paying base **every month, forever** (`viral = totalPatients × invites × conv`), then multiplied by conversion again. Organic signups compound forever and ad budgets grow linearly forever. No TAM/SAM cap or saturation | `calculations.ts:28, 34, 37–38, 45` | Community-First M60: organic signups 108,757/month. K = 1.2 gives exponential growth with no ceiling |
| M-2 | B2B ramp uses the **absolute** month (`contracts = Y1/12 × month`). It is flat forever after M12, with no new contracts, churn, renewals or price escalation. Seats are not counted as users, so they carry no infra or support cost | `calculations.ts:153–159` | B2B-First: ৳75 K jump at M10 (launch), flat ৳90 K from M13 to M60 |
| M-3 | Reported consultations and gross GMV use uncapped demand, while revenue uses min(demand, supply) | `calculations.ts:350–353` vs `135` | KPI tables are inconsistent with revenue whenever capacity binds |
| M-4 | Payment-gateway fee is charged on *total* revenue (including ads and B2B bank transfers) and on the *net* telemedicine commission instead of the gross amount collected | `calculations.ts:274` | Fees are mis-stated in both directions |
| M-5 | Gross margin is defined three ways. COGS excludes hosting, AI API and video (true COGS for SaaS/telehealth) but includes fixed SMS cost | `calculations.ts:288, 292, 294`; `IncomeStatement.tsx:26` | GM shown as 86.1%, 71.6% and 75% for the same month |
| M-6 | Infra and ops costs are flat and not usage-driven. USD-billed vendors (AWS, AI APIs, Agora) have no FX exposure. No inflation or salary increments | `calculations.ts:252–271` | BDT moved roughly 86 → 120 per USD in 2022–24. USD-denominated costs need FX sensitivity |
| M-7 | Metrics bugs: runway goes **negative** (−1,589 days) when cash is negative; `profitableMonth` = first month cumulative cash > 0, which is month 1 whenever `initialCash > 0`; runway multiplies months by 30 to get days | `calculations.ts:483–489` | Confirmed: initialCash ৳5 Cr gives profitableMonth = 1 |
| M-8 | Horizon inconsistency: Sensitivity, ScenarioComparison and ScenarioSummaryTable hard-code 36 months; the dashboard uses `projectionYears × 12` (60 by default) | `SensitivityAnalysis.tsx:45, 77`; `ScenarioComparison.tsx:24`; `ScenarioSummaryTable.tsx:22–24` | Different "cash needed" figures in different tabs for the same scenario |
| M-9 | Sensitivity variable `marketingBudgetM1` has **zero effect** because the engine never reads it. The analysis is one-at-a-time on revenue only, with no tornado on cash or valuation | `SensitivityAnalysis.tsx:40, 74` | +50% → Δrevenue 0, Δcost 0 |
| M-10 | Cohort analysis is synthetic: cohort size = 10% of the total base (not `newPayingPatients`) with geometric decay at the input churn. The annual churn text is linear: "84%/yr" vs the correct 58.1% for 7%/month | `CohortAnalysis.tsx:42, 53, 314` | Presented as analysis, but it is decoration |
| M-11 | Validation messages are wrong or unsafe: "LTV/CAC < 1.5 … you lose money on every customer" (the true threshold is < 1, and margin-adjusted); division by `totalDoctors` = 0 | `validation.ts:18–22, 99` | Misleading guidance |
| M-12 | Scenario stress is ad-hoc multipliers on inputs, with no probability or correlation. Tier caps (`max(f−0.1, 0.15)`, `min(p+0.1, 0.45)`) can make tier shares ≠ 100% for some inputs (the shipped ones happen to sum to 1.00). Tier shares are not validated anywhere | `scenarios.ts:735–880` | Custom inputs can silently create or destroy users |
| M-13 | **10/36 engine unit tests fail.** Tests still expect "doctors acquired evenly over 12 months", month-1 signups, and so on | `lib/__tests__/calculations.test.ts` | The engine changed without spec or test updates. There is no regression safety net |
| M-14 | Money is IEEE-754 float with no rounding policy. Users are fractional internally but rounded on output, so displayed users × ARPU ≠ revenue | `calculations.ts:117–150, 320` | Not acceptable for an accountant-grade ledger (use integer poisha or decimal) |

### Low

| ID | Defect | Location |
|---|---|---|
| L-1 | User-visible unit error: "Amount raised is less than ৳5 Lakh" when the test is `< 5,000,000` (= ৳50 Lakh). Example comments are wrong by 10× (`30000000 // ৳30 Lakh` is ৳3 Cr) | `capTableCalculations.ts:300–302`; `FundingRoundInput.tsx:17–34` |
| L-2 | "Total investor ownership" sums each round's at-issue % (not current %), which is meaningless after later dilution | `DilutionTable.tsx:285` |
| L-3 | Compact BDT formatting uses "M"/"K" in some views and Lakh/Crore in others | `utils.ts:36–48` vs `capTableCalculations.ts:198–206` |
| L-4 | A round where amount ≥ pre-money is blocked outright (it is legitimate in bridge or distressed rounds). It should be a warning | `capTableCalculations.ts:263` |
| L-5 | Aggregation uses relative "Q1"/"Year 1", not the fiscal year (BD income year July–June) or calendar. The quarterly field `monthlyProfit` holds a quarterly sum | `aggregation.ts:41–44, 80–83` |
| L-6 | Fallback dead code: `if (exampleRounds.length === 0)` can never be true | `CapTableSection.tsx:207` |

**What is correct:** pre/post-money and investor % arithmetic (`capTableCalculations.ts:211–236`); stocks vs flows in aggregation (flows summed, cash and users taken at period end); revenue gated to `revenueStartMonth`; churn applied to the opening base before new adds; telemedicine capacity cap `min(demand, supply)` in revenue; worst/best stress direction and caps.

---

## 5. SaaS-metrics reference: what V1 must compute (and how the PoC differs)

| Metric | Correct definition (V1) | PoC |
|---|---|---|
| MRR | Σ active subscriptions' normalised monthly recurring fees (excludes one-off, usage overage unless contracted, ads, GMV) | Total revenue (`InvestorMetricsBar.tsx:124`, `advanced-metrics.ts:142`) |
| ARR | MRR × 12 (recurring only) | Total revenue × 12 |
| MRR roll-forward | Open + New + Expansion + Reactivation − Contraction − Churn = Close (must reconcile to 0) | Does not reconcile (H-10) |
| Logo churn | Customers lost in period / customers at period start | Input constant only |
| Gross revenue churn | (Churned + contraction MRR) / opening MRR | Not computed |
| GRR | (Opening − churn − contraction) / opening, capped at 100% | Not computed |
| NRR | (Opening + expansion − contraction − churn) / opening, per cohort, trailing 12 months | Fabricated (H-9) |
| CAC (blended) | (Paid marketing + sales payroll + marketing payroll + tools) / new paying customers in period | 3 conflicting versions (H-1) |
| CAC (paid) | Paid media / paid-attributed new customers | UI tab only, per-signup |
| LTV | ARPA × GM% / revenue churn (or a discounted cohort-curve LTV); cap at 5 years | ARPU / logo churn, no GM (H-2) |
| CAC payback | CAC / (ARPA × GM%) in months | No GM, wrong CAC (H-3) |
| Burn multiple | Net burn / net new ARR over the **same** period (quarter or TTM) | Monthly; ARR polluted |
| Magic number | (ΔQuarterly recurring revenue × 4) / prior-quarter S&M expense | Static legacy denominator |
| Rule of 40 | YoY revenue growth % + EBITDA (or FCF) margin %, TTM | MoM + monthly margin |
| Quick ratio | (New + expansion MRR) / (churn + contraction MRR) | Net new / churn |
| Cohort retention | Actual cohort matrix from customer-level or cohort-level simulation | Synthetic decay |

---

## 6. Growth-model correctness issues (summary)

1. **Funnel semantics.** A V1 funnel must be explicit: Visitors → Signups (per channel: spend/CPC or CPA, organic, referral) → Activated → Free → Paid (conversion lag distribution) → Plan mix → Churn by plan/cohort. The PoC collapses this into "signups × conversion = paying" and then re-splits paying users into free/basic/premium (H-6).
2. **CAC must be an output.** Spend is the input, cost per lead or acquisition is a channel driver, and CAC is computed (H-1).
3. **Virality.** K is per-cohort lifetime invites × conversion, spread over a referral cycle time, and applied to *new* users only (M-1).
4. **Saturation.** Every growth driver needs a TAM/SAM ceiling (Bass diffusion or logistic) (M-1).
5. **Off-by-one.** Launch-month logic is correct (`monthsSinceLaunch = month − start + 1`). B2B uses the absolute month (M-2). Viral uses the previous-month base, which is correct in itself but conceptually wrong (M-1).
6. **Circularity.** Hiring is triggered by lagged revenue, so there is no algebraic loop. Once marketing spend depends on cash or revenue (a common V1 ask: "spend 30% of revenue"), the engine needs explicit lagging or an iterative solver with convergence checks. That is also needed for interest on the average cash/debt balance.

---

## 7. What an accountant-grade engine MUST support in V1

### 7.1 Engine architecture (non-negotiable)

| # | Capability | Why |
|---|---|---|
| E1 | **Double-entry ledger core.** Every driver posts journal lines to a chart of accounts (CoA templates: startup, SME, hospital; BFRS/IFRS-aligned). P&L, BS and CF are *reports* over the ledger | Makes A = L + E true by construction instead of by plug. Fixes C-1 to C-3 |
| E2 | **Calendar and fiscal year.** Real start date, monthly periods, configurable FY (default **July–June** for Bangladesh), quarter/half/FY roll-ups, partial first period | Tax, VAT returns, board reporting |
| E3 | **Decimal money** (integer poisha / `decimal.js`), documented rounding (half-even at posting, display rounding only at render) | M-14; audit tolerance |
| E4 | **Typed metrics schema:** each series declared as *flow* (sum), *stock* (period-end), *rate* (recompute from components, never average percentages) | Correct aggregation for any period |
| E5 | **Functional vs presentation currency** (IAS 21). Store in functional currency; FX rate table by period; USD-denominated cost lines carry their own currency and FX exposure | C-8, M-6 |
| E6 | **Built-in invariant checks run on every recalculation**, failing loudly:<br>• A = L + E (each period)<br>• CF ending cash = BS cash<br>• RE roll-forward<br>• MRR roll-forward = 0 gap<br>• customers roll-forward<br>• cap table = 100% FD<br>• debt roll-forward<br>• VAT payable roll-forward | Replace the tautological "balanced" badge |
| E7 | **No silent defaults.** Explicit `null` vs `0`, a schema with units/ranges, validation errors returned to UI **and to the MCP caller** | H-7; essential for AI-driven edits |
| E8 | **Change journal / audit trail** of every input change (who/what: user, Finio bot, external MCP client), with diff, timestamp, reason and one-click revert; plus versioned scenarios | AI-driven edits must be reviewable. Also a FRC/ICAB-style audit expectation |
| E9 | **Deterministic, pure, headless engine** (same input gives the same output) callable from UI, API and MCP. Golden-file tests against reference Excel models (one per template) | Trust; regression safety (M-13) |
| E10 | **Iterative solver** for circular references (interest on average balances, % of revenue spend, DSCR-sculpted debt) with a convergence report | Hospital debt, SME overdrafts |

### 7.2 Modules by user segment

| Module | (a) Startup | (b) SME | (c) Hospital project | Notes |
|---|---|---|---|---|
| Driver-based revenue (subscriptions, usage, transactional/GMV, services, unit sales) | ✔ | ✔ | ✔ | Generic "revenue stream" objects, not hard-wired healthtech fields |
| Revenue recognition (IFRS 15): billing frequency, annual prepay, deferred revenue, setup fees, principal vs agent toggle | ✔ | ✔ | ✔ (package deals, deposits) | Fixes C-4 and H-8 |
| Collections and payables: DSO/DPO/DIO, payment terms, bad-debt % (ECL simplified, IFRS 9) | ◐ | ✔ | ✔ (insurer/corporate receivables) | |
| Inventory/COGS: purchases, stock days, consumables % | — | ✔ | ✔ (pharmacy, consumables) | |
| Headcount plan: role, start/end date, salary, annual increment, **2 festival bonuses**, PF, gratuity, employer costs, salary TDS; payroll-driven or capacity-driven (e.g. nurses per occupied bed) | ✔ | ✔ | ✔ | Replaces revenue-triggered phases (H-13) |
| OpEx: fixed, step-fixed, % of revenue, per-user, per-unit; inflation; USD-billed vendors with FX | ✔ | ✔ | ✔ | M-6 |
| Capex and fixed-asset register: asset classes, useful lives, SL/RB depreciation, **component depreciation**, disposals, impairment flag | ◐ | ✔ | ✔✔ | IAS 16 / IFRS for SMEs s.17 |
| Capitalised development (IAS 38 criteria toggle) and amortisation | ✔ | — | — | |
| Leases (IFRS 16 ROU asset and liability, or SME s.20 operating-lease expense) | ◐ | ✔ | ✔ (land/building/equipment leases) | |
| **Construction period**: S-curve capex drawdown, pre-operating costs, **interest during construction (IAS 23 capitalisation)**, commissioning date, ramp-up curves | — | — | ✔✔ | |
| Debt: term loans with **grace/moratorium**, equal-principal vs annuity, balloon, drawdown schedule, fees, floating rate (BD lending is now market-based), overdraft/working-capital line, covenants | ◐ | ✔ | ✔✔ | |
| Equity: rounds into cash and share capital, SAFEs/convertible notes (cap, discount, MFN, interest), conversion at the next round, share premium | ✔✔ | ◐ | ✔ (sponsor equity, preference shares) | Fixes C-6 |
| Cap table: shares, price per share, FD count, **pre-money option-pool shuffle**, vesting, pro-rata, **liquidation preference waterfall** (1× non-participating / participating, seniority, caps), anti-dilution (broad-based WA) | ✔✔ | — | ◐ (sponsor JV splits) | Fixes H-12 |
| Taxes: CIT with loss carry-forward, minimum tax on gross receipts, advance tax instalments, deferred tax (optional), VAT output/input/VDS per stream, turnover tax, WPPF | ✔ | ✔✔ | ✔✔ | §8 |
| Three statements plus notes: P&L (nature **and** function views), BS (current/non-current), CF (indirect **and** direct), statement of changes in equity | ✔ | ✔ | ✔ | |
| SaaS metrics pack (§5), cohort engine | ✔✔ | — | — | |
| Hospital KPIs:<br>• beds and occupancy ramp<br>• ALOS<br>• ARPOB<br>• OPD visits per day<br>• IPD admissions<br>• OT utilisation<br>• diagnostic test volumes<br>• payer mix (cash / corporate / insurance)<br>• consultant revenue-share (principal/agent)<br>• staff-to-bed ratios<br>• break-even occupancy | — | — | ✔✔ | |
| Project appraisal:<br>• project and equity IRR (XIRR on dated flows)<br>• NPV at WACC/hurdle<br>• simple and discounted payback<br>• **DSCR** (min/avg), LLCR, ICR<br>• debt sizing to target DSCR<br>• terminal value (Gordon / exit multiple) | ◐ (valuation) | ◐ | ✔✔ | |
| Scenarios and sensitivity: named scenarios as diffs; tornado; 2-D data tables (e.g. occupancy × ARPOB on IRR); break-even solver ("goal seek"); optional Monte Carlo | ✔ | ✔ | ✔✔ | |
| Budget vs actuals: import trial balance / GL (Excel/CSV, Tally, QuickBooks, Xero), variance analysis, rolling re-forecast | ◐ | ✔✔ | ✔ (post-opening) | Core for "CEO/CFO runs the business" |
| Consolidation (multi-entity, intercompany elimination) | — | ◐ | ◐ (hospital + diagnostic + pharmacy entities) | V1.x |
| Exports: investor-grade XLSX with **live formulas**, PDF board pack, bank-loan appraisal format | ✔ | ✔ | ✔✔ | Banks in BD expect projected statements, DSCR and a security/collateral summary |

Legend: ✔✔ critical, ✔ required, ◐ nice to have in V1, — not needed.

### 7.3 Hospital project: minimum viable model (worked structure)

1. **Timeline:** land acquisition → construction (e.g. 24–36 months, S-curve) → commissioning → phased bed opening (e.g. 50% beds in Y1, 100% in Y3).
2. **Capex:**
   - land (not depreciated)
   - building and civil works (≈40–50-year life)
   - MEP (≈15–20 years)
   - medical equipment (5–10 years; high-end imaging may be leased)
   - IT/HIS (3–5 years)
   - furniture (≈10 years)
   - pre-operating costs
   - import duties, AIT/AT and other non-recoverable taxes capitalised into asset cost
   - contingency %
3. **Funding:** sponsor equity, term loan (draw against capex), grace period = construction + N months, then quarterly instalments. IDC capitalised until commissioning, expensed afterwards. Working-capital facility.
4. **Operations:**
   - IPD: beds × occupancy × 365 × ARPOB
   - OPD: visits/day × fee × consultant share
   - diagnostics: tests × price × reagent %
   - pharmacy: Rx × margin
   - staff by ratio, utilities per bed, consumables % revenue, maintenance % of equipment cost
5. **Outputs:**
   - project IRR and equity IRR
   - NPV
   - payback
   - DSCR by year (banks typically want ≥ 1.2–1.5×; confirm per lender)
   - break-even occupancy
   - three statements over 10–15 years (not 5)
   - sensitivity on occupancy, ARPOB, capex overrun and construction delay

The PoC horizon is limited to `projectionYears 1–20` in months with no annual mode, and it has no capex, debt or IRR. **The engine cannot model this case at all today.**

---

## 8. Standards and Bangladesh compliance that matter

> Rates and thresholds change with each Finance Act. Every rate below must be a **dated, editable parameter table** in Finio, maintained by the team and reviewed by a Bangladeshi tax advisor/CA before launch. Items marked *(verify)* are from auditor knowledge, not re-confirmed against the FY2025-26/FY2026-27 Finance Acts for this report.

| Area | Standard / law | What Finio must do |
|---|---|---|
| Financial reporting framework | **Financial Reporting Act 2015 / Financial Reporting Council (FRC)**: IFRS as issued by IASB adopted in Bangladesh; full IFRS for public-interest entities; non-PIE entities may use **IFRS for SMEs** *(verify current FRC notification and PIE thresholds)*. Companies Act 1994: annual audited accounts filed with RJSC | Template per framework: "Full IFRS" vs "IFRS for SMEs" (affects leases, development costs, borrowing costs and revenue presentation) |
| IFRS for SMEs | **Third edition (IASB, Feb 2025), effective 1 Jan 2027.** It aligns revenue (Section 23) to the IFRS 15 five-step model and adds fair-value guidance | V1 projections for FY2027+ should follow the 3rd-edition revenue model |
| Revenue | IFRS 15 (principal vs agent, contract liabilities, variable consideration) | Per-stream recognition settings (C-4, H-8) |
| PPE, borrowing costs, leases, intangibles, impairment | IAS 16, IAS 23, IFRS 16, IAS 38, IAS 36 (and SME sections 17, 25, 20, 18, 27) | Asset register, IDC capitalisation, lease toggle, IAS 38 criteria |
| Income tax | **Income Tax Act 2023** (replaced ITO 1984). Income year July–June. Non-listed company rate **27.5%** in recent years, with conditional lower rates tied to banking-channel compliance in some years *(verify)*. **Minimum tax on gross receipts** (≈0.6–1% depending on entity/year) *(verify)*. Advance tax instalments. **Business-loss carry-forward (6 years, no carry-back)** *(verify)*. Specific exemptions: e.g. ICT/ITES/software income listed in the Sixth Schedule exempt until **30 June 2027**, subject to conditions and a narrowed list since FY2024-25 *(verify for Finio and for clients)* | CIT engine: taxable profit adjustments (depreciation per tax schedule vs book, which creates deferred tax), loss pool, minimum-tax floor, instalments → cash |
| VAT | **VAT & Supplementary Duty Act 2012**: standard **15%**, reduced rates (5 / 7.5 / 10%), exemptions (many health services), **VDS (VAT deducted at source)** by withholding entities, **turnover tax 4%** below the registration threshold (≈৳3 Cr turnover; enlistment ≈৳50 lakh) *(verify)*. Monthly Mushak returns | VAT per revenue/cost line: output VAT, input credit eligibility, VDS receivable, VAT payable roll-forward, monthly cash settlement |
| Withholding | TDS on salaries, contractors, rent, professional fees; AIT on imports (capex), via ITA 2023 deduction-at-source provisions | Vendor-level TDS %. Creditable vs final tax treatment |
| Labour costs | **Bangladesh Labour Act 2006 / Labour Rules 2015**: festival bonuses (two per year for eligible workers), provident fund, gratuity, **WPPF 5% of net profit** for qualifying companies (threshold based on paid-up capital or fixed assets; relevant for hospitals) *(verify applicability)* | Payroll module with BD statutory items |
| Audit evidence | ICAB **Document Verification System (DVS)** for audited statements submitted to NBR/banks | Export formats an auditor or bank can tie out |
| Foreign investment / instruments | Share issuance via RJSC; foreign equity inward remittance through banking channel; foreign loans/convertibles need Bangladesh Bank/BIDA approval; BSEC Alternative Investment Rules for VC funds. SAFEs are not a standard local instrument *(verify)* | Cap-table instrument library should flag "BD-enforceable" vs "offshore holdco" structures |
| Hospital licensing | DGHS licence, environmental clearance, fire, etc. | Pre-operating cost checklist (cost lines, not compliance advice) |

---

## 9. Recommendations: from PoC to V1 engine

1. **Rebuild, don't patch.** Write a new `@finio/engine` package (TypeScript or a Rust/WASM core) with: drivers → journal entries → ledger → statements → metrics. The PoC's 60+ hard-wired healthtech fields become one **template** (the "Digital Health Startup" template) on top of generic revenue/cost/headcount/asset/financing objects.
2. **Ship the invariant suite first** (E6): A = L + E, cash tie-out, RE roll-forward, MRR roll-forward, users roll-forward, VAT roll-forward, debt roll-forward, cap table = 100%. Run them on every MCP/API mutation and return violations to the AI caller.
3. **Golden models.**
   - Build 3 reference Excel models by hand (SaaS startup, trading SME, 150-bed hospital).
   - Have a practising CA review them.
   - Make the engine match them to the poisha in CI.
4. **One currency truth** (E5) and **no `||` defaults** (E7). These two classes of bug are the most dangerous once an AI agent edits the model through MCP: the agent sets `0` or switches currency and silently gets a different business.
5. **Every input carries metadata:** unit, currency, period type, valid range, source/benchmark, last editor (user / Finio bot / external MCP client). That lets the MCP tools expose self-describing, validated operations (`set_driver`, `add_revenue_stream`, `add_loan`, `add_funding_round`, `run_scenario`, `explain_metric`).
6. **Explainability.** Each output cell can return its formula, inputs and journal lines ("why is March cash −৳2.1 Cr?"). This is required for the in-house Finio bot to answer CFO questions truthfully.
7. **Fix the PoC only if it stays public before V1:** C-4, C-5, H-4, H-5, H-7, C-8 (hide the USD toggle), and **remove or label the three statement views as "illustrative"** (C-1 to C-3).

---

## 10. Appendix: harness outputs (abridged)

```
Telemedicine-First, 60 m:   teleRevenue 10,944,263   doctorPayouts expensed 38,802,388
                             profit WITH tele −305,298,331 vs WITHOUT −107,268,876
Maintenance:                 development 9,000,000   maintenance 0
Doctor supply M60:           patients 21,291  doctors 27,244  utilisation 0.9%
Cost shares (Tele-First):    doctor CAC 36.3%  marketing 25.1%  salaries 15.9%  doctor payouts 10.2%
Zero inputs:                 premiumRate 0 → premiumUsers 2,980 (100%); adDisplayRate 0 → ad revenue 35,765
Support cost omitted:        13,384,630 (SaaS-First, 60 m) in COGS but not in totalCosts
USD invariance (×120):       SaaS-First costs +1,258%; Tele-First +2,855%; phase 2 never reached
MRR waterfall gap:           M12 −1,650; M36 −20,146; M60 −62,395
Advanced metrics M36:        Rule of 40 −152.3 (MoM 5.6% used; YoY actual 120%); magic 3.16; payback 1.87 mo
CAC (SaaS-First 36 m):       input 450 | engine 5,930 | true blended 3,517 | paid 3,750 | UI tab 422
Cap table pre-seed 1.5Cr@3.5Cr pre + 10% ESOP: investor 27.00% (implied post 5.56 Cr)
Exit 3 Cr pro-rata:          investor 0.81 Cr (0.54×); unissued ESOP paid 0.30 Cr
Unit tests:                  calculations.test.ts 10 failed / 36; scenarios.test.ts 63 passed
```

Harness source (throwaway, outside the repo): `/private/tmp/claude-501/-Users-tanvirhossain-Documents-000-office-umr-business-model/b6d078f5-6a47-4db4-9b2c-9f68eb0d00d1/scratchpad/audit/audit.ts`, `audit2.ts`, `audit3.ts`.
