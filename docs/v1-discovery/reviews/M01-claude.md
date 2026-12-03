# Module 1 review: Claude.ai (received 2026-10-22)

1. **Blocker · §6.6 M01-6.7; §6.2 accounts 1110, 1200, 2500.**
   - **Finding:** The indirect cash flow from operations adds back bad-debt expense, write-downs and shrinkage, and non-cash interest, and also sums the movement of every operating-class account. Those expenses are credited to operating accounts (1110 loss allowance, 1200 inventories, and 2500 interest payable under the default operating policy), so each is counted twice.
   - **Example:** Dr bad debt 100 / Cr allowance 100 gives profit −100, add-back +100, and −Δasset on 1110 of +100. Operating cash flow shows +100 with no cash moving.
   - **Consequence:** ID-13 fails in every G2/G3 month that has a bad-debt rate or shrinkage, and every batch rolls back.
   - **Fix:**
     - Add back only non-cash items whose credit side is NOT an operating-class account: depreciation, amortisation, disposal gains and losses, EIR accretion, capitalised interest.
     - Remove bad debt, write-downs/shrinkage and accrued interest from the add-back list.
     - Add one posting test per item that asserts ID-13.
2. **Major · §6.6 M01-6.8; §6.2 cf_class column.**
   - **Finding:** The direct method classifies each cash line "by the cash-flow class of its counter-account(s)". Several MUST entries put cash straight against income or expense accounts that have no cf_class, so their classification is undefined:
     - `earn_interest_on_cash`: Dr Cash / Cr 4200.
     - Simplified `pay_loan_fee`: Dr 7020 / Cr Cash.
     - `dispose_asset`: cash against PPE plus a gain or loss.
   - **Fix:** Either give 4200 `policy:interest_received` and 7000–7020 `policy:interest_paid` and state that `dispose_asset` cash is investing, or route these entries through 1150/2500. Add posting tests for all three.
3. **Major · §4.8.4 BD settlement; §12.4 G2 and G1-BD; §12.1; §12.8 S2; §15 O-11; §20.1 m-13, m-18.**
   - **Finding:** Revision 3 made quarterly VAT with ⅓ instalments the MUST default, but nothing else was updated:
     - G2 (MUST, the Stage 3 exit gate) and G1-BD still use monthly settlement, which is now SHOULD.
     - The only quarterly golden test is G2-F, which is SHOULD.
     - No acceptance criterion or BD kernel vector covers quarterly settlement.
     - O-11 still asks for CA confirmation before quarterly settlement ships, and §20.1 m-13 and m-18 still list quarterly as SHOULD.
   - **Fix:**
     - Make G2's MUST fixture use quarterly settlement and recompute its VAT and cash rows.
     - Add an acceptance criterion and a kernel vector covering two ⅓ instalments, the true-up, and zero instalments in the first quarter.
     - Update O-11, m-13 and m-18.
4. **Major · §4.1.4 `setup_fee` (`benefit_months` default).**
   - **Finding:** The default benefit period is the contract term, so a monthly plan (R = 1) recognises its whole setup fee in the sign-up month. For month-to-month SaaS, a renewal option that doesn't require paying the fee again is usually a material right, which extends the period (IFRS 15.B49). G1 hides this by giving 12 months explicitly.
   - **Sources:** IFRS 15.B49; Disclosure Hub, IFRS 15 in action part 6; SMEIG Dec 2023 AP1, paragraphs 35–38.
   - **Fix:** For R = 1 plans, make `benefit_months` a required input, or default it to expected customer life (1 ÷ monthly churn), capped and labelled.
5. **Major · §0.3; §12.6; M01-7.45; M01-7.47a; §9.7/§9.9; O-28. Scope is too big for one part-time engineer.**
   - **Cuts proposed:**
     - (a) Compute on the server only. Drop the Web Worker preview, the browser-hash comparison and the custom pow/exp/log.
     - (b) Undo by stored snapshots per version, instead of computed inverse operations.
     - (c) Move the Python differential to LATER, relying on the BBA workbooks, identities and metamorphic tests.
     - (d) Run 200 property cases per pull request; the rest nightly.
   - **Then:** Re-date Stages 0–1 after the Stage 1 benchmark.
6. **Minor · §4.6 M01-4.1/4.2 with M01-6.3; §12.4 G3.**
   - **Finding:** Splitting each invoice into 49.5/49.5/1% leaves a rounding remainder with no rule. G3 April: 40,112.01 splits into 19,855.44 + 19,855.44 + 401.12 = 40,112.00.
   - **Fix:** Apply the weights per invoice line. The provision equals the write-off (same rounded amount). The last collection takes the remainder.
7. **Minor · §4.6 M01-4.7; P3B-01.**
   - **Finding:** The 3rd edition keeps the incurred-loss model (IASB, September 2024 IFRS for SMEs update). Booking at invoice is expected loss.
   - **Fix:** Either recognise the loss in the month the unpaid share falls due, or relabel it "expected-loss forecast; Section 11 uses incurred loss". P3B-01 can be closed.
8. **Minor · §4.2.1 value mode; P3B-06; FD-35.**
   - **Finding:** IFRS for SMEs 13.16 permits the retail method, but 13.18 requires one cost formula for similar goods. Units mode (FIFO) mixed with value mode (effectively weighted average) breaks that.
   - **Source:** IFRS for SMEs Module 13 (2026).
   - **Fix:** Cite 13.16. Where both modes coexist, units mode uses weighted average, labelled.
9. **Minor · §4.8.4 VAT turnover-tax regime (4).**
   - **Finding:** PwC says turnover of ৳30–50 lakh pays 4% until sector amounts (capped at ৳2 lakh) are notified.
   - **Fix:** Default to 4%, marked SECONDARY-VERIFIED, and replace it with a notified fixed amount when the user enters one. Keep R3 as the fallback.
10. **Minor · §4.8.4 monthly fallback.**
    - **Finding:** PwC says monthly-option returns are filed by the last day of the following month.
    - **Fix:** Make the monthly due date a dated pack parameter.
11. **Minor · §2.1 glossary "Turnover tax".**
    - **Finding:** The glossary says "1% of gross receipts", which conflicts with §4.8.3 (৳50 lakh threshold, receipts net of VAT/SD, dated and sector rates).
    - **Fix:** Shorten the entry and point it to §4.8.3.
12. **Minor · M01-6.4/3.32 vs §6.4.**
    - **Finding:** The actuals true-up (9100) is "never netted", yet §6.4 nets it into other operating income, operating profit and EBITDA.
    - **Fix:** Show it on its own line below operating profit, and exclude it from EBITDA and metrics.
13. **Minor · §0.2 People row vs §4.4.** Capacity-driven headcount is SHOULD in §0.2 but MUST in §4.4 and §20.1 B-1.
14. **Minor · §4.7.5 interim dividends based on "% of PAT of the fiscal year" conflict with §4.9.** Restrict interim dividends to a fixed amount, per share, or % of year-to-date profit. Keep % of PAT for final dividends.
15. **Minor · §4.1.4 MRR bridge.**
    - **Finding:** Conversions out of a price-0 plan meet both the Expansion and the New definitions.
    - **Fix:** Exclude them from Expansion. Add AC-40's month to the ID-10 test.
16. **Minor · §6.2 account 2800 vs §6.5.**
    - **Finding:** The SAFE account is "current if conversion expected within 12 months", but the layout lists SAFEs only as non-current.
    - **Fix:** Align the two. The classification basis is a CA item.
17. **Minor · §6.10 guardrail "EBITDA below net profit".**
    - **Finding:** This fires legitimately when finance income exceeds D&A + finance costs + tax.
    - **Fix:** Test EBITDA = operating profit + D&A + impairment instead.
18. **Minor · §12.4 G2 assets.**
    - **Finding:** The spec doesn't say whether the ৳60 lakh, ৳25 lakh and ৳8 lakh asset prices are ex-VAT. That's ৳13.95 lakh of input VAT either way.
    - **Fix:** State "ex-VAT, 15% on top, creditable", and say how the VAT splits across the two capex payments.

**Concern about a decided item.** PwC says quarterly filers pay output VAT with the return, 15 days after the quarter ends, with no ⅓ instalments. If PwC is right, the default pays VAT one to two months early. Close O-11 before this default ships.
