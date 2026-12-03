# Module 1 multi-AI review: triage (D14)

| | |
|---|---|
| **Date** | 22 Oct 2026 |
| **Inputs** | `M01-gemini.md` (3 findings + 3 concerns), `M01-claude.md` (18 findings + 1 concern), `M01-chatgpt.md` (14 findings, no concerns). The reviewers saw `M01-REVIEW-PACKET.md` (spec revision 3) |
| **Binding** | `DECISIONS.md`: D2 revised, D9, D11, D12 (all 24 Module 1 decisions accepted), D13 (side project), D14 (triage rules) |
| **Spec changed** | `requirements/M01-engine.md`, now revision 4. Its §20 "Revision 4" table maps every finding to its outcome |
| **Not changed** | `DECISIONS.md`, `FORMULA-CATALOGUE.md`, the HTML review pages; nothing committed |

**Classes (D14).** **VALID**: applied. **PARTLY VALID**: the problem is real, but the fix differs from the reviewer's or is only partly applied. **WRONG**: rejected, with the reason. **OUTDATED**: contradicts a recorded decision. **DUPLICATE**: merged into another reviewer's finding. **DECIDED**: reopens a decided item, so it is ignored. No review was treated as authoritative: each point was checked against the spec text, and arithmetic was recomputed.

---

## 1. Summary

| Class | Count | Items |
|---|---|---|
| VALID | 19 | Claude #1, #2, #4, #6, #9, #11–#18, Claude's VAT concern; ChatGPT #3, #9, #10, #11, #13 |
| PARTLY VALID | 11 | Gemini #3; Claude #3, #5, #7, #8, #10; ChatGPT #2, #4, #5, #8, #14 |
| WRONG | 3 | Gemini #1, Gemini #2, ChatGPT #6 |
| DUPLICATE | 3 | ChatGPT #1 (→ Claude #7), ChatGPT #7 (→ Claude #12), ChatGPT #12 (→ Claude #2) |
| DECIDED | 3 | Gemini's concerns on FD-27, FD-30, FD-33 |
| OUTDATED | 0 | — |
| **Total** | **39** | 35 findings + 4 concerns |

**Biggest results**
1. **The indirect cash flow double-counted** bad debts, shrinkage and accrued interest (Claude #1, verified). ID-13 would have failed in every G2 and G3 month with shrinkage or bad debts, rolling back every batch. Fixed.
2. **Bangladesh VAT changed again after the review packet was written.** The VAT & SD (Amendment) Ordinance 2026, gazetted on 14 Oct 2026, restores **monthly** returns due 15 days after each tax period. The quarterly ⅓-instalment default of revision 3 is withdrawn; monthly settlement is the default again (§4 below).
3. **The setup-fee release formula had two holes:** a negative release at cohort creation (ChatGPT #3) and, found while verifying it, a negative release for every churn after the benefit period ends. Both are fixed. G1's published values are unchanged.
4. **Release-on-churn (FD-34) is supported** by IFRS 15.B44–B46 (breakage). Gemini #1 is wrong.
5. **Scope:** five changes would reverse earlier recorded choices. They are listed as founder decisions PD-1 to PD-6 (§5), not applied.

---

## 2. Triage, finding by finding

Each entry gives: the spec text (revision 3, as the reviewers saw it), the check, the source check, the class and the action. Section numbers are the spec's.

### 2.1 Gemini

**Gemini #1 · major · §4.1.4 · setup-fee release on churn conflicts with IFRS 15.B49.**
- *Spec text:* "When a customer churns, the unrecognised part of its fee is released to revenue in the churn month" (FD-34 a).
- *Check:* The fee is **non-refundable**, so "refund" does not apply. Gemini's alternative, "derecognise the contract liability rather than recognise revenue", is not an option: the credit side of derecognising a liability without paying cash has to go somewhere, and IFRS 15 sends it to revenue. IFRS 15.B44 derecognises a prepayment liability as revenue when the goods or services are transferred. B46 deals with rights the customer never exercises ("breakage"): an amount the entity does not expect to deliver against is recognised as revenue "when the likelihood of the customer exercising its remaining rights becomes remote". A customer who has left can no longer use the material right the fee bought, so its likelihood of exercise is remote and the remainder becomes revenue. B49, which Gemini cites, only says the fee is recognised "when those future goods or services are provided"; it does not address termination.
- *Source check:* The English B46 text was not reachable. Verified in secondary form: the official German text of B46 (NWB database) and Deloitte's ASC 606 roadmap §11.10, which applies the US equivalent (ASC 606-10-55-48) to an individual material right ("the total revenue recognised… would be the remaining contract liability balance"). Status SECONDARY-VERIFIED.
- *Class:* **WRONG.**
- *Action:* FD-34 is unchanged. The §4.1.4 status note, §13.3 and P3B-04 now cite B44–B46 as the basis (secondary); the English text and the SME s.23 equivalent stay open in P3B-04.

**Gemini #2 · major · §6.8 · funding-gap movement has no clamp.**
- *Spec text:* `FundingGap(t) = max(0, −UnconstrainedCash(t))`; `move_funding_gap(t) = FundingGap(t) − FundingGap(t−1)`.
- *Check:* Because `FundingGap(t) ≥ 0`, the movement is always `≥ −FundingGap(t−1)`: a reduction can never exceed the previous balance. The worked example proves it: flows −100, +30, +100 give gap 100 / 70 / 0, moves +100 / −30 / −70, cash 0 / 0 / 30. ID-X07 (gap ≥ 0) and ID-X08 assert it on every recompute. IAS 7 says nothing about this arithmetic.
- *Class:* **WRONG.** The clamp is already implied by the `max(0, ·)`.
- *Action:* None.

**Gemini #3 · minor · M01-7.45 · a custom pure-JS maths library is too much for one engineer.**
- *Spec text:* `pow`, `exp`, `log` "never call `Math.pow`, `Math.exp` or `Math.log`… They use a pure-JavaScript implementation… from a vetted library… or written by Finioo".
- *Check:* The requirement exists only because the same model is computed in browsers (preview) and in Node (commit), and ECMA-262 lets `Math.*` transcendental results differ between engines. If V1 computes on the server only, with one pinned Node version, `Math.*` is deterministic for that binary, and a Node upgrade can be treated like an engine change (golden hashes re-run). The cost is real: O-28 still had to verify the library.
- *Source check:* ECMA-262 marks these functions "implementation-approximated" (as the spec says).
- *Class:* **PARTLY VALID.** Right if compute is server-only. Overlaps Claude #5(a).
- *Action:* Not applied, because dropping browser compute reverses a recorded choice. Founder decision **PD-1**. O-28 notes that it becomes moot.

**Gemini's concerns about decided items** (FD-27 SMEs only, FD-30 one dimension, FD-33 AI limits).
- *Class:* **DECIDED** (D12). Ignored.

### 2.2 Claude.ai

**Claude #1 · blocker · M01-6.7 · indirect CFO double-counts non-cash items.**
- *Spec text:* "`CFO = profit or loss + non-cash items (depreciation, amortisation, bad-debt expense, write-downs and shrinkage, non-cash interest) − gains + losses on disposal + Σ over every balance account whose cf_class is operating of (−Δasset or +Δliability) + policy add-backs`". Accounts 1110 (loss allowance), 1200 (inventories) and 2500 (interest payable, policy class, operating by default) are all operating.
- *Recomputed:* For `Dr Bad debt 100 / Cr Loss allowance 100`: profit −100; add-back +100; the contra-asset 1110 falls by 100, so −Δasset = +100. CFO = −100 + 100 + 100 = **+100**, while cash is unchanged. The direct method gives 0, so ID-13 fails. Shrinkage (`Dr 5020 / Cr 1200`) gives the same +100. Accrued interest under the operating policy (`Dr 7000 / Cr 2500`) gives the same if "non-cash interest" includes it. Depreciation is fine, because 1610 is investing and is not in the operating sum.
- *Consequence:* Every G2 month with fresh-section shrinkage and every G3 month with bad debts fails ID-13. Under M01-6.22 every batch rolls back. Confirmed blocker.
- *Class:* **VALID.**
- *Action:* M01-6.7 rewritten. Add back only profit-or-loss amounts whose counter-account is a balance account **outside operating** (depreciation, amortisation, disposal results, EIR accretion, capitalised interest, and accrued interest when the policy is financing). Deduct or add back finance income and costs paid directly in cash when the policy puts them outside operating. Never add back an item credited to an operating account. AC-41 covers this, plus per-rule ID-13 posting tests (§12.3). No published golden value changes, because no cash-flow lines were published.

**Claude #2 · major · M01-6.8 · direct-method class undefined for cash against income or expense accounts.**
- *Spec text:* "every journal line that touches a cash account is classified by the cash-flow class of its counter-account(s)". Accounts 4200 and 7000–7020 have cf_class "—". The rules are `earn_interest_on_cash` (Dr Cash / Cr 4200), `pay_loan_fee` (simplified: Dr 7020 / Cr Cash) and `dispose_asset` (Dr Cash, Dr AccDep, Dr Loss / Cr PPE cost, Cr Gain).
- *Check:* Confirmed: three MUST rules put cash against accounts with no class, and `dispose_asset` has several counter-accounts of different classes. `refund_customer` also mixes contract liabilities, contra-revenue and VAT against one cash line. This is the same as ChatGPT #12.
- *Source check:* IAS 7.16(b) puts disposal proceeds in investing (D-09 CONF); SME 7.14–7.16 makes interest a policy choice (G-13).
- *Class:* **VALID** (merged with ChatGPT #12).
- *Action:* M01-6.8: each posting rule declares the class of its cash leg (`cf_tag`). A build-time test fails a cash-touching rule with no class, and a new table lists every rule's class. 4200 is `policy: interest received`; 7000–7020 are `policy: interest paid`. The indirect method keeps account classes, so the two methods stay independent. AC-42 covers it.

**Claude #3 · major · §4.8.4, §12.4 · quarterly VAT is MUST, but G2, G1-BD, the tests and O-11 still assume monthly.**
- *Check:* The inconsistency was real in revision 3. G2 (MUST) and G1-BD used "simplified monthly settlement"; the only quarterly golden case was G2-F (SHOULD); no AC covered quarterly; O-11 and §20.1 m-18 still called it SHOULD.
- *What changed since:* Monthly returns were restored by Ordinance (§4). The fix now runs the other way: monthly is the default again, so G2 and G1-BD are correct as written.
- *Class:* **PARTLY VALID** (the inconsistency was real; the reviewer's direction is superseded by the law).
- *Action:* §4.8.4 monthly settlement is MUST and the default; the FA 2026 quarterly window is LATER; G2 and G1-BD texts updated (no values change); quarterly removed from G2-F; AC-46 and a BD kernel vector added; O-11 rewritten. §20.1 m-18 and the revision 3 row are history: the revision 3 row is annotated "superseded in revision 4".

**Claude #4 · major · §4.1.4 `setup_fee` · the default benefit period gives monthly plans a one-month benefit.**
- *Spec text:* "recognised over `benefit_months` (default = contract term, minimum 1 term; a longer benefit period is allowed where a renewal option is a material right)".
- *Check:* For R = 1 the default is 1 month, so the whole fee becomes revenue in the sign-up month. B49 extends the period when renewal is a material right, which is the usual case for a month-to-month plan that does not charge the fee again. G1 hides this because business_m gives 12 months explicitly.
- *Source check:* IFRS 15.B49 as quoted in sources-B-C-H B-18. That file's own caveat already said "the catalogue's 'contract term' default is the minimum". The SMEIG paper Claude cites was not checked.
- *Class:* **VALID.**
- *Action:* For R = 1 plans `benefit_months` is now required, with no engine default (consistent with M01-7.16, "no business defaults"). The UI proposes `min(36, round(1 ÷ monthly churn))`, labelled `template_default`. AC-47 covers it. G1 is unchanged.

**Claude #5 · major · scope too big for one part-time engineer.** The proposed cuts:
- (a) server-only compute;
- (b) snapshot undo;
- (c) Python differential to LATER;
- (d) 200 property cases per pull request;
- then re-date.

- *Check:* Under D13, the case is strong:
  - (a) removes the Web Worker preview, the browser-hash comparison, the nightly three-browser report and the custom maths library (Gemini #3).
  - (b) replaces inverse-operation derivation for every operation type (M01-9.9) with document snapshots, which are small JSON.
  - (c) cuts a second implementation of the G1–G3 mechanics.
  - (d) is CI time only; nightly still runs 50,000 cases.
- *Class:* **PARTLY VALID.**
- *Action:* (d) applied (§12.6). (a), (b) and (c) reverse recorded choices: "own isomorphic TypeScript engine" (DECISIONS, carried from revision 2); the inverse-based undo design (§9.7, §9.9); and DECISIONS' "Rejected critique points" (keep the Python reference and Stryker). They are founder decisions **PD-1, PD-3 and PD-4**. Re-dating is already D13's rule ("no date is a commitment"); a note was added to §0.3.

**Claude #6 · minor · M01-4.1/4.2, G3 · the 49.5 / 49.5 / 1% split leaves a remainder.**
- *Recomputed:* 49.5% × 40,112.01 = 19,855.444950 → 19,855.44; 1% = 401.1201 → 401.12. Then 19,855.44 + 19,855.44 + 401.12 = 40,112.00. **0.01 is lost**, so receivables never clear and ID-08 drifts.
- *Per invoice line (M01-7.24b, one line per role):*

| Role | Net | Tax 10% | Invoice | Unpaid 1% | 1st (May) | 2nd (June, remainder) |
|---|---|---|---|---|---|---|
| Designers | 7,134.55 | 713.46 | 7,848.01 | 78.48 | 3,884.76 | 3,884.77 |
| Developers | 23,781.82 | 2,378.18 | 26,160.00 | 261.60 | 12,949.20 | 12,949.20 |
| Project manager | 5,549.09 | 554.91 | 6,104.00 | 61.04 | 3,021.48 | 3,021.48 |
| **Total** | 36,465.46 | 3,646.55 | **40,112.01** | **401.12** | **19,855.44** | **19,855.45** |

  The tax total of 3,646.55 and the bad-debt total of 401.12 match the published April values. The January to March invoices (23,936.00; 25,840.00; 27,744.00) and the $66,000 retainer bill split exactly, so no published value changes.
- *Class:* **VALID.**
- *Action:* The rule is in M01-4.1: weights per invoice line; unpaid = `round(loss% × invoice)`, used for both the provision and the write-off; the last collection takes the remainder. It is also in the G3 text with the worked table, and AC-44 covers it.

**Claude #7 · minor · M01-4.7 · the 3rd edition keeps incurred loss, so booking at invoice is expected loss.** (ChatGPT #1 is the same point, rated a blocker.)
- *Spec text:* "Under IFRS for SMEs (V1): labelled 'forecast bad-debt allowance: approximates Section 11's incurred-loss model'… did not verify the Section 11 text (P3B-01)".
- *Source check:* **Primary.** The IFRS Foundation's *September 2024 IFRS for SMEs Accounting Standard update* says the IASB withdrew the proposed expected-credit-loss model and kept the incurred-loss model for financial assets at amortised cost in the third edition (effective 1 Jan 2027). Some secondary blogs claim the opposite and are wrong.
- *Blocker or label fix?* **A label fix plus an option, not a blocker.**
  - The engine's numbers are internally consistent: the identities hold.
  - The annual bad-debt total is the same under both timings; only the month moves, by the collection lag (one to two months in G3).
  - The spec never claimed IFRS 9 compliance under SMEs, but its wording "approximates Section 11's incurred-loss model" was wrong: booking at invoice *is* expected-loss timing.
  - For a forecast, booking early is the conservative choice. Making incurred-loss timing the default would change G3's published values (bad debt $239.36 in January and $1,061.12 in April) for little planning benefit.
- *Class:* **PARTLY VALID** (ChatGPT #1 is a DUPLICATE; its blocker rating is rejected).
- *Action:*
  - M01-4.7 relabelled: "forecast collection loss, booked at invoicing: a planning approximation. IFRS for SMEs Section 11 uses incurred loss…".
  - An incurred-loss timing option `bad_debt_timing = when_overdue` added as [SHOULD].
  - Rule `provide_ecl` renamed `provide_bad_debt`; glossary updated; P3B-01's model question answered (paragraph text still open).
  - G3 unchanged. The default timing is offered to the founder as **PD-6**.

**Claude #8 · minor · §4.2.1 · retail method (SME 13.16); one cost formula for similar goods (13.18).**
- *Check:* Value mode is effectively weighted average, and units mode defaults to FIFO. A model using both for similar goods would break the consistency rule. The retail method was cited only to IAS 2.21–22 (UNVERIFIED).
- *Source check:* The IFRS for SMEs Module 13 was not opened (login). The paragraph numbers match my recollection of Section 13 (13.16 techniques including the retail method; 13.18 same formula for similar nature and use) but are **not quoted**.
- *Class:* **PARTLY VALID.**
- *Action:* §4.2.1 cites 13.16 and 13.18 as UNVERIFIED paragraphs (P3B-06 updated). A [MUST] guardrail warns when both modes are used. When units-mode weighted average ([SHOULD]) ships, it becomes the default for units-mode items in a mixed model.

**Claude #9 · minor · §4.8.4 · VAT turnover tax: 4% continues until amounts are notified.**
- *Source check:* **Verified** on the PwC page (reviewed 31 Jul 2026): the government may notify sector-specific turnover tax "not exceeding BDT 200,000. Until then, the existing 4% turnover tax continues to apply", for turnover of BDT 3–5 million. sources-D-E-F-J E-24 (5) quoted the 4% but read it as superseded.
- *Class:* **VALID.**
- *Action:* Default 4% of turnover, SECONDARY-VERIFIED; a notified fixed amount replaces it from its date, with the ৳2 lakh cap. Regime (4) row, glossary, §17 #11 (R3 holds as the interim rule) and the new O-30 updated.

**Claude #10 · minor · §4.8.4 · the monthly option is filed by the last day of the following month.**
- *Source check:* PwC (31 Jul 2026) says so for the opt-in monthly filing **under the FA 2026 quarterly regime**. The 14 Oct 2026 Ordinance now sets monthly returns at 15 days (news reports).
- *Check:* Any due day inside the next month (15th, 20th or the last day) posts in month m+1, so no number changes.
- *Class:* **PARTLY VALID** (superseded by the Ordinance; the parameter idea is right).
- *Action:* The due day is a dated pack parameter, `bd.vat.return_due_days`.

**Claude #11 · minor · §2.1 glossary "Turnover tax: 1% of gross receipts".**
- *Check:* It conflicts with §4.8.3: a ৳50 lakh threshold, receipts net of VAT and SD, dated rates (0.6%, then 1%) and manufacturing and sector rates.
- *Class:* **VALID.** *Action:* Entry shortened, pointing to §4.8.3.

**Claude #12 · minor · M01-6.4/3.32 vs §6.4 · the true-up is "never netted" but sits in other operating income.** (ChatGPT #7 is the same point.)
- *Spec text:* §6.4 "Other operating income and expenses | 4100, 6900, 9100". M01-6.4 says each residual is "shown on its own line, and never netted into anything else".
- *Class:* **VALID** (ChatGPT #7 is a DUPLICATE).
- *Action:* §6.4 gives 9100 its own line after operating profit, outside EBITDA, gross margin and M05 metrics; M01-3.32 and account 9100 updated. ChatGPT's reconciliation schedule and acknowledgement are M10's (O-02).

**Claude #13 · minor · §0.2 vs §4.4 · capacity-driven headcount SHOULD vs MUST.**
- *Check:* §4.4 keeps it MUST, with a reason (G1 support team, PoC C-5); §0.2 lagged.
- *Class:* **VALID.** *Action:* §0.2 People row.

**Claude #14 · minor · §4.7.5 vs §4.9 · interim dividends on "% of PAT of the fiscal year".**
- *Check:* §4.9 computes %-of-profit dividends in the year-end pass and promises that nothing in that pass moves in-year cash. An interim paid inside the year on the full-year PAT breaks that promise and depends on future months.
- *Class:* **VALID.** *Action:* Interims are a fixed amount, per share, or a % of year-to-date PAT up to the month before declaration; full-year % is for final dividends only (AC-49).

**Claude #15 · minor · MRR bridge · price-0 conversions count as both New and Expansion.**
- *Check:* "Expansion MRR = Σ moves to a higher price × price difference" includes a free→paid move (0 → P), and "New MRR = … + customers converting from a price-0 plan × their new price" counts it again. ID-10 would then fail by the converters' MRR.
- *Class:* **VALID.** *Action:* Expansion excludes moves out of price-0 plans; AC-40 now asserts ID-10 in its month.

**Claude #16 · minor · account 2800 vs §6.5 · SAFE current or non-current.**
- *Class:* **VALID.** *Action:* §6.5 lists SAFEs under current or non-current per their classification: non-current by default, current when the expected conversion is within 12 months. The basis is a CA item (O-29).

**Claude #17 · minor · §6.10 guardrail "EBITDA below net profit".**
- *Check:* `EBITDA = OP + D&A + impairment` and `NI = OP + finance income − finance costs − tax`. So EBITDA < NI exactly when finance income > D&A + impairment + finance costs + tax, which happens to a cash-rich, low-capex company with a tax loss. The rule fires on a healthy model.
- *Class:* **VALID.** *Action:* Guardrail replaced by the EBITDA definition check, already asserted by T-C3.

**Claude #18 · minor · G2 assets · are the prices ex-VAT?**
- *Recomputed:* The published July depreciation (৳1,00,000 = 60,00,000 / 60; ৳23,437.50 = 25,00,000 × 0.9 / 96; ৳22,222.22 = 8,00,000 / 36) shows the prices are the depreciable cost, so they are ex-VAT. VAT 15% on ৳93,00,000 = **৳13,95,000** (matches Claude). Each payment is half of ৳1,06,95,000 = ৳53,47,500. The second half is paid "60 days later": by M01-4.2, `k = floor(60/30) = 2`, `f = 0`, so September 2027, not August.
- *Class:* **VALID.** *Action:* G2 text states ex-VAT prices, July input VAT and the payment months. No published value changes.

**Claude's concern about a decided item: PwC shows no ⅓ instalments; close O-11 before the default ships.**
- *Class:* **VALID, and stronger than stated.** The law has since moved back to monthly returns. See §4.

### 2.3 ChatGPT

**ChatGPT #1 · blocker · bad debts are expected loss; SMEs use incurred loss.** **DUPLICATE** of Claude #7. The point stands; the blocker rating does not (see Claude #7).

**ChatGPT #2 · blocker · §4.1.1, §4.2.1 · retail returns without a refund liability, returns asset, COGS reversal or stock recovery.**
- *Spec text:* "`Net revenue = Gross × (1 − returns%) − discounts`… Refund liability for expected returns is [LATER]". Inventory COGS used delivered units, so returned goods were neither re-stocked nor taken out of COGS.
- *Check:* With `returns_rate` > 0 on an inventory-linked stream, cost of sales was overstated by the returned units' cost and inventory understated. Not a blocker: G2 uses 0 returns, and the identities still hold.
- *Source check:* IFRS 15.B21 is cited in the spec (B-08 CORR). ChatGPT's "§23A.24–23A.27; Module 23 pp. 170–172" was not checked.
- *Class:* **PARTLY VALID.**
- *Action:* A same-month returns convention:
  - invoice and VAT on kept units;
  - cost of sales on kept units;
  - returned units stay in stock when `returns_restockable` (default yes), or are written off when no;
  - labelled "returns assumed in the sale month".

  A refund liability across month ends stays LATER. AC-52 covers it.

**ChatGPT #3 · major · setup-fee release negative at cohort creation.**
- *Spec text:* `Released_c(t) = (S_c(t−1) − S_c(t)) × F × (n − (t − s)) / n`, with no domain stated (only `Recognised_c` had "for s ≤ t < s + n").
- *Recomputed:* G1 January has business_m 5.6 + business_a 2.4 = 8.0 new customers at F = 1,200, n = 12. With `S_c(s−1)` read as 0: (0 − 8) × 1,200 × 12/12 = **−9,600**, against the correct amortisation 8 × 100 = **800**. ChatGPT is right.
- *Second hole found during verification:* for `t > s + n` the factor `n − (t − s)` is negative. business_m churns 2% every month, so from January 2028 the January 2027 cohort would post negative "releases": e.g. at t = s + 13, factor −1/12.
- *Class:* **VALID** (and wider than reported).
- *Action:* The release is defined only for `s < t < s + n`, and recognition only for `s ≤ t < s + n`; both are 0 otherwise. G1 values re-checked and unchanged: January setup-fee revenue 800.00 (release 0); February release 0.112 × 1,200 × 11/12 = 123.20; February total 1,752.00. AC-43 and the posting tests cover creation, a plan move, churn, two cohorts in one month, and churn after the window.

**ChatGPT #4 · major · immediate price changes on prepaid annual contracts.**
- *Check:* `price_change` allows "immediately" for existing customers, with no proration, credit or deferred-revenue rule. On R = 1 plans there is nothing to prorate (the next term starts next month); on R > 1 plans this is a contract modification.
- *Class:* **PARTLY VALID.** Building modification accounting is too big under D13.
- *Action:* "Immediately" is restricted to R = 1 plans; on R > 1 plans it returns `E_RANGE`; mid-term modifications are LATER (AC-48).

**ChatGPT #5 · major · §4.1.5 · over-time recognition only "assumed eligible".**
- *Check:* The spec already does ChatGPT's fallback ("otherwise label the schedule a planning assumption"): every non-point-in-time profile carries the IFRS 15.35 label. The real gap was that no point-in-time profile was named.
- *Class:* **PARTLY VALID.**
- *Action:* The point-in-time route is stated (one 100% milestone at completion), and the label is required on packs as well as on the component.

**ChatGPT #6 · major · §4.1.9 · the gross fallback can overstate revenue from app stores.**
- *Check:* The fallback is already labelled ("principal assumed; confirm with IFRS 15.B34–B37"; P3B-10). Gross versus net changes revenue and cost of sales by the same amount and leaves profit and cash identical (M8). Excluding unresolved streams from packs would block the SaaS flagship's app-store users for a presentation question.
- *Class:* **WRONG** (the requested containment already exists; the gate is disproportionate under D13).
- *Action:* None. §4.1.9 stays SHOULD.

**ChatGPT #7 · major · true-up with no classification.** **DUPLICATE** of Claude #12 (applied there).

**ChatGPT #8 · major · §6.7 · opening deferred revenue rebuilt at today's price.**
- *Check:* Confirmed. Opening deferred revenue was derived from opening customers, their renewal months and the current plan price. Customers on legacy or promotional prices, and setup-fee balances, get the wrong opening liability.
- *Class:* **PARTLY VALID.**
- *Action:* Implemented minimally: an opening term price per (plan, renewal month) bucket; an opening unrecognised setup-fee balance with its end month; and the derived figure shown beside the founder's own, warning on a difference. A full manual contract-liability schedule was not added.

**ChatGPT #9 · major · §0.3 · Stage 1 exits on G1 January, which needs Stage 2 features.**
- *Check:* G1 January uses subscriptions, acquisition, hosting per customer, payment fees, capacity headcount, salaries and laptop depreciation. All are Stage 2 components.
- *Class:* **VALID.**
- *Action:* Stage 1 exits on **ledger fixture L1**: the G1 opening balance sheet plus hand-checked events through the posting framework, covering each cash-leg class and both cash-flow methods. G1 January moves to Stage 2 (§0.3, §12.8).

**ChatGPT #10 · major · §4.2.1 · units-mode order of replenishment, shrinkage and demand is not unique.**
- *Check:* `Buy` used `Use(t)` without defining it, and `Delivered` depended on `Buy`.
- *Class:* **VALID.**
- *Action:* A fixed six-step order: use = pre-purchase demand → buy → available → delivered (capped) → shrinkage (capped at what is left) → closing. Re-checked against G2 July:
  - fresh: buy 10,000, shrinkage 40, closing 1,960;
  - grocery: buy 40,000, closing 20,000;
  - household: buy 12,500, closing 7,500.

  All match. AC-51 covers a stock-out with shrinkage.

**ChatGPT #11 · major · §4.8.2 · monthly tax spread undefined when PBT and revenue are both 0.**
- *Check:* The generic pack can give tax > 0 with PBT_FY ≤ 0 through non-deductibles, and in a zero-revenue year the "revenue share" fallback divides by 0.
- *Class:* **VALID** (rated minor rather than major).
- *Action:* Final fallback: post the whole year's tax in the last month, with an exact-sum remainder rule (AC-50).

**ChatGPT #12 · major · direct-method classification for multi-line entries.** **DUPLICATE** of Claude #2 (applied there; per-rule explicit classes are ChatGPT's own fix).

**ChatGPT #13 · minor · §2.6 · `ramp_linear` with e = s divides by zero.**
- *Class:* **VALID.** *Action:* e = s is a step; e < s is `E_RANGE`; AC-45 and a kernel vector added.

**ChatGPT #14 · major · no minimal runnable vertical slice.**
- *Check:* Stages 2 and 3 each build many components before anything runs end to end, and Stage 3 bundles two templates. For a side project, an end-to-end model after each slice is the better risk control.
- *Class:* **PARTLY VALID.** The direction is right; it re-cuts the build plan, which D13 reserves for the founder.
- *Action:* Proposed as **PD-2** (§5) with a concrete slice plan; ChatGPT #9's gate fix is applied meanwhile.

**ChatGPT's concerns about decided items:** none.

---

## 3. Fixes applied to `M01-engine.md` (revision 4)

| # | Fix | Finding |
|---|---|---|
| 1 | Indirect CFO adds back only items credited outside operating; no double count | Claude #1 |
| 2 | Each cash-touching posting rule declares its cash-flow class; class table; 4200 and 7000–7020 policy classes | Claude #2, ChatGPT #12 |
| 3 | BD VAT monthly settlement is the MUST default for every period; FA 2026 quarterly window LATER; O-11 rewritten | Claude concern, #3 |
| 4 | `benefit_months` required for R = 1 setup fees, with a labelled expected-life proposal | Claude #4 |
| 5 | Property tests 200 per pull request, 50,000 nightly | Claude #5(d) |
| 6 | Per-invoice-line collection rounding, remainder in the last collection; G3 June 19,855.45 | Claude #6 |
| 7 | Bad-debt label corrected (incurred loss kept in SMEs 3rd ed., primary source); incurred-loss timing [SHOULD]; `provide_bad_debt` | Claude #7, ChatGPT #1 |
| 8 | SME 13.16 and 13.18 cited (UNVERIFIED); mixed-mode inventory guardrail | Claude #8 |
| 9 | VAT turnover tax 4% until amounts are notified; R3 kept as interim | Claude #9 |
| 10 | VAT return due day as a dated pack parameter | Claude #10 |
| 11 | Glossary turnover-tax entry | Claude #11 |
| 12 | Actuals true-up on its own line after operating profit, outside EBITDA and metrics | Claude #12, ChatGPT #7 |
| 13 | §0.2 People row: capacity headcount MUST | Claude #13 |
| 14 | Interim dividends on fixed, per share or YTD profit | Claude #14 |
| 15 | Expansion MRR excludes price-0 conversions; AC-40 checks ID-10 | Claude #15 |
| 16 | SAFE classification aligned; O-29 | Claude #16 |
| 17 | EBITDA guardrail replaced by the definition check | Claude #17 |
| 18 | G2 asset VAT and payment months stated | Claude #18 |
| 19 | Same-month returns with kept-units costing and restocking | ChatGPT #2 |
| 20 | Setup-fee release domain `s < t < s + n` (creation month and after the window) | ChatGPT #3 |
| 21 | Immediate price change only on R = 1 plans | ChatGPT #4 |
| 22 | Point-in-time contract route; over-time label on packs | ChatGPT #5 |
| 23 | Opening term price per bucket; opening setup-fee balance | ChatGPT #8 |
| 24 | Stage 1 exits on ledger fixture L1; G1 January in Stage 2 | ChatGPT #9 |
| 25 | Units-mode six-step order | ChatGPT #10 |
| 26 | Tax spread final fallback and exact sum | ChatGPT #11 |
| 27 | `ramp_linear` e = s step; e < s rejected | ChatGPT #13 |

**Also updated for consistency:** §0.2 Tax row; §0.3 D13 note; glossary (ECL, both turnover taxes); §6.1 register; §6.4; §6.5; §6.10; AC-40 to AC-52; §12.2 vectors (BD monthly VAT, ramp); §12.3 edge cases; §12.4 (G1-BD, G2, G2-F, G3); §12.8; §13.3; FD-34 source line (decision unchanged); §15 (O-11, O-28, new O-29, O-30); §16 (P3B-01, P3B-04, P3B-06); §17 #11; revision 3 row annotated; §20 "Revision 4" table.

**Golden values.** No published G1, G2 or G3 value changed:
- G1 January 800.00 and February 1,752.00 / 123.20 re-checked under the new domain.
- G2 July inventory values reproduced by the new step order.
- G3 April 401.12, 120,122.73 and 1,338.56 re-checked per invoice line.
- One new value is published: G3 June 2027's collection of April's hourly invoices, 19,855.45.

---

## 4. VAT conclusion

**What the spec relied on.** sources-D-E-F-J E-21 quotes the primary texts: the Finance Bill 2026 and NBR's VAT Instruction of 11 Jun 2026, s.64 as substituted. They say: one return per three tax periods, due 15 days after; and s.64(3), "one-third of the total tax payable for the previous three tax periods shall be deposited… within 15 days after the end of the tax period". The enacted FA 2026 PDF could not be machine-read. The ⅓ reading was therefore from the bill text, and the third-month true-up was "our reading".

**What PwC says** (fetched today, page reviewed 31 Jul 2026): quarterly returns within 15 days of the quarter end; "required to deposit output VAT within the 15 days following the quarter-end"; monthly filing optional, "by the last day of next month". **It does not mention ⅓ instalments.** Claude's concern is accurate about PwC. PwC and the bill text disagree on the instalments, and it is unverified which version was enacted.

**What happened next** (news, secondary; gazette not read):
- NBR considered reversing quarterly returns after VAT collections fell about 20% in July–August (TBS via VATupdate, 3 Sep 2026).
- The Cabinet approved the draft VAT & SD (Amendment) Ordinance 2026: returns "within 15 days of the end of each tax period" instead of after every three tax periods; 20 days for government bodies, banks, insurers and nil filers (Dhaka Tribune, 28 Sep 2026).
- The Ordinance was published in the gazette on **14 Oct 2026**, restoring monthly returns (The Daily Star, 16 Oct 2026).
- NBR extended the July–September 2026 filing deadline to **25 Oct 2026** without interest or penalty (TBS, 15 Oct 2026).

**V1 default (applied).**
1. **Monthly settlement for every BD tax period:** net VAT of month m paid in m+1. This is the law going forward per the Ordinance, and SECONDARY-VERIFIED.
2. **July–September 2026**, the only window the quarterly regime could affect, is also settled monthly by assumption and labelled. For a steady or growing business, monthly pays no later than either quarterly reading, so it is the conservative cash assumption. A dated quarterly option is LATER: it affects only months that are already past.
3. **O-11 stays open**, rewritten: read the gazetted Ordinance (new s.64 wording, first tax period, payment with the return); establish how July–September 2026 was actually settled.
4. **VAT turnover tax:** 4% of turnover until a notified fixed amount is entered (PwC). R3 holds as the interim rule (O-30).

**Elsewhere:** `requirements/M01-engine-review-page.html` (Tax row) and `REVIEW-what-we-decided.html` / `M01-REVIEW-PACKET.md` still say "quarterly VAT with ⅓ instalments (current law)". They were not edited; refresh them at the next republish.

---

## 5. Proposed decision changes (founder decisions; not applied)

Each item below would reverse an earlier recorded choice, so under D14 it is not applied. A recommendation is given for each.

**PD-1 · Compute on the server only in V1.** (Claude #5(a), Gemini #3)
- *Change:* Drop the browser Web Worker preview (§0.1 item 11; §10.1 preview target), the runtime browser-hash comparison (M01-7.47), the nightly three-browser report (M01-7.47a, AC-14a) and the custom `pow`/`exp`/`log` library (M01-7.45, O-28).
- *Keep:* The engine package stays pure TypeScript with no Node built-ins (M01-10.1), so a browser preview can return later without a rewrite. A Node upgrade is treated like an engine-version change: re-run the golden hashes.
- *Reverses:* "own **isomorphic** TypeScript engine" (DECISIONS, carried from revision 2) for V1's runtime, and §7.9's cross-runtime design.
- *Cost saved:* a maths library and its audit, a worker bridge, a cross-browser CI job and a class of "hash differs" defects.
- *Risk:* slider and preview latency depends on a server round trip. §10.1's 800 ms server target already exceeds the 100 ms preview target, so live sliders would need debouncing.
- **Recommendation: accept.**

**PD-2 · Build in vertical slices, each ending with a runnable end-to-end model.** (ChatGPT #14, Claude #5)

| Slice | Contents | Exit gate |
|---|---|---|
| A. Ledger and a minimal model | Kernel (rounding, calendar, days); chart of accounts; posting framework; opening balances; `revenue.direct`, `opex.fixed`, a basic salary roster; generic flat tax; three statements with both cash-flow methods; identities; operation bus (manual actor first); server compute; snapshot undo (if PD-3) | Ledger fixture L1 exact, plus a 12-month Blank model hand-checked by a BBA reviewer |
| B. SaaS | Subscriptions (plans, churn, moves, setup fees, deferral), acquisition, per-customer and payment-fee costs, capacity headcount, assets and depreciation, equity, SAFE interface, funding gap | G1 January, then G1 60 months, then G1-V1 |
| C. Services | Billable hours with demand cap, contracts (straight line, % complete, milestones), contractors, bad debts and timing profiles, bonus and commission, credit line (prior close), generic sales tax, dividends, disposal | G3 |
| D. Retail | Value-mode inventory (FD-35 default), then units mode; unit sales with markup or margin; BD tax pack MUST parts; BD monthly VAT; festival bonus; term loan | G2-V, then G2 |
| E. Blank, then the AI layer | Custom inputs and lines in the full palette; then chat and MCP on the same operations (D9) | AC-10, AC-28, AC-37 to AC-39 |
| After the first release | SHOULD items kept at re-baseline; G1-BD; PD-4 items | — |

- Services comes before retail because it needs only the generic tax pack, while retail needs the BD tax and VAT packs.
- *Reverses:* §0.3's stage table and its milestone mapping (D4's dates, already void under D13).
- **Recommendation: accept**, and set dates per slice from the founder's real weekly hours (D13).

**PD-3 · Undo by stored snapshots, not computed inverse operations.** (Claude #5(b))
- *Change:* Store the full model document (JSON, typically tens to hundreds of KB) for each committed version. Undo = commit the previous version's document as a new version. "Revert this AI conversation" = restore the document before the run; if a manual change came after it, show it and ask.
- *What goes:* M01-9.9's "every operation stores its inverse" and §9.7's `inverse` field. Writing a correct inverse for each of ~30 operation types (bulk edits, template instantiation, soft deletes) is a large, bug-prone surface.
- *What stays:* M10 (undo returns the original hash) becomes trivially true; replay (M01-7.48) still uses the forward log.
- *Reverses:* the inverse-operation design of §9.7 and §9.9 (and `ai-architecture.md`). D3's one-click undo is kept. M12 owns the final UX.
- **Recommendation: accept**, with linear undo semantics in V1.

**PD-4 · Python differential to LATER; StrykerJS score gate to SHOULD.** (Claude #5(c))
- *Change:*
  - The separate Python implementation (§12.6, Stage 5) moves to after the first release.
  - The hand-written domain-mutant catalogue (§12.6: deferred revenue to receivables, sign flips, reactivation not billed, setup fee kept after churn, and so on) stays MUST as ordinary unit tests.
  - StrykerJS runs nightly as a report; its ≥ 80% score gate becomes SHOULD.
- *Why:* The independent oracle that matters most is already in the plan. The BBA reviewers build G1–G3 in Excel from the spec, without seeing code: different people and a different tool. A Python port written by the same AI from the same spec is the weaker oracle. Identities (now with per-rule ID-13 tests), metamorphic and property tests carry the rest.
- *Reverses:* DECISIONS "Rejected critique points" (keeping the N-version Python reference and Stryker) and §17 #17.
- **Recommendation: accept**, with a condition: reinstate the differential before any "accountant-grade" or "bank-ready" claim (D5).

**PD-5 · Confirm: Bangladesh VAT default back to monthly settlement.** (Claude's concern, #3)
- *Change (applied, because the law changed):* Monthly settlement is the MUST default; the quarterly ⅓ rule is LATER and dated to July–September 2026.
- *Reverses:* Revision 3's "quarterly with ⅓ instalments is the default", which the review packet listed as "already decided". It was a spec revision after an external review, not a DECISIONS entry. The law it relied on was reversed by the Ordinance gazetted on 14 Oct 2026, so the default follows the law (rule-pack principle, E-01).
- **Recommendation: confirm.** Refresh the HTML review pages.

**PD-6 · Optional: default timing of forecast bad debts.** (Claude #7, ChatGPT #1)
- *Choice:* (a) at invoicing, labelled as a planning approximation (applied; G3 unchanged); or (b) when overdue (incurred-loss timing, matching IFRS for SMEs Section 11; G3 April bad debt would become $258.40 instead of $1,061.12, and the January to March values change too).
- **Recommendation: (a)** for V1. It is conservative for a forecast, the annual totals are equal, and (b) ships as the [SHOULD] option for founders who want statutory timing.

---

## 6. Sources used in this triage

- Spec revision 3 as reviewed: `M01-REVIEW-PACKET.md`; sources-D-E-F-J E-21, E-24, F-05; sources-B-C-H B-18.
- PwC Worldwide Tax Summaries, *Bangladesh: Other taxes*, last reviewed 31 Jul 2026: https://taxsummaries.pwc.com/bangladesh/corporate/other-taxes
- The Daily Star, "Govt restores monthly VAT returns", 16 Oct 2026: https://www.thedailystar.net/business/economy/news/govt-restores-monthly-vat-returns-4299721
- Dhaka Tribune, "Cabinet clears draft VAT law requiring returns…", 28 Sep 2026: https://www.dhakatribune.com/bangladesh/420915/cabinet-clears-draft-vat-law-requiring-returns
- TBS, "NBR extends VAT return filing deadline to 25 October", 15 Oct 2026: https://www.tbsnews.net/nbr/nbr-extends-vat-return-filing-deadline-25-october-1573951
- VATupdate (from TBS), "Bangladesh may reverse quarterly VAT returns after sharp revenue drop", 3 Sep 2026: https://www.vatupdate.com/2026/09/03/bangladesh-may-reverse-quarterly-vat-returns-after-sharp-revenue-drop/
- VATupdate, "Finance Bill 2026: quarterly VAT returns and advance tax payment proposal", 2 Jul 2026: https://www.vatupdate.com/2026/07/02/finance-bill-2026-quarterly-vat-returns-and-advance-tax-payment-proposal/
- Dhaka Tribune op-ed, A. Zaman, "The case for revisiting VAT timing", 18 Sep 2026 (says VAT "is now paid within 15 days of the end of each quarter"; its 35% figure is India's QRMP scheme): https://www.dhakatribune.com/opinion/op-ed/420049/the-case-for-revisiting-vat-timing
- IFRS Foundation, *September 2024 IFRS for SMEs Accounting Standard update* (incurred-loss model retained): https://www.ifrs.org/supporting-implementation/2015-ifrs-for-smes-supporting-materials/sme-updates/2024/september-2024-ifrs-for-smes-accounting-standard-update/
- Deloitte DART, ASC 606 roadmap §11.10, "Recognition of revenue related to options that do not expire": https://dart.deloitte.com/USDART/home/codification/revenue/asc606-10/roadmap-revenue-recognition/chapter-11-customer-options-for-additional/11-10-recognition-revenue-related-options
- IFRS 15.B46, German official text (NWB database, seen via search summary only): https://datenbank.nwb.de/Dokument/635018_B46/

**Not verified:**
- the gazetted Ordinance text;
- the enacted FA 2026 s.64(3);
- the English IFRS 15.B44–B46 text;
- IFRS for SMEs 13.16, 13.18, Section 11 and Section 23 paragraph text;
- the SMEIG paper cited by Claude #4;
- ChatGPT's §23A paragraph citations.
