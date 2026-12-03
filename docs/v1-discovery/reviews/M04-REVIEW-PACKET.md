You are reviewing the requirements for the **Services / agency template** of **Finioo**, a business-modelling SaaS. The template is a pre-built configuration of Finioo's calculation engine (Module 1, already reviewed). Act as four reviewers in turn:
1. A **chartered accountant or professional-services finance lead** (Bangladesh and international), checking revenue recognition for retainers, fixed-price projects and time-and-materials work (IFRS for SMEs Section 23), bad debts (Section 11, incurred loss), export receipts in USD, BD VAT and tax treatment of service exports and ITES, and the metric definitions (utilisation, realisation, DSO, backlog).
2. The **founder of a Bangladeshi software house or digital agency** (for example 15–60 people, mostly foreign clients paid in USD), planning hires against the pipeline.
3. A **freelancer growing into a small firm**: 2–5 people, a few clients, paid through platforms or wire.
4. A **product and UX reviewer** for the chat interview and the manual form.

IMPORTANT. Do NOT reopen the items under "Already decided"; treat them as fixed. The template's own decisions (FD-S01 to FD-S12) are NOT decided yet, so you may challenge those.

Find:
- wrong accounting, tax or metric treatment, with the authoritative source that proves it (Bangladesh law or NBR or Bangladesh Bank, IFRS for SMEs paragraphs, official documentation);
- inputs a real agency, software house or freelancer needs that are missing, or inputs that are useless;
- benchmarks or defaults without a credible source;
- interview questions that are confusing, ask two things at once, or are in the wrong order;
- warnings (detectors) that would give bad advice;
- arithmetic errors in the golden-model mapping and worked examples;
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
- **The engine is generic, and templates are configurations of it.** V1 templates: SaaS (flagship), Blank, Supershop/retail and **Services/agency**. Hospital and other templates come after V1.
- **Manual-first.** All maths is deterministic engine code from a verified formula catalogue. The AI only changes input values, switches components on or off, and adds or removes items of types already in the model. It never writes formulas or creates structure, so the template ships every slot (roles, clients, contracts, pipeline deals).
- **First screen:** chat-first, plus a "Fill it in myself" manual form.
- **IFRS for SMEs** in V1.
- **Reference-first.** Every rule must cite an authoritative source; unsourced items are UNVERIFIED and never ship as defaults.
- **Module 1 decisions are accepted:**
  - one list (dimension) per line;
  - the BD festival bonus is on (up to one month's basic after a year of service);
  - rounding matches Excel;
  - a funding-gap line, never negative cash.
- **Bangladesh VAT:** monthly returns and settlement (restored by the 14 Oct 2026 ordinance). The 4% VAT turnover-tax regime applies to turnover of ৳30–50 lakh. Turnover (income) tax applies when receipts are ≥ ৳50 lakh.
- **DSCR:** Bangladesh Bank form, EBITDA ÷ (interest + principal due).
- **Module 1's services primitives are accepted:** billable hours with a demand cap; contracts recognised straight-line, by % complete, by milestone or at a point in time; retainers; contractors; collection profiles; bad debt labelled as an expected-loss planning forecast (Section 11 uses incurred loss). The golden model G3 (a services agency) is part of Module 1.
- **FX:** in V1, foreign-currency revenue is translated for convenience only; full FX accounting is later.

---

# THE SPEC (Module 4: Services / agency template)

# Requirements Module 4: the Services / agency template

| | |
|---|---|
| **Status** | Draft revision 1, for founder approval. Multi-AI review (D14) follows |
| **Date** | 2026-10-23 |
| **Module** | 4 of 14 (a V1 template, D11) |
| **Owner** | Founder (signs). Prepared by the lead product analyst (Claude) |
| **Binding decisions** | `DECISIONS.md`, latest entries first: D2 revised (generic engine; templates are configurations), D9 (manual-first; the AI only sets values, switches things on or off and adds instances of types already present), D10 (chat-first first run with "Fill it in myself"), D11 (Services/agency is a V1 template), D12 (all 24 Module 1 decisions accepted, including FD-14, FD-15, FD-18, FD-27, FD-30, FD-31, FD-33, FD-36), D13 (side project: lean V1, every item tagged), D14 (multi-AI review). Reference-first: no invented financial logic or benchmark; anything unsourced is UNVERIFIED and never a default |
| **Engine** | `requirements/M01-engine.md` **revision 6** (2026-10-23). This module only *configures* M01 primitives: billable hours with a demand cap (§4.1.3), contracts by straight line, % complete, milestone or point in time (§4.1.5), people, contractors and capacity-driven headcount (§4.4), bad debts and collection profiles with the per-invoice rounding rule (§4.6, M01-4.1, M01-4.7), the BD festival bonus, BD tax and monthly VAT (§4.8), FX (§7.8) and the G3 Services agency golden model (§12.4). What the template needs and M01 lacks is listed in §12.1 as EG-S01 to EG-S10, never invented here. **M01 was not edited** |
| **Structure** | Mirrors `M02-saas-template.md` (revision 2) and `M03-supershop-template.md` (revision 1). Neither was edited. Lessons from `reviews/M02-TRIAGE.md` are applied: one question per turn with an honest count to the first number; snapshot first, then itemise against a labelled remainder with no double counting; sourced or stage-aware thresholds, otherwise labelled "Finioo policy"; break-even caveats on fixes that depend on client behaviour; one policy per signal shared by gauge, first screen and detectors; a lean MUST scope |
| **Formula sources** | `formulas/FORMULA-CATALOGUE.md`; `formulas/sources-B-C-H.md` (B-04, B-30, B-44, C-31, H-32, H-34), `formulas/sources-D-E-F-J.md` (F-01 to F-09, E-series, J-22, J-34), with their CONFIRMED / CORRECTED verdicts. Where a source corrected the catalogue, the corrected rule is used |
| **Product sources** | `competitors/liveplan.md` (billable hours `Hours × Rate`, H5), `competitors/causal.md` (capacity-driven hiring), `competitors/brixx.md` (`HourlyRate × Hours × Staff × Utilisation`), `competitors/ai-plan-generators.md` (question order O1–O10, "I don't know" patterns D1–D11), `research/seg-market-bd.md` (BD payment rails, software VAT, freelancer income). New web sources read for this module are in §5 with access date 2026-10-23 |
| **Old engine** | The PoC had no services inputs; there is no PoC-to-input map (§13.3) |
| **Design references** | `docs/design/finioo/system/project/components` (component names in §7) |
| **Not** | Tax, legal, accounting or lending advice. No benchmark in this file is a promise about any firm |

---

## How to read this

**Citation format** (same as M01–M03): `[catalogue ID · verdict · source]`. Verdicts: **CONF**, **CORR** (the corrected rule is used), **CONFLICT**, **NA-E** (engine convention or plain arithmetic, proved by tests), **NA-U** (an authority should exist but none was found: **UNVERIFIED**), **NEW** (no catalogue entry yet).

**Scope tags** (every requirement carries one):

| Tag | Meaning |
|---|---|
| **[MUST]** | The Services template cannot ship without it. Never cut |
| **[SHOULD]** | Built in V1 only if the D13 re-cut keeps it. First to cut. A stated fallback ships instead |
| **[LATER]** | V1.x or later. Listed so the template data leaves room |

**IDs used only in this module** (module-scoped, as M03; M01 renumbers them when it folds them in):

| ID form | Meaning |
|---|---|
| `M04-<section>.<n>` | A requirement of this module |
| `SV-<group><nn>` | A template input (§4). Groups: B business basics, W clients and work, P pricing, T team and capacity, K contractors, G cost of delivery and receipts, O operating costs, X currency and export receipts, A assets, F financing and cash, Z tax, H opening balances and actuals |
| `SB-<nn>` | A services benchmark library entry (§5); `SB-P<n>` a labelled Finioo policy |
| `Q<nn>`, `Q<nn>b` | An interview question and its follow-up (§8) |
| `SD-<NAME>` | A services detector (§9) |
| `FD-S<nn>` | A founder decision of this module (§11) |
| `EG-S<nn>` | An engine gap handed to M01 (§12.1) |
| `P3B-S<nn>` | A Phase-3b source still needed (§12.4) |
| `T-M04-<nn>` | A template test (§10.4) |
| `O-M04-<nn>` | An open item (§12.2) |

**The "AI" column in §4** (identical to M02 and M03): **P** the AI may propose a value on "I don't know", from the library first, then live research, always with source, range, region fit and date, applied only when accepted; **F** a founder fact, never researched; **D** derived deterministically by the answer mapper and shown with its arithmetic; **—** not a value the AI sets.

**Bangladesh number words:** 1 lakh = 1,00,000; 1 crore = 1,00,00,000. Amounts are written in South Asian grouping, as the product displays them (M01 §19).

**Words used in this module.**

| Word | Meaning here |
|---|---|
| **Available hours** | Paid working hours of a billable person in a month: `FTE × hours per FTE` |
| **Planned billable share** | The share of available hours the founder plans to spend on client work. It caps capacity: `capacity = available × planned share` (M01 §4.1.3 calls it `utilisation(t)`) |
| **Utilisation** | Delivered client hours ÷ available hours (§6). It can sit below the planned share when demand is short |
| **Demand** | Client hours the market will buy in a month: hourly clients' hours, and the hours the team spends on retainer and fixed-fee clients |
| **Bench** | Available hours not delivered to any client, and their cost |
| **Effective bill rate** | Revenue ÷ delivered hours (§6) |
| **Signed work** | Contracts and recurring hourly demand the founder has today. Unsigned deals live in the Pipeline scenario (§3.6) |

---

## 0. Summary, V1 scope and build gating

### 0.1 Summary

1. **One services template, two presets.** "Retainers and projects" (agencies) and "Time and materials" (software houses, IT outsourcing, staffing, consultancies) are presets of one template, set from how clients pay (Q06). Fixed-price projects are a switch on either. Changing later is a toggle batch (FD-S01).
2. **Role is the one dimension; each client is its own set of lines.** People, contractors and billable hours carry `dim = role`. Each client slot is up to three instances: an hourly line, a contracts line (retainer and project rows) and a receipt-fee line. Per-client currency, payment days, bad-debt rate and VAT status then live where the money is (FD-S02).
3. **One team, many clients: a shared capacity pool.** Client hourly lines draw on one pool per role. When demand exceeds capacity, delivery is cut pro rata and the unmet hours are reported, never billed. M01 has no pool across instances: **EG-S01 [MUST]**.
4. **Retainer and fixed-fee hours count.** A client paid by retainer or project also has an hourly line at rate 0 ("hours paid through the retainer"), so utilisation, effective bill rate and contribution per client include them (FD-S06, EG-S03).
5. **The template ships every slot the AI may need** (FD-33): 8 role items, 6 named client slots plus "All other clients" and 2 pipeline deal slots, delivery, overhead and contractor teams, tools per head, office, travel, insurance, laptops per hire, credit line, loans and the "Pipeline" scenario. Most ship switched off. The AI can add another client "like this one" (M01-9.12 rule 2).
6. **No unsourced numbers.** Business inputs ship blank and required. The only numbers the template fills are definitional constants, decided engine defaults (horizon 60 months, FD-28; festival bonus k = 1.0, FD-18) and rule-pack values. Services benchmarks found so far are US listed-company data (Damodaran) or secondary summaries of a paid report (SPI Research). They appear as badged context, never as defaults or thresholds (FD-S11).
7. **Snapshot first, then itemise, with no double counting.** Five answers (cash, last month's invoices, monthly running cost, days clients take to pay; the first is one tap) give monthly profit, today's receivables and a 12-month cash path. The billable team then itemises against a labelled remainder (M02's mechanism) and every other cost switches on together at the end of the costs block (M03's mechanism) (FD-S04).
8. **One input catalogue for both paths.** The chat interview (18 core questions plus the purpose question, one question per turn, up to 10 follow-ups) and the "Fill it in myself" form fill the same 84 inputs (§4) through the same operations.
9. **Services metrics** (§6): utilisation, effective bill rate, realisation (when a rate card is entered), revenue per head, delivery margin, contribution per client with bench cost shown separately, backlog of signed work, DSO, cash conversion, client concentration (top client and top three), break-even revenue and the lowest cash point.
10. **The hero is the lowest cash in the next 12 months and its month**, with a utilisation `Gauge` as the first KPI for the hiring purpose. Runway joins the hero when the firm burns cash, on M02's runway policy (FD-S03).
11. **Ten detectors** (§9): low cash and runway, slow collections, low and high utilisation, hiring ahead of signed work, client concentration, underpriced roles, loss-making projects, FX exposure and the VAT registration threshold. Seven are MUST. Every fix is input changes or toggles only, and fixes that depend on client behaviour carry a break-even caveat.
12. **G3 is this template's configuration** (§10): M01's Services agency golden model maps onto the "Time and materials" preset with projects on, input by input. Eight consistency findings are reported (§10.5), one of them affecting G3's 2029 values. **Twelve founder decisions** (FD-S01 to FD-S12) and **ten engine gaps** (EG-S01 to EG-S10; five MUST, four of them clarifications).

### 0.2 V1 scope at a glance

| Area | [MUST] | [SHOULD] | [LATER] |
|---|---|---|---|
| Presets and purposes | One template; "Retainers and projects" and "Time and materials" presets; projects switch; purposes Plan hiring and Manage cash | Bank loan purpose (M03's loan pack and DSCR reused) | Investor-raise purpose (use the SaaS template's raise features) |
| Structure | `role` dimension (8 items); 6 named client slots + "All other clients" + 2 pipeline deals, each with hourly, contracts and fee lines | Service-line view (roles grouped into lines) | A second dimension (client × role, FD-30 b) |
| Revenue | Hourly by client and role with a demand cap on a shared pool (EG-S01); retainers straight line; projects by % complete, milestone or at completion; renewal at a founder probability; hours-only lines for retainer and project work (EG-S03) | Write-off share on hourly work (EG-S06); win probability on deals (EG-S07); capacity-driven hiring on pooled demand (EG-S09) | Pool priority order (EG-S08); onerous-contract provision; cost-to-cost % complete |
| Clients and cash | Per-client currency, payment days, agreed terms, bad-debt %, VAT status; receipt fee as a % of the client's revenue | Receipt channels with withheld fees and lags (EG-S05); USD convenience view (FD-15) | Export proceeds retention quotas, cash incentives |
| Team | Delivery team by role (headcount, pay, start), overhead roster, contractors (billable or not), festival bonus, increments, burden, performance bonus, commission on contract value | Hiring lead time | PF, gratuity, WPPF (FD-31) |
| Costs | Tools per head; company software; rent; utilities; travel % of revenue; insurance; marketing; admin; recruitment per hire; spares | Inflation by year; office deposit | — |
| Assets and financing | Laptops per hire; office fit-out; servers with disposal; existing assets; opening equity; credit line; existing loans; owner drawings or dividends; funding gap | Planned loan scenario (Bank loan purpose) | Convertible notes |
| Tax | BD estimate pack (company) or bands (FD-36); VAT status per client line with no default; generic sales tax; ITES and withholding notices | VAT registration detector (fallback: M01's MUST guardrail) | ITES exemption toggle (M01 E-16); TDS/VDS (E-28) |
| AI | Interview plan, "I don't know" handling, 7 MUST detectors | SD-PROJECT-LOSS, SD-FX, SD-VAT-REG; bulk "you decide the rest" | Proactive monthly digest |
| Tests | G3 via the template; preset round trip; no-unsourced-default lint; answer-mapper vectors; snapshot-to-itemised check; pool, hours-only and client-contribution vectors | Backlog vectors on G3 once EG-S04 lands | — |

### 0.3 Build stages

Dates are not commitments (D13). M01 §0.3 builds billable hours with demand cap, contracts by % complete, contractors, festival bonus and G3 in its Stage 3.

| Stage | What is built | Needs (M01) | Exit test |
|---|---|---|---|
| T1 Template data | Template document (§3), presets, wiring presets, input metadata (§4) | M01 Stage 3; EG-S01, EG-S02, EG-S03, EG-S04, EG-S10 | T-M04-01 to T-M04-04, T-M04-07, T-M04-08 |
| T2 Manual form | "Fill it in myself" sections (§8.6) | M11/M06 form shell | The founder fills G3 by hand in under 30 minutes |
| T3 Interview | Question plan, answer mapper, proposal cards (§8) | AI layer after the manual path (D9) | T-M04-05, T-M04-06 |
| T4 Detectors | The 10 detectors (§9) | M05 metrics, M07 pipeline | One vector per detector; T-M04-09 |
| T5 Variants | Backlog vectors (§10.4) | EG-S04 | T-M04-10 **[SHOULD]** |

---

## 1. Who it is for, and the jobs

### 1.1 Segments

D2 revised asks for an engine that models any business; D11 makes Services/agency a V1 template.

| Segment | Typical shape (illustrative, not a benchmark) | Legal form and tax | Preset |
|---|---|---|---|
| **V1 Digital or creative agency** | Strategy, design, content, web and ad work; monthly retainers plus projects; mostly BDT clients, some foreign | Limited company or proprietorship; domestic services usually VAT-able (rate by service: no default, P3B-S01) | Retainers and projects |
| **V2 Software house / IT outsourcing** | Developers, QA, UI/UX, project managers; time and materials or dedicated teams billed monthly; most revenue in USD from foreign clients by wire or a payment platform. Bangladesh's IT/ITES export sector (`research/seg-market-bd.md` §8) | Usually a company. **ITES income-tax exemption is LATER in M01** (E-16: default off, switches off from FY2027-28 unless extended); a MUST notice says the BD pack may overstate tax for exempt income (M04-3.9). Export of services is reported as zero-rated (secondary, P3B-S01) | Time and materials |
| **V3 Consultancy** | Advisers billed by day or hour, or fixed-fee assignments by milestone | As V1 | Time and materials with projects |
| **V4 Freelancer growing into a firm** | Founder plus 2–10 people; clients through marketplaces (Upwork, Fiverr) and direct; paid via a payment platform; marketplace and platform fees | Often a proprietorship: bands entered by the user (FD-36) | Time and materials |

Pure staffing agencies that employ workers placed on client sites at scale, law firms (trust accounting), and media buying agencies that re-bill media spend (principal-or-agent, M01 §4.1.9 SHOULD) are **out of scope**; they can be built in Blank. A media agency may still use this template for its fee income only.

### 1.2 Jobs and the deliverables the template feeds

| Job | Deliverable | What the template supplies | Output owner |
|---|---|---|---|
| SJ-1 **Plan hiring against the pipeline** | Capacity vs demand by role; FTE needed vs planned; bench cost; the Pipeline scenario | Delivery team by role, available hours, planned billable share, client demand, pipeline deals, hire dates | M05, M07 (SD-HIRE-AHEAD, SD-UTIL-HIGH), M08 |
| SJ-2 **Price the work** (hourly vs retainer vs fixed price) | Effective bill rate by client and role, cost per billable hour, delivery margin, contribution per client | Rates, retainer fees, project values, hours per client, loaded team cost | M05, M07 (SD-UNDERPRICED, SD-PROJECT-LOSS) |
| SJ-3 **Survive slow-paying clients** | Cash path with per-client payment days; receivables and DSO; the cash low point | Days to pay, agreed terms, bad-debt %, billing schedules, credit line | M05, M07 (SD-COLLECTIONS, SD-CASH-LOW) |
| SJ-4 **Plan export receipts in USD** | Revenue and receipts in BDT at a stated rate path; FX scenario; a USD view | Client currency, FX path, receipt route and fee | M05, M08, M11 |
| SJ-5 **See which clients and services make money** | Contribution per client; concentration; service-line margin **[SHOULD]** | Hours by client and role, cost rates, client-specific fees | M05 |
| SJ-6 **Get a number I don't know** | Sourced proposals | The benchmark library (§5) and proposal rules (§4) | M06 |
| SJ-7 **Track the month** | Plan vs actual by client | Actuals mapping targets (SV-H03) | M10 |

### 1.3 Out of scope for this module

Metric formulas (M05), the interview engine and research tools (M06), recommendations (M07), sensitivity, goal seek and scenario compare (M08), loan maths and DSCR packs (M09), actuals import (M10), packs, exports and the presentation currency (M11). This module says *which* of their pieces the services template uses, with which inputs and thresholds.

---

## 2. Template variants and how the template configures itself

### 2.1 The options (FD-S01)

| Option | What it means | For | Against |
|---|---|---|---|
| **(a) One template, two presets, projects as a switch** (recommended) | Presets are saved toggle-and-rename batches. "Retainers and projects" switches on contracts lines and hours-only lines; "Time and materials" switches on priced hourly lines. A founder who sells both picks both forms in Q06 | One golden model (G3) plus vectors; an agency that adds hourly work toggles one line; the AI may apply presets (FD-33) | The template document carries every client line form |
| (b) Three presets (agency, project, staffing) | A preset per pricing form | Matches the brief's wording | "Project-led" differs only in which contract rows exist; staffing differs from T&M only in labels (the M02 lesson: Hybrid folded into B2B) |
| (c) Separate agency and software-house templates | Two documents | Tailored first screens | Two golden models; a firm that mixes forms must rebuild by hand |

**Recommendation: (a).** The minimum is two presets, because the pricing form decides which client lines are on; everything else is shared.

### 2.2 How roles and clients are arranged (FD-S02)

FD-30 allows one dimension per line. A services plan needs two breakdowns: role (who does the work, what it costs, what it bills) and client (who pays, in what currency, how late).

| Choice | How it works | Result |
|---|---|---|
| **(a) Role is the dimension; each client is its own set of lines** (recommended) | People, contractors and every client hourly line carry `dim = role`. A client slot is `c<n>.hours` (`revenue.billable_hours`, `dim = role`), `c<n>.contracts` (`revenue.contract`, retainer and project rows) and `c<n>.fees` (`cost.percent` of the client's revenue) | Role × client hours and revenue without a second dimension; per-client currency, payment days, bad debts and VAT on the client's own lines; contribution per client from hours |
| (b) Client is the dimension; roles are separate lines | `dim = client` on revenue | Needs a copy of every revenue line per role and breaks the link between a role's people and its capacity |
| (c) No clients in V1 | Role dimension only, one hourly line, one contract list | Leanest, but loses slow payers, USD clients and concentration: three of the six jobs |

**Recommendation: (a).** It needs the shared pool (EG-S01) and a per-row recognition profile on contracts (EG-S02, a clarification; fallback: a fourth line per client).

### 2.3 The answers that pick the preset

| Question | Answers | Sets |
|---|---|---|
| Q06 "How do clients pay you: by the hour, a monthly retainer, or fixed-price projects? (pick all that apply)" | Any of three | Hourly only → Time and materials. Retainer (with or without projects) → Retainers and projects. Hourly plus retainer → both presets' lines on; the preset label follows the larger revenue share after Q10. Projects → contracts lines with project rows on, under either preset |
| Q10 "Who are your biggest clients, and how much does each bring in a month?" | Up to 6 names and amounts, plus "the rest" | `c1`…`c6` renamed and planned-on, `c_other` planned-on if "the rest" > 0. More than 6 named → the 6 largest named; the receipt offers "Add another client like this one" (an allowed instance add, M01-9.12 rule 2) |
| Q03 "not trading yet" | Trading / Not yet | Pre-revenue branch (§8.2) |

### 2.4 Preset matrix

Legend: **●** planned-on (on as soon as its required inputs are filled, §3.2), **○** offered (in the model, off, shown under "Add"), **—** hidden in this preset's form (still in the model and switchable).

| Template part | Retainers and projects | Time and materials | Tag |
|---|---|---|---|
| `role` items named by the founder (Q07) | ● | ● | **[MUST]** |
| Other role items (spares) | ○ | ○ | **[MUST]** |
| `people.delivery` (billable team by role) | ● | ● | **[MUST]** |
| `people.overhead` (non-billable roster) | ● | ● | **[MUST]** |
| `people.contractors` | ○ | ○ | **[MUST]** |
| Client hourly lines `c<n>.hours`, priced | ○ | ● for clients named | **[MUST]** |
| Client hourly lines at rate 0 ("hours paid through the retainer or project") | ● for retainer and project clients | ○ | **[MUST]** |
| Client contracts lines `c<n>.contracts`: retainer rows | ● | ○ | **[MUST]** |
| Client contracts lines: project rows | ○ (● when Q06 includes projects) | ○ (● when Q06 includes projects) | **[MUST]** |
| Receipt-fee lines `c<n>.fees` | ○ (● when a fee is entered) | ○ (● when a fee is entered) | **[MUST]** |
| Pipeline deals `deal_1`, `deal_2` | ○ in "Pipeline" only | ○ in "Pipeline" only | **[MUST]** |
| Credit line | ○ | ○ | **[MUST]** |
| "Pipeline" scenario | ● (created empty) | ● (created empty) | **[MUST]** |
| "New loan" scenario | ○ | ○ | **[SHOULD]** |

### 2.5 Purpose

Purpose is model metadata (M11 owns the field, as M02 O-M02-03 and M03 O-M03-04); changing it changes no input.

| Purpose | Who | Home leads with | Leading detectors | Tag |
|---|---|---|---|---|
| **Plan hiring and growth** (SJ-1, SJ-2) | A firm deciding whom to hire and when | Lowest cash in 12 months (hero); utilisation `Gauge` as the first KPI | SD-HIRE-AHEAD, SD-UTIL-HIGH, SD-UTIL-LOW, SD-CASH-LOW | **[MUST]** |
| **Manage cash and pricing** (SJ-2 to SJ-5) | Anyone planning the year | Lowest cash in 12 months; DSO as the first KPI | SD-CASH-LOW, SD-COLLECTIONS, SD-UNDERPRICED, SD-CONCENTRATION | **[MUST]** |
| **Bank loan** | A firm asking for a term loan or overdraft | Lowest cash; minimum DSCR (M03's Bangladesh Bank form, FD-R08) as the first KPI | M03's RT-DSCR, SD-CASH-LOW | **[SHOULD]** (fallback: Manage cash plus existing loans and the credit line) |

---

## 3. The component configuration

### 3.1 Rules for the template document

| Requirement | Rule |
|---|---|
| M04-3.1 **[MUST]** | The Services template is a Blank model plus one saved operation batch (M01 §4.12): set model settings, create the `role` dimension and its 8 items, instantiate the components in §3.4, create the template's custom inputs (§3.4 "Drivers"), set wiring presets (§3.5), set definitional constants (§3.3) and create the scenarios in §3.6. Instantiating it is undoable like any batch (M12) |
| M04-3.2 **[MUST]** | **No business number without a source.** Every numeric `template_default` carries an `SB-` ID with status VERIFIED or POLICY, or is a definitional constant, a decided M01 default or a rule-pack value. A CI lint fails otherwise (T-M04-03). US-only and secondary entries (SB-01 to SB-04) may never be a `template_default` |
| M04-3.3 **[MUST]** | **Switch on with the last required value.** A component or item is switched on in the same batch that fills its last required input, never before (M01-7.15a), so nothing is silently zero |
| M04-3.4 **[MUST]** | **Presets are toggles.** Applying or changing a preset is a batch of `toggle_component`, `toggle_dimension_item` and `rename`. It never deletes inputs; values typed into a line that is switched off are kept |
| M04-3.5 **[MUST]** | **Every slot the AI might need ships in the model** (FD-33): 8 role items, 9 client slots (6 named, "All other clients", 2 deals), each with hours, contracts and fee lines, the three teams, cost lines, asset lines, the credit line and loan lines. Spares may be renamed and switched on by the AI. Further clients are added with "Add another like this one" (M01-9.12 rule 2), which copies the slot's wiring |
| M04-3.6 **[MUST]** | **Wiring comes from the template.** Every slot and link in §3.5 is preset. A client's fee line always reads its own client's lines; every client hourly line reads the one capacity pool. Never re-wired by a non-manual actor |
| M04-3.7 **[MUST]** | **Snapshot lines and no double counting.** `rev.snapshot` ("last month's invoices held flat until you list your clients") and `opex.snapshot` ("your total monthly running cost until you itemise it") exist only to give a first number. (a) **Work batch (end of L2):** the client lines and `people.delivery` switch on in one batch, which switches `rev.snapshot` off and sets `opex.snapshot` to the **labelled remainder** `R = SV-B12 − start-month cost of people.delivery` (salaries, burden, bonus and festival-bonus accruals), shown on the `ChangeCard` as "your total ৳X, of which your billable team ৳Y; ৳R not yet itemised". If R < 0, R = 0 with a warning "your billable team alone costs more than the total you gave". R is a value the answer mapper sets, held flat (M02 FD-42; no engine gap). (b) **Costs batch (end of the costs block, Q16, or "Switch on costs" in the form):** every other filled cost line switches on in one batch and `opex.snapshot` switches off; the card shows the old and new monthly totals side by side (M03 FD-R04). (c) If the costs block is left unfinished, the remainder stays on and the itemised lines stay planned-on; the founder later chooses "keep my total" or "use the itemised lines". T-M04-06 proves that no month contains the same cost twice |
| M04-3.8 **[MUST]** | **Unsigned work stays out of Main.** Pipeline deals and hires tied only to them live in the "Pipeline" scenario `[I-38 · CONF]` (the rule M02 applies to unclosed rounds and M03 to unsanctioned loans). A deal that is signed moves to a client slot in Main with the same inputs (`set_input` and `toggle_component`, MUST operations; no scenario adoption needed) |
| M04-3.9 **[MUST]** | **Notices for what is not modelled.** BDT models show, on the tax card and in every pack: "ITES income-tax exemption is not modelled (Finioo V1.x). If your income qualifies, tax shown here may be too high" (M01 E-16 LATER); "Tax deducted at source from client payments (TDS/VDS) is not modelled" (E-28 LATER); "Foreign-currency receivables are not revalued at month-end rates" (M01-7.38) |
| M04-3.10 **[MUST]** | **Cost lines claim no input VAT unless marked** (M03 FD-R10, same rule): operating costs are entered as paid, with `input VAT: none` until the founder marks a line "VAT charged and creditable" |

### 3.2 States of a template part

| State | Meaning |
|---|---|
| **Off, offered** | In the model, posts nothing, inputs may be blank |
| **Planned-on** | Off until its required inputs are complete; the form shows it as a section to fill |
| **On** | Posts. All required inputs are filled |

A role item has the same states; an item that is off contributes 0 on every line (M01-7.15a).

### 3.3 Model settings, the `role` dimension and definitional constants

**Model settings**

| Setting | Template value | Source |
|---|---|---|
| Functional currency | Blank, required (SV-B03); BDT pre-selected from the browser location, founder confirms. Help text: the currency of the environment where the firm mainly pays its costs and sets prices (a software house with USD clients and BDT salaries usually reports in BDT) | M01-7.35 `[A-32 · CONF · IAS 21.8–9]` |
| Start month | Derived: the month after today, provenance `derived` (M02 review #16) | M01 §4.12 |
| Horizon | 60 months | FD-28 (D12) |
| Fiscal calendar | `bd_statutory` for BDT models, `calendar_jan_dec` otherwise | M01-3.12, 3.13 |
| Framework | IFRS for SMEs | FD-27 |
| Tax pack | BD estimate pack for a Bangladeshi company; generic with bands for a proprietorship or partnership (FD-36); generic flat for non-BD firms | M01-4.17, §4.8.3 |
| Minimum cash | Blank, optional (SV-B09); blank means zero | M01 §6.10 |
| Default cash timing | Engine default, shown in the receipt | M01-4.11a |

**The `role` dimension (8 items)** (made by the template, M01-2.8; the AI may switch items on and rename them, FD-33). Labels are renamed by the preset and by Q07; the slugs never change.

| Slug | "Retainers and projects" label | "Time and materials" label |
|---|---|---|
| `role_1` | Account and strategy | Senior developer |
| `role_2` | Designer | Developer |
| `role_3` | Developer | QA engineer |
| `role_4` | Content and copy | UI/UX designer |
| `role_5` | Media and ads specialist | Project manager |
| `role_6` | Project manager | DevOps / data |
| `role_7`, `role_8` | Spare role | Spare role |

**Client slots (9)**

| Slug root | Label (renameable) | Notes |
|---|---|---|
| `c1` … `c6` | Client 1 … Client 6 | Named by Q10. One slot per client that matters for concentration, currency or payment days |
| `c_other` | All other clients | Everyone else, in one set of lines. The only slot that may run the hourly line in capacity form ("we sell what the team can deliver"), which is how G3 maps (§10.1) |
| `deal_1`, `deal_2` | Pipeline deal 1, 2 | Switched on only in "Pipeline" (M04-3.8) |

**Definitional constants**

| Constant | Value | Why it needs no benchmark |
|---|---|---|
| Rate on an hours-only line | 0 | Definitional: the client pays through its retainer or project (M04-3.11 below, EG-S03) |
| Festival bonus k | 1.0 × basic per festival | FD-18, `[C-26 · CORR · Labour Rules 2015 r.111(5)]` |
| BD statutory employer burden | 0% (itemised items only) | `[C-23 · CONF · PwC]` (SB-08) |
| VAT standard rate; registration and turnover-tax thresholds | Rule-pack parameters | `[E-19 · CONF]`, `[E-24 · CORR]`, `[E-12 · CORR]` |
| Planned-utilisation guardrail | 90% (M01 §6.10 "Utilisation high"; the template keeps the engine's number) | SB-P3: engine policy, labelled |

| Requirement | Rule |
|---|---|
| M04-3.11 **[MUST]** | **Hours-only lines.** For a client paid by retainer or project, its `c<n>.hours` line carries rate 0 on every role item and is labelled "hours paid through the retainer or project". Its delivered hours count in the pool, utilisation, effective bill rate and contribution per client; it posts no invoice, receivable or bad debt (EG-S03). A client that also buys extra hours at a rate uses a second slot, added "like this one" and renamed "<Client> – extra hours" |

### 3.4 Component instances

Columns: **Dim** = `role` or none. **R · T** = state in the "Retainers and projects" and "Time and materials" presets (● / ○ / —). Per-client settings (currency, payment days, bad-debt rate, VAT status) are written to all of a client's lines in one bulk `set_inputs` by the form and the mapper (O-M04-02).

| Slug | M01 type | Dim | Items, rows, mode | R · T | Required inputs when on | Tag |
|---|---|---|---|---|---|---|
| **Snapshot (L1 only)** | | | | | | |
| `rev.snapshot` | `revenue.direct` (constant) | — | Last month's invoices held flat; collection timing from SV-B13; VAT status "not set yet" until Q17b; labelled | ● · ● until replaced | SV-B11, SV-B13 | **[MUST]** |
| `opex.snapshot` | `opex.fixed` | — | Total monthly running cost, then the labelled remainder (M04-3.7) | ● · ● until itemised | SV-B12 | **[MUST]** |
| **Revenue by client** (for each `c1`…`c6`, `c_other`, `deal_1`, `deal_2`) | | | | | | |
| `c<n>.hours` | `revenue.billable_hours` | role | Demand form: client demand hours per role per month (any value spec), rate per role; delivered = pooled allocation (EG-S01). `c_other` may use capacity form instead. Billing same month (default) or monthly in arrears (unbilled receivable, `[B-17 · CORR]`) | Priced: ○ · ● named; rate 0: ● · ○ for retainer and project clients | SV-W03, SV-P01 (priced), SV-W06–SV-W09 | **[MUST]** |
| `c<n>.contracts` | `revenue.contract` | — | Rows: retainers (`straight_line`, monthly fee or value V over term n, billing monthly or quarterly in advance, renewal probability and escalation); projects (`percent_complete`, `on_milestone`, or one 100% milestone at completion for point-in-time); recognition per row (EG-S02) | ● · ○ (rows as answered) | SV-P03 (retainers), SV-P04 (projects), SV-W06–SV-W09 | **[MUST]** |
| `c<n>.fees` | `cost.percent`, function cost of sales | — | Receipt fee as a % of the client's revenue (both lines), labelled "fee shown as a cost; client receivable shown gross" (MUST fallback for EG-S05) | ○ · ○ | SV-G03 | **[MUST]** |
| **Capacity** | | | | | | |
| Capacity pool | Declared by `people.delivery` and billable contractors (EG-S01) | role | Available hours = FTE × hours per FTE; capacity = available × planned billable share; pro-rata allocation over demand-form lines; unmet hours per line | ● · ● | SV-T03, SV-T04 | **[MUST]** |
| **People** | | | | | | |
| `people.delivery` | `people.team`, group roles, billable | role | Headcount (FTE) by role and date, monthly gross, increments, burden, performance bonus; BD festival bonus on for BDT models; function cost of sales `[C-28 · CONF]` | ● · ● | SV-T01, SV-T02, SV-T06 (BDT) | **[MUST]** |
| `people.overhead` | `people.team`, roster | — | Named rows: managing director, business development (sales and marketing), finance and admin, HR, spare ×2; commission on contract value for sales rows `[C-30 · CORR]` | ● · ● | SV-T08 | **[MUST]** |
| `people.contractors` | `people.team` contractor rows (§4.4.1) | role | Monthly fee, hourly rate × hours, or per project; billable flag (adds capacity to its role item); paid on supplier terms; never festival bonus or burden | ○ · ○ | SV-K01 | **[MUST]** |
| **Operating costs** (function per row; presentation choice `[G-06 · CONF · IAS 1.99, 104]`) | | | | | | |
| `opex.tools_per_head` | `opex.per_head` | — | Software and tools per month-end head (employees; contractors optional), any currency `[C-05 · NA-E]`, `[C-12 · CONF]` | ○ · ○ | SV-G01 | **[MUST]** |
| `opex.software` | `opex.fixed`, foreign-currency option | — | Company-wide subscriptions (G3's €900) | ○ · ○ | SV-G02 | **[MUST]** |
| `opex.rent` | `opex.fixed`, day-weighted and paid-in-advance options | — | Office or co-working rent; 0 for a home office | ○ · ○ | SV-O01 | **[MUST]** |
| `opex.utilities` | `opex.fixed` | — | Electricity, internet, generator, service charge | ○ · ○ | SV-O02 | **[MUST]** |
| `opex.travel` | `opex.percent` of total revenue | — | Client travel (G3: 2%) `[C-02 · NA-E]` | ○ · ○ | SV-O03 | **[MUST]** |
| `opex.insurance` | `opex.fixed` annual, day-weighted, paid in advance | — | G3's insurance | ○ · ○ | SV-O04 | **[MUST]** |
| `opex.marketing` | `opex.fixed`, sales and marketing | — | Website, events, ads, pitches | ○ · ○ | SV-O05 | **[MUST]** |
| `opex.admin` | `opex.fixed` | — | Trade licence, accounting, audit, legal, memberships | ○ · ○ | SV-O06 | **[MUST]** |
| `opex.recruitment` | Per new hire (§4.3) | — | Hiring cost per new employee `[C-33 · NA-E]` | ○ · ○ | SV-O07 | **[MUST]** |
| `opex.spare_1`, `_2` | `opex.fixed` | — | Spare lines | ○ · ○ | SV-O08 | **[MUST]** |
| **Assets** `[D-01 · CONF · IAS 16.7]` | | | | | | |
| `capex.laptops` | `asset.ppe` per new hire (§4.3 "per new hire"), IT equipment | — | One laptop per employee added (G3) | ○ · ○ | SV-A01 | **[MUST]** |
| `capex.office` | `asset.ppe`, furniture and fittings | — | Fit-out | ○ · ○ | SV-A02 | **[MUST]** |
| `capex.it` | `asset.ppe`, IT equipment, with disposal | — | Servers, test devices (G3's server and its sale) | ○ · ○ | SV-A03 | **[MUST]** |
| `asset.existing` | `asset.existing` | — | Equipment held at the start | ○ · ○ | SV-H01 | **[MUST]** |
| `asset.office_deposit` | `asset.deposit` | — | Refundable office deposit | ○ · ○ | SV-O09 | **[SHOULD]** (fallback: opening balance) |
| **Financing** | | | | | | |
| Opening equity | Opening balances (M01 §6.7) | — | Share capital or owner capital | ● · ● | SV-F02 | **[MUST]** |
| `financing.existing_loans` | `financing.term_loan`, existing rows | — | Loans outstanding at the start | ○ · ○ | SV-F03 | **[MUST]** |
| `financing.credit_line` | `financing.credit_line` | — | Limit, rate, commitment fee, sweep to minimum cash, interest on last month's balance (FD-03 a) | ○ · ○ | SV-F04 | **[MUST]** |
| `financing.planned_loan` | `financing.term_loan` | — | "New loan" scenario only | ○ · ○ | SV-F05 | **[SHOULD]** |
| `financing.owner`, `financing.dividends` | Owner capital; dividends (incl. % of profit) | — | By legal form | ○ · ○ | SV-F06 | **[MUST]** |
| `financing.equity_issue` | `financing.equity_issue` | — | An investor's equity already agreed | ○ · ○ | SV-F07 | **[MUST]** |
| Interest on cash; funding gap | M01 §4.7.3, §6.8 | — | — | ○ · ○; gap ● | SV-F08 | **[MUST]** |
| **Tax** | | | | | | |
| Income tax | BD estimate pack, generic flat or bands | — | §4 group Z | ● | SV-Z01 | **[MUST]** |
| VAT or sales tax | Status per client line (§3.7) | — | §4 group Z | ● | SV-Z02 | **[MUST]** |
| **Drivers** (template-created custom inputs, M01 §4.11; values set by anyone) | | | | | | |
| `kpi.rate_card` | `custom.input`, money per hour, attribute | role | The standard hourly rate per role, used only for realisation (§6) | ○ · ○ | SV-P05 | **[MUST]** (optional input) |

### 3.5 Wiring presets (declared slots and links)

| Instance | Slot or link | Preset target |
|---|---|---|
| Every `c<n>.hours` | Capacity | The capacity pool of `people.delivery` plus billable contractor rows, same role item (EG-S01; implicit matching M01-2.9) |
| `c<n>.fees` | `cost.percent` base | The group {`c<n>.hours`, `c<n>.contracts`} (net revenue) |
| `people.overhead` commission rows | Commission base | Bookings of the `c<n>.contracts` lines (M01 §4.1.5 output); see finding G-7 on renewals |
| `opex.travel` | `opex.percent` base | Total net revenue |
| `opex.tools_per_head` | Headcount | Month-end employee headcount (both teams); a switch adds contractor FTE |
| `capex.laptops`, `opex.recruitment` | New hires | New hires of both teams (not contractors) |
| `financing.credit_line` | Sweep | Minimum cash (SV-B09) and buffer (SV-F04) |
| Snapshot lines | — | `rev.snapshot` collection timing from SV-B13 |

### 3.6 Scenarios shipped

| Scenario | Content | Tag |
|---|---|---|
| Main | Signed work, recurring hourly demand the founder expects to continue, the hiring plan, and existing financing | **[MUST]** |
| Pipeline | Main plus `deal_1`, `deal_2` switched on and any hires the founder ties to them. Filled by Q19b or a detector fix | **[MUST]** |
| New loan | Main plus `financing.planned_loan` | **[SHOULD]** |

Downside cases (losing a client, a late payer, an FX move) are made by detector fixes and M08 recipes from the founder's own numbers; no stress multiplier ships.

### 3.7 VAT and sales tax per client line

There is **no default** (FD-S10). The founder picks a status per client; the form writes it to the client's lines (M01 §4.8.4 statuses).

| Choice shown | Engine status | Source status |
|---|---|---|
| "Standard VAT (15%) on my invoice" | `standard`, input credit on | Rate SECONDARY-VERIFIED `[E-19 · CONF]`; which services carry 15% and whether software and IT services are still exempt: secondary only (`seg-market-bd.md` S23: domestic software and SaaS at 15% from FY2025-26), P3B-S01 |
| "Export: client abroad, paid in foreign currency" | `zero-rated`, input credit on | Zero-rating of services exported for foreign-currency payment reported by practitioner guides only (accessed 2026-10-23); conditions and section UNVERIFIED (P3B-S01). UNVERIFIED badge |
| "Exempt" | `exempt`, input credit off | Which services are exempt: UNVERIFIED (P3B-S01); badge |
| "VAT turnover tax (turnover ৳30–50 lakh)" | M01-4.39 fallback | `[E-24 · CORR]` SECONDARY-VERIFIED |
| "Not registered" | `out_of_scope` | Enlistment floor UNVERIFIED |
| Non-BD: "Sales tax at a rate I enter" | Generic sales tax | `[E-30 · CONF]` "set by you" |

---

## 4. The full input catalogue

Columns (same as M02 and M03): **Default & source** (blank = required with no value; "—" = optional and blank), **SB** (the §5 entry shown beside the input), **Req** (R required when the part is on; O optional), **Q** (§8), **AI** (P / F / D / —), **Tag**. "Per client" means written to all of that client's lines; "per role" means one value per enabled role item.

### 4.1 Business basics (B)

| ID | Input and plain-English help | Unit | Default & source | SB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SV-B01 | **Purpose:** plan hiring and growth, manage cash and pricing, or a bank loan (SHOULD) | enum | Blank | — | R | Q01 | F | **[MUST]** |
| SV-B02 | **Preset:** Retainers and projects, or Time and materials (§2.3) | enum | Blank | — | R | Q06 | D (from the pricing forms; founder confirms) | **[MUST]** |
| SV-B03 | **Functional currency** | ISO 4217 | Blank (BDT pre-selected; founder confirms) | — | R | Q01 screen | F | **[MUST]** |
| SV-B04 | **Country of registration** (picks the tax pack) | country | Blank (pre-selected) | — | R | Q01 screen | F | **[MUST]** |
| SV-B05 | **Legal form:** company, proprietorship or partnership (FD-36) | enum | Blank | — | R | Q17 | F | **[MUST]** |
| SV-B06 | **Start month** | month | Derived: next month | — | R | — | D | **[MUST]** |
| SV-B07 | **Horizon** | months | 60 (FD-28) | — | R | — | P | **[MUST]** |
| SV-B08 | **Fiscal calendar** | preset | M01-3.13 rule | — | R | — | P | **[MUST]** |
| SV-B09 | **Minimum cash** you never want to go below | money | — (blank = 0) | — | O | Q02 follow-up | F | **[MUST]** |
| SV-B10 | **Trading status:** trading, or not yet (with the month you expect the first client) | enum + month | Blank | — | R | Q03 | F | **[MUST]** |
| SV-B11 | **Last month's invoices (snapshot):** what you billed clients last month, as your invoices show | money/month | Blank | — | R at L1 | Q03 | F; a range is accepted (midpoint used, range kept) | **[MUST]** |
| SV-B12 | **Monthly running cost (snapshot):** everything you pay in a month, including every salary; leave out what you take home yourself if you are not on the payroll | money/month | Blank | — | R at L1 | Q04 | F; D (proxy: people × average pay + rent + bills) | **[MUST]** |
| SV-B13 | **Days clients take to pay (snapshot):** on average, from invoice to money in the bank. Converted to weights by F-02; the mapper also derives today's receivables, `opening AR = invoices × lag weights outstanding` (steady-state assumption, labelled) | days | Blank | SB-02 (US context) | R at L1 | Q05 | F; "within the month" → 0 | **[MUST]** |

### 4.2 Clients and work (W)

| ID | Input and help | Unit | Default & source | SB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SV-W01 | **Clients on, and their names** (toggles and renames of `c1`…`c6`, `c_other`) | toggles, labels | Blank | — | R | Q10 | F (AI toggles, renames, and may add "like this one") | **[MUST]** |
| SV-W02 | **Monthly amount per client** (answer only; turned into SV-W03 hours, SV-P03 fees or SV-P04 rows by the mapper, kept as provenance) | money/month | Blank | — | R | Q10 | F | **[MUST]** |
| SV-W03 | **Client demand hours per role per month** (any value spec). Priced clients: from amount ÷ rate, split across roles by the team's billable capacity when not given by role (D, labelled "assumption: split by your team's capacity"). Hours-only lines: Q10d `[B-04 · CONF]`, `[B-44 · NA-E]` | hours/month | Blank | — | R | Q10, Q10c, Q10d | F; D | **[MUST]** |
| SV-W04 | **Pricing form per client:** hourly, retainer, project (chips) | enum per client | Blank; when Q06 has one form, that form (D) | — | R | Q10b | F; D | **[MUST]** |
| SV-W05 | **Growth or change of a client's work** (step, growth or end date on SV-W03, SV-P03) | value spec | — (blank = held flat, labelled) | — | O | Q-O1 | F | **[MUST]** |
| SV-W06 | **Days this client takes to pay** (timing profile; days → weights by F-02) `[F-01 · NA-E]`, `[F-02 · NA-U]` | days | Copied from SV-B13 (D, labelled "assumption: same as your average") | SB-02 (US context) | R | Q12 | F; D | **[MUST]** |
| SV-W07 | **Agreed payment terms** (detector setting for SD-COLLECTIONS; not an engine input) | days | — | — | O | Q12 | F | **[MUST]** |
| SV-W08 | **Bad-debt % of this client's invoices** (incl. VAT; booked at invoicing, labelled per M01-4.7) `[F-05 · CONF · IFRS 9.5.5.15]` | % | — (blank = 0, labelled "no bad debts entered") | — | O | Q-O2 | F | **[MUST]** |
| SV-W09 | **Client currency** (USD, EUR, GBP …) and its receipt route (SV-X02) | ISO 4217 | Functional currency | — | R | Q11, Q11b | F | **[MUST]** |
| SV-W10 | **Notice months** if this client left (detector setting for SD-CONCENTRATION) | months | — (blank = 1, SB-P5 POLICY) | — | O | Form only | F | **[MUST]** |
| SV-W11 | **Pipeline deals:** start month, monthly amount or project value, pricing form, hours per role (in "Pipeline") | as client | — | — | R in "Pipeline" | Q19b | F | **[MUST]** |
| SV-W12 | **Win probability** on a deal (EG-S07) `[B-30 · CONF]` expected-value form | % | — | — (no source) | O | Q19b | F | **[SHOULD]** |

### 4.3 Pricing (P)

| ID | Input and help | Unit | Default & source | SB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SV-P01 | **Hourly rate per role** on a priced client line (per client; the mapper copies one rate card to every hourly client, labelled) `[B-04 · CONF · IFRS 15.B16]` | money/hour | Blank | — | R | Q10c | F | **[MUST]** |
| SV-P02 | **Billing:** same month (default) or monthly in arrears | enum | M01 default (same month) | — | O | Form only | F | **[MUST]** |
| SV-P03 | **Retainer rows:** monthly fee (or value and term), start, term, billing (monthly or quarterly in advance, or in arrears), renewal probability and escalation `[B-16 · CONF · IFRS 15.35(a)]`, `[B-30 · CONF]` | rows | Renewal probability blank = **no renewal**, labelled "ends at term" (FD-S07) | — | R | Q10 | F | **[MUST]** |
| SV-P04 | **Project rows:** value, start, recognition (% complete schedule, milestones, or at completion), billing schedule (deposit, milestones, on completion) `[B-15 · CONF · IFRS 15.39]` (paragraph text UNVERIFIED, P3B-05) | rows | Blank | — | R | Q10, Q-O3 | F | **[MUST]** |
| SV-P05 | **Rate card** per role (`kpi.rate_card`), for realisation only | money/hour | — | — | O | Q-O4 | F | **[MUST]** |
| SV-P06 | **Rate change by date** (a step on SV-P01, SV-P03 for new rows) | %, date | — | — | O | Q-O4 | F | **[MUST]** |
| SV-P07 | **Write-off share** of hourly work (EG-S06) | % | — | — | O | Q-O4 | F | **[SHOULD]** |

### 4.4 Team and capacity (T)

| ID | Input and help | Unit | Default & source | SB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SV-T01 | **Billable team by role:** FTE by date, monthly gross per role `[C-18 · NA-E]`, proration `[C-19 · CONF · IAS 19.11]` | FTE, money/month | Blank | — (P3B-S07) | R | Q07 | F | **[MUST]** |
| SV-T02 | **Planned hires** (dated FTE steps per role) | FTE, dates | — | — | O | Q19 | F | **[MUST]** |
| SV-T03 | **Hours per FTE per month:** from "hours a full-time person works a week", `h × 52 ÷ 12` (arithmetic) | hours/month | Blank | — (P3B-S09) | R | Q08 | F; D | **[MUST]** |
| SV-T04 | **Planned billable share** per role (caps capacity; M01's `utilisation(t)`): "of those hours, how many go to client work", `b ÷ h`; any value spec (G3 uses a ramp) | % | Blank | SB-03 (secondary context; proposal only) | R | Q09 | F; D; P (SB-03 with "secondary" badge) | **[MUST]** |
| SV-T05 | **Employer costs:** BD 0% statutory plus itemised items `[C-23 · CONF]`; other countries a % entered | % or items | BD: 0% (SB-08) | SB-08 | O | — | F | **[MUST]** |
| SV-T06 | **Festival bonus:** on for BDT models, k = 1.0, eligibility after 12 months; basic share of gross and the two payment months entered `[C-26 · CORR]` | share, months | On (FD-18); basic share and months blank | SB-07 | R for BDT models with staff | Q13b | F; P (months only, from a cited calendar) | **[MUST]** |
| SV-T07 | **Annual increment, performance bonus** `[C-21 · NA-U]`, `[C-29 · CONF · IAS 19.19–20]` | %, month | — | — | O | Q-O5 | F | **[MUST]** |
| SV-T08 | **Overhead roster:** role, start, monthly pay, function; commission % on contract value for sales rows `[C-30 · CORR]` | rows | — | — | O | Q13 | F | **[MUST]** |
| SV-T09 | **Payroll timing** `[C-34 · CONF · BLA s.123(1)]` | enum | Model default | — | O | — | F | **[MUST]** |
| SV-T10 | **Target delivery margin** per role (detector setting for SD-UNDERPRICED b) | % | — (no default) | SB-04 (secondary context) | O | Q-O4 | F | **[MUST]** |

### 4.5 Contractors (K)

| ID | Input and help | Unit | Default & source | SB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SV-K01 | **Contractor rows:** role item, pay basis (monthly fee, hourly × hours, per project), FTE, billable or not, dates, supplier payment days, VAT charged or not (§4.4.1) `[C-20 · NA-E]`, `[F-06 · CONF]`. Employee-or-contractor is the founder's legal call (UNVERIFIED, P3B-14) | rows | — | — | O | Q14 | F | **[MUST]** |

### 4.6 Cost of delivery and receipts (G)

| ID | Input and help | Unit | Default & source | SB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SV-G01 | **Tools per person per month** (design, development, project tools), its currency | money/head/month | — | — | O | Q15 | F | **[MUST]** |
| SV-G02 | **Company-wide software**, its currency | money/month | — | — | O | Q15 follow-up | F | **[MUST]** |
| SV-G03 | **Receipt fee** per client: marketplace or platform fee as a % of what the client pays. **No fee value ships** | % | Blank | SB-20, SB-21 (not shipped; research proposals only) | R if `c<n>.fees` on | Q11c | F; P (research with citation and "secondary" or "price list" badge) | **[MUST]** |
| SV-G04 | **Receipt channel settings** (EG-S05): route, withheld fee %, fixed fee per transfer, days to settle | settings | — | — | O | Q11c | F | **[SHOULD]** |

### 4.7 Operating costs (O)

| ID | Input and help | Unit | Default & source | SB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SV-O01 | **Rent** and how it is paid `[C-08 · NA-E]`, `[C-13 · CONF]` | money, enum | — | — | O | Q16 | F | **[MUST]** |
| SV-O02 | **Utilities and internet** | money/month | — | — | O | Q16 | F | **[MUST]** |
| SV-O03 | **Travel as % of revenue** `[C-02 · NA-E]` | % | — | — | O | Q16 follow-up | F | **[MUST]** |
| SV-O04 | **Insurance** (annual, day-weighted, paid in advance) `[A-18 · NA-U]` | money/year | — | — | O | Form only | F | **[MUST]** |
| SV-O05 | **Marketing** | money by frequency | — | — | O | Q16 | F | **[MUST]** |
| SV-O06 | **Admin:** licences, accounting, audit, memberships | money by frequency | — | — | O | Q16 | F | **[MUST]** |
| SV-O07 | **Recruitment cost per new hire** `[C-33 · NA-E]` | money/hire | — | — | O | Form only | F | **[MUST]** |
| SV-O08 | **Spare lines** | money by frequency | — | — | O | Q16 | F | **[MUST]** |
| SV-O09 | **Office deposit** `[NEW D-41 · NA-U]` | money, dates | — | — | O | Form only | F | **[SHOULD]** |
| SV-O10 | **Input VAT on a cost line** (M04-3.10) | flag, % | None | — | O | Q17b follow-up | F | **[MUST]** |
| SV-O11 | **When each cost is paid** (timing profile) `[F-01 · NA-E]` | enum, days | Model default | — | O | Form only | F | **[MUST]** |
| SV-O12 | **Inflation by year** `[C-11 · CONF · BBS]` | %/year | — | SB-10 | O | — | P | **[SHOULD]** |

### 4.8 Currency and export receipts (X)

| ID | Input and help | Unit | Default & source | SB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SV-X01 | **FX path** per foreign currency used: average and closing rate per month (M01-7.37); plan rate set from today's published rate and **held flat**, labelled "held flat: not a forecast"; drift is SHOULD and UNVERIFIED in M01 `[G-24 · CONF · IAS 21.39–40; Bangladesh Bank]` | rate | Blank | SB-11 | R if any client or cost line is in a foreign currency | Q11b | F; P (today's Bangladesh Bank rate with date and link) | **[MUST]** |
| SV-X02 | **Receipt route** per foreign client: bank wire, payment platform, marketplace, other (a label in the MUST scope; settings with EG-S05) | enum | — | — | O | Q11c | F | **[MUST]** |
| SV-X03 | **Presentation currency** for a USD view (FD-15 convenience translation, one rate per pack) `[G-23 · CONF · IAS 21.55, 57]` | currency, rate | — | — | O | Form only | F | **[SHOULD]** |

### 4.9 Assets (A)

| ID | Input and help | Unit | Default & source | SB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SV-A01 | **Laptop per new hire:** cost, life `[D-01, D-03 · CONF]`, `[C-33 · NA-E]` | money, months | — | — | O | Q-O6 | F | **[MUST]** |
| SV-A02 | **Office fit-out** | as SV-A01 | — | — | O | Q-O6 | F | **[MUST]** |
| SV-A03 | **IT equipment and servers**, with a disposal date and proceeds `[D-09 · CONF]` | as SV-A01 | — | — | O | Q-O6 | F | **[MUST]** |
| SV-A04 | **Capitalisation threshold** `[D-01 · CONF · IAS 16.9]` | money | Blank | — | R if capex on | Q-O6 | F | **[MUST]** |
| SV-A05 | **Useful life** per class (M01 per-class values, labelled UNVERIFIED for Bangladesh) `[D-07 · NA-U]` | years | M01 class value | — | R if capex on | — | P | **[MUST]** |

### 4.10 Financing and cash (F)

| ID | Input and help | Unit | Default & source | SB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SV-F01 | **Cash today** | money | Blank | — | R | Q02 | F only | **[MUST]** |
| SV-F02 | **Opening equity**; retained earnings as the labelled balancing figure (FD-05) `[D-37, D-39 · CONF]` | money | Blank | — | R | Q17 / form | F | **[MUST]** |
| SV-F03 | **Existing loans** `[D-31 · CONF]` | rows | — | — | O | Q18, Q18b | F | **[MUST]** |
| SV-F04 | **Credit line / overdraft:** limit, rate, commitment fee, buffer `[D-32 · CONF]`, FD-03 a | terms | — | — | O | Q18, Q18b | F | **[MUST]** |
| SV-F05 | **Planned loan** ("New loan") `[D-21 to D-26 · CONF]` | terms | — | — | R in "New loan" | Q19 (Bank loan) | F; P (rate research with citation) | **[SHOULD]** |
| SV-F06 | **Owner drawings** or **dividends** (amount or % of profit) `[D-39, D-40 · CONF]` | money, % | — | — | O; asked for proprietors | Q17c | F | **[MUST]** |
| SV-F07 | **Investor equity agreed** (amount, date) | money, date | — | — | O | Form only | F | **[MUST]** |
| SV-F08 | **Interest earned on cash** `[D-33 · NA-U]` | %/year | — | — | O | — | P | **[MUST]** |

### 4.11 Tax (Z)

| ID | Input and help | Unit | Default & source | SB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SV-Z01 | **Tax pack** from SV-B04 and SV-B05; BD company rate 27.5% (25% only with a manual attestation) `[E-11 · CONF (secondary)]`; turnover tax 1% of receipts net of VAT once receipts reach ৳50 lakh `[E-12 · CORR]`; bands for non-companies (FD-36; no BD slab values ship, P3B-09); generic flat rate for non-BD firms `[E-02 · CONF]` | pack | Pack values | SB-09 | R | Q17 | — / P (generic rate, bands research with UNVERIFIED badge) | **[MUST]** |
| SV-Z02 | **VAT status per client** (§3.7). **No default** | enum per client | Blank (FD-S10) | SB-09, SB-22 | R (BD) | Q17b | P (research with citation); founder confirms | **[MUST]** |
| SV-Z03 | **Generic sales tax:** rate, return period, payment lag (non-BD) `[E-30 · CONF]` | %, enum | Blank | — | R if non-BD and charged | Q17b | F | **[MUST]** |
| SV-Z04 | **Advance-tax payments** as dated amounts `[E-29 · CONF]` | money, date | — | — | O | Q-O7 | F | **[MUST]** |
| SV-Z05 | **ITES exemption** (attestation, manual only) | toggle | Off | — | — | — | — (M01 E-16) | **[LATER]** |

### 4.12 Opening balances and actuals (H)

| ID | Input and help | Unit | Default & source | SB | Req | Q | AI | Tag |
|---|---|---|---|---|---|---|---|---|
| SV-H01 | **Opening balance sheet** beyond cash and equity: receivables (default: derived from SV-B13, labelled), unbilled work, payables, equipment, loans `[G-18 · NA-E]`; opening balances unwind by their own terms `[F-14 · NA-E]` | money per line | Receivables derived; others — | — | O | Q05 / form | F; D | **[MUST]** |
| SV-H02 | **Contract balances at the start:** fees received in advance, work done not yet billed, per client | money | — | — | O | Form only | F | **[MUST]** |
| SV-H03 | **Actuals mapping targets** (M10): revenue by client, team cost, contractors, other costs, cash | series | — | — | O | Monthly loop | F | **[SHOULD]** (fallback: monthly totals) |
| SV-H04 | **Last close** month (M01-3.26) | month | — | — | O | Monthly loop | F | **[MUST]** |

---

## 5. The services benchmarks library

### 5.1 Policy (M02 FD-41 and M03 §5.1, plus one addition: FD-S11)

| Requirement | Rule |
|---|---|
| M04-5.1 **[MUST]** | **Only cited sources enter the library**, quoted with date, segment, sample and definition. Status: `VERIFIED` (primary text or a verified primary data set), `SECONDARY` (a published summary of a paid or unread primary source, quoted verbatim, with its publisher named), or `POLICY` (a Finioo choice, labelled on every screen) |
| M04-5.2 **[MUST]** | **Library entries are context, never defaults.** They appear beside an input (`AssumptionCard` band, `ProposedValueCard` range) and as detector context. They never fill an input silently (M04-3.2) and **never set a detector threshold**, except the arithmetic and POLICY entries named in §9 |
| M04-5.3 **[MUST]** | **Secondary entries carry a "secondary" badge** and may be offered as a one-tap proposal **only for a planning-policy input** (planned billable share SV-T04, target margin SV-T10), never for a founder fact (pay, rates, fees, days to pay) and never as "typical for Bangladesh". This is the one widening of M03-5.3 (FD-S11) |
| M04-5.4 **[MUST]** | **Definitions travel with numbers.** SPI's utilisation is "available consultant time charged to clients"; Damodaran's receivables ratio is a year-end balance over a year's revenue for US listed companies; an advertising agency's receivables include media it re-bills. Each is shown with that note |
| M04-5.5 **[MUST]** | **Region honesty.** Every non-Bangladesh entry shows its sample and "not verified for Bangladesh" |

### 5.2 Shipped entries

Access dates: 2026-10-23 for SB-01 to SB-05 (read for this module); 2026-10-20/21 for SB-07 to SB-11 (`sources-B-C-H.md`, `sources-D-E-F-J.md`, `seg-market-bd.md`).

| ID | Measure | Value or band | Segment and sample | Source and date | Status | Used for |
|---|---|---|---|---|---|---|
| SB-01 | Margins by industry | Advertising (52 firms): gross 36.24%, pre-tax operating 10.07%, net −0.30%. Computer Services (64): 24.26%, 7.41%, 4.45%. Information Services (15): 34.08%, 11.89%, 6.53%. Business & Consumer Services (155): 33.38%, 12.27%, 7.03% | US listed companies | A. Damodaran, *Margins by Sector (US)*, NYU Stern, "Data used is as of January 2026", https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/margin.html | VERIFIED (US only) | Context beside delivery margin (§6) |
| SB-02 | Receivables relative to revenue | Acc Rec/Sales: Advertising 47.38%, Computer Services 21.30%, Information Services 18.36%, Business & Consumer Services 18.43%. **Derived** (× 365, year-end balances): ≈ 173, 78, 67 and 67 days. Advertising is inflated by re-billed media (agents' gross billings) | US listed companies | A. Damodaran, *Working Capital Ratios by Sector (US)*, "Last Updated in January 2026", https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/wcdata.html | VERIFIED ratios; derived days labelled | Context beside SV-B13, SV-W06; DSO card |
| SB-03 | Billable utilisation | "average utilization across benchmarked organizations fell to 66.4% in 2025"; "Level 5 (Optimized) organizations achieved utilization rates exceeding 80%"; "Aim for 70–75%+ utilization, balanced against burnout and quality". Definition: "the percentage of available consultant time that is charged to clients" | SPI Research, *2026 Professional Services Maturity Benchmark*, "responses from 509 professional services teams" (Certinia); region mix not stated | Deltek, "5 KPIs from the SPI Professional Services Maturity Benchmark Report…", 15 Jul 2026, https://www.deltek.com/en/resources/articles/5-kpis-from-the-spi-professional-services-maturity-benchmark-report-every-pso-must-track-for-sustainable-growth ; Certinia, 23 Jun 2026, https://certinia.com/blog/analyzing-the-2026-spi-research-professional-services-maturity-benchmark-report/ (the 66.4% matches; the report itself is paid, P3B-S06) | SECONDARY | Context and badged proposal for SV-T04; context on the utilisation `Gauge` |
| SB-04 | Project margin; revenue per consultant | "average project margins rose modestly to 37.7%"; "the benchmark average reached $210K per consultant" (2025) | As SB-03 | Deltek, as SB-03 | SECONDARY | Context for SD-UNDERPRICED (b), SV-T10, revenue per head |
| SB-05 | Major-customer line | "If revenues from transactions with a single external customer amount to 10 per cent or more of an entity's revenues, the entity shall disclose that fact" | IFRS 8.34 (listed entities; not an IFRS for SMEs requirement) | AASB 8 *Operating Segments* para 34 (the IFRS text as republished), https://standards.aasb.gov.au/node/408, read through the search index on 2026-10-23 | VERIFIED (text); applicability to SMEs: none claimed | SD-CONCENTRATION info line |
| SB-07 | BD festival bonus | Up to one month's basic per festival, two festivals, after 12 months' service | Bangladesh | `[C-26 · CORR · Labour Rules 2015 r.111(5)]` | VERIFIED | SV-T06 |
| SB-08 | BD employer social security | None mandatory | Bangladesh | `[C-23 · CONF · PwC]` | VERIFIED | SV-T05 |
| SB-09 | BD tax pack values | Company 27.5% (25% with attestation); income turnover tax 1% ≥ ৳50 lakh; VAT 15%; VAT registration above ৳50 lakh; VAT turnover tax 4% for ৳30–50 lakh | Bangladesh | `[E-11 · CONF (secondary)]`, `[E-12 · CORR]`, `[E-19 · CONF]`, `[E-24 · CORR]` | SECONDARY-VERIFIED (pack) | SV-Z01, SV-Z02 |
| SB-10 | Bangladesh CPI inflation | 8.34% (September 2026) | Bangladesh | BBS `[C-11 · CONF]` | VERIFIED | SV-O12 |
| SB-11 | Exchange-rate source | Bangladesh Bank's published rate (no value ships; the AI fetches today's rate with its date) | Bangladesh | M01-7.37 `[G-24 · CONF]` | VERIFIED (source) | SV-X01 |
| SB-P1 | Low-utilisation band | Delivered utilisation more than **10 points** below the planned billable share for **3 consecutive months** | All | Finioo policy (editable) | POLICY | SD-UTIL-LOW, `Gauge` amber zone |
| SB-P2 | Credit-line headroom | Drawn above 90% of the limit | All | Finioo policy (as M03 RB-P2) | POLICY | SD-CASH-LOW |
| SB-P3 | Planned billable share ceiling | Above 90% | All | M01 §6.10 "Utilisation high" (engine policy; the template keeps it) | POLICY | SD-UTIL-HIGH (b), `Gauge` red zone |
| SB-P4 | Hiring-ahead persistence | Planned FTE exceeds FTE needed by ≥ 1 in a role for **3 consecutive months** | All | Finioo policy (editable); the 3 months shared with SB-P1 | POLICY | SD-HIRE-AHEAD |
| SB-P5 | Notice before a client leaves | 1 month when SV-W10 is blank | All | Finioo policy (editable) | POLICY | SD-CONCENTRATION |
| SB-P6 | Runway levels | Critical below 12 months, warning below 18 (M02-9.1) | Firms with net burn > 0 | M02 policy, reused unchanged | POLICY | SD-CASH-LOW (runway form), hero |

### 5.3 Not shipped: UNVERIFIED and unread entries (the Phase-3b list)

| ID | Measure | What we have | Why it does not ship | Source needed |
|---|---|---|---|---|
| SB-20 | Marketplace fee (Upwork) | Third-party blogs (goLance, jobbers.io, accessed 2026-10-23): a variable freelancer fee of 0–15% per contract since May 2025, often about 10% | Upwork's own help page refused automated reading (HTTP 403) | P3B-S04 |
| SB-21 | Payment-platform fees (Payoneer, Wise) and bank wire charges in Bangladesh | Nothing read (Payoneer's fee page looped on redirects) | No source | P3B-S04 |
| SB-22 | BD VAT on services | `seg-market-bd.md` S23 (practitioner blog, 13 Jul 2026): domestic software and SaaS at 15% from FY2025-26, exports paid in foreign currency zero-rated, an IT export exemption "until June 2027". Practitioner guides (2026-10-23) put zero-rating of exported services under the VAT Act's s.21 but disagree on section numbers | Secondary, not checked against NBR | P3B-S01 |
| SB-23 | Utilisation, realisation and collection rates for law firms | Clio *Legal Trends* 2025: 38%, 88%, 93% (search index summary; Clio's page refused reading) | Wrong sector; page unread | P3B-S10 |
| SB-24 | Pay by role in Bangladeshi IT and creative firms | None | No survey read | P3B-S07 |
| SB-25 | Bangladeshi software-house and agency margins, DSO | None | Listed IT firms' annual reports not read | P3B-S07 |
| SB-26 | Export proceeds: repatriation period, retention quota, cash incentive on ITES exports; withholding on export receipts | None read in this module | Bangladesh Bank circulars and ITA 2023 not read | P3B-S03, P3B-S05 |
| SB-27 | "Bill at three times salary" and similar agency rules of thumb | Folklore | No originator | Not sought: never used |
| SB-28 | A client-concentration warning level | Only IFRS 8.34's 10% disclosure line (SB-05) | No lender or industry source read | P3B-S11 |
| SB-29 | FY2026-27 startup VAT and turnover-tax relief (proposed) | `seg-market-bd.md` S24–S26 (proposal stage) | Final passage UNVERIFIED | P3B-S01 |

---

## 6. Metrics and KPIs the template displays

Definitions are **decided in M05** (one registry, `[H-01 · CONF]`). This table lists what the template displays, the definition it expects and where it shows. Entries marked NEW need a catalogue ID (O-M04-07).

| Metric | Definition | Source and verdict | Shown on | Tag |
|---|---|---|---|---|
| Available hours | `FTE × hours per FTE`, by role, delivery team plus billable contractors | `[B-04 · CONF]` capacity form; NA-E | Results | **[MUST]** |
| **Utilisation** | `delivered client hours ÷ available hours`, by role and total, recomputed on roll-up (never averaged); delivered hours include hours-only lines | M01 §4.1.3 output `[B-44 · NA-E]`; SPI's definition "available consultant time that is charged to clients" (SB-03, SECONDARY) | Home `Gauge` (Plan hiring), Results | **[MUST]** |
| Planned billable share | The input SV-T04, shown beside utilisation | — | Gauge target | **[MUST]** |
| Unmet hours and FTE needed | Unmet = demand − delivered, by line and role; FTE needed = `ceil(Σ demand ÷ (hours per FTE × planned share))` | `[C-31 · NA-E]` (FD-14 whole people) | Results, SD-HIRE-AHEAD, SD-UTIL-HIGH | **[MUST]** |
| **Effective bill rate** | `client revenue (hourly + contracts) ÷ delivered hours`, per client and total; per role on priced hourly lines | `[NEW · NA-E]` | Results, SD-UNDERPRICED | **[MUST]** |
| **Realisation** | `revenue ÷ (delivered hours × rate card)`, only when a rate card (SV-P05) is entered. Labelled "against your rate card"; law-firm "realisation" (billed ÷ worked hours) differs (SB-23) | `[NEW · NA-E]`; industry definition UNVERIFIED (P3B-S10) | Results | **[MUST]** (shown only with a rate card) |
| Cost per available hour; cost per billable hour | `loaded cost of role r ÷ available hours of r` (loaded = salaries + burden + bonus and festival-bonus accruals + billable contractors); per billable hour = per available hour ÷ planned share | `[NEW · NA-E]`; needs EG-S10 | Results, SD-UNDERPRICED | **[MUST]** |
| Revenue per head | TTM revenue ÷ average headcount (employees); variant per billable FTE including billable contractors, labelled | `[H-32 · NO AUTHORITY]` UNVERIFIED; SB-04 context | Results | **[MUST]** |
| **Delivery margin** (gross margin) | `(revenue − cost of sales) ÷ revenue`; cost of sales = delivery team, billable and delivering contractors, receipt fees. One gross-profit definition everywhere | `[C-01 · CONF · IAS 1.103]`, `[C-07 · CONF]`; SB-01 context | Home KPI (Manage cash), Results | **[MUST]** |
| **Contribution per client** | `client revenue − Σ_r client delivered hours_r × cost per available hour_r − client receipt fees`. **Bench cost** = delivery cost of available hours not delivered. Identity: `Σ client contribution − bench cost = revenue − cost of sales` (T-M04-09). Labelled "team cost shared by hours worked" | `[NEW · NA-E]` (allocation by hours); a16z contribution concept `[H-33 · CONF]` | Results `BarChart` with a bench bar | **[MUST]** |
| Margin by service line | Roles grouped into service lines; contract revenue shared by delivered hours, labelled | `[NEW · NA-E]` | Results | **[SHOULD]** |
| **Backlog** (signed work not yet earned) | `Σ signed contract rows (V − revenue recognised to date)`, excluding expected renewals and hourly work; "months of cover" = backlog ÷ the next 3 months' average revenue (Finioo policy, labelled) | IFRS 15.120 "remaining performance obligations" as the concept, paragraph text not quoted (P3B-S08); 15.121 lets hourly work (B16) be left out; needs EG-S04 | Home KPI (Plan hiring), Results | **[MUST]** |
| Bookings, billings, revenue kept apart | M01 contract outputs | `[H-34 · CONF · a16z #1, #7]` | Results | **[MUST]** |
| **DSO** | `days × average trade receivables (net of VAT) ÷ total revenue`; unbilled work and contract assets shown beside it, never inside it | `[F-09 · CORR · CFA ratio 6]` | Home KPI (Manage cash), Results | **[MUST]** |
| **Cash conversion** | `CFO ÷ operating profit` ("cash to income"); `CFO ÷ net income` only as a labelled variant; null when operating profit ≤ 0 | `[J-22 · CORR · CFA (secondary)]` | Results | **[MUST]** |
| **Client concentration** | Top client's share and the top three's share of trailing-12-month revenue (forecast months included, labelled) | Arithmetic `[NA-E]`; 10% line SB-05 | Home KPI, SD-CONCENTRATION | **[MUST]** |
| Revenue in foreign currency | Share of revenue on lines priced in a currency other than the functional one | `[C-12 · CONF · IAS 21.21–22]` | Home KPI (when > 0), SD-FX | **[MUST]** |
| Break-even revenue | Monthly `fixed costs ÷ contribution margin %`; variable = receipt fees, % costs (travel), hourly contractors; fixed includes interest, labelled "after interest" | `[J-34 · CONF · ACCA CVP]` | L1 card, Results | **[MUST]** |
| Lowest cash in the next 12 months and its month | Minimum closing cash; credit line drawn beside it; funding gap if any | `[H-26 · NA-E]`, FD-04 | Hero | **[MUST]** |
| Runway | FD-11 (net burn = `max(0, −(CFO + CFI))`), shown when net burn > 0 | FD-11; SB-P6 | Hero (when burning) | **[MUST]** |
| Minimum DSCR | M03's Bangladesh Bank form | `[J-08 · CORR]` | Bank loan purpose | **[SHOULD]** |

---

## 7. Outputs and screens the template drives

Screen tabs follow `AppShell`. Component names are from `docs/design/finioo/system/project/components`.

### 7.1 Home

One `HeroNumber`, four `KpiCard`s (or a `Gauge` in the first slot), the top three `RecommendationCard`s and a `ChecksStrip`.

| Purpose | `HeroNumber` | First slot and `KpiCard` row | Tag |
|---|---|---|---|
| All | `variant="risk"`: "Lowest cash · next 12 months", `minimum` = SV-B09, `failText` = the month cash first falls below it. When net burn > 0, the hero's sub-line adds "Runway N months" coloured by SB-P6 | — | **[MUST]** |
| Plan hiring and growth | As above | `Gauge` "Utilisation", value = next 3 months' utilisation, target tick = planned billable share, amber below target − 10 points (SB-P1), red above 90% (SB-P3) · FTE needed vs planned · backlog months · revenue per billable FTE | **[MUST]** |
| Manage cash and pricing | As above | DSO · delivery margin · effective bill rate · top client's share | **[MUST]** |
| Bank loan | As above | Minimum DSCR · EBITDA · credit-line headroom · DSO | **[SHOULD]** |

The `Gauge`, SD-UTIL-LOW and SD-UTIL-HIGH read one policy set (SB-P1, SB-P3; M04-9.1). Every figure carries a `Tag` for certainty and an `ExplainPopover`; BD tax figures carry the pack's "estimate, not CA-reviewed" badge (M01-4.17).

### 7.2 Build

| Element | Component | Rule |
|---|---|---|
| Section per §4 group, in §8.6 order | `Tabs` or a section list; `EmptyState` | Readiness meter L1 / L2 / L3 (§8.5) |
| One card per input | `AssumptionCard` with `CurrencyField`, `PercentField`, `NumberField`, `MonthPicker`, `Select`, `Switch`, `RadioGroup` | Source chip (Founder, Template, Benchmark, AI research, Derived), SB band with region label and "secondary" badge where due |
| Team by role | `GridEditor` (rows = roles on, columns = FTE, monthly pay, start, planned share) | Totals |
| Client × role hours | `GridEditor` (rows = clients on, columns = roles on; values per month or a value spec per cell) | A role that is off is greyed; the pool total and capacity show under each column |
| Client card | `Sheet` per client: pricing form, rows, currency, days to pay, agreed terms, bad debt, VAT status, receipt fee | One bulk write to the client's lines |
| Preset | `SegmentedControl` (Retainers and projects / Time and materials) and a `Switch` for projects | Toggle batch (M04-3.4) |
| AI proposal | `ProposedValueCard` (value, range, `source` required, `checkedOn`, badge) | "No source, no proposal" |
| After any change | `ChangeCard` with KPI deltas and Undo | The work batch shows the remainder; the costs batch shows old and new totals (M04-3.7) |
| Upload | `FileDrop` (invoice list, timesheet export, last year's accounts) | Extraction is M06/M10 **[SHOULD]** |

### 7.3 Results → Services views

| View | Component | Tag |
|---|---|---|
| Capacity, demand and delivered hours by role over time (bars available and capacity, line demand) | `ComboChart` | **[MUST]** |
| Utilisation by role with the planned-share line | `LineChart` | **[MUST]** |
| Revenue by client over time | `StackedAreaChart` | **[MUST]** |
| Contribution by client with a bench-cost bar | `BarChart` | **[MUST]** |
| Effective bill rate by client and role against cost per billable hour | `BarChart` | **[MUST]** |
| Cash, receivables and credit line drawn through the year | `LineChart` | **[MUST]** |
| Statements: P&L, balance sheet, cash flow | `StatementTable` | **[MUST]** |
| Integrity checks | `ChecksStrip` | **[MUST]** |
| Client concentration | `DonutChart` | **[SHOULD]** (fallback: the Home KPI) |
| Hiring plan against FTE needed | `TimelineChart` | **[SHOULD]** |
| Cash bridge for the low month (collections, payroll, festival bonus, rent, tax) | `WaterfallChart` | **[SHOULD]** |
| Utilisation heatmap by role and month | `HeatmapChart` | **[LATER]** |

### 7.4 Scenarios

| View | Component | Owner | Tag |
|---|---|---|---|
| Main vs Pipeline: lowest cash, utilisation, FTE needed, profit | `ScenarioCompareChart` | M08 | **[SHOULD]** (fallback: the scenario switcher on Home) |
| Sensitivity of lowest cash to planned share, days to pay, rates, the top client | `TornadoChart` | M08 | **[SHOULD]** |

### 7.5 Outputs (M11 owns layout; the template fixes the sections)

**Plan pack** **[MUST]**: cover; business summary (services, roles, clients by size without names unless the founder allows); revenue by client and pricing form; team, utilisation and hiring plan; contribution by client and bench cost; backlog; receivables, DSO and cash; P&L, balance sheet, cash flow (monthly to month 36, annual to year 5); assumptions book with every input's source chip; checks; "not modelled" notes (ITES exemption, TDS/VDS, FX revaluation of receivables, PF/gratuity/WPPF, deferred tax, onerous-contract provisions, any UNVERIFIED VAT status, US-only and secondary benchmark labels).

**USD view** **[SHOULD]**: the same pack translated at one rate (FD-15), labelled "convenience translation" per IAS 21.57 `[G-23 · CONF]`.

**Loan pack** **[SHOULD]**: M03's sections on the "New loan" scenario.

---

## 8. The interview plan and the manual form

### 8.1 Principles

| Requirement | Rule | Source |
|---|---|---|
| M04-8.1 **[MUST]** | **Order:** purpose → money today (L1) → how clients pay, the team and its hours, clients (L2) → other costs → tax and borrowing (L3) → the purpose question | `[ai-plan-generators §8.2 O1, O5, O6]`; M02 §8.1, M03 §8.1 |
| M04-8.2 **[MUST]** | **One question per turn.** A turn is one topic with at most two numbers describing the same thing, or one list card (a table of rows of the same topic, such as team by role or clients and amounts). A follow-up is its own turn, asked only when the answer needs it. Voice: at most ~15 words plus one example | M02-8.2 (review #10) |
| M04-8.3 **[MUST]** | Every answer becomes ordinary operations (`set_input`, `set_inputs`, `toggle_component`, `toggle_dimension_item`, `rename`, `add_row`, `add_component` "like this one", `set_opening_balance`), applied at once with a `ChangeCard` and Undo (D3, D9). The answer mapper is deterministic code; the AI never does the arithmetic | M01 §9 |
| M04-8.4 **[MUST]** | The interview can be left at any point; open questions are listed; every answer stays editable | `[ai-plan-generators O7]` |
| M04-8.5 **[MUST]** | A founder-confirmed value is never changed by regeneration or "you decide the rest" | M01-7.9; `[ai-plan-generators D9]` |
| M04-8.6 **[MUST]** | Questions answered in the description or an upload are skipped, with the source shown | rev3-ai-copilot §4.5 |
| M04-8.7 **[MUST]** | **Honest counts.** The readiness meter and help text state how many answers each level needs (§8.5). **L1 needs five answers, the first of them one tap** | M02 review #17 |
| M04-8.8 **[MUST]** | Lakh, crore and "k" are understood in text and voice; ranges keep both ends and use the midpoint (M01 §19) | R11 |
| M04-8.9 **[SHOULD]** | The next question is chosen by value of information on the hero. **MUST fallback:** the fixed order below | rev3-ai-copilot §4.1 |

### 8.2 Core questions (18 plus the purpose question), follow-ups and branches

"Targets" are §4 IDs. Follow-ups (`b`, `c`, `d`) are separate turns.

| Q | Stage | Question (plain words, one thing) | Asked when | Targets | If "I don't know" |
|---|---|---|---|---|---|
| Q01 | 0 Purpose | "What is this plan for first: hiring and growth, or managing cash and pricing?" (the screen also shows "Bangladesh · BDT", pre-filled) | Always | SV-B01 (SV-B03, SV-B04 confirmed) | Manage cash, flagged as open |
| Q02 | 1 Money | "How much cash does the business have today?" | Always | SV-F01 | Must answer; a range is fine |
| Q03 | 1 Money | "What did you invoice clients last month, in total?" | Always | SV-B11, SV-B10 ("not trading yet" switches branch) | Proxy: "Roughly what do your clients pay you in a normal month?" |
| Q04 | 1 Money | "What does the business cost to run in a month, including every salary?" | Trading | SV-B12 | Proxy: "How many people, roughly what does each cost, plus rent and bills?" (D) |
| Q05 | 1 Money | "On average, how many days do clients take to pay an invoice?" | Trading | SV-B13 → opening receivables (SV-H01, D) | "Within the month" → 0; otherwise P: SB-02 shown as US context only, never one-tap; "decide later" → 0, labelled "collections assumed in the month" |
| → | | **L1: monthly profit, what clients owe you today, cash in 12 months, break-even invoicing (§8.5)** | | | |
| Q06 | 2 Work | "How do clients pay you: by the hour, a monthly retainer, or fixed-price projects? Pick all that apply." | Always | SV-B02, SV-W04 | Must answer (chips) |
| Q07 | 2 Team | "Who on the team does client work: how many in each role, and their monthly pay?" (list card) | Always | SV-T01, role items and labels | Pay is a founder fact |
| Q08 | 2 Team | "How many hours a week does a full-time person work?" | Always | SV-T03 (D: `h × 52 ÷ 12`) | Must answer (a number); help shows the arithmetic |
| Q09 | 2 Team | "Of those, how many hours can a person usually spend on client work?" | Always | SV-T04 (D: `b ÷ h`) | P: SB-03 as a badged proposal ("SPI 2025: 66.4% average; 'aim for 70–75%+'; secondary, not Bangladesh"); founder confirms |
| Q10 | 2 Clients | "Who are your biggest clients, and what does each bring in a month?" (list card, up to 6 plus "the rest") | Trading | SV-W01, SV-W02 | "Just one total" → `c_other` only (concentration not shown) |
| Q10b | | "For each client: hourly, retainer or project?" (chips per row) | Q06 picked more than one form | SV-W04 | Must answer per row |
| Q10c | | "What do you charge per hour for each role?" | Any hourly client | SV-P01 → SV-W03 (D: amount ÷ rate, split by capacity) | Rates are founder facts; "decide later" keeps hourly lines planned-on |
| Q10d | | "About how many team hours a month go into each retainer or project client?" | Any retainer or project client | SV-W03 on hours-only lines | D: the team's remaining capacity split by fee, labelled "assumption: your team is fully booked at your planned share" |
| Q11 | 2 Currency | "Do any clients pay you in a foreign currency, such as US dollars?" | Always (BDT models) | — | "No" |
| Q11b | | "Which clients, in which currency? Today's rate is ৳X per $1 (Bangladesh Bank, date). Use it?" | Q11 = yes | SV-W09, SV-X01 | Rate: P with citation; held flat, labelled |
| Q11c | | "How does their money reach you: bank wire, a payment platform such as Payoneer, or a marketplace such as Upwork? What does it take?" | Q11 = yes, or a marketplace is mentioned | SV-X02, SV-G03 | Fee: P with citation and badge (P3B-S04); "decide later" leaves `c<n>.fees` planned-on |
| Q12 | 2 Collections | "Do any clients take much longer to pay than the rest? Which, and how many days?" | More than one client | SV-W06, SV-W07 (agreed terms, if mentioned) | "No" → every client at SV-B13 |
| → | | **L2: revenue by client, utilisation and capacity by role, effective rates, contribution by client, receivables and the cash path (§8.5); the work batch (M04-3.7 a)** | | | |
| Q13 | 3 Costs | "Who else is on the payroll, not doing client work: roles and monthly pay?" (list card) | Always | SV-T08 | "Nobody" |
| Q13b | | "What share of gross pay is basic pay?" (for the festival bonus) | BDT model with staff | SV-T06 | Must answer for the bonus; "decide later" keeps teams planned-on and the remainder in use |
| Q14 | 3 Costs | "Do you use freelancers or contractors? What do they cost a month, and do they bill client hours?" | Always | SV-K01 | "No" |
| Q15 | 3 Costs | "What do software and tools cost per person per month?" | Always | SV-G01 (SV-G02 if a company-wide tool is named) | "Decide later" |
| Q16 | 3 Costs | "What other bills come each month: rent, internet, marketing, licences, anything else?" | Always | SV-O01–SV-O08; **the costs batch** (M04-3.7 b) | "Decide later": the remainder stays in use |
| Q17 | 4 Tax | "Is the business a limited company, or owned by you or partners directly?" | Always | SV-B05 → SV-Z01, SV-F02 | Must answer |
| Q17b | | "Do you charge VAT to clients in Bangladesh?" (choices of §3.7 per client group: domestic, export) | BD with any client | SV-Z02 | P (research with citation); never pre-selected |
| Q17c | | "How much do you take out for yourself each month?" | Proprietorship or partnership | SV-F06 | 0 is valid |
| Q18 | 5 Borrowing | "Do you have any bank loans or an overdraft limit?" | Always | SV-F03, SV-F04 | "None" |
| Q18b | | "For each: what is left or the limit, the rate, and the monthly instalment?" | Q18 = yes | SV-F03, SV-F04 | Founder facts |
| → | | **L3: statements, tax, VAT, festival bonus, all detectors; the costs batch done** | | | |
| Q19 | 6 Purpose | Plan hiring: "Which hires are you planning, and when?" · Bank loan **[SHOULD]**: "How much do you want to borrow, and for what?" | Purpose ≠ Manage cash | SV-T02 · SV-F05 | Hires: founder facts; loan rate: P with citation |
| Q19b | | "Which deals do you expect to win, how big, and when?" | Plan hiring | SV-W11 in "Pipeline" | "None yet" |

**Optional questions** (relevant answers, detectors or the form):

| Q | Question | Targets |
|---|---|---|
| Q-O1 | "Will any client's work grow, shrink or end?" | SV-W05 |
| Q-O2 | "Have clients ever not paid? Roughly what share?" | SV-W08 |
| Q-O3 | "For each project, how is the work spread and when do you bill?" | SV-P04 |
| Q-O4 | "Do you have a standard rate card? A target margin? Any planned price change?" | SV-P05, SV-P06, SV-T10, SV-P07 |
| Q-O5 | "Do you give annual raises or a performance bonus?" | SV-T07 |
| Q-O6 | "Do you buy a laptop for each new hire? Other equipment?" | SV-A01–SV-A05 |
| Q-O7 | "Have you paid advance income tax this year?" | SV-Z04 |

**Branching rules** **[MUST]**

| When | Then |
|---|---|
| Q03 = "not trading yet" | Skip Q04, Q05, Q10, Q12. Ask Q06, Q07–Q09, then Q19b for the first expected clients (in Main, labelled "expected, not signed") and Q04 as "What will it cost to run each month once you start?". L1 becomes "months of cash before the first client pays" |
| Q06 = hourly only | Skip Q10b and Q10d |
| Q06 has no hourly | Skip Q10c |
| Q10 = one total | Skip Q10b and Q12; `c_other` only |
| Q11 = no | Skip Q11b; ask Q11c only if a marketplace is mentioned |
| Not a BDT model | Skip Q13b and Q17b's BD choices; the generic sales-tax question replaces Q17b (SV-Z03) |
| Q17 = company | Skip Q17c |
| Purpose = Manage cash | Skip Q19 and Q19b |

**Honest counts.** 18 core questions (Q01–Q18) and the purpose question Q19; up to 10 follow-ups, each asked only when an answer needs it.

| Founder | Turns to L1 | Turns to L2 | Turns to L3 (with purpose) |
|---|---|---|---|
| BD software-house company, hourly only, 5 clients of whom 3 pay USD by wire, one slow payer, staff, no borrowing, purpose Plan hiring | 5 | 15 (Q01–Q10, Q10c, Q11, Q11b, Q11c, Q12) | 25 (+ Q13, Q13b, Q14, Q15, Q16, Q17, Q17b, Q18, Q19, Q19b) |
| Small BD agency, proprietorship, retainers and projects, 4 clients in BDT, staff, no borrowing, purpose Manage cash | 5 | 14 (Q01–Q10, Q10b, Q10d, Q11, Q12) | 23 (+ Q13, Q13b, Q14, Q15, Q16, Q17, Q17b, Q17c, Q18) |

The first number appears after **five answers**, the first a single tap. M02 needed about seven; M03 five.

**Answer-mapper vectors** (T-M04-05, deterministic):

| Words | Values |
|---|---|
| "40 hours a week" | SV-T03 = 40 × 52 ÷ 12 = 173.33 hours a month |
| "About 28 of those on client work" | SV-T04 = 28 ÷ 40 = 70% |
| "Clients pay in about 45 days"; last month ৳18,00,000 | Weights 50% in month +1, 50% in month +2 (k = 1, f = 0.5, M01-4.2); opening receivables = ৳18,00,000 (last month, unpaid) + ৳9,00,000 (the month before, half paid) = **৳27,00,000**, labelled "assumption: steady invoicing" |
| "Developers ৳2,500 an hour; client B pays ৳4 lakh a month, all developer time" | `cB.hours` developer demand = 4,00,000 ÷ 2,500 = 160 hours a month |
| "Client C pays ৳6 lakh a month, hourly"; designers ৳2,000/h, developers ৳3,000/h; team 2 designers and 4 developers at the same hours and share | Capacity shares 1/3 and 2/3; `h × (1/3 × 2,000 + 2/3 × 3,000) = 6,00,000` → h = 225: designers 75 h (৳1,50,000), developers 150 h (৳4,50,000), labelled "assumption: split by your team's capacity" |
| "Retainer ৳3 lakh a month; about 120 hours of team time" | Retainer row ৳3,00,000 a month, straight line; hours-only line 120 hours split by capacity; effective rate ৳2,500 an hour |
| Clients ৳6, 4, 3, 2, 2 lakh and the rest ৳1 lakh | Top client 6 ÷ 18 = 33.3%; top three 13 ÷ 18 = 72.2% |
| "Between 15 and 20 lakh" | ৳17,50,000, range kept |
| "$5,000 a month, rate 122.50" (founder's rate, not researched) | Line currency USD, amount 5,000; SV-X01 = 122.50 held flat; ৳6,12,500 a month in the functional currency (M01-7.36) |

### 8.3 What the founder sees after each answer

The `ChangeCard`, the readiness meter and the numbers already meaningful. Never a blank results area: missing parts show "needs: …" with the question that fills them.

### 8.4 "I don't know" handling

| Requirement | Rule | Source |
|---|---|---|
| M04-8.10 **[MUST]** | Three choices in one line: **Use a typical value**, **Answer a simpler question**, **Decide later** | M02-8.8; `[ai-plan-generators D1]` |
| M04-8.11 **[MUST]** | A proposal shows value, range, source, definition, **region fit** and date checked. Library first; live research second. US-only entries (SB-01, SB-02) are context only, never one-tap. Secondary entries (SB-03, SB-04) may be one-tap **only** for planned billable share and target margin (M04-5.3) | M04-5.3, M04-5.5 |
| M04-8.12 **[MUST]** | **No source, no proposal.** Pay by role, hourly rates, client hours, days to pay, deal sizes and win probabilities have no source: the AI offers only the proxy or "decide later" | FD-41 by analogy |
| M04-8.13 **[MUST]** | "Decide later" leaves the input blank and its part off or planned-on (M04-3.3); never a "conservative default" | M02-8.10 |
| M04-8.14 **[MUST]** | Founder facts (cash, invoices, salaries, rates, client amounts, loans) are never proposed from research | §4 legend |
| M04-8.15 **[MUST]** | `why_it_matters` ("each extra week clients take to pay lowers your lowest cash by ৳X") comes from an engine `simulate` run | rev3-ai-copilot §5.2 |
| M04-8.16 **[SHOULD]** | "You decide the rest": a bulk proposal for every open input that has a source; one summary card; Undo all. Fallback: one question at a time | rev3-ai-copilot §4.5 |

### 8.5 What appears after N answers

| Level | After | The founder sees | How it is computed |
|---|---|---|---|
| **L1 Snapshot** | Q01–Q05: **five answers, the first one tap** | "At last month's numbers you make about **৳3 lakh a month** before tax. Clients owe you about **৳27 lakh** today. You need to invoice **৳15 lakh a month** to cover costs. If nothing changes, cash in 12 months is about **৳56 lakh**." (Example: cash ৳20 lakh, invoices ৳18 lakh, running cost ৳15 lakh, 45 days: `20 + 12 × (18 − 15) = 56`; receivables stay at ৳27 lakh.) Labelled "before tax; VAT not separated; invoices held flat" | Snapshot lines and derived opening receivables (M04-3.7) |
| **L2 Working model** | + Q06–Q12 (about 14–15 answers with follow-ups) | Revenue by client; utilisation and capacity by role; FTE needed; effective rates; contribution by client and bench cost; receivables by client; the cash path; top-client share; the first recommendations | Work batch: client lines and delivery team on, snapshot revenue off, remainder set |
| **L3 Full plan** | + Q13–Q18 (about 23–25 answers) | Statements; itemised costs; festival bonus; tax and VAT; all detectors | Costs batch done; tax set |
| **Purpose** | + Q19, Q19b | Plan hiring: hires against FTE needed, and the Pipeline scenario | Scenario filled |

### 8.6 "Fill it in myself": the manual form

Same inputs, IDs and operations. Sections in interview order; each ends with a **Switch on** button enabled when its required inputs are filled (M04-3.3).

| # | Section | Fields (in order) | Switches on |
|---|---|---|---|
| 1 | Your business | SV-B01, SV-B03–SV-B08, SV-B10 | Settings, tax pack |
| 2 | Today | SV-F01, SV-B09, SV-B11, SV-B12, SV-B13 | Snapshot lines (L1) |
| 3 | How clients pay | SV-B02 (`SegmentedControl`), projects `Switch` | Preset |
| 4 | Team and hours | SV-T01, SV-T03, SV-T04, SV-T05, SV-T07, SV-T09 | Held for section 6 |
| 5 | Clients | SV-W01–SV-W10, SV-P01–SV-P07, SV-X01, SV-X02, SV-G03 (`GridEditor` and client `Sheet`s) | Held for section 6 |
| 6 | **Switch on work** | Summary: client revenue vs your snapshot invoices; team cost vs your snapshot cost and the remainder | Client lines and delivery team on; snapshot revenue off; remainder set (M04-3.7 a) |
| 7 | Other staff and contractors | SV-T06, SV-T08, SV-K01 | Held for section 9 |
| 8 | Tools, office and other costs | SV-G01, SV-G02, SV-O01–SV-O12 | Held for section 9 |
| 9 | **Switch on costs** | Itemised total vs your snapshot total, by line | Cost lines on, snapshot off (M04-3.7 b) |
| 10 | Equipment | SV-A01–SV-A05, SV-H01 | Asset lines |
| 11 | Borrowing and owners | SV-F02–SV-F08 | Loans, credit line, owner or dividends |
| 12 | Tax | SV-Z01–SV-Z05, SV-O10 | Tax components |
| 13 | Plans | SV-T02, SV-T10, SV-W11, SV-W12, SV-X03, SV-H02–SV-H04 | Hires; "Pipeline" scenario |

---

## 9. Recommendation detectors for services

**Rules for every detector** **[MUST]** (M02 §9 and M03 §9, with the M02 review lessons):
- The trigger is a pure function over engine outputs (M07).
- The threshold carries its SB ID, an arithmetic definition, a founder-set value, or "Finioo policy (editable)". **No US or secondary benchmark is a threshold** (M04-5.2).
- Every fix is a batch of **input changes or toggles only** (D9), usually in a new scenario, run through `simulate` before it is shown. The card leads with the engine-computed impact (`RecommendationCard`: `title`, `impact`, `reason`, `action`).
- **Stage-aware:** each detector states which firms and months it applies to.
- **Never proposed as a fix:** cutting or delaying the festival bonus (a legal entitlement, `[C-26]`), paying tax or VAT late, a loan rate the founder has not been offered, or more working hours a week than the founder entered (SV-T03).

| Requirement | Rule |
|---|---|
| M04-9.1 **[MUST]** | **One utilisation policy.** Per role, the target is the founder's planned billable share (SV-T04). Amber: delivered utilisation more than 10 points below it for 3 consecutive months (SB-P1). Red: planned share above 90% (SB-P3) or unmet hours in 2 consecutive months. The Home `Gauge`, the L2 card, SD-UTIL-LOW, SD-UTIL-HIGH and SD-HIRE-AHEAD read this set and nothing else. Editing it changes every screen at once |
| M04-9.2 **[MUST]** | **One cash policy.** The hero, SD-CASH-LOW, SD-COLLECTIONS and SD-CONCENTRATION all test the same thing: closing cash below minimum cash (SV-B09; blank = 0) or a funding gap in the next 12 months. When net burn > 0, the runway levels of M02-9.1 (SB-P6) apply too, on the same hero |
| M04-9.3 **[MUST]** | **Break-even line on every fix that depends on client behaviour** (a rate rise, billing in advance, shorter terms, a project deposit). The card shows "Better unless clients worth more than X% of revenue leave, or hours bought fall by more than Y%", labelled "assumes clients accept". X and Y come from M08 goal seek on the fix scenario, as in M02-9.2. For a rate rise of p on a line with delivery margin m, Y = p ÷ (m + p) (for example 10% on a 20% margin: hours may fall by up to 33.3%) |

| # | ID | Trigger | Threshold and source | Fix (inputs and toggles only) | Impact shown, and caveat | Stage-aware | Tag |
|---|---|---|---|---|---|---|---|
| 1 | SD-CASH-LOW | In the next 12 months: cash below minimum, any funding gap, or the credit line drawn above 90% of its limit; when burning, runway below the M02-9.1 levels | Minimum cash: founder. Gap: arithmetic (FD-04). 90%: SB-P2 POLICY. Runway: SB-P6 POLICY | (a) A credit limit sized by goal seek (rate and fee left for the founder); (b) later start dates for planned hires (SV-T02); (c) later capex dates; (d) lower owner drawings (SV-F06); (e) the collection fixes of SD-COLLECTIONS | Δ lowest cash and its month; Δ runway | Pre-revenue firms: "set-up funding need" | **[MUST]** |
| 2 | SD-COLLECTIONS | SD-CASH-LOW's condition holds, **and** receivables plus unbilled work at the low month are at least the shortfall, so faster collection alone could close it | Arithmetic. Agreed terms: founder (SV-W07) | (a) Each client slower than its agreed terms set to those terms, labelled "if you enforce your terms"; (b) retainers billed monthly or quarterly in advance (SV-P03); (c) a deposit at signing on projects (first billing milestone, SV-P04); (d) the credit line of SD-CASH-LOW (a) | Δ lowest cash; "each week client X pays sooner adds ৳Y to your lowest cash" (simulate). (b) and (c) carry M04-9.3's line | Trading firms with receivables | **[MUST]** |
| 3 | SD-UTIL-LOW | A role's delivered utilisation more than 10 points below its planned share for 3 consecutive months | SB-P1 POLICY (M04-9.1); SB-03 shown as context | (a) Later start for planned hires in that role (SV-T02); (b) an end date for a billable contractor row (SV-K01); (c) "what if": the extra client hours that restore the plan, found by goal seek and labelled "not an action" | Bench cost; Δ lowest cash. Caveat on (a): "if the Pipeline deal lands, this delay leaves N unmet hours worth ৳X" (simulate in Pipeline) | Not in the first 3 months after a hire in that role | **[MUST]** |
| 4 | SD-UTIL-HIGH | (a) Unmet hours in a role in 2 consecutive months (the team is full and work is turned away); (b) planned share above 90% | (a) Arithmetic `[B-44 · NA-E]`; (b) SB-P3 (M01 §6.10) | (a) A hire in that role from the first month of unmet hours (FTE needed, §6), shown with its cost against the unmet revenue; a billable contractor row; a rate rise on new work with its break-even line; (b) planned share down to 90% as a "what if" | Δ delivered revenue, Δ cost, Δ lowest cash. Caveat on hires: "full cost from the start month; if demand falls back, the hire becomes bench" | Roles with demand entered | **[MUST]** |
| 5 | SD-HIRE-AHEAD | In Main, planned FTE in a role exceeds the FTE needed for signed demand by ≥ 1 for 3 consecutive months, after a planned hire | SB-P4 POLICY; FTE needed per §6 | Move the hire's start to the month FTE needed reaches it; or move the hire into "Pipeline", tied to a deal | Δ bench cost; Δ lowest cash. Caveat: "if deal X lands in month M, you are short N hours until the hire starts" (Pipeline compare) | Main only; planned hires only (not today's team) | **[MUST]** |
| 6 | SD-CONCENTRATION | (a) Info: a client at 10% or more of trailing-12-month revenue. (b) Warning: losing the top client after its notice months makes cash fall below minimum or opens a funding gap within 12 months | (a) SB-05 (IFRS 8.34 major-customer line). (b) Arithmetic by `simulate`: the client's lines end after SV-W10 months (blank: 1, SB-P5 POLICY), team unchanged | (b) A credit limit sized by goal seek; later planned hires; "what if": the new-client revenue that keeps cash above minimum | Lowest cash with and without the client; months of cash. Caveat: "assumes no team change after the client leaves" | At least 2 named clients | **[MUST]** |
| 7 | SD-UNDERPRICED | (a) A priced role's rate, or a client's effective rate, below the role's cost per billable hour: each hour loses money before overheads. (b) A role's or client's delivery margin below the founder's target | (a) Arithmetic (§6). (b) Founder-set (SV-T10); **no default**; SB-04 as context | A rate change on new work or at renewal (SV-P06, SV-P03 escalation), with M04-9.3's line; for hours-only clients, the retainer fee at renewal | Δ contribution; Δ lowest cash. Example (a): developer ৳80,000 gross, basic 60%, festival-bonus accrual ৳8,000 a month (2 × ৳48,000 ÷ 12), loaded ৳88,000; 173.33 h × 70% = 121.33 billable hours → **৳725.27 per billable hour**; a rate of ৳700 fires | Priced lines; hours-only clients through effective rate | **[MUST]** |
| 8 | SD-PROJECT-LOSS | A project row or retainer whose hours × cost per available hour exceed its revenue over its term (over-servicing) | Arithmetic. The onerous-contract provision (IAS 37.66) is LATER in M01 (P3B-05) | "What if": fewer hours; a change order (+value); renewal escalation | Δ contribution of the client. Label: "a loss is shown in the months it happens; an accounting provision is not modelled" | Clients with an hours-only line | **[SHOULD]** (fallback: contribution by client on Results) |
| 9 | SD-FX | Revenue or cost lines in a foreign currency and no FX scenario | Structural; no shipped volatility | A scenario with an FX move the founder chooses | Lowest cash and profit in that scenario | Foreign-currency lines present | **[SHOULD]** (fallback: the Home KPI "revenue in foreign currency" and a scenario made by hand; as M02 A-FX) |
| 10 | SD-VAT-REG | M03's RT-VAT-REG rule for client lines that are unregistered or on VAT turnover tax | ৳50 lakh `[E-24 · CORR]`; 3-month lead (M03 RB-P3) | M03's fix and caveat | As M03 | BD pack only | **[SHOULD]** (fallback: M01's MUST guardrail, M01-6.24a) |

**MUST rows:** SD-CASH-LOW, SD-COLLECTIONS, SD-UTIL-LOW, SD-UTIL-HIGH, SD-HIRE-AHEAD, SD-CONCENTRATION, SD-UNDERPRICED. Ranking, merging and dismissal follow M07: SD-COLLECTIONS merges into SD-CASH-LOW when both fire; SD-HIRE-AHEAD and SD-UTIL-LOW merge for the same role and months.

---

## 10. Golden-model link

M01 §12.4 specifies G3 completely. This section maps it onto the template **by setting inputs and toggles only** and reports, without fixing, every place where M01 and this template do not line up. G3's numbers are **test inputs, never template defaults** (M04-3.2).

### 10.1 G3 is this template's "Time and materials" configuration with projects on **[MUST]**

| G3 element (M01 §12.4) | Template part | Inputs set |
|---|---|---|
| USD functional; start 1 Jan 2027; 36 months; January–December; IFRS for SMEs | Settings | SV-B03 = USD; SV-B06 = Jan 2027 (overriding the derived start); SV-B07 = 36; SV-B08 |
| Generic pack: flat 25%, losses carried 2 years, no cap, tax paid in June of the next year | Income tax | SV-B04 = a non-BD country; SV-Z01 generic flat 25%, loss years 2, payment 6 months after year end |
| Generic sales tax 10% on top, monthly returns, paid the next month, negative balance carried | Sales tax | SV-Z03 on every client line used |
| Opening cash $150,000; paid-in capital $150,000; pre-revenue | Today, equity | SV-F01, SV-F02, SV-B10 = starts in the start month |
| Collections 45 days with 1% bad debt on the invoice including tax, one line per role item | Per-client settings | SV-W06 = 45 and SV-W08 = 1% on `c_other`, `c1`, `c2` |
| Billable hours: 160 hours per FTE; planned share a linear ramp by month index 40% → 75% over Jan–Dec 2027, then 75%; rates designer $45, developer $60, project manager $70; invoiced in the month | `c_other.hours`, **capacity form** (the one slot that may use it, §3.3), roles `role_4` → "Designer", `role_2` → "Developer", `role_5` → "Project manager"; other roles off | SV-T03 = 160 (entered as hours a month); SV-T04 = `ramp_linear` 40% → 75%; SV-P01; SV-P02 = same month |
| Designer demand 420 hours a month from January 2028 | Demand on the designer item | SV-W03 from Jan 2028 |
| Retainer: from 1 Apr 2027, $240,000 a year for 24 months, billed $60,000 quarterly in advance, $20,000 a month, renewal 100% at +5% | `c1.contracts`, retainer row, straight line; `c1.hours` off | SV-P03 (renewal probability 100%, entered: the template's blank means no renewal) |
| Project: $90,000 signed 1 Jun 2027; % complete 20 / 30 / 30 / 20 June–September; billed 50% on signing, 50% on completion | `c2.contracts`, project row, `percent_complete`; `c2.hours` off | SV-P04 |
| Designers 2 → 3 (Jul 2027) → 4 (Jan 2028) at $4,000; developers 3 → 5 (Apr 2027) → 6 (Jan 2028) at $5,500; project managers 1 → 2 (Oct 2027) at $6,000; cost of sales | `people.delivery` | SV-T01, SV-T02 |
| Managing director (G&A) $7,000 from Jan 2027; business developer (S&M) $4,500 from Mar 2027 | `people.overhead` rows | SV-T08 |
| Burden 12%; 4% increment each January from 2028; performance bonus 10% of salary earned in the calendar year, accrued for staff with ≥ 6 months' tenure on 1 March, paid each March; no festival bonus (USD model) | Team settings | SV-T05 = 12%; SV-T07 |
| Commission 5% of the retainer's contract value ($24,000), expensed 1 Apr 2027, paid 30 days later | Business developer row | SV-T08 commission 5% on `c1.contracts` bookings (see finding G-5) |
| Contractor $8,000 a month June–December 2027, cost of sales, not billable, paid 30 days later, no sales tax | `people.contractors`, one row on the developer item, billable = no | SV-K01 |
| Rent $3,500; software €900 a month at average EUR/USD 1.10 (2027), 1.12 (2028), 1.15 (2029); travel 2% of total revenue; insurance $6,000 a year, day-weighted, paid each January in advance | `opex.rent`, `opex.software` (EUR), `opex.travel`, `opex.insurance` | SV-O01; SV-G02 with SV-X01 for EUR; SV-O03; SV-O04 |
| Laptop $2,000 per employee added (7 in January 2027, then one per FTE increase), 36 months; server $12,000 bought 1 Jan 2027, 60 months, disposal 1 Jul 2029 for $5,000 | `capex.laptops`, `capex.it` | SV-A01, SV-A03, SV-A04 = 0 |
| Credit line $200,000 at 10%, commitment fee 0.5% on the undrawn amount, sweep to $50,000 with a $25,000 buffer, prior-month balance; dividends 30% of profit after tax, declared 31 March if positive and retained earnings stay ≥ 0, paid 30 April | `financing.credit_line`, `financing.dividends` | SV-F04, SV-B09 = 50,000, SV-F06 |

**M04-10.1 [MUST]:** T-M04-02 instantiates the template, applies "Time and materials" with projects on, sets the inputs above **through the form and the answer mapper** (not raw JSON), and must reproduce G3's worked values exactly: **January 2027** billable hours 128 / 192 / 64, hourly revenue $21,760.00, invoices incl. sales tax $23,936.00, bad-debt expense $239.36, salaries $37,500.00 (cost of sales $30,500.00), burden $4,500.00, bonus accrual $3,750.00, insurance $509.59, software $990.00, travel $435.20; **April 2027** utilisation 49.5454…%, billable hours 158.545455 / 396.363636 / 79.272727, hourly revenue $36,465.46, retainer revenue $20,000.00, total revenue $56,465.46, bad debts $1,061.12, collections $26,524.08, contract liabilities $40,000.00, trade receivables $120,122.73 with allowance $1,338.56; then every compared output of M01's protocol. Under EG-S01 a pool with one line must give exactly these values.

### 10.2 Vectors for what G3 does not exercise **[MUST]** unless tagged

| Vector | Setup | Expected |
|---|---|---|
| V-1 Pool (EG-S01; T-M04-07) | Developers January 2028: 6 FTE × 160 × 75% = 720 hours of capacity; `c1.hours` demand 500, `c2.hours` demand 400, both $60 | Factor 720 ÷ 900 = 0.8; delivered 400 and 320; unmet 100 and 80; utilisation 720 ÷ 960 = 75%; revenue $24,000 and $19,200. With only one line, the pool reproduces G3 (M04-10.1) |
| V-2 Hours-only line (EG-S03; T-M04-08) | G3 April 2027 plus `c1.hours` at rate 0 with 120 developer hours | No invoice, receivable or bad-debt line from `c1.hours`; developer delivered hours include the 120 within capacity; `c1` effective rate $20,000 ÷ 120 = $166.67 |
| V-3 Client contribution identity (EG-S10; T-M04-09) | One developer, loaded cost ৳88,000, 173.33 available hours → ৳507.69 an hour; client A 80 hours at ৳1,500 (৳1,20,000); client B retainer ৳50,000 with 30 hours | Allocated ৳40,615.38 and ৳15,230.77; bench 63.33 hours = ৳32,153.85; contributions ৳79,384.62 and ৳34,769.23; `Σ − bench = ৳82,000.00 = ৳1,70,000 − ৳88,000`; utilisation 63.46% |
| V-4 Backlog on G3 (EG-S04; T-M04-10) **[SHOULD]** | G3 as §10.1 | End April 2027: $460,000 (retainer $480,000 − $20,000). End June 2027: $492,000 ($420,000 + project $72,000). The April 2029 renewal is shown as "expected renewal", never in backlog |

### 10.3 What G3 leaves to the vectors

G3 has one hourly line, no hours on retainer or project work, no slow payer, no foreign-currency revenue (only a EUR cost) and no BD pack. V-1 to V-4 cover the services mechanics; the BD mechanics (festival bonus, BD pack, monthly VAT) are already proven by G2 and G1-BD in M01. A BDT services variant is not proposed (D13).

### 10.4 Template tests

| Test | What it proves | Tag |
|---|---|---|
| T-M04-01 | Instantiating the template (all parts off, `role_1` and `c_other` planned-on) passes every identity and shows "needs: …"; no `E_NULL_REQUIRED` | **[MUST]** |
| T-M04-02 | G3 via the template (§10.1) | **[MUST]** |
| T-M04-03 | Lint: every numeric `template_default` has an SB ID with status VERIFIED or POLICY that is not US-only or secondary, or is definitional, an M01 default or a pack value | **[MUST]** |
| T-M04-04 | Metamorphic: Retainers and projects → Time and materials → back reproduces identical inputs and outputs; switching on a client slot whose values are all zero changes no output | **[MUST]** |
| T-M04-05 | Answer-mapper vectors (§8.2) | **[MUST]** |
| T-M04-06 | Snapshot to itemised: across the work batch, start-month total cost is unchanged (team + remainder = SV-B12); across the costs batch no month contains `opex.snapshot` and an itemised cost; `ChangeCard` totals equal the engine's | **[MUST]** |
| T-M04-07 | V-1 | **[MUST]** |
| T-M04-08 | V-2 | **[MUST]** |
| T-M04-09 | V-3, and the identity on G3 every month | **[MUST]** |
| T-M04-10 | V-4 | **[SHOULD]** |

### 10.5 Consistency findings for M01 (reported here; M01 not edited)

| # | Finding | Where in M01 | Effect on G3 values | Handed to |
|---|---|---|---|---|
| G-1 | Capacity is read **per billable-hours instance** from the linked people component. Two client lines on the same team would each see the whole team, double counting capacity | §4.1.3 | None (G3 has one hourly line) | EG-S01 |
| G-2 | The same word names the input and the output: the knob `utilisation(t)` is the planned share that caps capacity, while the output `utilisation` is delivered ÷ available (G3 designers 2028: input 75%, output 65.625%) | §4.1.3; §12.4 G3; AC-30 | None (labels) | Rename the knob "planned billable share" (label only) |
| G-3 | Whether `recognition_profile` and the billing schedule belong to each contract **row** or to the instance is not stated; G3 uses two instances | §4.1.5 | None | EG-S02 |
| G-4 | Contract outputs are per instance; nothing marks a renewal the engine creates (`V × p × (1 + e)`) as expected rather than signed, so a backlog of signed work cannot be computed | §4.1.5 outputs | None | EG-S04 |
| G-5 | **G3's April 2029 renewal and the commission.** The renewal is "a new contract" at $252,000 a year; if it produces `bookings` and the commission is wired to bookings, G3 also charges 5% × $504,000 = **$25,200** in April 2029. G3 states only the $24,000 of April 2027 | §4.1.5 renewal row; §4.4 commission; §12.4 G3 | **Possible:** commission expense, tax, dividends and cash from April 2029 depend on an unstated rule | EG-S04 (recommend: expected renewals produce no bookings and no commission; G3 to state it) |
| G-6 | Two rules for a billable contractor's capacity: §4.4.1 "adds `FTE × hours_per_FTE`" (no planned share), §4.1.3 "contractors included" in `BillableFTE × hours_per_FTE × utilisation(t)` (with it) | §4.1.3, §4.4.1 | None (G3's contractor is not billable) | EG-S01 (recommend: contractors join the pool at the role's planned share) |
| G-7 | A trading firm's opening receivables must unwind on a stated profile; M01-4.10 says "by the line's own terms", but an opening balance is not a line | §6.7, M01-4.10 | None (G3 is pre-revenue) | Clarify: the template supplies the profile (SV-B13 weights) |
| G-8 | Note only: G3 has no hours on its retainer or project, so an effective bill rate on all revenue ($56,465.46 ÷ 634.18 h = $89.04 in April 2027) overstates the hourly rate. The template labels effective rate "hourly lines only" when a contract client has no hours line | §12.4 G3 | None | M05 label (O-M04-03) |

---

## 11. Founder decisions for this module

Answer each with **"Yes"** or **"Change to: …"**. Cost: **S** up to 2 days, **M** 3–7 days, **L** more than 7 (founder with Claude). Global FD numbers are assigned on acceptance.

### 11.1 Summary

| ID | Question | Recommendation | Cost | Tag |
|---|---|---|---|---|
| FD-S01 | One services template with presets, or several? | One template; "Retainers and projects" and "Time and materials"; projects as a switch | S | **[MUST]** |
| FD-S02 | How are roles and clients arranged, and how many slots ship? | Role is the dimension (8 items); each client is its own set of lines (6 named, "All other clients", 2 pipeline deals); service-line view SHOULD | S (+ EG-S01, EG-S02) | **[MUST]** |
| FD-S03 | Which number leads Home? | Lowest cash in 12 months; runway beside it when burning; a utilisation `Gauge` first for hiring | S | **[MUST]** |
| FD-S04 | First run: snapshot first, and how to avoid double counting? | Five answers to the first number; the billable team itemises against a labelled remainder; other costs switch on together | S | **[MUST]** |
| FD-S05 | Is there a default utilisation, and when does it warn? | No default; the founder's planned share is the target; SPI as a badged proposal; one policy (10 points / 3 months; 90%; unmet hours 2 months) | S | **[MUST]** |
| FD-S06 | Do hours spent on retainer and project clients count? | Yes, through rate-0 hours lines | S (+ EG-S03) | **[MUST]** |
| FD-S07 | Where does unsigned work go, and do retainers renew by default? | Pipeline scenario; renewal only at a probability the founder enters | S | **[MUST]** |
| FD-S08 | When is a client "too big"? | 10% info line (IFRS 8.34); a warning only when losing it breaks the cash policy | S | **[MUST]** |
| FD-S09 | Platform fees and FX: defaults? | None; fees as a cost % now, channels later; today's Bangladesh Bank rate held flat | S (M for EG-S05) | **[MUST]** / **[SHOULD]** |
| FD-S10 | VAT and tax for services: defaults? | No VAT default per client; export zero-rating badged UNVERIFIED; ITES and TDS notices | S | **[MUST]** |
| FD-S11 | May secondary benchmarks be proposed? | Only for planning-policy inputs, badged; never defaults or thresholds | S | **[MUST]** |
| FD-S12 | How is profit per client measured? | Team cost shared by hours, with bench cost shown apart; per service line later | S (MUST) / M (SHOULD) | **[MUST]** / **[SHOULD]** |

### 11.2 Detail

**FD-S01 One template, two presets** · S · [MUST]
- *Question:* Should agencies and software houses use one template?
- *What you'll see:* One "Services / agency" card. After "How do clients pay you?", a Retainers and projects / Time and materials switch and a Projects switch on Build.
- *Options:* (a) one template, two presets, projects as a switch; (b) three presets (agency, project, staffing); (c) two templates.
- *Recommendation:* **(a).** The pricing form decides which client lines are on; "project-led" and "staffing" differ only in rows and labels (the M02 Hybrid lesson). One golden model.
- *Source:* D11; FD-33; §2.1.

**FD-S02 Roles and clients** · S, plus EG-S01 and EG-S02 · [MUST]
- *Question:* With one list per line (FD-30), which list is role and how are clients kept apart?
- *What you'll see:* A grid with clients down the side and roles across the top: "Acme: 160 developer hours a month at ৳2,500". Each client has its own currency, payment days and VAT status. Six client slots, "All other clients" and two pipeline deals are ready; "Add another client like this one" for more.
- *Options:* (a) role dimension, client = own lines; (b) client dimension, role = own lines; (c) no clients.
- *Recommendation:* **(a).** It keeps people, capacity and rates on one list and puts money facts on the client, which is where slow payers, USD and concentration live. It needs a shared pool (EG-S01); (c) drops three of six jobs.
- *Source:* FD-30, FD-33; M01-2.9a, M01-9.12; §2.2.

**FD-S03 The hero** · S · [MUST]
- *Question:* Which number leads Home?
- *What you'll see:* "Lowest cash in the next 12 months: ৳4.1 lakh in March, below your ৳5 lakh minimum." When the firm burns cash, "Runway 14 months" beside it. For hiring plans, a utilisation dial first: "72% of available hours on client work, plan 70%".
- *Options:* (a) as described; (b) utilisation as the hero; (c) monthly profit.
- *Recommendation:* **(a).** Services firms fail on cash timing (salaries monthly, clients paying in 45–90 days); one hero shared with M03 keeps the MUST surface small. Utilisation leads the KPI row where hiring is the job.
- *Source:* `[H-26 · NA-E]`, FD-04, FD-11; M02-9.1; M03 FD-R03.

**FD-S04 Snapshot first, no double counting** · S · [MUST]
- *Question:* How soon is the first number, and how are snapshot and itemised costs kept apart?
- *What you'll see:* After cash, last month's invoices, monthly cost and days to pay: profit, what clients owe you, break-even invoicing and cash in 12 months. When you list clients and your billable team, one card shows "your total ৳15 lakh: team ৳11 lakh, ৳4 lakh not yet itemised". When you finish the costs, "your total ৳15 lakh → itemised ৳15.6 lakh".
- *Options:* (a) as described (M02's remainder for the team, M03's batch for the rest); (b) M03's batch only, keeping the team off until all costs are in; (c) no number until everything is itemised.
- *Recommendation:* **(a).** Hourly revenue needs the team on (capacity), so the team cannot wait for the costs batch; a fixed, labelled remainder avoids double counting at that moment, and everything else still switches together.
- *Source:* M02 FD-42; M03 FD-R04; M02 review #1, #17.

**FD-S05 Utilisation** · S · [MUST]
- *Question:* Should Finioo pre-fill a utilisation, and when should it warn?
- *What you'll see:* "Of 40 hours a week, how many go to client work?" with a proposal card: "SPI Research 2025 average 66.4%; 'aim for 70–75%+' (secondary: a vendor's summary of a paid report; not Bangladesh)". Warnings: "Designers at 52% for 3 months, plan 70%"; "Developers turned away 80 hours in May and June".
- *Options:* (a) no default; founder's planned share as the target; SPI as a badged proposal; one policy; (b) default 75% from SPI; (c) no proposal at all.
- *Recommendation:* **(a).** Planned share is a policy choice, so a badged proposal helps; a secondary figure is not a default (M04-5.2). The 10-point band and 3 months are labelled policy.
- *Source:* SB-03, SB-P1, SB-P3; M01 §6.10.

**FD-S06 Retainer and project hours** · S, plus EG-S03 · [MUST]
- *Question:* Should hours spent on retainer and fixed-fee clients count towards utilisation and pricing?
- *What you'll see:* "Acme retainer: ৳3 lakh a month, 120 hours → ৳2,500 an hour." Utilisation includes those hours.
- *Options:* (a) a rate-0 hours line per such client; (b) hours not modelled for those clients; (c) a new hours-only type in M01.
- *Recommendation:* **(a).** Without it a retainer agency shows low utilisation and cannot see over-servicing; (c) is heavier than a clarification.
- *Source:* `[B-04 · CONF]`; M01 §4.1.3.

**FD-S07 Unsigned work and renewals** · S · [MUST]
- *Question:* Do expected deals and retainer renewals sit in the main plan?
- *What you'll see:* Main holds signed work; "Pipeline" adds the deals you expect, and Home compares FTE needed in both. A retainer ends at its term unless you enter a renewal chance ("80%, +5%").
- *Options:* (a) as described, win probability SHOULD (EG-S07); (b) deals in Main at a probability; (c) renewals at 100% by default.
- *Recommendation:* **(a).** Same rule as M02's rounds and M03's loans (I-38); a 100% renewal default would be an unsourced number.
- *Source:* `[I-38 · CONF]`, `[B-30 · CONF]`; M04-3.8.

**FD-S08 Client concentration** · S · [MUST]
- *Question:* At what share is one client "too big"?
- *What you'll see:* "Acme is 33% of your revenue (companies reporting under IFRS 8 disclose any client at 10% or more)." A warning only if "losing Acme with one month's notice would take cash below your minimum in August".
- *Options:* (a) 10% info plus an impact test; (b) a fixed warning share (for example 25%) as policy; (c) info only.
- *Recommendation:* **(a).** The only sourced number is IFRS 8.34's disclosure line; an impact test needs no invented threshold.
- *Source:* SB-05; SB-P5.

**FD-S09 Receipt fees and FX** · S (M for EG-S05) · [MUST] / [SHOULD]
- *Question:* Should platform fees and exchange rates be pre-filled?
- *What you'll see:* An empty fee field per foreign client with "research this" ("Upwork: variable 0–15% since May 2025, third-party summary; check your contract"). Today's rate "৳X per $1, Bangladesh Bank, date", held flat and labelled "not a forecast".
- *Options:* (a) no fee defaults; fee as a cost % (MUST), withheld-fee channels later (EG-S05); today's rate held flat; FX detector and USD view SHOULD; (b) pre-fill platform fees; (c) an FX drift.
- *Recommendation:* **(a).** Fees vary by contract and were not read from primary pages; M01 marks drift UNVERIFIED.
- *Source:* SB-11, SB-20, SB-21; M01-7.36–7.40; FD-15.

**FD-S10 VAT and tax** · S · [MUST]
- *Question:* Should the template assume a VAT status for services, or the ITES exemption?
- *What you'll see:* A required VAT choice per client group, none pre-selected, with "Export: zero-rated (practitioner guides; not yet checked against NBR)". A notice: "ITES exemption not modelled; tax may be overstated".
- *Options:* (a) no defaults, badges and notices; (b) pre-select 15% for domestic and zero-rated for export.
- *Recommendation:* **(a).** Software VAT changed in FY2025-26 per a secondary source; the export conditions and section are unread; ITES is LATER in M01.
- *Source:* SB-22; M01 §4.8.3 (E-16), §4.8.4; P3B-S01, P3B-S02.

**FD-S11 Secondary benchmarks** · S · [MUST]
- *Question:* May a vendor's summary of a paid report be shown or proposed?
- *What you'll see:* SPI figures beside utilisation and margin with a "secondary" badge; one-tap only for planned share and target margin.
- *Options:* (a) as described; (b) M03's rule (secondary never shown as typical); (c) treat as verified.
- *Recommendation:* **(a).** No primary services benchmark is free to read; planned share needs some anchor, and a badge keeps it honest. Founder facts never take one.
- *Source:* M03-5.3; SB-03, SB-04.

**FD-S12 Profit per client and service line** · S / M · [MUST] / [SHOULD]
- *Question:* How should profit by client be measured?
- *What you'll see:* "Acme: revenue ৳6 lakh, team time ৳2.9 lakh, contribution ৳3.1 lakh. Bench (unbooked team time): ৳1.2 lakh." Service lines later.
- *Options:* (a) team cost shared by hours worked, bench shown apart; (b) shared by revenue; (c) no client profit.
- *Recommendation:* **(a).** Hours are the cost driver of a services firm; sharing by revenue hides over-servicing. The identity (T-M04-09) makes it auditable.
- *Source:* `[H-33 · CONF]`; §6; EG-S10.

---

## 12. Engine gaps, open items, UNVERIFIED items and Phase-3b sources

### 12.1 Engine gaps for M01

None is invented here; each asks M01 to add or confirm. No G3 value changes under any of them except as finding G-5 says.

| # | Gap | Why the template needs it | Proposed M01 change | Tag |
|---|---|---|---|---|
| EG-S01 | **No capacity shared across billable-hours instances** (G-1, G-6) | Several clients draw on one team (FD-S02) | A **pool** per role item, declared by the people component: `available = Σ billable FTE × hours_per_FTE` (contractors flagged billable included), `capacity = available × planned_share(t)`; both knobs move to the pool. Demand-form lines get `Delivered_i = D_i × min(1, capacity ÷ Σ D)` (pro rata, the G1-V3 rule) with unmet hours per line; at most one capacity-form line per pool item takes `capacity − Σ delivered` of the demand-form lines. Outputs per line and per pool; utilisation = Σ delivered ÷ available. A pool with one line reproduces §4.1.3 exactly. Choosing the pool is wiring (template preset); the AI only sets values `[B-04 · CONF]`, `[B-44 · NA-E]`, pro rata NA-E | **[MUST]** |
| EG-S02 | Recognition profile and billing schedule **per contract row** not stated (G-3) | One contracts line per client holds retainer and project rows | State that each row carries its own profile and schedule. Fallback: the template ships separate retainer and project lines per client (four lines per slot) | **[MUST]** (clarification) |
| EG-S03 | A **rate-0** billable-hours line | Hours on retainer and project clients (FD-S06) | State: delivered hours count in pool and utilisation; no invoice, receivable, bad-debt or tax line is posted for zero amounts | **[MUST]** (clarification) |
| EG-S04 | **Per-row contract outputs and expected renewals** (G-4, G-5) | Backlog of signed work; commission | Output revenue, billings and bookings per row; mark engine-created renewals `expected_renewal`; state whether they produce bookings (recommend: no bookings, no commission) and restate G3's 2029 values accordingly | **[MUST]** (clarification) |
| EG-S05 | **Receipt channels on service streams** | Wire, platform and marketplace fees withheld from receipts; settlement days | On `revenue.billable_hours` and `revenue.contract`, a fixed list `bank_transfer`, `intl_wire`, `payment_platform`, `marketplace`, `other`, as §4.1.12: share, fee %, fee mode (withheld: expensed in the billing month and deducted from the receivable, EG-17's timing), fixed fee per transfer, settlement lag. Fallback: `c<n>.fees` as a cost % (MUST) | **[SHOULD]** |
| EG-S06 | **Write-off share** on billable hours | Realisation on hourly work | `Revenue = Delivered × rate × (1 − w)`; hours still count. Fallback: the founder enters the realised rate | **[SHOULD]** |
| EG-S07 | **Win probability** on contract rows and demand series | Weighted pipeline | Expected-value form `V × p`, as the renewal probability `[B-30 · CONF]`; labelled; P3B-12 applies. Fallback: the Pipeline scenario at full value | **[SHOULD]** |
| EG-S08 | **Priority order** in the pool | Retainer work served before hourly work | Ordered allocation before pro rata | **[LATER]** |
| EG-S09 | `hire_to_demand` on **pooled** demand | "We win X hours, we hire" across clients | The capacity-driven group reads Σ demand of the pool's lines. Fallback: SD-UTIL-HIGH proposes dated hires | **[SHOULD]** |
| EG-S10 | **People and contractor cost per dimension item** as outputs (not only by function) | Cost per available hour by role; client contribution (T-M04-09) | State that wages, burden, bonus and festival-bonus accruals and contractor cost are output per item (M01-2.9a (2) gives per-item inputs) | **[MUST]** (clarification) |

**Five MUST** (EG-S01 new mechanics; EG-S02, S03, S04, S10 clarifications), **four SHOULD**, **one LATER**. Checked and **not** a gap: the snapshot remainder (a mapper-set value), derived opening receivables (an opening balance; G-7 asks only for wording), hours-only labels, the agreed-terms and notice settings (detector settings), the rate card (`custom.input`), FX on revenue lines (M01-7.36).

### 12.2 Open items

| # | Item | Owner | By |
|---|---|---|---|
| O-M04-01 | The **answer mapper** for services (weekly hours → monthly, billable share, amount ÷ rate, split by capacity, retainer hours, opening receivables, currency); tested by T-M04-05 | M06 | Before T3 |
| O-M04-02 | **Per-client settings** written to all of a client's lines in one bulk operation, and shown once on the client `Sheet` | M06, M11 | T2 |
| O-M04-03 | M05 definitions: effective bill rate (with the "hourly lines only" label, G-8), realisation, cost per available and billable hour, client contribution and bench, backlog and its months of cover, FTE needed | M05 | Before T4 |
| O-M04-04 | Purpose field storage, shared with O-M02-03 and O-M03-04 | M11 | T1 |
| O-M04-05 | Benchmark storage with `status = SECONDARY` and a "planning-policy proposal only" flag (M04-5.3) | M06 | T3 |
| O-M04-06 | Which Bangladesh Bank rate the AI cites (which published series, buying or mid) and how often it refreshes | M06 | T3 |
| O-M04-07 | Catalogue entries for available hours, effective bill rate, realisation, cost per hour, client contribution, bench cost, backlog | Catalogue v1 (M01 O-21) | Before M05 |
| O-M04-08 | **Founder validation:** 3–5 owners of Bangladeshi agencies and software houses read the question plan and the utilisation and contribution definitions | Founder | Before T3 |
| O-M04-09 | Notice wording for ITES, TDS/VDS and unrevalued foreign receivables (M04-3.9) | M11 | Pack wording |
| O-M04-10 | Whether DSO should include unbilled work ("lock-up" in UK professional services; no source read) | M05 | Before M05 freezes F-09 |

### 12.3 UNVERIFIED items used by this module, and how each is contained

| Item | Where | Containment |
|---|---|---|
| VAT status of services, export zero-rating | SV-Z02, §3.7 | No default (FD-S10); badges; P3B-S01 |
| ITES exemption; TDS/VDS on receipts | §1.1, M04-3.9 | LATER in M01; notices |
| Platform and marketplace fees | SV-G03 | No default; badged proposals only (FD-S09) |
| SPI utilisation and margins (secondary) | SV-T04, SV-T10 | Badge; proposals for planning-policy inputs only; never thresholds (FD-S11) |
| US Damodaran margins and receivable days | §5.2 | Region label; context only |
| Revenue per head definition | §6 | `[H-32]` UNVERIFIED label |
| Realisation against a rate card | §6 | "against your rate card" label |
| Client contribution by hours | §6 | "team cost shared by hours worked" label; identity test |
| Backlog definition (IFRS 15.120 concept) | §6 | Paragraph text unread (P3B-S08) |
| Days-to-weights on a 30-day month | SV-B13, SV-W06 | M01 label (F-02) |
| Derived opening receivables | SV-H01 | "assumption: steady invoicing" label |
| Hours per FTE | SV-T03 | Founder fact; Labour Act applicability unread (P3B-S09) |
| Employee or contractor status | SV-K01 | Founder's call (P3B-14) |
| % complete and milestone paragraphs | SV-P04 | M01 label (P3B-05) |

### 12.4 Phase-3b sources still needed

Module-scoped numbering (`P3B-S`); M01's P3B-05, P3B-12 and P3B-14 also apply. Web reads for this module: SB-01 to SB-05 and the searches behind SB-20, SB-22 and SB-23 (accessed 2026-10-23).

| # | What is missing | Used in | Read first (authority) | Unblocks |
|---|---|---|---|---|
| P3B-S01 | **BD VAT on services:** rates for domestic IT, software and creative services after FO 2025 and FA 2026; the export zero-rating section and conditions; reverse charge on imported tools; startup relief status | SV-Z02, §3.7, SB-22, SB-29 | VAT & SD Act 2012 as amended (bdlaws), NBR SROs and VAT instructions; PwC as secondary | VAT proposals without a badge |
| P3B-S02 | **ITES income-tax exemption** after FA 2026: activities, conditions, sunset; turnover tax on exempt receipts | M04-3.9, SV-Z05 (extends M01 O-03, E-16) | ITA 2023 Sixth Schedule, FA 2026 | The ITES toggle |
| P3B-S03 | **Tax deducted at source** on service receipts and export proceeds | M04-3.9, SB-26 | ITA 2023, FA 2026 | A TDS cash-timing option |
| P3B-S04 | **Platform and marketplace fees** (Upwork, Fiverr, Payoneer, Wise) and Bangladeshi banks' inward remittance charges | SV-G03, SB-20, SB-21, EG-S05 | Providers' own help and pricing pages; bank schedules of charges | Fee proposals with a primary source |
| P3B-S05 | **Export proceeds rules:** repatriation period, retention quota, ITES cash incentive | SB-26 | Bangladesh Bank FE circulars and *Guidelines for Foreign Exchange Transactions* | Other-income and FX-account options |
| P3B-S06 | **SPI report itself:** utilisation denominator, sample regions, margin definitions | SB-03, SB-04 | SPI Research 2026 PS Maturity Benchmark (paid) | Dropping the "secondary" badge |
| P3B-S07 | **Bangladesh pay by role and local firm financials** (margins, receivable days) | SV-T01, SB-24, SB-25 | BASIS or other industry surveys; DSE-listed IT companies' annual reports | Local context bands |
| P3B-S08 | **IFRS 15.120–121** (remaining performance obligations; the B16 relief) | §6 backlog | IFRS 15 on ifrs.org or AASB 15 | Calling backlog the IFRS 15 measure |
| P3B-S09 | **Working hours** under the Labour Act 2006 (ss.100, 102) and whether they cover office staff | SV-T03 help text | Labour Act 2006 (bdlaws) | Showing a legal reference beside hours |
| P3B-S10 | **Realisation and utilisation definitions** from an industry body | §6 | SPI glossary; Clio *Legal Trends* full report | Removing the definitional labels |
| P3B-S11 | **Lender or investor practice on client concentration** | SD-CONCENTRATION, SB-28 | Bank credit manuals; bank interviews (as M03's V-4) | A concentration band |

---

## 13. Traceability

### 13.1 Catalogue IDs → where they are used

| Catalogue IDs | Verdict | Section |
|---|---|---|
| A-04, A-11, A-18, A-20, A-32, A-37 | CONF / NA-E / NA-U | §3.1, §3.3, §4 |
| B-04, B-15, B-16, B-17, B-30, B-44 | CONF / CORR / NA-E | §3.4, §4.2–§4.3, §6, EG-S01, EG-S07 |
| C-01, C-02, C-05, C-07, C-08, C-11, C-12, C-13, C-18 to C-21, C-23, C-26, C-28 to C-31, C-33, C-34 | CONF / CORR / NA-E / NA-U | §3.4, §4.4–§4.7, §6 |
| D-01, D-03, D-07, D-09, D-21 to D-26, D-31 to D-33, D-37, D-39, D-40; NEW D-41 | CONF / NA-U | §4.9, §4.10 |
| E-02, E-11, E-12, E-16, E-19, E-24, E-28 to E-30 | CONF / CORR | §3.7, §4.11, M04-3.9 |
| F-01, F-02, F-05, F-06, F-09, F-14 | CONF / CORR / NA-E / NA-U | §4.2, §4.12, §6 |
| G-06, G-18, G-23, G-24 | CONF / NA-E | §3.4, §4.8, §7.5 |
| H-01, H-26, H-32, H-33, H-34 | CONF / NA-E / NO AUTHORITY | §6 |
| I-38 | CONF | M04-3.8, FD-S07 |
| J-08, J-22, J-34 | CORR / CONF | §6 |
| FD-03, FD-04, FD-05, FD-11, FD-14, FD-15, FD-18, FD-27, FD-28, FD-30, FD-31, FD-33, FD-36 | Decided (D12) | Cited where used |

### 13.2 Competitor lessons → template elements

| Lesson | Source | Where |
|---|---|---|
| Billable hours as `Hours × Rate`, the stream type founders expect | `[liveplan R2, H5]`; `[ai-plan-generators U3]` | `c<n>.hours` |
| `HourlyRate × Hours × Staff × Utilisation` | `[brixx IB-FP, line 725]` | Capacity pool (EG-S01) |
| Hire from demand ("1 engineer per …"), capacity drivers | `[causal]`; M01 C-31 | EG-S09, SD-UTIL-HIGH |
| Capacity caps are missing, users fake them | `[liveplan §342, §600]` | Demand cap and unmet hours |
| Break-even in billable hours | `[ai-plan-generators H3]` | Break-even revenue (§6) |
| Ask the purpose first; plain section questions ("Who does the work?") | `[ai-plan-generators O1, O6]` | Q01, Q07 |
| "Not sure" with a rationale; never invent numbers | `[ai-plan-generators D1, D8, D9]` | §8.4 |

### 13.3 Old engine (PoC)

The PoC had no billable-hours, contract or client inputs. Its general defects apply through M01: capacity ignored (PoC M-3) → demand cap and pool; unsourced constants (PoC H-7) → M04-3.2 and T-M04-03; payment fees on total revenue (PoC M-4) → per-client receipt fees.

### 13.4 M01 component types → template instances

| M01 type | Instances |
|---|---|
| `revenue.billable_hours` | `c1.hours` … `c6.hours`, `c_other.hours`, `deal_1.hours`, `deal_2.hours` |
| `revenue.contract` | `c1.contracts` … `deal_2.contracts` |
| `revenue.direct` | `rev.snapshot` |
| `cost.percent` | `c<n>.fees` |
| `people.team` | `people.delivery`, `people.overhead`, `people.contractors` |
| `opex.*` | snapshot, tools per head, software, rent, utilities, travel, insurance, marketing, admin, recruitment, spares |
| `asset.ppe`, `asset.existing`, `asset.deposit` | laptops, office, IT, existing, office deposit **[SHOULD]** |
| `financing.*` | existing loans, credit line, planned loan **[SHOULD]**, owner, dividends, equity issue |
| `custom.input` | `kpi.rate_card` |
| Tax packs | BD estimate, generic flat or banded, generic sales tax |

---

## 14. Revision log

| Revision | Date | Change |
|---|---|---|
| 1 | 2026-10-23 | First draft, written against M01 revision 6, M02 revision 2 and M03 revision 1 (structure; none edited), `reviews/M02-TRIAGE.md` (lessons applied), DECISIONS D2r–D14, `sources-B-C-H.md`, `sources-D-E-F-J.md`. New sources read: Damodaran margins and working-capital data (January 2026); Deltek and Certinia summaries of SPI Research's 2026 PS Maturity Benchmark; AASB 8 para 34 (via the search index). Searched without a primary read: Upwork fees, BD export zero-rating, Clio Legal Trends. Nothing committed |
