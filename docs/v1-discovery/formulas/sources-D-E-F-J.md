# Phase 3 sources: domains D, E, F and J

| | |
|---|---|
| **Covers** | `FORMULA-CATALOGUE.md` domains **D** (assets, loans and financing), **E** (tax), **F** (working capital and cash timing), **J** (project finance and valuation): 123 entries |
| **Brief** | `SOURCES-BRIEF.md` |
| **Date** | 2026-10-21 (all sources accessed on this date) |
| **Prepared by** | Financial-modelling analyst (Claude), for founder sign-off |
| **Not** | Tax or legal advice. Bangladesh items marked SECONDARY-VERIFIED still need the gazette text read by eye, and a CA review where the PU §6.5 triggers apply |

**Verdict counts:** CONFIRMED 72 · CORRECTED 27 · CONFLICT 3 · NO AUTHORITY 21.

**What the verdicts mean**
- **CONFIRMED:** the catalogue formula matches the source. It may still carry refinements for the Phase 4 spec.
- **CORRECTED:** the source differs. The corrected formula is given in the detail.
- **CONFLICT:** authoritative sources disagree. Each one is a FOUNDER DECISION.
- **NO AUTHORITY:** no authoritative source was found. Most of these are engine rules that need no outside authority; they are proven by property tests (Rev3 §4) and marked UNVERIFIED.

---

## 1. What changes for the founder

These are the findings that move numbers a banker, investor or tax officer will look at. Each is detailed in §4.

**Bangladesh law changed under the catalogue.** The Finance Act 2026 (Act 96 of 2026, gazetted 30 June 2026) changed several catalogue parameters:
- **Minimum tax is now "turnover tax".** It is 1% general and 0.2% for manufacturing in the first 3 years. It applies only to companies with gross receipts of at least ৳50 lakh (a threshold from the FA2024 text, not yet re-checked against FA2026), on receipts net of VAT and SD. Any excess carries forward with no time limit (E-12, E-13).
- **Tax filing and payment date.** Company returns and the final tax payment are due on the 15th of the 9th month after the income year, which is 15 March for a June year end (E-06).
- **Advance tax.** Advance tax in four 25% instalments is statutory above ৳10 lakh of last-assessed income (E-29). Leaving it "Later" makes Bangladesh cash timing optimistic.
- **VAT returns are quarterly from FY2026-27.** VAT is paid monthly as one-third of the last quarter, with a true-up in the third month (E-21).
- **The small-business turnover tax is no longer 4%.** It is a notified fixed amount per sector, capped at ৳2 lakh a year (E-24).
- **AIT at import is now a creditable, refundable prepayment.** Its rate depends on the HS code (0–20%), not a flat 5% (E-26).
- **The vehicle cost cap for tax depreciation is ৳60 lakh** (E-15).

**Tax depreciation needs four more rules** (E-15):
- an initial allowance in the year of first use;
- a full year's allowance in the year of use and none in the year of sale;
- X-ray and electrotherapeutic equipment at 20%;
- software and pre-commencement costs amortised straight-line, not on written-down value.

**Bangladesh Bank's own DSCR is EBITDA ÷ (interest + current maturities)** (ICRRS, BRPD Circular 16/2018). No Bangladeshi source supports the catalogue's "local practice" form (NPAT + Dep + Int) ÷ (P + I) (J-08). This changes the FD-07 recommendation.

**The 60:40 debt-equity cap is not a general Bangladesh rule.** It applies only to foreign-owned companies taking Taka term loans (FE Circular 27, 2025). Bangladesh Bank measures leverage as financial debt ÷ tangible net worth (J-17).

**Two items are now better supported:**
- **The hospital VAT exemption.** NBR's own VAT Expenditure Report lists private medical and health-care services as exempt under the First Schedule. FD-10's default moves from UNVERIFIED to SECONDARY-VERIFIED (E-25).
- **Unabsorbed depreciation.** Its set-off order is confirmed by ITA 2023 s.71(3) (E-14).

**IFRS corrections that change the accounts:**
- **Loan fees** go into the effective interest rate, not expense at drawdown (D-29).
- **Interest during construction (IDC)** is net of investment income on unspent loan funds and starts only at commencement (J-05).
- **Covenant breaches** make the whole loan current (D-30).
- **Reducing balance** must apply the annual rate to the year's opening book value, not compound monthly (D-05).
- **Import duty** is charged on customs value (CIF), and the VAT base cascades (D-17).

**Two items exist only in SECONDARY form.** The Finance Act 2026 and Finance Ordinance 2025 are published by NBR only as Bangla PDFs in a legacy font that cannot be machine-read. Their effect is taken from KPMG / Rahman Rahman Huq, PwC (reviewed 31 Jul 2026), A. Wahab & Co, the Finance Bill text and NBR's VAT Instruction of 11 June 2026. Before any of those parameters is marked PRIMARY-VERIFIED (E-01), someone must read the gazette text by eye.

## 2. Founder decisions affected

| FD | Entry | Effect of Phase 3 |
|---|---|---|
| FD-02 Loan day count | D-27 | **Still a CONFLICT.** Bangladesh Bank sets no day-count or compounding rule; it is set in each sanction letter. SMART was abolished on 8 May 2024. Recommendation unchanged: `r/12` for amortising loans; Actual/365 and Actual/360 as per-loan options |
| FD-03 Overdraft interest base | D-33 | **NO AUTHORITY.** Banks charge on the daily debit balance. The average balance (iterative) stays, labelled as an approximation |
| FD-04 Funding gap | D-34 | **CONFIRMED** by IAS 7.8 and the 2018 IFRS IC agenda decision |
| FD-06 IDC policy | J-05, J-07 | **Policy split confirmed** (IAS 23 capitalises; IFRS for SMEs s.25 expenses). The Policy A amount is **CORRECTED**. A per-tranche stop applies only if the tranche can operate on its own |
| FD-07 DSCR | J-08 to J-12 | **Recommendation changes.** The local default should be BB's `EBITDA / (interest + principal due)`; NPAT form only as a labelled variant. CFADS ÷ debt service is confirmed by S&P. "Average DSCR" has no authority: show minimum, mean (labelled) and median. 1.20 is only an example threshold |
| FD-10 Hospital VAT | E-25 | **Supported** by NBR's own report: exempt, input VAT as cost. Badge moves to SECONDARY-VERIFIED |
| FD-16 Terminal value | J-29 | **Still a CONFLICT.** Gordon is confirmed (Gordon & Shapiro 1956; Damodaran). Damodaran classes exit multiples as relative valuation. Keep the exit multiple for hospitals, labelled "market-based", with Gordon and its implied multiple beside it |
| FD-19 Pre-operating costs | D-16 | **CONFIRMED.** IAS 38.69(a) and IAS 16.19(a) say expense. Tax amortisation is 20% straight-line on cost (E-15) |

## 3. Summary table

| ID | Name | Verdict | Primary source |
|---|---|---|---|
| D-01 | Capital expenditure creates an asset at cost | CONFIRMED | IAS 16.7, 16.16; IFRS for SMEs 17.10 |
| D-02 | When depreciation starts | CONFIRMED | IAS 16.55; IFRS for SMEs 17.20 |
| D-03 | Straight line over useful life | CONFIRMED | IAS 16.6, 16.50, 16.53, 16.62; Excel SLN |
| D-04 | Straight line as a % of cost | CORRECTED | IAS 16.6, 16.53, 16.73(c) |
| D-05 | Reducing balance | CORRECTED | IAS 16.62; Excel DB and DDB |
| D-06 | Assets that are not depreciated | CORRECTED | IAS 16.54, 16.55, 16.58 |
| D-07 | Useful lives by asset class | NO AUTHORITY (defaults) | IAS 16.51, 16.57 (mechanism); India Companies Act 2013 Sch. II (secondary, UNVERIFIED for BD) |
| D-08 | Fixed-asset roll-forward | CONFIRMED | IAS 16.73(d)-(e); IFRS for SMEs 17.31 |
| D-09 | Disposal and gain or loss | CONFIRMED | IAS 16.67, 16.68, 16.71; IAS 7.14, 7.16(b) |
| D-10 | Write-off and impairment | CONFIRMED | IAS 16.67(b), 16.71; IAS 36.59 |
| D-11 | Existing assets at the opening date | CONFIRMED | IAS 16.51, 16.73(d) |
| D-12 | Component classes | CONFIRMED | IAS 16.43; IFRS for SMEs 17.16 |
| D-13 | Replacement capex | NO AUTHORITY | IAS 16.13 (accounting only); formula UNVERIFIED |
| D-14 | Construction spend curve (S-curve) | NO AUTHORITY | None; ADB cost-estimation training (secondary, UNVERIFIED) |
| D-15 | Contingency | CONFIRMED | ADB Economics Training Series, Cost Estimation |
| D-16 | Pre-operating (start-up) costs | CONFIRMED | IAS 38.69(a); IAS 16.19(a); IFRS for SMEs 17.11 |
| D-17 | Landed cost of imported equipment | CORRECTED | IAS 16.16(a); VAT & SD Act 2012 s.28; Customs valuation (transaction value) |
| D-18 | Leases | CONFIRMED | IFRS 16.26; IFRS for SMEs (3rd ed.) not aligned with IFRS 16 |
| D-19 | Financial investments held | CONFIRMED | IFRS 9.5.7.1 |
| D-20 | Loan roll-forward | CONFIRMED | IFRS 9 App. A (EIR / amortised cost); S&P General PF Methodology (debt service) |
| D-21 | Level-payment (annuity) loan | CONFIRMED | Microsoft Excel PMT / IPMT / PPMT / PV |
| D-22 | Equal-principal (decreasing payment) loan | CONFIRMED | Microsoft Excel ISPMT |
| D-23 | Interest-only, bullet and balloon | CONFIRMED | Microsoft Excel PMT (fv argument) / PV equation |
| D-24 | Grace period: interest paid or capitalised | NO AUTHORITY | Contract term (UNVERIFIED); S&P debt-service definition for the DSCR effect |
| D-25 | Drawdown schedule | NO AUTHORITY | Facility agreement term (UNVERIFIED); S&P on capitalised construction interest |
| D-26 | Repayment frequency and accrued interest | CONFIRMED | IFRS 9 App. A (EIR); Excel IPMT; S&P debt service = cash interest |
| D-27 | Interest-rate convention and day count | CONFLICT | Excel PMT remarks (rate/12) vs Excel YEARFRAC bases 0–4; no BB rule found (FD-02) |
| D-28 | Floating rate and re-amortisation | CONFIRMED | Microsoft Excel PMT (re-run on remaining balance and term); BB MPC 8 May 2024 (market rates) |
| D-29 | Loan fees | CORRECTED | IFRS 9 App. A EIR definition and B5.4.1–B5.4.3 (via IASB staff paper AP11C, Sept 2026) |
| D-30 | Current and non-current split | CORRECTED | IAS 1.69(d), 72B, 74 (as amended 2020/2022; EU Reg. 2023/2822) |
| D-31 | Existing loan at the opening date | CONFIRMED | Microsoft Excel PMT (pv = remaining balance, nper = remaining instalments) |
| D-32 | Line of credit or revolver | CONFIRMED | S&P General PF Methodology §B (drawn interest + commitment fee); IAS 7.8 |
| D-33 | Overdraft and savings interest | NO AUTHORITY | Excel iterative calculation (mechanics only); balance basis UNVERIFIED (FD-03) |
| D-34 | Negative cash without a facility | CONFIRMED | IAS 7.8 and IFRS IC agenda decision (June 2018) |
| D-35 | Islamic financing labels | NO AUTHORITY | BB Guidelines for Conducting Islamic Banking (Nov 2009) (mechanics UNVERIFIED) |
| D-36 | Foreign-currency loans | CONFIRMED | IAS 21.23(a) and 21.28 (via AASB 121 mirror) |
| D-37 | Equity issuance | CONFIRMED | Companies Act 1994 s.57; IAS 32.35; Conceptual Framework 4.68 |
| D-38 | Share issue costs | CONFIRMED | IAS 32.35, 32.37; Companies Act 1994 s.57(2)(c) |
| D-39 | Owner capital and drawings | CONFIRMED | Conceptual Framework (2018) 4.68-4.69 |
| D-40 | Dividends | CONFIRMED | IAS 10.12-13; IAS 32.35; ICSB BSS-4 |
| E-01 | Tax rule packs as dated data | NO AUTHORITY | Engine design; supported by IAS 12.46 and ITA 2023 s.18(2) |
| E-02 | Generic income tax | CONFIRMED | IAS 12.5, 12.46; IFRS for SMEs 29.4, 29.6 |
| E-03 | Loss carry-forward pool | CONFIRMED | ITA 2023 s.70(5); IAS 12.34 |
| E-04 | Taxable profit | CORRECTED | ITA 2023 ss.50, 55, 56(2); Third Schedule |
| E-05 | Monthly tax expense inside a year | CONFIRMED | IAS 34.30(c), B12–B16 |
| E-06 | Tax payment timing | CORRECTED | ITA 2023 s.173, ss.154–155; Finance Ordinance 2025 / Finance Act 2026 (return date) |
| E-07 | Tax payable roll-forward | CONFIRMED | IAS 12.12; IFRS for SMEs 29.4; ITA 2023 s.173(2) |
| E-08 | Rate changes by year | CORRECTED | ITA 2023 s.18(2), s.2(15); IAS 12.46–48 |
| E-09 | Opening tax position | CONFIRMED | ITA 2023 s.70(5), s.71; IAS 12.12 |
| E-10 | Non-deductible expenses | CONFIRMED | ITA 2023 ss.54(2), 55, 56 |
| E-11 | BD company income-tax rate selection | CONFIRMED | Finance Act 2026 (Act 96 of 2026), via PwC / A. Wahab & Co / KPMG (secondary) |
| E-12 | BD minimum tax on gross receipts | CORRECTED | ITA 2023 s.163(5), (9), (10)(d), s.173(2); Finance Act 2026 |
| E-13 | BD minimum-tax credit pool | CONFIRMED | Finance Ordinance 2025 / Finance Act 2026 (via KPMG, PwC: secondary); ITA 2023 s.163(7) |
| E-14 | BD loss and unabsorbed-depreciation pools | CONFIRMED | ITA 2023 s.70(5), s.71(1)–(4) |
| E-15 | BD tax depreciation (written-down value) | CORRECTED | ITA 2023 Third Schedule Parts 1–2; s.50(2); Finance Act 2026 (vehicle cap) |
| E-16 | BD ICT/ITES exemption toggle | CORRECTED | ITA 2023 Sixth Schedule Part 1 para 21; s.163(5)(b)(ii); s.70(3); s.56 |
| E-17 | Hospital tax-holiday toggle | NO AUTHORITY | Budget FY2021-22 measure (press); ITA 2023 s.344(2)(c) |
| E-18 | Deferred tax | CONFIRMED | IAS 12.5, 12.15, 12.24, 12.34, 12.47; IFRS for SMEs 29.21, 29.27 |
| E-19 | VAT or sales tax charged on top of the price | CONFIRMED | IFRS 15.47; VAT & SD Act 2012 s.15(3), s.32(1) |
| E-20 | VAT included in the price | CONFIRMED | VAT & SD Act 2012 s.2(29) (tax fraction R/(100+R)), s.32(1) |
| E-21 | Output VAT, input VAT and settlement | CORRECTED | VAT & SD Act 2012 s.45, s.64 (substituted by Finance Act 2026), s.68; VAT & SD Rules 2016 r.52 |
| E-22 | Non-creditable input VAT | CORRECTED | IAS 16.16(a); IAS 2.11; VAT & SD Act 2012 s.46, s.47(3) |
| E-23 | VAT status per line | CONFIRMED | VAT & SD Act 2012 s.15(3), s.26 + First Schedule, Third Schedule |
| E-24 | BD turnover-tax regime for small businesses | CORRECTED | VAT & SD Act 2012 s.63(1), s.2(30), s.2(48) as amended by Finance Act 2026 (NBR VAT Instruction 2026-27) |
| E-25 | Hospital and diagnostic VAT exemption | CONFIRMED | VAT & SD Act 2012 s.26 + First Schedule Part 2 (per NBR VAT Expenditure Report, Table 1.2) |
| E-26 | Import-stage taxes and their creditability | CORRECTED | VAT & SD Rules 2016 r.19; ITA 2023 s.120, s.163 (substituted by Finance Act 2026); IAS 16.16(a) |
| E-27 | Tax year alignment | CONFIRMED | ITA 2023 s.2(15), s.2(24) |
| E-28 | Withholding and VAT deducted at source | CONFIRMED | VAT & SD Rules 2016 r.39; ITA 2023 s.150, s.163 (Finance Act 2026) |
| E-29 | Advance income-tax instalments | CONFIRMED | ITA 2023 s.154 (as amended by Finance Act 2026), s.155, s.156, s.158 |
| E-30 | Generic sales-tax pass-through for global founders | CONFIRMED | IFRS 15.47 (treatment); rate is user-set |
| F-01 | One payment-terms engine | NO AUTHORITY | Engine (no outside standard) |
| F-02 | Converting "days" into monthly weights | NO AUTHORITY | Engine; BPP worked example (secondary oracle) |
| F-03 | Cash and credit sales split | NO AUTHORITY | Engine (arithmetic) |
| F-04 | Receivables roll-forward | CONFIRMED | IFRS 9 paras 5.1.3, 5.4.4 |
| F-05 | Bad debts (expected credit loss) | CONFIRMED | IFRS 9 paras 5.5.15, B5.5.35 |
| F-06 | Payables | CONFIRMED | IAS 37 para 11(a)–(b) (trade payables vs accruals) |
| F-07 | Accrued payroll and other accruals | CONFIRMED | IAS 37 para 11(b) |
| F-08 | Collection terms by payer or customer class | NO AUTHORITY | None found; local payer days UNVERIFIED |
| F-09 | Working-capital day ratios | CORRECTED | CFA Institute Financial Ratio List, ratios 5–11 |
| F-10 | Inventory roll-forward | CONFIRMED | IAS 2 paras 9, 25, 34 |
| F-11 | Inventory reorder by months of cover | NO AUTHORITY | Engine; LivePlan worked example (secondary oracle) |
| F-12 | Inventory min/max reorder | NO AUTHORITY | Engine; Brixx docs (secondary) |
| F-13 | Inventory write-off and expiry | CONFIRMED | IAS 2 paras 6, 28, 34 |
| F-14 | Unwinding opening working-capital balances | NO AUTHORITY | Engine |
| F-15 | Customer deposits and advances | CONFIRMED | IFRS 15 paras 105–106 |
| J-01 | Cost of project and means of finance (sources = uses) | NO AUTHORITY | No Bangladesh Bank format found; secondary: bank criteria page |
| J-02 | Use of funds for a raise | NO AUTHORITY | Engine |
| J-03 | Funding order during construction | CONFIRMED | Yescombe, *Principles of Project Finance* §13.3 |
| J-04 | Sponsor equity-call schedule | NO AUTHORITY | Engine (derived from J-03) |
| J-05 | Interest during construction (IDC) | CORRECTED | IAS 23.12–14, 17, 22; IFRS for SMEs s25.2 (via IASB staff paper AP30D) |
| J-06 | IDC funded by the loan (circular) | CONFIRMED | S&P General PF Methodology (capitalised IDC in debt limits); Excel iterative calculation |
| J-07 | Capitalisation stops per tranche | CONFIRMED | IAS 23.22, 23.24, 23.25 (quoted in IFRIC agenda paper 3B, June 2018) |
| J-08 | DSCR, local practice | CORRECTED | Bangladesh Bank ICRRS Guidelines v2.0 (BRPD Circular 16/2018), §2.2: EBITDA ÷ debts to be serviced |
| J-09 | DSCR, cash available for debt service (CFADS) | CONFIRMED | S&P General Project Finance Rating Methodology (14 Dec 2022), §A–B and glossary |
| J-10 | DSCR minimum and average | CONFLICT | S&P (minimum + median DSCR) vs PPP Certification Guide (yearly ratio vs threshold, e.g. 1.2x); average undefined |
| J-11 | Forward DSCR on a proposed loan | CORRECTED | S&P §B (debt service = all cash interest + scheduled principal) |
| J-12 | Maximum loan at a target DSCR | CORRECTED | S&P DSCR definition + Microsoft Excel PV (derivation) |
| J-13 | DSCR-sculpted repayment | CONFIRMED | S&P DSCR definition (derivation); Forvis Mazars (secondary) |
| J-14 | Interest coverage ratio | CONFIRMED | Bangladesh Bank ICRRS Guidelines v2.0 §2.2 (EBIT ÷ interest expense) |
| J-15 | LLCR | CONFIRMED | PPP Certification Guide §8.1 (ADB, EBRD, IDB, IsDB, WBG) |
| J-16 | Debt service reserve account (DSRA) | CONFIRMED | S&P glossary (DSRA) and §A (excluded from CFADS); sizing: Forvis Mazars (secondary) |
| J-17 | Debt-to-equity and cap check | CORRECTED | Bangladesh Bank ICRRS v2.0 §2.2 (DTN); BB FE Circular 27, 3 Jul 2025 (60:40, foreign-owned only) |
| J-18 | Security coverage | CORRECTED | Bangladesh Bank ICRRS v2.0 J.3 and Annex 3 (eligible collateral, BRPD Circular 14/2012) |
| J-19 | Liquidity ratios | CORRECTED | CFA Institute Financial Ratio List, ratios 1–3 |
| J-20 | Leverage ratios | CONFIRMED | CFA Institute Financial Ratio List, ratios 29–31 |
| J-21 | Return ratios | CONFIRMED | CFA Institute Financial Ratio List, ratios 20–21 |
| J-22 | Cash-flow margin and cash conversion | CORRECTED | CFA curriculum cash-flow ratios (via secondary) |
| J-23 | Efficiency ratios | CONFIRMED | CFA Institute Financial Ratio List, ratios 5–8, 14 |
| J-24 | Project cash flows (unlevered, FCFF) | CONFIRMED | CFA Institute Financial Ratio List, ratio 41; Damodaran |
| J-25 | Equity cash flows (FCFE) | CORRECTED | CFA Institute Financial Ratio List, ratio 40 |
| J-26 | XIRR and XNPV | CONFIRMED | Microsoft Excel XIRR, XNPV |
| J-27 | Periodic IRR and NPV | CONFIRMED | Microsoft Excel IRR, NPV, EFFECT |
| J-28 | Discount rate | CONFIRMED | Damodaran, cost of capital (NYU Stern) |
| J-29 | Terminal value | CONFLICT | Gordon & Shapiro (1956); Damodaran, *Investment Valuation* ch. 12 |
| J-30 | MOIC | CONFIRMED | GIPS (CFA Institute) TVPI / investment multiple |
| J-31 | Survival or risk haircut on value | CORRECTED | Damodaran, "Valuing Young, Start-up and Growth Companies" (2009) |
| J-32 | Payback period | CONFIRMED | ACCA technical article, discounted payback |
| J-33 | Discounted payback | CONFIRMED | ACCA technical article, discounted payback |
| J-34 | Break-even (accounting, contribution margin) | CONFIRMED | ACCA technical article, CVP analysis |
| J-35 | Cash break-even | NO AUTHORITY | None found; Brixx docs (secondary) |
| J-36 | Valuation helper (VC method and comparables) | CONFIRMED | Sahlman & Scherlis, HBS note 9-288-006 (1987) |
| J-37 | CAGR | CONFIRMED | Microsoft Excel RRI |
| J-38 | Working-capital reserve in the funding ask | NO AUTHORITY | None found; ProjectionHub practice (secondary) |

---

## 4. Detail

### Notes on source access

ifrs.org's standard pages sit behind a free registration. The E-01 to E-18 work later found the free HTML text at `ifrs.org/content/dam/ifrs/publications/html-standards/...`, noted below. EUR-Lex and bdlaws.minlaw.gov.bd refused or timed out for some fetches. Each group of entries therefore read the IFRS text from the source named below. Where a quote comes from a national republication (AASB, Ind AS) or an IFRS Foundation staff paper quoting the paragraph, re-quote it from ifrs.org before shipping.

#### D-01 to D-19 and D-37 to D-40

Note on IFRS text: the free ifrs.org HTML standards are behind the "IFRS Digital" registration wall, and EUR-Lex refused automated access. IAS 16, IAS 7, IAS 36 and IAS 38 were read from IFRS Foundation-copyright copies of the standards hosted by universities (each copy carries the "© IFRS Foundation" page footer). Paragraph numbers follow the IFRS Foundation text. IFRS for SMEs Section 17 was read from the IFRS Foundation's own Educational Module 17 (third edition, 2025), which reproduces the full section.

#### D-20 to D-36 and J-05 to J-18

The Excel function documentation is from support.microsoft.com. The IFRS sources were:
- IFRS 9: definitions and B5.4 paragraphs, via IASB staff papers on ifrs.org that quote them.
- IAS 1: the amended paragraphs, from Commission Regulation (EU) 2023/2822, read through a mirror.
- IAS 23: from Ind AS 23, the verbatim Indian adoption.
- IAS 21: from the AASB 121 mirror.
- IFRS for SMEs Section 25: via IASB staff paper AP30D.

The S&P *General Project Finance Rating Methodology* (14 Dec 2022) was read from the copy hosted by S&P Global Ratings Maalot. The Bangladesh Bank documents are from bb.org.bd.

#### E-01 to E-18

- **ITA 2023 (English):** *The Income Tax Act, 2023 (Act No. XII of 2023), Authentic English Text*, NBR, S.R.O. No. 404-Law/2025 (gazette 16 Oct 2025), https://nbr.gov.bd/uploads/acts/Income_tax_act_2023.pdf. It consolidates amendments **up to the Finance Act 2024 only**. Section 345(2) says the Bangla text prevails if the two conflict.
- **Finance Ordinance 2025:** Ordinance No. 28 of 2025, dated 2 Jun 2025, at https://nbr.gov.bd/uploads/acts/5722-Ordinance-28-Law-02_June.pdf.
- **Finance Act 2026 (FY2026-27):** Act No. 96 of 2026, gazetted 30 Jun 2026, at https://nbr.gov.bd/uploads/acts/Finance_Act_2026.pdf. The NBR lists it as dated 06-07-2026.
  - Both documents are in Bangla and set in a legacy (non-Unicode) font, so their text could not be machine-extracted or quoted.
  - Their effect is therefore taken from Big-4 and CA-firm summaries, marked (secondary):
    - KPMG / Rahman Rahman Huq, *Salient features of Finance Ordinance 2025* (3 Jun 2025), https://assets.kpmg.com/content/dam/kpmg/bd/pdf/TaxUpdate/Salient_features_of_Finance_Ordinance_June_2025.pdf
    - KPMG, *Salient features of Finance Bill 2026* (14 Jun 2026; a **bill** summary), https://assets.kpmg.com/content/dam/kpmg/bd/pdf/Salient_features_of_Finance_Bill_2026(Tax-and_VAT).pdf
    - PwC Worldwide Tax Summaries – Bangladesh (last reviewed 31 Jul 2026, after the Act)
    - A. Wahab & Co. (Chartered Accountants), *Finance Act 2026 – Client Alert, July 2026*, https://www.awahabco.com/post/finance-act-2026-client-alert-july-2026
- **IFRS:** the full IAS text is free on ifrs.org at https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias12.html (likewise `ias34.html` and `ias34-ie.html`). IFRS for SMEs Section 29 is quoted from the IFRS Foundation's *Educational Module 29* (third edition text), https://www.ifrs.org/content/dam/ifrs/supporting-implementation/smes/2026-modules/module-29.pdf.

All sources were accessed on 2026-10-21.

#### E-19 to E-30

All accessed 2026-10-21. The tags in square brackets are used in the E-19 to E-30 entries.
- **[IFRS-EU]** IFRS 15, IAS 16 and IAS 2 as published in Commission Regulation (EU) 2023/1803, Official Journal L 237, 26.9.2023, https://eur-lex.europa.eu/eli/reg/2023/1803/oj (the IFRS Foundation text as endorsed; paragraph numbers are the IASB's).
- **[VAT-Act-EN]** *The Value Added Tax and Supplementary Duty Act, 2012 (Act No. 47 of 2012), Unofficial English Translation*, hosted by Bangladesh Network for Tobacco Tax Policy, https://bnttp.net/wp-content/uploads/2021/06/Supplementary-Duty-Act-2012.pdf (secondary: an unofficial translation of the 2012 text. It is used for section wording and numbering only, and every later amendment named below overrides it). NBR announced an authentic English text of the Act in Nov 2025, but I could not locate the file on nbr.gov.bd, and bdlaws.minlaw.gov.bd (act-1106) timed out.
- **[VAT-Rules-EN]** *Value Added Tax and Supplementary Duty Rules, 2016: Authentic English Text*, Bangladesh Gazette 10 Nov 2025 (S.R.O. 439-Law/2025), NBR, https://nbr.gov.bd/uploads/rules/Authentic_English_Text_VAT_Rules_2016.pdf
- **[NBR-VAT-Instr-2026]** NBR VAT Wing, *২০২৬-২০২৭ অর্থবছরের বাজেটে মূল্য সংযোজন কর কর্মকর্তাগণের জন্য নির্দেশনা* (Instructions on VAT changes in the FY2026-27 budget), dated 11 June 2026, https://nbr.gov.bd/uploads/publications/VAT-Instruction_(2026-27).pdf (primary, in Bangla. Quotes are our translation. The PDF text extracts with glyph errors, so the Bangla has been normalised).
- **[FB-2026]** *অর্থ আইন, ২০২৬* (Finance Bill 2026-27 text), https://customs.gov.bd/files/Finance-BILL-2026-2027-Final.pdf (primary bill text, Bangla).
- **[FA-2026]** *Finance Act, 2026* (passed 30 June 2026), NBR, https://nbr.gov.bd/uploads/acts/Finance_Act_2026.pdf. The PDF uses a legacy Bangla font that cannot be machine-read, so its content is taken from [FB-2026] and [NBR-VAT-Instr-2026], cross-checked against [RRH-2026], which is updated for the enacted Act. **Before PRIMARY-VERIFIED status, read the gazette text by eye.**
- **[ITA-EN]** *Income Tax Act, 2023: Authentic English Text*, S.R.O. No-404-Law/2025, Bangladesh Gazette 16 Oct 2025, NBR, https://nbr.gov.bd/uploads/acts/3190-SRO-404-NBR-16_October_2025(10455-10741).pdf (text as of Oct 2025, before Finance Act 2026).
- **[NBR-VATE]** NBR, *Value-Added Tax Expenditure* report (prepared for the FY2023-24 budget), https://nbr.gov.bd/uploads/publications/vat1.pdf
- **[PwC-OT]** PwC Worldwide Tax Summaries, *Bangladesh: Other taxes*, last reviewed 31 July 2026, https://taxsummaries.pwc.com/bangladesh/corporate/other-taxes (secondary).
- **[PwC-WHT]** PwC Worldwide Tax Summaries, *Bangladesh: Withholding taxes*, last reviewed 31 July 2026, https://taxsummaries.pwc.com/bangladesh/corporate/withholding-taxes (secondary).
- **[RRH-2026]** Rahman Rahman Huq, Chartered Accountants (KPMG in Bangladesh), *Bangladesh Tax 2026-2027: Your guide to Bangladesh tax framework* (updated for Finance Act 2026), PDF. Read from a local copy, so the publisher URL is not re-verified (secondary).
- **[ICAB-VAT]** ICAB, *Tax Planning & Compliance Study Manual (covering Finance Act 2023), VAT portion*, https://www.icab.org.bd/icabadmin/uploads/ckeditor/36051.%20b)%20%20CA%20PL-%20Tax%20Palnning%20&%20Compliance%20Manual%20(Indirect%20Tax-VAT%20Portion).pdf (secondary: professional body; pre-2026 rates).

#### F-01 to F-15, J-01 to J-04 and J-19 to J-38

**A note on where the IFRS text came from.** ifrs.org puts the full text of the standards behind a login. The IFRS and IAS paragraphs below are quoted from the Australian Accounting Standards Board's republication (AASB 9 = IFRS 9, AASB 102 = IAS 2, AASB 137 = IAS 37). Those versions reproduce the IFRS text word for word, with "AASB" in place of "IFRS" in cross-references, and Tier 1 compliance with them equals compliance with IFRS. IFRS 15 and the IFRS 9 summaries come from IFRS Foundation staff papers on ifrs.org that quote the paragraphs. Bangladesh adopts full IFRS through the FRC, so paragraph numbers carry over.

---

### D. Assets, loans and financing

#### D-01 Capital expenditure creates an asset at cost
- **Source(s):**
  1. *IAS 16 Property, Plant and Equipment*, IFRS Foundation, https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment.html (text read from the IFRS Foundation copy at https://moodle2.units.it/pluginfile.php/435492/mod_resource/content/1/ias-16-property-plant-and-equipment.pdf), para 7. "The cost of an item of property, plant and equipment shall be recognised as an asset if, and only if: (a) it is probable that future economic benefits associated with the item will flow to the entity; and (b) the cost of the item can be measured reliably." (accessed 2026-10-21)
  2. Same, para 16(a)-(b). "its purchase price, including import duties and non-refundable purchase taxes, after deducting trade discounts and rebates. (b) any costs directly attributable to bringing the asset to the location and condition necessary for it to be capable of operating in the manner intended by management." (accessed 2026-10-21)
  3. Same, para 9 (unit of measure is judgement; an entity may) "aggregate individually insignificant items, such as moulds, tools and dies, and to apply the criteria to the aggregate value." (accessed 2026-10-21)
  4. *IFRS for SMEs Accounting Standard, Third Edition, Educational Module 17*, IFRS Foundation, https://www.ifrs.org/content/dam/ifrs/supporting-implementation/smes/2026-modules/module-17.pdf, para 17.10(a). "its purchase price, including legal and brokerage fees, import duties and non-refundable purchase taxes, after deducting trade discounts and rebates." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. Cost is the price plus directly attributable costs plus non-refundable taxes. Two refinements for the Phase 4 spec: (a) trade discounts and rebates are deducted; (b) IAS 16.16(c) also adds the initial estimate of dismantling and restoration costs. V1 may omit (b) if it says so. The capitalisation threshold is an accounting-policy input. IAS 16.9 leaves the unit of measure to judgement, so this is permitted. "Capex is never a % of operating cost" is an engine rule and is consistent with para 7.
- **Bangladesh note:** Under the Financial Reporting Act 2015, the FRC requires full IFRS or IFRS for SMEs "as adopted by the FRC Bangladesh" for public-interest entities (IFRS Foundation jurisdiction profile, last updated 31 July 2026, https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/bangladesh-ifrs-profile.pdf). Both frameworks use the same cost elements.

#### D-02 When depreciation starts
- **Source(s):**
  1. *IAS 16*, IFRS Foundation (URLs as D-01), para 55. "Depreciation of an asset begins when it is available for use, ie when it is in the location and condition necessary for it to be capable of operating in the manner intended by management." (accessed 2026-10-21)
  2. Same, para 55. "Therefore, depreciation does not cease when the asset becomes idle or is retired from active use unless the asset is fully depreciated." (accessed 2026-10-21)
  3. *IFRS for SMEs, Module 17* (URL as D-01), para 17.20. "Depreciation of an asset ceases when the asset is derecognised. Depreciation does not cease when the asset becomes idle or is retired from active use unless the asset is fully depreciated." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. The trigger is "available for use", which here means commissioning, not purchase. Neither standard prescribes a proration method within the month, so day-based proration is an engine convention (Engine). Add to the spec: depreciation continues while an asset is idle. It stops only at derecognition, or under full IFRS at classification as held for sale (IFRS 5).

#### D-03 Straight line over useful life
- **Source(s):**
  1. *IAS 16* (URLs as D-01), para 6. "Depreciable amount is the cost of an asset, or other amount substituted for cost, less its residual value." (accessed 2026-10-21)
  2. Same, para 50. "The depreciable amount of an asset shall be allocated on a systematic basis over its useful life." (accessed 2026-10-21)
  3. Same, para 62. "These methods include the straight-line method, the diminishing balance method and the units of production method. Straight-line depreciation results in a constant charge over the useful life if the asset's residual value does not change." (accessed 2026-10-21)
  4. *SLN function*, Microsoft Support, https://support.microsoft.com/en-us/office/sln-function-cdb666e5-c1c6-40a7-806a-e695edc2f1c8. "Returns the straight-line depreciation of an asset for one period." Syntax "SLN(cost, salvage, life)". (accessed 2026-10-21)
- **Verdict:** CONFIRMED. `(Cost − Residual) / (Life × 12)` is SLN expressed per month, and it stops when NBV equals Residual. Keeping residual value (default 0) is required by para 6 and para 53. IAS 16.51 requires residual value and useful life to be reviewed at each year end. Any change is applied prospectively (D-11 handles this as a re-spread).

#### D-04 Straight line as a % of cost
- **Source(s):**
  1. *IAS 16* (URLs as D-01), para 73(c). The disclosures include "the useful lives or the depreciation rates used". (accessed 2026-10-21)
  2. Same, para 53. "The depreciable amount of an asset is determined after deducting its residual value." (accessed 2026-10-21)
- **Verdict:** CORRECTED. A rate is a valid way to express a straight-line life (IAS 16.73(c) treats "rates" as an alternative to "lives"). But `Cost × rate / 12` until NBV = 0 ignores residual value. It also does not equal D-03 when Residual > 0, which contradicts the entry's own "equivalent to D-03" claim. Corrected: `Dep(t) = (Cost − Residual) × rate / 12` until `NBV = Residual`, or convert the input to `Life = 1 / rate` and run D-03. The two forms agree when Residual = 0.

#### D-05 Reducing balance
- **Source(s):**
  1. *IAS 16* (URLs as D-01), para 62. "The diminishing balance method results in a decreasing charge over the useful life." (accessed 2026-10-21)
  2. *DB function*, Microsoft Support, https://support.microsoft.com/en-us/office/db-function-354e7d28-5f93-4ff1-8a52-eb4ee549d9d7. "(cost - total depreciation from prior periods) * rate"; first period "cost * rate * month / 12"; "rate = 1 - ((salvage / cost) ^ (1 / life)), rounded to three decimal places". (accessed 2026-10-21)
  3. *DDB function*, Microsoft Support, https://support.microsoft.com/en-us/office/ddb-function-519a7a37-8772-4c96-85c0-ed2c209717a5. "Min( (cost - total depreciation from prior periods) * (factor/life), (cost - salvage - total depreciation from prior periods)". "If factor is omitted, it is assumed to be 2". (accessed 2026-10-21)
- **Verdict:** CORRECTED. IAS 16 permits the method but gives no formula. Excel's DB and DDB both apply an annual rate to the opening book value of each year, and DDB floors the result at salvage. The catalogue's `NBV_open(t) × rate / 12` compounds monthly, so the real annual charge is `1 − (1 − rate/12)^12`. At 20% that is 18.27%, not 20%. It also has no residual floor. Corrected book formula: `Dep(t) = min(rate × NBV_open(FY(t)) / 12, NBV_open(t) − Residual)`. Here `NBV_open(FY)` is the carrying amount at the start of the fiscal year. In the year of purchase it is cost, and the year's charge is prorated by months in service, matching DB's `month` argument. The rate is either entered, or derived as DB does (`1 − (Residual/Cost)^(1/Life)`, which needs Residual > 0), or as DDB does (`factor / Life`). This matches E-15, which is also annual and applied to opening WDV.

#### D-06 Assets that are not depreciated
- **Source(s):**
  1. *IAS 16* (URLs as D-01), para 58. "With some exceptions, such as quarries and sites used for landfill, land has an unlimited useful life and therefore is not depreciated. Buildings have a limited useful life and therefore are depreciable assets." (accessed 2026-10-21)
  2. Same, para 54. "If it does, the asset's depreciation charge is zero unless and until its residual value subsequently decreases to an amount below the asset's carrying amount." (accessed 2026-10-21)
  3. *IFRS for SMEs, Module 17*, para 17.8. "Land and buildings are separable assets and an entity shall account for them separately, even when they are acquired together." (accessed 2026-10-21)
- **Verdict:** CORRECTED. Land: confirmed. But a free "do not depreciate" flag on any asset (LivePlan's "Forever") has no authority. IAS 16 gives a depreciable asset a zero charge only in three cases: (a) it is land, except quarries and landfill sites; (b) it is not yet available for use (para 55, e.g. construction in progress); (c) its residual value is at least its carrying amount (para 54). Corrected rule: `Dep = 0` only for class = land, status = not yet available for use, or Residual ≥ NBV. Any other "do not depreciate" setting raises a validation warning. Land and buildings bought together must be split (para 58 / 17.8).

#### D-07 Useful lives by asset class
- **Source(s):**
  1. *IAS 16* (URLs as D-01), para 57. "The estimation of the useful life of the asset is a matter of judgement based on the experience of the entity with similar assets." (accessed 2026-10-21)
  2. Same, para 51. "The residual value and the useful life of an asset shall be reviewed at least at each financial year-end and, if expectations differ from previous estimates, the change(s) shall be accounted for as a change in an accounting estimate". (accessed 2026-10-21)
  3. (secondary, foreign statute) *Companies Act 2013 (India), Schedule II, Part C*, reproduced at https://www.advocatekhoj.com/library/bareacts/companies2013/schedule2.php. Buildings other than factory, RCC frame: 60 years; "Electrical Machinery, X-ray and electrotherapeutic apparatus and accessories thereto": 13 years; other medical equipment: 15; servers and networks: 6; end-user devices: 3; general furniture and fittings: 10; motor vehicles not on hire: 8. Part A: a company departing from these "shall disclose the justification for the same." (accessed 2026-10-21)
- **Verdict:** NO AUTHORITY for the default numbers. The mechanism is confirmed: a life per class, editable and reviewed yearly (IAS 16.51, 16.57). IFRS gives no life tables, because lives are entity-specific. Bangladesh has no statutory book-life schedule; the Companies Act 1994 has none like India's Schedule II, and the Income Tax Act's Third Schedule rates are tax allowances, not book lives (E-15). Best secondary: India's Schedule II, a statutory table for a comparable South Asian market. It matches the catalogue's ranges for buildings (60), medical equipment (13–15), IT (3–6), furniture (10) and vehicles (8). Defaults may use it, labelled "UNVERIFIED for Bangladesh — reference: India Companies Act 2013 Sch. II", alongside the Seg §5.7 values.
- **Bangladesh note:** Do not take book lives from the Income Tax Act's depreciation rates. That is a common local shortcut, and it is not compliant with IAS 16.

#### D-08 Fixed-asset roll-forward
- **Source(s):**
  1. *IAS 16* (URLs as D-01), para 73(d)-(e). Disclose "the gross carrying amount and the accumulated depreciation (aggregated with accumulated impairment losses) at the beginning and end of the period; and (e) a reconciliation of the carrying amount at the beginning and end of the period showing: (i) additions;" (accessed 2026-10-21)
  2. *IFRS for SMEs, Module 17*, para 17.31(d)-(e) (same reconciliation requirement). (accessed 2026-10-21)
- **Verdict:** CONFIRMED. `Cost_close = Cost_open + Additions − Disposals_cost`, `AccDep_close = AccDep_open + Dep − Disposals_accdep` and `NBV = Cost − AccDep` together give the para 73(e) reconciliation. When impairment arrives (D-10, Later), accumulated impairment sits alongside accumulated depreciation, so identity H-5 becomes `AccDep + AccImp ≤ Cost − Residual`.

#### D-09 Disposal and gain or loss
- **Source(s):**
  1. *IAS 16* (URLs as D-01), para 71. The gain or loss "shall be determined as the difference between the net disposal proceeds, if any, and the carrying amount of the item." (accessed 2026-10-21)
  2. Same, para 68. "The gain or loss arising from the derecognition of an item of property, plant and equipment shall be included in profit or loss when the item is derecognised … Gains shall not be classified as revenue." (accessed 2026-10-21)
  3. *IAS 7 Statement of Cash Flows*, IFRS Foundation (text read from the IFRS Foundation copy at https://moodle2.units.it/pluginfile.php/435491/mod_resource/content/1/ias-7-statement-of-cash-flows.pdf), para 14. A "sale of an item of plant, may give rise to a gain or loss that is included in recognised profit or loss. The cash flows relating to such transactions are cash flows from investing activities." Para 16(b): "cash receipts from sales of property, plant and equipment, intangibles and other long-term assets". (accessed 2026-10-21)
  4. *IFRS for SMEs, Module 17*, paras 17.28 and 17.30 (same rules; "The entity shall not classify such gains as revenue."). (accessed 2026-10-21)
- **Verdict:** CONFIRMED. `Gain/Loss = net proceeds − NBV`, booked in P&L outside revenue. Proceeds go to investing cash flow, and the gain is removed from operating cash flow under the indirect method. "Net" means proceeds after selling costs. Depreciation runs up to the derecognition date (para 55).

#### D-10 Write-off and impairment
- **Source(s):**
  1. *IAS 16* (URLs as D-01), para 67. An item "shall be derecognised: (a) on disposal; or (b) when no future economic benefits are expected from its use or disposal." (accessed 2026-10-21)
  2. *IAS 36 Impairment of Assets*, IFRS Foundation, https://www.ifrs.org/issued-standards/list-of-standards/ias-36-impairment-of-assets.html (text read from the IFRS Foundation copy at https://fenix.iseg.ulisboa.pt/downloadFile/563083097448668/ias-36-impairment-of-assets.pdf), para 59. "If, and only if, the recoverable amount of an asset is less than its carrying amount, the carrying amount of the asset shall be reduced to its recoverable amount. That reduction is an impairment loss." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. A write-off is derecognition under 67(b) with zero proceeds, so under para 71 `Loss = NBV`. Impairment: `Loss = NBV − recoverable amount` when that is positive. IAS 36 defines recoverable amount as the higher of fair value less costs of disposal and value in use. After an impairment, depreciation is re-spread over the remaining life (IAS 36.63).

#### D-11 Existing assets at the opening date
- **Source(s):**
  1. *IAS 16* (URLs as D-01), para 73(d). Disclose "the gross carrying amount and the accumulated depreciation (aggregated with accumulated impairment losses) at the beginning and end of the period". (accessed 2026-10-21)
  2. Same, para 51 (changes in life and residual value are changes in estimate, applied prospectively; quoted at D-07). (accessed 2026-10-21)
- **Verdict:** CONFIRMED. Taking cost plus accumulated depreciation, rather than NBV alone, is what para 73(d) needs. `(NBV − Residual) / remaining months` is the prospective re-spread that para 51 and IAS 8 require when the remaining life is re-estimated. Taking only NBV, as Brixx does, would fail the para 73 disclosure.

#### D-12 Component classes
- **Source(s):**
  1. *IAS 16* (URLs as D-01), para 43. "Each part of an item of property, plant and equipment with a cost that is significant in relation to the total cost of the item shall be depreciated separately." (accessed 2026-10-21)
  2. *IFRS for SMEs, Module 17*, para 17.16. "If the major components of an item of property, plant and equipment have significantly different patterns of consumption of economic benefits, an entity shall allocate the initial cost of the asset to its major components and depreciate each such component separately". (accessed 2026-10-21)
- **Verdict:** CONFIRMED. The tests differ slightly: full IFRS splits out significant cost, while SMEs split out different consumption patterns. A split into structure, MEP, medical equipment, IT and furniture with separate lives satisfies both.

#### D-13 Replacement capex
- **Source(s):**
  1. *IAS 16* (URLs as D-01), para 13. An entity "recognises in the carrying amount of an item of property, plant and equipment the cost of replacing part of such an item when that cost is incurred if the recognition criteria are met. The carrying amount of those parts that are replaced is derecognised". (accessed 2026-10-21)
- **Verdict:** NO AUTHORITY. Accounting is confirmed: a replacement is a new addition (D-01), and the replaced part is derecognised (D-09/D-10). Add to the spec: on replacement, derecognise any remaining NBV of the old part. No authoritative source gives the forecasting rule `Original cost × (1 + capex inflation)^years` or maintenance capex as a % of revenue. Both are modelling conventions. Label them UNVERIFIED, with Seg §5.5 as the only (secondary) support.

#### D-14 Construction spend curve (S-curve)
- **Source(s):**
  1. (secondary) *Economics Training Series, Introductory Course: Cost Estimation*, Asian Development Bank (development.asia), https://events.development.asia/sites/default/files/materials/2006/05/200605-cost-estimation.pdf, slide 2. "Schedule construction and operation and maintenance of individual components within the project design." Later slides: "Consolidated annual cost estimate pre[pared]". (accessed 2026-10-21)
- **Verdict:** NO AUTHORITY. Development-bank practice phases project cost by period, which supports `Capex(t) = Total × (S(t) − S(t−1))` with an editable phasing table. No standard-setter or rating agency prescribes an S-curve shape. Mark the S-curve default UNVERIFIED, and treat the founder's or contractor's month table as the primary input. The FAST Standard and Bodmer texts are not freely available, and no free copy that prescribes a curve was found.

#### D-15 Contingency
- **Source(s):**
  1. *Economics Training Series: Cost Estimation*, Asian Development Bank (URL as D-14). "Physical contingencies – to cover physical uncertainties beyond the base case to complete the project. Often calculated and expressed as percentages of base costs. • Price contingencies – to cover inflation and price uncertainties". (accessed 2026-10-21)
  2. Same. "Some typical levels of Physical Contingencies: • 5% - standard equipment designs/definable [civil works]"; 10% for general civil works such as buildings; 15% for difficult terrain. (accessed 2026-10-21)
- **Verdict:** CONFIRMED (development-bank training material, authority level 4). `Contingency = c% × base cost`, shown as its own line in the cost of project. Two refinements: (a) ADB applies the % to base cost per component, so equipment and civil works can carry different rates; (b) ADB separates price contingency (escalation) from physical contingency. The catalogue has no construction-cost escalation line, so the J-01 spec should add one or record that inflation sits inside the base cost. The 5–10% range in Seg §5.5 matches ADB's 5% (equipment) to 10% (buildings).

#### D-16 Pre-operating (start-up) costs
- **Source(s):**
  1. *IAS 38 Intangible Assets*, IFRS Foundation, https://www.ifrs.org/issued-standards/list-of-standards/ias-38-intangible-assets.html (text read from the IFRS Foundation copy at https://fenix.iseg.ulisboa.pt/downloadFile/563083097448669/ias-38-intangible-assets.pdf), para 69(a). Expensed when incurred: "(a) expenditure on start-up activities (ie start-up costs), unless this expenditure is included in the cost of an item of property, plant and equipment in accordance with IAS 16." Start-up costs include "expenditure to open a new facility or business (ie pre-opening costs)". (accessed 2026-10-21)
  2. *IAS 16* (URLs as D-01), para 19. "Examples of costs that are not costs of an item of property, plant and equipment are: (a) costs of opening a new facility;" (accessed 2026-10-21)
  3. *IFRS for SMEs, Module 17*, para 17.11. Not part of cost and expensed: "(a) costs of opening a new facility; … (e) borrowing costs (see Section 25 Borrowing Costs)." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. Book treatment is expense as incurred. Showing these costs in the bank's cost-of-project table is a funding view, not a balance-sheet asset. That is consistent: FD-19's default follows the standards, and no authority supports capitalising them in the books. The tax amortisation (20%) is checked under E-15.

#### D-17 Landed cost of imported equipment
- **Source(s):**
  1. *IAS 16* (URLs as D-01), para 16(a). Cost includes "its purchase price, including import duties and non-refundable purchase taxes, after deducting trade discounts and rebates." (accessed 2026-10-21)
  2. *The Value Added Tax and Supplementary Duty Act, 2012 (Act No. 47 of 2012), unofficial English translation*, Bangladesh Network for Tobacco Tax Policy, https://bnttp.net/wp-content/uploads/2021/06/Supplementary-Duty-Act-2012.pdf, s.28. "The value of a taxable import shall be the summation of … (a) the value of the goods determined for the imposition of import duty under the Customs Act; and (b) the amounts, if any, of customs duty, supplementary duty, or other taxes (other than VAT and advance income tax)". (accessed 2026-10-21)
  3. *Valuation Procedure*, Bangladesh Customs (NBR), https://bangladeshcustoms.gov.bd/procedures/valuation/123. Bangladesh "adopted the Agreement on Customs Valuation, and accordingly follow the transaction value concept". Transaction value is "the price actually paid or payable for the goods when sold for export to the country of importation". (accessed 2026-10-21)
  4. (secondary) *IAS 21 The Effects of Changes in Foreign Exchange Rates*, para 21, quoted in CPA Ireland study article, https://www.cpaireland.ie/CPAIreland/media/Education-Training/Study%20Support%20Resources/F2%20Financial%20Accounting/Relevant%20Articles/ias-21-the-effects-of-changes-in-foreign-exchange-rates.pdf. A foreign-currency transaction "shall be recorded by applying to the foreign currency amount the spot exchange rate between the functional currency and the foreign currency at the date of the transaction." (accessed 2026-10-21)
- **Verdict:** CORRECTED. Two problems with `FOB × FX × (1 + duty% + levies% + LC%)`. First, the duty base is the customs (assessable) value, not FOB; under the valuation rules it is built up to the port of import (freight and insurance). Second, Bangladesh import taxes cascade: under VAT Act s.28 the VAT base includes the customs duty and supplementary duty already charged. Corrected stack, all in BDT at the spot rate on the transaction date (IAS 21.21):
  - `CV = (FOB + freight + insurance [+ landing charge]) × FX`
  - `CD = cd% × CV`
  - `RD = rd% × CV`
  - `SD = sd% × (CV + CD + RD)` where applicable
  - `VAT_import = 15% × (CV + CD + RD + SD)` (s.28; VAT and AIT excluded from the base)
  - AT and AIT on their own statutory bases (E-26)
  - `Asset cost = CV + CD + RD + SD + non-creditable VAT/AT + LC charges + clearing and transport to site`

  Creditable VAT and AT, and AIT (a prepaid income tax), are not part of cost, because IAS 16.16(a) adds only non-refundable taxes. Keep "supplier quotation replaces the stack". The "1% landing charge" and the fallback rates for freight and insurance appear only in secondary blogs: UNVERIFIED.
- **Bangladesh note:** The Customs website cites s.25 of the Customs Act 1969 and the Customs Valuation Rules 2000, while the Customs Act 2023 (Act No. 57 of 2023) is now in force. The E-26 owner should confirm the 2023 section numbers.

#### D-18 Leases
- **Source(s):**
  1. (secondary, quoting IFRS 16.26) *Ultimate Guide to IFRS 16*, Trullion, https://trullion.com/wp-content/uploads/2024/04/Ultimate-Guide-to-IFRS-16.pdf. "a lessee shall measure the lease liability at the present value of the lease payments that are not paid at that date. The lease payments shall be discounted using the interest rate implicit in the lease if that rate can be readily determined." (accessed 2026-10-21). Official page: https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases.html
  2. *IASB publishes third edition of IFRS for SMEs Accounting Standard*, ICAEW, https://icaew.com/insights/viewpoints-on-the-news/2025/feb-2025/iasb-publishes-third-edition-of-ifrs-for-smes-accounting-standard. "the IASB has chosen not to align the SMEs Accounting Standard with IFRS 16 Leases in this edition"; "The third edition is effective for annual reporting periods beginning on or after 1 January 2027." (accessed 2026-10-21)
- **Verdict:** CONFIRMED (Later). The right-of-use asset and the lease liability at the PV of unpaid payments, with depreciation plus interest, is IFRS 16. The V1 "rent" treatment is only correct under IFRS for SMEs, whose Section 20 keeps operating-lease expense. Under full IFRS it is a simplification and must carry the label "IFRS 16 not applied".
- **Bangladesh note:** A hospital that is a public-interest entity under full IFRS needs IFRS 16 for a leased building. Raise the label to a warning in the hospital template.

#### D-19 Financial investments held
- **Source(s):**
  1. *Letter to the IFRS Interpretations Committee on the sale of FVOCI equity instruments (IFRS 9)*, ESMA, June 2026, https://www.esma.europa.eu/sites/default/files/2026-06/ESMA32-1016739655-1396_Letter_to_the_IFRS_Interpretation_Committee_on_the_Sale_of_FVOCI_equity_instruments_when_consideration_differs_from_fair_value__IFRS_9_.pdf. "paragraph 5.7.1 of IFRS 9, which states that a gain or loss on a financial asset measured at fair value is recognised in profit or loss". (accessed 2026-10-21). Official page: https://www.ifrs.org/issued-standards/list-of-standards/ifrs-9-financial-instruments.html
- **Verdict:** CONFIRMED (Later) for investments at fair value through profit or loss. Growth is a non-cash fair-value gain in P&L, and fees are an expense. Phase 4 note: debt investments held to collect would be at amortised cost (effective interest), and equity can be elected to FVOCI. The Later spec must carry a classification field.

#### D-20 Loan roll-forward
- **Source(s):**
  1. *IFRS 9 Financial Instruments*, Appendix A "effective interest rate", IFRS Foundation, quoted in IASB Staff Paper AP11A (Sept 2025), https://www.ifrs.org/content/dam/ifrs/meetings/2025/september/iasb/ap11a-determining-effective-interest-rate.pdf, p.3. "The rate that exactly discounts estimated future cash payments or receipts through the expected life of the financial asset or financial liability to the gross carrying amount of a financial asset or to the amortised cost of a financial liability." (accessed 2026-10-21)
  2. *General Project Finance Rating Methodology*, S&P Global Ratings, 14 Dec 2022 (copy hosted by S&P Global Ratings Maalot), https://maalot.co.il/Publications/MT20221215151143.PDF, §B "Debt Service". "Debt service for a period is calculated as cash interest expense plus scheduled principal due in that period" (accessed 2026-10-21)
- **Verdict:** CONFIRMED. The roll-forward `Bal_close = Bal_open + Drawdown + Capitalised interest − Principal repaid` is the amortised-cost movement of a liability carried at amortised cost (no fees). Capitalised interest is accrued interest not paid in cash; S&P's definition shows it is excluded from cash debt service. When upfront fees exist, the opening amortised cost is net of fees (see D-29).

#### D-21 Level-payment (annuity) loan
- **Source(s):**
  1. *PMT function*, Microsoft Support, https://support.microsoft.com/en-us/office/pmt-function-0214da64-9a63-4996-bc20-214433fa6441, Description and Remarks. "PMT, one of the financial functions, calculates the payment for a loan based on constant payments and a constant interest rate." / "If fv is omitted, it is assumed to be 0 (zero), that is, the future value of a loan is 0." (accessed 2026-10-21)
  2. *IPMT function*, Microsoft Support, https://support.microsoft.com/en-us/office/ipmt-function-5cce0ad6-8402-4a41-8d29-61a0b054cb6f. "Returns the interest payment for a given period for an investment based on periodic, constant payments and a constant interest rate." (accessed 2026-10-21)
  3. *PPMT function*, Microsoft Support, https://support.microsoft.com/en-us/office/ppmt-function-c370d9e3-7749-4ca4-beea-b06c6ac95e1b. "Returns the payment on the principal for a given period for an investment based on periodic, constant payments and a constant interest rate." (accessed 2026-10-21)
  4. *PV function*, Microsoft Support, https://support.microsoft.com/en-us/office/pv-function-23879d31-0e02-4321-be01-da16e8168cbd, Remarks. "In annuity functions, cash you pay out, such as a deposit to savings, is represented by a negative number." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. With `fv = 0` and `type = 0` (end-of-period payments, Excel's default), Excel's annuity equation reduces to `PMT = P × i / (1 − (1 + i)^−n)`; `IPMT = Bal_open × i`; `PPMT = PMT − IPMT`. Recomputed the Rev3 §4.1 vector: P = 100, i = 3%/quarter, n = 28 gives 5.329323, matching the catalogue. Engine notes: (a) Excel returns the payment as negative when `pv` is positive, so the export must flip the sign; (b) `type = 1` (payments in advance) is not covered by this formula and must be refused or modelled separately.

#### D-22 Equal-principal (decreasing payment) loan
- **Source(s):**
  1. *ISPMT function*, Microsoft Support, https://support.microsoft.com/en-us/office/ispmt-function-fa58adb6-9d39-4ce0-8f43-75399cea56cc. "Calculates the interest paid (or received) for the specified period of a loan (or investment) with even principal payments." / "ISPMT counts each period beginning with zero, not with one." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. Excel recognises this loan type and computes the interest for period `per` (zero-based) as `pv × rate × (per/nper − 1)` (sign per Excel). That is the same as `Bal_open × i` with `Principal = P/n`. The total-interest identity `P × i × (n + 1)/2` checked arithmetically (P = 120, i = 2%, n = 10 → 13.2 both ways). Export note: ISPMT's period index is zero-based, while IPMT's is one-based.
- **Bangladesh note:** That this is the hospital term-loan default (Seg §9.2) is local practice, not regulation. No BB rule mandates a repayment profile; it is set in each sanction letter.

#### D-23 Interest-only, bullet and balloon
- **Source(s):**
  1. *PMT function*, Microsoft Support (URL as D-21), argument Fv. "The future value, or a cash balance you want to attain after the last payment is made." (accessed 2026-10-21)
  2. *PV function*, Microsoft Support (URL as D-21), Remarks. "Microsoft Excel solves for one financial argument in terms of the others." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. Excel's equation `pv(1+i)^n + pmt((1+i)^n − 1)/i + fv = 0` with `pv = P`, `fv = −B` gives `PMT = (P − B(1+i)^−n) × i / (1 − (1+i)^−n)`, which is the catalogue formula. Checked numerically: P = 100, i = 3%, n = 28, B = 30 leaves exactly 30 owed after the 28th level payment. Interest-only (`Principal = 0`) and bullet (`B = P`, so PMT = P × i) are special cases. Export note: in Excel, B must be entered with the opposite sign to P (`=PMT(i, n, P, −B)`).

#### D-24 Grace period: interest paid or capitalised
- **Source(s):**
  1. *General Project Finance Rating Methodology*, S&P Global Ratings, 14 Dec 2022 (URL as D-20), §B. "Debt service for a period is calculated as cash interest expense plus scheduled principal due in that period" (accessed 2026-10-21)
  2. Upmetrics help (secondary, via teardown Upm §6.2 U14–U15): interest "continue[s] accruing during the deferred payment period".
- **Verdict:** NO AUTHORITY (UNVERIFIED). Whether grace-period interest is paid or capitalised is a term of each loan agreement; no standard prescribes it. The arithmetic (`Bal += Interest` when capitalised, then amortise the enlarged balance over the remaining instalments) is consistent with Excel PMT applied after the grace period. One authoritative consequence: per S&P, capitalised (non-cash) interest is not part of debt service, so grace periods with capitalised interest show no DSCR denominator for interest.
- **Bangladesh note:** Grace length and treatment are set in the sanction letter. Bangladesh Bank refinance schemes set their own grace terms; this slice found no general BB rule.

#### D-25 Drawdown schedule
- **Source(s):**
  1. *General Project Finance Rating Methodology*, S&P Global Ratings, 14 Dec 2022 (URL as D-20), construction-phase uses of funds. "Interest payable during construction. This is commonly capitalized, covered under the project's funding facilities, and included in the financial ratio calculations below, since it is a project cost." (accessed 2026-10-21)
- **Verdict:** NO AUTHORITY (UNVERIFIED). The drawdown rule (an entered schedule, pro rata, or equity first) is a facility-agreement term. S&P confirms only that the facility must cover construction costs, including capitalised interest. The constraint `Σ Draw ≤ facility` is the facility-limit definition. Keep it as specified and verify against Bangladeshi term sheets (bank interviews V-4).

#### D-26 Repayment frequency and accrued interest
- **Source(s):**
  1. *IFRS 9*, Appendix A EIR definition (via AP11A, URL as D-20). "The rate that exactly discounts estimated future cash payments or receipts through the expected life of the financial asset or financial liability" (accessed 2026-10-21)
  2. *IPMT function*, Microsoft Support (URL as D-21). "Make sure that you are consistent about the units you use for specifying rate and nper." (accessed 2026-10-21)
  3. S&P (URL as D-20), §B. "cash interest expense plus scheduled principal due in that period" (accessed 2026-10-21)
- **Verdict:** CONFIRMED. Under the effective interest method, interest expense is recognised as it accrues over the instrument's life, not when it is paid. The gap between monthly accrual and quarterly or half-yearly payment is an accrued-interest liability (F-07). Debt service, and so DSCR, uses the cash paid on payment dates (S&P). When interest is paid quarterly but accrued monthly at `r/12`, the quarterly cash interest equals the sum of three monthly accruals only under simple (non-compounding) accrual inside the quarter. The engine must not compound monthly within a payment period unless the loan says so.

#### D-27 Interest-rate convention and day count
- **Source(s):**
  1. *PMT function*, Microsoft Support (URL as D-21), Remarks. "If you make monthly payments on a four-year loan at an annual interest rate of 12 percent, use 12%/12 for rate and 4*12 for nper." (accessed 2026-10-21)
  2. *YEARFRAC function*, Microsoft Support, https://support.microsoft.com/en-us/office/yearfrac-function-3844141e-c76d-4143-82b6-208454ddc6a8, Basis table: 0 "US (NASD) 30/360", 1 "Actual/actual", 2 "Actual/360", 3 "Actual/365", 4 "European 30/360". (accessed 2026-10-21)
  3. *Monetary Policy Committee Resolution, 8 May 2024*, Bangladesh Bank, https://www.bb.org.bd/mediaroom/notice/mpcresolution_3.pdf, Resolution 4(3). "Banks and NBFIs can set the interest rates based on the interaction of demand and supply in the market as well as the banker-customer relationship." (accessed 2026-10-21)
- **Verdict:** CONFLICT, FOUNDER DECISION (FD-02 stands). Both conventions are authoritative in their own domain. Excel's amortisation functions use the nominal `r/12` per month (`r × 3/12` per quarter). Day-count accrual uses one of five YEARFRAC bases, and the instrument picks the basis. No Bangladesh Bank circular fixing a 360 or 365 basis, or a compounding rest, for term loans was found. Since May 2024, pricing is bank–customer specific, so the basis lives in each sanction letter. Recommendation: keep `r/12` for amortising loans, consistent with Excel PMT and reconciling to a bank's EMI. Add Actual/365 and Actual/360 as per-loan options for accrual-style loans and notes. Confirm with two Bangladeshi banks (V-4).
- **Bangladesh note:** The SMART reference rate was abolished on 8 May 2024 (source 3). Any template text referring to "SMART + margin" is obsolete.

#### D-28 Floating rate and re-amortisation
- **Source(s):**
  1. *PMT function*, Microsoft Support (URL as D-21). "calculates the payment for a loan based on constant payments and a constant interest rate." (accessed 2026-10-21)
  2. Bangladesh Bank MPC Resolution 8 May 2024 (URL as D-27), Resolution 4(3). "the existing reference rate SMART for determining the lending rates of banks/NBFIs is hereby abolished." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. PMT assumes a constant rate, so at each rate change the annuity is recomputed as `PMT(r_new/12, n_remaining, Bal_open)`, the catalogue rule. Equal-principal loans keep `P/n` and only the interest changes, consistent with ISPMT/IPMT logic.
- **Bangladesh note:** Rates are market-based after May 2024. The repricing frequency is declared per loan; Bank Asia's published terms say it "will be declared on sanction letter of respective loan" (https://bankasia-bd.com/other/charges, accessed 2026-10-21; secondary, one bank).

#### D-29 Loan fees
- **Source(s):**
  1. *IASB Staff Paper AP11C "Accounting for costs or fees"*, IFRS Foundation, Sept 2026, https://www.ifrs.org/content/dam/ifrs/meetings/2026/september/iasb/ap11c-accounting-for-costs-fees.pdf, ¶5. "the calculation of the EIR includes all fees and points paid or received between parties to the contract that are an integral part of the EIR, transaction costs, and all other premiums or discounts." (accessed 2026-10-21)
  2. Same paper, ¶7(a), summarising IFRS 9 B5.4.1–B5.4.3. "Examples of fees that are an integral part of the EIR include … origination fees paid on issuing financial liabilities measured at amortised cost" (accessed 2026-10-21)
- **Verdict:** CORRECTED. IFRS 9 does not allow upfront arrangement or origination fees on an amortised-cost loan to be expensed at drawdown. They reduce the initial carrying amount and are spread through the effective interest rate. Corrected formula: `Bal_carrying(0) = Drawn − Fees`; `EIR` solves `Σ CF_t/(1 + EIR)^t = Drawn − Fees`, using the IRR engine (J-27) on the loan's own cash flows; `InterestExpense(t) = Bal_carrying_open(t) × EIR`; `Bal_carrying_close = open + InterestExpense − cash paid`. The contractual balance (for DSCR and covenants) and the carrying balance (for the balance sheet) differ until maturity. The catalogue's "expense at drawdown, labelled simplified" is acceptable only as a user-chosen materiality shortcut; it should not be the default for the bank pack. IFRS for SMEs Section 11 also uses the effective interest method for basic debt instruments; that text is behind the IFRS login and was not quoted here.

#### D-30 Current and non-current split
- **Source(s):**
  1. *IAS 1 Presentation of Financial Statements* (as amended, Non-current Liabilities with Covenants), Commission Regulation (EU) 2023/2822, https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32023R2822 (text read via mirror https://lawplayer.com/eu/act/32023R2822), ¶69(d). "it does not have the right at the end of the reporting period to defer settlement of the liability for at least 12 months after the reporting period." (accessed 2026-10-21)
  2. Same, ¶72B(a)–(b). Covenants "affect whether that right exists at the end of the reporting period if an entity is required to comply with the covenant on or before the end of the reporting period" (accessed 2026-10-21)
  3. Same, ¶74. "When an entity breaches a covenant of a long-term loan arrangement on or before the end of the reporting period with the effect that the liability becomes payable on demand, it classifies the liability as current" (accessed 2026-10-21)
- **Verdict:** CORRECTED. The catalogue's split (principal scheduled in the next 12 months is current) is right for a performing loan. IAS 1 adds two overrides. Corrected rule: `Current(t) = full balance` if (a) the loan is repayable on demand, or (b) a covenant tested on or before the reporting date is breached (e.g. a modelled DSCR below the covenant at a test date ≤ t) and the breach makes the loan payable on demand, even if the lender later waives. Otherwise `Current(t) = principal scheduled in t+1 … t+12`. Covenants tested only after the reporting date do not reclassify (72B(b)) but need disclosure. Accrued interest payable is always current. IFRS 18 (effective 2027) replaces IAS 1 for presentation, but these classification paragraphs are carried forward. Confirm paragraph numbering when the IFRS 18 consolidated text is read.

#### D-31 Existing loan at the opening date
- **Source(s):**
  1. *PMT function*, Microsoft Support (URL as D-21). "Pv: The present value, or the total amount that a series of future payments is worth now; also known as the principal." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. Continuing a schedule from `pv = remaining balance` and `nper = remaining instalments` at the contractual rate is exactly how PMT/IPMT/PPMT are parameterised. Engine check: the recomputed PMT should match the actual instalment within rounding. If it does not, the stated balance, rate or term is inconsistent and should trigger a warning.

#### D-32 Line of credit or revolver
- **Source(s):**
  1. *General Project Finance Rating Methodology*, S&P Global Ratings (URL as D-20), §B. For LOCs "we include interest on the amount effectively drawn, and the commitment fee. If our base-case scenario does not contemplate a drawdown of the LOC, we only include the commitment fee." (accessed 2026-10-21)
  2. *IFRS IC Agenda Decision, Classification of short-term loans and credit facilities (IAS 7)*, IFRS Foundation, June 2018, https://www.ifrs.org/content/dam/ifrs/supporting-implementation/agenda-decisions/2018/ias-7-agenda-decision-classification-of-short-term-loans-and-credit-facilities-june-18.pdf. "applying paragraph 8 of IAS 7, an entity generally considers bank borrowings to be financing activities." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. Interest on the drawn balance only, with `0 ≤ Bal ≤ Limit`, matches. Two additions from the sources, neither changing the formula: (a) add an optional commitment fee `= fee% × (Limit − Bal)` as a finance cost (S&P counts it in debt service); (b) revolver draws and repayments are financing cash flows, not cash equivalents, unless the facility is an on-demand overdraft that is integral to cash management (see D-34).

#### D-33 Overdraft and savings interest
- **Source(s):**
  1. *Change formula recalculation, iteration, or precision in Excel*, Microsoft Support, https://support.microsoft.com/office/change-formula-recalculation-iteration-or-precision-in-excel-73fc7dac-91cf-4d36-86e8-67124f6bcce4. "By default, Excel cannot calculate a formula that refers to its own cell—either directly or indirectly." (accessed 2026-10-21)
  2. Brixx help and cfo.ai (secondary, teardown Brx §6.6, cfo §6.6): closing balance vs previous-month balance.
- **Verdict:** NO AUTHORITY (UNVERIFIED); FD-03 stands. No standard prescribes which balance (prior close, average or daily) bears interest; banks charge on the daily debit balance under each facility letter. Excel confirms only that average-balance interest is a circular reference and needs iteration (A-30). The recommendation is unchanged: average balance solved iteratively for overdrafts and credit lines, prior close for savings. Label it as an approximation of daily-balance charging.

#### D-34 Negative cash without a facility
- **Source(s):**
  1. *IFRS IC Agenda Decision (IAS 7)*, June 2018 (URL as D-32). "the banking arrangement is a bank overdraft that (i) is repayable on demand, and (ii) forms an integral part of the entity's cash management." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. Negative cash can be netted inside cash only when a real on-demand overdraft exists. An unfunded shortfall is neither cash nor an arranged facility, so presenting it as a separate funding-gap liability (FD-04), with no invented interest, is consistent with IAS 7.8. Presenting it as an overdraft would assume a facility that does not exist.

#### D-35 Islamic financing labels
- **Source(s):**
  1. *Guidelines for Conducting Islamic Banking (November 2009)*, Bangladesh Bank, https://www.bb.org.bd/aboutus/regulationguideline/islamicbanking/islamicguide.php, §5 "Investment Principles and investment products" and §8 "Framework of rate of return" (section titles read; PDF body not extracted). (accessed 2026-10-21)
- **Verdict:** NO AUTHORITY (UNVERIFIED). BB's guidelines confirm the products and a separate rate-of-return framework, but no source read here confirms that HPSM, ijara and murabaha schedules are arithmetically identical to interest schedules. Murabaha is a sale at a fixed agreed price. Before relabelling, the engine should disable re-amortisation on rate changes (D-28) and capitalisation of overdue amounts (D-24) for murabaha. This rests on AAOIFI Shari'ah Standards 3 and 8, whose text is behind AAOIFI's membership wall and was not verified. It is Later; re-research before build. Note: the 2009 guidelines are reportedly under revision since 2020 (secondary press report).

#### D-36 Foreign-currency loans
- **Source(s):**
  1. *IAS 21 The Effects of Changes in Foreign Exchange Rates*, ¶23(a) and ¶28. Text read via the AASB 121 mirror (https://standards.aasb.gov.au/node/728, search extract; page returned 503 on direct fetch): exchange differences "shall be recognised in profit or loss in the period in which they arise, except as described in paragraph 32." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. Under ¶23(a), foreign-currency monetary items (a USD loan) are retranslated at the closing rate each reporting date, and the difference goes to P&L (¶28). Exception (¶32): net-investment items in consolidated accounts. Caveat: quoted from a national mirror, not the IFRS Foundation text (login-gated); re-quote from ifrs.org before shipping. It is Later.
- **Bangladesh note:** Foreign borrowing by Bangladeshi companies needs BB/BIDA approval and has its own debt-equity limits (see J-17).

#### D-37 Equity issuance
- **Source(s):**
  1. *The Companies Act, 1994 (Act No. 18 of 1994)*, Bangladesh (RJSC copy, https://cdn1.ogrlegal.com/files/rjsc/Bangladesh-COMPANIES-ACT.pdf; official: bdlaws.minlaw.gov.bd, which timed out), s.57(1). "Where a company issues shares at a premium, whether for cash or otherwise, a sum equal to the aggregate amount or value of the premiums on those shares, shall be transferred to an account, to be called 'the share premium account'". (accessed 2026-10-21)
  2. *Conceptual Framework for Financial Reporting (2018)*, IFRS Foundation, overview at https://www.ifrs.org/content/dam/ifrs/meetings/2018/october/wss/wss4-conceptual-framework-overview.pdf (definition at CF 4.68). "Income Increases in assets, or decreases in liabilities, that result in increases in equity, other than those relating to contributions from holders of equity claims". (accessed 2026-10-21)
- **Verdict:** CONFIRMED. The split `Share capital = Shares × par` and `Share premium = Amount − Shares × par` is the statutory requirement in Bangladesh (s.57). An issue never touches P&L, because contributions from equity holders are excluded from income (CF 4.68). A single "paid-in capital" line suits generic or non-BD models only.

#### D-38 Share issue costs
- **Source(s):**
  1. *IAS 32 Financial Instruments: Presentation*, para 37, quoted in IFRIC staff paper, IFRS Foundation, https://www.ifrs.org/content/dam/ifrs/meetings/2008/july/ifric/transaction-costs-deducted-from-equity-ias-32/ap6c-staff-recommendations.pdf. "transaction costs of an equity transaction are accounted for as a deduction from equity (net of any related income tax benefit) to the extent they are incremental costs directly attributable to the equity transaction that otherwise would have been avoided." (accessed 2026-10-21)
  2. Same paper. "The costs of an equity transaction that is abandoned are recognised as an expense." (accessed 2026-10-21)
  3. *Companies Act 1994* (URL as D-37), s.57(2)(c). The share premium account may be applied "in writing off the expenses of, or the commission paid or discount allowed, on any issue of shares or debentures of the company". (accessed 2026-10-21)
- **Verdict:** CONFIRMED. Costs go to a deduction from equity, not profit. Refinements for the Later spec: deduct only incremental costs, and net of any income-tax benefit; costs of an abandoned issue are expensed. In Bangladesh the deduction may be charged to share premium (s.57(2)(c)).

#### D-39 Owner capital and drawings
- **Source(s):**
  1. *Conceptual Framework (2018)*, IFRS Foundation (URL as D-37), CF 4.68–4.69. Income excludes items "relating to contributions from holders of equity claims"; expenses are "Decreases in assets, or increases in liabilities, that result in decreases in equity, other than those relating to distributions to holders of equity claims". (accessed 2026-10-21)
- **Verdict:** CONFIRMED. The catalogue cited only "Engine", but the Conceptual Framework is the authority. Owner introductions and drawings move cash and owner capital and never pass through P&L.

#### D-40 Dividends
- **Source(s):**
  1. *IAS 10 Events after the Reporting Period*, IFRS Foundation text as published by ICAB, https://www.icab.org.bd/icabadmin/uploads/ckeditor/8977IAS%2010.pdf, para 12. "If an entity declares dividends to holders of equity instruments … after the reporting period, the entity shall not recognise those dividends as a liability at the end of the reporting period." (accessed 2026-10-21)
  2. *IAS 32*, para 35, quoted in IFRS Interpretations Committee agenda paper, https://www.ifrs.org/content/dam/ifrs/meetings/2012/january/interpretations-committee/100112ap10e-aip-ias-32-tax-effects-of-distributions-to-holders-of-equity-instruments.pdf. "Distributions to holders of an equity instrument shall be recognised by the entity directly in equity." (accessed 2026-10-21)
  3. *Bangladesh Secretarial Standard on Dividend (BSS-4)*, Institute of Chartered Secretaries of Bangladesh, 2016, https://cdn1.ogrlegal.com/files/icsb/standard/BSS-4.pdf, paras 2.1, 3.1, 1.5. "Dividend should be paid out of the profit of the company for the financial year or out of profit(s) for the previous financial year(s)." "In a year in which the profits are inadequate, the company may declare and pay Dividend out of Free Reserves." "Dividend, once declared, becomes a debt of the company". (accessed 2026-10-21)
- **Verdict:** CONFIRMED. Three points:
  - A dividend is never in P&L (IAS 32.35).
  - A dividend declared after year end is not a year-end liability (IAS 10.12).
  - Once declared, it is a payable until paid (BSS-4 1.5). The cap at distributable profit (`RE ≥ 0` after the dividend) matches "out of profits … or free reserves".

  Add to the spec: BSS-4 also recognises interim dividends, declared by the Board during the year and only out of profits, not reserves. The "declared after FY close" default is a valid simplification; offer interim as an option.
- **Bangladesh note:** The Companies Act 1994's Schedule I (Table A) dividend regulations could not be retrieved (bdlaws.minlaw.gov.bd timed out; the RJSC copy omits the schedules). BSS-4, from a Bangladeshi professional body, is the best available local source. Listed companies also follow BSEC dividend directives, which are out of scope here.

### E. Tax

#### E-01 Tax rule packs as dated data
- **Source(s):**
  1. *IAS 12 Income Taxes*, IFRS Foundation, https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias12.html, para 46. "Current tax liabilities (assets) … shall be measured at the amount expected to be paid to (recovered from) the taxation authorities, using the tax rates (and tax laws) that have been enacted or substantively enacted by the end of the reporting period." (accessed 2026-10-21)
  2. *Income Tax Act 2023*, NBR, s.18(2). "income-tax shall be charged, levied, paid or collected at the prescribed rate for any assessment year under an Act made by Parliament" (accessed 2026-10-21)
  3. KPMG, *Salient features of Finance Bill 2026*, §8 (secondary). A rate table headed "Taxpayers AY 2026-27 to AY 2030-31", i.e. rates fixed in advance by assessment year. (accessed 2026-10-21)
- **Verdict:** NO AUTHORITY.
  - No standard prescribes a software "rule pack" with a status ladder; this is Finioo's own engine design.
  - The sources above support its premises: tax parameters are set by statute per assessment year and change each Finance Act, and accounting must use the law enacted at the reporting date.
  - The status ladder and expiry check are UNVERIFIED engineering choices and need no outside authority.
- **Bangladesh note:** Finioo cannot rely on the consolidated English ITA text alone, because it stops at the Finance Act 2024. Each parameter record needs `primary_source` set to the Finance Act or Ordinance that last amended it. Three examples in this slice changed in 2025–26: the minimum-tax rate, the return date and the vehicle cap.

#### E-02 Generic income tax
- **Source(s):**
  1. *IAS 12*, IFRS Foundation, para 5. "Current tax is the amount of income taxes payable (recoverable) in respect of the taxable profit (tax loss) for a period." (accessed 2026-10-21)
  2. *IAS 12*, para 46 (quoted under E-01).
  3. *IFRS for SMEs Accounting Standard (3rd ed.)*, Section 29, para 29.4, via IFRS Foundation Educational Module 29, https://www.ifrs.org/content/dam/ifrs/supporting-implementation/smes/2026-modules/module-29.pdf. "An entity shall recognise a current tax liability for tax payable on taxable profit for the current and past periods." (accessed 2026-10-21)
- **Verdict:** CONFIRMED.
  - `Tax_FY = rate_FY × max(0, TaxableProfit_FY − LossesUtilised_FY)` is current tax on taxable profit, measured at enacted rates.
  - A loss produces no current tax (no refund) when there is no carry-back. IAS 12.13 would recognise an asset only where a carry-back exists.
- **Bangladesh note:** The BD pack replaces this with E-11 to E-15. For BD, `Tax_FY = max(regular tax, turnover/minimum tax)` (E-12).

#### E-03 Loss carry-forward pool
- **Source(s):**
  1. *Income Tax Act 2023*, NBR, s.70(5). "If the loss of any head of income in an assessment year cannot be fully set off … such unadjusted loss may be carried forward to successive 6 (six) assessment years for setting off." (accessed 2026-10-21)
  2. PwC Tax Summaries – Bangladesh, Corporate – Deductions (last reviewed 31 Jul 2026), https://taxsummaries.pwc.com/bangladesh/corporate/deductions (secondary). "There are no provisions in Bangladesh for carrying back losses to earlier years." (accessed 2026-10-21)
  3. *IAS 12*, para 34. "A deferred tax asset shall be recognised for the carryforward of unused tax losses and unused tax credits to the extent that it is probable that future taxable profit will be available…" (accessed 2026-10-21)
- **Verdict:** CONFIRMED.
  - The pool roll-forward, expiry, no carry-back and "a loss never produces a refund" all match.
  - The generic pack's unlimited, uncapped default is a user setting, which is acceptable because no law applies to it.
  - The FIFO (oldest first) ordering is not stated in the statute. It is the natural reading of a 6-year expiry, but treat it as an engine convention.
- **Bangladesh note:**
  - **Expiry.** BD pack: 6 assessment years.
  - **Business income only.** A business loss can only be set off against business income (s.70(2), table row 2).
  - **Ring-fenced sources.** Losses from exempt, reduced-rate or s.163(2) final-tax sources cannot be carried forward (s.70(3); see E-16).
  - **Special business income.** Losses cannot be set against "special business income" (s.56(2); see E-04).
  - **Start-up sandbox.** The Finance Act 2026 allows sandbox start-ups a 9-year carry-forward. Source: KPMG FB2026 §31, "Business loss can be carried forward up to 9 years, even if shareholdings are changed or new investments are made" (secondary; Bill text, enactment not separately verified).

#### E-04 Taxable profit
- **Source(s):**
  1. *Income Tax Act 2023*, NBR, s.50(1). "The following expenses shall be admissible subject to the limits and conditions prescribed in the Third Schedule, namely:— (a) general depreciation allowance; (b) initial depreciation allowance; (c) accelerated depreciation allowance; (d) amortization allowance…" (accessed 2026-10-21)
  2. *Income Tax Act 2023*, s.56(1)–(2). "all expenditure disallowed under clauses other than clauses (d)-(j), (q), (s) and (t) of section 55 shall be deemed to be special business income." "Any expenditure, set-off or carry forward of losses or allowance under the Third Schedule shall not be allowed against any special business income…" (accessed 2026-10-21)
  3. *Income Tax Act 2023*, s.55(s)–(t). Not deductible: "any depreciation allowance or interest expense claimed on Right of Use assets recognized as per International Financial Reporting Standard"; "impairment loss". (accessed 2026-10-21)
- **Verdict:** CORRECTED. The generic form (PBT + non-deductibles + book depreciation − tax depreciation) is right. The BD pack needs two buckets, because some disallowed items are taxed even in a loss year:
  ```
  RegularBusinessIncome = PBT + book depreciation + book amortisation − Third-Schedule allowances (E-15)
                          + disallowed items under s.55(d)–(j), (q), (s), (t) (e.g. excess entertainment,
                          excess perquisites, impairment, IFRS 16 ROU depreciation/interest — replaced by rent paid)
  SpecialBusinessIncome = disallowed items under all other s.55 clauses (e.g. cash payments above limits, s.55(k)–(p), (r), (u), (v))
  TaxableIncome = max(0, RegularBusinessIncome − b/f losses − b/f unabsorbed depreciation) + SpecialBusinessIncome
  ```
  - SpecialBusinessIncome is taxed at the regular rate.
  - Losses and depreciation cannot absorb it (s.56(2)).
  - Brixx's form (adding back depreciation with no tax allowance) stays wrong, as the catalogue already says.
- **Bangladesh note:**
  - **IFRS 16 add-back.** Under IFRS 16 the BD pack must add back right-of-use depreciation and lease interest and deduct the rent paid (s.55(s) proviso).
  - **Impairment.** Impairment is never deductible.

#### E-05 Monthly tax expense inside a year
- **Source(s):**
  1. *IAS 34 Interim Financial Reporting*, IFRS Foundation, https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias34.html, para 30(c). "income tax expense is recognised in each interim period based on the best estimate of the weighted average annual income tax rate expected for the full financial year." (accessed 2026-10-21)
  2. *IAS 34*, Illustrative Examples, Part B, para B12, https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias34-ie.html. "Interim period income tax expense is accrued using … the estimated average annual effective income tax rate applied to the pre‑tax income of the interim period." (accessed 2026-10-21)
  3. *IAS 34*, B16. An example with Q1 profit and later losses gives tax expense "3,000 (1,000) (1,000) (1,000) 0", so interim tax income in loss quarters. (accessed 2026-10-21)
- **Verdict:** CONFIRMED.
  - Option (a) is the IAS 34 method, and B13 adds that the rate is re-estimated year-to-date.
  - B16 means monthly tax can be negative within a year even though the annual tax is ≥ 0. The engine must allow that.
  - The fallback of spreading by revenue share when the effective rate is undefined (turnover tax with a loss) has no direct authority. It is consistent in spirit with B14, which applies a separate rate to each category of income. Label it as an engine convention.
- **Bangladesh note:** B17 applies when the reporting year differs from the July–June income year: use a separate effective rate for each income year. This matters to E-27, which is not in this slice.

#### E-06 Tax payment timing
- **Source(s):**
  1. *Income Tax Act 2023*, NBR, s.173(1)–(2). "Every person who is required to file a return … shall pay the tax payable on or before the date of filing of the return." The amount is A − B, where A is the return tax or s.163(5) tax "whichever is higher" and B is tax paid at source or advance tax. (accessed 2026-10-21)
  2. *Income Tax Act 2023*, s.155(2). "The minimum tax payable as advance tax shall be payable in 4 (four) equal instalments … 15 September 25% … 15 December 25% … 15 March 25% … 15 June 25%." (accessed 2026-10-21)
  3. *Income Tax Act 2023*, s.154(1). Advance tax is due "if the total income of the assesse for the latest income year exceeds Taka 6 (six) lakh". (accessed 2026-10-21)
  4. A. Wahab & Co., *Finance Act 2026 – Client Alert*, July 2026 (secondary). "The time limit for filing a return shall be the fifteenth day of the ninth month following the end of the income year". Where that day falls before 15 September, 15 September applies. (accessed 2026-10-21)
  5. KPMG, *Salient features of Finance Ordinance 2025*, §33 (secondary). "Other than individuals – 15th day of the 9th month following the end of the income year." (accessed 2026-10-21)
  6. PwC Tax Summaries – Bangladesh, Tax administration (31 Jul 2026), https://taxsummaries.pwc.com/bangladesh/corporate/tax-administration (secondary). Advance tax is due "on or before 15 September, 15 December, 15 March, and 15 June". (accessed 2026-10-21)
- **Verdict:** CORRECTED for the BD pack; the generic pack is unchanged and user-set.
  - **Final payment date.** BD final tax is paid on or before filing, by the 15th day of the 9th month after the income year ends (or 15 September if that is later). For a 30 June year end that is **15 March**.
  - **Text conflict.** The consolidated ITA English text, s.2(23)(b), still says the "seventh month". The Finance Ordinance 2025 superseded it, and that change is carried into FY2026-27 per the Act summaries.
  - **Amount of the final payment.** `max(regular, turnover tax) − TDS/AIT − advance tax paid`.
  - **Advance tax is not optional.** For a company whose last assessed income exceeded ৳6 lakh (৳10 lakh from FY2026-27 under the Finance Act 2026; see E-29), advance tax is statutory: four 25% instalments of last year's tax less tax deducted at source, due 15 Sep, Dec, Mar and Jun **inside** the income year.
  - **Consequence for E-29.** Deferring E-29 to "Later" makes BD cash timing optimistic for any profitable company. Recommend moving E-29 to V1, or at least showing a warning.
- **Bangladesh note:** The Finance Act 2026 also introduced a "National Tax Day" (KPMG FB2026 §32), a separate awareness concept. Do not confuse it with the return deadline.

#### E-07 Tax payable roll-forward
- **Source(s):**
  1. *IAS 12*, IFRS Foundation, para 12. "Current tax for current and prior periods shall, to the extent unpaid, be recognised as a liability. If the amount already paid … exceeds the amount due for those periods, the excess shall be recognised as an asset." (accessed 2026-10-21)
  2. *IFRS for SMEs*, para 29.4 (quoted under E-02), Educational Module 29.
  3. *Income Tax Act 2023*, s.173(2): tax payable = A − B, where B is "tax paid at source or advance tax". (accessed 2026-10-21)
- **Verdict:** CONFIRMED. The roll-forward `open + current tax expense − tax paid − advance tax/TDS credited` matches. When the balance turns negative it must be presented as a current tax **asset**, not a negative liability (IAS 12.12).
- **Bangladesh note:** The FA2026 makes excess TDS/AIT refundable or carry-forwardable on application (KPMG FB2026 §15, secondary). A debit balance is therefore a genuine asset.

#### E-08 Rate changes by year
- **Source(s):**
  1. *Income Tax Act 2023*, s.18(2): tax is charged "at the prescribed rate for any assessment year under an Act made by Parliament". (accessed 2026-10-21)
  2. *Income Tax Act 2023*, s.2(15): "“income year” means the financial year immediately preceding the assessment year". s.2(24): "“assessment year” means the period of 12 (twelve) months commencing on the 1st day of July every year". (accessed 2026-10-21)
  3. *IAS 12*, paras 46–48. Para 48: "in some jurisdictions, announcements of tax rates (and tax laws) by the government have the substantive effect of actual enactment". (accessed 2026-10-21)
- **Verdict:** CORRECTED. The catalogue says "the rate in force for the income year applies". In Bangladesh the rate is set **per assessment year** and applied to the income of the preceding income year:
  ```
  rate(income year July Y – June Y+1) = rate enacted for AY (Y+1)-(Y+2)
  ```
  For example, income year 2025-26 is taxed at AY 2026-27 rates, which come from the Finance Act 2026 table for AY 2026-27 to AY 2030-31. The rate table must be keyed by AY, with a mapping from the income year.
- **Bangladesh note:** Under IAS 12.46–48, a Finance **Bill** announced in June may count as "substantively enacted" for a 30 June reporting date only in limited cases. The safer default is the enacted Act.

#### E-09 Opening tax position
- **Source(s):**
  1. *Income Tax Act 2023*, s.70(5) (6-year carry-forward; quoted under E-03), and s.71(4): "Allowed depreciation allowance may be carried forward until wholly set off." (accessed 2026-10-21)
  2. *IAS 12*, para 12 (quoted under E-07).
- **Verdict:** CONFIRMED. The opening balances must include:
  - tax payable or receivable;
  - the loss pool split by **assessment year of origin**, which s.70(5) expiry needs;
  - the unabsorbed-depreciation pool, with no expiry;
  - the turnover-tax (minimum-tax) credit pool (E-13);
  - the tax written-down value (WDV) per asset class (E-15).
- **Bangladesh note:** Add the opening tax WDV per class to the opening form. E-15 needs it, and the book NBV is not a substitute.

#### E-10 Non-deductible expenses
- **Source(s):**
  1. *Income Tax Act 2023*, s.55. "no deduction on account of allowance from income from business shall be admissible in respect of the following…". The list includes:
     - (h) entertainment above 4% of the first ৳10 lakh and 2% thereafter;
     - (j) promotional expense above 0.5% of turnover;
     - (n) cash payments above ৳50,000;
     - (p) "any expenditure of a capital nature or any personal expenditure";
     - (r) "all such expenses not related to business activities";
     - (t) "impairment loss".
     (accessed 2026-10-21)
  2. *Income Tax Act 2023*, s.54(2). Deductions are tested for "commercial reasonableness". (accessed 2026-10-21)
  3. PwC Tax Summaries – Bangladesh, Deductions (secondary). "Penalties and fines paid for infraction of, or non-compliance with, any law is not deductible as business expenditure"; "Expenditure incurred by a taxpayer that is illegal is deemed to have not been incurred". (accessed 2026-10-21)
- **Verdict:** CONFIRMED. Flagging lines as non-deductible and adding them back in E-04 is right. Penalties and illegal payments (kickbacks) are non-deductible.
- **Bangladesh note:**
  - **Referral commissions are not non-deductible by law.** They become inadmissible only through s.55 conditions: cash payment above the limits, no proof of return submission (PSR, s.55(o)), or the promotional-expense cap (s.55(j)). The template warning is therefore a compliance flag, not a legal rule.
  - **Some add-backs are special business income.** Add-backs under clauses other than (d)–(j), (q), (s) and (t) are "special business income" taxed even in a loss year (s.56; see E-04).
  - **FY2026-27 caps.** The Finance Act 2026 revised several caps: entertainment at a single 4%, the perquisite limit and the free-sample limits (KPMG FB2026 §12, secondary, Bill stage). Hold these as dated parameters.

#### E-11 BD company income-tax rate selection
- **Source(s):**
  1. *Finance Act 2026* (Act No. 96 of 2026), NBR, https://nbr.gov.bd/uploads/acts/Finance_Act_2026.pdf. The text could not be extracted, as explained in the source notes; it is cited for completeness.
  2. PwC Tax Summaries – Bangladesh, Taxes on corporate income (last reviewed 31 Jul 2026), https://taxsummaries.pwc.com/bangladesh/corporate/taxes-on-corporate-income (secondary). Rates for AY 2026/27 to AY 2030/31: "Other companies 27.5% (25% if all transactions are by bank transfer)". (accessed 2026-10-21)
  3. A. Wahab & Co., *Finance Act 2026 – Client Alert* (secondary). "an incentive of 2.5% has been reintroduced for the non-publicly traded company if the payments are done via bank transfers." (accessed 2026-10-21)
  4. KPMG, *Salient features of Finance Bill 2026*, §8 (secondary). Table "AY 2026-27 to AY 2030-31": "Non-listed companies other than below 27.5%". This was the **Bill**, which had no reduced rate. (accessed 2026-10-21)
- **Verdict:** CONFIRMED, SECONDARY-VERIFIED only.
  - The default is 27.5%, and 25% only on a bank-transfer attestation. The rates run from AY 2026-27 to AY 2030-31.
  - The Bill dropped the 25% option. The enacted Act reintroduced it, per A. Wahab and PwC.
  - The exact attestation condition is unclear. The Finance Ordinance 2025 condition was "All income and receipts, and all expenses and investments over Taka 0.5 million for a single transaction and over Taka 3.6 million in a year". The Act's wording ("payments … via bank transfers") is not quoted by any primary source, so keep the attestation text generic.
- **Bangladesh note:**
  - **Listed-company rates conflict between secondaries.** PwC gives 22.5%/20% (IPO ≥ 10%) and 25%/22.5% (IPO < 10%). KPMG's Bill table gives 22.5%/20% and "All other publicly traded companies 27.5% / 25%". Hold both until the Act text is read. They do not affect the hospital or SaaS defaults.
  - **No hospital rate.** There is no hospital-specific corporate rate.
  - **One-person companies.** OPCs had 20% for AY 2025-26 (KPMG FO2025), but they are not listed for AY 2026-27 onward. That is UNVERIFIED; default them to 27.5%.

#### E-12 BD minimum tax on gross receipts
- **Source(s):**
  1. *Income Tax Act 2023*, NBR, s.163(5)(a) (as amended by FA2024). "any company … having gross receipts of not less than Taka 50 (fifty) lakh … shall be liable to pay minimum tax in an assessment year on gross receipts at the rate specified". Then "Any other cases 0.60%", with "0.1% … for an industrial undertaking engaged in manufacturing … first 3 (three) income years". (accessed 2026-10-21)
  2. *Income Tax Act 2023*, s.163(9) and s.173(2). "Where the regular tax computed for any assessment year is higher than the minimum tax under this section, regular tax shall be payable." Tax payable is the return tax "or under the provisions of sub-section (5) of section 163, whichever is higher". (accessed 2026-10-21)
  3. *Income Tax Act 2023*, s.163(10)(d). "“gross receipts” means— (i) all proceeds derived from the sale of goods; (ii) all fees or charges received for providing services or facilities, including commissions and discounts; (iii) all receipts from any source of income." (accessed 2026-10-21)
  4. *Income Tax Act 2023*, s.163(5)(b)(ii). For exempt or reduced-rate receipts, the rate is "reduced in proportion to the exemption of tax or the reduction of rate of tax". (accessed 2026-10-21)
  5. KPMG, *Salient features of Finance Ordinance 2025*, §15 (secondary). Minimum tax: "Any other sector 0.60% [existing] 1% [new]". (accessed 2026-10-21)
  6. A. Wahab & Co., *Finance Act 2026 – Client Alert* (secondary). Turnover tax: "other cases 1%"; "New industrial manufacturing units — first 3 years of commercial production … 0.2% (from 0.1%)". (accessed 2026-10-21)
  7. PwC Tax Summaries – Bangladesh, Significant developments (31 Jul 2026) (secondary). "Turnover tax not applicable on value-added tax (VAT) and Supplementary Duty (SD) and other sources of income." (accessed 2026-10-21)
- **Verdict:** CORRECTED. The catalogue's 1% and 0.2% are right for AY 2026-27 onward, and so is `Tax = max(Regular, MT)`, payable even in a loss year. Four things must be added:
  1. **Threshold.** Turnover tax applies to a company only if its gross receipts are ≥ ৳50 lakh. That is the FA2024 text, and no later change was found (UNVERIFIED for FA2026).
  2. **Base excludes VAT and SD.** `GrossReceipts` is net of VAT and SD. Use E-19/E-20 net revenue, not the invoice gross.
  3. **Exempt receipts.** `MT = Σ_category rate × (1 − exemption share) × receipts_category`. Fully exempt ITES receipts therefore bear 0 turnover tax (s.163(5)(b)).
  4. **Dated rates in the rule pack:**
     - AY 2024-25: 0.6%, manufacturing 0.1%.
     - AY 2025-26: 1%, manufacturing 0.1%.
     - AY 2026-27 onward: 1%, manufacturing 0.2%, start-up sandbox 0%.
     - Sector rates: tobacco 3%, carbonated/sweetened beverages 2.5% from FA2026, mobile operators 1.5%.

  The FA2026 renames "minimum tax" as "**turnover tax**". Rename the engine label to match.
- **Bangladesh note:** Under IFRS this is a presentation question, because the IFRS Interpretations Committee (IFRIC Update, March 2006, quoted in IAS 12 para 2 note E1) said "the term ‘taxable profit’ implies a notion of a net rather than a gross amount".
  - The part of turnover tax above regular tax is therefore arguably not an IAS 12 income tax.
  - Bangladeshi practice presents it as current tax.
  - Finioo should keep it inside "income tax" but document the policy. It is a CA-review item, not a formula change.

#### E-13 BD minimum-tax credit pool
- **Source(s):**
  1. KPMG, *Salient features of Finance Ordinance 2025*, §15 (secondary). "If the excess tax cannot be fully adjusted, the remaining unadjusted amount can be carried forward and offset against the surplus tax liability in a subsequent assessment year where the regular tax exceeds the minimum tax." (accessed 2026-10-21)
  2. KPMG, *Salient features of Finance Bill 2026*, §15 (secondary). "Turnover tax will be compared with tax payable and any excess turnover tax paid over the tax liability may be carried forward and adjusted in future years without any time limit." (accessed 2026-10-21)
  3. PwC Tax Summaries – Bangladesh, Taxes on corporate income (31 Jul 2026) (secondary). "Turnover tax paid in excess of regular tax for a period can be carried forward and offset against regular tax in later periods." (accessed 2026-10-21)
  4. *Income Tax Act 2023*, s.163(7)(a) (FA2024 text). "the minimum tax calculated under sub-section (2) shall not be refundable or adjustable". (accessed 2026-10-21)
- **Verdict:** CONFIRMED, SECONDARY-VERIFIED.
  - `Used_FY = min(pool_open, max(0, Regular_FY − MT_FY))` matches "offset against the surplus … where the regular tax exceeds the minimum tax".
  - Per the FA2026 summaries there is **no time limit**.
  - The credit arises only from s.163(5) turnover tax. Tax on s.163(2) or final-tax sources is not adjustable.
- **Bangladesh note:**
  - **When the credit starts.** It was introduced by the Finance Ordinance 2025 (from AY 2025-26). The FA2024 consolidated text has no carry-forward.
  - **Open question.** Whether excess tax paid for AY 2024-25 or earlier can enter the pool is UNVERIFIED. The default is to start the pool at AY 2025-26.
  - **Asset recognition.** The pool is an unused tax credit, so IAS 12.34 allows a deferred tax asset only if future regular tax is probable. That belongs to E-18 (Later).

#### E-14 BD loss and unabsorbed-depreciation pools
- **Source(s):**
  1. *Income Tax Act 2023*, s.70(5) (6 assessment years; quoted under E-03). (accessed 2026-10-21)
  2. *Income Tax Act 2023*, s.71(1), (3), (4). "Any depreciation allowed … which cannot be fully charged as an expense against the gross profit of any assessment year, it shall be added to the depreciation of the next assessment year." "Before charging the carried forward depreciation allowance the carried forward loss shall be set off." "Allowed depreciation allowance may be carried forward until wholly set off." (accessed 2026-10-21)
  3. PwC Tax Summaries – Bangladesh, Deductions (secondary). "Unabsorbed depreciation may be carried forward perpetually." (accessed 2026-10-21)
- **Verdict:** CONFIRMED.
  - Losses expire after 6 assessment years, while unabsorbed depreciation is a separate pool with no expiry.
  - The order is: current-year allowances in computing income, then brought-forward losses (s.71(3)), then brought-forward unabsorbed depreciation. That matches the catalogue, and the "unverified" ordering can now be cleared.
- **Bangladesh note:**
  - **Pools are ring-fenced.** Neither pool can be set against special business income (s.56(2)), and losses from exempt sources are not carried forward (s.70(3)).
  - **Sandbox exception.** Start-up sandbox entities get 9 years (FA2026; see E-03).

#### E-15 BD tax depreciation (written-down value)
- **Source(s):**
  1. *Income Tax Act 2023*, NBR, Third Schedule Part 1 para 4. "Normal depreciation allowance shall be computed on the written down value of an asset at the rate specified". The rates are:

     | Class | Rate on WDV |
     |---|---|
     | Building | 5% |
     | Factory building | 10% |
     | Furniture and fittings | 10% |
     | Office equipment | 10% |
     | Machinery, plant and equipment | 10% |
     | X-ray and electrotherapeutic apparatus | 20% |
     | Motor vehicles not plying for hire | 10% |
     | Computer hardware | 25% |
     | Unlisted physical assets | 10% |

     (accessed 2026-10-21)
  2. *Income Tax Act 2023*, Third Schedule Part 1 para 5(3)–(4). Initial allowance "in respect of the income year in which any asset is first used". Rates: "Any type of building 10%"; "machinery or plant other than ships or motor vehicles not plying for hire 25%". (accessed 2026-10-21)
  3. *Income Tax Act 2023*, Third Schedule Part 1 para 8(6)(a): WDV "in case the asset is acquired in any income year, the purchase value of the asset after deduction of any allowed initial allowance". Para 7: "Where any asset is sold or transferred … no depreciation allowance under this Part shall be allowed in that income year". (accessed 2026-10-21)
  4. *Income Tax Act 2023*, Third Schedule Part 2 paras 1, 3, 5. "Amortization allowance … shall be computed on the basis of straight line method." Pre-commencement expenditure: "20% (twenty percent)". Software: "20% … developed in Bangladesh; 10% … from outside Bangladesh". (accessed 2026-10-21)
  5. *Income Tax Act 2023*, Third Schedule Part 1 para 3(1) (FA2024 text): the passenger vehicle price is "deemed to be not more than 30 (thirty) lakhs". **Superseded:** A. Wahab & Co., *Finance Act 2026 – Client Alert* (secondary): "The maximum value of a motor vehicle eligible for allowable depreciation has been raised to Tk. 60 lakh (from Tk. 30 lakh)." PwC Deductions (31 Jul 2026) also gives "BDT 6 million". (accessed 2026-10-21)
  6. *Income Tax Act 2023*, s.50(2). If sale proceeds are below WDV, "the equal amount of difference between the written down value and the sale proceeds shall be admissible as deduction." (accessed 2026-10-21)
- **Verdict:** CORRECTED.
  1. **Initial allowance in year one.** In the year a new building or new plant is first used, deduct an initial allowance first (building 10%, plant and machinery 25% of cost). Normal WDV depreciation then runs on `cost − initial allowance`. Vehicles not for hire and previously used plant get no initial allowance.
  2. **No proration.** A full year's allowance applies in the year of first use; nothing applies if the asset is not used in the year (para 2(9)(b)).
  3. **Disposal year.** No allowance in the year of sale. A loss below WDV is deductible (s.50(2)). Treat any excess over WDV as a balancing charge; that last point is UNVERIFIED, because the section found covers losses only.
  4. **Software and pre-commencement costs are straight-line amortisation on cost, not WDV.** Software is 20% if developed in Bangladesh, 10% if imported; pre-commencement is 20%.
  5. **Medical imaging is a separate class.** X-ray and electrotherapeutic apparatus takes 20%, not the 10% machinery rate. That matters for the hospital template.
  6. **Vehicle cap is dated.** ৳30 lakh up to AY 2025-26; ৳60 lakh (৳6 million) from AY 2026-27 under FA2026, which matches the catalogue's figure. Buses and minibuses for staff and students are excluded from the cap.
  7. **Overall limit.** Total allowances cannot exceed the purchase price (para 2(6)).
- **Bangladesh note:**
  - **Accelerated depreciation.** The Third Schedule para 6 option (50/30/20% in years 1–3 for industrial undertakings, instead of normal and initial allowances) exists in the FA2024 text. PwC (31 Jul 2026) describes "60% and 40% for two years" for plant outside Dhaka and Chittagong.
  - **These conflict, but the catalogue does not use accelerated depreciation.** If it is added later, it needs a primary check.

#### E-16 BD ICT/ITES exemption toggle
- **Source(s):**
  1. *Income Tax Act 2023*, NBR, Sixth Schedule Part 1 para 21 (as substituted by FA2024). "Any income derived from the following business of a person being a resident or a non-resident Bangladeshi individual for the period from July 1, 2024 to June 30, 2027". The list includes "(d) software as a service", "(a) AI based solution development" and "(h) software development and customization", among 19 services. (accessed 2026-10-21)
  2. KPMG, *Salient features of Finance Ordinance 2025*, §29 (secondary). "Condition of bank transfer is now limited to income only instead of income, expense and investments." (accessed 2026-10-21)
  3. *Income Tax Act 2023*, s.70(3). "Loss from any source, income of which is exempted from tax or taxed at a reduced rate or subject to minimum tax under sub-section (2) of section 163 may not be set off or carried forward." (accessed 2026-10-21)
  4. *Income Tax Act 2023*, s.163(5)(b)(ii) (quoted under E-12): turnover tax on exempt receipts is reduced in proportion to the exemption. (accessed 2026-10-21)
  5. KPMG, *Salient features of Finance Ordinance 2025*, §13 (secondary). "In case of calculating exempted income, inadmissible expenses would be considered as special business income and tax needs to be paid at regular rate." (accessed 2026-10-21)
- **Verdict:** CORRECTED. The core is right: exempt to 30 June 2027 and off from FY2027-28 unless extended. The KPMG FB2026 summary shows no extension, so that is UNVERIFIED for the enacted Act. Four rules must be added:
  1. **Turnover tax.** Turnover tax on qualifying receipts is reduced in proportion to the exemption, so it is **0 for fully exempt receipts**. This clears the catalogue's "unverified" note.
  2. **Losses are forfeited.** Losses from the exempt activity can be neither set off nor carried forward. The loss pool must not accumulate while the toggle is on.
  3. **Disallowed expenses are still taxed.** Expenses inadmissible under s.55 remain taxable as special business income at the regular rate, even when the activity is exempt.
  4. **Eligibility conditions.** Show the income-by-bank-transfer condition (FO2025) and the activity list as checks the founder must confirm.
- **Bangladesh note:**
  - **Losses during the exemption.** A loss-making SaaS company keeps no carried-forward losses for the period when the exemption ends.
  - **Toggle wording.** Show this prominently next to the toggle.

#### E-17 Hospital tax-holiday toggle
- **Source(s):**
  1. *The Daily Star*, "Private, specialised hospitals in districts to get 10-year tax holiday" (Budget FY2021-22), https://www.thedailystar.net/budget-2021-22/news/private-specialised-hospitals-districts-get-10-year-tax-holiday-2104153 (secondary, press). The measure applies to providers "in districts outside Dhaka, Narayanganj, Gazipur and Chattogram"; general hospitals need "the minimum capacity of 250 beds" and specialised hospitals 200 beds; the term is "a 10-year tax exemption". (accessed 2026-10-21)
  2. *Income Tax Act 2023*, s.344(2)(c). Notifications issued under the repealed 1984 Ordinance "shall, subject to consistency with this Act, remain in force until it is repealed or amended". (accessed 2026-10-21)
  3. KPMG, *Salient features of Finance Ordinance 2025*, §30 (secondary). "Tax holiday benefit for industrial undertakings have been cancelled." (accessed 2026-10-21)
- **Verdict:** NO AUTHORITY.
  - The enabling SRO (FY2021-22) and its current status were not found on nbr.gov.bd. The number "SRO 169/2021" from secondary listings did not match NBR's SRO index.
  - Section 344(2)(c) would keep a 1984-era SRO alive unless repealed. The FO2025 cancellation is stated for *industrial undertakings*, and hospitals are not clearly within that.
  - Mark UNVERIFIED. Keep the toggle Later and off.
  - If built, the conditions to encode are:
    - location outside the four districts;
    - at least 250 beds (general, with the required units) or at least 200 beds (specialised);
    - exemption limited to treatment and diagnostic income (BIDA description);
    - a commercial-operation window, which is UNVERIFIED.
- **Bangladesh note:** If enacted, E-16's rules would apply by analogy: turnover tax reduced proportionally, and losses not carried forward (s.70(3)). Confirm with a CA and the gazette SRO before use.

#### E-18 Deferred tax
- **Source(s):**
  1. *IAS 12*, IFRS Foundation, para 5. "Temporary differences are differences between the carrying amount of an asset or liability in the statement of financial position and its tax base." (accessed 2026-10-21)
  2. *IAS 12*, para 47. "Deferred tax assets and liabilities shall be measured at the tax rates that are expected to apply to the period when the asset is realised or the liability is settled, based on tax rates (and tax laws) that have been enacted or substantively enacted…" (accessed 2026-10-21)
  3. *IAS 12*, paras 15 and 34. A DTL is recognised "for all taxable temporary differences" (with exceptions). A DTA for losses and credits is recognised only "to the extent that it is probable that future taxable profit will be available". (accessed 2026-10-21)
  4. *IFRS for SMEs*, paras 29.21 and 29.27, Educational Module 29. These match IAS 12. (accessed 2026-10-21)
- **Verdict:** CONFIRMED.
  - `(carrying amount − tax base) × rate` per temporary difference matches.
  - Use the rate expected when the difference reverses (IAS 12.47), not today's rate. For BD that is the AY-keyed table (E-08).
  - Recognise a DTA for losses and turnover-tax credits only if probable.
- **Bangladesh note:** The main BD temporary difference is book NBV against tax WDV (E-15), with tax losses and the turnover-tax credit (E-13) as DTA candidates. The "deferred tax not modelled" label in the packs is appropriate while this is deferred to Later.

#### E-19 VAT or sales tax charged on top of the price
- **Source(s):**
  1. *IFRS 15 Revenue from Contracts with Customers*, IFRS Foundation via [IFRS-EU], para 47. "The transaction price is the amount of consideration to which an entity expects to be entitled in exchange for transferring promised goods or services to a customer, excluding amounts collected on behalf of third parties (for example, some sales taxes)." (accessed 2026-10-21)
  2. *VAT & SD Act 2012* [VAT-Act-EN], s.15(3). "Unless otherwise provided in this Act, the rate of VAT, in relation to taxable import or taxable supply‚ shall be 15 (fifteen) percent." (accessed 2026-10-21) (secondary translation; the 15% rate is confirmed for 2026 by [PwC-OT]: "The standard VAT rate in Bangladesh is 15% for the majority of goods and services." and by [RRH-2026]: "The standard VAT rate under VAT & SD Act 2012 is 15%.")
  3. *VAT & SD Act 2012* [VAT-Act-EN], s.32(1). "the value of a taxable supply shall be the consideration for such supply, reduced by an amount equal to the tax fraction of that consideration." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. `Tax = Net × rate`, invoice = `Net + Tax`, revenue = `Net`, and the tax is a liability, as IFRS 15.47 requires.
- **Bangladesh note:** The Act values a supply by taking the tax fraction out of the consideration, so in law every Bangladeshi consideration is VAT-inclusive ([RRH-2026]: "Supplies are thus deemed to be VAT inclusive."). Pricing "on top" (net + 15%) gives exactly the same tax as E-20. The difference is only in how the user enters prices. The rate parameter must allow reduced, specified and zero rates per line (E-23), not only 15%.

#### E-20 VAT included in the price
- **Source(s):**
  1. *VAT & SD Act 2012* [VAT-Act-EN], s.2(29). "'tax fraction' means the amount of money arrived at in accordance with the following formula: R / (100 + R), where R is the VAT rate specified in section 15(3)" (accessed 2026-10-21) (secondary translation; formula reproduced from the PDF's display layout)
  2. *VAT & SD Act 2012* [VAT-Act-EN], s.32(1) (quoted under E-19).
  3. [RRH-2026], "VAT mechanism": "Consideration for the supply reduced by the tax fraction. Tax fraction: R / 100+R. Supplies are thus deemed to be VAT inclusive." (secondary)
- **Verdict:** CONFIRMED. With r = R/100, the statutory tax `Gross × R/(100+R)` equals `Gross − Gross/(1+r)`, so `Net = Gross / (1 + r)` and `Tax = Gross − Net` are algebraically identical to the Act's tax fraction. The VAT & SD Rules use "tax fraction" the same way for adjustments, for example r.38 and r.41 in [VAT-Rules-EN].
- **Bangladesh note:** For BD packs, "VAT included" is the statutory default for every stream, not only consumer prices. Rounding: compute the tax per invoice line before aggregating (A-27).

#### E-21 Output VAT, input VAT and settlement
- **Source(s):**
  1. *VAT & SD Act 2012* [VAT-Act-EN], s.45(1). Net tax for a tax period is assessed "by adding together all of the output taxes and supplementary duty payable… by subtracting all of the input tax credits… adding… increasing adjustments… subtracting… decreasing adjustments" (accessed 2026-10-21) (secondary translation)
  2. [NBR-VAT-Instr-2026], item 2 (s.2(30) substituted), our translation: "'tax period' means (a) for VAT and supplementary duty, one month of the Gregorian calendar; or (b) for turnover tax, a four-month period ending on 30 April, 31 August or 31 December." (accessed 2026-10-21)
  3. [NBR-VAT-Instr-2026] item 13 and [FB-2026] cl.11 (s.64 substituted), our translation: "every registered or enlisted… person shall file the return… within 15 (fifteen) days after the end of every three tax periods" (s.64(1)); "20 days" for government bodies, banks, insurers and nil returns (proviso). (accessed 2026-10-21)
  4. Same, s.64(3), our translation: "even though the return is filed after every three tax periods, one-third of the total tax payable for the previous three tax periods shall be deposited by treasury challan within 15 days after the end of the tax period, and in the third tax period the actual payable tax shall be computed…" (accessed 2026-10-21)
  5. *VAT & SD Act 2012* [VAT-Act-EN], s.68(1)(b) and (4). The excess "shall be carried forward and may be deducted over the following 6 (six) tax periods"; after that, if the amount "does not exceed taka fifty thousand (50,000), it shall continue to be carried forward… [otherwise]… refunded within a period of 3 (three) months." (accessed 2026-10-21) (secondary translation)
  6. [VAT-Rules-EN], r.52(6): "a registered person may make decreasing adjustment in the return for the tax he has paid in excess Within the next 6 (six) tax periods of making the payment." (accessed 2026-10-21)
  7. [RRH-2026], "Carry forward and refund": "Negative net tax payable (refund) for a tax period can be carried forward for six tax periods. If… greater than Taka 50,000, it can be claimed as cash refund within three months" (secondary). [PwC-OT] also says "required to file a quarterly VAT return in Form Mushak 9.1 within the 15 days following the quarter-end." (secondary)
- **Verdict:** CORRECTED. The output, input and settlement identity and invoice-date recognition are correct (s.45). The BD default of "monthly returns, positive balance paid at period end + lag" no longer matches the law from 1 July 2026. Corrected BD settlement rule:
  - **Recognition:** the VAT tax period stays one month. `NetVAT(m) = Σ Output(m) + SD(m) − Σ creditable Input(m) + increasing adj(m) − decreasing adj(m)`.
  - **Return:** one return (Mushak 9.1) per three tax periods, due 15 days after the third month (20 days for government bodies, banks, insurers and nil returns). Monthly filing is optional.
  - **Cash:** in each of the first two months of a quarter, pay `⅓ × Σ NetVAT(previous 3 months)` within 15 days after month end. In the third month, pay the true-up `Σ NetVAT(current quarter) − instalments already paid` by the return date. The true-up is our reading of s.64(3), "in the third tax period the actual payable tax shall be computed"; confirm it with a CA. In the first quarter after registration there is no prior quarter, so treat the instalment as 0 and pay the full amount with the return (unverified).
  - **Negative net:** carry it forward and use the oldest first against the next 6 monthly tax periods. After 6 periods, an unused balance of ৳50,000 or less keeps carrying forward until nil. A larger balance becomes refundable on application (cash within 3 months). Construction and property-development businesses carry forward indefinitely (s.68(1)(a)).
  - **Input credit window:** a claim must be made within 6 tax periods of purchase ([RRH-2026]: "within the next six months from the end of month of purchase"). A credit older than that is lost and becomes cost.
  - The generic pack (E-30) keeps the simple "period + lag, refund or carry" option.
- **Bangladesh note:** The return is still Mushak 9.1 and the invoice Mushak 6.3 ([VAT-Rules-EN] r.47(1), r.40). The quarterly return and the ⅓ instalments come from Finance Act 2026, which is effective from FY2026-27; earlier model years use monthly returns due within 15 days. Store this as a dated rule-pack parameter (E-01).

#### E-22 Non-creditable input VAT
- **Source(s):**
  1. *IAS 16 Property, Plant and Equipment* [IFRS-EU], para 16(a). The cost comprises "its purchase price, including import duties and non-refundable purchase taxes, after deducting trade discounts and rebates" (accessed 2026-10-21)
  2. *IAS 2 Inventories* [IFRS-EU], para 11. Costs of purchase comprise "the purchase price, import duties and other taxes (other than those subsequently recoverable by the entity from the taxing authorities)" (accessed 2026-10-21)
  3. *VAT & SD Act 2012* [VAT-Act-EN], s.47(3). Partial credit "shall be calculated according to the following formula: I x T/A", where T is the value of taxable supplies and A the value of all supplies in the tax period (accessed 2026-10-21) (secondary translation)
  4. [ICAB-VAT], §30.7. Credit is not allowed for "(i) input tax paid on inputs used in manufacturing of exempted goods or rendering of exempted services… (l) VAT paid at a specified rate or at a rate less than 15% (except in case of export)" (secondary)
  5. [RRH-2026], "Input VAT and credit": "Input VAT credit is only obtainable against standard rated and zero-rated VAT supplies." It also lists the conditions: bank payment for supplies over ৳100,000, a Mushak 6.3 invoice, and "no input credit can be claimed against supplies subject to supplementary duty" (secondary)
- **Verdict:** CORRECTED. The principle is confirmed: input VAT that is not recoverable goes into the expense, or into the asset's cost for capex (IAS 16.16(a), IAS 2.11). The trigger list is incomplete, and mixed use needs apportionment. Corrected rule:
  - **Non-creditable** when the related output is exempt, reduced-rate or specified-amount (unless the business opts into 15%), or the business is unregistered or on turnover tax. Also non-creditable for: inputs bearing supplementary duty; passenger vehicles, entertainment and club memberships (s.46(3)); supplies over ৳1 lakh not paid through a bank; no Mushak 6.3 or goods declaration; and claims older than 6 tax periods.
  - **Shared inputs** used for both creditable and non-creditable outputs, for example a hospital's exempt clinical services alongside a 15% café: `Creditable = I × T / A`, where T = standard-rated + zero-rated supplies and A = all supplies in the period. The remainder is cost.
- **Bangladesh note:** For a hospital whose clinical services are exempt (E-25), nearly all input VAT is cost. Only inputs used for taxable lines are creditable, and lines charged at a reduced rate (for example, medicine trading at 2.4%) do not qualify. The s.47 wording above is the 2012 translation; [ICAB-VAT] and [RRH-2026] confirm that the apportionment still applies.

#### E-23 VAT status per line
- **Source(s):**
  1. *VAT & SD Act 2012* [VAT-Act-EN], s.15(3) (standard rate 15%, quoted under E-19).
  2. [PwC-OT]: "Goods and services notified under the First Schedule of the VAT Act are exempted from the payment of VAT." (secondary)
  3. [RRH-2026], "Structure of VAT & SD": "Goods and services supplied outside the geographical territory and services provided to recipients outside of Bangladesh are generally zero-rated VAT." and "Fixed amount or specified rates are prescribed in the VAT legislation." (secondary)
- **Verdict:** CONFIRMED. The statuses `standard (15%)`, `reduced/specified rate`, `zero-rated`, `exempt` and `out of scope`, each with a credit flag, match the Act's structure. Exempt supplies are in the First Schedule (s.26), zero rating applies to exports and deemed exports, and reduced, specified and fixed rates are in the Third Schedule. Add one sub-type: **specified amount per unit** (a fixed taka amount, not a %). It is the Act's own category and has no credit.
- **Bangladesh note:** Standard rate 15% (PRIMARY via s.15(3); SECONDARY-VERIFIED for 2026 by PwC and RRH). Typical reduced rates are trade VAT 7.5%, medicine trading 2.4% and petroleum trading 2% ([RRH-2026]). They are dated parameters, not constants.

#### E-24 BD turnover-tax regime for small businesses
- **Source(s):**
  1. [NBR-VAT-Instr-2026] item 12 and [FB-2026] cl.10 (s.63(1) substituted), our translation: "The Government may, by notification in the official Gazette… fix a sector-specific specified amount of turnover tax according to the nature of economic activity, area-based, which shall not exceed 2 (two) lakh taka, and the enlisted or enlistable person shall pay…" (accessed 2026-10-21)
  2. [NBR-VAT-Instr-2026] item 3, our translation: "Clause (48) of section 2 has been omitted." The stated reason is to bring small and retail traders into the tax net. In the 2012 Act, s.2(48) defined the "enlistment threshold" ([VAT-Act-EN] s.2(48)). (accessed 2026-10-21)
  3. [NBR-VAT-Instr-2026] item 6 (s.10 substituted), our translation: a person whose turnover after 12 months "does not exceed the registration threshold" shall apply "within 30 days… for enlistment as a turnover taxpayer" on the eVAT system. (accessed 2026-10-21)
  4. [RRH-2026], "Standard rate": "Businesses under Turnover Tax will be subject to tax at prescribe amount based on economic activity (up to Taka 2 million) annually." and, under Registration: "it's annual turnover exceeds Taka 5 million… Businesses falling outside the above scope needs to enlist for turnover tax if annual turnover exceeds Taka3 million." (secondary)
  5. [PwC-OT] (reviewed 31 Jul 2026): "turnover ranging from BDT 3 million to BDT 5 million… liable to pay turnover tax at 4% on their turnover." (secondary; does not yet reflect Finance Act 2026)
- **Verdict:** CORRECTED. `TurnoverTax = 4% × turnover` (between ৳30 lakh and ৳50 lakh) was the law up to 30 June 2026. From FY2026-27:
  - **Amount:** `TurnoverTax_FY = notified fixed amount for the business's sector and area`, capped by statute at ৳2,00,000 a year. There is no percentage and no input credit. The amount comes from a gazette notification that I have not found yet, so the engine should take it as a dated user input with the cap enforced.
  - **Tax periods:** four months, ending 30 April, 31 August and 31 December.
  - **Registration:** compulsory above ৳50 lakh annual turnover, which is unchanged (PwC and RRH). E-21 then applies.
  - The detector that warns when forecast turnover crosses ৳50 lakh is still correct.
- **Bangladesh note:** Two points are unresolved. (1) **The lower bound.** The statutory enlistment threshold (s.2(48)) has been deleted, and new s.10 requires enlistment for anyone below the registration threshold. RRH still says enlistment applies above ৳30 lakh, perhaps from a rule. Treat any floor as UNVERIFIED. (2) **The cap.** RRH says "Taka 2 million", but the bill text and NBR's instruction say "২ (দুই) লক্ষ টাকা" (৳0.2 million). Use the primary figure, ৳2 lakh. Status: SECONDARY-VERIFIED until the gazetted Act and the notification are read.

#### E-25 Hospital and diagnostic VAT exemption
- **Source(s):**
  1. [NBR-VATE], Table 1.2 "Services Exempted from VAT", item 2 "Social welfare-oriented services", legal reference "Section 26 and Second Part of the First Schedule of the VAT and SD Act, 2012": "(a) Medical and health care services provided by the government… (b) Medical and health care services provided by private bodies" (accessed 2026-10-21) (primary: NBR's own publication)
  2. [FB-2026] cl.20(2). The only FY2026-27 change to the First Schedule's Second Part (exempt services) adds a new clause on "content creators and freelancers". Health services are untouched. (accessed 2026-10-21)
  3. [RRH-2026], "Charge of VAT": "VAT & SD Act 2012 provides VAT exemption on certain goods and services in the First Schedule of the Act." (secondary)
- **Verdict:** CONFIRMED. Medical and health-care services supplied by private bodies are exempt under s.26 and Part 2 of the First Schedule, and input VAT on them is cost (E-22). FD-10's recommended default ("exempt, input VAT as cost") is supported by NBR, so the UNVERIFIED badge can become SECONDARY-VERIFIED. Two items remain before PRIMARY-VERIFIED:
  - Read the Schedule entry's exact wording on bdlaws or in the gazette. The NBR report summarises it rather than quoting it.
  - Confirm that "diagnostic" services fall within "medical and health care services". Diagnostic is not named separately in the NBR table.
- **Bangladesh note:** Other hospital lines keep their own status: pharmacy (medicine trading at 2.4%, a reduced rate with no credit, per [RRH-2026]), cafeteria and restaurant, car parking and rented space. Keep them as separate lines (E-23). Because clinical services are exempt, the hospital cannot reclaim VAT on its construction and equipment, so capex VAT goes into the asset's cost (IAS 16.16(a)).

#### E-26 Import-stage taxes and their creditability
- **Source(s):**
  1. [VAT-Rules-EN], r.19(1). "The registered person who has paid advance tax at import stage can make decreasing adjustment of the total Advance Tax paid, in the return of the tax period mentioned in sub-section (3) of section 31." (accessed 2026-10-21)
  2. [VAT-Rules-EN], r.19(3)(a)–(b). A refund is available to a person who is "the ultimate consumer of the imported goods", on application "within 120 (one hundred and twenty) days from the date on which advance tax has been paid" (accessed 2026-10-21)
  3. [RRH-2026], "Advance tax": "Importers are required to pay Advance Tax at 7.5% on taxable imports. Advance Tax (AT) for import of raw materials to be consumed in the production/manufacture of goods is 2%" (secondary). [PwC-OT]: "VAT and AT payable at import stage are available as ITC or decreasing adjustment" (secondary)
  4. [ITA-EN], s.120. "The Commissioner of Customs… shall collect tax at source at such rate, not exceeding 20% (twenty percent) on the value of imported goods, as may be prescribed." (accessed 2026-10-21). [PwC-WHT]: "0% to 20% (based on the HSN code of the product)" (secondary)
  5. [ITA-EN], s.163(2)(b) and (3)(b) (law before 1 July 2026). Tax collected under "120-129" was minimum tax, except "tax collected under section 120 on goods imported by any industrial undertaking… for its own use as raw materials" (accessed 2026-10-21)
  6. [FB-2026] cl.89 (s.163 substituted by Finance Act 2026), our translation: "tax deducted, collected or paid… in excess of the tax assessed shall be refundable"; the taxpayer may "apply for refund… or carry forward" it against later years. Only s.138/139 collections (vehicles, inland ships) and non-filers' deductions are final (s.163(3)–(4)). (accessed 2026-10-21). [RRH-2026]: "Where withholding tax or advance income tax exceeds taxpayers' computed tax liability, such excess tax shall be refundable." (secondary)
  7. IAS 16.16(a) [IFRS-EU] (quoted under E-22): import duties and non-refundable taxes are part of an asset's cost.
- **Verdict:** CORRECTED. The structure (a per-component creditability toggle) is right, but the defaults and rates need updating:
  - **Import VAT (15%):** creditable only if the importer makes standard-rated or zero-rated supplies (E-22); otherwise it is cost.
  - **AT:** 7.5%, or 2% for manufacturers' raw materials. It is a VAT prepayment adjustable in the registered importer's VAT return (r.19), not an income tax. It is cost for an unregistered or exempt business unless that business is the ultimate consumer and claims a refund within 120 days.
  - **AIT:** the rate is **per HS code (0–20%)**, not a flat 5%. From income year 2026-27 (Finance Act 2026) it is a creditable prepaid income tax, recorded as an asset, set against the year's tax, and refundable or carried forward if in excess. For income years before 1 July 2026, it was a final minimum tax unless the importer was an industrial undertaking importing its own raw materials.
  - **CD, RD and SD at import:** cost, capitalised into the asset or inventory (IAS 16.16(a), IAS 2.11). [RRH-2026]: "SD paid on purchase of goods and services cannot be taken as credit/adjustment" except for exporters.
- **Bangladesh note:** For a hospital (exempt), the default is import VAT = cost and AT = cost (not adjustable, because there is no taxable output). AIT is creditable from FY2026-27. All are dated rule-pack parameters. The landed-cost stack in D-17 should take AIT and AT rates per line.

#### E-27 Tax year alignment
- **Source(s):**
  1. [ITA-EN], s.2(15). "'income year' means the financial year immediately preceding the assessment year and includes— (a) the period beginning with the date of setting up of a business and ending with the thirtieth day of June following" (accessed 2026-10-21)
  2. [ITA-EN], s.2(24). "'assessment year' means the period of 12 (twelve) months commencing on the 1st day of July every year" (accessed 2026-10-21)
  3. [RRH-2026], "Income year (IY)": "For banks and other finance companies, income year is the period between 1 January to 31 December. For other companies, income year is 1 July to 30 June with the exception of subsidiaries of foreign companies which can maintain their parent's accounting year" (secondary)
- **Verdict:** CONFIRMED. The income year is July–June for ordinary companies. Monthly results are regrouped into income years for E-02 to E-15, and a business's first income year runs from set-up to the next 30 June, which may be a short year.
- **Bangladesh note:** Exceptions to support as a per-entity parameter: banks, insurers and finance companies use January–December, and subsidiaries of foreign companies may use the parent's year with NBR approval. VAT uses separate monthly tax periods (E-21).

#### E-28 Withholding and VAT deducted at source
- **Source(s):**
  1. [VAT-Rules-EN], r.39(1) (as amended by SRO 158-Law/2025). The supplier makes a "decreasing adjustment… of an amount equivalent to the deducted VAT in the return of the relevant tax period or within the following six (6) tax periods." (accessed 2026-10-21)
  2. [RRH-2026], "Withholding VAT": "Businesses must claim decreasing adjustment on the withheld VAT by customers within the next six months following the end of the month of receiving payment upon receipt of withholding VAT certificate (i.e. Mushak- 6.6)." (secondary)
  3. [ITA-EN], s.150(1)–(2). Tax deducted at source "shall be treated as a payment of tax on income of the person from whom tax has been deducted… credit shall be given… in the income year in which the tax is deducted or collected." (accessed 2026-10-21)
  4. [FB-2026] cl.89, new ITA s.163(1)–(2) (quoted under E-26): excess TDS is refundable or carried forward from FY2026-27.
- **Verdict:** CONFIRMED.
  - **VDS:** `Cash received = Invoice − w% × VAT` (in Bangladesh, VDS withholds VAT, up to the whole VAT amount, not a % of the gross invoice). The supplier books a decreasing adjustment (an asset against output VAT) when it receives Mushak 6.6, within 6 tax periods.
  - **TDS:** `Cash received = Invoice − t% × payment`, with a creditable income-tax asset used in the same income year (s.150). From FY2026-27 any excess is refundable or carried forward.
- **Bangladesh note:** Withholding entities include government bodies, NGOs, banks and insurers, secondary or higher educational institutions, all limited companies, and businesses with turnover over ৳10 crore ([RRH-2026]). Supplies exempted by the First Schedule (E-25) are reported to be outside VDS (VDS Rules 2025 r.5, secondary source only). Status: Later, as catalogued.

#### E-29 Advance income-tax instalments
- **Source(s):**
  1. [ITA-EN], s.154(1). Advance tax applies "if the total income of the assesse for the latest income year exceeds Taka 6 (six) lakh" (accessed 2026-10-21). [FB-2026] cl.86, our translation: in s.154(1), "'৬ (ছয়) লক্ষ' shall be replaced by '১০ (দশ) লক্ষ'" (Tk 10 lakh from FY2026-27). [RRH-2026]: "If last assessed income exceeds Taka 1 million" (secondary).
  2. [ITA-EN], s.155(1)–(2). The advance tax "shall be equal to A-B, where— A = tax payable on the total income of the assessee in the last income year computed at the rate applicable in that financial year; B = amount of tax deducted or collected at source". It is "payable in 4 (four) equal instalments": 15 September, 15 December, 15 March and 15 June, each 25%. (accessed 2026-10-21)
  3. [ITA-EN], s.156. A new assessee whose income "is likely to exceed Taka six (6) lakh" must submit an estimate and pay on the s.155 dates. (accessed 2026-10-21)
  4. [ITA-EN], s.158. Advance tax "shall be treated as a payment of tax in respect of the income of the period and… deducted from tax determined as payable" (accessed 2026-10-21)
- **Verdict:** CONFIRMED, with the precise formula: if `TotalIncome_lastIY > ৳10 lakh` (৳6 lakh before FY2026-27), then `Instalment_q = 25% × (Tax_on_lastIY_income_at_current_rates − TDS/AIT credited)` on 15 Sep, 15 Dec, 15 Mar and 15 Jun. A missed instalment rolls into the next one (s.155(4)). The taxpayer may pay on a lower or higher estimate (s.155(5), with "or higher" added by FA 2026). The instalments are credited against the year's final tax (s.158), so the balance is paid or refunded on assessment.
- **Bangladesh note:** A start-up with no last assessed income uses the s.156 new-assessee estimate route, so instalments start only when estimated income exceeds ৳6 lakh. Status: Later, as catalogued.

#### E-30 Generic sales-tax pass-through for global founders
- **Source(s):**
  1. *IFRS 15* [IFRS-EU], para 47 (quoted under E-19): sales taxes collected on behalf of third parties are excluded from the transaction price.
- **Verdict:** CONFIRMED. The accounting treatment (net revenue, tax as a liability, E-19/E-21 mechanics) follows IFRS 15.47. No statute applies because the rate, return period and lag are user-set, which fits the catalogue's "generic: set by you" label. No minimum tax applies.
- **Bangladesh note:** Not applicable. BD models use E-19 to E-26.

### F. Working capital and cash timing

#### F-01 One payment-terms engine
- **Source(s):** None authoritative. It is a modelling convention, not a standard.
- **Verdict:** NO AUTHORITY. The convolution `Cash(t) = Σ_k Amount(t − k) × w_k` with `Σ w_k + unpaid% = 1` is pure arithmetic. Nothing outside it needs to authorise it. Prove it with the engine's property tests: the weights sum to 1 and cash is conserved. UNVERIFIED in the brief's sense. The best secondary source is the Brixx payment-delay documentation already cited in the teardown (Brx §6.8).

#### F-02 Converting "days" into monthly weights
- **Source(s):** None authoritative. The only oracle is Business Plan Pro's worked example (LP §6.8 C6; D = 44 days reproduces $1,333, $3,833 and $7,667). It is a vendor document, so secondary.
- **Verdict:** NO AUTHORITY, UNVERIFIED. The linear split on a 30-day month is a vendor convention. Keep the BPP example as the regression oracle. Label "30-day month approximation" in the formula explainer.

#### F-03 Cash and credit sales split
- **Source(s):** None needed (arithmetic).
- **Verdict:** NO AUTHORITY (engine arithmetic). `CashSales = Sales × (1 − credit%)` is an identity, not a rule that needs authority.

#### F-04 Receivables roll-forward
- **Source(s):**
  1. *IFRS 9 Financial Instruments*, para 5.1.3, IFRS Foundation text as republished in AASB 9 (Dec 2014), https://www.aasb.gov.au/admin/file/content105/c9/AASB9_12-14.pdf. "at initial recognition, an entity shall measure trade receivables at their transaction price (as defined in [IFRS] 15) if the trade receivables do not contain a significant financing component" (accessed 2026-10-21)
  2. Same, para 5.4.4. "An entity shall directly reduce the gross carrying amount of a financial asset when the entity has no reasonable expectations of recovering a financial asset in its entirety or a portion thereof. A write-off constitutes a derecognition event" (accessed 2026-10-21)
- **Verdict:** CONFIRMED. `AR_close = AR_open + Invoices − Collections − Write-offs` matches recognition at the invoiced amount and direct reduction on write-off. The receivable is the full invoice, including VAT collected for the government. Revenue excludes that VAT, but the receivable does not.

#### F-05 Bad debts (expected credit loss)
- **Source(s):**
  1. *IFRS 9*, para 5.5.15, IFRS text as republished in AASB 9, https://www.aasb.gov.au/admin/file/content105/c9/AASB9_12-14.pdf. "an entity shall always measure the loss allowance at an amount equal to lifetime expected credit losses for: (a) trade receivables or contract assets that result from transactions that are within the scope of [IFRS] 15" (accessed 2026-10-21)
  2. Same, para B5.5.35. "A provision matrix might, for example, specify fixed provision rates depending on the number of days that a trade receivable is past due (for example, 1 per cent if not past due, 2 per cent if less than 30 days past due" (accessed 2026-10-21)
  3. IASB Agenda Paper 27C, May 2024, *PIR IFRS 9 Impairment: feedback analysis, other matters*, para 8, https://www.ifrs.org/content/dam/ifrs/meetings/2024/may/iasb/ap27c-feedback-analysis-other-matters.pdf. "Applying the simplified approach as set out in paragraph 5.5.15 of IFRS 9, an entity: (a) is required to recognise lifetime ECL for trade receivables or contract assets without a significant financing component" (accessed 2026-10-21)
- **Verdict:** CONFIRMED. Recognising `loss% × credit invoices` when invoicing is a single-bucket provision matrix: lifetime ECL from day one, which B5.5.35 allows as a practical expedient. Using the allowance on write-off agrees with 5.4.4. Two conditions apply:
  1. The expense is really the movement in the allowance. If the founder changes `loss%` later, the engine must remeasure the allowance on the outstanding balance and not only on new invoices.
  2. An ageing matrix (rates by days past due) is the fuller form, which fits the payer classes in F-08.
- **Bangladesh note:** an entity reporting under IFRS for SMEs (Section 11) uses an incurred-loss model, not ECL. This was not verified in this pass because the SME text is behind the ifrs.org login. Show the loss rate as a forecast assumption either way.

#### F-06 Payables
- **Source(s):**
  1. *IAS 37 Provisions, Contingent Liabilities and Contingent Assets*, para 11(a), IFRS text as republished in AASB 137 (Aug 2015), https://legislation.gov.au/F2015L01607/asmade/2015-10-01/text/original/epub/OEBPS/document_1/document_1.html. "(a) trade payables are liabilities to pay for goods or services that have been received or supplied and have been invoiced or formally agreed with the supplier" (accessed 2026-10-21)
- **Verdict:** CONFIRMED. The standard limits trade payables to amounts owed to suppliers. Amounts due to employees are accruals under para 11(b) (F-07). That supports keeping payroll, tax and interest out of the AP base. The F-01 timing engine is an engine rule.

#### F-07 Accrued payroll and other accruals
- **Source(s):**
  1. *IAS 37*, para 11(b), IFRS text as republished in AASB 137, URL as F-06. "(b) accruals are liabilities to pay for goods or services that have been received or supplied but have not been paid, invoiced or formally agreed with the supplier, including amounts due to employees (for example, amounts relating to accrued vacation pay)." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. `Accrued_close = open + expense recognised − paid` follows from that definition. IAS 37.11 also notes that "the uncertainty is generally much less than for provisions", which justifies treating accruals as near-certain amounts.

#### F-08 Collection terms by payer or customer class
- **Source(s):** None authoritative found for Bangladeshi payer days (self-pay, corporate, insurer, government).
- **Verdict:** NO AUTHORITY, UNVERIFIED. Grouping receivables by payer is consistent with IFRS 9 B5.5.35 ("the entity would use appropriate groupings if its historical credit loss experience shows significantly different loss patterns for different customer segments"), but no source gives the day counts. Keep the Seg §9.3 defaults labelled UNVERIFIED until bank or hospital interviews confirm them.

#### F-09 Working-capital day ratios
- **Source(s):**
  1. *Financial Ratio List* (CFA Program), CFA Institute, https://www.cfainstitute.org/-/media/documents/support/programs/cfa/cfa_program_level_ii_financial_ratio_list.pdf, ratios 5–11. "5 Receivables turnover ratio = Total revenue ÷ Average receivables 6 Days of sales outstanding (DSO) = Number of days in period ÷ Receivables turnover ratio … 9 Payables turnover ratio = Purchases ÷ Average trade payables" (accessed 2026-10-21)
  2. Same list, ratios 7, 8 and 11. "Inventory turnover ratio = Cost of goods sold ÷ Average inventory … Cash conversion cycle (net operating cycle) = DOH + DSO – Number of days of payables" (accessed 2026-10-21)
- **Verdict:** CORRECTED. Average balances, DIO and the cash conversion cycle match the source. The DSO and DPO denominators differ:
  - **DSO:** CFA uses `days × average AR / total revenue`, not credit sales.
  - **DPO:** CFA uses `days × average trade payables / purchases`.
  - **Correction:** make total revenue and total purchases the default denominators. Offer "credit sales only" as a labelled variant. The CFA list itself says "certain ratios may be defined differently". The credit-sales version is a recognised refinement, but it is not the reference definition.
  - **VAT mismatch:** AR includes output VAT (F-04) but revenue does not. A 15% VAT business therefore shows a DSO about 15% too high unless AR is taken net of VAT, or revenue is grossed up, before the ratio is computed. Specify one or the other.
- **Bangladesh note:** VAT is 15% standard, so the VAT mismatch above is material for taxable lines.

#### F-10 Inventory roll-forward
- **Source(s):**
  1. *IAS 2 Inventories*, para 9, IFRS text as republished in AASB 102 (compiled 2021), https://legislation.gov.au/F2015L01624/2021-12-31/2021-12-31/text/original/epub/OEBPS/document_1/document_1.html. "Inventories shall be measured at the lower of cost and net realisable value." (accessed 2026-10-21)
  2. Same, para 25. "shall be assigned by using the first-in, first-out (FIFO) or weighted average cost formula." (accessed 2026-10-21)
  3. Same, para 34. "When inventories are sold, the carrying amount of those inventories shall be recognised as an expense in the period in which the related revenue is recognised." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. `Inv_close = Inv_open + Purchases − COGS − Write-offs`, with opening stock used first, is FIFO under para 25. COGS is the carrying amount expensed on sale under para 34.

#### F-11 Inventory reorder by months of cover
- **Source(s):** None authoritative. Reorder policy is an operating decision, and IAS 2 says nothing about it. The oracle is LivePlan's documented example (3 months, $1,500 minimum, $1,000 a month gives $3,500), a vendor document and so secondary.
- **Verdict:** NO AUTHORITY, UNVERIFIED (engine rule tested against the LivePlan example).

#### F-12 Inventory min/max reorder
- **Source(s):** None authoritative. Brixx's "Set stock levels" help (Brx §6.2) is secondary.
- **Verdict:** NO AUTHORITY, UNVERIFIED (engine rule).

#### F-13 Inventory write-off and expiry
- **Source(s):**
  1. *IAS 2*, para 6, AASB 102, URL as F-10. "Net realisable value is the estimated selling price in the ordinary course of business less the estimated costs of completion and the estimated costs necessary to make the sale." (accessed 2026-10-21)
  2. Same, para 28. "The cost of inventories may not be recoverable if those inventories are damaged, if they have become wholly or partially obsolete, or if their selling prices have declined." (accessed 2026-10-21)
  3. Same, para 34. "The amount of any write-down of inventories to net realisable value and all losses of inventories shall be recognised as an expense in the period the write-down or loss occurs." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. Expired pharmacy stock has a net realisable value of nil, so writing off `w% × Stock` and expensing it in that period agrees with para 34. The engine should label `w%` as a forecast estimate of expiry and loss.

#### F-14 Unwinding opening working-capital balances
- **Source(s):** None authoritative.
- **Verdict:** NO AUTHORITY (engine rule). Opening balances follow F-01 or founder-set months. The test is that the opening balance unwinds to zero.

#### F-15 Customer deposits and advances
- **Source(s):**
  1. *IFRS 15 Revenue from Contracts with Customers*, para 106, as quoted in IFRS Foundation TRG Agenda Paper 7 (Oct 2014), https://www.ifrs.org/content/dam/ifrs/meetings/2014/october/trg-rev/rev-rec/ap7-presentation-contract.pdf. "If a customer pays consideration … before the entity transfers a good or service to the customer, the entity shall present the contract as a contract liability when the payment is made or the payment is due (whichever is earlier)." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. Package deposits held as a contract liability (B-17) until the service is delivered matches para 106.

### J. Project finance and valuation

#### J-01 Cost of project and means of finance (sources = uses)
- **Source(s):**
  1. (secondary) Standard Bank PLC (Bangladesh), "Syndication & Structured Finance: Parameters", https://standardbankbd.com/en/page/syndication-structured-finance. "Facility Limit: A proportionate amount of the justifiable project cost … Debt-to-Equity: Not exceeding 60:40" (accessed 2026-10-21)
- **Verdict:** NO AUTHORITY, UNVERIFIED. No Bangladesh Bank or bank-appraisal template setting out the "cost of project / means of finance" lines was found. The identity `Σ sources = Σ uses` in each construction period is a modelling identity (H-16), not a rule needing authority. The list of uses (pre-operating costs, contingency, IDC, working-capital margin, DSRA) is UNVERIFIED as a Bangladesh format. Get a real appraisal note from two lenders during the bank interviews.
- **Bangladesh note:** commercial banks state the 60:40 debt-equity cap against the "justifiable project cost". That is a bank criterion, not a regulation.

#### J-02 Use of funds for a raise
- **Source(s):** None authoritative.
- **Verdict:** NO AUTHORITY (engine report over planned spend).

#### J-03 Funding order during construction
- **Source(s):**
  1. E. R. Yescombe, *Principles of Project Finance* (Academic Press), §13.3 "Drawdown of debt and equity", excerpt at https://www.globalspec.com/reference/38628/203279/13-3-drawdown-of-debt-and-equity. "Lenders would obviously prefer the equity to be invested first, or pro rata with the debt." (accessed 2026-10-21. The page returned 403 to direct fetch, so the quote was taken from the indexed excerpt. Re-read the book before shipping.)
- **Verdict:** CONFIRMED. Both options in the catalogue, equity first and pro rata, are the two lender-preferred structures. Yescombe adds that lenders may accept debt first when the equity commitment is secured (for example by a letter of credit). Equity first is a reasonable default, which bank interviews should confirm.
- **Bangladesh note:** see J-01 (60:40 cap stated by banks).

#### J-04 Sponsor equity-call schedule
- **Source(s):** None authoritative.
- **Verdict:** NO AUTHORITY (engine; a pro-rata split of J-03 equity by sponsor share).

#### J-05 Interest during construction (IDC)
- **Source(s):**
  1. *IAS 23 Borrowing Costs* ¶12. Text from Ind AS 23, a verbatim national adoption (https://ca2013.com/?p=18704; the IFRS Foundation text is login-gated): borrowing costs eligible for capitalisation are "the actual borrowing costs incurred on that borrowing during the period less any investment income on the temporary investment of those borrowings." (accessed 2026-10-21)
  2. Same, ¶14. "The amount of borrowing costs that an entity capitalises during a period shall not exceed the amount of borrowing costs it incurred during that period." (accessed 2026-10-21)
  3. Same, ¶17. Capitalisation begins when the entity "(a) incurs expenditures for the asset; (b) it incurs borrowing costs; and (c) it undertakes activities that are necessary to prepare the asset for its intended use or sale." (accessed 2026-10-21)
  4. *IASB Staff Paper AP30D "Recognition of borrowing costs"*, IFRS Foundation, Oct 2023, https://www.ifrs.org/content/dam/ifrs/meetings/2023/october/iasb/ap30d-recognition-of-borrowing-costs.pdf, ¶5. "Section 25 Borrowing Costs of the IFRS for SMEs Accounting Standard requires SMEs to recognise all borrowing costs as an expense in profit and loss in the period in which they are incurred." (accessed 2026-10-21)
- **Verdict:** CORRECTED. The two-policy structure (capitalise under full IFRS, expense under IFRS for SMEs) is confirmed, and FD-06 stands. The capitalised amount under Policy A must be corrected: `IDC_capitalised(t) = [interest + fees on specific borrowings(t) − investment income on undrawn specific funds temporarily invested(t)] + capitalisation rate × qualifying expenditure funded by general borrowings(t)`. This applies only from the commencement date (all three ¶17 conditions met) until cessation (J-07), and is capped at borrowing costs incurred (¶14). Commitment fees on the undrawn facility are borrowing costs, but are capitalised only within that window. The cash effect is unchanged (Rev3 M9). AP30D staff recommended keeping Section 25 in the 2025 third edition. The final 2025 Section 25 wording was not read (login-gated), so re-confirm.
- **Bangladesh note:** Which framework a Bangladeshi hospital company must use (full IFRS for public-interest entities under the FRC) is outside this slice; it is the FD-06 input.

#### J-06 IDC funded by the loan (circular)
- **Source(s):**
  1. *General Project Finance Rating Methodology*, S&P Global Ratings (URL as D-20), construction uses. "If interest is capitalized, debt limits must include an amount equal to the capitalized interest amount." (accessed 2026-10-21)
  2. *Change formula recalculation, iteration, or precision in Excel*, Microsoft Support (URL as D-33). "If a formula refers back to one of its own cells, you must determine how many times the formula should recalculate." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. S&P confirms that capitalised IDC is funded within the facility, so `Debt = D% × (Capex + IDC)`, with IDC depending on the debt balance, is genuinely circular. Excel confirms the iterative-solution approach (A-30). The engine should report convergence and refuse to post when it does not converge.

#### J-07 Capitalisation stops per tranche
- **Source(s):**
  1. *IFRIC Staff Paper 3B "IAS 23 Borrowing costs on land"*, IFRS Foundation, June 2018, https://www.ifrs.org/content/dam/ifrs/meetings/2018/june/ifric/ap03b-ias23-borrowing-costs-on-land.pdf, ¶21 quoting IAS 23.22. "An entity shall cease capitalising borrowing costs when substantially all the activities necessary to prepare the qualifying asset for its intended use or sale are complete." (accessed 2026-10-21)
  2. Same, ¶23 quoting IAS 23.24. When "each part is capable of being used while construction continues on other parts, the entity shall cease capitalising borrowing costs when it completes substantially all the activities necessary to prepare that part" (accessed 2026-10-21)
  3. Same, ¶24 quoting IAS 23.25. A steel mill is "an example of a qualifying asset that needs to be complete before any part can be used" (accessed 2026-10-21)
- **Verdict:** CONFIRMED. Capitalisation stops per tranche only if the tranche is usable on its own (the business-park case). If the hospital cannot operate any wing until the whole is complete (the steel-mill case), capitalisation continues to overall completion. The template should ask "can this tranche operate on its own?" and not assume a per-tranche stop.

#### J-08 DSCR, local practice
- **Source(s):**
  1. *Guidelines on Internal Credit Risk Rating System for Banks*, Version 2.0, Bangladesh Bank (issued with BRPD Circular No. 16, 30 Oct 2018), https://www.bb.org.bd/aboutus/regulationguideline/brpd/guidellines_on_%20icrs_2019.pdf, §2.2 Quantitative indicators, 4. Coverage (b). "Debt Service Coverage Ratio (DSCR) … Earnings Before Interest Tax Depreciation Amortization/Debts to be Serviced" (accessed 2026-10-21)
  2. Same, §3 input notes (a). "Current Portion of Long-Term Borrowing/Loan … This cell is crucial to calculate 'debt service coverage ratio'." (accessed 2026-10-21)
  3. *Credit Risk Grading Manual*, Bangladesh Bank, Nov 2005 (BRPD Circular 18/2005, superseded), https://www.bb.org.bd/mediaroom/circulars/brpd/dec1105brpd18enl.pdf, worked example. "Debt Ser.Coverage(EBITDA/Total Interest+CMLTD)" (accessed 2026-10-21)
- **Verdict:** CORRECTED. Bangladesh Bank's own rating system, which banks must apply "without making any change" per BRPD 16/2018, defines DSCR as `EBITDA / (interest expense + current maturities of long-term debt)` from annual statements. It does not use `(NPAT + Depreciation + Interest) / (Principal + Interest)`. No Bangladeshi authority was found for the NPAT form, which appears to be Indian bank project-appraisal practice (unverified). Corrected J-08: `DSCR_BB(FY) = EBITDA_FY / (Interest_FY + Principal due in FY)`. Keep the NPAT form only as an optional, labelled "appraisal variant (UNVERIFIED)" until a Bangladeshi bank's appraisal template is seen (V-4). FD-07 remains a FOUNDER DECISION, but the local default should be the BB ICRRS formula.
- **Bangladesh note:** The ICRRS grade bands for DSCR are not reproduced in the guideline text read; bank-specific thresholds come from credit policy.

#### J-09 DSCR, cash available for debt service (CFADS)
- **Source(s):**
  1. *General Project Finance Rating Methodology*, S&P Global Ratings, 14 Dec 2022 (URL as D-20), glossary. "Debt service coverage ratio (DSCR): A measure of financial performance for a scheduled debt servicing period that is equal to CFADS divided by the scheduled debt service per period." (accessed 2026-10-21)
  2. Same, §A. "CFADS for a period is calculated as operating revenue minus operating and maintenance expenses. As an operating cash flow concept, CFADS excludes any cash balances that a project could draw on to service debt" (accessed 2026-10-21)
  3. Same, cash waterfall. "cash should first be used to pay all expenses necessary to maintain operations; then taxes, if applicable; then super-senior expenses and fees … then to service the senior debt" (accessed 2026-10-21)
  4. *PPP Certification Guide* §3, APMG / ADB, EBRD, IDB, IsDB, WBG, https://ppp-certification.com/ppp-certification-guide/3-ideologies-project-finance. CFADS is the "free cash flow (more precisely, the cash flow available for debt service – CFADS)" (accessed 2026-10-21)
- **Verdict:** CONFIRMED. `CFADS = EBITDA − tax paid − ΔWC − maintenance capex`, with DSRA movements excluded, is S&P's cash-basis "operating revenue minus O&M expenses", with taxes ranking ahead of debt service in the waterfall. `DSCR = CFADS / (cash interest + scheduled principal)` matches. Refinements from S&P: debt service also includes fees on swaps and letters of credit, and S&P tests DSCR on a rolling 12 months at each payment date. FD-07 (which DSCR is primary) is unchanged.

#### J-10 DSCR minimum and average
- **Source(s):**
  1. *General Project Finance Rating Methodology*, S&P (URL as D-20), §C "Calculating The Minimum Debt Service Coverage Ratio". "We typically calculate the DSCR on a rolling-12-months basis at each payment date" (accessed 2026-10-21)
  2. Same, operations SACP modifiers: the resiliency modifier "includes the resiliency assessment and the median DSCR." (accessed 2026-10-21)
  3. *PPP Certification Guide* §3 (URL as J-09). The DSCR requires CFADS to be at least "a specified ratio (for example, 1.2 times) of the scheduled debt service for the relevant year" (accessed 2026-10-21)
- **Verdict:** CONFLICT, FOUNDER DECISION (part of FD-07). The minimum DSCR is confirmed as the primary lender and rating metric. The central measure is not settled. S&P uses the median. Practitioners use either the mean of periodic DSCRs (catalogue) or the ratio of sums `ΣCFADS / Σ debt service` (consistent with engine rule A-15). No authoritative definition of "average DSCR" was found. Recommendation: show the minimum (primary); label the average explicitly as the "mean of annual DSCRs"; add the median. The 1.20 default threshold matches the PPP Guide's example only ("for example"), so keep it labelled as a default, not a rule.

#### J-11 Forward DSCR on a proposed loan
- **Source(s):**
  1. *General Project Finance Rating Methodology*, S&P (URL as D-20), §B. "Debt service for a period is calculated as cash interest expense plus scheduled principal due in that period" (accessed 2026-10-21)
  2. BB ICRRS v2.0 §2.2 (URL as J-08): DSCR denominator is "Debts to be Serviced". (accessed 2026-10-21)
- **Verdict:** CORRECTED. A DSCR's denominator is all debt service due in the period, not just the new loan's. Corrected: `DSCR_y = CFADS_y / (existing debt service_y + proposed loan debt service_y)`. The numerator follows J-08 or J-09, not a separate "NOI". The ProjectionHub form (new loan only) is valid only for a borrower with no other debt; label any incremental-only ratio as "incremental".

#### J-12 Maximum loan at a target DSCR
- **Source(s):**
  1. S&P glossary DSCR definition (URL as D-20; quote as J-09). (accessed 2026-10-21)
  2. *PV function*, Microsoft Support (URL as D-21). PV "calculates the present value of a loan or an investment, based on a constant interest rate." (accessed 2026-10-21)
- **Verdict:** CORRECTED. From `DSCR = CFADS/DS`, the largest permissible debt service is `DS_k = CFADS_k / DSCR_target`, so `L_max = Σ_k (CFADS_k/DSCR_target)/(1 + i)^k`. This holds only if repayment is sculpted (J-13), i.e. debt service varies with CFADS. For a level-annuity loan (D-21), the binding period is the weakest: `L_max = PV(i, n, −min_k(CFADS_k)/DSCR_target)`. For equal principal (D-22), size so the first full-service period meets the target. The catalogue's Σ form, used with a non-sculpted profile, overstates the loan. Corrected: `L_max(profile)` is the largest L such that `min_k DSCR_k(L, profile) ≥ target`, solved by bisection, with the Σ closed form used only when profile = sculpted.

#### J-13 DSCR-sculpted repayment
- **Source(s):**
  1. S&P glossary DSCR definition (URL as D-20; quote as J-09). (accessed 2026-10-21)
  2. *Debt Service Coverage Ratio (DSCR)*, Forvis Mazars Financial Modelling (secondary), https://financialmodelling.forvismazars.com/resources/debt-service-coverage-ratio-dscr/. "DSCR = CFADS ÷ Debt Service." (accessed 2026-10-21)
- **Verdict:** CONFIRMED (by derivation). Setting `DSCR_t = target` in the definition gives `DS_t = CFADS_t/target`, so `Principal_t = CFADS_t/target − Interest_t`. Guard: principal ≥ 0, and total principal = loan, else re-size (J-12).

#### J-14 Interest coverage ratio
- **Source(s):**
  1. BB ICRRS v2.0 §2.2 (URL as J-08), 4. Coverage (a). "Interest Coverage (IC) 3 Earnings Before Interest and Tax/Interest Expense" (accessed 2026-10-21)
  2. BB Credit Risk Grading Manual 2005 (URL as J-08), coverage. "Interest Coverage Ratio (×)-Times Earning Before Interest & Tax (EBIT) Interest on debt" (accessed 2026-10-21)
- **Verdict:** CONFIRMED. `ICR = EBIT / interest expense` is Bangladesh Bank's regulatory definition. Showing the EBITDA variant separately, and labelled, is fine.

#### J-15 LLCR
- **Source(s):**
  1. *PPP Certification Guide* §8.1 "Measuring Commercial Feasibility", APMG / ADB, EBRD, IDB, IsDB, WBG, https://ppp-certification.com/ppp-certification-guide/81-measuring-commercial-feasibility. LLCR is "defined as Net Present Value of Cash Flows Available for Debt Service (CFADS) divided by Outstanding Debt." (accessed 2026-10-21)
  2. Same, §3 (URL as J-09). "The LLCR compares the overall amount of free cash flow projected for the life of the loan" (accessed 2026-10-21)
- **Verdict:** CONFIRMED. `LLCR(t) = NPV(CFADS from t to final maturity) / debt outstanding at t`. The guide does not fix the discount rate. "At the loan rate" (the weighted cost of debt) is the common convention (secondary, unverified). Some term sheets add the DSRA balance to the numerator, so make that a labelled option. It is Later.

#### J-16 Debt service reserve account (DSRA)
- **Source(s):**
  1. *General Project Finance Rating Methodology*, S&P (URL as D-20), glossary. "Debt service reserve account (DSRA): A liquidity reserve that can be used to pay debt service in the event that CFADS is insufficient to pay debt service." (accessed 2026-10-21)
  2. Same, §A: CFADS "excludes any cash balances that a project could draw on to service debt, such as the debt service reserve fund" (accessed 2026-10-21)
  3. *Debt Service Reserve Account (DSRA)*, Forvis Mazars Financial Modelling (secondary), https://financialmodelling.forvismazars.com/resources/debt-service-reserve-account-dsra/. The DSRA is "a cash reserve that works as an additional security measure for the lender"; it is typically sized at six or twelve months of projected debt service, set by the term sheet. (accessed 2026-10-21)
- **Verdict:** CONFIRMED. The definition, the roll-forward (`open + funding − release`) and the exclusion from CFADS are confirmed by S&P. `Target = debt service due in the next N months` and release at final maturity match practice. The size of N has no authority beyond the term sheet; 6 months (2 quarters) is the most common secondary figure. Funding can come at COD from the facility or equity (which then belongs in J-01 uses), or be built from cash flow. Default N = 0 unless set is acceptable, but the detector should suggest 6 months.

#### J-17 Debt-to-equity and cap check
- **Source(s):**
  1. BB ICRRS v2.0 §2.2 (URL as J-08), 1. Leverage (a). "Debt to Tangible Net Worth (DTN) 7 Total Interest Bearing Liabilities or Financial Debt/Total Tangible Net Worth" (accessed 2026-10-21)
  2. *Regulatory Updates Q4* (secondary, KPMG Bangladesh, summarising Bangladesh Bank FE Circular No. 27 of 3 Jul 2025), https://assets.kpmg.com/content/dam/kpmg/bd/pdf/TaxUpdate/Q4_Regulatory_Updates.pdf. Foreign-owned companies "can now access Taka term loans from local sources for capacity expansion or BMRE … with an increased debt-equity ratio of 60:40, up from the previous 50:50." (accessed 2026-10-21)
- **Verdict:** CORRECTED. (a) Bangladesh Bank measures leverage as interest-bearing (financial) debt ÷ tangible net worth, i.e. equity minus intangibles, not "total borrowings ÷ total equity". Corrected: `D/E_BB = financial debt / (equity − intangible assets)`. Show total-equity D/E only as a labelled variant. (b) The 60:40 cap is not a general Bangladesh rule. BB applies it only to foreign-owned or controlled companies (≥3 years in operation) taking local Taka term loans for expansion or BMRE (FE Circular 27, 2025; later consolidated). For domestic projects, no BB cap was found; the cap is a lender-policy input. The template default may stay at 60:40 but must be labelled "lender assumption" unless the company is foreign-owned. Note that 60:40 D:E equals gearing `D/(D + E) = 60%`.
- **Bangladesh note:** Secondary press (BSS, July 2026) reports an 80:20 limit for cost-bearing external (foreign) borrowing. Not verified here; relevant only if a foreign-currency loan is modelled (D-36).

#### J-18 Security coverage
- **Source(s):**
  1. BB ICRRS v2.0 (URL as J-08), qualitative J.3. "The formula of eligible collateral coverage is [eligible collateral/total loans]. * Forced sale value should be determined as per BRPD circular no 14 issued on September 23, 2012" (accessed 2026-10-21)
  2. Same, Annex 3 "List of Eligible Collateral". "Maximum 50% of the market value of land and building mortgaged with the bank." (accessed 2026-10-21)
- **Verdict:** CORRECTED. Bangladesh Bank measures eligible collateral, not gross collateral value. Corrected: `SecurityCover = Σ (collateral market value × eligibility %) / total loans outstanding`. Eligibility percentages per Annex 3: deposits under lien 100%; government bonds and savings certificates 100%; gold 100%; marketable commodities under bank control 50%; mortgaged land and building at most 50% of market value; listed shares at the lower of 50% of the 6-month average market value and 50% of face value. Show gross cover alongside as a labelled variant. Eligibility rules come from BRPD 14/2012 (loan classification) and may have been revised by later classification circulars (2024–2025); re-verify the current list.

#### J-19 Liquidity ratios
- **Source(s):**
  1. *Financial Ratio List*, CFA Institute, URL as F-09, ratios 1–3. "1 Current ratio = Current assets ÷ Current liabilities 2 Quick ratio = (Cash + Short-term marketable investments + Receivables) ÷ Current liabilities 3 Cash ratio = (Cash + Short-term marketable investments) ÷ Current liabilities" (accessed 2026-10-21)
- **Verdict:** CORRECTED. The current ratio matches.
  - **Quick ratio:** CFA defines it as `(cash + short-term investments + receivables) / CL`, not `(CA − inventory) / CL`. The catalogue form counts prepayments and other current assets as quick assets. Use the CFA form, and keep "CA − inventory" only as a labelled "acid-test (broad)" variant.
  - **Cash ratio:** add short-term marketable investments to cash.

#### J-20 Leverage ratios
- **Source(s):**
  1. *Financial Ratio List*, CFA Institute, URL as F-09, ratio 29. "Total debt = The total of interest-bearing short-term and long-term debt, excluding liabilities such as accrued expenses and accounts payable" (accessed 2026-10-21)
  2. Same, ratio 31. "Debt-to-equity ratio = Total debt ÷ Total shareholders' equity" (accessed 2026-10-21)
- **Verdict:** CONFIRMED. "Borrowings only" in debt ratios matches the CFA definition of total debt. Debt / net worth is the CFA debt-to-equity ratio. Two items were not quoted from a primary source in this pass: Debt/EBITDA (a standard credit metric) and net debt (borrowings − cash). Both are consistent with the CFA debt definition.

#### J-21 Return ratios
- **Source(s):**
  1. *Financial Ratio List*, CFA Institute, URL as F-09, ratios 20–21. "20 Return on assets = Net income ÷ Average total assets 21 Return on equity = Net income ÷ Average shareholders' equity" (accessed 2026-10-21)
- **Verdict:** CONFIRMED for ROE and ROA on average balances. ROCE is not in the CFA list. `EBIT / (total assets − current liabilities)` is the common UK and ACCA form, but no primary source was quoted in this pass, so treat it as secondary. The nearest CFA ratio is ROIC (ratio 22): `EBIT ÷ (average interest-bearing debt + average equity)`. Label ROCE's definition in the product.

#### J-22 Cash-flow margin and cash conversion
- **Source(s):**
  1. (secondary) AnalystNotes, "Cash Flow Ratios and Common-Size Analysis" (summary of the CFA Level I reading *Analyzing Statements of Cash Flows*), https://www.analystnotes.com/cfa-study-notes-cash-flow-ratios-and-common-size-analysis.html. "Cash flow to revenue = CFO / Net revenue … Cash to income = CFO / Operating income" (accessed 2026-10-21. Seen through the search index; the CFA reading itself is paywalled.)
- **Verdict:** CORRECTED.
  - **Cash-flow margin:** `CFO / revenue` matches the CFA "cash flow to revenue". Confirmed.
  - **Cash conversion:** the CFA performance ratio is "cash to income" = `CFO / operating income`, not CFO / net income. Use the CFA form as the default under its CFA name, and keep `CFO / net income` only as a labelled variant ("CFO to net income").
  - **Caveat:** both quotes come from a secondary summary. Confirm against the CFA reading.

#### J-23 Efficiency ratios
- **Source(s):**
  1. *Financial Ratio List*, CFA Institute, URL as F-09, ratio 14. "Total asset turnover ratio = Total revenue ÷ Average total assets" (accessed 2026-10-21). Inventory and receivables turnover are ratios 5 and 7 (see F-09).
- **Verdict:** CONFIRMED. The receivables-turnover denominator follows the F-09 correction (total revenue by default).

#### J-24 Project cash flows (unlevered, FCFF)
- **Source(s):**
  1. *Financial Ratio List*, CFA Institute, URL as F-09, ratio 41. "Free cash flow to the firm (FCFF) = Cash flow from operating activities + Interest expense × (1 – Tax rate) – Investment in fixed capital" (accessed 2026-10-21)
  2. A. Damodaran, *Investment Valuation* (2nd ed.), ch. 12, NYU Stern, https://pages.stern.nyu.edu/~adamodar/pdfiles/valn2ed/ch12.pdf. "the cash flow and the discount rate used will depend upon whether you are valuing the firm or valuing the equity" (accessed 2026-10-21)
- **Verdict:** CONFIRMED. `EBITDA − tax on EBIT − ΔWC − capex` is algebraically the same as the CFA form `EBIT(1 − t) + D&A − FCInv − WCInv` (when D&A is the only non-cash charge). Excluding IDC from capex is right, because FCFF is measured before financing flows.

#### J-25 Equity cash flows (FCFE)
- **Source(s):**
  1. *Financial Ratio List*, CFA Institute, URL as F-09, ratio 40. "Free cash flow to equity (FCFE) = Cash flow from operating activities – Investment in fixed capital + Net borrowing" (accessed 2026-10-21)
  2. Damodaran, *Investment Valuation* ch. 12, URL as J-24. "The cashflow to equity can be defined strictly as dividends (in the dividend discount model) or as free cashflow to equity." (accessed 2026-10-21)
- **Verdict:** CORRECTED (the name, not the method). "FCFE" means cash available to equity: CFO − FCInv + net borrowing. The catalogue formula (−equity calls + dividends and distributions + terminal equity value) measures cash actually paid to sponsors. That is the project-finance basis for equity IRR, and Damodaran's "strictly as dividends" form shows it is legitimate.
  - **Correction:** rename J-25 to "Sponsor equity cash flows (distributions basis)", and keep it as the default for equity IRR and MOIC.
  - **Textbook FCFE:** if a "FCFE" label is shown, compute it with the CFA formula.
  - **Gap between them:** the difference is cash trapped in the company (lock-up, minimum cash, dividend restrictions), and it should be visible.

#### J-26 XIRR and XNPV
- **Source(s):**
  1. *XIRR function*, Microsoft Support, https://support.microsoft.com/en-us/office/xirr-function-de1242ec-6477-445b-b11b-a303ad9adc9d. "All succeeding payments are discounted based on a 365-day year." … "XIRR cycles through the calculation until the result is accurate within 0.000001 percent. If XIRR can't find a result that works after 100 tries, the #NUM! error value is returned." (accessed 2026-10-21)
  2. Same page, example. "The internal rate of return (0.373362535 or 37.34%)"; variables "di = the ith, or last, payment date. d1 = the 0th payment date." (accessed 2026-10-21)
  3. *XNPV function*, Microsoft Support, https://support.microsoft.com/en-us/office/xnpv-function-1b42bbf6-370f-4532-a0eb-d67c16b664b7. "All succeeding payments are discounted based on a 365-day year." … "If any number in dates precedes the starting date, XNPV returns the #NUM! error value." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. The `(d_i − d_1)/365` exponent and the 37.34% oracle match. Excel's tolerance of "0.000001 percent" is 1e-8 in decimal terms, which matches the catalogue's 1e-8. Excel also states "XIRR expects at least one positive cash flow and one negative cash flow", which agrees with reporting "no IRR". Three items are Finioo choices beyond Excel, not corrections:
  - Newton's method with a bisection fallback (Excel only says "iterative technique").
  - Listing all roots when cash flows change sign more than once (Excel returns one root).
  - Month-end dating, and mid-period as an option.
- **Note:** ILPA's performance-template guidance warns that "Excel's XIRR function will return an error value if the first value in the column is a zero". Finioo's export should not start an XIRR range with a zero.

#### J-27 Periodic IRR and NPV
- **Source(s):**
  1. *NPV function*, Microsoft Support, https://support.microsoft.com/en-us/office/npv-function-8672cb67-2576-4d07-b67b-ac28acf2a568. "The NPV investment begins one period before the date of the value1 cash flow … If your first cash flow occurs at the beginning of the first period, the first value must be added to the NPV result, not included in the values arguments." (accessed 2026-10-21)
  2. *IRR function*, Microsoft Support, https://support.microsoft.com/en-us/office/irr-function-64925eaa-9988-495b-b290-3ad0c163c1bc. "The rate of return calculated by IRR is the interest rate corresponding to a 0 (zero) net present value." … "the cash flows must occur at regular intervals, such as monthly or annually." (accessed 2026-10-21)
  3. *EFFECT function*, Microsoft Support, https://support.microsoft.com/en-us/office/effect-function-910d4e4c-79e2-4009-95e6-507e04f11bc4. "Returns the effective annual interest rate, given the nominal annual interest rate and the number of compounding periods per year." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. The catalogue's NPV leaves the first flow undiscounted, which matches Excel's own instruction to add the time-0 value outside NPV(). Annualising a monthly IRR as `(1 + r_m)^12 − 1` is the effective-rate conversion EFFECT performs: `EFFECT(12·r_m, 12)`.
  - **Typo in the Excel doc:** the remark text on the EFFECT page prints "(1+(nominal_rate/npery))*npery -1", where "*" should be "^" (the equation image is correct). Do not copy that text.
  - **IRR precision:** Excel's IRR is coarser than XIRR ("accurate within 0.00001 percent", 20 tries).

#### J-28 Discount rate
- **Source(s):**
  1. A. Damodaran, *Corporate Finance* session 11 slides, NYU Stern, https://pages.stern.nyu.edu/~adamodar/podcasts/cfspr24/session11slides.pdf. "After-tax Cost of debt =(Riskfreerate + Default Spread) (1-t) … Cost of Capital = 8.52%(.8842)+ 2.40%(.1158) = 7.81%"; "The weights used in the cost of capital computation should be market values." (accessed 2026-10-21)
  2. Same deck. "If returns are measured to equity investors, the appropriate hurdle rate is the cost of equity. If returns are measured to capital (or the firm), the appropriate hurdle rate is the cost of capital." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. `WACC = E/(D+E)·Ke + D/(D+E)·Kd·(1 − t)` matches. Two refinements:
  - Weights should be market (or target) values, not book values.
  - The helper should pair the cost of capital with project (FCFF) IRR or NPV, and the cost of equity with sponsor (J-25) IRR or NPV.
- **Survival:** keeping survival risk out of the rate is supported by Damodaran (see J-31).

#### J-29 Terminal value
- **Source(s):**
  1. M. J. Gordon and E. Shapiro, "Capital Equipment Analysis: The Required Rate of Profit", *Management Science* 3(1):102–110, Oct 1956, DOI 10.1287/mnsc.3.1.102, record at https://ideas.repec.org/a/inm/ormnsc/v3y1956i1p102-110.html (bibliographic record only; full text paywalled), accessed 2026-10-21. These are the originators of the constant-growth model. Gordon restated it in "Dividends, Earnings, and Stock Prices", *Review of Economics and Statistics* 41(2), 1959. J. B. Williams, *The Theory of Investment Value* (Harvard UP, 1938) is the antecedent dividend-discount model.
  2. A. Damodaran, *Investment Valuation* (2nd ed.), ch. 12 "Closure in Valuation: Estimating Terminal Value", https://pages.stern.nyu.edu/~adamodar/pdfiles/valn2ed/ch12.pdf. Formula given as `Terminal Value_t = Cash Flow_{t+1} / (r − g_stable)`; "the constant growth rate cannot be greater than the overall growth rate of the economy" (accessed 2026-10-21)
  3. Same chapter, on exit multiples. "If, as is common, the multiple is estimated by looking at how comparable firms in the business today are priced by the market. The valuation becomes a relative valuation rather than a discounted cash flow valuation." (accessed 2026-10-21)
  4. Same chapter. "the only consistent way of estimating terminal value in a discounted cash flow model is to use either a liquidation value or a stable growth model." (accessed 2026-10-21)
  5. T. Koller, M. Goedhart, D. Wessels (McKinsey & Co.), *Valuation: Measuring and Managing the Value of Companies* (Wiley), chapter on continuing value: key value driver formula `CV = NOPAT_{t+1}(1 − g/RONIC)/(WACC − g)`. Bibliographic only; the book was not accessed in this pass.
- **Verdict:** CONFLICT, FOUNDER DECISION (FD-16).
  - **The Gordon formula:** `TV_N = CF_N(1 + g)/(r − g)` with `r > g` matches Damodaran's `CF_{N+1}/(r − g)`, but only if `CF_N` is a normalised steady-state flow whose reinvestment supports g. McKinsey and Damodaran tie reinvestment to `g / return on new capital`. Add a guard that `g` does not exceed long-run nominal GDP growth, and an explainer showing the implied reinvestment.
  - **Where the sources disagree:** the valuation authorities (Damodaran; McKinsey's stance is similar) treat exit multiples as relative valuation, not DCF. The catalogue's hospital default (exit multiple at 8× EBITDA) follows private-equity and lender practice.
  - **Recommendation:** for hospital packs, keep the exit multiple as the shown default, since bankers and investors expect it, but label it "market-based (relative)". Always show the Gordon value beside it, with its implied multiple, so the two can be compared. Keep "with and without TV" on every IRR and NPV.
- **Bangladesh note:** BDT discount rates are nominal and include high inflation, so `g` must also be nominal BDT growth, and below long-run nominal GDP growth. A nominal r with a real g understates TV. A real r with a nominal g overstates it badly.

#### J-30 MOIC
- **Source(s):**
  1. GIPS Standards Q&A (CFA Institute), https://www.gipsstandards.org/?p=7520. Required metrics include "Total value to since-inception paid-in capital (investment multiple or TVPI)" and "Residual value to since-inception paid-in capital (unrealized multiple or RVPI)" (accessed 2026-10-21)
  2. ILPA, *Performance Template Suggested Guidance: Granular Methodology* v1.1 (2025), https://ilpa.org/wp-content/uploads/2025/04/ILPA-Performance-Template-Suggested-Guidance-Granular-Methodology-v1.1.pdf. GPs report "Gross MOIC" at portfolio level and "Net TVPI" at fund level, with and without subscription facilities (accessed 2026-10-21)
- **Verdict:** CONFIRMED. `(distributions + residual equity value) / equity invested` is the GIPS investment multiple (total value = distributions + residual value). Showing MOIC with and without TV matches GIPS's split between DPI (realised) and TVPI.

#### J-31 Survival or risk haircut on value
- **Source(s):**
  1. A. Damodaran, "Valuing Young, Start-up and Growth Companies: Estimation Issues and Valuation Challenges" (May 2009), NYU Stern, https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/younggrowth.pdf. "Expected Value = Value of going concern (1 – Probability of failure) + Distress Sale value (Probability of failure)" (accessed 2026-10-21)
  2. Same paper. "Rather than try to adjust the discount rate for this likelihood, a difficult exercise, we would suggest a two-step approach." (accessed 2026-10-21)
- **Verdict:** CORRECTED.
  - **Formula:** `Risk-adjusted value = Going-concern value × (1 − p_fail) + Distress value × p_fail`. Default distress value is 0, which reduces to the catalogue's `Value × p_success`.
  - **Discount rate:** drop "or a higher discount rate" as an equivalent alternative. Damodaran advises against folding failure risk into the rate. The VC-method hurdle rate (J-36) is a separate, labelled method.
  - **Unchanged:** the catalogue's ban on `rate × probability` stands.

#### J-32 Payback period
- **Source(s):**
  1. ACCA, "Discounted payback" (technical article, FFM), https://www.accaglobal.com/gb/en/student/exam-support-resources/foundation-level-study-resources/ffm/ffm-technical-articles/discounted-payback.html. Payback is "the length of time it takes the net cash revenue / cash cost savings of a project to payback the initial investment"; fractional year "(5,000/17,500 x 12) three months (to the nearest month)" (accessed 2026-10-21)
- **Verdict:** CONFIRMED. `Payback = (t − 1) + (−Cum(t − 1) / CF(t))` is ACCA's pro-rata interpolation, which assumes cash arrives evenly within the period. State that assumption in the explainer. On monthly data the error is small.

#### J-33 Discounted payback
- **Source(s):**
  1. ACCA, "Discounted payback", URL as J-32. Discounted payback is "the length of time it takes the discounted net cash revenue/cost savings of a project to payback the initial investment" (accessed 2026-10-21)
- **Verdict:** CONFIRMED. The catalogue applies J-32 to `CF_t/(1 + r)^t`, as ACCA does. Use the periodic rate consistent with monthly t, `(1 + r_annual)^(1/12) − 1`.

#### J-34 Break-even (accounting, contribution margin)
- **Source(s):**
  1. ACCA, "Cost-volume-profit analysis" (technical article, PM/F5), https://accaglobal.com/ca/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/CVP-analysis.html. "The break-even point is when total revenues and total costs are equal, that is, there is no profit but also no loss made." Worked example: fixed costs $200,000 ÷ contribution $20 = 10,000 units; ÷ C/S ratio 0.4 = $500,000 (accessed 2026-10-21)
- **Verdict:** CONFIRMED. `units = fixed costs / (price − variable cost)` and `revenue = fixed costs / contribution-margin %` match. Rounding units up is a presentation choice. Including interest in fixed costs gives break-even at the profit-before-tax level, not the operating level. Label it ("break-even after interest"), and optionally show the operating version too.

#### J-35 Cash break-even
- **Source(s):** None authoritative found (search budget for this pass was exhausted before a management-accounting source was located). Brixx's cash-based break-even (Brx §6.10) is secondary.
- **Verdict:** NO AUTHORITY, UNVERIFIED. The ACCA and CVP break-even (J-34) is a level of activity, not a calendar month. The catalogue's "first month where cumulative operating inflows ≥ cumulative outflows plus debt service" is a timeline metric. Name it plainly, for example "cash break-even month (after debt service)", and keep it apart from J-34 and from "first cash-flow-positive month".

#### J-36 Valuation helper (VC method and comparables)
- **Source(s):**
  1. W. A. Sahlman and D. R. Scherlis, "A Method for Valuing High-Risk, Long-Term Investments: The 'Venture Capital Method'", Harvard Business School note 9-288-006, 24 July 1987, https://store.hbr.org/product/method-for-valuing-high-risk-long-term-investments-the-venture-capital-method/288006. "The method entails forecasting a future value (e.g., five years from the present) and discounting that terminal value back to the present by applying a high discount rate (e.g., 50%)." (accessed 2026-10-21)
- **Verdict:** CONFIRMED. `Post-money = Exit value / (1 + target IRR)^years`, then `Pre = Post − raise`, is the Sahlman–Scherlis method. The dilution adjustment (a retention ratio across future rounds) is standard in later teaching notes, but it was not quoted from the HBS note itself, which is paywalled. Comparables: no authority for the multiples themselves; each must carry its dated source, as the catalogue says.

#### J-37 CAGR
- **Source(s):**
  1. *RRI function*, Microsoft Support, https://support.microsoft.com/en-us/office/rri-function-6f5822d8-7ef1-4233-944c-79e8172930f4. "Returns an equivalent interest rate for the growth of an investment." Syntax RRI(nper, pv, fv) (accessed 2026-10-21)
- **Verdict:** CONFIRMED. `CAGR = (End/Begin)^(1/years) − 1` equals RRI(years, Begin, End). Microsoft's worked example on that page is internally inconsistent: its description says 8 years and 1.2%, but the formula uses 96 periods. Don't use it as a test oracle.

#### J-38 Working-capital reserve in the funding ask
- **Source(s):** None authoritative found. ProjectionHub's "6 months of operating costs" (PH §6.6 H7) is vendor practice, so secondary.
- **Verdict:** NO AUTHORITY, UNVERIFIED. Keep N as a founder input (FD-17), with N = 6 labelled as practice, not a rule. Confirm Bangladeshi lenders' "working-capital margin" practice in the bank interviews.

