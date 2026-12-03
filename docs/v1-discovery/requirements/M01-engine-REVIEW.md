# Review of Requirements Module 1 (the generic calculation engine)

| | |
|---|---|
| **Reviewed** | `requirements/M01-engine.md` (draft dated 2026-10-22, 2,419 lines) |
| **Against** | `DECISIONS.md` (D2 revised, D3, D4, D5, D9, D10, D11, R1–R19), `formulas/FORMULA-CATALOGUE.md`, `formulas/sources-A-G-L-M.md`, `sources-B-C-H.md`, `sources-D-E-F-J.md`, `sources-I-K.md` |
| **Reviewer** | Independent red-team review (Claude), 2026-10-22 |
| **Lenses** | (1) Accuracy, (2) Completeness for the four V1 templates, (3) Consistency with the decisions, (4) Buildability for one engineer + Claude, (5) Clarity for a non-finance founder |
| **Not** | Tax, legal or accounting advice. Nothing in M01 was edited; nothing was committed |

**Verdict in one paragraph.** The spec is accurate. I spot-checked 56 financial rules against the Phase 3 source files and found the Phase 3 corrections applied almost everywhere. I recomputed every worked golden-model value and every kernel vector: all but two are right. Its problems lie elsewhere. (a) It specifies far more than one engineer and Claude can build before the D4 milestones, and it tags nothing as cuttable. (b) One golden value and one kernel vector are wrong, and the funding-gap formula is wrong. (c) It blocks the AI from structural edits that D3 and D10 allow, while leaving an arbitrary-reference route (`percent_of`/`ref`) that D9 forbids in spirit. (d) The Supershop, Services and Blank templates each lack one or two primitives they cannot work without.

---

## 1. Summary of findings

| Severity | Count | IDs |
|---|---|---|
| **Blocker** | 2 | B-1, B-2 |
| **Major** | 14 | M-1 to M-14 |
| **Minor** | 20 | m-1 to m-20 |
| **Total** | **36** | |

| ID | Lens | Severity | One line | Where |
|---|---|---|---|---|
| B-1 | 4 Buildability | Blocker | No V1 cut line. Everything is "must", the scope far exceeds one engineer + Claude against D4's milestones, and the build is gated on 19 decisions | Header line 5; §0; whole spec |
| B-2 | 1 Accuracy | Blocker | G3 retainer revenue is "$10,000 a month"; the stated contract gives $20,000. Because the BBA workbook and the engine are both built from the spec, the error would pass the golden test | §12.4 G3, line 1986 |
| M-1 | 1 Accuracy | Major | The funding-gap formula uses constrained cash, so the cash tie-out breaks as soon as the gap shrinks. It contradicts M01-6.20 | §6.8, line 1332 |
| M-2 | 1 Accuracy | Major | Inventory kernel vector mis-transcribed: LivePlan's $3,500 is closing stock after a $1,500 order, not the purchase | §12.2 line 1854; §4.2.1 line 692 |
| M-3 | 1 Accuracy | Major | The subscription billings formula omits reactivated customers, so deferred revenue goes negative when reactivation is above 0 | §4.1.4, line 576 |
| M-4 | 1/4 | Major | No rule for the unrecognised setup fee when a customer churns; G1 depends on it from Feb 2027 | §4.1.4 lines 551, 575; G1 |
| M-5 | 1 Accuracy | Major | The default framework is IFRS for SMEs, but ECL, the commission-capitalisation warning and the EIR rule cite full IFRS 9 and 15. Phase 3 says SME s.11 uses incurred loss | §4.6 M01-4.7; §4.4 line 748; §4.7.1 |
| M-6 | 3 Decisions | Major | The AI is blocked from creating dimensions and custom inputs. That is structure, not formulas, so the block contradicts D3 (structural edits) and D10 (both paths build the same model) | §9.6 item 2, line 1685; AC-10 |
| M-7 | 3 Decisions | Major | The `percent_of` and `ref` value specs let any actor, the AI included, wire any variable to any other. That is formula authoring in disguise (D9) | §2.6 lines 250, 260; M01-5.6 line 1059 |
| M-8 | 2 Completeness | Major | Supershop: no category-level inventory by value, no markup pricing, shrinkage only as a % of stock, and the retail VAT regime is unsourced | §4.1.1, §4.2.1, §4.8.4, G2 |
| M-9 | 2 Completeness | Major | Services: no recognition of project revenue by % complete or milestones; no demand cap on billable hours | §4.1.3, §4.1.5 |
| M-10 | 2 Completeness | Major | SaaS: no pipeline (B-29 wrongly routed to M08); no commit-plus-overage usage pricing (B-46 corrected); no monthly→annual plan moves | §4.1.4, §4.1.8, line 2193 |
| M-11 | 2 Completeness | Major | Blank: no progressive (bracketed) income tax and no proprietorship tax, so the "solo shopkeeper" of D2 revised cannot be taxed | §4.8.2, §4.8.3 |
| M-12 | 4 Buildability | Major | About 10 golden-model ambiguities that a BBA reviewer building "from this spec only" (D5) cannot resolve | §12.4 G1, G2, G3 |
| M-13 | 4 Buildability | Major | Scope creep into V1: PF, gratuity, WPPF; multi-dimensions; IFRS 18 + IAS 23; advance tax, AIT, ITES, special business income; free-text formula parser; fdlibm port and three-browser hash gate; convertible notes | FD-27, FD-30, FD-31; §4.8.3; §5; §7.9 |
| M-14 | 5 Clarity | Major | Founder decisions are framed in standards language, with no "what changes for users" and no build cost; several are hard for a non-finance founder to answer | §14 |
| m-1 | 5 | Minor | "No plug lines" claim; the funding gap is a designed cash balancing line | §0 item 4; M01-6.4 |
| m-2 | 5 | Minor | Internal count and summary mismatches (10 vs 12 existing FDs; FD-11; FD-30) | §0 item 13; §14.1 |
| m-3 | 5 | Minor | ID collisions: catalogue H-10, identity H-10 and PoC H-10 are three different things | "How to read this"; §6.9; §12.7 |
| m-4 | 5 | Minor | Finance jargon is used without explanation, despite the promise in "How to read this" | Throughout |
| m-5 | 1 | Minor | Several rules carry no source and no NA-E/NA-U tag | Lines 569, 639, 641, 694, 757, 926, 1505, §7.5 |
| m-6 | 4 | Minor | M01-4.14 makes CI fail on the calendar date, a wall-clock dependency in the build | Line 913 |
| m-7 | 1 | Minor | The 15-significant-digit rounding cannot hold poisha above about ৳10¹³, yet the money limit is ৳9×10¹³ | M01-7.24; §10.2 |
| m-8 | 1 | Minor | The indirect cash-flow list is incomplete, and the SME interest add-back (G-11) is missing | M01-6.7, line 1310 |
| m-9 | 1 | Minor | The monthly effective tax rate distorts when turnover tax binds | §4.8.2, line 925 |
| m-10 | 4 | Minor | The FX intra-month-move flag is untestable from monthly average and closing rates | M01-7.36 |
| m-11 | 1 | Minor | `draw_loan` with fees is ambiguous, and so is the contractual vs carrying balance in H-6/X-3 | Line 858; H-6 |
| m-12 | 3 | Minor | The AI can set legal attestations (the 25% rate, ITES eligibility) through `set_tax_choice` | §9.3 Tax row |
| m-13 | 3 | Minor | Treating API tokens as non-manual narrows D3/R15 for the founder's own scripts; log it as a decision | Line 1694 |
| m-14 | 3 | Minor | Hospital and project-finance residue in the V1 text and tests | §4.1.10, §6.3, §7.5 item 6, §12.5, §12.6 |
| m-15 | 4 | Minor | The display contract and Bangla parser are not engine; move them to M11/M06 | §11 |
| m-16 | 4 | Minor | H-11 and H-15 depend on M09 maths; mark them dormant so S1 can exit | §6.9 |
| m-17 | 3 | Minor | Convertible notes are V1 here, but R6 puts notes on the cut list | §4.7.6 |
| m-18 | 1/4 | Minor | The BD VAT ⅓-instalment cash rule rests on an unconfirmed reading (O-11) | §4.8.4 |
| m-19 | 3 | Minor | DECISIONS R3 (4% VAT turnover tax) is contradicted by E-24 and §4.8.4, with no logged change | §4.8.4; DECISIONS R3 |
| m-20 | 4 | Minor | Vague, untestable guardrails ("implausible", "drifting", "template thresholds") | M01-6.16, M01-6.24 |

---

## 2. Verification log

### 2.1 Every worked value, recomputed

Values were recomputed by hand and in Python from the spec's own inputs.

| Check | Spec value | Recomputed | Result |
|---|---|---|---|
| G1 Jan new paid customers and split | 40.0 (20 / 8.4 / 3.6 / 5.6 / 2.4) | 10,000 ÷ 250 = 40; organic 2% × 0 = 0 | ✔ |
| G1 Jan billings incl. setup fees | 29,014.00 | 580 + 831.6 + 4,276.8 + 2,234.4 + 11,491.2 + 9,600 | ✔ |
| G1 Jan subscription / setup revenue | 4,960.00 / 800.00 | Σ active × monthly price; 9,600 ÷ 12 | ✔ |
| G1 Jan MRR | 4,960.00 | Same as subscription revenue | ✔ |
| G1 Jan contract liabilities | 23,254.00 | 3,920.4 + 10,533.6 + 8,800 | ✔ |
| G1 Jan hosting / payment fees | 80.00 / 841.41 | 4 × (0+40)/2; 2.9% × 29,014 = 841.406 | ✔ |
| G1 Jan salaries / burden | 19,000 / 1,900 | 8,000 + 8,000 + 1 support (ceil(20/400)) × 3,000 | ✔ |
| G1 Jan depreciation | 83.34 (41.67 × 2; last month 41.55) | 1,500 ÷ 36 = 41.6667; 1,500 − 35 × 41.67 = 41.55 | ✔ |
| G1 Jan net income | −29,294.75 | 5,760 − 35,054.75 | ✔ |
| G1 Jan cash | 230,192.59 | Reconciles **only if** hosting and burden are paid in the month (not stated; see M-12) | ✔ (with assumption) |
| G1 Jan balance sheet | 244,109.25 = 23,404.00 + 220,705.25 | Cash + prepaid 11,000 + PPE 2,916.66; CL 23,254 + tools payable 150 | ✔ |
| G1 Feb checks | 41.2; 0.8; 0.252; 0.126; 3,000.00; 20.83 | 10,300 ÷ 250; 4%×20; 3%×8.4; 1.5%×8.4; 6,000×14/28; 41.667×14/28 | ✔ |
| G1 Series A and SAFE | 2,222,222 sh; 2,999,999.70; 222.22 / 2,999,777.48; 111.11 / 499,888.89 | floor(3M ÷ 1.35); × 1.35; × $0.0001 par | ✔ |
| G1-V2 annuity | 23,536.74 | 500,000 × 0.01 ÷ (1 − 1.01⁻²⁴) = 23,536.736 | ✔ |
| G2 Jul net revenue and output VAT | 20L / 16L / 15L; 51L; 7.65L | 115 ÷ 1.15 × 20,000, etc.; 15% | ✔ |
| G2 Jul purchases (units, taka) | 40,000 / 10,000 / 12,500; ৳34L / ৳16L / ৳31.25L | Months-of-cover formula, opening 0 | ✔ |
| G2 Jul cost of sales; write-off; closing stock | 17L / 12.8L / 12.5L; 40 units ৳6,400; 20,000 / 1,960 / 7,500 | | ✔ |
| G2 Jul card fee | ৳32,844 on ৳21,89,600 | 40% × 58.65L × 28/30; × 1.5% | ✔ |
| G2 Jul rent, prepayment, depreciation, interest, wages | 3L / 6L; 1L / 23,437.50 / 22,222.22; 50,000; 3,69,000 | | ✔ |
| G2 loan instalment | 92,592.59; last 92,592.73 | 50L ÷ 54; 50L − 53 × 92,592.59 | ✔ |
| G3 Jan hours, revenue, invoices, ECL | 128/192/64; 21,760; 23,936; 239.36 | | ✔ |
| G3 Jan salaries, burden, bonus, insurance, software, travel, depreciation | 37,500 (30,500 / 7,000); 4,500; 3,750; 509.59; 990; 435.20; 200 and 7 × 55.56 | | ✔ |
| **G3 retainer recognition** | **$10,000 a month** | $240,000 a year = **$20,000 a month**; billing $60,000 a quarter and commission 5% × $480,000 = $24,000 both imply $20,000 | **✘ (B-2)** |
| G3 server disposal | NBV 6,000, loss 1,000 | 6,000 if 1 Jul is excluded; **5,993.55 / loss 993.55** under the spec's inclusive day count (M01-3.20) | Ambiguous (M-12) |
| Kernel: grace + equal principal | 24.0 / 43.5 / 67.5; 3.5714286 | 100 × 3% × 8; 100 × 3% × 29 ÷ 2 | ✔ |
| Kernel: grace + annuity | 5.329323; 73.221054 | PMT(3%, 28, 100); 28 × PMT − 100 + 24 | ✔ |
| Kernel: balloon; equal-principal total | leaves 30; 13.2 | Simulated 28 periods; 120 × 2% × 11 ÷ 2 | ✔ |
| Kernel: churn | 21.5%; 58.1% | 1 − 0.98¹²; 1 − 0.93¹² | ✔ |
| Kernel: turnover tax | ৳0.805 cr | 1% × ৳80.5 cr | ✔ |
| Kernel: VAT | 115 / 100 / 15 | | ✔ |
| Kernel: rounding (10 vectors) | as listed | Half away from zero on the 15-digit decimal; 9,007,199,254,741,000 > 2⁵³ | ✔ |
| **Kernel: inventory** | **"buy $3,500"** | LivePlan: opening $4,000, usage $1,000, cover 3, minimum $1,500 → month 2 buys **$1,500** and closes at $3,500. With opening 0 the spec's formula buys $4,000 | **✘ (M-2)** |
| AC-21 | 3,000.00 | 6,000 × 14/28 | ✔ |
| §7.5 credit-line closed form | `D = (M − C_pre + r·B_o + c(L−B_o)) / (1 − r/2 + c/2)` | Re-derived for both draw and repay | ✔ |
| §10.2 ৳90 lakh crore | 2⁵³ poisha | 9.007 × 10¹³ taka = 90.07 lakh crore | ✔ |

### 2.2 Rules spot-checked against the sources (56)

✔ = matches the Phase 3 verdict, including any CORRECTED form. ✘ or ◐ = a finding.

| # | Rule (spec §) | Source verdict | Result |
|---|---|---|---|
| 1 | Refund split into earned and unearned parts (§4.1.4) | B-08 CORR | ✔ |
| 2 | Unbilled receivable vs contract asset (§4.1.3, §4.1.5) | B-17 CORR | ✔ |
| 3 | Principal/agent decided by the B37 questions (§4.1.9) | B-41 CORR | ✔ |
| 4 | Recurring = subscriptions + committed usage (§4.0) | B-46 CORR | ◐ cited, but there is no primitive for it (M-10) |
| 5 | Compound churn conversion (§4.1.4) | B-12 CONF | ✔ |
| 6 | Churn only at renewal for R > 1 (§4.1.4) | B-10 CONF | ✔ |
| 7 | Setup fee spread over the benefit period (§4.1.4) | B-18 CONF | ◐ churn case missing (M-4) |
| 8 | Seats as expansion (§4.1.4) | B-22 CONF | ✔ |
| 9 | CAC never an input (§4.1.8) | B-24 CONF | ✔ |
| 10 | Referral on new users only (§4.1.8) | B-26 CONF | ✔ |
| 11 | Development cost expensed, with the IAS 38.57 label (§4.3) | C-15 CORR | ✔ |
| 12 | Salary proration and 30-day option (§3.4, §4.4) | C-19 CONF | ✔ |
| 13 | No BD social-security burden (§4.4) | C-23 CONF | ✔ |
| 14 | Festival bonus: k ≤ 1, 12-month eligibility, all staff by policy, accrued (§4.4) | C-26 CORR | ✔ |
| 15 | Gratuity on last-drawn wages, 30/45 days, more than 6 months counts as a year (§4.4) | C-27 CORR | ✔ |
| 16 | WPPF: company-size test, 5%, 9 months, 5/105 alternative, s.49(u) cap (§4.4) | C-27 CORR | ✔ |
| 17 | Commission expensed, with a flag above 12 months (§4.4) | C-30 CORR | ✔ for IFRS; framework caveat (M-5) |
| 18 | PF 7–8% equal match (§4.4) | C-24 CONF | ✔ |
| 19 | Straight line (§4.5) | D-03 CONF | ✔ |
| 20 | % of cost net of residual (§4.5) | D-04 CORR | ✔ |
| 21 | Reducing balance on the fiscal year's opening NBV (§4.5) | D-05 CORR | ✔ |
| 22 | Not depreciated only for land, not-yet-available assets, or residual ≥ NBV (§4.5) | D-06 CORR | ✔ |
| 23 | Disposal gain/loss, investing cash, outside revenue (§4.5) | D-09 CONF | ✔ (G3 day ambiguity, M-12) |
| 24 | Landed-cost cascade on CV (§4.5) | D-17 CORR | ✔ |
| 25 | Annuity PMT/IPMT/PPMT (§4.7.1) | D-21 CONF | ✔ |
| 26 | Equal principal (§4.7.1) | D-22 CONF | ✔ |
| 27 | Balloon (§4.7.1) | D-23 CONF | ✔ |
| 28 | Simple monthly accrual inside the payment period (§4.7.1) | D-26 CONF | ✔ |
| 29 | `r/12` default, other day counts per loan (§4.7.1) | D-27 CONFLICT (FD-02) | ✔ |
| 30 | Loan fees through EIR by default (§4.7.1) | D-29 CORR | ✔ (SME caveat, M-5) |
| 31 | Covenant breach makes the whole loan current (§4.7.1) | D-30 CORR | ✔ |
| 32 | Revolver interest on drawn balance plus commitment fee (§4.7.2) | D-32 CONF | ✔ |
| 33 | Funding gap, not invented overdraft (§6.8) | D-34 CONF | Concept ✔; formula ✘ (M-1) |
| 34 | Dividends: never in P&L, IAS 10.12, cap, interim option (§4.7.5) | D-40 CONF | ✔ |
| 35 | Regular vs special business income (§4.8.3) | E-04 CORR | ✔ |
| 36 | Monthly tax at the annual effective rate (§4.8.2) | E-05 CONF | ✔ (m-9) |
| 37 | 15 March final payment; max − TDS − advance (§4.8.3) | E-06 CORR | ✔ |
| 38 | Rates keyed by assessment year (§4.8.3) | E-08 CORR | ✔ |
| 39 | 27.5%, or 25% with attestation (§4.8.3) | E-11 CONF (secondary) | ✔ |
| 40 | Turnover tax: ৳50 lakh test, net of VAT, exempt share, dated rates, max() (§4.8.3) | E-12 CORR | ✔ |
| 41 | Turnover-tax credit pool, no time limit, from AY 2025-26 (§4.8.3, H-18) | E-13 CONF | ✔ |
| 42 | 6-year losses; separate unabsorbed-depreciation pool and order (§4.8.3) | E-14 CONF | ✔ |
| 43 | Third Schedule WDV, initial allowance, full year, vehicle cap (§4.8.3) | E-15 CORR | ✔ |
| 44 | ITES toggle, forfeited losses, TT = 0 on exempt receipts (§4.8.3) | E-16 CORR | ✔ |
| 45 | Quarterly return, ⅓ instalments, 6-period carry-forward, ৳50,000 refund (§4.8.4) | E-21 CORR | ✔ (reading unconfirmed, m-18) |
| 46 | Non-creditable input VAT list; I × T/A (§4.8.4) | E-22 CORR | ✔ |
| 47 | VAT turnover tax: fixed amount ≤ ৳2 lakh, 4-month periods (§4.8.4) | E-24 CORR | ✔ (contradicts DECISIONS R3, m-19) |
| 48 | AT 7.5%/2%; AIT creditable from income year 2026-27 (§4.8.3, §4.8.4) | E-26 CORR | ✔ |
| 49 | Advance tax above ৳10 lakh, 4 × 25% (§4.8.3) | E-29 CONF | ✔ |
| 50 | Days-to-weights (§4.6; G2 28/30, G3 50/50) | F-02 NA-U | ✔ |
| 51 | ECL at invoicing; remeasure when loss% changes (§4.6) | F-05 CONF | ✔ under IFRS 9; ✘ for the SME default (M-5) |
| 52 | Months of cover (§4.2.1) | F-11 NA-U | Formula ✔; vector ✘ (M-2) |
| 53 | IFRS 18 subtotals, EBITDA, CF start line, interest policies, FX term, framework-dependent H-4 (§6.3, §6.6, §6.9) | G-04, G-05, G-11, G-13, G-14, G-15 CORR | ✔ (SME add-back missing, m-8) |
| 54 | Rounding half away from zero, never `Math.round` or `toFixed` (§7.6) | A-27 CONF | ✔ (range issue, m-7) |
| 55 | Day-weighted denominator = days actually covered (§3.4) | A-18 NA-U, amended | ✔ |
| 56 | MRR bridge with an FX term (§4.1.4, H-10); YC 4-decimal price (§7.6) | H-04 CONF; I-37 CORR | ✔ |

The traceability table in §13.1 agrees with the verdicts in the source files. The 57 corrections it cites (8 + 11 + 27 + 11) match the four source files.

---

## 3. Findings in detail

### Blockers

**B-1. No V1 cut line; the scope does not fit one engineer + Claude** · Lens 4 · header (line 5), §0, every section

*Problem.*
- "How to read this" defines *must* as "a test exists for it", so every requirement is a must. Nothing is tagged should or later.
- The status line says "Nothing here is built until the founder decisions in §14 are answered", which means 19 decisions.
- D4 sets Alpha-0 for Fri 27 Nov 2026, five weeks from the date of this spec, then Alpha-1 on 11 Dec 2026 and beta in March 2027. The engine as specified includes all of the following:
  - about 71 posting rules and 33 identities;
  - two statement frameworks with framework-dependent identities;
  - two tax packs, the Bangladesh one with about 15 sub-rules (turnover tax, credit pool, special business income, ITES, advance tax, AIT, initial allowances, two loss pools);
  - the BD quarterly VAT regime;
  - user-defined multi-dimensions with linked dimensions;
  - a formula language with a parser, unit inference and Excel mapping;
  - an fdlibm port and identical hashes across three browsers;
  - EIR loan fees;
  - closed-form credit lines;
  - FIFO cost layers;
  - scenario adoption with conflict fingerprints;
  - a hash-chained operation log;
  - three golden models and four variants;
  - a Python differential implementation and Stryker mutation testing at 80%.
- No estimate is given anywhere. The P50 V1 date in R7 already assumes the cut order. This spec gives that cut order nothing to work with.

*Fix.*
- Adopt the cut line in §4 below and tag every requirement M (must), S (should) or L (later).
- Add a stage-to-milestone map, for example Alpha-0 = S0 kernel plus the S1 ledger skeleton with G1 January.
- Replace the blanket build gate with per-stage gating. S0 needs only FD-01, FD-14, FD-22, FD-28 and FD-29, which all have uncontroversial recommendations. Each later decision gates only the section that depends on it.

**B-2. G3 retainer revenue is wrong in the oracle** · Lens 1 · §12.4 G3, line 1986

*Problem.*
- The spec says: "$240,000 a year for 24 months, billed $60,000 quarterly in advance, recognised $10,000 a month".
- $240,000 a year is $20,000 a month.
- The billing ($60,000 × 4 = $240,000 a year), the renewal ($252,000 a year = $240,000 × 1.05) and the commission (5% × the $480,000 contract value = $24,000) all imply $20,000 a month.
- D5 has the BBA reviewers build the workbook "from this spec only", and Claude writes the engine from the same text. Both will produce $10,000. Contract liabilities will then grow by $10,000 a month, the golden test will pass, and the number will still be wrong. This is exactly the "same source writes engine and test" risk that D5 exists to defeat.

*Fix.*
- Change it to "$20,000 a month".
- Re-derive every G3 value downstream of retainer revenue: travel at 2% of revenue from April 2027, contract liabilities, receivables, tax and dividends.
- Add one more G3 worked check month, April 2027, so the founder's calculator spot-check exercises the retainer.

### Majors

**M-1. The funding-gap formula breaks cash when the gap shrinks** · Lens 1 · §6.8, lines 1331–1337

*Problem.* `UnconstrainedCash(t) = Cash_close(t−1) + flows(t)` starts from **constrained** cash, which is never below 0, so it forgets the existing gap. Example:
- Month 1: flows are −100. Gap = 100, cash = 0. ✔
- Month 2: flows are +30. Then U = 0 + 30 = 30, so the gap becomes 0, `move_funding_gap` = −100, and the posted cash is 0 + 30 − 100 = **−70**, not the 30 that `Cash_close = max(0, U)` claims.

This breaks H-2 and X-4 and contradicts M01-6.20 ("the gap balance always equals the cumulative unfunded need"). Every G1-V1-style model whose gap recovers would be rolled back as an "engine defect".

*Fix.*
- `UnconstrainedCash(t) = Cash_close(t−1) − FundingGap(t−1) + flows(t)`, which equals the previous month's unconstrained cash plus this month's flows.
- Add a kernel vector: flows −100, +30, +100 → gap 100, 70, 0; cash 0, 0, 30.
- Feed the same series to M05's runway.

**M-2. Inventory kernel vector mis-transcribed** · Lens 1 · §12.2 line 1854; §4.2.1 line 692

*Problem.* `competitors/liveplan.md` C10 gives the setup: start at $4,000 of stock, use $1,000 a month, cover 3 months, minimum order $1,500. Stock goes 4,000 → 3,000 → 2,000, which is below the 3,000 target, so the model orders $1,500 and closes at **$3,500**. The spec's vector reads "→ buy $3,500" and omits the $4,000 opening stock. With opening stock 0, the spec's own formula buys $4,000. The S0 test would fail, and the obvious "fix" would bend the engine to match a wrong vector.

*Fix.*
- Restate the vector: "opening $4,000; month 1 buy 0, close 3,000; month 2 buy 1,500, close 3,500".
- Add the zero-opening case (buy 4,000).
- Correct the `[F-11 …]` citation text in §4.2.1 the same way.

**M-3. Subscription billings omit reactivated customers** · Lens 1 · §4.1.4, line 576

*Problem.* `Cust_close` includes `+ Reactivated_i` (line 567), and so does the MRR bridge (line 591). `Billings_i(t)` does not. Reactivated customers would earn revenue that was never billed, so deferred revenue falls below zero (H-14) and X-5 fails. The default of 0 hides this in G1, but the property tests in §12.6 draw random inputs and will hit it.

*Fix.*
- Add `+ Reactivated_i` to the billings expression, with "R > 1: a reactivation starts a new term".
- Add a posting-rule edge case with reactivation above 0.

**M-4. Setup-fee deferral on churn is unspecified** · Lens 1/4 · §4.1.4 lines 551 and 575; G1 (business_m: $1,200 fee over 12 months, 2% monthly churn)

*Problem.* B-18/B49 says the fee is recognised "when those future goods or services are provided". When a customer churns in month 3, no future service remains. The spec does not say whether the remaining deferred fee is released at churn or kept on a portfolio straight line. G1's contract liabilities, revenue and H-14 depend on the answer from February 2027, and the BBA workbook cannot be built without it.

*Fix.* Decide the rule (new FD; see §5) and state it in §4.1.4 and G1. The recommendation is to release the churned customers' unrecognised fee in the churn month: it is exact and simple, and the portfolio method needs a labelled approximation.

**M-5. Framework mismatch: SME default, full-IFRS rules** · Lens 1 · M01-4.7 (line 828), §4.4 line 748, §4.7.1 fees, §6.3

*Problem.*
- Every V1 template defaults to IFRS for SMEs (FD-27). The ECL rule cites IFRS 9.5.5.15.
- Phase 3 itself warns: "an entity reporting under IFRS for SMEs (Section 11) uses an incurred-loss model, not ECL. This was not verified" (sources-D-E-F-J, F-05).
- The commission warning says "capitalisation required under IFRS 15.91", but Section 23 of the SME third edition was not checked for a cost-to-obtain rule.
- D-29 notes that the SME Section 11 effective-interest text was "not quoted".
- The reference-first rule needs the authority **for the framework the model uses**.

*Fix.*
- Add an O-item: read IFRS for SMEs (3rd ed.) Sections 11 and 23 on ifrs.org before M02.
- Make the ECL wording and the C-30 warning framework-conditional. Under SMEs, label the ECL "forecast bad-debt allowance (approximates s.11 incurred loss)".
- Keep the formulas. They are reasonable projection conventions, but the citation must match the framework.

**M-6. The AI is blocked from structure that D3 and D10 allow** · Lens 3 · §9.6 item 2 (line 1685), §9.3 lines 1634–1635, AC-10

*Problem.*
- D9 forbids the AI from writing **formulas and engine logic**.
- D3 grants "structural edits".
- D10 requires the chat path and the manual path to "produce the same model through the same controls".
- The spec also blocks the AI from `create_dimension` and from creating custom **input**, **memo** and **posting-line** variables. None of these is a formula: a dimension is a list, and a custom revenue or cost line posts only through fixed patterns (§4.11).

As written, a founder who opens with "I run three branches" in chat-first Blank cannot get the branch dimension or a custom line from the AI. The chat path is then strictly weaker than the manual path, which contradicts D10.

*Fix.*
- Allow AI actors `create_dimension`, `delete_dimension` (soft) and `create_custom_variable` for the kinds `input`, `memo`, `revenue_line`, `cost_line`, `other_income_expense` and `capex_line`.
- Keep manual-only for `custom.formula`, `set_formula`, pattern choice, `override_statutory_value` and rule packs.
- Update AC-10 and the §12.6 fuzz rule.

**M-7. Value specs that reference other variables are formulas in disguise** · Lens 3 · §2.6 lines 250 and 260; M01-5.6 line 1059

*Problem.*
- `percent_of` ("a % of another variable") and `ref` ("equal to another variable") let any actor, the AI included, wire `x = p × y` between any two variables. That is formula authoring under another name.
- The spec's own example, "15% of **last month's** revenue", needs a one-month lag that `percent_of` cannot express, so the AI would have to improvise. M01-5.6 forbids exactly that.

*Fix.*
- A value spec may reference only the **base slots that the component type or template declares**, for example `opex.percent.base ∈ {total_revenue, stream, group}`, with an optional declared `lag` field.
- An arbitrary reference is a `custom.formula`, so it is manual-only.
- `ref` becomes manual-only, or is limited to declared slots.
- Record this as a D9 clarification (§5).

**M-8. The Supershop/retail template cannot be built well from these primitives** · Lens 2 · §4.1.1, §4.2.1, §4.8.4, G2

*Gaps.*
- **(a) Category-level inventory by value.** A supershop plans thousands of SKUs by category in **money**: sales, gross margin %, days of stock and supplier days. `cost.inventory` works only in units per item with FIFO layers. G2 itself invents "20,000 units of grocery at ৳115".
- **(b) Markup or margin pricing** (`price = unit_cost × (1 + markup)`) is impossible without a custom formula, which is manual-only and possibly cut.
- **(c) Shrinkage basis.** Shrinkage can only be a % of stock remaining. Retail usually measures it as a % of sales.
- **(d) Retail VAT is unsourced.** The catalogue has no retail or supershop VAT entry. Trade VAT at 7.5% appears only in an E-23 Bangladesh note. G2 uses 15% as "test fixtures", and §15 has no open item or owner for this.
- **(e) Consignment stock.** Sale-or-return stock is common in Bangladeshi supershops and needs the principal/agent treatment applied to inventory.

*Fix.*
- Add a value mode to `cost.inventory`: `COGS = net sales × (1 − GM%)`, target stock = cover days × COGS ÷ D(t), purchases = COGS + Δstock, weighted average. Cite IAS 2.25 and the F-10/F-11 rules.
- Add a `markup` or `margin` knob on `revenue.unit_sales` linked to `unit_cost`.
- Add a shrinkage basis option (% of stock or % of sales; F-13).
- Add O-25: a Phase-3-style sourcing pass for the retail and supershop VAT regime and any retail turnover-tax rate. It is a prerequisite for M03.
- Add an optional consignment flag.

**M-9. The Services/agency template lacks project revenue** · Lens 2 · §4.1.3, §4.1.5

*Gaps.*
- `revenue.contract` recognises only `V / n` on a straight line. Fixed-fee projects need **progress-based** recognition (an entered % complete schedule, or milestones) under IFRS 15.39–41, with the unbilled receivable or contract asset already provided by B-17.
- `revenue.billable_hours` has no **demand cap** (hours sold = min(demand, capacity)) and no link to capacity-driven hiring, so an agency cannot model "we win X hours, we hire to fill them".

*Fix.*
- Add `recognition_profile ∈ {straight_line, percent_complete (grid summing to 1), on_milestone}` to `revenue.contract`, sourced through a new catalogue entry with the IFRS 15.39–41 and B14–B19 output and input methods.
- Add `demand_hours` with `Delivered = min(demand, capacity)` and unmet demand reported (B-44).

**M-10. SaaS gaps for B2B and B2C** · Lens 2 · §4.1.4, §4.1.8, line 2193

*Gaps.*
- **(a) Pipeline.** B-29 (pipeline-weighted bookings) is listed as "owned by M08" (sensitivity), which is the wrong module. B2B founders and investors expect pipeline × stage probability × cycle lag.
- **(b) Usage pricing.** The B-46 correction (committed usage minimum is recurring, overage is not) has no primitive. `revenue.per_customer` and `unit_sales` have no declared link slot to the subscription's active customers, so "usage per active customer" needs a custom formula.
- **(c) Monthly→annual moves.** Plan moves are "only between plans with equal R" (line 564). Monthly→annual upgrades at a term boundary, the most common SaaS move, are impossible.
- **(d) App-store channels.** Store fees need a channel dimension on the subscription and per-channel collections. The spec mentions "channel mix" only in X-9.
- Freemium (a price-0 plan plus moves), trials (lag conversion), seats, annual prepay and contracts are covered.

*Fix.*
- Either add `acquisition.pipeline` (NA-U, labelled) or state in §4.1.8 that sales capacity is the V1 B2B mode and pipeline is V1.x. Remove B-29 from the M08 list either way.
- Add `committed_minimum` and `overage` to usage, with the recurring flags set by the B-46 correction.
- Declare link slots for the customer count.
- Allow R-changing moves that restart the term.
- Allow a `channel` dimension on subscriptions, with per-channel fee rates and timing.

**M-11. Blank cannot tax a solo shopkeeper** · Lens 2 · §4.8.2, §4.8.3

*Problem.* D2 revised names "a solo shopkeeper" and "a realtor". A proprietor or partnership in Bangladesh pays individual progressive slab tax, not 27.5%. The BD pack covers companies only, and the generic pack has one flat rate and no bands. A realtor (agent commissions, possibly a rental property through `revenue.capacity`) is otherwise buildable. A security-deposit-paid primitive (advance rent, common for shops) is also missing.

*Fix.*
- Give the generic pack a **band table** (rate by taxable-income band, per fiscal year). This covers US, UK and Indian marginal rates too.
- Either add BD individual and firm slabs (sourced Phase-3 style from Finance Act 2026) or label "proprietorship tax not modelled" and warn when `owner_capital` is used with the BD company pack.
- Add `asset.deposit` (non-current, not depreciated, refundable at a date).

**M-12. Golden-model ambiguities the BBA reviewers cannot resolve alone** · Lens 4 · §12.4

D5's protocol says the workbook is built "from this spec only". Each item below forces a guess, and each guess becomes a discrepancy-register entry.

| # | Model | Ambiguity | Proposed answer to write in |
|---|---|---|---|
| 1 | G1 | Payment timing for hosting and employer burden is not stated, and "Anything not stated is zero or off" says nothing about timing. January cash reconciles only if both are paid in the month | "Default timing for every cost not given terms: paid in the month incurred" |
| 2 | G1 | Do capacity-driven support staff get the January increment and a laptop? (January depreciation implies no laptop) | State it: increment yes, laptop no |
| 3 | G1 | When a laptop's first month is prorated (Engineer 1, 15 Feb), its schedule spans 37 calendar months, so which month takes the remainder? | "Remainder in the month NBV reaches residual" |
| 4 | G1-V3 | How is the saturation cap shared between paid and organic channels, and does it count this month's churn? | Pro rata by unconstrained new customers; the cap uses `Cust_open − Churned` |
| 5 | G1 | SAFE cap and option pool (1,111,111 shares imply a $5M post-money cap and a 1,000,000-share pool) | State both, so the workbook is self-contained |
| 6 | G2 | Are opex amounts ex-VAT? VAT on rent and on card fees? | State the rates (or "no VAT") per line |
| 7 | G2 | Advance tax in year 1 for a new company (the s.156 estimate route needs an estimate input) | "Year 1: none (no estimate filed)" or give the estimate |
| 8 | G3 | Is the bonus 10% of *annual* salary or of salary earned, for mid-year joiners? | "10% of salary earned in the plan year" |
| 9 | G3 | Server sold "1 Jul 2029" under inclusive day counting gives 1/31 of a month's depreciation (NBV 5,993.55, not 6,000) | Define the disposal date as the first day *not* in service, or move the sale to 30 Jun |
| 10 | G3 | ECL on the invoice including sales tax, with no bad-debt relief (O-12) | State it explicitly |

**M-13. Scope creep into V1** · Lens 4 · FD-27, FD-30, FD-31; §4.8.3; §5.3–5.4; §7.9; §4.7.6

Each item below is individually defensible. Together they explain B-1, and several go against the catalogue's own "Later" tags or against the decisions.

| Item | Why it is creep |
|---|---|
| PF, gratuity, WPPF (FD-31) | The catalogue marks C-27 Later. The PF 2026 amendment and the WPPF base are UNVERIFIED (O-08, O-09). No V1 golden model needs gratuity or PF |
| Up to 3 user-defined dimensions per variable, with linked dimensions (FD-30) | PU A-9 had this as V1.x. Templates need one dimension per component |
| IFRS 18 layout and the IAS 23 capitalisation toggle (FD-27, M9 test) | IFRS 18 paragraph numbers are unverified (O-04), FRC adoption is unverified (O-07), and the spec's own justification is "the later hospital and finance templates" |
| Advance tax, AIT, ITES, special business income, separate unabsorbed-depreciation pool | The catalogue marks E-29 Later. All are secondary-verified only |
| Free-text formula language (grammar, parser, unit inference, Excel mapping) | FD-26 already makes the free-text editor cuttable. The parser only matters once free text exists |
| fdlibm port and three-browser hash gate (M01-7.45, 7.47, AC-14) | The server is authoritative (M01-7.47). A vetted library (for example `@stdlib/math`) replaces the port. Cross-browser equality can be a nightly report, not a merge gate |
| Hash-chained operation log (§9.7 `prev_hash`) | Tamper evidence is not a V1 user need |
| Convertible-note interface | R6 puts "notes and waterfall on the cut list" |
| Covenant reclassification, landed cost, reducing balance | No V1 template uses them by default |

*Fix.* Apply §4.

**M-14. Founder decisions are hard for a non-finance founder to answer** · Lens 5 · §14

*Problem.* FD-27 (IFRS for SMEs vs IFRS 18 layout), FD-02 (day-count bases), FD-03 (average-balance closed form), FD-23 (closed form vs solver) and FD-15 (convenience translation) are written in standards language. None says what the founder's users will see under each answer, or what each option costs in build days. The founder is asked to answer "Yes" or "Change to: …" on 19 items, 7 of them new.

*Fix.*
- Add two lines to each FD: "If you say yes, users see …" and "If you say no, users see …"; and "Build cost: S/M/L days".
- Mark which FDs are reversible engine defaults that can be accepted now (FD-01, 02, 03, 05, 14, 15, 22, 23, 28, 29) and which are product-scope choices that actually need the founder (FD-26, 27, 30, 31, 32).

### Minors

| ID | Where | Problem | Fix |
|---|---|---|---|
| m-1 | §0 item 4; M01-6.4 | The spec says "No plug lines exist anywhere" besides opening retained earnings and the actuals true-up. But the funding gap is a designed cash balancing line that posts a financing inflow nobody provided | Name it as the third designed residual. Show it in the cash flow as a separately labelled line outside "financing raised" |
| m-2 | §0 item 13; §14.1 | §0 says "ten existing" FDs, but the table has 12. FD-11 summary says `−(CFO+CFI)` while the detail says `max(0, −(CFO+CFI))`. The FD-30 summary omits "10 per model" | Make the summaries match |
| m-3 | "How to read this"; §6.9; §12.7 | Catalogue H-10 (non-renewal rate), identity H-10 (MRR bridge) and PoC H-10 (MRR bridge defect) collide; so do H-4, H-6 and others | Rename the identities `ID-01…ID-19` and `ID-X01…X14` |
| m-4 | Throughout | Used without explanation: EIR, ECL, PIE, WDV, AY and IY, MPM, OCI, corkscrew, CFADS and DSCR, special business income, unabsorbed depreciation, contract liability, convenience translation | Add a finance glossary next to §2.1 |
| m-5 | Lines 569, 639, 641, 694, 757, 926, 1505, §7.5 | Rules with no source and no NA tag: new customers billed a full first month; the organic channel; the sales-capacity "cliff then linear" ramp; write-offs from the oldest stock; the gratuity daily rate ÷30; generic-pack "instalments" (on what basis?); the claim that 15 digits is "Excel's working precision"; the closed-form derivation | Tag each NA-E or NA-U. Define generic instalments as based on prior-year tax or a user amount, so the year-end pass stays loop-free (§4.9) |
| m-6 | M01-4.14, line 913 | "CI fails on an expired parameter" makes the build depend on the wall clock (against the spirit of M01-7.43). Every build would break on 1 July mid-beta | Use a scheduled job and an in-product "expired" badge, not a merge gate |
| m-7 | M01-7.24; §10.2 | A 15-significant-digit decimal cannot carry poisha above about ৳10¹³, but the limit is ৳9×10¹³. Property tests near the bound will fail | Cap money at 10¹³ major units, or use the shortest round-trip representation and snap to 15 digits only below that |
| m-8 | M01-6.7, line 1310 | The indirect method lists only some working-capital accounts. It omits VAT receivable, advance tax, partner payable, bonuses, PF and WPPF payables, the gratuity provision and other receivables. The G-11 SME add-back of interest when interest paid is classified as financing is missing | Define CFO as "start line + non-cash items + Σ movement of every account whose `cf_class` is operating", plus the policy add-backs |
| m-9 | §4.8.2 line 925 | When turnover tax binds with a small positive PBT, the effective tax rate can be 1,000% or more, and monthly tax swings wildly | Split the annual tax: the regular part at the effective rate, the turnover-tax excess spread by receipts (IAS 34 B14, as E-05 notes) |
| m-10 | M01-7.36 | An "intra-month move" cannot be computed from monthly average and closing rates | Define it as \|closing − opening\| ÷ opening > threshold |
| m-11 | Line 858; H-6, X-3 | `draw_loan` credits borrowings "net of fees" but does not say what cash is debited. H-6 does not say whether it tests the contractual or the carrying balance | Use two entries (draw gross; fee paid). H-6 tests the contractual memo balance; X-3 tests the carrying account |
| m-12 | §9.3 Tax row | The AI can set legal attestations (the 25% bank-transfer rate, ITES eligibility) | Attestations must come from the founder's own message (by analogy with D3 outward actions), or be manual-only |
| m-13 | Line 1694 | Treating API tokens as non-manual narrows D3/R15 ("same powers on every surface") for the founder's own scripts | Fine for V1. Log it as a decision (§5) |
| m-14 | §4.1.10; §6.3; §7.5 item 6; §12.5; §12.6 | Hospital and project-finance residue: the full `balance_yield` spec, the IAS 23 toggle and M9 test, the IDC closed form, the "IDC capitalised" mutant, dormant H-16, the Square Hospitals replay, and FD-27 justified by later templates | Move these to an appendix "Parked for later templates". D2 revised says "specify only" |
| m-15 | §11 | The display contract and the Bangla number parser are not engine. M01-10.3 itself puts formatting in `@finioo/format` | Move to M11 and M06. Keep only "engine never formats" here |
| m-16 | §6.9 H-11, H-15 | These identities need M09's cap-table maths, which M01's build order does not yet have | Mark them "dormant until M09", like H-16 |
| m-17 | §4.7.6 | Convertible notes are V1 here; R6 puts them on the cut list | Mark them L |
| m-18 | §4.8.4 | The ⅓-instalment true-up is "our reading … confirm with a CA" (O-11). The first-quarter treatment is unverified | Make it S. Until it is built, use monthly settlement labelled "simplified timing" |
| m-19 | §4.8.4; DECISIONS R3 | R3 still says "turnover tax 4% for ৳30–50 lakh". E-24 and the spec say a fixed amount of at most ৳2 lakh | Log the supersession in DECISIONS.md |
| m-20 | M01-6.16, M01-6.24 | "Looks implausible", "drifting from assumptions" and "template thresholds" cannot be tested | Give each guardrail an exact rule and threshold (for example "opening RE > 0 and revenue to date = 0") |

---

## 4. Recommended V1 cut line

**Rule of thumb.** *Must* is what the four V1 templates (D11) and the accuracy charter cannot ship without. *Should* is built if the week-12 re-baseline (R8) is on track, and is the first to cut. *Later* is V1.x or the template that needs it. Nothing here cuts accuracy: every must keeps its identities and golden tests.

| Area | Must (V1) | Should (V1 if on track) | Later (V1.x / template) |
|---|---|---|---|
| Data model | Model, scenario overrides, components, variables, units (money, count, percent, rate), series types, IDs and slugs | Linked dimensions; 20 scenarios (start with 5) | Multi-currency balances |
| Dimensions | One dimension per component, from a template or **user-defined list** (AI may create it, M-6) | Up to 3 per variable | Linked hierarchies (A-09) |
| Value specs | constant, grid, step, growth, one_time, annual_split, seasonal_index, ramp_linear, `percent_of` on **declared slots** (M-7) | S-curve, yoy_same_month, fill_* | Free `ref` (manual only) |
| Time | Monthly; 12–180 months, default 60; dated fiscal-year list with short years; BD preset; roll-ups; day proration | 30-day payroll option | Weekly (FD-29) |
| Revenue | unit_sales (+ **markup**), subscription (plans, R, churn, **R-changing moves**, setup fee with the churn rule, refunds, seats), contract (+ **% complete profile**), billable_hours (+ demand cap), direct/linked | Usage commit/overage; capacity × occupancy; principal/agent | balance_yield (FD-32) |
| Acquisition | CPA, funnel, organic, free-to-paid lag | Sales capacity, referral, saturation cap; pipeline (or V1.x) | Logistic saturation |
| Costs | per_unit, percent, per_customer, payment_fees (per channel), opex fixed/percent/per_head/prepaid, step | Inflation by fiscal year | — |
| Inventory | FIFO units **and value mode** (GM%, cover days), months-of-cover, write-off (stock or sales basis), supplier terms | Min/max; weighted average | Consignment |
| People | Roster and groups, proration, increments, burden, performance bonus, commission (expensed + flag), payroll timing, **BD festival bonus** | Capacity headcount, hiring lead time | PF, gratuity, WPPF (FD-31 option a) |
| Assets | Straight line, residual, disposal, write-off, existing assets, capex payables | Reducing balance, % of cost | Landed cost, replacement, spend schedule |
| Financing | Term loan (annuity, equal principal, interest-only, bullet, grace paid), existing loan, equity issue, owner capital, dividends, SAFE interface, **funding gap (corrected)** | Credit line with closed-form average balance; EIR fees (else labelled expense); grace capitalised; floating rate | Convertible notes, covenant reclass, balloon |
| Generic tax | Flat **or banded** rate, loss pool, payment lag; generic sales tax/VAT | Instalments on prior-year basis | Deferred tax (Later already) |
| BD tax | 27.5%/25% keyed by AY; turnover tax max(); 6-year loss pool; 15 March payment | Credit pool (H-18); Third Schedule tax depreciation; advance tax (E-29) | Special business income, ITES, AIT, separate unabsorbed-depreciation pool, individual slabs (or label) |
| BD VAT | Output/input/net monthly; inclusive and exclusive pricing; non-creditable input as cost | Quarterly return with ⅓ instalments; 6-period carry-forward and refund; credit lapse; I × T/A; VAT turnover-tax regime | Import AT/VAT stack; VDS |
| Accounting core | Ledger, chart of accounts, posting rules for the musts, **IFRS for SMEs layout**, indirect + direct cash flow, opening balances, rounding routine | — | IFRS 18 layout, IAS 23 toggle (FD-27 option a) |
| Identities | H-1 to H-10, H-12 to H-14, H-17, H-19; X-1 to X-10, X-12, X-14 | H-18, X-11, X-13 | H-11, H-15 (with M09), H-16 |
| Formulas | Engine-owned formulas with readable rendering | **Pattern picker** for `custom.formula` (manual only) | Free-text editor, parser, Excel-mapped export of formulas |
| Operations | set_input/series/bulk, add/remove/toggle/link component, scenarios and overrides, dry run, atomic batches, idempotency, log with inverses (undo), the D9 exclusion list | Scenario adoption with fingerprints; full `explain()` with journal lines | Hash-chained log |
| Determinism | Pure function; Node hash (H-19); no `Math.round` or `toFixed` | Browser-preview hash compared nightly | fdlibm port (use a vetted library instead), 3-browser merge gate |
| Tests | S0 kernel (with M-1 and M-2 vectors fixed); S1 posting rules; G1, G2, G3 (after B-2 and M-12 are fixed); property tests; metamorphic M1, M3, M8, M10 | Stateful fuzzing; M2, M4–M7; G1-BD; variants | — |
| Accuracy charter (kept per DECISIONS "Rejected critique points") | — | Python differential (S3, before beta wave 1); Stryker nightly after S2 | — |

**Staging suggestion.**
- **Alpha-0 (27 Nov 2026):** S0 kernel plus a ledger skeleton posting G1 January exactly.
- **Alpha-1 (11 Dec 2026):** G1 must-scope for 12 months.
- **Alpha-2 (22 Jan 2027):** G2 and G3 must-scope.
- **Week 12:** re-baseline (R8) decides each "should" row.

---

## 5. Decisions that should change or be added

| # | Decision | Change |
|---|---|---|
| 1 | **Spec gate** (status line) | Replace "nothing is built until §14 is answered" with per-stage gating (B-1) |
| 2 | **FD-27** framework | Change to (a): IFRS for SMEs layout only in V1. IFRS 18 layout in V1.x after O-04 and O-07 |
| 3 | **FD-30** dimensions | One dimension per component in V1 (user-defined lists allowed); 3 per variable and linking in V1.x |
| 4 | **FD-31** BD payroll | Change to (a): festival bonus in V1; PF, gratuity and WPPF in V1.x |
| 5 | **FD-26** custom formulas | Keep (C), but the pattern picker is a *should* and the free-text editor and parser are explicitly *later* |
| 6 | **D9 clarification (new)** | The AI may create dimensions, items and custom input/memo/line variables (structure). It may not write formulas, pick formula patterns, make arbitrary references, edit rule packs or override statutory values (M-6, M-7) |
| 7 | **New FD-33: value-spec references** | `percent_of` and `ref` may reference only slots declared by the component type or template; anything else is a manual `custom.formula` (M-7) |
| 8 | **New FD-34: setup fee on churn** | Release the unrecognised fee in the churn month (recommended) or keep the portfolio straight line (labelled) (M-4) |
| 9 | **New FD-35: retail modelling grain** | Default category-level value inventory for Supershop, SKU units as an option. Retail VAT sourcing is a prerequisite for M03 (M-8) |
| 10 | **New FD-36: proprietorship tax** | Banded generic pack in V1. BD individual and firm slabs sourced later, or labelled "not modelled" (M-11) |
| 11 | **New FD-37: API tokens** | Treat as non-manual in V1 (as written), and log it as a narrowing of D3/R15 (m-13) |
| 12 | **DECISIONS R3** | Superseded by E-24 (VAT turnover tax is a notified fixed amount of at most ৳2 lakh) (m-19) |
| 13 | **DECISIONS R2, R5, R10** | Park with the hospital template (D11). The IAS 23 toggle leaves V1 |
| 14 | **DECISIONS R6** | Confirm convertible notes are out of V1 (m-17) |
| 15 | **E-29 advance tax** | Mark it *should*, not *must*. The catalogue had it Later, and Phase 3 recommended "V1, or at least a warning". In V1, a warning plus manual instalments is enough |
| 16 | **M01-4.14** | Replace the CI failure on expired parameters with a runtime badge and a scheduled check (m-6) |
