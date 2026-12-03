You are reviewing the requirements for the **SaaS template** of **Finioo**, a business-modelling SaaS. The template is a pre-built configuration of Finioo's calculation engine (Module 1, already reviewed). Act as four reviewers in turn:
1. A **SaaS CFO or VC analyst**, checking metrics, definitions, benchmarks and investor expectations.
2. A **B2B SaaS founder** (sales-led, seats, annual contracts) who would actually use this to plan a raise.
3. A **B2C / consumer-app founder** (freemium, trials, app stores) doing the same.
4. A **product and UX reviewer** for the 18-question chat interview, the "I don't know" handling and the manual form.

IMPORTANT. Do NOT reopen the items under "Already decided"; treat them as fixed. The template's own decisions (FD-38 to FD-47) are NOT decided yet, so you may challenge those.

Find:
- wrong or non-standard metric definitions or benchmark figures, with the source that proves it;
- inputs a real B2B or B2C SaaS founder needs that are missing, or inputs that are useless;
- defaults or benchmarks with no credible source;
- interview questions that are confusing, in the wrong order, or missing;
- detector rules (the 13 recommendation checks) that would give bad advice;
- arithmetic errors in the G1-B2C golden-model example;
- anything too big for a one-person side project.

Answer ONLY in this format:

| # | Severity (blocker/major/minor) | Spec section | Finding | Evidence / source (with link) | Suggested fix |
|---|---|---|---|---|---|

Then, under "Concerns about decided items", at most 3 lines.

Rules:
- Cite a real, checkable source for every metric or benchmark claim, or say "unsure".
- Don't repeat items the spec already marks UNVERIFIED unless you can supply the source.
- Findings only, no praise.

---

# Context: read before the spec

**Finioo** is a business-modelling SaaS. Users build financial models: a three-statement forecast, metrics, scenarios and fundraising. One engineer with an AI coding assistant is building it as a **side project**. It is Bangladesh-first (BDT, lakh/crore, Bangladesh tax and VAT) and also global.

## Already decided: do not reopen
- **Primary target: SaaS business models, both B2B and B2C.** The engine is generic, and templates are configurations of it.
- **V1 templates:** SaaS, Blank, Supershop/retail and Services/agency. Hospital and other templates come after V1.
- **Manual-first.** The product works fully without AI, and all maths is deterministic engine code from a verified formula catalogue. The AI is only a helper: it changes input values, switches components on or off, and adds or removes items of types already in the model. It never writes formulas or creates structure (lines, lists, links). That is why the template must ship every plan slot and channel the AI might need.
- **First screen:** chat-first ("Tell me about your business"), with a "Fill it in myself" manual form.
- **IFRS for SMEs** in V1.
- **Reference-first.** Every rule, metric definition and benchmark must cite an authoritative source. Anything unsourced is UNVERIFIED and never ships as a default.
- **Module 1 (the engine) is reviewed and accepted.** The metric definitions themselves (burn, runway, LTV, Rule of 40 and so on) are finalised in a later Metrics module. LTV is shown as both simple and discounted.
- **Bangladesh VAT** settles monthly (the ordinance of 14 Oct 2026 restored monthly returns).

---

# THE SPEC (M02: SaaS template)

# Requirements Module 2: the SaaS template (B2B and B2C)

| | |
|---|---|
| **Status** | Draft revision 2, for founder approval. Revision 2 applies the first multi-AI review (Claude.ai, 23 Oct 2026; triage in `reviews/M02-TRIAGE.md`; outcome per finding in §15) |
| **Date** | 2026-10-23 (revision 1: 2026-10-22) |
| **Module** | 2 of 14 (the V1 flagship template) |
| **Owner** | Founder (signs). Prepared by the lead product analyst (Claude) |
| **Binding decisions** | `DECISIONS.md`, latest entries first: D2 revised (SaaS, B2B and B2C, is the primary target and the flagship template), D9 (manual-first; the AI only sets values and switches things on or off), D10 (chat-first first run with "Fill it in myself"), D11 (V1 templates: SaaS, Blank, Supershop, Services), D12 (all 24 Module 1 decisions accepted), D13 (side project: lean V1, every item tagged), D14 (multi-AI review). Within D9's helper scope, D3 still holds |
| **Engine** | `requirements/M01-engine.md`, read at **revision 4** on 2026-10-22 while a triage pass was still editing it. This module only *configures* M01 primitives: component types, value specs, the one `plan` dimension, declared slots and posting rules. Anything the template needs that M01 lacks is listed in §12.1 ("Engine gaps for M01"), never invented here. Revision 2 was checked against M01 **revision 5**; its new engine gaps (EG-14 to EG-17, and EG-03 retagged MUST) are listed in §12.1 and were **folded into M01 revision 6** on 2026-10-23 (M01 §13.5) |
| **Formula sources** | `formulas/FORMULA-CATALOGUE.md` and `formulas/sources-B-C-H.md` (revenue B, costs C, SaaS metrics H, with their CONFIRMED / CORRECTED / CONFLICT verdicts). Where a source corrected the catalogue, the corrected rule is used |
| **Product sources** | `research/rev3-founder-personas-parity.md` (persona A), `research/rev3-ai-copilot.md` (interview plan, research-and-propose, detectors), `FINIO_V1_PRODUCT_UNDERSTANDING.md` §3.2 and §4.6, `competitors/causal.md`, `cfo-ai-runway.md`, `liveplan.md`, `ai-plan-generators.md`, `carta-pulley.md`, `research/seg-market-bd.md` (FX and BD SaaS VAT, secondary) |
| **Old engine** | `healthbuddy-calculator/lib/types.ts` and `calculations.ts`, used only as a list of the inputs the founder had. Most were wrong (`research/02-accuracy-audit.md`). §13.2 maps every one of them |
| **Design references** | `docs/design/finioo/system/project/components` (component names in §7) |
| **Not** | Tax, legal, accounting or investment advice. No benchmark in this file is a promise about any company |

---

## How to read this

**Citation format** (same as M01): `[catalogue ID · verdict · source]`, for example `[H-21 · CONF · Skok; BVP]`. Verdicts: **CONF** confirmed, **CORR** corrected (the corrected rule is used), **CONFLICT** (a founder decision exists), **NA-E** engine convention or plain arithmetic (proved by tests, not by a citation), **NA-U** an outside authority should exist but none was found (marked **UNVERIFIED**).

**Scope tags** (same as M01; every requirement carries one):

| Tag | Meaning |
|---|---|
| **[MUST]** | The SaaS template cannot ship without it. Never cut |
| **[SHOULD]** | Built in V1 only if the D13 re-cut keeps it. First to cut. A stated fallback ships instead |
| **[LATER]** | V1.x or later. Listed so the template data leaves room |

**IDs used only in this module**

| ID form | Meaning |
|---|---|
| `M02-<section>.<n>` | A requirement of this module |
| `S-<group><nn>` | A template input (§4). Groups: B business basics, P plans and pricing, A acquisition, V conversion and trials, R churn and retention, X expansion, G cost of sales, T team, O operating costs, K capex, F financing and cash, Z tax, H opening balances and actuals |
| `BM-<nn>` | A benchmark library entry (§5) |
| `Q<nn>` | An interview question (§8) |
| `FD-38` to `FD-47` | New founder decisions (§11), continuing M01's numbering |
| `EG-<nn>` | An engine gap handed to M01 (§12.1) |
| `P3B-17` onward | Phase-3b sources still needed, continuing M01's list |

**The "AI" column in §4** (D9: the AI only sets values and toggles):

| Code | Meaning |
|---|---|
| **P** | The AI may **propose** a value when the founder says "I don't know": from the benchmark library first, then live web research, always with source, range and date (§8.4). It applies the value only when the founder accepts it or asks it to decide |
| **F** | A **founder fact** (cash in the bank, current customers, an existing salary). The AI may enter it from the founder's words or an uploaded document, never from research |
| **D** | **Derived** deterministically from other answers by the interview's answer mapper (for example CPA = spend ÷ new customers), shown with provenance `derived` and the arithmetic |
| **—** | Not a value the AI sets (an attestation, a structural choice, or a setting fixed by the template) |

---

## 0. Summary, V1 scope and build gating

### 0.1 Summary

1. **One SaaS template, two presets.** B2B and B2C are presets of a single template, chosen from two or three answers. A product-led business (free plan or trial for individuals, paid team plans, a sales assist; often called hybrid or PLG) uses the **B2B preset with its free and trial items switched on** (revision 2, FD-38). A preset only switches template parts on or off and sets labels, so switching later is a reversible batch of toggles (FD-38).
2. **The template is a Blank model plus an operation batch** (M01 §4.12). It instantiates the subscription stream with a `plan` dimension of ten items (free, trial, three tiers × monthly and annual, enterprise annual, one spare), plus acquisition channels, cost lines, a team roster, capex, financing and tax components. Most ship **switched off**. The AI cannot create plan items or dimensions (FD-33), so the template must ship the superset (FD-39).
3. **No unsourced numbers.** Business inputs ship **blank and required** unless a cited benchmark supplies a value. In practice almost every business input is blank: the only numbers the template fills are definitional constants (an annual plan bills 12 months), decided engine defaults (horizon 60 months, FD-28) and rule-pack values (BD company tax 27.5%). Benchmarks appear as **ranges beside the input**, never as silent defaults (FD-41).
4. **Snapshot first, then itemise.** Three money answers (cash, monthly spend, current MRR), after four short setup answers, switch on two labelled "snapshot" lines and give runway and a cash-zero date after **about seven short answers** (six if pre-revenue). As the founder describes plans, churn, team and costs, the detailed components switch on in the same batch as their last required value. The snapshot revenue line switches off when the subscription stream switches on. The snapshot spend line is lowered in every itemising batch to the labelled remainder "spend not yet itemised" (your total − the itemised start-month costs), so the start-month total never changes and nothing is counted twice; it switches off when the founder says the costs are complete (M02-3.7, FD-42).
5. **One input catalogue for both paths.** The chat interview (28 core questions of one topic each, counting branches; a founder is asked about 21 to 26 of them) and the "Fill it in myself" form fill the same ~90 inputs (§4) through the same operations. The form's sections follow the interview's order (§8.6).
6. **Metrics come from M05's registry.** The template *displays* MRR, ARR, the MRR bridge, logo and revenue churn, GRR and NRR, ARPA/ARPU, CAC (blended and paid) and CPA, LTV (discounted and simple, side by side), LTV:CAC, CAC payback, magic number, burn and burn multiple, runway, default alive, Rule of 40, quick ratio and gross margin, each with its sourced definition (§6). Definitions are decided in M05.
7. **The hero number is runway** (months to the forward cash-zero date, FD-11) for founders who are raising or operating; for bootstrapped founders it is the Graham "default alive" test, with runway beside it (FD-40).
8. **Fourteen SaaS detector rows** (§9), six of them MUST (A-RUNWAY, A-RAISE-TIMING, A-CAC-PAYBACK for B2B, A-BURN-MULTIPLE with its stage-aware thresholds, the "burning without ARR growth" card, A-DEFAULT-ALIVE). They fire on engine outputs. Each suggested fix is a set of input changes or toggles only (D9), simulated by the engine before it is shown; every price fix carries a break-even line. Runway thresholds are one editable "Finioo policy" set used by every screen; burn-multiple and CAC-payback thresholds are quoted from Sacks, Skok and Bessemer (FD-46).
9. **G1 is this template's configuration** (§10.1): the M01 golden model maps onto the B2B preset item by item. A new B2C golden model, **G1-B2C**, is specified at rebuild level with hand-checked January and February values (§10.2) **[SHOULD]**.
10. **Ten new founder decisions** (FD-38 to FD-47) and **seventeen engine gaps** are listed for the founder and for M01: EG-01 to EG-13 are folded into M01 revision 5; revision 2 adds EG-14 to EG-17 (EG-15 and EG-17 MUST) and asks M01 to retag EG-03 as MUST, all folded into M01 revision 6.

### 0.2 V1 scope at a glance

| Area | [MUST] | [SHOULD] | [LATER] |
|---|---|---|---|
| Presets | One template; B2B and B2C presets (product-led = B2B with free/trial items); purpose (Raise, Operate, Bootstrap); customer segment (SMB / mid-market / enterprise) and funding stage | — | Vertical sub-presets (dev tools, edtech) |
| Plans | 10 plan items; monthly and annual billing; commitment term separate from billing period (B2B annual commitment billed monthly, EG-15); free plan; trial plan; seats; setup fee; price change; refunds | Usage-based add-on (needs M01 `revenue.usage`); second stream for another region or currency | Coupons; mid-term price changes; cohort churn curves |
| Payment channels | Card/web, bank transfer, Apple App Store, Google Play, other; channel mix; fees; payout lag; official store commission rates as proposals (BM-20, BM-32) | Fixed fee per transaction (EG-08); store fee by subscriber tenure (EG-14) | Store gross/net per IFRS 15.B37 questions (M01 §4.1.9) |
| Acquisition | Paid (CPA), organic on paying customers, B2B entered new-customer series (EG-01), plan mix of new customers | Paid funnel (CPC × rates), sales capacity, pipeline, referral, saturation cap; organic on all users (only with the cap) | Per-channel plan mix (EG-11) |
| Retention | Monthly churn, renewal churn, reactivation, trial conversion, free → paid moves, upgrades/downgrades, **expansion and contraction % of opening MRR on plan streams (EG-03, MUST from revision 2)**, seat growth (labelled: applies to new customers too) | — | Churn by customer age; seats by customer age (EG-16) |
| Costs | Hosting per user, payment and store fees, support team by capacity, opex lines, team roster, per-hire equipment | Third-party API cost per user; inflation | Partner payouts |
| Financing | Opening cash and share capital, SAFEs (interface), planned raise in a scenario, closed round in Main and "mark a round as closed" (M02-3.8), funding gap | Venture debt, credit line | Convertible notes |
| Tax | Generic pack (founder's rate); BD estimate pack; "VDS/TDS not modelled" notice | Banded rates | ITES exemption toggle; VDS/TDS withholding (M01 E-28) |
| AI | Interview plan, "I don't know" proposals, 6 MUST detector rows | Bulk "you decide the rest"; 8 SHOULD detector rows | Proactive monthly digest |
| Screens | Raise and Bootstrap Home; Build; Metrics; statements; ScenarioCompareChart; CapTableView; investor pack; deck numbers as CSV | Operate Home (fallback: Raise layout); TornadoChart; TimelineChart; deck PNG export | — |
| Tests | G1 via the template; preset round-trip; no-unsourced-default lint; snapshot remainder; closed round | G1-B2C | — |

### 0.3 Build stages

Dates are not commitments (D13). Each M02 stage rides on an M01 stage.

| Stage | What is built | Needs (M01) | Exit test |
|---|---|---|---|
| T1 Template data | The template document (§3), presets, wiring presets, the input catalogue's metadata (§4) | M01 Stage 2 and EG-01, EG-02, EG-04, EG-05 | T-M02-01 to T-M02-04 (§10.3) |
| T2 Manual form | "Fill it in myself" sections (§8.6) | M11/M06 form shell | Founder fills G1 by hand in under 30 minutes |
| T3 Interview | Question plan, answer mapper, proposal cards (§8) | AI layer after the manual path (D9) | T-M02-05 |
| T4 Detectors | The MUST detector rows of §9 (SHOULD rows if the re-cut keeps them) | M05 metrics, M07 pipeline, M08 goal seek (break-even lines) | One vector per detector |
| T5 G1-B2C | §10.2 workbook rebuild | M01 Stage 4 | T-M02-06 **[SHOULD]** |

---

## 1. Who it is for, and the jobs

### 1.1 Segments

The template serves persona A, the small-SaaS founder `[rev3-founder-personas-parity §2.1]`, in six combinations:

| | **Bootstrapped** (A3: pricing, profitability, "can we afford a hire?") | **Venture-backed** (A1 raising, A2 operating after a raise) |
|---|---|---|
| **B2B** | Seats or tiers, card or bank transfer, annual prepay or an annual commitment billed monthly, low paid spend; Bangladeshi SaaS selling to local SMEs | Annual contracts, sales-led or self-serve, pipeline, expansion (seats, upgrades), invoices paid late; Rafi (Dhaka, raising $1.5M), Maya (Lisbon, $750K pre-seed on SAFEs) |
| **B2C** | Freemium or trial app, app stores, paid ads by channel, high consumer churn | Same plus larger paid acquisition, a cash gap until conversions catch up |
| **Product-led (hybrid / PLG)**, served by the B2B preset with free and trial items on | Free plan or trial for individuals, paid team plans, a sales assist for bigger accounts | Same, often raising on product-led growth metrics |

"Bootstrapped or venture-backed" is the model's **purpose** (Raise, Operate or Bootstrap), not a preset. It changes the Home screen, the hero number and which detectors lead, but no structure (§2.4).

### 1.2 Jobs and the deliverables the template feeds

Jobs A-J1 to A-J9 and deliverables A-D1 to A-D10 come from `rev3-founder-personas-parity §2.2–2.4` (summarised in PU §3.2). The template supplies the inputs; other modules own the outputs.

| Job (when…, I want to…) | Deliverable | What the template supplies | Output owner |
|---|---|---|---|
| A-J1 decide when to raise | A-D3 runway and raise plan | Cash, burn drivers, the planned-raise scenario; FD-17 lead time | M05 (runway, raise-by), M07 (A-RUNWAY, A-RAISE-TIMING) |
| A-J2 prepare a raise | A-D1 investor model, A-D2 deck numbers | The full component set, monthly 36 months then annual to year 5 (horizon 60, FD-28) | M11 (packs), M05 |
| A-J3 answer "what if churn is 4%?" live | Scenarios | Every driver is an input the AI or founder can override in a scenario | M08, M06 |
| A-J4 understand dilution | A-D7 cap table | SAFE rows, opening share capital, the planned round, pool target | M09 |
| A-J5 test pricing | A-D5 pricing test | Plan prices, plan mix, annual items, `price_change`, conversion and churn inputs per plan | M08 (pricing recipe), M07 (A-PRICING) |
| A-J6 plan hiring | A-D4 hiring plan | Team roster by role, function, start date, salary, location | M05 (headcount), M11 |
| A-J7 close the month, send the update | A-D10 investor update, plan vs actual | Actuals mapping targets (S-H04) | M10, M11 |
| A-J8 get a number they don't know | Sourced proposals | The benchmark library (§5) and each input's proposal rule (§4) | M06 |
| A-J9 get advice | Recommendations | SaaS detectors with thresholds and input-only fixes (§9; six MUST rows) | M07 |
| Pricing and unit economics | A-D6 unit-economics pack | ARPA, CPA by channel, gross-margin lines tagged as cost of sales | M05 |
| Valuation (light) | A-D8 | ARR, growth, burn; nothing else | M09 |

### 1.3 Out of scope for this module

Metric formulas (M05), the interview engine and research tools (M06), the recommendation pipeline (M07), sensitivity and scenario compare (M08), cap-table maths and SAFE conversion (M09), actuals import (M10), packs and exports (M11). This module says *which* of their pieces the SaaS template uses, with which inputs and thresholds.

---

## 2. Template variants and how the template configures itself

### 2.1 The options

| Option | What it means | For | Against |
|---|---|---|---|
| **(a) One template, presets** (recommended; two presets from revision 2) | One "SaaS" template document. A preset is a saved set of `toggle_component`, `toggle_dimension_item` and `rename` operations plus labels, applied after instantiation | One golden model (G1) plus one variant (G1-B2C); hybrids are common; switching later is a reversible toggle batch; the AI may apply it (toggles are allowed, FD-33) | The template document is larger (superset of items) |
| (b) Separate B2B and B2C templates | Two documents with their own items | Simpler first screen per template | Two golden models; a B2B founder who adds a free plan, or a B2C app with a team plan, must rebuild by hand, because the AI cannot add plan items (FD-33) |
| (c) One template, everything visible | No presets | Least build | 10 plan items, 5 payment channels and 7 acquisition modes on a founder's first screen |

**Recommendation: (a), with two presets (B2B and B2C).** FD-33 already forces the superset: the AI may only switch on items a template ships. Presets add only labels and a choice of which parts are on. Revision 2 folds the third preset, Hybrid, into B2B: the two differed only in the free and trial items, paid marketing and store channels, all of which the B2B preset now switches on from the founder's answers. One fewer preset means one fewer Home variant to test and one fewer branch in every interview question. FD-38 records the choice.

### 2.2 The answers that pick the preset

The preset comes from the founder's description (Q02) and is confirmed by Q08 and Q09. The answer mapper (M06) is deterministic; the AI only classifies free text, and the founder can change the result with one tap (a `SegmentedControl`).

| Question (plain words) | Answers | Sets |
|---|---|---|
| Who pays you: businesses, consumers, or both? | Businesses / Consumers / Both | Preset B2B / B2C / B2B ("Both" is the product-led case: B2B with the free and trial answers below) |
| How do customers start paying? (Q08) | Sign up and pay online by card / Through a sales conversation / Through the App Store or Google Play / A mix | Payment channels on; `acq.sales` (B2B sales-led) on or off |
| Is there a free plan or a free trial? (part of Q09's plan list) | Free plan / Free trial / Both / Neither | `free` and `trial` items on or off, in either preset |
| Who are your typical customers? (Q08c, B2B) | Small businesses / Mid-sized companies / Large enterprises | S-B12, the CAC-payback threshold |
| Do business customers pay per seat (per user)? (Q09b, B2B) | Yes / No | Seats form on the paid plans |
| Do customers commit for a year but pay monthly? (Q09c, B2B) | Yes / No | Commitment term 12 on the monthly items (S-P16, EG-15) |

### 2.3 Preset matrix

Legend: **●** planned-on (switched on as soon as its required inputs are filled, §3.2), **○** offered (in the model, switched off, shown in the form under "Add"), **—** hidden in this preset's form (still in the model and switchable).

Revision 2 (FD-38): the Hybrid column of revision 1 is folded into B2B. Its differences (free and trial items, paid marketing, store channels) are now switched on in the B2B preset by the founder's answers.

| Template part (slug) | B2B (incl. product-led) | B2C |
|---|---|---|
| Plan items `p1_m` (monthly) | ● | ● |
| `p1_a`, `p2_m`, `p2_a`, `p3_m`, `p3_a` | ○ | ○ |
| `ent_a` (enterprise, annual) | ○ | — |
| `free` | ● if the plan list (Q09) includes a free plan, else ○ | ● if the plan list includes a free plan, else ○ |
| `trial` | ● if the plan list includes a free trial, else ○ | ● if the plan list includes a free trial, else ○ |
| `spare_1` | ○ | ○ |
| Payment channel: card/web | ● | ● |
| Bank transfer | ○ | — |
| Apple App Store, Google Play | ● if answered, else ○ | ● if answered, else ○ |
| `acq.paid` (paid marketing) | ● if Q10 reports ad spend, else ○ | ● |
| `acq.organic` | ● | ● |
| `acq.sales` (entered series, EG-01) | ● if sales-led | — |
| `acq.funnel`, `acq.referral` **[SHOULD]** | ○ | ○ |
| `acq.sales_capacity`, `acq.pipeline` **[SHOULD]** | ○ | — |
| `cogs.support` (support team by capacity) | ○ | — |
| Commission rows on the roster | ○ | — |
| `revenue.contracts` **[SHOULD]** | ○ | — |
| Collection terms (receivable days) | ○ | — |
| `financing.closed_round` (M02-3.8) | ○ | ○ |

### 2.4 Purpose

| Purpose | Who | Hero (FD-40) | Leading detectors |
|---|---|---|---|
| **Raise** | A1 | Forward runway on the runway-policy gauge (M02-9.1: red below 12 months, amber 12–18, green from 18, with a raise-by tick at 6 months; FD-17: start raising 6 months before cash-zero; the 3-month buffer is added to the raise size, H-28) | A-RUNWAY, A-RAISE-TIMING, A-ROUND-SIZE, A-BURN-MULTIPLE, A-DILUTION |
| **Operate** | A2 | Forward runway, with change since last month and plan vs actual. **[SHOULD]** (needs M10 actuals); fallback: the Raise layout with CAC payback in place of the raise-by date | A-RUNWAY, A-HIRE-TIMING, A-CAC-PAYBACK, A-CHURN |
| **Bootstrap** | A3 | Default alive (Graham test) with the month profit turns positive; runway beside it. **Fallback (revision 2):** pre-revenue, or earning with no growth history (S-R06 blank and fewer than three months of actuals), the hero is runway, with "Default alive needs revenue growth to test" in its context line (FD-40) | A-DEFAULT-ALIVE, A-GROSS-MARGIN, A-PRICING, A-CHURN |

Purpose is model metadata (M11 owns the field); changing it changes no input.

---

## 3. The component configuration

### 3.1 Rules for the template document

| Requirement | Rule |
|---|---|
| M02-3.1 **[MUST]** | The SaaS template is a Blank model plus one saved operation batch (M01 §4.12): set model settings, create the `plan` dimension and its 10 items, instantiate the components in §3.4, set wiring presets (§3.5), set the definitional constants (§3.3), and create the scenarios in §3.6. Instantiating it is undoable like any batch (M12) |
| M02-3.2 **[MUST]** | **No business number without a benchmark ID.** Every `template_default` value carries a `BM-` ID with status VERIFIED or POLICY (§5), or is a definitional constant listed in §3.3, or is an M01 engine default already decided (D12). A lint over the template data fails CI otherwise (T-M02-03) `[M01-7.16 · NA-E]` |
| M02-3.3 **[MUST]** | **Switch on with the last required value.** A component is switched on in the same operation batch that fills its last required input, never before, so a batch never fails with `E_NULL_REQUIRED` (M01 AC-03) and nothing is silently zero. This applies to the form and to the interview. Depends on EG-04 (required-input checks apply only to enabled components). A batch that switches on a **cost** part also applies the snapshot-spend rule of M02-3.7 in the same batch |
| M02-3.4 **[MUST]** | **Presets are toggles.** Applying or changing a preset is a batch of `toggle_component`, `toggle_dimension_item` and `rename` operations. It never deletes inputs: values typed into a part that is then switched off are kept and come back when it is switched on |
| M02-3.5 **[MUST]** | **Every template part the AI might need ships in the model.** Because non-manual actors may not create dimensions, items or custom lines (FD-33), the template ships the full set in §3.3–§3.4, switched off where unused. Spare items and spare cost lines may be renamed and switched on by the AI |
| M02-3.6 **[MUST]** | **Wiring comes from the template.** Every declared slot and link in §3.5 is preset, so an instance the AI adds of a type already present is wired by M01-9.12 rule (1) |
| M02-3.7 **[MUST]** | **Snapshot lines** (`revenue.snapshot`, `opex.current_spend`) exist only to give a first runway before the detail is known (FD-42). Each is labelled on every screen and pack ("today's revenue held flat until you describe your plans"; "spend not yet itemised"). **Revenue:** the batch that switches `revenue.subscriptions` on switches `revenue.snapshot` off, and the receipt shows the old and new start-month MRR side by side. **Spend (revision 2, review #1):** S-O01 is today's total, which already contains today's salaries, ad spend, cloud bill and tools. Every batch that switches on a cost part (team roster, `acq.paid`, a `cogs.*` line, an `opex.*` line) also sets `opex.current_spend` to the remainder `R = S-O01 − Σ start-month amounts of the switched-on cost-of-sales and operating-expense lines (depreciation excluded)`, read with `query_values` for the start month (S-B05) from a dry run of the same batch. The line is relabelled "Spend not yet itemised: your total X − itemised Y = R" and its provenance is `derived` with the arithmetic shown. Planned hires and later growth in spend do not touch R: they are new spend. R is held flat. If R < 0, R is set to 0 and the ChangeCard says "your itemised costs are Z more than the total you gave; check one of them". The line switches off only when the founder says the costs are complete (Q17's "That's everything" or the form's button), with the choice to keep a positive R as `opex.other_1` renamed "Other (not itemised)". The receipt of every such batch shows the start-month total cost before and after; while R ≥ 0 they are equal (T-M02-07). R is a value set by the answer mapper and the form (D9), not an engine formula: both re-apply the rule whenever an itemised start-month amount changes while the line is on; after a write from another surface (REST, MCP), the next ChangeCard shows the start-month total against S-O01 so a mismatch is visible |
| M02-3.8 **[MUST]** | **Mark a round as closed (revision 2, review #11).** A priced round that has closed, or is signed with a fixed close date, belongs in Main (M01-8.4 keeps only rounds *being considered* out of Main). The template ships `financing.closed_round` in Main, switched off. "Mark as closed" is one batch of existing MUST operations, offered on the "Planned raise" scenario and run by the founder or by the AI on the founder's statement that the round closed: `set_input` on `financing.closed_round` in Main with the planned round's amount, close month, instrument, price or pre-money and pool target (S-F08); `toggle_component` on in Main; `toggle_component` off `financing.planned_round` in "Planned raise". It needs no engine change and does not depend on `adopt_scenario` [SHOULD]. M09 treats the closed round as the priced round that converts SAFEs, exactly as it treats the planned one |

### 3.2 States of a template part

| State | Meaning |
|---|---|
| **Off, offered** | In the model, posts nothing, inputs may be blank |
| **Planned-on** | Off until its required inputs are complete; the form shows it as a section to fill and the readiness meter counts it |
| **On** | Posts. All required inputs are filled |

### 3.3 Model settings, the `plan` dimension and definitional constants

**Model settings**

| Setting | Template value | Source |
|---|---|---|
| Functional currency | Blank, required (S-B03) | M01 §4.12 |
| Start month | Blank, required (S-B05); the month picker opens on the month after today | M01 §4.12 |
| Horizon | 60 months | FD-28 (D12) |
| Fiscal calendar | `bd_statutory` for BDT-functional models, `calendar_jan_dec` otherwise | M01-3.13 (D12) |
| Framework | IFRS for SMEs | FD-27 (D12) |
| Tax pack | Generic, or BD estimate when the company is registered in Bangladesh (S-B04) | M01-4.17 |
| Minimum cash | Blank, optional (S-B08). Blank means runway uses cash below zero | H-25 `[CONFLICT, FD-11]` |
| Default cash timing | Costs paid and sales collected in the month (M01 engine default, shown in the receipt) | M01-4.11a |

**The `plan` dimension (10 items)** `[B-09 · CONF]`, `[B-13 · NA-E]`, `[B-14 · CONF]`

| Item slug | Label (renameable) | Price | Billing period R | Notes |
|---|---|---|---|---|
| `free` | Free | 0 (definitional) | 1 | Users count in the roll-forward, never as paying customers (M01 §4.1.4a) |
| `trial` | Free trial | 0 (definitional) | Trial length, required (S-P10) | At trial end: churn = 1 − conversion; moves send converters to paid plans |
| `p1_m` | Plan 1, monthly | Required | 1 (definitional) | The only paid item planned-on in every preset. With a 12-month commitment (S-P16, EG-15) it is "Plan 1, annual commitment billed monthly" |
| `p1_a` | Plan 1, annual | Required | 12 (definitional) | Monthly-normalised price; billed 12 months in advance |
| `p2_m`, `p2_a` | Plan 2, monthly / annual | Required | 1 / 12 | |
| `p3_m`, `p3_a` | Plan 3, monthly / annual | Required | 1 / 12 | |
| `ent_a` | Enterprise, annual | Required | 12 | Seats form usually on |
| `spare_1` | Spare plan | Required | Required (1, 3, 6 or 12) | For a quarterly plan or a fourth tier |

"Definitional" means the value follows from what the item *is* (a free plan has price 0; an annual plan bills 12 months). These are not business assumptions and need no benchmark.

**Commitment term (revision 2, review #8; needs EG-15).** Each paid item also carries a commitment term C in months (S-P16), definitionally equal to its billing period R. A B2B founder whose customers commit for a year but pay monthly sets C = 12 on a monthly item: churn, plan moves and price changes then happen only at the end of each 12-month commitment, while billing stays monthly. Until EG-15 ships, the fallback is a monthly item with renewal churn converted to monthly compound churn, labelled "churn spread evenly; real churn happens at renewal".

**Weekly plans (revision 2, review #22).** A weekly plan goes in `spare_1` with R = 1 and a monthly-normalised price of `weekly price × 52 ÷ 12` (5.00 a week → 21.67 a month). Weekly churn w converts compound to monthly: `m = 1 − (1 − w)^(52/12)` (2% a week → 8.3822% a month). Labelled "weekly billing modelled monthly": billing, cash timing and fixed per-charge fees (EG-08) follow one charge a month instead of about 4.33.

**Payment channels** (fixed list on the stream, `channel_mix`, M01 §4.1.4) `[C-14 · NA-E]`: `card_web`, `bank_transfer`, `apple_app_store`, `google_play`, `other`. A channel with share 0 is off. EG-05 asks M01 to confirm the list is fixed so that the AI may set shares and settings as values.

### 3.4 Component instances

Tag = whether the template part ships in V1. ● / ○ / — as in §2.3, in the order B2B · B2C (revision 2 folds Hybrid into B2B, FD-38).

| Slug | M01 type | Items, rows, mode | B2B · B2C | Required inputs when on | Tag |
|---|---|---|---|---|---|
| **Revenue** | | | | | |
| `revenue.snapshot` | `revenue.direct` (constant), classification `recurring = true` (revision 2, review #18) | Current MRR held flat, labelled top-down; counted in MRR as a labelled snapshot item with no bridge movements (O-M02-09) | ● · ● until replaced | S-B11 | **[MUST]** |
| `revenue.subscriptions` | `revenue.subscription`, dim `plan` | 10 items (§3.3), 5 payment channels; commitment term per item (EG-15) | ● · ● | S-P02, S-P11, S-P12, S-A09, S-R01/S-R02, S-R05 (if operating); S-P16 defaults to R | **[MUST]** |
| `revenue.contracts` | `revenue.contract` | Named enterprise contracts, straight line | ○ · — | Contract rows | **[SHOULD]** (fallback: `ent_a` plan item) |
| `revenue.services` | `revenue.unit_sales`, `recurring = false` | Onboarding or implementation packages | ○ · — | Units, price | **[SHOULD]** (fallback: setup fee S-P07) |
| `revenue.usage` | `revenue.usage` (M01 SHOULD) | Committed minimum plus overage | ○ · ○ | M01 §4.1.11 knobs | **[SHOULD]** |
| `revenue.subscriptions_2` | `revenue.subscription`, dim `plan` | Second stream for another region or currency (a second dimension is not allowed, FD-30) | ○ · ○ | As the main stream | **[SHOULD]** |
| **Acquisition** | | | | | |
| `acq.paid` | `acquisition.channel`, mode Paid CPA | Spend ÷ CPA. With free or trial items on, "new customers" are new sign-ups entering `free` or `trial` | ● if Q10 reports ad spend, else ○ · ● | S-A01, S-A02 | **[MUST]** |
| `acq.organic` | `acquisition.channel`, mode Organic | % of opening **paying customers** (base per EG-02, FD-45, revision 2); all users only with the saturation cap (§3.5) | ● · ● | S-A04 | **[MUST]** |
| `acq.sales` | `acquisition.channel`, mode **entered** (EG-01) | New customers as a series; spend sits in the team roster | ● if sales-led · — | S-A05 | **[MUST]** |
| `acq.funnel` | `acquisition.channel`, mode Paid funnel | Spend ÷ CPC × visit→sign-up × sign-up→paid | ○ · ○ | S-A03 | **[SHOULD]** |
| `acq.referral` | `acquisition.channel`, mode Referral | New users only | ○ · ○ | S-A08 | **[SHOULD]** |
| `acq.sales_capacity` | `acquisition.channel`, mode Sales capacity | Reps × quota × ramp × attainment ÷ ACV | ○ · — | S-A06 | **[SHOULD]** |
| `acq.pipeline` | `acquisition.channel`, mode Pipeline | Opportunities × win rate × cycle | ○ · — | S-A07 | **[SHOULD]** |
| **Cost of sales** (function = cost of sales) `[C-01 · CONF · IAS 1.103; a16z #3]` | | | | | |
| `cogs.hosting` | `cost.per_customer` | Rate × average users (base per FD-45) | ● · ● | S-G01 | **[MUST]** |
| `cogs.infra_fixed` | `opex.fixed`, function cost of sales | Base infrastructure that does not scale with users | ○ · ○ | S-G06 | **[MUST]** |
| `cogs.apis` | `cost.per_customer` | Third-party APIs, SMS, AI calls per paying customer | ○ · ○ | S-G03 | **[MUST]** |
| `cogs.payment_fees` | `cost.payment_fees` | Card and gateway fees; store fees are withheld by the channel (M01 §4.1.4a) | ● · ● with any card share | S-P12 | **[MUST]** |
| `cogs.support` | `people.team`, capacity-driven | `ceil(driver ÷ customers per person)` × monthly cost | ○ · — | S-G05 | **[MUST]** |
| **Operating costs** | | | | | |
| `opex.current_spend` | `opex.fixed` | Founder's total monthly spend, labelled snapshot; after any itemising batch, the labelled remainder "spend not yet itemised" (M02-3.7) | ● · ● until the founder says costs are complete | S-O01 | **[MUST]** |
| `opex.rent` | `opex.fixed` | Office | ○ · ○ | S-O02 | **[MUST]** |
| `opex.tools` | `opex.per_head` | Software per month-end head | ○ · ○ | S-O03 | **[MUST]** |
| `opex.professional` | `opex.fixed`, paid-in-advance option | Legal, accounting, audit | ○ · ○ | S-O04 | **[MUST]** |
| `opex.marketing_other` | `opex.fixed`, function sales and marketing | Brand, events, not tied to a channel | ○ · ○ | S-O05 | **[MUST]** |
| `opex.outsourced_dev` | `opex.fixed`, function research and development | Agency or freelance development, labelled `[C-15 · CORR · IAS 38.57]` | ○ · ○ | S-O06 | **[MUST]** |
| `opex.other_1` to `opex.other_3` | `opex.fixed` | Spare lines the AI may rename and switch on | ○ · ○ | S-O07 | **[MUST]** |
| **People** | | | | | |
| `people.team` | `people.team` (roster) | Rows: role, function, dates, pay, currency; contractors as rows | ● · ● | S-T01, S-T02 | **[MUST]** |
| **Assets** | | | | | |
| `capex.per_hire` | `asset.ppe` per roster hire | Laptop or equipment per new hire | ○ · ○ | S-K01, S-K03 | **[MUST]** |
| `capex.other` | `asset.ppe` | Dated purchases | ○ · ○ | S-K02, S-K03 | **[MUST]** |
| `asset.existing` | `asset.existing` | Equipment held at the start | ○ · ○ | S-H01 | **[MUST]** |
| **Financing** | | | | | |
| Opening equity | Opening balances (M01 §6.7) | Share capital and premium, or owner capital | ● · ● | S-F02 | **[MUST]** |
| `financing.safes` | `financing.safe` | One row per SAFE already signed | ○ · ○ | S-F03 | **[MUST]** |
| `financing.planned_round` | `financing.equity_issue` | Lives in the "Planned raise" scenario only (§3.6) `[I-38 · CONF]` | ○ · ○ | S-F04 | **[MUST]** |
| `financing.closed_round` | `financing.equity_issue` | A priced round that has closed or is signed with a fixed date, in Main; filled by Q18a or by "Mark as closed" (M02-3.8) | ○ · ○ | S-F08 | **[MUST]** |
| `financing.venture_debt` | `financing.term_loan` | Interest-only then annuity | ○ · ○ | S-F05 | **[SHOULD]** |
| `financing.overdraft` | `financing.credit_line` | BD overdraft or a revolver | ○ · ○ | S-F06 | **[SHOULD]** |
| Interest on cash | M01 §4.7.3 | Prior-month cash × rate | ○ · ○ | S-F07 | **[MUST]** |
| Funding gap | Model level (M01 §6.8) | Always on | ● | — | **[MUST]** |
| **Tax** | | | | | |
| Income tax | Generic or BD estimate pack | §4 group Z | ● | S-Z02 (generic) | **[MUST]** |
| Sales tax / VAT | Per stream status | §4 group Z | ● | S-Z07 | **[MUST]** |

### 3.5 Wiring presets (declared slots and links)

Choosing what a number is based on is structure, so the template fixes it (FD-33, M01-9.12). A founder may rewire by hand.

| Instance | Slot or link | Preset target |
|---|---|---|
| Every `acq.*` | `new_customers_from` → stream | `revenue.subscriptions` (AC-39: a second stream has no automatic link) |
| `revenue.subscriptions` | `new_customers` | Sum of linked `acq.*` channels |
| `cogs.hosting` | Customer base | All users of `revenue.subscriptions`, including `free` and `trial` (FD-45, EG-02) |
| `cogs.apis` | Customer base | Paying customers (FD-45, EG-02) |
| `acq.organic` | Opening customer base | **Paying customers** (FD-45 revised, EG-02). "All users including free" is offered only when the saturation cap S-A10 is filled, because organic growth on free users compounds: new organic users mostly land in `free` and join next month's base. **Guardrail** (ships with the all-users option, [SHOULD]): when `organic % × (share of new users entering price-0 items) ≥ free leave rate + free → paid + free → trial rates`, a card says "Organic growth alone grows your free users every month without limit; set a market cap or base organic on paying customers" (for example 8% × 70% = 5.6% a month against 3% + 1% = 4%) |
| `cogs.support` | Capacity driver | Average paying customers (FD-45; EG-10 for MRR as an alternative driver) |
| `cogs.payment_fees` | Collections | Gross collections of the `card_web` and `other` channels |
| `opex.tools` | Headcount | `people.team` month-end headcount, including support staff |
| `capex.per_hire` | New hires | `people.team` roster hires, excluding capacity-driven support |
| Commission rows | Base | % of `revenue.subscriptions` revenue (MUST fallback); new bookings when EG-07 ships |
| `revenue.snapshot`, `opex.current_spend` | — | No slots |

### 3.6 Scenarios shipped

| Scenario | Content | Tag |
|---|---|---|
| Main | The founder's plan without any raise that has not closed `[I-38 · CONF; cfo §6.7]`. A round that has closed, or is signed with a fixed date, is in Main as `financing.closed_round` (M02-3.8) | **[MUST]** |
| Planned raise | Main plus `financing.planned_round` switched on. Created empty; filled by Q18b or by A-RAISE-TIMING's fix | **[MUST]** |

Downside and upside cases are built by M08 recipes from the founder's own ranges; the template ships no unsourced stress multipliers (PoC M-12).

---

## 4. The full input catalogue

Columns: **Default & source** (blank means required with no value; "—" means optional and blank), **BM** (the §5 entry shown beside the input as a range or band), **Req** (R required when the part is on; O optional), **Q** (interview question, §8), **AI** (P / F / D / —, see "How to read this"), **Tag**.

### 4.1 Business basics (B)

| ID | Input and plain-English help | Unit | Default & source | BM | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| S-B01 | **Purpose.** What the model is for first: raising, running month to month, or growing without outside money | enum Raise / Operate / Bootstrap | Blank | — | R | Q01 | F | **[MUST]** |
| S-B02 | **Business model preset.** B2B or B2C (§2.2); a product-led business is B2B with free or trial items on (FD-38) | enum | Blank | — | R | Q02, Q08 | D (classified from the description; founder confirms) | **[MUST]** |
| S-B03 | **Functional currency.** The currency the books are kept in | ISO 4217 | Blank | — | R | Q03 | F | **[MUST]** |
| S-B04 | **Country of registration.** Picks the tax pack: BD estimate for Bangladesh, generic otherwise | country | Blank (browser location pre-selects, founder confirms) | — | R | Q03 | F | **[MUST]** |
| S-B05 | **Start month.** First month of the plan | month | Blank in the form (the picker opens on the month after today). The interview's answer mapper sets the month after today with provenance `derived`, shown on the ChangeCard (revision 2, review #16) | — | R | Q04 (set alongside; Q04 itself asks about revenue) | D | **[MUST]** |
| S-B06 | **Horizon.** How far the plan runs | months, 12–180 | 60 (FD-28) | — | R | — | P | **[MUST]** |
| S-B07 | **Fiscal calendar** | preset | M01-3.13 rule | — | R | Q03 | P | **[MUST]** |
| S-B08 | **Minimum cash.** The cash level you never want to go below; runway counts to it | money | — (blank = runway to zero) | — | O | Q05 follow-up | F | **[MUST]** |
| S-B09 | **Revenue status.** Pre-revenue, or earning since a month | enum + month | Blank | — | R | Q04 | F | **[MUST]** |
| S-B10 | **Presentation currency and rate** (for example a BDT model shown in USD) `[G-23 · FD-15]` | ISO + rate | — | BM-16 | O | Q20 | P | **[SHOULD]** |
| S-B11 | **Current MRR (snapshot).** Today's monthly recurring revenue, held flat until plans are described. Counted in MRR and ARR (run-rate) as a labelled snapshot item while `revenue.snapshot` is on | money/month | Blank | — | R at L1 | Q07 | F | **[MUST]** |
| S-B12 | **Typical customer segment** (B2B): small businesses (SMB), mid-sized companies (mid-market) or large enterprises. Picks Bessemer's CAC-payback target (BM-05). Bessemer gives no contract-value cut-offs for the segments, so the founder chooses | enum SMB / mid-market / enterprise | Blank (blank uses the 12-month threshold, BM-06) | BM-05 | O | Q08c | F | **[MUST]** |
| S-B13 | **Funding stage today:** bootstrapped, pre-seed or seed (no priced round yet), Series A, Series B or later. Picks the burn-multiple thresholds (BM-09); in the forecast the stage advances in the close month of any priced round in the scenario (`financing.closed_round`, `financing.planned_round`) | enum | Blank (blank: pre-Series A thresholds) | BM-09 | O | Q18a | D (from the rounds the founder lists) / F | **[MUST]** |

### 4.2 Plans and pricing (P)

| ID | Input and help | Unit | Default & source | BM | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| S-P01 | **Plans offered.** Which plan items are on, and their names | toggles, labels | `p1_m` planned-on (§2.3) | — | R | Q09 | F (AI toggles and renames items) | **[MUST]** |
| S-P02 | **Price per plan,** monthly-normalised and excluding tax (an annual plan at $1,188 a year is $99) `[B-14 · CONF]`, `[B-15 · CONF]`. A weekly plan goes in `spare_1` at weekly price × 52 ÷ 12 (§3.3) | money/customer/month | Blank (free and trial: 0, definitional) | — | R | Q09 | F for current prices; P (web research of comparable products only) for new ones | **[MUST]** |
| S-P03 | **Billing period** per item `[B-14 · CONF]` | months 1, 3, 6, 12 | Definitional (§3.3) | — | R | Q09 | — | **[MUST]** |
| S-P04 | **Seats per account** (seats form: price = price per seat × seats) `[B-22 · CONF · Skok]`. V1 recommends a constant: seats at landing. A growth spec here is seat growth, S-X02 | seats/account, series | — | — | O | Q09b (B2B) | F | **[MUST]** |
| S-P05 | **Price per seat** | money/seat/month | Blank when seats form on | — | R if S-P04 | Q09b | F | **[MUST]** |
| S-P06 | **Price change.** Date, new price, and whether existing customers move at renewal (default) or at once (monthly plans only) `[B-23 · CONF · IFRS 15.18, 21(a)]`; M01 revision 4 | date, money, enum | — | — | O | Q09 follow-up; A-PRICING fix | P (as a scenario on request) | **[MUST]** |
| S-P07 | **Setup or onboarding fee** per new paying customer `[B-18 · CONF · IFRS 15.B48–B49]` | money/customer | — | — | O | Q22 | F | **[MUST]** |
| S-P08 | **Setup-fee benefit period** for monthly plans. M01 revision 4 makes it required for R = 1 and proposes `min(36, round(1 ÷ monthly churn))` as a labelled template default | months | Blank (proposal shown) | — | R if S-P07 on an R = 1 plan | Q22 | D | **[MUST]** |
| S-P09 | **Free-plan leave rate.** Share of free users who stop using the product each month | %/month | Blank | — (UNVERIFIED, P3B-18) | R if `free` on | Q11b | P (research only) | **[MUST]** |
| S-P10 | **Trial length** in whole months. A trial shorter than a month uses either a one-month trial item (rounded up, the default: trial users are counted) or the sign-up → paid lag form (S-V05, with the gap stated there) | months | Blank | — | R if `trial` on | Q11a | F | **[MUST]** |
| S-P11 | **Payment channel mix.** Share of paying customers who pay by card on the web, bank transfer, Apple App Store, Google Play, other; must add to 100% `[M01 ID-X09]` | shares, Σ = 1 | Blank | — | R | Q08 | F | **[MUST]** |
| S-P12 | **Channel settings** for each channel in use: fee rate, fee withheld or charged, payout lag, fee reversed on refund, tax remitted by the channel (M01 §4.1.4a) `[C-14 · NA-E]`. **Store fees are expensed, and deducted from the store receivable, in the billing month; cash arrives net in the payout month** (revision 2, review #19; EG-17) | %, enum, months, yes/no | Blank. **No store or card default ships** (BM-19). Store commission: the official rates are **proposed** with their URLs and a "programme and market dependent" note (BM-20 Apple, BM-32 Google; FD-47), never pre-filled. A rate that depends on subscriber tenure (Apple's standard 30% in a subscriber's first paid year, 15% after) needs EG-14; until then the founder enters one rate, or a dated step to a blended rate | BM-19, BM-20, BM-32 | R per channel on | Q08b | P (commission: BM-20/BM-32 first, with citation; payout lag, refunds and tax remittance: research only, UNVERIFIED, P3B-10) | **[MUST]** |
| S-P13 | **Refund rate** per channel, share of new billings refunded in the sign-up month `[B-08 · CORR · IFRS 15.51, 55, 106, B21]` | % | — | — | O | Q22 | P | **[MUST]** |
| S-P14 | **Price currency** of the stream when it differs from the functional currency (USD prices, BDT books) `[C-12 · CONF · IAS 21.21–22]` | ISO + FX path | — | BM-16 | O | Q20 | P | **[MUST]** |
| S-P15 | **Store sales: principal or agent.** Until M01 §4.1.9 ships, gross with the label "principal assumed; confirm with IFRS 15.B34–B37" `[B-41 · CORR]` | enum | Gross (M01 fallback, labelled) | — | R if a store channel is on | Q08b | — (founder confirms) | **[MUST]** |
| S-P16 | **Commitment term** per paid item: months a customer commits for; churn, plan moves and price changes happen only at its end, while billing follows S-P03 (B2B: "commit for a year, pay monthly" is C = 12 on a monthly item) (EG-15) | months 1, 3, 6, 12; a multiple of S-P03 | Definitional: equal to S-P03 | — | R | Q09c (B2B) | F | **[MUST]** |

### 4.3 Acquisition (A)

CAC is **never** an input `[B-24 · CONF · Skok "Startup Killer"; a16z #8]` (fixes PoC H-1). Each channel is driven by spend or by a count, never both.

| ID | Input and help | Unit | Default & source | BM | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| S-A01 | **Paid marketing spend per month** (constant, growth, step or grid) | money/month | Blank | — | R if `acq.paid` on | Q10 | F (today) / P (plan) | **[MUST]** |
| S-A02 | **Cost per new customer (CPA).** B2B: per new paying customer. B2C with free or trial: per new sign-up (labelled "cost per sign-up") `[B-24 · CONF]`; renamed from "paid CAC" `[H-15 · CORR]` | money/customer | Blank | — (UNVERIFIED) | R if `acq.paid` on | Q10 | D (spend ÷ new customers last month) or P (research) | **[MUST]** |
| S-A03 | **Funnel rates:** cost per click or install, visit → sign-up %, sign-up → paid % | money, %, % | — | — | R if `acq.funnel` on | Q10 alt. | P | **[SHOULD]** |
| S-A04 | **Organic new customers** as % of opening **paying customers** per month (base per FD-45, revised in revision 2; all users only with S-A10) `[NA-E · M01 §4.1.8]` | %/month | — | — | O | Q10 | D (from the last 3 months' organic count) / P | **[MUST]** |
| S-A05 | **B2B new customers per month** from sales (entered series: today and 12 months out, ramp between) (EG-01) | customers/month | Blank | — | R if `acq.sales` on | Q10 (B2B) | F | **[MUST]** |
| S-A06 | **Sales capacity:** quota per rep per month, ramp months, attainment %, ACV per customer `[B-28 · CONF · Skok]` | money, months, %, money | — | — | R if on | Q16 follow-up | P | **[SHOULD]** |
| S-A07 | **Pipeline:** new opportunities per month, win rate, cycle weights, opening deals by stage `[B-29 · NA-U · UNVERIFIED, P3B-12]` | count, %, weights | — | — | R if on | Q10 (B2B) | F / P | **[SHOULD]** |
| S-A08 | **Referral:** invites per new user, invite conversion, cycle `[B-26 · CONF · Skok]` (fixes PoC M-1) | count, %, weights | — | — | R if on | Q10 follow-up | P | **[SHOULD]** |
| S-A09 | **Plan mix of new customers** (`share_of_new`); must add to 100%; free and trial are plans of their own `[B-13 · NA-E]` (fixes PoC H-6) | shares | Blank (one plan on: 100%, definitional) | — | R | Q10b | F / D | **[MUST]** |
| S-A10 | **Saturation cap:** market size × maximum share `[B-27 · NA-U]`. **Required** when the organic base is set to all users (§3.5); if the cap is cut at the re-cut, the all-users option is cut with it | customers | — | — | O; R if organic base = all users | — | P | **[SHOULD]** |

### 4.4 Conversion and trials (V) (any model with free or trial items on)

| ID | Input and help | Unit | Default & source | BM | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| S-V01 | **Trial conversion:** share of trial users who become paying at the end of the trial. Engine sets trial churn = 1 − conversion (M01 §4.1.4a) `[B-10 · CONF]`, `[B-20 · CONF]` | % per trial | Blank | — (UNVERIFIED, P3B-18) | R if `trial` on | Q11a | P (research only) | **[MUST]** |
| S-V02 | **Where converters go:** split of converters across paid plans (moves out of `trial`) | shares of conversion | Blank (one paid plan on: all to it) | — | R if `trial` on | Q11a | D (from S-A09's paid mix) | **[MUST]** |
| S-V03 | **Free → paid:** share of free users who upgrade each month (a move out of `free`) `[B-20 · CONF]` | %/month | Blank | — (UNVERIFIED, P3B-19) | R if `free` on | Q11b | P (research only) | **[MUST]** |
| S-V04 | **Free → trial** move rate | %/month | — | — | O | Q11b | P | **[MUST]** |
| S-V05 | **Sign-up → paid with a lag** (no trial plan, or a trial under a month): conversion % and lag weights `[B-25 · NA-E]`. **Gap (revision 2, review #20):** sign-ups waiting in the lag are not users of any plan item, so total users, the hosting base and `FunnelChart` leave them out; non-converters never appear. Labelled so. Where trial usage matters, use a one-month trial item instead (S-P10) | %, weights | — | — | R if used | Q11a alt. | P | **[MUST]** |

Conversions out of a price-0 plan count as **New MRR**, never also as Expansion (M01 revision 4; vendor practice, UNVERIFIED, P3B-11).

### 4.5 Churn and retention (R)

| ID | Input and help | Unit | Default & source | BM | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| S-R01 | **Monthly churn** per plan billed and committed monthly (S-P16 = 1): share of paying customers who cancel each month, applied to opening customers before new ones `[B-09 · CONF]`. An annual figure is converted compound, `m = 1 − (1 − a)^(1/12)`, never ÷ 12 `[B-12 · CONF · Skok]` (fixes PoC M-10) | %/month | Blank | BM-02 (B2B context only; it is revenue retention, not logo churn) | R | Q12 | P (research) or D (proxy: "how many customers did you lose last year?"); weekly churn converts as in §3.3 | **[MUST]** |
| S-R02 | **Renewal churn** per annual or quarterly plan, or per item with a commitment term over a month (S-P16): share who do not renew; applies only at renewal `[B-10 · CONF · Janz 2015; Skok 2010]`. A detector fix that relies on S-R02 being lower than monthly churn (more annual-plan share) is offered only when S-R02 was entered by the founder (§9) | % per renewal | Blank | — | R | Q12 | P / D | **[MUST]** |
| S-R03 | **Reactivation:** customers who come back (start a new term and are billed) `[B-21 · CONF · ChartMogul; Stripe]` | count or % of churned pool | 0 (M01 engine default) | — | O | — | P | **[MUST]** |
| S-R04 | **Churn path over time** (step or grid value spec on S-R01/S-R02) | % by date | — | — | O | Q12 follow-up | P | **[MUST]** |
| S-R05 | **Opening customers per plan** and, for annual plans, the renewal month of each group and its opening term price (M01 revision 4) `[B-11 · NA-E]`, `[G-18 · NA-E]` | customers, months, money | Blank | — | R if revenue status = earning | Q07, Q09 | F; D (split across plans by the founder's stated mix, labelled "assumption: split by plan mix") | **[MUST]** |
| S-R06 | **Revenue growth before the plan starts** (revision 2, review #5): MRR 3 to 6 months ago and how many months back. The answer mapper derives the monthly growth rate `CMGR = (MRR now ÷ MRR then)^(1/months) − 1` `[H-31 · CONF · a16z #10]` (18,000 now and 12,000 three months ago → 14.4714% a month). Used by the Graham test until three months of actuals exist (LastClose), as Graham asks for "revenue growth … over the last several months" `[H-27 · CORR · Graham 2015]` | money, months → %/month | Blank | — | O (required for the Graham test while earning) | Q07b | F (MRR then); D (rate) | **[MUST]** |

### 4.6 Expansion and contraction (X)

| ID | Input and help | Unit | Default & source | BM | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| S-X01 | **Plan moves:** share of renewing customers who move from one plan to another each renewal (upgrades, downgrades, monthly → annual); `churn + Σ moves ≤ 1` `[B-20 · CONF · ChartMogul; Skok]` (fixes PoC H-10) | % per renewal, matrix | — | — | O | Q13 | P | **[MUST]** |
| S-X02 | **Seat growth** (a growth or step value spec on S-P04). Seat rises are Expansion MRR; falls are Contraction. **Label (revision 2, review #9):** "applies by calendar month to every customer of the plan, including new ones, who land with the grown seat count". `seats_per_account(t)` is a calendar series (M01 §4.1.4, B-22), so growth meant as account age also raises New MRR. Use S-X04 for growth of existing accounts; seats by customer age is EG-16 [LATER] | % per month or seats by date | — | — | O | Q13 follow-up (B2B) | F / P | **[MUST]** |
| S-X03 | **Price rises to existing customers:** S-P06 with "at renewal" | — | — | — | O | Q13 | P | **[MUST]** |
| S-X04 | **Expansion and contraction % of opening MRR** on a stream with plans (EG-03): the **B2B expansion route** from revision 2 (FD-44). Applies only to customers who stay, at each term start, so new customers land at list price `[B-20 · CONF]` | %/month (per renewal on R > 1 items) | — | BM-01, BM-03 (NRR context) | O | Q13 | P | **[MUST]** (EG-03 retagged MUST in M01 rev 6 §4.1.4d; on a committed item the rate applies at each commitment end, M01-4.32) |

### 4.7 Cost of sales (G)

What counts as cost of sales: a cost that would not exist if nothing were sold; for SaaS, hosting, third-party APIs, payment and store fees, and customer support `[C-01 · CONF · IAS 1.103; IFRS 18.82(a); a16z #3]`. One gross-margin definition everywhere `[C-07 · CONF]` (fixes PoC M-5, PoC C-3).

| ID | Input and help | Unit | Default & source | BM | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| S-G01 | **Hosting per user per month,** on the average of opening and closing users `[C-04 · NA-E]` (fixes PoC M-6, PoC H-5) | money/user/month | Blank | — (no authority; P3B-24) | R if on | Q14a | D (cloud bill ÷ users) / P | **[MUST]** |
| S-G02 | **Which users drive hosting:** all users including free (template preset, FD-45) | wiring | Preset | — | — | — | — (structure) | **[MUST]** |
| S-G03 | **Third-party APIs and per-customer tools** (SMS, AI, video, email) per paying customer | money/customer/month | — | — | O | Q14b | D / P | **[MUST]** |
| S-G04 | **Card or gateway fee:** set in S-P12 | — | — | BM-19 | — | Q08b | — | **[MUST]** |
| S-G05 | **Support team:** customers one support person handles, and the monthly cost per person `[C-31 · NA-E]` (whole people, FD-14) | customers/person; money/month | Blank | — | R if `cogs.support` on | Q14c (B2B) | F / P | **[MUST]** |
| S-G06 | **Fixed infrastructure** that does not scale with users | money/month | — | — | O | Q14a | F | **[MUST]** |

### 4.8 Team and hiring (T)

| ID | Input and help | Unit | Default & source | BM | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| S-T01 | **Roster row:** role, function (sales and marketing, research and development, general and administrative, cost of sales), start date, optional end date, monthly salary or FTE, pay currency. Planned hires are rows with future dates (fixes PoC H-13) `[C-17 · NA-U]`, `[C-19 · CONF · IAS 19.11]`, `[C-22 · NA-E]` | row | Blank per row | — (salary library UNVERIFIED, P3B-24) | R per row | Q15, Q16 | F for current staff; P (web research by role and city, with citation) for planned hires | **[MUST]** |
| S-T02 | **Employer costs.** Generic: burden % of wages, no silent default `[C-23 · CONF]`. Bangladesh: no statutory social-security levy (PwC), so burden is 0% plus itemised items `[C-23 · CONF · PwC]` | % or items | Generic: blank. BD: 0% statutory (BM-26) | BM-26 | R if staff | Q15 | P (generic: research of the founder's country with citation) | **[MUST]** |
| S-T03 | **Annual increment** % and month `[C-21 · NA-U]` | %, month | — (blank = no increment) | — | O | Q16 follow-up | P | **[MUST]** |
| S-T04 | **BD festival bonus:** on for BDT models; k = 1.0 basic per festival (legal maximum); basic share of gross and festival months entered by the founder `[C-26 · CORR · Labour Rules 2015 r.111(5)]` | share, months | On, k = 1.0 (FD-18, D12); basic share and months blank | BM-27 | R for BDT models with staff | Q15 (BD) | F | **[MUST]** |
| S-T05 | **Performance bonus** % `[C-29 · CONF]` | % | — | — | O | — | F | **[MUST]** |
| S-T06 | **Sales commission:** rate and base (% of subscription revenue now; new bookings with EG-07); expensed as incurred, labelled for IFRS for SMEs `[C-30 · CORR]` | % | — | — | O | Q16 follow-up | F / P | **[MUST]** |
| S-T07 | **Contractor rows:** fee basis, supplier terms; no burden `[M01 §4.4.1]` | row | — | — | O | Q15 | F | **[MUST]** |
| S-T08 | **Payroll timing:** paid in the month, or the following month `[C-34 · CONF · BLA s.123(1)]` | enum | Model default (paid in the month) | — | O | — | F | **[MUST]** |

### 4.9 Operating costs (O)

| ID | Input and help | Unit | Default & source | BM | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| S-O01 | **Total monthly spend today (snapshot).** Everything you pay in a month, including salaries, ads, cloud and tools. Kept as the reference total: each itemising batch lowers the snapshot line to the remainder "spend not yet itemised" (M02-3.7, FD-42) | money/month | Blank | — | R at L1 | Q06 | F; D (proxy: people × average cost) | **[MUST]** |
| S-O02 | **Rent and office** `[C-08 · NA-E]` | money/month | — | — | O | Q17 | F | **[MUST]** |
| S-O03 | **Software and tools per person** `[C-05 · NA-E]` | money/head/month | — | — | O | Q17 | F / P | **[MUST]** |
| S-O04 | **Legal, accounting and audit,** monthly or annual, optionally paid in advance `[C-13 · CONF · IAS 1.27–28]` | money by frequency | — | — | O | Q17 | F / P | **[MUST]** |
| S-O05 | **Other marketing** not tied to a channel | money/month | — | — | O | Q17 | F | **[MUST]** |
| S-O06 | **Outsourced development,** expensed and labelled "not assessed for capitalisation under IAS 38.57" `[C-15 · CORR]` (fixes PoC H-14) | money/month | — | — | O | Q17 | F | **[MUST]** |
| S-O07 | **Other cost lines** (three spares the AI may rename and switch on) | money by frequency | — | — | O | Q17 | F | **[MUST]** |
| S-O08 | **Inflation or escalation** by year `[C-11 · CONF · BBS]` | %/year | — | BM-15 (BD only) | O | — | P | **[SHOULD]** |
| S-O09 | **Cost currency** per line (USD tools paid from a BDT company) `[C-12 · CONF]` | ISO + FX path | — | BM-16 | O | Q20 | P | **[MUST]** |

### 4.10 Capex (K)

| ID | Input and help | Unit | Default & source | BM | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| S-K01 | **Equipment per new hire:** cost and class (IT equipment); straight line over the class life `[D-01 · CONF · IAS 16.7]`, `[D-03 · CONF]` | money/hire | — | — | O | Q16 follow-up | F / P | **[MUST]** |
| S-K02 | **Other dated purchases** | money, date, class | — | — | O | Q17 | F | **[MUST]** |
| S-K03 | **Capitalisation threshold:** purchases below it are expensed `[D-01 · CONF · IAS 16.9]` | money | Blank | — | R if capex on | Q16 follow-up | F | **[MUST]** |
| S-K04 | **Useful life** per class: M01's per-class reference values (end-user IT 3 years), labelled "UNVERIFIED for Bangladesh — reference: India Companies Act 2013 Sch. II" `[D-07 · NA-U]` | years | M01 class value, labelled | — | R if capex on | — | P | **[MUST]** |

### 4.11 Financing and cash (F)

| ID | Input and help | Unit | Default & source | BM | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| S-F01 | **Cash in the bank today** (a range is accepted; the midpoint is used and the range kept) | money | Blank | — | R | Q05 | F only (never researched) | **[MUST]** |
| S-F02 | **Opening equity:** founder shares and par (company), or owner capital. Opening retained earnings is the labelled balancing figure (FD-05) `[D-37 · CONF]`, `[G-17]` | shares, money | Blank | — | R | Q18a / form | F | **[MUST]** |
| S-F03 | **SAFEs already signed:** amount, signing and receipt dates, post- or pre-money cap, discount, MFN. Held as a liability at cost, labelled (FD-08) `[I-23 · CORR]`; conversion maths in M09. In Bangladesh-domiciled models a "take legal advice" notice shows (FD-25) | rows | — | — | O | Q18a | F | **[MUST]** |
| S-F04 | **Planned raise:** amount, close month, instrument, pre-money, option-pool target after the round. In the "Planned raise" scenario only `[I-38 · CONF]` | money, month, enum, % | — | BM-14 (timing policy) | O | Q18b | F; P (round size by goal seek for a target runway, from M05) | **[MUST]** |
| S-F05 | **Venture debt:** amount, drawdown, rate, interest-only months, term `[D-21 · CONF]` | loan terms | — | — | O | Q18b follow-up | F | **[SHOULD]** |
| S-F06 | **Overdraft or credit line:** limit, rate, commitment fee `[D-32 · CONF]` | terms | — | — | O | Q18b follow-up | F | **[SHOULD]** |
| S-F07 | **Interest earned on cash** `[D-33 · NA-U]` | %/year | — | — | O | — | P | **[MUST]** |
| S-F08 | **Closed round** (revision 2, review #11): a priced round that has closed or is signed with a fixed close date: amount, close month, instrument, price per share or pre-money, option-pool target. In Main, `financing.closed_round` (M02-3.8); a round before the start month is opening equity (S-F02) instead | money, month, enum, % | — | — | O | Q18a; "Mark as closed" | F | **[MUST]** |

### 4.12 Tax (Z)

| ID | Input and help | Unit | Default & source | BM | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| S-Z01 | **Tax pack:** from S-B04 | — | — | — | R | Q03 | — | **[MUST]** |
| S-Z02 | **Generic income-tax rate** (flat, or bands with M01 Stage 4) `[E-02 · CONF]` | % | Blank | — | R (generic) | Q19 | P (research of the country's statutory rate, with citation) | **[MUST]** |
| S-Z03 | **Loss carry-forward** years and cap (generic) `[E-03 · CONF]` | years, % | Unlimited, no cap (M01 default) | — | O | Q19 | P | **[MUST]** |
| S-Z04 | **Tax payment lag** after year end (generic) `[E-06 · CORR]` | months | 6 (M01 default) | — | O | Q19 | P | **[MUST]** |
| S-Z05 | **BD company rate:** 27.5% from the BD estimate pack; 25% only with a bank-transfer attestation, set by hand `[E-11 · CONF (secondary)]` | % | Pack value (SECONDARY-VERIFIED) | BM-17 | — | Q19 | — (attestation is manual only, FD-33) | **[MUST]** |
| S-Z06 | **BD advance-tax payments** entered as dated amounts `[E-29 · CONF]` | money, date | — | — | O | Q19 | F | **[MUST]** |
| S-Z07 | **VAT or sales-tax status of the stream.** BD: domestic SaaS reportedly 15% from FY2025-26 and exports zero-rated (secondary, not verified against NBR); a startup exemption was proposed. **No default**; the founder chooses, with an UNVERIFIED badge (FD-47) `[E-23 · CONF]` (rate), treatment of SaaS UNVERIFIED | enum | Blank (BD); generic: sales tax off until a rate is set | BM-18 | R (BD) | Q19 | P (research with citation); the founder confirms | **[MUST]** |
| S-Z08 | **Generic sales tax:** rate, period, lag `[E-30 · CONF]` | %, enum, months | — | — | O | Q19 | P | **[MUST]** |
| S-Z09 | **ITES exemption** (Bangladesh): M01 [LATER]; an attestation, manual only `[E-16 · CORR]` | toggle | Off | — | — | — | — | **[LATER]** |

**VDS/TDS notice [MUST] (revision 2, review #21).** In a BDT-functional model with a `bank_transfer` share above 0, the stream, the cash chart and the investor pack's "not modelled" notes show: "VAT and income tax deducted at source (VDS/TDS) by corporate customers are not modelled: cash from corporate customers may be lower than invoiced." Withholding itself is M01 E-28 [LATER].

### 4.13 Opening balances and actuals (H)

| ID | Input and help | Unit | Default & source | BM | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| S-H01 | **Opening balance sheet** beyond cash and equity: receivables, payables, deposits, equipment held, loans `[G-18 · NA-E]`, M01 §6.7 | money per line | — | — | O | Q04 / form | F | **[MUST]** |
| S-H02 | **Opening customers per plan:** S-R05 | — | — | — | — | — | — | **[MUST]** |
| S-H03 | **Opening deferred revenue:** derived from S-R05 (M01); shown beside the founder's own figure with a warning on difference (M01 revision 4) | money | Derived | — | — | — | — | **[MUST]** |
| S-H04 | **Actuals mapping targets** for M10: MRR and customers by plan, new and churned customers, revenue, cost of sales, operating costs by function, headcount, cash. Stripe CSV preset (R12) | series | — | — | O | Monthly loop | F (import) | **[MUST]** |
| S-H05 | **Last close** month per scenario (M01-3.26) | month | — | — | O | Monthly loop | F | **[MUST]** |
| S-H06 | **Collection terms** for invoiced B2B customers (days, or a custom split; bad-debt %) `[F-01 · NA-E]`, `[F-02 · NA-U]` | days, % | Model default (collected in the month) | — | O | Q21 | F | **[MUST]** |

---

## 5. The SaaS benchmarks library

### 5.1 Policy (FD-41)

| Requirement | Rule |
|---|---|
| M02-5.1 **[MUST]** | **Only cited sources enter the shipped library.** An entry needs a source of authority level 1–4 (`SOURCES-BRIEF.md`) quoted in a Phase 3 file, its date, its segment and its definition. Status `VERIFIED` (quoted in a Phase 3 source file) or `POLICY` (a Finioo choice, labelled so on every screen) |
| M02-5.2 **[MUST]** | **Library entries are ranges and thresholds, not defaults.** They appear beside an input (`ProposedValueCard` range band, `AssumptionCard` band) and as detector thresholds. They never fill an input silently (M02-3.2) |
| M02-5.3 **[MUST]** | **UNVERIFIED entries never ship as "typical".** They are kept below as the Phase-3b to-do list. Until sourced, the AI may still research the input live (M06 tier T2), showing the web source, quote, date and a "secondary" or "single source" confidence badge (rev3-ai-copilot §5.3) |
| M02-5.4 **[MUST]** | **Definitions travel with numbers.** Revenue retention is never compared with logo churn, and an LTV:CAC band is shown only against the LTV variant it was written for `[H-20 · CORR]` |
| M02-5.5 **[MUST]** | **Region and sample honesty.** None of the SaaS sources below states a Bangladeshi sample. Each shows "sample region not stated (likely US-centric); not verified for Bangladesh". Where a source states its sample, the label says so (revision 2: SaaS Capital's retention figures by contract value exclude companies under $1M ARR) |

### 5.2 Shipped entries

Access dates: 2026-10-21 for every SaaS source (sources-B-C-H register); 2026-10-20 for BBS and Bangladesh Bank (seg-market-bd). Revision 2 re-read Sacks, Skok's Detailed Definitions, Bessemer's "Scaling to $100 Million", SaaS Capital RB32, Apple's Small Business Program and subscriptions pages, and Google Play's service-fee page on **2026-10-23** (`reviews/M02-TRIAGE.md` §6).

| ID | Measure | Value or band | Segment | Source and date | Status | Used for |
|---|---|---|---|---|---|---|
| BM-01 | NRR median | 101% (2025); ACV under $12k: 98% | Private B2B SaaS: survey of more than 1,000 companies; the figures by contract value **exclude companies under $1M ARR** | SaaS Capital, "What is a good retention rate…" (2025-09-18) and RB32 (2025, Figure 1) `[H-12 · CONF]` | VERIFIED | NRR display band |
| BM-02 | GRR median and floor | Median 91%; "GRR must be at least 90%" (2025). ACV under $12k: median 90%; month-to-month contracts: 89% | As BM-01 (by-ACV figures exclude companies under $1M ARR) | SaaS Capital RB32 (2025) `[H-11 · CONF]`; ACV and contract-length figures re-read 2026-10-23 | VERIFIED | A-CHURN threshold (B2B); GRR band. Because the under-$12k median is 90%, about half of those companies sit below the floor: A-CHURN words it as "below the median-company floor" when ARR < $1M or the annual price per customer is under $12k (§9) |
| BM-03 | NRR bands | 100% good, 110% better, 120%+ best | Cloud companies | Bessemer, State of the Cloud 2023 (2023-04-11) `[H-12 · CONF]` | VERIFIED | NRR display band |
| BM-04 | CAC payback bands | 12–18 months good, 6–12 better, 0–6 best | Cloud companies | Bessemer, State of the Cloud 2023 `[H-21 · CONF]` | VERIFIED | Payback display band |
| BM-05 | CAC payback by segment | "SMB-focused accounts, you should target CAC payback <12 months"; mid-market "<18 months"; enterprise "<24 months". No contract-value cut-offs are given for the segments | B2B by customer size (S-B12) | Bessemer, "Scaling to $100 Million" (2021-09-21) `[H-21 · CONF]`; re-read 2026-10-23 | VERIFIED | A-CAC-PAYBACK threshold when S-B12 is set |
| BM-06 | CAC payback guidance | "we suggest that Months to Recover CAC should be less than 12 months" (the guideline "was written back in 2011"). Context, not thresholds: "In many enterprise businesses, where there is a Land and Expand model, Months to recover CAC can be around 20 months"; "As Sales Efficiency drops to 0.5, your Months to recover CAC increases to 24 months" (a worked example) | SaaS | Skok, "SaaS Metrics 2.0 – Detailed Definitions" (re-read 2026-10-23); "Startup Killer" (2009-12-22): "Aim to recover your CAC in < 12 months" `[H-21 · CONF]` | VERIFIED | A-CAC-PAYBACK when no segment is set: **12 months** (revision 2; was 24). The "> 24 should aim to improve" wording of sources-B-C-H H-21 was not found on the page on 2026-10-23 and is no longer used |
| BM-07 | LTV:CAC minimum | "higher than 3", assuming "the simpler LTV formula that does not include a Gross Margin adjustment, and that you have a Gross Margin of 80% or higher". On the margin-adjusted LTV Finioo displays, the equivalent is **3 × subscription GM%** (2.4× at 80%, 2.7× at 90%; arithmetic on the source); below 80% gross margin the rule does not apply | SaaS | Skok, Detailed Definitions (re-read 2026-10-23); "Startup Killer" `[H-20 · CORR]` | VERIFIED (3 × GM% is arithmetic on the source) | A-LTV-CAC threshold on the simple (undiscounted) LTV |
| BM-08 | LTV:CAC, later stage | > 4× | SaaS raising a Series C | Janz, "SaaS Funding Napkin" (May 2016) `[H-20 · CORR]` | VERIFIED | Display band (Raise purpose) |
| BM-09 | Burn multiple bands and stage | < 1× amazing; 1–1.5× great; 1.5–2× good; 2–3× suspect; > 3× bad ("For venture-stage startups, these are reasonably good rules of thumb"). By stage: "a seed stage company might have a Burn Multiple of 3 because it just started selling. After the Series A, it might drop to 2." Pre-revenue: "net new ARR will be zero so the ratio will not even compute" | Venture-backed SaaS | Sacks, "The Burn Multiple" (2020-04-23), bands transcribed from an image; stage sentences re-read 2026-10-23 `[H-24 · CONF]` | VERIFIED | A-BURN-MULTIPLE, A-HIRE-TIMING: stage-aware thresholds (§9) |
| BM-10 | Magic number | ≥ 0.75 "start pouring on the gas"; > 1.5 exceptional; 0.7 alternative | SaaS | Leckie, Hummer Winblad (2008-03-17); Scale VP (2021-09-15) `[H-22 · CONFLICT · FD-20]` | VERIFIED | Display band |
| BM-11 | Quick ratio | ≥ 4 desirable | SaaS | Hamid (SaaStr, 2017-08-16) `[H-30 · CONFLICT · FD-21]` | VERIFIED | Display band |
| BM-12 | Rule of 40 | Growth + profit ≥ 40%; meaningful at scale ("at least $50 million in revenue") | Scaled SaaS | Feld (2015-02-03); Wilson (2015-02-10); Bessemer `[H-29 · CONFLICT · FD-13]` | VERIFIED | Display band, with the scale note when ARR is small |
| BM-13 | LTV discount rate | 10% a year (`d = 1.10^(1/12) − 1 ≈ 0.797%` a month) | SaaS | Skok, "What's your TRUE customer lifetime value?" (2015-12-10) `[H-18 · CONFLICT · FD-12]` | VERIFIED | Discounted LTV (M05) |
| BM-14 | Raise lead time and buffer | Raise-by = cash-zero − 6 months; raise size adds 3 months of net burn as a buffer (catalogue H-28 form) | Founders | Finioo policy (FD-17); no originator source `[H-28 · NA-U]` | POLICY | Raise-by tick on the runway gauge (6 months), A-RAISE-TIMING (M02-9.1) |
| BM-15 | Bangladesh CPI inflation | 8.34% (September 2026) | Bangladesh | BBS homepage release `[C-11 · CONF]` | VERIFIED | S-O08 proposal (BD costs) |
| BM-16 | BDT per USD | ৳123.65 (Bangladesh Bank weighted average rate, 2026-10-19) | Bangladesh | Bangladesh Bank exchange-rate sheet [seg-market-bd S1] | VERIFIED (dated; "WAR" wording to confirm, M01 O-22) | S-B10, S-P14, S-O09 proposals |
| BM-17 | BD company income tax | 27.5% non-listed; 25% with attestation | Bangladesh companies | BD estimate pack `[E-11 · CONF (secondary)]` | SECONDARY-VERIFIED (pack) | Pack value, not a template default |
| BM-26 | BD employer social security | None mandatory ("Social security is not mandatory in Bangladesh") | Bangladesh employers | PwC Tax Summaries `[C-23 · CONF]` | VERIFIED | S-T02 BD statutory 0% |
| BM-27 | BD festival bonus | Up to one month's basic per festival, two festivals, after 12 months' service | Bangladesh | Labour Rules 2015 r.111(5) `[C-26 · CORR]` | VERIFIED | S-T04 |
| BM-20 | Apple App Store commission | Small Business Program: "a reduced commission rate of 15% on paid apps and Apple In-App Purchases" for developers with up to $1M proceeds in the prior calendar year (standard rate for the rest of a year once $1M is passed). Standard auto-renewable subscriptions: developer receives 70% "During a subscriber's first year of service" and 85% "After a subscriber accumulates one year of paid service" (free trials excluded). EU alternative terms differ | App developers | Apple Developer, "App Store Small Business Program" and "Auto-renewable subscriptions" pages, read 2026-10-23 (primary) | VERIFIED (proposal band, programme and market dependent) | S-P12 proposal for `apple_app_store`; never a default (FD-47) |
| BM-32 | Google Play service fee | Most markets: "15% for automatically renewing subscription products" regardless of earnings. EEA, UK and US from 30 Jun 2026, Australia and Japan from 30 Sep 2026: auto-renewing subscriptions 10% plus a 5% billing fee when Google Play Billing is used. Alternative billing in South Korea and India: the rate "reduced by 4%" | App developers | Google Play Console Help, "Service fees" (answer 112622), read 2026-10-23 (primary) | VERIFIED (proposal band, market dependent) | S-P12 proposal for `google_play`; never a default (FD-47) |

### 5.3 Not shipped: UNVERIFIED entries (the Phase-3b list)

| ID | Measure | What we have | Why it does not ship | Source needed |
|---|---|---|---|---|
| BM-18 | BD VAT on SaaS | 15% domestic from FY2025-26; exports zero-rated; startup relief proposed (practitioner blog and press) [seg-market-bd S23–S26] | Secondary, not checked against NBR text | P3B-23 |
| BM-19 | Card and gateway fees | G1's 2.9% is a **test fixture**, not a benchmark | No Phase 3 source read | P3B-22 |
| BM-33 | App-store payout lag, refunds, tax remittance | Not read (commission rates moved to BM-20 and BM-32 in revision 2) | P3B-10 open for these terms | P3B-10 |
| BM-21 | CAC payback median 16 months (top quartile ≤ 6, bottom ≥ 24) | Benchmarkit 2026 via secondary write-ups (rev3-ai-copilot §5.5) | Primary report not opened | P3B-21 |
| BM-22 | NRR ~101–102%, GRR ~84% | Same secondary family; GRR conflicts with SaaS Capital's 91% (different samples or definitions) | Secondary; conflicting | P3B-21 |
| BM-23 | SMB monthly logo churn 2–4% | An illustrative line in rev3-founder-personas §2.7 | No source | P3B-17 |
| BM-24 | SaaS gross margin "warning below 65%" | rev3-ai-copilot detector draft | No source | P3B-20 |
| BM-25 | B2C trial and freemium conversion, consumer churn, refund rates, annual-plan share | None | No source | P3B-18, P3B-19 |
| BM-28 | Runway norms (12 / 18 / 24 months) and round size for 18–24 months | Persona trigger research and copilot heuristics | Founder-practice heuristics, no study | P3B-27 |
| BM-29 | Salaries by role and city (Dhaka, global) | None | No survey read | P3B-24 |
| BM-30 | Hosting cost per user | None (product-specific) | No meaningful benchmark exists; derive from the founder's own bill | — (answer by proxy) |
| BM-31 | Annual-prepay discount 20–25% | Observed on ~10 finance tools' pricing pages (comp-startup-smb) | Not a SaaS-wide benchmark | P3B-18/P3B-17 |

---

## 6. Metrics and KPIs the template displays

Definitions are **decided in M05** (one registry, `[H-01 · CONF]`). This table lists what the SaaS template displays, the definition it expects from M05, and where it shows. "M05 decision" names the founder decision that fixes a CONFLICT.

| Metric | Definition (from sources-B-C-H) | Source and verdict | Shown on | M05 decision | B2B / B2C note |
|---|---|---|---|---|---|
| MRR | Σ active recurring subscriptions × monthly-normalised price, ex-tax; excludes one-off fees, services, usage overage, free users | `[H-02 · CONF · ChartMogul; Stripe; a16z #2]`, `[B-46 · CORR]` | Home, Metrics | — | Free and trial users carry 0 MRR |
| ARR (run-rate) | 12 × MRR, labelled "ARR (run-rate)". While the snapshot is on, 12 × S-B11, labelled "from the MRR you told us" (review #18) | `[H-03 · CONF · Skok; ChartMogul]` | Home (Raise), Metrics | — | |
| MRR bridge | Close = Open + New + Expansion + Reactivation − Contraction − Churned + FX movement; gap exactly 0 (ID-10) | `[H-04 · CONF · Stripe; ChartMogul; Hsu]` | Metrics (`WaterfallChart`) | — | Conversions from free or trial are New (P3B-11) |
| Net new MRR | New + Expansion + Reactivation − Contraction − Churned | `[H-05 · CONF]` | Metrics | — | |
| Logo churn | Customers lost in t ÷ customers at the start of t | `[H-06 · CONF · a16z #11; ChartMogul]` | Metrics | — | B2C: paying customers only; free-user leave rate shown separately |
| Gross revenue churn | (Churned + Contraction MRR) ÷ opening MRR | `[H-07 · CONF · Janz; Baremetrics; Stripe]` | Metrics | — | |
| Net revenue churn | (Churned + Contraction − Expansion) ÷ opening MRR; always beside gross | `[H-08 · CONF · a16z #11; Skok]` | Metrics | — | |
| GRR | Trailing-12 base cohort, churn and contraction only, ≤ 100% | `[H-11 · CONF · SaaS Capital; KBCM]` | Metrics (band BM-02) | — | B2B emphasis |
| NRR | MRR now from customers of 12 months ago ÷ their MRR then (cohort form); monthly NRR only as a diagnostic, never × 12 | `[H-12 · CONF · SaaS Capital; KBCM]` | Metrics (bands BM-01, BM-03) | — | B2B emphasis |
| ARPA / ARPU | ARPA = MRR ÷ paying accounts; ARPU = revenue ÷ average users. Formula in every tooltip | `[H-13 · CONF · ChartMogul; a16z]` | Metrics | — | B2C shows both; LTV and payback use ARPA |
| Paying customers and total users | Roll-forward outputs; free and trial counted as users, not customers | `[B-09 · CONF]`, M01 §4.1.4a | Home (B2C), Metrics | — | |
| Trial conversion, free → paid rate | Converters ÷ trial users reaching term end; moves out of `free` ÷ opening free users | NEW; arithmetic `[NA-E]`; catalogue entries needed (H-37, H-38 proposed) | Metrics (`FunnelChart`) | M05 to add | Any model with free or trial items |
| CAC (blended) | Fully loaded S&M (paid media + S&M payroll with burden + S&M tools) ÷ new paying customers; monthly and trailing 3 months; null with no new customers | `[H-14 · CONF · Skok; a16z #8; KBCM]` | Metrics | — | B2C: new paying = conversions + direct paid sign-ups |
| CAC (paid) | Total S&M acquisition cost ÷ new customers acquired through paid channels | `[H-15 · CORR · a16z #8]` | Metrics | — | B2C needs EG-06 (channel attribution through trials); until then shown only for B2B |
| CPA by channel | Channel spend ÷ channel-attributed new customers (an input echo) | `[B-24 · CONF]`, `[H-15 · CORR]` | Build cards | — | B2C: "cost per sign-up" |
| Subscription gross margin | (Subscription revenue − subscription COGS) ÷ subscription revenue; services margin separate | `[H-17 · CONF · KBCM; Skok]`, `[C-07 · CONF]` | Home (Bootstrap), Metrics | — | Store fees are cost of sales (gross presentation, labelled) |
| LTV, discounted (headline) **and** simple, **side by side** | Discounted: ARPA × GM% ÷ (c + d), c = monthly gross MRR churn, d from 10% a year. Simple: ARPA × GM% ÷ c, labelled "undiscounted" | `[H-18 · CONFLICT · Skok 2013, 2015; a16z #5]` | Metrics | FD-12 (changed: discounted, simple beside it) | |
| LTV:CAC | LTV ÷ blended CAC; band shown against the LTV variant it was written for: 3 × GM% on the simple LTV when subscription GM ≥ 80%, no pass or fail below 80% ("Skok's rule assumes a gross margin of 80% or more"), no Skok band on the discounted LTV; suppressed before growth is "repeatable and scalable" | `[H-20 · CORR · Skok; Janz]` | Metrics (BM-07, BM-08) | — | |
| CAC payback | Blended CAC ÷ (new-customer ARPA × subscription GM%) | `[H-21 · CONF · Skok; KBCM; BVP]` | Home (Operate), Metrics (BM-04/05/06) | — | B2C: shown without a threshold line until P3B-18 |
| Magic number | (Recurring revenue_Q − Recurring revenue_Q−1) × 4 ÷ S&M expense_Q−1 | `[H-22 · CONFLICT · Leckie 2008; Scale VP]` | Metrics (BM-10) | FD-20 | |
| Gross and net burn; debt service | Net burn = max(0, −(CFO + CFI)); gross burn = operating + investing outflows; debt service on its own line | `[H-23 · CONFLICT · a16z #12; Carta]` | Home, Metrics | FD-11 | |
| Burn multiple | Net burn ÷ net new ARR, quarterly; null when net new ARR ≤ 0 (a null with net burn > 0 and revenue is shown as "burning without ARR growth", not as blank) | `[H-24 · CONF · Sacks]` | Home (Raise), Metrics (BM-09, bands by stage S-B13) | — | |
| Runway | Headline: months to the forward cash-zero date (below minimum cash if set); beside it: cash ÷ trailing-3-month net burn; never negative; never months × 30 | `[H-25 · CONFLICT · a16z #12; Carta; Graham]` | Hero (Raise, Operate) | FD-11 | |
| Cash-zero date and low point | First month cash < minimum; lowest cash and its month; read from M01's funding-gap series (M01-6.21) | `[H-26 · NA-E]` | Hero sub-line, cash chart | — | |
| Default alive (Graham test) | Expenses flat at the trailing-3-month level, revenue at trailing CMGR (3–6 months), no new funding: alive if monthly profit ≥ 0 before cash runs out. **Before three months of actuals (revision 2):** expenses = the start-month total cost; revenue = start-month MRR growing at S-R06's CMGR. **Not computed** when pre-revenue or when S-R06 is blank without actuals: the hero falls back to runway (FD-40, O-M02-02). "Plan survives without new funding" is a separate, differently named indicator | `[H-27 · CORR · Graham 2015]` | Hero (Bootstrap), Home (Raise) | — | |
| Raise-by date and raise size | Raise-by = cash-zero − 6 months; raise size for N months of runway with a 3-month buffer; Finioo policy | `[H-28 · NA-U]` | Home (Raise) | FD-17 | |
| Rule of 40 | YoY run-rate ARR growth + EBITDA margin (TTM); FCF margin option; scale caveat | `[H-29 · CONFLICT · Feld; Wilson; BVP]` | Metrics (BM-12) | FD-13 | |
| Quick ratio | (New + Expansion + Reactivation MRR) ÷ (Churned + Contraction MRR), labelled "incl. reactivation"; null on a zero denominator | `[H-30 · CONFLICT · Hamid; Hsu]` | Metrics (BM-11) | FD-21 | |
| Growth rates | MoM, YoY, CMGR = (latest ÷ first)^(1/months) − 1; null on a zero base | `[H-31 · CONF · a16z #10]` | Home, Metrics | — | |
| Gross margin (total) | (Revenue − cost of sales) ÷ revenue; one definition | `[C-07 · CONF]` | Metrics | — | |
| Headcount and revenue per employee | Month-end headcount; TTM revenue ÷ average headcount (UNVERIFIED label) | `[C-17 · NA-U]`, `[H-32 · NA-U]` | Metrics | — | **[SHOULD]** for revenue per employee |
| Bookings, billings, revenue | Kept apart; billings − revenue = Δ deferred revenue | `[H-34 · CONF · a16z #1, #7]` | Metrics (B2B with annual plans) | — | New bookings need EG-07 |
| Cohort retention matrix | From actual cohorts only, never synthesised | `[H-36 · CONF]` | — | — | **[LATER]** (fixes PoC M-10) |

---

## 7. Outputs and screens the template drives

Screen tabs follow `AppShell` (`PanelTabId`: home, build, results, scenarios, funding, outputs, history). Component names are from `docs/design/finioo/system/project/components`.

### 7.1 Home, by purpose

One `HeroNumber` per screen (design rule), four `KpiCard`s, one chart, the top three `RecommendationCard`s and a `ChecksStrip`.

| Purpose | `HeroNumber` | `KpiCard` row | Chart | Tag |
|---|---|---|---|---|
| Raise | `variant="runway"`: months of runway, cash-zero month, `Gauge` on the one runway policy (M02-9.1): red below 12 months, amber 12–18, green from 18, a tick at 6 months labelled "raise-by" (BM-14) | ARR (run-rate) · Net burn · Raise-by date · Burn multiple | `LineChart`: cash with zero marker and the funding-gap months | **[MUST]** |
| Operate | `variant="runway"` with `deltas` vs last month and vs plan | MRR vs plan (`Delta`) · Net burn vs plan · NRR (B2B) or paying customers (B2C) · CAC payback | `LineChart`: plan vs actual cash (actual solid, forecast dashed) | **[SHOULD]** (revision 2: needs M10 actuals). Fallback: the Raise layout with CAC payback in place of the raise-by date |
| Bootstrap | `variant="trend"`: Default alive / dead (Graham test), the month profit turns positive, `Sparkline` of monthly profit; runway in `context`. Pre-revenue or no growth history: `variant="runway"` with "Default alive needs revenue growth to test" (FD-40) | MRR · Subscription gross margin · Monthly profit · Runway | `ComboChart`: revenue bars with net margin % in its own band | **[MUST]** |

Every figure carries a `Certainty` tag (actual, forecast, estimate, ai) and an `ExplainPopover` with formula, drivers and sources.

### 7.2 Build

| Element | Component | Rule |
|---|---|---|
| Section per §4 group, in §8.6 order | `Tabs` or section list; `EmptyState` for an unfilled section | Readiness meter shows L1/L2/L3 (§8.5) |
| One card per input | `AssumptionCard` with `NumberField`, `PercentField`, `CurrencyField`, `MonthPicker`, `Select`, `Switch`, `GridEditor` (series), `RadioGroup` | The card shows unit, source chip (Founder, Template, Benchmark, AI research), range band if a BM entry exists, and history |
| Preset choice | `SegmentedControl` (B2B / B2C) | Applies the preset batch (M02-3.4) |
| AI proposal | `ProposedValueCard`: value, range, `source` (required), `checkedOn` | "No source, no proposal" is the component's own rule |
| After any change | `ChangeCard` with KPI deltas and Undo | |
| Upload | `FileDrop` (deck, Stripe CSV, spreadsheet) | Extraction is M06/M10 |

### 7.3 Results → Metrics (the SaaS pack)

| View | Component | Tag |
|---|---|---|
| MRR bridge by month or quarter | `WaterfallChart` | **[MUST]** |
| MRR by plan | `StackedAreaChart` | **[MUST]** |
| New customers (bars) with logo churn % (own band) | `ComboChart` | **[MUST]** |
| Sign-ups → trials → paying (any model with free or trial items) | `FunnelChart` (needs EG-09 for sign-up counts from the funnel mode; with CPA mode the stages come from plan roll-forwards; with the lag form S-V05, waiting sign-ups are not shown, labelled) | **[MUST]** |
| CAC payback by quarter against the segment threshold (B2B; B2C has no threshold line) | `BarChart` with a threshold line | **[MUST]** |
| Unit-economics figures (§6) | `KpiCard` grid | **[MUST]** |
| Statements: P&L, balance sheet, cash flow (monthly 36, then annual) | `StatementTable` | **[MUST]** |
| Integrity checks | `ChecksStrip` | **[MUST]** |
| Opex mix by function | `DonutChart` | **[SHOULD]** |
| Cohort retention | `HeatmapChart` | **[LATER]** |

### 7.4 Scenarios and Funding

| View | Component | Owner | Tag |
|---|---|---|---|
| Runway, ARR, burn across scenarios | `ScenarioCompareChart` | M08 | **[MUST]** |
| Runway sensitivity to churn, CPA, price, hiring dates | `TornadoChart` | M08 | **[SHOULD]** (revision 2). Fallback: `ScenarioCompareChart` and the Δ runway on each detector card |
| Cap table: today → SAFE conversion → pool top-up → new money | `CapTableView` | M09 | **[MUST]** |
| Raise and hiring plan on a calendar | `TimelineChart` | M09, M05 | **[SHOULD]** |

### 7.5 Outputs (M11 owns layout; the template fixes the sections)

**Investor pack** (A-D1, A-D2) **[MUST]**: cover; the ask (raise amount, use of funds, months of runway it buys, raise-by date); key metrics (ARR, growth, net burn, burn multiple, runway); MRR bridge and MRR by plan; unit economics (CAC blended and paid, payback, LTV discounted and simple, LTV:CAC, GRR, NRR); P&L, balance sheet and cash flow (monthly to month 36, annual to year 5); hiring plan by function; cap table and pro-forma round (M09); assumptions book with every input's source chip, certainty and BM entry; checks; "not modelled" notes (IFRS for SMEs labels, deferred tax, IAS 38 capitalisation, store gross/net assumption, SAFE at cost, VDS/TDS withholding for BDT models with bank-transfer customers, snapshot lines still on, UNVERIFIED badges in use).

**Deck numbers**: the unit-economics table and the chart series as CSV **[MUST]**; the Home charts as PNG **[SHOULD]** (revision 2).

**Monthly investor update** (A-D10) **[MUST]** per D2's founder features: KPIs vs plan, cash and runway, MRR bridge for the month, highlights, lowlights and asks (AI-drafted from model cells, M11/M06). Revision 2 proposes **[SHOULD] until M10 actuals ship** (PD-M02-1 in `reviews/M02-TRIAGE.md` §5; not applied, because it narrows a D2 consequence).

---

## 8. The interview plan and the manual form

### 8.1 Principles

| Requirement | Rule | Source |
|---|---|---|
| M02-8.1 **[MUST]** | **Order:** purpose → describe or upload → location and currency → money today → revenue engine → team and costs → funding → optional details | `[ai-plan-generators §8.2 O1–O5]`, `[rev3-ai-copilot §4.2–4.3]` |
| M02-8.2 **[MUST]** | One question per turn: one topic, with at most two numbers that describe the same thing (spend and the customers it brings; MRR and the customers paying it). Voice: at most ~15 words plus an example. Answers in batches only when the founder volunteers them. A question that cannot meet this is split (revision 2) | rev3-ai-copilot §4.6 |
| M02-8.3 **[MUST]** | Every answer becomes ordinary operations (`set_input`, `toggle_component`, `toggle_dimension_item`, `rename`, `add_row`, `set_opening_balance`), applied at once with a `ChangeCard` and Undo (D3, D9). The answer mapper that turns words into values is deterministic code; the AI never does the arithmetic | rev3-ai-copilot §4.1; M01 §9 |
| M02-8.4 **[MUST]** | The interview can be left at any point; unanswered questions stay on an "open questions" list. Every answer stays editable (no locked inputs) | `[ai-plan-generators §8.2 O7]` |
| M02-8.5 **[MUST]** | A founder-confirmed value is never changed by regeneration or "you decide the rest" | M01-7.9; `[ai-plan-generators D9]` |
| M02-8.6 **[MUST]** | Questions the founder already answered in text or a document are skipped; extracted values show their page ("from your deck, p.7") | rev3-ai-copilot §4.5 |
| M02-8.7 **[SHOULD]** | The next question is chosen by importance × sensitivity × uncertainty on runway (rev3-ai-copilot §4.1). **MUST fallback:** the fixed order below | rev3-ai-copilot §4.1 |

### 8.2 Core questions (28, counting branches) and branches

"Targets" are §4 input IDs. "If I don't know" follows §8.4. **Revision 2 (review #10)** split Q11, Q14 and Q18, moved the channel fees from Q14 to Q08b, split seats and the commitment term out of Q09, added the B2B segment (Q08c) and the growth-history question (Q07b), and recounted. There are **28 core question IDs**; branches decide which are asked. Examples: a sales-led B2B founder who is earning, has two plans with annual commitments billed monthly, invoices by card and bank transfer, and is raising is asked **26**; a pre-revenue B2C app with a free plan, a trial, a monthly and an annual plan, and card plus App Store payments (G1-B2C's shape) is asked **21**.

| Q | Stage | Question (plain words) | Branch | Targets | If "I don't know" |
|---|---|---|---|---|---|
| Q01 | 0 Purpose | "What is this model for first: raising money, running the company month to month, or checking you can grow without outside money?" | All | S-B01 | Default to Operate, flagged as an open question |
| Q02 | 0 Describe | "Tell me about the business in a few sentences, or drop in your deck, a Stripe export or your spreadsheet." | All | S-B02 (classified), any extracted inputs | — (free text) |
| Q03 | 0 Location | "Company registered in Bangladesh, books in taka: right?" Both values are pre-filled from the browser, so one tap confirms. Without a pre-fill it is asked as two turns: where the company is registered, then which currency it prices in and pays salaries in | All | S-B03, S-B04, S-B07, S-P14, S-O09 | Must answer |
| Q04 | 0 Stage | "Are you earning revenue yet? If yes, since which month?" | All | S-B09; the answer mapper also sets S-B05 to the month after today (`derived`, on the ChangeCard) | Must answer (two choices) |
| Q05 | 1 Money | "How much cash is in the bank today?" | All | S-F01 (S-B08 follow-up) | Must answer; a range is fine |
| Q06 | 1 Money | "Roughly what do you spend in a month, all in?" | All | S-O01 | Proxy: "How many people, and roughly what does each cost a month?" |
| Q07 | 1 Money | "What's your monthly recurring revenue now, and how many paying customers?" (one fact pair) | Earning | S-B11, S-R05 (total) | 0 is valid; proxy: "What did customers pay you last month?" |
| → | | **L1: runway, cash-zero month, raise-by date (§8.5), after seven short answers (six if pre-revenue)** | | | |
| Q07b | 2 Revenue | "What was your monthly recurring revenue three months ago?" | Earning | S-R06 | Proxy: "six months ago?"; else "decide later": the Graham test waits and the Bootstrap hero shows runway (FD-40) |
| Q08 | 2 Revenue | "How do customers pay you: by card on your website, by invoice after a sales call, or through the App Store or Google Play?" | All | S-B02 (confirm), S-P11, channel toggles, `acq.sales` on or off | Proxy: "Where did your last 10 customers pay?" |
| Q08b | 2 Revenue | "What fee does {channel} take, and when is the money paid out?" (once per channel with a fee) | Card, store or other channel on | S-P12, S-P15 (stores: "principal assumed", founder confirms) | Card: P with citation (no shipped rate, BM-19). Stores: the official commission (BM-20 Apple, BM-32 Google) with "programme and market dependent"; payout lag: research only (P3B-10) |
| Q08c | 2 Revenue | "Are your customers mostly small businesses, mid-sized companies or large enterprises?" | B2B | S-B12 | "Decide later": CAC payback uses the 12-month threshold |
| Q09 | 2 Revenue | "List your plans and monthly prices, including any free plan or free trial, and the annual price if you offer one." | All | S-P01–S-P03, `free` and `trial` toggles, S-P10 (trial length, if given), S-R05 split | Propose by web research of comparable products (P); otherwise "decide later" with one plan |
| Q09b | 2 Revenue | "Do you charge per seat? How many seats does a new customer start with?" | B2B | S-P04, S-P05 | "Decide later": no seats form |
| Q09c | 2 Revenue | "Do customers commit for a year but pay monthly?" | B2B with monthly items | S-P16 | "No": commitment equals the billing period |
| Q10 | 2 Revenue | Self-serve and B2C: "How much do you spend on ads a month, and how many new paying customers (or sign-ups) does it bring?" · B2B sales-led: "How many new customers do you close a month now, and how many do you expect in 12 months?" | Split | S-A01, S-A02 (D), S-A04, S-A05 | Proxy: "How many demos or trials a month, and how many become customers?" |
| Q10b | 2 Revenue | "Which plans do new customers pick, roughly?" (asked only if more than one paid plan) | ≥ 2 paid plans | S-A09 | D: an equal split, labelled "assumption: equal split" |
| Q11a | 2 Revenue | "Out of 100 people who start your free trial, how many end up paying?" (and the trial length, if Q09 did not give it) | `trial` on | S-V01, S-V02, S-P10 | P (research only: no shipped benchmark, BM-25) |
| Q11b | 2 Revenue | "Each month, roughly what share of free users stop using it, and what share upgrade?" | `free` on | S-P09, S-V03, S-V04 | P (research only: no shipped benchmark, BM-25) |
| Q12 | 2 Revenue | "What share of paying customers cancel in a typical month?" and, only when annual or committed items are on, "For annual plans, what share don't renew?" | All | S-R01, S-R02 | Proxy: "How many customers did you lose in the last 12 months?" (D, compound conversion); else P with source |
| Q13 | 2 Revenue | "Do existing customers pay more over time, through upgrades or extra seats? Roughly what percent a month?" | B2B | S-X04 (expansion %), S-X01, S-X03; S-X02 seat growth only as a follow-up, with its label | "Decide later" (no expansion), flagged; BM-01/03 shown as context |
| Q14a | 2 Revenue | "What was last month's cloud bill?" | All | S-G01 (D: bill ÷ average users), S-G06 | "Decide later" (no hosting benchmark exists, BM-30) |
| Q14b | 2 Revenue | "Any per-customer tools, such as SMS, email or AI calls? Roughly what per customer a month?" | All | S-G03 | D / P with citation |
| Q14c | 2 Revenue | "How many customers can one support person handle, and what does one cost a month?" | B2B | S-G05 | P with citation |
| → | | **L2: MRR path, ARR, runway with growth, CAC, payback (§8.5)** | | | |
| Q15 | 3 Team | "Who's on the team today: roles and monthly cost?" | All (BD: festival bonus basic share) | S-T01, S-T02, S-T04, S-T07; lowers the not-yet-itemised remainder (M02-3.7) | Salaries are founder facts for current staff |
| Q16 | 3 Team | "Who do you plan to hire, and when?" | All | S-T01 rows; follow-ups S-T03, S-T06, S-K01, S-K03, S-A06 | P: salary research by role and city with citation |
| Q17 | 3 Costs | "Other monthly costs: office, software, legal and accounting, anything else?" then "Is that everything?" | All | S-O02–S-O07, S-K02; each line lowers the remainder; "That's everything" switches `opex.current_spend` off, with the choice to keep a positive remainder as "Other (not itemised)" (M02-3.7) | "Decide later": the line stays on as the labelled remainder "spend not yet itemised" (your total − the itemised costs), shown with both numbers. The team and cost lines already switched on stay on (M02-3.3), so nothing is counted twice and nothing is computed silently |
| Q18a | 4 Funding | "What have you raised so far (SAFEs, notes, priced rounds), and who owns the company?" | All (Bootstrap: "Any loans or money already put in?") | S-F02, S-F03, S-F08, S-B13 (derived from the rounds listed) | S-F02 must be answered (or set in the form) |
| Q18b | 4 Funding | "Are you planning a raise? Roughly how much, and when?" | Raise, Operate | S-F04, S-F05, S-F06 | Round size: P by goal seek for 18 or 24 months of runway (M05) |
| → | | **L3: full statements, raise size, post-round runway, burn multiple, investor pack (§8.5)** | | | |

**Optional questions** (asked only if relevant, or when a detector or the founder raises them):

| Q | Question | Targets |
|---|---|---|
| Q19 | "Is the company a Bangladeshi company, or registered elsewhere? Do you charge VAT or sales tax?" | S-Z02–S-Z08 |
| Q20 | "Do you earn in one currency and pay costs in another?" | S-B10, S-P14, S-O09 |
| Q21 | "Do business customers pay invoices late? How many days, typically?" | S-H06 |
| Q22 | "Do you charge a setup fee, or give refunds?" | S-P07, S-P08, S-P13 |

**Branching rules** **[MUST]**

| When | Then |
|---|---|
| Q02/Q08 says consumers | B2C preset: skip Q08c, Q09b, Q09c, Q13 and Q14c; the stores' gross/net confirmation is in Q08b |
| Q09's plan list includes a free trial / a free plan | Ask Q11a / Q11b, in either preset |
| Q08 says sales calls | Ask the B2B Q10; switch on `acq.sales`; ask Q21 |
| No card, store or other channel with a fee | Skip Q08b |
| Q04 says pre-revenue | Skip Q07 and Q07b; S-R05 opening customers = none; revenue starts at the first new customer; the Bootstrap hero is runway (FD-40) |
| Purpose = Bootstrap | Q18a shrinks to "Any loans or money already put in?"; skip Q18b |
| Only one paid plan on | Skip Q10b (S-A09 = 100%, definitional) |
| No annual or committed items on | Q12 asks only the monthly part |

### 8.3 What the founder sees after each answer

After every answer: the `ChangeCard`, the readiness meter, and the numbers already meaningful. Never a blank results area: missing parts show as "needs: …" with the question that fills them.

### 8.4 "I don't know" handling

| Requirement | Rule | Source |
|---|---|---|
| M02-8.8 **[MUST]** | Three choices in one line: **Use a typical value** (a `ProposedValueCard`), **Answer a simpler question** (the proxy in §8.2), **Decide later** | `[ai-plan-generators D1]`, `[rev3-ai-copilot §4.5]` |
| M02-8.9 **[MUST]** | A proposal shows value, range, source, definition, region fit and the date checked. Library (§5.2) first; live research second, with verbatim quotes and the confidence rubric of rev3-ai-copilot §5.3. **No source, no proposal**: if neither tier finds one, the AI offers only the proxy and "decide later" | `ProposedValueCard` contract; M02-5.3 |
| M02-8.10 **[MUST]** | "Decide later" leaves the input blank and its component off (M02-3.3). The question goes on the open list. It never inserts a "conservative default" (this replaces rev3-ai-copilot §4.5's "Skip → conservative default") | M02-3.2; FD-41 |
| M02-8.11 **[MUST]** | Founder facts (code F: cash, current customers, current MRR, existing salaries) are never proposed from research | §4 legend |
| M02-8.12 **[MUST]** | `why_it_matters` ("Churn between 2% and 5% moves your cash-zero date by 7 months") comes from an engine `simulate` run, never from the model's words | rev3-ai-copilot §5.2 |
| M02-8.13 **[SHOULD]** | **"You decide the rest":** bulk proposal for every open input that has a library or research source, one summary card, Undo all. Inputs with no source stay blank. **Fallback:** one question at a time | rev3-ai-copilot §4.5 |

### 8.5 The aha moment: what appears after N answers

| Level | After | The founder sees | How it is computed |
|---|---|---|---|
| **L1 Snapshot** (a minute or two) | Q01–Q07: seven short answers (six if pre-revenue), of which Q05–Q07 are the money answers | "At today's numbers, cash runs out in **September 2027 (11 months)**. Start raising by **March 2027** (6 months before, Finioo policy)." Runway `Gauge` on the one runway policy (M02-9.1): amber at 11 months, raise-by tick at 6. ARR (run-rate) from the MRR the founder gave, labelled | `revenue.snapshot` and `opex.current_spend` switched on; engine forward runway; raise-by = cash-zero − 6 months (BM-14, labelled Finioo policy) |
| **L2 Working model** | + Q07b–Q14c | MRR path and ARR for 24 months, runway with growth and churn, CAC, payback, gross margin; first recommendations | Subscription stream and acquisition switched on; snapshot revenue off; snapshot spend lowered to the not-yet-itemised remainder as acquisition and cost-of-sales lines switch on (M02-3.7) |
| **L3 Investor draft** | + Q15–Q18b | Three statements, burn multiple, raise size for 18 or 24 months, post-round runway, cap table, investor pack ready to share | All planned-on parts on; the snapshot spend line off once the founder says the costs are complete, otherwise still showing the labelled remainder |

Activation for persona A stays as defined: a model with zero failed checks, one what-if scenario, and a runway or cap-table view saved or shared `[rev3-founder-personas-parity §2.7]`.

### 8.6 "Fill it in myself": the manual form

Same inputs, same IDs, same operations. Sections in interview order; each section ends with a **Switch on** button that is enabled when its required inputs are filled (M02-3.3). The founder can jump to any section.

| # | Section | Fields (in order) | Switches on |
|---|---|---|---|
| 1 | Your company | S-B01, S-B02 (`SegmentedControl`), S-B03, S-B04, S-B05, S-B09, S-B06, S-B07, S-B12 (B2B) | Model settings, preset |
| 2 | Today | S-F01, S-B08, S-O01, S-B11, S-R06 (earning) | Snapshot lines (L1) |
| 3 | Plans and prices | S-P01, S-P02, S-P03, S-P16 (B2B), S-P04/S-P05, S-P11, S-P06 | — (completed by 4–6) |
| 4 | Getting customers | Channels: S-A01/S-A02, S-A04, S-A05, S-A09; "Add": S-A03, S-A06–S-A08, S-A10 | Acquisition channels (the not-yet-itemised remainder is lowered, M02-3.7) |
| 5 | Keeping customers | S-R01, S-R02, S-R05; with free or trial items: S-V01–S-V05, S-P09, S-P10; B2B: S-X04, S-X01–S-X03, S-R03 | `revenue.subscriptions` (snapshot revenue off) |
| 6 | Cost to serve | S-G01, S-G03, S-G05, S-G06, S-P12, S-P15 | Cost-of-sales lines (remainder lowered) |
| 7 | Team | S-T01 (roster grid), S-T02, S-T04 (BD), S-T03, S-T05–S-T08 | `people.team` (remainder lowered) |
| 8 | Other costs and equipment | S-O02–S-O09, S-K01–S-K04 | Opex lines, capex; a "That's everything" button switches the remainder line off, with the keep-or-drop choice and the before/after comparison (M02-3.7) |
| 9 | Funding | S-F02, S-F03, S-F08, S-B13, S-F04, S-F05–S-F07 | SAFEs, closed round, Planned raise scenario |
| 10 | Tax | S-Z01–S-Z08 | Tax components |
| 11 | Extras | S-P07, S-P08, S-P13, S-P14, S-H06, S-B10, S-H01 | As filled |

---

## 9. Recommendation detectors for SaaS

**Rules for every detector** **[MUST]**: the trigger is a pure function over engine outputs (M07); the threshold carries its BM ID or the label "Finioo policy (editable)"; every fix is a batch of **input changes or toggles only** (D9), usually in a new scenario, run through `simulate` before it is shown; the card leads with the engine-computed impact (`RecommendationCard`: `title`, `impact`, `reason`, `action`).

| Requirement | Rule |
|---|---|
| M02-9.1 **[MUST]** | **One runway policy** (revision 2, review #12). A model-level set, labelled "Finioo policy (editable)": critical below **12** months, warning below **18**, raise lead **6** months (FD-17, BM-14), raise alert when the raise-by date is under **3** months away (runway under 9 months). The Home `Gauge`, the L1 snapshot (§8.5), A-RUNWAY, A-RAISE-TIMING and A-ROUND-SIZE all read this set: gauge red below 12, amber 12–18, green from 18, with a tick at 6 months labelled "raise-by". No other runway threshold appears anywhere. Editing the set changes every screen at once |
| M02-9.2 **[MUST]** | **Break-even line on every price fix** (revision 2, review #4). A fix that changes price (S-P06) also shows "Better unless new paying customers fall by more than X% or churn rises by more than Y points", labelled "assumes no change in conversion or churn". X and Y are found by goal seek (M08) on the fix scenario, each with the other held at its planned value, as the change at which the fix's impact on the detector's own metric (runway, payback, LTV:CAC, gross margin or cash) becomes zero. New paying customers are varied through the input that drives them (CPA S-A02, trial conversion S-V01, free → paid S-V03, or the entered series S-A05); churn through S-R01/S-R02. Search ranges: X from 0% to 90%, Y from 0 to 20 points; if no break-even lies in range, the card says "still better at a 90% fall" or "at +20 points" |
| M02-9.3 **[MUST]** | **Annual-share fixes need a founder's renewal churn** (revision 2, review #4). A fix whose benefit comes from renewal churn being lower than monthly churn (more annual-plan share, switching on an annual item) is offered only when S-R02 of the target item has provenance `user`. Otherwise only the labelled "what if" churn scenario is offered |
| M02-9.4 **[MUST]** | **Funding stage by month** (revision 2, review #2). The stage that picks the burn-multiple thresholds is S-B13 at the start month, advanced to "Series A" (or later) from the close month of any priced round in the scenario (`financing.closed_round`; `financing.planned_round` in "Planned raise"). Blank S-B13 counts as pre-Series A |

| # | ID | Trigger | Threshold and source | Fix (inputs and toggles only) | Impact shown | Tag |
|---|---|---|---|---|---|---|
| 1 | A-RUNWAY | Forward runway below the warning or critical level | Runway policy M02-9.1: < 18 months warning, < 12 critical. **Finioo policy, editable** (founder trigger research, rev3-founder-personas §2.3; no study, BM-28) | (a) In "Planned raise": set the round amount found by goal seek for 18 or 24 months; (b) move start dates of hires not yet started later by N months (`set_input` on roster rows); (c) lower `acq.paid` spend by k%; (d) a `price_change` on new customers, with its break-even line (M02-9.2) | Δ runway months, new cash-zero month | **[MUST]** |
| 2 | A-RAISE-TIMING | Raise-by date (cash-zero − 6 months) is less than 3 months away or past | Runway policy M02-9.1: 6-month lead, 3-month alert, 3-month buffer: BM-14 (POLICY, FD-17) | Fill "Planned raise" with a round closing no later than the cash-zero month and sized with the 3-month buffer (H-28); add a bridge SAFE row (`add_row` on `financing.safes`); or (b)/(c) of A-RUNWAY | Months of buffer at close | **[MUST]** |
| 3 | A-ROUND-SIZE | The planned round leaves < 18 months of runway after close | The warning level of M02-9.1 (18 months): Finioo policy, editable (BM-28 UNVERIFIED) | Set the round amount to the goal-seek result for the founder's target | Runway after round; Δ dilution (M09) | **[SHOULD]** (revision 2; fallback: A-RUNWAY in the "Planned raise" scenario) |
| 4 | A-CAC-PAYBACK | B2B: CAC payback above the segment threshold. **B2C: off** until a consumer source exists (P3B-18) | S-B12 set: SMB 12, mid-market 18, enterprise 24 months (BM-05, Bessemer). No segment set: **12 months** (BM-06, Skok "less than 12 months", equal to Bessemer's SMB target) | Price + x% on new customers (S-P06), with its break-even line (M02-9.2); more annual-plan share (S-A09), only under M02-9.3; move spend between channels (S-A01 per channel) | Payback months; Δ runway | **[MUST]** (B2B); **[SHOULD]** (B2C, after P3B-18) |
| 5 | A-LTV-CAC | LTV:CAC below the band for the LTV variant shown | Simple (undiscounted, margin-adjusted) LTV: **3 × subscription GM%** when GM ≥ 80%, the equivalent of Skok's 3× on unadjusted LTV (BM-07). GM below 80%: no pass or fail, the note "Skok's rule assumes a gross margin of 80% or more". Discounted LTV: no band. **Suppressed** until the model has actuals (LastClose set), because LTV:CAC "becomes relevant when the growth process becomes both repeatable and scalable" `[H-20 · CORR · Skok-LTVCAC]` | Churn-improvement scenario (S-R01 lower, labelled "what if", not an action); price (S-P06) with its break-even line; spend mix | LTV:CAC; payback | **[SHOULD]** (revision 2: needs actuals) |
| 6 | A-CHURN | B2B: trailing-12 GRR below 90%. When ARR < $1M or the average annual price per customer is under $12k, the card says "below the median-company floor" (SaaS Capital's median for contracts under $12k is 90%). B2C: **off** until a source exists | 90%: BM-02 (SaaS Capital 2025; sample described there). B2C: BM-25 UNVERIFIED | Raise annual-plan share (S-A09) or add an annual item with its price (toggle `p*_a` + S-P02), only under M02-9.3; "what if" churn scenario; expansion (S-X04) as context | MRR at month 24; Δ runway | **[SHOULD]** (revision 2; B2C after P3B-17/18) |
| 7 | A-GROSS-MARGIN | Subscription gross margin below a threshold | **No source yet** (BM-24) | Hosting rate scenario (S-G01); price (S-P06) with its break-even line; support capacity (S-G05) | GM %; Δ runway | **[SHOULD]** (after P3B-20) |
| 8 | A-PRICING | One paid plan and no annual plan, or no price change in the first 24 months | Structural; Finioo policy | Switch on `p1_a` with a price (founder enters or P); a pricing-test scenario with `price_change` and its break-even line (M02-9.2; M08 recipe) | Δ cash in year 1 (annual prepay); Δ MRR | **[SHOULD]** |
| 9 | A-HIRE-TIMING | A quarter where headcount rises while the burn multiple is above the stage's warning level | BM-09 (Sacks), by stage (M02-9.4): above 3× before a Series A, above 2× after | Shift named roster rows by one quarter | Burn multiple; Δ runway | **[SHOULD]** (revision 2) |
| 10 | A-BURN-MULTIPLE | Quarterly burn multiple above the stage's threshold. **Off while pre-revenue** (Sacks: "the ratio will not even compute") | BM-09 (Sacks), by stage (M02-9.4). Before a Series A: warning above **3×** ("a seed stage company might have a Burn Multiple of 3"). After a Series A: warning above **2×** ("After the Series A, it might drop to 2"), critical above **3×** ("Over 3x: Bad") | As A-HIRE-TIMING, plus spend reduction (S-A01) | Burn multiple path | **[MUST]** |
| 10b | A-BURN-NO-GROWTH | **Burning without ARR growth** (revision 2): a quarter with net burn > 0, opening ARR > 0 and net new ARR ≤ 0, where the burn multiple is null and A-BURN-MULTIPLE is silent | **Finioo policy, editable** (no source sets a threshold; Sacks: "If the Burn Multiple is going in the wrong direction as the startup matures, that's a indicator that something is wrong") | As A-BURN-MULTIPLE; a "what if" churn scenario; S-X04 expansion | Net burn and net new ARR by quarter; Δ runway | **[MUST]** |
| 11 | A-DEFAULT-ALIVE | Graham test says "default dead" (not run pre-revenue or without growth history, FD-40) | `[H-27 · CORR · Graham 2015]` | Goal seek: the cost cut (roster dates, spend) or the new-customer growth that makes it alive, presented as input changes | Month profit turns positive vs cash-zero month | **[MUST]** |
| 12 | A-FX | Revenue or cost lines in a currency other than the functional one, and no FX scenario | Structural | Create a scenario with an FX path the founder chooses (BM-16 gives today's rate; no shipped volatility figure) | Runway in that scenario | **[SHOULD]** (revision 2; fallback: the FX path input on S-P14/S-O09 and a scenario made by hand) |
| 13 | A-DILUTION | Founders' fully diluted ownership after planned rounds below a floor the founder sets | Founder-set; no default | Round amount, pre-money or pool-target inputs (S-F04) | Ownership %, from M09 | **[SHOULD]** |

**MUST rows (revision 2, review #13):** A-RUNWAY, A-RAISE-TIMING, A-CAC-PAYBACK (B2B), A-BURN-MULTIPLE, A-BURN-NO-GROWTH and A-DEFAULT-ALIVE. A-BURN-MULTIPLE stays MUST beside the reviewer's four because the burn multiple is already on the Raise Home and in the investor pack, and its no-growth card covers the case where the metric is null and every other burn signal is silent.

Ranking, merging and dismissal follow M07 (rev3-ai-copilot §7.3). A-RUNWAY and A-DEFAULT-ALIVE often fire together and merge.

---

## 10. Golden-model link

### 10.1 G1 is this template's B2B configuration **[MUST]**

M01 §12.4 specifies G1 completely. G1 must be reproducible **by instantiating this template, applying the B2B preset and setting inputs only** (no structure added by hand). Fixture values (2.9% card fee, 21% tax, 10% burden, 5% increment) are **test inputs, never template defaults** (M02-3.2).

| G1 element | Template part | Inputs set |
|---|---|---|
| Settings (USD, 1 Jan 2027, 60 months, Jan–Dec, IFRS for SMEs) | Model settings | S-B03, S-B05, S-B06, S-B07 |
| Generic tax 21% flat, losses unlimited, paid April next year | Generic pack | S-Z02 = 21%, S-Z03 default, S-Z04 = 4 months |
| Opening: cash 250,000; share capital 900; premium 249,100; pre-revenue | Opening equity, cash | S-F01, S-F02, S-B09 |
| Plans starter_m, pro_m, pro_a, business_m, business_a | `p1_m`, `p2_m`, `p2_a`, `p3_m`, `p3_a` (renamed) | S-P01–S-P03, S-A09 shares 50/21/9/14/6 %, S-R01/S-R02 |
| Setup fee 1,200 on business plans, recognised over 12 months, FD-34 (a) | Subscription knobs | S-P07, S-P08 = 12 |
| pro_m → business_m 1.5% of renewing customers | Plan moves | S-X01 |
| One channel, direct card 100%, fee 2.9% charged by the gateway | `card_web` | S-P11, S-P12 |
| Paid: $10,000 growing 3% a month to Dec 2028, then flat; CPA $250 | `acq.paid` | S-A01 (growth then constant), S-A02 |
| Organic 2% of total opening customers | `acq.organic` | S-A04 (base: paying customers, the revision-2 default; G1 has no free plan, so the two bases are equal and no G1 value changes) |
| Hosting $4.00 per active customer on the average of opening and closing | `cogs.hosting` | S-G01 |
| Support: ceil(average active customers ÷ 400) × $3,000, cost of sales | `cogs.support` | S-G05 |
| Roster of 9 with function, dates, salaries; 10% burden; 5% increment each January from 2028 | `people.team` | S-T01, S-T02, S-T03 |
| Rent $2,000; tools $50 per month-end head paid 30 days later; professional fees $12,000 a year paid each January in advance | `opex.rent`, `opex.tools`, `opex.professional` | S-O02, S-O03 (+ timing), S-O04 |
| $1,500 laptop per roster hire (not support), 36 months straight line | `capex.per_hire` | S-K01, S-K03, S-K04 = 3 years |
| SAFE $500,000, 15 Mar 2027, $5M post-money cap; Series A 30 Jun 2028 | `financing.safes`, `financing.closed_round` (revision 2, review #11) | S-F03, S-F08. G1's Series A is a fixed test event, entered as a signed round with a close date, so it sits in Main through template inputs only; no scenario adoption is needed. A real founder's unclosed round stays in "Planned raise" until "Mark as closed" (M02-3.8) |
| G1-V1 (no Series A), G1-V2 (venture debt), G1-V3 (saturation cap) | `financing.closed_round` toggled off, `financing.venture_debt`, S-A10 | As M01 |

**M02-10.1 [MUST]:** test T-M02-02 instantiates the template, applies the B2B preset, sets the inputs above through the **answer mapper and the form** (not raw JSON), and must match the G1 workbook exactly (M01 §12.4 protocol).

### 10.2 G1-B2C: a consumer subscription app **[SHOULD]**

Written for the BBA reviewers to rebuild in Excel from this text only (D5, M01 §12.4 protocol). **Anything not stated is zero or off; anything with no stated timing is paid or collected in the month it occurs** (M01-4.11a). Rates below are **test fixtures**, not benchmarks.

**Settings:** USD functional; start 1 Jan 2027; horizon 36 months; calendar January–December; IFRS for SMEs; generic tax pack, flat 21%, losses carried forward without limit, tax paid in April of the next year; minimum cash 0; VAT and sales tax out of scope (`tax_remitted_by_channel` = no for all channels).

**Opening balance sheet (31 Dec 2026):** cash 300,000.00; share capital 1,000.00 (10,000,000 founder shares × $0.0001); share premium 299,000.00; retained earnings 0.00; pre-revenue; no opening users.

**Subscription stream** (`revenue.subscriptions`, dimension `plan`, B2C preset):

| Item | Monthly price | R | Share of new | Leaving / churn | Moves (at the source plan's renewal) |
|---|---|---|---|---|---|
| `free` | 0 | 1 | 70% | 10% of opening free users a month | 1% of opening free users → `p1_m` each month |
| `trial` | 0 | 1 (one-month trial) | 30% | 60% at trial end (conversion 40%) | 28% → `p1_m`, 12% → `p1_a` (converters split 70/30) |
| `p1_m` | 10.00 | 1 | 0% | 6% a month | — |
| `p1_a` | 5.00 (billed 60.00 a year) | 12 | 0% | 25% at each renewal | — |

All other items off. Reactivation 0; refunds 0; setup fees 0.

**Payment channels:** `card_web` 40% (fee 2.9% charged by the gateway, collected in the billing month); `apple_app_store` 60% (fee 15% withheld by the store, payout one month after billing, fee reversed on refund: yes). Channel shares apply to every billing. Store sales gross (principal assumed, labelled). **Store fees are expensed, and deducted from the store receivable, in the billing month; cash arrives net in the payout month** (revision 2, review #19; M01 clarification EG-17). The 15% store rate matches Apple's Small Business Program rate (BM-20) but stays a test fixture.

**Acquisition:** `acq.paid` in CPA mode: spend $20,000 every month, CPA $4.00 per new sign-up → 5,000 new users a month entering `free` and `trial` by the shares above. No organic, referral or sales channels. Marketing paid in the month.

**Cost of sales:** hosting $0.10 per user per month on the average of opening and closing **total users across all plans, including free and trial** (FD-45; depends on EG-02). Card fees and store fees as above. No support team.

**People** (salaries monthly, paid in the month; employer burden 10% of wages; 5% increment every January from January 2028):

| Role | Function | Start | Monthly salary |
|---|---|---|---|
| CEO | General and administrative | 1 Jan 2027 | 7,000 |
| CTO | Research and development | 1 Jan 2027 | 7,000 |
| Mobile engineer | Research and development | 1 Mar 2027 | 5,500 |
| Growth marketer | Sales and marketing | 1 Jun 2027 | 5,000 |

**Operating expenses:** tools $40 per month-end head, paid in the month. No rent. **Assets:** none.

**Financing:** a post-money SAFE of $400,000 received 1 Jun 2027, valuation cap $4,000,000, no discount, held as a liability at cost (FD-08); no priced round in the horizon, so it never converts. A funding gap may appear; record its first month and peak.

**Worked check values** (prepared by hand from this text; the BBA rebuild confirms or files a discrepancy):

| Cell | January 2027 | February 2027 |
|---|---|---|
| New users (free / trial) | 5,000 (3,500 / 1,500) | 5,000 (3,500 / 1,500) |
| Free: churned / moved to `p1_m` | 0 / 0 | 350 / 35 |
| Trial at term end: churned / to `p1_m` / to `p1_a` | — | 900 / 420 / 180 |
| Users at month end: free / trial / `p1_m` / `p1_a` | 3,500 / 1,500 / 0 / 0 | 6,615 / 1,500 / 455 / 180 |
| Total users (open → close) | 0 → 5,000 | 5,000 → 8,750 |
| Billings: `p1_m` / `p1_a` (card 40%, store 60%) | 0 | 4,550.00 / 10,800.00 (card 6,140.00; store 9,210.00) |
| Subscription revenue | 0.00 | 5,450.00 (4,550.00 + 900.00) |
| MRR at month end; New MRR (conversions, P3B-11 label) | 0.00; 0.00 | 5,450.00; 5,450.00 |
| Contract liabilities at month end | 0.00 | 9,900.00 |
| Hosting | 250.00 | 687.50 |
| Card fees / store fees withheld | 0.00 / 0.00 | 178.06 / 1,381.50 |
| Marketing | 20,000.00 | 20,000.00 |
| Salaries / burden / tools | 14,000.00 / 1,400.00 / 80.00 | 14,000.00 / 1,400.00 / 80.00 |
| Net income | −35,730.00 | −32,277.06 |
| Cash at month end | 264,270.00 | 234,064.44 |
| Store receivable at month end | 0.00 | 7,828.50 (received in March) |
| Total assets = liabilities + equity | 264,270.00 = 0.00 + 264,270.00 | 241,892.94 = 9,900.00 + 231,992.94 |

Per-line detail for the rebuild: card billings 1,820.00 (`p1_m`) + 4,320.00 (`p1_a`), card fees 52.78 + 125.28; store billings 2,730.00 + 6,480.00, store fees 409.50 + 972.00. Income tax for 2027 is 0 if the year is a loss.

**Compared outputs:** all statement lines monthly for 36 months; the roll-forward of every plan; the MRR bridge; deferred revenue; the store receivable; the funding-gap series; every identity.

**Variants:** G1-B2C-V1 **[LATER]**: refunds 5% of new store billings with fee reversal; G1-B2C-V2 **[LATER]**: `acq.funnel` mode replacing CPA.

### 10.3 Template tests

| Test | What it proves | Tag |
|---|---|---|
| T-M02-01 | Instantiating the template (all parts off) passes every identity and shows "needs: …" for the planned-on parts; no `E_NULL_REQUIRED` | **[MUST]** |
| T-M02-02 | G1 via the template (§10.1) matches the G1 workbook | **[MUST]** |
| T-M02-03 | Lint: every numeric `template_default` has a BM ID with status VERIFIED or POLICY, or is listed as definitional (§3.3) or an M01 default | **[MUST]** |
| T-M02-04 | Metamorphic: switching B2B → B2C → B2B with no other change reproduces identical outputs and inputs (M02-3.4) | **[MUST]** |
| T-M02-05 | Answer-mapper vectors: "we spend $10K and get 40 customers" → S-A01 = 10,000, S-A02 = 250 (derived); "we lost 30 of 100 customers last year" → monthly churn `1 − 0.7^(1/12)` = 2.9286%; "$18K MRR, 9 customers on one plan" → price 2,000, opening customers 9; a range "40–50 lakh" → 45 lakh with the range kept. Revision 2: "$18K MRR now, $12K three months ago" → S-R06 CMGR `1.5^(1/3) − 1` = 14.4714%; "$5 a week, 2% cancel each week" → price 21.67 a month, churn `1 − 0.98^(52/12)` = 8.3822%; Q04 on 23 Oct 2026 → S-B05 = November 2026 (`derived`) | **[MUST]** |
| T-M02-06 | G1-B2C rebuild matches | **[SHOULD]** |
| T-M02-07 | **Snapshot remainder** (revision 2, review #1): S-O01 = 25,000; the Q15 batch adds CEO and CTO at 7,000 each with 10% burden → start-month team cost 15,400, `opex.current_spend` set to 9,600 in the same batch, start-month total cost still 25,000. Adding `acq.paid` at 3,000 → remainder 6,600, total still 25,000. Itemised costs of 27,000 → remainder 0, a warning, total 27,000. "That's everything" switches the line off. Holds for the form and the interview paths | **[MUST]** |
| T-M02-08 | **Closed round** (revision 2, review #11): (a) G1 via the template places the Series A in `financing.closed_round` from inputs only (part of T-M02-02); (b) "Mark as closed" on a filled "Planned raise" scenario makes Main's outputs equal that scenario's outputs before the move, and leaves "Planned raise" equal to Main | **[MUST]** |
| T-M02-09 | Detector vectors for the revision-2 rules: burn multiple 2.5×: silent before a Series A, warning after. Net burn 100,000 with net new ARR −5,000 and opening ARR > 0 → A-BURN-NO-GROWTH. Pre-revenue → A-BURN-MULTIPLE off. CAC payback 14 months with no segment → fires (12); with S-B12 = mid-market → silent (18). LTV:CAC 2.5 at GM 90% → fires (2.7); at GM 75% → no pass or fail. A price fix shows a break-even line; an annual-share fix is hidden when S-R02 is not founder-entered | **[MUST]** |

---

## 11. Founder decisions for this module

Answer each with **"Yes"** (accept) or **"Change to: …"**. Cost: **S** up to 2 days, **M** 3–7 days, **L** more than 7 (founder with Claude). Decisions about metric definitions (FD-11, FD-12, FD-13, FD-17, FD-20, FD-21) are **not** reopened here: they belong to M05, and this template displays whatever M05 decides (LTV discounted and simple side by side, per the FD-12 change).

### 11.1 Summary

| ID | Question | Recommendation | Cost | Tag |
|---|---|---|---|---|
| FD-38 | One SaaS template with presets, or separate B2B and B2C templates? | One template, **two presets (B2B, B2C)**; product-led = B2B with free or trial items (revision 2: Hybrid folded into B2B) | S | **[MUST]** |
| FD-39 | What plan structure ships? | 10 plan items, only "Plan 1 monthly" planned-on | S | **[MUST]** |
| FD-40 | Which number is the hero? | Runway for Raise and Operate; Default alive for Bootstrap, **falling back to runway** when pre-revenue or without growth history (revision 2: S-R06) | S | **[MUST]** |
| FD-41 | What may enter the benchmark library and fill an input? | Only cited, Phase-3-verified sources; ranges, never defaults | S | **[MUST]** |
| FD-42 | First run: snapshot first, or ask everything first? | Snapshot first (three money answers, about seven short answers in all → runway), then itemise against a labelled **"not yet itemised" remainder** (revision 2) | S | **[MUST]** |
| FD-43 | How does a sales-led B2B founder enter new customers? | An entered monthly series (needs EG-01); pipeline and sales capacity later | S (+ EG-01) | **[MUST]** |
| FD-44 | How is B2B expansion modelled in V1? | **Plan moves and "expansion % of opening MRR" (EG-03), both MUST**; seat growth kept but labelled "applies to new customers too"; seats by customer age LATER (revision 2) | M (+ EG-03 to MUST) | **[MUST]** |
| FD-45 | In freemium, which users drive costs and organic growth? | Hosting: all users. **Organic: paying customers**; all users only with a saturation cap and a guardrail. Support, APIs, CAC: paying customers (revision 2) | S (+ EG-02) | **[MUST]** |
| FD-46 | Detector thresholds with no outside source? | **One editable runway policy** (12 / 18 / 6 / 3 months) for every screen; burn-multiple thresholds by stage from Sacks plus a "burning without ARR growth" policy card; CAC payback 12 months without a segment; hold gross-margin, B2C churn, B2C payback and pricing bands until sourced (revision 2) | S | **[MUST]** |
| FD-47 | Bangladesh SaaS VAT and app-store fees: defaults? | BD VAT: none (option a). **Store commission: propose the official Apple and Google rates with URLs and a "programme and market dependent" note, never pre-filled**; payout lag, refunds and tax remittance stay blank (revision 2) | S | **[MUST]** |

### 11.2 Detail

**FD-38 One template or two** · cost S · [MUST]
- *Question:* Should B2B and B2C be one SaaS template with presets, or two templates?
- *What you'll see:* One "SaaS" card on the template picker. After two or three answers, a B2B / B2C switch at the top of Build. A product-led business with a free plan or trial and paid team plans is B2B with those items switched on. Switching later keeps everything you typed.
- *Options:* (a) one template with presets: (a1) two presets, B2B and B2C; (a2) three presets, adding Hybrid; (b) two templates; (c) one template, no presets.
- *Recommendation:* **(a1)**. The AI cannot add plan items (FD-33), so the template must carry the full set anyway; presets only choose what is on. One golden model plus one variant instead of two full ones.
- *Changed in revision 2 (review #13):* was (a) with three presets. Hybrid differed from B2B only in the free and trial items, paid marketing and store channels, which the founder's answers now switch on inside B2B. Dropping it removes a preset, a column of the preset matrix and a branch from every interview question, for a side project (D13).
- *Source:* D2 revised, D11, D13; M01 §9.6 (FD-33); §2.1 here.

**FD-39 Default plan structure** · cost S · [MUST]
- *Question:* Which plans does the template come with?
- *What you'll see:* "Plan 1 monthly" to start. When you say "we have Starter at $29 and Pro at $99, both also annual", four items switch on and are renamed. A free plan and a trial appear only if you have them.
- *Options:* (a) 10 items: free, trial, 3 tiers × monthly and annual, enterprise annual, a spare; (b) 3 items, add more by hand; (c) 20 items.
- *Recommendation:* **(a)**. It covers the common shapes (three tiers, annual prepay, freemium, trial, enterprise) without manual structure; 20 clutters the form.
- *Source:* M01 §4.1.4, §4.1.4a; `[B-13]`, `[B-14]`.

**FD-40 The hero number** · cost S · [MUST]
- *Question:* Which single number leads Home?
- *What you'll see:* Raise and Operate: "Runway 11 months · cash runs out Sep 2027" with a gauge in the runway policy's bands (amber at 11 months) and a raise-by tick at 6 months. Bootstrap: "Default alive · profitable from Mar 2028", with runway underneath. A pre-revenue Bootstrap model, or one without its MRR from three months ago, shows runway with "Default alive needs revenue growth to test".
- *Options:* (a) runway everywhere; (b) runway for Raise and Operate, default alive for Bootstrap with a runway fallback; (c) ARR everywhere.
- *Recommendation:* **(b)**. Runway is persona A's first question (A-J1); a bootstrapped founder's question is "do we get to profit before the money runs out", which is exactly Graham's test.
- *Changed in revision 2 (review #5):* Graham's test uses "revenue growth … over the last several months", which a new model does not have: there are no actuals yet, and growth on a zero base is null. Revision 2 adds S-R06 (MRR three to six months ago, a founder fact, Q07b), used until three months of actuals exist, and the runway fallback. O-M02-02 now specifies this for M05.
- *Source:* FD-11 (runway), `[H-27 · CORR · Graham]`, rev3-founder-personas §2.2.

**FD-41 Benchmark sourcing policy** · cost S · [MUST]
- *Question:* What may count as a "typical value" and pre-fill an input?
- *What you'll see:* Most inputs start empty. When you say "I don't know", you get a value with its source and date, or, if none exists, a simpler question. Bands such as "SaaS Capital 2025 median GRR 91%" appear beside the input, never inside it.
- *Options:* (a) only Phase-3-verified sources in the library, ranges never defaults, secondary sources only through live research with a badge; (b) allow secondary sources in the library with a badge; (c) allow common heuristics labelled "heuristic".
- *Recommendation:* **(a)**. It keeps the reference-first rule and the PoC lesson (unsourced constants were the main accuracy defect). Cost: the library starts small (21 entries in revision 2, with the Apple and Google commission pages added); B2C conversion and churn wait for P3B-17 to P3B-19.
- *Source:* `[ai-plan-generators §8.4 Avoid 2]` (fixed unsourced defaults), PoC H-7, M01-7.16.

**FD-42 Snapshot first** · cost S · [MUST]
- *Question:* Should the first runway appear after three answers, using flat "today" numbers?
- *What you'll see:* After cash, monthly spend and MRR (about seven short answers in all): a runway and raise-by date labelled "at today's numbers". As you describe your team and costs, each part you add is taken out of your total, and what is left shows as "Spend not yet itemised: ৳4 lakh − ৳2.9 lakh = ৳1.1 lakh". Your total stays the same until you say the list is complete.
- *Options:* (a) snapshot first, itemising against a labelled remainder; (a') snapshot first, keeping the team and costs off until all costs are entered; (b) no number until revenue, team and costs are complete; (c) fill unknowns with defaults to show a full model at once.
- *Recommendation:* **(a)**. It gives the aha in a minute or two without any unsourced number, and itemising never counts a salary twice. (c) breaks FD-41.
- *Changed in revision 2 (review #1):* revision 1 switched the team on at Q15 but the snapshot spend off only at Q17, so salaries were counted twice in between and runway looked too short. (a') was the reviewer's alternative; it was rejected because a founder who never finishes Q17 would never see a headcount plan.
- *Source:* rev3-ai-copilot §4.3 ("show runway after 3 answers"); `[ai-plan-generators O8]`; M01 `revenue.direct`, `opex.fixed`.

**FD-43 B2B sales-led new customers** · cost S plus EG-01 · [MUST]
- *Question:* How does a founder who closes deals by hand say how many new customers they get?
- *What you'll see:* "3 new customers a month now, 8 a month in a year", drawn as a ramp you can edit month by month.
- *Options:* (a) an entered series (needs a small M01 addition, EG-01); (b) pipeline only (opportunities × win rate × cycle); (c) sales capacity only (reps × quota).
- *Recommendation:* **(a)** as MUST; (b) and (c) SHOULD. Most early B2B founders know deals per month, not win rates; pipeline-weighted bookings also lacks an originator source `[B-29 · NA-U]`.
- *Source:* M01 §4.1.8; rev3-ai-copilot A5.

**FD-44 B2B expansion** · cost S (a), M (b) · [MUST] (a) / [SHOULD] (b)
- *Question:* How do upgrades and seat growth enter the model?
- *What you'll see:* "Existing customers grow spend 1.5% a month" (expansion % of opening MRR) and "2% of Pro customers move to Business each month" (plan moves). Seat growth is still available, labelled "applies to every customer, including new ones".
- *Options:* (a) plan moves and seat growth (in M01 today); (b) add expansion and contraction % of opening MRR on plan streams (EG-03); (c) both.
- *Recommendation:* **(c), with plan moves and (b) both MUST.** Founders usually think in NRR terms; (b) maps that directly, and it acts only on customers who stay, so new customers land at list price.
- *Changed in revision 2 (review #9):* was (a) MUST and (b) SHOULD. M01's seat growth is a calendar series (`seats_per_account(t)`, B-22), so later sign-ups land with the grown seat count, which overstates New MRR and misstates NRR. Seat growth therefore cannot be the B2B expansion route. M01 is asked to retag EG-03 as MUST; seats by customer age is EG-16 [LATER]. Cost rises from S/M to M.
- *Source:* `[B-20 · CONF]`, `[B-22 · CONF]`; M01 §4.1.4d (EG-03).

**FD-45 Freemium bases** · cost S plus EG-02 · [MUST]
- *Question:* For hosting, organic growth, support and CAC, do free users count?
- *What you'll see:* Hosting grows with all users including free ones; organic growth, support and API costs with paying customers; CAC per new paying customer. Basing organic growth on all users is offered only with a market cap, and a warning appears if it would grow free users without limit.
- *Options:* (a) hosting on all users; organic, support, APIs and CAC on paying customers; all-users organic as an option with a saturation cap; (a-rev1) revision 1's hosting and organic on all users; (b) everything on paying customers; (c) everything on all users.
- *Recommendation:* **(a)**. Free users consume servers but rarely need paid support; CAC is per paying customer by definition `[H-14 · CONF]`.
- *Changed in revision 2 (review #6):* revision 1 based organic growth on all users. New organic users mostly land in the free plan and join next month's base, so when organic % × the share going to free exceeds the rate free users leave or convert, users and hosting grow exponentially: the PoC's M-1 failure, with the saturation cap only SHOULD. The default is now paying customers; all users needs the cap (S-A10 required) and carries the guardrail of §3.5.
- *Source:* M01 §4.1.4a, §4.1.4b, `[C-04 · NA-E]`, `[H-14 · CONF]`; PoC M-1.

**FD-46 Detector thresholds without a source** · cost S · [MUST]
- *Question:* Ship detectors whose thresholds are Finioo's own choice?
- *What you'll see:* "Runway under 12 months (Finioo policy, change it in settings)", with the same 12 / 18-month bands on the Home gauge and a raise-by tick at 6 months. A seed-stage burn multiple of 2.5× gives no warning; after a Series A it does. Gross-margin, B2C churn and B2C payback warnings do not appear until a source is read.
- *Options:* (a) ship runway, raise-timing and round-size thresholds as one editable policy, and the "burning without ARR growth" card as policy; hold gross margin, B2C churn, B2C payback and pricing bands; (b) ship all with "heuristic" labels; (c) ship only sourced thresholds.
- *Recommendation:* **(a)**. Runway and raise timing are the persona's core job and the policy is transparent; a wrong "your margin is low" claim is worse than none.
- *Changed in revision 2 (reviews #2, #3, #12):* one runway policy replaces three different signals (a 6-month gauge line, a 9-month L1 line and the 12/18 detector); burn-multiple thresholds follow Sacks by stage instead of 2×/3× at every stage; the payback threshold without a segment is Skok's 12 months, not 24; B2C payback is off until P3B-18.
- *Source:* §5.2 (BM-05, BM-06, BM-09), §5.3; FD-17; `[H-28 · NA-U]`.

**FD-47 BD SaaS VAT and store fees** · cost S · [MUST]
- *Question:* Should the template pre-fill Bangladesh VAT for SaaS, or Apple and Google's commission?
- *What you'll see:* A required VAT choice ("domestic 15% / export zero-rated / exempt / not registered") with an UNVERIFIED badge. Store-fee fields start empty; "I don't know" proposes Apple's 15% (Small Business Program, or after a subscriber's first paid year; 30% in the first year otherwise) or Google's 15% for subscriptions, each with its official page, the date read and "programme and market dependent".
- *Options:* (a) no defaults until P3B-10 and P3B-23 are read; (b) pre-fill from the secondary sources with a badge; (c, revision 2) BD VAT as (a); store commission proposed, never pre-filled, from the stores' own pages (BM-20, BM-32); payout lag, refunds and tax remittance as (a).
- *Recommendation:* **(c)**. BD VAT is recent and changing (Finance Ordinance 2025, a proposed startup exemption, the 14 Oct 2026 return ordinance), and a wrong default moves revenue and cash. Store commission now has primary sources, but it depends on the developer's programme, the subscriber's tenure (EG-14) and the buyer's market, so it stays a proposal.
- *Changed in revision 2 (review #7):* was (a) for both. The Apple and Google pages were read on 23 Oct 2026.
- *Source:* seg-market-bd S23–S26; M01 P3B-10; BM-20, BM-32.

---

## 12. Engine gaps, open items, UNVERIFIED items and Phase-3b sources

### 12.1 Engine gaps for M01

Each item is something the SaaS template needs and M01 does not provide or does not state. None is invented here; each asks M01 to add or confirm. **EG-01 to EG-13 are folded into M01 revision 5** (M01 §13.4 and its revision-5 log); no M01 golden value changed. **Revision 2 adds EG-14 to EG-17 and retags EG-03 as MUST**; all five were **folded into M01 revision 6** (M01 §13.5 and its revision-6 log). No M01 golden value changed, and G1-B2C's values are unchanged (M01 AC-69 cites them).

| # | Gap | Why the template needs it | Proposed M01 change | Tag | Status |
|---|---|---|---|---|---|
| EG-01 | No `entered` mode on `acquisition.channel` | A stream's new customers are *either* linked channels *or* an entered series, so a B2B founder cannot combine "3 deals a month by sales" with paid and organic channels (FD-43) | Add mode `entered`: `New_c(t)` = an input series (any value spec); no spend; CPA not computed for it `[NA-E]` | **[MUST]** | Folded into M01 rev 5 §4.1.8 (M01-4.26; AC-53) |
| EG-02 | Customer-base slots do not distinguish paying customers from all users | Hosting, organic acquisition, ads revenue and ARPU need "all users incl. price-0 plans"; support, APIs and CAC need "paying customers" (FD-45) | Declare both candidates on the slots of `cost.per_customer`, `opex.per_customer`, the Organic mode, capacity-driven headcount and `revenue.per_customer` | **[MUST]** | Folded into M01 rev 5 §4.1.4b (M01-4.18, M01-4.19; AC-54) |
| EG-03 | `mrr_drift` (expansion and contraction % of opening MRR) only works on streams with no plans | B2B founders state expansion as an NRR-style %, and the template always has plans (FD-44). Revision 2: seat growth cannot be the B2B expansion route, because it also raises new customers' seats (review #9) | Allow per-plan `expansion_rate` and `contraction_rate` on plan streams, posted as Expansion and Contraction MRR; validation with churn and moves | **[MUST]** (revision 2; was SHOULD) | Folded into M01 rev 5 §4.1.4d (M01-4.21; AC-57) at SHOULD; **retagged MUST: folded into M01 rev 6 §4.1.4d** (M01-4.21 and AC-57 now MUST; timing at commitment ends) |
| EG-04 | Unclear whether `E_NULL_REQUIRED` applies to switched-off components | The template ships many parts off with blank required inputs (M02-3.3) | State: required-input checks apply only to enabled components; a template batch with all parts off is valid | **[MUST]** (clarification) | Folded into M01 rev 5 §7.4 (M01-7.15a–c; AC-55) |
| EG-05 | Unclear whether the five payment channels are a fixed list per stream | The AI may set shares and settings only if they are values, not structure | State: the list is fixed by the type; a share of 0 means off | **[MUST]** (clarification) | Folded into M01 rev 5 §4.1.4c (M01-4.20; AC-56) |
| EG-06 | New customers converting from trial or free are not attributed to the channel that brought them | Paid CAC `[H-15 · CORR]` and CPA by channel for B2C | Carry a per-channel share through price-0 plans (pro rata to their sign-ups), or have M05 show only blended CAC for B2C | **[SHOULD]** | Folded into M01 rev 5 §4.1.8a (M01-4.28; AC-58) |
| EG-07 | No `new_bookings` output on `revenue.subscription` | Commission base, bookings KPI `[H-34]`, ACV `[H-35]` | Output `NewBookings(t) = Σ New_i × Price_i × max(R_i, 12)` (annualised; TCV variant), as a declared slot candidate for commission | **[SHOULD]** | Folded into M01 rev 5 §4.1.4e (M01-4.22; AC-59) |
| EG-08 | No fixed fee per transaction | Card fees are usually % plus a fixed amount per charge | `cost.payment_fees`: optional `fee_per_billing_event` × term starts per channel | **[SHOULD]** | Folded into M01 rev 5 §4.2.2 (M01-4.29; AC-60) |
| EG-09 | Funnel mode does not expose its stages | `FunnelChart` and B2C KPIs (installs, sign-ups) | Output visits and sign-ups per channel as memo series | **[SHOULD]** | Folded into M01 rev 5 §4.1.8 (M01-4.27; AC-61) |
| EG-10 | Capacity-driven headcount's driver candidates are not listed | "One support person per 400 customers" and "one SDR per $X of new MRR" | Declare candidates: paying customers, all users, MRR, new customers | **[SHOULD]** | Folded into M01 rev 5 §4.4 (M01-4.30; AC-62) |
| EG-11 | One plan mix per stream, not per channel | Paid ads may send users to trials while organic users go free | Per-channel `share_of_new` | **[LATER]** | Folded into M01 rev 5 §4.1.4f (M01-4.23; AC-63) |
| EG-12 | An annual plan's price cannot follow the monthly price | "Annual = monthly × 12 less 20%" | `percent_of` slot on `price_monthly` pointing at another plan item | **[LATER]** | Folded into M01 rev 5 §4.1.4f (M01-4.24; AC-64) |
| EG-13 | No promotional discount on the first N months | Launch coupons | A per-plan discount schedule by customer age | **[LATER]** | Folded into M01 rev 5 §4.1.4f (M01-4.25; AC-65) |
| EG-14 | A channel has one `fee_rate`, so a fee that depends on how long the subscriber has paid cannot be modelled (review #7) | Apple's standard terms pay the developer 70% "During a subscriber's first year of service" and 85% "After a subscriber accumulates one year of paid service" (BM-20); Small Business Program members get 15% throughout, so the gap matters once proceeds pass $1M a year | Per channel: an optional `fee_rate_after_12_paid_months`, applied to term starts of customer buckets with 12 or more months of paid service (free trials excluded). Uses the same bucket ages as EG-13 / cohort churn (`spread`, `[B-31 · NA-E]`). The "$1M a year" programme switch stays a dated step on `fee_rate` | **[SHOULD]**. Fallback: one rate, or a dated step to a blended rate entered by the founder | New in M02 revision 2. **Folded into M01 rev 6 §4.1.4g** (M01-4.31; AC-66); reactivated customers restart the paid-tenure clock (M01 P3B-31) |
| EG-15 | The billing period R also decides when churn, moves and price changes happen, so "commit for 12 months, pay monthly" cannot be modelled (review #8; M01 §4.1.4 `churn_rate`: "On plans with R > 1, churn happens **only at renewal**") | The common B2B contract shape: an annual commitment invoiced monthly. Modelled as R = 12 it overstates cash (a year billed upfront); as R = 1 it spreads renewal churn over every month (S-P16, Q09c) | Per plan item: `commitment_months` C (1, 3, 6, 12; a multiple of R; default C = R, so no existing model changes). Churn, plan moves, expansion (EG-03) and `price_change` act at the end of each commitment; billing and deferral stay per R within it. `NewBookingsTCV` (EG-07) uses C. Multi-year commitments [LATER] | **[MUST]** for the B2B preset. Fallback while not built: R = 1 with renewal churn converted to monthly compound churn, labelled "churn spread evenly" | New in M02 revision 2. **Folded into M01 rev 6 §4.1.4** (`commitment_months` row and M01-4.32; AC-67) |
| EG-16 | Seat growth is a calendar series `seats_per_account(t)`, so customers who join later land with the grown seat count (review #9; M01 §4.1.4 `price_monthly`, B-22) | Seat growth meant as account age overstates New MRR and misstates NRR | Seats by customer age: `seats(k)` for bucket age k from the customer's first paid term, as EG-13's discount schedule | **[LATER]**. Fallback: seats fixed at landing plus EG-03 expansion % (FD-44); seat growth labelled "applies to new customers too" | New in M02 revision 2. **Folded into M01 rev 6 §4.1.4f** (M01-4.33; AC-68) |
| EG-17 | Clarification: `withhold_channel_fee`'s trigger "When the channel deducts its fee" can be read as the billing month or the payout month (review #19; M01 §4.1.4 posting table) | G1-B2C's February values expense the store fee in the billing month | State: a withheld fee is expensed, and credited to the channel's trade receivable, in the **billing month**; the payout month collects the net receivable | **[MUST]** (clarification; no golden value changes) | New in M02 revision 2. **Folded into M01 rev 6 §4.1.4a** (M01-4.34 and the `withhold_channel_fee` trigger; AC-69) |

**Dependencies on the parallel M01 triage** (read at revision 4, not edited): setup-fee benefit period for monthly plans (now required, used by S-P08); FD-34 release-on-churn wording (Gemini review); conversions from price-0 plans excluded from Expansion (applied); opening term prices and opening setup-fee balances per bucket (used by S-R05); "immediate" price changes only on monthly plans (used by S-P06); app-store gross or net confirmation (ChatGPT review #6, which would make S-P15 a required founder choice); BD VAT settlement default (monthly in revision 4).

**Checked in revision 2, no engine gap needed:** "Mark a round as closed" (M02-3.8) uses only MUST operations (`set_input`, `toggle_component`) and does not need `adopt_scenario` [SHOULD]. The snapshot remainder (M02-3.7) is a value set by the answer mapper and the form from `query_values`, not an engine formula. The organic guardrail (§3.5) and the break-even lines (M02-9.2) are template and M07/M08 logic over engine outputs. The VDS/TDS notice needs no posting (withholding stays M01 E-28 [LATER]).

### 12.2 Open items

| # | Item | Owner | By |
|---|---|---|---|
| O-M02-01 | The interview **answer mapper** (words → values, splits, compound churn conversion, ranges): deterministic, tested by T-M02-05 | M06 | Before T3 |
| O-M02-02 | The Graham "default alive" projection is a series projection, not a driver change. M05 must specify it from engine series with these inputs (revision 2): **with three or more months of actuals**, costs flat at the trailing-3-month level and revenue at the trailing 3-to-6-month CMGR; **before that**, costs flat at the start-month total and revenue = start-month MRR growing at S-R06's CMGR; **not computed** when pre-revenue or when S-R06 is blank without actuals, and the hero falls back to runway (FD-40) | M05 | Before FD-40 is signed and A-DEFAULT-ALIVE ships |
| O-M02-03 | Purpose field (Raise, Operate, Bootstrap): where stored and who may change it | M11 | T1 |
| O-M02-04 | Benchmark library storage (version, status, segment, region, definition); this module supplies the content (§5) | M06 | T3 |
| O-M02-05 | Catalogue entries for trial conversion and free → paid rate (proposed H-37, H-38) | Catalogue v1 (M01 O-21) | Before M05 |
| O-M02-06 | BD startup VAT exemption and 0% / 0.1% startup turnover tax were proposals; watch the final Finance Act text | Research | Before the BD SaaS pack leaves "estimate" |
| O-M02-07 | ITES income-tax exemption ends FY2027-28 unless extended (M01 E-16, LATER): a BD SaaS founder may expect it | M01 / research | Next Finance Act |
| O-M02-08 | Opening customers split across plans when the founder gives only a total: confirm the "split by plan mix" assumption with V-1 founders | M06 | T3 |
| O-M02-09 | MRR while the snapshot is on (revision 2, review #18): M05 to state that a `revenue.direct` line with `recurring = true` counts in MRR and ARR (run-rate) as a labelled snapshot item with no bridge movements (the MRR bridge shows only an opening balance) | M05 | Before L1 ships |
| O-M02-10 | `formulas/sources-B-C-H.md` H-21 quotes Skok's page as saying "it is quite common to see very healthy SaaS businesses taking around 20 months… If you are above 24 months, I believe that you should aim to improve". Neither sentence was on the page on 23 Oct 2026 (it says "less than 12 months", "around 20 months" for enterprise land-and-expand, and 24 months only as a worked example). Correct the source file; BM-06 already uses the current wording | Catalogue | Next catalogue pass |
| O-M02-11 | Investor update tag (PD-M02-1 in the triage): MUST per D2's founder features, proposed SHOULD until M10 actuals ship | Founder | D13 re-cut |

### 12.3 UNVERIFIED items used by this module, and how each is contained

| Item | Where | Containment |
|---|---|---|
| Runway warning 18 / critical 12 months; round size 18 months; "raise-by < 3 months" | Runway policy M02-9.1: gauge, L1, A-RUNWAY, A-RAISE-TIMING, A-ROUND-SIZE | One set, labelled "Finioo policy", editable (FD-46) |
| "Burning without ARR growth" | A-BURN-NO-GROWTH | Labelled "Finioo policy", editable (FD-46) |
| Break-even search ranges (90% fall, +20 points) | M02-9.2 | Display bounds, not thresholds; stated on the card |
| Raise lead 6 months and buffer 3 months | Gauge raise-by tick, raise-by date (M02-9.1) | BM-14 POLICY (FD-17) |
| Conversion from price-0 plans counted as New MRR | MRR bridge | M01 label; P3B-11 |
| App-store payout lag, refunds, tax remittance and gross presentation | S-P12, S-P15 | No default; "principal assumed" label (FD-47, P3B-10). Commission rates are VERIFIED proposals (BM-20, BM-32), never defaults |
| Segment cut-offs for SMB / mid-market / enterprise | S-B12 | The founder chooses; Bessemer gives none |
| BD VAT on SaaS | S-Z07 | No default; founder's choice with UNVERIFIED badge (P3B-23) |
| Useful life of IT equipment for Bangladesh | S-K04 | M01 per-class label |
| Pipeline-weighted bookings | S-A07 [SHOULD] | Not advertised as standard (P3B-12) |
| Revenue per employee | §6 [SHOULD] | UNVERIFIED label `[H-32]` |
| Store and card fees in G1 and G1-B2C | Golden models | Test fixtures, never defaults |
| Region of every SaaS benchmark | §5.2 | "Sample region not stated; not verified for Bangladesh" (M02-5.5) |

### 12.4 Phase-3b sources still needed

Numbering continues M01 §16. Revision 1 did not use web search. Revision 2 read the primary pages listed in §5.2's access note (23 Oct 2026); each remaining item names what to read first.

| # | What is missing | Used in | Read first | Unblocks |
|---|---|---|---|---|
| P3B-10 | App-store terms (M01). **Narrowed in revision 2:** commission rates are read (BM-20, BM-32); payout timing, refund handling (fee reversal) and tax remittance by market remain | S-P12, S-P15, G1-B2C | Apple Developer Program License Agreement (Schedule 2) and App Store Connect payments help; Google Play Console payout and refund help | BM-33; FD-47 |
| P3B-11 | Conversions as New MRR (M01) | MRR bridge | ChartMogul, Stripe, Baremetrics MRR-movement docs | The "New" label |
| P3B-12 | Pipeline-weighted bookings (M01) | S-A07 | KeyBanc/Sapphire survey definitions; SaaS Capital | Pipeline as a standard |
| P3B-17 | B2B logo churn and gross revenue churn by segment (SMB, mid-market, enterprise) | S-R01, S-R02, A-CHURN | SaaS Capital retention research briefs; KeyBanc/Sapphire SaaS survey 2024–2025 (gated); ChartMogul SaaS benchmarks report | BM-23; churn proposals |
| P3B-18 | B2C subscription-app benchmarks: trial length, trial conversion, monthly churn, refund rate, annual-plan share by category | S-V01, S-P09, S-P13, A-CHURN (B2C) | RevenueCat "State of Subscription Apps" (latest edition) | BM-25 |
| P3B-19 | Freemium / PLG free → paid conversion | S-V03 | OpenView product benchmarks (archived); a second independent source | BM-25 |
| P3B-20 | Subscription gross-margin medians | A-GROSS-MARGIN | KeyBanc/Sapphire survey; SaaS Capital spending benchmarks | BM-24 |
| P3B-21 | CAC payback, NRR and GRR from the primary Benchmarkit 2026 report | Bands | Benchmarkit report (primary PDF) | BM-21, BM-22 |
| P3B-22 | Card and gateway fees by country (Stripe pricing pages; merchant-of-record fees: Paddle, Lemon Squeezy; SSLCommerz and bKash merchant fees for Bangladesh) | S-P12 | Official pricing pages | BM-19 |
| P3B-23 | BD VAT on domestic SaaS and on exports; the startup exemption's final text; non-resident digital-service VAT | S-Z07 | Finance Ordinance 2025, Finance Act 2026, NBR SROs (seg-market-bd U3) | BM-18; FD-47 |
| P3B-24 | Salary data by role and city (Dhaka; common founder cities); hosting cost per user (expected: no benchmark) | S-T01, S-G01 | BASIS or national salary surveys; official labour statistics | BM-29 |
| P3B-25 | Employer statutory costs for common founder countries (for example US payroll taxes, UK employer NIC) | S-T02 (generic) | IRS, HMRC official pages | Generic burden proposals |
| P3B-26 | Fundraising process duration (to source FD-17's 6 months) | BM-14 | Carta and DocSend fundraising data | Dropping the POLICY label |
| P3B-27 | Runway norms at raise and after a round | BM-28, A-RUNWAY, A-ROUND-SIZE | Carta "State of Private Markets" | Dropping the POLICY label |

---

## 13. Traceability

### 13.1 Catalogue IDs → where they are used

| Catalogue IDs | Verdict | Section |
|---|---|---|
| A-04, A-11, A-14, A-15, A-20, A-21, A-23–A-25, A-37 | CONF / NA-E | §3.1, §4 (value specs, null discipline, actuals, provenance) |
| B-06, B-07 | NA-E | §3.4 (`revenue.snapshot`) |
| B-08 | CORR | S-P13 |
| B-09–B-16 | CONF / NA-E | §3.3, S-P02, S-P03, S-R01–S-R05, §6 |
| B-17 | CORR | S-H03, G1-B2C deferred revenue |
| B-18 | CONF | S-P07, S-P08 |
| B-20–B-23 | CONF | S-X01–S-X03, S-P04–S-P06, S-V01–S-V04, S-R03 |
| B-24–B-29 | CONF / NA-E / NA-U | §4.3, FD-43 |
| B-30 | CONF | `revenue.contracts` |
| B-41 | CORR | S-P15 |
| B-46 | CORR | §6 (MRR scope), `revenue.services` |
| C-01, C-04, C-07, C-14 | CONF / NA-E | §4.7, §6 |
| C-05, C-08, C-11, C-12, C-13, C-15 | various | §4.9 |
| C-17, C-19, C-21–C-23, C-26, C-29–C-31, C-34 | various | §4.8 |
| D-01, D-03, D-07, D-21, D-32, D-33, D-37 | CONF / NA-U | §4.10, §4.11 |
| E-02, E-03, E-06, E-11, E-16, E-23, E-28, E-29, E-30 | CONF / CORR | §4.12 (E-28: the VDS/TDS notice) |
| F-01, F-02 | NA-E / NA-U | S-H06 |
| G-17, G-18, G-23 | NA-E / CONF | S-F02, S-R05, S-B10 |
| H-01–H-36 | as §6 | §6, §9; H-20 and H-21 re-read for BM-06/BM-07, H-24 for stage thresholds (M02-9.4), H-27 and H-31 for S-R06 |
| I-23, I-38 | CORR / CONF | S-F03, S-F04, §3.6 |
| FD-08, FD-11, FD-12, FD-13, FD-14, FD-17, FD-18, FD-20, FD-21, FD-25, FD-28, FD-33, FD-34 | Decided (D12) or M05 | Cited where used |

### 13.2 Old engine (PoC) inputs → new inputs

| PoC input (`types.ts`) | New input | Change and reason |
|---|---|---|
| `developmentTimeline`, `revenueStartMonth` | S-B05, S-B09, component start dates | Dated months, not month numbers (PoC L-5) |
| `initialSignups`, `organicGrowth` | S-A04 | Organic is % of opening customers, not signups compounding forever (PoC M-1) |
| `facebookAdsM1`, `facebookGrowth`, `googleAdsM1`, `googleGrowth` | `acq.paid` instances: S-A01 (growth value spec), S-A02 | One instance per channel; spend drives customers through CPA |
| `contentMarketingM1`, `influencerM1`, `prMediaM1` | S-O05, or an `acq.paid` instance if it brings attributable customers | Not every spend is a channel |
| `marketingBudgetM1`, `marketingGrowth` | **Dropped** | Derived totals the engine never read (PoC M-9) |
| `patientCAC` | **Dropped as an input**; S-A02 CPA per channel | CAC is an output (PoC H-1; `[B-24]`, `[H-15 · CORR]`) |
| `conversionRate` | S-V01, S-V03, S-V05, S-A03 | A free tier is a plan, not a second funnel (PoC H-6) |
| `patientChurn` | S-R01, S-R02 per plan | Renewal-only churn for annual plans; compound conversion (PoC M-10) |
| `referralRate`, `invitesPerUser`, `inviteConversionRate` | S-A08 **[SHOULD]** | New users only (PoC M-1) |
| `includeDoctors` and all doctor fields | **Dropped** from the SaaS template | Supply-side marketplace logic, not SaaS; double-counted CAC (PoC C-5). Model in Blank if needed |
| `freemiumRate`, `basicRate`, `premiumRate` | S-A09 plan mix with `free` as its own plan | Shares validated to sum to 1 (PoC H-6, PoC M-12) |
| `freemiumARPU`, `basicARPU`, `premiumARPU` | S-P02 price per plan | The PoC's "or" fallbacks are removed (PoC H-7) |
| `saasARPU` | **Dropped** | ARPA is computed (PoC H-2; `[H-13]`) |
| `PricingTier.annualPrice` (never used by the PoC) | `p*_a` items, S-P02, S-P03 | Annual billing with deferral (PoC H-8) |
| `consultationFee`, `platformCommission`, `consultationsPerPatient` | **Dropped** from SaaS | Agent revenue double-counted (PoC C-4); M01 §4.1.9 in Blank |
| `contentPrice`, `contentAdoption` | `revenue.services` or a `revenue.unit_sales` add-on **[SHOULD]** | Non-recurring, excluded from MRR `[B-46]` |
| `adRevenuePerUser`, `adDisplayRate` | **[LATER]** (`revenue.per_customer` on all users, EG-02) | Not in V1 SaaS scope |
| `orderValue`, `ecomCommission`, `ordersPerPatient` | **Dropped** | GMV is a KPI, never revenue `[B-43]` |
| `includeB2B`, `corporateARPU`, `corporateContractsY1`, `corporateSeatsPerContract` | B2B preset: `ent_a` with seats (S-P04, S-P05), `acq.sales` (S-A05) or `revenue.contracts` | Contracts churn, renew and are counted as customers (PoC M-2) |
| `includeDiagnostics`, `diagnosticCommission`, `testsPerPatient` | **Dropped** | Healthcare-specific |
| `phase1*`, `phase2*`, `phase3*` team fields | S-T01 roster rows with start dates | Revenue-triggered phase flips removed (PoC H-13) |
| `cloudHosting`, `database`, `cdn` | S-G01 per user; S-G06 fixed | Usage-driven, cost of sales (PoC M-6, M-5) |
| `smsCosts`, `aiApiCosts`, `videoCosts` | S-G03 per paying customer | Cost of sales (PoC M-5) |
| `securityCompliance` | S-O07 | Operating cost |
| `paymentGatewayFixed` | S-G06 or EG-08 | — |
| `paymentFeeRate` | S-P12 per channel | On gross card collections only, not on bank transfers (PoC M-4) |
| `officeRent`, `internetUtilities`, `legalAccounting`, `insurance`, `licensesPermits` | S-O02, S-O04, S-O07 | — |
| `medicalLicensing` | **Dropped** (S-O07 if needed) | Healthcare-specific |
| `featureDevelopmentCost`, `featuresInDevelopment` | S-O06 outsourced development | Not added on top of salaried developers (PoC H-14) |
| `maintenanceRate` | S-O06 or S-O07, an explicit line | The PoC computed 0 (PoC H-4) |
| `initialCash` | S-F01 | 0 is valid; never replaced by ৳10 crore (PoC H-11) |
| `projectionYears` | S-B06 | One horizon for every view (PoC M-8) |
| `salesQuotaPerRep`, `quotaAttainmentRate`, `salesRampMonths` | S-A06 **[SHOULD]** | — |
| `supportCostPerUser` | S-G05 (capacity) or S-G03 | Reaches the P&L and cash (PoC H-5) |
| `FundingRound` (`amountRaised`, `preMoneyValuation`, …) | S-F03, S-F04; maths in M09 | Rounds reach cash and share capital (PoC C-6, H-12) |

---

## 14. Revision log

| Revision | Date | Change |
|---|---|---|
| 1 | 2026-10-22 | First draft, written against M01 revision 4 (in triage), DECISIONS D2r–D14, sources-B-C-H and the rev3 research. Nothing committed |
| 2 | 2026-10-23 | First multi-AI review (Claude.ai, 22 findings and a VAT concern), triaged in `reviews/M02-TRIAGE.md`. Outcome per finding in §15. Checked against M01 revision 5. New engine gaps EG-14 to EG-17; EG-03 retagged MUST; FD-38, FD-40, FD-42, FD-44, FD-45, FD-46 and FD-47 recommendations changed. Nothing committed |
| 2 (status update) | 2026-10-23 | Engine-gap statuses only: EG-03 (retag) and EG-14 to EG-17 folded into M01 revision 6 (§12.1 status column, header, §0.1 item 10, S-X04). No requirement of this module changed. Nothing committed |

---

## 15. Revision 2 (Claude.ai review, 23 Oct 2026)

Source: `reviews/M02-review-1.md` (22 findings and one concern about a decided item), triaged under D14 in `reviews/M02-TRIAGE.md`, which quotes the spec text, recomputes the arithmetic and records the source checks. Classes: **VALID** 21, **PARTLY VALID** 1, **DECIDED** 1, **WRONG** 0, **OUTDATED** 0.

| # | Finding (short) | Class | Outcome in this revision |
|---|---|---|---|
| 1 | Team counted twice between Q15 and Q17 | VALID | M02-3.7 rewritten: every itemising batch lowers the snapshot spend to the labelled remainder "spend not yet itemised" (S-O01 − itemised start-month costs). The same double count at L2 (ad spend, cloud bill) is fixed by the same rule. Q17's "decide later" row, M02-3.3, S-O01, §3.4, §8.5, §8.6, FD-42; test T-M02-07 |
| 2 | Burn-multiple thresholds not stage-aware; silent when net new ARR ≤ 0 | VALID | A-BURN-MULTIPLE by stage from Sacks (pre-revenue off; before a Series A warn above 3×; after, warn above 2×, critical above 3×); new input S-B13 and M02-9.4; A-HIRE-TIMING uses the same stage levels; new A-BURN-NO-GROWTH card (Finioo policy); BM-09, §6, FD-46; T-M02-09 |
| 3 | CAC payback: 24-month default, no segment input, B2B thresholds on B2C | VALID | New S-B12 (Q08c, B2B); 12 months when no segment is set; A-CAC-PAYBACK off for B2C until P3B-18; BM-05 and BM-06 rewritten with quotes re-read on 23 Oct 2026; O-M02-10 corrects the H-21 quote in the source file; §6, §7.3, FD-46 |
| 4 | Price fixes have no demand response; annual-share fix rests on an unsourced S-R02 | VALID | M02-9.2 break-even line on every price fix (A-RUNWAY, A-CAC-PAYBACK, A-LTV-CAC, A-GROSS-MARGIN, A-PRICING); M02-9.3 annual-share fixes only when S-R02 is founder-entered (A-CHURN, A-CAC-PAYBACK); S-R02 note; T-M02-09 |
| 5 | Bootstrap hero blank on day one | VALID | New S-R06 (Q07b); default alive computed from start-month costs and S-R06 until three months of actuals; runway fallback when pre-revenue or without growth history; §2.4, §6, §7.1, O-M02-02, FD-40 |
| 6 | Organic growth on all users compounds without limit | VALID | Organic base = paying customers by default; all users only with S-A10 required and the guardrail (exact condition: organic % × share of new users entering price-0 items ≥ free leave + free → paid + free → trial); §3.4, §3.5, S-A04, S-A10, §0.2, FD-45 |
| 7 | One fee rate per channel cannot represent app-store fees | VALID | BM-20 (Apple) and BM-32 (Google) shipped as VERIFIED proposal bands from the official pages; BM-33 keeps payout lag, refunds and tax remittance on P3B-10; S-P12, Q08b, FD-47 option (c); engine gap EG-14 [SHOULD] |
| 8 | Annual commitment billed monthly cannot be modelled | VALID | Engine gap EG-15 [MUST]; new S-P16 commitment term (Q09c, B2B); §3.3 note with fallback; S-R02, §2.2, §0.2 |
| 9 | Seat growth also inflates new customers | VALID | S-X04 (EG-03) is the MUST B2B expansion route; EG-03 retagged MUST; S-X02 labelled "applies to new customers too"; S-P04 recommends seats at landing; EG-16 [LATER]; FD-44 |
| 10 | Interview breaks one-question-per-turn | VALID | M02-8.2 rule made precise; Q11 → Q11a/Q11b; Q14 → Q14a/b/c; channel fees → Q08b; Q18 → Q18a/Q18b; seats → Q09b; Q03 is one pre-filled confirmation; recount to 28 core IDs (21 to 26 asked per founder); §4 Q column, branching rules, §8.5 |
| 11 | A closed priced round has no home in Main | VALID | `financing.closed_round` in Main (off), input S-F08, M02-3.8 "Mark as closed" from existing MUST operations (no engine gap); G1's Series A mapped to it; §3.6, §10.1; T-M02-08 |
| 12 | Three runway signals | VALID | M02-9.1 one runway policy (12 / 18 / 6 / 3 months) for the gauge, L1 and the detectors; "9-month safe line" removed; §2.4, §7.1, §8.5, BM-14, FD-40, FD-46 |
| 13 | MUST surface too big for a side project | PARTLY VALID | Applied: Hybrid folded into B2B (FD-38); Operate Home, TornadoChart, deck PNG export and A-FX to SHOULD with fallbacks (TimelineChart was already SHOULD); MUST detectors cut to six rows (the reviewer's four plus A-BURN-MULTIPLE and its no-growth card); A-ROUND-SIZE, A-LTV-CAC, A-CHURN, A-HIRE-TIMING to SHOULD. Not applied: the investor update stays MUST because D2 lists it as a V1 founder feature; proposed as PD-M02-1 (O-M02-11) |
| 14 | LTV:CAC threshold fixed at 2.4× | VALID | 3 × GM% on the simple LTV when GM ≥ 80%; no pass or fail below 80%; no Skok band on the discounted LTV; BM-07, §6, A-LTV-CAC |
| 15 | Retention benchmarks exclude small companies | VALID | BM-01 and BM-02 state the sample (by-ACV figures exclude companies under $1M ARR) and add the under-$12k band (GRR 90%, NRR 98%); A-CHURN's "median-company floor" wording; M02-5.5 |
| 16 | No question sets the start month | VALID | S-B05 set by the answer mapper to the month after today (`derived`, on the ChangeCard); Q04 targets; T-M02-05 |
| 17 | "Runway after three answers" takes seven | VALID | Wording: "about seven short answers (six if pre-revenue)" in §0.1, §8.2, §8.5, FD-42. Reordering Q01–Q02 after L1 not taken (Q02's upload can skip later questions; Q03's currency is needed before any money answer) |
| 18 | Snapshot revenue does not feed MRR or ARR | VALID | `revenue.snapshot` classified `recurring = true`; counted in MRR and ARR (run-rate) as a labelled snapshot item; O-M02-09 for M05; §6, §8.5, S-B11 |
| 19 | Store-fee timing ambiguous | VALID | G1-B2C and S-P12 state billing-month expense and payout-month cash; engine clarification EG-17 [MUST]. G1-B2C arithmetic re-checked: unchanged |
| 20 | Trials under a month vanish from user counts | VALID | Gap documented on S-V05 and FunnelChart; S-P10 offers a one-month trial item (users counted) as the default, the lag form as the option |
| 21 | No VDS/TDS warning | VALID | Notice for BDT models with a bank-transfer share (§4.12, investor pack "not modelled" notes, §0.2) |
| 22 | No mapping for weekly plans | VALID | §3.3 and S-P02 note: `spare_1`, price × 52 ÷ 12, R = 1, `m = 1 − (1 − w)^(52/12)`; T-M02-05 vector |
| Concern | BD VAT monthly default rests on news, PwC still says quarterly | DECIDED | No change. PwC's page (reviewed 31 Jul 2026) predates the VAT & SD (Amendment) Ordinance gazetted on 14 Oct 2026; newer reports re-checked on 23 Oct 2026 confirm it. The gazette text is still unread, so M01 O-11 stays open |
