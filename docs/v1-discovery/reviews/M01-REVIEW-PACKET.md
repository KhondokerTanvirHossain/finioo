You are reviewing the requirements specification for the calculation engine of **Finioo**, a business-modelling SaaS. The full spec is in the attached file (or below this prompt). Act as three reviewers in turn:
1. A chartered accountant who knows IFRS for SMEs and Bangladesh tax.
2. A SaaS CFO or VC analyst.
3. A senior software engineer who must build this alone, with an AI coding assistant, as a side project.

IMPORTANT. Do NOT reopen the decisions listed under "Already decided". Treat them as fixed. Review the spec WITHIN them. If you think one is seriously harmful, add at most one line about it at the very end, under "Concerns about decided items".

Find:
- wrong formulas or accounting treatment, with the authoritative source that proves it (standard and paragraph, law and section, or official documentation);
- missing rules needed by the four V1 templates;
- contradictions inside the spec;
- arithmetic errors in the golden-model examples;
- things that cannot be tested or built, or that are too big for a side project.

Answer ONLY in this format:

| # | Severity (blocker/major/minor) | Spec section | Finding | Evidence / source (with link) | Suggested fix |
|---|---|---|---|---|---|

Then, under "Concerns about decided items", at most 3 lines.

Rules:
- Cite a real, checkable source for every accounting, tax or metric claim. If you are not sure, say "unsure" instead of guessing.
- Don't repeat things the spec already marks UNVERIFIED unless you can supply the missing source.
- No general praise. Findings only.

---

# Context: read before the spec

**Finioo** is a business-modelling SaaS. Users build financial models of their business: a three-statement forecast, metrics, scenarios and fundraising. The builder is one engineer with an AI coding assistant, working on it as a side project. Bangladesh-first (BDT, lakh/crore, Bangladesh tax and VAT), and usable globally.

## Already decided: do not reopen
- **Primary target: SaaS business models, B2B and B2C.** The engine is generic and fully configurable so that any business can be modelled. Templates are saved configurations.
- **V1 templates:** SaaS (B2B and B2C), Blank (build anything), Supershop/retail, Services/agency. Hospital, realtor, banking and fund templates come AFTER V1, so don't ask for hospital or project-finance features in V1.
- **Manual-first:** the product works fully without AI. All maths is deterministic code from a verified formula catalogue. The AI is only a helper: it changes input values, switches components on or off, adds or removes items of types already in the model, and runs scenarios. It never writes formulas, creates structure or edits tax rules.
- **First screen:** chat-first ("Tell me about your business"), with a "Fill it in myself" manual option.
- **Accounting framework:** IFRS for SMEs in V1. Full IFRS / IFRS 18 comes later.
- **Rules are reference-first:** every financial rule must come from an authoritative source (IFRS/IAS, Bangladesh law, NBR, Bangladesh Bank, Excel documentation, YC SAFE documents, the people who originally defined each metric). Items without a source are marked UNVERIFIED.
- **All 24 decisions in §14 of the spec are accepted:**
  - rounding half away from zero, like Excel;
  - loan interest at rate ÷ 12;
  - a funding-gap line instead of an invented overdraft;
  - a labelled opening balancing figure;
  - a SAFE held as a liability at cost (simplified);
  - the BD festival bonus on, with PF, gratuity and WPPF later;
  - one dimension per line;
  - custom formulas by manual users through a pattern picker only;
  - and the rest.
- **Bangladesh VAT:** monthly returns and settlement are the default. The VAT & SD (Amendment) Ordinance 2026, gazetted 14 Oct 2026, restored monthly returns after a brief quarterly regime. The quarterly option is LATER.

## What I want from you
A critical review of the spec within those decisions. Use the prompt's format.

---

# THE SPEC (M01: the calculation engine)

# Requirements Module 1: the generic calculation engine

| | |
|---|---|
| **Status** | Draft revision 6, for founder approval. **Building proceeds stage by stage**: each build stage waits only for the founder decisions that block it (§0.3, §14). Revision 2 applies the independent review `M01-engine-REVIEW.md`; revision 4 applies the multi-AI review triaged in `reviews/M01-TRIAGE.md` (D14); revision 5 folds in the engine gaps EG-01 to EG-13 found by Module 2 (`M02-saas-template.md` §12.1); revision 6 folds in Module 2 revision 2's gaps (EG-03 retagged MUST, EG-14 to EG-17), Module 3's gaps (`M03-supershop-template.md` §12.1, EG-R01 to EG-R11, renumbered EG-18 to EG-28) and reconciles the G2 golden model with Module 3's eleven consistency findings. Every finding's outcome is in §20 |
| **Date** | 2026-10-22 (revisions 1 to 5); 2026-10-23 (revision 6) |
| **Module** | 1 of 14 (engine and accounting core) |
| **Owner** | Founder (signs). Prepared by the lead product engineer (Claude) |
| **Binding decisions** | `DECISIONS.md`: D2 revised (generic engine, SaaS first), D9 (manual-first; the AI only changes input values and switches parameters on or off), D10, D11 (V1 templates: SaaS, Blank, Supershop/retail, Services/agency), D3 within D9's helper scope, D4 (solo build), D5 (BBA reviewers build the answer keys). Proposed refinements are listed in §17 and are not binding until the founder accepts them |
| **Formula sources** | `formulas/FORMULA-CATALOGUE.md` (414 entries) and the Phase 3 verification files `sources-A-G-L-M.md`, `sources-B-C-H.md`, `sources-D-E-F-J.md`, `sources-I-K.md`. Where a source **CORRECTED** the catalogue, this spec uses the corrected version. Where no source exists for a new primitive, the rule is marked **UNVERIFIED** and the missing source is listed in §16 ("Phase-3b sources still needed") |
| **Design references** | `competitors/causal.md` (engine rules), `cfo-ai-runway.md` (named line items, precedence, scenarios as diffs), `brixx.md` (components as activities), `liveplan.md` (forecast blocks); `research/02-accuracy-audit.md` (PoC defects); `research/rev3-accuracy-without-ca.md` (identities, golden models, tests); `research/ai-architecture.md` (command bus) |
| **Supersedes** | Where they conflict: `FINIO_V1_PRODUCT_UNDERSTANDING.md` §6.2, §7.3 and §8.1 (engine parts) and row F-4 (the AI adding custom structure), and `ai-architecture.md` §5.4 (it let the AI author formulas, which D9 forbids) |
| **Not** | Tax, legal or accounting advice. Bangladesh parameters keep the verification status given in the source files |

---

## How to read this

**Who this is for.** An engineer-founder who will build the engine and is not a finance specialist. Every finance term is explained the first time it appears, and the finance glossary in §2.1 collects them. Every rule says where it comes from.

**Citation format.** Every financial rule carries a tag in square brackets:

`[catalogue ID · verdict · source]`, for example `[B-17 · CORR · IFRS 15.106–108]`.

| Verdict | Meaning |
|---|---|
| **CONF** | The Phase 3 check confirmed the catalogue formula against the named source |
| **CORR** | The source corrected the catalogue. This spec uses the corrected rule |
| **CONFLICT** | Authoritative sources disagree. A founder decision is attached (§14) |
| **NA-E** | No outside authority exists because this is Finioo's own engine behaviour or plain arithmetic (time, overrides, undo, a ratio). It is proven by the tests in §12, not by a citation |
| **NA-U** | An outside authority should exist but none was found. The rule is marked **UNVERIFIED**, must not be advertised as standard, and its missing source is listed in §16 |
| **NEW** | A primitive added in revision 2 that has no catalogue entry yet. It carries a proposed catalogue ID (for example `NEW F-16`) for catalogue v1 (O-21) and one of the verdicts above for its rule |

**Scope tags.** Every requirement carries exactly one tag:

| Tag | Meaning | When it is built |
|---|---|---|
| **[MUST]** | The four V1 templates (D11) or the accuracy charter cannot ship without it. Never cut | In the build stage named in §0.3 |
| **[SHOULD]** | Built in V1 if the week-12 re-baseline (R8) is on track. First to cut. Where a SHOULD has a stated fallback, the fallback ships instead | Stage 4, after the re-baseline |
| **[LATER]** | V1.x, or the later template that needs it. Specified here only so the schema leaves room | Not in V1 |

A requirement in a table carries its tag in its first cell. Every [MUST] and [SHOULD] has a test in §12 before it ships. Nothing tagged [MUST] cuts accuracy: every MUST keeps its identities and golden tests.

**Five kinds of ID, kept apart.**
- Catalogue IDs have two digits: `B-09`, `H-04`.
- Old-engine (PoC) defects always carry the prefix "PoC": PoC C-1, PoC H-7. In the §12.7 and §13.2 tables, whose first column lists only PoC defects, the prefix is implied.
- Hard identities from the accuracy charter are `ID-01` to `ID-19`. Extra engine identities added here are `ID-X01` to `ID-X14`. (Revision 1 called them "identity H-1" to "H-19" and "X-1" to "X-14"; they were renamed because catalogue H-10 and identity H-10 were different things.)
- Founder decisions are FD-01 to FD-25 (from the catalogue and the research page) and FD-26 to FD-37 (new in this module).
- Requirements in this module are numbered `M01-<section>.<n>`, for example `M01-7.4`. Tests in §12 reference them.

**Words used precisely.**
- *Shall* = normative behaviour. *May* = permitted.
- *Model* = one business plan. *Engine* = the TypeScript package `@finioo/engine` that computes it.
- *Manual* = a signed-in person using the UI controls. *Non-manual actor* = the in-app AI, voice, an MCP client or an API token (§9.6).

---

## 0. Summary, V1 scope and build gating

### 0.1 Summary (one page)

1. **One generic engine for any business.** The engine knows nothing about SaaS, shops or hospitals. It knows *component types* (typed activities such as "subscription revenue", "loan", "employee group"), *variables* (named monthly series), *dimensions* (lists such as product or plan) and a *double-entry ledger*. A template is a saved configuration of these pieces. A Blank model starts with none of them and offers every component type.
2. **Manual first; the AI only changes values and switches things on or off (D9, FD-33).** Every number is computed by deterministic code written from the verified formula catalogue. A user changes a model only through typed *operations*. The AI, MCP clients and API tokens use the same operations, but only the ones that set values, switch components and pack choices on or off, add or remove instances of component types the model or its template already has (a hire, a revenue stream), and manage scenarios. They never create dimensions or custom lines, never wire one variable to another, never write formulas, and never edit posting rules or tax rule packs. A person can do all of it by hand (§9.6).
3. **Monthly, dated time.** The engine computes month by month, for 12 to 180 months, on real calendar dates. Fiscal years are a **dated list**, so a 9-month Bangladesh transition year (July 2027 to March 2028) works if the law changes (FD-22). Quarters and years are roll-ups with typed rules: flows sum, stocks take the last month, rates are recomputed.
4. **Statements are derived, never typed.** Each component posts balanced journal lines through 77 fixed posting rules (56 of them [MUST]). The profit and loss statement, balance sheet and cash flow are reports over that ledger. There are exactly **three designed residual lines**, each labelled and never netted into anything else: the opening "balancing figure" (FD-05), the funding gap (FD-04) and the actuals true-up (§3.6).
5. **Cash flow is computed twice.** The indirect method (from balance-sheet movements) and the direct method (by classifying cash journal lines) must agree in every month (ID-13). This catches mapping errors that "the balance sheet balances" cannot.
6. **Hard identities run on every recompute.** Any failure rolls back the whole operation batch and files a defect. Soft warnings (cash below minimum, an UNVERIFIED parameter in use) never block.
7. **Zero is not blank.** `0` means zero; `null` means "not entered". A required input that is `null` is a typed error, never a silent default. This kills the PoC's `||` bug (PoC H-7).
8. **Money is exact where it matters.** Driver arithmetic runs in float64. Each journal line is rounded once, half away from zero, to integer poisha or cents, by a tested decimal routine that matches Excel `ROUND` (FD-01). Credits are the exact negative of debits.
9. **Scenarios are sparse overrides on the base.** A scenario stores only what differs; actuals are shared.
10. **No circular maths in the MUST scope.** Every MUST rule is either loop-free or uses last month's value. The one loop in V1 (average-balance credit-line interest) is a SHOULD, solved by exact algebra (FD-03, FD-23).
11. **Deterministic and isomorphic.** Pure TypeScript, runs in a browser Web Worker for previews and in Node for the authoritative commit. Same inputs and engine version give the same output hash (ID-19).
12. **Proven by tests a non-CA can re-check.** Kernel vectors from Microsoft's documentation, posting-rule tests, three golden models that BBA reviewers rebuild in Excel from this spec (G1 SaaS, G2 Supershop, G3 Services agency), property tests, metamorphic tests and one named test for every old-engine defect.
13. **Twelve new founder decisions** (FD-26 to FD-37) plus twelve existing ones that touch the engine (24 in all). Thirteen are reversible engine defaults that can be accepted now; eleven are product-scope choices. Each one says what users will see, what it costs to build and which build stage it blocks (§14).

### 0.2 V1 scope at a glance

The full rule is in "How to read this". *Stage* is the build stage in §0.3.

| Area | [MUST] (stage) | [SHOULD] (if on track at week 12) | [LATER] |
|---|---|---|---|
| Data model | Model, scenarios as overrides, components, variables, units, series types, IDs and slugs (0–1); up to 5 scenarios | 20 scenarios | Multi-currency balances |
| Dimensions | One dimension per component, from a template or a user-defined list created by hand; inventory, people, assets, deposits and per-item totals behave the same on any one dimension, such as `branch` (EG-19, revision 6) (1) | — | Up to 3 per variable; linked dimensions |
| Value specs | constant, grid, step, growth, one_time, annual_split, seasonal_index, ramp_linear, `percent_of` on **declared slots only**; **dated uplift** on sales amounts and units (EG-20, revision 6) (1) | S-curve, yoy_same_month, fill | Free `ref`; a plan price as a % of another plan's price (EG-12) |
| Time | Monthly, 12–180 months, dated fiscal years with short years, BD preset, roll-ups, day proration, actuals split (0) | 30-day payroll option; run-rate seed | Weekly or daily base |
| SaaS revenue | Subscriptions: plans, billing period, churn, reactivation billed, moves incl. monthly → annual, setup fee with the churn rule, refunds, seats, price changes; free and trial plans; app-store and card channel mix with store fees and payout lag, on a **fixed list of five channels** whose shares are plain values (EG-05); **paying-customer and all-user bases** as separate outputs (EG-02); **commitment term separate from the billing period** (EG-15); **expansion and contraction % on plan streams** (EG-03, MUST from revision 6); withheld channel fees expensed in the billing month (EG-17) (2) | Committed-plus-overage usage; sales pipeline; new-bookings output, ACV and TCV (EG-07); channel fee rate after 12 paid months (EG-14) | balance_yield; plan mix per acquisition channel (EG-11); promotional discount by customer age (EG-13); seats by customer age (EG-16) |
| Other revenue | Unit sales with markup or margin pricing; dated contracts recognised straight-line, by % complete or by milestone; billable hours with a demand cap; linked and direct lines; **tender mix on unit-sales and direct lines** (seven fixed channels with fees and settlement lags, EG-18); amount basis of direct lines (EG-23) (2–3) | Capacity × occupancy; principal vs agent; transactions × basket driver on direct lines (EG-22) | Cost-to-cost % complete; returns on direct lines (EG-28) |
| Acquisition | Paid CPA, paid funnel, organic (on paying customers or all users), free-to-paid with lag, **entered new-customer series as a channel mode** (EG-01) (2) | Sales capacity, referral, saturation cap, pipeline; funnel stage outputs (EG-09); channel attribution through free and trial plans (EG-06) | Logistic saturation |
| Costs and inventory | Per unit, %, per customer (on paying customers or all users, EG-02), payment fees per channel, opex fixed/%/per head/prepaid/step; inventory by units (FIFO) **or by category value (retail method)**; months of cover; shrinkage as % of stock or % of sales; supplier terms; payment fees on tender channels (EG-18) (2–3) | Inflation by year; min/max reorder; weighted average; fixed fee per billing event on payment channels (EG-08); value-mode cover on next month's cost of sales (EG-21); supplier terms by date (EG-25); pre-opening stock purchase (EG-27) | Consignment stock; fixed fee per transaction on tender channels |
| People | Roster and groups, proration, increments, burden, performance bonus, commission (expensed), payroll timing, contractors, BD festival bonus, capacity-driven headcount on paying customers or all users (2–3) | Hiring lead time; capacity drivers on MRR, new MRR and new customers (EG-10) | PF, gratuity, WPPF |
| Assets | Straight line, residual, disposal, write-off, existing assets, capex payables (2) | Reducing balance, % of cost, refundable deposits | Landed cost, replacement, spend schedules |
| Financing | Term loan (annuity, equal principal, interest-only, bullet, grace paid), existing loan, credit line on prior-month balance, equity, owner capital, dividends, SAFE interface, funding gap; debt-service series for M05's DSCR (revision 6) (2–3) | Average-balance credit-line interest (closed form); loan fees by effective interest; grace capitalised; floating rate | Convertible notes, covenant reclassification, balloon |
| Tax | Generic: flat **or banded** rate, loss pool, payment lag, generic sales tax. BD: 27.5%/25% by assessment year, turnover tax, 6-year losses, 15 March payment, manual advance-tax payments; VAT output/input/net per monthly tax period, **monthly settlement 15 days after each tax period (VAT & SD (Amendment) Ordinance 2026, gazetted 14 Oct 2026; revision 4)**, inclusive pricing, non-creditable input as cost, retail VAT regime choice; **VAT turnover tax built from MUST primitives** (4% of turnover as an operating cost, paid monthly by assumption, EG-24); VAT registration guardrail on fiscal-year and rolling 12-month windows (EG-26) (3; bands with Blank in 4) | BD credit pool, Third Schedule tax depreciation, advance tax, VAT carry-forward and refund, the VAT turnover-tax rule-pack form (notified fixed amounts, four-month periods, the ৳2 lakh cap) | Special business income, ITES, AIT, separate unabsorbed-depreciation pool, BD individual and firm slabs; the FA 2026 quarterly settlement for the July–September 2026 window |
| Accounting core | Ledger, chart of accounts, posting rules for the MUSTs, IFRS for SMEs layout, indirect and direct cash flow, opening balances, rounding (1) | — | Full IFRS with the IFRS 18 layout |
| Formulas and AI | Engine-owned formulas with readable rendering; custom input, memo and posting lines (manual); the D9/FD-33 actor limits (1, 4) | Pattern picker for custom formulas (manual only) | Free-text formula editor and parser |
| Operations | Inputs, components, scenarios, dry run, atomic batches, idempotency, log with inverses (undo); required-input checks only on enabled components and items (EG-04) (1) | Scenario adoption with conflict fingerprints; full `explain()` with journal lines; `depends_on` | Hash-chained log |
| Determinism and tests | Pure function; Node hash; kernel, posting, G1/G2/G3 golden models; property tests; metamorphic M1, M3, M10; Python differential and mutation testing before beta (0–5) | Browser-preview hash nightly; stateful fuzzing; other metamorphic tests; G1-BD and the variants | Three-browser merge gate; own fdlibm port |

### 0.3 Build stages and what blocks them (per-stage gating)

Revision 1 said "nothing is built until §14 is answered". That is replaced by **per-stage gating**: a stage starts when the decisions that block it are answered. Every other decision can wait until the stage that needs it. Dates are D4's milestones.

| Stage | What is built | Milestone | Exit gate (§12.8) | Blocked by |
|---|---|---|---|---|
| **0 Kernel** | Rounding, value types, calendar and fiscal years, day proration, timing weights, Excel financial functions | Alpha-0, Fri 27 Nov 2026 | S0 | FD-01, FD-14, FD-22, FD-28, FD-29 |
| **1 Ledger skeleton** | Chart of accounts, posting framework, opening balances, SME statements, identities (both cash-flow methods), operation bus with the actor-capability table; **ledger fixture L1 exact** (§12.8: the G1 opening balance sheet plus a hand-checked list of posting-rule events, one per Stage 1 rule; revision 4, because G1 January needs Stage 2 components) | Alpha-0, Fri 27 Nov 2026 | S1 (partial) | FD-05, FD-27, FD-30, FD-33, FD-37 |
| **2 SaaS MUST scope** | Subscriptions (incl. commitment terms EG-15, expansion and contraction % EG-03, billing-month store fees EG-17), acquisition, costs, people, assets, SAFE interface, funding gap; **G1 January exact, then G1 for 12 months** | Alpha-1, Fri 11 Dec 2026 | S1, S2 (G1) | FD-04, FD-08, FD-34 |
| **3 Supershop and Services MUST scope** | Inventory (units and value), tender channels on goods streams (EG-18), dimension-generic lines (EG-19), dated uplift (EG-20), direct-line amount basis (EG-23), BD tax and VAT MUST parts incl. the VAT turnover-tax fallback (EG-24) and the registration windows (EG-26), festival bonus, contracts by % complete, billable hours with demand cap, contractors, term loan, credit line, debt-service series; **G2 and G3** | Alpha-2, Fri 22 Jan 2027 (≈ week 12) | S2 (G2, G3) | FD-02, FD-03 (option a), FD-18, FD-31, FD-35 |
| **4 Blank and SHOULD items** | Custom variables and the pattern picker; banded tax; every [SHOULD] row the week-12 re-baseline keeps | From week 12 to beta | S2 (variants) | FD-03 (option b), FD-15, FD-23, FD-26, FD-36 |
| **5 Accuracy charter** | Python differential implementation, StrykerJS mutation testing, G1-BD | Before beta wave 1, Mon 22 Mar 2027 | S3 | — |
| AI layer (M06, M13) | Chat, voice and MCP on the same operations | After the manual path (D9) | M06/M13 gates | FD-33, FD-37 |

FD-11 is decided in M05 and FD-32 is [LATER]; neither blocks an M01 stage.

**Dates and scope under D13 (revision 4).** D13 makes Finioo a side project, so the milestone dates above are no longer commitments. The multi-AI review proposed a smaller, slice-by-slice plan (server-only compute, snapshot undo, the Python differential moved to LATER). Those changes would reverse earlier recorded choices, so they are **not applied here**. They wait as founder decisions in `reviews/M01-TRIAGE.md` ("Proposed decision changes"), to be settled at the D13 re-cut.

---

## 1. Purpose, scope and non-goals

### 1.1 Purpose

The engine turns a model document (settings, component instances, inputs, overrides, actuals) into:
- monthly series for every variable;
- a balanced double-entry ledger;
- the three financial statements;
- the identity-check results;
- an `explain()` trace for every number.

It does this deterministically, for the base case and every scenario, fast enough to recompute on every change.

### 1.2 In scope (this module)

| Area | Sections |
|---|---|
| Data model: workspace, model, scenario, component, variable, value series, inputs, overrides, dimensions, units, IDs | §2 |
| Time model: monthly base, horizon, dated fiscal calendar, roll-ups, actuals vs forecast split | §3 |
| Component library (generic primitives that templates configure) with inputs, outputs and posting rules | §4 |
| Formula language: the engine's internal formula notation, the safe function library, and the custom-formula decision | §5 |
| Accounting core: posting rules, chart of accounts, statements, framework, opening balances, funding gap, identities | §6 |
| Calculation semantics: evaluation order, precedence, overrides, blanks, zero vs null, circularity, rounding, units, FX, determinism | §7 |
| Scenario storage and adoption (sensitivity and goal seek are M08) | §8 |
| The command/operation interface, actor limits, operation log, attribution and undo hooks (full history UX is M12) | §9 |
| Performance targets and size limits | §10 |
| Acceptance criteria and tests | §12 |
| Traceability | §13 |
| Founder decisions | §14 |
| Open items, Phase-3b sources, proposed decision-log updates | §15–§17 |
| Material parked for later templates, and material handed to other modules | §18–§19 |
| Revision log | §20 |

### 1.3 Belongs to other modules

The module list comes from `REVIEW-what-we-decided.html`, adjusted for D11. Hospital is no longer a V1 template, so modules 3 and 4 now carry the Supershop/retail and Services/agency templates (open item O-01 in §15).

| Topic | Module | What this module gives it |
|---|---|---|
| SaaS template content (component set, defaults, interview plan) | M02 | Component types, posting, golden model G1 mechanics |
| Supershop/retail template content | M03 | Inventory (units and value), retail VAT and payroll primitives; golden model G2 mechanics |
| Services/agency template content | M04 | Billable-hours, contract, contractor and people primitives; golden model G3 mechanics |
| Blank model | **this module** | Blank has no content of its own: it is an empty model with the full component palette (§4.12) and the custom-variable escape hatch (§4.11) |
| Metric registry (MRR, ARR, CAC, LTV, burn, runway, DSCR, ratios) and statement page layouts | M05 | The series each metric needs (cash, CFO, CFI, MRR bridge, customers, unconstrained cash) and the statement line structure |
| Interview, chat, voice, research-and-propose; the Bangla number parser | M06 | The operation interface, the actor limits and provenance fields; the parser spec moved to §19 |
| Recommendations and VC / credit-officer review | M07 | `simulate` (dry-run) and `explain` |
| Sensitivity, tornado, two-way tables, goal seek, scenario comparison UI | M08 | Scenario storage (§8), dependency query, fast recompute |
| Cap-table maths, SAFE and note conversion, round modelling, DSCR, IRR packs | M09 | The financing component interface and posting rules (§4.7) |
| Actuals import, mapping, plan vs actual | M10 | The actuals/forecast split, LastClose and the opening seam (§3.6) |
| Outputs, packs, Excel export, sharing; the number display contract | M11 | Identity results; the display contract moved to §19 ("the engine never formats") |
| History, undo, redo, revert, named versions, trash | M12 | The operation log, inverse operations and determinism hash (§9.7, §7.9) |
| MCP and REST transport, auth, tool list | M13 | The operation schema and the actor limits (§9.6) |
| Accounts, settings, billing | M14 | Nothing |

### 1.4 Non-goals (V1)

| Non-goal | Why, with source |
|---|---|
| A bookkeeping system or system of record | PU §4.6.3 B-35 "NEVER". Finioo plans; it does not keep the books |
| AI-written formulas, AI-created structure (dimensions, custom lines, references between variables), AI-edited posting rules or rule packs | D9; FD-33 |
| Weekly or daily base periods; a 13-week cash view | A-01, A-39 Later; FD-29 |
| Consolidation of several entities | G-25 Later |
| IFRS 16 leases, deferred tax, IAS 38 capitalised development, share-based payment expense | D-18, E-18, C-16, I-40 Later. Packs carry "not modelled" labels (§6.5) |
| Remeasuring foreign-currency balances at closing rates (IAS 21.23) | D-36 Later. V1 holds every balance in the functional currency (§7.8) |
| Monte Carlo simulation | L-13 Later |
| Hospital, project-finance and finance-business drivers (domains J and K; balance-driven income) | D2 revised and D11: template-level work after V1. Their specifications are parked in §18; no V1 code, test or default depends on them |
| Cap-table share maths | M09. This module only posts the cash and equity effects |
| Full IFRS (IFRS 18 layout) | FD-27 option (a): IFRS for SMEs only in V1 |

---

## 2. Core concepts and data model

### 2.1 Plain-English glossary

**Engine terms**

| Term | Meaning | Analogy |
|---|---|---|
| **Workspace** | A tenant: an owner, members and many models | A company's folder |
| **Model** | One business plan with its own settings (currency, calendar, framework, tax pack, horizon) | One Excel workbook |
| **Scenario** | The base case ("Main") or a named variant that stores only its differences from Main | "What if we hire two more engineers?" |
| **Component** | A typed business activity that owns its inputs, computes its series and posts its journal lines. Examples: a subscription revenue stream, an employee group, a term loan | A Brixx component; a LivePlan forecast item |
| **Component type** | The code that defines a component: its knobs, outputs, **declared link slots** and posting rules. Types are written by Finioo from the catalogue and versioned with the engine | A class |
| **Component instance** | One configured use of a type in a model: "Pro plan subscriptions", "Term loan from City Bank" | An object |
| **Declared slot** | A named place where a component type may read another variable, with the list of variables allowed there (for example `opex.percent.base ∈ {total revenue, one stream, a group}`). The only way one variable can refer to another outside a custom formula (§2.6) | A dropdown of allowed cells |
| **Variable** | A named monthly series. It is either an **input** (entered) or a **computed output** of a component | A row in a spreadsheet |
| **Dimension** | A list that breaks variables down: plan, product, role, department, region, branch | Columns of a pivot |
| **Dimension item** | One member of a dimension: "Pro", "Grocery", "Engineer" | A pivot value |
| **Value spec** | How an input is described: constant from a date, a month-by-month grid, growth, a % of a declared slot, a ramp, a seasonal split, a one-time amount | "Fill right", "grow 3% a month" |
| **Value series** | The resolved monthly numbers of a variable for one scenario and one dimension item. Always derived; never stored as truth | The filled row |
| **Override** | A scenario's replacement for a base input (one cell, one item or the whole variable) | A pink cell in Causal |
| **Actual** | A real historical value for a month up to the scenario's LastClose | A booked number |
| **Account** | A ledger bucket in the chart of accounts (cash, trade receivables, revenue – subscriptions) | A general-ledger account |
| **Journal entry** | A balanced set of journal lines produced by one posting rule for one event | A bookkeeping entry |
| **Rule pack** | A dated, versioned set of tax and statutory parameters with sources and verification status | A tax table |
| **Template** | A saved model configuration: component instances, dimension items, default inputs with provenance, optional switched-off presets, interview plan | A starter workbook |
| **Operation** | A typed request to change a model. The only way anything changes | A command |
| **Engine version** | The semantic version of the engine code. Pins the meaning of every calculation | A compiler version |

**Finance glossary** (review m-4)

| Term | Meaning |
|---|---|
| **AY, IY** | Bangladesh *assessment year* and *income year*. Tax on the income of July 2026–June 2027 (IY 2026-27) is assessed in AY 2027-28 |
| **Billings** | Amounts invoiced in a period. Not the same as revenue, which follows delivery of the service |
| **Contract asset** | Revenue earned before the customer can be billed, where billing waits for something other than time (a milestone). If only time is needed, it is an *unbilled receivable* instead |
| **Contract liability (deferred revenue)** | Money billed or received for a service not yet delivered. It becomes revenue month by month as the service is delivered |
| **Corkscrew** | A roll-forward: opening balance + additions − reductions = closing balance, with each month's closing equal to the next month's opening |
| **ECL, incurred loss** | Two ways to estimate bad debts. *Expected credit loss* (IFRS 9) books the expected loss when the invoice is raised. *Incurred loss* (IFRS for SMEs Section 11, kept in the 3rd edition) books it when there is evidence the customer will not pay, such as a missed due date. Finioo's default books the forecast loss at invoicing, labelled as a planning approximation; an incurred-loss timing option is [SHOULD] (§4.6, M01-4.7) |
| **EIR** | *Effective interest rate*: the single rate that spreads a loan's fees and interest evenly over its life |
| **Functional currency** | The currency the model's books are kept in. Everything is posted in it |
| **Convenience translation** | Showing every number in another currency at one rate, as extra information only |
| **IFRS, IFRS for SMEs** | The international accounting standards, and the simpler version for companies that are not public-interest entities. V1 uses IFRS for SMEs |
| **Net book value (NBV)** | An asset's cost less its accumulated depreciation |
| **OCI** | *Other comprehensive income*: gains and losses that bypass profit (for example currency translation). Not used in V1 |
| **PIE** | *Public-interest entity*: a company Bangladesh law requires to use full IFRS |
| **Principal vs agent** | Whether a business sells a service as its own (revenue is the full price) or arranges it for someone else (revenue is only its commission) |
| **Retail method** | Valuing a shop's stock from sales value and the gross margin rather than item by item (§4.2.1) |
| **Special business income, unabsorbed depreciation** | Two Bangladesh tax pools: disallowed expenses taxed even in a loss year, and tax depreciation that could not be used yet. Both are [LATER] |
| **Turnover tax (income tax)** | Bangladesh's minimum tax on company income, a % of gross receipts (net of VAT and SD) once receipts reach a threshold; the company pays the higher of this and the normal tax. Rates, threshold and exemptions are dated: see §4.8.3 |
| **VAT turnover tax** | A different thing: a small-business VAT regime that replaces VAT, at 4% of turnover until sector-specific fixed amounts are notified (§4.8.4) |
| **WDV** | *Written-down value*: the tax version of net book value, used for tax depreciation |
| **CFADS, DSCR** | Cash available for debt service, and that cash ÷ the loan payments due. Metrics owned by M09 and M05 |

### 2.2 Entity diagram

```mermaid
erDiagram
    WORKSPACE ||--o{ MODEL : owns
    MODEL ||--|| MODEL_SETTINGS : has
    MODEL ||--|| FISCAL_CALENDAR : uses
    MODEL ||--o{ DIMENSION : defines
    DIMENSION ||--o{ DIMENSION_ITEM : lists
    MODEL ||--o{ SCENARIO : contains
    MODEL ||--o{ COMPONENT_INSTANCE : contains
    COMPONENT_TYPE ||--o{ COMPONENT_INSTANCE : "is instantiated as"
    COMPONENT_TYPE ||--o{ DECLARED_SLOT : "declares"
    COMPONENT_INSTANCE ||--o{ VARIABLE : "owns inputs and outputs"
    COMPONENT_INSTANCE }o--o| DIMENSION : "broken down by (0-1 in V1)"
    MODEL ||--o{ CUSTOM_VARIABLE : "Blank escape hatch"
    VARIABLE ||--o{ VALUE_SPEC : "input described by (per item)"
    SCENARIO ||--o{ OVERRIDE : "stores only differences"
    OVERRIDE }o--|| VARIABLE : targets
    SCENARIO ||--o{ SCENARIO_COMPONENT : "scenario-only instances and toggles"
    MODEL ||--o{ ACTUAL : "shared by all scenarios"
    MODEL ||--|| OPENING_BALANCES : "day-zero position"
    MODEL }o--|| RULE_PACK_VERSION : "tax pack"
    MODEL }o--|| CHART_OF_ACCOUNTS : "posts to"
    SCENARIO ||--o{ VALUE_SERIES : "derived"
    SCENARIO ||--o{ JOURNAL_LINE : "derived ledger"
    JOURNAL_LINE }o--|| ACCOUNT : "posts to"
    CHART_OF_ACCOUNTS ||--o{ ACCOUNT : lists
    MODEL ||--o{ OPERATION_BATCH : "changed only by"
    OPERATION_BATCH ||--o{ OPERATION : contains
```

Derived entities (`VALUE_SERIES`, `JOURNAL_LINE`, statements, identity results) are recomputed from the model document and cached by `(model, scenario, version, engine_version)`. They are never edited and never the source of truth.

### 2.3 IDs and naming

| Requirement | Rule |
|---|---|
| M01-2.1 **[MUST]** | Every stored object has an opaque, immutable ID: a type prefix plus a ULID. Prefixes: `ws_` workspace, `mdl_` model, `scn_` scenario, `cmp_` component instance, `var_` variable, `dim_` dimension, `itm_` dimension item, `ovr_` override, `acc_` account, `ob_` operation batch, `op_` operation, `je_` journal entry. IDs are never reused, even after deletion |
| M01-2.2 **[MUST]** | Every variable, component instance, dimension and item also has a **slug**: lowercase ASCII words joined by `_`, segments joined by `.`, for example `revenue.subscriptions.price_monthly`. Slugs are unique within a model. They are what humans, the AI and `explain()` read |
| M01-2.3 **[MUST]** | References are stored **by ID, never by slug**. Renaming changes the slug and label; nothing that refers to the object changes `[cfo §6.1: "renaming a Variable updates every formula that uses it"]` |
| M01-2.4 **[MUST]** | Every user-facing object has `label.en` and an optional `label.bn` (Bangla). Labels may repeat; slugs may not |
| M01-2.5 **[MUST]** | Unknown slugs in an operation are rejected with the nearest three matches by edit distance, so an AI caller can correct itself `[PU §6.2.4]` |
| M01-2.6 **[MUST]** | Reserved slug roots that templates and users may not take: `ledger`, `statement`, `identity`, `period`, `scenario`, `actual`, `fx` |

### 2.4 Units and typed values

Every variable carries a **unit**, a **value type** and a **series type**. The engine refuses arithmetic that mixes units (§7.7).

**Value types**

| Value type | Stored as | Example | Notes |
|---|---|---|---|
| `money` **[MUST]** | float64 + ISO 4217 currency code | 99.00 USD | In the ledger, integer minor units (§7.6) `[A-32 · CONF · IAS 21.8–9, 17]` |
| `count` **[MUST]** | float64 | 40.0 customers | Fractional allowed for customers and units (FD-14); whole numbers forced where a component says so (people from ratios) |
| `percent` **[MUST]** | float64 fraction | 0.03 for 3% | Displayed as 3.0%. Entered as `3%` or `0.03` |
| `rate_per_period` **[MUST]** | float64 fraction + period (month or year) | 12% per year | Converting between monthly and yearly is explicit and compound for churn `[B-12 · CONF · Skok SaaS Metrics 2.0]` |
| `ratio` / `multiple` **[MUST]** | float64 | 1.24× | Never summed across items or months (§3.5) |
| `duration` **[MUST]** | integer months or days | 36 months | |
| `date` **[MUST]** | ISO date | 2027-07-01 | |
| `boolean` **[MUST]** | true/false | `enabled` | |
| `enum` **[MUST]** | string from a declared list | `billing_period: 12` | |
| `slot_ref` **[MUST]** | ID of a variable allowed by a declared slot | `base: total_revenue` | Wiring, not a value: who may set it is in §9.6 |
| `text` **[MUST]** | string | a note | Labels only; never used in arithmetic |

Every numeric value is either a number (including 0) or `null` ("not entered"). The rules for `null` are in §7.3 `[A-11 · CONF · Excel AVERAGE remarks]`.

**[MUST]** **Units** are composed from base units: a currency, `customer`, `unit`, `hour`, `person`, `FTE`, `day`, `month`, `year`, plus `per` (for example `USD/customer/month`). Frequencies are part of the unit, so "৳3,00,000 per quarter" is a different unit from "per month" and is converted only by the amount-by-frequency rule `[A-19 · CONF · IAS 1.27–28]`.

### 2.5 Series types (period behaviour)

Every numeric variable declares how it behaves over time. Roll-up rules are in §3.5.

| Series type | Meaning | Examples |
|---|---|---|
| `flow` **[MUST]** | An amount *for* a period; months add up | Revenue, salaries, new customers, cash collected |
| `stock` **[MUST]** | A balance *as at* the end of a period | Cash, customers at month end, inventory, loan balance |
| `rate` **[MUST]** | A ratio of two other series; recomputed, never added | Gross margin %, churn %, occupancy % |
| `average` **[MUST]** | A day-weighted mean over the period | Average headcount, average exchange rate |
| `attribute` **[MUST]** | A non-additive setting per period | Price, salary rate, interest rate |

`[A-14 · CONF · IAS 1.10, 1.51(c)]`. A numeric variable with no declared series type is a schema error; it can never silently roll up as 0 (PoC L-5).

### 2.6 Value specs (how an input is entered)

The six entry patterns founders already know from LivePlan, plus the fill, ramp and seasonality forms. Each is a JSON object; the UI and the AI fill the same structure.

| Kind | Meaning | Source |
|---|---|---|
| `constant` **[MUST]** | One value from a start month (optionally to an end month) | `[A-20 · NA-E · LP §5]` |
| `grid` **[MUST]** | Month-by-month values; missing months are `null` | `[A-20 · NA-E]` |
| `percent_of` **[MUST]** | `p × slot(t − lag)`: a % of a variable chosen from the **declared slot** of this knob (for example total revenue, one stream, a group, another cost). `lag` is a declared field, 0 by default, so "15% of last month's revenue" is `p = 15%, slot = total revenue, lag = 1`. A reference to anything outside the declared slot is a `custom.formula` (§4.11), manual only. Setting `p` is a value; choosing the slot target or the lag is **wiring** (§9.6) | `[A-20 · NA-E]`, `[B-06 · NA-E]`, `[C-02 · NA-E]`, `[C-06 · NA-E]`; slot rule NA-E (review M-7) |
| `one_time` **[MUST]** | A single dated amount | `[A-20 · NA-E]` |
| `percent_of_net_profit` **[MUST]** | Dividends only | `[A-20 · NA-E]`, `[D-40 · CONF · IAS 10.12–13]` |
| `growth` **[MUST]** | `X(t) = X(t−1) × (1 + g)`, g stated per month or per year with its compounding period | `[B-35 · NA-E]`, `[A-21 · NA-E]` |
| `ramp_linear` **[MUST]** | From a to b between months s and e, linear **by month index**: `x(m) = a + (b − a) × (m − s) / (e − s)`; a before s, b after e. **e = s** is a step: a before s, b from s on (no division). **e < s** is rejected with `E_RANGE` (revision 4) | `[B-40 · NA-E]` |
| `annual_split` **[MUST]** | An annual total split by weights that sum to 1 (default flat 1/12) | `[B-32 · NA-U]`, `[B-39 · NA-U]` |
| `seasonal_index` **[MUST]** | Base × index for the calendar month; the 12 indices average exactly 1 | `[B-33 · NA-U]` |
| `step` **[MUST]** | A value that changes on listed dates | `[A-20 · NA-E]` |
| `uplift` modifier **[MUST]** (revision 6, EG-20) | Not a kind of its own: an optional list of dated (month, %) pairs laid over the resolved value spec of a flow input, for festivals that move each year (M01-2.13) | `[NEW B-52 · NA-E · arithmetic]`; festival dates as inputs (O-23) |
| `yoy_same_month` **[SHOULD]** | Same month last year × (1 + g), from the first month of the second fiscal year; or "smooth" monthly `(1 + g)^(1/12) − 1` | `[B-36 · NA-U · FMC convention]` |
| `fill_linear` / `fill_compound` **[SHOULD]** | `x_k = A + k·S` or `x_k = A·(1 + p)^k`, period length stated | `[A-21 · NA-E · Brixx]` |
| `ramp_s_curve` **[SHOULD]** | S-curve anchored to hit a and b exactly | `[B-40 · NA-E]` (steepness convention UNVERIFIED, §15 O-14) |
| `ref` **[LATER]** | Equal to another variable (same unit). In V1 a declared-slot reference is `percent_of` at 100%, and anything else is a manual `custom.formula` | Engine (review M-7) |

A template may restrict which kinds a knob accepts (for example a churn rate accepts `constant`, `grid` and `step`, not `percent_of`). A knob with no declared slot cannot take `percent_of`.

**M01-2.13 [MUST] Dated uplift (revision 6, EG-20, M03 EG-R03).** A calendar `seasonal_index` repeats the same months every year, so it cannot follow Eid, which moves about 11 days earlier each Gregorian year (M03 FD-R07, finding F-3).
- *Where.* The `amount` of `revenue.direct` (§4.1.7) and the `units` of `revenue.unit_sales` (§4.1.1), per dimension item. No other knob takes it in V1.
- *Shape.* An optional input `<knob>.uplift`: a list of pairs `(month m, u)` per item, `u` a percent. Each month appears at most once per item (`E_SCHEMA` otherwise); `u ≥ −100%` (`E_RANGE` below). Months outside the horizon are kept and ignored (M01-3.7).
- *Rule.* `X'(t) = X(t) × (1 + u(t))`, where `X(t)` is the value the value spec resolves to (after growth, ramps and any `seasonal_index`) and `u(t) = 0` for months not listed. The uplift is applied **after** the value spec and never feeds it back: a `growth` spec compounds on `X(t − 1)`, not on `X'(t − 1)`, so a festival month does not lift every later month.
- *Precedence (§7.2).* The uplift list is an input of its own: a scenario override replaces the whole list (ranks 2–4); a cell override or an actual for (v, i, t) replaces the final `X'(t)` (ranks 1–5).
- *Who sets it.* The months and percentages are **values**: any actor, including the AI, may set them (§9.6 MAY 1). The engine computes no festival dates (O-23); a proposed Eid calendar is M06's research with a citation.
- *What it is not.* No benchmark uplift ships (M03 P3B-R05: UNVERIFIED). Pre-festival stock is a separate input (M03 SH-I03, or EG-21's next-month cover).

Source: arithmetic `[NA-E]`; the seasonal-index row stays `[B-33 · NA-U]`. Fallback while not built: a `grid` value spec. Proven by AC-73.

### 2.7 Dimensions

| Requirement | Rule |
|---|---|
| M01-2.7 **[MUST]** | Component types declare the dimension they need (a subscription stream needs `plan`; an inventory needs `product` or `category`). Templates create the items |
| M01-2.8 **[MUST]** | **One dimension per component instance in V1** (FD-30 option a-plus): an instance is broken down by at most one dimension, which may come from the template or be a **user-defined list** (for example `branch` or `region`). Built-in share vectors that are not dimensions (plan mix inside a stream, channel mix, payer mix, timing weights) do not count towards this limit. Creating, deleting and adding items to a dimension is **manual only** (FD-33, §9.6). Limits: 10 dimensions per model, 200 items per dimension (§10) |
| M01-2.8a **[LATER]** | Up to 3 dimensions per variable (PU A-9 had generic dimensions as V1.x) |
| M01-2.9 **[MUST]** | **Implicit matching.** A reference to another variable reads the same period and the same dimension item as the cell being computed; dimensions the other variable lacks are ignored; filters narrow it `[A-08 · NA-E · cfo §6.1, Cau §6.4]` |
| M01-2.9a **[MUST]** | **Dimension-generic lines (revision 6, EG-19, M03 EG-R02; clarification).** Nothing in a component type assumes *which* dimension an instance has, so a template may put `branch` on every branch-level line (M03 FD-R02). (1) **Inventory:** units mode and value mode run per item of the instance's one dimension, whatever it is (product, category, branch), or as one series with no dimension; one posting line per item (M01-7.24b). A template that needs categories *and* branches uses one instance per category with `dim = branch` (FD-30); the lines are the same as one instance with `dim = category` when only one branch is on. (2) **People:** group-role headcount, FTE and pay take per-item values (a role's headcount per branch); a roster row belongs to exactly one item. (3) **Assets and deposits:** `asset.ppe`, `asset.existing` and `asset.deposit` take per-item cost, dates, life, residual and terms, one asset line per item. (4) **Slots that read a total.** A slot target that is a single variable follows M01-2.9. A slot target that is an **aggregate** (total net revenue, a group of streams) carries a dimension D only through the enabled member instances that have D: a reading instance with dimension D reads, for its item i, `Σ over enabled members with dimension D of member(t, i)`; members without D are left out of every per-item read and named by a soft guardrail (§6.10). A reading instance with no dimension, or with a different one, reads the company total. Which aggregate a slot reads stays wiring (§9.6); this rule only says how an item reads it, so no actor chooses anything new. (5) **Activity of an item** starts and ends where its per-item value specs and dates do; an item switched off contributes exactly 0 everywhere (M01-7.15a) `[A-08 · NA-E]`; `[A-16 · NA-E]` (a total is the sum of its children); one line per item `[NA-E · M01-7.24b]` |
| M01-2.10 **[LATER]** | **Linked dimensions** (one level, for example product → product group) resolve through the mapping without a lookup formula `[A-09 · NA-E]` |
| M01-2.11 **[MUST]** | **Totals.** A parent total is the sum of its direct children; a source total is never added to its own children `[A-16 · NA-E]`. Ratios at a parent are recomputed from summed parts, never summed or averaged `[A-15 · NA-E · Cau §6.3 worked example]` |
| M01-2.12 **[MUST]** | Shares that split a whole across items (plan mix, payer mix, channel mix) must sum to exactly 1; anything else is a typed validation error, never a silent rescale `[B-13 · NA-E]` (fixes PoC M-12, PoC H-6) |

### 2.8 Schema sketches

The canonical store is JSON. These sketches show shape, not every field.

**Model**

```jsonc
{
  "id": "mdl_01JB...",
  "workspace_id": "ws_01JA...",
  "name": "Acme SaaS plan",
  "template": { "id": "tpl_saas", "version": "1.0.0" },     // or { "id": "blank" }
  "engine_version": "1.0.0",
  "settings": {
    "start_month": "2027-01",                 // the model always starts on the 1st
    "horizon_months": 60,                     // 12..180 (FD-28)
    "functional_currency": "USD",
    "fiscal_calendar": { "preset": "calendar_jan_dec", "years": [ /* §3.3 */ ] },
    "framework": "ifrs_for_smes",             // the only value in V1 (FD-27 a); "full_ifrs" is LATER
    "policies": {
      "interest_paid_cf": "operating",        // SME policy choice (SME 7.14–7.16)
      "interest_received_cf": "operating",
      "dividends_paid_cf": "financing",
      "loan_fees": "expense_at_drawdown"      // labelled simplification in the MUST scope; "effective_interest" when the SHOULD is built
    },
    "tax_pack": { "id": "generic", "version": "2026.10.0" },   // | "bd_estimate"
    "minimum_cash": 0,
    "default_cash_timing": { "costs": "paid_in_month_incurred", "sales": "collected_in_month" }   // M01-4.11a
  },
  "dimensions": [ { "id": "dim_plan", "slug": "plan", "items": [ { "id": "itm_pro", "slug": "pro", "label": { "en": "Pro" } } ] } ],
  "components": [ /* component instances */ ],
  "custom_variables": [ /* Blank escape hatch, §4.11 */ ],
  "opening_balances": { /* §6.7 */ },
  "scenarios": [ { "id": "scn_main", "slug": "main", "is_base": true, "last_close": null } ],
  "actuals": { /* M10 */ },
  "version": 41
}
```

Display settings (grouping, compact style, digits) moved to M11 with the display contract (§19).

**Component instance**

```jsonc
{
  "id": "cmp_01JC...",
  "type": "revenue.subscription",          // a component type from §4
  "type_version": 1,
  "slug": "revenue.subscriptions",
  "label": { "en": "Subscriptions" },
  "enabled": true,                          // toggle (L-08)
  "start": "2027-01-01", "end": null,
  "dim": "dim_plan",                        // at most one dimension in V1 (M01-2.8)
  "inputs": {
    "price_monthly":        { "per_item": { "itm_pro": { "kind": "constant", "value": 99, "unit": "USD/customer/month" } } },
    "billing_period_months":{ "per_item": { "itm_pro_annual": { "kind": "constant", "value": 12 } } },
    "churn_rate":           { "default": { "kind": "constant", "value": 0.03, "unit": "1/month" } }
  },
  "links": { "new_customers_from": ["cmp_acq_paid", "cmp_acq_organic"] },   // declared link slot; wiring (§9.6)
  "cash_timing": { "profile": "on_invoice" },
  "tax": { "vat_status": "out_of_scope" },
  "classification": { "recurring": true },
  "provenance": { "price_monthly": { "source": "user", "set_by_op": "op_01JD..." } }
}
```

**Override (in a scenario)**

```jsonc
{
  "id": "ovr_01JE...",
  "scenario_id": "scn_hire_two",
  "target": { "component": "cmp_01JC...", "input": "price_monthly", "item": "itm_pro", "from": "2027-07", "to": null },
  "value": { "kind": "constant", "value": 119 },
  "base_fingerprint": "sha256:...",          // base value at the time the override was set (for adoption conflicts, §8.4)
  "set_by_op": "op_01JF..."
}
```

**Journal line (derived, columnar in memory)**

```jsonc
{
  "scenario": "scn_main", "period": 18, "entry": "je_...",
  "rule": "bill_subscription", "component": "cmp_01JC...", "item": "itm_pro",
  "account": "2200",                          // contract liabilities
  "amount_minor": -1188000,                   // signed integer minor units; Σ per entry = 0
  "function": null, "nature": null,           // tags for expense presentation (§6.4)
  "cf_tag": null                              // set only on lines that touch a cash account (§6.6)
}
```

**Rule-pack parameter** (from `[E-01 · NA-E]` and rev3 §6.1)

```jsonc
{
  "id": "bd.cit.non_listed_company.rate",
  "value": 0.275,
  "keyed_by": { "assessment_year": "2026-27..2030-31" },          // BD rates are keyed by AY (E-08 corrected)
  "condition_variant": { "value": 0.25, "condition": "bank-transfer attestation (wording UNVERIFIED)", "choice_kind": "attestation" },
  "primary_source": { "title": "Finance Act 2026 (Act 96 of 2026)", "status": "not machine-readable" },
  "secondary_source": { "title": "PwC Tax Summaries Bangladesh", "reviewed": "2026-07-31" },
  "verified_as_of": "2026-10-21", "status": "SECONDARY-VERIFIED",
  "ca_reviewed": null, "review_due": "2027-06-30",
  "user_overridable": "attestation_only"
}
```

---

## 3. The time model

### 3.1 Monthly base granularity

| Requirement | Rule | Source |
|---|---|---|
| M01-3.1 **[MUST]** | The engine computes every variable **monthly** for the whole horizon. Periods are `t = 0 … N−1`, each a real calendar month with a start date, an end date and `D(t)` = days in the month | `[A-01 · CONF · FAST 02c §1.01; Excel EOMONTH]` |
| M01-3.2 **[MUST]** | The model starts on the 1st of a month. Events inside a month (a hire on the 15th, an asset available on the 20th) are prorated by days (§3.4) | `[A-04 · CONF · FAST "partial period factor"]` |
| M01-3.3 **[MUST]** | Reports may show months for the first `N_m` months and fiscal years afterwards (default `N_m` = 36). Only the display switches; the engine never computes annually, so a year always equals the sum of its months | `[A-03 · CONF · FAST §1.01]`; fixes PoC M-8 |
| M01-3.4 **[MUST]** | No weekly or daily base period in V1 (FD-29). The time axis code must not assume a fixed month length or 12 months per year, so a weekly secondary timeline can be added later | `[A-39 · NA-E · Later]` |

### 3.2 Horizon

| Requirement | Rule |
|---|---|
| M01-3.5 **[MUST]** | Horizon `N` is between **12 and 180 months** (15 years). Default for every V1 template: 60 months (FD-28) `[A-01 · CONF]` (the 180 cap is a product limit, not a sourced rule) |
| M01-3.6 **[MUST]** | All scenarios of a model share one start month and one horizon `[L-01 · NA-E]` (fixes PoC M-8). Changing the horizon is a model-setting operation that applies to every scenario |
| M01-3.7 **[MUST]** | Shortening the horizon never deletes inputs. Inputs dated beyond the new end are kept, flagged "outside horizon" and ignored by the computation |
| M01-3.8 **[MUST]** | Extending the horizon extends every open-ended component (end = `null`) automatically. Components with an explicit end date keep it. This avoids Brixx's "extend each component by hand" trap `[brixx §5.2]` |
| M01-3.9 **[MUST]** | Schedules that run past the horizon (a 20-year loan in a 5-year model) keep their real balances at the horizon end; nothing is truncated or forced to zero |

### 3.3 The dated fiscal calendar (FD-22)

**Why dated.** Bangladesh law today uses a July–June income year `[ITA 2023 s.2(15)]`. On 17 Aug 2026 the cabinet decided to move to April–March from FY2028-29, with a 9-month FY2027-28 (July 2027 to March 2028). It is not yet enacted, and banks, insurers and finance companies already use January–December `[A-02 · CONFLICT · ITA s.2(15) vs Financial Express / Prothom Alo 17 Aug 2026]`. A fixed "fiscal start month" cannot represent a short year. So the calendar is a list of dated fiscal years.

| Requirement | Rule |
|---|---|
| M01-3.10 **[MUST]** | A fiscal calendar is an ordered, contiguous list of fiscal years. Each has `start` (1st of a month), `end` (last day of a month), `months` (1 to 15) and `label`. Together they cover at least the whole horizon. Gaps or overlaps are a schema error |
| M01-3.11 **[MUST]** | The first fiscal year may start before the model start (a model starting in October inside a July–June year shows a partial first year). Reports label it "FY2026-27 (from Oct 2026)" |
| M01-3.12 **[MUST]** | **Presets** generate the list; the user may then edit it: (a) `calendar_jan_dec`; (b) `custom_start_month` (any month); (c) `bd_statutory`: July–June until the law changes, with a visible banner "Bangladesh may move to April–March from FY2028-29 (cabinet decision 17 Aug 2026, not yet law)"; one click switches the preset to the announced shape (9-month FY2027-28, then April–March); (d) `bd_bank_insurance_finance`: January–December `[E-27 · CONF · ITA s.2(15), 2(24); RRH 2026]` |
| M01-3.13 **[MUST]** | Default calendar: `bd_statutory` for BDT-functional models; `calendar_jan_dec` for all others. Template defaults may differ; the value always carries provenance |
| M01-3.14 **[MUST]** | **Quarters** are consecutive 3-month blocks from the start of each fiscal year. A short year has as many quarters as fit, and a final quarter shorter than 3 months is labelled with its month count. Half-years work the same way |
| M01-3.15 **[MUST]** | **Labels** come from the calendar, never from a fixed start month: "FY2026-27"; "Q1 FY27" (FY27 = 2026-27, Bangladesh Bank usage); a short year shows "FY2027-28 (9 months)" `[M-08 · CONF · BB publications; CLDR]`; fixes PoC L-5 |
| M01-3.16 **[MUST]** | **YTD, QTD and "same period last year"** follow the dated calendar. Year-on-year comparisons across a short year compare like months (same calendar month, previous year) and show "months in year" beside annual totals `[A-07 · CONF · IAS 34.20]`, `[G-21 · CONF · IAS 1.10; IAS 34.20]` |
| M01-3.17 **[MUST]** | **The tax calendar is separate.** Income tax is computed on the statutory income year from the tax rule pack, even if the reporting calendar differs; monthly results are regrouped into income years `[E-27 · CONF]`. VAT uses its own monthly tax periods (§4.8.4) `[E-21 · CORR]` |
| M01-3.18 **[MUST]** | Changing the calendar is a model-setting operation. It changes no input and no ledger line; it changes only roll-ups, labels, YTD windows and the timing of any rule that says "at fiscal year end" (dividends, increments, `yoy_same_month`). Those consequences appear in the operation receipt |

### 3.4 Days and partial periods

| Requirement | Rule | Source |
|---|---|---|
| M01-3.19 **[MUST]** | `D(t)` = actual days in month t (28–31) | `[A-01 · CONF · Excel EOMONTH]` |
| M01-3.20 **[MUST]** | An event dated inside a month contributes the share `days_active_in_t / D(t)`. Day counts are inclusive of both the start and the end date. **An end-type date** (a disposal, a leaving date given as "the first day no longer in service") is the first day *not* active, so the last active day is the day before it | `[A-04 · CONF · FAST]`; salary proration `[C-19 · CONF · IAS 19.11]`; end-date convention NA-E (review M-12 #9) |
| M01-3.21 **[MUST]** | Spreading an annual amount: **equal** `annual / 12` (default), or **day-weighted** `annual × D(t) / Σ D(months covered)`. The day-weighted denominator is the days in the period actually being spread, not 365, so the months always add back to the annual amount, including a 9-month year | `[A-18 · NA-U · amended in sources-A-G-L-M]` |
| M01-3.22 **[SHOULD]** | A per-model option "30-day month" for payroll proration (common Bangladesh settlement practice). It is a labelled convention, not a rule. Fallback: calendar days only | `[C-19 · CONF; BD note: convention]` |

### 3.5 Roll-ups to quarter and year

| Series type | Quarter or fiscal-year value | Source |
|---|---|---|
| `flow` **[MUST]** | Sum of the months | `[A-14 · CONF · IAS 1.10 "for the period"]` |
| `stock` **[MUST]** | Value of the **last** month; if that month is empty, the roll-up is empty (never 0); labelled "as at" | `[A-14 · CONF · IAS 1.10(a)]`, `[M-09 · CONF]` |
| `rate` **[MUST]** | Recomputed from the rolled-up numerator and denominator. Example: `GM%(year) = (Σ revenue − Σ COGS) / Σ revenue`. Never the sum or average of monthly rates | `[A-15 · NA-E · Cau §6.3]`; fixes PoC H-9, PoC M-5 |
| `average` **[MUST]** | Day-weighted mean of the months | `[A-14 · CONF]` |
| `attribute` **[MUST]** | No roll-up; shown blank | Engine |
| Undeclared **[MUST]** | Schema error `#NO_ROLLUP`; never shown as 0 | `[A-14 · CONF]` (cfo shows 0; Finioo refuses) |

| Requirement | Rule |
|---|---|
| M01-3.23 **[MUST]** | Every rate variable declares its numerator and denominator variables so the roll-up can recompute it. A rate whose denominator rolls up to 0 is `null` ("n/a") `[A-12 · CONF · Microsoft floating-point article]` |
| M01-3.24 **[MUST]** | Trailing windows (TTM, trailing average) are **inclusive of the current month** everywhere: `TTM(t) = Σ X[t−11 … t]`; `trailing_avg_N(t) = Σ X[t−N+1 … t] / N`. A caller who wants to exclude the current month asks for the window ending at `t−1` `[A-07 · CONF · amendment: one inclusive convention]` |
| M01-3.25 **[MUST]** | ID-12 (aggregation) runs on every recompute for July–June, January–December and short-year calendars (§6.9) `[G-21 · CONF]` |

### 3.6 Actuals vs forecast

| Requirement | Rule | Source |
|---|---|---|
| M01-3.26 **[MUST]** | Each scenario has a **LastClose** month (or `null` = no actuals). Months `t ≤ LastClose` are the actuals range; later months are the forecast | `[A-23 · NA-E · cfo §6.3; Cau §4]` |
| M01-3.27 **[MUST]** | **Data wins.** In the actuals range, a variable that has an actual uses the actual. Forecast inputs and overrides do not apply there. A user who wants a different number edits the actual itself, which is an ordinary logged operation | `[A-23 · NA-E · Causal: data cannot be overridden]` |
| M01-3.28 **[MUST]** | Actuals are model-level and shared by every scenario. LastClose is per scenario; a new scenario inherits the base's LastClose until changed in that scenario | `[L-01 · NA-E]`; `[A-23 · NA-E]` |
| M01-3.29 **[MUST]** | Moving LastClose rewrites no formula and no input. It only changes which months read actuals `[A-23 · NA-E]`; consistent with prospective treatment of a change in estimate `[L-18 · CONF · IAS 8.34, 36, 38 by analogy]` |
| M01-3.30 **[MUST]** | When LastClose moves, the receipt lists every variable that has no actual in a month that moved into the actuals range ("no actual for March: forecast used") `[A-24 · NA-E · cfo §6.3]` |
| M01-3.31 **[MUST]** | **Opening seam.** For every stock, `X_open(LastClose + 1) = actual X_close(LastClose)` where an actual balance exists; otherwise the ledger-derived balance continues. Flows after LastClose follow their forecast rules from those balances `[A-25 · NA-E · cfo §6.3; FAST corkscrew]` |
| M01-3.32 **[MUST]** | **True-up visibility.** When actual balances differ from the balances the ledger derives from actual flows, the difference is posted in the LastClose month to one account, "Actuals true-up (unexplained difference)", itemised by balance account, with a hard warning. It is never netted into another line: in the income statement it is its own line after operating profit, outside EBITDA and every metric (§6.4, revision 4). A reconciliation schedule by balance account, and any acknowledgement before an actuals period appears in a pack, are M10's. It is one of the three designed residuals (§0.1 item 4; M01-6.4). The full import rules belong to M10 (open item O-02) | Engine; `[G-17 · CONF · IAS 32.11]` for the single-residual principle |
| M01-3.33 **[SHOULD]** | **Run-rate seed** (explicit choice only): `Forecast X(t) = average of X over the N months ending at LastClose` (N = 3, 6 or 12; default 3), the same for every forecast month. The engine never re-seeds automatically. Fallback: the user enters the forecast | `[A-26 · NA-E · cfo §6.3; Cau §6.8]`, `[L-18 · CONF]` |
| M01-3.34 **[MUST]** | Before the model start, `X[t−k]` reads: stocks → their opening balance; flows → 0, with a warning if a formula needs pre-start history | `[A-05 · NA-E · FAST corkscrew]` |

---

## 4. The component library

### 4.0 What a component is

A component is **an activity, not an account** `[brixx §8 Copy 1]`. Each component type:
- declares its **knobs** (inputs with unit, value-spec kinds allowed, valid range, and whether `null` is allowed);
- declares its **link slots** (which other components or variables it may read, and which candidates are allowed);
- computes its **outputs** (variables other components and metrics can read);
- owns its **posting rules** (fixed code that turns its activity into balanced journal lines, §6.1);
- carries the **common knobs** below.

Templates choose which component types appear and configure instances. Nobody, human or AI, can write to a statement line directly `[G-01 · NA-E · Brixx §6.9; IAS 32.11 supports]`. Who may add instances, wire slots and create structure is in §9.6.

**Common knobs on every component**

| Knob | Meaning | Source |
|---|---|---|
| `enabled` **[MUST]** | Off = the instance posts nothing; switching a group switches its children. Can differ per scenario | `[L-08 · NA-E · Brixx §4.7]` |
| `start`, `end` **[MUST]** | Active dates; partial months prorated | `[A-04 · CONF]` |
| `dim` **[MUST]** | The one dimension the instance is broken down by, if any (M01-2.8) | `[A-08 · NA-E]` |
| `currency` **[MUST]** | Defaults to the functional currency; a different currency is converted at the period's average rate (§7.8) | `[C-12 · CONF · IAS 21.21–22]` |
| `cash_timing` **[MUST]** | A timing profile (§4.6); default from the model's `default_cash_timing` (M01-4.11a) | `[F-01 · NA-E]` |
| `tax` **[MUST]** | VAT status and price basis (§4.8.4); non-deductible flag for income tax | `[E-23 · CONF]`, `[E-10 · CONF · ITA s.55]` |
| `classification` **[MUST]** | For costs: function (cost of sales, sales and marketing, research and development, general and administrative) and nature; for revenue: `recurring` true/false | `[G-06 · CONF · IAS 1.99, 104]`, `[B-46 · CORR · a16z; Stripe; ChartMogul; KBCM]` |
| `provenance` **[MUST]** | Per input: source (user, template_default, benchmark, web_research, ai_estimate, import, derived), citation, set-by operation | `[A-37 · NA-E]`, PU §7.3 |

**Posting notation.** Each posting table lists the rule name, its trigger, and the debit (Dr) and credit (Cr) accounts from the chart of accounts in §6.2. Amounts are rounded once per line (§7.6).

### 4.1 Revenue components

#### 4.1.1 `revenue.unit_sales`: units × price

| Knob | Unit | Rule |
|---|---|---|
| `units` (per item) **[MUST]** | unit/month | Demand volume. Any value-spec kind, plus the dated `uplift` (M01-2.13, revision 6) |
| `price` (per item) **[MUST]** | money/unit | `price_basis`: excluding VAT (default for generic pack) or including VAT (default for BD pack, where supplies are deemed VAT-inclusive) `[E-19 · CONF · IFRS 15.47; VAT Act s.15(3), s.32(1)]`, `[E-20 · CONF · VAT Act s.2(29)]` |
| `pricing_rule` **[MUST]** | enum | **New in revision 2 (review M-8b).** `entered` (default): the price is an input. `markup`: `Price_ex(t) = UnitCost(t) × (1 + markup)`. `margin`: `Price_ex(t) = UnitCost(t) / (1 − margin)`, with `0 ≤ margin < 100%`. `UnitCost` is read through the declared slot `unit_cost` of the linked `cost.inventory` or `cost.per_unit` (ex creditable VAT). The result is the ex-VAT price; under the VAT-inclusive basis the shelf price shown is `Price_ex × (1 + vat_rate)`. Both forms are displayed (`margin = markup / (1 + markup)`). A cost change moves the price from the month it takes effect `[NEW B-49 · NA-E · arithmetic; unit cost per C-03 · CONF · IAS 2.10]` |
| `capacity` (optional) **[MUST]** | unit/month | `Delivered(t) = min(Demand(t), Capacity(t))`; unmet demand is reported, never sold `[B-44 · NA-E]` (fixes PoC M-3) |
| `discount_rate`, `returns_rate` **[MUST]** | % | Contra-revenue, never expense: `Net revenue = Gross × (1 − returns%) − discounts` `[B-08 · CORR · IFRS 15.51, B21]`. **Returns convention (revision 4):** returns happen in the sale month, so no refund liability crosses a month end, and the invoice, output VAT and receivable are on the kept (net) amount. On a stream linked to `cost.inventory`, cost of sales is on **kept units** `Delivered × (1 − returns%)`; returned units go back into stock at their cost when `returns_restockable` = yes (default), or are written off through `write_down_inventory` when no. This is IFRS 15.B21's "asset for the right to recover products" collapsed into the same month. Labelled "returns assumed in the sale month". A refund liability and a returns asset for returns after month end are [LATER] |
| `tiers` **[SHOULD]** | bands | `Σ_k min(max(V − lower_k, 0), upper_k − lower_k) × Price_k` `[B-05 · CONF · IFRS 15.50–51, B16]`. Fallback: one flat price |
| `credit_share` **[MUST]** | % | Cash share is collected in the sale month; credit share follows the timing profile `[F-03 · NA-E · LP; BPP]`. Used only while the tender mix below is blank |
| `tender_mix` and tender settings **[MUST]** (revision 6, EG-18) | shares, settings | The seven fixed tender channels of §4.1.12 (cash, card, wallet or QR, online gateway, cash on delivery, customer credit, other), each with a share, a fee, a fee mode, a settlement lag and the VAT on its fee. Once any share is entered, `credit_share` must be blank (`E_SCHEMA`: "use the customer-credit share") |
| `bad_debt_rate` **[MUST]** | % of credit invoices | §4.6, M01-4.7 (framework-conditional wording) `[F-05 · CONF · IFRS 9.5.5.15]`; IFRS for SMEs keeps incurred loss (IASB, September 2024 SME update) |
| `principal_or_agent` **[SHOULD]** | enum | §4.1.9. Fallback: principal (gross), labelled |

**Outputs:** `demand`, `delivered_units`, `unmet_demand`, `gross_revenue`, `net_revenue` (ex-VAT), `invoices_incl_vat`, `price_ex_vat`.

**Formula:** `Revenue(t) = Delivered(t) × NetPrice(t)`, where `NetPrice = Price` (excluding basis) or `Price / (1 + vat_rate)` (including basis) `[B-02 · CONF · IFRS 15.47]`.

**Posting**

| Rule | Trigger | Dr | Cr |
|---|---|---|---|
| `invoice_sale` **[MUST]** | Each month's sales | Trade receivables (gross incl. VAT) | Revenue – goods/services (net); Output VAT payable |
| `collect_receivable` **[MUST]** | Timing profile | Cash | Trade receivables |
| `provide_bad_debt` **[MUST]** (named `provide_ecl` before revision 4) | At invoicing, on the credit share (default timing; M01-4.7) | Bad debt expense | Loss allowance |
| `write_off_receivable` **[MUST]** | When the unpaid share falls due (the month of the profile's last collection weight) | Loss allowance | Trade receivables |

Restockable returns need no posting rule of their own: `cost_of_sale_inventory` is posted on kept units, so the returned units never leave inventory (revision 4). Non-restockable returns use `write_down_inventory`.

All sales pass through receivables, even cash sales (collected in the same month), so the receivables roll-forward (ID-08) has one shape for every stream.

#### 4.1.2 `revenue.per_customer`: customers × charge, with service mix **[MUST]**

`Revenue(t) = Customers(t) × Charge`; service-mix form `Revenue(t) = Customers(t) × Σ_s share_s × Rate_s × Units_per_customer_s`, where `share_s` is the share of customers needing service s (shares need not sum to 1 here; each is a probability) `[B-03 · CONF · IFRS 15.47, B16]`. Customers come from an entered series or a declared link slot to a subscription stream's customer base, with the two candidates of M01-4.19 (paying customers, or all users including price-0 plans; revision 5, EG-02). Posting as §4.1.1.

#### 4.1.3 `revenue.billable_hours`

| Knob | Rule |
|---|---|
| `hours` or capacity form **[MUST]** | Entered hours, or `Capacity(t) = BillableFTE(t) × hours_per_FTE × utilisation(t)`, reading FTE from a linked people component (contractors included when flagged billable, §4.4.1) `[B-04 · CONF · IFRS 15.B16]` |
| `demand_hours` (optional, per role item) **[MUST]** | **New in revision 2 (review M-9).** Hours the market will buy. `Delivered(t) = min(Demand(t), Capacity(t))`; unmet demand is reported, never billed. Reported utilisation `= Delivered ÷ (BillableFTE × hours_per_FTE)`, so idle capacity lowers it `[B-44 · NA-E]` |
| `hire_to_demand` (link) **[SHOULD]** | A capacity-driven `people.team` group reads `demand_hours` through its declared slot: `HC(t) = ceil(Demand(t) / (hours_per_FTE × target_utilisation))`, so "we win X hours, we hire to fill them" works without a formula `[C-31 · NA-E]`. Fallback: headcount entered by hand |
| `rate` (per role item) **[MUST]** | money/hour |
| `billing` **[MUST]** | Same month (default) or monthly in arrears. Arrears creates an **unbilled receivable** for the gap month, because only the passage of time stands between the work and the invoice `[B-17 · CORR · IFRS 15.108]` |

**Outputs:** `capacity_hours`, `demand_hours`, `billable_hours` (delivered), `unmet_hours`, `revenue`, `utilisation` (rate: delivered hours ÷ available hours, recomputed on roll-up).

Posting as §4.1.1, plus `recognise_unbilled` **[MUST]** (Dr Unbilled receivables / Cr Revenue – services) and `bill_unbilled` **[MUST]** (Dr Trade receivables / Cr Unbilled receivables; Cr Output VAT payable) when invoicing in arrears.

#### 4.1.4 `revenue.subscription`: customers, MRR, billing and deferral

This is the SaaS core, for B2B and B2C. It runs per plan item `i`. Customers may be fractional internally and are shown rounded (FD-14) `[B-09 · CONF · a16z #11; ChartMogul]`.

**Knobs (per plan unless stated)**

| Knob | Unit | Rule and source |
|---|---|---|
| `price_monthly` **[MUST]** | money/customer/month | Monthly-normalised list price. Seats form: `price_per_seat × seats_per_account(t)` `[B-22 · CONF · Skok SaaS Metrics 2.0]`. A price of 0 makes a **free** or **trial** plan (§4.1.4a) |
| `billing_period_months` R **[MUST]** | enum 1, 3, 6, 12 | Billed in advance for R months in the first month of each term `[B-14 · CONF · IFRS 15.106; Skok; a16z #7]` |
| `commitment_months` C **[MUST]** (revision 6, EG-15) | enum 1, 3, 6, 12 | How long a customer commits for. C is a multiple of R (`E_RANGE` otherwise) and **defaults to C = R**, so every model written before revision 6 is unchanged. Churn, plan moves, expansion and contraction (§4.1.4d) and `price_change` act only at the **end of each commitment**; billing and deferral follow R inside it. "Commit for 12 months, pay monthly" is R = 1, C = 12 (M01-4.32). Multi-year commitments (C > 12) are [LATER] |
| `share_of_new` **[MUST]** | % | Plan mix; Σ across plans = 1 exactly, else validation error. Free users are a separate plan with price 0, never a split of paying customers `[B-13 · NA-E]` (fixes PoC H-6, PoC M-12) |
| `churn_rate` **[MUST]** | %/month (C = 1) or % per commitment end (C > 1) | Churn applies to opening customers before new ones are added. On plans with C > 1, churn happens **only at the end of a commitment** (with C = R, as before revision 6: only at renewal) `[B-10 · CONF · Janz 2015; Skok 2010]`. A rate entered on another basis is converted compound: `m = 1 − (1 − a)^(1/12)`; never `12 × m` `[B-12 · CONF · Skok]` (fixes PoC M-10). Both forms are shown |
| `plan_moves` **[MUST]** | % of renewing customers, matrix i→j | Upgrades, downgrades **and billing-period changes** (monthly → annual, annual → monthly). Revision 2 (review M-10c): a move happens at the **source plan's renewal** (every month for R = 1) and **starts a new term** on the target plan, billed in advance for the target's R months; plans no longer need equal R. Revision 6 (EG-15): "renewal" here means the end of the source plan's commitment C, and the move starts a new commitment of the target's C. Validation: `churn + Σ_j move_rate(i→j) ≤ 1` `[B-20 · CONF · ChartMogul; Skok]` (fixes PoC H-10); term start `[B-14 · CONF]` |
| `mrr_drift` (no-plans mode) **[SHOULD]** | % of opening MRR | Simple alternative when a stream has no plan items: `Expansion = upsell% × MRR_open`, `Contraction = downsell% × MRR_open` `[B-20 · CONF]`. Fallback: plans with moves. On streams **with** plans, the per-plan `expansion_rate` and `contraction_rate` of §4.1.4d apply (revision 5, EG-03; [MUST] from revision 6) |
| `reactivation` **[MUST]** | count or % of churned pool | Default 0. A reactivated customer **starts a new term and is billed** (review M-3) `[B-21 · CONF · ChartMogul; Stripe]`. No setup fee on reactivation unless the template sets one |
| `setup_fee` **[MUST]** | money per new customer | Billed at sign-up, recognised over `benefit_months` `[B-18 · CONF · IFRS 15.B48–B49, IE Ex. 53]`. **Benefit period (revision 4; contract term read as C from revision 6):** for plans with C > 1, the default is the contract term C (minimum 1 term; with C = R this is revision 4's R). For **C = 1 plans, `benefit_months` is a required input with no engine default** (`#NULL_REQUIRED` if blank): a month-to-month renewal that does not charge the fee again is usually a material right, so B49 extends the period beyond the one-month term (sources-B-C-H B-18 caveat). The UI proposes `min(36, round(1 ÷ monthly churn))` months (36 when churn is 0), the expected customer life, as a labelled `template_default` the founder may accept. **When a customer churns, the unrecognised part of its fee is released to revenue in the churn month** (FD-34, below). No setup fee on plan moves |
| `refund_rate` **[MUST]** | % of new billings, per channel | Split into an earned part (reduces revenue) and an unearned part (reduces deferred revenue). Default timing: refunds in the sign-up month, so `earned = Refund × 1/R` `[B-08 · CORR · IFRS 15.51, 55, 106, B21]` |
| `price_change` **[MUST]** | date + new price + rule | New customers pay the new price from its effective date; existing customers move at their next renewal (default) or immediately (option) `[B-23 · CONF · IFRS 15.18, 21(a)]`. **Revision 4:** "immediately" is allowed only on R = 1 plans, where the next term starts next month anyway. On R > 1 plans a price change always waits for each customer's renewal; "immediately" is rejected with `E_RANGE`. **Revision 6 (EG-15):** "renewal" is the end of the commitment C, and "immediately" is allowed only when C = 1 (an R = 1, C = 12 plan waits for each customer's commitment end), because a mid-term change on a prepaid term is a contract modification (proration, credits, prospective allocation) that V1 does not model. Mid-term modifications are [LATER] |
| `new_customers` **[MUST]** | link or series | From linked acquisition components (§4.1.8) or an entered series. A stream reads **either** its linked channels **or** its own entered series, never both; to combine an entered count with other channels, link an acquisition channel in `entered` mode (M01-4.26, revision 5, EG-01) |
| `opening_customers` **[MUST]** | count per plan + renewal-month schedule for C > 1 (the month each bucket's current commitment ends; its billing months follow backwards from it every R months, revision 6) | Feeds the opening balances (deferred revenue is derived, not typed) `[B-11 · NA-E]`, `[G-18 · NA-E]`. **Revision 4:** each (plan, renewal month) bucket may carry its own **opening term price** (default: the plan's current price), so customers who signed at an old or promotional price get the right opening deferred revenue and renew at the price rule of `price_change`. An **opening unrecognised setup-fee balance** may be entered per plan with the month its recognition ends; it is recognised straight-line to that month and released on churn like a fee cohort. The derived opening contract liability is shown on the opening screen beside the founder's own figure; a difference warns |
| `channel_mix` **[MUST]** | shares over the stream's channels | **New in revision 2 (review M-10d).** Which share of the stream's customers pay through each sales channel (direct card, bank transfer, Apple App Store, Google Play, other). Σ = 1 (ID-X09). Not a dimension (M01-2.8). Each channel carries the settings in §4.1.4a. The five channels are a **fixed list declared by the type**; a share of 0 switches a channel off (M01-4.20, revision 5, EG-05) |
| `billing_timing_vs_recognition` **[MUST]** | fixed | Revenue is always recognised ratably; a cash-basis view is a report only `[B-16 · CONF · IFRS 15.35(a), IE Ex. 18]`, `[B-19 · CONF · IAS 1.27]` |

**Customer roll-forward per plan** `[B-09 · CONF]`, `[B-11 · NA-E]`:

```
Cust_open_i(t)    = Cust_close_i(t−1)                      (opening customers at t = 0)
BillingDue_i(t)   = customers whose R-month billing term ended at t−1     (R = 1: all opening customers)
Renewing_i(t)     = customers whose C-month commitment ended at t−1       (C = R: equals BillingDue_i; revision 6)
Churned_i(t)      = churn_i × Renewing_i(t)
MovesOut_i(t)     = Σ_j move_rate(i→j) × Renewing_i(t)            (at the source plan's commitment end; any R and C)
MovesIn_i(t)      = Σ_k MovesOut_k→i(t)
New_i(t)          = New(t) × share_of_new_i
Reactivated_i(t)  = reactivation input
Cust_close_i(t)   = Cust_open_i − Churned_i − MovesOut_i + MovesIn_i + New_i + Reactivated_i
Active_i(t)       = Cust_close_i(t)
```

New customers count as active for their whole start month and churned customers are not billed for t. This is a monthly-granularity convention, acceptable but stated `[NA-E; B-15 note in sources-B-C-H]` (review m-5).

**Revenue, billings and deferral**

```
TermStarts_i(t)  = New_i + Reactivated_i + MovesIn_i + (BillingDue_i − Churned_i − MovesOut_i)
                   (R = 1: this equals Active_i, so every active customer is billed each month;
                    Renewing_i ⊆ BillingDue_i because C is a multiple of R, so a commitment end is always a billing-term end)
Billings_i(t)    = TermStarts_i(t) × Price_i × R_i                             [B-14 · CONF]
                   + New_i × SetupFee_i
Revenue_i(t)     = Σ_cohorts active customers × their term price               [B-15 · CONF · IFRS 15.35(a), 39, IE Ex. 18]
                   + SetupFeeRevenue_i(t)                                      [B-18 · CONF]
DR_close(t)      = DR_open + Billings_exVAT − Refund_unearned − Revenue_released_from_DR      [B-17 · CORR · IFRS 15.105–108]
```

Revision 2 added `Reactivated_i` to billings (review M-3): without it, reactivated customers earned revenue that was never billed, and deferred revenue went negative (ID-14). Deferred revenue never goes negative. Each contract term's revenue is `V / n` per month with the rounding remainder in the last month `[B-16 · CONF]`, `[A-28 · NA-U]`.

**M01-4.32 [MUST] Commitment term separate from the billing period (revision 6, EG-15, M02 S-P16).** The commonest B2B contract is an annual commitment invoiced monthly. Before revision 6 the billing period R also set when churn, moves and price changes happen, so that contract was either R = 12 (a year billed upfront: cash overstated) or R = 1 (renewal churn spread over every month).
- *Knob.* `commitment_months` C per plan item (table above): 1, 3, 6 or 12, a multiple of R, default C = R. It is a **value** (like R), so any actor may set it (§9.6 MAY 1).
- *Timing.* A customer's commitment starts with its first term on the item (new, reactivated, or moved in) and renews every C months. At each commitment end the roll-forward above applies churn, moves, expansion and contraction (§4.1.4d) and any pending `price_change` to `Renewing_i`. Between commitment ends a customer is billed every R months (`BillingDue_i`) at its current term price and cannot churn, move or change price.
- *Billing, deferral and posting* are unchanged and follow R: `Billings_i(t) = TermStarts_i(t) × Price_i × R_i` (+ setup fees), recognised over the R-month term. The unbilled rest of a commitment is **not** posted: no receivable or contract asset exists for months not yet invoiced and not yet served, because neither party has performed (`[B-17 · CORR · IFRS 15.105–108]`).
- *Opening customers.* Each opening bucket with C > 1 states the month its current commitment ends (the renewal-month schedule); its next billing month is the first month m ≥ 0 such that (commitment end + 1 − m) is a multiple of R.
- *Linked rules.* Setup-fee benefit default C (above); `price_change` "immediately" only when C = 1 (above); EG-03 rates at commitment ends (§4.1.4d); `NewBookingsTCV` uses C (§4.1.4e); reactivation and moves start a new commitment.
- *Validation.* `C mod R = 0` and `C ≥ R`, else `E_RANGE`; churn entered on another basis converts compound to "per commitment end" (`1 − (1 − m)^C` from a monthly m).

Sources: billing in advance per term `[B-14 · CONF]`; churn only at renewal `[B-10 · CONF]`; price changes at renewal `[B-23 · CONF · IFRS 15.18, 21(a)]`; separating the commitment from the billing period is an engine convention `[NA-E]` (catalogue v1: NEW B-51). No golden value changes: G1 and G1-B2C set no C, so C = R everywhere. Proven by AC-67. **Until built** (it is in Stage 2), M02's labelled fallback applies: R = 1 with renewal churn converted to monthly compound churn ("churn spread evenly").

**Setup-fee revenue and churn (FD-34, recommended option a)** **[MUST]**

```
For each fee cohort c (plan i, start month s, fee F per customer, benefit period n months):
  S_c(t)           = the cohort's customers still active at the end of t (reduced by churn; a plan move keeps the schedule with the customer)
  Recognised_c(t)  = S_c(t) × F / n                                   for s ≤ t < s + n;  0 otherwise
  Released_c(t)    = (S_c(t−1) − S_c(t)) × F × (n − (t − s)) / n       for s < t < s + n;  0 otherwise
                     (in the churn month: the churned customers' unrecognised fee)
SetupFeeRevenue_i(t) = Σ_c (Recognised_c(t) + Released_c(t))
```

**Domain (revision 4, multi-AI review).** `Released_c` is defined only for `s < t < s + n`:
- At `t = s` the cohort is created. `S_c(s − 1)` does not exist, and a cohort cannot churn in its start month (churn applies to opening customers), so the release is 0. Reading `S_c(s − 1)` as 0 would give `(0 − 8) × 1,200 × 12/12 = −9,600` in G1 January instead of 0.
- At `t ≥ s + n` the fee is fully recognised, so the release is 0. Without this bound, a monthly plan whose customers keep churning after month n would get a negative factor `n − (t − s) < 0` and negative revenue. In G1, business_m customers churn every month, so from January 2028 onward the January 2027 cohort would have posted negative releases.

G1's published values are unchanged: January 2027 setup-fee revenue is `8.0 × 1,200 / 12 = 800.00` with release 0, and February 2027's release is `0.112 × 1,200 × (12 − 1)/12 = 123.20`.

- *Why.* IFRS 15.B49 recognises the upfront fee "when those future goods or services are provided". When a customer leaves, no future service remains, so the unrecognised, non-refundable part of its fee has no obligation behind it and leaves the contract liability in the churn month `[B-18 · CONF · IFRS 15.B48–B49, IE Ex. 53]`; `[B-17 · CORR · IFRS 15.106: a contract liability is an obligation to transfer services]`. IFRS for SMEs (3rd ed.) Section 23 is aligned with IFRS 15 (`SME3 23.3`, sources-B-C-H B-01).
- *Status (updated in revision 4).* The release is supported by IFRS 15.B44–B46 (customers' unexercised rights): a contract liability for a non-refundable prepayment is derecognised **as revenue**, and an amount the entity does not expect to deliver against is recognised "when the likelihood of the customer exercising its remaining rights becomes remote". A churned customer can no longer exercise the material right the fee bought, so the remainder becomes revenue; it is not refunded (the fee is non-refundable) and has no other account to go to. This was checked in secondary form only: the official German text of B46 (NWB database) and Deloitte's ASC 606 roadmap §11.10, which applies the US equivalent (606-10-55-48) to an individual material right ("the total revenue recognised… would be the remaining contract liability balance"). Status: **SECONDARY-VERIFIED**; the English B44–B46 text and the SME Section 23 equivalent remain P3B-04 (§16).
- *Implementation.* Hold the unrecognised fee per plan in buckets keyed by (term cohort, month its recognition ends). Churn takes its share of each bucket of the plan it leaves and releases it; a move transfers its share to the destination plan with the same end month.
- *Option (b), if the founder chooses it:* `Recognised_c(t) = N_c × F / n` regardless of churn, labelled "approximation: keeps recognising the fees of customers who have left".

**MRR bridge outputs** **[MUST]** (recurring revenue only; one-off fees, services, usage overage and GMV excluded) `[H-02 · CONF · ChartMogul; Stripe; a16z #2]`, `[B-46 · CORR]`:

```
MRR_close(t)        = Σ_i Cust_close_i × current term price_i                (monthly-normalised, ex-VAT)
                      + committed usage minimums (§4.1.11)
New MRR             = Σ_i New_i × Price_i(t)  + customers converting from a price-0 plan × their new price
Churned MRR         = Σ_i Churned_i × price they were paying
Expansion MRR       = Σ moves to a higher price × price difference + seat growth + price rises on existing customers
                      (moves out of a price-0 plan are excluded: they are New MRR, never also Expansion; revision 4)
Contraction MRR     = Σ moves to a lower price × price difference + seat falls + price cuts on existing customers
Reactivation MRR    = Σ_i Reactivated_i × Price_i(t)
FX movement         = change in functional-currency MRR from exchange rates (foreign-priced plans only)
MRR_close = MRR_open + New + Expansion + Reactivation − Contraction − Churned + FX movement   (ID-10)
```

`[H-04 · CONF · Stripe ("adjusting for any foreign currency (FX) impact"); ChartMogul; Hsu]`. A move from a monthly to an annual plan at the same monthly-normalised price changes billing and deferral but not MRR. Counting a conversion out of a free or trial plan as **New** MRR (not expansion) follows the vendors' practice but was not quoted in Phase 3: **UNVERIFIED, source P3B-11**. Metric definitions built on these outputs (NRR, GRR, quick ratio, CAC payback) belong to M05.

**Churn variants supported in V1:** (1) monthly logo churn on monthly plans; (2) renewal-only churn on quarterly, half-yearly and annual plans; (3) a churn rate entered annually, converted compound; (4) churn that changes by date (`step` or `grid` value spec); (5) churn only at the end of a commitment longer than the billing period (R = 1, C = 12; revision 6, M01-4.32). **[LATER]:** churn that depends on customer age (cohort curves) `[H-19 · CONF · Later]`, built on the `spread` primitive `[B-31 · NA-E]`.

**Posting**

| Rule | Trigger | Dr | Cr |
|---|---|---|---|
| `bill_subscription` **[MUST]** | Start of each term; setup fees at sign-up | Trade receivables (incl. VAT; sub-account per channel) | Contract liabilities (ex-VAT); Output VAT payable |
| `recognise_deferred_revenue` **[MUST]** | Each month of each term | Contract liabilities | Revenue – subscriptions; Revenue – setup fees |
| `release_setup_fee_on_churn` **[MUST]** | Churn month (FD-34 a) | Contract liabilities | Revenue – setup fees |
| `refund_customer` **[MUST]** | Refund month | Contract liabilities (unearned part); Revenue refunds (contra-revenue, earned part); Output VAT payable (reversal) | Trade receivables (or Cash if already collected) |
| `withhold_channel_fee` **[MUST]** | In the **billing month** of each charge through a channel whose fee is withheld (M01-4.34, revision 6, EG-17); the payout month only collects the net receivable | Payment processing fees (cost of sales by default) | Trade receivables (channel) |
| `collect_receivable` **[MUST]** | Timing profile (card: same month; store: its payout lag) | Cash | Trade receivables |

For R = 1 the bill and the release fall in the same month. The engine may post them as one entry (Dr Trade receivables / Cr Revenue / Cr Output VAT) because the change in contract liabilities is zero either way.

#### 4.1.4a B2C specifics: free and trial plans, app-store channels and refunds

New in revision 2 (review M-10, task item 2). All of this is configuration of `revenue.subscription` and `acquisition.channel`; no new component type.

| Item | Rule | Source |
|---|---|---|
| Free (freemium) plan **[MUST]** | A plan with price 0 and its own monthly churn. Free users are counted in the plan's roll-forward (ID-09) but are not paying customers: they carry 0 MRR and are excluded from paid-customer counts | `[B-13 · NA-E]` |
| Free → paid or free → trial **[MUST]** | A monthly `plan_moves` rate out of the free plan into a trial or paid plan | `[B-20 · CONF]` |
| Trial plan **[MUST]** | A plan with price 0 and `R` = trial length in whole months (default 1). At the end of the trial term, `churn` = 1 − conversion and `plan_moves` send the converters to paid plans in the chosen shares. Converters are new paid customers (New MRR, above). A trial shorter than one month is modelled through the acquisition lag form instead (signups converting with `lag_0` in the same month), labelled "trial length rounded to the month" | `[B-10 · CONF]` (end-of-term churn), `[B-20 · CONF]`, `[B-25 · NA-E]` |
| Signup → paid funnel without a trial plan **[MUST]** | `NewPaid(t) = Σ_k Signups(t − k) × conv × lag_k`, `Σ lag_k = 1` (§4.1.8) | `[B-25 · NA-E]` |
| Channel settings **[MUST]** | Per channel: `fee_rate` (% of gross collections); `fee_basis` (*withheld by the channel* from the payout, as app stores do, or *charged by the gateway*, as card processors do); `payout_lag` (a timing profile); `fee_reversed_on_refund` (yes/no); `tax_remitted_by_channel` (yes/no: if yes, the channel collects and pays the sales tax or VAT, so the stream's price is treated as net and no output tax is posted for that channel); `fee_per_billing_event` (optional fixed amount per charge, **[SHOULD]**, §4.2.2, revision 5); `fee_rate_after_12_paid_months` (optional rate for customers with 12 or more paid months, **[SHOULD]**, §4.1.4g, revision 6). **No default values ship** for store fee rates, payout lags or the two flags: the template or the user enters them with provenance | `[C-14 · NA-E]` (fee on gross collections); store terms **UNVERIFIED, P3B-10** |
| Gross or net for store sales **[MUST]** | Until §4.1.9 is built, store sales are reported **gross** (the developer as principal; the store fee is a cost of sales), labelled "principal assumed; confirm with IFRS 15.B34–B37". When §4.1.9 ships, the three B37 questions decide it per channel | `[B-41 · CORR · IFRS 15.B34–B37; SME 23.4]`; application to app stores **UNVERIFIED, P3B-10** |
| Refunds **[MUST]** | `refund_rate` per channel, split earned/unearned as above. A store refund before payout reduces the store receivable; after payout it is paid in cash. If `fee_reversed_on_refund` is yes, the withheld fee on the refunded amount is reversed, in the refund month, at the rate that was charged on the refunded billing | `[B-08 · CORR]`; store refund terms **UNVERIFIED, P3B-10** |

Worked vector (illustrative rates, not defaults): 1,000 active customers at $9.99 a month through one store channel with a 15% fee withheld and paid out one month later → revenue $9,990.00; store fee $1,498.50 (cost of sales); cash $8,491.50 received the next month.

**M01-4.34 [MUST] When a withheld fee is expensed (revision 6, EG-17, M02 review #19; clarification).** Revision 5's trigger "when the channel deducts its fee" could be read as the billing month or the payout month. It is the **billing month**:
- In the month a charge is billed through a channel whose `fee_basis` is *withheld*, `withhold_channel_fee` posts `Fee = fee_rate × gross amount billed through that channel` (the amount the channel collects from the customer, including any VAT or sales tax the stream charges) as Dr Payment processing fees (account 6800, cost of sales by default) / Cr Trade receivables (that channel's sub-account). A fixed fee per billing event (§4.2.2) posts in the same entry.
- The channel's receivable then holds the **net** amount. The payout month's `collect_receivable` collects exactly that net amount (cash arrives net); no fee is posted in the payout month.
- A refund with `fee_reversed_on_refund` = yes reverses the fee in the refund month (row above).
- A *gateway-charged* fee (`fee_basis` = charged) is unchanged: `accrue_expense` on the collections of the month, then `pay_supplier` (§4.2).

Why: the fee is a cost of the sale it relates to, the receivable is reduced by what the channel will keep (ID-08 counts "fees withheld by channels" in the month they are withheld), and the receivable then equals the cash the payout will bring `[C-14 · NA-E]`; `[F-04 · CONF · IFRS 9.5.1.3]`. **No golden value changes:** G1 has no withholding channel; M02's G1-B2C February values already expense the store fee in the billing month (store fees 1,381.50, store receivable 9,210.00 − 1,381.50 = 7,828.50, collected in March). Proven by AC-69.

#### 4.1.4b Customer bases: paying customers and all users **[MUST]**

New in revision 5 (M02 EG-02, M02 FD-45). Free and trial users are counted in the roll-forward but are not paying customers (§4.1.4a). Hosting and organic word of mouth follow all users; support, third-party APIs and CAC follow paying customers. The stream therefore exposes both bases, and every slot that reads a customer base offers both.

| Requirement | Rule | Source |
|---|---|---|
| M01-4.18 **[MUST]** | **Two customer bases per stream.** For each month t, per plan item and in total: **all users** `Users_open(t) = Σ_i Cust_open_i(t)` and `Users_close(t) = Σ_i Cust_close_i(t)`, summed over every enabled item, price-0 items included; **paying customers** `Paying_open(t)` and `Paying_close(t)`, the same sums over the items whose list price `Price_i(t) > 0`. An item's paying status is read from its price in month t, so an item whose price changes from 0 to a positive amount counts as paying from that month. Averages are `(open + close) / 2`. The stream also outputs `NewUsers(t) = Σ_i New_i(t)` (sign-ups into any item) and `NewPaying(t) = Σ_{i paying} New_i(t) + conversions out of price-0 items into paying items` (the customers the MRR bridge counts as New MRR). Reactivated customers are in neither "new" output. With no price-0 item enabled, the two bases are equal | `[B-09 · CONF · a16z #11; ChartMogul]` (roll-forward); `[B-13 · NA-E]` (free users are their own plan); `[H-13 · CONF · ChartMogul; a16z]` (ARPA on paying accounts, ARPU on users) and `[H-14 · CONF · Skok; a16z #8]` (CAC per new paying customer): the metrics are M05's, M01 supplies the series |
| M01-4.19 **[MUST]** | **Every slot that reads a customer base declares both candidates** (all users; paying customers): `cost.per_customer` and `opex.per_customer`, `Cost(t) = rate × (Base_open(t) + Base_close(t)) / 2` (§4.2, §4.3); the Organic mode of `acquisition.channel`, `% × Base_open(t)` (§4.1.8); capacity-driven headcount, `Driver(t) = (Base_open(t) + Base_close(t)) / 2` (§4.4); `revenue.per_customer`, `Customers(t) = Base_close(t)` (§4.1.2); and the `customers` slot of `revenue.usage` (§4.1.11). Choosing the candidate is **wiring**: the template preset sets it, or a person does by hand with `set_slot`; a non-manual actor never chooses it (FD-33, §9.6). Because these slots now have two candidates, M01-9.12 rule (3) (automatic default when exactly one candidate exists) no longer resolves them: an instance added by a non-manual actor takes the template preset (rule 1) or copies an existing instance (rule 2), or is added switched off and unlinked | `[C-04 · NA-E · catalogue "cost per active customer or user"; average of opening and closing]`; Organic `[NA-E · engine convention]`; `[C-31 · NA-E]`; `[B-03 · CONF]` |

G1 has no price-0 plan, so its two bases are equal and no G1 value changes. M02's G1-B2C (`M02-saas-template.md` §10.2) depends on this for hosting on all users.

#### 4.1.4c Payment channels: a fixed list **[MUST]**

New in revision 5 (M02 EG-05). This states what revision 2 implied, so that channel shares and settings are values under D9.

| Requirement | Rule | Source |
|---|---|---|
| M01-4.20 **[MUST]** | **The channel list is fixed by the component type, not by the model.** Every `revenue.subscription` instance always has exactly these five channels: `card_web` (card or wallet through a web or in-app gateway), `bank_transfer`, `apple_app_store`, `google_play`, `other`. No operation adds, removes or reorders a channel, for anyone; the list changes only with a new `type_version` (an engine release). Labels may be renamed (`rename`), so `other` can read "Paddle" or "bKash". **A share of 0 means the channel is off:** it bills, collects and charges nothing, posts no lines, and its settings are not required (M01-7.15b). `channel_mix` is five share values (any value spec, so the mix may change by date) that sum to exactly 1 in every month (M01-2.12, ID-X09); an unknown channel slug is `E_SCHEMA`. Because the list is fixed, setting shares and the per-channel settings of §4.1.4a is **setting values**: non-manual actors may do it (§9.6 MAY 1), and it never creates a dimension or an item (M01-2.8, FD-30). `bank_transfer` carries no `fee_rate` and no fixed fee, because payment fees exclude bank transfers; its `payout_lag` is the customers' payment terms (a timing profile, §4.6). A business that needs a sixth channel uses `other` or a second stream | `[C-14 · NA-E]` (fees per channel, none on bank transfers; fixes PoC M-4); `[B-13 · NA-E]` (share vectors); store terms **UNVERIFIED, P3B-10** |

#### 4.1.4d Expansion and contraction rates on plan streams **[MUST]**

New in revision 5 (M02 EG-03, M02 FD-44) as [SHOULD]; **retagged [MUST] in revision 6** at M02's request (M02 revision 2, review #9): seat growth is a calendar series (`seats_per_account(t)`, B-22), so customers who join later land with the grown seat count; it overstates New MRR and cannot be the B2B expansion route. This % form, applied only to customers who stay, is that route (M02 S-X04). Founders often state expansion as a percentage of existing revenue (an NRR-style figure) rather than as plan moves. The catalogue gives this "simple alternative" beside plan moves `[B-20 · CONF · ChartMogul; Skok; a16z #11]` (catalogue source: Causal's upsell % and downsell % of beginning MRR). Revision 2 allowed it only on streams without plans (`mrr_drift`); this extends it to streams with plans.

| Knob | Unit | Rule |
|---|---|---|
| `expansion_rate` x_i (per paying plan) | %/month on C = 1 plans; % per commitment end on C > 1 plans (revision 6; with C = R, "per renewal" as before) | Optional; `null` counts as 0 (M01-7.12). Range 0 ≤ x ≤ 100% (`E_RANGE`). A yearly figure on an R = 1 plan converts compound, `(1 + a)^(1/12) − 1`, never `a ÷ 12` |
| `contraction_rate` c_i (per paying plan) | As above | Optional; range 0 ≤ c ≤ 100% (`E_RANGE`) |

**M01-4.21 [MUST] Mechanics** (revision 6: tag; commitment timing).
- Each customer bucket b (plan i, term cohort: the buckets that already carry the opening term price and the setup-fee schedule) carries a **spend factor** `f_b`. It is 1 for new and reactivated customers and for opening buckets (an opening bucket's term price already includes any past expansion).
- At each **commitment end of a renewing bucket** (C = 1: every month; C > 1: only at the end of each commitment, for the same reason `price_change` waits for it; with C = R this is revision 5's "renewal"), the customers who stay (`Renewing − Churned − MovesOut`) get `f_b ← f_b × (1 + x_i − c_i)`. On an R = 1, C = 12 item the factor changes once a year and the monthly bills between commitment ends carry it unchanged (M01-4.32).
- The bucket's term price is `TermPrice_b = (term price under the §4.1.4 rules, including price_change) × f_b`. Billings, deferral and recognition follow §4.1.4 unchanged, so there is **no new posting rule**: the amounts post through `bill_subscription` and `recognise_deferred_revenue`.
- A plan move carries `f_b` with the customer (as the setup-fee schedule moves with the customer). The move's MRR difference is `(Price_j − Price_i) × f_b`, so a monthly → annual move at the same normalised price still leaves MRR unchanged.
- MRR bridge, reported gross and never netted: `Expansion MRR += Σ_b Stayers_b × Price_b × f_b,old × x_i`; `Contraction MRR += Σ_b Stayers_b × Price_b × f_b,old × c_i`. ID-10 closes.
- Not offered on price-0 items (a non-zero value is `E_RANGE`): a free or trial user has no spend to expand, and conversions stay New MRR.
- Validation: `churn + Σ moves ≤ 1` is unchanged. x and c act on the MRR of customers who stay, not on customer counts, so they are not added to it.
- With the seats form, `f_b` multiplies `price_per_seat × seats`. Seat growth stays a separate expansion source; when both are non-zero on one plan, a soft guardrail asks whether expansion is counted twice (§6.10).

Sources: the % form `[B-20 · CONF]`; the bucket factor, commitment-end-only timing and carrying `f_b` on moves are engine conventions `[NA-E]`, proven by AC-57. The rates are values any actor may set (§9.6 MAY 1); M02's B2B preset wires nothing new. Built in Stage 2 with the subscription core; as a MUST it has no fallback (revision 5's "plan moves and seat growth" fallback is withdrawn). G1 sets no rates (`f_b` stays 1), so no G1 value changes.

#### 4.1.4e New bookings output **[SHOULD]**

New in revision 5 (M02 EG-07). Bookings, billings and revenue are different numbers `[H-34 · CONF · a16z #1, #7; Skok]`. `revenue.contract` already outputs bookings (§4.1.5); subscriptions did not.

**M01-4.22 [SHOULD].** The stream outputs, per plan and in total, two memo series (money/month, never posted), in the functional currency at the month's average rate (§7.8):

```
NewPaid_i(t)       = New_i(t) for a paying item + conversions into i from price-0 items   (by item; Σ_i = NewPaying, M01-4.18)
NewBookingsTCV(t)  = Σ_i NewPaid_i(t) × TermPrice_i(t) × C_i  +  setup fees billed in t     (first-commitment contract value, incl. one-time fees; C_i = R_i unless set, revision 6)
NewBookingsACV(t)  = Σ_i NewPaid_i(t) × TermPrice_i(t) × 12                                (annualised, recurring only)
```

`TermPrice_i` is the monthly-normalised price, excluding VAT, including seats. Reactivations, plan moves and expansion are not new bookings in V1 (labelled "new bookings only"). With V1's commitments (C ≤ 12), a 12-month commitment's TCV equals its ACV whether it is billed annually or monthly, and an uncommitted monthly plan's TCV is one month while its ACV is twelve (revision 6: TCV uses the commitment C, M01-4.32). Sources: TCV includes one-time charges, ACV measures a 12-month period `[H-35 · CONF · a16z #4]`; store TCV and show annualised bookings beside it (sources-B-C-H H-34 recommendation); bookings "usually taken as an annualized number" `[H-34 · CONF · Skok]`. Annualising a term **shorter** than 12 months (a monthly plan) is a convention: **UNVERIFIED, P3B-29**.

**Slot for commission.** Both series are declared candidates of the commission base slot in `people.team` (§4.4 "Sales commission": `rate × deal value`): `Commission(t) = rate × NewBookings(t)`, expensed in the month the customer signs and paid after `delay` `[C-30 · CORR · IFRS 15.91–94]`. Choosing the base is wiring (template preset or by hand, FD-33). **Fallback while not built:** commission as `% × revenue of a stream` (MUST).

#### 4.1.4f Parked for later: plan mix per channel, linked plan prices, promotional discounts **[LATER]**

New in revision 5 (M02 EG-11 to EG-13). Specified only so the schema leaves room.

| Requirement | Rule | Source |
|---|---|---|
| M01-4.23 **[LATER]** (EG-11) | **Plan mix per acquisition channel.** `share_of_new` keyed by (plan item, linked channel): `New_i(t) = Σ_c New_c(t) × share_of_new_{i,c}`, with `Σ_i share_of_new_{i,c} = 1` for each channel c (ID-X09). Shares are values (non-manual actors may set them); which channels are linked stays wiring. Not a dimension (M01-2.8). Uses the channel composition of §4.1.8a. Schema room: `share_of_new` accepts `per_item` (V1) and, later, `per_item_per_link` | `[B-13 · NA-E]` |
| M01-4.24 **[LATER]** (EG-12) | **A plan price that follows another plan's price.** `price_monthly` of item i may take `percent_of` with a declared slot `price_of_item` naming another item k of the same stream: `Price_i(t) = p × Price_k(t)`. "Annual = monthly × 12 less 20%" is p = 80% in monthly-normalised terms. LATER because the slot reads a **different item of the same dimension**, which implicit matching (M01-2.9) does not allow. Choosing k is wiring (manual only); p is a value. Existing customers follow the `price_change` rules (at renewal on R > 1 plans). A cycle (i reads k, k reads i) is `E_CIRC` | `[NA-E]` (arithmetic); slot rule per §2.6 |
| M01-4.25 **[LATER]** (EG-13) | **Promotional discount by customer age.** Per plan, a schedule `d_k` for ages k = 0 … N−1 months, counted from the customer's first paid term start: the customer's term price is `Price × (1 − d_k)`. Needs cohort-age tracking (the `spread` primitive `[B-31 · NA-E]`, as cohort churn `[H-19 · CONF · Later]`). Revenue is recognised at the discounted transaction price `[B-08 · CORR · IFRS 15.51]`. Two points are **UNVERIFIED, P3B-30**: whether vendors count MRR at the list or the discounted price, and how a discount is allocated across a committed term longer than the discount (IFRS 15.81–86, not quoted) | `[B-31 · NA-E]`, `[B-08 · CORR]`; P3B-30 |
| M01-4.33 **[LATER]** (EG-16, revision 6) | **Seats by customer age.** Per plan using the seats form, a schedule `seats(k)` for ages k = 0 … N−1 months counted from the customer's first paid term start (the last value holds after N − 1), replacing the calendar series `seats_per_account(t)` for that plan: the bucket's term price is `price_per_seat × seats(k_b) × f_b`. New customers always land at `seats(0)`, so later sign-ups no longer inherit grown seat counts (M02 review #9). A change between ages is Expansion or Contraction MRR of the customers who stay. Changes take effect at each commitment end, as `price_change` (M01-4.32); seat true-ups in the middle of a commitment are contract modifications and stay [LATER] with them (O-32). Needs the bucket-age tracking of M01-4.25 (EG-13) and M01-4.31 (EG-14). Schedule values are values; choosing the seats form is the template's. **Fallback (V1):** seats fixed at landing plus EG-03's expansion % (§4.1.4d), with calendar seat growth labelled "applies to new customers too" (M02 S-X02) | `[B-22 · CONF · Skok]` (seats form); age schedule `[B-31 · NA-E]` as cohort churn `[H-19 · CONF · Later]` |

#### 4.1.4g Channel fee rate after 12 paid months **[SHOULD]**

New in revision 6 (M02 EG-14, M02 review #7). One `fee_rate` per channel cannot express Apple's standard subscription terms: "During a subscriber's first year of service, you receive 70% of the subscription price … After a subscriber accumulates one year of paid service, your net revenue increases to 85%" (Apple Developer, *Auto-renewable subscriptions*, read 23 Oct 2026 for M02; M02 BM-20). Members of the Small Business Program pay 15% throughout, so a founder below $1M of store proceeds does not need this; hence SHOULD.

**M01-4.31 [SHOULD].**
- *Knob.* Per channel of a subscription stream (§4.1.4a), an optional `fee_rate_after_12_paid_months` r₂ (a percent, any value spec). `null` means "same as `fee_rate`", so nothing changes for a model that leaves it blank. It is a **value**: any actor may set it (§9.6 MAY 1). The "$1M a year" programme switch stays a dated `step` on `fee_rate` (a value too).
- *Paid tenure.* Each customer bucket carries `paid_months_b(t)`: the whole months since the bucket's first **paid** term start. The clock starts when a customer first pays: on sign-up to a paying item, or on conversion out of a price-0 item (time in a free or trial item does not count: Apple excludes free trials from paid days, `reviews/M02-TRIAGE.md` #7). A plan move between paying items of the stream carries the clock with the customer (as `f_b` and the setup-fee schedule). A reactivated customer restarts at 0 (an engine convention, conservative because it charges the higher rate longer; Apple's rules for lapsed subscribers are UNVERIFIED, P3B-31). Opening buckets take an input `opening_paid_months` (conditionally required, M01-7.15b: only when r₂ is set on a channel whose share is above 0 and the stream has opening customers).
- *Rule.* For each term start of bucket b in month t through channel ch: `rate = r₂` if `paid_months_b(t) ≥ 12`, else `fee_rate`. `Fee_b,ch(t) = rate × gross billed_b,ch(t)`, posted per M01-4.34 (withheld: billing month) or §4.2 (charged: on collections, at the rate of the billing collected). A monthly customer pays the first rate on its first 12 bills and r₂ from the 13th; an annual customer pays the first rate on its first annual bill and r₂ on its first renewal (paid tenure 12 at that term start).
- *Refunds.* A reversed fee uses the rate charged on the refunded billing (§4.1.4a).
- *Output.* Fees per channel split by rate band, memo only (for M05 and the pack).

Sources: fee on gross collections per channel `[C-14 · NA-E]`; the two rates and the one-year threshold quoted from Apple's page above (VERIFIED in M02 for the rates; payout, refund and tax terms still P3B-10); tenure tracking on buckets is the `spread` primitive `[B-31 · NA-E]`. **Fallback while not built:** one rate, or a dated step to a blended rate entered by the founder (M02 S-P12). No golden value changes (G1 and G1-B2C leave r₂ blank). Proven by AC-66.

#### 4.1.5 `revenue.contract`: dated contracts and fixed-fee projects

A list of contracts, each with start date, term `n` months, value `V` (or a monthly fee), billing schedule (upfront, monthly, quarterly in advance, or dated milestones), renewal probability `p` and escalation `e` `[B-30 · CONF · IFRS 15.35, 18–21]`.

| Knob | Rule | Source |
|---|---|---|
| `recognition_profile` = `straight_line` **[MUST]** (default) | `V / n` per month from the start month, remainder in the last month | `[B-16 · CONF · IFRS 15.35(a), IE Ex. 18; SME3 23.66(c) "time elapsed"]`, `[A-28 · NA-U]` |
| `recognition_profile` = `percent_complete` **[MUST]** | **New in revision 2 (review M-9).** An entered cumulative % complete schedule `pc(t)`, non-decreasing, ending at exactly 100%: `Revenue(t) = V × (pc(t) − pc(t−1))`; the last month takes the rounding remainder. The schedule is an input (an output-method estimate by the founder) | `[B-15 · CONF · IFRS 15.39 "measuring the progress towards complete satisfaction"]`; the output/input-method paragraphs (IFRS 15.B14–B19) and SME3 23.66(a)–(b) were not quoted: **UNVERIFIED paragraph text, P3B-05** |
| `recognition_profile` = `on_milestone` **[MUST]** | Dated milestones with shares summing to 1: `Revenue(t) = V × Σ shares of milestones reached in t` | As above; "milestones reached" as an output method is in IFRS 15.B15, not quoted: **UNVERIFIED, P3B-05** |
| `recognition_profile` = `cost_to_cost` **[LATER]** | `pc(t) = cost incurred to date ÷ total expected cost` | P3B-05 |
| Over-time eligibility **[MUST]** | The engine does not test IFRS 15.35's criteria. Any profile other than point-in-time carries the label "assumes the contract qualifies for over-time recognition (IFRS 15.35)", on the component and on every pack that includes the stream. **Point in time (revision 4):** a founder whose contract does not qualify chooses `on_milestone` with one milestone of 100% at completion, which recognises the whole value at completion and carries no over-time label | `[B-15 · CONF · IFRS 15.35(a)]`; 35(b)–(c) not quoted (P3B-05) |
| Contract balance **[MUST]** | Per contract, `cumulative revenue − cumulative billing`: if negative, a **contract liability**; if positive, an **unbilled receivable** when only time stands before the invoice, or a **contract asset** when billing waits for a milestone or completion. A contract is presented as one net position, never both | `[B-17 · CORR · IFRS 15.105–108]` |
| Renewal **[MUST]** | At the end of term: a new contract of `V × p × (1 + e)` (expected value; p = 100% gives a deterministic renewal) | `[B-30 · CONF]` |
| Outputs **[MUST]** | `bookings` (contract value signed, at signing), `billings`, `revenue`, kept apart; `Billings − Revenue = ΔDeferred revenue − ΔUnbilled − ΔContract assets` | `[H-34 · CONF · a16z #1, #7]` |
| Onerous-contract loss **[LATER]** | Expected loss on a fixed-fee project recognised when foreseen | Not sourced (P3B-05) |

Worked vector (G3's project, §12.4): V = $90,000, % complete 20% / 30% / 30% / 20% over June–September 2027, billed 50% on signing (June) and 50% on completion (September) → revenue $18,000 / $27,000 / $27,000 / $18,000; end-June contract liability $27,000; end-July balance 0; end-August contract asset $27,000; end-September 0 after the final invoice.

Posting **[MUST]**: `bill_contract` (Dr Trade receivables / Cr Contract liabilities, or Cr Contract assets when the bill releases an asset; Cr Output VAT), `recognise_contract_revenue` (Dr Contract liabilities, or Dr Contract assets / Unbilled receivables / Cr Revenue – services).

#### 4.1.6 `revenue.capacity`: units × occupancy × rate **[SHOULD]**

`Revenue(t) = Units × Occupancy(t) × Rate_day × D(t)` (daily rate) or `× Rate_month` (monthly rate). Voids reduce occupancy (no revenue for unearned capacity); non-payment is a bad-debt expense, not a direct cost `[B-45 · CONF · IFRS 15.31, 47; IFRS 9.5.5.15]`. Occupancy ≤ 100% is a hard validation bound. For rooms, rentals, seats and machines. Fallback: `revenue.unit_sales` with a capacity cap. Hospital-specific capacity (beds by tranche, ARPOB) is template work after V1 (domain K).

#### 4.1.7 `revenue.linked` and `revenue.direct` **[MUST]**

- Linked: `Revenue(t) = p(t) × Revenue_source(t)`, the source chosen from the declared slot (a stream, a group or total revenue) `[B-06 · NA-E · LP §6.1 R3]`. The source is read as **net revenue (excluding VAT)**; the linked line's own VAT follows its `tax` status on top of that net (revision 6).
- Direct amount: the amount entered (constant, grid, growth with a seasonal index, or an annual total split by explicit weights, default flat), with the optional dated `uplift` (M01-2.13, revision 6) `[B-07 · NA-E]`, `[B-39 · NA-U]`. Labelled "top-down" so the founder can see it has no driver behind it. Never a hidden ramp (15MP anti-example). A direct stream per category is how the Supershop template enters category sales for value-mode inventory (§4.2.1).
- Tender mix: both types take the seven tender channels of §4.1.12 (revision 6, EG-18). Posting as §4.1.1.

**M01-4.38 [MUST] Amount basis of a direct line (revision 6, EG-23, M03 EG-R06 and finding F-2; clarification).** A direct amount is entered on the **price basis of the line's common `tax` knob** (§4.0), exactly as a unit-sales price (§4.1.1):
- *Excluding VAT* (generic pack default): the amount is net revenue; `Tax = round(Net × rate)` on top (M01-7.24a) `[E-19 · CONF · IFRS 15.47]`.
- *Including VAT* (BD pack default, because supplies are deemed VAT-inclusive): the amount is what the till shows; `Net = round(Gross ÷ (1 + rate))`, `Tax = Gross − Net` `[E-20 · CONF · VAT Act s.2(29), s.32(1)]`.
- Lines with VAT status `out_of_scope` or `exempt` have Net = Gross on either basis.
- The basis is a **value** (a setting of the line, like `price_basis`): any actor may set it. The resolved net amount is what every slot reads (`sales_source` of value-mode inventory, `opex.percent` bases, totals), so the basis never changes cost of sales, only how the typed number is read. Shown on the line as "amounts include VAT" or "amounts exclude VAT".

G2-V states its category sales as net and sets the basis to excluding (§12.4); its values are unchanged. Proven by AC-76.

**M01-4.37 [SHOULD] Transactions × basket (revision 6, EG-22, M03 EG-R05 and FD-R12 b).** A direct line may take the amount mode `transactions_x_basket`: `Amount(t) = Transactions(t) × basket(t) × basket_share(t)` per item, where `Transactions` is read through a declared slot `transactions` (a count-per-month variable with the same dimension, typically the template's `custom.input` of till bills per branch; same-item reading per M01-2.9), `basket` is money per transaction and `basket_share` is the line's share of the average bill. The result is on the line's amount basis (M01-4.38) and takes the uplift (M01-2.13). Choosing the mode and the `transactions` target is **wiring** (template preset or by hand, FD-33); `basket` and `basket_share` are values any actor may set. Shares across separate category lines are not a share vector of one instance and are not validated to sum to 1. Source: arithmetic `[B-07 · NA-E]`; the catalogue's footfall × conversion × basket form is K-17 `[GAP]`. **Fallback while not built:** the answer mapper writes amounts once from bills × basket, labelled "derived" (M03 FD-R12 a). Proven by AC-75.

**M01-4.42 [LATER] Returns on a direct line (revision 6, EG-28, M03 EG-R11).** `returns_rate` on `revenue.direct` lines that feed value-mode inventory: `NetRevenue = Amount_net × (1 − returns%)`; value-mode `COGS(t) = NetRevenue(t) × (1 − GM%)` on the kept sales, so returned goods never leave stock (the §4.1.1 returns convention: same month, restockable by default; non-restockable returns written down at cost). For the online branch item of M03 (FD-R11). Specified so the schema leaves room `[B-08 · CORR · IFRS 15.51, B21]`. Fallback: none in V1 (the M03 online item is SHOULD and carries "returns not modelled").

#### 4.1.8 `acquisition.channel`: where new customers come from

Spend is the input; new customers are the output; **CAC is never an input** anywhere in the schema `[B-24 · CONF · Skok "Startup Killer"; a16z #8]` (fixes PoC H-1, PoC C-5). One channel is driven by a budget, never by a budget and a CAC at once.

| Mode | Formula | Source |
|---|---|---|
| Paid, CPA **[MUST]** | `NewPaid_c(t) = Spend_c(t) / CPA_c` | `[B-24 · CONF]` |
| Paid, funnel **[MUST]** | `Spend_c / CPC_c × visit→signup × signup→paid` | `[B-24 · CONF]` |
| Free-to-paid with lag **[MUST]** | `NewPaid(t) = Σ_k Signups(t − k) × conv × lag_k`, `Σ_k lag_k = 1` | `[B-25 · NA-E]` |
| Organic **[MUST]** | `% × Base_open(t)`, the opening customer base chosen from the two candidates of M01-4.19: all users (price-0 plans included) or paying customers. In a stream with no price-0 plan both equal total opening customers (G1) | `[NA-E · engine convention, rev3 G1]` (review m-5); base candidates revision 5 (EG-02) |
| Entered **[MUST]** | `New_c(t)` = an input series in customers per month, entered with any value-spec kind that needs no slot (constant, grid, step, growth, ramp_linear, seasonal_index, annual_split). Fractional values allowed (FD-14). No spend knob; the instance posts nothing (the people who close the deals are in `people.team`). CPA is not computed: it is `null`, never 0 | `[NA-E · engine convention]` (revision 5, EG-01) |
| Referral **[SHOULD]** | `Σ_k New(t − k) × invites_per_user × invite_conv × cycle_k`, `Σ cycle_k = 1`, applied to **new** users only | `[B-26 · CONF · Skok "Viral Marketing"]` (fixes PoC M-1) |
| Sales capacity **[SHOULD]** | `Σ_reps Quota_month × ramp(months since start) × attainment / ACV_per_customer`. The default ramp is 0 during a cliff, then linear to 100% (an input curve, labelled as a convention) | `[B-28 · CONF · Skok SaaS Metrics 2.0]`; ramp shape `[NA-E]` (review m-5) |
| **Pipeline** **[SHOULD]** | **Moved here from M08 in revision 2 (review M-10a).** New opportunities `Opps(t)` are an input series (or SDR headcount × opportunities per SDR). `Won(t) = Σ_k Opps(t − k) × win_rate × cycle_k`, `Σ cycle_k = 1`. An **opening pipeline** of named deals by stage adds `Σ_deals p_stage × 1[expected close month = t]`. Won deals become new customers of a subscription stream or new contracts of `revenue.contract` (bookings = won × ACV). Memo output: weighted pipeline `= Σ open deals × ACV × p_stage`. Fallback: sales capacity or an entered new-customer series | `[B-29 · NA-U · catalogue cfo §6.4, §9.17; no originator found]` **UNVERIFIED, P3B-12**; lag convolution `[B-31 · NA-E]` |
| Saturation cap (all modes) **[SHOULD]** | `Headroom(t) = max(0, SAM × max_share − (Cust_open(t) − Churned(t)))`. If the channels' unconstrained new customers exceed the headroom, **each channel is scaled pro rata** by `Headroom ÷ Σ unconstrained`. Logistic option [LATER] | `[B-27 · NA-U · Bass (1969) not read]` (fixes PoC M-1); sharing rule NA-E (review M-12 #4) |

Pipeline vector: 10 opportunities created each month from January, win rate 25%, cycle weights 0 / 50% / 50% for 0, 1 and 2 months → won 0 in January, 1.25 in February, 2.5 from March onwards.

**M01-4.26 [MUST] Entered mode (revision 5, M02 EG-01, M02 FD-43).** Most early B2B founders know deals per month ("3 a month now, 8 a month in a year"), not win rates or quotas. A stream may link channels of any mix of modes, and `New(t) = Σ_c New_c(t)` over its linked channels, so an entered sales count combines with paid and organic channels. The series is an input: non-manual actors may set its values (§9.6 MAY 1), and it ranks 5–7 in §7.2, not 8 (it is not a computed driver). The saturation cap [SHOULD] treats an entered channel like every other mode. An entered instance has one link (`new_customers_from`) and no slot, so an instance added by a non-manual actor is fully wired by M01-9.12 rule (1) or (2). Every channel's outputs carry its mode, so M05 can decide whether entered customers count as "acquired through paid channels" for paid CAC `[H-15 · CORR · a16z #8]` (a metric decision, not the engine's).

**Outputs.** Every instance outputs `new_customers_c(t)` **[MUST]** and `spend_c(t)` **[MUST]** (0 for organic and entered channels).

**M01-4.27 [SHOULD] Funnel stage outputs (revision 5, M02 EG-09).** Memo series in count per month, fractional, never posted, for M05's funnel chart and B2C KPIs:
- Paid funnel: `Visits_c(t) = Spend_c(t) / CPC_c`; `Signups_c(t) = Visits_c(t) × visit→signup`; `New_c(t) = Signups_c(t) × signup→paid` `[B-24 · CONF]`.
- Free-to-paid with lag: `Signups(t)` (its input) and `Converted(t) = Σ_k Signups(t − k) × conv × lag_k` `[B-25 · NA-E]`.

Vector: spend 1,000, CPC 0.50, visit → sign-up 10%, sign-up → paid 5% → visits 2,000, sign-ups 200, new customers 10. A soft guardrail (§6.10) warns when a funnel channel's `signup→paid` is below 100% while the linked stream sends any share of new customers into a price-0 plan: the trial or free plan already converts those users, so conversion may be counted twice (PoC H-6). **Fallback while not built:** CPA mode, with the stage counts read from the plan roll-forward (M01-4.18).

**Posting** **[MUST]**: `accrue_expense` (Dr Marketing and advertising, function sales and marketing / Cr Trade payables), paid per the timing profile. Sales staff are a people component, not an acquisition cost here.

#### 4.1.8a Channel attribution through free and trial plans **[SHOULD]**

New in revision 5 (M02 EG-06). In B2C, a paid channel brings sign-ups into a free or trial plan, and they become paying later through plan moves. Without attribution, paid CAC (total S&M acquisition cost ÷ new customers acquired through paid channels, `[H-15 · CORR · a16z #8]`) and CPA by channel (`[B-24 · CONF]`, `[H-15 · CORR]`: channel spend ÷ channel-attributed customers) cannot be computed for B2C.

**M01-4.28 [SHOULD].** The stream carries, for every price-0 item i, the composition of its users by source s, where s is each linked channel, plus `opening` (users held at the start) and `reactivated`. Memo series only, never posted:

```
U_i,s(t)         = U_i,s(t−1) − Churned_i,s(t) − MovesOut_i,s(t) + New_s(t) × share_of_new_i (+ MovesIn_i,s from other price-0 items)
Churned_i,s(t)   = churn_i × Renewing_i,s(t);   MovesOut_i→j,s(t) = move_rate_i→j × Renewing_i,s(t)
Renewing_i,s(t)  = the users of source s whose term ended at t − 1 (per term cohort, as in §4.1.4; R = 1: all opening users)
NewPaying_s(t)   = Σ_{j paying} New_s(t) × share_of_new_j  +  Σ_{i price-0, j paying} MovesOut_i→j,s(t)
```

Churn and moves act on every source alike, so each source's share of a cohort is kept exactly. For a one-month trial, the converters attributed to a channel equal its sign-ups into the trial one month earlier × conversion. Check: `Σ_s NewPaying_s(t) = NewPaying(t)` (M01-4.18) in every month, within 1e-6 relative. The engine supplies the series; paid CAC and CPA are M05's. Crediting a converter to the channel that brought its sign-up (first touch) is a convention, **UNVERIFIED as a standard, P3B-28**, and labelled. **Fallback while not built:** M05 shows only blended CAC `[H-14 · CONF]` for streams with price-0 plans, and CPA "per sign-up".

#### 4.1.9 Principal or agent, per stream **[SHOULD]**

Whether a stream is reported **gross** (principal) or **net** (agent) is a conclusion from three questions, not a preference: Who is primarily responsible for the service? Who bears the inventory or service risk? Who sets the price? Gross only if the entity controls the service before it reaches the customer `[B-41 · CORR · IFRS 15.B34–B37; SME 23.4]`. The UI asks the three questions; the engine stores the answers and the resulting treatment. Answering them is a manual action or an AI action from the founder's own answers (they are input values). **Fallback while not built:** every stream is principal (gross), labelled.

| Treatment | Revenue | Partner share | Posting |
|---|---|---|---|
| Principal (gross) | Amount billed to the customer | Cost of sales | `invoice_sale`; `accrue_partner_cost` (Dr Cost of sales – services / Cr Payable to partners) |
| Agent (net) | Commission only | Pass-through liability; never revenue or expense | `invoice_agent_sale` (Dr Trade receivables gross / Cr Revenue – commissions / Cr Payable to partners / Cr Output VAT on the entity's own supply); `pay_partner` (Dr Payable to partners / Cr Cash) `[B-42 · CONF · IFRS 15.47]` |

Profit and cash are identical under both treatments; only revenue differs (metamorphic test M8, fixes PoC C-4). Marketplace GMV is a KPI, never revenue or MRR `[B-43 · CONF · IFRS 15.B36]`.

#### 4.1.10 `revenue.balance_yield` **[LATER]**

Income from a balance (loan books, assets under management) for later finance templates. Its full specification moved to §18.1 (review m-14). FD-32.

#### 4.1.11 `revenue.usage`: committed minimum plus overage **[SHOULD]**

New in revision 2 (review M-10b), built from catalogue B-05 and the B-46 correction.

| Knob | Rule | Source |
|---|---|---|
| `customers` | A declared link slot to a subscription stream's active customers per plan (or an entered series) | Engine |
| `committed_units`, `commit_fee` | Per customer per month: the units included in the commitment and the fee for them. Unused committed units lapse at month end (no rollover in V1) | `[B-46 · CORR · KBCM "committed annual recurring revenue"]` |
| `usage_per_customer` | Units used per customer per month (any value spec) | `[B-05 · CONF · IFRS 15.50–51, B16]` |
| `overage_price` | Flat, or tiers (B-05 tiers formula) | `[B-05 · CONF]` |
| Billing | Commitment billed with the subscription term or monthly; overage monthly in arrears (unbilled receivable for the month of use) | `[B-17 · CORR · IFRS 15.108]` |

```
CommitRevenue(t)  = Customers(t) × commit_fee                                  recurring = true  (counts in MRR)
OverageRevenue(t) = Customers(t) × max(0, usage − committed_units) × overage_price   recurring = false (excluded from MRR)
```

Vector: 10 customers, 1,000 committed units at $0.05 (fee $50), usage 1,300 units, overage $0.06 → commit revenue $500.00 (MRR), overage $180.00 (not MRR). With usage 800 the commit revenue is still $500.00 and overage 0. Posting: as §4.1.1 into Revenue – usage (4040). Rollover of unused commitments and breakage (IFRS 15.B44–B47) are [LATER], P3B-13. **Fallback while not built:** a usage line through `revenue.unit_sales` with `recurring = false`, and the commitment as a subscription plan.

#### 4.1.12 Tender channels on unit-sales and direct lines **[MUST]**

New in revision 6 (EG-18, M03 EG-R01, M03 finding F-1). G2 already relied on "60% cash, 40% card; card fee 1.5% of card collections, charged by the gateway; card settles in 2 days", but revision 5 had payment channels only on `revenue.subscription` (M01-4.20), and §4.2.2 sent unit-sales streams to `cost.per_unit`, which cannot express a % of card collections. A shop is paid in cash, by card, by wallet or QR, online and on account, each with its own fee and settlement days.

**M01-4.35 [MUST].**
- *Fixed list.* Every `revenue.unit_sales` and `revenue.direct` instance has exactly these seven tender channels, fixed by the type as M01-4.20 fixes the subscription channels: `cash`, `card` (card at the till), `mfs_qr` (mobile wallets and QR), `online_gateway`, `cash_on_delivery`, `customer_credit`, `other`. No operation adds, removes or reorders one (an unknown slug is `E_SCHEMA`); labels may be renamed (`mfs_qr` → "bKash"). A business that needs an eighth uses `other` or a second line.
- *Shares.* `tender_mix` is seven share values per dimension item (any value spec, so the mix may change by date), summing to exactly 1 in every month and item (M01-2.12, ID-X09). A share of 0 means off: the channel bills, collects and charges nothing, posts no lines and needs no settings (M01-7.15b). While every share is `null`, the line behaves exactly as before revision 6 (`credit_share` and the line's timing profile, M01-4.4), so existing models do not change. Once any share is entered, `null` shares count as 0 and `credit_share` must be blank (`E_SCHEMA`).
- *Settings per channel* (values, per item): `fee_rate` (% of the gross amount through the channel); `fee_mode` (*charged* by the provider, or *withheld* from the settlement); `settlement_lag` (a timing profile, §4.6; days convert by M01-4.2); `fee_vat`: a VAT rate on the fee (`null` = none), whether `fee_rate` *includes* that VAT or it is *on top*, and whether it is *creditable*. **Fixed by the type:** `cash` has no fee and settles in the sale month; `customer_credit` has no fee and uses the line's own timing profile and `bad_debt_rate` (M01-4.7). **No fee, lag or fee-VAT value ships** (M03 FD-R06).
- *Invoice.* `invoice_sale` posts each channel's share of the gross invoice (incl. VAT) to that channel's sub-account of Trade receivables (1100), per item, rounded once (M01-7.24b); the last channel per item takes the rounding remainder so the shares add back to the invoice exactly (M01-6.3).
- *Collection.* `collect_receivable` per channel per its settlement profile (M01-4.1 per-line weights and remainder rule). Bad debts arise only on `customer_credit` (M01-4.7).
- *Charged fee* (card terminals, most gateways): `cost.payment_fees` posts `Fee(t) = fee_rate × collections_ch(t)` (the gross amount collected through the channel that month) through `accrue_expense` (Dr Payment processing fees 6800, cost of sales by default `[C-01 · CONF]`; Dr Input VAT recoverable for creditable fee VAT / Cr Trade payables), then `pay_supplier` per its own timing (default: paid in the month, M01-4.11a).
- *Withheld fee* (QR and wallet providers that settle net): in the **sale month** (M01-4.34), `withhold_channel_fee` posts `fee_rate × gross amount invoiced through the channel` as Dr 6800 (and Dr Input VAT recoverable for creditable fee VAT) / Cr that channel's receivable; settlement collects the net receivable.
- *VAT on the fee.* Included: `FeeNet = round(Fee ÷ (1 + v))`, `FeeVAT = Fee − FeeNet`. On top: `FeeVAT = round(FeeNet × v)` (M01-7.24a). Creditable VAT is input VAT (1400); non-creditable VAT is part of the fee expense `[E-22 · CORR · IAS 2.11 by analogy; VAT Act s.46]`. Whether VAT on payment-service fees is charged and creditable for a VAT-registered shop is **UNVERIFIED (P3B-32)**; the setting exists so the founder can enter what the provider's invoice says.
- *Fixed fee per transaction* on tender channels: [LATER] (these lines have no count of charges; §4.2.2 stays subscription-only).
- *Who sets what (D9).* Shares and settings are **values**: any actor, including the AI, may set them (§9.6 MAY 1). No actor can add a channel. Which lines a `cost.payment_fees` instance reads is wiring (template preset or by hand).

Sources: fee per channel on gross collections, none on cash or credit `[C-14 · NA-E · "a contract fact of each gateway, not a standard"]` (fixes PoC M-4 for shops); cash/credit split `[F-03 · NA-E]`; settlement as a timing profile `[F-01 · NA-E]`, days to weights `[F-02 · NA-U]`; receivable roll-forward incl. fees withheld `[F-04 · CONF]`; share vectors `[B-13 · NA-E]`. Catalogue v1: NEW C-39 (extends C-14 and F-03). Proven by AC-70, which reproduces G2's July card values.

### 4.2 Direct cost components

| Type | Formula | Source |
|---|---|---|
| `cost.per_unit` **[MUST]** | `Cost(t) = DeliveredUnits(t) × UnitCost(t)` from a linked revenue component (no stock held) | `[C-03 · CONF · IAS 2.10]` |
| `cost.percent` **[MUST]** | `Cost(t) = p × Slot(t)`; the slot is total revenue, one stream, a group, or another cost. A detector warns when a cost that is normally fixed (rent, salaries, depreciation, interest) is entered as a % | `[C-02 · NA-E]`, `[C-06 · NA-E]` |
| `cost.per_customer` **[MUST]** | `Cost(t) = rate × (Cust_open(t) + Cust_close(t)) / 2`, where the customers are the base chosen from the two candidates of M01-4.19 (all users, or paying customers; revision 5, EG-02) | `[C-04 · NA-E]` (fixes PoC M-6, PoC H-5) |
| `cost.payment_fees` **[MUST]** | `Fee(t) = rate_channel × gross collections through that channel(t)`, including partner shares collected on agent streams; excluding bank-transfer streams. Store channels withhold their fee (§4.1.4a), in the billing month (M01-4.34). Reads the subscription channels (M01-4.20) and, from revision 6, the tender channels of unit-sales and direct lines (M01-4.35; no fee on `cash` and `customer_credit`). A fixed fee per billing event is **[SHOULD]** (§4.2.2) | `[C-14 · NA-E]` (fixes PoC M-4) |
| `cost.partner_share` **[SHOULD]** | Principal streams only (§4.1.9) | `[B-41 · CORR]` |
| `cost.inventory` **[MUST]** | §4.2.1 | `[F-10 · CONF · IAS 2.9, 25, 34]` |

**What counts as cost of sales:** a cost that would not exist if nothing were sold or delivered; for SaaS, hosting, third-party APIs, payment and store fees, customer support and partner payouts on gross streams `[C-01 · CONF · IAS 1.103; IFRS 18.82(a); a16z #3]`. The classification is the component's `function` knob; there is exactly one gross-profit definition, used by every view `[C-07 · CONF]` (fixes PoC M-5, PoC C-3).

**Posting** **[MUST]** (all non-inventory direct costs): `accrue_expense` (Dr the nature account with function = cost of sales; Dr Input VAT recoverable if creditable / Cr Trade payables, or Accrued expenses when no invoice is expected), then `pay_supplier` per the timing profile.

#### 4.2.1 `cost.inventory`: stock-driven cost of goods sold

Two modes. **Units mode** runs per product item in units with FIFO cost layers. **Value mode** (new in revision 2, review M-8a) runs per category item in money, the way a supershop plans thousands of items. FD-35 sets which mode the Supershop template uses by default. "Per product item" and "per category item" describe the usual layout; both modes run per item of **whatever single dimension** the instance has, for example one value-mode instance per category on the `branch` dimension (M01-2.9a, revision 6).

**Units mode** **[MUST]**

| Knob | Rule | Source |
|---|---|---|
| `unit_cost` **[MUST]** | money/unit, excluding creditable VAT; may change over time. Exposed as the declared slot `unit_cost` for markup pricing (§4.1.1) | `[C-03 · CONF · IAS 2.10]` |
| `purchase_method` = months of cover **[MUST]** (default) | `if Inv_open − Use(t) < M × Use(t) then Buy(t) = max(MinOrder, M × Use(t) − (Inv_open − Use(t))) else 0` | `[F-11 · NA-U · LivePlan worked example: opening $4,000, usage $1,000/month, 3 months' cover, $1,500 minimum → month 1 buy 0, close $3,000; month 2 buy $1,500, close $3,500]` (citation corrected in revision 2, review M-2) |
| `purchase_method` = forward cover **[SHOULD]** | Cover over the next M months' usage, for seasonal lines | `[F-11 · NA-U]` |
| `purchase_method` = min/max **[SHOULD]** | `if Stock < DropBelow then Buy = max(Max − Stock, MinOrder)` | `[F-12 · NA-U · Brixx]` |
| `purchase_method` = manual **[MUST]** | Purchases entered | Engine |
| `sales_cap` **[MUST]** | `Delivered(t) = min(Demand(t), Inv_open(t) + Buy(t))`; a stock-out is reported as unmet demand | `[B-44 · NA-E]` |
| `shrinkage_basis` + rate **[MUST]** | **% of stock** (as revision 1): `WriteOff(t) = w × (Inv_open + Buy − Use)`; or **% of sales** (new): `WriteOff(t) = s × Delivered(t)` units. Taken from the oldest stock (an engine convention consistent with FIFO, NA-E). Expensed in the period. Not repurchased unless `auto_repurchase` is on | `[F-13 · CONF · IAS 2.6, 28, 34]`; %-of-sales basis `[NEW F-17 · NA-U]` **UNVERIFIED, P3B-07**; oldest-stock rule NA-E (review m-5) |
| `auto_repurchase` **[SHOULD]** | Buys back the written-off units in the same month | `[F-13 · CONF]` (catalogue option) |
| `cost_formula` = FIFO **[MUST]** (default) | Opening stock used first, cost layers by purchase month | `[F-10 · CONF · IAS 2.25]` |
| `cost_formula` = weighted average **[SHOULD]** | Option, labelled | `[F-10 · CONF · IAS 2.25]` |
| `supplier_terms` **[MUST]** | Timing profile for purchases. By date: [SHOULD] (M01-4.40) | `[F-06 · CONF · IAS 37.11(a)]` |
| `opening_stock` **[MUST]** | Units and cost per layer | `[G-18 · NA-E]` |

**Order of steps in a month, units mode (revision 4).** The rows above are evaluated in this fixed order, which removes the loop between purchases and sales:

```
1. Use(t)       = Demand(t) × (1 − returns%)                 pre-purchase demand in kept units; never Delivered(t)
2. Buy(t)       = purchase rule applied to Inv_open(t) and Use(t)          (months of cover, min/max or manual)
3. Available(t) = Inv_open(t) + Buy(t)
4. Delivered(t) = min(Demand(t), Available(t) / (1 − returns%))    kept units = Delivered × (1 − returns%); unmet demand reported; returns% < 100% (E_RANGE)
5. Shrink(t)    = % of stock: w × (Available(t) − kept units)
                  % of sales: min(s × kept units, Available(t) − kept units)        taken from the oldest layers
6. Inv_close(t) = Available(t) − kept units − Shrink(t)                  ≥ 0 by construction (ID-X07)
```

With `returns% = 0` this reproduces G2's July values: fresh demand 8,000 units, cover 0.25 → `Buy = 0.25 × 8,000 − (0 − 8,000) = 10,000`; available 10,000; delivered 8,000; shrinkage 2% × 2,000 = 40; closing 1,960. Grocery: buy 40,000, closing 20,000. Household: buy 12,500, closing 7,500.

**Value mode (retail method)** **[MUST]**

| Knob | Rule | Source |
|---|---|---|
| `sales_source` **[MUST]** | Declared slot: the net (ex-VAT) sales of one revenue stream per category item, usually a `revenue.direct` line per category | Engine |
| `gross_margin` GM% **[MUST]** | Per category, may change by date. If the category's price uses a markup, `GM% = markup / (1 + markup)` | `[NEW F-16 · NA-E · arithmetic]` |
| `cover_days` **[MUST]** | Target closing stock in days of cost of sales | `[F-11 · NA-U]` (cover in days rather than months) |
| `cover_basis` **[SHOULD]** (revision 6, EG-21) | `current_month` (default; the formula below) or `next_month` (M01-4.36) | `[F-11 · NA-U · Brixx "cover sales in advance"]` |
| `pre_opening_purchase_months` **[SHOULD]** (revision 6, EG-27) | 0 (default) or 1 per item (M01-4.41) | NA-E |
| `shrinkage` **[MUST]** | % of net sales, measured at cost. (% of stock is [LATER] in value mode, because it would make purchases depend on themselves) | `[NEW F-17 · NA-U]` **UNVERIFIED, P3B-07** |
| `min_order_value` **[SHOULD]** | As MinOrder, in money | `[F-11 · NA-U]` |
| `supplier_terms`, `opening_stock_value` **[MUST]** | As units mode, in money | `[F-06 · CONF]`, `[G-18 · NA-E]` |

```
COGS(t)          = NetSales(t) × (1 − GM%(t))
Shrink(t)        = s × NetSales(t) × (1 − GM%(t))
Target_close(t)  = cover_days × COGS(t) / D(t)
Purchases(t)     = max(0, Target_close(t) + COGS(t) + Shrink(t) − Inv_open(t))
Inv_close(t)     = Inv_open(t) + Purchases(t) − COGS(t) − Shrink(t)          (never negative, ID-X07)
```

- *Basis.* Measuring cost of sales from sales value and the margin is the **retail method**. IAS 2.21–22 permit it, and for the V1 framework IFRS for SMEs 13.16 permits "the retail method" for convenience when the result approximates cost (paragraph cited by the multi-AI review from the IFRS Foundation's Module 13; the text was not quoted here: **UNVERIFIED, P3B-06**). The cost formula is in effect a weighted average per category, which IAS 2.25 allows `[F-10 · CONF · IAS 2.25]`; losses are expensed in the period `[F-13 · CONF · IAS 2.34]`.
- *One cost formula for similar goods (revision 4).* IFRS for SMEs 13.18 requires the same cost formula for inventories of a similar nature and use (paragraph cited by the review; UNVERIFIED, P3B-06). Value mode is effectively weighted average, units mode defaults to FIFO. When one model uses both modes, a [MUST] soft guardrail warns: "units mode (FIFO) and category value mode (weighted average) are both used; if the goods are similar, use weighted average in units mode". Once units-mode weighted average ([SHOULD]) ships, it becomes the default for units-mode items in a model that also uses value mode.
- *What it does not do.* No unit counts, no FIFO layers, no stock-out cap (a warning fires if `Inv_open + Purchases < COGS + Shrink`, which cannot happen with a target ≥ 0 but guards imported openings).
- *Vector.* Net sales 1,000, GM 30%, cover 31 days in a 31-day month, opening 0 → COGS 700, target 700, purchases 1,400, closing 700. Next month (30 days, same sales) → purchases 700.

**M01-4.36 [SHOULD] Cover on next month's cost of sales (revision 6, EG-21, M03 EG-R04).** Shops buy before a festival, not in it. With `cover_basis = next_month`: `Target_close(t) = cover_days × COGS(t + 1) ÷ D(t + 1)`; the last month of the horizon uses its own `COGS(t)` and `D(t)`. Every other line of the value-mode formula is unchanged. Allowed only when the `sales_source` is a `revenue.direct` line, whose net sales are resolved inputs (§7.1 step C), so reading month t + 1 creates no cycle; any other source is `E_SCHEMA` ("next-month cover needs a direct sales line"). An actual for month t + 1 is used when it exists (data wins, M01-3.27). The basis is a value any actor may set. Source `[F-11 · NA-U]`. **Fallback while not built:** a step on `cover_days` in the month before each festival (M03 SH-I03). Proven by AC-74.

**M01-4.40 [SHOULD] Supplier terms by date (revision 6, EG-25, M03 EG-R08).** `supplier_terms` may take a `step` value spec whose values are timing profiles: a different profile from a date, or for listed purchase months. Each month's purchases are paid by the profile in force **in the purchase month** (later changes never move an earlier invoice). The profiles are values any actor may set. Source `[F-06 · CONF · IAS 37.11(a)]`, `[F-01 · NA-E]`. **Fallback while not built:** one profile; M03's detector drops its "longer pre-Eid credit" fix. Proven by AC-78.

**M01-4.41 [SHOULD] Pre-opening stock purchase (revision 6, EG-27, M03 EG-R10).** In value mode an item's first purchase otherwise lands in the month its sales start, because the target follows that month's cost of sales. With `pre_opening_purchase_months = 1` on an item whose first month with net sales above 0 is s (s ≥ 1): `Purchases(s − 1) = Target_close(s)` (computed on the basis in force), so `Inv_open(s) = Target_close(s)`, and month s buys `max(0, Target_close(s) + COGS(s) + Shrink(s) − Inv_open(s))` as usual. The pre-opening purchase follows the supplier terms of month s − 1 and posts through `purchase_inventory`; the item counts as active for inventory from s − 1. If s = 0, the option has no effect and the stock belongs on the opening balance sheet (M01-6.13); the receipt says so. A value any actor may set. Source NA-E (arithmetic). **Fallback while not built:** labelled "opening stock bought in the opening month". Proven by AC-80.

**Consignment stock** **[LATER]**: sale-or-return stock the shop does not own is not an inventory asset; each sale is assessed as principal or agent (§4.1.9) `[B-41 · CORR]`; its application to consignment was not sourced (P3B-06).

Roll-forward per item or category: `Inv_close = Inv_open + Purchases − COGS − Write-offs` (ID-08). Inventory may never go negative (ID-X07).

**Posting**

| Rule | Dr | Cr |
|---|---|---|
| `purchase_inventory` **[MUST]** | Inventories (cost + any non-creditable VAT); Input VAT recoverable (creditable part) | Trade payables |
| `cost_of_sale_inventory` **[MUST]** | Cost of sales – goods (FIFO cost of units delivered, or value-mode COGS) | Inventories |
| `write_down_inventory` **[MUST]** | Inventory write-downs (function cost of sales; nature "write-downs of inventories"); used for shrinkage | Inventories |

#### 4.2.2 `cost.payment_fees`: fixed fee per billing event **[SHOULD]**

New in revision 5 (M02 EG-08). Card processors usually charge a percentage **plus** a fixed amount per charge; the percentage alone understates fees on low-priced plans.

**M01-4.29 [SHOULD].** Each subscription channel except `bank_transfer` takes an optional setting `fee_per_billing_event` (money per charge, in the channel's fee currency; `null` counts as 0, M01-7.12). For a subscription stream, per plan item i and channel ch:

```
BillingEvents_i,ch(t) = TermStarts_i(t) × share_ch(t)        for items with Billings_i(t) > 0; 0 for price-0 items
FixedFee_i,ch(t)      = fee_per_billing_event_ch × BillingEvents_i,ch(t)
Fee_i,ch(t)           = rate_ch × gross collections_i,ch(t) + FixedFee_i,ch(t)
```

- A setup fee is charged with the first term, so it adds no billing event. Fractional events follow fractional customers (FD-14).
- The fixed part posts with the same rule as the channel's percentage fee: `accrue_expense` then `pay_supplier` when the gateway charges it, `withhold_channel_fee` when the channel withholds it (§4.1.4). Function cost of sales by default `[C-01 · CONF]`. One line per (plan item, channel) per month, rounded once (M01-7.24b).
- The fixed part is **never reversed on refund** (labelled "fixed fee not refunded"). Whether processors return it is a contract fact: **UNVERIFIED, P3B-22** (card and gateway fees, `M02-saas-template.md` §12.4).
- Other revenue types have no count of charges, so the fixed fee is offered on subscription streams only. Unit-sales and direct lines carry a **percentage** fee per tender channel (§4.1.12, revision 6); a fixed amount per transaction on them is [LATER]. (Revision 5 said a unit-sales stream "uses `cost.per_unit` instead"; that could not express a % of card collections and is withdrawn, M03 finding F-1.)

Sources: fees per channel on gross collections `[C-14 · NA-E · "a contract fact of each gateway, not a standard"]`; the fixed part is the same arithmetic, NA-E. No rate ships (M02 BM-19). G1 sets no fixed fee, so G1's payment fees (841.41 in January 2027) are unchanged. **Fallback while not built:** a fixed amount as `opex.fixed` with function cost of sales, or folded into the percentage.

### 4.3 Operating expense components

| Type | Formula | Source |
|---|---|---|
| `opex.fixed` **[MUST]** | Amount by frequency (per month, quarter, year, or one-off), active between dates. **Recognition** spreads a quarterly or annual amount evenly over the months it covers; **payment** may be a lump in the payment month or follow terms, shown separately | `[C-08 · NA-E]`, `[A-19 · CONF · IAS 1.27–28]` |
| Day-weighted option **[MUST]** | `monthly(t) = annual × D(t) / Σ D(covered months)` for daily-accruing contracts (rent, insurance) | `[A-18 · NA-U · amended]` |
| Paid in advance **[MUST]** | `Prepaid_close = open + paid in advance − expensed`; `Expense(t) = amount / n` over covered months | `[C-13 · CONF · IAS 1.27–28]` |
| `opex.percent` **[MUST]** | `p × Slot(t − lag)`, slot = a revenue base. If the base depends on this spend (a loop), the engine uses `lag = 1` and says so | `[C-02 · NA-E]`, `[C-09 · NA-E]` |
| `opex.per_head` **[MUST]** | `rate × Headcount(t)` (month-end headcount) | `[C-05 · NA-E]`, `[C-17 · NA-U]` |
| `opex.per_customer` **[MUST]** | As `cost.per_customer`, on either base of M01-4.19 (revision 5) | `[C-04 · NA-E]` |
| `opex.step` **[MUST]** | `Cost(t) = ceil(Driver(t) / capacity_per_step) × cost_per_step` | `[C-10 · NA-U · CIMA definition not read]` |
| Per new hire **[MUST]** | `amount × new_hire(e, t)`; laptops above the capitalisation threshold go to assets | `[C-33 · NA-E]` |
| Inflation and escalation **[SHOULD]** | `Cost(m, Y) = Cost(m, Y − 1) × (1 + inflation_Y)` from the first month of the second fiscal year or the line's anniversary month. Bangladesh rates are a sourced input (BBS CPI 8.34%, Sep 2026), never a hidden constant. Fallback: `step` value specs | `[C-11 · CONF · BBS release]` (fixes PoC M-6) |
| Foreign-currency line **[MUST]** | `Cost_functional(t) = Cost_foreign(t) × FX_avg(t)` | `[C-12 · CONF · IAS 21.21–22]` |
| Development cost **[MUST]** | Salaried developers are people; outsourced development is a separate vendor line; maintenance is an explicit line or a % of cumulative development spend. All expensed in V1; packs carry "Development costs are expensed. Under IAS 38.57 some may qualify for capitalisation; this model does not assess that" | `[C-15 · CORR · IAS 38.57]` (fixes PoC H-4, PoC H-14) |
| Pre-operating costs **[MUST]** | Expensed as incurred, never capitalised in the books | `[D-16 · CONF · IAS 38.69(a); IAS 16.19(a)]` |

**Posting** **[MUST]**: `accrue_expense` (Dr nature account with function tag; Dr Input VAT recoverable if creditable / Cr Trade payables or Accrued expenses); `prepay_expense` (Dr Prepayments / Cr Trade payables or Cash); `amortise_prepayment` (Dr expense / Cr Prepayments); `pay_supplier` (Dr Trade payables / Cr Cash).

### 4.4 People components

Two forms share one type, `people.team`: a **roster** (named rows with start and end dates; placeholders for planned hires) and **group roles** (headcount or FTE by period). A planned hire that joins replaces its placeholder `[C-22 · NA-E]`. A roster row is a row of an existing instance, so adding a hire is an ordinary input change (§9.6).

**Core knobs**

| Knob | Rule | Source |
|---|---|---|
| Active flag **[MUST]** | `active(e, t) = 1[start_e ≤ end of t and (end_e = null or end_e ≥ start of t)]`. KPI headcount = active on the last day of the month (option: anyone employed during the month) | `[C-17 · NA-U · FMC]` (fixes PoC H-13) |
| FTE **[MUST]** | `Pay(t) = FTE(t) × full-time salary`; part-time is a fractional FTE at the full-time rate | `[C-18 · NA-E · LP]` |
| Salary and proration **[MUST]** | Full month `= annual / 12` or the monthly rate; start and leaving months prorated by calendar days (or the 30-day option, M01-3.22) | `[C-19 · CONF · IAS 19.11; BLA s.122]` |
| Hourly pay **[MUST]** | `rate × hours(t)` | `[C-20 · NA-E]` |
| Annual increment **[MUST]** | From the increment month: `Salary_Y = Salary_{Y−1} × (1 + raise_Y)`; default month = first month of the fiscal year | `[C-21 · NA-U · no statute]` |
| Employer burden **[MUST]** | `burden% × wages`, staff only (contractors carry none, §4.4.1). **No silent default**: a template may propose a sourced value; Bangladesh has no employer social-security levy, so BD models use itemised items | `[C-23 · CONF · PwC: "Social security is not mandatory in Bangladesh"]` |
| Itemised employer costs **[MUST]** | Each `p × wages` or `amount × headcount` | `[C-24 · CONF · BLA s.264; IAS 19.51]` |
| Burden follows the wage **[MUST]** | Direct staff and their burden → cost of sales; others → operating expenses | `[C-28 · CONF · IAS 2.12; IFRS 18.78]` |
| Capacity-driven headcount **[MUST]** | `HC(t) = ceil(Driver(t) / units_per_head)` (whole people by default; fractional FTE option), optional decaying ratio. Kept as MUST although the review's cut line lists it as SHOULD, because G1's support team and PoC C-5's fix depend on it. **MUST driver candidates (revision 5, EG-02):** average paying customers or average all users of a subscription stream (M01-4.19); `demand_hours` of a billable-hours stream (§4.1.3, SHOULD) | `[C-31 · NA-E]`, FD-14 (fixes PoC C-5, PoC H-13) |
| Capacity driver candidates **[SHOULD]** | **M01-4.30 (revision 5, M02 EG-10).** The driver slot also declares: `MRR_close(t)` (money); `NewMRR(t)` (money per month); `NewPaying(t)` and `NewUsers(t)` (customers per month, M01-4.18). `units_per_head` carries the driver's unit per person ("one support person per 400 paying customers", "one engineer per $25,000 of MRR", "one SDR per $5,000 of new MRR"); a mismatch is `E_UNIT`. Choosing the driver is wiring (template preset or by hand, FD-33); non-manual actors set `units_per_head`. The slot declares `lag` (0 by default); a same-month cycle (a driver that depends on this team's own output, for example new customers from a sales-capacity channel staffed by the same team) is `E_CIRC` until a person sets lag = 1. Fallback: the MUST candidates, or headcount entered by hand | `[C-31 · NA-E · catalogue: Causal "1 engineer per $25k MRR", "1 support per 16 customers"]` |
| Hiring lead time **[SHOULD]** | A role needed at T starts at `T − lead`; salary before T is shown as pre-opening cost | `[C-32 · NA-E]` |
| Performance bonus **[MUST]** | `bonus% × salary earned in the plan year × eligibility` (eligible = tenure ≥ threshold, measured on the first day of the bonus month); accrued monthly as `bonus% × salary earned that month` for staff who will be eligible; cash in the bonus month | `[C-29 · CONF · IAS 19.19–20]`; base wording fixed in revision 2 (review M-12 #8) |
| Sales commission **[MUST]** | `rate × deal value` or `% × revenue of a stream`; **expensed when incurred** (deal closes); paid `delay` days after close. **Framework-conditional label (review M-5):** under IFRS for SMEs (the V1 framework) the pack says "Commissions are expensed as incurred. Whether IFRS for SMEs (3rd ed.) Section 23 requires capitalising the costs of obtaining a contract was not verified (P3B-03)". Under full IFRS ([LATER], FD-27) a contract longer than 12 months raises "commission capitalisation required under IFRS 15.91; not modelled" | `[C-30 · CORR · IFRS 15.91–94]` (sources-B-C-H) |
| Payroll cash timing **[MUST]** | Salary paid in month `t + delay_s` (default same month; "+1 month, by the 7th working day" is lawful in Bangladesh); levies at `t + delay_b` | `[C-34 · CONF · BLA s.123(1)]` |

#### 4.4.1 Contractors **[MUST]**

New in revision 2 (review M-9, task item 2). A contractor line is part of `people.team` (so it can add billable capacity) but posts as a supplier cost.

| Item | Rule | Source |
|---|---|---|
| Pay basis | Monthly fee, hourly rate × hours, or a per-project amount (any value spec) | `[C-20 · NA-E]` |
| Not an employee | No burden, performance bonus, festival bonus, PF, gratuity or WPPF; excluded from employee headcount (shown separately as contractor FTE) | `[C-23 · CONF · catalogue "contractors carry 0"; PwC]` |
| Invoiced cost | Posted to Trade payables (not Accrued payroll) and paid on supplier terms; input VAT if the contractor charges it | `[F-06 · CONF · IAS 37.11(a)]` |
| Function and nature | Cost of sales when delivering billable work (default for a billable contractor), otherwise by function; nature "other" (outsourced services), never "staff" | `[C-01 · CONF]`, `[C-28 · CONF · IFRS 18.78]` |
| Billable capacity | A contractor flagged billable adds `FTE × hours_per_FTE` to its role item's billable-hours capacity (§4.1.3) | `[B-04 · CONF]` |
| Withholding | TDS and VDS on contractor payments in Bangladesh are [LATER] with E-28 | `[E-28 · CONF · Later]` |
| Employee or contractor | A legal classification the founder makes; the Labour Act's "worker" definition was not checked: **UNVERIFIED, P3B-14** | — |

Posting: `accrue_contractor_cost` **[MUST]** (Dr Cost of sales – services and partner costs, or Professional fees / Cr Trade payables), then `pay_supplier`.

**Bangladesh statutory items (configurable; parameters live in the BD rule pack)**

| Item | Rule | V1 default | Source |
|---|---|---|---|
| Festival bonus **[MUST]** | Two festivals a year; payment months are inputs. `Bonus_cash(e, f) = k × Basic_e × eligible(e, f)`, with `0 ≤ k ≤ 1` (legal maximum one month's basic; default 1.0) and `eligible = 1[continuous service ≥ 12 months at the festival date]`. `Basic = basic_share × gross` (founder input; no default). Scope: all staff by policy (the statute covers "workers"). **Accrual:** each expected bonus is accrued evenly over the 12 months ending in its payment month, for employees who will be eligible; trued up at payment; reversed for leavers | **On** for BDT models (FD-18) | `[C-26 · CORR · Labour Rules 2015 r.111(5); IAS 19.19–20]` |
| WPPF size detector **[SHOULD]** | When a BD company's paid-up capital ≥ ৳1 crore or permanent assets ≥ ৳2 crore at year end, warn "WPPF applies to this company but is not modelled in V1" | On | `[C-27 · CORR · BLA s.232(1)]` |
| Provident fund **[LATER]** | `employer% × basic`, with 7% ≤ employer% ≤ 8% where a fund exists; for permanent workers after one year; paid monthly to the fund (defined contribution) | — | `[C-24 · CONF · BLA s.264(9); IAS 19.51]`, `[C-27 · CORR]`; 2026 amendment UNVERIFIED (FD-31 a) |
| Gratuity **[LATER]** | Statutory floor: 30 days' **last-drawn wages** per completed year (service over 6 months counts as a year), 45 days per year after 10 years. Accounting: a labelled simplified accrual (obligation = days × last wage / 30 × years of service; the ÷30 daily rate is a convention, NA-U), not the projected unit credit method | — | `[C-27 · CORR · BLA s.2(10); IAS 19.67; SME 28.19 simplification]` (FD-31 a) |
| WPPF **[LATER]** | Applies when, at fiscal year end, paid-up capital ≥ ৳1 crore **or** permanent assets ≥ ৳2 crore. `WPPF = 5% × net profit before WPPF and before tax` (default; closed form, no loop); alternative "after WPPF" reading `= P × 5/105`. Zero in loss years. Paid within 9 months of year end. Tax deduction capped at 5% of disclosed net business profit | — | `[C-27 · CORR · BLA ss.231(f), 232(1), 234(1)(b); ITA s.49(u)]`; base reading UNVERIFIED (O-09) (FD-31 a) |
| Salary withholding (TDS) **[LATER]** | Cash-timing effect only | — | `[C-35 · CONF · ITA ss.86, 146]` |

FD-31 option (a) (recommended in revision 2, review M-13): festival bonus in V1; PF, gratuity and WPPF in V1.x. Their posting rules and accounts stay in the schema so they can be added without a migration.

**Outputs:** `headcount_month_end`, `contractor_fte`, `fte`, `new_hires`, `wages`, `employer_costs`, `bonuses`, `commissions`, `employee_benefits_total` (by nature, for the expense note), cost by function.

**Posting**

| Rule | Dr | Cr |
|---|---|---|
| `accrue_salary` **[MUST]** | Employee benefits – salaries (function tag) | Accrued payroll |
| `accrue_employer_cost` **[MUST]** | Employee benefits – employer contributions | Accrued payroll |
| `accrue_bonus` / `pay_bonus` **[MUST]** | Employee benefits – bonuses / Bonuses payable | Bonuses payable / Cash |
| `accrue_commission` **[MUST]** | Employee benefits – commissions (sales and marketing) | Accrued payroll |
| `pay_salary` **[MUST]** | Accrued payroll | Cash |
| `accrue_contractor_cost` **[MUST]** | Cost of sales – services, or Professional fees | Trade payables |
| `accrue_pf` / `pay_pf` **[LATER]** | Employee benefits – employer contributions / PF payable | PF payable / Cash |
| `accrue_gratuity` / `settle_gratuity` **[LATER]** | Employee benefits – gratuity / Gratuity provision | Gratuity provision / Cash |
| `accrue_wppf` / `pay_wppf` **[LATER]** | WPPF expense / WPPF payable | WPPF payable / Cash |

Accrued payroll roll-forward: `Accrued_close = open + expense recognised − paid` `[F-07 · CONF · IAS 37.11(b)]`.

### 4.5 Asset components

Type `asset.ppe`, one instance per asset or asset class purchase; `asset.existing` for assets held at the opening date; `asset.deposit` for refundable deposits (§4.5.1).

| Knob | Rule | Source |
|---|---|---|
| `class` **[MUST]** | Land, buildings, plant and machinery, IT equipment, furniture and fittings, vehicles, other. Each class maps to a BD tax-depreciation class (§4.8.3) | `[D-07 · NA-U]`, `[E-15 · CORR]` |
| `cost` **[MUST]** | Purchase price + directly attributable costs + non-refundable taxes, less trade discounts. Capex is always an explicit input, never a % of operating cost | `[D-01 · CONF · IAS 16.7, 16.16; SME 17.10]` (fixes PoC C-1, PoC C-2) |
| `capitalisation_threshold` **[MUST]** | Per class, model-level policy input; below it, the purchase is expensed | `[D-01 · CONF · IAS 16.9]` |
| `available_for_use` **[MUST]** | Depreciation starts on this date (default = purchase date), prorated by days; continues while idle; stops at derecognition | `[D-02 · CONF · IAS 16.55; SME 17.20]` |
| `method` = straight line **[MUST]** | `Dep(t) = (Cost − Residual) / (Life × 12)`, rounded per month, until NBV = Residual. A prorated first month means the schedule ends on the day before the same date `Life` years later (15 Feb 2027 → 14 Feb 2030), and **the month in which NBV reaches residual takes the rounding remainder** (review M-12 #3) | `[D-03 · CONF · IAS 16.6, 50, 53, 62; Excel SLN]`; remainder `[A-28 · NA-U]` |
| `method` = % of cost **[SHOULD]** | `(Cost − Residual) × rate / 12` (same as straight line with `Life = 1/rate`) | `[D-04 · CORR · IAS 16.53, 73(c)]` |
| `method` = reducing balance **[SHOULD]** | `Dep(t) = min(rate × NBV_open(FY(t)) / 12, NBV_open(t) − Residual)`, the annual rate applied to the fiscal year's opening book value, first year prorated by months in service | `[D-05 · CORR · IAS 16.62; Excel DB/DDB]` |
| `residual_value` **[MUST]** | Default 0 | `[D-03 · CONF]` |
| Not depreciated **[MUST]** | Only for land (except quarries and landfill), assets not yet available for use, or residual ≥ NBV. Any other "do not depreciate" request is a validation warning. Land and buildings bought together are split | `[D-06 · CORR · IAS 16.54, 55, 58]` |
| `useful_life` **[MUST]** | Per-class defaults with source labels "UNVERIFIED for Bangladesh — reference: India Companies Act 2013 Sch. II" (buildings 60, medical/other equipment 13–15, servers 6, end-user IT 3, furniture 10, vehicles 8 years). Never taken from tax depreciation rates | `[D-07 · NA-U · IAS 16.51, 57 (mechanism)]` |
| `components` **[MUST]** | Significant parts with different lives are separate instances | `[D-12 · CONF · IAS 16.43; SME 17.16]` |
| `disposal` **[MUST]** | Disposal date and net proceeds (or "sell at NBV"). **The disposal date is the first day the asset is no longer in service** (M01-3.20), so depreciation runs to the day before. `Gain/Loss = net proceeds − NBV at the disposal date`; in profit or loss as other operating income/expense, never revenue; proceeds in investing cash flow; the gain is removed from operating cash flow in the indirect method | `[D-09 · CONF · IAS 16.67, 68, 71; IAS 7.14, 16(b)]`; date convention NA-E (review M-12 #9) |
| `write_off` **[MUST]** | `Loss = NBV`, no cash. Impairment is [LATER] | `[D-10 · CONF · IAS 16.67(b), 71; IAS 36.59]` |
| `asset.existing` **[MUST]** | Original cost, accumulated depreciation and remaining life; `Dep = (NBV − Residual) / remaining months`. The recomputed figures are checked against the founder's numbers | `[D-11 · CONF · IAS 16.51, 73(d)]` |
| `landed_cost` (imports) **[LATER]** | `CV = (FOB + freight + insurance) × FX(date)`; `CD = cd% × CV`; `RD = rd% × CV`; `SD = sd% × (CV + CD + RD)`; `VAT_import = 15% × (CV + CD + RD + SD)`; AT and AIT on their own bases. `Asset cost = CV + CD + RD + SD + non-creditable VAT/AT + LC charges + clearing and transport`. In V1 a supplier's all-in quotation is entered as `cost` | `[D-17 · CORR · IAS 16.16(a); VAT Act s.28; customs transaction value]` |
| `replacement` **[LATER]** | At end of life, re-buy at `original cost × (1 + capex inflation)^years`, derecognising any remaining NBV of the old part | `[D-13 · NA-U]` |
| `spend_schedule` **[LATER]** | Phased payments for one asset (a `grid` value spec); construction S-curves and contingency are project-template features (§18) | `[D-14 · NA-U]`, `[D-15 · CONF · ADB]` |

Roll-forward per asset: `Cost_close = Cost_open + Additions − Disposals_cost`; `AccDep_close = AccDep_open + Dep − Disposals_accdep`; `NBV = Cost − AccDep`; `AccDep ≤ Cost − Residual` (ID-05) `[D-08 · CONF · IAS 16.73(d)–(e)]`.

**Posting**

| Rule | Dr | Cr |
|---|---|---|
| `buy_asset` **[MUST]** | PPE – cost (class); Input VAT recoverable (if creditable) | Capex payables (or Cash) |
| `pay_capex_supplier` **[MUST]** | Capex payables | Cash (investing) |
| `depreciate` **[MUST]** | Depreciation (nature; function tag of the asset's owner, default general and administrative) | PPE – accumulated depreciation |
| `dispose_asset` **[MUST]** | Cash (net proceeds); PPE – accumulated depreciation; Loss on disposal (if any) | PPE – cost; Gain on disposal (if any) |
| `write_off_asset` **[MUST]** | PPE – accumulated depreciation; Loss on disposal | PPE – cost |

Capex on supplier credit sits in a separate account, **Capex payables**, so that paying it is an investing cash flow, not operating.

#### 4.5.1 `asset.deposit`: refundable deposits **[SHOULD]**

New in revision 2 (review M-11): a rent advance or security deposit, common for shops.

| Item | Rule | Source |
|---|---|---|
| Amount, paid date, refund date | The deposit is an asset at the amount paid; current if refundable within 12 months, otherwise non-current; never depreciated | `[NEW D-41 · NA-U]` |
| Forfeiture | A forfeited deposit becomes an expense in the forfeiture month | NA-E |
| Not modelled | Discounting a long-term interest-free deposit to present value (amortised cost) is not applied; label "deposits at the amount paid" | IFRS 9 measurement not sourced: **UNVERIFIED, P3B-15** |
| Cash-flow class | Investing, per account 1800 (§6.2); the classification was not sourced (P3B-15) | — |

Posting: `pay_deposit` (Dr Other non-current assets – deposits / Cr Cash), `refund_deposit` (Dr Cash / Cr Deposits), `forfeit_deposit` (Dr Other operating expenses / Cr Deposits). Fallback while not built: a deposit held at day zero is entered on the opening balance sheet (§6.7); a deposit paid during the forecast cannot be modelled until this ships.

### 4.6 Working capital: cash timing profiles

Timing is not a separate component; it is a **profile** attached to every component that invoices, buys or accrues. One engine drives customer collections, supplier payments, payroll, VAT and tax payments `[F-01 · NA-E · Brixx §6.8; LP]`.

| Requirement | Rule | Source |
|---|---|---|
| M01-4.1 **[MUST]** | `Cash(t) = Σ_k Amount(t − k) × w_k`, with `Σ_k w_k + unpaid% = 1` (validation error otherwise). Where a stream has a bad-debt rate, `unpaid%` equals it, so the collection weights sum to `1 − loss%`. **Rounding (revision 4):** the weights apply **per invoice line** (per dimension item, M01-7.24b). The unpaid part is `round(loss% × invoice)`, and the bad-debt provision and the later write-off use that same rounded amount. Each collection is `round(w_k × invoice)`, except the **last** collection, which takes the remainder `invoice − unpaid − Σ earlier collections`, so every invoice clears to exactly 0 (M01-6.3) | `[F-01 · NA-E]`; `[A-28 · NA-U]` |
| M01-4.2 **[MUST]** | **Days to weights** (30-day month approximation, labelled): for D days, `k = floor(D / 30)`, `f = (D − 30k) / 30`; month `t + k` gets `1 − f`, month `t + k + 1` gets `f`, both scaled by `1 − unpaid%`. Oracle: D = 44 reproduces BPP's $1,333 / $3,833 / $7,667 | `[F-02 · NA-U · BPP worked example as oracle]` |
| M01-4.3 **[MUST]** | **Custom split**: up to 13 monthly weights plus an unpaid share | `[F-01 · NA-E]` |
| M01-4.4 **[MUST]** | **Cash/credit split** per stream: cash share collected in the sale month. On unit-sales and direct lines the seven tender channels generalise it once their shares are entered (M01-4.35, revision 6) | `[F-03 · NA-E]` |
| M01-4.5 **[SHOULD]** | **Per customer class** (payer class) profiles, each with its own discount and bad-debt rate. Fallback: one profile per stream | `[F-08 · NA-U]` |
| M01-4.6 **[MUST]** | **Receivables**: `AR_close = AR_open + invoices incl. VAT − collections − fees withheld by channels − write-offs` (ID-08). The receivable includes VAT collected for the government | `[F-04 · CONF · IFRS 9.5.1.3, 5.4.4]` |
| M01-4.7 **[MUST]** | **Bad debts, framework-conditional (review M-5; relabelled in revision 4).** `BadDebtExpense(t) = loss% × credit invoices(t)` at invoicing (the invoice including VAT or sales tax), against a loss allowance; the allowance is used when the unpaid share falls due (the month of the profile's last weight). Changing `loss%` in a scenario recomputes the allowance on all open balances (it is a projection, so this happens by construction). **Under IFRS for SMEs (V1):** the IFRS for SMEs 3rd edition **keeps the incurred-loss model** for financial assets at amortised cost (IASB, *September 2024 IFRS for SMEs Accounting Standard update*: the IASB withdrew its proposed expected-loss model). Booking the loss at invoicing is therefore expected-loss timing, not Section 11. The label is "forecast collection loss, booked at invoicing: a planning approximation. IFRS for SMEs Section 11 uses incurred loss, so statutory accounts would recognise it later, when the receivable is overdue." The annual total is the same; only the month moves (by the collection lag). **Incurred-loss timing [SHOULD]:** a per-model option `bad_debt_timing = when_overdue` posts `provide_bad_debt` in the month the unpaid share falls due (the write-off month), so the allowance is created and used in the same month. **Under full IFRS ([LATER], FD-27):** the default timing is labelled "expected credit loss, IFRS 9 simplified approach". No VAT bad-debt relief in V1 (O-12) | `[F-05 · CONF · IFRS 9.5.5.15, B5.5.35]` (sources-D-E-F-J); SME incurred loss: IFRS Foundation September 2024 update (primary web page; the Section 11 paragraphs themselves not quoted, P3B-01) |
| M01-4.8 **[MUST]** | **Payables** base: non-payroll operating costs, contractor invoices, inventory purchases, and capex on credit (in Capex payables). Payroll, tax and interest have their own schedules and never sit in trade payables `[F-06 · CONF · IAS 37.11(a)]`. `AP_close = AP_open + credit purchases incl. VAT − payments` (ID-08) | |
| M01-4.9 **[MUST]** | **Accruals** for payroll, bonuses and interest: `Accrued_close = open + expense − paid` | `[F-07 · CONF · IAS 37.11(b)]` |
| M01-4.10 **[MUST]** | **Opening balances unwind** in the months the founder specifies (default: by the line's own terms) and reach zero | `[F-14 · NA-E]` |
| M01-4.11 **[MUST]** | **Customer deposits** received before service are contract liabilities until delivered | `[F-15 · CONF · IFRS 15.105–106]` |
| M01-4.11a **[MUST]** | **Default timing.** Every cost, payroll item or sale with no timing of its own uses the model's `default_cash_timing`, which the template sets and the receipt shows. The engine default is "costs paid in the month incurred; sales collected in the month". Never silent: the value carries provenance (review M-12 #1) | `[F-01 · NA-E]` |

Working-capital day ratios (DSO, DPO, DIO, cash conversion cycle) are metrics in M05, using the corrected CFA definitions (total revenue and purchases as default denominators; AR taken net of VAT) `[F-09 · CORR · CFA Institute ratio list]`.

### 4.7 Financing components

#### 4.7.1 `financing.term_loan`

| Knob | Rule | Source |
|---|---|---|
| `amount`, `drawdown` **[MUST]** | One date or a dated schedule; `Σ Draw ≤ facility`. Drawing as `debt share × eligible capex(t)` is [LATER] (project templates) | `[D-25 · NA-U · facility terms]` |
| `rate` fixed **[MUST]** | One nominal annual rate | `[D-21 · CONF]` |
| `rate` floating **[SHOULD]** | A dated rate path. At each change, re-amortise: `PMT(r_new / f, n_remaining, Bal)`; equal-principal loans change only their interest | `[D-28 · CONF · Excel PMT; BB MPC 8 May 2024 (SMART abolished)]` |
| `day_count` **[MUST]** | Nominal `r / 12` per month (default; per-payment `r × months / 12`). Actual/365 and Actual/360 as per-loan options are **[SHOULD]** | `[D-27 · CONFLICT · Excel PMT vs YEARFRAC bases]`, FD-02 |
| `repayment_type` **[MUST]** | **Annuity** `PMT = P × i / (1 − (1 + i)^−n)`, `Interest = Bal_open × i`, `Principal = PMT − Interest`. **Equal principal** `Principal = P / n`, `Interest = Bal_open × i`. **Interest-only**, **bullet** (all principal at maturity). **Balloon B** `PMT = (P − B(1 + i)^−n) × i / (1 − (1 + i)^−n)` is **[LATER]** | `[D-21 · CONF · Excel PMT/IPMT/PPMT]`, `[D-22 · CONF · Excel ISPMT]`, `[D-23 · CONF · Excel PMT fv]` |
| `frequency` **[MUST]** | Monthly, quarterly or half-yearly payments. Interest **accrues monthly** in profit or loss at simple rates within a payment period (never compounded monthly unless the loan says so) and is paid on payment dates; in between it is interest payable | `[D-26 · CONF · IFRS 9 App. A; Excel IPMT; S&P debt-service definition]` |
| `grace` paid **[MUST]**; capitalised **[SHOULD]** | N months; interest either **paid** in cash or **capitalised** (`Bal += Interest` on payment dates); repayment then runs over the remaining instalments | `[D-24 · NA-U · loan agreement term]` |
| `fees` **[MUST]** (simplified) / **[SHOULD]** (effective interest) | **Framework-conditional (review M-5).** Both frameworks spread upfront fees by the **effective interest rate**: `Carrying(0) = Drawn − Fees`; `EIR` solves `Σ CF_t / (1 + EIR)^t = Drawn − Fees` (IRR engine); `InterestExpense(t) = Carrying_open × EIR`; the contractual balance (schedules, covenants) and the carrying balance (balance sheet) are both kept. Under **IFRS for SMEs** the source is Section 11's effective-interest method for basic debt instruments, which Phase 3 noted but did not quote (P3B-02); under **full IFRS** ([LATER]) IFRS 9 App. A, B5.4.1–B5.4.3. The EIR treatment is [SHOULD]. Until it ships, the [MUST] scope offers only "expense at drawdown", labelled "simplified: departs from the effective-interest method" and with a warning when fees exceed 1% of the amount drawn | `[D-29 · CORR · IFRS 9 App. A; B5.4.1–B5.4.3; SME s.11 not quoted]` (sources-D-E-F-J) |
| `existing_loan` **[MUST]** | Remaining balance, remaining instalments, rate and type; the schedule continues. The recomputed instalment is compared with the founder's actual instalment; a mismatch warns | `[D-31 · CONF · Excel PMT]` |
| `covenant_breach` **[LATER]** | If a covenant tested on or before a reporting date is breached and makes the loan payable on demand, the whole balance is current from that date | `[D-30 · CORR · IAS 1.69(d), 72B, 74]` |

Roll-forward of the **contractual** balance: `Bal_close = Bal_open + Drawdown + Capitalised interest − Principal repaid`; fully repaid at maturity unless a balloon is set (ID-06) `[D-20 · CONF · IFRS 9 App. A; S&P]`. Current portion `= principal scheduled in t+1 … t+12` `[D-30 · CORR]`. With EIR fees, the **carrying** balance in the ledger is checked by ID-X03 (review m-11).

**M01-4.43 [MUST] Debt-service series (revision 6, M03 finding F-10).** Every `financing.term_loan` instance (existing and new loans) and every `financing.credit_line` outputs, per loan and in total, monthly series that M05 needs for a DSCR: `interest_due(t)` (contractual interest falling due for payment in t, which is the cash interest in V1's MUST scope), `principal_due(t)` (scheduled principal falling due in t; 0 for a credit line, whose draws and repayments are reported separately as `line_draws(t)` and `line_repayments(t)`), and `debt_service_due(t) = interest_due + principal_due`. They are memo series read from the schedule (ID-06), never posted again. EBITDA is already a memo line (§6.4). **The DSCR metric, its period and its threshold are not the engine's:** M05 defines the metric, M03 FD-R08 proposes Bangladesh Bank's form `EBITDA ÷ (interest + principal due)` per fiscal year on all loans `[J-08 · CORR]` for the retail template, and the project-finance (CFADS) form waits for M09 and the hospital template (FD-07). Source: schedule arithmetic `[D-21 · CONF]`, `[D-26 · CONF]`. Proven by AC-82.

**Posting**

| Rule | Dr | Cr |
|---|---|---|
| `draw_loan` **[MUST]** | Cash (the **gross** amount drawn) | Borrowings – term loans (gross) |
| `pay_loan_fee` **[MUST]** (simplified) / **[SHOULD]** (EIR) | Simplified: Finance costs – loan fees. EIR: Borrowings – term loans (the fee reduces the carrying amount) | Cash |
| `accrue_interest` **[MUST]** | Finance costs – interest (the EIR amount under EIR) | Interest payable (contractual amount); Borrowings (EIR accretion, if any) |
| `pay_interest` **[MUST]** | Interest payable | Cash |
| `capitalise_interest` (non-cash) **[SHOULD]** | Interest payable | Borrowings – term loans |
| `repay_principal` **[MUST]** | Borrowings – term loans | Cash |

Revision 2 splits the drawdown and the fee into two entries (review m-11): revision 1's "net of fees" left the cash leg undefined.

#### 4.7.2 `financing.credit_line` (revolver or overdraft)

| Knob | Rule | Source |
|---|---|---|
| `limit`, `rate` **[MUST]** | `Bal_close = Bal_open + Draw − Repay`, `0 ≤ Bal ≤ Limit`; interest on the drawn balance only | `[D-32 · CONF · S&P; IFRS IC agenda decision June 2018]` |
| `commitment_fee` **[MUST]** | `fee% × (Limit − balance basis)` as a finance cost | `[D-32 · CONF · S&P]` |
| `draws` **[MUST]** | Manual schedule, or **auto-sweep**: draw when cash would fall below `minimum_cash`; repay when cash exceeds `minimum_cash + buffer` | `[D-32 · CONF]` |
| `interest_basis` = prior close **[MUST]** | Interest and fee on last month's closing drawn balance: no loop. Sweep: `D = clamp(M − C_pre, 0, L − B_o)` when `C_pre < M`; `R = clamp(C_pre − T, 0, B_o)` when `C_pre > T`, where `C_pre` already includes this month's interest and fee on `B_o`. Labelled "interest on last month's balance: approximation of daily-balance charging" | `[D-33 · NA-U]`, FD-03 |
| `interest_basis` = average balance **[SHOULD]** | `(open + close) / 2`, solved in closed form (§7.5), labelled "approximation of daily-balance charging". Becomes the default once built (FD-03 b) | `[D-33 · NA-U]`, FD-03, FD-23 |

V1 presents every facility as borrowings in financing activities. Netting an on-demand overdraft into cash and cash equivalents (IAS 7.8) is not applied and the pack says so (open item O-13).

Posting **[MUST]**: `draw_credit_line` (Dr Cash / Cr Credit line), `repay_credit_line` (reverse), `accrue_interest` and `pay_interest` as §4.7.1, `accrue_commitment_fee` (Dr Finance costs / Cr Interest payable).

#### 4.7.3 Interest earned on cash **[MUST]**

`InterestEarned(t) = max(0, Cash_close(t − 1)) × r_savings / 12` (prior close, so no loop) `[D-33 · NA-U]`, FD-03. Posting `earn_interest_on_cash`: Dr Cash / Cr Finance income.

#### 4.7.4 Funding gap **[MUST]**

Model-level, not a component: §6.8 (FD-04).

#### 4.7.5 Equity, owner capital and dividends

| Type | Rule | Posting | Source |
|---|---|---|---|
| `financing.equity_issue` **[MUST]** | Cash on the closing date. BDT company models split `Share capital = Shares × par` and `Share premium = Amount − Shares × par`; generic models may show one "paid-in capital" line. Never touches profit or loss. Share issue costs are [LATER] | `issue_shares`: Dr Cash / Cr Share capital; Cr Share premium | `[D-37 · CONF · Companies Act 1994 s.57; IAS 32.35; CF 4.68]`, `[D-38 · CONF · Later]` |
| `financing.owner_capital` **[MUST]** | Introductions and drawings for proprietorships and partnerships | `owner_contribution`: Dr Cash / Cr Owner capital; `owner_drawing`: Dr Owner drawings / Cr Cash | `[D-39 · CONF · CF 4.68–4.69]` |
| `financing.dividends` **[MUST]** | **Final dividends:** fixed amount, per share (`DPS × shares`), or `% × PAT of the fiscal year`, declared in a chosen month after the fiscal year closes (default). **Interim dividends** (declared during the year, out of profits) as an option: fixed amount, per share, or `% × profit after tax from the start of the fiscal year to the month before declaration`. `% of the fiscal year's PAT` is not offered for interims, because that number exists only after the year-end pass (§4.9) and an interim paid in cash inside the year would make in-year cash depend on it (revision 4). Capped so that retained earnings after the dividend are ≥ 0; a capped dividend warns. A dividend declared after year end is not a year-end liability; once declared it is payable until paid. Never in profit or loss | `declare_dividend`: Dr Retained earnings / Cr Dividends payable; `pay_dividend`: Dr Dividends payable / Cr Cash | `[D-40 · CONF · IAS 10.12–13; IAS 32.35; BSS-4]` |

#### 4.7.6 SAFEs and convertible notes: interface only (maths in M09)

| Type | What this module does | Source |
|---|---|---|
| `financing.safe` **[MUST]** | Posts the cash received and a **SAFE (financial liability)** at the purchase amount on the receipt date (signing and receipt dates both stored; a gap is flagged). Label: "simplified: not IFRS 9 fair-value measurement; requires CA review" (FD-08). On conversion (an event supplied by M09 with the share count), transfers the carrying amount to share capital and share premium as a **non-cash** entry | `[I-23 · CORR · IAS 32.11(b)(i), 32.25; IFRS 9 4.3.3, 4.3.5]`, `[I-38 · CONF · IFRS 9 3.1.1; IAS 32.AG32]` |
| `financing.convertible_note` **[LATER]** | Debt with interest accrued per the note's day count (computed by M09); on conversion, principal plus accrued interest moves to equity. Out of V1 per R6 (notes on the cut list), review m-17 | `[I-22 · CONF · IAS 32.11, AG32; IFRS 9 4.2.1]` |
| Option-pool top-up **[MUST]** | Share counts only; no posting | `[I-38 · CONF]` |
| Validation **[MUST]** | Total post-money SAFE ownership ≥ 100% is a hard error raised by M09 and surfaced by the engine | `[I-39 · CORR · YC User Guide Q&A D.2]` |

Posting: `receive_safe` **[MUST]** (Dr Cash / Cr SAFE liability); `convert_safe` **[MUST]** (Dr SAFE liability / Cr Share capital; Cr Share premium; non-cash); `receive_note`, `accrue_note_interest`, `convert_note` **[LATER]**. A raise only being considered lives in a scenario, never in Main `[I-38 · CONF]`, `[cfo §6.7]`.

### 4.8 Tax components

#### 4.8.1 Rule packs (dated data, never code)

| Requirement | Rule | Source |
|---|---|---|
| M01-4.12 **[MUST]** | Every tax and statutory rate, threshold, date and cap is a **rule-pack parameter** (schema in §2.8): value, applicability (keyed by assessment year for Bangladesh), primary and secondary source, `verified_as_of`, status, `review_due` | `[E-01 · NA-E · supported by IAS 12.46; ITA s.18(2)]` |
| M01-4.13 **[MUST]** | Status ladder: UNVERIFIED → SECONDARY-VERIFIED → PRIMARY-VERIFIED → CA-REVIEWED. Every output shows the **lowest** status of any parameter it used, as a badge. An UNVERIFIED parameter is never a default; the user must opt in | `[E-01 · NA-E]`; rev3 §6.1 |
| M01-4.14 **[MUST]** | Every Bangladesh parameter carries `review_due` = 30 June after the next Finance Act. After that date, every output that uses it shows an "out of date: review due" badge, and a **scheduled job** (not a merge gate) opens a maintenance task. The build never depends on today's date (review m-6; M01-7.43) | `[E-01 · NA-E]` |
| M01-4.15 **[MUST]** | Years beyond the current Finance Act use "law as enacted" with a visible flag | PU §6.1 |
| M01-4.16 **[MUST]** | Packs are read-only to everyone except Finioo's maintainers through the release process. A model chooses a pack version and sets the pack's declared **choice inputs**. Choices are of two kinds: **regime choices and toggles** (any actor) and **attestations** (statements of legal fact, such as the 25% bank-transfer condition or ITES eligibility), which are **manual only** (review m-12; §9.6). A manual user may override a statutory value for their model, shown with an "edited: not the statutory value" badge; non-manual actors may not | D9; FD-33 |
| M01-4.17 **[MUST]** | Two packs in V1: **generic** ("set by you") and **BD estimate** ("estimate, not CA-reviewed" badge until the CA trigger, D5) | `[E-30 · CONF · IFRS 15.47]`; rev3 §6.3 |

#### 4.8.2 Income tax: generic pack

| Rule | Formula | Source |
|---|---|---|
| Annual tax, flat **[MUST]** | `Tax_FY = rate_FY × max(0, TaxableProfit_FY − LossesUtilised_FY)`; a loss never produces a refund (no carry-back) | `[E-02 · CONF · IAS 12.5, 46; SME 29.4]` |
| Annual tax, **banded** **[MUST]** | New in revision 2 (review M-11). `TI = max(0, TaxableProfit_FY − LossesUtilised_FY)`; `Tax_FY = Σ_b rate_b × max(0, min(TI, upper_b) − lower_b)` for bands ordered by `lower_b`, the top band open-ended. The band table is dated per fiscal year. **No band values ship**: the pack is "set by you", so a proprietor, a US or UK founder, or a Bangladesh individual enters their own slabs (BD slabs: §4.8.3) | `[NEW E-31 · NA-E · arithmetic, as tiers B-05]`; current tax on taxable profit `[E-02 · CONF]`; dated rates `[E-08 · CORR]` |
| Loss pool **[MUST]** | `Pool_close = Pool_open + Loss_FY − Utilised_FY − Expired_FY`; `Utilised = min(non-expired pool, TaxableProfit × cap%)`, oldest first (FIFO is an engine convention). Defaults: unlimited years, no cap; both user-set | `[E-03 · CONF · ITA s.70(5); IAS 12.34]` |
| Taxable profit **[MUST]** | `PBT + non-deductible expenses + book depreciation − tax depreciation ± other adjustments`; generic pack: tax depreciation = book unless the user enters a schedule | `[E-04 · CORR]` |
| Monthly expense **[MUST]** | Annual effective rate: `Tax(t) = (Tax_FY / PBT_FY) × PBT(t)`; months may show negative tax inside a profitable year; when the rate is undefined (PBT_FY ≤ 0 with tax > 0), spread by revenue share (labelled engine convention). **Final fallback (revision 4):** if the year's revenue is also 0, the whole year's tax is posted in the last month of the tax year. In every case the monthly amounts are rounded and the last month of the year takes the remainder, so they sum exactly to `Tax_FY` (M01-6.3) | `[E-05 · CONF · IAS 34.30(c), B12–B16]`; fallbacks NA-E |
| Payment, single **[MUST]** | One payment N months after fiscal year end (user-set; default 6) | `[E-06 · CORR (generic unchanged)]` |
| Payment, instalments **[SHOULD]** | Four equal instalments inside the year, based on **the previous fiscal year's tax** or a user-entered amount, with the balance paid at the single payment date. Basing them on the prior year keeps the year-end pass loop-free (§4.9) (review m-5). Fallback: single payment | `[E-06 · CORR]`; basis NA-E |
| Payable **[MUST]** | `TaxPayable_close = open + current tax expense − tax paid − advance tax credited`; a debit balance is shown as a current tax **asset** | `[E-07 · CONF · IAS 12.12]` |
| Rate changes **[MUST]** | `rate_FY` (or the band table) from a dated table | `[E-08 · CORR]` |
| Opening position **[MUST]** | Tax payable or receivable; loss pool by year of origin | `[E-09 · CONF]` |
| Non-deductibles **[MUST]** | A per-line flag adds the line back | `[E-10 · CONF]` |
| Deferred tax **[LATER]** | Not modelled; packs say so | `[E-18 · CONF · Later]` |

Banded vector: bands 0–10,000 at 0%, 10,000–40,000 at 10%, above 40,000 at 20%; taxable income 50,000 → tax 0 + 3,000 + 2,000 = 5,000.

#### 4.8.3 Income tax: Bangladesh estimate pack

| Rule | Formula | Source |
|---|---|---|
| Income year **[MUST]** | Tax is computed on the statutory income year (July–June for ordinary companies; January–December for banks, insurers and finance companies; a first year from set-up to the next 30 June may be short). Monthly results are regrouped into income years | `[E-27 · CONF · ITA s.2(15), 2(24)]` |
| Rate keying **[MUST]** | Rates are set **per assessment year** and apply to the preceding income year: `rate(IY July Y – June Y+1) = rate for AY (Y+1)-(Y+2)` | `[E-08 · CORR · ITA s.18(2), 2(15); IAS 12.46–48]` |
| Company rate **[MUST]** | Non-listed company 27.5%; 25% only with an explicit bank-transfer **attestation**, set manually (condition wording UNVERIFIED); AY 2026-27 to 2030-31. Listed-company rates are held as two conflicting secondaries and are not offered until the Act is read (O-03) | `[E-11 · CONF (secondary) · FA 2026 via PwC, A. Wahab & Co, KPMG]` |
| Taxable income **[MUST]** (simplified) | `TaxableIncome = max(0, PBT + book depreciation − tax depreciation + non-deductible items − b/f losses)`. Tax depreciation equals book depreciation until the Third Schedule rule ships, labelled "tax depreciation = book: simplified" | `[E-04 · CORR · ITA ss.50, 55, 56(2)]` |
| Special business income **[LATER]** | `SpecialBusinessIncome` = disallowed items under s.55 clauses other than (d)–(j), (q), (s), (t); taxed at the regular rate even in a loss year; not absorbable by losses or depreciation | `[E-04 · CORR]` |
| Turnover tax (formerly "minimum tax") **[MUST]** | Applies to a company with gross receipts ≥ ৳50 lakh (FA 2024 text; UNVERIFIED for FA 2026). `TT = Σ_category rate × (1 − exemption share) × receipts_category`, on receipts **net of VAT and SD**. Dated rates: AY 2024-25 0.6% (manufacturing 0.1%); AY 2025-26 1% (0.1%); AY 2026-27 onward 1% (manufacturing first 3 years 0.2%; start-up sandbox 0%; sector rates for tobacco, beverages, mobile operators). `Tax_IY = max(RegularTax, TT)`, payable even in a loss year | `[E-12 · CORR · ITA s.163(5), (9), (10)(d), s.173(2); FA 2026 (secondary)]` |
| Monthly expense when turnover tax binds **[MUST]** | New in revision 2 (review m-9). The regular part is spread at its effective rate on PBT (as §4.8.2); the excess `max(0, TT − Regular)` is spread by each month's share of the income year's gross receipts. This avoids effective rates of 1,000% when PBT is small | `[E-05 · CONF · IAS 34.30(c), B12–B16]`; receipts spread NA-E (sources note: consistent with IAS 34 B14) |
| Turnover-tax credit pool **[SHOULD]** | `Pool_close = open + max(0, TT − Regular) − Used`; `Used = min(open, max(0, Regular − TT))`; no time limit; pool starts at AY 2025-26 (ID-18). Fallback: no credit (conservative), labelled | `[E-13 · CONF (secondary) · FO 2025 / FA 2026 via KPMG, PwC]` |
| Loss pool **[MUST]** | Business losses carry forward 6 assessment years (FIFO); business loss only against business income. In the MUST scope the whole tax loss is treated as a business loss (labelled: conservative, because the separate non-expiring unabsorbed-depreciation pool is not split out) | `[E-14 · CONF · ITA s.70(5), 71(1)–(4)]`, `[E-03 · CONF]` |
| Unabsorbed depreciation pool; sandbox 9 years **[LATER]** | Separate pool without expiry; set-off order: current-year allowances → brought-forward losses → brought-forward unabsorbed depreciation | `[E-14 · CONF]` |
| Tax depreciation (Third Schedule) **[SHOULD]** | WDV by class: building 5%, factory building 10%, furniture 10%, office equipment 10%, plant and machinery 10%, X-ray and electrotherapeutic 20%, vehicles 10%, computer hardware 25%, other 10%. Initial allowance in the year of first use (building 10%, new plant and machinery 25%; none for vehicles or used plant), then WDV on `cost − initial allowance`. A **full year** in the year of first use; **none** in the year of sale; a loss below WDV on sale is deductible (s.50(2)); total allowances ≤ cost. Software (20% developed in Bangladesh, 10% imported) and pre-commencement costs (20%) are **straight-line** amortisation. Passenger-vehicle cost cap ৳30 lakh to AY 2025-26, ৳60 lakh from AY 2026-27 | `[E-15 · CORR · ITA Third Schedule Parts 1–2; s.50(2); FA 2026]` |
| ITES exemption toggle **[LATER]** | Default **off**; switches off automatically from FY2027-28 unless a later Act extends it. When on: qualifying income exempt; turnover tax on fully exempt receipts = 0; losses from the exempt activity are **forfeited**; s.55 disallowances still taxed as special business income; the activity list and income-by-bank-transfer condition shown as checks (an attestation, manual only) | `[E-16 · CORR · ITA Sixth Sch. Part 1 para 21; s.163(5)(b)(ii); s.70(3); s.56]` |
| Advance tax **[SHOULD]** | If last assessed income > ৳10 lakh (FY2026-27 onward; ৳6 lakh before): `Instalment = 25% × (tax on last income year's income at current rates − TDS/AIT credited)` on 15 Sep, 15 Dec, 15 Mar and 15 Jun inside the income year; credited against the year's tax. New assessees use the s.156 estimate route (an estimate input; none in year 1 unless entered). **[MUST] fallback:** the founder may enter advance-tax payments as dated amounts, credited against the year's tax; without them, a warning "advance tax not modelled: cash timing is optimistic for a profitable company" | `[E-29 · CONF · ITA ss.154–158; FA 2026]`, `[E-06 · CORR]` |
| Final payment **[MUST]** | On or before the return date: the 15th day of the 9th month after the income year (or 15 September if later) = **15 March** for a June year end. `Amount = max(Regular, TT) − TDS/AIT − advance tax paid` | `[E-06 · CORR · ITA s.173; FO 2025 / FA 2026]` |
| AIT at import **[LATER]** | From income year 2026-27, a creditable, refundable prepaid income tax (asset); rate per HS code (0–20%) | `[E-26 · CORR · ITA s.120, s.163 (FA 2026)]` |
| Presentation **[MUST]** | Turnover tax is presented inside income tax with a policy note (IFRIC 2006 suggests "taxable profit" is a net concept; a CA-review item) | `[E-12 · CORR, BD note]` |
| Proprietorship and firm tax **[LATER]** | Bangladesh individual and partnership-firm slabs (tax-free threshold, bands, any minimum tax, the individual return date). **Not in the Phase 3 sources: UNVERIFIED, P3B-09.** Until sourced, no BD slab values ship | — (FD-36) |
| Proprietorship warning **[MUST]** | When `financing.owner_capital` is used with the BD estimate pack, warn: "The BD estimate pack taxes companies. A proprietorship or partnership is taxed on its owner's or firm's slabs, which Finioo does not supply yet. Use the generic pack with bands and enter the slabs yourself" | FD-36 (review M-11) |
| Not in V1 | Hospital tax holiday (`[E-17 · NA-U]`), deferred tax (`[E-18 · CONF]`), withholding and VDS (`[E-28 · CONF · Later]`) | |

#### 4.8.4 VAT and sales tax

| Rule | Formula | Source |
|---|---|---|
| Status per line **[MUST]** | `standard`, `reduced (rate)`, `specified amount per unit`, `zero-rated`, `exempt`, `out of scope`; each with an input-credit flag. BD standard rate 15% (SECONDARY-VERIFIED); reduced rates are dated parameters | `[E-23 · CONF · VAT Act s.15(3), s.26, schedules]` |
| On top of price **[MUST]** | `Tax = Net × rate`; invoice = `Net + Tax`; revenue = Net; the tax is a liability, never revenue | `[E-19 · CONF · IFRS 15.47]` |
| Included in price **[MUST]** | `Net = Gross / (1 + rate)`; `Tax = Gross − Net` (the Act's tax fraction `R / (100 + R)`). BD default: included (supplies are deemed VAT-inclusive in law) | `[E-20 · CONF · VAT Act s.2(29), s.32(1)]` |
| Net VAT per tax period **[MUST]** | `NetVAT(m) = Σ Output(m) + SD(m) − Σ creditable Input(m) ± adjustments`, on invoice dates | `[E-21 · CORR · VAT Act s.45]` |
| BD settlement, monthly **[MUST]** (default; revision 4) | One return (Mushak 9.1) per monthly tax period, due 15 days after the period (20 days for government bodies, banks, insurers and nil returns); net VAT is paid with the return, so **net VAT of month m is paid in month m+1**. The due day is a dated pack parameter (`bd.vat.return_due_days`); any due day inside the next month (15th, 20th or the last day) posts in m+1, so it does not change the monthly model. Applies to **every** BD tax period, including July–September 2026 (see the next row). Status SECONDARY-VERIFIED | `[E-21 · CORR · VAT Act s.45]`; VAT & SD (Amendment) Ordinance 2026, gazetted 14 Oct 2026, restoring a return "within 15 days of the end of each tax period" (The Daily Star 16 Oct 2026; Dhaka Tribune 28 Sep 2026; TBS 15 Oct 2026; secondary, gazette text not read: O-11) |
| BD settlement, FA 2026 quarterly window **[LATER]** | Finance Act 2026 (effective 1 Jul 2026) moved to one return per three tax periods; the bill and NBR's VAT Instruction of 11 Jun 2026 add ⅓ monthly instalments of the previous quarter (s.64(3)), while PwC (reviewed 31 Jul 2026) describes payment with the quarterly return and no instalments. The Ordinance reversed it from autumn 2026. Only the July–September 2026 periods can be affected, and NBR extended their filing deadline to 25 Oct 2026. **V1 default for that window: monthly settlement**, which for a steady or growing business pays VAT no later than either quarterly reading (conservative for cash), labelled "July–September 2026 settled monthly by assumption; FA 2026 may have allowed quarterly payment (O-11)". A dated quarterly option is [LATER] | `[E-21 · CORR · VAT Act s.64 as substituted by FA 2026; NBR VAT Instruction 11 Jun 2026]`; PwC Worldwide Tax Summaries, *Bangladesh: Other taxes* (reviewed 31 Jul 2026) |
| Negative net (BD) **[SHOULD]** | Carried forward, oldest first, against the next 6 monthly periods; then refundable on application (cash within 3 months) if above ৳50,000, otherwise carried on. **[MUST] fallback:** carried forward without limit, never refunded, labelled | `[E-21 · CORR · VAT Act s.68; Rules r.52(6)]` |
| Input credit window (BD) **[SHOULD]** | A claim older than 6 tax periods is lost and becomes cost | `[E-21 · CORR]` |
| Non-creditable input VAT **[MUST]** | Becomes part of the expense, inventory or asset cost. Non-creditable when the related output is exempt, reduced-rate or specified-amount; the business is unregistered or on VAT turnover tax; the input bears SD; for passenger vehicles, entertainment, club memberships; supplies over ৳1 lakh not paid through a bank; no Mushak 6.3; claims older than 6 periods | `[E-22 · CORR · IAS 16.16(a); IAS 2.11; VAT Act s.46, s.47(3)]` |
| Shared inputs **[SHOULD]** | `Creditable = I × T / A` (T = standard-rated + zero-rated supplies, A = all supplies). Fallback: each input line is wholly creditable or not, by the founder's flag | `[E-22 · CORR]` |
| VAT turnover tax (small-business regime) **[SHOULD]** | From FY2026-27 the law lets the government notify a **fixed amount** per sector and area, capped by statute at ৳2,00,000 a year; four-month tax periods ending 30 Apr, 31 Aug, 31 Dec; no input credit. **Until an amount is notified, the existing 4% of turnover continues** for turnover of ৳30–50 lakh (PwC, reviewed 31 Jul 2026: "Until then, the existing 4% turnover tax continues to apply"). **Default (revision 4): 4% of turnover, SECONDARY-VERIFIED**; when the user enters a notified fixed amount, it replaces the 4% from its date, with the ৳2 lakh cap enforced on it. Lower bound of the regime UNVERIFIED. This is an operating expense (a tax on turnover), not income tax. DECISIONS R3's "4% for ৳30–50 lakh" therefore still holds as the interim rule (§17 #11 updated). **Revision 6 (EG-24):** this row is the rule-pack form; the [MUST] scope builds the regime from MUST primitives (M01-4.39) | `[E-24 · CORR · VAT Act s.63(1), s.2(30), s.2(48) as amended by FA 2026]`; PwC Worldwide Tax Summaries, *Bangladesh: Other taxes* (reviewed 31 Jul 2026) |
| Registration detector **[MUST]** | Warns when forecast annual turnover crosses the ৳50 lakh VAT registration threshold. **Period basis (revision 6, EG-26):** checked on every complete fiscal year and every 12 consecutive months inside the horizon (M01-6.24a) | `[E-24 · CORR]`; period basis UNVERIFIED (P3B-08) |
| Generic sales tax **[MUST]** | One user-set rate, return period (monthly or quarterly) and payment lag; a negative balance is refunded or carried (user choice); no minimum tax; labelled "generic: set by you" | `[E-30 · CONF · IFRS 15.47]` |
| Import VAT and AT **[LATER]** | Import VAT creditable only for standard- or zero-rated suppliers; AT 7.5% (2% for manufacturers' raw materials) adjustable in the VAT return; otherwise cost | `[E-26 · CORR · VAT Rules r.19]` |
| Hospital exemption **[LATER]** | Template-level after V1 | `[E-25 · CONF · NBR VAT expenditure report]` |
| Withholding (VDS) **[LATER]** | | `[E-28 · CONF]` |

**Retail VAT regime for Bangladesh.** The **regime choice** is **[MUST]** (new in revision 2, review M-8d): the Supershop template asks which regime applies, and the engine supports all four with the same primitives. **Revision 6 (M03 finding F-6):** revision 5 headed this table [MUST] while the turnover-tax rule above is [SHOULD]. Both hold: regimes (1) to (3) are MUST; regime (4) is MUST **through the fallback of M01-4.39**, and its rule-pack form is SHOULD. What the sources say, and what they do not:

| Regime | What the engine does | Tag | Source status |
|---|---|---|---|
| (1) Standard rate with input credit | Output VAT at 15% on the VAT-inclusive price; purchase VAT creditable | **[MUST]** | `[E-19, E-20 · CONF]`, `[E-21 · CORR]`: SECONDARY-VERIFIED (15% rate). **Revision 6 (M03 finding F-7):** a press report says NBR moved supermarkets to this regime: "supermarkets will follow the standard VAT rate of 15 percent" and may "claim input tax credit on the 15 percent VAT" (The Daily Star, 20 Feb 2025, quoted in M03 RB-20, accessed 23 Oct 2026; secondary, the NBR instruction not read; P3B-08 partly answered) |
| (2) Reduced "trade VAT" on the full selling price, no input credit | Output VAT at a reduced rate per line; purchase VAT becomes inventory cost (IAS 2.11) | **[MUST]** | Rate: RRH-2026 lists "trade VAT 7.5%" as a typical reduced rate `[E-23 · CONF, rate secondary]`; reduced-rate output means no credit `[E-22 · CORR]`. **Revision 6:** the same press report says supermarkets no longer pay "the additional 7.5 percent trade value-added tax", so this regime may no longer apply to supershops; it stays for other retailers. Whether a given shop may or must use trade VAT, and the FA 2026 rate: **UNVERIFIED, P3B-08** |
| (3) A supershop-specific rate | The user enters a rate on the sales lines; it carries an UNVERIFIED badge. **No value ships** | **[MUST]** | **Not in the Phase 3 sources: UNVERIFIED, P3B-08** |
| (4) VAT turnover tax (turnover of ৳30–50 lakh, below the registration threshold) | 4% of turnover, no output VAT, no input credit. MUST scope: the fallback of M01-4.39. SHOULD: the rule-pack form (`accrue_vat_turnover_tax`, a notified fixed amount replacing the 4% from its date, four-month periods, the ৳2 lakh cap) | **[MUST]** (fallback) / **[SHOULD]** (pack form) | `[E-24 · CORR]`, PwC (31 Jul 2026): SECONDARY-VERIFIED; enlistment floor UNVERIFIED |

**M01-4.39 [MUST] The VAT turnover-tax regime from MUST primitives (revision 6, EG-24, M03 EG-R07; clarification).** Until the rule-pack form ships, regime (4) is configured by the template (or by hand) as:
1. every sales line's VAT status `out_of_scope` (no output VAT);
2. input VAT on purchases, cost lines and assets **non-creditable**, so it becomes cost (`[E-22 · CORR]`: non-creditable when "the business is … on VAT turnover tax");
3. one `opex.percent` line, labelled "VAT turnover tax", `p` = the pack's rate (4%, SECONDARY-VERIFIED, carried with its citation; never a hard-coded number, M01-7.16), slot **total net revenue** (equal to turnover, since no VAT is charged), nature "other taxes" in account 6500, function general and administrative, posted by `accrue_expense` to **Accrued expenses (2050)**, not trade payables (M01-4.8: taxes never sit in trade payables);
4. paid by its timing profile, template default **the month after** (as monthly VAT settlement), labelled "**paid monthly by assumption; the law uses four-month periods**". Paying monthly is no later than any four-month period, so the cash timing is conservative.

The regime choice is a pack regime choice (any actor, M01-4.16); the extra line is a template part the same batch switches on (FD-33). Turning regime (4) off switches it off. The ৳2 lakh cap and ID-X13 apply only to the pack form. Proven by AC-77.

Income tax for a retail company is the general BD pack: regular tax or 1% turnover tax on gross receipts net of VAT, whichever is higher, once receipts reach ৳50 lakh `[E-12 · CORR]`. The sources give no retail-specific turnover-tax rate; the rules for a retailer that is not a company are UNVERIFIED (P3B-09). G2 uses regime (1) as a **test fixture only** (§12.4); revision 6 notes that it matches the practice reported for supermarkets.

Roll-forward: `VATpayable_close = open + output − creditable input − paid + refunds received` (ID-07); a net debit balance is a VAT receivable (asset).

**Tax posting**

| Rule | Dr | Cr |
|---|---|---|
| Output and input VAT **[MUST]** | (inside `invoice_sale`, `purchase_inventory`, `accrue_expense`, `buy_asset`) | |
| `settle_vat` **[MUST]** | VAT payable | Cash |
| `receive_vat_refund` **[SHOULD]** | Cash | VAT receivable |
| `vat_credit_lapse` **[SHOULD]** | Expense (nature of the original purchase) | Input VAT recoverable |
| `accrue_vat_turnover_tax` / `pay_vat_turnover_tax` **[SHOULD]** | Other taxes (operating) / VAT turnover tax payable | VAT turnover tax payable / Cash |
| `accrue_income_tax` **[MUST]** | Income tax expense | Income tax payable |
| `pay_advance_tax` **[MUST]** (manual amounts; computed instalments [SHOULD]) | Advance income tax (asset) | Cash |
| `pay_ait_at_import` **[LATER]** | Advance income tax (asset) | Cash |
| `apply_advance_tax` **[MUST]** | Income tax payable | Advance income tax |
| `pay_income_tax` **[MUST]** | Income tax payable | Cash |

### 4.9 Annual and year-end items **[MUST]**

Some items are known only when a fiscal (or income) year closes: income tax, turnover tax, %-of-profit dividends, the reducing-balance base, increments and `yoy_same_month` steps (WPPF joins them when it ships). They are computed in the **year-end pass** (§7.1) and their monthly accruals are posted back into that year's months. None of them moves cash inside the same year (tax is paid later; instalments and advance tax are based on the *previous* year), so the year-end pass never feeds back into in-year cash, interest or sweeps.

### 4.10 Component type summary and availability

| Component type | Tag | SaaS | Retail | Services | Blank |
|---|---|---|---|---|---|
| `revenue.unit_sales` (incl. markup pricing) | **[MUST]** | ◐ add-ons | ✔ core | ◐ | ✔ |
| `revenue.per_customer` | **[MUST]** | ◐ | ◐ | ✔ | ✔ |
| `revenue.billable_hours` (incl. demand cap) | **[MUST]** | ◐ services | — | ✔ core | ✔ |
| `revenue.subscription` (incl. B2C channels, free and trial plans) | **[MUST]** | ✔ core | ◐ memberships | ◐ retainers | ✔ |
| `revenue.contract` (incl. % complete and milestones) | **[MUST]** | ✔ B2B | — | ✔ core | ✔ |
| `revenue.usage` | **[SHOULD]** | ◐ | — | — | ✔ |
| `revenue.capacity` | **[SHOULD]** | — | — | — | ✔ |
| `revenue.linked`, `revenue.direct` | **[MUST]** | ✔ | ✔ (category sales) | ✔ | ✔ |
| `revenue.balance_yield` | **[LATER]** (FD-32) | — | — | — | (later) |
| `acquisition.channel` (pipeline mode [SHOULD]) | **[MUST]** | ✔ core | ◐ | ◐ | ✔ |
| `cost.*` (per unit, %, per customer, payment fees) | **[MUST]** | ✔ | ✔ | ✔ | ✔ |
| `cost.partner_share` | **[SHOULD]** | ◐ | ◐ | ◐ | ✔ |
| `cost.inventory` (units and value modes) | **[MUST]** | — | ✔ core (value mode, FD-35) | — | ✔ |
| `opex.*` | **[MUST]** | ✔ | ✔ | ✔ | ✔ |
| `people.team` (+ contractors, + BD festival bonus) | **[MUST]** | ✔ | ✔ | ✔ core | ✔ |
| `asset.ppe`, `asset.existing` | **[MUST]** | ✔ light | ✔ | ✔ | ✔ |
| `asset.deposit` | **[SHOULD]** | — | ◐ | ◐ | ✔ |
| `financing.term_loan` | **[MUST]** | ◐ venture debt | ✔ | ◐ | ✔ |
| `financing.credit_line` | **[MUST]** | ◐ | ✔ | ✔ | ✔ |
| `financing.equity_issue`, `owner_capital`, `dividends` | **[MUST]** | ✔ | ✔ | ✔ | ✔ |
| `financing.safe` (interface) | **[MUST]** | ✔ | — | — | ✔ |
| `financing.convertible_note` | **[LATER]** | — | — | — | — |
| Tax: generic pack (flat or banded); BD estimate pack; VAT | **[MUST]** | ✔ | ✔ | ✔ | ✔ |
| `custom.*` (§4.11) | **[MUST]** (formula part [SHOULD]/[LATER], FD-26) | ◐ | ◐ | ◐ | ✔ core |

✔ = in the template's default set; ◐ = available to add; — = not offered by that template (still available in Blank).

### 4.11 Custom variables: the escape hatch for Blank models

| Kind | What it is | Posts? | Who may create (FD-33) |
|---|---|---|---|
| `custom.input` **[MUST]** | A named variable with unit, series type, an optional dimension and a value spec | No (a driver others can read) | **Manual only**. The AI may then set its values |
| `custom.formula` **[SHOULD]** (pattern picker) / **[LATER]** (free text) | A named variable computed by a formula in the safe library (§5.3) | No | **Manual only** (FD-26) |
| `custom.revenue_line` **[MUST]** | A revenue line whose amount is a custom input or formula; carries timing, VAT and recurring flag | Yes, via `invoice_sale` | **Manual only** |
| `custom.cost_line` **[MUST]** | A direct or operating cost line; carries function, nature, timing, VAT | Yes, via `accrue_expense` | **Manual only** |
| `custom.other_income_expense` **[MUST]** | Operating other income or expense | Yes | **Manual only** |
| `custom.capex_line` **[MUST]** | An asset purchase with class and depreciation settings | Yes, via `buy_asset` | **Manual only** |
| `custom.memo` **[MUST]** | A KPI-style series shown in reports, never posted (for example assets under management, footfall) | No | **Manual only** |

There is no custom financing, equity or tax line: those must use the financing and tax components, so the ledger stays correct by construction. Any custom line's amount, however computed, enters the ledger only through these fixed posting patterns. Once a custom line exists, the AI may set its input values and switch it on or off, like any other line.

### 4.12 The Blank model **[MUST]**

A Blank model is an empty model with:
- required settings with **no defaults**: functional currency, start month, horizon, fiscal calendar, tax pack (the UI proposes values; each saved value carries provenance). The framework is IFRS for SMEs in V1;
- the default chart of accounts (§6.2);
- no dimensions, no components, no inputs;
- the full V1 palette of §4.10 and the custom variables of §4.11.

Every template is a Blank model plus a saved set of operations (instantiate components, create items, set inputs with provenance, optional switched-off presets). Instantiating a template is therefore an ordinary operation batch and can be undone like any other (M12).

In a chat-first Blank model (D10) the AI can add instances of any component type in the palette only after the founder has added the first instance of that type by hand, or picked a template that has it (FD-33 strict reading). The AI tells the founder which control to use; it never builds structure itself.

---

## 5. Formula language and the custom-formula question

### 5.1 Where formulas live

| Requirement | Rule |
|---|---|
| M01-5.1 **[MUST]** | Every component output is computed by **engine-owned formulas**: TypeScript code written from the catalogue rules cited in §4, versioned with `engine_version`, and covered by the tests in §12. Users and the AI change *inputs*, never these formulas |
| M01-5.2 **[MUST]** | Every engine formula also has a **readable rendering** in the Finioo formula notation (below), used by `explain()` and the "how we calculate" page. Example: `revenue.subscriptions[pro] = customers.active[pro] × price_monthly[pro]`. The rendering is generated from the code's metadata, not hand-written |
| M01-5.3 **[MUST]** | The canonical form of any formula is a JSON **abstract syntax tree (AST)**; the text is a projection of it. Printing the AST produces the text. Parsing typed text into the AST is [LATER] (§5.4) |
| M01-5.4 **[MUST]** | The notation is limited to functions that have an Excel equivalent, so a driver-layer Excel export with live formulas stays possible later (PU R18). Each function's Excel mapping is part of its definition |

### 5.2 The AI never writes formulas or wires variables (D9, FD-33)

| Requirement | Rule |
|---|---|
| M01-5.5 **[MUST]** | No operation available to the in-app AI, voice, MCP clients or API tokens can create, edit or delete a formula, choose a formula pattern for a custom variable, **choose or change the target of a declared slot or a link** (the wiring between variables), create a custom variable or a dimension, or change a component type's logic (§9.6). The AI may **read** formulas, **explain** them, and **set the values** they use |
| M01-5.6 **[MUST]** | A request such as "make marketing 15% of last month's revenue" is answered by the AI only through existing controls. If a marketing line already reads total revenue with a one-month lag, the AI sets `p = 15%`. If it does not, the AI says which manual control does it ("Marketing → Based on → Total revenue, last month") and never invents a workaround (no custom formula, no new line) |

### 5.3 The safe function library

Every function below is deterministic, side-effect free, unit-checked and Excel-mappable. Nothing else is callable. Engine-owned formulas use the library from Stage 0; manual custom formulas use it once the pattern picker ships (FD-26).

| Group | Function | Meaning | Excel mapping | Source |
|---|---|---|---|---|
| Arithmetic **[MUST]** | `+ − × ÷` | Division by 0 or `null` returns `null` ("n/a"), never 0 or infinity | `=IF(d=0,"n/a",n/d)` | `[A-12 · CONF · Microsoft floating-point article]` |
| **[MUST]** | `^` | Power. `a ^ b ^ c` and `−x ^ 2` without brackets are rejected (Excel evaluates `^` left to right and binds unary minus first) | `^` | `[A-13 · CONF · Excel "Calculation operators and precedence"; amended]` |
| Logic **[MUST]** | `= <> < <= > >=`, `and`, `or`, `not`, `if(c, a, b)` | `and`/`or` short-circuit; `if` requires its else branch; a comparison with `null` is `null`, so `if` takes the else branch | `IF`, `AND`, `OR` | `[A-13 · CONF]`, `[A-11 · CONF]` |
| Blanks **[MUST]** | `is_null(x)`, `if_null(x, y)` | Explicit tests only; `y` must be written, never implied | `IF(ISBLANK())` | `[A-11 · CONF]` |
| Time **[MUST]** | `x[−k]`, `prev(x)` | Value k ≥ 1 months earlier at the same items. A same-period self-reference is a circularity error | Relative column | `[A-05 · NA-E]`, `[A-06 · NA-E]` |
| **[MUST]** | `sum(x[−n..0])`, `avg(…)`, `ttm(x)`, `ytd(x)`, `qtd(x)` | Inclusive windows; YTD and QTD follow the dated fiscal calendar | `SUM` over a range | `[A-07 · CONF · IAS 34.20]` |
| **[MUST]** | `cumsum(x)` | Running balance (corkscrew) | Running `SUM` | `[G-20 · CONF · FAST §2.02]` |
| **[MUST]** | `days_in_month()`, `month()`, `fiscal_month()`, `fiscal_year()`, `months_in_fiscal_year()`, `period_index()`, `is_actual()` | Calendar helpers | `DAY(EOMONTH())` etc. | `[A-01 · CONF]`, `[A-02 · CONFLICT]`, `[A-23 · NA-E]` |
| Dimensions **[MUST]** | `sum`, `avg`, `min`, `max`, `median`, `count` across items or a range | `null` counts as 0 in `sum`; excluded from `avg`, `min`, `max`, `median`, `count` | `SUM`, `AVERAGE`, … | `[A-11 · CONF · Excel AVERAGE remarks]` |
| **[MUST]** | `x[dim = "a"]`, `x[dim in {…}]` | Filters; an unnamed dimension follows the cell | `SUMIFS` | `[A-08 · NA-E]` |
| **[LATER]** | `x$`, `x$[key = this.key]` | Absolute reference; one-item lookup; linked dimensions resolve automatically | `INDEX/MATCH` | `[A-09 · NA-E]` |
| Rounding **[MUST]** | `round(x, d)`, `roundup`, `rounddown`, `ceiling(x)`, `floor(x)` | `round` is half away from zero (§7.6) | `ROUND`, `ROUNDUP`, `ROUNDDOWN`, `CEILING`, `FLOOR` | `[A-27 · CONF · Excel ROUND]` |
| Shape **[MUST]** | `growth(base, g, per)`, `ramp(s, e, a, b)`, `seasonal(x, idx)`, `annual_split(total, w)` | Compound growth with stated period; linear ramp by month index; index averaging 1; weights summing to 1 | Expanded | `[B-35 · NA-E]`, `[B-40 · NA-E]`, `[B-33 · NA-U]`, `[B-32 · NA-U]` |
| **[SHOULD]** | `yoy(x, g)`, `s_ramp(s, e, a, b, k)`, `ramp_normalized(s, e)` | Same month last year; anchored S-curve; normalised ramp summing to 1 | Expanded | `[B-36 · NA-U]`, `[B-40 · NA-E]` |
| **[MUST]** | `spread(x, y)` | Convolution `Σ_{k=0..t} x(k) × y(t − k)` (lags, payment plans, pipeline cycles) | `SUMPRODUCT` over a reversed range | `[B-31 · NA-E]` |
| Finance **[MUST]** | `pmt`, `ipmt`, `ppmt`, `pv`, `fv` | Excel semantics; payments at period end; sign convention documented | Same names | `[D-21 · CONF]`, `[D-23 · CONF]`, `[J-12 · CORR]` |
| **[SHOULD]** | `npv(rate, flows)` | First flow **undiscounted** (Excel's NPV discounts it; the export adds it outside) | `NPV()` + first value | `[J-27 · CONF · Excel NPV]` |
| **[SHOULD]** | `irr(flows)`, `xirr(flows, dates)`, `xnpv(rate, flows, dates)` | Newton with bisection fallback, tolerance 1e-8; "no IRR" when flows never change sign; all roots listed when they change sign more than once. Needed by EIR loan fees and M09 | `IRR`, `XIRR`, `XNPV` | `[J-26 · CONF · Excel XIRR example 0.373362535]` |
| **[MUST]** | `sln(cost, salvage, life)`; `cagr(begin, end, years)` | | `SLN`, `RRI` | `[D-03 · CONF]`, `[J-37 · CONF]` |

**Excluded on purpose:** text functions, random numbers, `today()` and `now()` (a formula computes every period; the period is its date), external data, any write to another variable, any write to a ledger account or statement line, and same-period circular references. A formula may **read** computed outputs and statement totals (for example `statement.revenue_total`).

### 5.4 Grammar and rules

The grammar defines the text projection of the AST. A parser for typed formulas is **[LATER]** with the free-text editor (FD-26); in V1 formulas are built by the engine or by the pattern picker, which writes the AST directly.

```ebnf
formula    = expr ;
expr       = term , { ("+" | "-") , term } ;
term       = power , { ("*" | "/" | "×" | "÷") , power } ;
power      = unary , [ "^" , unary ] ;            (* chained ^ needs brackets *)
unary      = [ "-" ] , atom ;                     (* "-" may not apply directly to a power *)
atom       = number | percent | ref | call | "(" , expr , ")" | "null" ;
ref        = slug , [ "$" ] , [ "[" , selector , "]" ] ;
selector   = offset | range | filter ;
offset     = "-" , integer ;                      (* k >= 1 *)
range      = "-" , integer , ".." , ( "0" | "-" , integer ) ;
filter     = dim , ( "=" , item | "in" , "{" , item , { "," , item } , "}" ) ;
call       = fname , "(" , [ expr , { "," , expr } ] , ")" ;
percent    = number , "%" ;                       (* 50% = 0.5 *)
```

| Requirement | Rule |
|---|---|
| M01-5.7 **[SHOULD]** | Units are checked when a custom formula is saved: adding money to a percent, or money in two currencies, is a `#UNIT` error; the result's unit must equal the variable's declared unit (§7.7). (Engine formulas and value specs are unit-checked at compile from Stage 1, M01-7.30) |
| M01-5.8 **[MUST]** | Error messages are written so a person or an AI can act on them: position, the unknown reference, the three nearest matches, and the unit mismatch ("BDT + %") `[PU §6.2.4]` |
| M01-5.9 **[MUST]** | Error codes: `#REF` (unknown reference), `#UNIT` (unit mismatch), `#CIRC` (same-period cycle), `#NULL_REQUIRED` (a required input is blank), `#NO_ROLLUP` (series type missing), `#NUM` (non-finite result, or a posted amount at or beyond 10^15 minor units, §7.6), `#ARG` (bad argument count or type). A formula never returns `#DIV/0`; division by zero is `null` |
| M01-5.10 **[SHOULD]** | Limits: 2,000 characters and nesting depth 32 per formula |

### 5.5 May a manual user write custom formulas? (FD-26)

Causal and cfo.ai let users write formulas freely; LivePlan and Brixx do not (users there fake missing logic with tricks such as 100% churn) `[liveplan §8 Avoid 4; brixx §3 "expenses can't be based on other expenses"]`. PU A-2 lists user-defined formulas as V1-MUST, and D2 revised asks for a Blank model "with every knob". D9 forbids only the **AI** from writing formulas.

**Recommendation (details in §14, FD-26):** allow custom formulas for **manual users only**, in `custom.formula` variables (Blank models and as custom lines inside any template), from the safe library above, never touching posting rules. The guided **pattern picker** (A × B, A ÷ B, % of, sum of, lag, growth, min/max, if-threshold), which writes the same AST, is [SHOULD] (§4.11). Free-text editing and its parser are [LATER] (review M-13).

---

## 6. Accounting core

### 6.1 Double-entry posting

| Requirement | Rule | Source |
|---|---|---|
| M01-6.1 **[MUST]** | Every economic event is posted by one **posting rule**: a pure function from an event to journal lines. Users and the AI never write journal lines or statement values | `[G-01 · NA-E · Brixx §6.9; IAS 32.11 supports the outcome]` |
| M01-6.2 **[MUST]** | Within an entry, every line except the balancing one is rounded once (§7.6); the balancing line is computed as the **exact negative** of the sum of the others, so `Σ lines = 0` in integer minor units with no tolerance | `[G-01 · NA-E]`, `[A-27 · CONF]` |
| M01-6.3 **[MUST]** | When an amount is split into rounded parts (instalments, deferred-revenue months, allocations, depreciation), the remainder `T − Σ parts` goes to the **last** part so the parts add up exactly | `[A-28 · NA-U]` (largest-remainder allocation noted as an alternative, O-15) |
| M01-6.4 **[MUST]** | **Exactly three designed residuals, and no plug lines.** (1) The opening retained-earnings "balancing figure" (§6.7, FD-05). (2) The **funding gap**, a cash balancing line that records a financing inflow nobody has provided yet (§6.8, FD-04). (3) The actuals true-up (§3.6). Each is labelled, shown on its own line, and never netted into anything else (review m-1) | `[G-17 · CONF · IAS 32.11]` |
| M01-6.5 **[MUST]** | Every journal line carries: scenario, period, entry ID, rule name, component instance, dimension item, account, signed integer amount, and for expense lines a `function` and `nature` tag. Lines that touch a cash account carry a cash-flow tag (§6.6) | Engine |
| M01-6.6 **[MUST]** | Each posting rule tagged [MUST] has at least two hand-checked tests (§12.3) before Stage 3 exits; each [SHOULD] rule before it ships | rev3 §3.1 |

**Posting rule register.** Tags follow each component section; rules not marked are [MUST].

| Group | Rules | Sections |
|---|---|---|
| Sales and receivables | `invoice_sale`, `recognise_unbilled`, `bill_unbilled`, `collect_receivable`, `withhold_channel_fee`, `provide_bad_debt` (was `provide_ecl`), `write_off_receivable`; `invoice_agent_sale` [SHOULD] | §4.1, §4.6 |
| Subscriptions and contracts | `bill_subscription`, `recognise_deferred_revenue`, `release_setup_fee_on_churn`, `bill_contract`, `recognise_contract_revenue`, `refund_customer` | §4.1.4, §4.1.5 |
| Partners | `accrue_partner_cost`, `pay_partner` [SHOULD] | §4.1.9 |
| Inventory | `purchase_inventory`, `cost_of_sale_inventory`, `write_down_inventory` | §4.2.1 |
| Expenses and payables | `accrue_expense`, `prepay_expense`, `amortise_prepayment`, `pay_supplier` | §4.2, §4.3 |
| People | `accrue_salary`, `pay_salary`, `accrue_employer_cost`, `accrue_bonus`, `pay_bonus`, `accrue_commission`, `accrue_contractor_cost`; `accrue_pf`, `pay_pf`, `accrue_gratuity`, `settle_gratuity`, `accrue_wppf`, `pay_wppf` [LATER] | §4.4 |
| Assets | `buy_asset`, `pay_capex_supplier`, `depreciate`, `dispose_asset`, `write_off_asset`; `pay_deposit`, `refund_deposit`, `forfeit_deposit` [SHOULD] | §4.5 |
| Debt | `draw_loan`, `pay_loan_fee`, `accrue_interest`, `pay_interest`, `repay_principal`, `draw_credit_line`, `repay_credit_line`, `accrue_commitment_fee`, `earn_interest_on_cash`, `move_funding_gap`; `capitalise_interest` [SHOULD] | §4.7, §6.8 |
| Equity | `issue_shares`, `owner_contribution`, `owner_drawing`, `declare_dividend`, `pay_dividend`, `receive_safe`, `convert_safe`; `receive_note`, `accrue_note_interest`, `convert_note` [LATER] | §4.7.5, §4.7.6 |
| Tax | `settle_vat`, `accrue_income_tax`, `pay_income_tax`, `pay_advance_tax`, `apply_advance_tax`; `receive_vat_refund`, `vat_credit_lapse`, `accrue_vat_turnover_tax`, `pay_vat_turnover_tax` [SHOULD]; `pay_ait_at_import` [LATER] | §4.8 |
| Model-level | `open_balances` (day zero), `actuals_true_up` (seam) | §6.7, §3.6 |

Count: 56 [MUST], 11 [SHOULD], 10 [LATER] rules (77 in all).

### 6.2 Chart of accounts

One default chart for every V1 template and Blank. Templates may add **sub-accounts** (for example one revenue sub-account per stream, one receivable sub-account per sales channel) but never new account types. Each account maps to exactly one statement line `[G-03 · CONF · IAS 1.54, 82, 85]`.

**Account attributes** **[MUST]**

| Attribute | Values |
|---|---|
| `type` | asset, liability, equity, income, expense |
| `bs_class` | current, non-current (assets and liabilities); presentation splits computed for borrowings (§4.7.1) |
| `statement_line` | the line it maps to in the SME layout (§6.4–6.6); the IFRS 18 mapping is [LATER] |
| `cf_class` | cash; operating; investing; financing; or `policy:<name>` when the framework decides (interest, dividends) |
| `nature` | for expenses: staff, depreciation, amortisation, materials, write-downs, other |
| `is_cash` | true only for cash and cash equivalents |

**Default accounts** (each row is a requirement; the tag is in the code column)

| Code | Account | Type | Class / category | Cash-flow class |
|---|---|---|---|---|
| 1000 **[MUST]** | Cash and cash equivalents | Asset | Current | cash |
| 1100 **[MUST]** | Trade receivables (gross, incl. VAT; sub-account per channel) | Asset | Current | operating |
| 1110 **[MUST]** | Loss allowance (contra) | Asset | Current | operating |
| 1120 **[MUST]** | Unbilled receivables | Asset | Current | operating |
| 1130 **[MUST]** | Contract assets (conditional rights) | Asset | Current | operating |
| 1150 **[MUST]** | Other receivables (incl. interest receivable) | Asset | Current | operating |
| 1200 **[MUST]** | Inventories | Asset | Current | operating |
| 1300 **[MUST]** | Prepayments | Asset | Current | operating |
| 1400 **[MUST]** | Input VAT recoverable / VAT receivable | Asset | Current | operating |
| 1410 **[MUST]** | Current tax asset (advance tax and AIT when built) | Asset | Current | operating |
| 1500 **[LATER]** | Loans receivable (balance-yield) | Asset | Current / non-current | framework-dependent (O-06) |
| 1600 **[MUST]** | PPE – cost (sub-account per class) | Asset | Non-current | investing |
| 1610 **[MUST]** | PPE – accumulated depreciation (contra) | Asset | Non-current | investing (non-cash movements excluded) |
| 1700 **[MUST]** | Intangible assets (opening balances only in V1) | Asset | Non-current | investing |
| 1800 **[MUST]** | Other non-current assets (deposits; opening balances) | Asset | Non-current | investing |
| 2000 **[MUST]** | Trade payables | Liability | Current | operating |
| 2010 **[MUST]** | Capex payables | Liability | Current | investing |
| 2050 **[MUST]** | Accrued expenses | Liability | Current | operating |
| 2100 **[MUST]** | Accrued payroll | Liability | Current | operating |
| 2110 **[MUST]** | Bonuses payable | Liability | Current | operating |
| 2120 **[LATER]** | PF payable | Liability | Current | operating |
| 2130 **[LATER]** | WPPF payable | Liability | Current | operating |
| 2200 **[MUST]** | Contract liabilities (deferred revenue, customer deposits) | Liability | Current | operating |
| 2250 **[SHOULD]** | Payable to partners (agent pass-through) | Liability | Current | operating |
| 2300 **[MUST]** | VAT payable | Liability | Current | operating |
| 2310 **[SHOULD]** | VAT turnover tax payable | Liability | Current | operating |
| 2400 **[MUST]** | Income tax payable | Liability | Current | operating (taxes paid) |
| 2410 **[MUST]** | Dividends payable | Liability | Current | policy: dividends paid |
| 2500 **[MUST]** | Interest payable | Liability | Current | policy: interest paid |
| 2600 **[MUST]** | Borrowings – term loans (one sub-account per loan) | Liability | Split current / non-current | financing |
| 2610 **[MUST]** | Credit line | Liability | Current | financing |
| 2620 **[MUST]** | **Funding gap (unfunded need)** | Liability | Current | financing (its own labelled line) |
| 2700 **[LATER]** | Gratuity provision | Liability | Non-current | operating |
| 2800 **[MUST]** | SAFE (financial liability) | Liability | Non-current (current if conversion expected within 12 months) | financing |
| 2810 **[LATER]** | Convertible notes | Liability | As SAFE | financing |
| 3000 **[MUST]** | Share capital | Equity | | financing |
| 3010 **[MUST]** | Share premium | Equity | | financing |
| 3020 **[MUST]** | Owner capital | Equity | | financing |
| 3030 **[MUST]** | Owner drawings (contra) | Equity | | financing |
| 3100 **[MUST]** | Retained earnings (incl. opening balancing figure, flagged) | Equity | | — |
| 3300 **[LATER]** | Translation reserve | Equity | | — |
| 4000 **[MUST]** | Revenue – goods | Income | Operating | — |
| 4010 **[MUST]** | Revenue – services | Income | Operating | — |
| 4020 **[MUST]** | Revenue – subscriptions | Income | Operating | — |
| 4030 **[MUST]** | Revenue – setup fees | Income | Operating | — |
| 4040 **[MUST]** | Revenue – usage | Income | Operating | — |
| 4050 **[SHOULD]** | Revenue – commissions (agent) | Income | Operating | — |
| 4060 **[LATER]** | Revenue – interest and fees (balance-yield) | Income | Operating for a lender (O-06) | — |
| 4090 **[MUST]** | Revenue refunds and discounts (contra) | Income | Operating | — |
| 4100 **[MUST]** | Other operating income (incl. gains on disposal) | Income | Operating | — |
| 4200 **[MUST]** | Finance income (interest on cash) | Income | Finance income | policy: interest received (revision 4) |
| 5000 **[MUST]** | Cost of sales – goods | Expense | Operating; function cost of sales; nature materials | — |
| 5010 **[MUST]** | Cost of sales – services, contractors and partner costs | Expense | Operating; cost of sales; nature other | — |
| 5020 **[MUST]** | Inventory write-downs and shrinkage | Expense | Operating; cost of sales; nature write-downs | — |
| 6000 **[MUST]** | Employee benefits – salaries | Expense | Operating; function by tag; nature staff | — |
| 6010 **[MUST]** | Employee benefits – bonuses and commissions | Expense | Operating; nature staff | — |
| 6020 **[MUST]** | Employee benefits – employer contributions (PF, gratuity when built) | Expense | Operating; nature staff | — |
| 6030 **[LATER]** | WPPF | Expense | Operating; nature staff | — |
| 6100 **[MUST]** | Marketing and advertising | Expense | Operating; sales and marketing | — |
| 6200 **[MUST]** | Rent and occupancy | Expense | Operating | — |
| 6300 **[MUST]** | Professional fees (incl. non-billable contractors) | Expense | Operating | — |
| 6400 **[MUST]** | Software, hosting and tools | Expense | Operating | — |
| 6500 **[MUST]** | Other operating expenses (incl. other taxes, VAT turnover tax, forfeited deposits) | Expense | Operating | — |
| 6600 **[MUST]** | Depreciation | Expense | Operating; nature depreciation | — |
| 6610 **[MUST]** | Amortisation | Expense | Operating; nature amortisation | — |
| 6620 **[LATER]** | Impairment | Expense | Operating | — |
| 6700 **[MUST]** | Bad debt expense | Expense | Operating | — |
| 6800 **[MUST]** | Payment processing and store fees | Expense | Operating (cost of sales by default) | — |
| 6900 **[MUST]** | Loss on disposal and write-off | Expense | Operating | — |
| 7000 **[MUST]** | Finance costs – interest on borrowings | Expense | Finance costs | policy: interest paid (revision 4) |
| 7010 **[MUST]** | Finance costs – credit line interest and commitment fees | Expense | Finance costs | policy: interest paid (revision 4) |
| 7020 **[MUST]** | Finance costs – loan fees | Expense | Finance costs | policy: interest paid (revision 4; loan fees follow the interest-paid policy, a labelled convention) |
| 8000 **[MUST]** | Income tax expense (incl. turnover tax, policy note) | Expense | Income tax | — |
| 9000 **[MUST]** | **Unmapped – needs review** (imports only) | Suspense | — | — |
| 9100 **[MUST]** | **Actuals true-up (unexplained difference)** | Expense/income | Own line after operating profit (§6.4; revision 4) | operating |

Account 9000 holds imported amounts that are not yet mapped, so statements still add up to the ledger. It must never reach a finished statement as "Other"; pack export is blocked while it is non-zero `[G-03 · CONF · IFRS 18 staff paper: use "other" only when no more informative label exists]`.

**Expense presentation by function and nature.** Accounts are by **nature**; each expense line carries a **function** tag. The P&L by function aggregates the tags; the note by nature aggregates the accounts. This gives both views from one ledger `[G-06 · CONF · IAS 1.99, 104; IFRS 18 specified expenses by nature]`.

### 6.3 Reporting framework and statement structure (FD-27)

FD-27 option (a), recommended in revision 2 (review M-13): **V1 offers the IFRS for SMEs layout only.** The ledger does not depend on the framework, so the full-IFRS (IFRS 18) layout can be added in V1.x as a second mapping after O-04 and O-07 are closed. Its rules are kept in the right-hand column so the schema leaves room.

| Item | IFRS for SMEs **[MUST]** (V1) | Full IFRS with IFRS 18 **[LATER]** | Source |
|---|---|---|---|
| P&L subtotals | Revenue → gross profit → operating profit → finance income and finance costs → profit before tax → tax → profit | Revenue → gross profit → **operating profit** (required) → investing category → **profit before financing and income taxes** (required) → financing category → profit before tax → tax → **profit** (required) | `[G-04 · CORR · IFRS 18 categories (IASB staff paper; ACCA)]`; SME 5.5 |
| Other operating income | Inside operating profit | Inside operating profit | `[G-04 · CORR]` |
| EBITDA | Memo line: operating profit + depreciation + amortisation + impairment | Same; the subtotal IFRS 18.118 exempts from management-performance-measure disclosure | `[G-05 · CORR · IFRS 18.118 via BDO (secondary)]` |
| Cash-flow start line | Profit or loss | Operating profit, with "income taxes paid" as a separate operating line | `[G-11 · CORR · IAS 7.18(b), 20; IFRS 18 amendments (KPMG); SME 7.8]` |
| Interest paid | Policy: operating (template default) or financing, stated in the notes, applied consistently | Financing (no choice) | `[G-13 · CORR · SME 7.14–7.16; IFRS 18 amendments to IAS 7]` |
| Interest and dividends received | Policy: operating (default) or investing | Investing | `[G-13 · CORR]` |
| Dividends paid | Policy: financing (default) or operating | Financing | `[G-13 · CORR]` |
| Borrowing costs | Always expensed (s.25) | IAS 23 capitalisation: parked with the construction templates (§18.2) | `[J-05 · CORR · SME s.25 via AP30D]`, decision R2 |
| Leases | Rent expense (SME s.20, not aligned with IFRS 16) | "IFRS 16 not applied" label | `[D-18 · CONF · Later]` |
| Bad debts, commissions, loan fees | Section 11 and Section 23 wording (§4.6 M01-4.7, §4.4, §4.7.1), with the unverified paragraphs listed in §16 | IFRS 9 ECL, IFRS 15.91 flag, IFRS 9 EIR | sources-D-E-F-J F-05, D-29; sources-B-C-H C-30 |
| Profit agreement (ID-04) | P&L profit = first line of indirect cash flow | P&L operating profit = first line of indirect cash flow | `[G-15 · CORR]` |

**Bangladesh context.** The FRC requires full IFRS for public-interest entities; others may use IFRS for SMEs. PIE thresholds (secondary, 2015 summary): revenue ৳5 crore plus one of 50 employees, ৳3 crore property or ৳1 crore liabilities. A seed-stage SaaS company, a single supershop or a small agency is usually not a PIE. FRC adoption of IFRS 18 and of the IFRS for SMEs third edition is UNVERIFIED (O-07) `[G-04 · CORR, BD note; XBRL International 26 Apr 2026]`. A V1 model that crosses the PIE thresholds shows a warning **[SHOULD]**: "this company may be a public-interest entity required to use full IFRS, which V1 does not lay out".

### 6.4 Income statement **[MUST]**

**IFRS for SMEs layout (by function)**

| Line | Built from |
|---|---|
| Revenue (by stream; refunds and discounts deducted) | Income accounts 4000–4090 |
| Cost of sales | Expense lines tagged cost of sales |
| **Gross profit** | `Revenue − Cost of sales` `[C-07 · CONF]` |
| Sales and marketing; research and development; general and administrative | Expense lines by function tag; depreciation sits inside the functions, not on its own line `[G-04 · CORR, second point]` |
| Other operating income and expenses | 4100, 6900 |
| **Operating profit** | |
| Actuals true-up (unexplained difference) | 9100, on its own line and only when non-zero; never inside operating profit, EBITDA, gross margin or any M05 metric; carries the hard warning of M01-3.32 (revision 4) |
| Finance income | 4200 |
| Finance costs | 7000–7020 |
| **Profit before tax** | |
| Income tax expense | 8000 |
| **Profit for the period** | |
| Memo: EBITDA; depreciation and amortisation; employee benefits by nature | `[G-05 · CORR]`, `[G-06 · CONF]` |

Standard names are used throughout: "gross profit" (amount), "gross margin" (%), EBITDA and operating profit shown separately, never "operating income = EBITDA" `[G-04 · CORR]`; `[liveplan §8 Avoid 9]`. Fixes PoC C-3 (a fake 25% COGS, EBITDA below net profit, no D&A, interest or tax).

### 6.5 Balance sheet **[MUST]**

| Section | Lines |
|---|---|
| Non-current assets | PPE (net), intangible assets, other non-current assets (deposits) |
| Current assets | Inventories, trade receivables (net of loss allowance), unbilled receivables and contract assets, other receivables, prepayments, VAT receivable, current tax asset, cash and cash equivalents |
| Current liabilities | Trade payables, capex payables, accruals and payroll liabilities, contract liabilities, payable to partners, VAT payable, income tax payable, dividends payable, interest payable, current borrowings (incl. the credit line), **funding gap (unfunded need)**, SAFEs classified current |
| Non-current liabilities | Non-current borrowings, SAFEs classified non-current |

**SAFE classification (revision 4, aligning with account 2800).** A SAFE is non-current by default. It is shown as current from the month its expected conversion or settlement date (an input from M09, or the date of a modelled priced round) falls within the next 12 months. The basis for this classification under IFRS for SMEs is a CA-review item (O-29).
| Equity | Share capital, share premium, owner capital less drawings, **retained earnings brought forward**, **current-year earnings** |

`[G-07 · CONF · IAS 1.54, 60, 66, 69; SME 4.4]`. Current-year earnings `CYE(t) = NI(t)` in the first month of a fiscal year, otherwise `CYE(t − 1) + NI(t)`, rolled into retained earnings at year end (a presentation roll, not a journal entry) `[G-08 · CONF · IAS 1.106(d); SME 6.5]`. The statement of changes in equity shows, per component, opening + profit + issues − dividends declared ± conversions = closing `[G-09 · CONF + amendment]`.

**"Not modelled" labels** carried on every pack: deferred tax; IAS 38 development capitalisation; share-based payment; foreign-currency balances not remeasured at closing rates (§7.8); SAFE measured at cost, not fair value (FD-08); WPPF, PF and gratuity for a BD company (FD-31); and, when used, loan fees expensed at drawdown, tax depreciation equal to book, simplified VAT timing, and deposits at the amount paid.

### 6.6 Cash flow statement

| Requirement | Rule | Source |
|---|---|---|
| M01-6.7 **[MUST]** | **Indirect method** (review m-8; corrected in revision 4): `CFO = profit or loss + (a) + (b) + (c)`, with `policy:` classes resolved through the framework settings first. **(a) Non-operating add-backs:** every profit-or-loss amount whose counter-line in its journal entry is a **balance account outside operating** (investing or financing) is reversed: depreciation and amortisation (against 1610, 1700), gains and losses on disposal and asset write-offs (against PPE), EIR accretion and capitalised interest (against borrowings), and accrued interest and fees when the interest-paid policy is financing (against 2500). **(b) Policy cash items:** finance income received and finance costs paid **directly in cash** are deducted or added back when the policy classifies those cash flows outside operating. **(c) Operating movements:** `Σ over every balance account whose cf_class is operating of (−Δasset or +Δliability)`. A profit-or-loss amount whose counter-account is itself operating (bad debts against the loss allowance 1110, shrinkage and write-downs against inventories 1200, interest against 2500 under the operating policy, income tax against 2400) is **never** added back in (a): its movement is already in (c), and adding it back too would count it twice. Defining CFO over every operating account (rather than a hand-kept list) covers VAT receivable, advance tax, partner payables, bonuses, contract assets and every account added later. Investing and financing come from the movements of their accounts, **excluding non-cash movements** (below). The full-IFRS start line (operating profit, "income taxes paid") is [LATER]. *Why revision 4 changed it:* revision 3 added back bad debts, shrinkage and non-cash interest **and** summed the operating accounts they are credited to, so `Dr Bad debt 100 / Cr Loss allowance 100` gave profit −100, add-back +100 and −Δ1110 +100: an operating cash flow of +100 with no cash moving, failing ID-13 in every G2 and G3 month with shrinkage or bad debts | `[G-11 · CORR · IAS 7.18(b), 20; SME 7.8]` (fixes PoC C-2) |
| M01-6.8 **[MUST]** | **Direct method**, built from the ledger. **Revision 4:** every posting rule that has a cash leg declares, in its definition, the cash-flow class of each cash line (operating, investing, financing, or a `policy:` class), and the line carries it as `cf_tag`; `policy:` classes resolve through the framework settings. The direct method sums cash lines by `cf_tag`. A posting rule with a cash leg and no declared class fails a build-time test over the rule register, and an entry whose cash lines' tags do not sum to the cash movement is rejected (`E_IDENTITY`). The indirect method keeps using account `cf_class` (M01-6.7), so the two sources of classification are independent and ID-13 compares them. Classes of the cash legs: see the table below | `[G-12 · CONF · IAS 7.18(a), 19]`; `[D-09 · CONF · IAS 7.16(b)]` for disposal proceeds |
| M01-6.9 **[MUST]** | The two methods share **no code past the ledger** and must agree per category (operating, investing, financing) per period: ID-13 | rev3 §3.2 |
| M01-6.10 **[MUST]** | **Non-cash transactions** are excluded from investing and financing and listed in a note: SAFE conversions, capitalised interest, EIR accretion, assets bought on credit until paid, dividends declared but unpaid | IAS 7.43 (via `[G-11 · CORR]`) |
| M01-6.11 **[MUST]** | **Tie-out:** `CFO + CFI + CFF + FX effect on cash = Cash(t) − Cash(t − 1)`; balance-sheet cash = closing cash on the cash flow; `Cash_open(t) = Cash_close(t − 1)` (ID-02). In V1 every cash balance is in the functional currency, so the FX line is structurally present and always 0 | `[G-14 · CORR · IAS 7.28, 45; SME 7.13, 7.20]` |
| M01-6.11a **[MUST]** | The movement in the funding gap is shown in financing activities as its own line, "Funding gap (unfunded need)", **outside** any "financing raised" subtotal, with the note "not a source of cash: shows the cash the plan needs and has not arranged" (review m-1) | `[D-34 · CONF]` |
| M01-6.12 **[MUST]** | Free cash flow is a metric (M05), labelled with its formula and the framework | `[G-16 · NA-U]` |

**Cash-leg classes declared by the posting rules (M01-6.8; revision 4).** Every rule in §6.1 with a cash leg appears here. A posting test per rule asserts ID-13 for one entry of that rule alone.

| Class | Rules (cash leg) |
|---|---|
| Operating | `collect_receivable`, `refund_customer`, `pay_supplier`, `prepay_expense` (when paid in cash), `pay_salary`, `pay_bonus`, `pay_partner`, `settle_vat`, `receive_vat_refund`, `pay_vat_turnover_tax`, `pay_income_tax`, `pay_advance_tax`, `actuals_true_up` (when it corrects cash); LATER: `pay_pf`, `settle_gratuity`, `pay_wppf`, `pay_ait_at_import` |
| Investing | `buy_asset` (when paid in cash), `pay_capex_supplier`, `dispose_asset` (the net proceeds; IAS 7.16(b)), `pay_deposit`, `refund_deposit` |
| Financing | `draw_loan`, `repay_principal`, `draw_credit_line`, `repay_credit_line`, `move_funding_gap` (its own line, M01-6.11a), `issue_shares`, `owner_contribution`, `owner_drawing`, `receive_safe`, `pay_loan_fee` under EIR [SHOULD] (the fee reduces the borrowing's carrying amount); LATER: `receive_note` |
| `policy: interest paid` | `pay_interest`, `pay_loan_fee` (simplified, cash against 7020) |
| `policy: interest received` | `earn_interest_on_cash` (cash against 4200) |
| `policy: dividends paid` | `pay_dividend` |
| No cash leg | `open_balances` is the day-zero position, not a cash flow |

### 6.7 Opening balances (FD-05)

| Requirement | Rule | Source |
|---|---|---|
| M01-6.13 **[MUST]** | The day-zero balance sheet is entered on one screen: cash, receivables (with collection months), inventory (units and cost layers, or value by category), prepayments (with release months), deposits, other assets, payables (with payment months), accruals, payroll liabilities, tax payable or receivable, VAT payable or credit, share capital and premium or owner capital, SAFEs | `[G-17 · CONF · IAS 32.11]`, `[F-14 · NA-E]` |
| M01-6.14 **[MUST]** | Rows owned by components are **derived and read-only** on that screen, with a link to their source: existing assets (cost, accumulated depreciation, remaining life `[D-11 · CONF]`), existing loans (balance, remaining instalments `[D-31 · CONF]`), deferred revenue (from opening subscribers and their renewal months `[B-11 · NA-E]`), inventory | `[G-18 · NA-E · Brixx §5.4]` |
| M01-6.15 **[MUST]** | The opening tax position includes: tax payable or receivable and the loss pool **by assessment year of origin**. The unabsorbed-depreciation pool [LATER], the turnover-tax credit pool [SHOULD] and the tax written-down value per tax class [SHOULD] join it when their rules ship (book NBV is not a substitute) | `[E-09 · CONF · ITA s.70(5), 71]` |
| M01-6.16 **[MUST]** | `Opening retained earnings = Total assets − Total liabilities − other equity`, shown and labelled "balancing figure". Exact warnings (review m-20): (a) opening retained earnings > 0 while the founder has marked the business "pre-revenue" (a required yes/no on the opening screen); (b) the absolute value of opening retained earnings exceeds total opening assets. It is the only balancing figure the engine creates at day zero | `[G-17 · CONF]`; FD-05 |
| M01-6.17 **[MUST]** | A new venture starts the model at its first cost month and models pre-revenue months as ordinary months, never as a separate start-up table | `[G-19 · NA-E]` |

### 6.8 The funding gap (FD-04) **[MUST]**

When cash would go below zero and no facility (or no remaining facility headroom) covers it, the engine does **not** invent an overdraft and does **not** show negative cash as an asset `[D-34 · CONF · IAS 7.8; IFRS IC agenda decision June 2018]` (fixes PoC C-1, PoC C-6).

```
UnconstrainedCash(t) = Cash_close(t−1) − FundingGap(t−1) + every cash flow of month t except funding-gap movements
                       (after credit-line sweeps up to their limits)
                     = UnconstrainedCash(t−1) + flows(t)
FundingGap(t)        = max(0, −UnconstrainedCash(t))
Cash_close(t)        = max(0,  UnconstrainedCash(t))
move_funding_gap(t)  = FundingGap(t) − FundingGap(t−1)   → Dr Cash / Cr Funding gap when positive; Dr Funding gap / Cr Cash when negative
```

**Correction in revision 2 (review M-1).** Revision 1 started `UnconstrainedCash` from the constrained cash `Cash_close(t−1)`, which is never below 0, so it forgot an existing gap. The ledger then posted cash of −70 where the formula claimed +30. Subtracting last month's gap restores `Cash_close = max(0, U)` and ID-02.

**Worked example** (also a kernel vector, §12.2):

| Month | Flows of the month | UnconstrainedCash | Funding gap | `move_funding_gap` | Cash posted (= previous cash + flows + move) |
|---|---|---|---|---|---|
| 1 | −100 | 0 − 0 − 100 = **−100** | 100 | +100 (Dr Cash / Cr Funding gap) | 0 − 100 + 100 = **0** |
| 2 | +30 | 0 − 100 + 30 = **−70** | 70 | −30 (Dr Funding gap / Cr Cash) | 0 + 30 − 30 = **0** |
| 3 | +100 | 0 − 70 + 100 = **+30** | 0 | −70 | 0 + 100 − 70 = **30** |

Under revision 1's formula, month 2 gave U = 0 + 30 = 30, so the gap fell to 0, the move was −100 and the posted cash was 0 + 30 − 100 = **−70**: a broken ID-02 and ID-X04.

| Requirement | Rule |
|---|---|
| M01-6.18 **[MUST]** | The funding gap is a current liability with **no interest**, shown as its own line "Funding gap (unfunded need)" (M01-6.11a) and with a hard (non-blocking) warning naming the first month and the peak |
| M01-6.19 **[MUST]** | Credit lines are drawn first, up to their limits; only the remainder becomes a funding gap |
| M01-6.20 **[MUST]** | When later cash flows are positive, the gap falls before cash builds up again, so the gap balance always equals the cumulative unfunded need (ID-X08) |
| M01-6.21 **[MUST]** | The engine exposes `UnconstrainedCash`, `FundingGap` and the first month with a gap (or with cash below `minimum_cash`) for M05's runway, cash-zero date, low point and raise planner `[H-25 · CONFLICT]`, `[H-26 · NA-E]`, `[H-28 · NA-U]`. M05 reads the corrected series |

### 6.9 Identity checks

All identities run on every recompute, for every scenario and every period, and their results are returned in every operation receipt, to the UI, the AI and MCP. Posted amounts are compared **exactly** in integer minor units; rates and ratios within 1e-6 relative (rev3 §3.4). Numbers follow PU §6.3 with the corrections from the Phase 3 sources; IDs were renamed in revision 2 (review m-3).

**Hard identities ID-01 to ID-19**

| # | Identity | Exact formula | Applies | Source |
|---|---|---|---|---|
| ID-01 **[MUST]** | Balance sheet balances | `Σ assets(t) − (Σ liabilities(t) + Σ equity(t)) = 0` | All | `[G-10 · CONF · IAS 32.11]` |
| ID-02 **[MUST]** | Cash ties out | `Cash_BS(t) = CF closing cash(t)`; `CF opening cash(t) = Cash_BS(t−1)`; `CF opening cash(0) = opening balance cash`; `CFO + CFI + CFF + FX effect = Cash(t) − Cash(t−1)` | All | `[G-14 · CORR · IAS 7.28, 45]` |
| ID-03 **[MUST]** | Retained earnings roll forward | `(RE b/f + CYE)(t) = (RE b/f + CYE)(t−1) + NI(t) − Dividends declared(t)` | All | `[G-08 · CONF · SME 6.5 ("declared")]` |
| ID-04 **[MUST]** | Profit agrees across statements | `P&L profit(t) = first line of indirect CF(t)`; `profit(t) = NI taken to retained earnings(t)`. (IFRS 18 variant [LATER]: operating profit = first line) | All | `[G-15 · CORR]` |
| ID-05 **[MUST]** | Fixed assets roll forward | Per asset: `Cost_close = Cost_open + Additions − Disposals_cost`; `AccDep_close = AccDep_open + Dep − Disposals_accdep`; `0 ≤ AccDep ≤ Cost − Residual` | Assets | `[D-08 · CONF · IAS 16.73(d)–(e)]` |
| ID-06 **[MUST]** | Debt rolls forward | Per loan, on the **contractual** memo balance (review m-11): `Bal_close = Bal_open + Drawdown + Capitalised interest − Principal repaid`; `Bal ≥ 0`; `Bal(maturity) = 0` (or the balloon, [LATER]); instalments equal the Excel PMT/IPMT/PPMT oracle | Debt | `[D-20 · CONF]`, `[D-21 · CONF]` |
| ID-07 **[MUST]** | Tax balances roll forward | `VATpayable_close = open + output − creditable input − paid + refunds received`; `TaxPayable_close = open + current tax expense − tax paid − advance tax and AIT credited` | Tax | `[E-07 · CONF · IAS 12.12]`, `[E-21 · CORR]` |
| ID-08 **[MUST]** | Working capital rolls forward | `AR_close = AR_open + invoices incl. VAT − collections − fees withheld by channels − write-offs`; `AP_close = AP_open + credit purchases incl. VAT − payments`; `Inv_close = Inv_open + purchases − COGS − write-offs` (per item or category) | Working capital | `[F-04 · CONF]`, `[F-06 · CONF]`, `[F-10 · CONF]` |
| ID-09 **[MUST]** | Customers roll forward | Per plan (free and trial plans included): `Cust_close = Cust_open + New + Reactivated + MovesIn − Churned − MovesOut`; across plans moves net to zero | Subscriptions | `[B-09 · CONF]` |
| ID-10 **[MUST]** | MRR bridge closes | `MRR_close = MRR_open + New + Expansion + Reactivation − Contraction − Churned + FX movement`; gap exactly 0 | SaaS | `[H-04 · CONF · Stripe; ChartMogul; Hsu]` |
| ID-11 **[LATER]** | Cap table complete | Fully diluted ownership sums to 100%; the unissued pool receives 0 in any distribution. **Dormant until M09 supplies the cap table** (review m-16) | Equity | `[I-34 · CONF]` |
| ID-12 **[MUST]** | Aggregation consistent | For every roll-up period P: flows `Σ_{t∈P} X(t) = X(P)`; stocks `X(P) = X(last month of P)`; rates recomputed from rolled-up parts; holds for July–June, January–December and short-year calendars | All | `[G-21 · CONF · IAS 1.10; IAS 34.20]` |
| ID-13 **[MUST]** | Two cash flows agree | `Direct_c(t) = Indirect_c(t)` for c ∈ {operating, investing, financing} | All | `[G-12 · CONF]`; rev3 §3.2 |
| ID-14 **[MUST]** | Deferred revenue rolls forward | `DR_close = DR_open + Billings_exVAT − Refund_unearned − Revenue released (incl. setup fees released on churn)`; `DR ≥ 0` | Subscriptions, contracts | `[B-17 · CORR · IFRS 15.105–108]` |
| ID-15 **[LATER]** | Share ledger consistent | `Σ holder shares = issued shares` per class; `granted + unissued = authorised pool`; converted SAFE carrying amount = 0. **Dormant until M09** (review m-16) | Equity | `[I-01 · CONF]` |
| ID-16 **[LATER]** | Sources equal uses | Parked with the construction templates (§18.3) | Project templates | `[J-01 · NA-U]` |
| ID-17 **[MUST]** | Loss pool rolls forward | `Pool_close = Pool_open + Loss − Utilised − Expired`; `Utilised ≤ TaxableProfit × cap%`; no loss older than the statutory limit remains | Tax | `[E-03 · CONF]`, `[E-14 · CONF]` |
| ID-18 **[SHOULD]** | Turnover-tax credit pool rolls forward | `Pool_close = Pool_open + max(0, TT − Regular) − Used`; `Used = min(Pool_open, max(0, Regular − TT))` | BD tax | `[E-13 · CONF (secondary)]` |
| ID-19 **[MUST]** | Determinism | Same canonical inputs + same engine version + same rule-pack versions → identical output hash (§7.9) | All | `[A-31 · NA-E]` |

**Engine identities ID-X01 to ID-X14** (added by this module)

| # | Identity | Exact formula | Source |
|---|---|---|---|
| ID-X01 **[MUST]** | Every entry balances | `Σ amount_minor over each journal entry = 0` | `[G-01 · NA-E]` |
| ID-X02 **[MUST]** | Trial balance | `Σ all account balances(t) = 0` for every period | `[G-02 · NA-E]` |
| ID-X03 **[MUST]** | Every balance account rolls forward | `closing(t) = opening(t) + debits(t) − credits(t)` and `opening(t) = closing(t−1)`, on the **ledger (carrying)** balance of every account, including borrowings, unbilled, contract assets, loss allowance, prepayments, accruals, payroll liabilities, interest payable, dividends payable, partner payable, SAFEs and deposits | `[G-20 · CONF · FAST corkscrew]` |
| ID-X04 **[MUST]** | Cash never negative | `Cash_BS(t) ≥ 0`; shortfalls appear only as credit-line draws or the funding gap | `[D-34 · CONF]` |
| ID-X05 **[MUST]** | Billings, revenue and deferral agree | `Billings_exVAT(t) − Revenue_from_billing(t) = ΔContract liabilities(t) − ΔUnbilled(t) − ΔContract assets(t) + Refund_unearned(t)` per stream | `[H-34 · CONF · a16z #7]` |
| ID-X06 **[MUST]** | Numbers are finite integers | No NaN or ±∞ anywhere; every posted amount is an integer with `|amount| < 10^15` minor units (§7.6) | rev3 §4.2 property 8 |
| ID-X07 **[MUST]** | Non-negative balances | Inventory, contract liabilities, contract assets, loan balances, NBV − residual, credit line, deposits ≥ 0; credit line ≤ limit; funding gap ≥ 0 | `[D-32 · CONF]`, `[F-10 · CONF]` |
| ID-X08 **[MUST]** | Funding gap exclusive | `Cash_BS(t) × FundingGap(t) = 0` (never both positive) and `FundingGap(t) = max(0, −UnconstrainedCash(t))` with `UnconstrainedCash` as corrected in §6.8 | `[D-34 · CONF]` |
| ID-X09 **[MUST]** | Shares sum to one | Every share vector (plan mix, channel mix, payer mix, timing weights + unpaid, cycle and lag weights) sums to exactly 1 (validation, re-asserted at compute) | `[B-13 · NA-E]`, `[F-01 · NA-E]` |
| ID-X10 **[MUST]** | Opening position balances | After deriving opening retained earnings, the opening balance sheet satisfies ID-01 | `[G-17 · CONF]` |
| ID-X11 **[SHOULD]** | Partner payable rolls forward | `Payable_close = open + partner share collected − paid to partner` | `[B-42 · CONF]` |
| ID-X12 **[MUST]** | Expense views agree | `Σ expenses by function = Σ expenses by nature` per period | `[G-06 · CONF]` |
| ID-X13 **[SHOULD]** | Statutory caps respected | VAT turnover tax ≤ statutory cap; total tax allowances ≤ asset cost. (The festival bonus cap `k ≤ 1` is enforced at input as `E_RANGE`, [MUST]) | `[E-24 · CORR]`, `[C-26 · CORR]`, `[E-15 · CORR]` |
| ID-X14 **[MUST]** | Zero equals absent (spot) | On every recompute, any enabled instance whose every volume input is 0 posts no lines (the full metamorphic test M3 runs in CI) | `[A-33 · NA-E]` |

### 6.10 When an identity fails, and soft guardrails

| Requirement | Rule | Source |
|---|---|---|
| M01-6.22 **[MUST]** | With valid inputs every identity holds by construction, so a failure is an **engine defect**, not a user error. The whole operation batch is rolled back; the caller (UI, AI, MCP, API) receives "Finioo found an internal inconsistency; nothing was saved; this has been reported"; a top-priority defect is filed automatically with the operation log, the failing identity, the period and the accounts involved | `[A-36 · NA-E]`, `[G-10 · CONF]` (fixes PoC C-1's tautological "balanced" badge) |
| M01-6.23 **[MUST]** | Invalid inputs (wrong type, out of range, unknown reference, shares not summing to 1) are rejected **before** compute with typed, machine-readable errors the AI can fix itself. That is a type check, not an approval step | `[A-36 · NA-E]`, D3 |
| M01-6.24 **[MUST]** | **Soft guardrails** never block; they appear in the checks panel and feed M07. Each has an exact rule (review m-20), listed below | PU §6.3; source rows above |
| M01-6.24a **[MUST]** | **Windows for the VAT registration guardrail (revision 6, EG-26, M03 EG-R09 and finding F-8; clarification).** "Annual turnover" is tested on two bases at once, using posted (rounded) net revenue excluding VAT, actuals included (M01-7.27): (a) every **complete fiscal year** inside the horizon (the reporting calendar, §3.3); (b) every window of **12 consecutive months** inside the horizon (inclusive, M01-3.24). The guardrail fires on the **first** window, in month order of the window's last month, whose turnover reaches ৳50 lakh, naming that month, the basis and the amount; a later crossing on the other basis does not fire again. Windows that would need months before the model start are not formed (pre-start flows read 0, M01-3.34, which would understate turnover). Labelled "legal period basis UNVERIFIED" (P3B-08); the M03 detector RT-VAT-REG handles early warning. The **income** turnover-tax threshold keeps its statutory income-year basis `[E-12 · CORR]` | `[E-24 · CORR]`; window convention NA-E |

| Guardrail | Exact rule | Tag |
|---|---|---|
| Funding gap present | `FundingGap(t) > 0` in any month; names the first month and the peak | **[MUST]** |
| Cash below minimum | `Cash(t) < minimum_cash` in any month | **[MUST]** |
| EBITDA definition check (replaces "EBITDA below net profit" in revision 4) | Not a warning: T-C3 asserts `EBITDA = operating profit + depreciation + amortisation + impairment` on every recompute. The old rule `EBITDA < NI` fired on healthy models whose finance income exceeds D&A + finance costs + tax | **[MUST]** |
| Mixed inventory cost formulas | One model uses units mode (FIFO) and value mode (weighted average) at once (§4.2.1, IFRS for SMEs 13.18) | **[MUST]** |
| Fixed cost entered as a % | A `cost.percent` or `opex.percent` line whose nature is staff, rent, depreciation or interest | **[MUST]** |
| Utilisation high | Delivered utilisation > 90% in any month (the template may set another number; the warning shows it) | **[MUST]** |
| UNVERIFIED parameter in use | Any posting used a parameter whose status is UNVERIFIED | **[MUST]** |
| Dividend capped | A dividend was reduced to keep retained earnings ≥ 0 | **[MUST]** |
| Commission capitalisation note | A commission line linked to a contract longer than 12 months (wording per framework, §4.4) | **[MUST]** |
| Loan instalment differs | `|recomputed instalment − founder's instalment| > 1 minor unit` | **[MUST]** |
| Loan fees expensed | Simplified fee treatment used with fees > 1% of the amount drawn | **[MUST]** |
| Advance tax not modelled | BD company with taxable income > ৳10 lakh in an income year while advance tax is not built or off | **[MUST]** |
| Proprietorship on the company pack | `owner_capital` used with the BD estimate pack | **[MUST]** |
| VAT registration threshold | Turnover (total net revenue excluding VAT) ≥ ৳50 lakh in a window of M01-6.24a, in a BD model where any enabled sales line is on the VAT turnover-tax regime or unregistered (revision 6: windows stated) | **[MUST]** |
| Line reads part of a per-item total (revision 6) | A reading instance with dimension D reads an aggregate slot (total net revenue, a group) some of whose enabled members lack D; names those members, which are left out of every item's base (M01-2.9a (4)) | **[MUST]** |
| Receivable days drift | At a fiscal year end, `AR net of VAT ÷ revenue × days in year` differs by more than 15 days from the weighted days of the streams' timing profiles | **[SHOULD]** |
| WPPF applies but not modelled | §4.4 detector | **[SHOULD]** |
| Possible public-interest entity | §6.3 thresholds crossed | **[SHOULD]** |
| Turnover tax below floor in actuals | In an actuals year, BD income tax actual < 1% of receipts net of VAT for a company with receipts ≥ ৳50 lakh and no exemption | **[SHOULD]** |
| Intra-month FX move | M01-7.36 | **[SHOULD]** |
| Expansion counted twice (revision 5; MUST from revision 6 with EG-03) | On one plan, `expansion_rate` > 0 (§4.1.4d) and seat growth > 0 in the same month | **[MUST]** |
| Funnel conversion counted twice (revision 5) | A paid-funnel channel with `signup→paid` < 100% is linked to a stream that sends any share of new customers into a price-0 plan (M01-4.27; PoC H-6) | **[SHOULD]** |
| DSCR below threshold | **Revision 6 (M03 finding F-10):** not an engine guardrail. The engine supplies the debt-service series (M01-4.43, [MUST]); the DSCR metric is M05's and the retail warning is M03's RT-DSCR (FD-R08: Bangladesh Bank's form, 1.0 floor, the bank's covenant if entered). The project-finance forms (FD-07) wait for M09 | — (M05 / M03) |

Hard bounds (not warnings): occupancy and utilisation ≤ 100%, headcount ≥ 0, festival bonus `k ≤ 1` (`E_RANGE`, §9.4).

---

## 7. Calculation semantics

### 7.1 Evaluation order

```mermaid
flowchart LR
    A[Model document + version] --> B[Compile: schema, references, units, dependency graph, topological order]
    B --> C[Resolve inputs per scenario: precedence ladder §7.2]
    C --> D[Monthly pass t = 0..N-1]
    D --> E{Last month of a fiscal or income year?}
    E -- yes --> F[Year-end pass: tax, turnover tax, %-of-profit dividends, accruals posted back into the year]
    F --> D
    E -- no --> D
    D --> G[Statements: P&L, balance sheet, indirect and direct cash flow]
    G --> H[Identities ID-01..ID-19, ID-X01..ID-X14]
    H --> I[Hash, cache, receipt]
```

| Requirement | Rule | Source |
|---|---|---|
| M01-7.1 **[MUST]** | **Compile** runs when structure changes: validate the schema, resolve every reference, infer and check units, build the dependency graph, and sort it topologically. Ties are broken by ID so the order is stable. The compiled plan is cached by a structure hash | ai-architecture §8.3 |
| M01-7.2 **[MUST]** | **Same-period edges** must form a graph without cycles, except engine-declared closed-form groups (§7.5). Reads of `[t−k]`, k ≥ 1, never form a cycle. A parent reading its own children in the same period is a cycle | `[A-29 · CONF · Excel circular-reference article; FAST 1.02-01]` |
| M01-7.3 **[MUST]** | **Monthly pass**, for each month in order: (a) evaluate drivers in topological order; (b) post component events; (c) post collections and payments falling due from earlier months; (d) interest on cash from the prior close; (e) cash-dependent steps: credit-line sweep with its interest, then the funding gap (§6.8); (f) close all balances | Engine |
| M01-7.4 **[MUST]** | **Year-end pass**: when month t closes a reporting fiscal year or a statutory income year, compute that year's annual items (income tax and turnover tax per income year; %-of-profit dividends per fiscal year), post their monthly accruals back into that year's months, and schedule their payments in later months. These accruals touch only profit-or-loss and liability accounts, never cash, so the months already computed stay valid | §4.9; `[E-05 · CONF · IAS 34.30(c)]` |
| M01-7.5 **[MUST]** | If the horizon ends inside a year, the year-end pass runs on the months inside the horizon and labels the result "horizon cut-off: annual items estimated on the months modelled" | Engine |
| M01-7.6 **[MUST]** | Scenarios read base **inputs**, never base **outputs**, so each scenario computes independently (and may run in parallel) | `[L-01 · NA-E]` |
| M01-7.7 **[MUST]** | V1 recomputes everything for each changed scenario; incremental recompute is added only if profiling shows a need | ai-architecture §8.4 |

### 7.2 Which value fills a cell (precedence ladder) **[MUST]**

For a driver cell (variable v, item i, month t, scenario s) the **first match wins** `[A-10 · NA-E · cfo §6.2]`, adapted to D9 (the AI only sets values, so there are no AI-generated formulas to rank):

| Rank | Source of the value |
|---|---|
| 1 | The **actual** for (v, i, t), if t ≤ LastClose(s) and an actual exists (data wins) |
| 2 | Scenario override for (v, i, month range containing t) |
| 3 | Scenario override for (v, i), all months |
| 4 | Scenario override for v, all items |
| 5 | Base override for (v, i, month range containing t), i.e. a value typed into specific months, including over a computed driver |
| 6 | Base value spec for (v, i) |
| 7 | Base value spec for v (default for all items) |
| 8 | The component's own computation, if v is a computed driver (for example new customers from an acquisition channel) |
| 9 | Nothing: `null`. If v is required, `#NULL_REQUIRED` (a typed validation error); if optional, the null rules of §7.3 |

| Requirement | Rule |
|---|---|
| M01-7.8 **[MUST]** | Each component type declares which of its computed drivers may be overridden (for example new customers, headcount from capacity, inventory purchases). **Ledger-derived values are never overridable**: recognised revenue, balances, statement lines, identities (M01-6.1) |
| M01-7.9 **[MUST]** | Template defaults and AI-proposed values are ordinary base value specs (ranks 6–7) distinguished only by provenance. **A founder's value is never changed by AI regeneration** (re-running an interview prefill or template defaults): bulk regeneration operations skip any target whose provenance is `user` unless the operation names that target and sets `overwrite_user_values: true` `[A-10 · NA-E · PAI anti-example]` |
| M01-7.10 **[MUST]** | `explain(v, i, t, s)` reports which rank supplied the value (§9.8) |

### 7.3 Overrides and blanks

| Requirement | Rule | Source |
|---|---|---|
| M01-7.11 **[MUST]** | An empty cell in a grid is `null`, not 0 | `[A-11 · CONF · Excel AVERAGE remarks]` |
| M01-7.12 **[MUST]** | In arithmetic, an optional `null` counts as 0 in sums but is excluded from `avg`, `min`, `max`, `median` and `count`. `x ÷ null` is `null`. A comparison with `null` is `null` (so `if` takes its else branch) | `[A-11 · CONF]` (parity note: Excel treats a blank as 0 in comparisons; the Excel export makes the difference visible) |
| M01-7.13 **[MUST]** | **No silent carry-forward.** The engine never repeats last month's value into an empty month (Runway's silent default flat-lined forecasts) `[cfo §6.2; §8 Avoid 7]`. Values continue only when the input says so: a `constant` spec continues by definition; "fill right" writes explicit values; imported sparse attributes (for example a salary) carry their last non-null value, and an explicit 0 replaces it `[A-17 · NA-E]` (M10) | `[A-11 · CONF]` |
| M01-7.14 **[MUST]** | Setting an override equal to the inherited value stores nothing; the cell keeps following the base. Clearing an override returns the cell to inheritance | `[L-01 · NA-E · cfo §5.3]` |

### 7.4 Zero vs null discipline (the PoC `||` bug)

The PoC wrote `premiumRate || 1`, `initialCash || 100000000` and similar, so a founder (or an AI) who set 0 silently got 100% premium users or ৳10 crore of cash (PoC H-7, PoC H-11).

| Requirement | Rule |
|---|---|
| M01-7.15 **[MUST]** | Every numeric input declares `required` or `optional`. A required input left `null` is `#NULL_REQUIRED` with a message naming the input, the component and the months `[A-11 · CONF]` |
| M01-7.15a **[MUST]** | **Required-input checks apply only to what is switched on** (revision 5, M02 EG-04). Validation stage 7 (§9.4) checks a required input only for (instance, scenario) pairs where the instance is enabled in that scenario, for the months between its `start` and `end` inside the horizon, and only on dimension items that are enabled (`toggle_dimension_item`). A switched-off instance or item may hold `null` required inputs; its values are kept while it is off (M02-3.4). Share vectors (plan mix, channel mix) are checked over enabled items only, so switching an item off whose share is above 0 fails with `E_SHARES` unless the same batch re-balances the shares. A switched-off instance's outputs read as exactly 0, never `null`, through any slot or link, so a disabled source never raises `E_NULL_REQUIRED` downstream (and AC-02 still holds). **Switching on is when the check bites:** a `toggle_component` or `toggle_dimension_item` that turns something on fails with `E_NULL_REQUIRED` naming every blank required input, unless the same batch fills them. A template batch with every part switched off is therefore valid `[A-11 · CONF]`; enabled-only checking `[NA-E · engine convention]` |
| M01-7.15b **[MUST]** | **Conditionally required inputs** declare their condition, evaluated on the values after the precedence ladder (§7.2): for example `benefit_months` is required only on a C = 1 plan with a setup fee above 0 (§4.1.4; R = 1 before revision 6), a payment channel's settings only when its share is above 0 in some month (M01-4.20), a tender channel's settings likewise (M01-4.35), and `opening_paid_months` only when the after-12-months fee rate is set (M01-4.31) |
| M01-7.15c **[MUST]** | **Required model settings** (functional currency, start month, fiscal calendar, tax pack: §4.12) may be blank. Until they are set the model is **not computable**: a batch still validates stages 1–9 and commits, stages 10–11 are skipped, no statements are produced, and the receipt reports `computable: false` with the missing settings. A batch that switches any component on while a required setting is blank fails with `E_NULL_REQUIRED` naming the setting `[NA-E]` |
| M01-7.16 **[MUST]** | Engine code contains **no business defaults**. A default exists only as a visible value spec with provenance (`template_default`, `benchmark`) in the model document |
| M01-7.17 **[MUST]** | In the engine package, `||`, `&&` and truthiness tests are forbidden on numeric values (a lint rule fails CI); `??` is allowed only where the schema declares an explicit default. Code review rejects any fallback that turns 0 into something else |
| M01-7.18 **[MUST]** | **0 means 0.** Setting any rate, price, volume or cash input to 0 produces exactly the outputs of that zero, and a stream whose volume is 0 produces outputs identical to deleting it (metamorphic test M3, ID-X14) `[A-33 · NA-E · rev3 §4.3 M3]` |

### 7.5 Circularity: closed form first (FD-23)

FAST forbids deliberate circularity; Excel supports iteration (100 iterations, 0.001 change) `[A-30 · CONFLICT · FAST 1.01-11 vs Excel]`. Finioo uses exact algebra wherever a closed form exists and keeps an iterative solver only as a flagged fallback. **The [MUST] scope contains no circular group**: every MUST rule reads last month's value where a loop could arise.

**Loop-free rules in the [MUST] scope**

1. **Credit line on the prior-month balance** (§4.7.2): interest and fee on `B_o`, so the sweep is `D = M − C_pre`.
2. **Spend set as a % of revenue that the spend itself drives**: `p × Revenue(t − 1)`, stated `[C-09 · NA-E]`.
3. **Savings interest**: prior-month close `[D-33 · NA-U]`.
4. **SAFE conversion**: closed form in M09 `[A-30 · CONFLICT, sources note]`.

**Closed form in the [SHOULD] scope: credit line with interest on the average balance and an auto-sweep** (FD-03). Let `C_pre` be the month's closing cash before any credit-line flow and before its interest and fee, `B_o` the opening drawn balance, `L` the limit, `r` the monthly interest rate, `c` the monthly commitment-fee rate on the undrawn amount (also on the average balance), `M` the minimum cash and `T = M + buffer`. If interest and fee are paid in the same month:
- **Draw** when `C_pre − r·B_o − c·(L − B_o) < M`: `D = (M − C_pre + r·B_o + c·(L − B_o)) / (1 − r/2 + c/2)`, clamped to `0 ≤ D ≤ L − B_o`.
- **Repay** when `C_pre − r·B_o − c·(L − B_o) > T`: `R = (C_pre − r·B_o − c·(L − B_o) − T) / (1 − r/2 + c/2)`, clamped to `0 ≤ R ≤ B_o`.
- Then `I = r·(B_o + B_c)/2`, `fee = c·(L − (B_o + B_c)/2)`, and any remaining shortfall becomes the funding gap (§6.8).
- If interest is paid in a later month, there is no loop: `D = M − C_pre`.
- Derivation (NA-E, plain algebra, review m-5): substitute `B_c = B_o + D` into `Cash = C_pre + D − I − fee` and solve the linear equation. It is proven by M01-7.21, not by a citation. The review re-derived it for both draw and repay.

WPPF's closed form (`5% × profit before WPPF`, or `P × 5/105`) is [LATER] with WPPF. Interest during construction is parked (§18.2).

| Requirement | Rule |
|---|---|
| M01-7.19 **[MUST]** | Only engine-owned components may declare a circular group, and only where no closed form exists. Custom formulas can never be circular (`#CIRC`) |
| M01-7.20 **[SHOULD]** | **Fallback solver** (ships with the average-balance credit line): fixed-point iteration starting from the previous month's values; stop when `max |x_{k+1} − x_k| < 0.01` minor units, or fail after 100 iterations. The iteration count and final residual appear in `explain()` and the receipt. Non-convergence rejects the batch with `E_NONCONVERGENCE` `[A-30 · CONFLICT]`; PU §6.2.7 |
| M01-7.21 **[SHOULD]** | Every closed form has a test that compares it with the fallback solver on random inputs (1,000 cases per pull request) |

### 7.6 Rounding (FD-01)

| Requirement | Rule | Source |
|---|---|---|
| M01-7.22 **[MUST]** | Drivers compute in float64. **Rounding happens once per journal line**, at posting, to integer minor units of the functional currency (BDT and USD: 2 decimals; JPY: 0; KWD: 3, from ISO 4217) | `[A-27 · CONF · Excel ROUND; ISO 4217 (BDT 050, 2 minor units)]` |
| M01-7.23 **[MUST]** | Method: **half away from zero**, matching Excel `ROUND` (`ROUND(−1.475, 2) = −1.48`; `ROUND(2.15, 1) = 2.2`) | `[A-27 · CONF]`; decision R1 |
| M01-7.24 **[MUST]** | The routine is Finioo's own and tested: (1) reject non-finite values (`#NUM`); (2) take the value's 15-significant-digit decimal representation, so `1.005` is treated as 1.005, not 1.00499999… (15 digits is Excel's documented working precision; the Microsoft page was not quoted in Phase 3, so the claim is NA-U, P3B-16); (3) round that decimal string half away from zero; (4) return an integer and check `|n| < 10^15` minor units, else `#NUM`. **Never** `Math.round` (rounds −2.5 to −2) or `toFixed` (`(1.005).toFixed(2)` = "1.00"). **Range (review m-7):** a 15-digit decimal can carry minor units exactly only below 10^15 minor units (about ৳10 lakh crore or $10 trillion for 2-decimal currencies), so that is the posting limit, below 2^53 | `[A-27 · CONF · implementation warning in sources-A-G-L-M]` |
| M01-7.24a **[MUST]** | **Tax lines are rounded from the rounded net of the same invoice line.** On top: `Net = round(Net_driver)`, `Tax = round(Net × rate)`. Included: `Net = round(Gross / (1 + rate))`, `Tax = Gross − Net`. The receivable is the exact sum. New in revision 2 so that the BBA workbook and the engine round VAT and sales tax the same way | `[E-20 · CONF · BD note: "compute the tax per invoice line before aggregating"]`, `[A-27 · CONF]` |
| M01-7.24b **[MUST]** | Revenue and cost lines are posted **per dimension item** (one line per plan, role, product or category), each rounded once; totals are sums of the rounded lines | NA-E (review M-12) |
| M01-7.25 **[MUST]** | Split amounts put the remainder in the last part (M01-6.3) | `[A-28 · NA-U]` |
| M01-7.26 **[MUST]** | Share counts are floored once at the end; round prices per share are held at 4 decimals before dividing (M09) | `[I-37 · CORR · YC User Guide Ex. 1 Q5]` |
| M01-7.27 **[MUST]** | Statutory tests on money amounts (the ৳50 lakh turnover-tax threshold, VAT registration) use posted (rounded) ledger amounts | Engine |
| M01-7.28 **[MUST]** | Display rounding happens only at render (M11). Totals are computed from unrounded posted amounts, so displayed rows may not add to the displayed total by one display unit; packs say "totals may not add due to rounding" | `[M-07 · CONF · IAS 1.51(e), 53]` (fixes PoC M-14) |
| M01-7.29 **[MUST]** | Golden-model tolerance: posted lines **exact** to the minor unit; rates and ratios ≤ 1e-6 relative | rev3 §3.4 |

**Rounding test vectors (must pass):** `2.15 → 2.2` (1 dp); `−1.475 → −1.48`; `1.005 → 1.01`; `0.285 → 0.29`; `−2.5 → −3` (0 dp); `0.5 → 1`; `1234567.125 → 1234567.13`; `−0.005 → −0.01`; `0.0049999 → 0.00`; `9999999999999.99 → 999999999999999` minor units (accepted, the largest amount); `10000000000000.00 → #NUM` (10^15 minor units); `90071992547410.00 → #NUM`.

### 7.7 Units and currency safety

| Requirement | Rule | Source |
|---|---|---|
| M01-7.30 **[MUST]** | Units are inferred through every formula and value spec when a model compiles. Adding unlike units (BDT + %, customers + BDT) is `#UNIT`, a type error that rejects the operation | `[A-32 · CONF · IAS 21.8–9, 17]` |
| M01-7.31 **[MUST]** | Money in two currencies can only combine after explicit conversion through the model's FX path | `[A-32 · CONF]`, `[C-12 · CONF]` |
| M01-7.32 **[MUST]** | Frequency conversion (per quarter → per month) happens only through the amount-by-frequency rule, never by accident | `[A-19 · CONF]` |
| M01-7.33 **[MUST]** | Percent inputs are stored as fractions; entering `3` for a percent field is rejected with "did you mean 3% (0.03)?" unless the field's declared range allows values above 1 | Engine |
| M01-7.34 **[MUST]** | Scale invariance: multiplying every money input by k multiplies every money output by k (within one minor unit per posting); ratios are unchanged (metamorphic test M1) | `[A-34 · NA-E · rev3 §4.3]` (fixes PoC C-8) |

### 7.8 FX and presentation currency (FD-15)

| Requirement | Rule | Source |
|---|---|---|
| M01-7.35 **[MUST]** | One **functional currency** per model, fixed at creation. Every ledger amount is in it. Changing it is not an edit; it is "duplicate as a new model at a stated conversion rate" (manual only) | `[A-32 · CONF · IAS 21.8–9]` |
| M01-7.36 **[MUST]** | A line priced in another currency is converted at the month's **average rate** from the FX path | `[C-12 · CONF · IAS 21.21–22]` (fixes PoC M-6) |
| M01-7.36a **[SHOULD]** | **Rate-move flag (review m-10):** a month is flagged when `|closing rate − opening rate| ÷ opening rate > 5%` (opening = previous month's closing), because IAS 21.22 says an average is inappropriate when rates fluctuate significantly. Monthly average and closing rates cannot show a move *inside* the month, so the flag measures the month's move | `[C-12 · CONF · IAS 21.22]`; threshold NA-E |
| M01-7.37 **[MUST]** | **FX path** per currency pair: average and closing rate per month; separate actual and plan rate sets split at LastClose. An optional drift `FX(0) × (1 + d)^(t/12)` labelled as an assumption with no authority is **[SHOULD]**. For BDT, Bangladesh Bank's published rate is the cited source | `[G-24 · CONF · IAS 21.39–40; Bangladesh Bank]` (drift UNVERIFIED) |
| M01-7.38 **[MUST]** | **V1 limitation:** no foreign-currency monetary balances. Receivables and payables from foreign-priced lines are carried in the functional currency at the transaction month's rate and are **not remeasured** at closing rates (a departure from IAS 21.23, labelled on every pack). Cash is functional-currency only, so the FX line in the cash flow is always 0 | `[D-36 · CONF · Later]`; `[G-14 · CORR]` |
| M01-7.39 **[MUST]** | Subscriptions priced in a foreign currency carry an **FX movement** term in the MRR bridge (ID-10) | `[H-04 · CONF · Stripe]` |
| M01-7.40 **[SHOULD]** | **Presentation currency** is applied at render only (M11), as a **convenience translation**: every line × **one rate for the whole pack** (default: the closing rate at the pack's reference date). One rate keeps every identity intact. The pack is labelled per IAS 21.57: "supplementary information", the presentation currency, the functional currency and the method and rate | `[G-23 · CONF · IAS 21.55, 57; SME 30.18–30.19]` |
| M01-7.41 **[SHOULD]** | Switching the presentation currency changes no stored number; BDT → USD → BDT is the identity (metamorphic test M2). Saving while a presentation currency is selected never converts inputs (the PoC wiped founders' edits this way) | `[A-34 · NA-E]` (fixes PoC C-8) |
| M01-7.42 **[LATER]** | Full IAS 21 translation (closing rate for balances, average for income and expenses, translation reserve in OCI) | `[G-23 · CONF]`, `[G-09 · CONF + amendment]` |

### 7.9 Determinism

| Requirement | Rule | Source |
|---|---|---|
| M01-7.43 **[MUST]** | The engine is a pure function of (model document, engine version, rule-pack versions). It reads no clock, no random source, no network and no locale | `[A-31 · NA-E · cfo §2]` |
| M01-7.44 **[MUST]** | Every collection is iterated in ID order; every sum is taken in a fixed order (account code, then entry sequence) | Engine |
| M01-7.45 **[MUST]** | Transcendental functions (`pow` with a fractional exponent, `exp`, `log`) never call `Math.pow`, `Math.exp` or `Math.log`, which ECMAScript allows to differ in the last bit between JavaScript engines. They use a pure-JavaScript implementation built only from `+ − × ÷` (which ECMAScript defines exactly), taken from a vetted library pinned to an exact version (the review names `@stdlib/math`; that it avoids the `Math.*` calls is **UNVERIFIED** and is checked before adoption), or written by Finioo. Integer powers use repeated squaring. A Finioo-owned fdlibm port is **[LATER]**, only if the library fails the cross-runtime report (review M-13) | ECMA-262 ("implementation-approximated") |
| M01-7.46 **[MUST]** | **Hashes.** Input hash = SHA-256 of the canonical JSON of the model document (sorted keys, normalised numbers). Output hash = SHA-256 of (engine version, rule-pack versions, input hash, every posted line in canonical order, every identity result) (ID-19) | `[A-31 · NA-E]` (fixes PoC M-13) |
| M01-7.47 **[MUST]** | The server (Node, pinned version) is authoritative. At runtime, a browser-preview hash that differs makes the UI show the server's result and files a defect | ai-architecture §8.3 |
| M01-7.47a **[SHOULD]** | A **nightly report** computes every golden model in headless Chromium, WebKit and Firefox and compares the hashes with Node. Making this a merge gate is **[LATER]** (review M-13) | ai-architecture §8.3 |
| M01-7.48 **[MUST]** | Replaying the operation log through the same engine version reproduces the final hash exactly | `[A-35 · NA-E]` |
| M01-7.49 **[MUST]** | `engine_version` follows semantic versioning: patch = no output change; minor = new features, no change to existing models' outputs; major = some existing outputs change. A major change ships with an automatic migration, a before/after diff report per model, and updated golden suites in the same pull request. Never a silent change (Brixx's silent migrations lost user data) `[brixx §8 Avoid 6]` | Engine |

---

## 8. Scenarios

### 8.1 Storage: differences on the base

| Requirement | Rule | Source |
|---|---|---|
| M01-8.1 **[MUST]** | The base scenario ("Main") holds the full model. Every other scenario stores **only its differences**: input overrides (§7.2 ranks 2–4), component toggles, scenario-only component instances (for example a bridge round being considered), and its LastClose. Everything else is read from Main, so base edits flow into scenarios automatically except where overridden | `[L-01 · NA-E · cfo §5.3; Cau §4]` (fixes PoC M-8, PoC M-12) |
| M01-8.2 **[MUST]** | A scenario may **not** change model settings (currency, calendar, horizon, framework, tax pack, engine version), the chart of accounts, dimension definitions, slot wiring or formulas. These are model-level, so all scenarios stay comparable | `[L-01 · NA-E]` |
| M01-8.3 **[MUST]** | Toggling a component in a scenario is an override; a switched-off item posts nothing and switching a group switches its children | `[L-08 · NA-E · Brixx]` |
| M01-8.4 **[MUST]** | A raise being considered lives in a scenario, never in Main | `[I-38 · CONF]`; cfo §6.7 |
| M01-8.5 **[MUST]** | V1 limit: 5 scenarios per model including Main | Engine |
| M01-8.5a **[SHOULD]** | 20 scenarios per model including Main (§10) | Engine |

### 8.2 How actuals flow into scenarios **[MUST]**

Actuals are model-level and shared by every scenario `[L-01 · NA-E]`. Each scenario has its own LastClose, inherited from Main until set `[A-23 · NA-E]`. A scenario created before new actuals arrive receives them automatically; its forecast restarts from the actual balances at its LastClose (§3.6).

### 8.3 Versions and snapshots (referenced; specified in M12) **[MUST]**

A **named version** freezes a scenario at one model version ("Seed model v1", "Bank submission v3"): later edits and actuals never reach it, and it carries its output hash `[L-02 · NA-E · cfo §5.3; Cau §4]`. The original plan used for plan-vs-actual is such a snapshot `[A-23 · NA-E]`. Storage, listing, restore and sharing are M12.

### 8.4 Adopting a scenario

| Requirement | Rule | Source |
|---|---|---|
| M01-8.6 **[SHOULD]** | `adopt_scenario` applies every override, toggle and scenario-only instance of a scenario to Main as **one atomic batch**. Fallback: the founder edits Main by hand | `[L-03 · NA-E · cfo §5.3]` |
| M01-8.7 **[SHOULD]** | **Conflict detection.** Each override stores a fingerprint of Main's value when it was set. If Main's value has changed since, adoption reports a conflict instead of overwriting; the operation must carry a resolution per conflict (`keep_scenario` or `keep_base`). Last-writer-wins is forbidden | `[L-03 · NA-E]`; cfo §8 Avoid 8 |
| M01-8.8 **[SHOULD]** | After adoption the scenario is archived (read-only, restorable), not deleted; the adoption is undoable as one change (M12) | `[A-35 · NA-E]` |

Scenario comparison (`Variance = Compared − Viewed`, `Variance% = Variance / |Viewed|`) `[L-04 · NA-E]`, stress multipliers `[L-05 · NA-E]`, tornado and goal seek belong to M08. Preview sliders never write to the model and must reproduce the baseline exactly at their default positions; the engine provides this by a full re-run `[L-12 · NA-E · cfo §6.11]`.

---

## 9. The command and operation interface

### 9.1 Principles

| Requirement | Rule | Source |
|---|---|---|
| M01-9.1 **[MUST]** | **One write path.** Every change to a model, from the UI, the in-app AI, voice, MCP clients, the REST API or a template, is an operation submitted to the same command bus. There are no side doors | ai-architecture §5.1; D9 |
| M01-9.2 **[MUST]** | Operations are defined once (TypeScript with Zod). JSON Schema for REST, MCP tool schemas and UI forms are generated from them | ai-architecture §5.1 |
| M01-9.3 **[MUST]** | Operations are **declarative** ("set the Pro price to 119 from July"), never imperative edits of computed values | Engine |
| M01-9.4 **[MUST]** | A **batch** of operations is atomic: all apply or none do | `[A-36 · NA-E]` |

### 9.2 Envelope **[MUST]**

```jsonc
{
  "batch_id": "ob_01J...",
  "model_id": "mdl_...",
  "scenario": "scn_main",                    // default scenario for operations that do not name one
  "base_version": 41,
  "mode": "apply",                           // | "dry_run"
  "idempotency_key": "…",
  "actor": {
    "class": "manual",                       // manual | ai_inapp | voice | mcp_client | api_token | system
    "user_id": "usr_...", "client_id": null, "client_name": null,
    "agent_run_id": null, "origin_message_id": null, "surface": "ui"
  },
  "intent_text": "raise Pro to 119 from July",
  "ops": [ { "op": "set_input", "target": { "component": "cmp_...", "input": "price_monthly", "item": "itm_pro" },
             "value": { "kind": "step", "steps": [ { "from": "2027-07", "value": 119 } ] },
             "provenance": { "source": "user" } } ]
}
```

### 9.3 Operation catalogue

"Manual" means a signed-in person using the UI controls. "Non-manual" means the in-app AI, voice, MCP clients and API tokens (FD-37). ✔ = allowed; ✘ = refused at stage 2 with `E_NOT_ALLOWED_FOR_ACTOR` and the name of the manual control.

| Group | Operation | Parameters | Manual | Non-manual | Tag |
|---|---|---|---|---|---|
| Inputs | `set_input` | target (component input or custom input, optional item), value spec, provenance | ✔ | ✔ values; ✘ a value spec that sets or changes a slot target or lag | **[MUST]** |
| | `set_series` | target, from, to, values | ✔ | ✔ | **[MUST]** |
| | `set_inputs` (bulk) | selector (component type, slug pattern, items, months), transform (`set`, `multiply`, `add`, `shift_months`), value, optional `expected_count` | ✔ | ✔ (same limit as `set_input`) | **[MUST]** |
| | `clear_input` | target (sets `null`) | ✔ | ✔ | **[MUST]** |
| | `set_provenance` | target, provenance | ✔ | ✔ (may not claim `source: user`) | **[MUST]** |
| Wiring | `set_slot` | instance, declared slot, target variable, lag | ✔ | ✘ | **[MUST]** |
| | `link_components` | from, link slot declared by the type, to | ✔ | ✘ | **[MUST]** |
| Components | `add_component` | type, slug, label, dim, initial inputs, wiring source (M01-9.12) | ✔ any type in the palette | ✔ only types already in the model or offered by its template, wired by M01-9.12 | **[MUST]** |
| | `add_row`, `remove_row` | instance, row (a hire on a roster, a contract in a contract list, a deal, a drawdown) | ✔ | ✔ | **[MUST]** |
| | `remove_component` | instance (soft delete, restorable in M12) | ✔ | ✔ | **[MUST]** |
| | `toggle_component` | instance, enabled, scenario | ✔ | ✔ | **[MUST]** |
| | `set_component_dates` | instance, start, end | ✔ | ✔ | **[MUST]** |
| | `rename` | object, slug and/or label | ✔ | ✔ | **[MUST]** |
| Dimensions | `create_dimension`, `delete_dimension` | | ✔ | ✘ | **[MUST]** |
| | `add_dimension_item`, `remove_dimension_item` | dimension, item | ✔ | ✘ | **[MUST]** |
| | `toggle_dimension_item` | dimension, item, enabled (switches on an optional item a template ships switched off) | ✔ | ✔ | **[MUST]** |
| | `rename_dimension_item` | dimension, item, label | ✔ | ✔ | **[MUST]** |
| Custom (Blank) | `create_custom_variable` | kind (§4.11), slug, unit, series type, dim | ✔ | ✘ | **[MUST]** |
| | `set_formula` | custom formula variable, AST (pattern picker) | ✔ | ✘ | **[SHOULD]** (text form [LATER]) |
| Opening position | `set_opening_balance` | line, value, unwind timing | ✔ | ✔ | **[MUST]** |
| Actuals | `set_actuals`, `import_actuals` | values or a parsed file plus mapping (M10) | ✔ | ✔ | **[MUST]** |
| Scenarios | `create_scenario`, `rename_scenario`, `delete_scenario` (soft) | | ✔ | ✔ | **[MUST]** |
| | `set_override`, `clear_override` | scenario, target, value | ✔ | ✔ (same limit as `set_input`) | **[MUST]** |
| | `adopt_scenario` | scenario, conflict resolutions | ✔ | ✔ | **[SHOULD]** |
| | `set_last_close` | scenario, month | ✔ | ✔ | **[MUST]** |
| Settings | `set_model_setting` | horizon, fiscal calendar, tax-pack version (from published versions), minimum cash, default cash timing | ✔ | ✔ | **[MUST]** |
| Tax | `set_tax_choice` (regime or toggle) | a pack's declared regime choice or toggle | ✔ | ✔ | **[MUST]** |
| | `set_tax_choice` (attestation) | an attestation (25% bank-transfer condition, ITES eligibility) | ✔ | ✘ (review m-12) | **[MUST]** |
| | `override_statutory_value` | parameter, value, reason (shown with an "edited" badge) | ✔ | ✘ | **[MUST]** |
| Templates | `instantiate_template` | template, version | ✔ | ✔ | **[MUST]** |
| History hooks (M12) | `undo`, `redo`, `revert_batch`, `revert_agent_run`, `restore_version`, `create_named_version` | | ✔ | ✔ | **[MUST]** |
| Read (no change) | `query_values`, `get_statements`, `get_identities`, `explain`, `simulate` (dry run of any batch) | | ✔ | ✔ | **[MUST]** |
| | `depends_on(output, input)` | | ✔ | ✔ | **[SHOULD]** |

`depends_on` lets M08 drop a sensitivity driver that cannot reach the output (fixes PoC M-9).

| Requirement | Rule |
|---|---|
| M01-9.12 **[MUST]** | **Wiring of an instance added by a non-manual actor.** The new instance's slots and links come, in this order, from: (1) the template's preset for that type; (2) a copy of an existing instance of the same type that the operation names ("add another like this"); (3) the engine's automatic default when a slot has exactly one allowed candidate. Otherwise the instance is added switched off and unlinked, and the receipt names the manual control that links it. The actor never chooses a target |

### 9.4 Validation pipeline and errors **[MUST]**

| Stage | Checks | Rejection code |
|---|---|---|
| 1 Schema | Shape, types, enums | `E_SCHEMA` |
| 2 Actor capability | The operation (and, for `set_input`, the parts of the value spec) is allowed for the actor class (§9.6) | `E_NOT_ALLOWED_FOR_ACTOR` |
| 3 Model capability | The component type is in the model's allowed set; for non-manual actors, already in the model or its template | `E_TYPE_NOT_ALLOWED` |
| 4 References | Every ID and slug resolves; unknown slugs return the 3 nearest matches | `E_REF` |
| 5 Units | Value units match the target | `E_UNIT` |
| 6 Ranges | Physical bounds (rates 0–100%, occupancy and utilisation ≤ 100%, headcount ≥ 0, festival bonus k ≤ 1, dates within or after the start) | `E_RANGE` |
| 7 Cross-field | Shares sum to 1; churn + moves ≤ 1; timing weights + unpaid = 1; % complete schedule ends at 100%; required inputs present. Required inputs and shares are checked only on enabled instances and items, and only where their condition holds (M01-7.15a, 7.15b; revision 5) | `E_SHARES`, `E_NULL_REQUIRED` |
| 8 Bulk count | `set_inputs` matched exactly `expected_count` targets when given | `E_COUNT_MISMATCH` |
| 9 Concurrency | `base_version` current, or every operation still validates on the latest version and touches nothing changed since | `E_STALE_BASE` ("re-read and retry") |
| 10 Compute | Apply to an in-memory copy, compile (`E_CIRC`), recompute affected scenarios, solve (`E_NONCONVERGENCE`) | `E_CIRC`, `E_NONCONVERGENCE` |
| 11 Identities | All hard and engine identities hold | `E_IDENTITY` (engine defect, §6.10) |
| 12 Commit | Append to the log, bump the version, store inverses | — |

Rejections happen only for correctness or capability, never as an approval step (D3). An `E_NOT_ALLOWED_FOR_ACTOR` is a capability limit from D9 and FD-33, not a permission prompt: the message tells the AI which manual control the founder can use instead.

### 9.5 Batches, dry runs, idempotency and concurrency

| Requirement | Rule |
|---|---|
| M01-9.5 **[MUST]** | At most 500 operations per batch; a bulk `set_inputs` counts as one operation but reports every target it touched |
| M01-9.6 **[MUST]** | `mode: dry_run` runs stages 1–11 and returns the full receipt without committing. M07's "simulate a fix" and M08's previews use it |
| M01-9.7 **[MUST]** | The same `idempotency_key` with the same payload returns the original receipt and applies nothing twice; with a different payload it is rejected |
| M01-9.8 **[MUST]** | Optimistic concurrency on `base_version`, with automatic re-application of operations that still validate (PU §7.3). The AI retries on `E_STALE_BASE` by itself |

### 9.6 What the AI, MCP clients and API tokens may and may not do (D9, FD-33)

**The founder's rule (D9):** the AI "just changes input values and enables/disables parameters, nothing more". Revision 2 keeps that **strict reading** and records it as FD-33 for the founder to confirm (§14). A person can do everything below by hand.

**Non-manual actors MAY** **[MUST]**
1. Set values: any input, series, bulk edit, override, opening balance or actual, including the `p` of an existing `percent_of`, the shares and settings of the fixed payment-channel list (M01-4.20), and the series of an `entered` acquisition channel (M01-4.26). Revision 6 adds, all as values: commitment months (M01-4.32), expansion and contraction rates (M01-4.21), the after-12-months fee rate and opening paid months (M01-4.31), tender shares and settings (M01-4.35), dated uplift months and percentages (M01-2.13), a direct line's amount basis, basket and basket share (M01-4.38, M01-4.37), the cover basis, pre-opening purchase and dated supplier terms (M01-4.36, 4.40, 4.41). Choosing a direct line's transactions slot stays wiring ("may NOT" rule 3 below).
2. Switch things on and off: components, template presets, optional dimension items a template ships switched off, regime choices and toggles in a tax pack.
3. Add or remove **instances of component types already in the model or offered by its template**, and rows of existing instances: a hire, a new revenue stream, a contract, a loan, an equity round. Wiring follows M01-9.12.
4. Manage scenarios (create, rename, delete, override, adopt, set LastClose), instantiate a template, set model settings, and use undo and history.
5. Read everything, explain it, and simulate any batch.

**Non-manual actors may NOT** **[MUST]** (blocked server-side at stage 2)
1. Create, edit or delete **any formula** (`set_formula`), or choose a formula pattern for a custom variable.
2. **Create structure**: dimensions (`create_dimension`, `delete_dimension`), dimension items (`add_dimension_item`, `remove_dimension_item`), or custom variables of any kind (`create_custom_variable`).
3. **Wire variables together**: choose or change a declared slot's target or lag (`set_slot`, or a `percent_of` value spec that names a target), or link components (`link_components`). Choosing what a number is based on is structure.
4. Change **posting rules**, component-type logic, the chart of accounts or account-to-statement mappings. (Mapping *imported actuals* to model lines is allowed; that is M10's data mapping, not a posting rule.)
5. Edit **rule packs**, override a statutory value (`override_statutory_value`) or set an **attestation** (review m-12).
6. Write journal lines, statement values, identity results or derived opening rows (no such operation exists for anyone).
7. Change the engine version or migrate a model.
8. Hard-delete anything (soft delete only; M12).
9. Label an AI-originated value with provenance `user` (PU §7.3).
10. Overwrite a value whose provenance is `user` in a bulk regeneration without naming it (M01-7.9).

**Consequence for the chat-first path (D10).** Under the strict reading the chat path cannot create a "branch" dimension or a custom cost line; the AI names the manual control ("Add dimension → Branch") and continues once the founder has made it. Templates soften this by shipping optional, switched-off presets (spare plan items, common cost lines) that the AI may switch on. FD-33 records the alternative (letting the AI create dimension items and custom lines) and its risk for the founder.

MCP tool schemas are generated only from the operations these actors may call, so the excluded operations never appear in an AI's tool list (M13). **API tokens are non-manual in V1** (FD-37), because the engine cannot tell a script from an agent; this narrows D3 and R15 ("same powers on every surface") for the founder's own scripts and is logged in §17 (review m-13).

### 9.7 The operation log

| Field | Meaning | Tag |
|---|---|---|
| `id`, `model_id`, `scenario_id`, `version` | Gapless version per model | **[MUST]** |
| `batch_id`, `op_type`, `payload` | The forward operation, canonical JSON | **[MUST]** |
| `inverse` | The operation that reverses it, computed at commit | **[MUST]** |
| `actor` | Class, user, client ID and name, agent run, origin message, surface | **[MUST]** |
| `intent_text` | What the person or AI said, scrubbed of personal data | **[MUST]** |
| `provenance_written` | The provenance records the batch created | **[MUST]** |
| `engine_version`, `rule_pack_versions` | Pins calculation semantics for replay | **[MUST]** |
| `input_hash_after`, `output_hash_after` | Hashes after the batch (§7.9) | **[MUST]** |
| `prev_hash`, `hash` | `sha256(prev_hash ‖ canonical(payload) ‖ actor ‖ timestamp)`; tamper-evident chain (review M-13: not a V1 user need) | **[LATER]** |
| `created_at` | Server time (recorded, never read by the engine) | **[MUST]** |

The log is append-only and is the source of truth; the current model document is a projection with a full snapshot every 25 versions and at every named version (PU §8.1) `[A-35 · NA-E · cfo §5.3; Brixx §4.8]` (fixes the audit's requirement E8).

### 9.8 Attribution and explain

`explain(variable, item, month, scenario)` returns **[MUST]**: the formula (in readable notation), each input with its value, the precedence rank that supplied it (§7.2), and its provenance (founder, template, benchmark, web research, AI estimate, import) with citations. It also returns **[SHOULD]**: the journal lines behind the number, and its last change (who or what, surface, when, intent, AI conversation) `[A-37 · NA-E · cfo §2; Brixx §4.5]`.

### 9.9 Undo hooks (full design in M12)

| Requirement | Rule |
|---|---|
| M01-9.9 **[MUST]** | Every operation stores its inverse. Undoing change C also undoes later changes to the same objects (with a confirmation listing them); restoring to a version is itself a recorded change `[A-35 · NA-E · cfo §5.3]` |
| M01-9.10 **[MUST]** | Applying N operations and then undoing them returns exactly the original output hash (metamorphic test M10) `[A-35 · NA-E · rev3 §4.3]` |
| M01-9.11 **[MUST]** | "Revert everything this AI conversation did" = revert every batch with that `agent_run_id` (M12) |

### 9.10 Receipt **[MUST]**

Every operation, from every surface, returns: status (`applied`, `dry_run`, `rejected` with codes), new version, operations requested and expanded (with counts and count-mismatch flags), changed targets, key deltas (closing cash at the horizon end, cash low point and its month, first funding-gap month, revenue and EBITDA by fiscal year), identity results, new and resolved warnings, the undo handle, and `state_changed`.

---

## 10. Performance and limits

### 10.1 Recompute targets **[MUST]**

| Case | Size | p95 target |
|---|---|---|
| Interactive preview in a browser Web Worker | 60 months, 1 scenario, ~400 variable-items, ~100 component instances | ≤ 100 ms |
| Authoritative commit on the server (validation, all scenarios, statements, identities, hash) | **120 months × 5 scenarios × 2,000 variable-items** (10-year monthly, 5 scenarios) | ≤ 800 ms |
| Large model | 180 months × 5 scenarios × 5,000 variable-items | ≤ 1.5 s (PU §8.3) |
| A 100-operation batch on the large model | | ≤ 1.5 s (PU §8.3) |
| Tornado, 20 drivers × 2 bumps (M08) | 40 recomputes of one scenario | ≤ 5 s on the server |
| Goal seek (M08) | ≤ 40 recomputes | ≤ 3 s |

**Evidence and risk.** A plain driver graph of 5,000 lines × 120 months × 5 scenarios recomputed in 29 ms on Node 24 (ai-architecture §8.4). Ledger posting, statements and identities are estimated at 10–30 times that work. The targets are confirmed or revised by a benchmark at the end of Stage 1; if they are missed, incremental recompute and columnar posting are added before Stage 2 continues.

### 10.2 Size limits (V1) **[MUST]**

| Item | Limit |
|---|---|
| Horizon | 12–180 months |
| Scenarios per model | 5 including Main (20 when M01-8.5a ships) |
| Component instances | 500 |
| Dimensions per model / per component instance | 10 / 1 |
| Items per dimension | 200 |
| Custom variables | 1,000 |
| Cells (variables × items × months × scenarios) | 10 million; usage is shown to the user `[A-38 · NA-E · Causal cell budget]` |
| Journal lines per scenario | 2 million |
| Operations per batch | 500 |
| Formula length / nesting depth | 2,000 characters / 32 |
| Any posted amount | `|n| < 10^15` minor units (about ৳10 lakh crore, or $10 trillion; review m-7) |

### 10.3 Isomorphic TypeScript

| Requirement | Rule |
|---|---|
| M01-10.1 **[MUST]** | The engine is one package, `@finioo/engine`: pure TypeScript (ES2022), no DOM, no Node built-ins, no network, no clock, no locale. The same build runs in a browser Web Worker and in Node (pinned LTS version) |
| M01-10.2 **[MUST]** | Series and ledger lines are held in columnar typed arrays (`Float64Array`; integer amounts stay within the safe-integer range) |
| M01-10.3 **[MUST]** | Formatting lives in a separate package, `@finioo/format` (M11), which never feeds back into the engine |
| M01-10.4 **[MUST]** | The package's public interface is JSON in, JSON out: `compute(modelDocument, options) → { series, ledger, statements, identities, hashes }`, `apply(modelDocument, batch) → receipt`, `explain(...)`, `dependsOn(...)` |

---

## 11. Number display: handed to M11 and M06

| Requirement | Rule |
|---|---|
| M01-11.1 **[MUST]** | **The engine never formats.** It returns unformatted numbers, `null` for undefined values, units and series types; nothing it stores is ever a formatted string. All display rules (lakh and crore, Bangla digits, brackets for negatives, decimals by type, scale headers, Excel number formats) belong to `@finioo/format` in M11, and the deterministic Bangla number parser belongs to M06 (review m-15). Revision 1's display contract and parser spec are kept, unchanged, in §19 for those modules to adopt |

---

## 12. Acceptance criteria and tests

Tests follow the rev3 oracle ranking: published third-party answers first, then identities, metamorphic relations, an independent reference implementation, and BBA-built Excel golden models. Golden suites and property tests block merging from the end of Stage 1 (rev3 §8), so the engine cannot drift from its specification again (PoC M-13: 10 of 36 tests failing).

### 12.1 Acceptance criteria

| ID | Given | When | Then | Requirements |
|---|---|---|---|---|
| AC-01 **[MUST]** | Any valid model | Any batch is applied | Every [MUST] identity in §6.9 holds for every scenario and month, and the receipt reports them | M01-6.22, §6.9 |
| AC-02 **[MUST]** | A stream whose volume inputs are all 0 | It is computed | Outputs equal those of the same model with the stream deleted | M01-7.18 |
| AC-03 **[MUST]** | A required input left blank on an enabled component and an enabled item (revision 5: switched-off parts are covered by AC-55) | A batch sets nothing for it | The batch is rejected with `E_NULL_REQUIRED` naming the input, component and months; nothing is saved | M01-7.15, M01-7.15a |
| AC-04 **[MUST]** | A fiscal calendar with a 9-month FY2027-28 | Statements are rolled up | Flows sum over 9 months, stocks take March 2028, labels read "FY2027-28 (9 months)", ID-12 holds | §3.3, §3.5 |
| AC-05 **[MUST]** | Cash would fall below 0 with no facility | The model computes | Cash shows 0, a "Funding gap (unfunded need)" liability equals the shortfall, no interest is charged, and a hard warning names the first month and the peak | §6.8 |
| AC-06 **[MUST]** | A credit line with auto-sweep and prior-close interest | The model computes | The draw equals `M − C_pre` (clamped to the limit) and cash ends at the minimum | §4.7.2 |
| AC-06a **[SHOULD]** | A credit line with auto-sweep and average-balance interest | The model computes | The closed-form draw matches the fallback solver to 0.01 minor units and cash ends at the minimum | §7.5 |
| AC-07 **[MUST]** | Any money input set | A journal line is posted | Its amount is an integer number of minor units, rounded half away from zero by the tested routine, and every entry sums to exactly 0 | §7.6, M01-6.2 |
| AC-08 **[SHOULD]** | A model in BDT | The presentation currency is switched to USD and back | No stored number changes; the pack carries the IAS 21.57 labels | §7.8 |
| AC-09 **[MUST]** | An annual plan billed in advance | Months pass | Contract liabilities rise at billing and release ratably; billings − revenue = Δ contract liabilities | §4.1.4, ID-14, ID-X05 |
| AC-10 **[MUST]** | An MCP client, an API token or the in-app AI | It submits `set_formula`, `create_dimension`, `add_dimension_item`, `create_custom_variable`, `set_slot`, `link_components`, a `percent_of` value spec naming a new target, `override_statutory_value`, an attestation, or any rule-pack edit | The batch is rejected with `E_NOT_ALLOWED_FOR_ACTOR` and a message naming the manual control | §9.6 |
| AC-11 **[MUST]** | A founder-entered value (provenance `user`) | The AI re-runs a bulk prefill | The value is untouched unless the operation names it and sets `overwrite_user_values` | M01-7.9 |
| AC-12 **[SHOULD]** | A scenario with an override | Main changes the same input, then the scenario is adopted | Adoption reports a conflict and requires a resolution; nothing is overwritten silently | §8.4 |
| AC-13 **[MUST]** | Any batch of N operations | It is undone | The output hash equals the hash before the batch | M01-9.10 |
| AC-14 **[MUST]** | Any golden model | It is computed twice in Node, and replayed from its log | The output hashes are identical | M01-7.46, 7.48 |
| AC-14a **[SHOULD]** | Any golden model | The nightly report computes it in Chromium, WebKit and Firefox | The hashes equal Node's; a difference files a defect | M01-7.47a |
| AC-15 **[SHOULD]** | An agent stream | It is switched to principal (gross) | Profit and cash are unchanged; revenue and cost of sales both rise by the partner share | §4.1.9 |
| AC-16 **[MUST]** | A stream priced in USD in a BDT model | FX moves | Revenue converts at the month's average rate; the MRR bridge shows an FX movement term and still closes to 0 | §7.8, ID-10 |
| AC-17 **[MUST]** | Plan shares that sum to 0.99 | They are saved | `E_SHARES`; no rescaling | M01-2.12 |
| AC-18 **[MUST]** | A loan entered as "existing" with a stated instalment | The recomputed PMT differs by more than one minor unit | A soft warning names both figures | §4.7.1 |
| AC-19 **[MUST]** | A BD model with a loss year and receipts ≥ ৳50 lakh | Tax is computed | Tax = 1% of receipts net of VAT, spread by receipts (§4.8.3) | §4.8.3 |
| AC-19a **[SHOULD]** | As AC-19, with the credit pool built | Tax is computed | The excess over regular tax enters the credit pool (ID-18) | §4.8.3 |
| AC-20 **[LATER]** | An unbracketed `2 ^ 3 ^ 2` or `−x ^ 2` typed in a custom formula | It is saved | Rejected with a message asking for brackets | §5.3, §5.4 |
| AC-21 **[MUST]** | The 30-day option off | An employee starts on 15 Feb 2027 on 6,000 a month | February salary = 3,000.00 (14 of 28 days) | §4.4 |
| AC-22 **[MUST]** | A shortened horizon | The model computes | Inputs beyond the end are kept and flagged, not deleted | M01-3.7 |
| AC-23 **[MUST]** | Imported amounts not yet mapped | A pack is exported | Export is blocked while "Unmapped – needs review" is non-zero | §6.2 |
| AC-24 **[MUST]** | Any component | Its posting rules run | Expenses by function equal expenses by nature in every month (ID-X12) | §6.2 |
| AC-25 **[MUST]** | No facility; monthly flows −100, +30, +100 | The model computes | Funding gap 100 / 70 / 0; cash 0 / 0 / 30; ID-02, ID-X04 and ID-X08 hold (review M-1) | §6.8 |
| AC-26 **[MUST]** | An annual plan at 99 a month with 5 reactivated customers in a month | The model computes | Billings include 5 × 99 × 12 = 5,940.00 for them; deferred revenue stays ≥ 0 (review M-3) | §4.1.4 |
| AC-27 **[MUST]** | A $1,200 setup fee over 12 months; the customer churns in its fourth month (t = 3) | The model computes | $300 was recognised in months 0–2 and $900 is released in month 3; the contract liability for that customer is 0 afterwards (FD-34 a) | §4.1.4 |
| AC-28 **[MUST]** | An `opex.percent` marketing line based on total revenue | The AI sets `p` to 15%; then the AI tries to base it on gross profit | The first applies; the second is `E_NOT_ALLOWED_FOR_ACTOR` naming the "Based on" control | §2.6, §9.6 |
| AC-29 **[MUST]** | A $90,000 project at 20/30/30/20% complete over four months, billed 50% at signing and 50% at completion | The model computes | Revenue 18,000 / 27,000 / 27,000 / 18,000; contract liability 27,000 after month 1; contract asset 27,000 after month 3; both 0 after the final bill | §4.1.5 |
| AC-30 **[MUST]** | Capacity 480 hours; demand 420, then 520 | The model computes | Delivered 420 (utilisation 65.625% of 640 available hours), then 480 with 40 unmet hours reported and not billed | §4.1.3 |
| AC-31 **[MUST]** | Value-mode inventory: net sales 1,000, GM 30%, cover 31 days, a 31-day month, opening 0 | The model computes | COGS 700, purchases 1,400, closing stock 700 | §4.2.1 |
| AC-32 **[MUST]** | Unit cost 85 | Pricing is margin 15%, then markup 20%, then margin 15% with VAT-inclusive basis at 15% | Price 100.00, then 102.00, then a shelf price of 115.00 | §4.1.1 |
| AC-33 **[MUST]** | Generic bands 0–10,000 at 0%, 10,000–40,000 at 10%, above at 20% | Taxable income is 50,000 | Tax 5,000.00 | §4.8.2 |
| AC-34 **[MUST]** | 10 customers move from a monthly plan to an annual plan at the same 99 monthly price | The move month computes | 10 × 99 × 12 = 11,880.00 billed; MRR unchanged; those customers can churn only at their renewal 12 months later | §4.1.4 |
| AC-35 **[MUST]** | One store channel, 1,000 customers at 9.99, fee 15% withheld, payout one month later (illustrative values) | The model computes | Revenue 9,990.00; store fee 1,498.50 in cost of sales; 8,491.50 collected the next month; ID-08 holds | §4.1.4a |
| AC-36 **[MUST]** | A contractor at $8,000 a month, cost of sales | The model computes | Dr Cost of sales – services / Cr Trade payables; no burden, bonus or festival bonus; not in employee headcount; ID-X12 holds | §4.4.1 |
| AC-37 **[MUST]** | A model with a `people.team` roster and no `revenue.capacity` | The AI adds a hire; then the AI adds a `revenue.capacity` instance | The hire applies; the capacity instance is `E_TYPE_NOT_ALLOWED` (type not in the model or its template) | §9.3, §9.6 |
| AC-38 **[MUST]** | A BD model | The AI sets the 25% bank-transfer attestation | `E_NOT_ALLOWED_FOR_ACTOR`; a manual user can set it | §4.8.1, §9.6 |
| AC-39 **[MUST]** | Two subscription streams and no template preset for acquisition | The AI adds an acquisition channel | It is added switched off and unlinked; the receipt names the manual link control | M01-9.12 |
| AC-40 **[MUST]** | A one-month trial plan with 1,000 trial starts and 20% conversion | The month after computes | 200 new paid customers counted as New MRR and **not also** as Expansion MRR; 800 trial users churn; ID-10 closes to 0 in that month (revision 4) | §4.1.4a, §4.1.4 |
| AC-41 **[MUST]** | One entry `Dr Bad debt expense 100 / Cr Loss allowance 100`, and separately one shrinkage entry `Dr Inventory write-downs 100 / Cr Inventories 100`; nothing else | The cash flow computes | Indirect CFO = 0 for each (profit −100; no add-back; −Δasset +100); direct CFO = 0; ID-13 holds (revision 4) | M01-6.7 |
| AC-42 **[MUST]** | Interest on cash (`Dr Cash / Cr 4200`), a simplified loan fee paid (`Dr 7020 / Cr Cash`) and an asset disposal for cash | The direct method computes, under each interest policy | The interest and the fee land in the class their policy names; the disposal proceeds are investing; ID-13 holds for each entry alone (revision 4) | M01-6.8 |
| AC-43 **[MUST]** | A fee cohort of 8 customers at 1,200 over 12 months on a monthly plan with 2% monthly churn | Months s, s + 1, s + 11, s + 12 and s + 13 compute | Release 0 in month s; release = churned × 1,200 × 11/12 in s + 1; no negative release ever, and 0 from s + 12 on; the fee is fully recognised or released by s + 11 (revision 4) | §4.1.4 |
| AC-44 **[MUST]** | G3's April 2027 hourly invoice of 40,112.01 | May and June compute | Bad-debt provision and June write-off 401.12 each; May collection 19,855.44; June collection 19,855.45 (the remainder); the invoice clears to exactly 0 (revision 4) | M01-4.1 |
| AC-45 **[MUST]** | `ramp_linear` with s = e = March, a = 10, b = 20 | It resolves | 10 before March, 20 from March; no division; s > e is `E_RANGE` (revision 4) | §2.6 |
| AC-46 **[MUST]** | A BD model with net VAT of ৳1,00,000 in July 2027 | Settlement computes | ৳1,00,000 is paid in August 2027 (monthly settlement); the July–September 2026 window, if inside the model, is also settled monthly with its label (revision 4) | §4.8.4 |
| AC-47 **[MUST]** | A monthly (R = C = 1) plan with a setup fee and `benefit_months` blank | A batch saves it | `E_NULL_REQUIRED` naming `benefit_months`; the UI's proposal carries `template_default` provenance (revision 4) | §4.1.4 |
| AC-48 **[MUST]** | An annual (R = 12) plan; also a monthly plan with C = 12 (revision 6) | A `price_change` with "immediately" is submitted | `E_RANGE`; the same change "at renewal" (the commitment end) applies (revision 4) | §4.1.4 |
| AC-49 **[MUST]** | An interim dividend set as a % of profit | The model computes | The base is profit after tax from the start of the fiscal year to the month before declaration; `% of the fiscal year's PAT` is refused for interims (revision 4) | §4.7.5 |
| AC-50 **[MUST]** | A generic-pack year with tax > 0, PBT_FY ≤ 0 and revenue 0 | Tax is computed | The whole year's tax is posted in the last month of the tax year; monthly tax sums exactly to `Tax_FY` in every case (revision 4) | §4.8.2 |
| AC-51 **[MUST]** | Units mode: opening 100 units, demand 500, manual purchases 300, shrinkage 2% of stock | The month computes | Available 400; delivered 400 with 100 unmet; shrinkage 0 (nothing left after sales); closing 0; ID-X07 holds (revision 4) | §4.2.1 |
| AC-52 **[MUST]** | Units mode with `returns_rate` 5%, restockable, demand 1,000 units and ample stock | The month computes | Revenue and output VAT on 950 units; cost of sales on 950 units; the 50 returned units stay in inventory (revision 4) | §4.1.1, §4.2.1 |
| AC-53 **[MUST]** | A stream linked to a paid CPA channel (spend 10,000, CPA 250) and an `entered` channel at 3 customers a month | The month computes; then the AI sets the entered series to a ramp from 3 to 8 over 12 months | New customers 43.0; the entered channel posts no lines and its CPA is `null`; ID-09 holds. The AI's change applies (it is a value) (revision 5, EG-01) | M01-4.26 |
| AC-54 **[MUST]** | A stream with `free` (1,000 users open, 1,200 close) and `p1_m` (100 open, 110 close); hosting 0.10 per user on all users; APIs 1.00 per customer on paying customers; organic 2% | The month computes; then the AI tries to switch hosting to the paying base | Hosting 0.10 × (1,100 + 1,310) / 2 = 120.50; APIs 1.00 × (100 + 110) / 2 = 105.00; organic new customers 22.0 on all users or 2.0 on paying customers. The AI's switch is `E_NOT_ALLOWED_FOR_ACTOR` naming the "Based on" control (revision 5, EG-02) | M01-4.18, M01-4.19 |
| AC-55 **[MUST]** | A template batch that adds every component switched off with blank required inputs, plan items `p2_m` to `spare_1` switched off with blank prices, and a blank functional currency | It is applied; then a batch switches `p2_m` on without a price; then a batch switches it on and sets its price | The first batch commits with `computable: false` naming the currency; the second is `E_NULL_REQUIRED` naming `price_monthly` of `p2_m`; the third applies (once the currency is set). No share vector over switched-off items is checked (revision 5, EG-04) | M01-7.15a–c |
| AC-56 **[MUST]** | A subscription stream | The AI sets `channel_mix` to `card_web` 40%, `apple_app_store` 60%, the other three 0, plus settings for those two channels; then a batch names a channel `paypal` | The first applies with no settings required for `bank_transfer`, `google_play` and `other`, and those three post no lines; the second is `E_SCHEMA` (no operation can add a channel) (revision 5, EG-05) | M01-4.20 |
| AC-57 **[MUST]** (SHOULD in revision 5) | `p1_m` at 50 with 100 opening customers, churn 2%, `expansion_rate` 3%, `contraction_rate` 1% | The month computes | Churned MRR 100.00; Expansion MRR 98 × 50 × 3% = 147.00; Contraction MRR 98 × 50 × 1% = 49.00; MRR close and revenue 98 × 50 × 1.02 = 4,998.00; ID-10 closes (5,000 − 100 + 147 − 49). On an annual plan, or a monthly plan with C = 12, the same rates change nothing until the commitment-end month (revision 5, EG-03; revision 6, EG-15) | M01-4.21 |
| AC-58 **[SHOULD]** | In January a paid channel brings 1,000 and an organic channel 500 sign-ups, all into a one-month trial; conversion 40%, all to `p1_m`; no opening users | February computes | New paying attributed 400 to paid and 200 to organic; the sum equals NewPaying (600) (revision 5, EG-06) | M01-4.28 |
| AC-59 **[SHOULD]** | 10 new customers on `p1_m` at 50 with a setup fee of 100 each, and 2 on `p1_a` at 40 a month (480 a year), no setup fee; commission 10% based on new bookings ACV | The month computes | NewBookingsTCV = 500 + 960 + 1,000 = 2,460.00; NewBookingsACV = 6,000 + 960 = 6,960.00; commission 696.00 expensed in the same month; nothing posted for the bookings themselves (revision 5, EG-07) | M01-4.22 |
| AC-60 **[SHOULD]** | 100 term starts on `p1_m` at 10 through `card_web` (rate 2.9%, `fee_per_billing_event` 0.30) and 50 trial term starts at price 0 | The month computes | Fee 29.00 + 30.00 = 59.00 on `p1_m`; no fixed fee on the trial; the 30.00 is not reversed when a refund occurs (revision 5, EG-08) | M01-4.29 |
| AC-61 **[SHOULD]** | A paid-funnel channel: spend 1,000, CPC 0.50, visit → sign-up 10%, sign-up → paid 5%, linked to a stream whose plan mix sends 30% of new customers to `trial` | The month computes | Visits 2,000; sign-ups 200; new customers 10; nothing posted for the memo counts; the "funnel conversion counted twice" guardrail fires (revision 5, EG-09) | M01-4.27, §6.10 |
| AC-62 **[SHOULD]** | A capacity-driven team with driver `MRR_close` and 25,000 of MRR per head | MRR is 250,000.00, then 250,001.00; then a batch sets `units_per_head` in customers per person | Headcount 10, then 11; the third batch is `E_UNIT` (revision 5, EG-10) | M01-4.30 |
| AC-63 **[LATER]** | A paid channel with 100 new users and plan mix 100% `trial`; an organic channel with 50 and plan mix 100% `free` | The month computes | New `trial` 100 and new `free` 50 (revision 5, EG-11) | M01-4.23 |
| AC-64 **[LATER]** | `p1_a` priced at 80% of `p1_m`; `p1_m` changes from 10 to 12 on 1 July | July computes | `p1_a` list price 9.60 a month for new customers from July; existing `p1_a` customers move at renewal (revision 5, EG-12) | M01-4.24 |
| AC-65 **[LATER]** | `p1_m` at 20 with 50% off for customer ages 0 to 2 | A customer's first four months compute | Billed and recognised 10, 10, 10, then 20 (revision 5, EG-13) | M01-4.25 |
| AC-66 **[SHOULD]** | One channel, `apple_app_store` 100%, fee withheld, payout one month later, `fee_rate` 30%, `fee_rate_after_12_paid_months` 15%. `p1_m` at 10.00 (R = C = 1): 100 new paying customers in January 2027, plus 10 who start a one-month trial in January 2027 and all convert to `p1_m` in February 2027. `p1_a` at 8.00 a month (R = C = 12): 50 new in January 2027. No churn | January 2027, December 2027, January 2028 and February 2028 compute; then a batch adds 20 opening customers to the stream with `opening_paid_months` blank | `p1_a`: January 2027 billing 50 × 8 × 12 = 4,800.00, fee 1,440.00; January 2028 renewal fee 720.00. `p1_m`: December 2027 fee (100 × 10 + 10 × 10) × 30% = 330.00; January 2028 fee 100 × 10 × 15% + 10 × 10 × 30% = 180.00 (the converters have 11 paid months), store receivable 1,100.00 − 180.00 = 920.00 collected in February; February 2028 fee 165.00. The opening batch is `E_NULL_REQUIRED` naming `opening_paid_months`. The AI may set r₂ (a value) (revision 6, EG-14) | M01-4.31 |
| AC-67 **[MUST]** | `p1_m` at 100.00 with R = 1, C = 12, churn 20% per commitment end; 100 new customers in January 2027 and none after; card 100%, collected in the month; VAT out of scope | February 2027 and January 2028 compute; then (b) the same with a `price_change` to 120.00 from 1 July 2027 "at renewal"; then (c) "immediately"; then (d) R = C = 12 | February 2027: billed 10,000.00, revenue 10,000.00, churn 0, contract liabilities 0.00. January 2028: 100 renewing, 20.0 churned, billed 8,000.00, Churned MRR 2,000.00, MRR 8,000.00. (b) January 2028 billed 80 × 120 = 9,600.00; MRR bridge 10,000 − 2,000 + 1,600 (price rise on stayers) = 9,600.00, ID-10 closes. (c) `E_RANGE`. (d) January 2027 billed 1,20,000.00 with contract liabilities 1,10,000.00 at month end. NewBookingsTCV in January 2027 is 1,20,000.00 in both layouts (SHOULD output). C = 3 with R = 12 is `E_RANGE` (revision 6, EG-15) | M01-4.32, §4.1.4e |
| AC-68 **[LATER]** | Seats form: `price_per_seat` 10, `seats(k)` = 5 for ages 0–5 and 6 from age 6, R = C = 1; customer A joins in January, customer B in July | January to July compute | A is billed 50.00 January to June and 60.00 from July (Expansion MRR 10.00 in July); B lands at 5 seats and is billed 50.00 in July (New MRR 50.00), not 60.00 (revision 6, EG-16) | M01-4.33 |
| AC-69 **[MUST]** | M02's G1-B2C in February 2027: store billings 2,730.00 (`p1_m`) + 6,480.00 (`p1_a`) = 9,210.00 through `apple_app_store`, fee 15% withheld, payout one month after billing | February and March compute | February: `withhold_channel_fee` posts 409.50 + 972.00 = 1,381.50 to account 6800 in February; the store receivable is 7,828.50 at the end of February. March: `collect_receivable` collects 7,828.50 and no fee is posted for February's billings. ID-08 holds in both months (revision 6, EG-17) | M01-4.34 |
| AC-70 **[MUST]** | G2's July 2027 sales as three lines (net 20,00,000 / 16,00,000 / 15,00,000; VAT 15% on top), tender `cash` 60% and `card` 40%; card settlement 2 days; card fee 1.5%, `fee_mode` charged, no VAT on the fee | July and August compute | Invoices incl. VAT 58,65,000.00; cash collected 35,19,000.00; card collected 21,89,600.00 (8,58,666.67 + 6,86,933.33 + 6,44,000.00); card fee 32,844.00 (12,880.00 + 10,304.00 + 9,660.00) in cost of sales; card receivable at the end of July 1,56,400.00, collected in August. The same values as revision 5's G2 (revision 6, EG-18) | M01-4.35 |
| AC-71 **[MUST]** | One direct line, 1,15,000.00 incl. VAT through `mfs_qr` 100%, fee 1% **withheld**, fee VAT 15% included and creditable, settled in the month | The month computes; then a batch names a channel `paypal`; then a batch sets `credit_share` 20% on the same line; then the AI sets the `card` share to 30% and `mfs_qr` to 70% | Fee 1,150.00 withheld in the sale month: 1,000.00 to 6800 and 150.00 to input VAT; 1,13,850.00 collected. `paypal` is `E_SCHEMA`; `credit_share` with an entered tender mix is `E_SCHEMA`; the AI's shares apply (values), and `card` then needs its settings (`E_NULL_REQUIRED` until set) (revision 6, EG-18) | M01-4.35, M01-7.15b |
| AC-72 **[MUST]** | Branch items `br_01` and `br_02` on. `sales.cat_grocery` (direct, dim branch): 10,00,000 / 5,00,000 net. `opex.utilities_variable` (dim branch): 0.5% of total net revenue. `stock.cat_grocery` (value mode, dim branch): GM 15%, cover 30 days, a 30-day month, opening 0. Group role "cashier" (dim branch): 0 / 3 at 18,000 | The month computes; then a direct line with no dimension (1,00,000) is switched on; then `br_02` is switched off | Utilities 5,000.00 / 2,500.00 (not 7,500.00 each). Cost of sales 8,50,000.00 / 4,25,000.00; purchases 17,00,000.00 / 8,50,000.00. Wages 0.00 / 54,000.00. With the undimensioned line on, utilities stay 5,000.00 / 2,500.00 and the "line reads part of a per-item total" guardrail names it. With `br_02` off, every `br_02` line is 0 (revision 6, EG-19) | M01-2.9a |
| AC-73 **[MUST]** | A direct line at 10,00,000 a month from January 2027 (constant), uplift February 2027 +15% and March 2027 +40% | It resolves; then the spec is changed to growth 2% a month from 10,00,000 in January; then u = −100% and u = −101% are tried; then the AI moves the +40% to April | Constant: 10,00,000 / 11,50,000 / 14,00,000 / 10,00,000 for January to April. Growth: 10,00,000 / 11,73,000.00 / 14,56,560.00 / 10,61,208.00 (growth compounds on the un-uplifted base). −100% gives 0; −101% is `E_RANGE`; the same month listed twice is `E_SCHEMA`; the AI's move applies (a value) (revision 6, EG-20) | M01-2.13 |
| AC-74 **[SHOULD]** | Value mode: net sales January 2027 10,00,000, February 14,00,000, March 10,00,000; GM 20%; cover 30 days; opening 0 | January and February compute under `current_month`, then `next_month`; then `next_month` on a line whose source is a `revenue.unit_sales` stream | `current_month`: January target 7,74,193.55, purchases 15,74,193.55. `next_month`: January target 30 × 11,20,000 ÷ 28 = 12,00,000.00, purchases 20,00,000.00; February target 30 × 8,00,000 ÷ 31 = 7,74,193.55, purchases 6,94,193.55. The unit-sales source is `E_SCHEMA` (revision 6, EG-21) | M01-4.36 |
| AC-75 **[SHOULD]** | A direct line in `transactions_x_basket` mode on `br_01`: 30,000 bills a month (template `custom.input`), basket 850, basket share 40%, BD basis including VAT at 15% | The month computes; then transactions become 33,000; then the AI tries to point the `transactions` slot at another variable, then sets the basket to 900 | Amount 1,02,00,000.00 incl. VAT (net 88,69,565.22); then 1,12,20,000.00. The slot change is `E_NOT_ALLOWED_FOR_ACTOR` naming the manual control; the basket change applies (revision 6, EG-22) | M01-4.37 |
| AC-76 **[MUST]** | A BD direct line, 1,15,000 on the including basis at 15%; the same line on the excluding basis at 1,00,000; and G2-V's three lines on the excluding basis | Each computes | Both single lines post net 1,00,000.00, output VAT 15,000.00 and a receivable of 1,15,000.00; a value-mode stock line reading either sees 1,00,000.00. G2-V's July cost of sales stays 17,00,000.00 / 12,80,000.00 / 12,60,000.00 (revision 6, EG-23) | M01-4.38 |
| AC-77 **[MUST]** | A BD model on regime (4): turnover 3,50,000 a month (VAT out of scope), stock purchases 2,00,000 plus 30,000 supplier VAT | The month m and m + 1 compute | No output VAT; VAT payable 0; inventory cost 2,30,000.00 (VAT not creditable); "VAT turnover tax" 4% × 3,50,000 = 14,000.00 expensed in m (account 6500) against Accrued expenses, paid in m + 1, labelled "paid monthly by assumption"; ID-13 holds (revision 6, EG-24) | M01-4.39 |
| AC-78 **[SHOULD]** | Value-mode purchases January 2027 5,00,000, February 8,00,000, March 5,00,000; supplier terms 30 days, with a step to 60 days for February purchases only | The months compute; then the step is moved to March | Paid: February 5,00,000; March 0; April 8,00,000 + 5,00,000 = 13,00,000. After the move, January's payment is unchanged (revision 6, EG-25) | M01-4.40 |
| AC-79 **[MUST]** | A BD model from 1 Jul 2027 (July–June), a sales line unregistered for VAT, turnover 3,00,000 a month to June 2028, then 6,00,000 a month | The horizon computes | No window ending before June 2028 is formed. FY2027-28 = 36,00,000 (no crossing). 12-month windows: ending October 2028 48,00,000; ending November 2028 51,00,000 → the guardrail fires once, naming November 2028, "12 consecutive months", ৳51,00,000; FY2028-29 (72,00,000, June 2029) does not fire again (revision 6, EG-26) | M01-6.24a |
| AC-80 **[SHOULD]** | M03's G2-VB branch `br_02` grocery from July 2028: net sales 15,00,000, GM 15%, cover 30 days, opening 0, `pre_opening_purchase_months` = 1 | June and July 2028 compute | June 2028 purchases 30 × 12,75,000 ÷ 31 = 12,33,870.97; July purchases 12,75,000.00; July closing 12,33,870.97. With 0 the July purchases are 25,08,870.97, as M03 §10.3 (revision 6, EG-27) | M01-4.41 |
| AC-81 **[LATER]** | A direct line, net 1,00,000, `returns_rate` 5%, feeding value mode with GM 20% | The month computes | Net revenue 95,000.00; cost of sales 76,000.00; returned goods stay in stock (revision 6, EG-28) | M01-4.42 |
| AC-82 **[MUST]** | G2's term loan (৳50,00,000 at 12%, 6 months' grace with interest paid, then 54 equal principal instalments) | July 2027, January 2028 and February 2028 compute | `interest_due` 50,000.00, `principal_due` 0.00 in July 2027; January 2028: 50,000.00 + 92,592.59 = `debt_service_due` 1,42,592.59; February 2028: 49,074.07 + 92,592.59 = 1,41,666.66. The credit line's `principal_due` is 0. No DSCR is computed by the engine (revision 6, finding F-10) | M01-4.43 |

### 12.2 Kernel vectors (test stage S0)

| Area | Vectors | Oracle |
|---|---|---|
| Rounding **[MUST]** | The twelve vectors of §7.6 | Excel `ROUND` documentation |
| Loans **[MUST]** | Excel's own PMT, IPMT, PPMT, PV, FV examples; grace + equal principal: ৳100 cr, 3%/quarter, 8 quarters interest-only, then 28 instalments → grace interest ৳24.0 cr, amortisation interest ৳43.5 cr, total ৳67.5 cr, instalment ৳3.5714286 cr; grace + annuity → PMT ৳5.329323 cr, total interest ৳73.221054 cr; equal-principal total interest `P × i × (n + 1) / 2` (P = 120, i = 2%, n = 10 → 13.2) | Microsoft; rev3 §4.1; sources-D-E-F-J |
| Loans, balloon **[LATER]** | P = 100, i = 3%, n = 28, B = 30 leaves exactly 30 | Microsoft |
| IRR family **[SHOULD]** | Microsoft XIRR example → 0.373362535 (tolerance 1e-8); XNPV, IRR, NPV doc examples | Microsoft |
| Depreciation **[MUST]** | Excel SLN example; G1 laptop schedule (20.83, then 41.67, last month 20.72) | Microsoft; §12.4 |
| Depreciation, reducing balance **[SHOULD]** | Excel DB and DDB examples (adapted to the annual-rate-on-opening-NBV rule) | Microsoft |
| Timing **[MUST]** | Days-to-weights D = 44 → $1,333 / $3,833 / $7,667 | BPP worked example |
| Inventory, units **[MUST]** | **Corrected in revision 2 (review M-2):** opening $4,000, usage $1,000 a month, cover 3 months, minimum order $1,500 → month 1 buy 0, close 3,000; month 2 buy 1,500, close 3,500; month 3 buy 1,500, close 4,000. Zero-opening case: opening 0 → month 1 buy 4,000, close 3,000 | LivePlan worked example (`competitors/liveplan.md` C10) |
| Inventory, value **[MUST]** | AC-31 vector; next month (30 days) purchases 700 | Arithmetic (NA-E) |
| Funding gap **[MUST]** | Flows −100, +30, +100 → gap 100 / 70 / 0; cash 0 / 0 / 30 (review M-1) | §6.8 |
| Pricing **[MUST]** | AC-32 vectors | Arithmetic (NA-E) |
| Tax **[MUST]** | Turnover tax binding: receipts ৳80.5 cr, regular tax 0 → tax ৳0.805 cr; generic loss offset reproduces LivePlan's $125 then $250; banded vector of AC-33 | rev3 §4.1; LP §6.7 |
| Tax, credit pool **[SHOULD]** | The turnover-tax vector adds ৳0.805 cr to the credit pool | rev3 §4.1 |
| VAT **[MUST]** | B2B invoice ৳100 net at 15% → AR 115, revenue 100, output VAT 15; inclusive ৳115 → net 100, VAT 15 | rev3 §4.1 |
| VAT, generic quarterly **[MUST]** | Brixx quarterly settlement example (pay £600, not £400) under the generic pack | Brixx |
| VAT, BD monthly settlement **[MUST]** | AC-46: net VAT of July paid in August; a negative month carried forward (MUST fallback) and used against the next positive month (revision 4) | VAT & SD (Amendment) Ordinance 2026 (secondary); E-21 |
| Value specs **[MUST]** | AC-45 `ramp_linear` with s = e (revision 4) | Arithmetic (NA-E) |
| Revenue recognition **[MUST]** | IFRS 15 Ex. 18 (100 a month straight line); Ex. 53 (upfront fee recognised over the service period); AC-27 setup-fee release; AC-29 % complete | IFRS 15 Illustrative Examples; §4.1 |
| Churn **[MUST]** | 2%/month → 21.5% annual (Skok's "about 22%"); 7%/month → 58.1% annual (PoC said 84%) | Skok |
| Pipeline **[SHOULD]** | §4.1.8 vector: won 0 / 1.25 / 2.5 | Arithmetic (NA-E) |
| Usage **[SHOULD]** | §4.1.11 vector: commit 500.00 (MRR), overage 180.00 | Arithmetic (NA-E) |
| Calendar **[MUST]** | July–June, January–December, a 9-month transition year, a first year starting mid-year: quarter labels, YTD windows, day counts | §3.3 |

The Bangla parser vectors moved to M06 and the CLDR formatting vectors to M11 (§19). Target: about 180 tests and 10 properties (rev3 §8, stage S0).

### 12.3 Posting-rule tests (stage S1) **[MUST]**

Each posting rule in §6.1 has at least two hand-checked tests before it ships: one ordinary case and one edge case (zero amount, rounding remainder, partial month, reversal). Each test asserts the exact journal lines, that the entry sums to 0, and the resulting statement lines. Edge cases added in revision 2: reactivation above 0 (review M-3); churn of a fee-paying customer (FD-34); a monthly → annual move; a gap that shrinks (review M-1); a contract asset that turns into a receivable. Added in revision 4: **every rule with a cash leg has a test that posts one entry of it alone and asserts ID-13** (indirect = direct, per class), including `provide_bad_debt`, `write_down_inventory`, `accrue_interest` under both interest policies, `earn_interest_on_cash`, `pay_loan_fee` and `dispose_asset`; setup-fee cohorts at creation, after a plan move, at churn, two cohorts in the same month, and churn after the benefit period (AC-43); the collection remainder (AC-44).

### 12.4 Golden models (stage S2), rebuilt in Excel by the BBA reviewers

**Protocol** (rev3 §4.5, D5). For each golden model:
1. This section is the written spec. The founder signs it.
2. A BBA reviewer builds the workbook **from this spec only**, without seeing engine code: formulas (not pasted values), FAST-style layout (one formula per row, time left to right, inputs separate from calculations), and the same check rows as the engine (balance check, cash tie-out, every roll-forward).
3. The founder spot-checks about 20 cells per model with a calculator (the worked values below are a starting set).
4. Engine and workbook are compared cell by cell. Posted amounts must match **exactly** to the minor unit; rates within 1e-6 relative.
5. Every disagreement goes to the discrepancy register with evidence and the source quote. Neither side wins by default.
6. The workbook is an oracle only after its own check rows pass.

Each golden model is specified completely below. **Anything not stated is zero or off, and any cost or sale with no stated timing is paid or collected in the month it occurs** (M01-4.11a). Rounding follows M01-7.24a and 7.24b: one line per dimension item, tax from the rounded net. Revision 2 resolved every ambiguity the review listed (M-12); each resolution is marked "(M-12 #n)".

#### G1: SaaS seed company (mechanics for M02) **[MUST]**

**Settings (G1-GL):** USD functional; start 1 Jan 2027; horizon 60 months; fiscal calendar January–December; framework IFRS for SMEs (interest paid: operating; interest received: operating; dividends paid: financing); generic tax pack at a flat 21%, losses carried forward without limit or cap, tax for each year paid in April of the next year; minimum cash 0; default cash timing "paid in the month incurred" (this covers hosting, employer burden and the support team: M-12 #1).

**Opening balance sheet (31 Dec 2026):** cash 250,000.00; share capital 900.00 (9,000,000 founder shares × $0.0001 par); share premium 249,100.00. Derived opening retained earnings must be 0.00. The business is marked pre-revenue.

**Subscription stream** (`revenue.subscription`, dimension `plan`; one channel, direct card, 100% of customers):

| Plan item | Monthly price | Billing period | Share of new | Churn | Setup fee per new customer |
|---|---|---|---|---|---|
| starter_m | 29 | 1 month | 50% | 4.0% per month | 0 |
| pro_m | 99 | 1 month | 21% | 3.0% per month | 0 |
| pro_a | 99 | 12 months | 9% | 20% at each renewal | 0 |
| business_m | 399 | 1 month | 14% | 2.0% per month | 1,200, recognised over 12 months |
| business_a | 399 | 12 months | 6% | 15% at each renewal | 1,200, recognised over 12 months |

Plan moves: 1.5% of pro_m renewing (that is, opening) customers move to business_m each month; no setup fee on moves. **Setup fees and churn: FD-34 option (a)**: when a fee-paying customer churns, its unrecognised fee is released to revenue in the churn month. Reactivation 0; refunds 0; VAT out of scope; all collections by card in the billing month, card fees charged by the gateway; no bad debts. No opening customers.

**Acquisition:** paid channel: spend $10,000 in January 2027, growing 3% a month (compound) through December 2028, then flat at the December 2028 level; CPA $250; new paid customers = spend ÷ CPA (fractional). Organic channel: 2% of total opening customers per month. Marketing spend paid in the month incurred. (Revision 1's saturation cap of 20,000 never bound; it moved to G1-V3.)

**Cost of sales:** hosting $4.00 per active customer per month on the average of opening and closing total customers; payment fees 2.9% of card collections; support team = `ceil(average active customers ÷ 400)` people at $3,000 a month (function cost of sales). Support staff receive the January increment and the 10% burden, count in the tools head count, and get **no laptop** (M-12 #2).

**People** (roster; salaries monthly, paid in the month; 5% increment every January from January 2028 for everyone employed, including support staff; employer burden 10% of wages for all staff; no bonuses, no commission):

| Role | Function | Start date | Monthly salary |
|---|---|---|---|
| CEO | General and administrative | 1 Jan 2027 | 8,000 |
| CTO | Research and development | 1 Jan 2027 | 8,000 |
| Engineer 1 | Research and development | 15 Feb 2027 | 6,000 |
| Marketer | Sales and marketing | 1 Mar 2027 | 5,000 |
| Engineer 2 | Research and development | 1 Jul 2027 | 6,000 |
| Account executive 1 | Sales and marketing | 1 Oct 2027 | 5,500 |
| Engineer 3 | Research and development | 1 Jul 2028 | 6,500 |
| Account executive 2 | Sales and marketing | 1 Jul 2028 | 5,500 |
| Operations | General and administrative | 1 Oct 2028 | 4,000 |

**Operating expenses:** rent $2,000 a month, paid in the month; tools $50 per month-end head (including support), paid 30 days later; professional fees $12,000 a year, recognised $1,000 a month, paid each January in advance.

**Assets:** a $1,500 laptop for each roster hire (not support staff), bought and available on the start date, straight line over 36 months, residual 0, paid immediately. Each laptop is its own posting line. Monthly depreciation is 41.67 (1,500 ÷ 36 rounded); a prorated first month runs the schedule to the day before the same date 36 months later, and the month in which NBV reaches 0 takes the remainder (M-12 #3). Engineer 1's laptop: February 2027 20.83 (14 of 28 days), March 2027 to January 2030 41.67 each, February 2030 **20.72**.

**Equity:** a post-money SAFE of $500,000 received 15 Mar 2027 (SAFE liability at cost, FD-08), with a **post-money valuation cap of $5,000,000 and no discount**; the company has an **option pool of 1,000,000 shares** (authorised, unissued, counted in the company capitalisation) (M-12 #5). Series A closing 30 Jun 2028: 2,222,222 shares at $1.3500 = $2,999,999.70 cash (share counts come from the M09 golden suite: Series A price $15M pre-money ÷ 11,111,111 capitalisation shares rounded to $1.3500; new shares `floor(3,000,000 ÷ 1.35)`). The SAFE converts on the same date into 1,111,111 shares (`floor(500,000 ÷ (5,000,000 ÷ 11,111,111))`, where 11,111,111 = 9,000,000 founder + 1,000,000 pool + 1,111,111 SAFE shares). Par $0.0001: Series A share capital 222.22, premium 2,999,777.48; SAFE conversion share capital 111.11, premium 499,888.89 (non-cash).

**Variants**
- **G1-V1 [MUST]:** no Series A (a funding gap must appear; record its first month and peak, and check that the gap shrinks correctly once flows turn positive, review M-1).
- **G1-V2 [SHOULD]:** venture debt of $500,000 drawn 1 Jan 2028 at 12% a year nominal (1% a month), 12 months interest-only with interest paid monthly, then 24 monthly annuity payments of **$23,536.74**.
- **G1-V3 [SHOULD]:** saturation cap 1,000 customers. Headroom = `1,000 − (Cust_open − Churned)`; when paid plus organic new customers exceed it, both channels are scaled pro rata to their unconstrained numbers (M-12 #4).
- **G1-BD [SHOULD]** (Stage 5): every money input × 120 (rounded to ৳1), except hosting stays priced at $4.00 per customer at a constant 123.65 BDT/USD; start 1 Jul 2026; `bd_statutory` calendar; BD estimate pack in its MUST scope (27.5%, turnover tax, 6-year losses, tax depreciation = book); VAT 15% on top of all billings with monthly settlement (the default since revision 4; July–September 2026 included, settled monthly by assumption).

**Worked check values (G1-GL, January 2027)** (unchanged in revision 2; the review recomputed all of them):

| Cell | Value |
|---|---|
| New paid customers | 40.0 (split 20.0 / 8.4 / 3.6 / 5.6 / 2.4) |
| Billings incl. setup fees | 29,014.00 |
| Subscription revenue / setup-fee revenue | 4,960.00 / 800.00 |
| MRR at month end | 4,960.00 |
| Contract liabilities at month end | 23,254.00 |
| Hosting / payment fees | 80.00 / 841.41 |
| Salaries / burden | 19,000.00 / 1,900.00 (CEO, CTO, one support person) |
| Depreciation | 83.34 (two laptops at 41.67 each) |
| Net income | −29,294.75 |
| Cash at month end | 230,192.59 |
| Total assets = liabilities + equity | 244,109.25 = 23,404.00 + 220,705.25 |

**February 2027 checks:** paid new customers 41.2; organic new customers 0.80 (2% × 40 opening); total new 42.00; starter churn 0.8; pro_m churn 0.252 and moves 0.126; business_m churn 0.112; **setup-fee revenue 1,752.00** = January business_m survivors 5.488 × 100 = 548.80 + released on churn 0.112 × 1,200 × 11/12 = **123.20** + January business_a 2.4 × 100 = 240.00 + February cohorts (5.88 + 2.52) × 100 = 840.00 (under FD-34 option b it would be 1,640.00); Engineer 1 salary 3,000.00 (14 of 28 days); Engineer 1 laptop depreciation 20.83.

**Compared outputs:** all statement lines monthly for 60 months (about 3,600 cells), the subscription sub-ledger by plan, the setup-fee deferral by cohort, the MRR bridge, the deferred-revenue roll-forward, the funding-gap series, every identity.

#### G2: Supershop (mechanics for M03) **[MUST]**

**Settings:** BDT functional; start 1 Jul 2027; horizon 36 months; fiscal calendar July–June (law as at 22 Oct 2026); framework IFRS for SMEs (interest paid: operating); BD estimate pack in its MUST scope: company rate 27.5% (no attestation), turnover tax 1% of receipts net of VAT when receipts ≥ ৳50 lakh, monthly tax expense split per §4.8.3, losses carried forward 6 assessment years, **tax depreciation = book depreciation** (simplified), **no advance tax** (year 1: no estimate filed; later years: the "advance tax not modelled" warning fires) (M-12 #7), final tax due 15 March. VAT: regime (1), 15%, prices VAT-inclusive, input VAT creditable, **monthly settlement** (net VAT paid the next month; since revision 4 this is the BD default, not a fixture simplification), negative net VAT carried forward without limit (MUST fallback). The regime choice is a **test fixture**; the supershop's real regime is chosen from §4.8.4 and sourced under P3B-08 (revision 6: regime (1) is also the practice reported for supermarkets, secondary, M03 finding F-7). Minimum cash ৳5,00,000.

**Opening:** cash ৳1,50,00,000; share capital ৳1,50,00,000 (15,00,000 shares at ৳10 par, no premium). Marked pre-revenue.

**Products** (`revenue.unit_sales` linked to `cost.inventory` in **units mode**; FIFO):

| Item | Units in July 2027 | Price incl. VAT | Unit cost ex-VAT | Months of cover | Minimum order (units) | Shrinkage |
|---|---|---|---|---|---|---|
| grocery | 20,000 | ৳115 | ৳85 | 1.0 | 0 | 0 |
| fresh | 8,000 | ৳230 | ৳160 | 0.25 | 0 | 2% of stock after sales (% of stock basis) |
| household | 5,000 | ৳345 | ৳250 | 1.5 | 1,000 | 0 |

Base units grow 2% a month (compound) to June 2028, then 0.5% a month. Seasonal index by calendar month (mean exactly 1): Jul 1.00, Aug 1.00, Sep 0.95, Oct 0.95, Nov 1.00, Dec 1.05, Jan 1.00, Feb 0.95, Mar 1.10, Apr 1.15, May 0.95, Jun 0.90. **The index is a value-spec fixture, not a retail pattern** (revision 6, M03 finding F-3): it tests `seasonal_index`, a MUST kind, and stays fixed by calendar month while the festival-bonus months below move; a supershop's Eid peak is modelled with the dated uplift (M01-2.13, tested by AC-73), not with this index. No dated uplift is set in G2. Unit costs rise 5% from 1 Jul 2028 (tests FIFO layers); prices are entered (not markup). Sales: 60% cash, 40% card; card collections settle in 2 days (28/30 in the month, 2/30 the next); card fee 1.5% of card collections, charged by the gateway. **Revision 6 (M03 finding F-1):** this is the tender mix of §4.1.12 on each product line: `cash` 60%, `card` 40%, the other five channels 0; `card` settlement 2 days, `fee_rate` 1.5%, `fee_mode` charged (paid in the month), no VAT on the fee (`fee_vat` none: a fixture, see the opex note and M03 finding F-11). Suppliers paid 30 days after purchase.

**People** (group roles, from 1 Jul 2027; basic = 60% of gross; 8% increment each July from July 2028; no burden %; festival bonus on: k = 1.0 × basic, payment months Feb 2028, May 2028, Feb 2029, Apr 2029, Feb 2030, Apr 2030, eligibility 12 months' continuous service at the festival date, accrual per §4.4. **WPPF is not modelled** (FD-31 a); the company meets the size test (paid-up capital ৳1.5 crore), so the WPPF detector fires once built. PF and gratuity not modelled):

| Role | Headcount | Monthly gross |
|---|---|---|
| Store manager | 1 | ৳60,000 |
| Cashiers | 6 | ৳18,000 |
| Floor staff | 10 | ৳15,000 |
| Fresh section | 3 | ৳17,000 |

**Operating expenses** (all amounts **ex-VAT**, M-12 #6): rent ৳3,00,000 a month, paid quarterly in advance (Jul, Oct, Jan, Apr), +10% from July 2029, **no VAT**; utilities ৳1,20,000 a month plus 0.5% of net revenue (declared slot: total net revenue; G2 has no branch dimension, so this is the company total; a template that puts utilities on `branch` reads the same branch item's total by M01-2.9a (4), which equals the company total with one branch: M03 finding F-5); marketing ৳2,00,000 a month for July–September 2027, then ৳75,000; other administration ৳50,000 a month. Utilities, marketing and administration carry **15% VAT on top, creditable**, and are paid 30 days later. Card fees carry **no VAT**. (VAT on rent and on card fees in Bangladesh was not sourced; these are fixtures, P3B-08. Revision 6: a press report says Bangla QR fees are charged "including VAT" (M03 RB-21, finding F-11); G2 keeps "no VAT" as a fixture, and the `fee_vat` setting of §4.1.12 lets a real model enter what the provider charges, P3B-32.)

**Functions (revision 6, finding F-12 of the reconciliation).** Revision 5 did not state the function of G2's lines, so a reviewer could not rebuild the P&L by function, and G2-V's "gross profit" left out the card fee. Fixed as fixtures (presentation only; no profit, cash or balance changes; `[G-06 · CONF · IAS 1.99, 104]`): **cost of sales**: goods sold (5000), shrinkage (5020) and card fees (6800, cost of sales by default `[C-01 · CONF · IAS 1.103]`); **sales and marketing** (the store's selling costs): store staff wages and festival bonus, rent, utilities, marketing, and depreciation of the fit-out, refrigeration and POS; **general and administrative**: other administration. These match M03's presets (§3.4, §3.5 there), so T-M03-02 compares like with like.

**Assets** (bought 1 Jul 2027; half paid on purchase, half 60 days later via capex payables; input VAT creditable): fit-out and furniture ৳60,00,000 (furniture and fittings; straight line 60 months; residual 0); refrigeration ৳25,00,000 (plant and machinery; 96 months; residual 10%); POS and computers ৳8,00,000 (IT; 36 months; residual 0). **VAT on the assets (revision 4):** the three prices are **ex-VAT** (they are the depreciable cost, as the July depreciation values show); 15% VAT is charged on top and is creditable, so the supplier invoices total ৳93,00,000 + ৳13,95,000 VAT = ৳1,06,95,000. The input VAT of ৳13,95,000 enters July 2027's net VAT (invoice date, E-21). Each payment is half of the VAT-inclusive invoice: ৳53,47,500 in July 2027 and ৳53,47,500 in **September 2027** (60 days → days-to-weights `k = floor(60/30) = 2`, `f = 0`, so month t + 2, M01-4.2).

**Financing:** term loan ৳50,00,000 drawn 1 Jul 2027 at 12% a year (`r/12`), 6 months' grace with interest paid monthly, then 54 equal monthly principal instalments of ৳92,592.59 (the last ৳92,592.73); credit line limit ৳20,00,000 at 13% a year, auto-sweep to the ৳5,00,000 minimum with a ৳2,00,000 buffer, **interest on the prior month's closing balance** (MUST scope), no commitment fee. No dividends.

**Variants**
- **G2-V [MUST]** (value mode, FD-35): replace the three products by three **categories** in `cost.inventory` value mode, fed by `revenue.direct` category sales: July 2027 net sales grocery ৳20,00,000, fresh ৳16,00,000, household ৳15,00,000, with the same growth and seasonal index as G2; gross margin 15% / 20% / 16%; cover 30 / 7 / 45 days; shrinkage for fresh 2% of net sales (at cost), others 0; opening stock 0; everything else as G2. **Revision 6 clarifications (no value changes):** (a) the category amounts are **net of VAT**: each direct line's amount basis is *excluding VAT* (M01-4.38; M03 finding F-2), so output VAT is 15% on top and the gross invoices equal G2's (৳58,65,000 in July); (b) the same tender mix and card terms as G2, on each direct line (§4.1.12; finding F-1); (c) layout: either one value-mode instance with dimension `category`, or one instance per category (M03 uses one per category on `branch` with only `br_01` on); both give one posting line per category per month and identical values (M01-2.9a; finding F-4); (d) **G2-V is not a value-mode restatement of G2**, by design: household margin 16% against G2's 1 − 250/300 = 16.67%, and fresh shrinkage on net sales against G2's on stock, so July household cost of sales is ৳12,60,000 (G2: ৳12,50,000) and the fresh loss ৳25,600 (G2: ৳6,400) (finding F-9).
- **G2-T [SHOULD]:** the 9-month FY2027-28 (Jul 2027–Mar 2028) then April–March years.
- **G2-X [SHOULD]:** prices **excluding** VAT (৳100 / ৳200 / ৳300) with VAT on top, which must give identical net revenue, VAT and profit (E-19 vs E-20 equivalence).
- **G2-F [SHOULD]:** the full BD pack: Third Schedule tax depreciation, turnover-tax credit pool, advance tax (none in year 1), VAT carry-forward with the 6-period refund rule. (Revision 4 removed the quarterly ⅓-instalment settlement from this variant: monthly returns were restored in October 2026, §4.8.4.)
- **G2-C [SHOULD]:** the credit line on the average balance (closed form, §7.5).

**Worked check values (July 2027)** (unchanged; the review recomputed all of them): net revenue grocery ৳20,00,000, fresh ৳16,00,000, household ৳15,00,000 (total ৳51,00,000; output VAT ৳7,65,000); purchases 40,000 / 10,000 / 12,500 units (৳34,00,000 / ৳16,00,000 / ৳31,25,000 ex-VAT); cost of sales ৳17,00,000 / ৳12,80,000 / ৳12,50,000; fresh write-off 40 units = ৳6,400; closing stock 20,000 / 1,960 / 7,500 units; card fee ৳32,844 (on ৳21,89,600 collected in July); rent expense ৳3,00,000 with prepayment ৳6,00,000 at month end; depreciation ৳1,00,000 / ৳23,437.50 / ৳22,222.22; loan interest ৳50,000; wages ৳3,69,000. **New in revision 6 (functions above):** card collections per line ৳8,58,666.67 / ৳6,86,933.33 / ৳6,44,000.00 and card fees ৳12,880.00 / ৳10,304.00 / ৳9,660.00 (one line per item, M01-7.24b), card receivable at month end ৳1,56,400.00; **gross profit ৳8,30,756.00** = net revenue ৳51,00,000 − cost of goods sold ৳42,30,000 − fresh write-off ৳6,400 − card fees ৳32,844.

**G2-V worked check values (July 2027, a 31-day month):** cost of sales ৳17,00,000 / ৳12,80,000 / ৳12,60,000; fresh shrinkage ৳25,600; target closing stock ৳16,45,161.29 / ৳2,89,032.26 / ৳18,29,032.26; purchases ৳33,45,161.29 / ৳15,94,632.26 / ৳30,89,032.26 (total ৳80,28,825.81); input VAT on purchases ৳5,01,774.19 / ৳2,39,194.84 / ৳4,63,354.84 (total ৳12,04,323.87); closing stock equals the targets; **goods margin after shrinkage ৳8,34,400** (net sales ৳51,00,000 − cost of goods sold ৳42,40,000 − fresh shrinkage ৳25,600); card collections ৳21,89,600 and card fee ৳32,844, as G2; **gross profit ৳8,01,556.00** (৳8,34,400 − ৳32,844). Revision 5 labelled ৳8,34,400 "gross profit"; with card fees in cost of sales (C-01, the function fixture above) the statement's gross profit is ৳8,01,556 (finding F-12).

**Compared outputs:** statements monthly for 36 months (about 2,200 cells); inventory roll-forward per item (units and taka, by FIFO layer) and per category (G2-V); VAT payable and settlements; the tax computation for FY2027-28 to FY2029-30 (regular tax, turnover tax, loss pool, monthly split); festival-bonus accrual and payments; credit-line draws and interest; the receivable by tender channel and the debt-service series (revision 6); the P&L by function (revision 6); every identity.

#### G3: Services agency (mechanics for M04) **[MUST]**

**Settings:** USD functional; start 1 Jan 2027; horizon 36 months; calendar January–December; framework IFRS for SMEs; generic tax pack at a flat 25%, losses carried forward **2 years** (tests expiry), no cap, tax paid in June of the next year; generic sales tax 10% on top, monthly returns, paid the following month, a negative balance carried forward. Opening: cash $150,000; paid-in capital $150,000 (one line). Marked pre-revenue.

**Collections for every stream:** 45 days, with a 1% bad-debt rate on the invoice **including sales tax** (no bad-debt relief on the tax; M-12 #10): collection weights 49.5% in the month after the invoice and 49.5% in the month after that; the unpaid 1% is written off against the allowance in that second month (M01-4.1, 4.2). **Rounding (revision 4):** per invoice line (one per role item); unpaid = `round(1% × invoice)`, used for both the provision and the write-off; first collection `round(49.5% × invoice)`; the second collection takes the remainder. Worked: April 2027's hourly invoices are designers 7,848.01, developers 26,160.00 and project manager 6,104.00 (= 40,112.01). Unpaid 78.48 + 261.60 + 61.04 = 401.12. May collections 3,884.76 + 12,949.20 + 3,021.48 = **19,855.44**. June collections (remainders) 3,884.77 + 12,949.20 + 3,021.48 = **19,855.45**. Check: 19,855.44 + 19,855.45 + 401.12 = 40,112.01. Revision 3's rule rounded both collections to 19,855.44 and left 0.01 in receivables for ever. No published value changes: the April values below are unaffected, and the January to March invoices split exactly.

**Revenue**
- **Billable hours** (`revenue.billable_hours` by role): 160 hours per FTE a month; utilisation a linear ramp **by month index** from 40% (January 2027) to 75% (December 2027), so `u(m) = 40% + 35% × m / 11` for m = 0 … 11, then 75%; rates designer $45, developer $60, project manager $70 an hour; invoiced at month end. **Designer demand** from January 2028: 420 hours a month (capacity 4 × 160 × 75% = 480, so 420 are delivered and reported utilisation is 65.625%).
- **Retainer** (`revenue.contract`, straight line): from 1 Apr 2027, $240,000 a year for 24 months, billed $60,000 quarterly in advance, **recognised $20,000 a month** (corrected in revision 2, review B-2: revision 1 said $10,000), renewal probability 100% with 5% escalation (renews 1 Apr 2029 at $252,000 a year, $21,000 a month), same collection terms and bad-debt rate.
- **Fixed-fee project** (`revenue.contract`, `percent_complete`; new in revision 2): a website project of $90,000 signed 1 Jun 2027; % complete June 20%, July 30%, August 30%, September 20%; billed 50% on signing (1 Jun) and 50% on completion (30 Sep), the second bill conditional on completion (a contract asset until billed); same collection terms and bad-debt rate.

**People** (FTE by date; billable roles' salaries and burden are cost of sales; burden 12%; 4% increment every January from 2028; performance bonus **10% of salary earned in the plan year (the calendar year)**, accrued monthly as 10% of that month's salary for staff who will have ≥ 6 months' tenure on 1 March of the next year (the bonus month), paid each March for the previous year (M-12 #8); commission 5% of the retainer's contract value, $24,000, expensed 1 Apr 2027 and paid 30 days later, with the framework note of §4.4 because the contract is longer than 12 months):

| Role | FTE plan | Monthly salary |
|---|---|---|
| Designers | 2 from Jan 2027; 3 from Jul 2027; 4 from Jan 2028 | $4,000 |
| Developers | 3 from Jan 2027; 5 from Apr 2027; 6 from Jan 2028 | $5,500 |
| Project managers | 1 from Jan 2027; 2 from Oct 2027 | $6,000 |
| Managing director (G&A) | 1 from Jan 2027 | $7,000 |
| Business developer (S&M) | 1 from Mar 2027 | $4,500 |

**Contractors** (§4.4.1): $8,000 a month, June–December 2027, cost of sales, not flagged billable (no added capacity), no burden or bonus, invoiced monthly and paid 30 days later, no sales tax charged.

**Operating expenses:** rent $3,500 a month; software €900 a month at average EUR/USD 1.10 (2027), 1.12 (2028), 1.15 (2029); travel 2% of total revenue; insurance $6,000 a year, day-weighted over each calendar year, paid each January in advance.

**Assets:** a $2,000 laptop for each employee added (7 in January 2027, then one per FTE increase; none for contractors), 36 months straight line; a $12,000 server bought 1 Jan 2027, 60 months straight line, sold for $5,000 with **disposal date 1 Jul 2029, the first day it is no longer in service** (M01-3.20), so depreciation runs to 30 June 2029: NBV $6,000, loss $1,000 (M-12 #9).

**Financing:** credit line limit $200,000 at 10% a year, commitment fee 0.5% a year on the undrawn amount, auto-sweep to a $50,000 minimum with a $25,000 buffer, interest and fee on the **prior month's closing balance**, paid monthly (MUST scope). Dividends 30% of each year's profit after tax, declared 31 March of the next year if profit was positive and retained earnings stay ≥ 0, paid 30 April.

**Variants:** **G3-C [SHOULD]:** the credit line on the average balance (closed form of §7.5).

**Worked check values (January 2027)** (unchanged): billable hours 128 / 192 / 64; hourly revenue $21,760.00; invoices incl. sales tax $23,936.00; bad-debt expense $239.36; collections $0; salaries $37,500.00 (cost of sales $30,500.00, G&A $7,000.00); burden $4,500.00; bonus accrual $3,750.00; insurance expense $509.59; software $990.00; travel $435.20; depreciation: server $200.00, laptops 7 × $55.56.

**Worked check values (April 2027)** (new in revision 2, review B-2; they exercise the retainer):

| Cell | Value |
|---|---|
| Utilisation | 49.5454…% (40% + 35% × 3/11) |
| Billable hours (designers 2 FTE / developers 5 / project manager 1) | 158.545455 / 396.363636 / 79.272727 |
| Hourly revenue by role | $7,134.55 / $23,781.82 / $5,549.09 = $36,465.46 |
| Retainer revenue | **$20,000.00** |
| Total revenue / travel (2%) | $56,465.46 / $1,129.31 |
| Invoices incl. sales tax | hourly $40,112.01 (tax $3,646.55); retainer quarterly bill $66,000.00 ($60,000 + $6,000) |
| Bad-debt expense | $401.12 + $660.00 = $1,061.12 |
| Collections | $26,524.08 (49.5% of February's $25,840.00 + 49.5% of March's $27,744.00) |
| Write-off against the allowance | $258.40 (February's unpaid 1%) |
| Contract liabilities at month end | **$40,000.00** (revision 1's error would have given $50,000) |
| Trade receivables (gross) / loss allowance at month end | $120,122.73 / $1,338.56 |
| Salaries | $53,000.00 (cost of sales $41,500.00; G&A $7,000.00; S&M $4,500.00) |
| Burden / bonus accrual | $6,360.00 / $5,300.00 |
| Commission expense | $24,000.00 |
| Insurance / software / rent | $493.15 / $990.00 / $3,500.00 |
| Depreciation | server $200.00; laptops 10 × $55.56 (7 from January, 1 from March, 2 from April) |

Every G3 value downstream of the retainer (revenue from April 2027, travel, receivables, contract liabilities, tax, dividends) changes from revision 1; no revision 1 worked value was published for those months, so none needed replacing.

**Compared outputs:** statements monthly for 36 months (about 2,200 cells); receivables by invoice month; contract liabilities and contract assets (retainer and project); sales-tax roll-forward; credit-line balance, interest and fees; loss pool with the FY2027 loss expiring after FY2029 if unused; dividends; disposal; every identity.

### 12.5 Third-party reproductions **[MUST]**

Each golden model must also reproduce at least one rank-1 or rank-2 oracle written by someone other than Claude (rev3 §4.5 step 6): G1 ↔ IFRS 15 Ex. 18 and Ex. 53, the YC SAFE examples (via M09) and one independent SaaS template (Foresight or Drivetrain, about 20 headline lines); G2 ↔ the loan vectors of §12.2 and the corrected LivePlan inventory example; G3 ↔ the BPP timing example. The public-statement replay of an audited hospital's equity roll-forward moved to §18.4 with the hospital template.

### 12.6 Property, metamorphic, fuzz, differential and mutation tests

| Kind | What | Budget | Tag |
|---|---|---|---|
| **Property tests** (fast-check) | `arbitraryModel()` draws 1–6 revenue streams of any shipped type, 0–30 roles and contractors, 0–10 opex lines, 0–5 assets, 0–3 loans, 0–2 credit lines, 0–4 equity events, inventory off / units / value, FX on/off, generic (flat or banded) or BD pack, calendars including short years, horizons 12–180, reactivation and setup fees above 0, bad debts, shrinkage and returns above 0. Asserts every [MUST] identity for every period, no NaN or ∞, integer postings, cash ≥ 0, depreciation ≤ cost − residual, loans repaid by maturity, determinism across two runs | **200 cases per pull request** (revision 4, for a side project's CI time; was 1,000); 50,000 nightly; failing seeds kept as regression tests | **[MUST]** |
| **Metamorphic** M1, M3, M10 | M1 scale ×k; M3 zero equals absent; M10 undo returns the original hash | Every pull request | **[MUST]** |
| **Metamorphic** M2, M4–M8 | M2 presentation currency; M4 split a stream in two halves; M5 permutation of components; M6 monthly vs annual granularity for annual drivers; M7 time shift by 12 months (tax off); M8 gross vs net | Every pull request once shipped | **[SHOULD]** |
| **Actor-limit suite** | Every operation in §9.6's "may not" list is attempted by each non-manual actor class and must be refused; every "may" operation must apply | Every pull request | **[MUST]** |
| **Stateful fuzzing** (rev3 §4.4) | Sequences of 1–200 random operations from §9.3, including bulk edits of up to 100 inputs and deliberately invalid operations. After every commit: identities hold; invalid operations were rejected with a typed error and wrote nothing; `explain()` resolves for every output. At the end: undo-all restores the original hash; replaying the log reproduces the final hash | 300 runs per pull request; 5,000 nightly | **[SHOULD]** |
| **Differential** (rev3 §4.8) | A Python reference implementation of the G1, G2 and G3 mechanics, written in a separate session from this spec only, without access to the TypeScript. 1,000 random models nightly: posted amounts must match exactly; metrics within 1e-9 relative. Tagged MUST (Stage 5, before beta wave 1) rather than the review's SHOULD, because DECISIONS rejected cutting it | Nightly | **[MUST]** |
| **Mutation** (rev3 §4.9) | StrykerJS on the ledger, components, tax and statements, nightly from Stage 2; score ≥ 80% by Stage 5. A catalogue of domain mutants must each be caught: deferred revenue mapped to receivables, depreciation sign flipped, drawdown shifted a month, VAT posted as revenue, churn applied after new customers, rounded 49.94% used instead of exact, funding gap started from constrained cash, reactivation not billed, setup fee kept after churn | Incremental per pull request; full nightly | **[MUST]** |
| **Cross-runtime** | All golden models in Chromium, WebKit and Firefox against Node (M01-7.47a) | Nightly | **[SHOULD]** |
| **Performance** | The §10.1 cases on CI hardware; a regression above 20% fails the build | Nightly | **[MUST]** |

The borrowing-cost metamorphic test (M9) and the "IDC capitalised after commissioning" mutant are parked with the construction templates (§18.2).

### 12.7 One precise test for every old-engine defect

Defect IDs are from `research/02-accuracy-audit.md` (the "PoC" prefix is implied in the first column). "Owner" names the module that owns the user-facing fix where it is not this one; the engine-side test still lives here.

| PoC defect | Test | Setup | Assertion | Owner |
|---|---|---|---|---|
| C-1 Balance-sheet plug; RE back-solved; negative cash as an asset; hard-coded ৳10 Cr **[MUST]** | T-C1 | G1-V1 and 1,000 random models | ID-01, ID-03, ID-X02, ID-X04, ID-X08 hold; equity changes only through posting rules; a domain mutant that writes a plug is caught | M01 |
| C-2 Fabricated cash flow; phantom raise **[MUST]** | T-C2 | Same | ID-02 and ID-13 hold; every cash movement has a posting rule with a cash leg; G1 January cash = 230,192.59 | M01 |
| C-3 Fake 25% COGS; EBITDA below net profit; no D&A, interest or tax **[MUST]** | T-C3 | G1, G3 | Cost of sales = Σ lines tagged cost of sales; EBITDA = operating profit + D&A + impairment; net income = profit before tax − tax | M01 |
| C-4 Agent revenue plus partner share expensed **[SHOULD]** | T-C4 | A stream run as agent and as principal | M8: profit and cash identical; agent run has no partner expense; ID-X11 holds | M01 |
| C-5 Supply compounding regardless of demand; CAC on organic; budget and CAC both charged **[MUST]** | T-C5 | Capacity-driven headcount, a demand cap and an acquisition channel | Headcount = `ceil(driver ÷ ratio)`; delivered ≤ capacity and ≤ demand; no input named CAC exists in the schema; marketing posted once | M01 |
| C-6 No financing; rounds never reach cash **[MUST]** | T-C6 | G1 | SAFE and Series A post cash on their dates; a funding gap appears in G1-V1 | M01 / M09 |
| C-7 No tax **[MUST]** | T-C7 | Kernel tax and VAT vectors; G2 | Generic tax > 0 on profit; turnover tax ৳0.805 cr vector; VAT ৳115/100/15 vector | M01 |
| C-8 Currency not invariant; double conversion; edits wiped **[MUST]** | T-C8 | M1 on every golden model (M2 when shipped) | No stored number changes; a USD cost in a BDT model equals the USD amount × the month's average rate exactly once | M01 |
| H-1 "CAC" was cost per signup; three CACs **[MUST]** | T-H1 | Schema scan; G1 | CAC is not an input anywhere; new customers = spend ÷ CPA | M05 (metric) |
| H-2 LTV on the wrong ARPU, no margin, no churn-0 guard **[MUST]** | T-H2 | Plan with churn 0 | The engine supplies ARPA, subscription gross margin and churn series; division by 0 returns `null` | M05 |
| H-3 Payback without gross margin **[MUST]** | T-H3 | G1 | Subscription gross margin series available and correct | M05 |
| H-4 Maintenance always 0 **[MUST]** | T-H4 | Maintenance as % of cumulative development spend | Maintenance > 0 after development spend > 0 | M01 |
| H-5 Support cost in COGS but not in total costs **[MUST]** | T-H5 | G1 | Σ expense postings = total expenses on the P&L; ID-X12 holds | M01 |
| H-6 Double conversion funnel; paying users re-split into free **[MUST]** | T-H6 | Plan shares 0.99; lagged conversion weights summing to 0.98 | `E_SHARES` on both; free users are a price-0 plan | M01 |
| H-7 `||` defaults make zero impossible **[MUST]** | T-H7 | Set `churn`, `premium share`, `opening cash`, `ad rate` to 0, one at a time | Each output reflects exactly 0 (for example cash stays 0, not ৳10 crore); M3 holds; the lint rule rejects `||` on a numeric value | M01 |
| H-8 No accrual or deferred revenue **[MUST]** | T-H8 | G1 | Contract liabilities at end of January 2027 = 23,254.00; ID-14 and ID-X05 hold | M01 |
| H-9 Rule of 40, ARR, magic number, NRR, quick ratio wrong **[MUST]** | T-H9 | G1 | MRR includes only recurring lines; the MRR bridge components exist; roll-ups recompute rates from components | M05 |
| H-10 MRR bridge does not reconcile; invented constants **[MUST]** | T-H10 | G1 and random subscription models | ID-10 gap = 0 in every month; expansion comes only from plan moves, seats or price changes | M01 |
| H-11 Runway from the funding deficit; burn averaged pre-launch **[MUST]** | T-H11 | G1-V1 | UnconstrainedCash and FundingGap series are exposed (as corrected in §6.8); opening cash 0 stays 0 | M05 |
| H-12 ESOP post-money; no shares; no SAFEs; pool paid out **[MUST]** | T-H12 | M09 golden suite | ID-11 and ID-15 hold on every round once M09 activates them | M09 |
| H-13 Hiring phases switched on revenue thresholds **[MUST]** | T-H13 | G1 roster | Headcount changes only on start and end dates or capacity drivers; identical in BDT and USD | M01 |
| H-14 Development cost double-counted **[MUST]** | T-H14 | A model with only a salaried team | No development cost line exists unless the founder adds an outsourced line | M01 |
| M-1 K-factor on the whole base; no saturation **[SHOULD]** | T-M1 | Referral channel; G1-V3 | Referred customers derive only from new customers; total customers never exceed the cap | M01 |
| M-2 B2B ramp keyed to the absolute month **[MUST]** | T-M2 | G3 retainer | Revenue starts at the contract start ($20,000 a month from April 2027) and renews with escalation | M01 |
| M-3 KPIs use uncapped demand **[MUST]** | T-M3 | Capacity below demand; G3 designer demand | Every output uses delivered units or hours; unmet demand reported separately | M01 |
| M-4 Payment fees on total revenue and net commission **[MUST]** | T-M4 | Card and store channels | Fee = rate × gross collections through the channel | M01 |
| M-5 Three gross margins **[MUST]** | T-M5 | Any model | One gross-profit definition; roll-ups recompute it | M01 |
| M-6 Flat infrastructure; no FX on USD vendors; no inflation or increments **[MUST]** | T-M6 | G1, G3 (G1-BD when it ships) | Hosting per customer; EUR software at the yearly rates; increments applied | M01 |
| M-7 Negative runway; months × 30 **[MUST]** | T-M7 | G1-V1 | Engine exposes the first funding-gap month; never a negative count of months | M05 |
| M-8 Different horizons in different tabs **[MUST]** | T-M8 | Any model | Every scenario and every query uses the model horizon; a scenario cannot set its own | M01 |
| M-9 A sensitivity variable with zero effect **[SHOULD]** | T-M9 | `depends_on` on an unused input | Returns false; M08 drops the driver | M08 |
| M-10 Synthetic cohorts; linear annual churn text **[MUST]** | T-M10 | Churn conversion vectors | 7%/month → 58.1% a year | M01 |
| M-11 Wrong LTV/CAC warning; divide by zero **[MUST]** | T-M11 | Ratio with a 0 denominator | `null`, shown "n/a" | M01 / M05 |
| M-12 Ad-hoc stress; tier shares can differ from 100% **[MUST]** | T-M12 | Shares 1.01 | `E_SHARES`; scenarios store overrides only | M01 |
| M-13 Engine drifted from its tests **[MUST]** | T-M13 | CI configuration | Golden and property suites are required checks; a major engine version must ship updated golden files in the same change | M01 |
| M-14 Float money; no rounding policy **[MUST]** | T-M14 | Rounding vectors; G1 depreciation 83.34 | Integer postings; remainder in the last part | M01 |
| L-1 "৳5 lakh" message for a ৳50 lakh test **[MUST]** | T-L1 | Validation message on ৳50,00,000 | Reads "৳50 lakh" | M06 / M11 (§19) |
| L-2 Ownership summed at-issue **[MUST]** | T-L2 | M09 suite | Ownership recomputed from current shares | M09 |
| L-3 M/K and lakh/crore mixed **[MUST]** | T-L3 | Render a BDT view | One compact system per view | M11 (§19) |
| L-4 Round ≥ pre-money blocked **[MUST]** | T-L4 | M09 suite | Warning, not a block (SAFE total ≥ 100% remains a hard error) | M09 |
| L-5 Relative "Q1"/"Year 1"; no fiscal year **[MUST]** | T-L5 | July–June and short-year calendars | Labels "FY2026-27", "Q1 FY27", "FY2027-28 (9 months)" | M01 |
| L-6 Dead fallback code | — | Not a formula; the PoC code is not carried over | — | — |

### 12.8 Test stages, build stages and gates

| Test stage | Build stage (§0.3) and milestone | Exit gate |
|---|---|---|
| S0 Kernel (rounding, calendar, financial functions, timing weights) | Stage 0, Alpha-0 (27 Nov 2026) | §12.2 [MUST] rows green; 10 properties at 1,000 runs |
| S1 Ledger (chart of accounts, posting rules, statements, identities, operation log, undo hooks, actor limits) | Stage 1 (skeleton and ledger fixture L1, Alpha-0); every [MUST] posting rule by the end of Stage 3 | §12.3 green for the rules shipped; **ledger fixture L1 exact** (revision 4: the G1 opening balance sheet plus a hand-checked list of events posted directly through the Stage 1 posting framework, at least one per rule shipped, covering each cash-leg class and both cash-flow methods; G1 January moves to the S2 gate because it needs Stage 2 components); 50,000 nightly property cases clean for 7 nights before Stage 3 exits; M1 and M3 green; §10.1 benchmark run at the end of Stage 1 and targets confirmed or revised |
| S2 Golden models | G1 January, then G1, at Stage 2 (Alpha-1, 11 Dec 2026); G2, G2-V and G3 at Stage 3 (Alpha-2, 22 Jan 2027); SHOULD variants at Stage 4 (dates are not commitments under D13) | Each golden exact against its BBA workbook; §12.5 anchors green |
| S3 Differential and mutation | Stage 5 (before beta wave 1, 22 Mar 2027); G1-BD | Python reference clean for 14 nights; mutation score ≥ 80%; no surviving domain mutant |

---

## 13. Traceability

### 13.1 Every catalogue ID used → where it is specified

Verdicts are from the Phase 3 source files. FD numbers point to §14. A scope tag after a section means the ID is used only in a row with that tag.

| Domain | IDs | Verdict | Sections |
|---|---|---|---|
| A Engine rules | A-01, A-03, A-04 | CONF | §3.1, §3.4 |
| | A-02 | CONFLICT (FD-22) | §3.3 |
| | A-05, A-06 | NA-E | §3.6, §5.3 |
| | A-07 | CONF + amendment | §3.5, §5.3 |
| | A-08 | NA-E | §2.7, §5.3; rev 6: M01-2.9a (dimension-generic lines, EG-19) |
| | A-09 | NA-E | §2.7, §5.3 [LATER] |
| | A-10 | NA-E | §7.2 |
| | A-11 | CONF | §2.4, §5.3, §7.3, §7.4 |
| | A-12 | CONF | §3.5, §5.3 |
| | A-13 | CONF + amendment | §5.3 |
| | A-14 | CONF | §2.5, §3.5 |
| | A-15, A-16 | NA-E | §2.7, §3.5 |
| | A-17 | NA-E | §7.3 |
| | A-18 | NA-U + amendment | §3.4, §4.3 |
| | A-19 | CONF | §2.4, §4.3, §7.7 |
| | A-20, A-21 | NA-E | §2.6 |
| | A-23, A-24, A-25, A-26 | NA-E | §3.6, §8.2 |
| | A-27 | CONF (FD-01) | §7.6 |
| | A-28 | NA-U | §6.1, §7.6, §4.5 |
| | A-29 | CONF | §7.1 |
| | A-30 | CONFLICT (FD-23) | §7.5 |
| | A-31 | NA-E | §7.9 |
| | A-32 | CONF | §2.4, §7.7, §7.8 |
| | A-33, A-34 | NA-E | §7.4, §7.7, §12.6 |
| | A-35, A-36, A-37, A-38 | NA-E | §9.7–§9.9, §6.10, §10.2 |
| | A-39 | NA-E (Later) | §3.1 |
| B Revenue | B-01, B-02, B-03, B-04 | CONF | §4.1.1–§4.1.3, §4.4.1, §4.1.4b (rev 5) |
| | B-05 | CONF | §4.1.1 (tiers [SHOULD]), §4.1.11 [SHOULD] |
| | B-06, B-07 | NA-E | §2.6, §4.1.7; rev 6: B-07 §4.1.7 M01-4.38 (amount basis) and M01-4.37 [SHOULD] (transactions × basket) |
| | B-08 | CORR | §4.1.1, §4.1.4, §4.1.4a, §4.1.4f [LATER] (rev 5); rev 6: §4.1.7 M01-4.42 [LATER] (returns on direct lines) |
| | B-09, B-10, B-12, B-14, B-15, B-16, B-18, B-19, B-20, B-21, B-22, B-23 | CONF | §4.1.4, §4.1.4a, §4.1.5; rev 5: B-09 §4.1.4b, B-20 §4.1.4d [SHOULD]; rev 6: B-10, B-14, B-23 M01-4.32 (commitment term), B-20 §4.1.4d now [MUST], B-22 M01-4.33 [LATER] (seats by age) |
| | B-11, B-13 | NA-E | §2.7, §4.1.4, §4.1.4a, §6.7; rev 5: B-13 §4.1.4b, §4.1.4c, §4.1.4f [LATER]; rev 6: B-13 §4.1.12 (tender shares) |
| | B-17 | CORR | §4.1.3–§4.1.5, §4.1.11, §6.9 |
| | B-24, B-26, B-28 | CONF | §4.1.8; rev 5: B-24 §4.1.8 funnel outputs and §4.1.8a [SHOULD] |
| | B-25 | NA-E | §4.1.4a, §4.1.8 (lag-form outputs [SHOULD], rev 5) |
| | B-27 | NA-U | §4.1.8 [SHOULD] |
| | **B-29** | NA-U | **§4.1.8 pipeline [SHOULD]** (moved from M08 in revision 2) |
| | B-30 | CONF | §4.1.5 |
| | B-31, B-35, B-40 | NA-E | §2.6, §4.1.4, §4.1.8, §5.3; rev 5: B-31 §4.1.4f [LATER]; rev 6: B-31 §4.1.4g M01-4.31 [SHOULD] (paid tenure), M01-4.33 [LATER] |
| | B-32, B-33, B-36, B-39 | NA-U | §2.6, §4.1.7, §5.3; rev 6: B-33 §12.4 G2 (index as a fixture, beside the uplift of M01-2.13) |
| | B-41 | CORR | §4.1.4a, §4.1.9 [SHOULD], §4.2.1 |
| | B-42, B-43 | CONF | §4.1.9, §6.9 |
| | B-44 | NA-E | §4.1.1, §4.1.3, §4.2.1 |
| | B-45 | CONF | §4.1.6 [SHOULD] |
| | B-46 | CORR | §4.0, §4.1.4, §4.1.11 |
| C Costs and people | C-01, C-03, C-07 | CONF | §4.1.1, §4.2, §4.4.1, §6.4; rev 5: C-01 §4.2.2 [SHOULD]; rev 6: C-01 §4.1.12 (tender fees in cost of sales), §12.4 G2 functions |
| | C-02, C-04, C-05, C-06, C-08, C-09, C-14, C-18, C-20, C-22, C-31, C-32, C-33 | NA-E | §4.1.3, §4.1.4a, §4.2–§4.4, §7.5; rev 5: C-04 and C-31 §4.1.4b, C-14 §4.1.4c and §4.2.2 [SHOULD], C-31 §4.4 driver candidates [SHOULD]; rev 6: C-14 §4.1.4a M01-4.34, §4.1.4g [SHOULD], §4.1.12 M01-4.35; C-02 §4.8.4 M01-4.39 |
| | C-10, C-17, C-21 | NA-U | §4.3, §4.4 |
| | C-11, C-12, C-13 | CONF | §4.3, §7.8 |
| | C-15 | CORR | §4.3 |
| | C-19, C-23, C-24, C-28, C-29, C-34 | CONF | §3.4, §4.4, §4.4.1 |
| | C-26 | CORR (FD-18) | §4.4 |
| | C-27 | CORR (FD-31) | §4.4 [LATER], WPPF detector [SHOULD] |
| | C-30 | CORR | §4.4 (framework-conditional); §4.1.4e commission on new bookings [SHOULD] (rev 5) |
| | C-35 | CONF (Later) | §4.4 |
| D Assets and financing | D-01, D-02, D-03, D-08, D-09, D-10, D-11, D-12, D-15, D-16 | CONF | §4.3, §4.5, §6.7 |
| | D-04, D-05 | CORR | §4.5 [SHOULD] |
| | D-06 | CORR | §4.5 |
| | D-17 | CORR | §4.5 [LATER] |
| | D-07, D-13, D-14 | NA-U | §4.5 |
| | D-18, D-36, D-38 | CONF (Later) | §1.4, §6.3, §7.8 |
| | D-20, D-21, D-22, D-23, D-26, D-28, D-31 | CONF | §4.7.1, §5.3, §6.9; rev 6: D-21, D-26 §4.7.1 M01-4.43 (debt-service series) |
| | D-24, D-25 | NA-U | §4.7.1 |
| | D-27 | CONFLICT (FD-02) | §4.7.1, §18.1 |
| | D-29 | CORR | §4.7.1 (framework-conditional) |
| | D-30 | CORR | §4.7.1 [LATER] |
| | D-32 | CONF | §4.7.2 |
| | D-33 | NA-U (FD-03) | §4.7.2, §4.7.3, §7.5 |
| | D-34 | CONF (FD-04) | §6.8 |
| | D-37, D-39, D-40 | CONF | §4.7.5 |
| E Tax | E-01 | NA-E | §4.8.1 |
| | E-02, E-03, E-05, E-07, E-09, E-10, E-14, E-19, E-20, E-23, E-27, E-30 | CONF | §4.8.2–§4.8.4, §3.3, §6.7; rev 6: E-19, E-20 §4.1.7 M01-4.38 |
| | E-29 | CONF | §4.8.3 [SHOULD] |
| | E-11, E-13 | CONF (secondary) | §4.8.3 |
| | E-04, E-06, E-08, E-12, E-15, E-16, E-21, E-22, E-24, E-26 | CORR | §4.8.2–§4.8.4; rev 6: E-22 §4.1.12 (fee VAT) and M01-4.39, E-24 M01-4.39 and M01-6.24a, E-12 M01-6.24a (income-year basis kept) |
| | E-17 | NA-U (Later) | §4.8.3 |
| | E-18, E-25, E-28 | CONF (Later / template) | §4.8.2–§4.8.4, §4.4.1 |
| F Working capital | F-01, F-03, F-14 | NA-E | §4.6, §6.7; rev 6: F-01, F-03 §4.1.12, F-01 M01-4.40 [SHOULD] |
| | F-02, F-08, F-11, F-12 | NA-U | §4.6, §4.2.1; rev 6: F-02 §4.1.12 (settlement days), F-11 M01-4.36 and M01-4.41 [SHOULD] |
| | F-04, F-05, F-06, F-07, F-10, F-13, F-15 | CONF | §4.6, §4.2.1, §4.4.1, §6.9; rev 6: F-04 M01-4.34 and §4.1.12, F-05 §4.1.12 (`customer_credit`), F-06 M01-4.40 [SHOULD] |
| | F-09 | CORR (metric in M05) | §4.6 |
| G Statements | G-01, G-02, G-18, G-19, G-22 | NA-E | §4.0, §6.1, §6.7, §6.9 |
| | G-03, G-06, G-07, G-08, G-10, G-12, G-17, G-20, G-21, G-23, G-24 | CONF | §6.2–§6.9, §3.5, §7.8; rev 6: G-06 §12.4 G2 functions |
| | G-09 | CONF + amendment | §6.5 |
| | G-04, G-05, G-11, G-13, G-14, G-15 | CORR | §6.3–§6.6, §6.9 |
| | G-16 | NA-U (metric in M05) | §6.6 |
| | G-25 | CONF (Later) | §1.4 |
| H Metrics (engine-provided series only) | H-02, H-04, H-34 | CONF | §4.1.4, §4.1.5, §6.9, §7.8; rev 5: H-04 §4.1.4d [SHOULD], H-34 §4.1.4e [SHOULD] |
| | H-13, H-14, H-35 | CONF | Rev 5, series only (metrics stay in M05): H-13 and H-14 §4.1.4b, §4.1.8a fallback; H-35 §4.1.4e [SHOULD] |
| | H-15 | CORR | Rev 5, series only (metric stays in M05): §4.1.8 entered mode, §4.1.8a [SHOULD] |
| | H-19 | CONF (Later) | §4.1.4, §4.1.4f (rev 5); rev 6: M01-4.33 [LATER] |
| | H-23, H-25 | CONFLICT (FD-11) | §6.8, §14 |
| | H-26 | NA-E | §6.8 |
| | H-28 | NA-U | §6.8 |
| I Cap table (interface only) | I-01, I-22, I-34, I-38 | CONF | §4.7.6, §6.9, §8.1 |
| | I-23 | CORR (FD-08) | §4.7.6 |
| | I-37, I-39 | CORR | §4.7.6, §7.6 |
| J Finance functions | J-26, J-27 | CONF | §5.3 [SHOULD], §12.2 |
| | J-08 | CORR | Rev 6, series only: §4.7.1 M01-4.43 supplies the debt-service series; the DSCR metric stays with M05 (M03 FD-R08) |
| K Healthcare (one form only) | K-17 | GAP | Rev 6: §4.1.7 M01-4.37 [SHOULD] cites its footfall × conversion × basket form; nothing else from K is used |
| | J-37 | CONF | §5.3 |
| | J-05 | CORR | §6.3, §18.2 |
| | J-12 | CORR | §5.3 |
| | J-01 | NA-U (ID-16, parked) | §6.9, §18.3 |
| L Scenarios | L-01, L-02, L-03, L-04, L-05, L-08, L-12 | NA-E | §3.2, §7.3, §8 |
| | L-15 | NA-U | §19 |
| | L-18 | CONF (IAS 8 by analogy) | §3.6 |
| M Display (handed to M11, §19) | M-01, M-02, M-04, M-06, M-07, M-08, M-09, M-11, M-12 | CONF | §3.3, §3.5, §7.6, §19 |
| | M-03, M-10, M-13, M-14 | NA-E | §19 |
| | M-05 | NA-U | §19 (parser, M06) |
| | M-15 | CORR (export in M11) | §19 |

**Catalogue IDs deliberately not specified here** (owned elsewhere): A-22 splash entry (M08); B-34, B-37 (M08); B-38 (M10); C-16, C-25 (Later); D-19, D-35 (Later); H-01, H-03, H-05 to H-18, H-20 to H-22, H-24, H-27, H-29 to H-33, H-35, H-36 (metric registry, M05); I-02 to I-21, I-24 to I-33, I-35, I-36, I-40, I-41 (M09); J-02 to J-04, J-06, J-07, J-09 to J-11, J-13 to J-25, J-28 to J-36, J-38 (M09, M05 or project templates after V1); all of K except K-17 (healthcare template after V1, D11); L-06, L-07, L-09 to L-11, L-13, L-14, L-16, L-17, L-19 to L-22 (M08, M10). B-29 left this list in revision 2. Revision 5 cites H-13, H-14, H-15 and H-35 only for the series M01 supplies to them; the metrics themselves stay with M05.

### 13.2 Every PoC defect → the requirement that fixes it

| PoC defect | Fixed by | Test (§12.7) |
|---|---|---|
| C-1 Balance-sheet plug | M01-6.1 to 6.4, §6.7, §6.8, ID-01, ID-03, ID-X02, ID-X04, ID-X08, M01-6.22 | T-C1 |
| C-2 Fabricated cash flow | M01-6.7 to 6.11a, ID-02, ID-13 | T-C2 |
| C-3 Fake COGS; EBITDA below profit | §4.2, §6.3, §6.4 | T-C3 |
| C-4 Agent double count | §4.1.9, ID-X11 | T-C4 |
| C-5 Supply ignores demand; double acquisition cost | §4.1.8, §4.4 capacity headcount, §4.1.1 capacity cap, §4.1.3 demand cap | T-C5 |
| C-6 No financing | §4.7, §6.8 | T-C6 |
| C-7 No tax | §4.8 | T-C7 |
| C-8 Currency not invariant | §7.7, §7.8, M01-7.41 | T-C8 |
| H-1 CAC as an input | §4.1.8 (CAC never an input) | T-H1 |
| H-2 LTV inputs | §4.1.4 outputs, A-12 guard (M05 owns the metric) | T-H2 |
| H-3 Payback without margin | §4.2 cost-of-sales definition (M05 owns the metric) | T-H3 |
| H-4 Maintenance always 0 | §4.3 development cost row | T-H4 |
| H-5 Cost in COGS but not total costs | M01-6.1, ID-X12 | T-H5 |
| H-6 Double funnel | M01-2.12, §4.1.4 plan mix, §4.1.4a, §4.1.8 lag weights | T-H6 |
| H-7 `||` defaults | §7.3, §7.4 | T-H7 |
| H-8 No deferred revenue | §4.1.4, §4.1.5, ID-14, ID-X05 | T-H8 |
| H-9 SaaS metrics wrong | §3.5 rate roll-ups, §4.1.4 MRR bridge and recurring flag (M05 owns metrics) | T-H9 |
| H-10 MRR bridge does not close | §4.1.4, ID-10 | T-H10 |
| H-11 Runway from deficit; `initialCash || 1e8` | §6.8 series (corrected), §7.4 | T-H11 |
| H-12 Cap-table errors | §4.7.6 interface, ID-11, ID-15 (M09 owns the maths) | T-H12 |
| H-13 Revenue-triggered hiring | §4.4 dated roster and capacity drivers | T-H13 |
| H-14 Development double count | §4.3 development cost row | T-H14 |
| M-1 Viral on whole base; no cap | §4.1.8 referral and saturation | T-M1 |
| M-2 B2B ramp on absolute month | §4.1.5 | T-M2 |
| M-3 KPIs on uncapped demand | §4.1.1 capacity, §4.1.3 demand cap, §4.2.1 sales cap | T-M3 |
| M-4 Payment fees on the wrong base | §4.2 payment fees, §4.1.4a channels | T-M4 |
| M-5 Three gross margins | §4.2, §3.5 | T-M5 |
| M-6 Flat infrastructure; no FX; no inflation | §4.2 per customer, §4.3 inflation, §7.8 | T-M6 |
| M-7 Negative runway | §6.8 (M05 owns runway) | T-M7 |
| M-8 Horizons differ by tab | M01-3.6, M01-8.2 | T-M8 |
| M-9 Dead sensitivity variable | §9.3 `depends_on` | T-M9 |
| M-10 Linear annual churn | §4.1.4 compound conversion | T-M10 |
| M-11 Division by zero; wrong warning | A-12 in §3.5 and §5.3 | T-M11 |
| M-12 Shares can differ from 100% | M01-2.12, §8.1 | T-M12 |
| M-13 Engine drifted from its tests | M01-7.49, §12.8 | T-M13 |
| M-14 Float money; no rounding policy | §7.6, M01-6.3 | T-M14 |
| L-1 Wrong unit in a message | §19 (M06, M11) | T-L1 |
| L-2 Ownership summed at issue | M09 | T-L2 |
| L-3 Mixed compact styles | §19 (M11) | T-L3 |
| L-4 Large round blocked | §4.7.6 (M09) | T-L4 |
| L-5 No fiscal year | §3.3 | T-L5 |
| L-6 Dead fallback code | Not carried over | — |

Audit engine requirements E1–E10 (audit §7.1): E1 double entry → §6.1; E2 calendar → §3; E3 decimal money → §7.6; E4 typed series → §2.5, §3.5; E5 functional vs presentation currency → §7.8; E6 invariants → §6.9; E7 no silent defaults → §7.3, §7.4; E8 change journal → §9.7; E9 deterministic engine and golden files → §7.9, §12.4; E10 circularity → §7.5.

### 13.3 Primitives added in revision 2 and their source status

| Primitive | Section | Tag | Catalogue / proposed ID | Source status |
|---|---|---|---|---|
| Category inventory by value (retail method) | §4.2.1 | [MUST] | NEW F-16 | Arithmetic NA-E; IAS 2.25 cost formula `[F-10 · CONF]`; retail method IAS 2.21–22 **UNVERIFIED (P3B-06)** |
| Markup and margin pricing | §4.1.1 | [MUST] | NEW B-49 | NA-E (arithmetic); unit cost `[C-03 · CONF]` |
| Shrinkage as % of sales | §4.2.1 | [MUST] | NEW F-17 | Expensing `[F-13 · CONF · IAS 2.34]`; %-of-sales basis **UNVERIFIED (P3B-07)** |
| BD retail VAT regime choice | §4.8.4 | [MUST] | NEW E-33 | Standard and turnover-tax regimes `[E-19–E-24]` SECONDARY-VERIFIED; trade VAT 7.5% secondary (RRH); supershop-specific rate **UNVERIFIED (P3B-08)** |
| Contract revenue by % complete or milestones | §4.1.5 | [MUST] | NEW B-50 (extends B-30) | `[B-15 · CONF · IFRS 15.39]`, `[B-16 · CONF · SME3 23.66(c)]`, `[B-17 · CORR]`; IFRS 15.B14–B19 and SME3 23.66(a)–(b) **UNVERIFIED (P3B-05)** |
| Demand cap on billable hours | §4.1.3 | [MUST] | extends B-04 | `[B-44 · NA-E]` |
| Contractors | §4.4.1 | [MUST] | NEW C-36 | `[C-23 · CONF]`, `[F-06 · CONF]`, `[C-28 · CONF]`; legal classification **UNVERIFIED (P3B-14)** |
| Sales pipeline | §4.1.8 | [SHOULD] | B-29 | `[B-29 · NA-U]` **UNVERIFIED (P3B-12)** |
| Committed-plus-overage usage | §4.1.11 | [SHOULD] | B-05 + B-46 | `[B-05 · CONF]`, `[B-46 · CORR]`; rollover and breakage **UNVERIFIED (P3B-13)** |
| Monthly → annual plan moves | §4.1.4 | [MUST] | extends B-20 | `[B-20 · CONF]`, `[B-14 · CONF]` |
| Reactivation billed | §4.1.4 | [MUST] | B-21 | `[B-21 · CONF]` |
| Setup fee released on churn | §4.1.4 | [MUST] | extends B-18 | `[B-18 · CONF · IFRS 15.B48–B49]`; release on termination per IFRS 15.B44–B46 **SECONDARY-VERIFIED** (revision 4); English text and SME s.23 equivalent still P3B-04 |
| Freemium → trial → paid funnel | §4.1.4a | [MUST] | B-13, B-20, B-25 | NA-E / CONF; trial conversion as New MRR **UNVERIFIED (P3B-11)** |
| App-store fee as % of gross; payout lag | §4.1.4a | [MUST] | NEW C-37 (extends C-14) | `[C-14 · NA-E]`; store rates, payout, refund and tax terms, and gross/net for stores **UNVERIFIED (P3B-10)** |
| Refunds per channel | §4.1.4a | [MUST] | B-08 | `[B-08 · CORR]`; store refund terms **UNVERIFIED (P3B-10)** |
| Banded income tax (generic) | §4.8.2 | [MUST] | NEW E-31 | NA-E (arithmetic); `[E-02 · CONF]`, `[E-08 · CORR]` |
| BD individual and firm slabs | §4.8.3 | [LATER] | NEW E-32 | **Not in Phase 3: UNVERIFIED (P3B-09)** |
| Refundable deposits | §4.5.1 | [SHOULD] | NEW D-41 | **UNVERIFIED (P3B-15)** |
| Corrected funding-gap formula | §6.8 | [MUST] | D-34 | `[D-34 · CONF]`; arithmetic proven by AC-25 |

### 13.4 Engine gaps from Module 2 (revision 5) → where they are specified

Each gap is from `M02-saas-template.md` §12.1. The tags are the founder's (revision 5 brief).

| Gap | What | Tag | Section and requirement | Acceptance | Source status |
|---|---|---|---|---|---|
| EG-01 | `entered` mode on `acquisition.channel` | [MUST] | §4.1.8 table row, M01-4.26; §4.1.4 `new_customers` row | AC-53 | NA-E |
| EG-02 | Paying customers vs all users on every customer-base slot | [MUST] | §4.1.4b, M01-4.18, M01-4.19; rows in §4.1.2, §4.1.8, §4.2, §4.3, §4.4 | AC-54 | `[B-09 · CONF]`, `[B-13 · NA-E]`, `[C-04 · NA-E]`, `[C-31 · NA-E]`; series for `[H-13]`, `[H-14]` |
| EG-03 | Expansion and contraction % on plan streams | [SHOULD] in revision 5; **[MUST] from revision 6** (§13.5) | §4.1.4d, M01-4.21; §6.10 guardrail | AC-57 | `[B-20 · CONF]`; bucket mechanics NA-E |
| EG-04 | Required-input checks only on enabled parts | [MUST] | §7.4, M01-7.15a–c; §9.4 stage 7; AC-03 scope | AC-55 | `[A-11 · CONF]`; enabled-only checking NA-E |
| EG-05 | Fixed list of five payment channels; share 0 = off | [MUST] | §4.1.4c, M01-4.20; §4.1.4 `channel_mix` row; §9.6 MAY 1 | AC-56 | `[C-14 · NA-E]`; store terms UNVERIFIED (P3B-10) |
| EG-06 | Channel attribution through price-0 plans | [SHOULD] | §4.1.8a, M01-4.28 | AC-58 | `[B-24 · CONF]`, `[H-15 · CORR]`; first-touch convention UNVERIFIED (P3B-28) |
| EG-07 | New bookings output (TCV and ACV) as a commission base | [SHOULD] | §4.1.4e, M01-4.22 | AC-59 | `[H-34 · CONF]`, `[H-35 · CONF]`, `[C-30 · CORR]`; annualising sub-12-month terms UNVERIFIED (P3B-29) |
| EG-08 | Fixed fee per billing event | [SHOULD] | §4.2.2, M01-4.29; §4.1.4a channel settings row | AC-60 | `[C-14 · NA-E]`; fixed-fee refund terms UNVERIFIED (P3B-22, M02) |
| EG-09 | Funnel stage outputs (visits, sign-ups) | [SHOULD] | §4.1.8, M01-4.27; §6.10 guardrail | AC-61 | `[B-24 · CONF]`, `[B-25 · NA-E]` |
| EG-10 | Capacity driver candidates (MRR, new MRR, new customers) | [SHOULD] | §4.4 table, M01-4.30 | AC-62 | `[C-31 · NA-E]` |
| EG-11 | Plan mix per acquisition channel | [LATER] | §4.1.4f, M01-4.23 | AC-63 | `[B-13 · NA-E]` |
| EG-12 | A plan price as a % of another plan's price | [LATER] | §4.1.4f, M01-4.24; §0.2 value specs | AC-64 | NA-E |
| EG-13 | Promotional discount by customer age | [LATER] | §4.1.4f, M01-4.25 | AC-65 | `[B-31 · NA-E]`, `[B-08 · CORR]`; MRR basis and discount allocation UNVERIFIED (P3B-30) |

### 13.5 Engine gaps from Module 2 revision 2 and Module 3 (revision 6) → where they are specified

M02 gaps keep their IDs. M03's module-scoped gaps EG-R01 to EG-R11 are renumbered into the global sequence as **EG-18 to EG-28**, in order (M03 "IDs used only in this module"); both IDs are shown. Tags are the modules' own, unchanged. "Proposed catalogue ID" is for catalogue v1 (O-21).

| Gap | M03 ID | What | Tag | Section and requirement | Acceptance | Source status | Proposed catalogue ID |
|---|---|---|---|---|---|---|---|
| EG-03 (retag) | — | Expansion and contraction % on plan streams | **[MUST]** (was SHOULD) | §4.1.4d, M01-4.21 (commitment-end timing); §6.10 guardrail now MUST | AC-57 (now MUST) | `[B-20 · CONF]`; bucket mechanics NA-E | — |
| EG-14 | — | Channel fee rate after 12 paid months | [SHOULD] | §4.1.4g, M01-4.31; §4.1.4a settings row | AC-66 | `[C-14 · NA-E]`; Apple's two rates quoted (M02 BM-20); lapse and reset rules UNVERIFIED (P3B-31) | NEW C-38 (extends C-37) |
| EG-15 | — | Commitment months separate from the billing period | **[MUST]** | §4.1.4 `commitment_months` row, roll-forward, M01-4.32; links in §4.1.4d, §4.1.4e, `setup_fee`, `price_change` | AC-67; AC-47, AC-48 reworded | `[B-10 · CONF]`, `[B-14 · CONF]`, `[B-23 · CONF]`, `[B-17 · CORR]`; separation NA-E | NEW B-51 |
| EG-16 | — | Seats by customer age | [LATER] | §4.1.4f, M01-4.33 | AC-68 | `[B-22 · CONF]`, `[B-31 · NA-E]` | NEW B-53 |
| EG-17 | — | Withheld channel fee expensed in the billing month | **[MUST]** (clarification) | §4.1.4a M01-4.34; §4.1.4 posting table | AC-69 | `[C-14 · NA-E]`, `[F-04 · CONF]` | — |
| EG-18 | EG-R01 | Tender mix (seven fixed channels) on unit-sales and direct lines | **[MUST]** | §4.1.12, M01-4.35; §4.1.1, §4.1.7, §4.2, §4.2.2, M01-4.4 | AC-70, AC-71 | `[C-14 · NA-E]`, `[F-01, F-03 · NA-E]`, `[F-02 · NA-U]`, `[F-04 · CONF]`; fee VAT UNVERIFIED (P3B-32) | NEW C-39 (extends C-14, F-03) |
| EG-19 | EG-R02 | Dimension-generic inventory, people, assets, deposits and per-item totals | **[MUST]** (clarification) | §2.7 M01-2.9a; §4.2.1 intro; §6.10 guardrail | AC-72 | `[A-08 · NA-E]`, `[A-16 · NA-E]` | — |
| EG-20 | EG-R03 | Dated uplift on sales amounts and units | **[MUST]** | §2.6 row and M01-2.13; §4.1.1, §4.1.7 | AC-73 | Arithmetic NA-E; Eid values UNVERIFIED (M03 P3B-R05) | NEW B-52 |
| EG-21 | EG-R04 | Value-mode cover on next month's cost of sales | [SHOULD] | §4.2.1 `cover_basis`, M01-4.36 | AC-74 | `[F-11 · NA-U · Brixx]` | extends F-11 |
| EG-22 | EG-R05 | Transactions × basket driver on direct lines | [SHOULD] | §4.1.7 M01-4.37 | AC-75 | `[B-07 · NA-E]`; K-17 `[GAP]` | extends B-07 |
| EG-23 | EG-R06 | Amount basis of direct lines | **[MUST]** (clarification) | §4.1.7 M01-4.38 | AC-76 | `[E-19, E-20 · CONF]` | — |
| EG-24 | EG-R07 | VAT turnover-tax regime from MUST primitives | **[MUST]** (clarification) | §4.8.4 M01-4.39 and regime table | AC-77 | `[E-22, E-24 · CORR]`; PwC (31 Jul 2026) SECONDARY-VERIFIED; monthly payment a labelled assumption | — |
| EG-25 | EG-R08 | Supplier terms by date | [SHOULD] | §4.2.1 M01-4.40 | AC-78 | `[F-06 · CONF]`, `[F-01 · NA-E]` | extends F-06 |
| EG-26 | EG-R09 | Period basis of the VAT registration guardrail | **[MUST]** (clarification) | §6.10 M01-6.24a and guardrail row; §4.8.4 detector row | AC-79 | `[E-24 · CORR]`; legal period basis UNVERIFIED (P3B-08) | — |
| EG-27 | EG-R10 | Pre-opening stock purchase | [SHOULD] | §4.2.1 M01-4.41 | AC-80 | NA-E (arithmetic) | extends F-11 |
| EG-28 | EG-R11 | Returns on direct lines | [LATER] | §4.1.7 M01-4.42 | AC-81 | `[B-08 · CORR]` | extends B-08 |
| — (F-10) | — | Debt-service series for M05's DSCR | **[MUST]** | §4.7.1 M01-4.43; §6.10 DSCR row | AC-82 | `[D-21 · CONF]`, `[D-26 · CONF]`; metric `[J-08 · CORR]` in M05 | — |

**G2 reconciliation (M03 §10.5, findings F-1 to F-11, plus F-12 found here).** Each finding's resolution is in the revision-6 log (§20) and in §12.4 G2.

---

## 14. Founder decisions for this module

Answer each with **"Yes"** (accept the recommendation) or **"Change to: …"**. A decision blocks only the build stage named (§0.3); everything else proceeds.

**Build cost** is engine work for the founder with Claude: **S** = up to 2 days, **M** = 3 to 7 days, **L** = more than 7 days. These are estimates, re-checked at the week-6 and week-12 re-baselines (R8).

**Kind.** *Engine default*: a reversible technical choice with an uncontroversial recommendation; you can accept it now and change it later at small cost. *Product scope*: a choice about what Finioo does for users, which only you can make.

### 14.1 Summary

| ID | The question in plain words | Recommendation | Kind | Cost | Blocks |
|---|---|---|---|---|---|
| FD-01 | Which way are fractions of a poisha or cent rounded? | Half away from zero, like Excel's ROUND | Engine default | S | Stage 0 |
| FD-02 | How is a yearly loan rate turned into monthly interest? | Rate ÷ 12; actual-day options per loan later | Engine default | S | Stage 3 |
| FD-03 | On which balance is overdraft interest charged? | Last month's balance in alpha; the month's average once built | Engine default | S, then M | Stage 3 (a); Stage 4 (b) |
| FD-04 | What shows when the plan runs out of cash and nothing covers it? | A "funding gap" line, no interest, never negative cash | Engine default | S | Stage 2 |
| FD-05 | How is an unbalanced starting balance sheet made to balance? | A labelled "balancing figure" in retained earnings, with warnings | Engine default | S | Stage 1 |
| FD-08 | How does an unconverted SAFE appear? | A liability at the amount received, labelled "simplified" | Engine default | S | Stage 2 |
| FD-11 | Which burn and runway are headlined? | Net burn = max(0, −(CFO + CFI)); runway = months to the cash-zero date | Product scope | S (M05) | No M01 stage |
| FD-14 | Can the model hold 40.6 customers? | Yes for customers and units; whole people from ratios | Engine default | S | Stage 0 |
| FD-15 | How is a BDT model shown in dollars? | Every number × one rate for the whole pack, labelled | Engine default | S | Stage 4 |
| FD-18 | Are BD festival bonuses on by default? | On for BDT models | Product scope | M | Stage 3 |
| FD-22 | How does Finioo handle a 9-month Bangladesh fiscal year? | Dated list of fiscal years with a BD preset and a one-click switch | Engine default | M | Stage 0 |
| FD-23 | How are self-referring calculations solved? | Exact algebra first; an iterative solver only as a fallback | Engine default | S | Stage 4 |
| FD-26 | May a person write a custom formula? | Yes, manual only, through a pattern picker; free text later | Product scope | M (picker), L (text) | Stage 4 |
| FD-27 | Which accounting layout does V1 use? | IFRS for SMEs only in V1; full IFRS in V1.x | Product scope | S | Stage 1 |
| FD-28 | How long can a plan be? | 1 to 15 years, default 5 | Engine default | S | Stage 0 |
| FD-29 | Months only, or weeks too? | Months only in V1 | Engine default | S | Stage 0 |
| FD-30 | How finely can a line be split into lists? | One list per line (user-made lists allowed, by hand); more later | Product scope | M | Stage 1 |
| FD-31 | Which BD statutory staff costs are calculated? | Festival bonus in V1; PF, gratuity and WPPF in V1.x | Product scope | M | Stage 3 |
| FD-32 | Income earned on a balance (a loan book, a fund)? | Specified and parked; built with the first finance template | Product scope | L (later) | None |
| **FD-33** | Exactly what may the AI change? | Values, on/off switches, instances of types already present, scenarios; never structure, wiring or formulas | Product scope | S | Stage 1; AI layer |
| **FD-34** | What happens to an unearned setup fee when a customer leaves? | Count the rest as revenue in the month they leave | Engine default | S | Stage 2 |
| **FD-35** | Does the Supershop template plan stock by category (money) or by item (units)? | By category in money; item units as an option | Product scope | M | Stage 3 |
| **FD-36** | How is a business that is not a company taxed? | Tax bands the user enters; BD slabs once sourced | Product scope | S | Stage 4 |
| **FD-37** | Does the founder's own API script get manual powers? | No: the same limits as the AI in V1 | Product scope | S | Stage 1; AI layer |

Thirteen engine defaults (FD-01, 02, 03, 04, 05, 08, 14, 15, 22, 23, 28, 29, 34) can be accepted at once. Eleven product-scope decisions (FD-11, 18, 26, 27, 30, 31, 32, 33, 35, 36, 37) need you. Stage 0 needs only FD-01, 14, 22, 28 and 29.

Decisions FD-06, FD-07, FD-09, FD-10, FD-16, FD-19 and FD-24 (hospital and project finance) wait for those templates (D11). FD-12, FD-13, FD-17, FD-20 and FD-21 are metric definitions for M05. FD-25 (SAFEs in Bangladesh) is M09.

### 14.2 Detail

**FD-01 Rounding of money amounts** · engine default · cost S · blocks Stage 0
- *Question:* When a calculation gives a fraction of a poisha or a cent, which way does Finioo round it?
- *What you'll see:* A fee of $10.005 shows as $10.01 and −$1.475 as −$1.48, exactly what Excel's `ROUND` gives, so the BBA reviewers' workbooks match Finioo to the poisha.
- *Options:* (a) "banker's rounding" (halves go to the even digit: 2.5 → 2, 3.5 → 4); (b) half away from zero (Excel `ROUND`: 2.5 → 3, −2.5 → −3).
- *Recommendation:* **(b)**, by Finioo's own tested routine. Why: every Excel cross-check is then exact; the bias is immaterial; decision R1 already recommends it.
- *Source:* `[A-27 · CONF · Excel ROUND; ISO 4217]`. JavaScript's `Math.round(−2.5)` gives −2 and `(1.005).toFixed(2)` gives "1.00", so neither may be used.

**FD-02 Loan interest day count** · engine default · cost S · blocks Stage 3
- *Question:* How does Finioo turn a loan's yearly rate into each month's interest?
- *What you'll see:* A ৳50 lakh loan at 12%: under (a) every month's interest is ৳50,000 (G2's July figure); under (b) July shows ৳50,958.90 and February ৳46,027.40.
- *Options:* (a) rate ÷ 12 every month; (b) actual days ÷ 365; (c) 30/360 (the same as (a) for whole months); (d) a choice per loan.
- *Recommendation:* **(a) as the default**, with actual/365 and actual/360 selectable per loan as a [SHOULD]. Why: it matches Excel's PMT and the instalment a bank quotes; Bangladesh Bank sets no rule, so the sanction letter decides. Confirm with two Bangladeshi banks in the V-4 calls.
- *Source:* `[D-27 · CONFLICT · Excel PMT vs YEARFRAC; BB MPC 8 May 2024]`.

**FD-03 Interest on overdrafts and credit lines** · engine default · cost S for (a), M for (b) · blocks Stage 3 for (a), Stage 4 for (b)
- *Question:* When the business dips into its overdraft during a month, on which balance does Finioo charge interest?
- *What you'll see:* An overdraft at 13% opens the month at ৳0 and closes at ৳10 lakh. Under (a) this month's interest is ৳0 and next month's is ৳10,833.33; under (b) this month's is ৳5,416.67 (on the ৳5 lakh average).
- *Options:* (a) last month's closing balance (no loop, simplest, a month late); (b) the month's average balance, solved exactly by algebra (§7.5).
- *Recommendation:* **(a) in the alpha builds, then (b) as the default once built** ([SHOULD]), both labelled "approximation of daily-balance charging". Why: banks charge on each day's balance, so (b) is closer; (a) is loop-free and enough until the week-12 re-baseline.
- *Source:* `[D-33 · NA-U]` (no authority; banks charge on the daily debit balance).

**FD-04 Running out of cash** · engine default · cost S · blocks Stage 2
- *Question:* When the plan runs out of cash and no loan or overdraft covers it, what does Finioo show?
- *What you'll see:* Cash stays at ৳0; a red line "Funding gap (unfunded need) ৳1.2 crore" appears under current liabilities and on its own line in the cash flow, with "first needed March 2028, peak ৳1.2 crore". Never negative cash; never an invented overdraft with made-up interest.
- *Options:* (a) an automatic overdraft with interest (Brixx); (b) a funding-gap line with no interest; (c) negative cash.
- *Recommendation:* **(b)**, with the formula corrected in revision 2 so the gap shrinks properly when cash comes back (§6.8). Why: it tells the founder exactly how much to raise and when; an invented overdraft hides that.
- *Source:* `[D-34 · CONF · IAS 7.8; IFRS IC agenda decision June 2018]`.

**FD-05 Balancing the starting balance sheet** · engine default · cost S · blocks Stage 1
- *Question:* When a founder enters a starting balance sheet that does not add up, how does Finioo make it balance?
- *What you'll see:* "Retained earnings (balancing figure): ৳−3,20,000" on the day-zero screen, flagged, with a warning if it is positive for a pre-revenue business or larger than total assets.
- *Options:* (a) derive it as a labelled balancing figure (LivePlan); (b) refuse until the founder balances it (Brixx, Upmetrics).
- *Recommendation:* **(a)**. Why: founders rarely know their retained earnings; equity is by definition what is left after liabilities.
- *Source:* `[G-17 · CONF · IAS 32.11]`.

**FD-08 A SAFE before it converts** · engine default · cost S · blocks Stage 2
- *Question:* How does a SAFE appear on the balance sheet until it turns into shares?
- *What you'll see:* "SAFE (financial liability) $500,000" from the day the money arrives, labelled "simplified: not IFRS 9 fair value; requires CA review"; on conversion it moves into share capital and premium without touching cash.
- *Options:* (a) a liability at the amount received; (b) a liability remeasured to fair value every month (needs a valuation input); (c) equity (ruled out: IAS 32.11(b)(i) makes it a liability).
- *Recommendation:* **(a) in V1**; (b) later once a valuation input exists.
- *Source:* `[I-23 · CORR · IAS 32.11(b)(i), 32.25; IFRS 9 4.3.3]`.

**FD-11 Burn and runway** · product scope · cost S (in M05) · blocks no M01 stage
- *Question:* Which "burn" and which "runway" does Finioo headline?
- *What you'll see:* "Net burn $38K a month · Runway: cash runs out in August 2028 (19 months)", with "cash ÷ 3-month average burn: 17 months" beside it, and a separate debt-service line.
- *Options:* burn as −Δcash (includes money raised), −CFO (ignores equipment), or −(CFO + CFI); runway as the forward cash-zero month or as cash ÷ burn.
- *Recommendation:* **net burn = max(0, −(CFO + CFI)); headline runway = months to the forward cash-zero date** from the corrected funding-gap series; cash ÷ trailing-3-month net burn beside it. The engine already exposes every series (§6.8).
- *Source:* `[H-23 · CONFLICT]`, `[H-25 · CONFLICT]` (a16z "16 Startup Metrics"; Carta, secondary; Paul Graham).

**FD-14 Whole or fractional customers** · engine default · cost S · blocks Stage 0
- *Question:* Can the model hold 40.6 customers, or only whole numbers?
- *What you'll see:* Tables show "41 customers", but the maths keeps 40.6, so a small plan grows smoothly instead of in lumps; people calculated from a ratio are always whole ("2 support staff", never 1.3).
- *Options:* fractional everywhere; whole everywhere; mixed.
- *Recommendation:* **mixed**: fractional customers and units, shown rounded; whole people from ratios, with a fractional-FTE option.
- *Source:* `[B-09 · CONF]`, `[C-31 · NA-E]`.

**FD-15 Showing a model in another currency** · engine default · cost S (render, M11) · blocks Stage 4
- *Question:* When a founder views a taka model in dollars, how is it converted?
- *What you'll see:* Every number × one rate, with a note such as "translated at ৳123.65 = $1, the closing rate on 30 Jun 2027; supplementary information". Switching back changes nothing.
- *Options:* (a1) a different rate for each month; (a2) one rate for the whole pack; (b) full IAS 21 translation with a translation reserve.
- *Recommendation:* **(a2)** ([SHOULD]). Why: one rate keeps every statement balancing; a rate per month breaks the cash tie-out across months.
- *Source:* `[G-23 · CONF · IAS 21.55, 57; SME 30.18–30.19]`.

**FD-18 Bangladesh festival bonus** · product scope · cost M · blocks Stage 3
- *Question:* Should Bangladesh models include the two festival bonuses by default?
- *What you'll see:* A "Festival bonus" staff-cost line that builds up month by month and is paid in the festival months you choose. A cashier on ৳18,000 gross with basic at 60% (৳10,800) gets ৳10,800 per festival after a year's service.
- *Options:* on or off by default; the bonus as a share of basic (k, at most 1).
- *Recommendation:* **on for BDT models**, k = 1.0, eligibility after 12 months' continuous service, accrued over the 12 months before each payment and trued up at payment; basic share entered by the founder.
- *Source:* `[C-26 · CORR · Labour Rules 2015 r.111(5); IAS 19.19–20]`.

**FD-22 The fiscal calendar** · engine default · cost M · blocks Stage 0
- *Question:* How does Finioo cope if Bangladesh moves its fiscal year to April–March, with a 9-month year in between?
- *What you'll see:* A banner "Bangladesh may move to April–March from FY2028-29 (cabinet decision 17 Aug 2026, not yet law)" and a one-click switch; afterwards a column reads "FY2027-28 (9 months)".
- *Options:* (a) a fixed fiscal start month; (b) a dated list of fiscal years that allows a short year; (c) (b) plus a Bangladesh preset that Finioo maintains.
- *Recommendation:* **(c)**. Until the change is law, the preset stays July–June.
- *Source:* `[A-02 · CONFLICT · ITA 2023 s.2(15) vs the cabinet decision of 17 Aug 2026]`.

**FD-23 Calculations that depend on themselves** · engine default · cost S (with FD-03 b) · blocks Stage 4
- *Question:* When a number depends on itself (overdraft interest depends on the overdraft, which depends on the interest), how is it solved?
- *What you'll see:* Nothing unusual: exact numbers that an Excel reviewer reproduces without switching on Excel's "iterative calculation". If the fallback ever runs, the explanation says "solved by iteration (4 rounds)".
- *Options:* (a) iterate as the normal method; (b) exact formulas only (the FAST Standard); (c) exact formulas first, iteration only as a flagged fallback.
- *Recommendation:* **(c)**. The alpha scope has no such loops at all; this matters only once the average-balance overdraft ships.
- *Source:* `[A-30 · CONFLICT · FAST 1.01-11 vs Excel]`.

**FD-26 Custom formulas** · product scope · cost M (pattern picker), L (free text) · blocks Stage 4
- *Question:* May a person (never the AI) write their own formula for a line the component library does not cover?
- *What you'll see:* In a Blank model, "Add custom line → Based on a formula → [Footfall] × [Spend per visit]", built by picking items from lists. There is no free-text formula box in V1.
- *Options:* (A) no custom formulas; (B) in Blank models only; (C) in Blank models and as custom lines inside any template, manual only, from the safe library, pattern picker first; (D) anyone including the AI (ruled out by D9).
- *Recommendation:* **(C), with the pattern picker as a [SHOULD] and free-text editing [LATER]**. Why: Blank needs relationships the library lacks; formulas never reach posting rules, are unit-checked, cannot loop and map to Excel.
- *Source:* PU A-2; D9; R18; Causal §8 Copy 1 and Avoid 1; LivePlan §8 Avoid 4; Brixx §3.

**FD-27 Accounting layout** · product scope · cost S for (a), M for (c) · blocks Stage 1
- *Question:* Which accounting standard's statement layout does V1 use?
- *What you'll see:* Every pack says "prepared on IFRS for SMEs principles". The profit and loss runs Revenue → Gross profit → Operating profit → Finance costs → Profit before tax → Tax → Profit, and the cash flow starts from profit. There is no "full IFRS" switch in V1.
- *Options:* (a) IFRS for SMEs only in V1, the full-IFRS (IFRS 18) layout in V1.x; (b) IFRS 18 only; (c) a per-model setting, default SMEs; (d) a per-model setting, default IFRS 18.
- *Recommendation:* **(a)**, changed from revision 1's (c) (review M-13). Why: no V1 user (a seed SaaS company, one supershop, a small agency) is likely to be a public-interest entity; IFRS 18's paragraph numbers and Bangladesh's adoption of it are unverified (O-04, O-07); (a) saves a second mapping and its policy branches. The ledger does not change, so adding IFRS 18 later costs only the mapping.
- *Source:* `[G-04, G-11, G-13 · CORR]`; IFRS for SMEs Sections 5, 7, 20, 25; FRA 2015.

**FD-28 Plan length** · engine default · cost S · blocks Stage 0
- *Question:* How long can a plan be?
- *What you'll see:* "Plan length: 5 years (60 months)" by default, adjustable from 1 to 15 years; months shown for the first 3 years, then years.
- *Options:* a maximum of 60, 120, 180 or 240 months.
- *Recommendation:* **12 to 180 months, default 60** for every V1 template. No code may assume 180, so a later template can raise it.
- *Source:* `[A-01 · CONF]`.

**FD-29 Months, weeks or days** · engine default · cost S · blocks Stage 0
- *Question:* Does V1 need weekly or daily columns, or only months?
- *What you'll see:* Monthly columns only. A hire on the 15th is costed for the right share of the month; there is no 13-week cash view.
- *Options:* (a) monthly only; (b) monthly plus a weekly 13-week cash view; (c) a weekly or daily base like Causal.
- *Recommendation:* **(a) for V1**; (b) later as a separate timeline.
- *Source:* `[A-01 · CONF]`, `[A-39 · NA-E]`.

**FD-30 Splitting lines into lists** · product scope · cost M for (a+), L for (b) · blocks Stage 1
- *Question:* How finely can a user split a line into lists such as branch, region or plan?
- *What you'll see:* A supershop can split sales "by branch" or "by category", and can make its own "branch" list by hand. It cannot split the same line by branch *and* category at once in V1.
- *Options:* (a) only the lists templates provide; (a+) one list per line, from the template or made by the user by hand; (b) up to three lists per line, with linked lists.
- *Recommendation:* **(a+)**, changed from revision 1's (b) (review M-13). Why: every V1 template needs one list per line; three-way slicing and linking roughly double the aggregation and test work. Under FD-33, only a person can create a list.
- *Source:* `[A-08 · NA-E]`; PU A-9 (generic dimensions V1.x).

**FD-31 Bangladesh statutory staff costs** · product scope · cost M for (a), L for (b) · blocks Stage 3
- *Question:* Which Bangladesh statutory staff costs does V1 calculate?
- *What you'll see:* The festival bonus is calculated. A company with ৳1 crore or more of paid-up capital sees "WPPF applies to this company but is not modelled in V1". PF and gratuity carry a "not modelled" note.
- *Options:* (a) festival bonus in V1; PF, gratuity and WPPF in V1.x; (b) all four in V1, the last three off by default.
- *Recommendation:* **(a)**, changed from revision 1's (b) (review M-13). Why: the catalogue marks C-27 "Later"; the 2026 PF amendment and the WPPF profit base are unverified (O-08, O-09); no V1 golden model needs them.
- *Source:* `[C-26 · CORR]`, `[C-27 · CORR · BLA ss.2(10), 231(f), 232, 234, 264]`.

**FD-32 Income earned on a balance** · product scope · cost L (later) · blocks nothing
- *Question:* Should V1 model income earned on a balance, such as a lender's loan book or a fund's assets?
- *What you'll see:* Nothing in V1. A later finance template adds it.
- *Options:* (a) build it in V1 for Blank models; (b) specify it now (parked in §18.1) and build it with the first finance template.
- *Recommendation:* **(b)**. No V1 template needs it, and its accounting is not yet sourced (O-06).
- *Source:* none in the catalogue yet (proposed B-47, B-48).

**FD-33 What the AI may change** (new) · product scope · cost S · blocks Stage 1 (the capability table) and the AI layer
- *Question:* Exactly what may the AI (and MCP clients) change in a model?
- *What you'll see:* "Raise Pro to $119 from July", "add an engineer in March", "turn off the Google Ads channel" and "make a downside scenario" all happen at once, with an undo card. "Split sales by branch" or "add a custom cost line for generator fuel" get: "I can't create new lines or lists. Click Add line → Custom cost, and I'll fill in the numbers." "Base marketing on gross profit instead of revenue" gets the same kind of answer, because choosing what a number is based on is structure.
- *Options:*
  - (a) **Strict reading of D9 (your words: "just changes input values and enables/disables parameters, nothing more").** The AI may set values, switch components and presets on or off, add or remove instances of component types already in the model or its template (a hire, a revenue stream, a loan), and manage scenarios. It may not create dimensions or dimension items, create custom lines of any kind, choose or change what a value is based on (`percent_of`, `ref`, links), or write formulas.
  - (b) **The review's broader reading (M-6).** As (a), plus the AI may create dimensions and their items and custom input, memo and posting lines (still never formulas or wiring).
- *Recommendation:* **(a)**.
  - *Risk of (b):* the AI would author the model's structure: what is counted, split and posted. A wrongly built structure (a cost line counted twice, revenue split across the wrong list) passes every identity check, because identities prove the books are internally consistent, not that the structure matches the business. That makes AI accuracy much harder to guarantee, and it blurs D9.
  - *Risk of (a):* the chat-first path (D10) is weaker than the manual path in a Blank model, because the AI cannot build structure. Mitigations: templates ship optional switched-off presets (spare plans, common cost lines) that the AI can switch on, and the AI always names the exact control.
- *Source:* D9, D3, D10; review M-6 and M-7; §9.6. It supersedes PU F-4 ("AI adds custom structure inside a template") and the review's proposed D9 clarification (§17).

**FD-34 A setup fee when a customer leaves early** (new) · engine default · cost S · blocks Stage 2
- *Question:* When a customer who paid a setup fee leaves early, what happens to the part of the fee not yet counted as revenue?
- *What you'll see:* A $1,200 onboarding fee shows as $100 of revenue a month. If the customer leaves after 3 months: under (a) the remaining $900 shows as revenue in the month they leave; under (b) $100 a month keeps showing for 9 more months after they have gone. In G1, February 2027 setup-fee revenue is $1,752.00 under (a) and $1,640.00 under (b).
- *Options:* (a) release the unrecognised fee in the churn month; (b) keep the original straight line for the whole group of customers (labelled an approximation).
- *Recommendation:* **(a)**. Why: it is exact and simple, and IFRS 15.B49 recognises the fee "when those future goods or services are provided"; once the customer leaves, none remain.
- *Source:* `[B-18 · CONF · IFRS 15.B48–B49, IE Ex. 53]`; release on termination per IFRS 15.B44–B46 (breakage), secondary-verified in revision 4; the English text and the IFRS for SMEs Section 23 equivalent are still P3B-04. (Decision unchanged; D12 accepted it.)

**FD-35 How the Supershop template plans stock** (new) · product scope · cost M · blocks Stage 3
- *Question:* Should the Supershop template plan stock by product category in money, or item by item in units?
- *What you'll see:* (a) "Grocery: sales ৳20 lakh a month, margin 15%, 30 days of stock" — one row per category; (b) "Rice 5 kg: 20,000 units at ৳115" — one row per item with cost layers.
- *Options:* (a) category value mode by default, with units mode available for key items; (b) units mode by default.
- *Recommendation:* **(a)**. Why: a supershop carries thousands of items and plans by category; units mode stays for a small shop or a few key items. The retail VAT regime must still be sourced (P3B-08) before the Bangladesh Supershop template can drop its "estimate" badge.
- *Source:* `[F-10 · CONF · IAS 2.25]`; the retail method paragraph (IAS 2.21–22) is unverified (P3B-06); review M-8.

**FD-36 Tax for a business that is not a company** (new) · product scope · cost S (bands), M (BD slabs later) · blocks Stage 4
- *Question:* How does Finioo tax a solo shopkeeper or a partnership, which do not pay company tax?
- *What you'll see:* The generic tax pack has a "tax bands" table the user fills in (for example 0–10,000 at 0%, 10,000–40,000 at 10%, above that 20%). A Bangladesh model that uses owner capital with the company pack shows: "This pack taxes companies; use tax bands for a proprietorship".
- *Options:* (a) user-entered bands in V1; Bangladesh individual and firm slabs shipped later, once sourced; (b) also ship Bangladesh slabs in V1 from unverified figures; (c) label "not modelled" only.
- *Recommendation:* **(a)**. Why: bands cover any country's progressive tax at small cost, and the Bangladesh slabs are not in the Phase 3 sources (P3B-09), so shipping them now would break the reference-first rule.
- *Source:* `[E-02 · CONF]`, `[E-08 · CORR]`; BD slabs UNVERIFIED (P3B-09); review M-11.

**FD-37 The founder's own API scripts** (new) · product scope · cost S · blocks Stage 1 and the AI layer
- *Question:* When a script calls Finioo's API with a token, does it get a person's powers or the AI's?
- *What you'll see:* A script can set values, add a hire and run scenarios, but "create dimension" returns "not allowed for API tokens; use the app".
- *Options:* (a) API tokens have the AI's limits in V1; (b) API tokens have manual powers.
- *Recommendation:* **(a)**. Why: the engine cannot tell a founder's script from an AI agent using the same token. It narrows D3 and R15 ("same powers on every surface") for scripts, so it is logged in §17.
- *Source:* D3, R15; review m-13.

---

## 15. Open items and UNVERIFIED dependencies

None of these blocks a build stage; each blocks calling the affected number "verified", or switching a default on.

| # | Item | Affects | Status / action | By |
|---|---|---|---|---|
| O-01 | Module numbering after D11: M02 SaaS, **M03 Supershop/retail, M04 Services/agency**; hospital becomes a later module | §1.3 | Founder to confirm (§17) | Next module |
| O-02 | Posting summary actuals and the actuals true-up line (§3.6) | M01-3.31, 3.32 | Specify fully in M10 | M10 |
| O-03 | **Finance Act 2026 gazette** read by eye (Bangla PDF in a legacy font): company rates and the bank-transfer attestation wording; listed-company rates; the ৳50 lakh turnover-tax threshold under FA 2026; advance-tax threshold ৳10 lakh; vehicle cap ৳60 lakh; any ITES extension; VAT turnover-tax notification amounts and the lower bound; individual and firm slabs (P3B-09) | §4.8.3, §4.8.4 | SECONDARY-VERIFIED today. First job for the BBA reviewers | Before the BD pack leaves "estimate" |
| O-04 | **IFRS 18 paragraph re-checks** (categories and subtotals, para 118 EBITDA exemption via BDO, the cash-flow start line, para 83 nature note, the IAS 1 classification paragraphs carried into IFRS 18 for D-30); IFRS for SMEs 3rd edition: final Section 25 wording, Sections 3–6 text. Sections 11 and 23 are now P3B-01 to P3B-05 | §6.3–§6.6 | Read on ifrs.org (login) | Before the IFRS 18 layout is scheduled (FD-27 a) |
| O-05 | Bangladesh fiscal-year change: enactment (Constitution and General Clauses Act amendments) and whether the income-tax income year moves too | §3.3 | Watch; update the preset | Finance Act 2027 |
| O-06 | Catalogue entries for balance-driven income (proposed B-47) and fees on assets under management (B-48) | §18.1 | Phase 3-style sourcing | When FD-32 is scheduled |
| O-07 | FRC adoption of IFRS 18 and of the IFRS for SMEs 3rd edition in Bangladesh; current PIE thresholds (FRA 2015) | §6.3 | UNVERIFIED (XBRL International reports a consultation) | Before the IFRS 18 layout is scheduled |
| O-08 | Labour (Amendment) Act 2026 gazette: provident fund compulsory at 100+ workers or the Progoti scheme; maternity 120 days; festival bonus unchanged | §4.4 | UNVERIFIED | Before PF ships (V1.x) |
| O-09 | WPPF profit base: before or after the WPPF charge (Companies Act 1994 s.119); ICAB or FRC guidance | §4.4 | UNVERIFIED; default "before" | Before WPPF ships (V1.x) |
| O-10 | Interest day count and overdraft balance basis in Bangladeshi sanction letters | FD-02, FD-03 | V-4 bank calls | Week 8 |
| O-11 | **VAT settlement (rewritten in revision 4).** (a) Read the gazetted VAT & SD (Amendment) Ordinance 2026 (14 Oct 2026): the new s.64 wording, the first tax period it applies to, and whether net VAT is paid with each monthly return. (b) How the July–September 2026 periods were actually settled under FA 2026 (⅓ instalments under the bill's s.64(3) or one payment with the quarterly return, as PwC describes) and NBR's 25 Oct 2026 extension. Until then: monthly settlement for every period, SECONDARY-VERIFIED from news reports, with the July–September 2026 label | §4.8.4 | Read the gazette (bdlaws / dpp.gov.bd / nbr.gov.bd); CA confirmation | Before the BD pack leaves "estimate" |
| O-12 | VAT bad-debt relief (none modelled) | §4.6 | Research | V1.x |
| O-13 | IAS 7.8 netting of an on-demand overdraft into cash and cash equivalents (not applied; labelled) | §4.7.2 | Design later | V1.x |
| O-14 | S-curve steepness convention (B-40); CIMA stepped-cost definition (C-10); Bass (1969) for saturation (B-27) | §2.6, §4.3, §4.1.8 | Read the primary texts | Before claims of "standard" |
| O-15 | Allocation remainder: last part (spec) vs largest remainder | §6.1 | Engine choice; revisit if a golden model disagrees | S2 |
| O-16 | Days-to-weights on a 30-day month (F-02) vs exact days; the oracle is a vendor example | §4.6 | Labelled approximation | — |
| O-17 | Bangla number words not in CLDR (লক্ষ, দেড়, আড়াই, হাজার কোটি); pin the CLDR version (47) | §19 | Bangla Academy dictionary | Before the parser ships (M06) |
| O-18 | BD tax depreciation: balancing charge when sale proceeds exceed WDV; conflicting secondaries on accelerated depreciation (not used) | §4.8.3 [SHOULD] | UNVERIFIED | CA review |
| O-19 | Turnover tax presented inside income tax (IFRIC 2006: "taxable profit" is a net concept) | §4.8.3 | CA-review item | CA review |
| O-20 | Performance targets of §10.1 | §10 | Benchmark at Stage 1 exit | Stage 1 |
| O-21 | **Catalogue v1**: fold the 57 corrections, the founder's answers and the revision 2 primitives (proposed IDs B-49, B-50, C-36, C-37, D-41, E-31, E-32, E-33, F-16, F-17) into `FORMULA-CATALOGUE.md`. Until then this spec cites the corrected forms from the source files directly. Revision 6 adds proposed IDs B-51 (commitment term), B-52 (dated uplift), B-53 (seats by age, LATER), C-38 (channel fee by paid tenure), C-39 (tender channels on goods streams) | All | Next research step | Before M02 |
| O-22 | Bangladesh Bank "WAR" (presumably weighted average rate) definition before labelling it in the UI | §7.8 | Confirm | Before FX defaults ship |
| O-23 | Festival dates follow the Islamic calendar; V1 takes payment months as inputs and computes no dates | §4.4 | Design choice | — |
| O-24 | Transcribe IFRS 15 Ex. 45–48A and the YC SAFE examples into test vectors | §12.2, §12.5 | Research | S2 |
| O-25 | **Retail and supershop VAT regime** for Bangladesh (review M-8d). Revision 6: partly answered by a press report (supermarkets on the standard 15% with input credit, no extra 7.5% trade VAT; M03 RB-20); the NBR instruction and its status after FA 2026 are still unread | §4.8.4, G2 fixtures | Sourcing pass P3B-08 (with M03 P3B-R01) | Before the BD Supershop template (M03) leaves "estimate" |
| O-26 | **Proprietorship and firm slabs** for Bangladesh (review M-11) | §4.8.3, FD-36 | Sourcing pass P3B-09 | Before BD slabs ship |
| O-27 | **App-store terms** and gross/net for store sales (review M-10d) | §4.1.4a | Sourcing pass P3B-10 | Before the SaaS template ships store defaults (M02) |
| O-28 | Confirm the chosen maths library implements `pow`, `exp`, `log` without `Math.*` transcendental calls (moot if the founder accepts server-only compute, `reviews/M01-TRIAGE.md` PD-1) | M01-7.45 | Code review of the pinned version | Stage 0 |
| O-29 | **SAFE classification** as current or non-current under IFRS for SMEs (expected conversion within 12 months, or another basis) (revision 4) | §6.5, account 2800 | CA-review item | CA review |
| O-30 | **VAT turnover tax:** the gazette notification of sector and area amounts that replaces the interim 4% (revision 4) | §4.8.4 | Watch NBR notifications | Before the regime leaves SECONDARY-VERIFIED |
| O-31 | **Paid tenure for store fees** (revision 6, EG-14): how Apple counts paid service across lapses, reactivations and plan changes inside a subscription group; whether Google Play has a tenure rule. V1 restarts the clock on reactivation (conservative) | §4.1.4g [SHOULD] | Sourcing pass P3B-31 | Before EG-14 ships |
| O-32 | **Mid-commitment changes** (revision 6, EG-15, EG-16): seat true-ups and upgrades inside a 12-month commitment billed monthly (proration, credits, contract modification) | §4.1.4, §4.1.4f | Specify with the [LATER] contract-modification work | V1.x |
| O-33 | **DSCR ownership** (revision 6, M03 finding F-10): M05 defines the DSCR metric from M01-4.43's series; M03 FD-R08 proposes Bangladesh Bank's form for retail; FD-07 (project-finance forms) stays with M09 and the hospital template | §4.7.1, §6.10 | M05 to adopt; FD-07 unchanged | Before M03's RT-DSCR ships |
| O-34 | **VAT on payment-service fees** (revision 6, EG-18): whether card, QR and wallet fees carry VAT and whether a VAT-registered shop may credit it | §4.1.12 `fee_vat` | Sourcing pass P3B-32 | Before any fee-VAT proposal ships |

**UNVERIFIED items used in this module, and how each is contained**

| Item | Where | Containment |
|---|---|---|
| BD rates and thresholds from FA 2026 (secondary only) | §4.8.3, §4.8.4 | SECONDARY-VERIFIED badge; "estimate, not CA-reviewed" on every BD output |
| Hospital VAT exemption, tax holiday | Not used in V1 | Template work after V1 |
| B-27, B-29, B-32, B-33, B-36, B-39, C-10, C-17, C-21, D-07, D-13, D-14, D-24, D-25, F-02, F-08, F-11, F-12, A-18, A-28 (no outside authority) | §2.6, §4 | Engine conventions proven by tests; labelled in "how we calculate"; never advertised as a standard |
| Revision 2 primitives with missing paragraphs: retail method, shrinkage basis, % complete paragraphs, setup-fee release on termination, trial conversion as New MRR, app-store terms, usage breakage, deposits, contractor classification | §4.1–§4.5 | Listed in §16; formulas are arithmetic or follow a confirmed principle; labels say "convention" where no paragraph was quoted |
| IFRS for SMEs Sections 11 and 23 (bad debts, loan fees, commissions) | §4.4, §4.6, §4.7.1 | Framework-conditional labels; P3B-01 to P3B-03 |
| BD retail VAT rates; BD individual and firm slabs | §4.8.3, §4.8.4 | No value ships; the user enters it with an UNVERIFIED badge (P3B-08, P3B-09) |
| FX drift option | §7.8 | Labelled an assumption |
| WPPF base; PF and maternity changes in 2026 | §4.4 | [LATER]; "not modelled" label; WPPF detector |
| Gratuity daily rate (÷30) | §4.4 [LATER] | Labelled convention |
| Balance-yield component | §18.1 | Not built in V1 (FD-32) |
| Bangla fraction words | §19 | Parser vectors; dictionary check pending (M06) |
| First-touch attribution of trial and free conversions to channels (revision 5) | §4.1.8a [SHOULD] | Labelled convention; paid CAC and CPA for B2C carry the label (P3B-28) |
| Annualised bookings for terms shorter than 12 months (revision 5) | §4.1.4e [SHOULD] | TCV shown beside ACV; "annualised" label (P3B-29) |
| Fixed card fee not reversed on refund (revision 5) | §4.2.2 [SHOULD] | "Fixed fee not refunded" label; no fee value ships (P3B-22 in M02) |
| MRR basis and discount allocation for promotional discounts (revision 5) | §4.1.4f [LATER] | Not built in V1 (P3B-30) |
| Paid-tenure clock for store fees: reset on reactivation; lapse and group rules (revision 6) | §4.1.4g [SHOULD] | Labelled convention; no store rate ships (P3B-31) |
| VAT on payment fees, and its creditability (revision 6) | §4.1.12 | The `fee_vat` setting exists; no value ships; G2 fixes "none" as a fixture (P3B-32) |
| VAT registration "annual turnover" period basis (revision 6) | M01-6.24a | Both bases checked; labelled "legal period basis UNVERIFIED" (P3B-08) |
| VAT turnover tax paid monthly instead of per four-month period (revision 6) | M01-4.39 | Labelled assumption; earlier than the law requires, so conservative for cash |
| Supershop regime (1) as reported practice (revision 6) | §4.8.4, G2 | Secondary press report only (M03 RB-20); the regime choice has no default in M03 (FD-R05) |
| Dated festival uplift values (revision 6) | M01-2.13 | No value ships; founder facts only (M03 P3B-R05) |
| G2 line functions (revision 6) | §12.4 G2 | Fixtures for the BBA comparison; presentation only, no profit effect |

---

## 16. Phase-3b sources still needed

New in revision 2. Each item is a rule this spec uses that has **no quoted authoritative source** in the Phase 3 files. Until its source is read, the rule is marked UNVERIFIED where it is used, ships with a "convention" or "estimate" label, and is never advertised as standard. Web search was exhausted for this revision, so none of these was looked up. Order of authority follows `SOURCES-BRIEF.md`.

| # | What is missing | Used in | Read first (authority) | Blocks |
|---|---|---|---|---|
| P3B-01 | IFRS for SMEs (3rd ed.) Section 11: the impairment model for trade receivables. **Model answered in revision 4:** incurred loss is kept (IFRS Foundation, *September 2024 IFRS for SMEs Accounting Standard update*: the IASB withdrew the proposed expected-loss model). Still missing: the Section 11 paragraph text (11.21–11.26) for the incurred-loss timing option | M01-4.7 bad debts | IFRS for SMEs 3rd ed. s.11 on ifrs.org (login), or the IFRS Foundation's Educational Module 11 | The paragraph citations of the [SHOULD] incurred-loss timing |
| P3B-02 | IFRS for SMEs Section 11: the effective-interest method for basic debt and transaction costs (loan fees) | §4.7.1 fees | As P3B-01 | The EIR [SHOULD] being described as the SME rule |
| P3B-03 | IFRS for SMEs (3rd ed.) Section 23: incremental costs of obtaining a contract (sales commissions) | §4.4 commission note | IFRS for SMEs 3rd ed. s.23; 2026 Educational Module 23 | The commission note under SMEs |
| P3B-04 | The IFRS 15 paragraph (or an IFRS staff or Big-4 interpretation) for a **non-refundable upfront fee when the customer terminates**; the SME s.23 equivalent of IFRS 15.B48–B49. **Partly answered in revision 4:** IFRS 15.B44–B46 (breakage: the remaining contract liability becomes revenue when the likelihood of the customer exercising its remaining rights is remote), seen in secondary form (official German text on NWB; Deloitte ASC 606 roadmap §11.10). Still missing: the English B44–B46 text and the SME s.23 equivalent | §4.1.4 setup-fee rule, FD-34 | IFRS 15 text on ifrs.org or the EU Official Journal (Regulation (EU) 2016/1905); SME3 s.23 | Calling FD-34's rule PRIMARY-VERIFIED |
| P3B-05 | IFRS 15.35(b)–(c), 39–45 and B14–B19 (output and input methods, milestones, cost-to-cost) and SME3 23.66(a)–(b); onerous-contract losses (IAS 37.66–69) | §4.1.5 | IFRS 15 and IAS 37 on ifrs.org; SME3 s.23 | The % complete and milestone rows' paragraph citations; `cost_to_cost` [LATER] |
| P3B-06 | IAS 2.21–22 (the retail method and when it approximates cost) and the IFRS for SMEs Section 13 equivalent (the review names SME 13.16, retail method, and 13.18, one cost formula for similar goods; quote both); consignment arrangements (IFRS 15.B77–B78) | §4.2.1 value mode, consignment | IAS 2 and IFRS 15 on ifrs.org; SME s.13 | Calling value mode "the retail method under IAS 2" |
| P3B-07 | A definition of retail **shrinkage measured as a % of sales** from an industry body | §4.2.1 shrinkage basis | National Retail Federation, *National Retail Security Survey*; British Retail Consortium crime survey (both industry bodies, authority level 4) | The %-of-sales label |
| P3B-08 | **Bangladesh retail VAT**: whether a supershop pays the standard 15%, trade VAT (and its FA 2026 rate) or a supershop-specific rate; input-credit rules for each; VAT on shop rent and on card fees; the VAT turnover-tax enlistment floor. **Revision 6:** partly answered by a secondary press report (The Daily Star, 20 Feb 2025, via M03 RB-20: supermarkets on the standard 15% with input credit, no extra 7.5% trade VAT); added: the **period basis** of the ৳50 lakh registration test (a fiscal year or any 12 months, M01-6.24a). M03's P3B-R01 tracks the same reading | §4.8.4 retail regime; G2 fixtures; M01-6.24a | VAT & SD Act 2012 as amended by FA 2026 (Third Schedule), NBR VAT Instruction 2026, SROs on bdlaws/nbr.gov.bd; RRH-2026 and PwC as secondary | The BD Supershop template (M03) leaving "estimate"; any shipped retail rate |
| P3B-09 | **Bangladesh individual and partnership-firm income tax** for AY 2026-27 onward: slabs, tax-free threshold, any minimum tax, the individual return date; turnover tax (s.163) for retailers that are not companies | §4.8.3, FD-36 | ITA 2023 (authentic English text) and FA 2026; PwC "Bangladesh: Individual" as secondary | Shipping BD slabs |
| P3B-10 | **App-store terms**: Apple App Store and Google Play commission rates, payout timing, refund handling and fee reversal, and whether the store collects and remits sales tax or VAT (including for Bangladesh); the principal-or-agent analysis for app-store sales | §4.1.4a | Apple Developer Program License Agreement and Google Play Console help (official documentation); a Big-4 IFRS 15 application note on app stores | Any template default for store channels (M02) |
| P3B-11 | Counting a conversion from a free or trial plan as **New MRR** (not expansion) | §4.1.4 MRR bridge | ChartMogul, Stripe and Baremetrics MRR-movement definitions (named in the brief as industry convention) | The bridge's "New" label for conversions |
| P3B-12 | An originator or industry-body source for **pipeline-weighted bookings** (B-29) | §4.1.8 pipeline | KeyBanc/Sapphire SaaS survey definitions; SaaS Capital; CRM forecasting documentation as secondary | Advertising pipeline as a standard method |
| P3B-13 | **Committed usage**: rollover of unused committed units and breakage (IFRS 15.B44–B47) | §4.1.11 | IFRS 15 on ifrs.org | Rollover [LATER] |
| P3B-14 | **Employee or contractor** under the Bangladesh Labour Act 2006 ("worker" definition); TDS and VDS on contractor payments | §4.4.1 | Labour Act 2006 on bdlaws; ITA 2023 and VAT Rules 2016 (VDS) | Any classification advice in the UI |
| P3B-15 | **Refundable deposits**: measurement of interest-free deposits (IFRS 9 / SME s.11) and their cash-flow classification (IAS 7) | §4.5.1 | IFRS 9, IAS 7, SME s.11 on ifrs.org | Removing the "deposits at the amount paid" label |
| P3B-16 | Microsoft's statement that Excel stores 15 significant digits | M01-7.24 | support.microsoft.com (official documentation) | Nothing in the build; the citation only |

P3B-17 to P3B-27 are listed in `M02-saas-template.md` §12.4 (numbering continues there). Revision 5 adds:

| # | What is missing | Used in | Read first (authority) | Blocks |
|---|---|---|---|---|
| P3B-28 | A definition of **channel attribution through a free or trial plan** for paid CAC and CPA (first touch vs last touch) | §4.1.8a [SHOULD] | a16z "16 Startup Metrics" §8 (paid CAC, already quoted, silent on trials); RevenueCat and Amplitude attribution documentation; Google Analytics attribution-model documentation (secondary) | Removing the "first-touch convention" label |
| P3B-29 | Whether **new bookings for monthly plans** are annualised (ACV = 12 × monthly price) or counted at one month's contract value | §4.1.4e [SHOULD] | Skok "SaaS Metrics 2.0" definitions page (bookings); KeyBanc/Sapphire SaaS survey definitions | Calling ACV of monthly plans standard |
| P3B-30 | **Promotional discounts**: whether MRR is counted at the list or discounted price, and the IFRS 15 allocation of a discount across a committed term (IFRS 15.81–86) | §4.1.4f [LATER] | ChartMogul and Stripe MRR documentation on discounts and coupons; IFRS 15 on ifrs.org | Building EG-13 |

Revision 6 adds (M03's module-scoped P3B-R01 to P3B-R10 stay in `M03-supershop-template.md` §12.4; P3B-R01 and P3B-R02 overlap P3B-08 and P3B-32):

| # | What is missing | Used in | Read first (authority) | Blocks |
|---|---|---|---|---|
| P3B-31 | **Apple paid-service rules**: how "one year of paid service" accumulates across lapses, reactivations and plan changes within a subscription group; whether Google Play has any tenure-based rate | §4.1.4g [SHOULD] (EG-14) | Apple Developer, *Auto-renewable subscriptions* and the App Store Review / Program License Agreement; Google Play Console Help "Service fees" (official documentation) | Removing the "clock restarts on reactivation" label |
| P3B-32 | **VAT on payment-service fees** in Bangladesh: whether card MDR, Bangla QR and wallet fees carry VAT, at what rate, and whether a VAT-registered shop may credit it (RB-21 reports the QR fee "including VAT") | §4.1.12 `fee_vat` (EG-18); G2's "no VAT on card fees" fixture | Bangladesh Bank PSD circulars (bb.org.bd); VAT & SD Act 2012 as amended by FA 2026 and NBR VAT instructions; providers' merchant terms | Any fee-VAT proposal; replacing G2's fixture |

---

## 17. Proposed decision-log updates

`DECISIONS.md` was **not edited**. These are the changes this module proposes for the founder to accept into the log. The latest entries in `DECISIONS.md` (D2 revised, D9, D10, D11) were treated as binding.

| # | Entry | Proposed change | Why |
|---|---|---|---|
| 1 | M01 build gate | Replace "nothing is built until §14 is answered" with **per-stage gating** (§0.3): Stage 0 needs only FD-01, 14, 22, 28, 29 | Review B-1; D4's Alpha-0 is five weeks away |
| 2 | **FD-27** (new in M01) | Option (a): IFRS for SMEs layout only in V1; the IFRS 18 layout in V1.x after O-04 and O-07 | Review M-13; §5 #2 |
| 3 | **FD-30** (new in M01) | One dimension per component in V1, user-defined lists allowed (manual only); three per variable and linked dimensions in V1.x | Review M-13; §5 #3 |
| 4 | **FD-31** (new in M01) | Option (a): festival bonus in V1; PF, gratuity and WPPF in V1.x | Review M-13; §5 #4 |
| 5 | **FD-26** (new in M01) | Option (C), with the pattern picker a SHOULD and the free-text editor and parser LATER | Review §5 #5 |
| 6 | **FD-33** (new): the AI's scope | Record the **strict reading of D9**: the AI sets values, switches components, presets and pack regime choices on or off, adds or removes instances of component types already in the model or its template, and manages scenarios. It never creates dimensions, dimension items or custom lines, never sets `percent_of`/`ref`/link wiring, never writes formulas, never edits rule packs or attestations. People may do all of it by hand. The alternative (the AI may create dimensions, items and custom lines) and its risk are recorded in §14 for the founder to confirm. This refines D3, records a tension with D10 (the chat path is weaker for Blank structure), supersedes PU row F-4, and **replaces the review's proposed "D9 clarification"**, which would have allowed AI-created structure | Founder's words in D9; review M-6 (not adopted) and M-7 |
| 7 | **FD-34** (new) | Release a churned customer's unrecognised setup fee in the churn month | Review M-4 |
| 8 | **FD-35** (new) | Supershop default: category-level inventory in money (value mode); SKU units as an option. Retail VAT sourcing (P3B-08) is a prerequisite for the BD Supershop template leaving "estimate" | Review M-8 |
| 9 | **FD-36** (new) | User-entered tax bands in the generic pack in V1; Bangladesh individual and firm slabs only after P3B-09, with a warning meanwhile | Review M-11 |
| 10 | **FD-37** (new) | API tokens are non-manual in V1; log it as a narrowing of D3 and R15 for the founder's own scripts | Review m-13 |
| 11 | **R3** | **Updated in revision 4:** keep R3's "4% for ৳30–50 lakh" as the **interim** rule. FA 2026 lets the government notify fixed amounts per sector and area (capped at ৳2 lakh a year, E-24), but PwC (reviewed 31 Jul 2026) says the 4% continues until they are notified. Registration stays above ৳50 lakh; the enlistment floor is UNVERIFIED; O-30 watches for the notification | Review m-19; multi-AI review (Claude #9) |
| 12 | **R2, R5, R10** | Park with the hospital template (D11). The IAS 23 capitalisation toggle leaves V1 (§18.2) | Review §5 #13 |
| 13 | **R6** | Confirm convertible notes are out of V1 (§4.7.6 [LATER]) | Review m-17 |
| 14 | **E-29 advance tax** | SHOULD, not MUST. The MUST fallback is manual advance-tax payments plus a warning | Review §5 #15 |
| 15 | **M01-4.14** | Replace the CI failure on expired Bangladesh parameters with a runtime "review due" badge and a scheduled job | Review m-6 |
| 16 | **D5** | The BBA reviewers' golden models are now **G1 SaaS, G2 Supershop and G3 Services** (§12.4); D5's "G2 (250-bed hospital)" follows D11 to the hospital template | D11 consistency |
| 17 | **Accuracy charter** (DECISIONS "Rejected critique points") | Keep the Python differential and StrykerJS; schedule them for Stage 5, before beta wave 1 (timing only, not a cut) | Review §4 (timing); DECISIONS (no cut) |
| 18 | **O-01 module numbering** | M02 SaaS, M03 Supershop/retail, M04 Services/agency; hospital later | D11 |

---

## 18. Parked for later templates (review m-14)

Nothing in this section is built, tested or defaulted in V1. It is kept so the later hospital, project-finance and finance templates start from a checked specification.

### 18.1 `revenue.balance_yield`: income from a balance (finance templates; FD-32)

**Status: specified, built after V1, UNVERIFIED.** No catalogue entry exists. This component is composed only of verified primitives, and the missing catalogue entries are open item O-06 (proposed IDs B-47 and B-48).

| Knob | Rule | Built from |
|---|---|---|
| `balance_source` | (a) **own book**: `Bal_close = Bal_open + Additions − Reductions − WriteOffs` (for example a loan book: disbursements, repayments); (b) **memo balance**: a variable that is *not* the entity's asset (for example client assets under management); (c) another component's balance | `[G-20 · CONF · FAST corkscrew]`; memo rule by analogy with amounts held for others `[B-42 · CONF · IFRS 15.47]` |
| `yield` | Annual rate or fee in basis points | Rate per period `r/12` by default (FD-02) `[D-27 · CONFLICT]` |
| `balance_basis` | Prior close (default, no loop) or average `(open + close) / 2` | `[D-33 · NA-U]`, FD-03 |
| Formula | `Income(t) = r / 12 × basis(t)` | `[D-26 · CONF · IFRS 9 App. A; Excel IPMT]` |

**Posting:** own book: `disburse` (Dr Loans receivable / Cr Cash), `collect_principal` (Dr Cash / Cr Loans receivable), `accrue_yield` (Dr Interest receivable / Cr Revenue – interest and fees). Memo balance: `bill_fee` (Dr Trade receivables / Cr Revenue – fees); the memo balance itself is **never posted**. Not modelled: IFRS 9 expected-credit-loss staging on loan books, effective-interest accounting on originated loans, performance fees. Cash-flow classification of lending (operating for a lender) depends on the framework's main-business-activity rules: UNVERIFIED (O-06).

### 18.2 Borrowing costs during construction (IAS 23) and interest during construction

- **Policy toggle** (decision R2): under full IFRS, borrowing costs on qualifying assets are capitalised (IAS 23, per tranche); under IFRS for SMEs they are always expensed (s.25) `[J-05 · CORR · IAS 23.12–14, 17; SME s.25 via AP30D]`. The capitalised amount is `[interest + fees on specific borrowings − investment income on undrawn specific funds] + capitalisation rate × qualifying expenditure funded by general borrowings`, from commencement until cessation, capped at borrowing costs incurred.
- **Interest during construction funded by the loan**: closed form `draw = need / (1 − r_period)`.
- **Tests:** metamorphic M9 (the borrowing-cost policy changes profit timing but leaves cash identical) and the domain mutant "IDC capitalised after commissioning".
- Revision 1 offered this as a policy setting in §2.8 (`"borrowing_costs"`) and §6.3; both were removed from V1.

### 18.3 ID-16 Sources equal uses

`Σ sources = Σ uses` in each construction period `[J-01 · NA-U]`. Dormant until a template has a construction phase.

### 18.4 Public-statement replay

Square Hospitals FY2024-25 equity roll-forward: 2,891,979,856 + 626,528,398 = 3,518,508,254, to test the posting layer against audited reality when the hospital template is scheduled.

### 18.5 Revision 1's case for the IFRS 18 layout

Revision 1 recommended a per-model framework setting partly because the IFRS 18 layout is "needed for public-interest entities and for the later hospital and finance templates". That remains the reason to add it in V1.x; it is not a V1 need (FD-27 a).

---

## 19. Handed to other modules (review m-15)

These are not M01 requirements and carry no M01 tags. They are kept unchanged from revision 1 so M11 and M06 can adopt them. The engine-side rule is M01-11.1: the engine never formats.

### 19.1 Number display contract (for M11)

Formatting is applied at render only; nothing below is ever stored `[M-01 · CONF]`, `[M-04 · CONF]`, `[M-07 · CONF]`.

| Rule | Behaviour | Source |
|---|---|---|
| Lakh and crore for BDT | Indian grouping `1,23,45,678`; compact `৳1.23 Cr`, `৳45.6 L` (Finioo style: a space, up to 3 significant digits); above 1,000 crore, "lakh crore" (`৳9.38 lakh Cr`), matching Bangladesh budget usage | `[M-01 · CONF · CLDR 47 en-IN/bn #,##,##0.###; UTS #35]` (fixes PoC L-3) |
| Locale | Format BDT with the CLDR **en-IN** patterns (or an explicit pattern), **never `en-BD`**: it is not a CLDR locale and falls back to US formatting (`12M`, `7/5/26`). Do not use `currencySign: 'accounting'` for BDT: the en-IN accounting pattern uses Western grouping | `[M-01 · CONF, locale warnings]` |
| International grouping | `12,345,678`; compact K, M, B for non-BDT currencies | `[M-02 · CONF · CLDR en]` |
| One compact system per view | A view never mixes K/M with lakh/crore | `[M-03 · NA-E]` |
| Bangla digits | Optional rendering of 0–9 as ০–৯; **off by default**. With a `bn` locale the formatter must set `numberingSystem: 'latn'` explicitly when Bangla digits are off, because CLDR `bn` defaults to Bengali digits | `[M-04 · CONF · Unicode U+09E6–09EF; CLDR beng]`; decision R11 |
| Negatives | Brackets in financial statements `(1,23,456)`; a minus sign in inputs, charts and KPIs. Implemented by Finioo's formatter | `[M-06 · CONF · IAS 1.102–103 illustrations]` |
| Decimals by type | See the table below | `[M-10 · NA-E]` |
| Undefined values | `n/a`, never 0 | `[M-10 · NA-E]`, `[A-12 · CONF]` |
| Display rounding | Rounded only when shown; packs carry "totals may not add due to rounding" | `[M-07 · CONF · IAS 1.51(e), 53]` |
| Dates and periods | `dd/MM/yyyy` as an **explicit** pattern (CLDR short dates use 2-digit years); "FY2026-27", "Q1 FY27" from the dated calendar | `[M-08 · CONF · Bangladesh Bank usage]` |
| Stocks in period columns | Labelled "as at"; flows "for the period" | `[M-09 · CONF · IAS 1.10]` |
| Currency symbol | Request `currencyDisplay: 'narrowSymbol'` to show `৳` in English (the default English output is "BDT 12,34,567.89"); the code appears in every table header | `[M-11 · CONF · ISO 4217; Unicode U+09F3]` |
| Scale selector | Units, thousands, lakh, crore, millions; the header always states it, for example "(BDT in lakh)". A "Bangladesh Bank style" option for bank submissions: crore scale, 2 decimals, no digit grouping | `[M-12 · CONF · IAS 1.53; BB "(BDT in crore)"]` |
| Units in messages | A test on ৳50,00,000 is described as "৳50 lakh" | `[M-13 · NA-E]` (fixes PoC L-1) |
| Favourable colouring | By each line's "higher is better" flag, not by sign; wording "favourable / adverse" (CIMA usage) | `[M-14 · NA-E]`; `[L-15 · NA-U]` note |
| Excel export | Values stay unformatted numbers. Per-cell formats chosen by sign and magnitude band (Indian grouping with literal commas, bracketed negatives), or a crore-scaled export with a plain format and a "(BDT in crore)" header | `[M-15 · CORR · Excel number-format guidelines]` |

**Decimals by type**

| Type | In statements | In KPI cards | In inputs |
|---|---|---|---|
| Money, scale "units" | 0 | Compact, 3 significant digits | As entered, up to the currency's minor units |
| Money, scaled (thousands, lakh, crore, millions) | 2 | Compact, 3 significant digits | — |
| Percent | 1 | 1 | Up to 4 |
| Multiple | 2 with "×" (`1.24×`) | 2 | Up to 4 |
| Count (customers, units) | 0 (fractions are internal) | 0 | Up to 2 |
| Headcount / FTE | 0 / 1 | 0 / 1 | 0 / 2 |
| Months (durations such as runway) | 1 | 1 | 0 |
| Unit prices | 2 | 2 | Currency minor units |

Formatting test vectors for M11: `1,23,45,67,890.5` and `1.2Cr` from en-IN; `en-BD` must never be requested (assert in code) (CLDR 47 / ICU test in sources-A-G-L-M).

### 19.2 Typed-number parser (for M06)

Deterministic, no AI: "1.5 cr", "১৫০ লাখ", "দেড় কোটি", "15,000,000" all become 15,000,000.00 BDT. Accepts লক্ষ, হাজার কোটি, লাখ কোটি, and the fraction words দেড় (1.5) and আড়াই (2.5) `[M-05 · NA-U · CLDR RBNF bn]` (fraction words UNVERIFIED, O-17). Parser vectors: "দেড় কোটি", "1.5 cr", "১৫০ লাখ", "15,000,000" → 15,000,000.00 BDT (rev3 §4.1).

---

## 20. Revision log

Revision 2 (2026-10-22) applies `M01-engine-REVIEW.md`. Each finding was checked against the spec and the Phase 3 sources before it was applied; every recomputed value is shown where it is used.

### 20.1 Review findings

| ID | Finding (short) | Outcome | Where, and why |
|---|---|---|---|
| B-1 | No V1 cut line; scope too large; build gated on 19 decisions | **Applied** | Every requirement tagged [MUST]/[SHOULD]/[LATER]; §0.2 scope at a glance; §0.3 build stages, milestones and per-stage gating. Two deliberate departures from the review's cut line: capacity-driven headcount stays [MUST] (G1's support team and PoC C-5 depend on it); the Python differential and StrykerJS are [MUST] at Stage 5 (DECISIONS rejected cutting them). The review's "linked dimensions" (SHOULD) is [LATER] to match its own FD-30 change |
| B-2 | G3 retainer $10,000 should be $20,000 | **Applied** (verified: $240,000 ÷ 12; billing $60,000 a quarter; commission 5% × $480,000) | §12.4 G3; new April 2027 check month (revenue $56,465.46, travel $1,129.31, contract liabilities $40,000.00, receivables $120,122.73) |
| M-1 | Funding-gap formula breaks cash when the gap shrinks | **Applied** (verified: revision 1 posts −70) | §6.8 formula and worked example (−100, +30, +100 → gap 100/70/0, cash 0/0/30); AC-25; kernel vector; mutant |
| M-2 | Inventory vector mis-transcribed | **Applied** (verified against `competitors/liveplan.md` C10) | §4.2.1 citation; §12.2 vector with the zero-opening case (buy 4,000) |
| M-3 | Billings omit reactivations | **Applied** | §4.1.4 `TermStarts` includes `Reactivated`; AC-26; posting-rule edge case; mutant |
| M-4 | No setup-fee rule on churn | **Applied** | §4.1.4 rule and posting `release_setup_fee_on_churn`; FD-34; G1 February setup-fee revenue 1,752.00 (1,640.00 under option b); AC-27. Source: IFRS 15.B48–B49 (B-18); the termination paragraph and the SME s.23 equivalent are UNVERIFIED (P3B-04) |
| M-5 | SME default but full-IFRS citations (ECL, commission, loan fees) | **Applied** | M01-4.7, §4.4 commission, §4.7.1 fees, §6.3 row: SME wording by default, full IFRS as the [LATER] option, citing sources-D-E-F-J (F-05, D-29) and sources-B-C-H (C-30); missing SME paragraphs are P3B-01 to P3B-03 |
| M-6 | AI blocked from structure that D3/D10 allow | **Rejected** | The founder's own D9 words ("just changes input values and enables/disables parameters, nothing more") govern. The strict reading is kept and recorded as FD-33, with the review's alternative and its risk for the founder to confirm (§14, §17 #6). AC-10 is extended, not relaxed |
| M-7 | `percent_of`/`ref` are formulas in disguise | **Applied, stricter** | §2.6: `percent_of` reads only declared slots (with a declared `lag`); `ref` [LATER]; `set_slot` and `link_components` are manual only; non-manual actors may change `p` but never the target (FD-33); M01-5.6; AC-28 |
| M-8 | Supershop primitives missing | **Applied** | (a) value mode §4.2.1 [MUST]; (b) markup/margin §4.1.1 [MUST]; (c) shrinkage as % of sales [MUST]; (d) retail VAT regime §4.8.4 [MUST], rates UNVERIFIED (P3B-08), O-25; (e) consignment [LATER]. FD-35; G2-V golden variant |
| M-9 | Services: no % complete, no demand cap | **Applied** | §4.1.5 `recognition_profile` (straight line, % complete, milestones [MUST]; cost-to-cost [LATER]); §4.1.3 demand cap [MUST]; contractors §4.4.1 [MUST]; G3 project and designer demand; AC-29, AC-30, AC-36 |
| M-10 | SaaS: pipeline, usage, monthly→annual, app stores | **Applied** | (a) pipeline moved to §4.1.8 [SHOULD], B-29 removed from the M08 list; (b) `revenue.usage` §4.1.11 [SHOULD]; (c) moves at the source plan's renewal start a new term, any R [MUST]; (d) channel mix with store fees and payout lag [MUST], as a share vector rather than a dimension (to respect FD-30); plus free/trial plans and per-channel refunds §4.1.4a |
| M-11 | Blank cannot tax a solo shopkeeper | **Applied** | Banded generic tax [MUST] §4.8.2; BD individual and firm slabs [LATER], UNVERIFIED (P3B-09), with a [MUST] warning; `asset.deposit` [SHOULD] §4.5.1; FD-36 |
| M-12 | Ten golden-model ambiguities | **Applied** | All ten resolved in §12.4, each marked "(M-12 #n)". Also resolved: G3 ramp by month index; the bad-debt rate applies to the retainer and the project; collection weights 49.5% / 49.5% with 1% unpaid, written off in the second month; bonus eligibility measured on 1 March; tax lines from rounded nets (M01-7.24a); one line per dimension item (M01-7.24b); disposal date as the first day out of service (M01-3.20) |
| M-13 | Scope creep into V1 | **Applied** | Tags: PF, gratuity, WPPF, multi-dimensions, IFRS 18, IAS 23, AIT, ITES, special business income, separate unabsorbed-depreciation pool, free-text parser, own fdlibm port, three-browser merge gate, hash-chained log, convertible notes, covenant reclassification, landed cost, balloon → [LATER]; advance tax, reducing balance, quarterly VAT → [SHOULD] |
| M-14 | Founder decisions too technical | **Applied** | §14 rewritten: each FD has a plain question, "What you'll see", options, recommendation and why, source, build cost (S/M/L) and the stage it blocks; kind (engine default or product scope) |
| m-1 | "No plug lines" ignores the funding gap | **Applied** | §0.1 item 4, M01-6.4 (three designed residuals), M01-6.11a |
| m-2 | Count and summary mismatches | **Applied** | §0.1 item 13 (24 decisions: 12 existing, 12 new); FD-11 summary uses max(0, …); FD-30 summary rewritten |
| m-3 | ID collisions (H-10 etc.) | **Applied** | Identities renamed ID-01…ID-19 and ID-X01…ID-X14 throughout |
| m-4 | Jargon unexplained | **Applied** | Finance glossary in §2.1 |
| m-5 | Rules with no source and no NA tag | **Applied** | New customers' full first month (NA-E, B-15 note); organic channel (NA-E); sales-capacity ramp (NA-E convention); oldest-stock write-offs (NA-E); gratuity ÷30 (NA-U, [LATER]); generic instalments defined on the prior year's tax (NA-E); Excel 15 digits (NA-U, P3B-16); closed-form derivation (NA-E, proven by M01-7.21) |
| m-6 | CI fails on the calendar date | **Applied** | M01-4.14: `review_due` badge and a scheduled job |
| m-7 | 15-digit rounding vs the money limit | **Applied** | Posting limit `|n| < 10^15` minor units (M01-7.24, §10.2, ID-X06, #NUM code); two new rounding vectors |
| m-8 | Indirect cash flow list incomplete; SME add-back missing | **Applied** | M01-6.7 defines CFO over every operating account plus the SME policy add-back (G-11) |
| m-9 | Monthly effective rate distorts under turnover tax | **Applied** | §4.8.3 row: regular part at the effective rate, the excess spread by receipts |
| m-10 | Intra-month FX flag untestable | **Applied** | M01-7.36a: `|closing − opening| ÷ opening > 5%` |
| m-11 | `draw_loan` with fees ambiguous; ID-06 vs ID-X03 balance | **Applied** | Two entries (`draw_loan` gross, `pay_loan_fee`); ID-06 on the contractual memo balance, ID-X03 on the carrying account |
| m-12 | The AI can set attestations | **Applied** | Attestations are manual only (M01-4.16, §9.3, §9.6, AC-38) |
| m-13 | API tokens treated as non-manual | **Applied** | FD-37; §17 #10 |
| m-14 | Hospital and project-finance residue | **Applied** | Moved to §18 |
| m-15 | Display contract and parser are not engine | **Applied** | M01-11.1 stub; content moved to §19 for M11 and M06 |
| m-16 | ID-11 and ID-15 need M09 | **Applied** | Dormant until M09, tagged [LATER] |
| m-17 | Convertible notes vs R6 | **Applied** | [LATER]; §17 #13 |
| m-18 | ⅓-instalment VAT reading unconfirmed | **Applied** | Quarterly settlement [SHOULD]; simplified monthly settlement [MUST], labelled |
| m-19 | R3 contradicted by E-24 | **Applied** (log not edited) | §4.8.4 note; §17 #11 |
| m-20 | Vague guardrails | **Applied** | M01-6.16 and the §6.10 guardrail table give exact rules |

### 20.2 Other changes in revision 2

- **AI scope (task item 4):** strict D9 reading kept; FD-33 recorded with the alternative and its risk; §9.3 now has manual and non-manual columns; M01-9.12 defines the wiring of AI-added instances; `toggle_dimension_item` lets templates ship optional items the AI can switch on.
- **Credit lines:** interest on the prior-month balance is the [MUST] (loop-free); the average-balance closed form is [SHOULD] (FD-03), so the MUST scope has no circular group. G2 and G3 use the prior-month basis; G2-C and G3-C test the closed form.
- **BD pack MUST scope:** tax depreciation equals book depreciation and the credit pool is off until their SHOULD rules ship; manual advance-tax payments (with `pay_advance_tax` and `apply_advance_tax` as [MUST] rules) plus a warning stand in for computed advance tax.
- **Golden models:** G1 saturation cap moved to G1-V3; G1-BD no longer runs ITES; G2 WPPF removed (FD-31 a) and VAT on rent and card fees fixed as "none" (fixtures); G2-V, G2-F and G2-C added; G3 gains a fixed-fee project, designer demand, contractors under §4.4.1 and the April 2027 checks.
- **New sections:** §0.2, §0.3, §2.1 finance glossary, §4.1.4a, §4.1.11, §4.4.1, §4.5.1, §13.3, §16, §17, §18, §19, §20.
- **Not done here:** `DECISIONS.md` and `FORMULA-CATALOGUE.md` were not edited; nothing was committed.

### Revision 3 (22 Oct 2026, external review via claude.ai)

| Finding | Outcome |
|---|---|
| Quarterly VAT is the current BD rule, but the spec had monthly as MUST | **Applied.** Quarterly return with ⅓ monthly instalments is now [MUST] and the default. Monthly settlement is a [SHOULD] fallback for pre-FY2026-27 periods. The true-up reading (O-11) still needs CA confirmation. Golden fixtures G1-BD and G2 keep the monthly fixture until their quarterly variants are recomputed (G2-F). **Superseded in revision 4:** the VAT & SD (Amendment) Ordinance 2026 restored monthly returns, so monthly settlement is the default again |
| FD-03 wording differed across pages | Aligned: staged (a) then (b), as in §14 |

### Revision 4 (multi-AI review, 22 Oct 2026)

Applies the reviews by Gemini, Claude.ai and ChatGPT (`reviews/M01-gemini.md`, `M01-claude.md`, `M01-chatgpt.md`), triaged under D14 in `reviews/M01-TRIAGE.md`, which holds the evidence, the recomputed arithmetic and the sources for each row. No accepted decision (D12, FD-01 to FD-37) was changed. Changes that would reverse an earlier recorded choice are listed in the triage as founder decisions PD-1 to PD-6 and are **not** applied here.

| Finding | Classification | Outcome in this spec |
|---|---|---|
| Gemini #1 Setup-fee release conflicts with IFRS 15 | WRONG | No change to FD-34. IFRS 15.B44–B46 (breakage) makes the remaining liability revenue once the customer can no longer use its rights; the status note in §4.1.4 and P3B-04 now cite it (secondary) |
| Gemini #2 Funding-gap movement needs a clamp | WRONG | No change. `FundingGap(t) ≥ 0`, so `move ≥ −FundingGap(t−1)` already |
| Gemini #3 Custom pure-JS maths library too costly | PARTLY VALID, founder decision | Not applied: tied to server-only compute (PD-1). O-28 notes it |
| Gemini concerns (FD-27, FD-30, FD-33) | DECIDED | Ignored (D12) |
| Claude #1 Indirect CFO double-counts bad debts, shrinkage, accrued interest | VALID (blocker) | M01-6.7 rewritten: add back only P&L items whose counter-account is outside operating; AC-41; per-rule ID-13 posting tests (§12.3) |
| Claude #2 + ChatGPT #12 Direct-method class undefined for cash against income/expense and for multi-line entries | VALID (merged) | M01-6.8: each posting rule declares its cash-leg class (`cf_tag`); new cash-leg table in §6.6; 4200 and 7000–7020 get `policy:` classes; AC-42 |
| Claude #3 Quarterly VAT MUST but G2/G1-BD/tests still monthly | PARTLY VALID (superseded by law) | Inconsistency resolved the other way: monthly settlement is the BD default again (Ordinance of 14 Oct 2026); G2 and G1-BD texts updated, no values change; G2-F loses the quarterly part; AC-46; BD kernel vector |
| Claude #4 `benefit_months` default = term gives R = 1 plans a one-month benefit | VALID | §4.1.4: required for R = 1 plans, with a labelled expected-life proposal; AC-47; G1 unchanged (12 months given) |
| Claude #5 Scope too big (server-only, snapshot undo, Python differential LATER, 200 property cases per PR) | PARTLY VALID | (d) applied: 200 property cases per pull request, 50,000 nightly (§12.6). (a)–(c) are founder decisions PD-1 to PD-4; §0.3 note added |
| Claude #6 G3 collection rounding remainder | VALID | M01-4.1 per-line rule, remainder in the last collection; G3 worked: June 2027 collection of April's hourly invoices 19,855.45; AC-44 |
| Claude #7 + ChatGPT #1 Bad debt at invoicing is expected loss; SMEs keep incurred loss | PARTLY VALID (merged; label and option, not a blocker) | M01-4.7 relabelled as a planning approximation with the IASB's Sept 2024 source; incurred-loss timing option [SHOULD]; rule renamed `provide_bad_debt`; P3B-01 partly closed; G3 values unchanged |
| Claude #8 Retail method 13.16; one cost formula 13.18 | PARTLY VALID | §4.2.1 cites 13.16 and 13.18 as UNVERIFIED paragraphs (P3B-06); mixed-mode guardrail [MUST] |
| Claude #9 VAT turnover tax stays 4% until amounts are notified | VALID | §4.8.4 default 4% (SECONDARY-VERIFIED, PwC 31 Jul 2026); regime (4) row; §17 #11; O-30; glossary |
| Claude #10 Monthly due date by the last day of the next month | PARTLY VALID (superseded) | Due day is a dated pack parameter; any due day in the next month posts in m+1, so no value changes |
| Claude #11 Glossary "1% of gross receipts" | VALID | Glossary entry shortened, points to §4.8.3 |
| Claude #12 + ChatGPT #7 True-up "never netted" but netted in operating profit | VALID (merged) | §6.4: own line after operating profit, outside EBITDA and metrics; M01-3.32; account 9100 row. Reconciliation schedule left to M10 (O-02) |
| Claude #13 Capacity-driven headcount SHOULD in §0.2, MUST in §4.4 | VALID | §0.2 People row |
| Claude #14 Interim dividends on full-year PAT | VALID | §4.7.5: interims as fixed, per share or % of year-to-date PAT; AC-49 |
| Claude #15 Free-plan conversions counted as New and Expansion | VALID | §4.1.4 Expansion excludes moves out of price-0 plans; AC-40 extended with ID-10 |
| Claude #16 SAFE current/non-current inconsistent | VALID | §6.5 aligned with 2800; O-29 |
| Claude #17 "EBITDA below net profit" fires on healthy models | VALID | Guardrail replaced by the EBITDA definition check (T-C3) |
| Claude #18 G2 asset prices: ex-VAT? | VALID | G2 states ex-VAT prices, ৳13,95,000 input VAT in July, payments ৳53,47,500 in July and September 2027 |
| Claude concern: PwC shows no ⅓ instalments | VALID (stronger than stated) | Monthly returns restored by the VAT & SD (Amendment) Ordinance 2026; monthly default for every period; July–September 2026 labelled; O-11 rewritten and kept open |
| ChatGPT #2 Retail returns without COGS reversal or stock recovery | PARTLY VALID | §4.1.1 same-month returns convention, kept-units costing, restockable flag; units-mode sequence uses kept units; AC-52; refund liability stays LATER |
| ChatGPT #3 Setup-fee release negative at cohort creation | VALID (and wider) | §4.1.4: release defined only for `s < t < s + n`; also fixes negative releases after the benefit period; AC-43; G1 values unchanged |
| ChatGPT #4 Immediate price change on prepaid annual plans undefined | PARTLY VALID | "Immediately" limited to R = 1; mid-term modifications LATER; AC-48 |
| ChatGPT #5 Over-time recognition only assumed | PARTLY VALID | Label already existed; added the point-in-time route (one 100% completion milestone) and the label on packs |
| ChatGPT #6 Principal/agent gross fallback | WRONG | No change: the fallback is already labelled, profit and cash are unaffected, and §4.1.9 stays SHOULD |
| ChatGPT #8 Opening deferred revenue at today's price | PARTLY VALID | §4.1.4 opening term price per bucket and opening setup-fee balance |
| ChatGPT #9 Stage 1 gate needs Stage 2 features | VALID | §0.3 and §12.8: Stage 1 exits on ledger fixture L1; G1 January moves to Stage 2 |
| ChatGPT #10 Units-mode order not unique | VALID | §4.2.1 fixed six-step order; reproduces G2 July; AC-51 |
| ChatGPT #11 Tax spread undefined when PBT and revenue are 0 | VALID | §4.8.2 final fallback to the last month; exact sum; AC-50 |
| ChatGPT #13 `ramp_linear` with e = s | VALID | §2.6 step rule, `E_RANGE` for e < s; AC-45; kernel vector |
| ChatGPT #14 No minimal vertical slice | PARTLY VALID, founder decision | Slice plan proposed as PD-2; not applied |

### Revision 5 (M02 engine gaps, 22 Oct 2026)

Folds in the thirteen engine gaps that Module 2 (`M02-saas-template.md` §12.1, written against revision 4) found. Each gap was checked against this spec and the Phase 3 sources before it was written in. The tags are the founder's: EG-01, EG-02, EG-04 and EG-05 [MUST]; EG-03 and EG-06 to EG-10 [SHOULD]; EG-11 to EG-13 [LATER]. The full map is §13.4.

**What did not change.** No accepted decision (D9, D12, D13; FD-01 to FD-37) was changed. D9 holds throughout: the AI sets values and switches things on or off. The new rates, series, shares, channel settings and fixed fees are values. Every new choice of *what a number is based on* (the customer base of a slot, a capacity driver, a commission base, a cross-item price) is wiring, made by the template or by hand (FD-33). EG-05 makes the five payment channels a fixed list on the type, so their shares are plain values and no actor can add a channel. **No golden value changes:** G1 has no price-0 plan (both customer bases are equal), no entered channel, no expansion or contraction rate, no fixed card fee, no commission and no funnel channel; G2 and G3 use none of the new mechanics. The SHOULD and LATER items are memo series or optional knobs whose blank value is 0. M02's G1-B2C (a SHOULD golden model owned by M02) needs EG-02 for hosting on all users; its published values assume EG-02 as written here.

| Gap | Tag | Outcome in this spec |
|---|---|---|
| EG-01 Entered new-customer series as a channel mode | [MUST] | §4.1.8 new `Entered` row and M01-4.26: input series, no spend, posts nothing, CPA `null`; combines with other channels; a stream reads either its channels or its own series (§4.1.4 `new_customers`); AC-53 |
| EG-02 Paying customers vs all users | [MUST] | §4.1.4b: M01-4.18 (both bases, `NewUsers`, `NewPaying`) and M01-4.19 (both candidates on `cost.per_customer`, `opex.per_customer`, Organic, capacity-driven headcount, `revenue.per_customer`, `revenue.usage`; choosing one is wiring; M01-9.12 rule 3 no longer resolves these slots); rows in §4.1.2, §4.1.8, §4.2, §4.3, §4.4; AC-54 |
| EG-03 Expansion and contraction % on plan streams | [SHOULD] | §4.1.4d, M01-4.21: per-bucket spend factor applied at each term start of a renewing bucket (R > 1: at renewal only), carried on moves, gross Expansion and Contraction MRR, no new posting rule; `mrr_drift` row points to it; §6.10 guardrail; AC-57 |
| EG-04 `E_NULL_REQUIRED` on switched-off parts | [MUST] (clarification) | §7.4: M01-7.15a (checks only on enabled instances, scenarios, months and items; disabled outputs read as 0; switching on is when the check bites), M01-7.15b (conditional requirements), M01-7.15c (blank required model settings: committed but `computable: false`); §9.4 stage 7; AC-03 scoped to enabled parts; AC-55 |
| EG-05 Fixed list of payment channels | [MUST] (clarification) | §4.1.4c, M01-4.20: `card_web`, `bank_transfer`, `apple_app_store`, `google_play`, `other` fixed by the type; share 0 = off with no settings required; shares and settings are values (§9.6 MAY 1); unknown channel `E_SCHEMA`; AC-56 |
| EG-06 Channel attribution through trial and free plans | [SHOULD] | §4.1.8a, M01-4.28: per-source composition of price-0 plans carried through churn and moves; `NewPaying_s` per channel sums to `NewPaying`; first-touch convention UNVERIFIED (P3B-28); fallback blended CAC only; AC-58 |
| EG-07 New bookings output | [SHOULD] | §4.1.4e, M01-4.22: `NewBookingsTCV` (incl. setup fees) and `NewBookingsACV` (× 12), memo series; declared candidates of the commission base; annualising monthly plans UNVERIFIED (P3B-29). The gap's `max(R_i, 12)` equals 12 for every V1 billing period, so ACV is written as × 12 and TCV as × R plus one-time fees, per sources-B-C-H H-34/H-35; AC-59 |
| EG-08 Fixed fee per transaction | [SHOULD] | §4.2.2, M01-4.29: `fee_per_billing_event` per channel (not `bank_transfer`) × term starts with billings > 0; same posting as the % fee; never reversed on refund (labelled, P3B-22); subscription streams only; §4.1.4a settings row; AC-60 |
| EG-09 Funnel stage outputs | [SHOULD] | §4.1.8, M01-4.27: visits and sign-ups (funnel), sign-ups and converted (lag form) as memo series; soft guardrail for a double funnel (§6.10, PoC H-6); AC-61 |
| EG-10 Capacity driver candidates | [SHOULD] | §4.4, M01-4.30: `MRR_close`, `NewMRR`, `NewPaying`, `NewUsers` added to the MUST customer-base candidates; unit-checked `units_per_head`; `lag` for loops; AC-62 |
| EG-11 Plan mix per channel | [LATER] | §4.1.4f, M01-4.23; schema room in `share_of_new`; AC-63 |
| EG-12 Annual price following the monthly price | [LATER] | §4.1.4f, M01-4.24: `percent_of` with a cross-item `price_of_item` slot (LATER because M01-2.9 matches the same item); §0.2 value specs; AC-64 |
| EG-13 Promotional discount by customer age | [LATER] | §4.1.4f, M01-4.25: discount schedule by age on the `spread` primitive; MRR basis and allocation UNVERIFIED (P3B-30); AC-65 |

Also updated: §0.2 scope rows (value specs, SaaS revenue, acquisition, costs, people, operations); §13.1 catalogue rows (B-03, B-08, B-09, B-13, B-20, B-24, B-25, B-31, C-01, C-04, C-14, C-30, C-31, H-04, H-13, H-14, H-15, H-19, H-34, H-35); new §13.4; §15 UNVERIFIED table; §16 P3B-28 to P3B-30. `DECISIONS.md`, `FORMULA-CATALOGUE.md` and the golden models were not edited; nothing was committed.

### Revision 6 (M02 rev 2 + M03 engine gaps; G2 reconciliation)

23 Oct 2026. Folds in the engine gaps of `M02-saas-template.md` revision 2 (§12.1: EG-03 retagged, EG-14 to EG-17; triage in `reviews/M02-TRIAGE.md`) and of `M03-supershop-template.md` revision 1 (§12.1: EG-R01 to EG-R11, renumbered **EG-18 to EG-28**), and resolves M03's eleven consistency findings against the G2 golden model (M03 §10.5, F-1 to F-11), plus one more found while reconciling (F-12). Each gap was checked against this spec and the Phase 3 sources before it was written in; the full map is §13.5.

**What did not change.** No accepted decision (D9, D12, D13; FD-01 to FD-37) was changed, and `DECISIONS.md` was not edited. D9 holds throughout: every new knob (commitment months, the after-12-months fee rate and opening paid months, tender shares and settings, uplift months and percentages, a direct line's amount basis, basket and basket share, cover basis, pre-opening purchase, dated supplier terms, seat schedules) is a **value or toggle** any actor may set; the two fixed channel lists are fixed by the component types, so no actor adds a channel; the only new wiring (a direct line's `transactions` slot) is manual or template-set; the regime (4) line is a template part switched by a regime choice. The tags are the modules' own (D13: lean V1, every item tagged). Of the eleven MUST items, three are new mechanics (EG-15 commitment term, EG-18 tender channels, EG-20 dated uplift), one is a retag (EG-03), one is a debt-service output (F-10) and six are clarifications of rules already implied (EG-17, EG-19, EG-23, EG-24, EG-26, and the G2 functions). No posting rule was added, so the register stays at 77 rules (56 MUST).

**Gaps**

| Gap | Tag | Outcome in this spec |
|---|---|---|
| EG-03 Expansion and contraction % on plan streams (retag) | [SHOULD] → **[MUST]** | §4.1.4d heading, M01-4.21 and AC-57 retagged; timing moved to commitment ends (EG-15); revision 5's fallback withdrawn; "expansion counted twice" guardrail MUST; §0.2, §0.3 Stage 2 |
| EG-14 Channel fee rate after 12 paid months | [SHOULD] | New §4.1.4g, M01-4.31: optional `fee_rate_after_12_paid_months` per subscription channel; paid-tenure clock per bucket (starts at the first paid term, carried on moves, restarted on reactivation); conditionally required `opening_paid_months`; Apple's quote cited; lapse rules UNVERIFIED (P3B-31, O-31); AC-66 |
| EG-15 Commitment months separate from the billing period | **[MUST]** | §4.1.4 `commitment_months` row and M01-4.32; roll-forward splits `BillingDue` (every R) from `Renewing` (every C); churn, moves, EG-03 rates and `price_change` at commitment ends; setup-fee benefit default C; "immediately" only when C = 1; opening schedule by commitment end; TCV × C (§4.1.4e); default C = R so no existing model changes; AC-67; AC-47, AC-48 reworded |
| EG-16 Seats by customer age | [LATER] | §4.1.4f, M01-4.33: `seats(k)` schedule from the first paid term start; fallback seats at landing plus EG-03; mid-commitment true-ups O-32; AC-68 |
| EG-17 Withheld fee expensed in the billing month | **[MUST]** (clarification) | §4.1.4a M01-4.34 and the `withhold_channel_fee` trigger: billing month, on the gross billed through the channel; the payout month collects the net receivable; AC-69 from G1-B2C's February values (unchanged) |
| EG-18 (M03 EG-R01) Tender mix on unit-sales and direct lines | **[MUST]** | New §4.1.12, M01-4.35: seven fixed channels; shares sum to 1 (ID-X09); fee rate, charged or withheld, settlement lag, fee VAT; cash and customer credit fixed fee-free; backward compatible while blank; §4.1.1 rows, §4.1.7, §4.2 `cost.payment_fees`, §4.2.2 (the "`cost.per_unit` instead" sentence withdrawn), M01-4.4; AC-70 (G2's July card values), AC-71 |
| EG-19 (M03 EG-R02) Dimension-generic lines | **[MUST]** (clarification) | §2.7 M01-2.9a: inventory, group roles, assets and deposits per item of any one dimension; aggregate slots read the same item from members that share the dimension; new guardrail for members that do not; §4.2.1 intro; AC-72 |
| EG-20 (M03 EG-R03) Dated uplift | **[MUST]** | §2.6 row and M01-2.13: `(month, %)` list over the resolved value spec of direct amounts and unit-sales units; growth compounds on the un-uplifted base; values for any actor; AC-73 |
| EG-21 (M03 EG-R04) Next-month cover | [SHOULD] | §4.2.1 `cover_basis`, M01-4.36: only with a direct sales source (loop-free); fallback the pre-Eid cover step; AC-74 |
| EG-22 (M03 EG-R05) Transactions × basket | [SHOULD] | §4.1.7 M01-4.37: amount mode reading a `transactions` slot (wiring) × basket × basket share (values); fallback the mapper's one-time derivation; AC-75 |
| EG-23 (M03 EG-R06) Amount basis of direct lines | **[MUST]** (clarification) | §4.1.7 M01-4.38: the common `tax` knob's basis applies; linked lines read net revenue; AC-76 |
| EG-24 (M03 EG-R07) VAT turnover tax from MUST primitives | **[MUST]** (clarification) | §4.8.4 M01-4.39: out-of-scope sales VAT, non-creditable input VAT, an `opex.percent` 4% line to 6500 against Accrued expenses, paid the month after with the "paid monthly by assumption" label; regime table tagged per row; §0.2 Tax row; AC-77 |
| EG-25 (M03 EG-R08) Supplier terms by date | [SHOULD] | §4.2.1 M01-4.40: a step of timing profiles; the purchase month's profile governs; AC-78 |
| EG-26 (M03 EG-R09) Registration guardrail period | **[MUST]** (clarification) | §6.10 M01-6.24a and guardrail row; §4.8.4 detector row: complete fiscal years and 12-month windows, first crossing only, no windows before the start; income turnover tax keeps its income year; AC-79 |
| EG-27 (M03 EG-R10) Pre-opening purchase | [SHOULD] | §4.2.1 M01-4.41: buys `Target_close(s)` in s − 1; reproduces G2-VB's 25,08,870.97 when off; AC-80 |
| EG-28 (M03 EG-R11) Returns on direct lines | [LATER] | §4.1.7 M01-4.42: kept-sales COGS, restockable by default; AC-81 |

**G2 reconciliation (M03 §10.5).** "M01 changed" means this spec now says something it did not; "M01 right" means the golden model stands and the explanation is recorded. In every case the golden model is M01's.

| # | M03 finding (short) | Resolution | Golden values |
|---|---|---|---|
| F-1 | G2's 60/40 cash-card split and 1.5% card fee have no primitive on unit-sales or direct lines | **M01 changed:** EG-18 (§4.1.12) is that primitive; G2 now states its tender settings in §4.1.12 terms; §4.2.2's "`cost.per_unit` instead" withdrawn. Rechecked: per line, card 40% of 23,00,000 / 18,40,000 / 17,25,000 = 9,20,000 / 7,36,000 / 6,90,000; × 28/30 = 8,58,666.67 / 6,86,933.33 / 6,44,000.00 (Σ 21,89,600.00); × 1.5% = 12,880.00 / 10,304.00 (10,303.99995) / 9,660.00 (Σ 32,844.00) | Unchanged (card fee 32,844; collections 21,89,600); per-line values and the 1,56,400.00 card receivable added as checks |
| F-2 | G2-V enters "net sales" but the BD default basis is VAT-inclusive; `revenue.direct`'s basis unstated | **M01 changed:** EG-23 (M01-4.38) states the basis; G2-V sets *excluding VAT*. Rechecked: 20,00,000 × 15% = 3,00,000 output VAT, gross 23,00,000, equal to G2's 20,000 × 115 | Unchanged |
| F-3 | G2's calendar seasonal index cannot follow a moving Eid | **M01 right:** the index is a value-spec fixture testing `seasonal_index` (a MUST kind), independent of the festival-bonus test; the retail Eid peak is EG-20's uplift, tested by AC-73. G2 text now says so. No M03 change: M03's FD-R07 already recommends the uplift | Unchanged |
| F-4 | Value mode said "per category item"; M03 runs it per branch item, one instance per category | **M01 changed:** EG-19 (M01-2.9a (1)–(3)); §4.2.1 intro; G2-V states that both layouts give identical lines | Unchanged |
| F-5 | The utilities slot "total net revenue" must read the same branch item | **M01 changed:** M01-2.9a (4) defines per-item reads of aggregate slots; G2 notes that it has no branch dimension, so its company total equals M03's one-branch total | Unchanged (utilities 0.5% of 51,00,000 = 25,500 in July, either way) |
| F-6 | VAT turnover-tax regime SHOULD in §0.2 but under a MUST heading | **M01 changed:** EG-24 (M01-4.39) MUST fallback from MUST primitives; regime table tagged per row; §0.2 Tax row | Unaffected (G2 uses regime (1)) |
| F-7 | A press report says supermarkets are on the standard 15% with credit, not 7.5% trade VAT | **M01 changed:** regime (1) and (2) rows record the secondary report; P3B-08 and O-25 partly answered; G2 notes its fixture matches the reported practice. Not promoted to a default (M03 FD-R05) | Unchanged |
| F-8 | The registration guardrail's "annual turnover" has no period | **M01 changed:** EG-26 (M01-6.24a) | Unaffected |
| F-9 | G2-V is not a value-mode restatement of G2 | **M01 right:** intended. G2-V now says so with the arithmetic: household GM 16% vs 1 − 250/300 = 16.67% (15,00,000 × 0.84 = 12,60,000 vs 5,000 × 250 = 12,50,000); fresh shrinkage 2% × 16,00,000 × 0.80 = 25,600 vs 2% × (10,000 − 8,000) × 160 = 6,400 | Unchanged |
| F-10 | DSCR is MUST for M03's bank-loan job while M01 listed "DSCR below threshold" as LATER from M09 | **M01 changed:** M01-4.43 [MUST] supplies the debt-service series; the §6.10 row now says the metric is M05's and the warning M03's (FD-R08), with FD-07 left for project finance (O-33). AC-82 uses G2's loan: January 2028 debt service 50,000.00 + 92,592.59 = 1,42,592.59; February 49,07,407.41 × 1% = 49,074.07, + 92,592.59 = 1,41,666.66 | Unchanged; debt-service series added to the compared outputs |
| F-11 | QR fees are reported "including VAT"; G2 fixes "no VAT on card fees" | **M01 right for G2** (a fixture, kept): G2 notes the report; EG-18's `fee_vat` setting lets real models enter fee VAT; P3B-32 and O-34 track the source | Unchanged |
| F-12 (new) | G2's line functions were never stated, so the P&L by function could not be rebuilt, and G2-V's "gross profit ৳8,34,400" left out the card fee, which is cost of sales by default (C-01, account 6800) | **M01 changed:** G2 "Functions" paragraph (cost of sales: goods, shrinkage, card fees; selling: staff, rent, utilities, marketing, store depreciation; G&A: administration), matching M03's presets. G2-V: 51,00,000 − 42,40,000 − 25,600 = 8,34,400 is relabelled "goods margin after shrinkage"; gross profit = 8,34,400 − 32,844 = **8,01,556.00**. G2 (new check): 51,00,000 − 42,30,000 − 6,400 − 32,844 = **8,30,756.00** | **G2-V July "gross profit" ৳8,34,400 → ৳8,01,556.00** (৳8,34,400 kept as "goods margin after shrinkage"); G2 July gross profit ৳8,30,756.00 added (no previous value) |

No other golden value changed. G1 is untouched (no commitment term, store channel, tenure rate or tender mix; C = R everywhere). G3 is untouched. M02's G1-B2C values are unchanged and now cited by AC-69.

**Also updated:** header; §0.2 rows (dimensions, value specs, SaaS revenue, other revenue, costs and inventory, financing, tax); §0.3 Stage 2 and Stage 3; M01-4.4; M01-7.15b; §9.6 MAY 1; §12.1 AC-47, AC-48, AC-57 and new AC-66 to AC-82; §12.4 G2 (tender, seasonality note, utilities note, functions, G2-V clarifications, new and relabelled check values, compared outputs); §13.1 rows (A-08, B-07, B-08, B-10, B-13, B-14, B-20, B-22, B-23, B-31, B-33, C-01, C-02, C-14, D-21, D-26, E-12, E-19, E-20, E-22, E-24, F-01 to F-06, F-11, G-06, H-19; new J-08 and K-17 rows, series or form only); §13.4 EG-03 row; new §13.5; §15 O-21, O-25 and new O-31 to O-34, UNVERIFIED table; §16 P3B-08 and new P3B-31, P3B-32. In M02 and M03 the engine-gap tables now point here, and M03's §10 texts were aligned with the G2 changes (F-5 cross-reference, G2-V basis, functions, the gross-profit check value). `DECISIONS.md` and `FORMULA-CATALOGUE.md` were not edited; nothing was committed.
