# Module 2 review #1 (pasted by the founder on 2026-10-23; the source model wasn't stated)

1. **Major · M02-3.3, M02-3.7; §8.2 Q15–Q17; §8.6 sections 7–8 · The team is counted twice.**
   - **Finding:** The team switches on at Q15/Q16, when its last required value is filled, but the snapshot spend line switches off only at Q17. That snapshot already includes salaries, so between Q15 and Q17 salaries count twice and the runway shown is too short. Q17's "decide later" row says the team stays off until then, which contradicts M02-3.3.
   - **Fix:**
     - When the roster switches on, the snapshot becomes "spend not yet itemised = your total − roster cost", shown as its own labelled line with both numbers. Alternatively, keep the roster off until Q17 and say so in M02-3.3.
     - Add a test that total monthly cost is unchanged by the Q15 batch.
2. **Major · §9 #9 A-HIRE-TIMING, #10 A-BURN-MULTIPLE; BM-09 · Burn-multiple thresholds aren't stage-aware.**
   - **Finding:** 2× (warning) and 3× (critical) apply at every stage. Sacks says seed "might sit around 3" and about 2 after Series A, so a normal seed model gets a critical warning. And when net new ARR ≤ 0 the metric is null, so the detectors go silent in the worst case.
   - **Source:** Sacks, "The Burn Multiple" (https://sacks.substack.com/p/the-burn-multiple-51a7e43cb200).
   - **Fix:**
     - Make the thresholds stage-aware: pre-revenue off; pre-Series A warns at 3×; post-Series A warns at 2× and is critical at 3×.
     - When net burn > 0 and net new ARR ≤ 0, fire a "burning without ARR growth" card (Finioo policy).
3. **Major · §9 #4 A-CAC-PAYBACK; BM-05, BM-06 · CAC-payback threshold and segment.**
   - **Finding:**
     - (a) With no segment set, the threshold is 24 months, attributed to Skok. Skok's guideline is "less than 12 months"; "around 20 months" describes enterprise land-and-expand, and 24 months is his worked example at 0.5 efficiency.
     - (b) No input captures the customer segment, so Bessemer's thresholds can never be chosen.
     - (c) The B2B thresholds also apply to B2C, while A-CHURN is off for B2C for lack of a source.
   - **Sources:** Skok, SaaS Metrics 2.0 (https://www.forentrepreneurs.com/saas-metrics-2-definitions-2/); Bessemer, Scaling to $100 Million (https://www.bvp.com/atlas/scaling-to-100-million): SMB <12, mid-market <18, enterprise <24.
   - **Fix:**
     - Add input S-B12, "Typical customer: SMB / mid-market / enterprise" (asked in Q08 for B2B and Hybrid).
     - Use 12 months when no segment is set.
     - Turn A-CAC-PAYBACK off for B2C until P3B-18 is sourced.
     - Rewrite BM-06 with the quotes.
4. **Major · §9 #1, #4, #5, #8 (fixes using S-P06 price changes); #6 (annual-share fix) · Fixes with no demand response.**
   - **Finding:**
     - Price-raise fixes change only price, so payback, runway and LTV:CAC always improve; the model never lowers conversion or raises churn.
     - A-CHURN's annual-share fix improves GRR only by how much lower annual renewal churn (S-R02) is than monthly churn, and S-R02 is a blank input the AI would have to propose without a source.
   - **Fix:**
     - For every price fix, show a break-even card ("better unless conversion falls more than X% or churn rises more than Y pts"), labelled "assumes no change in conversion or churn".
     - Allow the annual-share fix only when the founder has entered S-R02 personally.
5. **Major · §6 Default alive; §2.4 Bootstrap hero; FD-40; O-M02-02 · The Bootstrap hero is blank on day one.**
   - **Finding:** Graham's test uses "revenue growth … over the last several months". The spec uses trailing-3-month costs and trailing CMGR, which don't exist before actuals (LastClose) or pre-revenue (CMGR is null on a zero base).
   - **Source:** Graham, "Default Alive or Default Dead?" (https://www.paulgraham.com/aord.html).
   - **Fix:**
     - Add input S-R06, "Revenue growth over the last 3–6 months" (a founder fact, as a Q07 follow-up), used until three months of actuals exist.
     - Pre-revenue models show runway as the hero, with "default alive needs revenue".
     - Specify this in O-M02-02 before FD-40.
6. **Major · FD-45; §3.5 acq.organic; S-A04 · Organic growth on all users compounds without limit.**
   - **Finding:** New organic users mostly land in free and join next month's base. When organic % exceeds the free leave rate, growth is exponential, and so is hosting. This is the PoC's M-1 failure, and the saturation cap is only SHOULD.
   - **Fix:**
     - Base organic growth on paying customers by default, with "all users" as an option.
     - Make S-A10 (the saturation cap) required when the base includes price-0 plans.
     - Add a guardrail when organic % exceeds the free leave rate.
7. **Major · §3.3 payment channels; S-P12; FD-47; P3B-10 · One fee rate per channel can't represent app-store fees.**
   - **Finding:** Apple charges 15% under the Small Business Program (≤ $1M proceeds) and a reduced rate after a subscription's first year. Google charges 15% (or "10% + 5% billing fee" in some markets) on auto-renewing subscriptions.
   - **Sources:** Apple Small Business Program (https://developer.apple.com/app-store/small-business-program/); Google Play service fees (https://support.google.com/googleplay/android-developer/answer/112622).
   - **Fix:**
     - Add an engine gap (EG-14): a per-channel fee for the first year and one after it, by subscriber tenure.
     - FD-47 option (b) for store fees: propose the official rates with their URLs and a "programme and market dependent" note. BD VAT stays option (a).
8. **Major · §3.3 plan items; S-P03; §2.2 · B2B annual contracts billed monthly can't be modelled.**
   - **Finding:** The billing period R also decides churn timing. A 12-month commitment billed monthly is therefore impossible, and named contracts (SHOULD) don't fit cohort plans.
   - **Source:** M01 §4.1.4.
   - **Fix:**
     - Add an engine gap (EG-15): separate `commitment_months` (when churn can happen) from `billing_period_months`.
     - Add it to the B2B preset and to Q09 ("Do customers commit for a year but pay monthly?").
9. **Major · S-X02; FD-44 (a) · Seat growth also inflates new customers.**
   - **Finding:** The growth spec on `seats_per_account(t)` is indexed by calendar month, not cohort, so later sign-ups land with the grown seat count. That overstates new MRR and misstates NRR.
   - **Source:** M01 B-22.
   - **Fix:**
     - Make FD-44 (b) (EG-03, expansion % of opening MRR) the MUST B2B expansion route.
     - Keep seats per account fixed at landing in V1, and label seat growth "applies to all customers including new" until seats by customer age exist (LATER).
10. **Major · §8.2 Q03, Q09, Q11, Q14, Q18; M02-8.2 · The interview breaks its one-question-per-turn rule.**
    - **Finding:** Q14 asks four things and repeats Q08's channel question. Q11 asks trial and free leave rates together. Q18 asks four things. Voice mode allows about 15 words.
    - **Fix:**
      - Split Q14 into Q14a (cloud bill), Q14b (per-customer tools) and Q14c (support, B2B only), and move the channel fees into Q08's follow-up.
      - Split Q11 into trial and free, and Q18 into "raised so far" and "planned raise".
      - Recount the questions, and keep the L1 count honest.
11. **Major · §3.4 financing.planned_round; §3.6; §10.1; M02-10.1 · A closed priced round has no home in Main.**
    - **Finding:** The priced-round component lives only in the "Planned raise" scenario. G1's Series A is booked in Main "because it is a fixed test event", but M02-10.1 requires G1 from template inputs only. Adopting a scenario is SHOULD in M01, so T-M02-02 has no path, and persona A2 ("operating after a raise") is unsupported.
    - **Fix:**
      - Ship `financing.closed_rounds` (an equity issue in Main, off).
      - Add an operation that moves a planned round into it when the founder confirms the round closed.
      - Map G1's Series A to it.
12. **Major · §2.4, §7.1 Gauge safe line; §8.5 L1; §9 #1 A-RUNWAY · Three runway signals.**
    - **Finding:** The gauge's safe line is at 6 months, §8.5 draws a 9-month safe line, and A-RUNWAY says <12 months is critical and <18 a warning. A founder with 10 months sees both "safe" and "critical" on the same screen.
    - **Fix:** One policy set. Either gauge bands at 12 and 18 months with a separate 6-month raise-by tick, or align A-RUNWAY to the gauge. Fix "9-month" in §8.5.
13. **Major · §0.2, §7, §9 MUST rows · The MUST surface is too big for a solo side project.**
    - **Finding:** It includes three presets, three Home layouts, tornado and scenario-compare charts, the cap-table view, an AI-drafted investor update, PNG/CSV deck exports and 10 MUST detectors. The Operate Home and the investor update also depend on actuals (M10).
    - **Fix:**
      - Move to SHOULD: the Operate Home, the investor update (until M10), TornadoChart, TimelineChart, deck PNG export, and A-FX.
      - Fold Hybrid into B2B with the free and trial toggles (FD-38).
      - Ship A-RUNWAY, A-RAISE-TIMING, A-DEFAULT-ALIVE and A-CAC-PAYBACK first.
14. **Minor · §9 #5 A-LTV-CAC; BM-07; §6 LTV row · LTV:CAC threshold.**
    - **Finding:** Skok's 3× applies to LTV without the gross-margin adjustment, and to gross margin ≥ 80%. The equivalent on gross-margin-adjusted LTV is 3 × GM%, not a fixed 2.4. The unadjusted variant isn't displayed anywhere.
    - **Source:** Skok, Detailed Definitions.
    - **Fix:** Use 3 × GM% when GM ≥ 80%. Below that, show "Skok's rule assumes ≥ 80% gross margin" with no pass or fail.
15. **Minor · BM-01, BM-02; M02-5.5; A-CHURN · Retention benchmarks exclude this template's main users.**
    - **Finding:** SaaS Capital's 2025 figures (NRR 101%, GRR 91%) exclude companies under $1M ARR. Its <$12k ACV band has a median GRR of 90%, so the floor flags about half of SMB companies.
    - **Source:** https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf
    - **Fix:**
      - Label the sample "companies with ≥ $1M ARR".
      - Word A-CHURN as "below the median-company floor" when ARR < $1M or ACV < $12k.
16. **Minor · S-B05; §8.2 Q04 · No question sets the plan start month.**
    - **Finding:** S-B05 is required with no default and is mapped to Q04, but Q04 asks when revenue started.
    - **Fix:** The mapper sets S-B05 to next month, with provenance "derived", shown on the ChangeCard. The revenue start month stays in S-B09.
17. **Minor · §0.1 item 4; §8.5 L1 · "Runway after three answers" actually takes seven (Q01–Q07).**
    - **Fix:** Say "about seven short answers", or move Q01 and Q02 after L1, with the preset defaulting to B2B until Q08.
18. **Minor · §3.4 revenue.snapshot; §7.1 · The snapshot revenue doesn't feed MRR or ARR.**
    - **Finding:** At L1 the Raise Home shows "ARR (run-rate)" as 0 or n/a.
    - **Fix:** Mark the snapshot `recurring = true` and count it in MRR as a labelled snapshot item, or hide ARR until L2.
19. **Minor · §10.2 G1-B2C · Store-fee timing is ambiguous.**
    - **Finding:** The arithmetic all checks, but the worked values expense the store fee in the billing month (February), while M01's trigger "when the channel deducts its fee" could be read as the payout month (March).
    - **Fix:** State: "store fees are expensed and deducted from the store receivable in the billing month; cash arrives net in the payout month".
20. **Minor · §4.4 S-V05; S-P10 · Trials shorter than a month disappear from user counts.**
    - **Finding:** They use the sign-up → paid lag form, which bypasses the trial plan, so the users drop out of user totals, the hosting base and the FunnelChart.
    - **Fix:** Count lag-form users as trial users during the lag, or document the gap.
21. **Minor · §4.12; §2.2 BD B2B · No warning about VDS/TDS withholding.**
    - **Finding:** VAT and income tax deducted at source by Bangladeshi corporate customers can take a large share of each invoice's cash. M01 lists withholding (E-28) as LATER.
    - **Fix:** For BDT models with a bank-transfer share > 0, show "VDS/TDS not modelled: cash from corporate customers may be lower than invoiced".
22. **Minor · §3.3 plan items · No mapping for weekly plans.**
    - **Fix:** A note on S-P02: a weekly plan goes in `spare_1` at price × 52 ÷ 12 with R = 1, with weekly churn converted to monthly by compounding.

**Concern about a decided item:** the monthly BD VAT settlement. PwC's summary (read 22 Oct 2026) still describes quarterly as the default with a monthly option. Confirm the ordinance's gazette or NBR text before the BD default changes again.
