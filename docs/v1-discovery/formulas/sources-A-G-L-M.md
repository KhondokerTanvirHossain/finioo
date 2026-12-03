# Phase 3 sources: domains A, G, L, M

| | |
|---|---|
| **Scope** | `FORMULA-CATALOGUE.md` domains A (engine rules, 39), G (statements and integrity, 25), L (scenarios, sensitivity, goal seek, plan vs actual, 22), M (display and formatting, 15): 101 entries |
| **Brief** | `SOURCES-BRIEF.md` |
| **Accessed** | All sources accessed 2026-10-21 unless stated |
| **Result** | 37 CONFIRMED · 8 CORRECTED · 2 CONFLICT · 54 NO AUTHORITY (45 are engine rules where no outside standard can exist; 9 are rules where an outside authority would be expected but none was found) |

**How to read the verdicts.**
- **NO AUTHORITY (engine)** means the rule is a design choice about how the Finioo engine behaves, such as undo or the formula grammar. No standard-setter writes rules like this, so it cannot be "confirmed". It is UNVERIFIED by definition. The best secondary source is the competitor teardown already cited in the catalogue. Proof comes from the property and metamorphic tests (Rev3 §4), not from a citation.
- **NO AUTHORITY (gap)** means an outside authority should exist, but none was found or none could be read this session. The best secondary source is given, and the entry is marked UNVERIFIED.
- **Amendment** means the source does not contradict the catalogue, but reading it exposed a defect or ambiguity that should be fixed in Phase 4. Amendments are not counted as CORRECTED.

**Limits of this session (please read).**
1. **IFRS full text.** The text of IAS 1, IAS 7, IAS 8, IAS 21, IAS 32, IAS 34 and IFRS 10 was read from the EU-endorsed text (Commission Regulation (EU) 2023/1803, Annex), which reproduces the IASB text word for word. ifrs.org standard PDFs require a login.
2. **IFRS 18.** The IFRS 18 text itself is gated. IFRS 18 is evidenced by an IASB staff paper on ifrs.org (May 2024), KPMG, ACCA and, for paragraph 118, BDO (secondary). IFRS 18 paragraph numbers other than 118 are therefore not quoted. **Re-check against the standard before Phase 4 signs off.**
3. **IFRS for SMEs.** Section 7 and Section 30 were read from the IFRS Foundation's third-edition (2025) educational modules, which reproduce the full section text. Sections 3, 4, 5 and 6 were read from the 2015-edition modules, because the third-edition modules for those sections are not yet published. The quoted paragraphs were not changed in substance by the 2025 edition, as far as can be seen, but this is not verified.
4. **Web search ran out.** The shared web-search budget was used up mid-session. Three things could not be retrieved:
   - the CIMA *Official Terminology* text (the variance definitions below come from secondary tutor material);
   - the ICAEW Financial Modelling Code (its URL returned 404; the FAST Standard was used instead);
   - bdlaws.minlaw.gov.bd, which timed out. As a result, the General Clauses Act 1897 and Companies Act 1994 definitions of "financial year" are unverified.
5. **Bangladesh fiscal-year change.** On 17 Aug 2026 the cabinet decided to move to an April–March fiscal year. This is reported by two national newspapers; the Cabinet Division press release itself was not retrieved. See A-02.

---

## 1. Summary table

| ID | Name | Verdict | Primary source |
|---|---|---|---|
| A-01 | Period calendar | CONFIRMED | FAST Standard 02c, §1.01 "consistent time ruler"; Excel EOMONTH |
| A-02 | Fiscal year | **CONFLICT · FOUNDER DECISION** | ITA 2023 s.2(15) (July–June today) vs cabinet decision 17 Aug 2026 (April–March from FY2028-29) |
| A-03 | One timeline, mixed display granularity | CONFIRMED | FAST §1.01 "primary time rulers span secondary rulers" |
| A-04 | Partial first period | CONFIRMED | FAST glossary "partial period factor" |
| A-05 | Period offset (lag) reference | NO AUTHORITY (engine) | (FAST corkscrew supports the stock rule) |
| A-06 | Self-reference must be explicit | NO AUTHORITY (engine) | — |
| A-07 | Date-range aggregation | CONFIRMED (+ amendment) | IAS 34.20 (financial year to date) |
| A-08 | Named variables, dimension matching | NO AUTHORITY (engine) | — |
| A-09 | Lookup and absolute reference | NO AUTHORITY (engine) | — |
| A-10 | Precedence ladder | NO AUTHORITY (engine) | — |
| A-11 | Blank is not zero | CONFIRMED (+ parity note) | Excel AVERAGE remarks |
| A-12 | Division guard | CONFIRMED (+ export note) | Microsoft Learn, floating-point article (no infinities; #DIV/0!) |
| A-13 | Operators and conditionals | CONFIRMED (+ amendment) | Excel "Calculation operators and precedence" |
| A-14 | Typed series and time roll-up | CONFIRMED | IAS 1.10; IAS 1.51(c) |
| A-15 | Ratios aggregate as ratio of totals | NO AUTHORITY (engine) | — |
| A-16 | Breakdown totals | NO AUTHORITY (engine) | — |
| A-17 | Import aggregation | NO AUTHORITY (engine) | — |
| A-18 | Spreading an annual amount | NO AUTHORITY (gap) (+ amendment) | — |
| A-19 | Amount-by-frequency | CONFIRMED | IAS 1.27–28 (moving to IAS 8 under IFRS 18) |
| A-20 | Entry patterns | NO AUTHORITY (engine) | — |
| A-21 | Fill series | NO AUTHORITY (engine) | — |
| A-22 | Top-down allocation | NO AUTHORITY (engine) | — |
| A-23 | Actuals vs forecast | NO AUTHORITY (engine) | (IAS 8.36 by analogy) |
| A-24 | Missing-formula warning | NO AUTHORITY (engine) | — |
| A-25 | Opening seam after last actual | NO AUTHORITY (engine) | (FAST corkscrew) |
| A-26 | Run-rate seed | NO AUTHORITY (engine) | — |
| A-27 | Posting precision and rounding (FD-01) | CONFIRMED (+ implementation warning) | Excel ROUND; ISO 4217 (BDT minor unit 2) |
| A-28 | Allocation remainder | NO AUTHORITY (gap) | — |
| A-29 | Circularity detection | CONFIRMED | Excel circular-reference article; FAST 1.01-11 |
| A-30 | Iterative solver for declared circularity | **CONFLICT · FOUNDER DECISION** | FAST 1.01-11 (never) vs Excel iteration (100 / 0.001) |
| A-31 | Determinism | NO AUTHORITY (engine) | — |
| A-32 | Money and unit typing | CONFIRMED | IAS 21.8–9, 17 |
| A-33 | Zero equals absent | NO AUTHORITY (engine) | — |
| A-34 | Scale and currency invariance | NO AUTHORITY (engine) | — |
| A-35 | Operation log, undo, replay | NO AUTHORITY (engine) | — |
| A-36 | Identity failure handling | NO AUTHORITY (engine) | — |
| A-37 | Explain any number | NO AUTHORITY (engine) | — |
| A-38 | Model-size budget | NO AUTHORITY (engine) | — |
| A-39 | Weekly / 13-week cash view | NO AUTHORITY (engine) | — |
| G-01 | Double-entry posting core | NO AUTHORITY (engine) | (IAS 32.11 equity as residual supports the outcome) |
| G-02 | Trial balance | NO AUTHORITY (engine) | — |
| G-03 | Chart of accounts and mapping | CONFIRMED | IAS 1.54, 82, 85; IFRS 18 "other" labels |
| G-04 | Income statement structure | **CORRECTED** | IFRS 18 categories and required subtotals (IASB staff paper) |
| G-05 | EBITDA | **CORRECTED** | IFRS 18.118 (via BDO, secondary) |
| G-06 | Expenses by function and nature | CONFIRMED | IAS 1.99, 104; IFRS 18 specified expenses by nature |
| G-07 | Balance sheet structure | CONFIRMED | IAS 1.54, 60, 66, 69; SME 4.4 |
| G-08 | Retained earnings | CONFIRMED | IAS 1.106(d); SME 6.5 |
| G-09 | Statement of changes in equity | CONFIRMED (+ amendment) | IAS 1.106 |
| G-10 | Balance check | CONFIRMED | IAS 32.11 (equity = residual) |
| G-11 | Cash flow statement, indirect | **CORRECTED** | IAS 7.18(b), 20; IFRS 18 amendment (start from operating profit); SME 7.7–7.8 |
| G-12 | Cash flow statement, direct | CONFIRMED | IAS 7.18(a), 19 |
| G-13 | Interest and dividends in cash flow | **CORRECTED** (SME half) | IFRS 18 amendments to IAS 7 (KPMG); SME 7.14–7.16 |
| G-14 | Cash tie-out | **CORRECTED** | IAS 7.28, 45; SME 7.13, 7.20 |
| G-15 | Net income agrees across statements | **CORRECTED** | IFRS 18 amendment to IAS 7 (operating profit start) |
| G-16 | Free cash flow | NO AUTHORITY (gap) | (IASB staff / ACCA: FCF is a cash-flow measure, not an MPM) |
| G-17 | Opening balance sheet (FD-05) | CONFIRMED | IAS 32.11 |
| G-18 | Opening rows derived | NO AUTHORITY (engine) | — |
| G-19 | Pre-revenue months | NO AUTHORITY (engine) | — |
| G-20 | Generic roll-forward invariant | CONFIRMED | FAST "corkscrew" rule (§2.02) |
| G-21 | Aggregation identity | CONFIRMED | IAS 1.10; IAS 34.20 |
| G-22 | Hard identity list | NO AUTHORITY (engine) | — |
| G-23 | Functional / presentation currency (FD-15) | CONFIRMED | IAS 21.38–41, 55, 57; SME 30.18–30.19 |
| G-24 | FX rate path | CONFIRMED (drift UNVERIFIED) | IAS 21.39–40; Bangladesh Bank rate page |
| G-25 | Consolidation | CONFIRMED | IFRS 10 B86 |
| L-01 | Scenario as overrides | NO AUTHORITY (engine) | — |
| L-02 | Frozen snapshots | NO AUTHORITY (engine) | — |
| L-03 | Merging a scenario | NO AUTHORITY (engine) | — |
| L-04 | Scenario comparison | NO AUTHORITY (engine) | — |
| L-05 | Stress multipliers | NO AUTHORITY (engine) | — |
| L-06 | Default downside cases | NO AUTHORITY (gap) | — |
| L-07 | Scenario timing shift | NO AUTHORITY (engine) | — |
| L-08 | Toggle items | NO AUTHORITY (engine) | — |
| L-09 | Tornado sensitivity | NO AUTHORITY (gap) | — |
| L-10 | Two-way data table | CONFIRMED | Excel "Calculate multiple results by using a data table" |
| L-11 | Goal seek | CONFIRMED (+ amendment) | Excel Goal Seek article |
| L-12 | Preview sliders | NO AUTHORITY (engine) | — |
| L-13 | Monte Carlo | NO AUTHORITY (gap) | — |
| L-14 | Tagged plan adjustments | NO AUTHORITY (engine) | — |
| L-15 | Budget vs actual variance | NO AUTHORITY (gap) | (CIMA sign convention, secondary) |
| L-16 | Price, volume and mix variance | **CORRECTED** | CIMA/ACCA sales-variance hierarchy (secondary tutor texts) + algebra |
| L-17 | Month in progress | NO AUTHORITY (engine) | — |
| L-18 | Reforecast after a close | CONFIRMED | IAS 8.34, 36, 38 (by analogy) |
| L-19 | Rolling the plan start | NO AUTHORITY (engine) | — |
| L-20 | Mapping imported actuals | NO AUTHORITY (engine) | — |
| L-21 | Trend comparisons | NO AUTHORITY (engine) | — |
| L-22 | Pricing test | NO AUTHORITY (gap) (+ amendment) | — |
| M-01 | Lakh and crore for BDT | CONFIRMED (+ locale warnings) | CLDR 47 en-IN / bn `#,##,##0.###`; UTS #35 |
| M-02 | International grouping | CONFIRMED | CLDR 47 `en` |
| M-03 | One compact style per view | NO AUTHORITY (engine) | (Bangladesh Bank practice supports) |
| M-04 | Bangla digits | CONFIRMED (+ default warning) | Unicode UCD U+09E6–09EF; CLDR `beng` |
| M-05 | Parsing lakh, crore, Bangla numbers | NO AUTHORITY (gap), partial | CLDR RBNF `bn` (লাখ, কোটি) |
| M-06 | Negative numbers | CONFIRMED | IAS 1.102–103 illustrative layouts |
| M-07 | Display rounding | CONFIRMED | IAS 1.51(e), 53; SME 3.23(e); Excel "precision as displayed" warning |
| M-08 | Period and date labels | CONFIRMED (+ warnings) | Bangladesh Bank publications (FY26; 19/10/2026); CLDR en-IN `dd/MM/yy` |
| M-09 | Stocks and flows in period columns | CONFIRMED | IAS 1.10, 51(c) |
| M-10 | Percentages, multiples, n/a | NO AUTHORITY (engine) | — |
| M-11 | Currency symbol and code | CONFIRMED | ISO 4217 (BDT, 050, 2); Unicode U+09F3 |
| M-12 | Scale selector | CONFIRMED | IAS 1.53; Bangladesh Bank "(BDT in crore)" |
| M-13 | Units in messages | NO AUTHORITY (engine) | — |
| M-14 | Favourable / unfavourable colours | NO AUTHORITY (engine) | — |
| M-15 | Lakh/crore in Excel exports | **CORRECTED** | Excel number-format guidelines (Microsoft) + SumProduct (secondary) |

---

## 2. Source register

| Code | Document | Publisher | URL |
|---|---|---|---|
| EU-IAS | IAS 1, IAS 7, IAS 8, IAS 21, IAS 32, IAS 34, IFRS 10 (EU-endorsed text, word-for-word IASB text) in Commission Regulation (EU) 2023/1803, Annex | EU / IASB | https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803 |
| IFRS18-SP | "IFRS 18 Presentation and Disclosure in Financial Statements", IASB staff paper AP8, IFCG meeting, May 2024 | IFRS Foundation | https://www.ifrs.org/content/dam/ifrs/meetings/2024/may/ifcg/ap8-iasb-update-ifrs18-presentation-disclosure-financial-statements.pdf |
| IFRS18-KPMG | "IFRS 18 changes to the statement of cash flows" (2026) | KPMG US | https://kpmg.com/us/en/articles/2026/ifrs-18-changes-statement-cash-flows.html |
| IFRS18-ACCA | "IFRS 18" SBR technical article | ACCA | https://www.accaglobal.com/us/en/student/exam-support-resources/professional-exams-study-resources/strategic-business-reporting/technical-articles/ifrs-18.html |
| IFRS18-BDO | "IFRS 18 requires detailed disclosure about management-defined performance measures" (secondary; read via search extract) | BDO Australia | https://www.bdo.com.au/en-au/blogs/corporate-reporting/ifrs-18-detailed-disclosure-about-management-defined-performance-measures |
| SME-7 | IFRS for SMEs (3rd ed., Feb 2025) Educational Module 7, Statement of Cash Flows (full text of Section 7) | IFRS Foundation | https://www.ifrs.org/content/dam/ifrs/supporting-implementation/smes/2025-modules/module-7.pdf |
| SME-30 | IFRS for SMEs (3rd ed.) Educational Module 30, Foreign Currency Translation | IFRS Foundation | https://www.ifrs.org/content/dam/ifrs/supporting-implementation/smes/2026-modules/module-30.pdf |
| SME-3/4/5/6 | IFRS for SMEs (2015) Modules 3, 4, 5, 6 (2015-edition text) | IFRS Foundation | https://www.ifrs.org/content/dam/ifrs/supporting-implementation/smes/module-03.pdf (likewise -04, -05, -06) |
| IFRS-BD | Bangladesh jurisdiction profile (updated 31 Jul 2026) | IFRS Foundation | https://ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/bangladesh |
| XBRL-BD | "Bangladesh moves to adopt IFRS 18 and sustainability disclosure standards" (26 Apr 2026) | XBRL International | https://www.xbrl.org/news/bangladesh-moves-to-adopt-ifrs-18-and-sustainability-disclosure-standards/ |
| XL-ROUND | ROUND function | Microsoft | https://support.microsoft.com/en-us/office/round-function-c018c5d8-40fb-4053-90b1-b3e7f61a213c |
| XL-OPS | Calculation operators and precedence in Excel | Microsoft | https://support.microsoft.com/en-us/office/calculation-operators-and-precedence-in-excel-48be406d-4975-4d31-b2b8-7af9e0e2878a |
| XL-AVG | AVERAGE function | Microsoft | https://support.microsoft.com/en-us/office/average-function-047bac88-d466-426c-a32b-8f33eb960cf6 |
| XL-CIRC | Remove or allow a circular reference | Microsoft | https://support.microsoft.com/en-us/office/remove-or-allow-a-circular-reference-in-excel-8540bd0f-6e97-4483-bcf7-1b49cd50d123 |
| XL-PREC | Change formula recalculation, iteration, or precision | Microsoft | https://support.microsoft.com/en-us/office/change-formula-recalculation-iteration-or-precision-in-excel-73fc7dac-91cf-4d36-86e8-67124f6bcce4 |
| XL-FP | Floating-point arithmetic may give inaccurate result in Excel (ms.date 2026-03-30) | Microsoft Learn | https://learn.microsoft.com/en-us/office/troubleshoot/excel/floating-point-arithmetic-inaccurate-result |
| XL-GS | Use Goal Seek to find the result you want by adjusting an input value | Microsoft | https://support.microsoft.com/en-us/office/use-goal-seek-to-find-the-result-you-want-by-adjusting-an-input-value-320cb99e-f4a4-417f-b1c3-4f369d6e66c7 |
| XL-DT | Calculate multiple results by using a data table | Microsoft | https://support.microsoft.com/en-us/office/calculate-multiple-results-by-using-a-data-table-e95e2487-6ca6-4413-ad12-77542a5ea50b |
| XL-NF | Review guidelines for customizing a number format | Microsoft | https://support.microsoft.com/en-us/office/review-guidelines-for-customizing-a-number-format-c0a1d1fa-d3f4-4018-96b7-9c9354dd99f5 |
| XL-EOM | EOMONTH function | Microsoft | https://support.microsoft.com/en-us/office/eomonth-function-7314ffa1-2bc9-4005-9d66-f49db127d628 |
| SUMPRODUCT | "Knowing When Your Number's Up" (secondary) | SumProduct | https://sumproduct.com/thought/number-formatting |
| CLDR | CLDR 47.0.0 JSON: `cldr-numbers-full/main/{en-IN,bn,en}/numbers.json` and `currencies.json`, `cldr-dates-full/.../ca-gregorian.json`, `cldr-core/availableLocales.json`, `supplemental/currencyData.json`, `likelySubtags.json`, `numberingSystems.json` | Unicode CLDR | https://github.com/unicode-org/cldr-json/tree/47.0.0/cldr-json |
| CLDR-RBNF | CLDR rule-based number format, Bengali (`common/rbnf/bn.xml`, main branch) | Unicode CLDR | https://github.com/unicode-org/cldr/blob/main/common/rbnf/bn.xml |
| TR35 | UTS #35 Part 3 Numbers, §3 Number Format Patterns | Unicode | https://www.unicode.org/reports/tr35/tr35-numbers.html |
| UCD | UnicodeData.txt and NamesList.txt | Unicode | https://www.unicode.org/Public/UCD/latest/ucd/ |
| ISO4217 | ISO 4217 List One (published 2026-09-17) | SIX (ISO 4217 maintenance agency) | https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/lists/list-one.xml |
| ITA23 | Income Tax Act 2023, Authentic English Text (Gazette, 16 Oct 2025) | NBR | https://nbr.gov.bd/uploads/acts/Income_tax_act_2023.pdf |
| FE-FY | "Bangladesh to adopt April-March financial year from 2028-29" (17 Aug 2026) | The Financial Express | https://thefinancialexpress.com.bd/bangladesh/bangladesh-to-adopt-april-march-financial-year-from-2028-29 |
| PA-FY | "Govt changes fiscal year to 1 Apr - 31 Mar" (17 Aug 2026) | Prothom Alo English | https://en.prothomalo.com/bangladesh/government/ik06bclc4e |
| BB-MEI | Major Economic Indicators: Monthly Update, June 2026 | Bangladesh Bank, Monetary Policy Dept | https://www.bb.org.bd/pub/monthly/selectedecooind/2026_june.pdf |
| BB-FX | Exchange Rate of Taka (19 Oct 2026) | Bangladesh Bank | https://www.bb.org.bd/en/index.php/econdata/exchangerate |
| FAST | The FAST Standard 02c, July 2019 | FAST Standard Organisation | https://fast-standard.org/wp-content/uploads/2019/10/FAST-Standard-02c-July-2019.pdf |
| VAR-2 | CIMA P1 "Sales mix and quantity variances" notes (secondary) | ACOWtancy | https://www.acowtancy.com/textbook/cima-p1/standard-costing/sales-mix-and-quantity-variances/notes |
| ICU-test | Node 24.6.0, ICU 77.1, CLDR 47.0: `Intl.NumberFormat` / `DateTimeFormat` output (run 2026-10-21) | Local test | — |

---

## 3. Domain A: engine rules

### A-01 Period calendar
- **Source:**
  - FAST, §1.01: *"each worksheet in the model should have an identical time axis. This means each worksheet uses the same column for the start of the time ruler and each time ruler should run to the same length."*
  - XL-EOM: EOMONTH *"Returns the serial number for the last day of the month that is the indicated number of months before or after start_date"*. This is the parity formula for `D(t) = DAY(EOMONTH(start, 0))`.
- **Verdict:** CONFIRMED. One monthly ruler with real dates is what FAST prescribes. The 180-month cap is a product limit and has no external authority.
- **Bangladesh note:** None.

### A-02 Fiscal year · CONFLICT · FOUNDER DECISION
- **Sources:**
  - ITA23 s.2(15): *"'income year' means the financial year immediately preceding the assessment year and includes— (a) the period beginning with the date of setting up of a business and ending with the thirtieth day of June…"*
  - ITA23 s.2(15)(f): *"in the case of bank, insurance or finance company or any subsidiary thereof, the period of 12 months commencing from the first day of January"*. Its proviso lets the DCT approve a different 12-month period for subsidiaries of foreign parents.
  - FE-FY (17 Aug 2026): *"The 2027-28 fiscal year will run nine months, from July to March, as a transition… the new April-March cycle begins in 2028-29."* Amendments to the Constitution and the General Clauses Act 1897 are still required. A committee that includes Bangladesh Bank and NBR "will determine the next steps".
  - PA-FY (17 Aug 2026): *"From the 2028–29 fiscal year, all government activities will begin according to the new fiscal year (April–March)."*
  - General Clauses Act 1897 s.3 "financial year" (July–June) could not be read; bdlaws timed out. UNVERIFIED.
- **Verdict:** CONFLICT.
  1. The catalogue's July–June default for BDT models is right under the law as it stands today.
  2. The government has decided to move to April–March from FY2028-29, with a 9-month FY2027-28 (Jul 2027–Mar 2028).
  3. It is not yet enacted, and neither source says whether the income-tax "income year" moves with it.
  4. Banks, insurers and finance companies (and their subsidiaries) already use a January–December income year, so a "BDT ⇒ July–June" default is wrong for them.
  5. Every hospital model (10–15 years) and every SaaS model longer than 18 months will cross the change if it happens.
- **Options:**
  - (a) Keep a fixed `fiscal_start_month`.
  - (b) Make the fiscal calendar a dated list of fiscal years. This allows one short year, so a 9-month FY2027-28 can be modelled. It also lets A-07 (YTD), G-21 (aggregation), M-08 (labels) and annualised tax work on irregular years.
  - (c) Option (b), plus a "Bangladesh statutory calendar" preset that the team updates when the law is enacted.
- **Recommendation:** (b) now, so the engine never assumes 12 months per fiscal year, with (c) as the BDT default. Until enactment, the preset stays July–June, shows a banner, and defaults to January–December for bank, insurance and finance-company entities.
- **Bangladesh note:** Watch for the Finance Act 2027 and NBR guidance on the income year.

### A-03 One timeline, mixed display granularity
- **Source:** FAST, §1.01: *"ensure that the primary time ruler encompasses the higher-resolution time period such that summarisation of data from both periods can be effected more easily."*
- **Verdict:** CONFIRMED. FAST allows two resolutions but requires a path for summarising across them. Finioo goes further by computing monthly throughout, which makes the summarisation exact.

### A-04 Partial first period
- **Source:** FAST glossary: *"Flags contain values of either 0s or 1s only… If a timing component contains values other than 0s and 1s it should be referred to as a partial period factor."* FAST also says *"Use timing flags (or if required, partial period factors, a.k.a. PPFs)… universally."*
- **Verdict:** CONFIRMED. `share(t) = days_active/D(t)` is a FAST partial period factor.

### A-07 Date-range aggregation (TTM, YTD, QTD, trailing N)
- **Source:** EU-IAS, IAS 34.20(b): *"statements of profit or loss and other comprehensive income for the current interim period and cumulatively for the current financial year to date"*.
- **Verdict:** CONFIRMED. YTD runs from the start of the entity's financial year, not the calendar year, as the catalogue says.
- **Amendment:** `trailing_avg_N(t) = Σ X[t−N … t−1] / N` excludes month t, while TTM includes it, and A-26 (the run-rate seed) averages the N months *ending at* LastClose, which includes it. Pick one convention: inclusive windows everywhere, with an explicit `[t−1]` when the caller wants to exclude the current month.
- **Bangladesh note:** YTD must handle a 9-month transition year (see A-02).

### A-11 Blank is not zero
- **Source:** XL-AVG remarks: text, logical values and empty cells *"those values are ignored; however, cells with the value zero are included."*
- **Verdict:** CONFIRMED. Excel does exactly this: blanks are excluded from AVERAGE and counted as 0 in arithmetic.
- **Parity note:** Two Finioo rules deliberately differ from Excel, and the Excel export must make the difference visible:
  1. A comparison with `null` returns `null`. In Excel a blank compares as 0 or "".
  2. A required driver that is `null` raises an error. Excel silently uses 0.
- **Bangladesh note:** None.

### A-12 Division guard
- **Source:** XL-FP: *"Excel doesn't support infinities, rather, it gives a #DIV/0! error in these cases."*
- **Verdict:** CONFIRMED on the principle that a ratio with a zero denominator is never infinity and never 0. The `null`/"n/a" choice is Finioo's.
- **Export note:** Exported formulas must wrap the division, `=IF(den=0,"n/a",num/den)`. Otherwise Excel shows #DIV/0! where Finioo shows n/a.

### A-13 Operators and conditionals
- **Source:** XL-OPS precedence table: *"– Negation (as in –1); % Percent; ^ Exponentiation; * and / …"*. The same page: *"If a formula contains operators with the same precedence… Excel evaluates the operators from left to right."*
- **Verdict:** CONFIRMED. Excel evaluates `2^3^2` as 64, left to right.
- **Amendment:** Excel also ranks unary negation *above* `^`, so `=-2^2` is 4 in Excel, while mathematics and most programming languages give −4. Extend the bracket rule: reject a unary minus applied directly to a `^` expression (`-x^2`) unless it is bracketed.

### A-14 Typed series and time roll-up
- **Source:**
  - EU-IAS, IAS 1.10: *"(a) a statement of financial position as at the end of the period; (b) a statement of profit or loss and other comprehensive income for the period"*.
  - IAS 1.51(c): *"the date of the end of the reporting period or the period covered"*.
- **Verdict:** CONFIRMED. Stocks are stated *as at* the period end (the last month's value) and flows *for the period* (the sum). The "average" and "rate" types are engine rules.

### A-18 Spreading an annual amount into months · NO AUTHORITY (gap)
- **Source:** None authoritative. The FAST guidance on partial period factors (A-04) is closest. The secondary sources are the competitor docs cited in the catalogue.
- **Verdict:** NO AUTHORITY. UNVERIFIED.
- **Amendment:** "`annual / 365 × D(t)` (366 in a leap year)" does not say *which* year is meant. A July–June fiscal year contains the following February, so FY2027-28 has 366 days. With a fixed 365 the twelve months do not add back to the annual amount. Use `monthly(t) = annual × D(t) / Σ D(months covered)`, which sums exactly to the annual amount for any calendar, including a 9-month transition year.

### A-19 Amount-by-frequency
- **Sources:**
  - EU-IAS, IAS 1.27: *"An entity shall prepare its financial statements, except for cash flow information, using the accrual basis of accounting."*
  - IAS 1.28: items are recognised *"when they satisfy the definitions and recognition criteria for those elements in the Conceptual Framework."*
  - IFRS18-ACCA: under IFRS 18, *"accruals accounting… moved from IAS 1 to IAS 8"*, and IAS 8 is renamed *"Basis of Preparation of Financial Statements"*.
- **Verdict:** CONFIRMED. Recognition is spread over the months it relates to; cash can be a lump.
- **Bangladesh note:** Cite IAS 8 (renamed) once IFRS 18 applies.

### A-27 Posting precision and rounding · FD-01
- **Sources:**
  - XL-ROUND example: *"=ROUND(-1.475, 2) | Rounds -1.475 to two decimal places | -1.48"*, and *"=ROUND(2.15, 1)… 2.2"*. Rounding halves away from zero on both signs means Excel ROUND is half away from zero.
  - ISO4217: *"CtryNm BANGLADESH; CcyNm Taka; Ccy BDT; CcyNbr 050; CcyMnrUnts 2"*.
  - CLDR `currencyData`: BDT has no override, so it takes the default `_digits: 2`.
- **Verdict:** CONFIRMED. Half away from zero to 2 decimals (integer poisha) matches Excel ROUND and ISO 4217, so FD-01's recommended default is supported.
- **Implementation warning:** In JavaScript, `Math.round(-2.5)` returns −2 (half toward +∞) and `(1.005).toFixed(2)` returns "1.00" (binary representation). Both were tested locally on Node 24. XL-FP confirms the binary cause: *"the fraction 1/10… can't be represented in a finite (limited) amount of space"*. The posting rounder must be a tested decimal routine, not `Math.round` or `toFixed`.

### A-29 Circularity detection
- **Sources:**
  - XL-CIRC: *"The first time Excel finds a circular reference, it displays a warning message… Excel might display either 0 or the last calculated value in the cell."*
  - FAST 1.02-01: sheet order exists to improve *"detection of inadvertent logical circularities"*.
- **Verdict:** CONFIRMED. Detection is expected. Finioo's hard `#CIRC` error is stricter than Excel, which may show 0, and that is consistent with A-11.

### A-30 Iterative solver for declared circularity · CONFLICT · FOUNDER DECISION
- **Sources:**
  - FAST 1.01-11: *"Never release a model with purposeful use of circularity… Circular models inevitably suffer from the modeller being blinded by precision over the principle of accuracy."*
  - XL-CIRC: *"By default, Excel stops after 100 iterations, or when values change by less than 0.001."*
  - XL-PREC confirms that the Maximum Iterations and Maximum Change settings exist.
- **Verdict:** CONFLICT.
  - FAST, the modelling standard the catalogue lists as FMC, forbids deliberate circularity.
  - Excel supports it, and Pulley's exports use it.
  - The catalogue's numbers (100 iterations; 0.01 minor units, i.e. 0.0001 BDT) match Excel's iteration count and are stricter than Excel's 0.001 tolerance. That part is fine.
- **Options:**
  - (a) Keep the solver as specified.
  - (b) FAST route: remove circularity algebraically. IDC on a draw-funded balance has a closed form (`draw = need / (1 − r_period)`). Interest on the average balance can use the opening balance plus half the period's known flows. SAFE conversion has a closed-form post-money solution.
  - (c) Use (b) where a closed form exists and keep the solver only as a fallback, flagged in the convergence report.
- **Recommendation:** (c). A bank reviewer trained on FAST will query any iterative model, and closed forms are exactly reproducible in Excel without enabling iteration.

### A-32 Money and unit typing
- **Sources:**
  - EU-IAS, IAS 21.8: *"Functional currency is the currency of the primary economic environment in which the entity operates."*
  - IAS 21.17: the entity *"translates foreign currency items into its functional currency"*.
- **Verdict:** CONFIRMED.

### Domain A: engine rules (NO AUTHORITY, engine)

For each row: no outside standard governs this behaviour, so it is UNVERIFIED by a source. The best secondary source is the catalogue's competitor citation. Proof is by the named tests. None has a Bangladesh-specific effect unless stated.

| ID | Name | Best secondary (from catalogue) | Supporting note from sources read |
|---|---|---|---|
| A-05 | Period offset (lag) | cfo §6.1; Cau §6.2 | FAST's corkscrew ("Balance accumulations should be performed by… a 'corkscrew'") supports stocks reading the opening balance before the start |
| A-06 | Self-reference must be explicit | cfo §6.8 | — |
| A-08 | Named variables, dimension matching | cfo §6.1; Cau §6.4 | — |
| A-09 | Lookup and absolute reference | cfo §6.1; Cau §6.4 | — |
| A-10 | Precedence ladder | cfo §6.2 | — |
| A-15 | Ratios as ratio of totals | Cau §6.3; cfo §6.8 | Follows from the definition of each ratio applied to the aggregate; no standard states it generically |
| A-16 | Breakdown totals | cfo §6.8 | — |
| A-17 | Import aggregation | cfo §6.8; Cau §6.3 | — |
| A-20 | Entry patterns | LP §5 | — |
| A-21 | Fill series | Brx §6.1 | — |
| A-22 | Top-down allocation | Cau §4 | — |
| A-23 | Actuals vs forecast | cfo §6.3; Cau §4 | IAS 8.36/38 (prospective change of estimate) is consistent with "moving LastClose rewrites no formula and does not restate the plan"; see L-18 |
| A-24 | Missing-formula warning | cfo §6.3 | — |
| A-25 | Opening seam | cfo §6.3; Brx §4.6 | FAST corkscrew: opening = previous closing |
| A-26 | Run-rate seed | cfo §6.3; Cau §6.8 | Align window convention with A-07 (amendment) |
| A-28 | Allocation remainder (gap) | None | NO AUTHORITY (gap): no FMC/FAST rule found. UNVERIFIED. Alternative to note in Phase 4: largest-remainder allocation (spreads the residual instead of loading the last item) |
| A-31 | Determinism | cfo §2 | — |
| A-33 | Zero equals absent | Rev3 M3 | — |
| A-34 | Scale and currency invariance | Rev3 M1–M2 | IAS 21 translation "does not change the measurement of the underlying items" (SME-30 notes on 30.18), consistent with M2 |
| A-35 | Operation log, undo, replay | cfo §5.3 | — |
| A-36 | Identity failure handling | PU §6.2.12 | — |
| A-37 | Explain any number | cfo §2; Brx §4.5 | — |
| A-38 | Model-size budget | Cau §5 | — |
| A-39 | Weekly / 13-week view | cfo §6.7; Cau §6.2 | FAST's primary/secondary ruler rule applies (A-03) |

A-28 is counted as "gap"; the other 24 rows are counted as "engine".

---

## 4. Domain G: statements and integrity

### G-01 Double-entry posting core · NO AUTHORITY (engine)
- **Source:** No IFRS paragraph prescribes double-entry bookkeeping. EU-IAS, IAS 32.11: *"An equity instrument is any contract that evidences a residual interest in the assets of an entity after deducting all of its liabilities."* That definition is what double entry guarantees. The Conceptual Framework (4.63, equity as residual) was not readable this session.
- **Verdict:** NO AUTHORITY (engine). The posting architecture is a design choice, and its outcome is supported by IAS 32.11.

### G-03 Chart of accounts and mapping
- **Sources:**
  - EU-IAS, IAS 1.54 and 82 list the minimum line items.
  - IAS 1.85: *"An entity shall present additional line items… headings and subtotals… when such presentation is relevant to an understanding of the entity's financial performance."*
  - IFRS18-SP: *"use the label 'other' only when unable to find a more informative label"*.
- **Verdict:** CONFIRMED.
- **Note:** The catch-all line for unmapped imports is a working tool. It must not reach a finished statement as "Other", because IFRS 18 restricts that label. Show it as "Unmapped – needs review" and block pack export while it is non-zero.

### G-04 Income statement structure · CORRECTED
- **Sources:**
  - IFRS18-SP, layout for a general entity: *"Operating profit / Share of profit or loss of associates and joint ventures / Investing / Other investment income / Profit before financing and income taxes / Interest expense on borrowings and lease liabilities / Financing… / Profit before income taxes / Income tax expense / PROFIT"*.
  - The investing category includes *"Income and expenses from cash and cash equivalents"*.
  - IFRS18-ACCA: *"'operating profit or loss', 'profit or loss before financing and income taxes', and 'profit or loss' must always be presented"*. Effective 1 Jan 2027.
  - Pre-2027: IAS 1.82(b) requires a "finance costs" line, and there is no operating-profit requirement.
  - SME 5.5 (2015 text): minimum lines revenue, finance costs, tax expense, profit or loss.
- **Verdict:** CORRECTED. The catalogue's chain `EBIT ± other income/expense − finance costs + finance income = PBT` does not match IFRS 18:
  1. "Other operating income/expense" belongs *inside* operating profit, because operating is the residual category.
  2. Interest income on cash balances is in the **investing** category. It sits above a new required subtotal, *profit before financing and income taxes*, and is not netted with finance costs.
  3. EBITDA is not an IFRS 18 subtotal in the statement (see G-05).
- **Corrected structure** (full IFRS, from FY starting on or after 1 Jan 2027, entity without a specified main business activity of investing or financing):
  1. `Revenue − Cost of sales = Gross profit`
  2. `− Selling, R&D, G&A and other operating expenses + other operating income = Operating profit` (required)
  3. `+ investing category (interest on cash and deposits, investment income, share of associates) = Profit before financing and income taxes` (required)
  4. `− financing category (interest on borrowings and lease liabilities, unwinding of discount) = Profit before income taxes`
  5. `− Income tax = Profit` (required)
  6. EBITDA (G-05) is shown as a memo measure, not as a line between operating expenses and D&A.
- **Second point:** If expenses are presented **by function**, D&A sits inside the functional lines and there is no "− D&A" line. A by-nature D&A line under function headings is a mixed presentation and needs explicit labels (ACCA: *"depreciation costs other than those included in cost of sales"*).
- **For IFRS for SMEs and pre-2027 models,** the catalogue's simpler chain is acceptable. Keep the template framework-dependent, as G-13 already is.
- **Bangladesh note:** IFRS-BD says the FRC mandates full IFRS for public-interest entities, and non-listed PIEs may use IFRS for SMEs. XBRL-BD (26 Apr 2026) reports an FRC *consultation* on adopting IFRS 18. Final FRC adoption was not confirmed from a primary source. A July–June entity first applies IFRS 18 for FY2027-28, which is also the proposed 9-month transition year (A-02).

### G-05 EBITDA · CORRECTED
- **Sources:**
  - IFRS18-BDO (secondary extract): *"IFRS 18.118 specifies that the following subtotals are not MPMs: gross profit or loss … operating profit or loss before depreciation, amortisation and IAS 36 impairments (aka. EBITDA)."* Per the same source, the IASB declined to call it "EBITDA" because operating profit is not always EBIT.
  - IFRS18-SP: MPMs need *"Reconciliation back to IFRS-defined subtotal"*.
- **Verdict:** CORRECTED. Define `EBITDA = Operating profit (IFRS 18) + depreciation + amortisation + impairment losses within IAS 36`, not `EBIT + D + A`.
  - This version is exempt from MPM disclosure under IFRS 18.118, so a bank pack needs no reconciliation note.
  - Any other definition, including "Adjusted EBITDA", becomes an MPM that needs the reconciliation note.
  - In V1 projections the IAS 36 term is normally 0, so the numbers rarely change. The definition and label do.
  - Label: "EBITDA (operating profit before depreciation, amortisation and impairment)".

### G-06 Expenses by function and by nature
- **Sources:**
  - EU-IAS, IAS 1.99: an analysis *"using a classification based on either their nature or their function… whichever provides information that is reliable and more relevant."*
  - IAS 1.104: *"An entity classifying expenses by function shall disclose additional information on the nature of expenses, including depreciation and amortisation expense and employee benefits expense."*
  - IFRS18-SP lists the specified expenses by nature: depreciation, amortisation, employee benefits, specified impairments, write-downs of inventories.
  - SME 5.11 matches IAS 1.99.
- **Verdict:** CONFIRMED.
- **Note:** Under IFRS 18 the by-nature note must cover those five items for each operating line item.

### G-07 Balance sheet structure
- **Sources:**
  - EU-IAS, IAS 1.60: *"An entity shall present current and non-current assets, and current and non-current liabilities, as separate classifications… except when a presentation based on liquidity provides information that is reliable and more relevant."*
  - IAS 1.66 and 69 set the current tests ("within twelve months after the reporting period").
  - SME 4.4 is the same.
- **Verdict:** CONFIRMED. A "current-year earnings" line is a presentation choice. It is allowed by IAS 1.55 ("additional line items"), and no standard requires it.

### G-08 Retained earnings
- **Sources:**
  - SME 6.5: present *"(a) retained earnings at the beginning of the reporting period; (b) dividends declared and paid or payable…; (e) retained earnings at the end"*.
  - EU-IAS, IAS 1.106(d): a reconciliation per equity component of *"(i) profit or loss; (ii) other comprehensive income; and (iii) transactions with owners"*.
- **Verdict:** CONFIRMED. `RE(t) = RE(t−1) + NI(t) − Dividends(t)` is the SME 6.5 statement in monthly form.
- **Note:** The dividend is the amount *declared* (SME 6.5(b) "declared and paid or payable"), not the amount paid. The cash payment goes through a dividends-payable balance.

### G-09 Statement of changes in equity
- **Source:** IAS 1.106(d), as quoted at G-08.
- **Verdict:** CONFIRMED.
- **Amendment:** The catalogue's components (`profit + issues − dividends ± conversions`) omit **OCI**. That is harmless in V1, but it is needed as soon as G-23 option (b) creates a translation reserve (IAS 21.41).

### G-10 Balance check
- **Source:** IAS 32.11, as quoted at G-01. Equity is by definition assets minus liabilities.
- **Verdict:** CONFIRMED. The identity follows from the definition. The failure reporting is engine behaviour (A-36).

### G-11 Cash flow statement, indirect method · CORRECTED
- **Sources:**
  - EU-IAS, IAS 7.18(b): the indirect method, *"whereby profit or loss is adjusted for the effects of transactions of a non-cash nature, any deferrals or accruals… and items of income or expense associated with investing or financing cash flows."*
  - IAS 7.20 lists the adjustments (working capital; non-cash items *"such as depreciation, provisions, deferred taxes, unrealised foreign currency gains and losses"*; investing and financing items).
  - IFRS18-KPMG: the amendments require *"'operating profit or loss' as the starting point for presenting operating cash flows"*.
  - IFRS18-ACCA: *"cash generated from operations" is replaced by "cash from operating activities before income taxes"*.
  - SME 7.8: *"adjusting profit or loss"*. SME Module 7 notes: *"some entities use 'profit after tax' and other entities use 'profit before tax'"*.
  - IAS 7.35: income-tax cash flows are operating unless specifically identified with investing or financing.
- **Verdict:** CORRECTED. The catalogue starts CFO at **net income** for all models. Under full IFRS from 2027 the start is **operating profit**. The sign rules and the working-capital list are confirmed.
- **Corrected CFO formula:**
  - **Full IFRS (IFRS 18):** `CFO = Operating profit + D&A + other non-cash operating items − gains + losses on disposal − ΔAR − ΔInventory − ΔPrepayments + ΔAP + ΔAccruals + ΔDeferred revenue + ΔVAT payable = Cash from operating activities before income taxes; − income taxes paid = CFO`. Interest paid goes to CFF; interest and dividends received go to CFI (G-13).
  - **IFRS for SMEs / pre-2027:** start from profit or loss, as in the catalogue. Add back finance costs and deduct finance income only to the extent that the related cash flows are classified outside operating activities (G-13 policy).
  - In both cases, `ΔTax payable` is replaced by the explicit "income taxes paid" line when the IFRS 18 layout is used.

### G-12 Cash flow statement, direct method
- **Sources:**
  - EU-IAS, IAS 7.18(a): *"the direct method, whereby major classes of gross cash receipts and gross cash payments are disclosed"*.
  - IAS 7.19: *"Entities are encouraged to report cash flows from operating activities using the direct method"*, obtained *"(a) from the accounting records of the entity"*.
- **Verdict:** CONFIRMED. Classifying ledger lines that touch cash is IAS 7.19(a). Direct and indirect must agree per category (H-13).

### G-13 Where interest and dividends go · CORRECTED (SME half only)
- **Sources:**
  - IFRS18-KPMG, for entities without specified main business activities: interest paid → financing; interest received → investing; dividends paid → financing; dividends received → investing. *"The removal of the classification option is intended to increase comparability."* Effective for periods beginning on or after 1 Jan 2027. IFRS18-SP shows the same table.
  - Pre-2027, EU-IAS, IAS 7.33: interest paid and interest and dividends received *"may be classified as operating cash flows… Alternatively… financing… and investing"*.
  - SME 7.14: *"The entity shall classify cash flows consistently from period to period as operating, investing or financing activities."*
  - SME 7.15: *"An entity may classify interest paid and interest and dividends received as operating cash flows because they are included in profit or loss. Alternatively… financing cash flows and investing cash flows respectively."*
  - SME 7.16: dividends paid are financing or operating.
- **Verdict:**
  - The full-IFRS half is **CONFIRMED**.
  - The SME half is **CORRECTED**. IFRS for SMEs has *no default*; the choice is a policy applied consistently. It covers three items, not one: interest paid (operating or financing), interest and dividends received (operating or investing), and dividends paid (financing or operating).
  - The catalogue's "interest paid in operating (default)" should read "policy choice; Finioo proposes operating as the template default, stated in the notes".
- **Bangladesh note:** Same IFRS 18 adoption caveat as G-04.

### G-14 Cash tie-out · CORRECTED
- **Sources:**
  - EU-IAS, IAS 7.45: *"present a reconciliation of the amounts in its statement of cash flows with the equivalent items reported in the statement of financial position."*
  - IAS 7.28: *"the effect of exchange rate changes on cash and cash equivalents held or due in a foreign currency is reported in the statement of cash flows… presented separately from cash flows from operating, investing and financing activities"*.
  - SME 7.20 is the same as IAS 7.45.
- **Verdict:** CORRECTED. `CFO + CFI + CFF = ΔCash` holds only when all cash is in the functional currency. G-24 allows lines in other currencies, so the identity must be `CFO + CFI + CFF + FX effect on cash = Cash(t) − Cash(t−1)`, with the FX line shown separately. H-2 should be restated the same way.

### G-15 Net income agrees across statements · CORRECTED
- **Source:** IFRS18-KPMG and IFRS18-ACCA, as quoted at G-11.
- **Verdict:** CORRECTED. Under full IFRS from 2027 the indirect cash flow starts at **operating profit**, so identity H-4 must be framework-dependent:
  - **(IFRS 18)** P&L operating profit = first line of the indirect CFO.
  - **(SME / pre-2027)** P&L profit = first line of the indirect CFO.
  - Keep a second check in both cases: profit for the period equals the profit taken to retained earnings (G-08).

### G-16 Free cash flow (KPI) · NO AUTHORITY (gap)
- **Sources:**
  - IFRS18-SP lists *"Free cash flow"* among alternative performance measures in use.
  - IFRS18-ACCA: *"measures of cash flow are not MPMs"*, with free cash flow as the example. IFRS therefore neither defines nor regulates FCF.
- **Verdict:** NO AUTHORITY. UNVERIFIED. `CFO − capex` is the common definition. The best secondary would be the CFA Institute curriculum, which was not read. Label the KPI with its formula wherever it appears.
- **Note:** Under IFRS 18, CFO no longer contains interest paid (G-13). The same `CFO − capex` therefore gives a higher FCF than under IAS 7 with interest in operating. Show which framework the KPI used.

### G-17 Opening balance sheet · FD-05
- **Source:** IAS 32.11, as quoted at G-01.
- **Verdict:** CONFIRMED. Equity is the residual of assets less liabilities. Deriving opening equity (retained earnings, once share capital and premium are entered) as the residual is consistent with the definition. FD-05's recommendation is supported.

### G-20 Generic roll-forward invariant
- **Source:** FAST §2.02: *"Balance accumulations should be performed by a special calculation block referred to as a 'corkscrew', not via semi-anchored cumulative SUMs."*
- **Verdict:** CONFIRMED. `closing = opening + increases − decreases; opening(t) = closing(t−1)` is the FAST corkscrew.

### G-21 Aggregation identity
- **Sources:** IAS 1.10 (as at / for the period); IAS 34.20 (financial year to date).
- **Verdict:** CONFIRMED.
- **Bangladesh note:** Aggregation must also handle a short fiscal year (A-02), so annual comparisons need a "months in year" field.

### G-23 Functional and presentation currency · FD-15
- **Sources:**
  - EU-IAS, IAS 21.39: *"(a) assets and liabilities… translated at the closing rate…; (b) income and expenses… at exchange rates at the dates of the transactions; and (c) all resulting exchange differences shall be recognised in other comprehensive income."*
  - IAS 21.57: when financial information is displayed in another currency without meeting IAS 21.55, the entity shall *"(a) clearly identify the information as supplementary information…; (b) disclose the currency…; (c) disclose the entity's functional currency and the method of translation"*.
  - SME 30.18 is the same as IAS 21.39.
- **Verdict:** CONFIRMED. Option (b) is IAS 21.39–41. Option (a), the convenience translation, is permitted only as labelled supplementary information under IAS 21.57.
- **Note:** FD-15's recommendation is supported, provided the V1 label carries the three IAS 21.57 items: "supplementary", the currency, and the functional currency plus the method.

### G-24 FX rate path
- **Sources:**
  - EU-IAS, IAS 21.40: *"an average rate for the period, is often used to translate income and expense items. However, if exchange rates fluctuate significantly, the use of the average rate for a period is inappropriate."*
  - BB-FX: *"Exchange Rate of Taka (Oct 19, 2026)"*, with columns "Bid Rate", "Ask Rate", "WAR". USD WAR is 123.6500, *"determined based on interbank transactions in the domestic foreign exchange market."*
- **Verdict:** CONFIRMED for the average/closing split and for Bangladesh Bank as the BDT source. The drift `FX(0) × (1 + d)^(t/12)` is an assumption with no authority. Seg's 123.65 matches BB's WAR on 19 Oct 2026, but the 4%/year drift is UNVERIFIED.
- **Bangladesh note:**
  - The IAS 21.40 caveat matters for BDT, which devalued sharply in 2022–24. Monthly average rates are fine; annual averages in a devaluation year are not.
  - BB does not define "WAR" on the page. It is presumably the weighted average rate; confirm that before labelling it in the UI.

### G-25 Consolidation
- **Source:** EU-IAS, IFRS 10 B86: *"(a) combine like items of assets, liabilities, equity, income, expenses and cash flows of the parent with those of its subsidiaries… (c) eliminate in full intragroup assets and liabilities, equity, income, expenses and cash flows"*.
- **Verdict:** CONFIRMED.

### Domain G: engine rules (NO AUTHORITY, engine)

| ID | Name | Best secondary | Note |
|---|---|---|---|
| G-02 | Trial balance | Rev3 §4.2 | Follows from G-01 |
| G-18 | Opening rows derived | Brx §5.4 | — |
| G-19 | Pre-revenue months | Brx §4.2 | — |
| G-22 | Hard identity list | PU §6.3 | Update H-2 (G-14) and H-4 (G-15) as corrected above |

---

## 5. Domain L: scenarios, sensitivity, goal seek, plan vs actual

### L-10 Two-way data table
- **Source:** XL-DT: *"A two-variable data table uses a formula that contains two lists of input values."* and *"A data table cannot accommodate more than two variables."*
- **Verdict:** CONFIRMED. `Output(a_i, b_j)` over two drivers is Excel's two-variable data table, and the Excel export can emit a real `TABLE()`.

### L-11 Goal seek
- **Source:** XL-GS: *"Goal Seek works only with one variable input value."* For more than one input, the article says to use the Solver add-in.
- **Verdict:** CONFIRMED for "find one input x such that Output(x) = target".
- **Amendment:**
  1. "Or is maximised or minimised" is Solver behaviour, not Goal Seek. Bisection cannot find a maximum; it needs a sign change. Use golden-section or Brent's minimiser for the optimise mode, and bisection or Brent's root-finder for the target mode.
  2. Bisection needs `Output(lo) − target` and `Output(hi) − target` to have opposite signs. The "no solution in range" message must be triggered by that test, and a non-monotonic output can hide a root (for example a DSCR covenant with a cliff).

### L-15 Budget vs actual variance · NO AUTHORITY (gap)
- **Source:** CIMA *Official Terminology* could not be read. The secondary tutor material (VAR-2 and the search extracts) gives the convention: *"if actual will result in more profit then the variance is favourable, whereas if actual will result in less profit then the variance is adverse."*
- **Verdict:** NO AUTHORITY. UNVERIFIED. `Variance = Actual − Budget` with favourable/adverse by effect on profit matches the CIMA convention as reported. `Variance% = Variance / |Budget|` is an engine choice; no authority covers a negative base.
- **Note:** Management accounting uses "favourable / adverse", while the catalogue says "favourable / unfavourable". Either is fine, but pick one (see M-14).

### L-16 Price, volume and mix variance · CORRECTED
- **Sources:**
  - Secondary only: CIMA P1 / ACCA PM tutor material (VAR-2; OpenTuition, LearnSignal extracts). The *"sales volume variance can be divided into a sales quantity… and sales mix variance."* The quantity variance compares *"the budget quantities with the actual total quantity at standard mix."*
  - Price variance: (actual price − budgeted price) × actual units.
  - Under CIMA, *profit* variances value volume, mix and quantity at **standard margin** (contribution or profit per unit), not at price. CIMA *Official Terminology* itself was not readable this session.
- **Verdict:** CORRECTED. The catalogue lists three effects and says they "sum to the total variance". They do not.
  - Its *volume* effect is line-level, `Σ (V_a,i − V_b,i) × P_b,i`, which already **includes** the mix effect.
  - Adding mix on top double-counts.
  - Check on a two-product example: price −100, line-level volume +1,000, mix +666.67, quantity +333.33. The total revenue variance is +900, and price + volume + mix = 1,566.67 ≠ 900.
- **Corrected formula (revenue variance, at budgeted price):**
  - `Price = Σ_i (P_a,i − P_b,i) × V_a,i`
  - `Mix = Σ_i (V_a,i − share_b,i × V_a,total) × P_b,i`. This is equivalent to the catalogue's `Σ (share_a − share_b) × V_a,total × (P_b,i − P̄_b)`, where `P̄_b = Σ P_b,i V_b,i / V_b,total`.
  - `Quantity = (V_a,total − V_b,total) × P̄_b`
  - `Price + Mix + Quantity = Total revenue variance`. Line-level volume = Mix + Quantity, and is shown as the parent of the two, never as a third addend.
- **For a profit variance,** replace `P_b` in Mix and Quantity with the standard margin per unit, per CIMA.
- **Bangladesh note:** Hospital MIS (Seg §9.4) usually wants the revenue form; CA-reviewed packs may expect the margin form. Label which one is used.

### L-18 Reforecast after a close
- **Sources:**
  - EU-IAS, IAS 8.34: *"By its nature, a change in an accounting estimate does not relate to prior periods and is not the correction of an error."*
  - IAS 8.36: recognised *"prospectively… in (a) the period of the change… or (b) the period of the change and future periods"*.
  - IAS 8.38: *"applied to transactions, other events and conditions from the date of that change."*
- **Verdict:** CONFIRMED by analogy. IAS 8 governs financial statements, not forecasts. The catalogue's rule (remaining months recompute, the past and the plan snapshot are untouched, re-seeding is an explicit choice) mirrors prospective treatment of a change in estimate.

### L-22 Pricing test · NO AUTHORITY (gap)
- **Source:** None read; the web-search budget was exhausted. The cfo example is arithmetic: `0.95 × 1.12 = 1.064`, implying elasticity `12% / −5% = −2.4`.
- **Verdict:** NO AUTHORITY. UNVERIFIED. Price elasticity of demand (%ΔQ / %ΔP) is standard economics, but no standard-setter defines a planning formula.
- **Amendment:** `Volume_new = Volume × (1 + ε × ΔP%)` is the linear (point-elasticity) approximation. For large price moves it can give negative volume (ε = −2.4 with a +50% price gives −20%). Either cap |ΔP%| (for example at 20%) or use the constant-elasticity form `Volume × (1 + ΔP%)^ε`, and state which one is used.

### Domain L: engine rules (NO AUTHORITY)

| ID | Name | Kind | Best secondary | Note |
|---|---|---|---|---|
| L-01 | Scenario as overrides | engine | cfo §5.3; Cau §4 | — |
| L-02 | Frozen snapshots | engine | cfo §5.3; Cau §4 | — |
| L-03 | Merging a scenario | engine | cfo §5.3 | — |
| L-04 | Scenario comparison | engine | cfo §6.8 | Same `/ |base|` convention as L-15 |
| L-05 | Stress multipliers | engine | PAI §4.1 | — |
| L-06 | Default downside cases | **gap** | Seg §6.3 | Lender sensitivity practice (+300 bps, delay) not sourced: no bank or IFC term sheet was read. UNVERIFIED |
| L-07 | Scenario timing shift | engine | VK (AIG §4.4) | — |
| L-08 | Toggle items | engine | Brx §4.7 | — |
| L-09 | Tornado sensitivity | **gap** | Seg §9.3 | One-at-a-time ±x% is standard decision-analysis practice; no standard-setter source was read. UNVERIFIED |
| L-12 | Preview sliders | engine | cfo §6.11 | — |
| L-13 | Monte Carlo | **gap** | Cau §6.7 | Later; "statistics texts" not sourced. UNVERIFIED |
| L-14 | Tagged plan adjustments | engine | cfo §5.2 | — |
| L-17 | Month in progress | engine | LP §6.10 | Day-proration uses `D(t)` from A-01 |
| L-19 | Rolling the plan start | engine | Brx §4.6 | — |
| L-20 | Mapping imported actuals | engine | LP §4.7 | Same "no 'other' in final statements" rule as G-03 |
| L-21 | Trend comparisons | engine | LP §6.10 | "Same period last year" needs the A-02 calendar if FY2027-28 is 9 months |

---

## 6. Domain M: display and formatting

### M-01 Lakh and crore for BDT
- **Sources:**
  - TR35 §3: *"if the primary grouping interval is 3, and the secondary is 2, then this corresponds to the pattern "#,##,##0", and the number 123456789 is formatted as "12,34,56,789"."*
  - CLDR 47 `en-IN` and `bn` decimal pattern: `#,##,##0.###`.
  - CLDR `en-IN` short compact patterns: `100000 → 0L`, `10000000 → 0Cr`, `1000000000 → 000Cr`, `10^12 → 0LCr`.
  - CLDR `bn` short compact patterns: `0 লা`, `0 কো`.
  - ICU-test output: `en-IN` gives `1,23,45,67,890.5` and compact `1.2Cr`, `46L`.
- **Verdict:** CONFIRMED. Indian grouping and the lakh/crore units are exactly the CLDR en-IN/bn data.
- **Warnings for Phase 4:**
  1. **`en-BD` is not a CLDR locale.** It is absent from `availableLocales`, and ICU resolves it to `en` (US). ICU-test: `Intl.NumberFormat('en-BD')` gives `1,234,567,890.5` and compact `12M`. Finioo must format BDT with `en-IN` (or an explicit pattern), never `en-BD`.
  2. The CLDR `en-IN` **accounting** currency pattern is `¤#,##0.00;(¤#,##0.00)`, which uses Western grouping, unlike the standard pattern `¤#,##,##0.00`. Do not use `currencySign: 'accounting'` for BDT.
  3. The CLDR compact form has no space and no decimals by default ("1.2Cr"). "৳1.23 Cr" is a Finioo style choice. Fine, but specify it.
  4. Above 1,000 crore, CLDR produces "LCr" (lakh crore). Bangladesh official usage is "lakh crore" too (the FY2026-27 budget is "Tk 9.38 lakh crore", per secondary press), so this matches.
- **Bangladesh note:** Bangladesh Bank statistics (BB-MEI) use a **crore scale header with no digit grouping**: *"(BDT in crore)… 291129.00 275683.90 315894.20"*. An "Official (BB) style" (crore scale, two decimals, no separators) is worth offering for bank submissions.

### M-02 International grouping
- **Source:** CLDR 47 `en` decimal pattern `#,##0.###`, compact `0K / 0M / 0B / 0T`. ICU-test: `1,234,567,890.5`, `12M`.
- **Verdict:** CONFIRMED.

### M-04 Bangla digits
- **Sources:**
  - UCD: `09E6;BENGALI DIGIT ZERO;Nd;…;0` through `09EF;BENGALI DIGIT NINE;Nd;…;9`.
  - CLDR `numberingSystems`: `beng` = `০১২৩৪৫৬৭৮৯`.
  - CLDR `bn`: `defaultNumberingSystem: beng`.
- **Verdict:** CONFIRMED on the mapping.
- **Warning:** The catalogue's default ("off") is the *opposite* of the locale default. `Intl.NumberFormat('bn-BD')` outputs `১,২৩,৪৫,৬৭,৮৯০.৫` unless `numberingSystem: 'latn'` is set (ICU-test). A Bangla UI with Latin digits must set `latn` explicitly.

### M-06 Negative numbers
- **Source:** EU-IAS, IAS 1.103 illustration: *"Revenue X / Cost of sales (X) / Gross profit X / Other income X / Distribution costs (X)"*. IAS 1.102 shows "Total expenses (X)".
- **Verdict:** CONFIRMED as IFRS illustrative practice. It is not a requirement.
- **Bangladesh note:** Bangladesh Bank tables use a **minus sign** for negative values and brackets for growth percentages: *"-15445.10… (-8.08) (+4.31)"* (BB-MEI). Brackets in statements and minus signs elsewhere, as the catalogue says, is consistent with both.

### M-07 Display rounding
- **Sources:**
  - EU-IAS, IAS 1.51(e): *"the level of rounding used in presenting amounts in the financial statements."*
  - SME 3.23(e) is the same.
  - XL-PREC warns against rounding stored values: *"Excel permanently changes stored values in cells from full precision (15 digits)… the original underlying values cannot be restored."*
- **Verdict:** CONFIRMED. Rounding happens only at display, and the rounding level is disclosed. The "totals may not add due to rounding" note is common statistical practice. No authoritative quote was retrieved for it, but it is harmless.

### M-08 Period and date labels
- **Sources:**
  - BB-MEI labels Bangladesh fiscal years by their ending year ("FY26" for 2025-26; 137 occurrences) and occasionally in full ("FY2021-22").
  - BB-FX dates: *"effective for 19/10/2026"* (DD/MM/YYYY).
  - CLDR `en-IN` short date `dd/MM/yy`, medium `d MMM y`.
  - CLDR `bn` short date `d/M/yy`.
- **Verdict:** CONFIRMED. "FY2026-27" and "Q1 FY27" (FY27 = 2026-27) match Bangladesh Bank usage, and DD/MM/YYYY matches BB.
- **Warnings:**
  1. CLDR short patterns use a **2-digit year**, so use the explicit pattern `dd/MM/yyyy`.
  2. `en-BD` falls back to US `M/d/yy` (ICU-test: `7/5/26` for 5 July 2026), the same trap as M-01.
  3. If A-02's April–March change is enacted, FY2027-28 is a 9-month year. "Q1 FY28" then means July–September 2027, and from FY29 Q1 means April–June. Labels must come from the dated fiscal calendar, not from a fixed start month.

### M-09 Stocks and flows in period columns
- **Source:** IAS 1.10(a)/(b): "as at the end of the period" / "for the period". IAS 1.51(c).
- **Verdict:** CONFIRMED. Labelling stocks "as at" follows IAS 1.

### M-11 Currency symbol and code
- **Sources:**
  - ISO4217: BDT, 050, minor units 2.
  - UCD NamesList: `09F3 BENGALI RUPEE SIGN = Bangladeshi taka`.
  - CLDR: in `en`/`en-IN` the BDT `symbol` is "BDT" (narrow "৳"); in `bn` it is "৳", placed after the number (`#,##,##0.00¤`).
- **Verdict:** CONFIRMED.
- **Note:** To show "৳" in English, request `currencyDisplay: 'narrowSymbol'`. The default English output is "BDT 12,34,567.89" (ICU-test).

### M-12 Scale selector
- **Sources:**
  - EU-IAS, IAS 1.53: *"presenting information in thousands or millions of units of the presentation currency. This is acceptable as long as the entity discloses the level of rounding and does not omit material information."*
  - SME 3.23 note: the same.
  - BB-MEI header *"(BDT in crore)"*.
- **Verdict:** CONFIRMED. Lakh and crore scales are the Bangladesh equivalent of thousands and millions, as Bangladesh Bank's own headers show.

### M-15 Lakh/crore in Excel exports · CORRECTED
- **Sources:**
  - XL-NF: *"These code sections define the format for positive numbers, negative numbers, zero values, and text, in that order."* To condition a section, *"enclose the condition in square brackets."*
  - SUMPRODUCT (secondary): *"Only the first two sections of a format can carry a condition, and the third section… will be used for any number that doesn't match a condition."*
- **Verdict:** CORRECTED. The proposed format `[>=10000000]##\,##\,##\,##0;[>=100000]##\,##\,##0;##,##0` is wrong in three cases:
  1. **Negatives:** they fail both conditions and fall to the third section `##,##0`, so −1,23,45,678 shows as "-12,345,678".
  2. **100 crore and above:** the first section has a fixed number of literal commas, so 1,23,45,67,890 (≥ 10^9) shows as "123,45,67,890". The leftmost `#` absorbs the extra digits ungrouped.
  3. **Bracketed negatives** (M-06) cannot be added because Excel allows only two conditions.
- **Corrected approach:** Values stay as unformatted numbers, as the catalogue says. The export then:
  - (a) writes **per-cell** formats chosen from each cell's sign and magnitude band at export time. That needs four bands of literal commas, `##\,##\,##\,##\,##0` and so on, plus a bracketed negative variant.
  - (b) offers a crore-scaled export with a plain `#,##0.00` format and a "(BDT in crore)" header, the Bangladesh Bank style.
  - (c) notes in the README that Excel shows Indian grouping natively if the user's Windows region uses that digit grouping. UNVERIFIED: no Microsoft source was retrieved for this.
  - Cells whose values change after export, such as formulas, keep the band of their exported value. That is acceptable for a static pack and should be documented.

### Domain M: engine rules (NO AUTHORITY)

| ID | Name | Kind | Best secondary | Note |
|---|---|---|---|---|
| M-03 | One compact style per view | engine | Aud L-3 | Bangladesh Bank tables use one scale per table ("(BDT in crore)"), which is consistent |
| M-05 | Parsing lakh, crore, Bangla numbers | **gap** (partial) | Rev3 §4.1 | See below |
| M-10 | Percentages, multiples, n/a | engine | cfo §6.7 | — |
| M-13 | Units in messages | engine | Aud L-1 | — |
| M-14 | Favourable / unfavourable colours | engine | cfo §6.8; Brx §6.10 | CIMA wording is "favourable / adverse" (secondary, L-15) |

**M-05 detail.** CLDR-RBNF `bn` spell-out rules give the word forms `100000: << লাখ[ >>]; 10000000: << কোটি[ >>]; 1000000000: << আরব[ >>]; 100000000000: << খরব[ >>]`. This confirms লাখ and কোটি as the CLDR words. The parser must also accept:
- the spelling **লক্ষ**, which CLDR does not include;
- compounds such as **হাজার কোটি** and **লাখ কোটি** (the common Bangladesh usage, rather than CLDR's আরব and খরব);
- the fraction words **দেড়** (1.5) and **আড়াই** (2.5). These are not in CLDR. The Bangla Academy dictionary was not read. UNVERIFIED.

Digit normalisation (০–৯ → 0–9) is confirmed by the UCD (M-04).

---

## 7. Lists for the founder

**CORRECTED (8)**
1. **G-04:** Use the IFRS 18 P&L structure (operating, investing and financing categories; required "operating profit" and "profit before financing and income taxes"). Interest on cash goes to investing; other operating income goes inside operating profit; no "− D&A" line under a by-function P&L.
2. **G-05:** EBITDA = operating profit + depreciation + amortisation + IAS 36 impairment, the IFRS 18.118 MPM-exempt subtotal. Not EBIT + D&A.
3. **G-11:** Under full IFRS from 2027 the indirect cash flow starts at operating profit (not net income), with taxes paid as a separate operating line. SME and pre-2027 models keep profit or loss.
4. **G-13:** IFRS for SMEs has no default for interest. It is a consistent policy choice covering interest paid (operating or financing), interest and dividends received (operating or investing) and dividends paid (financing or operating). The full-IFRS half is confirmed.
5. **G-14:** The cash tie-out needs the IAS 7.28 "effect of exchange-rate changes on cash" line: CFO + CFI + CFF + FX effect = ΔCash.
6. **G-15:** Identity H-4 becomes framework-dependent. Under IFRS 18, operating profit is the first line of the indirect CFO.
7. **L-16:** Price + volume + mix double-counts. Line-level volume = mix + quantity, and Price + Mix + Quantity = total. Use standard margin for profit variances (CIMA).
8. **M-15:** The proposed Excel format breaks for negatives and for amounts of 100 crore or more, and cannot show brackets. Use per-cell banded formats or a crore-scaled export.

**CONFLICT, FOUNDER DECISION (2)**
1. **A-02:** July–June is law today (ITA 2023 s.2(15)), but the cabinet decided on 17 Aug 2026 to move to April–March from FY2028-29, with a 9-month FY2027-28; not yet enacted. Banks, insurers and finance companies already use January–December. Recommendation: a dated fiscal calendar that supports short years, plus a Bangladesh preset.
2. **A-30:** FAST forbids deliberate circularity, while Excel supports iteration (100 iterations / 0.001). Recommendation: closed-form solutions where they exist (IDC, average-balance interest, SAFE conversion), with the solver as a flagged fallback.

**Amendments (source-neutral fixes found while reading; not counted as CORRECTED)**
- **A-07 / A-26:** Use one inclusive window convention for trailing averages.
- **A-13:** Also forbid an unbracketed unary minus on `^` (Excel `=-2^2` is 4).
- **A-18:** The day-weighted denominator is the days in the period being spread, not "365, or 366 in a leap year".
- **A-27:** Never use JS `Math.round` or `toFixed` for posting.
- **G-09:** Add OCI to the equity components.
- **L-11:** Bisection cannot maximise; use a separate optimiser and test for a sign change.
- **L-22:** Cap the linear elasticity, or use the constant-elasticity form.
- **M-01 / M-04 / M-08 / M-11:** `en-BD` is not a CLDR locale (it falls back to US formats). `bn` defaults to Bengali digits. CLDR short dates use 2-digit years. English BDT shows "BDT", not "৳", unless narrowSymbol is requested.
