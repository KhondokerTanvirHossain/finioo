# Module 2 multi-AI review: triage (D14)

| | |
|---|---|
| **Date** | 23 Oct 2026 |
| **Input** | `M02-review-1.md`: 22 findings and one concern about a decided item, from Claude.ai. The reviewer saw `M02-REVIEW-PACKET.md` (spec revision 1) |
| **Binding** | `DECISIONS.md`: D2 revised, D9, D11, D12 (Module 1 accepted), D13 (side project), D14 (triage rules). FD-38 to FD-47 are not decided, so findings may change their recommendations |
| **Spec changed** | `requirements/M02-saas-template.md`, now revision 2. Its §15 maps every finding to its outcome |
| **Not changed** | `M01-engine.md` (new engine gaps go to M02 §12.1 as EG-14 to EG-17, plus a retag of EG-03), `DECISIONS.md`, the formula sources, the review packet. Nothing committed |

**Classes (D14).** **VALID**: applied. **PARTLY VALID**: the problem is real, but the fix differs from the reviewer's or is only partly applied. **WRONG**: rejected, with the reason. **OUTDATED**: contradicts a recorded decision. **DECIDED**: reopens a decided item, so it is not reopened. Each point was checked against the revision-1 text and M01 revision 5; arithmetic was recomputed; cited sources were re-read on 23 Oct 2026 where reachable (§6).

---

## 1. Summary

| Class | Count | Items |
|---|---|---|
| VALID | 21 | #1–#12, #14–#22 |
| PARTLY VALID | 1 | #13 |
| WRONG | 0 | — |
| OUTDATED | 0 | — |
| DECIDED | 1 | The BD VAT concern |
| **Total** | **23** | 22 findings + 1 concern |

This review was unusually accurate: every factual claim that could be checked held, apart from small overstatements noted under #2, #6 and #15. No finding was rejected.

**Biggest results**
1. **Salaries were counted twice** between the team question (Q15) and the costs question (Q17), and checking it showed that the same thing happened at L2 with ad spend and the cloud bill. The snapshot spend now becomes a labelled remainder in every itemising batch, so the start-month total cost never changes (M02-3.7, T-M02-07).
2. **Two thresholds were misquoted from their sources.** CAC payback without a segment used 24 months; Skok's guideline is "less than 12 months", and 24 is a worked example. The burn multiple warned at 2× for every stage, while Sacks puts a seed company at about 3×. The quote in `sources-B-C-H.md` H-21 ("above 24 months … aim to improve") was not on Skok's page on 23 Oct 2026 (O-M02-10).
3. **Two B2B shapes could not be modelled:** an annual commitment billed monthly (EG-15, MUST) and seat growth that does not also inflate new customers (EG-03 retagged MUST; EG-16 LATER).
4. **App-store commission now has primary sources** (Apple and Google pages, 23 Oct 2026). Rates are proposed, never pre-filled; a tenure-based rate needs EG-14.
5. **Scope:** Hybrid folds into B2B; the MUST detectors drop from ten to six rows; Operate Home, TornadoChart, deck PNG and A-FX become SHOULD. The investor update stays MUST because D2 lists it, and is proposed for SHOULD as PD-M02-1.

---

## 2. Triage, finding by finding

Each entry gives the revision-1 spec text, the check, the source check, the class and the action.

**#1 · Major · M02-3.3, M02-3.7; §8.2 Q15–Q17; §8.6 · The team is counted twice.**
- *Spec text:* M02-3.3: "A component is switched on in the same operation batch that fills its last required input". M02-3.7: "When the detailed components are switched on, the same batch switches the matching snapshot line off". Q17 targets: "switches `opex.current_spend` off (M02-3.7)"; its "decide later" row: "the snapshot spend line stays on and the team and cost lines stay off". §8.6 switches `people.team` on in section 7 and the snapshot spend off in section 8.
- *Check:* Confirmed. S-O01 is "Everything you pay in a month", so it already holds today's salaries. The roster switches on at Q15 (its last required values, S-T01 and S-T02), while `opex.current_spend` stays on until Q17: the salaries are in both. Q17's "decide later" row contradicts M02-3.3 (the team is already on by then). **The same defect exists at L2**, which the reviewer did not mention: `acq.paid` (today's ad spend, S-A01) and `cogs.hosting` (the cloud bill, Q14) switch on while the snapshot spend still contains them.
- *Example:* S-O01 = 25,000; CEO and CTO at 7,000 each with 10% burden = 15,400. Revision 1 between Q15 and Q17: start-month cost 40,400. Revision 2: 25,000 (team 15,400 + remainder 9,600).
- *Class:* **VALID.**
- *Action:* The reviewer's first option, extended to every cost part. M02-3.7 now sets the snapshot to the remainder `R = S-O01 − Σ start-month amounts of the switched-on cost lines` in every itemising batch, labelled with both numbers; R ≥ 0 with a warning; the line switches off when the founder says the costs are complete. R is a value set by the answer mapper and the form (D9), not a formula, so no engine gap. The reviewer's alternative (keep the roster off until Q17) was rejected: a founder who never finishes Q17 would never get a headcount plan. T-M02-07 adds the vectors above, plus ad spend.

**#2 · Major · §9 #9, #10; BM-09 · Burn-multiple thresholds are not stage-aware.**
- *Spec text:* A-HIRE-TIMING: "burn multiple is > 2 … 2×: 'suspect' from 2 (BM-09, Sacks)". A-BURN-MULTIPLE: "> 2 (warning), > 3 (critical) … null when net new ARR ≤ 0".
- *Check:* Confirmed: one threshold set for every stage, and a null metric means silence exactly when the company burns without growing. Small overstatement: a seed model at exactly 3× got a warning in revision 1, not a critical; above 3× it got a critical.
- *Source check:* Sacks, "The Burn Multiple" (23 Apr 2020), re-read: "For venture-stage startups, these are reasonably good rules of thumb"; "a seed stage company might have a Burn Multiple of 3 because it just started selling. After the Series A, it might drop to 2"; "if the startup is pre-revenue, net new ARR will be zero so the ratio will not even compute". The bands are an image and could not be re-read; the transcription in sources-B-C-H H-24 stands. The reviewer's "might sit around 3" is a paraphrase of the seed sentence.
- *Class:* **VALID.**
- *Action:* A-BURN-MULTIPLE off pre-revenue; before a Series A it warns above 3×; after a Series A it warns above 2× and is critical above 3×. A new input, S-B13 (funding stage), is derived from Q18a, and M02-9.4 advances the stage by month when a priced round closes in the scenario. A-HIRE-TIMING uses the same stage levels. New card A-BURN-NO-GROWTH [MUST]: net burn > 0, opening ARR > 0 and net new ARR ≤ 0, labelled Finioo policy. Applied to BM-09, §6, FD-46 and T-M02-09.

**#3 · Major · §9 #4; BM-05, BM-06 · CAC-payback threshold and segment.**
- *Spec text:* A-CAC-PAYBACK: "SMB 12, mid-market 18, enterprise 24 months (BM-05); no segment set: 24 (BM-06)". BM-06: "Aim < 12 months (2009); ~20 months 'common'; > 24 'should aim to improve'". There is no segment input in §4. The detector was MUST for every preset, while A-CHURN was "B2C: off until a source exists".
- *Check:* (a) through (c) all confirmed against the text.
- *Source check:* Skok, "SaaS Metrics 2.0 – Detailed Definitions", re-read: "we suggest that Months to Recover CAC should be less than 12 months"; "That guideline was written back in 2011"; "In many enterprise businesses, where there is a Land and Expand model, Months to recover CAC can be around 20 months, and the model works fine"; "As Sales Efficiency drops to 0.5, your Months to recover CAC increases to 24 months". **The phrases "quite common to see very healthy SaaS businesses" and "above 24 months … aim to improve", which sources-B-C-H H-21 quotes, were not found on the page.** They may come from an older version of the page; either way, revision 1's 24-month default rested on them. Bessemer, "Scaling to $100 Million", re-read: "SMB-focused accounts, you should target CAC payback <12 months"; mid-market "<18 months"; enterprise "<24 months". The page gives no contract-value cut-offs for the segments.
- *Class:* **VALID.**
- *Action:* New S-B12 (typical customer segment, Q08c, B2B; the founder chooses, because Bessemer gives no cut-offs). No segment: 12 months, the threshold both sources agree on. A-CAC-PAYBACK is off for B2C (SHOULD after P3B-18), and B2C payback has no threshold line. BM-05 and BM-06 are rewritten with the quotes. O-M02-10 asks for the source file to be corrected.

**#4 · Major · §9 #1, #4, #5, #6, #8 · Fixes with no demand response.**
- *Spec text:* A-RUNWAY (d) "a `price_change` on new customers"; A-CAC-PAYBACK "Price + x% on new customers (S-P06)"; A-LTV-CAC "price (S-P06)"; A-CHURN "Raise annual-plan share (S-A09)"; S-R02 "Blank … P / D".
- *Check:* Confirmed. In the engine, price, CPA, conversion and churn are independent inputs, so a price rise simulated alone always improves runway, payback and LTV. A-CHURN's annual-share fix improves GRR only by the gap between S-R02 and S-R01's compound equivalent. S-R02 has no shipped benchmark, so an AI-proposed S-R02 would decide whether the fix helps.
- *Class:* **VALID.**
- *Action:* M02-9.2 adds a break-even line to every price fix: "Better unless new paying customers fall by more than X% or churn rises by more than Y points", found by M08 goal seek on the fix scenario and labelled "assumes no change in conversion or churn". M02-9.3 offers annual-share fixes only when S-R02 was entered by the founder (provenance `user`), in A-CHURN and A-CAC-PAYBACK.

**#5 · Major · §6 default alive; §2.4; FD-40; O-M02-02 · The Bootstrap hero is blank on day one.**
- *Spec text:* §6: "Expenses flat at the trailing-3-month level, revenue at trailing CMGR (3–6 months)". §6 growth rates: CMGR "null on a zero base".
- *Check:* Confirmed. A new model has no trailing months before the start month (actuals arrive only with LastClose), and pre-revenue CMGR is null. The Bootstrap hero therefore had no value for every new model.
- *Source check:* Graham, "Default Alive or Default Dead?", re-read: "Assuming their expenses remain constant and their revenue growth is what it has been over the last several months, do they make it to profitability on the money they have left?" The essay gives no rule for pre-revenue companies.
- *Class:* **VALID.**
- *Action:* New S-R06: MRR 3 to 6 months ago, a founder fact asked in Q07b after L1; the answer mapper derives the CMGR. Until three months of actuals exist, the test uses start-month costs held flat and start-month MRR growing at that CMGR. Pre-revenue, or with S-R06 blank, the hero falls back to runway with "Default alive needs revenue growth to test". This is specified in O-M02-02 for M05 and in FD-40.

**#6 · Major · FD-45; §3.5; S-A04 · Organic growth on all users compounds without limit.**
- *Spec text:* §3.5: "`acq.organic` | Opening customer base | All users including free (FD-45, EG-02)". S-A10, the saturation cap, is SHOULD.
- *Check:* Confirmed by the roll-forward. With organic rate o on all users U, a share s of new users entering `free`, and free users leaving at l and converting at v (plus free → trial), free users change by about `o × s × U − (l + v) × F` a month. With U ≈ F, that is exponential when `o × s > l + v`. The reviewer's "organic % exceeds the free leave rate" is the same idea, approximated. Example: o = 8%, s = 70% → 5.6% a month in, against l + v = 3% + 1% = 4% out, so free users and hosting grow about 1.6% a month for ever. This is the PoC's M-1 failure, which M02 §13.2 claims to fix.
- *Class:* **VALID** (with the guardrail condition made exact).
- *Action:* Organic is based on paying customers by default. "All users" is offered only with S-A10 filled (required then; if the cap is cut, the option goes with it), together with the exact guardrail. G1 has no free plan, so no G1 value changes, and G1-B2C has no organic channel. Applied to §0.2, §3.4, §3.5, S-A04, S-A10 and FD-45.

**#7 · Major · §3.3; S-P12; FD-47; P3B-10 · One fee rate per channel can't represent app-store fees.**
- *Spec text:* S-P12: "fee rate … **No store or card default ships**"; FD-47 recommended (a), no defaults until P3B-10 is read.
- *Source check (primary, 23 Oct 2026):*
  - Apple Small Business Program: "a reduced commission rate of 15% on paid apps and Apple In-App Purchases" for developers with up to $1M in proceeds in the prior calendar year; past $1M in the current year, "the standard commission rate will apply to future sales".
  - Apple auto-renewable subscriptions: "During a subscriber's first year of service, you receive 70% of the subscription price … After a subscriber accumulates one year of paid service, your net revenue increases to 85%". Free trials are excluded from paid days; Small Business Program members get 85% "regardless".
  - Google Play service fees: "15% for automatically renewing subscription products" in most markets. In the EEA, UK and US from 30 Jun 2026, and in Australia and Japan from 30 Sep 2026, auto-renewing subscriptions pay 10% plus a 5% billing fee. Alternative billing in South Korea and India is the standard rate "reduced by 4%".
- *Check:* The reviewer is right on both stores, and "in some markets" is now specific. Apple's standard rate depends on subscriber tenure, which one `fee_rate` per channel (M01 §4.1.4a) cannot express. For a Small Business Program member it is a flat 15%, which is persona A's usual case and matches G1-B2C's fixture.
- *Class:* **VALID.**
- *Action:* BM-20 (Apple) and BM-32 (Google) ship as VERIFIED proposal bands, never defaults; BM-33 keeps payout lag, refunds and tax remittance on P3B-10, which is narrowed. FD-47 gains option (c), now recommended: store commission proposed from these pages with "programme and market dependent"; BD VAT stays (a). **EG-14 [SHOULD]**: a per-channel rate after 12 paid months, with the fallback of one rate or a dated step to a blended rate. SHOULD rather than MUST because a founder below $1M of store proceeds is on a flat 15%.

**#8 · Major · §3.3; S-P03; §2.2 · B2B annual contracts billed monthly can't be modelled.**
- *Spec text:* M01 §4.1.4 `churn_rate`: "On plans with R > 1, churn happens **only at renewal**"; `billing_period_months` R: "Billed in advance for R months in the first month of each term". M02 S-P03: billing period is "Definitional".
- *Check:* Confirmed. R sets both the billing cadence and the churn, move and price-change timing, so a 12-month commitment billed monthly is either R = 12 (cash overstated: a year billed upfront) or R = 1 (renewal churn spread over every month). Named contracts, `revenue.contracts`, are SHOULD and do not roll forward cohorts.
- *Class:* **VALID.**
- *Action:* **EG-15 [MUST]**: `commitment_months` C separate from R (C a multiple of R, default C = R, so no existing model changes). Churn, moves, EG-03 expansion and price changes act at the end of each commitment; billing and deferral stay per R. MUST because it is the most common B2B contract shape and both workarounds misstate either cash or churn timing. In M02: new S-P16, Q09c ("Do customers commit for a year but pay monthly?"), a §3.3 note with the fallback, and S-R01/S-R02 wording.

**#9 · Major · S-X02; FD-44 · Seat growth also inflates new customers.**
- *Spec text:* S-X02: "Seat growth per account (a growth or step value spec on S-P04)". M01 §4.1.4: "Seats form: `price_per_seat × seats_per_account(t)`". FD-44 recommended plan moves and seat growth as MUST, and expansion % (EG-03) as SHOULD.
- *Check:* Confirmed. `seats_per_account(t)` is indexed by calendar month, and every plan item's price uses it, including for new customers in month t. A founder who means "an account grows 1% a month after it lands" gets new customers landing larger every month, so New MRR is overstated and the expansion seen in NRR is misstated.
- *Class:* **VALID.**
- *Action:* S-X04 (EG-03, expansion and contraction % of opening MRR, applied only to customers who stay) becomes the MUST B2B route, and M01 is asked to retag EG-03 as MUST. S-X02 stays, labelled "applies to new customers too"; S-P04 recommends seats at landing. **EG-16 [LATER]**: seats by customer age. FD-44 is changed.

**#10 · Major · §8.2 Q03, Q09, Q11, Q14, Q18; M02-8.2 · One question per turn is broken.**
- *Spec text:* M02-8.2: "One question per turn (voice: at most ~15 words plus an example)". Q14: "What do hosting and per-customer tools cost a month? How do customers pay, and what fee does each channel take? How many customers can one support person handle?" Q11: trial conversion and free leave in one question. Q18: "What have you raised so far (SAFEs, notes, rounds), who owns the company, and are you planning a raise: how much and when?"
- *Check:* Confirmed. Q14 asks four things (34 words), and its "how do customers pay" repeats Q08. Q11 covers two populations; Q18 covers four topics. Q03 asks two (country and currency, both pre-filled); Q09 adds seats to the plan list.
- *Class:* **VALID.**
- *Action:*
  - M02-8.2 now defines a turn: one topic, with at most two numbers describing the same thing.
  - Splits: Q11 → Q11a (trial) and Q11b (free); Q14 → Q14a (cloud bill), Q14b (per-customer tools), Q14c (support, B2B); channel fees moved to Q08b; Q18 → Q18a (raised so far, ownership) and Q18b (planned raise); seats → Q09b.
  - Q03 becomes one pre-filled confirmation, and two turns when nothing is pre-filled.
  - New questions from other findings: Q07b (#5), Q08c (#3), Q09c (#8).
  - Honest recount: **28 core question IDs**. A sales-led, earning, raising B2B founder with committed monthly plans is asked 26; a G1-B2C-shaped app is asked 21. Revision 1 said 18. The §4 Q column, the branching rules, §8.5 and §8.6 were updated to match.

**#11 · Major · §3.4; §3.6; §10.1; M02-10.1 · A closed priced round has no home in Main.**
- *Spec text:* `financing.planned_round`: "Lives in the 'Planned raise' scenario only". §10.1: "G1 books the Series A in Main because it is a fixed test event". M02-10.1: G1 must be reproduced "by instantiating this template, applying the B2B preset and setting inputs only". M01-8.6 `adopt_scenario` is SHOULD.
- *Check:* Confirmed. T-M02-02 had no MUST path to a Series A in Main, and a founder who closes a round mid-plan (persona A2) had nowhere to put it. **Is it an engine gap?** No. M01-8.4 forbids only rounds *being considered* in Main. A second `financing.equity_issue` instance in Main, plus a "move" built from MUST operations (`set_input` and `toggle_component`, both allowed for non-manual actors, M01 §9.3), needs nothing new from M01 and does not depend on `adopt_scenario`.
- *Class:* **VALID.**
- *Action:* `financing.closed_round` (Main, off), S-F08, and M02-3.8 "Mark as closed". G1's Series A maps to it. §3.6 updated. T-M02-08: the move makes Main's outputs equal the "Planned raise" outputs taken before it.

**#12 · Major · §2.4, §7.1, §8.5, §9 #1 · Three runway signals.**
- *Spec text:* §2.4 and §7.1: "`Gauge` with `safe` = 6 months (BM-14)". §8.5: "Runway `Gauge` against the 9-month safe line". A-RUNWAY: "< 18 months warning, < 12 critical".
- *Check:* Confirmed: 6, 9 and 12/18 on the same screen. The 9 is probably the 6-month lead plus A-RAISE-TIMING's 3-month alert. The reviewer's example holds: at 10 months the gauge said "safe" while A-RUNWAY said "critical".
- *Class:* **VALID.**
- *Action:* M02-9.1 sets one policy: critical below 12, warning below 18, raise-by tick at 6, raise alert at 3. The gauge, L1 and every runway detector read it. Applied to §2.4, §7.1, §8.5, BM-14, FD-40, FD-46 and §12.3.

**#13 · Major · §0.2, §7, §9 · The MUST surface is too big for a side project.**
- *Check:* Confirmed against D13. Revision 1's MUST surface had three presets, three Home layouts, TornadoChart, ScenarioCompareChart, CapTableView, an AI-drafted investor update, PNG and CSV exports, and ten MUST detector rows. Operate Home's plan-vs-actual and the investor update's "KPIs vs plan" need M10 actuals.
- *Class:* **PARTLY VALID.**
- *Action, applied:*
  - Hybrid folds into B2B with free and trial toggles (FD-38). It differed from B2B only in parts the founder's answers now switch on.
  - To SHOULD, each with a fallback: Operate Home (fallback: the Raise layout), TornadoChart (fallback: ScenarioCompareChart and the Δ runway on cards), deck PNG (CSV stays MUST) and A-FX. TimelineChart was already SHOULD.
  - MUST detector rows, ten → six: the reviewer's four (A-RUNWAY, A-RAISE-TIMING, A-DEFAULT-ALIVE, A-CAC-PAYBACK for B2B), plus A-BURN-MULTIPLE and its new no-growth card. The burn multiple is already on the Raise Home and in the pack, and the card covers the case where everything else is silent.
  - A-ROUND-SIZE, A-LTV-CAC (suppressed until actuals anyway), A-CHURN and A-HIRE-TIMING move to SHOULD.
- *Not applied:* the investor update stays MUST in M02, annotated. D2 lists "investor update" among the founder features that enter V1, and D2 revised did not remove it, so moving it is a decision change: PD-M02-1 (§5). CapTableView and ScenarioCompareChart stay MUST; the reviewer did not ask to move them, and SAFE conversion is persona A's aha (R6).

**#14 · Minor · §9 #5; BM-07; §6 · LTV:CAC threshold.**
- *Spec text:* BM-07: "≈ 2.4× on a margin-adjusted LTV (3 × 0.8, derived)". A-LTV-CAC: "Simple, unadjusted LTV: 3× (Skok)". §6 LTV: both variants use "ARPA × GM%".
- *Source check:* Skok, re-read: "Our guideline for a successful SaaS business is that this number should be higher than 3"; "The guideline assumes you are using the simpler LTV formula that does not include a Gross Margin adjustment, and that you have a Gross Margin of 80% or higher."
- *Check:* Confirmed. Unadjusted LTV:CAC > 3 is the same as adjusted LTV:CAC > 3 × GM, so the equivalent threshold is 2.4 only at exactly 80% (2.55 at 85%, 2.7 at 90%). Below 80% the rule makes no claim. And no unadjusted LTV is displayed, so the "3× on unadjusted" band had nothing to attach to.
- *Class:* **VALID.**
- *Action:* 3 × GM% on the simple LTV when GM ≥ 80%; below 80%, "Skok's rule assumes a gross margin of 80% or more" with no pass or fail; no Skok band on the discounted LTV. Applied to BM-07, §6 and A-LTV-CAC.

**#15 · Minor · BM-01, BM-02; M02-5.5; A-CHURN · Retention benchmarks exclude the template's main users.**
- *Source check:* SaaS Capital RB32 (PDF, read 23 Oct 2026). Figures 1 and 2 are labelled "Excludes Companies with less than $1M ARR". For ACV under $12k: median NRR 98%, median GRR 90%. Takeaways: "the 2025 median net retention is 101% and the median gross retention is 91%"; "GRR must be at least 90%"; month-to-month contracts 89% GRR.
- *Check:* Confirmed, with one nuance: the exclusion label is on the by-ACV figures. The overall 101%/91% sentence is stated for "all SaaS companies" in a survey of more than 1,000 respondents, without the label. With a median of 90% in the under-$12k band, about half of those companies sit below a 90% floor.
- *Class:* **VALID.**
- *Action:* BM-01 and BM-02 describe the sample as the source does and add the under-$12k band. A-CHURN says "below the median-company floor" when ARR < $1M or the annual price per customer is under $12k. M02-5.5 now covers sample honesty.

**#16 · Minor · S-B05; Q04 · No question sets the start month.**
- *Spec text:* S-B05 "Blank … R | Q04 | F"; Q04: "Are you earning revenue yet? If yes, since which month?"
- *Check:* Confirmed. Q04's month is the revenue start, S-B09.
- *Class:* **VALID.**
- *Action:* The answer mapper sets S-B05 to the month after today, provenance `derived`, shown on the ChangeCard; AI code D. A T-M02-05 vector is added: 23 Oct 2026 → November 2026.

**#17 · Minor · §0.1 item 4; §8.5 L1 · "Runway after three answers" takes seven.**
- *Check:* Confirmed. L1 follows Q07 and needs Q03 (currency) and the start month, so it comes after Q01–Q07: seven answers, or six when pre-revenue (Q07 skipped).
- *Class:* **VALID.**
- *Action:* The reviewer's first fix: "about seven short answers" in §0.1, §8.2, §8.5 and FD-42. The second fix, moving Q01 and Q02 after L1, was not taken. Q02's upload can answer later questions at once, and the currency must come before any money answer.

**#18 · Minor · §3.4 `revenue.snapshot`; §7.1 · Snapshot revenue doesn't feed MRR.**
- *Check:* Confirmed. `revenue.snapshot` is a `revenue.direct` line, and M01's MRR bridge is built from subscription streams, so the L1 Raise Home showed "ARR (run-rate)" as 0 for an earning company. M01 §4.0 gives every revenue line a `recurring` classification, so the fix needs no engine change.
- *Class:* **VALID.**
- *Action:* The snapshot is classified `recurring = true` and counted in MRR and ARR as a labelled snapshot item, with no bridge movements. O-M02-09 asks M05 to state this rule.

**#19 · Minor · §10.2 G1-B2C · Store-fee timing is ambiguous.**
- *Check:* All G1-B2C values were recomputed:
  - January: net income −35,730.00; cash 264,270.00.
  - February users: free 3,500 − 350 − 35 + 3,500 = 6,615; trial 900 churned, 420 to `p1_m`, 180 to `p1_a`; `p1_m` 455.
  - February money: billings 4,550.00 and 10,800.00; revenue 5,450.00; contract liabilities 9,900.00; card fees 52.78 + 125.28 = 178.06; store fees 409.50 + 972.00 = 1,381.50; hosting 687.50.
  - February results: net income −32,277.06; cash 234,064.44; store receivable 9,210.00 − 1,381.50 = 7,828.50; assets 241,892.94 = 9,900.00 + 231,992.94.
  - All match. The worked values expense the store fee in February (billing month), while M01's `withhold_channel_fee` trigger reads "When the channel deducts its fee".
- *Class:* **VALID.**
- *Action:* G1-B2C and S-P12 now state "expensed and deducted from the store receivable in the billing month; cash arrives net in the payout month". **EG-17 [MUST, clarification]** asks M01 to say the same. No value changes.

**#20 · Minor · §4.4 S-V05; S-P10 · Trials shorter than a month disappear from user counts.**
- *Check:* Confirmed by M01 §4.1.4a: a sub-month trial uses the lag form, whose sign-ups are not items of any plan. They are therefore missing from M01-4.18's user bases, the hosting base and the funnel's trial stage.
- *Class:* **VALID.**
- *Action:* The gap is documented on S-V05 and FunnelChart. S-P10 offers a one-month trial item (users counted; revenue one month later, which is conservative for cash) as the template default, and the lag form as the option. Both routes already exist in M01, so there is no engine gap.

**#21 · Minor · §4.12 · No warning about VDS/TDS withholding.**
- *Check:* Confirmed. M01 lists withholding and VDS as LATER (E-28); nothing in M02 warned the founder.
- *Class:* **VALID.**
- *Action:* A notice for BDT models with a bank-transfer share above 0, on the stream, the cash chart and the pack's "not modelled" notes.

**#22 · Minor · §3.3 · No mapping for weekly plans.**
- *Check:* Weekly price p is `p × 52 ÷ 12` a month (5.00 → 21.67). Weekly churn w is `1 − (1 − w)^(52/12)` a month (2% → 8.3822%).
- *Class:* **VALID.**
- *Action:* A note in §3.3 and on S-P02, labelled "weekly billing modelled monthly", since cash timing and fixed per-charge fees follow one charge a month. A T-M02-05 vector is added.

**Concern · BD VAT monthly settlement.**
- *Concern:* PwC's summary still describes quarterly as the default, with a monthly option. Confirm the gazette or NBR text before the BD default changes again.
- *Check:* See §4. PwC's page was last reviewed on 31 Jul 2026, before the Cabinet approved the amendment (28 Sep 2026) and before its gazette publication (14 Oct 2026). Monthly settlement was adopted in M01 revision 4 because the law changed, and the review packet listed it as decided.
- *Class:* **DECIDED.** The reviewer's evidence predates the change. The request to read the primary text is already M01 O-11.
- *Action:* None in M02. O-11 stays open.

---

## 3. Fixes applied to `M02-saas-template.md` (revision 2)

| # | Fix | Finding |
|---|---|---|
| 1 | Snapshot spend becomes the labelled "not yet itemised" remainder in every itemising batch; Q17 rewritten; T-M02-07 | #1 |
| 2 | Burn multiple by stage (Sacks); S-B13 and M02-9.4; A-HIRE-TIMING aligned; A-BURN-NO-GROWTH card | #2 |
| 3 | S-B12 segment (Q08c); 12-month default; A-CAC-PAYBACK off for B2C; BM-05 and BM-06 quotes; O-M02-10 | #3 |
| 4 | Break-even line on every price fix (M02-9.2); annual-share fixes only on founder-entered S-R02 (M02-9.3) | #4 |
| 5 | S-R06 (Q07b); default alive before actuals; runway fallback; O-M02-02 rewritten | #5 |
| 6 | Organic on paying customers by default; all users only with S-A10 and the guardrail | #6 |
| 7 | BM-20 and BM-32 shipped as proposal bands; BM-33 and P3B-10 narrowed; EG-14 | #7 |
| 8 | S-P16 commitment term (Q09c); §3.3 note and fallback; EG-15 | #8 |
| 9 | S-X04 as the MUST B2B expansion route; EG-03 retagged MUST; S-X02 labelled; EG-16 | #9 |
| 10 | Turn rule defined; Q11, Q14 and Q18 split; fees to Q08b; seats to Q09b; recount to 28 IDs; §4 Q column and branches | #10 |
| 11 | `financing.closed_round`, S-F08, M02-3.8; G1 Series A mapped; T-M02-08 | #11 |
| 12 | One runway policy (M02-9.1) for gauge, L1 and detectors | #12 |
| 13 | Hybrid folded into B2B; SHOULD moves with fallbacks; six MUST detector rows | #13 |
| 14 | LTV:CAC band 3 × GM% at GM ≥ 80%, none below | #14 |
| 15 | RB32 sample and the under-$12k band; A-CHURN wording | #15 |
| 16 | S-B05 derived by the answer mapper | #16 |
| 17 | "About seven short answers" | #17 |
| 18 | Snapshot `recurring = true`, counted in MRR and ARR; O-M02-09 | #18 |
| 19 | Store-fee timing stated; EG-17 | #19 |
| 20 | Lag-form gap documented; one-month trial item as the default | #20 |
| 21 | VDS/TDS notice | #21 |
| 22 | Weekly-plan mapping | #22 |

**Also updated for consistency:** header and status; §0.1 items 1, 4, 5, 8 and 10; §0.2 (new Screens row); §0.3 T4; §1.1–§1.2; §2.1–§2.4; §3.4 (the Hybrid column removed); §3.5; §3.6; §5.1 M02-5.5; §5.2 access note; §6 (ARR, LTV:CAC, CAC payback, burn multiple, default alive); §7.1–§7.5; §8.2–§8.6; §10.1–§10.3 (T-M02-05 vectors; new T-M02-07 to T-M02-09); §11 (FD-38, 40, 41, 42, 44, 45, 46, 47); §12.1–§12.4 (new O-M02-09 to O-M02-11); §13.1; §14; new §15.

**Golden values.** No G1 or G1-B2C value changed. G1's organic base is unaffected (no free plan), and its Series A only changes component (`financing.closed_round`, same inputs). G1-B2C's January and February values were all recomputed (#19).

---

## 4. VAT conclusion

M01's triage (§4) moved the BD default back to monthly settlement on the strength of news newer than PwC's page. Re-checked briefly on 23 Oct 2026 (web search; secondary):
- The Cabinet cleared the draft VAT & SD (Amendment) Ordinance requiring returns within 15 days of the end of each tax period, instead of after every three (Dhaka Tribune and UNB, 28 Sep 2026; VATupdate, 29 Sep 2026).
- A Dhaka Tribune report on an NBR notification says the Ordinance was published in an extra edition of the Bangladesh Gazette on **14 Oct 2026**. Government bodies, banks, insurers and nil filers get 20 days.
- NBR extended the July–September 2026 deadline to 25 Oct 2026, citing s.64(2) of the VAT and SD Act 2012.
- At least one secondary factsheet (lookuptax) still describes quarterly filing without the reversal, as PwC does.

**Conclusion:** nothing changes. Monthly settlement stands. The gazette text itself (the new s.64 wording, the first affected tax period, payment with the return) is still unread, so **M01 O-11 stays open**. When it is read, M02 needs no edit: VAT timing lives in M01's BD pack, and M02's S-Z07 only selects the stream's VAT status.

---

## 5. Proposed decision changes and founder decisions

**PD-M02-1 · The investor update to SHOULD until M10 actuals ship.** (#13)
- *Change:* M02 §7.5's monthly investor update (A-D10) becomes SHOULD. The fallback is the investor pack's key-metrics page, exported monthly.
- *Reverses:* D2's consequence "Founder features enter V1: … investor update". D2 revised did not remove it.
- *Why:* its content ("KPIs vs plan", "highlights, lowlights") needs actuals (M10), and its AI drafting comes after the manual path (D9). D13 asks for a smaller first release.
- **Recommendation: accept at the D13 re-cut.** Recorded as O-M02-11; not applied.

**FD-38 to FD-47 after revision 2** (none is decided yet; the founder answers in M02 §11):

| ID | Revision-2 recommendation | Changed? | Why |
|---|---|---|---|
| FD-38 | One template, **two presets (B2B, B2C)**; product-led = B2B with free or trial items | Changed (was three presets) | #13: Hybrid differed only in toggles the answers now set; less to build and test |
| FD-39 | 10 plan items, only "Plan 1 monthly" planned-on | Unchanged (items gain a commitment term via EG-15) | — |
| FD-40 | Runway for Raise and Operate; default alive for Bootstrap, **falling back to runway** pre-revenue or without growth history (S-R06) | Changed | #5: Graham's test needs growth history the new model lacks |
| FD-41 | Only cited, Phase-3-verified sources; ranges, never defaults (21 entries) | Unchanged (count 19 → 21) | — |
| FD-42 | Snapshot first, then itemise against a labelled **"not yet itemised" remainder** | Changed (mechanism) | #1: revision 1 counted salaries (and ad spend, cloud) twice |
| FD-43 | Entered monthly series (EG-01); pipeline and sales capacity SHOULD | Unchanged | — |
| FD-44 | **Plan moves and expansion % of opening MRR (EG-03), both MUST**; seat growth labelled; seats by age LATER | Changed (EG-03 SHOULD → MUST; cost M) | #9: calendar seat growth inflates new customers |
| FD-45 | Hosting on all users; **organic on paying customers** (all users only with the cap and guardrail); support, APIs, CAC on paying | Changed | #6: organic on all users compounds without limit |
| FD-46 | One editable runway policy; Sacks stage thresholds; no-growth card as policy; payback 12 months without a segment; hold GM, B2C churn, B2C payback, pricing bands | Changed | #2, #3, #12 |
| FD-47 | BD VAT: no default. **Store commission proposed (never pre-filled) from Apple's and Google's own pages**; lag, refunds, tax remittance blank | Changed (new option c) | #7: primary sources read 23 Oct 2026 |

**New engine gaps for M01** (M02 §12.1; M01 not edited):

| Gap | What | Tag |
|---|---|---|
| EG-03 (retag) | Expansion and contraction % on plan streams | SHOULD → **MUST** |
| EG-14 | Channel fee rate after 12 paid months (Apple standard terms) | **SHOULD** (fallback: one rate or a dated blended step) |
| EG-15 | `commitment_months` separate from `billing_period_months` | **MUST** (B2B preset) |
| EG-16 | Seats by customer age | **LATER** |
| EG-17 | Clarification: a withheld channel fee is expensed in the billing month | **MUST** (clarification) |

Checked and **not** an engine gap: "Mark a round as closed" (MUST operations only), the snapshot remainder (a mapper-set value), the organic guardrail, the break-even lines (M07/M08 over engine outputs), and the VDS/TDS notice.

---

## 6. Sources used in this triage

Read on 23 Oct 2026 (WebFetch or web search):
- D. Sacks, "The Burn Multiple", 23 Apr 2020: https://sacks.substack.com/p/the-burn-multiple-51a7e43cb200 (stage sentences quoted; the band table is an image and was not re-read)
- D. Skok, "SaaS Metrics 2.0 – Detailed Definitions": https://www.forentrepreneurs.com/saas-metrics-2-definitions-2/ (CAC payback and LTV:CAC quotes; the H-21 "aim to improve" sentence not found)
- Bessemer, "Scaling to $100 Million": https://www.bvp.com/atlas/scaling-to-100-million
- P. Graham, "Default Alive or Default Dead?": https://www.paulgraham.com/aord.html
- SaaS Capital, RB32 "2025 B2B SaaS Retention Benchmarks" (PDF): https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf
- Apple Developer, "App Store Small Business Program": https://developer.apple.com/app-store/small-business-program/
- Apple Developer, "Auto-renewable subscriptions": https://developer.apple.com/app-store/subscriptions/
- Google Play Console Help, "Service fees" (answer 112622): https://support.google.com/googleplay/android-developer/answer/112622
- Dhaka Tribune, "NBR extends VAT return submission deadline…": https://www.dhakatribune.com/business/422190/nbr-extends-vat-return-submission-deadline-to
- Dhaka Tribune, "Cabinet clears draft VAT law requiring returns…": https://www.dhakatribune.com/bangladesh/420915/cabinet-clears-draft-vat-law-requiring-returns
- UNB, "Cabinet clears draft VAT law requiring returns within 15 days": https://unb.com.bd/category/Bangladesh/cabinet-clears-draft-vat-law-requiring-returns-within-15-days/196509
- VATupdate, "Bangladesh tightens VAT return deadlines…", 29 Sep 2026: https://www.vatupdate.com/2026/09/29/bangladesh-tightens-vat-return-deadlines-to-accelerate-revenue-collection/
- regfollower.com (NBR deadline extension under s.64(2)): https://regfollower.com/?p=89811

Internal: `M02-review-1.md`; M02 revision 1 (as reviewed); `M01-engine.md` revision 5 (§4.1.4, §4.1.4a–d, §4.1.8, §4.2.2, §4.7.5, §8, §9.3, §12.4 G1, §13.4); `formulas/sources-B-C-H.md` B-22, H-11, H-20 to H-28; `M01-TRIAGE.md` §4.

**Not verified:**
- the Sacks band table (an image);
- the gazetted VAT & SD (Amendment) Ordinance 2026 text;
- Apple's and Google's payout timing, refund and tax-remittance terms (P3B-10, narrowed);
- Google's rate above $1M of annual earnings in the new-fee markets (the page summary gave the first-$1M tier only);
- whether SaaS Capital's overall 101%/91% medians include companies under $1M ARR.
