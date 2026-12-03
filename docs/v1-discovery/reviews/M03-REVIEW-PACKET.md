You are reviewing the requirements for the **Supershop / retail template** of **Finioo**, a business-modelling SaaS. The template is a pre-built configuration of Finioo's calculation engine (Module 1, already reviewed). Act as four reviewers in turn:
1. A **Bangladeshi chartered accountant or retail tax adviser**, checking VAT regimes, turnover tax, inventory accounting (IFRS for SMEs Section 13, the retail method), DSCR and bank-loan conventions.
2. The **owner of a supershop chain in Bangladesh** (for example 3–10 branches), planning a bank loan and a new branch.
3. A **small shopkeeper**: one shop, a mostly cash business.
4. A **product and UX reviewer** for the 16-question chat interview and the manual form.

IMPORTANT. Do NOT reopen the items under "Already decided"; treat them as fixed. The template's own decisions (FD-R01 to FD-R12) are NOT decided yet, so you may challenge those.

Find:
- wrong accounting, tax or metric treatment, with the authoritative source that proves it (Bangladesh law or NBR or Bangladesh Bank, IFRS for SMEs paragraphs, official documentation);
- inputs a real supershop or shop owner needs that are missing, or inputs that are useless;
- benchmarks or defaults without a credible source;
- interview questions that are confusing, ask two things at once, or are in the wrong order;
- warnings (detectors) that would give bad advice;
- arithmetic errors in the golden-model examples;
- anything too big for a one-person side project.

Answer ONLY in this format:

| # | Severity (blocker/major/minor) | Spec section | Finding | Evidence / source (with link) | Suggested fix |
|---|---|---|---|---|---|

Then, under "Concerns about decided items", at most 3 lines.

Rules:
- Cite a real, checkable source for every accounting, tax, fee or benchmark claim, or say "unsure".
- Don't repeat items the spec already marks UNVERIFIED unless you can supply the source.
- Findings only.

---

# Context: read before the spec

**Finioo** is a business-modelling SaaS: three-statement forecasts, metrics and scenarios. One engineer with an AI assistant is building it as a **side project**. It is Bangladesh-first (BDT, lakh/crore, Bangladesh tax and VAT) and also global.

## Already decided: do not reopen
- **The engine is generic, and templates are configurations of it.** V1 templates: SaaS (flagship), Blank, **Supershop/retail** and Services/agency. Hospital and other templates come after V1.
- **Manual-first.** All maths is deterministic engine code from a verified formula catalogue. The AI only changes input values, switches components on or off, and adds or removes items of types already in the model. It never writes formulas or creates structure, so the template ships every slot (branches, categories, payment channels).
- **First screen:** chat-first, plus a "Fill it in myself" manual form.
- **IFRS for SMEs** in V1.
- **Reference-first.** Every rule must cite an authoritative source; unsourced items are UNVERIFIED and never ship as defaults.
- **Module 1 decisions are accepted:**
  - stock is planned by category in money by default, with item units optional (FD-35);
  - one list (dimension) per line;
  - the BD festival bonus is on (up to one month's basic after a year of service);
  - rounding matches Excel;
  - a funding-gap line, never negative cash.
- **Bangladesh VAT:** monthly returns and settlement (restored by the 14 Oct 2026 ordinance). The 4% VAT turnover-tax regime applies to turnover of ৳30–50 lakh. Turnover (income) tax applies when receipts are ≥ ৳50 lakh.
- **DSCR:** Bangladesh Bank form, EBITDA ÷ (interest + principal due).

---

# THE SPEC (M03: Supershop/retail template)

# Requirements Module 3: the Supershop / retail template

| | |
|---|---|
| **Status** | Draft revision 1, for founder approval. Multi-AI review (D14) follows |
| **Date** | 2026-10-23 |
| **Module** | 3 of 14 (a V1 template, D11) |
| **Owner** | Founder (signs). Prepared by the lead product analyst (Claude) |
| **Binding decisions** | `DECISIONS.md`, latest entries first: D2 revised (generic engine; templates are configurations), D9 (manual-first; the AI only sets values, switches things on or off and adds instances of types already present), D10 (chat-first first run with "Fill it in myself"), D11 (Supershop/retail is a V1 template), D12 (all 24 Module 1 decisions accepted, including FD-18, FD-30, FD-31, FD-33, FD-35, FD-36), D13 (side project: lean V1, every item tagged), D14 (multi-AI review). Reference-first: no invented financial logic or benchmark |
| **Engine** | `requirements/M01-engine.md` **revision 5** (2026-10-22). This module only *configures* M01 primitives: component types, value specs, one dimension per instance (FD-30), declared slots and posting rules. Anything the template needs that M01 lacks is listed in §12.1 ("Engine gaps for M01"), never invented here. M01 was not edited by this module; **M01 revision 6 (2026-10-23) folded in EG-R01 to EG-R11 (as EG-18 to EG-28) and resolved the eleven G2 findings of §10.5**, and the texts of §3.4, §10 and §12.1 were aligned with it |
| **Structure** | Mirrors `requirements/M02-saas-template.md` (drafted against revision 1; revision 2, which adds EG-14 to EG-17, landed while this module was being written and changes none of the structure used here). M02 was not edited. Lessons from its first review (`reviews/M02-review-1.md`) are applied here: one question per turn, honest answer counts, no double counting between snapshot and itemised lines, break-even caveats on fixes that depend on demand, stage-aware thresholds, one policy set per signal, and a smaller MUST surface |
| **Formula sources** | `formulas/FORMULA-CATALOGUE.md`; `formulas/sources-D-E-F-J.md` (inventory and working capital F, tax E, loans D, ratios and payback J), `formulas/sources-B-C-H.md` (revenue B, costs and people C), with their CONFIRMED / CORRECTED / CONFLICT verdicts. Where a source corrected the catalogue, the corrected rule is used |
| **Product sources** | `competitors/brixx.md` (stock purchase methods, write-off, VAT), `competitors/liveplan.md` (months on hand, minimum order, inventory turnover), `competitors/ai-plan-generators.md` (question order, "I don't know" patterns), `research/seg-market-bd.md` (MFS and gateway landscape, FX). New web sources read for this module are listed in §5 with access date 2026-10-23 |
| **Old engine** | The PoC (`healthbuddy-calculator`) had no retail inputs, so there is no PoC-to-input map in this module (§13.3) |
| **Design references** | `docs/design/finioo/system/project/components` (component names in §7) |
| **Not** | Tax, legal, accounting or lending advice. No benchmark in this file is a promise about any shop |

---

## How to read this

**Citation format** (same as M01 and M02): `[catalogue ID · verdict · source]`, for example `[F-09 · CORR · CFA Institute ratio list]`. Verdicts: **CONF** confirmed, **CORR** corrected (the corrected rule is used), **CONFLICT** (a founder decision exists), **NA-E** engine convention or plain arithmetic (proved by tests, not by a citation), **NA-U** an outside authority should exist but none was found (marked **UNVERIFIED**), **NEW** a primitive with no catalogue entry yet.

**Scope tags** (same as M01 and M02; every requirement carries one):

| Tag | Meaning |
|---|---|
| **[MUST]** | The Supershop template cannot ship without it. Never cut |
| **[SHOULD]** | Built in V1 only if the D13 re-cut keeps it. First to cut. A stated fallback ships instead |
| **[LATER]** | V1.x or later. Listed so the template data leaves room |

**IDs used only in this module.** Because M02 is being revised in parallel and may take the next numbers in the shared sequences, this module uses **module-scoped IDs**. M01's next revision renumbers them into the global sequences when it folds them in (as it did for M02's EG-01 to EG-13).

| ID form | Meaning |
|---|---|
| `M03-<section>.<n>` | A requirement of this module |
| `SH-<group><nn>` | A template input (§4). Groups: B business basics, S sales and branches, M margins and pricing, I inventory, P payments and collections, W suppliers, T team, O operating costs, K capex and branch set-up, F financing and cash, Z tax, H opening balances and actuals |
| `RB-<nn>` | A retail benchmark library entry (§5). Kept apart from M02's `BM-` entries |
| `Q<nn>`, `Q<nn>b` | An interview question and its follow-up (§8) |
| `RT-<NAME>` | A retail detector (§9) |
| `FD-R<nn>` | A founder decision of this module (§11); global FD numbers are assigned on acceptance |
| `EG-R<nn>` | An engine gap handed to M01 (§12.1) |
| `P3B-R<nn>` | A Phase-3b source still needed (§12.4) |
| `T-M03-<nn>` | A template test (§10.4) |

**The "AI" column in §4** (D9: the AI only sets values and toggles; identical to M02):

| Code | Meaning |
|---|---|
| **P** | The AI may **propose** a value when the founder says "I don't know": from the benchmark library first, then live web research, always with source, range, region fit and date (§8.4). It applies the value only when the founder accepts it or asks it to decide |
| **F** | A **founder fact** (cash, last month's sales, a salary, the rent). The AI may enter it from the founder's words or an uploaded document, never from research |
| **D** | **Derived** deterministically from other answers by the interview's answer mapper (for example cover days = stock value ÷ daily cost of sales), shown with provenance `derived` and the arithmetic |
| **—** | Not a value the AI sets (an attestation, a structural choice, or a setting fixed by the template) |

**Two Bangladesh number words used throughout:** 1 lakh = 1,00,000; 1 crore = 1,00,00,000. Amounts are written in South Asian grouping, as the product displays them (M01 §19).

---

## 0. Summary, V1 scope and build gating

### 0.1 Summary

1. **One retail template, two presets.** "Single shop" and "Multi-branch" are presets of one template. A preset only switches branch items on or off and sets labels, so changing later is a reversible toggle batch (FD-R01). Selling online is a switch on top of either preset **[SHOULD]**.
2. **Branch is the one dimension; each category is its own line.** FD-30 allows one dimension per line. The template uses `branch` as that dimension on every branch-level line (sales, stock, staff, rent, utilities, payment fees, branch capex), and ships each product category as its own pair of lines: a sales line (`revenue.direct`) and a stock line (`cost.inventory`, value mode). A shop can then see sales, margin and stock by category *and* by branch without a second dimension, and per-branch profit and payback come from the shared dimension (FD-R02).
3. **The template ships every slot the AI may need.** The AI cannot create dimension items or lines (FD-33). So the template ships 10 branch items plus an online item, 8 category pairs (grocery, fresh, packaged FMCG, household, personal care, other, two spares), 3 key-item pairs in units mode **[SHOULD]**, a fixed list of 7 payment channels (cash, card, mobile wallet/QR, online gateway, cash on delivery, customer credit, other), spare cost lines, and pre-wired loan, credit-line and capex lines. Most ship **switched off**.
4. **Stock by category in money is the default** (FD-35, D12): "Grocery: sales ৳20 lakh a month, margin 15%, 30 days of stock". Units mode with FIFO is offered for a few key items **[SHOULD]**.
5. **No unsourced numbers.** Business inputs ship **blank and required** unless a cited source supplies a value. The only numbers the template fills are definitional constants, decided engine defaults (horizon 60 months, FD-28; festival bonus k = 1.0, FD-18) and rule-pack values (BD VAT 15%, company tax 27.5%, turnover tax 1%). Retail benchmarks found so far are **US-only**; they appear as labelled context bands beside inputs, never as defaults (§5).
6. **Snapshot first, then itemise, with no double counting.** Four money answers (cash, last month's sales, margin, monthly running cost) give monthly profit, **break-even monthly sales** and a 12-month cash path after **five answers** (the first is one tap). Itemised cost lines are filled one question at a time but switch on **together, in one batch**, which also switches the snapshot cost line off (M03-3.7). No month ever counts both.
7. **One input catalogue for both paths.** The chat interview (16 core questions, one question per turn, up to 8 follow-ups) and the "Fill it in myself" form fill the same ~90 inputs (§4) through the same operations.
8. **Retail metrics come from M05's registry.** The template displays gross margin by category (realised, after shrinkage), markup and margin side by side, inventory turnover and days, DSO, DPO and the cash conversion cycle (CFA definitions), break-even sales (ACCA), branch contribution and payback, average basket and sales per square foot **[SHOULD]**, the lowest cash point, and a lender-style DSCR on Bangladesh Bank's definition (§6).
9. **The hero number is the lowest cash in the next 12 months and its month** for every purpose in the MUST scope; purpose-specific heroes (minimum DSCR for a bank loan, branch payback for a new branch) are **[SHOULD]** (FD-R03).
10. **Nine retail detectors** (§9): low cash, the Eid cash squeeze, stock-out and overstock, supplier credit against stock and collections, margin, the VAT registration threshold, the income turnover-tax threshold, new-branch payback and a DSCR check. Every fix is input changes or toggles only, simulated by the engine, and fixes that depend on customer response carry a break-even caveat. Seven are MUST (two of them only in part); RT-CCC and RT-BRANCH-PAYBACK are SHOULD, with their metrics on Home as the fallback.
11. **G2-V is this template's configuration** (§10): M01's value-mode Supershop golden model maps onto the Single-shop preset input by input. G2 (units mode) maps through the key-item slots **[SHOULD]**. A branch variant, **G2-VB**, is specified with hand-checked values **[SHOULD]**. Eleven consistency findings were reported to M01; M01 revision 6 resolved all eleven (and found a twelfth, F-12), with the outcomes in §10.5.
12. **Twelve founder decisions** (FD-R01 to FD-R12) and **eleven engine gaps** (EG-R01 to EG-R11; six MUST, of which four are clarifications), folded into M01 revision 6 as EG-18 to EG-28.

### 0.2 V1 scope at a glance

| Area | [MUST] | [SHOULD] | [LATER] |
|---|---|---|---|
| Presets | One template; Single shop and Multi-branch presets; purpose (Bank loan, New branch, Run the shop) | Online selling switch (the `online` branch item) | Franchise, wholesale-only and pharmacy sub-presets |
| Structure | `branch` dimension with 10 items; 8 category pairs in value mode | 3 key-item pairs in units mode (G2 path) | Category × branch × item; a second dimension (FD-30 b) |
| Sales | Net sales per category per branch (any value spec), growth, dated Eid uplift (EG-R03) | Transactions × basket driver (EG-R05); sales per sq ft | Returns on category lines (online) |
| Stock | Gross margin, cover days, shrinkage, supplier terms per category; pre-Eid cover step | Forward cover (EG-R04); minimum order value; supplier terms by date (EG-R08) | Consignment stock; weighted average in units mode |
| Payments | Fixed list of 7 tender channels with shares, fee, settlement lag (EG-R01); customer credit with bad debts | Cash-on-delivery courier fee and remittance | Per-transaction fixed fees on retail channels |
| Costs | Store staff by role and branch; festival bonus; rent (incl. an advance adjusted against rent); utilities fixed and per sales; generator; head-office lines; spares | Refundable deposits (M01 SHOULD); inflation by year; delivery costs | PF, gratuity, WPPF (FD-31) |
| Capex and branches | Fit-out, refrigeration, POS/IT, generator per branch; capitalisation threshold; "New branch" scenario | Vehicles | Landed cost of imported equipment |
| Financing | Opening cash and capital; existing loans; CC/overdraft line with sweep; planned loan in a "New loan" scenario; owner drawings or dividends | Loan fees by effective interest (M01 SHOULD) | Islamic financing labels |
| Tax | BD estimate pack (company) or tax bands (proprietorship, FD-36); retail VAT regime choice with no default; turnover tax; manual advance tax | Notified VAT turnover-tax amounts and four-month periods (EG-R07) | VDS/TDS withholding |
| AI | Interview plan, "I don't know" handling, 7 MUST detectors (RT-STOCK and RT-MARGIN in part) | RT-CCC, RT-BRANCH-PAYBACK, the benchmark parts of RT-STOCK and RT-MARGIN; bulk "you decide the rest" | Proactive monthly digest |
| Tests | G2-V via the template; preset round-trip; no-unsourced-default lint; answer-mapper vectors; snapshot-to-itemised total check | G2 via key items; G2-VB | — |

### 0.3 Build stages

Dates are not commitments (D13). Each M03 stage rides on an M01 stage. M01 §0.3 puts the inventory, BD tax and VAT MUST parts in its Stage 3.

| Stage | What is built | Needs (M01) | Exit test |
|---|---|---|---|
| T1 Template data | The template document (§3), presets, wiring presets, the input catalogue's metadata (§4) | M01 Stage 3 and EG-R01, EG-R02, EG-R03, EG-R06, EG-R07 | T-M03-01 to T-M03-04 |
| T2 Manual form | "Fill it in myself" sections (§8.6) | M11/M06 form shell | The founder fills G2-V by hand in under 30 minutes |
| T3 Interview | Question plan, answer mapper, proposal cards (§8) | AI layer after the manual path (D9) | T-M03-05, T-M03-07 |
| T4 Detectors | The 9 retail detectors (§9) | M05 metrics, M07 pipeline | One vector per detector |
| T5 Variants | G2 via key items, G2-VB (§10) | M01 Stage 3 | T-M03-06, T-M03-08 **[SHOULD]** |

---

## 1. Who it is for, and the jobs

### 1.1 Segments

D2 revised names "a supershop" and "a solo shopkeeper" as businesses the engine must model; D11 makes Supershop/retail a V1 template. Three segments:

| Segment | Typical shape (illustrative, not a benchmark) | Legal form and tax | Preset |
|---|---|---|---|
| **R1 Supershop or grocery chain**, 1 to n branches, Bangladesh | Several categories (grocery staples, fresh, packaged FMCG, household, personal care), cash, card and wallet payments, supplier credit, a CC or overdraft line for stock, Eid peaks, bank loans for new branches | Usually a limited company: BD estimate pack, VAT-registered (turnover above ৳50 lakh `[E-24 · CORR]`), income turnover tax once receipts reach ৳50 lakh `[E-12 · CORR]` | Multi-branch (or Single shop for the first outlet) |
| **R2 Small retail shop or solo shopkeeper** | One shop, two to four categories or just "all goods", mostly cash and wallet, owner works in the shop and takes money out | Often a proprietorship: tax bands entered by the user (FD-36), the "proprietorship on the company pack" warning (M01 §4.8.3); VAT either unregistered, VAT turnover tax (4% for ৳30–50 lakh, E-24) or registered | Single shop |
| **R3 Retail with online sales (light)** | A shop or chain that also takes orders online or by phone with home delivery; online gateway and cash on delivery; delivery cost per order | As R1 or R2 | Either preset with the online switch **[SHOULD]** |

Pure e-commerce marketplaces, wholesale distributors, pharmacies (MRP and DGDA rules, catalogue K-17 [GAP]) and restaurants are **out of scope** for this template; they can be built in Blank.

### 1.2 Jobs and the deliverables the template feeds

Jobs are written as "when…, I want to…". The template supplies the inputs; other modules own the outputs.

| Job | Deliverable | What the template supplies | Output owner |
|---|---|---|---|
| RJ-1 **Get a bank loan** for expansion or working capital | A loan pack (watermarked "Draft for review by your CA/banker", R5): statements, DSCR, loan schedule, stock and working capital | Existing loans, the planned loan in the "New loan" scenario, EBITDA drivers, the BB DSCR definition (FD-R08), the founder's covenant | M11 (pack), M05 (DSCR), M09 (schedules) |
| RJ-2 **Decide on a new branch** | A new-branch case: set-up cost, opening stock, ramp, branch contribution, payback | A switched-off branch item, its set-up capex, rent, staff, opening month, expected sales (as a % of an existing branch), the "New branch" scenario | M05 (payback), M08 (scenario compare), M11 |
| RJ-3 **Plan stock and the cash cycle** | Stock by category, purchases, supplier payables, cash conversion cycle | Cover days, margins, shrinkage, supplier days, tender mix and settlement lags | M05, M07 (RT-STOCK, RT-CCC) |
| RJ-4 **Set prices and protect margin** | Margin by category, markup and margin side by side, break-even sales | Gross margin per category, pricing rule for key items, payment fees, shrinkage, the "prices capped by printed MRP" flag | M05, M07 (RT-MARGIN) |
| RJ-5 **Plan staffing** | Staff cost by branch and role, festival bonus accrual and payments | Store staff by role and branch, basic share, festival months, increments | M05, M11 |
| RJ-6 **Survive the Eid cash peak** | A month-by-month cash plan through each festival: stock build, supplier payments, festival bonus, CC headroom | Dated Eid uplift, pre-Eid cover step, festival bonus months, the CC line | M05 (cash low point), M07 (RT-EID-CASH) |
| RJ-7 **Get a number I don't know** | Sourced proposals | The benchmark library (§5) and each input's proposal rule (§4) | M06 |
| RJ-8 **Track the month** | Plan vs actual by category and branch | Actuals mapping targets (SH-H03) | M10 |

### 1.3 Out of scope for this module

Metric formulas (M05), the interview engine and research tools (M06), the recommendation pipeline (M07), sensitivity and scenario compare (M08), loan maths beyond M01 and DSCR packs (M09), actuals import (M10), packs and exports (M11). This module says *which* of their pieces the retail template uses, with which inputs and thresholds.

---

## 2. Template variants and how the template configures itself

### 2.1 The options

| Option | What it means | For | Against |
|---|---|---|---|
| **(a) One template, two presets plus an online switch** (recommended) | One "Supershop / retail" template document. A preset is a saved batch of `toggle_dimension_item`, `toggle_component` and `rename` operations | One golden model (G2-V) plus variants; a single shop that opens a second branch only switches an item on; the AI may apply presets (toggles are allowed, FD-33) | The template document carries 11 branch items and 8 category pairs |
| (b) Separate "Small shop" and "Supershop chain" templates | Two documents | A simpler first screen for a solo shopkeeper | Two golden models; a shop that grows into a chain must rebuild by hand, because the AI cannot add branch items or lines (FD-33) |
| (c) One template, no presets | Everything visible | Least build | 11 branch switches and 8 categories on a solo shopkeeper's first screen |

**Recommendation: (a)** (FD-R01). FD-33 already forces the superset; presets only choose what is on.

### 2.2 How branches and categories are arranged (FD-R02)

FD-30 (accepted, D12) allows **one dimension per line**. A retail plan needs two breakdowns, category and branch. The template resolves this as follows:

| Choice | How it works | Result |
|---|---|---|
| **(a) Branch is the dimension; each category is its own line** (recommended) | Every branch-level line carries `dim = branch`. Each category is a pair of instances, `sales.<cat>` and `stock.<cat>`, both with `dim = branch` | Category × branch sales, stock and margin without a second dimension; per-branch profit and payback are the sum of every line's branch item; switching on a branch is one `toggle_dimension_item` the AI may do |
| (b) Category is the dimension; each branch is a copy of the whole set of lines | `dim = category` on sales and stock; branches are pre-shipped blocks of instances | Matches M01's wording "value mode runs per category item", but needs ~10 × 15 pre-shipped instances and gives no single branch list |
| (c) No branches in V1 | Category dimension only | Leanest, but drops RJ-2 (new branch), a core job |

**Recommendation: (a).** It needs one M01 clarification (EG-R02): inventory, people, asset and deposit components accept any one dimension, and their slots match by item (M01-2.9).

### 2.3 The answers that pick the preset

The preset comes from Q06 ("How many branches do you run today?"). The answer mapper (M06) is deterministic; the founder can change the result with one tap (`SegmentedControl`).

| Question (plain words) | Answers | Sets |
|---|---|---|
| How many branches (shops) do you run today? | 1 / a number up to 10 / "more than 10" | 1 → Single shop (`br_01` on). n → Multi-branch, `br_01`…`br_0n` on. More than 10 → Multi-branch with 10 on, and the receipt names the manual control "Add branch" (FD-33) |
| Do you also sell online or by phone with home delivery? (Q06b, asked only if the founder mentions it, or from the description) | Yes / No | `online` item on **[SHOULD]** |
| Is the shop open yet? (from Q03: "not open yet") | Trading / Not open yet | Pre-opening branch: snapshot questions replaced by the New-branch questions (§8.2 branching) |

### 2.4 Preset matrix

Legend: **●** planned-on (switched on as soon as its required inputs are filled, §3.2), **○** offered (in the model, switched off, shown under "Add"), **—** hidden in this preset's form (still in the model and switchable).

| Template part | Single shop | Multi-branch | Tag |
|---|---|---|---|
| Branch item `br_01` (renamed "Main shop") | ● | ● | **[MUST]** |
| `br_02` … `br_10` | — | ● for the number answered, ○ for the rest | **[MUST]** |
| `online` item | ○ | ○ | **[SHOULD]** |
| Category pairs named by the founder (Q07) | ● | ● | **[MUST]** |
| Other category pairs, two spares | ○ | ○ | **[MUST]** |
| `cat_other` renamed "All goods" (when the founder gives no split) | ● | ● | **[MUST]** |
| Key items `item_1` … `item_3` (units mode) | ○ | ○ | **[SHOULD]** |
| Store staff (`people.store_staff`) | ● | ● | **[MUST]** |
| Head-office staff (`people.head_office`) | — | ○ | **[MUST]** |
| Branch costs (rent, utilities, generator) | ● | ● | **[MUST]** |
| Head-office cost lines | ○ | ○ | **[MUST]** |
| Payment channels: cash | ● | ● | **[MUST]** |
| Card, mobile wallet/QR, customer credit, other | ○ (on when a share > 0) | ○ | **[MUST]** |
| Online gateway, cash on delivery | — | — (shown when `online` is on) | **[SHOULD]** |
| CC / overdraft line | ○ | ○ | **[MUST]** |
| "New branch" scenario | ○ | ○ | **[MUST]** |

### 2.5 Purpose

Purpose is model metadata (M11 owns the field, as in M02 O-M02-03); changing it changes no input.

| Purpose | Who | Home leads with | Leading detectors |
|---|---|---|---|
| **Bank loan** (RJ-1) | R1, R2 asking a bank for a term loan or a CC limit | MUST: lowest cash in 12 months (hero), with minimum DSCR as the first KPI card. SHOULD: DSCR as the hero (FD-R03) | RT-DSCR, RT-CASH-LOW, RT-EID-CASH, RT-CCC |
| **New branch** (RJ-2) | R1, or an R2 shop opening its second outlet | MUST: lowest cash in 12 months (hero), with branch payback as the first KPI card. SHOULD: payback as the hero | RT-BRANCH-PAYBACK, RT-CASH-LOW, RT-DSCR |
| **Run the shop** (RJ-3 to RJ-6) | Anyone planning the year | Lowest cash in 12 months and its month | RT-CASH-LOW, RT-EID-CASH, RT-STOCK, RT-MARGIN, RT-VAT-REG |

---

## 3. The component configuration

### 3.1 Rules for the template document

| Requirement | Rule |
|---|---|
| M03-3.1 **[MUST]** | The Supershop template is a Blank model plus one saved operation batch (M01 §4.12): set model settings, create the `branch` dimension and its 11 items, instantiate the components in §3.4 with `dim = branch` where stated, create the template's custom inputs (§3.4, "Drivers and KPIs"), set wiring presets (§3.5), set definitional constants (§3.3) and create the scenarios in §3.6. Instantiating it is undoable like any batch (M12) |
| M03-3.2 **[MUST]** | **No business number without a source.** Every `template_default` value carries an `RB-` ID with status VERIFIED or POLICY (§5), or is a definitional constant (§3.3), an M01 engine default already decided (D12), or a rule-pack value. A lint over the template data fails CI otherwise (T-M03-03) `[M01-7.16 · NA-E]`. US-only benchmarks (RB-01 to RB-04) are context bands and may **never** be a `template_default` |
| M03-3.3 **[MUST]** | **Switch on with the last required value.** A component or a branch item is switched on in the same batch that fills its last required input, never before (M01-7.15a, EG-04), so nothing is silently zero. This applies to the form and to the interview |
| M03-3.4 **[MUST]** | **Presets are toggles.** Applying or changing a preset is a batch of `toggle_dimension_item`, `toggle_component` and `rename` operations. It never deletes inputs: values typed into a branch or category that is then switched off are kept and come back when it is switched on |
| M03-3.5 **[MUST]** | **Every slot the AI might need ships in the model** (FD-33): 11 branch items, 8 category pairs, 3 key-item pairs **[SHOULD]**, the 7 payment channels (EG-R01), spare cost lines, loan and CC lines, and capex lines per branch. Spare items and lines may be renamed and switched on by the AI |
| M03-3.6 **[MUST]** | **Wiring comes from the template.** Every declared slot and link in §3.5 is preset, so an instance the AI adds of a type already present is wired by M01-9.12 rule (1). A category's stock line always reads its own sales line; this is never re-wired by a non-manual actor |
| M03-3.7 **[MUST]** | **Snapshot lines and no double counting.** Three labelled snapshot lines exist only to give a first number before the detail is known: `sales.snapshot` ("last month's sales held flat until you split them"), `cogs.snapshot` ("goods cost at your stated margin") and `opex.snapshot` ("your total monthly running cost until you itemise it"). (a) **Sales:** category sales lines switch on in one batch, which switches `sales.snapshot` and `cogs.snapshot` off. (b) **Costs:** itemised cost lines (store staff, rent, utilities, generator, other lines) are filled question by question but stay *planned-on* until the founder finishes the costs block (Q13) or presses **Switch on costs** in the form; that single batch switches every filled cost line on and `opex.snapshot` off, and the `ChangeCard` shows the old and new monthly totals side by side. Until then the snapshot total is used and the card says "itemised so far: ৳X; using your total of ৳Y until you finish". (c) If the founder leaves the costs block unfinished, the founder later chooses "keep my total" or "use the itemised lines"; no remainder is computed silently. T-M03-07 proves that no month ever contains both the snapshot cost and an itemised cost (fixes the M02 review #1 defect for this template) |
| M03-3.8 **[MUST]** | **Cost lines claim no input VAT unless marked.** Operating cost lines are entered at the amount paid and carry `input VAT: none` until the founder marks a line "VAT charged and creditable" (with its rate). Labelled "amount as paid; no VAT credit assumed" (FD-R10). Stock purchases follow the VAT regime instead (§3.7) |
| M03-3.9 **[MUST]** | **Category margins are entered before shrinkage.** The margin input (SH-M01) is the shelf margin, `GM% = 1 − cost ÷ net price` `[NEW F-16 · NA-E]`; the displayed gross margin is realised after shrinkage and payment fees are shown separately (§6). Both are labelled so the founder never compares one with the other |

### 3.2 States of a template part

| State | Meaning |
|---|---|
| **Off, offered** | In the model, posts nothing, inputs may be blank |
| **Planned-on** | Off until its required inputs are complete; the form shows it as a section to fill and the readiness meter counts it |
| **On** | Posts. All required inputs are filled |

A branch item has the same three states: an item that is off contributes 0 on every line (M01-7.15a).

### 3.3 Model settings, the `branch` dimension and definitional constants

**Model settings**

| Setting | Template value | Source |
|---|---|---|
| Functional currency | Blank, required (SH-B03); BDT pre-selected when the browser location is Bangladesh, founder confirms | M01 §4.12 |
| Start month | Derived: the month after today, provenance `derived`, shown on the `ChangeCard` (M02 review #16 lesson) | M01 §4.12 |
| Horizon | 60 months | FD-28 (D12) |
| Fiscal calendar | `bd_statutory` (July–June, with the FY2028-29 change banner) for BDT models, `calendar_jan_dec` otherwise | M01-3.12, M01-3.13 (D12) |
| Framework | IFRS for SMEs | FD-27 (D12) |
| Tax pack | BD estimate pack for a Bangladeshi company; generic pack with bands for a proprietorship or partnership (FD-36), with the proprietorship warning if the company pack is used | M01-4.17, §4.8.3 |
| Minimum cash | Blank, optional (SH-B09). Blank means the low-cash check uses zero | M01 §6.10 |
| Default cash timing | Engine default (costs paid and sales collected in the month), shown in the receipt | M01-4.11a |

**The `branch` dimension (11 items)** (user-defined list made by the template, M01-2.8; AI may switch items on, FD-33)

| Item slug | Label (renameable) | State in the template | Notes |
|---|---|---|---|
| `br_01` | Main shop | Planned-on | Every branch-level line has values for it |
| `br_02` … `br_10` | Branch 2 … Branch 10 | Off | Switched on by the preset (Q06) or in the "New branch" scenario. An 11th physical branch is added by hand ("Add branch") |
| `online` | Online orders | Off **[SHOULD]** | Treated as a branch with its own sales, stock (labelled "online stock held separately: simplification"), tender mix (online gateway, cash on delivery) and delivery cost |

**Category pairs (8)** `[B-07 · NA-E]`, `[F-10 · CONF · IAS 2.9, 25, 34]`

| Slug root | Label (renameable) | Typical contents (help text only) |
|---|---|---|
| `cat_grocery` | Grocery staples | Rice, flour, lentils, oil, sugar, spices |
| `cat_fresh` | Fresh | Fruit, vegetables, fish, meat, dairy, bakery |
| `cat_fmcg` | Packaged food and drinks | Snacks, beverages, packaged foods |
| `cat_household` | Household | Cleaning, kitchenware, paper goods |
| `cat_personal` | Personal care | Toiletries, cosmetics, baby care |
| `cat_other` | Other (or "All goods") | Everything else, or the whole shop when no split is given |
| `cat_spare_1`, `cat_spare_2` | Spare category | For electronics, stationery, clothing, pharmacy counter, etc. |

The contents column is help text, not data. Category labels may carry Bangla labels (`label.bn`) **[SHOULD]**.

**Payment channels (7, fixed list, EG-R01)** `[C-14 · NA-E]`, `[F-01 · NA-E]`, `[F-02 · NA-U]`: `cash`, `card` (card at the till), `mfs_qr` (bKash, Nagad, Rocket and other wallets, Bangla QR), `online_gateway` **[SHOULD]**, `cash_on_delivery` **[SHOULD]**, `customer_credit` (account customers, offices), `other`. A channel with share 0 is off. Labels are renameable ("bKash" for `mfs_qr`). Settings per channel: fee rate, fee charged by the provider or withheld from the settlement, settlement lag in days (converted by F-02's days-to-weights rule), and whether VAT is charged on the fee. **No fee or lag value ships** (§5, FD-R06).

**Definitional constants**

| Constant | Value | Why it needs no benchmark |
|---|---|---|
| `cash` channel fee and lag | 0 and same day | Cash taken at the till is cash |
| Festival bonus k | 1.0 × basic per festival (legal maximum) | FD-18 (D12), `[C-26 · CORR · Labour Rules 2015 r.111(5)]` |
| BD statutory employer burden | 0% (itemised items only) | `[C-23 · CONF · PwC]` (RB-11) |
| VAT standard rate | 15% (rule pack, SECONDARY-VERIFIED) | `[E-19 · CONF · VAT Act s.15(3)]` |
| Turnover tax, VAT registration and VAT turnover-tax thresholds | Rule-pack parameters | `[E-12 · CORR]`, `[E-24 · CORR]` |

### 3.4 Component instances

Columns: **Dim** = `branch` or none. **S · M** = state in the Single shop and Multi-branch presets (● / ○ / —, as §2.4).

| Slug | M01 type | Dim | Items, rows, mode | S · M | Required inputs when on | Tag |
|---|---|---|---|---|---|---|
| **Snapshot (L1 only)** | | | | | | |
| `sales.snapshot` | `revenue.direct` (constant) | — | Last month's sales held flat, labelled; VAT status "not set yet" until Q16b | ● · ● until replaced | SH-B11 | **[MUST]** |
| `cogs.snapshot` | `cost.percent`, function cost of sales | — | `(1 − margin) × sales.snapshot` | ● · ● until replaced | SH-B12 | **[MUST]** |
| `opex.snapshot` | `opex.fixed` | — | Total monthly running cost, labelled | ● · ● until itemised | SH-B13 | **[MUST]** |
| **Sales and stock by category** | | | | | | |
| `sales.<cat>` (8) | `revenue.direct` | branch | Net sales per branch per month; any value spec (constant, growth, seasonal index, step, grid) plus the dated uplift (EG-R03); amount basis incl. or excl. VAT (EG-R06); tender mix (EG-R01) | Named ones ● | SH-S05, SH-S06, SH-P01; SH-P02 for each channel with share > 0 (the channel settings are stored on each sales line, M01-4.35; the form writes one entry to every line of the branch item with one bulk `set_inputs`) | **[MUST]** |
| `stock.<cat>` (8) | `cost.inventory`, **value mode** | branch | Retail method per branch item: COGS = net sales × (1 − GM%); target closing = cover days × COGS ÷ D(t); shrinkage % of net sales at cost; supplier terms | Paired with its sales line | SH-M01, SH-I01, SH-I02 (fresh), SH-W01, SH-H02 (if trading) | **[MUST]** |
| `sales.item_<n>` (3) | `revenue.unit_sales` | branch | Units × price (entered, markup or margin pricing); sales cap at stock; returns | ○ · ○ | SH-S13 | **[SHOULD]** (fallback: value mode only) |
| `stock.item_<n>` (3) | `cost.inventory`, **units mode** (FIFO) | branch | Months of cover with minimum order, shrinkage basis, opening layers; the mixed-mode guardrail (M01 §4.2.1) fires when used with value mode | Paired | SH-S13 | **[SHOULD]** |
| **Cost of sales** `[C-01 · CONF · IAS 1.103]` | | | | | | |
| `cogs.payment_fees` | `cost.payment_fees` | branch | Fee rate × collections per channel of every `sales.*` line; withheld or charged per channel (EG-R01), reading the settings stored on each sales line (M01-4.35); function cost of sales | ● when any card, wallet, gateway or COD share > 0 | SH-P02 | **[MUST]** |
| Shrinkage | inside `stock.<cat>` (`write_down_inventory`, function cost of sales) | branch | — | — | SH-I02 | **[MUST]** |
| **People** | | | | | | |
| `people.store_staff` | `people.team`, group roles | branch | Rows: store manager, cashier, floor staff, fresh section, security and cleaning, delivery, spare role; headcount per branch item, monthly gross, start; BD festival bonus on for BDT models; function sales and marketing (selling costs, as the other branch costs; matches M01 G2's functions) | ● · ● | SH-T01, SH-T04 | **[MUST]** |
| `people.head_office` | `people.team`, roster | — | Named rows: owner-manager (if salaried), accounts, buyer, IT, spare | — · ○ | SH-T02 | **[MUST]** |
| **Operating costs** (function sales and marketing for branch costs, labelled "selling costs"; general and administrative for head office; classification is a presentation choice, `[G-06 · CONF · IAS 1.99, 104]`) | | | | | | |
| `opex.rent` | `opex.fixed`, day-weighted option, paid-in-advance option | branch | Monthly rent; quarterly or yearly in advance if the landlord asks | ● · ● | SH-O01 | **[MUST]** |
| `opex.rent_advance` | `opex.fixed`, paid in advance (one-off amount spread over the months it covers) | branch | An advance the landlord adjusts against rent (for example 12 months' rent recovered over 24 months) | ○ · ○ | SH-O02 | **[MUST]** |
| `asset.rent_deposit` | `asset.deposit` | branch | A refundable security deposit | ○ · ○ | SH-O03 | **[SHOULD]** (fallback: opening balance only, M01 §4.5.1) |
| `opex.utilities_fixed` | `opex.fixed` | branch | Electricity base, water, internet, service charge | ● · ● | SH-O04 | **[MUST]** |
| `opex.utilities_variable` | `opex.percent` of the branch's total net sales (lag 0) | branch | Electricity that rises with trading (refrigeration, longer hours) | ○ · ○ | SH-O05 | **[MUST]** |
| `opex.generator` | `opex.fixed` | branch | Generator fuel and maintenance | ○ · ○ | SH-O06 | **[MUST]** |
| `opex.delivery` | `opex.percent` of the `online` item's sales, or `opex.fixed` | branch (online only) | Delivery and packaging | — · — | SH-S14 | **[SHOULD]** |
| `opex.branch_other_1`, `_2` | `opex.fixed` | branch | Spare branch lines (security contract, cleaning, licence renewal) | ○ · ○ | SH-O10 | **[MUST]** |
| `opex.marketing` | `opex.fixed`, function sales and marketing | — | Leaflets, signage, social media, opening promotions | ○ · ○ | SH-O07 | **[MUST]** |
| `opex.admin` | `opex.fixed` | — | Trade licence, accounting, audit, legal, insurance; paid-in-advance option | ○ · ○ | SH-O08 | **[MUST]** |
| `opex.ho_other_1`, `_2` | `opex.fixed` | — | Spare head-office lines | ○ · ○ | SH-O10 | **[MUST]** |
| **Capex** `[D-01 · CONF · IAS 16.7]`, `[D-03 · CONF]` | | | | | | |
| `capex.fitout` | `asset.ppe`, furniture and fittings | branch | Shelving, counters, interior | ○ · ○ (● in "New branch") | SH-K01 | **[MUST]** |
| `capex.refrigeration` | `asset.ppe`, plant and machinery | branch | Chillers, freezers, cold room | ○ · ○ | SH-K02 | **[MUST]** |
| `capex.pos_it` | `asset.ppe`, IT equipment | branch | POS terminals, computers, CCTV | ○ · ○ | SH-K03 | **[MUST]** |
| `capex.generator` | `asset.ppe`, plant and machinery | branch | Generator or IPS | ○ · ○ | SH-K04 | **[MUST]** |
| `capex.vehicle` | `asset.ppe`, vehicles | — | Delivery van or motorbike | ○ · ○ | SH-K05 | **[SHOULD]** |
| `asset.existing` | `asset.existing` | branch | Equipment held at the start | ○ · ○ | SH-H01 | **[MUST]** |
| **Financing** | | | | | | |
| Opening equity | Opening balances (M01 §6.7) | — | Share capital (company) or owner capital (proprietorship) | ● · ● | SH-F02 | **[MUST]** |
| `financing.existing_loans` | `financing.term_loan`, `existing_loan` rows | — | One row per loan already outstanding at the start month | ○ · ○ | SH-F03 | **[MUST]** |
| `financing.sanctioned_loans` | `financing.term_loan` rows | — | Loans sanctioned and drawn during the plan (G2's loan lives here). A planned loan moves here when the bank sanctions it: the founder or the AI adds the row in Main with the same terms and switches the scenario's line off (instance and row adds are allowed, FD-33; scenario adoption is M01 SHOULD). This avoids M02 review #11's "no home in Main" defect | ○ · ○ | SH-F05 (same fields) | **[MUST]** |
| `financing.cc_line` | `financing.credit_line` | — | CC or overdraft limit for stock; auto-sweep to minimum cash; interest on last month's balance (FD-03 a) | ○ · ○ | SH-F04 | **[MUST]** |
| `financing.planned_loan` | `financing.term_loan` | — | Lives in the "New loan" scenario only (§3.6) until sanctioned; then the founder or the AI adds it as a row in Main (an allowed instance add, FD-33) | ○ · ○ | SH-F05 | **[MUST]** |
| `financing.owner` | `financing.owner_capital` (drawings and introductions) | — | Proprietorship and partnership | ○ · ○ (● if not a company) | SH-F06 | **[MUST]** |
| `financing.dividends` | `financing.dividends` | — | Company | ○ · ○ | SH-F06 | **[MUST]** |
| Interest on cash | M01 §4.7.3 | — | Prior-month cash × rate | ○ · ○ | SH-F07 | **[MUST]** |
| Funding gap | Model level (M01 §6.8) | — | Always on | ● | — | **[MUST]** |
| **Tax** | | | | | | |
| Income tax | BD estimate pack, or generic with bands | — | §4 group Z | ● | SH-Z01, SH-Z08 | **[MUST]** |
| VAT | Regime choice applied to every `sales.*` line and to stock purchases (§3.7) | — | §4 group Z | ● | SH-Z02 | **[MUST]** |
| **Drivers and KPIs** (template-created custom inputs, M01 §4.11; values set by anyone, structure by the template) | | | | | | |
| `kpi.transactions` | `custom.input`, count per month, flow | branch | Till transactions (bills) per month; the average basket is computed in M05 | ○ · ○ | SH-S10 | **[SHOULD]** |
| `kpi.selling_area` | `custom.input`, sq ft, attribute | branch | Selling floor area | ○ · ○ | SH-S12 | **[SHOULD]** |

### 3.5 Wiring presets (declared slots and links)

Choosing what a number is based on is structure, so the template fixes it (FD-33, M01-9.12). A founder may rewire by hand.

| Instance | Slot or link | Preset target |
|---|---|---|
| `stock.<cat>` | `sales_source` | `sales.<cat>`, same branch item (implicit matching, M01-2.9; EG-R02) |
| `stock.item_<n>` | linked stream | `sales.item_<n>` |
| `sales.item_<n>` (markup or margin pricing) | `unit_cost` | `stock.item_<n>.unit_cost` (M01 §4.1.1) |
| `cogs.snapshot` | `cost.percent` base | `sales.snapshot` |
| `cogs.payment_fees` | Collections | Each channel's collections of every `sales.*` line, per branch item (EG-R01) |
| `opex.utilities_variable` | `opex.percent` base | Total net sales of the same branch item (EG-R02) |
| `opex.delivery` | `opex.percent` base | Net sales of the `online` item |
| `people.store_staff` | Festival bonus | Its own rows (no slot) |
| `financing.cc_line` | Sweep | Model minimum cash (SH-B09) and buffer (SH-F04) |
| Capex lines | Owner function | Branch capex: sales and marketing (selling); head office: general and administrative |
| Snapshot lines | — | No other slots |

### 3.6 Scenarios shipped

| Scenario | Content | Tag |
|---|---|---|
| Main | The shop as it is and as planned, without any loan not yet sanctioned and any branch not yet committed `[I-38 · CONF; cfo §6.7]` (the same rule M02 applies to unclosed rounds) | **[MUST]** |
| New loan | Main plus `financing.planned_loan` switched on. Created empty; filled by Q17 (Bank loan purpose) or a detector fix | **[MUST]** |
| New branch | Main plus the next branch item switched on with its opening month, set-up capex, rent, staff and sales. Created empty; filled by Q17 (New branch purpose) | **[MUST]** |

Downside cases come from M08 recipes using the founder's own ranges; the template ships no stress multipliers.

### 3.7 VAT regime and what it switches

The founder chooses one regime (SH-Z02). There is **no default** (FD-R05). The choice is a pack regime choice, which any actor may set (M01-4.16).

| Regime (M01 §4.8.4) | Sales lines | Stock purchases | Extra line | Source status |
|---|---|---|---|---|
| (1) Standard 15% with input credit | Output VAT 15%, prices VAT-inclusive (BD default basis) | Purchase VAT creditable | — | Rate SECONDARY-VERIFIED `[E-19, E-20 · CONF]`. Applying it to supershops: secondary only (RB-20, P3B-R01) |
| (2) Reduced trade VAT, no credit | Output VAT at the founder's rate per line, UNVERIFIED badge | Purchase VAT is stock cost (IAS 2.11) `[E-22 · CORR]` | — | UNVERIFIED (P3B-08); RB-20 reports supermarkets no longer pay the extra 7.5% trade VAT |
| (3) A rate the founder enters | Output VAT at the entered rate, UNVERIFIED badge | Creditable or not, founder's choice | — | UNVERIFIED (P3B-08) |
| (4) VAT turnover tax (turnover ৳30–50 lakh) | No output VAT | Purchase VAT is stock cost | 4% of turnover as "other taxes" (operating), until a notified fixed amount is entered | SECONDARY-VERIFIED `[E-24 · CORR]`; MUST fallback per EG-R07 |
| Not registered (below the turnover-tax range) | No output VAT | Purchase VAT is stock cost | — | Enlistment floor UNVERIFIED (E-24) |

The margin question (Q04) is asked before the regime (Q16b), so it is asked on amounts as paid: till price and supplier bill, VAT inside both. In regime (1), when the supplier's VAT is at the same rate and creditable, that margin equals the margin on VAT-free prices (the VAT factor cancels; §8.2 vector). In the other regimes the supplier's VAT is part of the cost, so the margin as paid is the right input. When the founder later picks a regime in which the two differ (a reduced output rate with standard-rated purchases, or exempt lines), the mapper shows the converted margin on the `ChangeCard` for confirmation.

---

## 4. The full input catalogue

Columns (same as M02): **Default & source** (blank means required with no value; "—" means optional and blank), **RB** (the §5 entry shown beside the input as a band or note), **Req** (R required when the part is on; O optional), **Q** (interview question, §8), **AI** (P / F / D / —), **Tag**. "Per branch" means one value per enabled branch item.

### 4.1 Business basics (B)

| ID | Input and plain-English help | Unit | Default & source | RB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SH-B01 | **Purpose.** What the plan is for first: a bank loan, a new branch, or running the shop month to month | enum Bank loan / New branch / Run the shop | Blank | — | R | Q01 | F | **[MUST]** |
| SH-B02 | **Preset.** Single shop or Multi-branch (§2.3) | enum | Blank | — | R | Q06 | D (from the branch count; founder confirms) | **[MUST]** |
| SH-B03 | **Functional currency** | ISO 4217 | Blank (BDT pre-selected from the browser location; founder confirms) | — | R | Q01 screen | F | **[MUST]** |
| SH-B04 | **Country of registration.** Picks the tax pack | country | Blank (pre-selected; founder confirms) | — | R | Q01 screen | F | **[MUST]** |
| SH-B05 | **Legal form.** Limited company, proprietorship or partnership. Picks the BD company pack or the bands pack (FD-36) | enum | Blank | — | R | Q16 | F | **[MUST]** |
| SH-B06 | **Start month** | month | Derived: next month | — | R | — | D | **[MUST]** |
| SH-B07 | **Horizon** | months, 12–180 | 60 (FD-28) | — | R | — | P | **[MUST]** |
| SH-B08 | **Fiscal calendar** | preset | M01-3.13 rule | — | R | — | P | **[MUST]** |
| SH-B09 | **Minimum cash.** The cash you never want to go below, including till floats | money | — (blank = zero) | — | O | Q02 follow-up | F | **[MUST]** |
| SH-B10 | **Trading status.** Trading, or not open yet (with the planned opening month) | enum + month | Blank | — | R | Q03 | F | **[MUST]** |
| SH-B11 | **Last month's sales (snapshot),** all branches, as the till or sales book shows them | money/month | Blank | — | R at L1 | Q03 | F; a range is accepted (midpoint used, range kept) | **[MUST]** |
| SH-B12 | **Margin (snapshot).** Out of every ৳100 of sales, what is left after paying for the goods | % | Blank | RB-01 (US context only) | R at L1 | Q04 | F; D (from "I buy at 85 and sell at 100" or "I add 20% on cost", §8.2) | **[MUST]** |
| SH-B13 | **Monthly running cost (snapshot),** everything except stock purchases and what the owner takes home | money/month | Blank | — | R at L1 | Q05 | F; D (proxy: staff × average pay + rent + bills) | **[MUST]** |

### 4.2 Sales and branches (S)

| ID | Input and help | Unit | Default & source | RB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SH-S01 | **Branches on, and their names** (toggles and renames of `br_01`…`br_10`) | toggles, labels | `br_01` planned-on | — | R | Q06 | F (AI toggles and renames items) | **[MUST]** |
| SH-S02 | **Online orders on** (`online` item) | toggle | Off | — | O | Q06b | F | **[SHOULD]** |
| SH-S03 | **Categories on, and their names** (toggles and renames of the 8 pairs); "All goods" when no split is given | toggles, labels | Blank | — | R | Q07 | F | **[MUST]** |
| SH-S04 | **Category shares of sales** (answer only; turned into SH-S05 values by the mapper and kept as provenance) | shares, Σ = 1 | Blank | — | R if > 1 category | Q07 | F | **[MUST]** |
| SH-S05 | **Net sales per category per branch** per month: constant, growth, seasonal index, step or grid `[B-07 · NA-E]`, `[B-33 · NA-U]` | money/month | Blank; the mapper fills `snapshot × branch share × category share` (D, labelled "assumption: split by your shares") | — | R | Q07, Q07b | F / D | **[MUST]** |
| SH-S06 | **Amount basis** of the sales figures: including VAT (as the till shows; BD default) or excluding `[E-19, E-20 · CONF]`; EG-R06 | enum | BD pack: including (M01 E-20 default, labelled) | — | R | Q03 help text | F | **[MUST]** |
| SH-S07 | **Branch split** of sales (answer only, for more than one branch) | shares | Blank | — | R if > 1 branch | Q07b | F; D (equal split, labelled "assumption: equal split") | **[MUST]** |
| SH-S08 | **Sales growth,** stated a year and converted compound to a month, `(1 + g)^(1/12) − 1` `[B-35 · NA-E]` | %/year | — (blank = held flat, labelled "sales held flat") | — | O (asked for Bank loan and New branch purposes) | Q-O1 | F; P (BD CPI as an inflation-only floor, RB-12, labelled "prices only, not volume") | **[MUST]** |
| SH-S09 | **Festival (Eid) uplift:** the months (dated, they move every year) and the % above a normal month, per category; optional "month before" uplift (EG-R03). M01 computes no festival dates (O-23); the AI may propose dates from a cited calendar, founder confirms | months, % | Blank | — (UNVERIFIED, P3B-R05) | R if the founder says sales rise at Eid | Q14 | F; P (dates only, with source) | **[MUST]** |
| SH-S10 | **Till transactions per month** per branch (bills, not visitors) | count/month | — | — | O | Q-O6 | F | **[SHOULD]** |
| SH-S11 | **Average basket** (answer only; with SH-S10 it can derive SH-S05 under EG-R05) | money/bill | — | — | O | Q-O6 | F | **[SHOULD]** |
| SH-S12 | **Selling area** per branch | sq ft | — | — (P3B-R06) | O | Q-O6 | F | **[SHOULD]** |
| SH-S13 | **Key items (units mode):** units per month, price (entered, or markup/margin on unit cost `[NEW B-49 · NA-E]`), unit cost ex creditable VAT `[C-03 · CONF · IAS 2.10]`, months of cover, minimum order, shrinkage basis and rate, opening stock layers `[F-11 · NA-U]`, `[F-13 · CONF]` | units, money, months, % | Blank | — | R if a key item is on | Q-O5 | F | **[SHOULD]** |
| SH-S14 | **Online delivery cost:** % of online sales or a monthly amount; courier COD fee and remittance days via SH-P02 | %, money | — | — (P3B-R04) | R if `online` on | Q06b follow-up | F | **[SHOULD]** |

### 4.3 Margins and pricing (M)

| ID | Input and help | Unit | Default & source | RB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SH-M01 | **Gross margin per category** (shelf margin, before shrinkage): `1 − cost ÷ net price`. If the founder states a markup, `GM = markup ÷ (1 + markup)` `[NEW F-16 · NA-E]`; both are shown | % | Blank; the mapper copies SH-B12 to every category (D, labelled "assumption: same margin in every category") | RB-01, RB-02 (US context only) | R | Q04, Q-O2 | F / D; P only as a labelled US context band, never applied silently | **[MUST]** |
| SH-M02 | **Margin change by date** (a step on SH-M01, for a supplier price change or a new trade discount) | %, date | — | — | O | Q-O2 | F | **[MUST]** |
| SH-M03 | **Prices capped by printed MRP** (per category flag). When on, detectors do not propose price rises for that category; fixes use supplier terms and trade discounts instead. Whether selling above MRP is lawful for a category is not assessed (UNVERIFIED, P3B-R08) | yes/no | No | — | O | Q-O2 | F | **[MUST]** |
| SH-M04 | **Pricing rule for key items** (entered, markup or margin) `[NEW B-49 · NA-E]` | enum, % | Entered | — | R if key items on | Q-O5 | F | **[SHOULD]** |

### 4.4 Inventory (I)

| ID | Input and help | Unit | Default & source | RB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SH-I01 | **Stock cover per category:** days of cost of sales held at month end, `Target = days × COGS(t) ÷ D(t)` `[F-11 · NA-U]` (cover in days, M01 §4.2.1) | days, value spec | Blank; D from today's stock value (SH-H02) split by category share, labelled | RB-03 (US context only) | R | Q08 | F; D | **[MUST]** |
| SH-I02 | **Shrinkage** (waste, damage, theft) as % of net sales, measured at cost `[NEW F-17 · NA-U]` UNVERIFIED basis (P3B-07). 0 is a valid answer | % | Blank for `cat_fresh` (required when on); "—" for others (blank = none, labelled "no shrinkage entered") | RB-04 (US context; basis differs) | R for fresh; O others | Q08b | F; P (RB-04 only as context, with its basis note) | **[MUST]** |
| SH-I03 | **Pre-Eid stock build:** extra cover days in the month before each festival (a step value spec on SH-I01; the MUST fallback for EG-R04) | days, months | — | — | O | Q14b | F | **[MUST]** |
| SH-I04 | **Minimum order value** per category `[F-11 · NA-U]` | money | — | — | O | — | F | **[SHOULD]** |
| SH-I05 | **Shelf life** of fresh stock (detector setting for RT-STOCK; not an engine input) | days | — | — | O | Q08b | F | **[MUST]** |

### 4.5 Payments and collections (P)

| ID | Input and help | Unit | Default & source | RB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SH-P01 | **Tender mix** per branch: share of sales paid in cash, card, mobile wallet/QR, online gateway, cash on delivery, customer credit, other; adds to 100% `[B-13 · NA-E]`, ID-X09 (EG-R01) | shares, Σ = 1 | Blank (cash 100% if the founder says "all cash", definitional) | — | R | Q10 | F | **[MUST]** |
| SH-P02 | **Channel settings** for each channel in use: fee rate, charged or withheld, settlement lag (days), VAT on the fee `[C-14 · NA-E]`, `[F-02 · NA-U]`. **No fee or lag value ships** | %, enum, days, yes/no | Blank | RB-05 (online gateway list price), RB-21 (Bangla QR, secondary) | R per channel on | Q10b | F; P (research with citation and a "secondary" or "price list" badge) | **[MUST]** |
| SH-P03 | **Customer credit:** days to pay and bad-debt % `[F-01 · NA-E]`, `[F-05 · CONF · IFRS 9.5.5.15]` (booked at invoicing, labelled per M01-4.7) | days, % | Blank when the credit share > 0 | — | R if credit > 0 | Q10c | F | **[MUST]** |

### 4.6 Suppliers (W)

| ID | Input and help | Unit | Default & source | RB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SH-W01 | **Supplier payment days,** one figure for all purchases or per category (a timing profile; days converted by F-02) `[F-06 · CONF · IAS 37.11(a)]` | days or custom split | Blank | RB-03 (US payables context) | R | Q09 | F | **[MUST]** |
| SH-W02 | **Supplier terms by date** (for example longer credit for pre-Eid orders) (EG-R08) | days, dates | — | — | O | Q14b | F | **[SHOULD]** |

### 4.7 Team (T)

| ID | Input and help | Unit | Default & source | RB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SH-T01 | **Store staff by role and branch:** headcount per branch item, monthly gross per role, start month; group roles `[C-18 · NA-E]`, proration `[C-19 · CONF · IAS 19.11]` (EG-R02 for per-branch headcount) | people, money/month | Blank | — (P3B-R07) | R | Q11 | F | **[MUST]** |
| SH-T02 | **Head-office roster rows:** role, start, monthly salary `[C-17 · NA-U]`, `[C-22 · NA-E]` | rows | — | — | O | Q11 follow-up | F | **[MUST]** |
| SH-T03 | **Employer costs.** BD: no statutory social-security levy, so burden is 0% plus itemised items (meals, uniforms) `[C-23 · CONF · PwC]` | % or items | BD: 0% statutory (RB-11) | RB-11 | O | — | F | **[MUST]** |
| SH-T04 | **Festival bonus:** on for BDT models, k = 1.0 basic per festival, eligibility after 12 months' continuous service `[C-26 · CORR · Labour Rules 2015 r.111(5)]`; basic share of gross and the two payment months per year entered by the founder (M01 O-23) | share, months | On, k = 1.0 (FD-18); basic share and months blank | RB-10 | R for BDT models with staff | Q11b | F; P (festival months only, from a cited calendar) | **[MUST]** |
| SH-T05 | **Annual increment** % and month `[C-21 · NA-U]` | %, month | — (blank = none) | — | O | Q-O1 | F | **[MUST]** |
| SH-T06 | **Payroll timing:** paid in the month or by the 7th working day of the next `[C-34 · CONF · BLA s.123(1)]` | enum | Model default (in the month) | — | O | — | F | **[MUST]** |
| SH-T07 | **Performance or sales incentive** % `[C-29 · CONF]` | % | — | — | O | — | F | **[MUST]** |

### 4.8 Operating costs (O)

| ID | Input and help | Unit | Default & source | RB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SH-O01 | **Rent per branch,** monthly, and how it is paid (monthly, quarterly or yearly in advance) `[C-08 · NA-E]`, `[C-13 · CONF · IAS 1.27–28]`. 0 is valid for an owned shop | money/month, enum | Blank | — (P3B-R07) | R per physical branch | Q12 | F | **[MUST]** |
| SH-O02 | **Rent advance adjusted against rent:** amount, payment month, months it covers | money, month, months | — | — | O | Q12b | F | **[MUST]** |
| SH-O03 | **Refundable security deposit:** amount, paid and refund dates `[NEW D-41 · NA-U]` | money, dates | — | — | O | Q12b | F | **[SHOULD]** |
| SH-O04 | **Fixed utilities per branch** (electricity base, water, internet, service charge) | money/month | — | — | O | Q13 | F | **[MUST]** |
| SH-O05 | **Utilities that rise with sales,** % of the branch's net sales `[C-02 · NA-E]` | % | — | — | O | Q13 follow-up | F; D (from two months' bills and sales) | **[MUST]** |
| SH-O06 | **Generator fuel and maintenance** per branch | money/month | — | — | O | Q13 | F | **[MUST]** |
| SH-O07 | **Marketing** (head office) | money by frequency | — | — | O | Q13 | F | **[MUST]** |
| SH-O08 | **Admin:** trade licence, accounting, audit, legal, insurance; monthly or annual, paid in advance option `[C-13 · CONF]` | money by frequency | — | — | O | Q13 | F | **[MUST]** |
| SH-O09 | **Input VAT on a cost line:** "VAT charged and creditable" with its rate (M03-3.8) | flag, % | None (FD-R10) | — | O | Q16b follow-up | F | **[MUST]** |
| SH-O10 | **Spare lines** (2 branch, 2 head office) the AI may rename and switch on | money by frequency | — | — | O | Q13 | F | **[MUST]** |
| SH-O11 | **Inflation by year** on cost lines `[C-11 · CONF · BBS]` | %/year | — | RB-12 | O | — | P | **[SHOULD]** |
| SH-O12 | **When each cost line is paid:** in the month, N days later, or in advance (a timing profile per line, M01-4.11a; days by F-02) `[F-01 · NA-E]`, `[F-06 · CONF]` | enum, days | Model default (paid in the month), shown in the receipt | — | O | Form only | F | **[MUST]** |

### 4.9 Capex and branch set-up (K)

| ID | Input and help | Unit | Default & source | RB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SH-K01 | **Fit-out** per branch: cost (ex creditable VAT), VAT charged and creditable or not, purchase date, available-for-use date, payment split (on purchase, N days later), residual value (default 0, M01) `[D-01, D-02, D-03 · CONF]`, `[E-22 · CORR]` | money, dates | — | — | O; R for a new branch | Q17 (New branch) | F | **[MUST]** |
| SH-K02 | **Refrigeration** per branch | as K01 | — | — | O | Q17 | F | **[MUST]** |
| SH-K03 | **POS and IT** per branch | as K01 | — | — | O | Q17 | F | **[MUST]** |
| SH-K04 | **Generator** per branch | as K01 | — | — | O | Q17 | F | **[MUST]** |
| SH-K05 | **Vehicles** | as K01 | — | — | O | Q-O7 | F | **[SHOULD]** |
| SH-K06 | **Capitalisation threshold** `[D-01 · CONF · IAS 16.9]` | money | Blank | — | R if capex on | Q17 follow-up | F | **[MUST]** |
| SH-K07 | **Useful life** per class: M01's per-class reference values, labelled "UNVERIFIED for Bangladesh — reference: India Companies Act 2013 Sch. II" `[D-07 · NA-U]` | years | M01 class value, labelled | — | R if capex on | — | P | **[MUST]** |
| SH-K08 | **New branch opening month** (the month the branch item's values start) | month | Blank | — | R in "New branch" | Q17 | F | **[MUST]** |
| SH-K09 | **New branch sales** as a % of an existing branch, with an optional ramp (answer only; the mapper writes SH-S05 values for the new item, labelled "assumption: X% of Main shop") | %, months | Blank | — (no source) | R in "New branch" | Q17b | F | **[MUST]** |

### 4.10 Financing and cash (F)

| ID | Input and help | Unit | Default & source | RB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SH-F01 | **Cash today,** bank plus tills (a range is accepted) | money | Blank | — | R | Q02 | F only (never researched) | **[MUST]** |
| SH-F02 | **Opening equity:** share capital and par (company) or owner capital (proprietorship). Opening retained earnings is the labelled balancing figure (FD-05) `[D-37, D-39 · CONF]` | shares, money | Blank | — | R | Q16 / form | F | **[MUST]** |
| SH-F03 | **Existing loans:** remaining balance, rate, remaining instalments, type (annuity, equal principal); the recomputed instalment is checked against the founder's actual one `[D-31 · CONF]` | rows | — | — | O | Q15 | F | **[MUST]** |
| SH-F04 | **CC / overdraft line:** limit, rate, commitment fee, buffer above minimum cash; interest on last month's balance `[D-32 · CONF]`, `[D-33 · NA-U]`, FD-03 a | terms | — | — | O | Q15b | F | **[MUST]** |
| SH-F05 | **Planned loan** ("New loan" scenario): amount, drawdown, rate, tenor, grace (interest paid), repayment type and frequency, fee `[D-21 to D-26 · CONF]`, `[D-29 · CORR]` | loan terms | — | — (P3B-R09) | R in "New loan" | Q17 (Bank loan) | F; P (rate: research of published lending rates with citation, labelled) | **[MUST]** |
| SH-F06 | **Owner drawings** (proprietorship) or **dividends** (company) `[D-39, D-40 · CONF]` | money by frequency | — | — | O; asked for proprietors | Q16b | F | **[MUST]** |
| SH-F07 | **Interest earned on cash** `[D-33 · NA-U]` | %/year | — | — | O | — | P | **[MUST]** |
| SH-F08 | **Bank's DSCR covenant** (detector setting for RT-DSCR; not an engine input) | ratio | — (no default; FD-R08) | — | O | Q17 follow-up | F | **[MUST]** |
| SH-F09 | **Target payback** for a new branch (detector setting for RT-BRANCH-PAYBACK) | months | — (no default) | — | O | Q17 follow-up | F | **[SHOULD]** |

### 4.11 Tax (Z)

| ID | Input and help | Unit | Default & source | RB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SH-Z01 | **Tax pack:** from SH-B04 and SH-B05 | — | — | — | R | Q16 | — | **[MUST]** |
| SH-Z02 | **VAT regime** (§3.7): standard 15% with credit; reduced trade VAT; a founder-entered rate; VAT turnover tax; not registered. **No default**; UNVERIFIED badge on (2) and (3); the secondary report on supermarkets (RB-20) shown beside the choice | enum | Blank (FD-R05) | RB-06, RB-07, RB-20 | R (BD) | Q16b | P (research with citation); the founder confirms | **[MUST]** |
| SH-Z03 | **Notified VAT turnover-tax amount** (replaces the 4% from its date; ৳2 lakh cap enforced) `[E-24 · CORR]` | money/year | — | RB-07 | O | — | F | **[SHOULD]** |
| SH-Z04 | **VAT status per category** where it differs (for example a category the founder says is exempt) `[E-23 · CONF]`; each non-standard status carries an UNVERIFIED badge | enum per line | Regime value | — | O | Q16b follow-up | F | **[MUST]** |
| SH-Z05 | **BD company rate:** 27.5%; 25% only with a bank-transfer attestation set by hand `[E-11 · CONF (secondary)]` | % | Pack value | RB-09 | — | — | — (attestation is manual only, FD-33) | **[MUST]** |
| SH-Z06 | **Income turnover tax:** 1% of gross receipts net of VAT once receipts reach ৳50 lakh; `max(regular, turnover tax)` `[E-12 · CORR]` | pack | Pack value | RB-08 | — | — | — | **[MUST]** |
| SH-Z07 | **Advance-tax payments** as dated amounts (M01 MUST fallback) `[E-29 · CONF]` | money, date | — | — | O | Q-O8 | F | **[MUST]** |
| SH-Z08 | **Tax bands** for a proprietorship or partnership (FD-36). **No BD slab values ship** (P3B-09) | bands | Blank | — | R if not a company | Q16 follow-up | P (research of the current slabs with citation, UNVERIFIED badge) | **[MUST]** |
| SH-Z09 | **Generic income-tax rate** (non-BD shops) `[E-02 · CONF]` | % | Blank | — | R (generic company) | Q16 | P | **[MUST]** |

### 4.12 Opening balances and actuals (H)

| ID | Input and help | Unit | Default & source | RB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SH-H01 | **Opening balance sheet** beyond cash, stock and equity: credit customers owed, supplier payables, prepaid rent, deposits, equipment held, loans `[G-18 · NA-E]`, M01 §6.7; opening balances unwind by their own terms `[F-14 · NA-E]` | money per line | — | — | O | Q09 follow-up / form | F | **[MUST]** |
| SH-H02 | **Opening stock value at cost** per category per branch (one total is accepted; the mapper splits it by category share, labelled) | money | Blank | — | R if trading | Q08 | F; D (split) | **[MUST]** |
| SH-H03 | **Actuals mapping targets** for M10: net sales by category and branch, purchases, closing stock, staff cost, other costs, cash; a sales-register or POS export preset | series | — | — | O | Monthly loop | F (import) | **[SHOULD]** (fallback: manual entry of monthly totals) |
| SH-H04 | **Last close** month per scenario (M01-3.26) | month | — | — | O | Monthly loop | F | **[MUST]** |

---

## 5. The retail benchmarks library

### 5.1 Policy (same as M02 FD-41, applied to retail)

| Requirement | Rule |
|---|---|
| M03-5.1 **[MUST]** | **Only cited sources enter the shipped library.** An entry needs a source of authority level 1–4 (`SOURCES-BRIEF.md`), or a verified primary data set or price list, quoted with its date, segment, sample and definition. Status `VERIFIED` or `POLICY` (a Finioo choice, labelled on every screen). Rule-pack values are listed for completeness; their status is the pack's |
| M03-5.2 **[MUST]** | **Library entries are ranges, bands and thresholds, never defaults.** They appear beside an input (`AssumptionCard` band, `ProposedValueCard` range) and as detector context. They never fill an input silently (M03-3.2) |
| M03-5.3 **[MUST]** | **Secondary and UNVERIFIED entries never ship as "typical".** They are listed in §5.3 as the Phase-3b to-do list. Until sourced, the AI may still research live (M06), showing the web source, quote, date and a "secondary" badge |
| M03-5.4 **[MUST]** | **Definitions travel with numbers.** A shrinkage figure measured at retail value is never compared with Finioo's shrinkage at cost without saying so; a year-end inventory ratio is never shown as an average-balance ratio without a label |
| M03-5.5 **[MUST]** | **Region honesty.** Every non-Bangladesh entry shows its sample ("US listed companies", "US retailers") and "not verified for Bangladesh". No US benchmark drives a detector threshold in this template |

### 5.2 Shipped entries

Access dates: 2026-10-23 for RB-01 to RB-04 (read for this module); 2026-10-20 for RB-05 and RB-12 (`research/seg-market-bd.md`); 2026-10-21 for the rule-pack sources (`sources-D-E-F-J.md`, `sources-B-C-H.md`).

| ID | Measure | Value or band | Segment and sample | Source and date | Status | Used for |
|---|---|---|---|---|---|---|
| RB-01 | Gross margin, grocery and food retail | 26.31% (net margin 1.32%) | 15 US listed companies, "Retail (Grocery and Food)" | A. Damodaran, *Margins by Sector (US)*, NYU Stern, "Last Updated in January 2026", https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/margin.html | VERIFIED (US only) | Context band beside SH-B12 and SH-M01 for grocery, fresh and packaged FMCG |
| RB-02 | Gross margin, general retail | 33.18% (net 5.61%) | 23 US listed companies, "Retail (General)" | As RB-01 | VERIFIED (US only) | Context band for household, personal care, other |
| RB-03 | Inventory and payables relative to sales | Grocery: inventory 5.49% of sales, payables 5.92% of sales. General: 8.67%, 11.89%. **Derived** (arithmetic on RB-01/RB-02, year-end balances, purchases ≈ cost of sales): grocery ≈ 27 days of inventory and ≈ 29 days of payables; general ≈ 47 and ≈ 65 days | US listed companies, same industry groups | A. Damodaran, *Working Capital Ratios by Sector (US)*, "Last Updated in January 2026", https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/wcdata.html | VERIFIED ratios; derived days labelled "derived, year-end balances" | Context beside SH-I01, SH-W01; RT-STOCK info card |
| RB-04 | Retail shrink rate | Average 1.6% in FY2022 (1.4% in FY2021): "the average shrink rate in FY 2022 increased to 1.6%, up from 1.4% the previous year". The release applies the rate to total retail sales; whether it is measured at cost or at retail value is **not stated** | 177 US retail brands, all sectors (NRF National Retail Security Survey 2023) | National Retail Federation press release, "Shrink accounted for over $112 billion in industry losses in 2022", https://nrf.com/media-center/press-releases/shrink-accounted-over-112-billion-industry-losses-2022-according-nrf | VERIFIED (US only; basis note) | Context beside SH-I02 with the note "NRF's basis may differ from Finioo's 'at cost' shrinkage". Partly answers M01 P3B-07 |
| RB-05 | Online payment gateway fee (one aggregator's list price) | 2.5% for cards and mobile wallets; 3.5% AMEX; ৳25,500 one-time setup | SSLCommerz, Bangladesh, online checkout | SSLCommerz pricing page via `seg-market-bd.md` [S19] (verified 2026-10-20) | VERIFIED (vendor price list; one vendor) | Context beside SH-P02 for `online_gateway` only. Not a till card or QR fee |
| RB-06 | BD standard VAT | 15% | Bangladesh | VAT & SD Act 2012 s.15(3); PwC, RRH 2026 `[E-19 · CONF]` | SECONDARY-VERIFIED (pack) | Regime (1) |
| RB-07 | BD VAT registration and VAT turnover tax | Registration above ৳50 lakh turnover; 4% of turnover for ৳30–50 lakh until sector amounts are notified (cap ৳2 lakh a year); enlistment floor UNVERIFIED | Bangladesh | `[E-24 · CORR]`; PwC (reviewed 31 Jul 2026); DECISIONS R3 | SECONDARY-VERIFIED (pack) | Regime (4); RT-VAT-REG |
| RB-08 | BD income turnover tax | 1% of gross receipts net of VAT and SD for companies with receipts ≥ ৳50 lakh (threshold UNVERIFIED for FA 2026); `max(regular, turnover tax)`, payable in a loss year | Bangladesh companies | `[E-12 · CORR]` | SECONDARY-VERIFIED (pack) | RT-TT-INCOME |
| RB-09 | BD company income tax | 27.5% non-listed; 25% with attestation | Bangladesh companies | `[E-11 · CONF (secondary)]` | SECONDARY-VERIFIED (pack) | Pack value |
| RB-10 | BD festival bonus | Up to one month's basic per festival, two festivals, after 12 months' service | Bangladesh | `[C-26 · CORR · Labour Rules 2015 r.111(5)]` | VERIFIED | SH-T04 |
| RB-11 | BD employer social security | None mandatory | Bangladesh | `[C-23 · CONF · PwC]` | VERIFIED | SH-T03 |
| RB-12 | Bangladesh CPI inflation | 8.34% (September 2026) | Bangladesh | BBS release `[C-11 · CONF]` | VERIFIED | SH-O11; a "prices only" floor note on SH-S08 |
| RB-13 | DSCR definition used by Bangladeshi banks' rating system | `EBITDA ÷ (interest + current maturities of long-term debt)`, annual. **No grade bands** in the guideline text read | Bangladesh banks | Bangladesh Bank, *Guidelines on Internal Credit Risk Rating System*, v2.0 (BRPD Circular 16, 2018) `[J-08 · CORR]` | VERIFIED (definition only) | RT-DSCR (FD-R08) |
| RB-P1 | Look-ahead window for the Eid cash check | The festival month and the two months before it | All | Finioo policy (editable) | POLICY | RT-EID-CASH |
| RB-P2 | CC line headroom warning | Drawn balance above 90% of the limit | All | Finioo policy (editable) | POLICY | RT-CASH-LOW, RT-EID-CASH |
| RB-P3 | Lead time for threshold warnings | Warn 3 months before a forecast crossing | All | Finioo policy (editable) | POLICY | RT-VAT-REG, RT-TT-INCOME |

### 5.3 Not shipped: secondary and UNVERIFIED entries (the Phase-3b list)

| ID | Measure | What we have | Why it does not ship | Source needed |
|---|---|---|---|---|
| RB-20 | **BD supershop VAT regime** | The Daily Star, 20 Feb 2025, "NBR eases VAT for supermarket shoppers": "supermarkets will follow the standard VAT rate of 15 percent"; operators "will now be able to claim input tax credit on the 15 percent VAT"; customers pay the MRP, "which already include a 15 percent VAT"; no longer "the additional 7.5 percent trade value-added tax" (accessed 2026-10-23) | Press report of an NBR instruction; the instruction itself was not read; FA 2026 effects not checked | P3B-08 / P3B-R01 |
| RB-21 | **Bangla QR / wallet merchant fee** | Dhaka Tribune, 13 Jul 2026: "a minimum 1% MDR (including VAT) is now levied on all merchant payments made via Bangla QR"; "The 1% fee is deducted directly from the shopkeeper's earnings" (accessed 2026-10-23). No maximum or settlement timing stated | Press report; the Bangladesh Bank circular was not read; a press summary elsewhere mentions a cap whose figure is missing | P3B-R02 |
| RB-22 | Card fee at the till (MDR) and settlement days | None | No source read | P3B-R02 |
| RB-23 | **Bangladesh supershop margins, stock days, shrinkage, sales per branch** | Press reports on Shwapno (ACI Logistics) revenue and losses (for example Tk 840 crore revenue and a loss before tax for July–December 2022, The Daily Star); no margin or stock figures | No audited segment data read | P3B-R03 |
| RB-24 | Eid sales uplift and pre-Eid stock build | None | No source | P3B-R05 |
| RB-25 | Sales per square foot, rent per square foot (Dhaka and district towns) | None | No source | P3B-R06 |
| RB-26 | Retail staff pay by role (cashier, floor staff, store manager) | None | No survey read | P3B-R07 |
| RB-27 | Courier cash-on-delivery fee and remittance days | None | No source | P3B-R04 |
| RB-28 | SME and CC lending rates in Bangladesh | None in the Phase 3 files (D-28 notes SMART was abolished in 2024) | No current rate data read | P3B-R09 |
| RB-29 | A DSCR threshold for Bangladeshi retail loans | 1.20 appears only as an example in the PPP Certification Guide `[J-10 · CONFLICT]` | An example, not a bank rule; BB guideline gives no bands | V-4 bank calls; P3B-R09 |
| RB-30 | Gross margin "below benchmark" for a Bangladeshi shop | RB-01/RB-02 are US listed companies | Wrong region and scale for a detector threshold | P3B-R03 |

---

## 6. Metrics and KPIs the template displays

Definitions are **decided in M05** (one registry, `[H-01 · CONF]`). This table lists what the retail template displays, the definition it expects, and where it shows. Entries marked NEW need a catalogue ID (O-21).

| Metric | Definition | Source and verdict | Shown on | Tag |
|---|---|---|---|---|
| Net sales by category and branch | Revenue excluding VAT; one line per category, one item per branch | `[B-07 · NA-E]`, `[E-19, E-20 · CONF]` | Home, Results | **[MUST]** |
| Shelf margin and markup, side by side | `GM = (price − cost) ÷ price`; `markup = (price − cost) ÷ cost`; `GM = markup ÷ (1 + markup)` | `[NEW F-16 · NA-E]`, `[NEW B-49 · NA-E]` | Build cards, Results | **[MUST]** |
| Realised gross margin by category | `(net sales − cost of sales − shrinkage) ÷ net sales`; payment fees shown as a separate cost-of-sales line; one gross-profit definition everywhere | `[C-07 · CONF · IAS 1.103]`, `[C-01 · CONF]` | Results (`BarChart` by category with RB-01/RB-02 as labelled US context) | **[MUST]** |
| Shrinkage | `shrinkage at cost ÷ net sales`, per category | `[NEW F-17 · NA-U]` (P3B-07) | Results | **[MUST]** |
| Inventory turnover | `cost of sales ÷ average inventory`, per fiscal year (trailing 12 months in-year, labelled) | `[F-09 · CORR]`, `[J-23 · CONF · CFA ratio 7]` | Results | **[MUST]** |
| Days of inventory on hand (DIO) | `days in period × average inventory ÷ cost of sales` | `[F-09 · CORR · CFA ratio 8]` | Home KPI, Results | **[MUST]** |
| Days of sales outstanding (DSO) | `days × average receivables ÷ total revenue`; receivables taken **net of VAT** so that VAT does not inflate it (F-09 correction) | `[F-09 · CORR · CFA ratio 6]` | Results | **[MUST]** |
| Days of payables (DPO) | `days × average trade payables ÷ purchases`. **New note for M05:** trade payables include input VAT while purchases exclude creditable VAT, so DPO is inflated by up to the VAT rate unless both are on the same basis; M05 must take payables net of VAT or purchases including VAT (the payables twin of F-09's receivables note) | `[F-09 · CORR · CFA ratio 10]` | Results | **[MUST]** |
| Cash conversion cycle | `DIO + DSO − DPO` | `[F-09 · CORR · CFA ratio 11]` | Home KPI (Run the shop), Results | **[MUST]** |
| Break-even sales | Monthly, per branch and total: `fixed costs ÷ contribution margin %`, where variable costs are cost of sales, shrinkage, payment fees and %-of-sales costs, and fixed costs are everything else **including interest**, labelled "break-even after interest"; the operating version beside it | `[J-34 · CONF · ACCA CVP]` | L1 card, Home KPI | **[MUST]** |
| Cash break-even month | First month where cumulative operating cash inflows ≥ outflows plus debt service; named plainly and kept apart from break-even sales | `[J-35 · NA-U]` | New branch case | **[SHOULD]** |
| Branch contribution | Per branch item: net sales − cost of sales − shrinkage − payment fees − branch staff − branch rent and rent advance expense − branch utilities and generator − branch other lines. Excludes head-office costs, depreciation, interest and tax; labelled "before head office" | `[NEW · NA-E]` (arithmetic on the branch dimension); "four-wall" naming not used (no source) | Results by branch, New branch case | **[MUST]** |
| Branch payback | First month where cumulative (branch contribution − branch investment) ≥ 0, with ACCA's pro-rata fraction; investment = branch capex paid + deposits + rent advance paid + opening stock built in the first month (Δ inventory). Labelled "contribution basis, not full cash flow: working capital beyond opening stock, tax and head-office costs are excluded" | `[J-32 · CONF · ACCA]` applied to a NEW branch cash proxy (definition for M05) | Home KPI (New branch), RT-BRANCH-PAYBACK | **[MUST]** |
| Lowest cash in the next 12 months and its month | Minimum of closing cash over the next 12 forecast months; with the CC line drawn shown beside it; funding gap if any | `[H-26 · NA-E]`, FD-04 | Hero | **[MUST]** |
| DSCR (Bangladesh Bank form) | Per fiscal year: `EBITDA ÷ (interest + principal due in the year)`, on **all** loans (existing and planned) `[J-11 · CORR]`; minimum year shown first `[J-10]`; first partial year labelled | `[J-08 · CORR · BB ICRRS]` | Home KPI (Bank loan), loan pack | **[MUST]** |
| Average basket | `net sales ÷ till transactions` per branch | `[NEW · NA-E]`; catalogue K-17 uses "footfall × conversion × basket" for pharmacy `[GAP]` | Results | **[SHOULD]** |
| Sales per square foot | `net sales per month ÷ selling area` per branch | `[NEW · NA-U]` (no source for the KPI's standard definition, P3B-R06) | Results | **[SHOULD]** |
| Current ratio, quick ratio | CFA forms; quick = (cash + receivables) ÷ current liabilities (inventory excluded by construction) | `[J-19 · CORR · CFA ratios 1–2]` | Loan pack | **[SHOULD]** |
| Debt to equity | Borrowings (incl. CC line) ÷ equity | `[J-20 · CONF · CFA ratio 31]` | Loan pack | **[SHOULD]** |
| Effective tax incl. turnover tax | Income tax expense ÷ profit before tax, with a "turnover tax binding" flag | `[E-12 · CORR]` | Results | **[MUST]** |
| GMROI | Gross margin ÷ average inventory at cost | No source read | — | **[LATER]** |

---

## 7. Outputs and screens the template drives

Screen tabs follow `AppShell`. Component names are from `docs/design/finioo/system/project/components`.

### 7.1 Home

One `HeroNumber` per screen, four `KpiCard`s, one chart, the top three `RecommendationCard`s and a `ChecksStrip`.

| Purpose | `HeroNumber` | `KpiCard` row | Chart | Tag |
|---|---|---|---|---|
| All (MUST) | `variant="risk"`: "Lowest cash · next 12 months", the amount, `minimum` = minimum cash (SH-B09), `failText` = the month cash first falls below it (or "Stays above your minimum"), `chart` = closing cash by month as a `BarChart` without its card, with the CC line drawn stacked | Run the shop: net sales vs last year · realised gross margin · cash conversion cycle · break-even sales. Bank loan: **minimum DSCR** · net sales · EBITDA · CC line headroom. New branch: **branch payback** · branch contribution (month 12) · set-up cost · lowest cash | — (in the hero) | **[MUST]** |
| Bank loan (SHOULD) | `variant="risk"`: "Minimum DSCR · FY", `minimum` = the bank's covenant if entered, `failText` = failing years | As above | `BarChart` of DSCR by year | **[SHOULD]** |
| New branch (SHOULD) | `variant="trend"`: "Branch payback", months, `sparkline` = cumulative branch contribution less investment, `trendText` one sentence | As above | — | **[SHOULD]** |

Every figure carries a `Certainty` tag and an `ExplainPopover` with formula, drivers and sources. Every BD tax figure carries the pack's "estimate, not CA-reviewed" badge (M01-4.17).

### 7.2 Build

| Element | Component | Rule |
|---|---|---|
| Section per §4 group, in §8.6 order | `Tabs` or a section list; `EmptyState` for an unfilled section | Readiness meter shows L1 / L2 / L3 (§8.5) |
| One card per input | `AssumptionCard` with `CurrencyField`, `PercentField`, `NumberField`, `MonthPicker`, `Select`, `Switch`, `RadioGroup` | Shows unit, source chip (Founder, Template, Benchmark, AI research, Derived), the RB context band with its region label, and history |
| Category × branch sales | `GridEditor` (rows = categories on, columns = branches on, values per month or a value spec per cell) | Totals by row and column; a cell for a branch that is off is greyed |
| Preset | `SegmentedControl` (Single shop / Multi-branch) and a `Switch` per branch item | Applies the toggle batch (M03-3.4) |
| Tender mix | `PercentField` per channel with a running total that must reach 100% | Channels with share 0 hide their settings |
| VAT regime | `RadioGroup` with the five choices, an UNVERIFIED badge on (2) and (3), and RB-20's quote under (1) as "what we found (press report)" | No choice pre-selected (FD-R05) |
| Margin input | `PercentField` with a margin/markup toggle; shows both numbers | §6 |
| AI proposal | `ProposedValueCard` (value, range, `source` required, `checkedOn`) | "No source, no proposal" |
| After any change | `ChangeCard` with KPI deltas and Undo | The costs switch-on batch shows old and new monthly totals (M03-3.7) |
| Upload | `FileDrop` (sales register or POS export, a spreadsheet, last year's accounts) | Extraction is M06/M10 **[SHOULD]** |

### 7.3 Results → Retail views

| View | Component | Tag |
|---|---|---|
| Sales by category over time | `StackedAreaChart` | **[MUST]** |
| Realised gross margin by category, with US context bands labelled | `BarChart` | **[MUST]** |
| Stock value (bars) with days of inventory (own band) | `ComboChart` | **[MUST]** |
| Cash, CC line drawn and minimum cash through the year, festival months marked | `LineChart` | **[MUST]** |
| Profit and contribution by branch | `BarChart` | **[MUST]** (Multi-branch) |
| Cost mix | `DonutChart` | **[SHOULD]** |
| Cash bridge for a festival month: opening cash → collections → stock purchases → supplier payments → festival bonus → rent → loan service → closing | `WaterfallChart` | **[SHOULD]** |
| Seasonality by category and month | `HeatmapChart` | **[LATER]** |
| Statements: P&L, balance sheet, cash flow (monthly 36, then annual) | `StatementTable` | **[MUST]** |
| Integrity checks | `ChecksStrip` | **[MUST]** |

### 7.4 Scenarios

| View | Component | Owner | Tag |
|---|---|---|---|
| Main vs New loan vs New branch: lowest cash, DSCR, profit | `ScenarioCompareChart` | M08 | **[SHOULD]** (fallback: the scenario switcher on Home) |
| New-branch set-up cost: fit-out, refrigeration, POS, generator, deposit and advance, opening stock | `CostBreakdown` | M05 | **[MUST]** |
| Sensitivity of lowest cash to margin, cover days, supplier days, sales | `TornadoChart` | M08 | **[SHOULD]** |

### 7.5 Outputs (M11 owns layout; the template fixes the sections)

**Loan pack** (RJ-1) **[MUST]**, watermarked "Draft for review by your CA/banker" (R5): cover; the request (amount, purpose, tenor, repayment type); business summary (branches, categories, years trading); sales by category and branch; margins and shrinkage; stock, receivables, payables and the cash conversion cycle; P&L, balance sheet and cash flow (monthly to month 36, annual to year 5); loan schedules for every loan; DSCR by year on the BB form with the minimum year; lowest cash and CC headroom; assumptions book with every input's source chip and certainty; checks; "not modelled" notes (WPPF, PF, gratuity, VDS/TDS withholding, deferred tax, advance tax if not entered, tax depreciation = book, UNVERIFIED VAT regime if chosen, US-only benchmark labels).

**New-branch case** (RJ-2) **[SHOULD]** (fallback: the loan pack run on the "New branch" scenario): set-up cost (`CostBreakdown`), sales ramp, branch contribution by month, payback, effect on company cash and DSCR.

**Monthly report** (RJ-8) **[LATER]**: plan vs actual by category and branch (depends on M10).

---

## 8. The interview plan and the manual form

### 8.1 Principles

| Requirement | Rule | Source |
|---|---|---|
| M03-8.1 **[MUST]** | **Order:** purpose → money today (L1) → shape of the shop and working capital (L2) → itemised costs → Eid → loans → tax (L3) → the purpose question | `[ai-plan-generators §8.2 O1, O5]`; M02 §8.1 |
| M03-8.2 **[MUST]** | **One question per turn.** Each question asks for one thing. A follow-up is its own turn and is asked only when the answer needs it. Voice: at most ~15 words plus one example. Answers in batches only when the founder volunteers them (M02 review #10) | rev3-ai-copilot §4.6; M02 review #10 |
| M03-8.3 **[MUST]** | Every answer becomes ordinary operations (`set_input`, `toggle_component`, `toggle_dimension_item`, `rename`, `add_row`, `set_opening_balance`), applied at once with a `ChangeCard` and Undo (D3, D9). The answer mapper is deterministic code; the AI never does the arithmetic | M01 §9 |
| M03-8.4 **[MUST]** | The interview can be left at any point; unanswered questions go on an "open questions" list. Every answer stays editable | `[ai-plan-generators §8.2 O7]` |
| M03-8.5 **[MUST]** | A founder-confirmed value is never changed by regeneration or "you decide the rest" | M01-7.9 |
| M03-8.6 **[MUST]** | Questions already answered in the description or an uploaded file are skipped; extracted values show their source ("from your sales register, March") | rev3-ai-copilot §4.5 |
| M03-8.7 **[MUST]** | **Honest counts.** The readiness meter and the help text state how many answers each level needs (§8.5). L1 needs **five answers, the first of which is one tap** | M02 review #17 |
| M03-8.8 **[MUST]** | **Lakh and crore are understood** in text and voice ("৪৫ লাখ", "45 lakh", "4.5 million"); ranges keep both ends and use the midpoint (M06 parser, M01 §19) | R11 |
| M03-8.9 **[SHOULD]** | The next question is chosen by importance × sensitivity × uncertainty on the hero number. **MUST fallback:** the fixed order below | rev3-ai-copilot §4.1 |

### 8.2 Core questions (16), follow-ups and branches

"Targets" are §4 input IDs. Follow-ups (`b`, `c`) are separate turns. "If I don't know" follows §8.4.

| Q | Stage | Question (plain words, one thing) | Asked when | Targets | If "I don't know" |
|---|---|---|---|---|---|
| Q01 | 0 Purpose | "What is this plan for first: a bank loan, a new branch, or running the shop?" (the screen also shows "Bangladesh · BDT", pre-filled; changing it is optional) | Always | SH-B01 (SH-B03, SH-B04 confirmed) | Defaults to Run the shop, flagged as an open question |
| Q02 | 1 Money | "How much cash does the business have today, in the bank and in the tills?" | Always | SH-F01 | Must answer; a range is fine |
| Q03 | 1 Money | "What were total sales last month, across all branches, as your till shows them?" | Always | SH-B11, SH-B10 ("not open yet" switches to the new-shop branch), SH-S06 | Proxy: "What were sales on a normal day?" (D: × days in the month, labelled) |
| Q04 | 1 Money | "Out of every ৳100 taken at the till, how much is left after paying the supplier's bill?" (both amounts as paid, VAT inside; see §3.7 for why one wording works for every regime) | Trading | SH-B12 | Proxy: "What do you pay for something you sell for ৳100?" (D). "I add 20% on cost" is read as markup (D: 16.67%) |
| Q05 | 1 Money | "Not counting stock, what does the business cost to run in a month: staff, rent, bills, everything? Leave out what you take home yourself." | Trading | SH-B13 | Proxy: "How many staff, and roughly what does each cost?" plus "rent and bills?" (D) |
| → | | **L1: monthly profit, break-even sales, cash in 12 months (§8.5)** | | | |
| Q06 | 2 Shape | "How many branches do you run today?" | Always | SH-B02, SH-S01 | Must answer (a number) |
| Q06b | | "Do you also take orders online or by phone, with home delivery?" | Only if the description mentions it **[SHOULD]** | SH-S02 | "No" |
| Q07 | 2 Shape | "Which of these do you sell, and roughly what share of sales is each?" (chips: grocery, fresh, packaged food and drinks, household, personal care, other) | Always | SH-S03, SH-S04 → SH-S05 | "Just one figure for everything" → `cat_other` renamed "All goods", 100% |
| Q07b | | "Roughly how are sales split between the branches?" | > 1 branch | SH-S07 → SH-S05 | D: an equal split, labelled |
| Q08 | 2 Stock | "How much stock do you hold today, at the price you paid for it?" | Trading | SH-H02 → SH-I01 (D: days = stock ÷ daily cost of sales, split by category share) | Proxy: "How many days of sales does your stock last?" (F, days) |
| Q08b | | "How much of your fresh stock is thrown away or lost, out of every ৳100 sold?" | Fresh on | SH-I02 (fresh) | P: RB-04 shown as US context with its basis note; otherwise "decide later" (fresh stays planned-on) |
| Q09 | 2 Suppliers | "How many days do your suppliers give you to pay, on average?" | Always | SH-W01 | "Cash on delivery" → 0 days (definitional) |
| Q10 | 2 Payments | "How do customers pay: roughly what share is cash, card, bKash or Nagad, or on credit?" | Always | SH-P01 | "All cash" → cash 100% (definitional) |
| Q10b | | "What fee does your bank or wallet take, and how many days until the money reaches you?" (one turn per channel in use) | Card, wallet, gateway or COD share > 0 | SH-P02 | P with citation and "secondary" or "price list" badge (RB-05, RB-21); else "decide later" (the channel's share stays, its settings blank, `cogs.payment_fees` planned-on) |
| Q10c | | "Customers who buy on credit: how many days do they take to pay?" | Credit share > 0 | SH-P03 (bad-debt % asked in the form only) | Must answer if credit > 0 |
| → | | **L2: sales by category and branch, realised margins, stock and purchases, cash conversion cycle, cash path with working capital (§8.5)** | | | |
| Q11 | 3 Costs | "Who works in each branch: how many people in each role, and their monthly pay?" | Always | SH-T01 (SH-T02 if head office is mentioned) | Salaries are founder facts |
| Q11b | | "What share of gross pay is basic pay?" (for the Eid bonus) | BDT model with staff | SH-T04 basic share | Must answer for the festival bonus; "decide later" keeps staff planned-on |
| Q12 | 3 Costs | "What is the monthly rent for each branch?" | Physical branches | SH-O01 | 0 if owned |
| Q12b | | "Did you pay the landlord an advance or a deposit?" | Answer to Q12 mentions it, or the form | SH-O02, SH-O03 | "No" |
| Q13 | 3 Costs | "What other bills come each month: electricity, generator, marketing, licences, anything else?" | Always | SH-O04–SH-O08, SH-O10; **the costs switch-on batch** (M03-3.7) | "Decide later": itemised lines stay planned-on and the snapshot total stays in use |
| Q14 | 4 Eid | "In an Eid month, how much higher are sales than a normal month?" The card shows the proposed festival months for the horizon from a cited calendar, which the founder confirms; the same months fill the festival bonus months | Always (BD) | SH-S09, SH-T04 months | Sales: no proposal (no source, RB-24): "decide later" (no uplift, labelled "Eid peak not modelled"); months: P with citation |
| Q14b | | "Do you stock up before Eid? About how many extra days of stock?" | Uplift > 0 | SH-I03 (SH-W02 if suppliers give longer credit) | "No" |
| Q15 | 5 Loans | "Do you have any bank loans now? For each: what is left to repay, the rate and the monthly instalment." | Always | SH-F03 | "None" |
| Q15b | | "Do you have a CC or overdraft limit? How much, at what rate?" | Always | SH-F04 | "None" |
| Q16 | 5 Tax | "Is the business a limited company, or owned by you or partners directly?" | Always | SH-B05 → SH-Z01, SH-F02 form | Must answer |
| Q16b | | "Which VAT do you charge at the till?" (the five choices of §3.7, with the press-report note under standard 15%) | BD | SH-Z02, SH-Z04 | P (research with citation; the founder confirms); never pre-selected |
| Q16c | | "How much do you take out for yourself each month?" | Proprietorship or partnership | SH-F06 | Must answer (0 is valid) |
| → | | **L3: full statements, tax, DSCR, Eid cash plan, detectors (§8.5)** | | | |
| Q17 | 6 Purpose | Bank loan: "How much do you want to borrow, and what is it for?" · New branch: "When would the new branch open, and what will it cost to set up?" | Purpose ≠ Run the shop | SH-F05 · SH-K08, SH-K01–SH-K04 | Bank loan: rate and tenor from the bank's offer (F), or research of published rates with citation (P, P3B-R09). New branch: set-up costs are founder quotes (F) |
| Q17b | | New branch: "Compared with your main shop, what share of its sales do you expect, and how fast?" | New branch | SH-K09 → SH-S05 for the new item | No proposal (no source); "decide later" keeps the branch planned-on |

**Optional questions** (asked when relevant, when a detector raises them, or from the form):

| Q | Question | Targets |
|---|---|---|
| Q-O1 | "Do you expect sales to grow next year? By how much?" (asked by default for Bank loan and New branch) and "Do you give annual raises?" | SH-S08, SH-T05 |
| Q-O2 | "Do some categories earn a better margin than others?" / "Are prices fixed by the printed MRP?" | SH-M01 per category, SH-M02, SH-M03 |
| Q-O3 | "How many days does fresh stock keep?" | SH-I05 |
| Q-O4 | Bad debts from credit customers; minimum order values | SH-P03, SH-I04 |
| Q-O5 | "Are there a few key items you want to plan item by item?" | SH-S13, SH-M04 **[SHOULD]** |
| Q-O6 | "How many bills does the till print in a month, and how big is the shop floor?" | SH-S10–SH-S12 **[SHOULD]** |
| Q-O7 | Equipment already owned; vehicles | SH-H01, SH-K05 |
| Q-O8 | "Have you paid any advance income tax this year?" | SH-Z07 |

**Branching rules** **[MUST]**

| When | Then |
|---|---|
| Q03 = "not open yet" | Skip Q04, Q05 and Q08. Ask Q17 (New branch wording) right after Q02, then Q07 for the expected sales mix with the margin per category (SH-M01). L1 for a new shop becomes "set-up cost, break-even sales, and cash after the set-up" |
| Q06 = 1 | Skip Q07b; the Multi-branch preset stays available with one tap |
| Q07 has no fresh category | Skip Q08b |
| Q10 = all cash | Skip Q10b and Q10c |
| Not a BDT model | Skip Q11b, Q14 and Q16b; generic VAT/sales tax and tax rate questions replace Q16b (SH-Z09) |
| Q16 = company | Skip Q16c; dividends are asked in the form |
| Purpose = Run the shop | Skip Q17 |

**Honest counts:** 16 core questions; up to 12 follow-ups, each asked only when an answer needs it. A cash-only single shop owned by one person typically answers about 20 turns for L3. A multi-branch supershop company with card and wallet payments, a CC line and a loan request typically answers about 26–28.

**Answer-mapper vectors** (T-M03-05, deterministic):

| Words | Values |
|---|---|
| "I buy it at 85 and sell it at 100" | SH-M01 = 15%; markup shown 17.65% |
| "I add 20% on cost" | Markup 20% → SH-M01 = 16.67% |
| "The company gives us 10% off the MRP" (MRP and the supplier's bill both include VAT at the same rate) | SH-M01 = 10% as paid; in regime (1) with input credit the VAT-free margin is also 10% (the VAT factor cancels) |
| "Stock is 30 lakh at cost; sales 51 lakh a month net; margin 17%", first month July | Daily cost of sales = 51,00,000 × 0.83 ÷ 31; SH-I01 = 21.97 days (all categories, labelled) |
| "Sales 60 lakh a month; branches 50/30/20; grocery is 40%" | `sales.cat_grocery` for `br_01` = ৳12,00,000 |
| "Sales grow 12% a year" | Monthly growth `1.12^(1/12) − 1` = 0.9489% |
| "Between 40 and 50 lakh" | ৳45,00,000, range kept |
| "Normal day 1 lakh" (Q03 proxy, a 30-day month) | SH-B11 = ৳30,00,000, labelled "derived: daily × 30" |

### 8.3 What the founder sees after each answer

After every answer: the `ChangeCard`, the readiness meter, and the numbers already meaningful. Never a blank results area: missing parts show as "needs: …" with the question that fills them.

### 8.4 "I don't know" handling

| Requirement | Rule | Source |
|---|---|---|
| M03-8.10 **[MUST]** | Three choices in one line: **Use a typical value** (a `ProposedValueCard`), **Answer a simpler question** (the proxy in §8.2), **Decide later** | M02-8.8; `[ai-plan-generators D1]` |
| M03-8.11 **[MUST]** | A proposal shows value, range, source, definition, **region fit** and date checked. Library (§5.2) first; live research second. A US-only entry is shown with "US listed companies: not a Bangladesh figure" and is offered only as context, never with a one-tap "use this" for margins, cover days or shrinkage | M03-5.5 |
| M03-8.12 **[MUST]** | **No source, no proposal.** Eid uplift, new-branch sales and staff pay have no source today: the AI offers only the proxy or "decide later" | FD-41 by analogy |
| M03-8.13 **[MUST]** | "Decide later" leaves the input blank and its component off or planned-on (M03-3.3); it never inserts a "conservative default" | M02-8.10 |
| M03-8.14 **[MUST]** | Founder facts (cash, sales, stock held, rent, salaries, loans) are never proposed from research | §4 legend |
| M03-8.15 **[MUST]** | `why_it_matters` ("Each extra day of supplier credit adds ৳1.4 lakh to your lowest cash") comes from an engine `simulate` run, never from the model's words | rev3-ai-copilot §5.2 |
| M03-8.16 **[SHOULD]** | "You decide the rest": a bulk proposal for every open input with a library or research source; one summary card; Undo all. **Fallback:** one question at a time | rev3-ai-copilot §4.5 |

### 8.5 What appears after N answers

| Level | After | The founder sees | How it is computed |
|---|---|---|---|
| **L1 Snapshot** | Q01–Q05: **five answers, the first one tap** | "At last month's numbers you make about **৳90,000 a month** before tax. You need **৳25 lakh of sales a month** to break even. If nothing changes, cash in 12 months is about **৳22.8 lakh**." (Example: cash ৳12 lakh, sales ৳30 lakh, margin 18%, running cost ৳4.5 lakh.) Labelled "before tax, VAT not separated yet, stock held at today's level" | Snapshot lines on (M03-3.7); break-even per J-34 on the snapshot lines |
| **L2 Working model** | + Q06–Q10 (ten core answers) | Sales and realised margin by category and branch; stock, purchases and supplier payables; cash conversion cycle; the cash path including stock and supplier credit; the first recommendations | Category pairs and the tender mix on; snapshot sales and goods-cost lines off |
| **L3 Full plan** | + Q11–Q16 (sixteen core answers) | Three statements; itemised costs by branch; Eid cash plan; tax (BD pack or bands) and VAT; DSCR if there are loans; all detectors | Costs switch-on batch done (snapshot cost off); tax set; festival months set |
| **Purpose** | + Q17 | Loan: the "New loan" scenario with DSCR and lowest cash. Branch: the "New branch" scenario with set-up cost, payback and the effect on company cash | Scenario filled |

### 8.6 "Fill it in myself": the manual form

Same inputs, same IDs, same operations. Sections in interview order; each ends with a **Switch on** button enabled when its required inputs are filled (M03-3.3). The founder can jump to any section.

| # | Section | Fields (in order) | Switches on |
|---|---|---|---|
| 1 | Your business | SH-B01, SH-B03, SH-B04, SH-B05, SH-B10, SH-B06–SH-B08 | Model settings, tax pack |
| 2 | Today | SH-F01, SH-B09, SH-B11, SH-B12, SH-B13 | Snapshot lines (L1) |
| 3 | Branches | SH-B02 (`SegmentedControl`), SH-S01 (a `Switch` per branch), SH-S02 | Branch items |
| 4 | Sales and margins | SH-S03, SH-S05 (`GridEditor`), SH-S06, SH-M01–SH-M03, SH-S08, SH-S09 | Category sales lines (snapshot sales and goods cost off) |
| 5 | Stock and suppliers | SH-H02, SH-I01–SH-I05, SH-W01, SH-W02 | Category stock lines |
| 6 | How customers pay | SH-P01–SH-P03 | Payment fees |
| 7 | Staff | SH-T01–SH-T07 | Held for section 9 |
| 8 | Rent and bills | SH-O01–SH-O11 | Held for section 9 |
| 9 | **Switch on costs** | A summary: itemised total vs your snapshot total, by line | All filled cost lines on, snapshot cost off (M03-3.7) |
| 10 | Equipment and new branches | SH-K01–SH-K09, SH-H01 | Capex lines; "New branch" scenario |
| 11 | Loans and owner | SH-F02–SH-F09 | Loans, CC line, "New loan" scenario |
| 12 | Tax | SH-Z01–SH-Z09, SH-O09 | Tax components |
| 13 | Extras | SH-S10–SH-S14, SH-M04, SH-H03, SH-H04 | As filled |

---

## 9. Recommendation detectors for retail

**Rules for every detector** **[MUST]** (same as M02 §9, with the M02 review lessons):
- The trigger is a pure function over engine outputs (M07).
- The threshold carries its RB ID, an arithmetic definition, a founder-set value, or the label "Finioo policy (editable)". **No US benchmark is a threshold** (M03-5.5).
- Every fix is a batch of **input changes or toggles only** (D9), usually in a new scenario, run through `simulate` before it is shown. The card leads with the engine-computed impact (`RecommendationCard`: `title`, `impact`, `reason`, `action`).
- **Break-even caveat:** a fix that changes price, margin, stock cover or a sales assumption shows how far customer response could go before the fix stops helping, and the label "assumes no change in what customers buy" (M02 review #4).
- **Stage-aware:** each detector states which months and which kinds of shop it applies to.
- **Never proposed as a fix:** delaying or cutting the festival bonus (a legal entitlement, `[C-26]`), paying VAT or tax late, or a loan rate the founder has not been offered.

| # | ID | Trigger | Threshold and source | Fix (inputs and toggles only) | Impact shown, and caveat | Stage-aware | Tag |
|---|---|---|---|---|---|---|---|
| 1 | RT-CASH-LOW | In the next 12 months: cash below minimum cash, any funding gap, or the CC line drawn above 90% of its limit | Minimum cash: founder (SH-B09; blank = 0). Funding gap: arithmetic (FD-04). 90%: RB-P2 POLICY | (a) In "New loan": a CC limit sized by goal seek to keep cash above the minimum (rate and fee left for the founder to enter from the bank's offer); (b) fewer cover days in the categories with the most days (SH-I01); (c) more supplier days (SH-W01), labelled "only if your suppliers agree"; (d) a later opening month or capex date (SH-K08, SH-K01); (e) lower owner drawings (SH-F06) | Δ lowest cash and its month. Caveat on (b): "fewer days of stock can mean lost sales on popular lines; value mode does not model stock-outs" | Pre-opening shops: phrased as "set-up funding need" | **[MUST]** |
| 2 | RT-EID-CASH | In the window of each festival month (the month and the two before, RB-P1): cash below minimum, a funding gap, or CC above 90%; an info card (not a warning) when the year's lowest cash falls in the window | As RT-CASH-LOW; window RB-P1 POLICY | (a) Smaller or earlier pre-Eid stock build (SH-I03); (b) longer supplier credit for the pre-Eid order (SH-W02, **[SHOULD]** with EG-R08); (c) CC limit as RT-CASH-LOW (a); (d) a short-term loan in "New loan" | Δ lowest cash in the window. Caveat: "if Eid sales are 10% lower than you entered, cash is ৳X lower" (simulate on SH-S09) | Off until festival months are set; then an open question "Set your Eid months" | **[MUST]** |
| 3 | RT-STOCK | (a) Units-mode key item: unmet demand > 0 in any month (stock-out). (b) Any category whose cover days (incl. the pre-Eid step) exceed the shelf life the founder entered (overstock and spoilage risk). (c) Info only: whole-store DIO beside RB-03's US context | (a) Arithmetic `[B-44 · NA-E]`. (b) Founder fact (SH-I05). (c) US context, never a warning | (a) More months of cover or a lower minimum order (SH-S13). (b) Cover days down to the shelf life (SH-I01, SH-I03) | Δ cash tied up in stock; for (a) Δ sales recovered. Caveat on (b) as RT-CASH-LOW (b) | (a) Key items only; (b) categories with a shelf life | **[MUST]** (a, b); **[SHOULD]** (c) |
| 4 | RT-CCC | Cash conversion cycle > 0 days while net sales grow over the next 12 months (growth absorbs cash), or the cycle lengthens by more than 10 days year on year | 0 days: arithmetic (the definition of the cycle, F-09). 10 days: Finioo policy (editable) | Supplier days (SH-W01), cover days (SH-I01), credit days for account customers (SH-P03) | "Each extra day of supplier credit adds ৳X to your lowest cash" (simulate one day) | Needs 12 forecast months of trading | **[SHOULD]** (fallback: CCC shown on Home without a card) |
| 5 | RT-MARGIN | (a) A category whose realised margin after shrinkage is below its payment fees plus %-of-sales costs (each ৳ sold loses money). (b) Margin below a Bangladesh benchmark | (a) Arithmetic. (b) **No BD source** (RB-30): held | (a) A margin step from a better supplier price or trade discount (SH-M02); lower shrinkage as a "what if" (SH-I02); a price rise only when SH-M03 (MRP cap) is off | Δ gross profit; for a price rise of p% on margin GM: "better unless unit sales fall by more than p ÷ (GM + p)" (for example 5% on 15% → 25%), labelled "assumes no change in what customers buy" | Not in a new branch's first 3 months | **[MUST]** (a); **[SHOULD]** (b, after P3B-R03) |
| 6 | RT-VAT-REG | Forecast turnover over 12 months (basis per EG-R09) reaches ৳50 lakh while the regime is VAT turnover tax or not registered; an info note when an unregistered shop's turnover reaches ৳30 lakh (enlistment floor UNVERIFIED) | ৳50 lakh: RB-07 `[E-24 · CORR]`; lead 3 months RB-P3 POLICY; M01 §6.10 guardrail | A scenario with regime (1) from the crossing month (a regime choice, which any actor may set) | Δ net revenue at unchanged shelf prices, output VAT, input credit gained, Δ profit and cash. Caveat: "to keep net revenue the same, shelf prices would need to rise; how customers respond is not modelled" | BD pack only; regimes (4) and unregistered only | **[MUST]** |
| 7 | RT-TT-INCOME | A company's receipts net of VAT in an income year reach ৳50 lakh and turnover tax exceeds regular tax (including loss years) | RB-08 `[E-12 · CORR]` (threshold UNVERIFIED for FA 2026, labelled) | Enter advance-tax payments (SH-Z07) to spread the cash; otherwise informational | The extra tax and the 15 March payment month; "turnover-tax credit carried forward is not modelled yet (M01 SHOULD)" | BD company pack only; the first short income year labelled | **[MUST]** |
| 8 | RT-BRANCH-PAYBACK | In "New branch": payback not reached within the horizon, or later than the founder's target (SH-F09) | Horizon: arithmetic. Target: founder-set; no default (no source) | Opening month (SH-K08); set-up cost lines (SH-K01–SH-K04); rent (SH-O01); and, as a "what if", the expected sales share (SH-K09) with the share that meets the target found by goal seek (M08) | Payback months; Δ lowest cash; Δ minimum DSCR. Caveat: "the new branch's sales are your assumption; at X% of Main shop the branch pays back in N months" | Branch months before opening excluded | **[SHOULD]** (fallback: payback shown on Home) |
| 9 | RT-DSCR | Minimum annual DSCR (BB form, all loans) below 1.0 (critical), or below the bank's covenant if entered (warning) | 1.0: arithmetic (EBITDA does not cover debt service). Covenant: founder (SH-F08). **No default threshold** (RB-29) | In "New loan": a longer tenor, a grace period, equal-principal vs annuity, or a smaller amount sized by goal seek to the covenant (SH-F05); cost lines as labelled "what if" | Minimum DSCR and its year; Δ lowest cash | Partial first fiscal years shown separately and excluded from the minimum unless debt service falls in them; only when a loan exists or is planned | **[MUST]** |

Ranking, merging and dismissal follow M07. RT-CASH-LOW and RT-EID-CASH merge when the low point falls in a festival window. RT-DSCR and RT-CASH-LOW merge in the "New loan" scenario.

---

## 10. Golden-model link

M01 §12.4 specifies G2 (units mode) and G2-V (value mode, FD-35) completely. This section maps them onto the template **by setting inputs and toggles only** (no structure added by hand) and reports, without fixing, every place where M01 and this template do not line up. Fixture values (VAT regime (1), 1.5% card fee, 60% basic share, 2% shrinkage, the seasonal index) are **test inputs, never template defaults** (M03-3.2).

### 10.1 G2-V is this template's Single-shop configuration **[MUST]**

| G2-V element (M01 §12.4) | Template part | Inputs set |
|---|---|---|
| BDT; start 1 Jul 2027; 36 months; July–June; IFRS for SMEs | Model settings | SH-B03, SH-B06 = Jul 2027, SH-B07 = 36, SH-B08 |
| BD estimate pack MUST scope (27.5%, turnover tax 1% ≥ ৳50 lakh, losses 6 years, tax depreciation = book, no advance tax, final 15 March) | Company pack | SH-B05 = company; SH-Z05, SH-Z06 pack values; SH-Z07 none |
| VAT regime (1), 15%, input VAT creditable, monthly settlement, negative net carried forward (G2's unit prices are VAT-inclusive; G2-V's category amounts are net, so their basis is excluding VAT, M01-4.38) | VAT | SH-Z02 = (1) |
| Minimum cash ৳5,00,000 | Settings | SH-B09 |
| Opening cash ৳1,50,00,000; share capital ৳1,50,00,000 (15,00,000 × ৳10); pre-revenue | Opening equity, cash | SH-F01, SH-F02, SH-B10 = opens in the start month |
| Three categories, July 2027 net sales grocery ৳20,00,000, fresh ৳16,00,000, household ৳15,00,000; 2% a month compound to June 2028, then 0.5%; seasonal index Jul 1.00 … Jun 0.90 | `sales.cat_grocery`, `sales.cat_fresh`, `sales.cat_household` on `br_01`; every other category off | SH-S03, SH-S05 (growth then growth, with the seasonal index), **SH-S06 = excluding VAT** (G2-V states net sales; see finding F-2) |
| Gross margin 15% / 20% / 16%; cover 30 / 7 / 45 days; fresh shrinkage 2% of net sales at cost; opening stock 0 | `stock.cat_*` value mode | SH-M01, SH-I01, SH-I02, SH-H02 = 0 |
| Sales 60% cash, 40% card; card settles in 2 days (28/30, 2/30); card fee 1.5% of card collections, charged by the gateway, no VAT on the fee | Tender mix | SH-P01 (cash 60%, card 40%), SH-P02 (card: 1.5%, charged, 2 days, no VAT) on each category line — EG-R01, now M01 §4.1.12 (EG-18; finding F-1) |
| Suppliers paid 30 days after purchase | Supplier terms | SH-W01 = 30 |
| Group roles from 1 Jul 2027: store manager 1 × ৳60,000; cashiers 6 × ৳18,000; floor staff 10 × ৳15,000; fresh section 3 × ৳17,000; basic 60%; 8% increment each July from July 2028; no burden; festival bonus k = 1.0, months Feb 2028, May 2028, Feb 2029, Apr 2029, Feb 2030, Apr 2030 | `people.store_staff` on `br_01` | SH-T01, SH-T03 = 0, SH-T04, SH-T05 (July wages ৳3,69,000 as M01) |
| Rent ৳3,00,000 a month, paid quarterly in advance (Jul, Oct, Jan, Apr), +10% from July 2029, no VAT | `opex.rent` | SH-O01 (step value spec, quarterly in advance) |
| Utilities ৳1,20,000 a month plus 0.5% of net revenue | `opex.utilities_fixed`, `opex.utilities_variable` | SH-O04, SH-O05 (base: total net sales of `br_01`, equal to total net revenue with one branch; M01-2.9a (4); finding F-5) |
| Functions (M01 revision 6, finding F-12): cost of sales for goods, shrinkage and card fees; selling for staff, rent, utilities, marketing and store depreciation; G&A for administration | Template presets (§3.4, §3.5) | None: the presets already give these functions |
| Marketing ৳2,00,000 a month Jul–Sep 2027, then ৳75,000; administration ৳50,000 | `opex.marketing`, `opex.admin` | SH-O07 (step), SH-O08 |
| Utilities, marketing and administration: 15% VAT on top, creditable, paid 30 days later; card fees no VAT | Cost-line VAT and timing | SH-O09 (creditable, 15%) on those three lines; SH-O12 = 30 days |
| Fit-out ৳60,00,000 (furniture, 60 months); refrigeration ৳25,00,000 (plant and machinery, 96 months, residual 10%); POS and computers ৳8,00,000 (IT, 36 months); bought 1 Jul 2027; 15% VAT on top, creditable; half paid on purchase, half 60 days later | `capex.fitout`, `capex.refrigeration`, `capex.pos_it` on `br_01` | SH-K01–SH-K03 (incl. VAT flag, split, residual), SH-K06 = 0 ("anything not stated is zero"), SH-K07 = 60 / 96 / 36 months |
| Term loan ৳50,00,000 drawn 1 Jul 2027, 12% (`r/12`), 6 months' grace with interest paid, then 54 equal monthly principal instalments | `financing.sanctioned_loans` (Main) | SH-F05 fields on a Main row |
| Credit line ৳20,00,000 at 13%, auto-sweep to ৳5,00,000 with a ৳2,00,000 buffer, interest on last month's balance, no commitment fee | `financing.cc_line` | SH-F04 |
| No dividends | — | — |

**M03-10.1 [MUST]:** test T-M03-02 instantiates the template, applies the Single-shop preset, sets the inputs above **through the answer mapper and the form** (not raw JSON), and must reproduce the G2-V worked values of M01 §12.4 exactly (July 2027: cost of sales ৳17,00,000 / ৳12,80,000 / ৳12,60,000; fresh shrinkage ৳25,600; purchases total ৳80,28,825.81; input VAT on purchases ৳12,04,323.87; goods margin after shrinkage ৳8,34,400; card fee ৳32,844 on ৳21,89,600 collected; **gross profit ৳8,01,556.00** after the card fee, which is cost of sales (M01 revision 6 relabelled the ৳8,34,400; finding F-12); wages ৳3,69,000), then every compared output of M01's protocol.

### 10.2 G2 through the key-item slots **[SHOULD]**

G2's three products map to `sales.item_1`–`_3` and `stock.item_1`–`_3` (units mode, FIFO) on `br_01`, with all value-mode categories off: units 20,000 / 8,000 / 5,000 in July 2027; prices incl. VAT ৳115 / ৳230 / ৳345 (entered); unit costs ৳85 / ৳160 / ৳250, +5% from 1 Jul 2028; months of cover 1.0 / 0.25 / 1.5; minimum order 0 / 0 / 1,000 units; fresh shrinkage 2% of stock after sales; everything else as §10.1. T-M03-06 must reproduce M01's G2 July values (purchases 40,000 / 10,000 / 12,500 units; closing 20,000 / 1,960 / 7,500 units; fresh write-off ৳6,400). Fallback while key items are not shipped: G2 stays an engine-level test in a Blank model (M01 §12.4), unaffected.

### 10.3 G2-VB: a second branch **[SHOULD]**

Written for the BBA reviewers to rebuild in Excel from this text only (D5, M01 §12.4 protocol). Rates are **test fixtures**, not benchmarks.

**Definition:** G2-V exactly as §10.1, plus branch `br_02` switched on from **1 Jul 2028** with only these lines (everything else for `br_02` is zero or off):
- `sales.cat_grocery` on `br_02`: net sales ৳15,00,000 every month from July 2028 (constant; no growth, no seasonal index); same tender mix and card terms as `br_01`.
- `stock.cat_grocery` on `br_02`: gross margin 15%, cover 30 days, no shrinkage, opening stock 0, suppliers paid 30 days after purchase.
- `opex.rent` on `br_02`: ৳1,50,000 a month, paid in the month, no VAT.
- `capex.fitout` on `br_02`: ৳40,00,000 ex-VAT, furniture and fittings, 60 months, residual 0, bought and available 1 Jul 2028, 15% VAT on top (creditable), paid in full on purchase.
- No staff, utilities or other costs for `br_02` (a deliberately thin fixture).

**Worked check values for `br_02`, July 2028** (prepared by hand from this text; a 31-day month):

| Cell | Value |
|---|---|
| Net sales; output VAT | ৳15,00,000.00; ৳2,25,000.00 |
| Cost of sales (85%) | ৳12,75,000.00 |
| Target closing stock (30 × 12,75,000 ÷ 31) | ৳12,33,870.97 |
| Purchases; input VAT on purchases | ৳25,08,870.97; ৳3,76,330.65 |
| Card collections in July (40% × ৳17,25,000 × 28/30); card fee 1.5% | ৳6,44,000.00; ৳9,660.00 |
| Rent | ৳1,50,000.00 |
| Fit-out depreciation (40,00,000 ÷ 60); input VAT on fit-out | ৳66,666.67; ৳6,00,000.00 |
| Branch contribution (§6: sales − cost of sales − card fee − rent) | ৳65,340.00 |

**Metamorphic check (T-M03-08):** every `br_01` line and every company-level line that does not depend on `br_02` (for example the `br_01` stock roll-forward) must equal G2-V's values in every month; switching `br_02` off must reproduce G2-V exactly.

### 10.4 Template tests

| Test | What it proves | Tag |
|---|---|---|
| T-M03-01 | Instantiating the template (all parts off, `br_01` planned-on) passes every identity and shows "needs: …"; no `E_NULL_REQUIRED` (M01-7.15a) | **[MUST]** |
| T-M03-02 | G2-V via the template (§10.1) matches the G2-V workbook | **[MUST]** |
| T-M03-03 | Lint: every numeric `template_default` has an RB ID with status VERIFIED or POLICY and is not a US context entry, or is definitional, an M01 default or a pack value | **[MUST]** |
| T-M03-04 | Metamorphic: Single shop → Multi-branch (3 branches) → Single shop with no other change reproduces identical inputs and outputs (M03-3.4); switching on a branch item whose values are all zero changes no output | **[MUST]** |
| T-M03-05 | Answer-mapper vectors (§8.2 table) | **[MUST]** |
| T-M03-06 | G2 via key items matches the G2 workbook | **[SHOULD]** |
| T-M03-07 | Snapshot to itemised: across the costs switch-on batch, no month contains both `opex.snapshot` and an itemised cost; the batch's `ChangeCard` totals equal the engine's before and after totals; leaving the costs block unfinished leaves every itemised line off (M03-3.7) | **[MUST]** |
| T-M03-08 | G2-VB rebuild and the metamorphic check of §10.3 | **[SHOULD]** |

### 10.5 Consistency findings for M01 (reported here; resolved in M01 revision 6)

| # | Finding | Where in M01 | Effect on golden values | Handed to | Resolution in M01 revision 6 |
|---|---|---|---|---|---|
| F-1 | G2's "60% cash, 40% card; card fee 1.5% of card collections, charged by the gateway" has **no primitive** on `revenue.unit_sales` or `revenue.direct`: payment channels exist only on `revenue.subscription` (M01-4.20), `cost.payment_fees` is defined on "collections through that channel", and §4.2.2 says a unit-sales stream "uses cost.per_unit instead", which cannot express a % of card collections | §4.1.1, §4.1.4c, §4.2, §4.2.2, §12.4 G2 | None if EG-R01 is built as G2 describes | EG-R01 | M01 changed: EG-18 (§4.1.12, M01-4.35); G2 states its tender settings that way; G2's card values rechecked per line and unchanged (AC-70) |
| F-2 | G2-V enters "net sales", but the BD pack's default basis is VAT-inclusive (E-20) and §4.1.7 does not state the amount basis of `revenue.direct` | §4.1.7, §12.4 G2-V | None once the basis is explicit | EG-R06 | M01 changed: EG-23 (M01-4.38); G2-V's lines set the basis to excluding VAT; values unchanged |
| F-3 | G2's sales seasonality is a fixed calendar index (peaks in March and April every year) while its festival bonus months move (February/May 2028 → February/April 2030). As a test this is fine; as a retail story it misplaces the Eid peak by up to two months by year 3, and a calendar index cannot follow Eid | §2.6 `seasonal_index`, §12.4 G2 | None (fixture) | EG-R03 | M01 right: the index is a value-spec fixture, now labelled so in G2; the Eid peak uses EG-20 (M01-2.13, AC-73). No change here |
| F-4 | Value mode is described as running "per category item"; this template runs it per **branch** item, with one instance per category (FD-30 allows either). The same applies to group-role headcount, asset and deposit lines with a dimension | §4.2.1, §4.4, §4.5 | None (one branch item in G2/G2-V) | EG-R02 | M01 changed: EG-19 (M01-2.9a (1)–(3)); G2-V says both layouts give identical lines |
| F-5 | The utilities slot "total net revenue" must read the same branch item in a branch-dimensioned model, or every branch's utilities would scale with company sales | §12.4 G2 opex; M01-2.9 | None (one branch) | EG-R02 | M01 changed: M01-2.9a (4), per-item reads of aggregate slots, plus a guardrail for members without the dimension |
| F-6 | The VAT turnover-tax regime is SHOULD in §0.2 and §4.8.4's rule table, but the retail regime table (headed **[MUST]**) says "the engine supports all four" | §0.2, §4.8.4 | None (G2 uses regime (1)) | EG-R07 | M01 changed: EG-24 (M01-4.39) MUST fallback; regime table tagged per row |
| F-7 | P3B-08 is partly answered by a secondary report: supermarkets apply the standard 15% with input credit and no extra 7.5% trade VAT (The Daily Star, 20 Feb 2025; RB-20). M01's regime (2) row may no longer apply to supershops; G2's regime (1) fixture matches the reported practice | §4.8.4, P3B-08 | None | P3B-R01; M01 next revision | M01 changed: regime (1) and (2) rows cite the report (secondary); P3B-08 and O-25 partly answered; G2's fixture noted as the reported practice; no default (FD-R05) |
| F-8 | The VAT registration guardrail uses "forecast annual turnover" without saying whether that is a fiscal year or any 12 consecutive months | §6.10 | None | EG-R09 | M01 changed: EG-26 (M01-6.24a): complete fiscal years and 12-month windows, first crossing only |
| F-9 | G2-V is not a value-mode restatement of G2: household margin 16% (G2: 1 − 250/300 = 16.67%) and fresh shrinkage on sales (G2: on stock) give different July values (household cost of sales ৳12,60,000 vs ৳12,50,000; fresh loss ৳25,600 vs ৳6,400). This is intended by G2-V's text; noted so a reviewer does not file it as a defect | §12.4 | None | Note only | M01 right: intended; G2-V now states it with the arithmetic |
| F-10 | DSCR is a MUST metric for this template's bank-loan job (BB form, M05), while M01 §6.10 lists "DSCR below threshold" as LATER from M09 and FD-07 waits for the hospital template | §6.10; §14 (FD-07 deferred) | None | FD-R08; M05 | M01 changed: debt-service series M01-4.43 [MUST]; §6.10 says the metric is M05's and the warning RT-DSCR's; FD-07 stays with M09 (O-33) |
| F-11 | The fees on Bangla QR are reported "including VAT" (RB-21), while G2 fixes "card fees carry no VAT"; whether VAT on payment fees is creditable for a VAT-registered shop is unsourced | §12.4 G2 opex note; P3B-08 | None (fixture) | P3B-R02 | M01 right for G2 (fixture kept, now noted); `fee_vat` setting in M01-4.35; P3B-32 |
| F-12 | Found by M01 revision 6 while reconciling: G2's line functions were not stated, and G2-V's "gross profit ৳8,34,400" left out the card fee (cost of sales by default) | §12.4 G2 | **G2-V gross profit ৳8,34,400 → ৳8,01,556.00** (৳8,34,400 kept as "goods margin after shrinkage"); G2 gross profit ৳8,30,756.00 added | M03-10.1 above | M01 changed: G2 "Functions" paragraph matching this template's presets; M03-10.1 updated |

---

## 11. Founder decisions for this module

Answer each with **"Yes"** (accept) or **"Change to: …"**. Cost: **S** up to 2 days, **M** 3–7 days, **L** more than 7 (founder with Claude). M05's metric decisions are not reopened here. Global FD numbers are assigned when accepted.

### 11.1 Summary

| ID | Question | Recommendation | Cost | Tag |
|---|---|---|---|---|
| FD-R01 | One retail template with presets, or separate small-shop and supershop templates? | One template; Single shop and Multi-branch presets; online as a switch | S | **[MUST]** |
| FD-R02 | How are branches and categories arranged, and how many slots ship? | Branch is the one dimension (10 + online); each category is its own pair of lines (6 + 2 spares); 3 key items in units mode as SHOULD | S (+ EG-R02) | **[MUST]** |
| FD-R03 | Which number leads Home? | Lowest cash in the next 12 months for every purpose (MUST); DSCR and branch-payback heroes later (SHOULD) | S | **[MUST]** |
| FD-R04 | First run: snapshot first, and how to avoid double counting? | Snapshot after 5 answers; itemised costs switch on together in one batch | S | **[MUST]** |
| FD-R05 | Should the template pre-select a VAT regime for supershops? | No; the founder chooses, with the press report shown beside "standard 15%" | S | **[MUST]** |
| FD-R06 | Card, wallet and gateway fees: defaults? | None; the AI may propose from cited sources with a badge | S | **[MUST]** |
| FD-R07 | How is the Eid peak modelled? | Dated uplift months and % (EG-R03) plus a pre-Eid cover step; forward cover later | S (+ EG-R03) | **[MUST]** |
| FD-R08 | Which DSCR does the loan check use, and what threshold? | Bangladesh Bank's EBITDA ÷ (interest + principal due), annual, all loans; 1.0 as the arithmetic floor; the bank's covenant if entered; no shipped 1.2 | S | **[MUST]** |
| FD-R09 | Detector thresholds with no Bangladesh source? | Ship arithmetic, founder-set and labelled-policy thresholds only; US benchmarks as context, never thresholds | S | **[MUST]** |
| FD-R10 | Do operating cost lines claim input VAT by default? | No: "amount as paid, no VAT credit" until the founder marks a line creditable | S | **[MUST]** |
| FD-R11 | Is online selling in V1? | As SHOULD: an `online` branch item with gateway and cash-on-delivery channels and a delivery cost; returns LATER | M | **[SHOULD]** |
| FD-R12 | Are category sales driven by transactions × basket? | Not in the MUST scope: amounts by category (the mapper can derive them from bills × basket); a live driver is SHOULD (EG-R05) | S / M | **[MUST]** / **[SHOULD]** |

### 11.2 Detail

**FD-R01 One template or two** · cost S · [MUST]
- *Question:* Should a solo shopkeeper and a supershop chain use one template with presets, or two templates?
- *What you'll see:* One "Supershop / retail" card. After "How many branches?", a Single shop / Multi-branch switch at the top of Build. A shop that later opens a second branch switches one item on and keeps everything typed.
- *Options:* (a) one template, two presets, online as a switch; (b) two templates; (c) one template, no presets.
- *Recommendation:* **(a)**. The AI cannot add branch items or lines (FD-33), so the template must carry them anyway; presets only choose what is on. One golden model (G2-V) plus variants.
- *Source:* D2 revised, D11; FD-33; §2.1.

**FD-R02 Branches and categories** · cost S, plus EG-R02 · [MUST]
- *Question:* With one list per line (FD-30), which list is branch and how are categories kept apart? How many of each ship?
- *What you'll see:* A grid with categories down the side and branches across the top. "Grocery in Mirpur: ৳12 lakh a month, margin 15%, 30 days of stock." Ten branches and an online item ready to switch on; six named categories and two spares.
- *Options:* (a) branch is the dimension, categories are separate lines; (b) category is the dimension, each branch a copy of every line; (c) no branches in V1.
- *Recommendation:* **(a)** with 10 + 1 branch items and 6 + 2 categories. It gives per-branch profit and payback from one list, and the AI can switch a branch on with one toggle. (b) needs ~150 pre-shipped lines; (c) drops the new-branch job. An 11th branch is added by hand.
- *Source:* FD-30 (D12), FD-33, FD-35; M01-2.8, M01-2.9.

**FD-R03 The hero number** · cost S · [MUST]
- *Question:* Which single number leads Home?
- *What you'll see:* "Lowest cash in the next 12 months: ৳3.2 lakh in March 2028 (Eid month), below your ৳5 lakh minimum." Bank-loan and new-branch plans show minimum DSCR or branch payback as the first KPI card; as a later step they can become the hero.
- *Options:* (a) lowest cash for every purpose; (b) lowest cash for Run the shop, minimum DSCR for Bank loan, payback for New branch; (c) monthly profit.
- *Recommendation:* **(a)** now, **(b)** as SHOULD. Cash is the retail founder's first worry around Eid and supplier payments, the lowest cash and its month need no benchmark (H-26), and one hero layout keeps the MUST surface small (M02 review #13). Profit can be positive while cash runs out because of stock.
- *Source:* `[H-26 · NA-E]`, FD-04; M02 review #12–13.

**FD-R04 Snapshot first, and no double counting** · cost S · [MUST]
- *Question:* Should the first numbers appear after five answers, and how are snapshot and itemised costs kept from overlapping?
- *What you'll see:* After cash, last month's sales, margin and monthly running cost: monthly profit, break-even sales and cash in 12 months, labelled "before tax, VAT not separated". Staff, rent and bills you itemise are held until you finish the costs questions; then one card shows "your total ৳4.5 lakh → itemised ৳4.8 lakh" and switches over.
- *Options:* (a) snapshot first, itemised costs switched on together; (b) snapshot first, each itemised line switched on as filled with the snapshot reduced by the itemised amount; (c) no number until everything is itemised.
- *Recommendation:* **(a)**. It gives a useful number in five answers and cannot double count; (b) needs a remainder that drifts as salaries change (M02 review #1); (c) loses the early answer.
- *Source:* M02 FD-42; `reviews/M02-review-1.md` #1, #17; `[J-34 · CONF · ACCA]`.

**FD-R05 Supershop VAT regime default** · cost S · [MUST]
- *Question:* Should the template pre-select "standard 15% with input credit" for supershops?
- *What you'll see:* A required choice of five regimes, none pre-selected. Under "standard 15%", a note: "Press report (The Daily Star, 20 Feb 2025): NBR moved supermarkets to the standard 15% with input credit. Not yet checked against NBR's text."
- *Options:* (a) no default, the note shown; (b) pre-select standard 15% with a "secondary" badge.
- *Recommendation:* **(a)**. The regime changes net revenue, margins and cash by double-digit percentages; the only evidence is a press report, and FA 2026 has since changed VAT rules (E-21, E-24). M02's FD-47 made the same call for SaaS.
- *Source:* RB-20; M01 §4.8.4, P3B-08; M02 FD-47.

**FD-R06 Payment fees** · cost S · [MUST]
- *Question:* Should card, wallet and gateway fees and settlement days be pre-filled?
- *What you'll see:* Empty fee fields for each channel you use, with a "research this" button that returns, for example, "Bangla QR: at least 1% including VAT (Dhaka Tribune, 13 Jul 2026, press report)" or "SSLCommerz online: 2.5% (price list, Oct 2026)".
- *Options:* (a) no defaults; proposals only, badged; (b) pre-fill from the price list and press report.
- *Recommendation:* **(a)**. Till card fees are negotiated with each bank and no source was read; the QR fee is a press report of a new rule; the gateway price is one vendor's online list price.
- *Source:* RB-05, RB-21, RB-22; M02 FD-47 by analogy.

**FD-R07 The Eid peak** · cost S, plus EG-R03 · [MUST]
- *Question:* How should Eid sales, stock and cash peaks be modelled when Eid moves about 11 days earlier each year?
- *What you'll see:* "Eid months: Mar 2027, Feb 2028, Feb 2029 … sales +40% in grocery and personal care; 15 extra days of stock the month before." The festival bonus months come from the same list.
- *Options:* (a) dated uplift months and % on top of the normal pattern (EG-R03), plus a pre-Eid cover step; (b) a calendar seasonal index, as in G2; (c) month-by-month sales typed in a grid.
- *Recommendation:* **(a)**. (b) puts the peak in the wrong month within two years (finding F-3); (c) is a lot of typing over 60 months and loses growth. Forward stock cover (EG-R04) is SHOULD; until then the pre-Eid step on cover days does the same job.
- *Source:* M01 O-23 (festival dates are inputs); `[B-33 · NA-U]`; `[F-11 · NA-U · Brixx "cover sales in advance"]`.

**FD-R08 The loan check** · cost S · [MUST]
- *Question:* Which DSCR does the template show for a bank loan, and when does it warn?
- *What you'll see:* "Minimum DSCR 1.35 (FY2028-29): EBITDA ÷ (interest + principal due), as in Bangladesh Bank's rating guideline." A critical warning below 1.0; a warning below your bank's covenant if you enter it.
- *Options:* (a) BB's form, all loans, annual, no default threshold beyond 1.0; (b) the CFADS form (EBITDA − tax − working-capital change − maintenance capex); (c) BB's form with 1.2 as a default threshold.
- *Recommendation:* **(a)**, with (b) as a labelled variant when M09 builds it. BB's form is what Bangladeshi banks' rating system uses `[J-08 · CORR]`; 1.2 appears only as an example in a PPP guide `[J-10]`. This makes FD-07's local default concrete for retail without opening the hospital template.
- *Source:* RB-13; `[J-08 · CORR]`, `[J-10 · CONFLICT]`, `[J-11 · CORR]`.

**FD-R09 Thresholds without a Bangladesh source** · cost S · [MUST]
- *Question:* Ship detectors whose thresholds are not from a Bangladesh source?
- *What you'll see:* "Cash below your ৳5 lakh minimum in Feb 2028", "Fresh stock held 9 days, longer than the 5-day shelf life you entered", "CC line over 90% drawn (Finioo policy, change it in settings)". No "your margin is below the industry" warning until a Bangladesh source is read; US figures appear beside inputs as labelled context.
- *Options:* (a) arithmetic, founder-set and labelled-policy thresholds only; (b) also US benchmarks as thresholds with a region label; (c) only sourced thresholds.
- *Recommendation:* **(a)**. A US listed grocer's 26% margin says little about a Dhaka shop; a wrong "your margin is low" claim is worse than none.
- *Source:* §5; M02 FD-46.

**FD-R10 Input VAT on cost lines** · cost S · [MUST]
- *Question:* Should rent, utilities and other bills claim VAT credit by default?
- *What you'll see:* Each bill entered at the amount you pay, with a small "VAT charged and creditable?" switch per line.
- *Options:* (a) no credit until marked; (b) ask for every line; (c) assume 15% creditable on every line.
- *Recommendation:* **(a)**. It needs no unsourced rate and is conservative for profit when VAT is in fact creditable; which bills carry creditable VAT for a shop is unsourced (P3B-08). (b) adds a question per line.
- *Source:* `[E-22 · CORR]`; M01 §12.4 G2 (VAT on rent and card fees "not sourced; these are fixtures").

**FD-R11 Online selling** · cost M · [SHOULD]
- *Question:* Should V1 support a shop that also sells online?
- *What you'll see:* An "Online orders" switch that adds a branch-like column with online gateway and cash-on-delivery payments and a delivery cost.
- *Options:* (a) SHOULD as above; returns later; (b) MUST; (c) LATER.
- *Recommendation:* **(a)**. Light online sales fit the existing branch and channel design at small cost; returns on category lines need an engine change (EG-R11) and online-only businesses are a different template.
- *Source:* D11; §2.4.

**FD-R12 Transactions × basket** · cost S (a), M (b) · [MUST] (a) / [SHOULD] (b)
- *Question:* Should category sales be driven by the number of bills and the average basket?
- *What you'll see:* (a) "1,000 bills a day × ৳850" is turned into monthly category sales once, labelled "derived"; average basket shown as a KPI. (b) Changing the bills per day later moves sales automatically.
- *Options:* (a) amounts by category, with a one-time derivation and a KPI; (b) a live driver (EG-R05); (c) both.
- *Recommendation:* **(c)**, with (a) as MUST and (b) as SHOULD. Most shopkeepers know sales by day or month; a live driver needs an engine change.
- *Source:* `[B-07 · NA-E]`; catalogue K-17 (footfall × conversion × basket, [GAP]).

---

## 12. Engine gaps, open items, UNVERIFIED items and Phase-3b sources

### 12.1 Engine gaps for M01

Each item is something the retail template needs that M01 (revision 5) does not provide or does not state. None is invented here; each asks M01 to add or confirm. No G2 or G2-V value changes under any of them. **All eleven were folded into M01 revision 6** (2026-10-23) under the global IDs EG-18 to EG-28 (M01 §13.5); the Status column gives the place. The one golden-value change in that revision (G2-V's gross-profit label, finding F-12) comes from the G2 reconciliation, not from these gaps.

| # | Gap | Why the template needs it | Proposed M01 change | Tag | Status |
|---|---|---|---|---|---|
| EG-R01 | **No payment-channel (tender) mix on `revenue.unit_sales` or `revenue.direct`** (finding F-1) | Shops are paid in cash, by card, by wallet or QR, online and on account, each with its own fee and settlement days; G2 already relies on "60% cash, 40% card, 1.5%, 2 days" | A fixed list of seven channels declared by these two types: `cash`, `card`, `mfs_qr`, `online_gateway`, `cash_on_delivery`, `customer_credit`, `other` (renameable labels, as M01-4.20). Shares are values (any value spec, per dimension item), summing to 1 over enabled channels (ID-X09). Per channel: `fee_rate`, `fee_mode` (charged by the provider → `accrue_expense`; withheld from the settlement → expensed in the sale month and deducted from the receivable, cash arriving net at settlement, as store channels in §4.1.4a and the timing M02 EG-17 asks M01 to state), `settlement_lag` (a timing profile; days by F-02), `vat_on_fee` with a creditable flag. `customer_credit` carries the stream's credit timing and bad-debt rate (M01-4.7). `cost.payment_fees` reads collections per channel `[C-14 · NA-E]` | **[MUST]** | EG-18. **Folded into M01 rev 6 §4.1.12** (M01-4.35; AC-70, AC-71). Settings live on each sales line; `cash` and `customer_credit` are fee-free by the type |
| EG-R02 | **Dimension-generic behaviour is not stated** for inventory, group roles, assets and deposits (findings F-4, F-5) | The template puts `branch` on every branch-level line (FD-R02) | State: (1) both inventory modes run per item of whatever single dimension the instance has; (2) group-role headcount and pay take per-item values, and roster rows carry one item; (3) `asset.ppe` and `asset.deposit` take per-item cost, dates and terms; (4) a slot such as `sales_source` or "total net revenue" reads the **same item** when the reading instance has the same dimension (M01-2.9), and the company total otherwise; (5) a branch's activity starts where its per-item value specs start; an item that is off contributes 0 (M01-7.15a) | **[MUST]** (clarification) | EG-19. **Folded into M01 rev 6 §2.7** (M01-2.9a; AC-72); members of a total without the dimension are left out and named by a guardrail |
| EG-R03 | **No dated uplift** for festivals that move each year (finding F-3) | Eid moves about 11 days earlier each Gregorian year; a calendar `seasonal_index` misplaces the peak (FD-R07) | An optional `uplift` on flow inputs: a list of (month, % per item); `X'(t) = X(t) × (1 + u(t))`, applied after the value spec, `u ≥ −100%` (`E_RANGE`); the months and % are values that non-manual actors may set `[NA-E · arithmetic]`. Applies to `revenue.direct` amounts and `revenue.unit_sales` units. Fallback while not built: a `grid` value spec | **[MUST]** | EG-20. **Folded into M01 rev 6 §2.6** (M01-2.13; AC-73) |
| EG-R04 | Value mode sizes stock on the **current** month's cost of sales | Shops buy before Eid, not in the Eid month | Option `cover_basis = next_month`: `Target_close(t) = cover_days × COGS(t+1) ÷ D(t+1)` (the last horizon month uses its own COGS); loop-free because value-mode sales are inputs `[F-11 · NA-U · Brixx "cover sales in advance"]`. Fallback: the pre-Eid step on cover days (SH-I03) | **[SHOULD]** | EG-21. **Folded into M01 rev 6 §4.2.1** (M01-4.36; AC-74); allowed only with a direct sales source |
| EG-R05 | No **transactions × basket** driver for category sales | FD-R12 (b): bills per day and basket size moving sales live | A `revenue.direct` amount mode `transactions × basket × category share`, reading a template-created `custom.input` (transactions per branch) through a declared slot. Fallback: the mapper writes amounts once, labelled "derived" | **[SHOULD]** | EG-22. **Folded into M01 rev 6 §4.1.7** (M01-4.37; AC-75) as `transactions × basket × basket_share` |
| EG-R06 | The **amount basis** (incl. or excl. VAT) of `revenue.direct` is not stated (finding F-2) | A shop types sales as the till shows them (incl. VAT); G2-V types net sales | State that the common `tax` knob's price basis applies to direct amounts: `Net = Gross ÷ (1 + rate)` under "including" `[E-20 · CONF]`; BD default including | **[MUST]** (clarification) | EG-23. **Folded into M01 rev 6 §4.1.7** (M01-4.38; AC-76) |
| EG-R07 | The **VAT turnover-tax regime** is SHOULD in §0.2 but listed under a MUST heading in §4.8.4 (finding F-6) | Small shops at ৳30–50 lakh (segment R2) need it | Confirm a MUST fallback built from MUST primitives: sales VAT status "out of scope", purchase VAT non-creditable (E-22), and `opex.percent` 4% of turnover, nature "other taxes", **paid monthly**, labelled "paid monthly by assumption; the law uses four-month periods". The notified fixed amount and four-month periods stay SHOULD | **[MUST]** (clarification) | EG-24. **Folded into M01 rev 6 §4.8.4** (M01-4.39; AC-77); the line posts to Accrued expenses and is paid the month after |
| EG-R08 | Supplier terms cannot change **by date** | Longer credit on pre-Eid orders (RT-EID-CASH fix b) | Allow the purchase timing profile of `cost.inventory` to take a step value spec (a different profile from a date or for listed months). Fallback: the detector omits that fix | **[SHOULD]** | EG-25. **Folded into M01 rev 6 §4.2.1** (M01-4.40; AC-78) |
| EG-R09 | "Annual turnover" in the VAT registration guardrail has **no stated period** (finding F-8) | RT-VAT-REG must fire on the right month | State the basis: the guardrail evaluates every fiscal year and every 12 consecutive months and fires on the first crossing, labelled "legal period basis UNVERIFIED" (P3B-R01). Income turnover tax keeps its statutory income-year basis `[E-12 · CORR]` | **[MUST]** (clarification) | EG-26. **Folded into M01 rev 6 §6.10** (M01-6.24a; AC-79) |
| EG-R10 | A branch's **opening stock** is bought in its opening month | Value mode targets stock on that month's sales, so a new branch's first purchase lands in its opening month, not before | Per item, an optional `pre_opening_purchase_months` (0 or 1) that buys the first month's target stock one month earlier. Fallback: labelled "opening stock bought in the opening month" | **[SHOULD]** | EG-27. **Folded into M01 rev 6 §4.2.1** (M01-4.41; AC-80) |
| EG-R11 | **Returns** exist only on `revenue.unit_sales` | Online sales have returns (FD-R11) | `returns_rate` on `revenue.direct` with value-mode stock: returned goods back to stock at cost (M01 §4.1.1 returns convention) | **[LATER]** | EG-28. **Folded into M01 rev 6 §4.1.7** (M01-4.42; AC-81) |

**Six MUST** (EG-R01, R02, R03, R06, R07, R09; four of them clarifications), **four SHOULD**, **one LATER**. EG-R01 and EG-R03 are the only new mechanics in the MUST scope; both are value-only for the AI under D9.

### 12.2 Open items

| # | Item | Owner | By |
|---|---|---|---|
| O-M03-01 | The **answer mapper** for retail (margin vs markup, MRP trade discount, stock value → cover days, branch and category splits, daily → monthly sales, ranges); deterministic, tested by T-M03-05 | M06 | Before T3 |
| O-M03-02 | **By-branch views** across instances that share the `branch` dimension; definitions of branch contribution and branch payback (§6) | M05, M11 | Before T4 |
| O-M03-03 | **DPO VAT basis** (payables include input VAT; purchases exclude it): the payables twin of F-09's receivables note | M05 | Before M05 freezes F-09 |
| O-M03-04 | Purpose field storage, shared with M02 O-M02-03 | M11 | T1 |
| O-M03-05 | Benchmark library storage with a `region` field and a "context only, never a default or threshold" flag (M03-5.5) | M06 | T3 |
| O-M03-06 | Which published calendar the AI cites when proposing Eid months (government holiday list or the official moon-sighting announcement), and how often it is refreshed | M06 | T3 |
| O-M03-07 | Catalogue entries for markup (B-49), shrinkage % of sales (F-17), branch contribution, branch payback cash proxy, average basket, sales per square foot | Catalogue v1 (M01 O-21) | Before M05 |
| O-M03-08 | Bank validation (V-4, R19): how Bangladeshi banks size a supershop's CC limit against stock, which DSCR form and covenant they apply, what they ask for a new branch | Founder | Before the loan pack leaves "draft" |
| O-M03-09 | Proprietorship and firm slabs (P3B-09): segment R2 depends on them | Research | Before BD slabs ship |
| O-M03-10 | Withholding (VDS and TDS) on rent and supplier payments for a registered shop is not modelled (E-28 LATER); the pack says so | M01 / M11 | Pack wording |
| O-M03-11 | The MRP flag (SH-M03) is a planning switch only; its legal basis is not assessed (P3B-R08) | Research | Before any "you may not raise prices" wording |

### 12.3 UNVERIFIED items used by this module, and how each is contained

| Item | Where | Containment |
|---|---|---|
| Supershop VAT regime (secondary press report only) | SH-Z02, §3.7 | No default (FD-R05); UNVERIFIED badge on regimes (2) and (3); the press note shown as "what we found" |
| VAT turnover-tax enlistment floor; registration period basis | RT-VAT-REG | Info-only note at ৳30 lakh; "period basis UNVERIFIED" label (EG-R09) |
| Income turnover-tax threshold ৳50 lakh for FA 2026 | RT-TT-INCOME | Pack label (M01 O-03) |
| Shrinkage as % of sales at cost; NRF's measurement basis | SH-I02, RB-04 | "Basis may differ" note; never a default |
| Retail method under IAS 2.21–22 / SME 13.16 | Value mode | M01 label (P3B-06) |
| Cover-days and months-of-cover reorder rules | SH-I01, SH-S13 | Engine conventions (F-11 NA-U), tested by vectors |
| US benchmarks (RB-01 to RB-04) | Context bands | Region label; never defaults or thresholds (M03-5.5) |
| Payment fees and settlement days | SH-P02 | No default; badged proposals only (FD-R06) |
| Eid uplift, new-branch sales share, staff pay, rent | SH-S09, SH-K09, SH-T01, SH-O01 | Founder facts; no proposals ("no source, no proposal") |
| Branch contribution and payback definitions | §6 | Labels "before head office" and "contribution basis, not full cash flow" |
| Store costs classified as selling costs | §3.4 | Presentation choice, labelled |
| Useful lives for Bangladesh | SH-K07 | M01 per-class label |
| Days-to-weights on a 30-day month | SH-P02, SH-W01, SH-O12 | M01 label (O-16) |

### 12.4 Phase-3b sources still needed

Module-scoped numbering (`P3B-R`); M01's P3B-06 to P3B-09 also apply to this template. Web search was used for this module only for RB-01 to RB-04, RB-20 and RB-21 (accessed 2026-10-23).

| # | What is missing | Used in | Read first (authority) | Unblocks |
|---|---|---|---|---|
| P3B-R01 | **BD supershop VAT**: the NBR instruction behind RB-20 (Feb 2025) and its status after FA 2026; VAT on shop rent and on payment fees and whether it is creditable; the period basis of the ৳50 lakh registration test | SH-Z02, FD-R05, RT-VAT-REG, EG-R09 (extends M01 P3B-08) | NBR VAT instructions and SROs (nbr.gov.bd), VAT & SD Act 2012 as amended by FA 2026 (bdlaws); RRH 2026 and PwC as secondary | A regime proposal without a "secondary" badge; the BD retail pack leaving "estimate" |
| P3B-R02 | **Payment fees**: the Bangladesh Bank Bangla QR circular (MDR floor, any cap, VAT); card MDR schedules at the till; bKash, Nagad and other wallet merchant pricing; settlement days | SH-P02, RB-21, RB-22, finding F-11 | Bangladesh Bank PSD circulars (bb.org.bd); providers' merchant pricing pages | Channel proposals with a primary source |
| P3B-R03 | **Bangladesh supershop financials**: gross margin, inventory days, shrinkage, sales per branch | RB-23, RB-30, RT-MARGIN (b), SH-M01 context | ACI Limited annual report (ACI Logistics / Shwapno segment and notes), other listed retailers' audited statements on DSE; an industry association's published data | A Bangladesh context band; RT-MARGIN (b) |
| P3B-R04 | Cash-on-delivery courier fees and remittance days | SH-P02 (`cash_on_delivery`), SH-S14 | Published courier rate cards and merchant terms | COD proposals |
| P3B-R05 | Eid sales uplift and pre-Eid stock build for grocery retail in Bangladesh | SH-S09, SH-I03 | Retailers' monthly disclosures; Bangladesh Bank or BBS retail or consumption series | An uplift proposal |
| P3B-R06 | Sales and rent per square foot (Dhaka and district towns); a standard definition of sales per square foot | SH-S12, §6 | Retail industry glossaries (industry body); property-market reports | Dropping the NA-U label |
| P3B-R07 | Retail pay by role (cashier, floor staff, store manager); whether a minimum-wage gazette covers shop workers | SH-T01 | BBS wage and labour statistics; Minimum Wage Board gazettes | Salary proposals |
| P3B-R08 | Selling above the printed MRP (legal basis) | SH-M03, O-M03-11 | Consumer Rights Protection Act 2009 (bdlaws) | MRP wording |
| P3B-R09 | SME, term-loan and CC lending rates and practice in Bangladesh; DSCR covenants used for retail loans | SH-F05, RB-28, RB-29, RT-DSCR | Bangladesh Bank lending-rate statistics; bank interviews (V-4) | Rate proposals; a covenant band |
| P3B-R10 | NRF's shrink measurement basis (cost or retail value) in the full National Retail Security Survey report | RB-04 (completes M01 P3B-07) | NRF National Retail Security Survey 2023, full report | Removing RB-04's basis note |

---

## 13. Traceability

### 13.1 Catalogue IDs → where they are used

| Catalogue IDs | Verdict | Section |
|---|---|---|
| A-04, A-11, A-14, A-15, A-20, A-21, A-37 | CONF / NA-E | §3.1, §4 (value specs, null discipline, provenance) |
| B-07, B-13, B-33, B-35, B-44 | NA-E / NA-U | §3.3, SH-S05, SH-S08, SH-P01, RT-STOCK |
| NEW B-49 (markup and margin pricing) | NA-E | SH-M01, SH-M04, SH-S13, §6 |
| C-01, C-02, C-03, C-07, C-08, C-11, C-13, C-14 | CONF / NA-E | §3.4, §4.3, §4.5, §4.8, §6 |
| C-17, C-18, C-19, C-21, C-22, C-23, C-26, C-29, C-34 | various | §4.7 |
| D-01, D-02, D-03, D-07, D-21 to D-26, D-29, D-31, D-32, D-33, D-37, D-39, D-40; NEW D-41 | CONF / CORR / NA-U | §4.9, §4.10, §3.4 |
| E-02, E-11, E-12, E-19 to E-24, E-29 | CONF / CORR | §3.7, §4.11, §5.2, RT-VAT-REG, RT-TT-INCOME |
| F-01, F-02, F-05, F-06, F-09, F-10, F-11, F-13, F-14; NEW F-16, F-17 | CONF / CORR / NA-E / NA-U | §3.4, §4.4–§4.6, §4.12, §6, RT-STOCK, RT-CCC |
| G-06, G-18 | CONF / NA-E | §3.4, SH-H01 |
| H-01, H-26 | CONF / NA-E | §6, hero |
| I-38 | CONF | §3.6 (unsanctioned loans and branches stay out of Main) |
| J-08, J-10, J-11, J-19, J-20, J-23, J-32, J-34, J-35 | CORR / CONFLICT / CONF / NA-U | §5.2 RB-13, §6, RT-DSCR, RT-BRANCH-PAYBACK, FD-R08 |
| K-17 | GAP | §6 (average basket), FD-R12 |
| FD-03, FD-04, FD-05, FD-18, FD-27, FD-28, FD-30, FD-31, FD-33, FD-35, FD-36 | Decided (D12) | Cited where used |

### 13.2 Competitor lessons → template elements

| Lesson | Source | Where |
|---|---|---|
| Months on hand with a minimum order | `[liveplan §6.8 C10–C11]` | Units-mode key items (SH-S13) |
| Cover sales in advance; set stock levels; write-off % with repurchase | `[brixx §6.2]` | EG-R04 (forward cover), SH-I04, shrinkage |
| VAT on top vs included; VAT settled on invoice dates, cash on cash dates | `[brixx §8 Copy #5]` | SH-S06, §3.7 |
| One flat VAT % is wrong for Bangladesh | `[liveplan §8 Avoid #3]` | Regime choice per line (§3.7) |
| Inventory turnover on average inventory | `[liveplan §6.10 M7]` | §6 (CFA form) |
| Ask the purpose first; plain section questions; "Not sure" and proxies | `[ai-plan-generators §8.2 O1, O6, D1]` | Q01, §8.4 |
| AI inventing every number | `[ai-plan-generators D8]` | M03-3.2, M03-8.12 |

### 13.3 Old engine (PoC)

The PoC (`healthbuddy-calculator`) was a healthcare SaaS calculator with no stock, branch, tender or retail VAT inputs. Its general defects still apply through M01 (§13.2 there): unsourced constants (PoC H-7) → M03-3.2 and T-M03-03; payment fees on total revenue (PoC M-4) → EG-R01 per-channel fees on collections; capacity ignored (PoC M-3) → units-mode sales cap (RT-STOCK a).

### 13.4 M01 component types → template instances

| M01 type | Instances in this template |
|---|---|
| `revenue.direct` | `sales.snapshot`; `sales.cat_*` (8) |
| `revenue.unit_sales` | `sales.item_*` (3) **[SHOULD]** |
| `cost.inventory` value mode | `stock.cat_*` (8) |
| `cost.inventory` units mode | `stock.item_*` (3) **[SHOULD]** |
| `cost.percent` | `cogs.snapshot` |
| `cost.payment_fees` | `cogs.payment_fees` |
| `people.team` | `people.store_staff`, `people.head_office` |
| `opex.fixed` / `opex.percent` | rent, rent advance, utilities (2), generator, delivery, marketing, admin, spares (4), snapshot |
| `asset.ppe` / `asset.existing` / `asset.deposit` | capex (5), existing equipment, rent deposit **[SHOULD]** |
| `financing.term_loan` | existing, sanctioned and planned loans |
| `financing.credit_line` | `financing.cc_line` |
| `financing.owner_capital`, `financing.dividends` | owner, dividends |
| `custom.input` | `kpi.transactions`, `kpi.selling_area` **[SHOULD]** |
| Tax packs | BD estimate, generic with bands |

---

## 14. Revision log

| Revision | Date | Change |
|---|---|---|
| 1 | 2026-10-23 | First draft, written against M01 revision 5, M02 revisions 1 and 2 (structure; not edited), M02 review #1 (lessons applied), DECISIONS D2r–D14, sources-D-E-F-J and sources-B-C-H. New sources read: Damodaran margin and working-capital data (Jan 2026), NRF NRSS 2023 press release, The Daily Star (20 Feb 2025), Dhaka Tribune (13 Jul 2026). Nothing committed |
| 1 (alignment) | 2026-10-23 | After M01 revision 6 folded in EG-R01 to EG-R11 (as EG-18 to EG-28) and resolved findings F-1 to F-11: header, §0.1 items 11–12, §3.4 (`sales.<cat>`, `cogs.payment_fees`, `people.store_staff`), §10.1 (VAT basis row, tender row, utilities cross-reference corrected from F-6 to F-5, new functions row, M03-10.1 check values), §10.5 (resolution column, new F-12) and §12.1 (status column). **One check value changed:** M03-10.1's "gross profit ৳8,34,400" became "goods margin after shrinkage ৳8,34,400" and "gross profit ৳8,01,556.00". Nothing committed |
