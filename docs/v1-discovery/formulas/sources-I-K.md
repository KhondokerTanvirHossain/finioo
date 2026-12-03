# Phase 3 sources: domains I and K

| | |
|---|---|
| **Covers** | `FORMULA-CATALOGUE.md` domains **I** (fundraising and cap table, I-01 to I-41) and **K** (healthcare operations, K-01 to K-32): 73 entries |
| **Brief** | `SOURCES-BRIEF.md` |
| **Date** | 2026-10-21 (all sources accessed on this date) |
| **Prepared by** | Financial-modelling analyst (Claude), for founder sign-off |
| **Not** | Legal, securities or tax advice. Bangladesh items marked UNVERIFIED need the statute or circular read by eye, and a lawyer's view before any SAFE is issued by a Bangladeshi company |

**Verdict counts (I + K):** CONFIRMED 40 · CORRECTED 11 · CONFLICT 1 · NO AUTHORITY 21.
- Domain I: CONFIRMED 29 · CORRECTED 8 · CONFLICT 0 · NO AUTHORITY 4.
- Domain K: CONFIRMED 11 · CORRECTED 3 · CONFLICT 1 · NO AUTHORITY 17.

**What the verdicts mean**
- **CONFIRMED:** the catalogue formula matches the source. It may still carry refinements for the Phase 4 spec.
- **CORRECTED:** the source differs. The corrected formula is given in the detail.
- **CONFLICT:** authoritative sources disagree. Each one is a FOUNDER DECISION.
- **NO AUTHORITY:** no authoritative source was found. The best secondary source is given and the item is marked UNVERIFIED.

**Research limits (read before relying on this file).**
- The shared web-search budget for this session ran out while domain I was being researched. Domain I therefore rests on documents fetched directly: the YC SAFE forms and User Guide, the NVCA model Charter and Investors' Rights Agreement (October 2025 editions), IAS 32, IFRS 9 and IFRS 2 from ifrs.org, the Microsoft YEARFRAC page, YC's deal page and 26 CFR §1.409A-1. These are all tier 1–3 primary documents.
- **No Big-4 IFRS publication on SAFEs was retrieved.** The IFRS position below is read directly from the IAS 32 and IFRS 9 text, which outranks a Big-4 handbook, but no firm's interpretation was checked.
- **bdlaws.minlaw.gov.bd refused every connection** (ECONNRESET and timeouts). The Companies Act 1994 text and any Bangladesh Bank or BIDA rule on SAFEs were **not** read. All Bangladesh notes in domain I are UNVERIFIED.
- Carta's help pages render in JavaScript and returned no text to the fetcher. Carta quotes below come from the Carta and Pulley teardown (`competitors/carta-pulley.md`), which captured them on the same date. They are secondary support only.

---

## 1. What changes for the founder

**Domain I (fundraising)**
- **Accounting for a SAFE (I-23, FD-08).** IAS 32 makes an unconverted SAFE a financial liability: it may settle in a variable number of shares, and it pays cash on a sale or dissolution. IFRS 9 then measures it at amortised cost only if the conversion feature is split out at fair value; otherwise the whole SAFE goes at fair value through profit or loss. Carrying it "at cost, never remeasured" is therefore not IFRS. Keep it only as a labelled simplification, and have a CA confirm it before the model goes to a bank.
- **Safe Preferred's liquidation preference uses the Series A multiple (I-33).** YC changed this in Safe v1.2 (February 2023). If the Series A gets 2×, the converted SAFE gets 2× its Safe Price, not 1×.
- **The NVCA pro rata denominator excludes the unissued option pool (I-25).** The catalogue's "total FD" would understate an investor's pro rata.
- **Default preferred dividends do not accrue (I-29).** The NVCA default preference is the issue price times the multiple, plus dividends *declared* but unpaid. Accrued dividends count only when the charter has cumulative "Accruing Dividends".
- **A capped participating preferred can still convert (I-31).** The NVCA cap clause gives the holder the greater of the cap and its as-converted amount.
- **Rounding (I-37).** YC rounds the Series price per share to 4 decimals *before* it divides, including inside the circular solve. To match YC's Example 1, Q5, the engine must round the price first; exact maths gives 1,216,333 shares where YC shows 1,216,360.
- **Sale before a priced round, other SAFE types (I-32).** A discount-only SAFE uses fair value × Discount Rate as its Liquidity Price. An un-amended MFN SAFE gets only its Purchase Amount back.
- **Total SAFE ownership must stay under 100% (I-39).** At 100% the Company Capitalization formula divides by zero, and YC calls the result "negative ownership for founders". This is a hard error, not a warning.
- **Bangladesh.** No Bangladeshi statute, Bangladesh Bank circular or BIDA rule recognising SAFEs was found, and the primary sites could not be reached. Treat a SAFE issued by a Bangladeshi company as legally unconfirmed: it needs a lawyer's opinion and a review of foreign-exchange rules if the investor is non-resident.

**Domain K (healthcare)**: see the summary under §4. In brief:
- **Day-care beds (K-01, CONFLICT, FOUNDER DECISION):** the sources disagree on whether they belong in the occupancy base.
- **Theatre capacity (K-13):** the formula must not count turnaround time twice.
- **Staffing (K-21, K-22):** Bangladesh and Indian staffing norms are per bed, a licence floor, not per occupied bed.
- **ARPOB (K-08):** the definition is confirmed. Every benchmark must carry its unit (per day or per year).

---

## 2. Summary table

### Domain I: fundraising and cap table

| ID | Name | Verdict | Primary source |
|---|---|---|---|
| I-01 | Share ledger | CONFIRMED | YC Post-Money Safe (cap) §1(e); YC User Guide cap tables |
| I-02 | Fully diluted and outstanding share counts | CONFIRMED | YC User Guide pp.19–30 (tables) and Q&A B.4 |
| I-03 | Ownership per holder | CONFIRMED | YC User Guide pp.19–30 |
| I-04 | Pre-money and post-money | CONFIRMED | YC User Guide p.3 and fn.1 |
| I-05 | Round price, percentage-ownership method | CONFIRMED | YC User Guide Example 1, p.20 |
| I-06 | Round price, pre-money ("post-financing dilution") method | CONFIRMED | YC User Guide p.4 fn.1 (concept); Carta (formula, secondary) |
| I-07 | Round price, dollars-invested method | NO AUTHORITY | Carta (secondary), UNVERIFIED |
| I-08 | New shares for new money | CONFIRMED | YC User Guide Example 1, p.20 |
| I-09 | Option-pool top-up inside the pre-money | CONFIRMED | YC User Guide Example 1, pp.19–20 |
| I-10 | Option-pool top-up after the money | NO AUTHORITY | Carta (secondary), UNVERIFIED |
| I-11 | Post-money SAFE ownership | CONFIRMED | YC User Guide Quick Start and Q&A D.2 |
| I-12 | Company Capitalization for post-money SAFEs | CONFIRMED | YC Safe §2 "Company Capitalization"; User Guide p.19–20 |
| I-13 | Safe Price | CONFIRMED | YC Safe §2 "Safe Price" |
| I-14 | "Greater of" conversion | CONFIRMED | YC Safe §1(a); User Guide B.2, B.3, Ex.1 Q5 |
| I-15 | Pre-money SAFE and note cap price | CONFIRMED | YC User Guide Example 2, p.25; Q&A B.4 table |
| I-16 | Mixed stacks | CONFIRMED | YC User Guide Example 2, p.25; Q&A F.4 |
| I-17 | Discount price | CONFIRMED | YC Post-Money Safe (Discount only) §1(a), §2 |
| I-18 | Conversion price with cap and discount | CONFIRMED | YC User Guide Appendix I §1 and Appendix III v1.1 |
| I-19 | MFN SAFE | CONFIRMED | YC Post-Money Safe (MFN only) §3; User Guide Appendix I §3; YC deal page |
| I-20 | Fixed-percentage convertible (YC 7%) | CONFIRMED | YC deal page |
| I-21 | Convertible-note interest | CONFIRMED | Microsoft YEARFRAC (day-count bases); the note's own terms |
| I-22 | Convertible note on the balance sheet | CONFIRMED | IAS 32.11, IAS 32.AG32; IFRS 9 4.2.1 |
| I-23 | SAFE on the balance sheet before conversion | **CORRECTED** (FD-08 still open) | IAS 32.11(b)(i), IAS 32.25; IFRS 9 4.2.1, 4.3.3, 4.3.5 |
| I-24 | YC pro rata right | CONFIRMED | YC Pro Rata Side Letter; User Guide Ex.1 p.20 |
| I-25 | NVCA investor pro rata | **CORRECTED** | NVCA Model Investors' Rights Agreement (Oct 2025) §4.1(b) |
| I-26 | Pro rata sits inside the stated round | CONFIRMED | YC User Guide Ex.1 p.20; Pulley (secondary) |
| I-27 | YC pro rata backsolve | CONFIRMED | YC User Guide Quick Start p.1 and Q&A E.3 |
| I-28 | Dilution factor | NO AUTHORITY | Carta (secondary), UNVERIFIED |
| I-29 | Liquidation preference amount | **CORRECTED** | NVCA Model Charter (Oct 2025) §2.1 and footnote |
| I-30 | Exit waterfall (breakpoints) | CONFIRMED | NVCA Model Charter §2.1–2.2; YC Safe §1(d); Carta (secondary) |
| I-31 | Participating preferred with a cap | **CORRECTED** | NVCA Model Charter §2.2 and its cap footnote |
| I-32 | SAFE in a sale before a priced round | **CORRECTED** | YC Safe §1(b), §1(d), §2; Discount and MFN forms §1(b), §2 |
| I-33 | Safe Preferred liquidation amount | **CORRECTED** | YC Safe §2 "Safe Preferred Stock"; User Guide Appendix III v1.2 |
| I-34 | Unissued pool gets nothing | CONFIRMED | YC Safe §2 "Liquidity Capitalization"; User Guide C.1 |
| I-35 | Common-stock valuation input (409A) | CONFIRMED | 26 CFR §1.409A-1(b)(5)(iv)(B)(1) |
| I-36 | Anti-dilution | CONFIRMED | NVCA Model Charter §4.4.4 and §4.1 |
| I-37 | Share-maths precision | **CORRECTED** | YC User Guide Ex.1 Q5 pp.22–24 (recomputed); NVCA §4.4.4 |
| I-38 | Rounds reach the cash model | CONFIRMED | IAS 32.11, AG32; IFRS 9 3.1.1 |
| I-39 | Round larger than pre-money | **CORRECTED** | YC User Guide Q&A D.2 |
| I-40 | Vesting and share-based payment | CONFIRMED | IFRS 2 paras 15, 19, 20 |
| I-41 | Returns by shareholder class | NO AUTHORITY | Engine rule (uses J-26 XIRR) |

### Domain K: healthcare operations

| ID | Name | Verdict | Primary source |
|---|---|---|---|
| K-01 | Operational beds by category and tranche | **CONFLICT** (FOUNDER DECISION) | Manipal prospectus note 14 vs Park Medi World note 2; WHO Europe discharges indicator |
| K-02 | Occupied bed-days | CONFIRMED | WHO Europe HFA bed occupancy rate |
| K-03 | Occupancy ramp per tranche and blended occupancy | CONFIRMED (blending rule); ramp values UNVERIFIED | WHO Europe HFA bed occupancy rate |
| K-04 | Occupancy cap and guardrails | CONFIRMED (hard cap); thresholds UNVERIFIED | WHO Europe; Manipal and Park Medi World peer data |
| K-05 | Admissions from length of stay | CONFIRMED | WHO Europe HFA ALOS |
| K-06 | ALOS from actuals | CONFIRMED | WHO Europe HFA ALOS and discharges |
| K-07 | Bed turnover | CONFIRMED | Latvian SPKC metadata (turnover rate); Supercourse (interval, secondary) |
| K-08 | ARPOB (all-in) | CONFIRMED | Manipal prospectus note 16; Park Medi World note 5 |
| K-09 | ARPOB reconciliation | NO AUTHORITY | Seg (secondary) |
| K-10 | Inpatient revenue, bottom-up | NO AUTHORITY | Park Medi World note 9 (definition only); IFRS 15 B34 |
| K-11 | Outpatient visits | NO AUTHORITY | Manipal note 18 (definition only) |
| K-12 | Outpatient-to-inpatient conversion | NO AUTHORITY | none |
| K-13 | Operating-theatre capacity | **CORRECTED** | Zhang & Pandit, Br J Anaesth 2023 (NHS Model Hospital metrics) |
| K-14 | Surgeries | NO AUTHORITY | none |
| K-15 | Diagnostic volumes with machine caps | NO AUTHORITY | none |
| K-16 | Diagnostic revenue and reagent cost | NO AUTHORITY | none |
| K-17 | Pharmacy revenue and margin | NO AUTHORITY | Manipal note 11 (cost definition only) |
| K-18 | Emergency visits | NO AUTHORITY | Manipal note 18 (definition only) |
| K-19 | Payer mix, realisation and collections | CONFIRMED | IFRS 15 paras 51–52 and IE Example 3; HFMA MAP Keys FM-1, FM-2, AR-7 |
| K-20 | Doctor engagement models | NO AUTHORITY (payout formulas) | IFRS 15 B34–B36 (presentation only) |
| K-21 | Nurse staffing by ratio | **CORRECTED** | Indian Nursing Council / SIU norms (via JFMPC 2020); NABH 6th ed. KPI 21; BD Ordinance 1982 s.9 |
| K-22 | Other staff by ratio | **CORRECTED** | BD Ordinance 1982 s.9; bdnews24 (secondary) |
| K-23 | Variable costs per bed-day or per test | CONFIRMED | Manipal note 11 |
| K-24 | Equipment maintenance after warranty | NO AUTHORITY | none |
| K-25 | Hospital KPI set | CONFIRMED (definitions pinned) | HFMA FM-1, FM-2; NABH KPI 21; Br J Anaesth 2023; Manipal notes |
| K-26 | Break-even occupancy (EBITDA) | CONFIRMED | Sage *Encyclopedia of Health Care Management*, "Breakeven analysis" |
| K-27 | Cash break-even occupancy (with debt service) | NO AUTHORITY | derived from K-26 and J-09 |
| K-28 | Capex-per-bed cross-check | NO AUTHORITY (range); data point verified | IFC disclosure, Labaid project 42687 |
| K-29 | Implied market share | NO AUTHORITY | none |
| K-30 | Free or charity beds | NO AUTHORITY | none found |
| K-31 | Feeder clinic contribution | NO AUTHORITY | none |
| K-32 | Other healthcare modules | NO AUTHORITY | none |

---

## 3. Domain I: fundraising and cap table, detail

### Source key (domain I; all accessed 2026-10-21)

| Code | Source | URL |
|---|---|---|
| YC-CAP | Y Combinator, *Post-Money Safe: Valuation Cap only* (v1.2 form, .docx) | https://bookface-static.ycombinator.com/assets/ycdc/Postmoney%20Safe%20-%20Valuation%20Cap%20Only%20-%20FINAL-f2a64add6d21039ab347ee2e7194141a4239e364ffed54bad0fe9cf623bf1691.docx |
| YC-DISC | Y Combinator, *Post-Money Safe: Discount only* | https://bookface-static.ycombinator.com/assets/ycdc/Postmoney%20Safe%20-%20Discount%20Only%20-%20FINAL-b9ecb516615d60c6c4653507442aa2561023004368232b7d6e75edc9629acc99.docx |
| YC-MFN | Y Combinator, *Post-Money Safe: MFN only* | https://bookface-static.ycombinator.com/assets/ycdc/Postmoney%20Safe%20-%20MFN%20Only%20-%20FINAL-2bc87fa3d2ec5072a60d653aec9a885fb43879781e44341fa720a8e7d1cc42ff.docx |
| YC-PR | Y Combinator, *Pro Rata Side Letter* | https://bookface-static.ycombinator.com/assets/ycdc/Pro%20Rata%20Side%20Letter-d6dd8d827741862b18fba0f658da17fb4e787e5f2dda49584b9caea89bf42302.docx |
| YC-UG | Y Combinator, *Post-Money Safe User Guide* (33 pp., covers v1.0–v1.2) | https://bookface-static.ycombinator.com/assets/ycdc/SAFE%20User%20Guide-a47c6588327d73aa2799e61ed7c2cae9f1a0ee9acfa9c43b62039dc06e715832.pdf |
| YC-DEAL | Y Combinator, "The YC Deal" | https://www.ycombinator.com/deal |
| NVCA-COI | NVCA Model Certificate of Incorporation, updated 1 Oct 2025 (.docx, body and footnotes) | https://nvca.org/wp-content/uploads/2025/10/NVCA-Model-COI-10-1-2025.docx |
| NVCA-IRA | NVCA Model Investors' Rights Agreement, updated 1 Oct 2025 (.docx) | https://nvca.org/wp-content/uploads/2025/10/NVCA-Model-IRA-10-1-2025-2-1.docx |
| IAS32 | IFRS Foundation, IAS 32 *Financial Instruments: Presentation* (2026 issued HTML) | https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias32.html |
| IFRS9 | IFRS Foundation, IFRS 9 *Financial Instruments* (2026 issued HTML) | https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs9.html |
| IFRS2 | IFRS Foundation, IFRS 2 *Share-based Payment* (2026 issued HTML) | https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs2.html |
| XL-YF | Microsoft Support, "YEARFRAC function" | https://support.microsoft.com/en-us/office/yearfrac-function-3844141e-c76d-4143-82b6-208454ddc6a8 |
| 409A | 26 CFR §1.409A-1 (via Cornell LII) | https://www.law.cornell.edu/cfr/text/26/1.409A-1 |
| CARTA | Carta help centre pages as quoted in `competitors/carta-pulley.md` §6 (C-ROUND, C-WF, C-PFFAQ, C-DC) (secondary) | URLs listed in that file's source key |
| PULLEY | Pulley help centre pages as quoted in `competitors/carta-pulley.md` §6 (secondary) | URLs listed in that file's source key |

**Status of the YC User Guide.** The guide says it is "an explanatory and illustrative document" and that a transaction is governed "only by the applicable fully executed agreement(s)" (YC-UG p.7). Where the guide and a form differ, the form wins. They did not differ on any point below.

---

### I-01 Share ledger · CONFIRMED
- **Sources:**
  - YC-CAP §1(e): "This Safe will automatically terminate … immediately following the earliest to occur of: (i) the issuance of Capital Stock to the Investor pursuant to the automatic conversion of this Safe".
  - YC-UG pp.19–30: every cap table lists holders by class, and the class columns sum to the totals (for example "Total fully diluted 9,250,000 0 750,000 10,000,000").
- **Verdict: CONFIRMED.** Holdings by holder × class, Σ holders = issued per class, and a converted SAFE leaving a 0 balance (it terminates) all match.
- **Bangladesh note (UNVERIFIED; bdlaws unreachable):** the Companies Act 1994 requires a register of members, and shares carry a nominal (par) value. The ledger should therefore store par value per class so that share capital and share premium can be split (I-38). Confirm the section numbers against the Act text.

### I-02 Fully diluted and outstanding share counts · CONFIRMED
- **Source:** YC-UG Ex.1, p.19: "Total outstanding 9,250,000 0 650,000 9,900,000" (founders + options outstanding + promised options), then "Options available … 100,000" and "Total fully diluted … 10,000,000". Q&A B.4 lists what the Company Capitalization includes: "Outstanding shares of Capital Stock", "Outstanding Options", "Promised Options", "Unissued Option Pool".
- **Verdict: CONFIRMED.** FD = issued + outstanding options + promised options + unissued pool; Outstanding = FD − unissued pool. YC's "outstanding" includes outstanding *and promised* options, so Finioo must use that definition, not "issued shares only".

### I-03 Ownership per holder · CONFIRMED
- **Source:** YC-UG pp.19–30. Every table has two columns, "Outstanding Ownership" and "Fully Diluted Ownership", computed from current share counts (Ex.1 after the Series A: Founders "57.27% 51.54%").
- **Verdict: CONFIRMED.**

### I-04 Pre-money and post-money · CONFIRMED
- **Source:** YC-UG p.3: "if a company is raising $2 million at a $10 million pre-money valuation, generally that's the same as saying that it is raising $2 million at a $12 million post-money valuation."
- **Verdict: CONFIRMED.** `New % = New / Post` holds only when the pre-money includes all converting securities and the pool. YC-UG fn.1 (p.4) warns that if SAFEs are kept out of the pre-money, the new money "is not getting 20% … it will be getting a little bit less". That case is I-06.

### I-05 Round price, percentage-ownership method · CONFIRMED
- **Source:** YC-UG Ex.1, p.20: "Series A Price per Share = pre-money valuation / (total fully diluted shares post safe conversion + option pool increase) = $15,000,000 / (11,764,705 + 1,695,000) = $1.1144".
- **Verdict: CONFIRMED.** "Total fully diluted shares post safe conversion" = PreFD + ConvertedShares. YC's term sheet in the example states that the pre-money "includes … all shares of Company capital stock issued in respect of outstanding safes and/or convertible promissory notes" (p.19). That makes this YC's default method.

### I-06 Round price, pre-money ("post-financing dilution") method · CONFIRMED
- **Sources:**
  - YC-UG p.4 fn.1, which describes the case where converting SAFEs are left out of the pre-money: "the Series A new money is not getting 20% … Thus in this footnote example, the effective post-money valuation will be greater than $50 million."
  - Carta (secondary; teardown §6.10): PPS = Pre ÷ (Pre FD + Pool increase); post = Pre + New + Converted value.
- **Verdict: CONFIRMED.** YC confirms the economics (effective post-money above Pre + New), and Carta gives the formula. The name of the method is Carta's. Finioo should describe it in plain words ("convertibles sit outside the pre-money").

### I-07 Round price, dollars-invested method · NO AUTHORITY
- **Best source (secondary):** Carta, teardown §6.10: PPS = Pre ÷ (Pre FD + Pool increase + Converted shares − Shares from convertible principal).
- **Verdict: NO AUTHORITY, UNVERIFIED.** Neither YC nor NVCA defines it; it is a negotiated term-sheet convention. Priority is Later.

### I-08 New shares for new money · CONFIRMED
- **Source:** YC-UG p.20: "The Company will sell 4,486,719 shares of Series A Preferred Stock ($5,000,000 divided by the Series A price per share of $1.1144)."
- **Verdict: CONFIRMED.** 5,000,000 / 1.1144 = 4,486,719.3, so YC floors the result and uses a 4-decimal price. See I-37 for the precision rule.

### I-09 Option-pool top-up inside the pre-money (the "shuffle") · CONFIRMED
- **Source:** YC-UG p.19, Example 1 term sheet: the pre-money "includes (i) an ungranted and unallocated employee option pool representing 10% of the fully-diluted post-closing capitalization". Result: "Option pool increase: 1,695,000 shares", "Series A price per share: $1.1144"; post-closing "Options available 1,795,000 … 10.00%" (p.20).
- **Verdict: CONFIRMED.** The catalogue's closed form gives X = 1,694,570, which YC rounds to 1,695,000. The resulting pool is 1,795,000 / 17,946,424 = 10.00%. The target pool is the *available* (unissued) pool after the round, which counts the existing unissued options. YC rounds X to the nearest thousand in its example; that rounding is not a rule, so Finioo should round down to whole shares and show the exact target achieved.

### I-10 Option-pool top-up after the money · NO AUTHORITY
- **Best source (secondary):** Carta, teardown §6.3: the post-money method "expands the option pool after the new investment… new investors facing some dilution".
- **Verdict: NO AUTHORITY, UNVERIFIED.** YC and NVCA describe only the pre-money convention. The arithmetic is simple; keep it as a labelled option.

### I-11 Post-money SAFE ownership · CONFIRMED
- **Source:** YC-UG Q&A D.2 (p.13): "$500k / $5 million = 10%". Quick Start p.1: "$500k, then the ownership sold would be 0.5/6.7 = ~7.5%".
- **Verdict: CONFIRMED.** This is the floor ownership. It rises if the standard leg wins (I-14).

### I-12 Company Capitalization for post-money SAFEs · CONFIRMED
- **Sources:**
  - YC-CAP §2: "'Company Capitalization' is calculated as of immediately prior to the Equity Financing … Includes all Converting Securities; … Includes the Unissued Option Pool, except that any increase … will only be included to the extent that the number of Promised Options exceeds the Unissued Option Pool".
  - YC-UG p.19–20: "= 9,250,000 + 650,000 + 100,000 + (Company Capitalization * 15%) = 10,000,000 / (100% - 15%) = 11,764,705".
- **Verdict: CONFIRMED.** `CC = ExistingFD / (1 − Σ own_i)` is YC's own algebra. "Converting Securities" includes the post-money SAFEs themselves, which is what makes the formula circular and the division necessary. Pre-money SAFEs and notes enter ExistingFD as their converted shares (see I-16).

### I-13 Safe Price · CONFIRMED
- **Source:** YC-CAP §2: "'Safe Price' means the price per share equal to the Post-Money Valuation Cap divided by the Company Capitalization."
- **Verdict: CONFIRMED.**

### I-14 "Greater of" conversion · CONFIRMED
- **Sources:**
  - YC-CAP §1(a): "this Safe will automatically convert into the greater of: (1) the number of shares of Standard Preferred Stock equal to the Purchase Amount divided by the lowest price per share of the Standard Preferred Stock; or (2) … Safe Preferred Stock equal to the Purchase Amount divided by the Safe Price."
  - YC-UG Ex.1 Q5 (pp.22–24): Investor B takes the standard leg (1,216,360 shares at $0.6577). Investor A's Company Capitalization then includes B's actual shares: "(10,000,000 + 1,216,360) / (100% - 5%) = 11,806,694".
- **Verdict: CONFIRMED.** Two points for the spec:
  - The standard leg uses the *lowest* Standard Preferred price.
  - When one SAFE takes the standard leg, the other SAFEs' Company Capitalization includes its actual shares. The round price depends on those shares too, so the solve is circular (A-30).

### I-15 Pre-money SAFE and note cap price · CONFIRMED
- **Sources:**
  - YC-UG Ex.2, p.25: "Safe Price = Pre-Money Valuation Cap / Pre-Money Safe Company Capitalization = $3,800,000 / (Pre-Financing Fully Diluted Shares + Option Pool Increase) = $3,800,000 / (10,000,000 + 1,700,000) = $0.3248".
  - YC-UG Q&A B.4 table (p.10): the original safe's capitalization includes the "Option Pool Increase" and excludes "Safes, convertible notes and other similar convertibles".
- **Verdict: CONFIRMED.** The note half of this entry rests on Carta (secondary): notes use the pre-money cap formula. That is market practice, not a standard, because every note defines its own capitalization. Store the note's own definition when it differs.

### I-16 Mixed stacks · CONFIRMED
- **Source:** YC-UG Ex.2, p.25: "Post-Money Safe Company Capitalization = … = 10,000,000 + 615,763 + (Post-Money Safe Company Capitalization * 10%) = 10,615,763 / (100% - 10%) = 11,795,292". Q&A F.4: mixing creates "cap table uncertainty, and the company will have to commit to careful cap table modeling".
- **Verdict: CONFIRMED.** Pre-money instruments convert first, and their shares enter the post-money CC. Keep the warning.

### I-17 Discount price · CONFIRMED
- **Source:** YC-DISC §1(a): "convert into the number of shares of Safe Preferred Stock equal to the Purchase Amount divided by the Discount Price". §2: "'Discount Price' means the lowest price per share of the Standard Preferred Stock sold in the Equity Financing multiplied by the Discount Rate." The cover page defines the Discount Rate as "[100 minus the discount]%".
- **Verdict: CONFIRMED.** `DiscountPrice = lowest Standard PPS × (1 − discount)`. It is circular when the SAFE's shares sit inside the pre-money (YC's default, I-05).

### I-18 Conversion price with cap and discount · CONFIRMED
- **Sources:**
  - YC-UG Appendix I §1 (v1.0 combined form): "Either the Post-Money Valuation Cap or the Discount Rate applies … depending on which calculation is most advantageous to the investor."
  - YC-UG Appendix III, v1.1 (8/28/2021): "Removal of the Valuation Cap and Discount Version of the Post-Money Safe."
- **Verdict: CONFIRMED.** "Most advantageous" means the lowest price, so `min(CapPrice, DiscountPrice)` is right, and the StandardPPS leg is redundant whenever a discount exists. Keep this for notes and legacy combined SAFEs. On a post-money combined SAFE, the cap leg uses the post-money CC (I-12), not the pre-money formula.

### I-19 MFN SAFE · CONFIRMED
- **Sources:**
  - YC-MFN §3: "In the event the Investor determines that the terms of the Subsequent Convertible Securities are preferable … the Investor will notify the Company in writing within 10 days … the Company agrees to amend and restate this instrument to be identical to the instrument(s) evidencing the Subsequent Convertible Securities."
  - YC-UG Appendix I §3: "the MFN Provision typically provides only one opportunity to amend the safe … does not permit the 'cherry-picking' of terms."
  - YC-DEAL: "YC's MFN SAFE will automatically convert in the priced round on the terms of the lowest cap SAFE".
- **Verdict: CONFIRMED.** Additional spec points:
  - The amendment is the investor's election (within 10 days of notice). Choosing the "best" later instrument is a modelling assumption, which YC's own deal page also uses. Let the user override which instrument the MFN adopts.
  - Side letters with non-economic terms do not trigger the MFN (v1.2 change, YC-UG p.33).
  - If not yet amended at an Equity Financing, the MFN SAFE converts into Standard Preferred at the round price (YC-MFN §1(a)). In a sale, it gets the Purchase Amount only (see I-32).

### I-20 Fixed-percentage convertible (YC 7%) · CONFIRMED
- **Source:** YC-DEAL: "We invest $125,000 on a post-money SAFE in return for 7% of your company" and "YC's $125k SAFE will convert in the priced round into 7% of the company's equity (including any existing option pool)".
- **Verdict: CONFIRMED.** `Shares = CC × 7%`, with CC per I-12 (it includes the existing pool and excludes the round's pool increase). This is equivalent to a post-money cap of $125,000 / 7% ≈ $1.786M.

### I-21 Convertible-note interest · CONFIRMED
- **Sources:**
  - XL-YF: "YEARFRAC calculates the fraction of the year represented by the number of whole days between two dates". Its bases are "US (NASD) 30/360", "Actual/actual", "Actual/360", "Actual/365" and "European 30/360".
  - Carta (secondary; teardown §6.7): interest accrues to the closing date.
- **Verdict: CONFIRMED.** Simple interest = `P × r × YEARFRAC(issue, close, basis)`. The basis comes from the note. Compounding, if any, also comes from the note. No standard sets a default, so store both per instrument, as the catalogue says. Pin the 30/360 variant (US NASD or European), because they differ at month-ends.

### I-22 Convertible note on the balance sheet · CONFIRMED
- **Sources:**
  - IAS32.11 (definition of a financial liability).
  - IFRS9 4.2.1: "An entity shall classify all financial liabilities as subsequently measured at amortised cost … except for: (a) financial liabilities at fair value through profit or loss."
  - IAS32.AG32: "On conversion of a convertible instrument at maturity, the entity derecognises the liability component and recognises it as equity. … There is no gain or loss on conversion at maturity."
- **Verdict: CONFIRMED** for the debt mechanics: accrued interest is a finance cost, and on conversion the carrying amount moves to equity with no gain or loss. Caveat: a startup note converts at a cap or discount into a *variable* number of shares, so its conversion option is an embedded derivative (IFRS9 4.3.3). The same simplification issue as I-23 applies; cover both in FD-08.

### I-23 SAFE on the balance sheet before conversion · CORRECTED (FD-08 still open)
- **Sources:**
  - IAS32.11(b)(i): a financial liability includes "a contract that will or may be settled in the entity's own equity instruments and is: (i) a non-derivative for which the entity is or may be obliged to deliver a variable number of the entity's own equity instruments".
  - IAS32.25: an instrument that requires cash on "uncertain future events … beyond the control of both the issuer and the holder" is "a financial liability of the issuer", unless an exception applies (not genuine, liquidation only, or puttable).
  - IFRS9 4.3.3: an embedded derivative "shall be separated from the host" when it is not closely related. 4.3.5: an entity "may designate the entire hybrid contract as at fair value through profit or loss".
  - YC-CAP: conversion is into "the Purchase Amount divided by the … price" (a variable number of shares), and §1(b) and §1(c) pay cash on a Liquidity or Dissolution Event.
- **Verdict: CORRECTED.**
  - **Classification:** liability. This confirms the catalogue's default (a); option (b), equity before conversion, is ruled out under IFRS.
  - **Measurement:** "at cost, no remeasurement" is not what IFRS 9 gives. The SAFE either has its conversion feature split out and measured at fair value through profit or loss (with the host at amortised cost), or is designated whole at fair value through profit or loss. In both cases the carrying amount moves with the company's value.
  - **Corrected rule:** post to "SAFE (financial liability)" when the company becomes party to it (IFRS 9 3.1.1; the SAFE is issued "in exchange for the payment", so signing and payment normally coincide); measure at fair value through profit or loss, or take the simplified at-cost option labelled "not IFRS 9 measurement; requires CA review". On conversion, transfer the carrying amount to equity (AG32, by analogy).
  - **Why it stays a founder decision:** a fair-value SAFE needs a valuation input that most founders cannot supply. The simplification is defensible for an internal plan. It is not defensible for statements presented to a bank as IFRS.
- **YC's own view** (YC-UG p.17: "we've always intended and believed the safe … to be an equity security") is a legal and tax characterisation. It does not govern IFRS classification.
- **Bangladesh note (UNVERIFIED):** Bangladesh applies IFRS through the Financial Reporting Council, so the IAS 32 result carries over. No Bangladesh-specific SAFE guidance was found.

### I-24 YC pro rata right · CONFIRMED
- **Source:** YC-PR: "Pro rata share … is the ratio of (x) the number of shares of Capital Stock issued from the conversion of all of the Investor's Safes with a 'Post-Money Valuation Cap' to (y) the Company Capitalization. The Pro Rata Right … shall automatically terminate upon the earlier of (i) the initial closing of the Equity Financing". YC-UG p.20: "Investor B's pro rata = Total Series A Shares * pro rata ownership percentage = 4,486,719 * 10%".
- **Verdict: CONFIRMED.** The right is a percentage of *total* Standard Preferred sold (including the pro rata shares themselves), at the Standard price. If the standard leg wins, the ratio rises (YC Ex.1 Q5: 10.3%). The side letter is only available with post-money-cap SAFEs (YC-UG E.2).

### I-25 NVCA investor pro rata · CORRECTED
- **Source:** NVCA-IRA §4.1(b): a Major Investor may buy "up to that portion of such New Securities which equals the proportion that (x) the Common Stock then held by such Major Investor (including all shares of Common Stock then issuable … upon conversion and/or exercise … of the Preferred Stock and any other Derivative Securities …) bears to (y) the total Common Stock of the Company then outstanding (assuming full conversion and/or exercise …". "Derivative Securities" means securities convertible into Common Stock, "including options and warrants".
- **Verdict: CORRECTED.**
  - **Formula:** `ProRata = holder's as-converted common (including its outstanding options or warrants) / total as-converted common outstanding (all preferred converted, all outstanding options and warrants exercised)`.
  - **Denominator:** the unissued pool is not outstanding, so it is excluded. The catalogue's "total FD" would include it and understate the right. "Converting shares" (SAFEs and notes converting in the round) count only once they are issued as preferred.
  - **Further rules:** the right belongs to Major Investors only. It carries a second-round over-allotment of unsubscribed shares among "Fully Exercising Investors". Exempted Securities (such as pool grants and conversion shares) do not trigger it (§4.1(d)).

### I-26 Pro rata sits inside the stated round · CONFIRMED
- **Sources:** YC-UG p.20: "The Company will sell 4,486,719 shares … Investor C, the lead investor, will purchase 3,589,375 shares ($4,000,000 …) and Investor B will exercise its pro rata right" within the $5m raise. Pulley (secondary): "Total New Money… includes the lead investor and the pro-rata from existing investors".
- **Verdict: CONFIRMED** by the primary YC example.

### I-27 YC pro rata backsolve · CONFIRMED
- **Source:** YC-UG Quick Start p.1–2: "Safe Pro Rata Allocation % = Series A New Investors % / (100% - Safes with Pro Rata %) - Series A New Investors %" and "25% / (100% - 15%) - 25% = 4.41%". Q&A E.3: "Safes % with Pro Rata = 100% - Series A New Investors % / Series A Total Round %", "100% - (25%/28%) = 10.7%".
- **Verdict: CONFIRMED.**

### I-28 Dilution factor · NO AUTHORITY
- **Best source (secondary):** Carta reports an "Existing stakeholder dilution factor" (teardown §6.9).
- **Verdict: NO AUTHORITY, UNVERIFIED.** `1 − %after / %before` is a definition, with no standard behind it. YC uses "dilution" differently, to mean the percentage sold in a round (Quick Start: "Series A dilution: 39.41%"). Label Finioo's metric clearly so the two are not confused.

### I-29 Liquidation preference amount · CORRECTED
- **Sources:**
  - NVCA-COI §2.1 (non-participating): "an amount per share of each such series of Preferred Stock equal to the greater of (i) [__ times] the applicable Original Issue Price, plus any dividends declared but unpaid thereon, or (ii) such amount per share as would have been payable had all shares … been converted into Common Stock".
  - NVCA-COI footnote: if "accruing dividends are provided for", use "the Original Issue Price, plus any Accruing Dividends accrued but unpaid thereon, whether or not declared, together with any other dividends declared but unpaid thereon."
  - NVCA-COI §1, non-cumulative dividend option (the charter offers non-cumulative, cumulative "Accruing Dividends", and as-converted alternatives): "shall not be cumulative, and no right to dividends shall accrue".
- **Verdict: CORRECTED.**
  - **Formula:** `Pref per share = multiple × OIP + dividends declared but unpaid (+ Accruing Dividends accrued but unpaid, only if the charter elects cumulative dividends)`. Class total = per share × outstanding shares.
  - **Dividends:** the catalogue's "+ accrued dividends" must default to **zero accrual**. The NVCA preference text adds only dividends *declared* but unpaid, unless the charter elects cumulative Accruing Dividends.
  - **Conversion:** the "greater of" as-converted alternative belongs to the waterfall (I-30).

### I-30 Exit waterfall (breakpoints) · CONFIRMED
- **Sources:**
  - NVCA-COI §2.1: preferred is paid "on a pari passu basis based on their respective Liquidation Amounts … before any payment shall be made to the holders of Common Stock". If insufficient, holders "share ratably … in proportion to the respective amounts which would otherwise be payable". §2.2 (non-participating): the remaining assets go to common "pro rata based on the number of shares of Common Stock held".
  - YC-CAP §1(d): the SAFE is "Junior to payment of outstanding indebtedness and creditor claims, including … convertible promissory notes", "On par with payments for other Safes and/or Preferred Stock", and "Senior to payments for Common Stock".
  - Carta (secondary): the breakpoint method, options "in the money" at strike.
- **Verdict: CONFIRMED.** The order (debt and notes, then preferred and SAFEs pari passu by preference, then common with as-converted participants) matches. A non-participating holder takes the greater of preference or as-converted (NVCA §2.1(ii)), which is the catalogue's "converts when the common price per share exceeds its per-share preference". The vested-options-only treatment and the strike-price netting are Carta's (secondary) and plan-specific.
- **Bangladesh note (UNVERIFIED):** in a Bangladeshi winding-up, statutory preferential creditors (taxes, wages) rank ahead of other debt under the Companies Act 1994. Preference shares are a recognised class there. "Deemed liquidation" on a share sale exists only by contract (articles or shareholders' agreement), not by statute. Confirm with counsel.

### I-31 Participating preferred with a cap · CORRECTED
- **Source:** NVCA-COI footnote to §2.2 (participating): "if the aggregate amount which the holders of Preferred Stock are entitled to receive under Sections 2.1 and 2.2 shall exceed [$___] per share … (the 'Maximum Participation Amount'), each holder … shall be entitled to receive … the greater of (i) the Maximum Participation Amount and (ii) the amount such holder would have received if all shares of Preferred Stock had been converted into Common Stock".
- **Verdict: CORRECTED.** The cap is not simply a stop. The formula per share is `Payout = max( min(Pref + participation share, MaxParticipationAmount), AsConvertedAmount )`. The cap is stated per share in dollars, often set as a multiple of the issue price.

### I-32 SAFE in a sale before a priced round · CORRECTED
- **Sources:**
  - YC-CAP §1(b): the investor receives "the greater of (i) the Purchase Amount (the 'Cash-Out Amount') or (ii) the amount payable on the number of shares of Common Stock equal to the Purchase Amount divided by the Liquidity Price".
  - YC-CAP §2: "'Liquidity Price' means the price per share equal to the Post-Money Valuation Cap divided by the Liquidity Capitalization". Liquidity Capitalization "Excludes the Unissued Option Pool" and excludes SAFEs "receiving Cash-Out Amounts".
  - YC-DISC §2: "'Liquidity Price' means … the fair market value of the Common Stock at the time of the Liquidity Event … multiplied by the Discount Rate."
  - YC-MFN §1(b): the investor receives "equal to the Purchase Amount (the 'Cash-Out Amount')", with no conversion alternative.
- **Verdict: CORRECTED.** The catalogue's formula is right for **cap** SAFEs (golden checks: YC-UG p.22, $10m sale gives Investor A $500,026; p.22, $3m sale gives cash-out). It must add:
  - **Discount-only SAFE:** `Payout = max(Purchase, Purchase / (FMV per common share × DiscountRate) × FMV per share) = max(Purchase, Purchase / DiscountRate)` once common is in the money. YC-UG Appendix I §2 calls this "a modest fixed return, equal to the Purchase Amount divided by the Discount Rate".
  - **MFN SAFE not yet amended:** `Payout = Purchase` (cash-out only).
  - **Fixed point:** whether each SAFE takes cash changes the Liquidity Capitalization of the others (SAFEs taking cash leave it). Solve iteratively, as YC does in Ex.1 Q3–Q4. Pre-money SAFEs that convert enter the post-money SAFEs' Liquidity Capitalization (YC-UG Ex.2 Q3: "(9,550,000 + 502,631) / 90%").
  - The ranking (junior to debt, pari passu with preferred) is confirmed. Carta's treatment of SAFEs as debt is wrong for YC SAFEs.

### I-33 Safe Preferred liquidation amount · CORRECTED
- **Sources:** YC-CAP §2: Safe Preferred Stock has "the identical rights, privileges, preferences, seniority, liquidation multiple and restrictions as the shares of Standard Preferred Stock, except that any price-based preferences (such as the per share liquidation amount …) will be based on the Safe Price." YC-UG Appendix III v1.2: "if in a liquidation event the Standard Preferred Stock will receive two times its original issue price, then Safe Preferred Stock will also receive two times its original issue price."
- **Verdict: CORRECTED.**
  - **Formula:** `Pref per Safe Preferred share = Safe Price × (Standard Preferred multiple)`, so the class total = Purchase × multiple.
  - **When the multiple is 1×:** "equals the purchase amount (1×)" holds only then.
  - **When the standard leg wins:** the holder gets Standard Preferred at the round price, and the total is again Purchase × multiple.

### I-34 Unissued pool gets nothing · CONFIRMED
- **Source:** YC-CAP §2, Liquidity Capitalization: "Excludes the Unissued Option Pool." YC-UG C.1: "equity that isn't actually issued and outstanding, like the Unissued Option Pool, is simply not part of the equation." NVCA-COI §2.2 distributes to "holders of shares".
- **Verdict: CONFIRMED.**

### I-35 Common-stock valuation input (409A) · CONFIRMED
- **Source:** 409A, §1.409A-1(b)(5)(iv)(B)(1): a previously calculated value is not reasonable if it "fails to reflect information available after the date of the calculation" or "the value was calculated with respect to a date that is more than 12 months earlier than the date for which the valuation is being used."
- **Verdict: CONFIRMED** (US entities only).
- **Bangladesh note:** there is no Bangladeshi equivalent. For ESOPs, BSEC rules apply to listed companies only (UNVERIFIED). Keep the field generic ("independent valuation of common, date").

### I-36 Anti-dilution · CONFIRMED
- **Sources:**
  - NVCA-COI §4.4.4 (broad-based weighted average): "CP2 = CP1* (A + B) / (A + C)". A is "the number of shares of Common Stock outstanding immediately prior to such issuance … (treating for this purpose as outstanding all shares of Common Stock issuable upon exercise of Options outstanding … or upon conversion … of Convertible Securities (including the Preferred Stock)". The price is "calculated to the nearest one-hundredth of a cent".
  - NVCA-COI full-ratchet alternative: the Conversion Price is "reduced … to the consideration per share received by the Corporation".
  - NVCA-COI §4.1: the conversion ratio is "determined by dividing the applicable Original Issue Price by the applicable Conversion Price".
- **Verdict: CONFIRMED.** The teardown's "from general knowledge, UNVERIFIED" note is now cleared. Add the NVCA rounding (nearest $0.0001) to I-37.

### I-37 Share-maths precision · CORRECTED
- **Sources:**
  - YC-UG Ex.1 Q5 (pp.22–24): "Series Seed price per share: $0.6577" and "(1) Purchase Amount divided by Series Seed price per share … 1,216,360 shares" (800,000 / 0.6577 = 1,216,360.0).
  - YC-UG Ex.1 Q2 (p.20): "= 10,000,000 / (100% - 15%) = 11,764,705" (Company Capitalization shown floored).
  - NVCA-COI §4.4.4: "(calculated to the nearest one-hundredth of a cent)".
- **Verdict: CORRECTED.** We recomputed YC's examples with exact fractions (scratch check, Python `fractions`):
  - **Ex.1 Q5:** solving the circular price exactly gives PPS ≈ $0.657714, Investor B 1,216,333 and Investor A 590,333 shares. YC's figures (1,216,360 and 590,334) come only from rounding the price to 4 decimals *before* dividing, inside the circular solve.
  - **Ex.1 Q2:** flooring CC first (11,764,705) and keeping it exact (11,764,705.88) give the same shares (588,235 and 1,176,470).
  - **Catalogue golden:** flooring CC first gives 1,111,111, not the "1,111,110" the catalogue cites. We could not reproduce that failure case; remove it from the test rationale.

  **Corrected rule:**
  - Round each round price per share to 4 decimals (a stored per-round setting) before any shares are computed from it, including on every pass of the circular solve.
  - Keep the Company Capitalization and ownership percentages exact.
  - Compute `shares = floor(CC × own)` or `floor(amount / rounded price)` once.
  - Round NVCA anti-dilution prices to $0.0001.
  - Make YC Examples 1 and 2 (all questions) golden tests.

### I-38 Rounds reach the cash model · CONFIRMED
- **Sources:** IFRS9 3.1.1: an entity recognises a financial liability "when, and only when, the entity becomes party to the contractual provisions of the instrument". IAS32.AG32 (conversion moves the carrying amount to equity). YC-UG "How" (p.5): the parties "mutually date and sign a safe, and the investor sends the company the purchase amount".
- **Verdict: CONFIRMED,** with one refinement. IFRS 9 ties recognition to becoming party to the contract, and YC-CAP issues the SAFE "in exchange for the payment", so signing and payment normally coincide. Store both dates; if they differ, post the cash on the receipt date and flag the gap. Post the priced round's share capital and share premium on its closing date. The rest is an engine rule (C-6).
- **Bangladesh note (UNVERIFIED):** under the Companies Act 1994, the excess over nominal value goes to share premium, and a return of allotment must be filed with the Registrar (RJSC). For foreign investors, shares are issued against inward remittance, which a bank reports to Bangladesh Bank.

### I-39 Round larger than pre-money · CORRECTED
- **Source:** YC-UG Q&A D.2: "Is there a maximum amount of money that can be raised on a post-money safe? Yes. Raising more than the Post-Money Valuation Cap would result in negative ownership for founders!"
- **Verdict: CORRECTED.**
  - **Priced rounds:** `New ≥ Pre` is allowed with a warning. No standard forbids it.
  - **Post-money SAFEs:** `Σ own_i = Σ Purchase_i / Cap_i` must stay **below 100%**. At 100% or more, `CC = ExistingFD / (1 − Σ own)` is undefined or negative, so this is a **hard error**. Add a soft warning well below that (for example above 25%; the threshold is a product choice).

### I-40 Vesting and share-based payment · CONFIRMED
- **Source:** IFRS2 para 15: "If the equity instruments granted do not vest until the counterparty completes a specified period of service … The entity shall account for those services as they are rendered by the counterparty during the vesting period, with a corresponding increase in equity." Para 20: recognise based on "the best available estimate of the number of equity instruments expected to vest".
- **Verdict: CONFIRMED** (Later). For the spec:
  - **Graded vesting:** monthly vesting after a cliff is graded. IFRS 2's Implementation Guidance (IG11, referenced from para 19) treats each instalment as a separate grant, which front-loads the expense. The IG text needs an IFRS subscription and was not read, so UNVERIFIED.
  - **Forfeitures:** reduce the estimate of instruments expected to vest (para 20).

### I-41 Returns by shareholder class · NO AUTHORITY
- **Verdict: NO AUTHORITY** (engine rule). Per-class cash flows follow the waterfall (I-30) and dividends. The IRR uses XIRR (J-26), whose authority is the Excel documentation cited in domain J.

---

### Bangladesh: is a SAFE legally recognised? (UNVERIFIED)

The brief asked this directly. The honest answer is that **this research could not confirm it either way**:
- bdlaws.minlaw.gov.bd (Companies Act 1994) refused every connection.
- The web-search budget was exhausted before Bangladesh Bank and BIDA pages could be searched.

What follows is the analyst's understanding. It is **not** verified and is not legal advice:
1. The Companies Act 1994 lets a company issue shares (with a nominal value) and debentures. A SAFE is neither. In Bangladesh it would be a private contract, with the cash typically booked as an advance against future shares ("share money deposit"). That label carries its own regulatory expectations about timely allotment, which need confirming.
2. Foreign equity into a Bangladeshi private company is made by issuing shares against inward remittance. A non-resident's SAFE, with no shares issued and a possible cash-out, may be treated as a foreign borrowing, which needs approval. This is the main risk.
3. In practice, many Bangladeshi startups that raise on SAFEs do so through a foreign holding company (Delaware or Singapore). The SAFE is then governed by that jurisdiction's law, and the YC mechanics apply in full.

**Recommendation for Finioo:** support SAFE mechanics exactly as YC documents them, but show a Bangladesh notice on any SAFE in a model whose company is Bangladesh-domiciled: "SAFE recognition under Bangladeshi company and foreign-exchange law is not confirmed. Take legal advice." Re-run this item with search budget available, checking the Companies Act 1994 text, the Bangladesh Bank Foreign Exchange Transactions Guidelines (inward investment chapter), and any BIDA or Startup Bangladesh guidance.

---

## 4. Domain K: healthcare operations, detail

Access date for every source: 2026-10-21. Quotes are exact unless marked otherwise. Where a page could not be fetched (Bangladesh government sites refused connections; NSE/BSE and hospital investor sites returned 403), the quote is marked **[search snippet]** or **[tool extract]** and the item is treated as weaker evidence.

**Research limits.** The shared web-search budget for this turn ran out partway through domain K, so a few leads stayed open: the CIMA definition of break-even point, the full text of Schedule C of the 1982 Ordinance (bdlaws was unreachable), Delhi and Bangladesh free-bed rules, and DGDA MRP rules. Those items are marked UNVERIFIED below.

**Source key (domain K; all accessed 2026-10-21):**

| Code | Source | URL |
|---|---|---|
| WHO-BOR | WHO Regional Office for Europe, European Health Information Gateway, HFA indicator E992913.T "Bed occupancy rate (%), acute care hospitals only" (definition follows the joint Eurostat/OECD/WHO data collection) | https://gateway.euro.who.int/en/indicators/hfa_542-6210-bed-occupancy-rate-acute-care-hospitals-only/ |
| WHO-ALOS | Same gateway, HFA indicator E992901.T "Average length of stay, all hospitals" (and E992911.T, acute only) | https://gateway.euro.who.int/en/indicators/hfa_540-6100-average-length-of-stay-all-hospitals/ |
| WHO-DIS | Same gateway, HFA indicator E992952.T "Number of all hospital discharges" | https://gateway.euro.who.int/en/indicators/hfa_535-6011-number-of-all-hospital-discharges/ |
| SPKC | Centre for Disease Prevention and Control of Latvia, hospital bed-utilisation indicator metadata | https://statistika.spkc.gov.lv/Resources/PX/Databases/Health/Metadati/STAC_GF_metadati_en.html |
| SUPER | Peter Sims, "Information and Planning, Part I", Supercourse lecture lec7891, University of Pittsburgh (teaching material; secondary) | https://sites.pitt.edu/~super1/lecture/lec7891/006.htm |
| CMS-412 | 42 CFR §412.105(b), "Determination of number of beds" (US Medicare), via Cornell LII | https://www.law.cornell.edu/cfr/text/42/412.105 |
| MHEL | Manipal Health Enterprises Ltd, "Basis for Offer Price" (extract of the Red Herring Prospectus dated 23 July 2026), KPI notes 11–23, pp. 5–6 | https://indiaipo.jpmorgan.com/content/dam/jpmorgan/documents/india-private-limited/manipal-health-enterprises-ltd-basis-for-offer-price.pdf |
| PMW | Park Medi World Ltd, Abridged Prospectus (Dec 2025), KPI footnotes | https://www.nuvama.com/wp-content/uploads/2025/12/December-05-2025-%E2%80%93-PMWL-%E2%80%93-Abridged-Prospectus.pdf |
| GPT | GPT Healthcare Ltd, Investor Presentation Q4 & FY26 (copy held in the session scratchpad, `dl/GPT.pdf`) | company investor presentation |
| PL-FORH | Prabhudas Lilladher, Fortis Healthcare company update, Q1 FY27 (broker note; secondary; copy held in the session scratchpad) | plindia.com |
| NABH6 | NABH, *Accreditation Standards for Hospitals*, 6th edition (Jan 2025), Key Performance Indicators table | https://portal.nabh.co/images/Standards/NABH%20Hospital%20Accreditation%20Standard%206th%20Edition%20January%202025.pdf |
| INC/SIU | Sharma SK, Rani R. "Nurse-to-patient ratio and nurse staffing norms for hospitals in India: a critical analysis of national benchmarks." *J Family Med Prim Care* 2020;9(6):2631–2637 (quotes INC 1985, MCI 1990 and SIU 1991–92 norms) | https://pmc.ncbi.nlm.nih.gov/articles/PMC7491754/ |
| BD-ORD | Medical Practice and Private Clinics and Laboratories (Regulation) Ordinance 1982 (Ordinance No. IV of 1982), s.9 and Schedule C | https://bdlaws.minlaw.gov.bd/act-print-620.html (unreachable; search snippet only) |
| BDN24 | bdnews24.com, "Dhaka building housing eight private health centres exposes gaps in hospital oversight", 12 Jul 2026 (news; secondary) | https://bdnews24.com/bangladesh/ddb6c6f756da |
| HFMA | HFMA, *MAP Keys: Indicators of Revenue Cycle Excellence*, 2023 edition (AR-7 p.23; FM-1 pp.26–27; FM-2 pp.28–29) | https://www.hfma.org/wp-content/uploads/2023/10/2023-Edition-MAP-Keys.pdf |
| IFRS15 | IFRS 15 *Revenue from Contracts with Customers*, paras 9(e), 50–52, B34–B36 (text as adopted in Commission Regulation (EU) 2023/1803, OJ L 237, 26.9.2023), and IFRS 15 Illustrative Examples, Example 3 (IE10–IE13) | https://eur-lex.europa.eu/eli/reg/2023/1803/oj ; https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs15-ie.html |
| BJA-OT | Zhang C, Pandit JJ. "Getting operating theatre metrics right to underpin quality improvement: understanding limitations of NHS Model Hospital calculations." *Br J Anaesth* 2023;131(1):130–134 | https://pmc.ncbi.nlm.nih.gov/articles/PMC10308435/ |
| SAGE-BE | Stahl MJ (ed.), *Encyclopedia of Health Care Management*, Sage, 2007, entry "Breakeven analysis" | https://sk.sagepub.com/ency/edvol/embed/healthcaremanagement/chpt/breakeven-analysis |
| IFC-LAB | IFC Summary of Investment Information, Labaid Cardiac and General Hospital Ltd, project #42687 | https://disclosures.ifc.org/project-detail/SII/42687/labaid-cardiac-and-general-hospital-limited |
| SQ-AR25 | Square Pharmaceuticals PLC, Annual Report 2024-25, p.27 (associate Square Hospitals Ltd) and note 05 (p.96) | https://www.squarepharma.com.bd/PDF_for_Web_AR_25_SPL.pdf |


**Bangladesh, whole domain.** No Bangladeshi hospital operator publishes occupancy, OBD, ALOS or ARPOB. Square Hospitals is visible only through Square Pharmaceuticals' associate disclosure, which gives revenue and profit but no bed data (SQ-AR25 p.27: "SHL earned a Revenue and Net Profit of Tk. 6,872.60 million and 626.53 million respectively"). Evercare and Labaid are unlisted. Every Bangladesh hospital KPI benchmark in Finioo must therefore come from Indian listed comparables (definitions below) or from primary research, and must be labelled that way.

---

### K-01 Operational beds by category and tranche · CONFLICT · FOUNDER DECISION

- **Sources:**
  - MHEL, KPI note 14 (p.5): "Operational beds are the periodic average of hospital beds that are fully functional and ready for immediate use by inpatient s at any given time, excluding day-care beds." Note 13: "Licensed beds represent the total number of hospital beds approved by regulatory authorities in a facility."
  - PMW, KPI note 2: "Number of operational beds includes census beds (beds available for mid-night occupancy such as ICUs and wards) and non-census beds (all other beds available other than census beds, such as day-care beds and casualty beds)."
  - WHO-DIS: "The number of admissions/discharges excludes:a transfer from one department to another one at the same hospital; day-cases of day patients;"
  - CMS-412 (paraphrase; the tool would not return verbatim text): beds are counted as available bed-days in the period divided by days in the period. Observation beds, healthy-newborn bassinets and units that could not be opened within 24 hours are excluded.
- **Verdict: CONFLICT.** The tranche and pro-rating mechanics (beds × open share, day-prorated in the commissioning month) agree with CMS-412, which counts beds as available bed-days divided by days. The disagreement is over which beds belong in the occupancy base. Manipal, WHO/OECD and CMS exclude day-care (non-census) beds. Park Medi World includes day-care and casualty beds. The catalogue lists "day-care" as an ordinary bed category alongside ward, cabin and ICU, which would put it in the occupancy denominator (K-02).
  - Option A: occupancy base = census beds only (ward, cabin, ICU/HDU, NICU). Day-care beds are a separate capacity driven by cases per bed per day, outside occupancy and ARPOB's OBD.
  - Option B: include all operational beds, as Park Medi World does.
  - **Recommendation: Option A.** It matches WHO/OECD, CMS and the largest Indian peer (Manipal). A day-care bed that turns over twice a day would otherwise distort occupancy and ARPOB. Keep "licensed beds" as a third stored count; Bangladeshi licence categories are set by bed number.
- **Bangladesh note:** DGHS licence conditions depend on licence category and bed capacity (Seg S33, secondary). Licensed beds must therefore be stored separately from operational beds.

### K-02 Occupied bed-days · CONFIRMED

- **Source:** WHO-BOR (E992913.T): "Occupancy rate = Total number of bed-days during the year / (Number of beds available * 365 days) * 100". Counting convention (Germany country note on the same page): "The number of bed-days refers to the sum of all inpatients at midnight."
- **Verdict: CONFIRMED.** `OBD = OpBeds × D(t) × Occupancy` is the WHO identity rearranged for a month (D(t) in place of 365). Store the midnight-census convention with any imported actuals.

### K-03 Occupancy ramp per tranche and blended occupancy · CONFIRMED (blending rule); ramp values UNVERIFIED

- **Source:** WHO-BOR (quoted under K-02). The rate is total bed-days divided by total available bed-days, which is a ratio of totals.
- **Verdict: CONFIRMED** for the rule that blended occupancy equals `Σ OBD / Σ (OpBeds × D)`, computed and never typed (consistent with A-15). **UNVERIFIED** for the default ramp curve (35/55/65/72/75%). It comes from Seg, which cites CRISIL and operator anecdotes, both secondary. No standard sets ramp values; they stay labelled assumptions.

### K-04 Occupancy cap and guardrails · CONFIRMED (hard cap); thresholds UNVERIFIED

- **Source:** WHO-BOR: "Average number of days when hospital bed was occupied as % of available 365 days." Peer evidence: MHEL's peer table shows FY2026 occupancy of 64.45% (Manipal), 67.00%, 68.00% and 76.00% (Apollo, Fortis, Max as reported there).
- **Verdict: CONFIRMED** for occupancy ≤ 100% of operational census beds. **NO AUTHORITY** for the 85%, 95% and year-1 55% warning thresholds. They are product choices, consistent with listed-peer ranges of 60–76% but not set by any standard. A CAG India audit says Indian Public Health Standards expect public-hospital occupancy of at least 80% [search snippet, CAG Nagaland audit chapter 7], which is a public-sector norm and not relevant to private feasibility.
- **Note:** Real hospitals can briefly exceed 100% on a midnight census by using extra beds. The hard cap is right for a forecast, but imported actuals above 100% should warn, not fail.

### K-05 Admissions from length of stay · CONFIRMED

- **Source:** WHO-ALOS (E992901.T): "Total number of occupied hospital bed-days divided by the total number of admissions or discharges. Length of stay (LOS) of one patient = date of discharge - date of admission. If these are the same dates, then LOS is set to one day."
- **Verdict: CONFIRMED.** `Admissions = OBD / ALOS` rearranges the WHO identity. WHO allows admissions or discharges as the denominator, and they are equal in a steady state.

### K-06 ALOS from actuals · CONFIRMED

- **Sources:** WHO-ALOS (quoted under K-05). WHO-DIS (quoted under K-01) excludes day cases from discharges.
- **Verdict: CONFIRMED:** `ALOS = inpatient days / discharges`.
- **Comparability warning:** Manipal's ALOS (MHEL note 17) divides by "inpatients volume", which per note 19 includes "day-care patients who are admitted and discharged on the same day". That lowers Indian reported ALOS against the WHO definition; Manipal reports 2.78–2.93 days, while Park Medi World reports 6.35–6.97. Store the definition with each ALOS benchmark, just as for ARPOB.

### K-07 Bed turnover · CONFIRMED

- **Sources:**
  - SPKC (Latvian national statistics authority) [tool extract]: bed turnover is "the number of patients discharged and deceased during the period, divided by the average number of beds per period."
  - SUPER (secondary teaching material): "Turnover Interval = Average No. of days a bed is unoccupied between admissions ToI = (A-O) x 365 / D", with D = "Discharges and Deaths (No. per Year)".
  - The Pabón Lasso model (Bull Pan Am Health Organ 1986;20:341–57) that uses BOR, BTO and ALOS together is confirmed only through secondary citations. The original was not retrieved.
- **Verdict: CONFIRMED.** Both formulas match. Count deaths as discharges, as WHO-DIS does ("whether the patient returned to his home, was transferred to another inpatient facility or died").

### K-08 ARPOB (all-in) · CONFIRMED

- **Sources:**
  - MHEL, KPI note 16: "Average Revenue per Occupied Bed (ARPOB) refers to the average revenue generated per occupied bed and is calculated as revenue from hospital operations divided by the periodic average of occupied beds for the Year divided by number of days during the relevant year." (Average occupied beds × days = OBD.)
  - PMW, KPI note 5: "ARPOB is calculated as revenue from sale of services - healthcare divided by number of occupied bed days in the relevant year." PMW note 11 confirms that this revenue covers "in-patient and out-patient hospital receipts".
  - GPT investor presentation Q4 FY26 uses a different expansion: "ARPOB- Average Rate Per Occupied bed".
  - Max Healthcare footnotes its ARPOB as excluding Max Lab revenue [search snippet, Max Q3 FY24 release on BSE: "Excludes revenue from Max Lab operations"].
- **Verdict: CONFIRMED.** The numerator is hospital healthcare-services revenue, inpatient plus outpatient. It excludes non-hospital lines such as standalone labs and retail pharmacy, and other operating income. The denominator is OBD. Some secondary glossaries use inpatient revenue only, but the listed-company filings outrank them.
- **Unit rule (new, from the evidence):** Fortis and Narayana report ARPOB **per annum**. PL-FORH Exhibit 5 gives Fortis ARPOB by margin bucket as "ARPOB (INR mn)", 19.3–31.9 a year. Exhibit 7 converts the network figure to ₹74,247 "Rs per day" for Q1 FY27 (× 365 ≈ ₹27.1 mn a year). Narayana reports "₹19.2 Mn" for Q1 FY27 [search snippet]. Apollo, Max, Manipal and GPT report it per day. Every stored benchmark must carry its unit (per day or per annum) and its numerator definition.
- **Bangladesh note:** No Bangladeshi operator discloses ARPOB (see the domain note). Square's implied figure in Seg is a calculation, not a disclosure.

### K-09 ARPOB reconciliation · NO AUTHORITY

- **Source:** none authoritative. Seg §5.2 (secondary) proposes a ±5% top-down cross-check.
- **Verdict: NO AUTHORITY, UNVERIFIED.** This is a Finioo guardrail, not a standard. The 5% tolerance is a product choice. The check is only valid if the benchmark ARPOB uses the same numerator as K-08 (excluding labs and retail pharmacy).

### K-10 Inpatient revenue, bottom-up · NO AUTHORITY

- **Sources (definitions only):** PMW note 9: "In-patient revenue refers to the income generated from patients who are admitted to the hospital for at least one overnight stay during the relevant year." IFRS15 B35B and B36 govern whether professional fees are reported gross or net (see K-20).
- **Verdict: NO AUTHORITY** for the build-up formula (tariff × OBD + packages + professional fees + IP pharmacy and consumables). It is a modelling construct with no standard, and should be checked against K-08 via K-09.

### K-11 Outpatient visits · NO AUTHORITY

- **Source (definition only):** MHEL note 18: "Outpatient volumes refer to the total number of patients availing doctor consultation services in the outpatient department, emergency (non-admitted cases), and virtual consultations, excluding patients admitted as inpatients."
- **Verdict: NO AUTHORITY** for the capacity formula and for the default of 310 OPD days a year (UNVERIFIED).
- **Comparability warning:** Indian reported OP volumes include non-admitted emergency visits and health checks. If Finioo models ER visits separately (K-18), OP benchmarks taken from Indian filings double-count emergency.
- **Bangladesh note:** The weekly holiday is Friday, so OPD days should come from the A-01 calendar (Fridays plus public holidays), not a constant.

### K-12 Outpatient-to-inpatient conversion · NO AUTHORITY

- **Verdict: NO AUTHORITY.** The 3% default stays UNVERIFIED, as the catalogue already says. No standard defines it. Use it only as a cross-check.

### K-13 Operating-theatre capacity · CORRECTED

- **Source:** BJA-OT. Utilisation for a list is time used over time allocated ("The utilisation for a given list, (e.g. N1) is of course a/b."). The NHS Model Hospital's preferred "capped" measure counts touch time (anaesthesia plus surgery) within the session, so that "any touch time occurring in late finishes is ignored". Intercase downtime is "the gaps between cases when no anaesthesia or surgery is performed".
- **Verdict: CORRECTED.** The catalogue formula divides by (case minutes + turnaround minutes) and also multiplies by a utilisation percentage. If utilisation is the NHS touch-time measure, which already excludes intercase downtime, turnaround is subtracted twice and capacity is understated. Corrected form, with the utilisation basis stated explicitly:
  - Touch-time basis (default, NHS convention): `Cases = OTs × session hours × days × 60 × touch_util / avg case touch minutes`.
  - Raw (in-room) basis: `Cases = OTs × session hours × days × 60 × raw_util / (avg case minutes + avg turnaround minutes)`.
  - The engine stores which basis the input uses and never combines touch-time utilisation with a turnaround term.
- **Note:** BJA-OT warns that averaging utilisation across lists must weight by session time (ratio of totals, A-15). Its own heading criticises the Model Hospital's averaging.

### K-14 Surgeries · NO AUTHORITY

- **Verdict: NO AUTHORITY.** `Admissions × surgical share + day-care cases` is a modelling construct. Note that under K-01 Option A, day-care cases are driven by day-care beds or OT slots, not by occupancy.

### K-15 Diagnostic volumes with machine caps · NO AUTHORITY

- **Verdict: NO AUTHORITY.** Capacity × utilisation is the generic capacity pattern. No hospital standard sets tests per visit, tests per admission or machine throughput. Inputs stay labelled assumptions.

### K-16 Diagnostic revenue and reagent cost · NO AUTHORITY

- **Verdict: NO AUTHORITY.** Volume × price and volume × cost per test are arithmetic. Currency tagging follows the engine rule (A-32).

### K-17 Pharmacy revenue and margin · NO AUTHORITY

- **Source (cost definition only):** MHEL note 11: "Material cost is the purchase of medical consumables and pharmacy items plus changes in inventories of medical consumables and pharmacy items."
- **Verdict: NO AUTHORITY** for the attach-rate and basket formulas.
- **Bangladesh note:** The DGDA maximum-retail-price regime (Drugs and Cosmetics Act 2023) was not verified; the search budget ran out. Margin = MRP − procurement cost stays UNVERIFIED as to which drugs have a fixed MRP.

### K-18 Emergency visits · NO AUTHORITY

- **Verdict: NO AUTHORITY.** See the K-11 warning: Indian OP volumes already include non-admitted ER cases (MHEL note 18).

### K-19 Payer mix, realisation and collections · CONFIRMED

- **Sources:**
  - IFRS15 para 52(b): consideration is variable if "other facts and circumstances indicate that the entity's intention, when entering into the contract with the customer, is to offer a price concession to the customer." Para 51 lists "discounts, rebates, refunds, credits, price concessions". Para 9(e): "the consideration is variable because the entity may offer the customer a price concession (see paragraph 52)."
  - IFRS 15 IE Example 3, IE12 (a hospital and an uninsured emergency patient): "Although the standard rate for the services is CU10,000 (which may be the amount invoiced to the patient), the entity expects to accept a lower amount of consideration in exchange for the services."
  - HFMA AR-7: Bad debt ÷ Gross patient service revenue, where bad debt is the income-statement provision: "This is not the amount written off from A/R." HFMA FM-1: "Net patient service revenue is defined as gross patient service revenue minus contractual allowances, minus charity care provision, then minus the provision for doubtful accounts."
  - MHEL note 23 sets the listed-peer payer categories: Cash; TPA/Insurance; Government; Others (corporate and international).
- **Verdict: CONFIRMED,** with one clarification for the spec. `discount_p` must include the **implicit price concession** expected at the point of service (the share a payer class is not expected to pay). It reduces revenue under IFRS 15.52 and IE Example 3. `BadDebt_p` covers only later credit losses on the amount the hospital expected to collect (impairment under IFRS 9, presented separately). Putting expected non-payment by self-pay patients into bad debt overstates revenue.
- **Benchmark unit warning:** HFMA's bad-debt KPI uses **gross** revenue as the denominator. The catalogue applies `loss_p` to **net** revenue. Convert before using US benchmarks.
- **Bangladesh note:** Mostly self-pay (Seg §9.2, unverified split). For self-pay, the IFRS 15 implicit-concession treatment is the main lever. The four Indian payer categories are a reasonable default set; "Government" in Bangladesh would cover schemes such as government-employee or corporate panels (UNVERIFIED).

### K-20 Doctor engagement models · NO AUTHORITY (payout formulas)

- **Source (revenue presentation):** IFRS15 B34: an entity "shall determine whether the nature of its promise is a performance obligation to provide the specified goods or services itself (ie the entity is a principal) or to arrange for those goods or services to be provided by the other party (ie the entity is an agent)." B35B: a principal "recognises revenue in the gross amount of consideration". B36: an agent "recognises revenue in the amount of any fee or commission".
- **Verdict: NO AUTHORITY** for the salaried, fee-for-service, retainer-plus-incentive and minimum-guarantee formulas. They are contract terms, and Finioo should model them as inputs. **IFRS 15 B34–B36 confirms** that the gross-versus-net choice (B-41, FD-09) is a principal-or-agent judgment per specified service.
- **Bangladesh note:** The DGHS staffing floor also requires doctors per bed (see K-22), so fee-for-service-only staffing may not meet the licence minimum.

### K-21 Nurse staffing by ratio · CORRECTED

- **Sources:**
  - INC/SIU, quoting the Indian Nursing Council (1985) [tool extract]: "Staff Nurses- 1:3 beds in teaching and 1:5 beds in non-teaching hospital+30% LR"; "Staff Nurses for ICU- 1:1 (or 1:3 for each shift)+30% LR". Quoting SIU 1991–92: "Staff Nurses-to-bed ratio: General wards- 1:6; Special wards-1:4; ICUs-1:1; Nursery Unit-1:2;" with "45% additional staff for the leaver reserve."
  - NABH6, KPI table S.No. 21 (PSQ.3c), "Nurse-patient ratio for ICUs and wards": numerator "Number of nursing staff", denominator "Number of occupied beds" (the PDF's column layout is garbled, so the denominator assignment is inferred). Remarks: "To be calculated for each shift separately." and "The in-charge/supervisor of the area shall not be included for calculating the number of staff."
  - BD-ORD s.9 [search snippet; bdlaws unreachable]: a licence requires "such number of full-time registered medical practitioners, nurses and other staff as are specified in Schedule C".
  - BDN24 (news; secondary): "Under DGHS rules, a 50-bed hospital should have 15 doctors, 30 nurses and 15 cleaning staff."
- **Verdict: CORRECTED.** The catalogue formula (occupied beds per shift × shifts × (1 + leave reserve)) matches NABH's measured KPI. The regulatory norms in both countries are set **per bed (24-hour), not per occupied bed**, and act as a floor. Corrected form:
  `Nurses_unit = max( ceil(avg occupied beds_unit / patients per nurse per shift_unit) × shifts × (1 + LR), ceil(norm_unit × beds_unit × (1 + LR_norm)) )`,
  where the norm is per licensed or operational bed. The Indian default for comparison is INC: ward 1:5 non-teaching (1:3 teaching), ICU 1:1 per 24 h, LR 30%. The Bangladesh floor is 0.6 nurses per bed (30 per 50 beds; secondary, UNVERIFIED against Schedule C).
- **Why it matters:** In ramp years with low occupancy, the occupied-bed formula alone would understaff below the licence floor and overstate early EBITDA.
- **Correction to the catalogue's cited figures:** Seg's "SIU ward 1:3" is the INC/MCI figure. SIU itself says general wards 1:6 with a 45% leave reserve.

### K-22 Other staff by ratio · CORRECTED

- **Sources:** BD-ORD s.9 and BDN24 (quoted under K-21): 15 doctors and 15 cleaning staff per 50 beds.
- **Verdict: CORRECTED.** Add a regulatory floor to the ratio formula, as in K-21: `Staff_role = max(ceil(driver / ratio), ceil(floor_per_bed × beds))`. Bangladesh floors (UNVERIFIED against Schedule C): doctors 0.3 per bed, cleaners 0.3 per bed. The other ratios (technicians per modality, OT staff per OT) have NO AUTHORITY and stay labelled assumptions.

### K-23 Variable costs per bed-day or per test · CONFIRMED

- **Source:** MHEL note 11: "Material cost to revenue is material cost divided by revenue from operations." MHEL reports 20.53% (FY2026), consistent with Seg's 19–23%.
- **Verdict: CONFIRMED** that listed hospitals benchmark consumables as a percentage of revenue. That is the convention behind the `% of revenue` option. The `cost per OBD` option has no standard source but is arithmetic.

### K-24 Equipment maintenance after warranty · NO AUTHORITY

- **Verdict: NO AUTHORITY.** The 5–8% of equipment cost per year after warranty stays UNVERIFIED (vendor AMC/CMC practice; no standard).

### K-25 Hospital KPI set · CONFIRMED (with definitions pinned)

- **Sources:**
  - HFMA FM-1: Net days in A/R = Net A/R ÷ average daily net patient service revenue, where the average is the "Most recent three-month daily average of total net patient service revenue."
  - HFMA FM-2: cash collection as a percentage of net patient service revenue, a "Trending indicator of revenue cycle ability to convert net patient services revenue to cash."
  - NABH6 KPI 21: nurse-patient ratio, calculated per shift (see K-21).
  - BJA-OT: theatre utilisation (see K-13).
  - MHEL notes 15, 16, 23: occupancy, ARPOB and payer mix.
- **Verdict: CONFIRMED,** with each KPI's definition fixed to its source:
  - AR days uses HFMA's three-month average daily net revenue, not annual revenue / 365.
  - "Nurses per occupied bed" is reported per shift (NABH).
  - OT utilisation states its basis (touch-time or raw).
  - Payer mix uses the four MHEL categories, on gross inpatient revenue.
- **Note:** HFMA has no KPI called "net collection rate". The closest HFMA measure is FM-2. "Net collection rate" (payments ÷ (charges − contractual adjustments)) is a physician-practice convention with no HFMA authority behind it. Use FM-2 instead.

### K-26 Break-even occupancy (EBITDA) · CONFIRMED

- **Source:** SAGE-BE: breakeven analysis "calculates the level of sales (in units or in dollars) such that an organization earns zero profit on a specific product or project". This is standard cost-volume-profit analysis, with break-even units = fixed costs ÷ contribution per unit. The CIMA terminology definition was not retrieved (search budget exhausted).
- **Verdict: CONFIRMED** (goal-seek form, and the linear form when costs are linear), with one precision. When some variable costs are a percentage of revenue (consumables 22%, doctor fees 18% in the Seg example), contribution per OBD is `ARPOB × (1 − v%) − variable cost per OBD`. So:
  `Occ* = Fixed cash costs / (OpBeds × days × (ARPOB × (1 − v%) − vc_OBD))`.
  "Fixed costs" excludes depreciation (EBITDA basis). Staff under the K-21/K-22 floors are fixed, not variable.

### K-27 Cash break-even occupancy (with debt service) · NO AUTHORITY

- **Verdict: NO AUTHORITY, UNVERIFIED.** No hospital or project-finance source defining a "cash break-even occupancy" was found. The goal seek (`CFADS(Occ*) = principal + interest`, DSCR = 1) combines K-26 with the DSCR definition in domain J (J-09). Its authority is the DSCR source chosen there (FD-07).

### K-28 Capex-per-bed cross-check · NO AUTHORITY (range); data point verified

- **Source:** IFC-LAB [tool extract]: "Total Project cost is estimated at US$13.4 Million", to "set up a new 100 bed multi-specialty hospital in the emerging residential area of Uttara". That is US$134k per bed (≈ ৳1.66 cr at the FX rate Seg used).
- **Verdict: NO AUTHORITY** for the ৳0.8–3.0 crore warning band, a product choice. The Labaid data point is verified.

### K-29 Implied market share · NO AUTHORITY

- **Verdict: NO AUTHORITY.** The 15–20% new-entrant flag stays UNVERIFIED. No Bangladeshi hospitalisation-rate source was retrieved.

### K-30 Free or charity beds · NO AUTHORITY

- **Verdict: NO AUTHORITY.** No DGHS free-bed licence condition was found (search budget exhausted before this was closed). The formula is arithmetic. If a requirement exists, it would sit in the DGHS licence conditions or the 1982 Ordinance. UNVERIFIED.
- **IFRS note:** Free care for which no consideration is expected is not revenue at all (IFRS 15 needs a contract with consideration, para 9(e)). This matches the catalogue's "cost but no revenue".

### K-31 Feeder clinic contribution · NO AUTHORITY

- **Verdict: NO AUTHORITY.** A modelling construct (Later).

### K-32 Other healthcare modules · NO AUTHORITY

- **Verdict: NO AUTHORITY.** Capacity formulas for dialysis and reagent rental are modelling constructs (Later). Reagent rental would also need an IFRS 16 embedded-lease review when specified.
