# Module 1 review: ChatGPT (received 2026-10-22)

1. **Blocker · §4.1.1, §4.6 bad debts.**
   - **Finding:** A percentage provision at invoice is expected loss. IFRS for SMEs (2025) keeps incurred loss (§11.21–11.26), so it must not be described as compliant impairment.
   - **Fix:** Separate forecast collection losses from accounting impairment. Offer an incurred-loss mode and a clearly labelled planning approximation.
2. **Blocker · §4.1.1, §4.2.1 retail returns.**
   - **Finding:** Returns reduce revenue, but the refund liability is LATER, and there is no returns asset, no COGS reversal and no inventory recovery (IFRS for SMEs §23A.24–23A.27; Module 23, pp. 170–172).
   - **Fix:** Add one posting pattern: refund liability, recoverable inventory and COGS reversal. Otherwise forbid non-zero goods returns in IFRS-labelled retail outputs.
3. **Major · §4.1.4 setup fees.**
   - **Finding:** `Released_c(t) = (S_c(t−1) − S_c(t)) × F × remaining_fraction` is undefined before a cohort starts. It goes negative if the previous balance is taken as zero: in G1 January, 8 new customers give a spurious −$9,600 against the correct $800 amortisation.
   - **Fix:** Use the actual churned population. Make the release zero in the creation month. Add tests for sign-ups, plan transfers, churn and simultaneous cohorts.
4. **Major · §4.1.4 immediate price changes.**
   - **Finding:** There are no rules for prorated invoices or credits, the deferred-revenue change, or prospective allocation on prepaid annual contracts (contract modifications §23A.2–23A.4; §23.39–23.48).
   - **Fix:** Add a dated modification event, plus a golden test of an annual subscriber whose price changes in month 4.
5. **Major · §4.1.5 contract accounting.**
   - **Finding:** Over-time recognition is only "assumed eligible", with a warning (§23.49–23.67).
   - **Fix:** Require a manual policy selection or attestation of the over-time criterion. Otherwise label the schedule a planning assumption.
6. **Major · §4.1.9 principal vs agent.**
   - **Finding:** Falling back to gross for every stream can overstate revenue from app stores or intermediaries. Control is the governing principle (§23A.14–23A.20).
   - **Fix:** For intermediary channels, require the founder to confirm gross or net. Otherwise mark the classification unresolved and exclude it from IFRS-labelled packs.
7. **Major · §3.6, §6.9 actuals true-up.**
   - **Finding:** One unexplained residual with no defined debit/credit classification or profit impact.
   - **Fix:** A quarantined reconciliation account, shown outside operating performance, with a reconciliation schedule and acknowledgement before an IFRS-labelled historical statement.
8. **Major · §6.7 opening balances.**
   - **Finding:** Opening deferred revenue can't be rebuilt from today's price and renewal schedule if customers signed at different prices or prepaid under promotions.
   - **Fix:** Capture contract price, term, remaining unearned consideration and any setup-fee balance. Allow a manual opening contract-liability schedule.
9. **Major · §0.3 build stages.**
   - **Finding:** Stage 1's exit needs G1 January exact, but G1 January needs Stage 2 features.
   - **Fix:** Limit the Stage 1 gate to opening balances, manual journals, reporting and identities. Move G1 January to Stage 2.
10. **Major · §4.2.1 units-mode inventory.**
    - **Finding:** The order of replenishment, shrinkage and demand is not unique.
    - **Fix:** Fix the sequence: opening → receipts → available → fulfilled sales → shrinkage → closing. Define the non-circular pre-purchase demand. Test inadequate stock together with shrinkage.
11. **Major · §4.8.2–§4.9 tax allocation.**
    - **Finding:** The monthly spread fails when both PBT and revenue are zero but taxable income is positive.
    - **Fix:** As a final fallback, put the adjustment in the last month of the tax year. Monthly tax must sum exactly to the annual tax.
12. **Major · §6.6 direct cash flow.**
    - **Finding:** Counter-account classification is ambiguous for multi-line entries.
    - **Fix:** Every cash event carries explicit operating/investing/financing allocations in minor units, reconciled to the cash line. Reject events with unallocated cash.
13. **Minor · §2.6 ramp_linear.**
    - **Finding:** With start = end, the denominator (e − s) is zero.
    - **Fix:** Treat e = s as a step to the target, or reject it with a validation error. Add a kernel test.
14. **Major · §10, §12, §0.3 solo implementation.**
    - **Finding:** There is no minimal runnable vertical slice.
    - **Fix:** Incremental executable gates, each requiring a passing end-to-end model:
      1. ledger and one revenue stream;
      2. subscriptions and deferrals;
      3. inventory;
      4. services contracts;
      5. statutory packs.

**Concerns about decided items:** none.
