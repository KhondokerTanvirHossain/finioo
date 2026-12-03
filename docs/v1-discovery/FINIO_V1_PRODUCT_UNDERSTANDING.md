# Finioo V1: Product Understanding

| | |
|---|---|
| **Document** | The product-understanding baseline for planning Finioo V1, the first public release |
| **Date** | 2026-10-20 (**revision 3**: rewritten after the founder decisions of 2026-10-20, then edited the same day after a consistency check and a founder-persona critique; see §14 for the change log, §14.1 for the critique edits and rejections, and §13 for the revision-2 review log) |
| **Company** | Celloscope Limited, Dhaka (brand line: HealthBuddy → Niramoy → BetterHealth; the product is **Finioo**) |
| **Written as** | Chief Product Officer, with an AI-assisted accounting and finance review. **No chartered accountant (CA) has reviewed this document**, and none is guaranteed. §6 says what Finioo may claim without one and when a CA becomes necessary. Tax, VAT and legal statements carry a verification status; UNVERIFIED items are never product defaults or marketing copy |
| **Audience** | The founder, who is also the only engineer, and Claude (the AI coding agent) building Finioo with him |
| **Built from** | Thirteen research reports in `docs/v1-discovery/research/` (§12.1), including the four revision-3 reports: `rev3-founder-personas-parity`, `rev3-ai-copilot`, `rev3-accuracy-without-ca` and `rev3-lean-scope-solo-ai`. Plus web checks on 2026-10-20. Each claim names its source; where reports disagree, §12.2 says which version this document uses and why |
| **Status** | Four founder decisions are **DECIDED** (name, first customers, AI behaviour, team). The CA reviewer and entity/VAT/budget/billing are **OPEN** with recommendations sized for a solo founder, as are the founder's time allocation (4a) and IP/entity ownership (6d) (§11). The build plan (§9) is a plan of record to be re-baselined at weeks 6 and 12 |

> **How to read this.** §0 is the one-page version. §1–§5 cover *what* and *for whom*. §6–§8 cover *how it must work*. §9–§10 cover *what we build first, how long it takes* and Finioo's own business case. §11 lists decisions, risks and open research. §14 lists what changed from revision 2. Facts from the research carry the source file name in brackets, e.g. `[02-accuracy-audit]` or `[rev3-ai-copilot §7]`. Items marked **UNVERIFIED** must not appear in marketing or as product defaults until checked. Estimates of effort and cost are judgements, not measurements.

---

## 0. TL;DR (one page)

**What Finioo is.** Finioo is an AI co-pilot for founders, sitting on an accountant-grade business-model engine. A founder describes the business in plain words, typed or spoken. Finioo's AI **interviews** them for what it needs. When they don't know a number, it **researches and proposes** one with a source, a range and a date. It **builds and changes** the model however they ask, from one edit to a hundred in a single sentence. Then it **recommends** what to do next ("start raising by February", "phase the second tower to year 3"), with the effect already computed. A deterministic double-entry engine computes every number; the AI never does the arithmetic. Every change is undoable and attributed. The same powers are available in the in-app chat, through push-to-talk voice (hold Option/Alt), over a REST API, and through MCP from the founder's own Claude.

**Who it is for first: founders, two personas.**
- **Persona A, the small-SaaS founder** (Bangladesh and global, English-speaking). Jobs: runway and the raise, pricing, unit economics, hiring plan, investor updates, cap table and SAFEs.
- **Persona B, the hospital founder or promoter** (Bangladesh and South Asia), putting ৳50–500 crore into a hospital, clinic or diagnostic centre. Jobs: feasibility, total project cost, construction and phasing, the bank loan and DSCR, sponsor equity calls, investor returns, ramp-up.
- **Later:** CA firms and consultants (advisor workspace), SME loan applicants, mid-market CFO FP&A, lenders. The data model stays ready for them; V1 does not serve them.

**The aha in the first 10 minutes** `[rev3-founder-personas-parity §2.7, §3.7]`:
- *A:* "I know my cash-zero date, when I must start raising and how much, and what the round and my SAFEs do to my ownership. Every number reconciles."
- *B:* "I see my total project cost, how much equity my sponsors must put in each quarter, and that the bank's DSCR fails in years 1–4. One click shows the fix that makes it pass."

**Why it can win.** The combination is the moat; no single item is. Absence claims mean "not found as of 2026-10-20".
- **Numbers that reconcile:** double entry with no plugs, circularity solved, 19 identities checked on every change, and cash flow computed two independent ways. In the 2026 Wall Street Prep test, every AI spreadsheet tool failed on circularity and debt.
- **An AI that does the work and gives advice:** a value-of-information interview, sourced research for unknown inputs, about 25 deterministic checks with pre-simulated fixes and an Apply button, and revert of everything one AI conversation did. The reviewed competitors don't document these in this form `[rev3-ai-copilot §14]`.
- **Hospital project finance for founders:** capacity × utilisation × yield, construction and phased commissioning, IDC, grace-period debt, DSCR under a stated definition, sponsor equity calls and Bangladeshi minimum tax. Generic plan tools sell narrative hospital sample plans.
- **Founder fundraising done right:** post-money SAFE conversion, the option-pool shuffle and runway planning linked to the operating model.
- **Open by design:** the founder's own Claude gets the same powers over MCP, plus Excel and JSON export.

**What V1 must contain (details in §4.6 and §9):**
- **Engine:** a pure-TypeScript driver graph and DSL, a double-entry ledger, three statements, scenarios, goal seek, sensitivity and explain.
- **Templates:** SaaS Startup; Healthcare Project (hospital, with clinic and diagnostic-centre presets); a Generic business fallback. A generic tax pack, and a Bangladesh tax *estimate* pack that shows its verification status.
- **Founder finance:** cap table with SAFEs and a pro-forma round, runway planner, use of funds, a light valuation helper, investor and feasibility packs, Excel export, share links with an open log, summary actuals with plan vs actual, and AI-drafted investor and construction updates.
- **AI co-pilot:** interview, research and propose, bulk edits, recommendations led by a **"VC review / credit-officer review"** (the questions the investor or bank will ask, answered from cited cells; the weakest assumptions; fixes with Apply) and a **meeting mode** for live what-ifs, explain; push-to-talk voice (beta); MCP with 25 tools; REST.

**Team and timeline (§9).** The founder plus Claude build it, on one Next.js + TypeScript app on Vercel and Supabase in Singapore. **Engine first, tests first, MCP as the first user interface**, SaaS before hospital.

| Milestone | Date |
|---|---|
| Alpha-0: the founder builds a SaaS model from his own Claude Code | Fri 27 Nov 2026 |
| Alpha-1: claude.ai connector; 3–5 outside founders | Fri 11 Dec 2026 |
| Alpha-2: hospital feasibility over MCP | Fri 22 Jan 2027 |
| Closed beta, wave 1 / wave 2 | Mon 22 Mar / Mon 26 Apr 2027 |
| **Public V1: internal target (P50)** | **Mon 2 Aug 2027** |
| Public V1 with the cut order applied | Mon 27 Sep 2027 |
| Public V1, full scope, P80 (restated from the co-pilot estimate) | ≈ Mon 6 Dec 2027 |

The reports' effort estimates don't fully agree (§9.5), so the plan re-baselines at weeks 6 and 12 and cuts features in a fixed order, never accuracy. If week-12 velocity is well behind, **Plan S** applies: a public, paid SaaS-founder V1 around M4b (late April to May 2027) while hospital promoters are served founder-assisted on the same engine, with self-serve hospital in V1.1 (§9.5). Paid founder-assisted pilots start before beta, so the go/no-go checks count payments or signed commitments, not "would you pay" answers (§9.6, §10.2).

**What changed from revision 2.**
- **Founders replace CA firms as the beachhead.** The advisor workspace, bank presets, trial-balance import and SME template move to V1.x or later.
- **No approval gating.** Propose-by-default, the R0–R4 risk classes and the pending inbox are removed. Undo, snapshots and attribution are the safety net; scope limits apply only to turns that read untrusted text (web, imports, proactive runs), never to the founder's own instructions.
- **The CA is no longer a gate.** Accuracy is proven by independent oracles and published reference cases, and public claims are limited to what the tests prove.
- **One engineer plus Claude** replaces an 8–9 engineer squad. The plan is ~28 solo build-weeks inside a 40-week calendar (P50 Mon 2 Aug 2027), not ~179 engineer-weeks. The other estimates are higher (co-pilot ~19.5 weeks for the AI layer alone; parity rows 110–150 weeks), hence the cut order, the restated P80 and Plan S (§9.5).
- **Corrections:** the borrowing-cost policy becomes a toggle (IFRS for SMEs expenses interest during construction); the VAT turnover-tax thresholds are updated; rounding matches Excel.

**Decisions (§11).** Decided by the founder on 2026-10-20: the name, the first customers, the AI behaviour, the team, and the accuracy reviewers (BBA finance/accounting graduates first: they build the Excel answer keys independently, review templates and test the AI's values). Still open, with recommendations: the founder's confirmed time allocation to Finioo (confirm in writing in week 1; every date assumes ~100%), a CA reviewer later (start the fixed-scope search now; not a gate), legal entity and VAT (decide by week ~30, before subscription billing), a narrow invoicing route for paid founder-assisted pilots (by week 8), IP and entity ownership (before the first paid invoice), the budget envelope (approve a small non-payroll cap now), and the subscription billing rail (design it in now; pick by week 30).

---

## 1. Where the product is today

### 1.1 Honest verdict

**PM verdict.** The PoC (`healthbuddy-calculator`) is a well-presented prototype of **one company's pitch model**: Niramoy's Bangladesh digital-health B2C business. It is not a product anyone can buy `[01-pm-product-audit, 03-ceo-cfo-fit]`.
- It is a client-only Next.js app: about 28.8K lines of code, 13 tabs, no backend, no login and no saving. A browser refresh loses every edit; only the currency preference persists.
- It has **122 input fields**, not the 61 or "90+" the docs claim. 16% are explicitly healthtech, 41% assume a digital subscription or marketplace startup, and 43% are generic finance inputs locked into rigid structures (for example, three team "phases" triggered by fixed ৳ revenue thresholds). The structure lives in code, so a hospital, factory or consultancy cannot be modelled at all `[01]`.
- It serves one persona: the Niramoy founder pitching investors.

**Accountant verdict.** Accuracy rates **2.5/10**: "illustrative PoC, not decision-grade". None of the three statements could be shown to an investor, a bank or an auditor `[02-accuracy-audit]`.

**Fit today** `[03]`:

| Persona | Credible | Looks present |
|---|---|---|
| Startup CEO raising Seed/Series A | ~15% | ~40% |
| CFO of a 50–300 person company | ~3% | — |
| Promoter of a 250-bed hospital project | ~0–2% | — |

**Engineering signals** `[01]`:
- 10 of 99 tests fail, and `tsc` fails.
- ESLint reports 109 problems (63 errors). CI has no test or lint gate.
- About 12% of the code is dead.
- Metric logic such as LTV, CAC and runway is re-derived in 8+ places with different formulas.
- The browser tab still says "Create Next App".

**What the PoC did prove** `[03]`:
- An opinionated, local, visual model works in a meeting. The live-impact editing pattern is the best UX idea in the repo.
- Bangladesh benchmark content (salaries, CAC, case studies) is valued.
- Founders want the model, deck and cap table in one place.

It did **not** prove accuracy, generality, retention or willingness to pay.

### 1.2 Accuracy defects that matter (verified by running the engine)

These defects show the kinds of error the V1 engine must catch. They are not a fix list.

| # | Defect | Effect | Class of fix in V1 |
|---|---|---|---|
| 1 | **The balance sheet is a plug.** Retained earnings = assets − liabilities − a hard-coded ৳10 Cr, so the "balanced ✓" badge is a tautology `[02 C-1]` | Hides a ~৳7–10 Cr equity error every year | Statements derived from a double-entry ledger, with the retained-earnings roll-forward checked |
| 2 | **The cash flow statement is fabricated.** It shows a phantom ৳10 Cr raise and percentage-based D&A and capex `[02 C-2]` | Year 1 shows **+৳7.2 Cr** net cash while the business burns ৳2.7 Cr | Indirect cash flow derived from balance-sheet movements; BS cash must equal CF ending cash |
| 3 | **EBITDA comes out below net profit** because a fake 25% COGS is added on top of real COGS `[02 C-3]` | Impossible P&L | Proper P&L hierarchy; one COGS definition |
| 4 | **Telemedicine is double counted.** Revenue is booked net, and the doctor share is *also* expensed `[02 C-4]` | 60-month profit −৳30.5 Cr vs −৳10.7 Cr when corrected | A principal-vs-agent setting per revenue stream (IFRS 15) |
| 5 | **Doctor supply grows regardless of demand**, and every doctor is charged acquisition cost `[02 C-5]` | 27,244 doctors for 21,291 patients; doctor CAC is 36% of all cost | Capacity driven by demand; CAC computed as an output |
| 6 | **No financing, tax, VAT, debt, capex, depreciation, working capital or calendar** `[02 C-6, C-7]` | Unusable for any bank case or Bangladeshi SME | Sub-ledgers and rule packs (§8) |
| 7 | **USD mode corrupts the model.** Costs inflate 6–29× and saved edits can be discarded `[01 #1, 02 C-8]` | Results change with the display currency | One functional currency stored; presentation currency applied only at render |
| 8 | **`\|\|` fallbacks make zero impossible**: premium share 0% becomes 100% `[02 H-7]` | An AI that sets 0 silently gets a different business | No silent defaults; explicit null vs 0; validation errors returned to every caller, including MCP |
| 9 | **CAC has three definitions** (৳422, ৳5,930 and the ৳450 input vs a true ৳3,517); LTV ignores gross margin; Rule of 40 uses monthly growth; NRR is invented `[02 H-1–H-9]` | Headline metrics are wrong | One metric registry: one definition per KPI, unit-tested |
| 10 | **The cap table's ESOP dilutes the new investor** (they pay for 30% and receive 27%); the exit waterfall has no liquidation preference and pays out unissued ESOP `[02 H-12]` | Founders are misled at exit | Share-based cap table with a pre-money pool (V1); preference waterfall (V1.x) |
| 11 | Money is stored as float with no rounding policy; maintenance cost is always 0; some sensitivity inputs do nothing `[02 H-4, M-9, M-14]` | Silent errors | Integer-poisha posting, a property-test suite, every driver live-tested |

**Headline consequence.** Under the engine, none of the 5 presets has a single profitable month in 5 years, yet the static pitch deck says "Break-even Year 5". The product currently cannot tell you which is true `[01 §4.4]`. **That is the central problem V1 must solve.**

**What these defects teach.** Defect #1 shows that a "balanced" badge proves nothing on its own. Most real modeling errors (wrong account, wrong period, wrong sign, wrong driver) still balance. V1 therefore relies on independently built golden models checked against third-party oracles and published statements, metric definition tests and mutation tests (§6.4), not on the balance check alone.

### 1.3 Keep / Rewrite / Drop

Sources: `[01 §10, 03 App. A, ai-architecture §1]`

| Verdict | Item | Why |
|---|---|---|
| **KEEP** | Frontend stack (React 19, Tailwind, Recharts, Vitest) | Current, and the stack of the solo build (§7.9) |
| **KEEP** | **Live-impact "assumption card" pattern**: slider, input, benchmark band, source note, validation, KPI delta | The best UX asset, and the natural preview surface for AI changes |
| **KEEP** | Metric catalogue and explanations; advanced/YC metric list | Seeds the metric registry; every formula must be re-specified |
| **KEEP** | Worst/base/best stress concept | Becomes scenario presets |
| **KEEP** | BD benchmark research (`BANGLADESH_REALISTIC_DEFAULTS.md`, `DATA_SOURCES_REFERENCE.csv`, case studies) | Seeds the benchmark library, but only after re-sourcing and dating (§1.4) |
| **KEEP** | Chart components, UI-kit primitives, cap-table UI layouts, lakh/crore formatting idea | Port and restyle |
| **KEEP** | The healthtech model, **as a regression fixture** (after correction) | BetterHealth's own plan is rebuilt on the SaaS template. There is no separate marketplace template in V1 |
| **REWRITE** | Engine → data-defined driver graph with calendar, fiscal year, units and dimensions | The current engine is a hard-wired healthtech loop with critical defects |
| **REWRITE** | Accounting core → double-entry ledger, tax/VAT, capex, debt, equity, working capital | The current statements are a facade |
| **REWRITE** | Units and currency, scenarios and versions, validation (serialisable rules, not closures), cap-table maths, sensitivity, exports, app shell and information architecture | All structurally unsuitable |
| **BUILD NEW** | Auth, multi-tenancy, Postgres persistence, **command layer + versions**, MCP/REST/chat/voice, the AI co-pilot (interview, research, recommendations), templates, sharing, summary actuals, metering, CI gates | Does not exist |
| **DROP** | Niramoy pricing pages, static pitch-deck content, FAQ/Methodology pages, synthetic cohorts, fake statement ratios, ~3.6K lines of dead input surfaces, `\|\|` defaults, global FX constants, `999` sentinels, in-app marketing badges | Company-specific content, fake data or bug sources |

**Estimated reusable code: roughly 10–20% of lines** `[01]`. The research and product thinking are worth more than the code.

**If the PoC stays publicly reachable before V1:** hide the USD toggle, label the three statements "illustrative", and fix C-4, C-5, H-4, H-5 and H-7 `[02 §9]`. Otherwise freeze it (decided, §11 #14).

### 1.4 Strategy-docs warning

The older docs in `business-model/` contain **10× crore errors**: $849.3M was converted to "৳103,533 Cr" when it should be ~৳10,362 Cr. They also contain a stale competitor set (Finmark and Causal are gone) and inflated feature claims ("auto-populated deck ✅ UNIQUE" is false) `[01 §8]`. The old TAM was also for a *consumer health app* and does not apply to Finioo `[seg-market-bd §1]`. **Do not reuse any number from those docs without re-verifying it.** Use `seg-market-bd` for sizing.

---

## 2. Product definition

### 2.1 Positioning statement

> **For** founders who must decide and convince with numbers, whether a SaaS founder raising a round or a promoter building a hospital, **Finioo is** an AI co-pilot on an accountant-grade model engine **that** interviews you, researches what you don't know, builds and changes the model however you ask, and tells you what to do next. **Unlike** a spreadsheet template, an AI plan generator or general AI in Excel, **Finioo** computes every number in a double-entry engine that reconciles and traces each input to its source, and its advice comes with the effect already simulated.

**Short line (homepage):** *"Tell it about your business. Get numbers that add up, and advice you can act on."*

**Wording rule for marketing and the UI:** say "checked", "reconciled", "traceable" and "sourced". Never say "guaranteed", "certified", "CA-verified", "IFRS-compliant", "tax-compliant" or "bank-ready". The full public-claims policy is in §6.5.

### 2.2 Category

**AI-native business modeling for founders (SMB price), with vertical templates.** It sits between:
- Guided plan tools and AI plan generators (LivePlan, Upmetrics, Brixx, PrometAI, Venturekit: $0–145/month), which are narrative-first and thin on financial correctness `[rev3-founder-personas-parity §2.5]`.
- AI-native FP&A and AI CFOs (cfo.ai, Pigment, Cube: $375/month to $74K+/year) `[comp-startup-smb, comp-fpa]`.

Finioo brings the second group's engine-plus-agent architecture to founder prices, and adds the project-finance depth hospital promoters need, which neither group has for Bangladesh.

### 2.3 What "business companion" means, concretely

"Companion" is the job across a company's life, not a tone of voice. Five verbs, all on **one living model per business**:

| Verb | What the founder does | What Finioo provides | V1? |
|---|---|---|---|
| **Plan** | "Is this viable? How much do I need?" | AI interview over a template; research and propose for unknown inputs; benchmark library with sources; guardrails | V1 |
| **Advise** | "What should I do?" | About 25 deterministic checks (runway, raise timing, CAC payback, DSCR, break-even occupancy…) with fixes the engine has already simulated, and an Apply button | V1 |
| **Prove** | Convince investors, co-investors or a bank | Investor pack, feasibility pack (draft for CA/banker review), deck numbers, Excel, share links with an open log, locked snapshots, assumption book | V1 |
| **Run** | Track plan vs actual, re-forecast, report | Summary actuals import, plan vs actual, runway or construction re-forecast, AI-drafted investor or construction update | V1 (light); accounting connectors V1.x |
| **Ask and act** | "What if churn is 4%?" "Hire 3 engineers in March." "Change all USD costs to 130 taka." Typed, spoken, or from their own Claude | One command layer: chat, voice, MCP, REST. Applied at once, with a change card and one-click undo | V1 |

Proactive behaviour (weekly digests, alerts when runway or DSCR moves, by email or WhatsApp) is V1.x. Proactive runs only *suggest*; they never change the model (§7.1).

### 2.4 What Finioo is NOT

| Not this | Why it matters |
|---|---|
| **Not a revenue calculator or a single-industry model** | The PoC's core limitation. Industry logic lives in templates (data), never in the engine (code) |
| **Not a spreadsheet, and not an Excel add-in** | Claude for Excel, Copilot Agent Mode and Gemini in Sheets already do "AI on a grid" for about $20/month `[comp-ai-native]`. Finioo is the structured model those AIs connect to. Excel is export |
| **Not a ledger, bookkeeping tool or ERP** | Finioo imports summary actuals; it never becomes the system of record for transactions `[comp-ai-native C8]` |
| **Not an enterprise FP&A suite** | No consolidation, SAP/Oracle connectors or SSO in V1 `[comp-fpa §7.3]` |
| **Not a legal cap-table registry or 409A provider** | Cap table and SAFEs are *modeling* features `[comp-startup-smb §2.20]` |
| **Not a data room, fundraising CRM or deck-page tracker** | Others own this; Finioo links to them `[rev3-founder-personas-parity D-24]` |
| **Not tax-filing or compliance software** | Tax packs *estimate* tax for planning and show their verification status |
| **Not an assurance or attestation provider** | Outputs are prospective financial information prepared by the founder. Finioo checks internal consistency, not the reasonableness of assumptions (§6.5) |
| **Not a store of patient data** | Hospital models use aggregates (beds, bed-days, OPD visits). No PHI, ever `[ai-architecture §10.3]` |
| **Not an AI that does arithmetic** | The AI writes inputs and structure; the engine computes every output |
| **Not an AI that acts on its own** | The AI changes the model only when the founder (or the founder's own AI client) asks, or taps Apply. Suggestions stay suggestions (§7.1) |

---

## 3. Users

### 3.1 Segment map (revision 3)

Sources: `[rev3-founder-personas-parity §1–§6, 03 §8, seg-market-bd §3 and §12, seg-healthcare §2]`

| # | Segment | Job to be done | Size signal | Willingness to pay (hypothesis) | V1 role |
|---|---|---|---|---|---|
| **A** | **Small-SaaS founders** (pre-seed to Series A, and bootstrapped); Bangladesh and global English-speaking | Runway and raise, pricing, unit economics, hiring, cap table and SAFEs, investor updates | Global: large. BD: 6 deals in H1 2026 with 0% domestic money; most BD SaaS founders are bootstrapped or raise abroad in USD `[seg-market-bd §3.2]` | Global $29–59/month or a $149–299 Raise Pack; BD ৳1–2K/month or a ৳15–25K Raise Pack | **Beachhead persona A.** Usage, distribution and dogfood everywhere; revenue mainly once international billing exists (§10) |
| **B** | **Hospital founders and promoters** (hospital, clinic, diagnostic centre; greenfield or expansion); Bangladesh and South Asia | Feasibility, project cost, means of finance, bank loan and DSCR, sponsor equity calls, investor returns, construction updates | ~17K registered private facilities (2021) installed base; greenfield and expansion projects per year **UNVERIFIED** (tens to low hundreds) `[seg-healthcare §2]` | ৳75K–1.5 lakh per project-year, then ৳4–8K/month during construction | **Beachhead persona B.** Highest value per account; payable in BDT |
| S12 | **BetterHealth itself** | Its own SaaS plan and investor reporting | 1 | Dogfood | Dogfood from Alpha-0 (SaaS template) |
| S10 | Investors, angels, co-investors (receivers) | Review founder models | — | Won't pay early | Free viewers through share links; the viral loop |
| S4 | Banks and NBFIs (receivers) | Appraise hospital loans | ~84 institutions (UNVERIFIED) | Enterprise, later | **Receivers only** in V1 (share links, Excel, PDF). Bank-specific presets V1.x when 1–2 banks hand over templates, labelled draft until the CA trigger (§6.5); lender workspace V2 after the Bangladesh Bank outsourcing check |
| S3 | Accelerators and programmes (Startup Bangladesh, BSIC) | Standard financials for a cohort | Dozens | Programme seats | Channel in V1.x (cohort seats) |
| S2 | CA firms, cost accountants, consultants | Build many client models; bank project reports | 259 CA firms, 613 practising CAs `[seg-market-bd §3.2F]` | High per seat (UNVERIFIED) | **LATER.** Advisor workspace, firm templates and per-client MCP scopes come when this segment opens. Individual CAs are welcome as reviewers of their own clients' models (§6.5) |
| S6 | SME project promoters (trading, factory, hotel, school) | Loan-ready project report | Term-loan applications per year UNVERIFIED | Medium | **V1.x.** The Generic business preset covers simple cases; the SME/Trading template is V1.x |
| S7 | Mid-market CFOs (50–300 staff) | Budget, BvA, rolling forecast, covenants, consolidation | ~73% of the BD SAM `[seg-market-bd §12]` | Highest recurring | **V2.** The object model stays ready for them |
| S8, S9, S11 | Micro-SME owners; students; NGOs | Learn or plan simply | — | ~0 | Free tier only; not targeted |

### 3.2 Persona A: the small-SaaS founder

**Who.** Three states of the same person `[rev3-founder-personas-parity §2.1]`:
- **A1, raising:** Rafi, a 14-person B2B SaaS in Dhaka at ৳1.2M MRR raising $1.5M from a Singapore VC; or Maya, a 6-person dev-tools SaaS in Lisbon raising a $750K pre-seed on SAFEs.
- **A2, post-raise operating:** monthly investor update, runway watch, hiring pace. This is the retention loop.
- **A3, bootstrapped:** pricing, profitability, "can we afford a hire?". Lowest willingness to pay.

Because one account moves A1 → A2 → A1, Finioo must not be an episodic "fundraising model". Those tools died: Finmark was sunset, Pulley is shutting down, and Forecastr and ProjectionHub turned into services `[comp-startup-smb §0–1]`.

**Jobs to be done.** Know the cash-zero date and when to raise; build a defensible 3–5 year plan tied to the raise; change assumptions live in an investor meeting; understand SAFE and round dilution before signing; test pricing; plan hires by month; close the month and send the investor update; get a sourced value when they don't know one; get concrete advice they can apply as a scenario `[§2.2 of the personas report, A-J1–A-J9]`.

**Trigger moments.** Runway under ~12 months; a VC asks for "the model"; a term sheet or SAFE arrives; the first investor-update deadline; a pricing change; a key hire; an accelerator application; a tool shutting down.

**Deliverables (all V1-MUST, some light)** `[A-D1–A-D10]`: investor model (three statements, monthly 36 months then annual to year 5, three cases, sourced assumptions); deck numbers pack and "the ask"; runway and raise-by plan; hiring plan; pricing test; unit-economics pack with one definition per KPI; cap table with SAFE conversion, pro-forma round, pool top-up and a 1x non-participating exit waterfall; valuation support (light); formatted Excel and a live read-only link with an open log; monthly investor update.

**Today's tools and pain.** Sheets templates break when edited and aren't localised for Bangladesh. ChatGPT or Claude plus a spreadsheet is fast but unverifiable. AI plan generators are narrative-first with thin financials. Freelance modelers are slow black boxes. Cap-table tools aren't linked to runway. Visible or Notion updates need numbers pasted by hand. The common pain is 3–5 disconnected tools whose numbers drift apart.

**Willingness to pay.** Global $29–59/month while raising, or a $149–299 Raise Pack; BD ৳1–2K/month or a ৳15–25K Raise Pack; free for most `[rev3-founder-personas-parity §2.6]`. They pay when a raise is within 90 days, a term sheet needs understanding, or the monthly update habit forms. They churn when the round closes and nothing brings them back, which is why the investor update and plan vs actual are in V1.

**Activation.** In the first session: a model with zero failed checks, at least one what-if scenario, and a runway or cap-table view saved or shared.

### 3.3 Persona B: the hospital founder or promoter

**Who** `[rev3-founder-personas-parity §3.1]`:
- **B1, doctor-led promoter group:** senior consultants pooling equity, often with a business family, for a 100–250 bed hospital in a divisional city (৳80–400 crore). The lead promoter is often not a finance person. The doctor-shareholder pattern's prevalence is **UNVERIFIED**.
- **B2, business family or conglomerate:** a 250-bed tertiary hospital in Dhaka (৳250–500+ crore); a group CFO uses Finioo, the chairman reads it.
- **B3, specialty or diagnostic founder:** diagnostic chain, eye, dialysis, IVF, mother-and-child (৳5–80 crore).
- **B4, expansion of an existing facility:** needs history (trial-balance import is V1.x).

**A real anchor.** IFC's loan to Labaid Cardiac & General Hospital (100 beds, Uttara): project cost USD 13.4M, about 60:40 debt to equity, 10-year tenor with 3 years' grace, loan **denominated in taka** `[seg-healthcare §6.2; IFC disclosure #42687]`.

**Jobs to be done.** Go or no-go quickly; size total project cost (land, civil, MEP, landed equipment, IT, pre-operative, contingency, IDC, working-capital margin); design the means of finance with an equity-call schedule by quarter; show co-investors equity IRR, payback and MOIC with and without terminal value; produce a feasibility report a credit committee can appraise; fix DSCR when the bank objects and resubmit the same day; get sourced values for occupancy ramp, ARPOB, ratios and capex per bed; track construction against plan; appraise a new service line.

**Deliverables (V1-MUST, some light)** `[B-D1–B-D13]`: cost of project and means of finance; implementation schedule with phased commissioning and ramp curves; 10–15 year projections; loan schedule with IDC and a DSCR table under a stated definition; investor returns; break-even occupancy (EBITDA and cash); sensitivity and a 2-D table; sponsor equity-call schedule; AI-drafted feasibility narrative with citations; assumption book; investor deck numbers; Excel plus a locked "Bank submission vN" snapshot with a share link; monthly construction update from summary actuals.

**What a Bangladeshi credit appraisal asks about, so the template must carry it** (revision 3 edit; items UNVERIFIED as bank norms until V-4 and the hospital CFO/banker interviews in §11.2 #6):
- **Bed categories** (ward, cabin, ICU, NICU, CCU) with separate tariffs and occupancy ramps.
- **Department revenue lines:** OPD, IPD, OT, diagnostics, pharmacy. Pharmacy and diagnostics may carry most of the margin (UNVERIFIED; confirm in V-3).
- **Licence and permit milestones** (DGHS licence, city building approval, environment and fire clearances; list UNVERIFIED) as phase dates that drive delay and IDC.
- **Collateral and security coverage**, and a **debt-to-equity cap** check (research cites 60:40 to 70:30, UNVERIFIED as a bank norm `[seg-healthcare]`).
- An **interest-rate shock** in the default bank case (+300 bps). Context: Bangladesh Bank cut the policy rate to 9.50% on 2 Aug 2026 and held it on 30 Sep 2026 (Dhaka Tribune, UNB); business lending averaged about 12% in Dec 2025 (secondary, UNVERIFIED), and business groups report rates above 14%.
- **The doctor-investor share register** (B-26), promoted to V1 if V-3 confirms doctor-shareholders are common.

**Today's tools and pain.** A consultant or CA firm writes the feasibility study for ৳5–30 lakh over 3–4 months (UNVERIFIED range); the bank's template filled by an accountant; in-house Excel with plugs; foreign hospital templates ($100–150) with no BDT, minimum tax or local benchmarks. The pain: they can't iterate ("what if 150 beds first?" costs a week and a fee), and they have no sourced answer to "where does 70% occupancy come from?".

**Willingness to pay.** A Project licence of ৳75K–1.5 lakh for 12 months, then ৳4–8K/month during construction `[rev3-founder-personas-parity §3.6]`. High value, low volume. A promoter is likely to pay only if a person stands behind the pack and the bank accepts it. Without a CA, a "Draft for review by your CA/banker" pack does not replace the consultant the bank knows. So persona B is sold as **"you own the model; your CA or consultant finishes it in Finioo"**: the promoter's own CA or consultant gets a **free editor seat** on the project (§10.2). CAs are users here, not the beachhead buyer (decision 2 stands), and each sign-off feeds the discrepancy register and the CA trigger (§6.5). What the promoter pays for is changing the plan in the meeting ("150 beds first?") and seeing DSCR in seconds, not in a week.

**Activation.** In the first session: a project with zero failed checks, a DSCR table, and at least one recommendation applied or one pack generated.

### 3.4 Beachhead decision: DECIDED by the founder (2026-10-20)

**Founders, personas A and B, served by one product.** This replaces revision 2's "BD project and loan modelers".

| Why it works | Evidence or reasoning |
|---|---|
| Both personas are **fundraisers** with the same core need: a defensible integrated model, a "how much, from whom, when" plan, a shareable pack and a monthly update loop | `[rev3-founder-personas-parity §0]` |
| They differ only in the revenue engine and depth, which templates handle as data | SaaS: subscription engine. Hospital: capacity × utilisation × yield, plus capex, construction, debt and DSCR `[seg-healthcare §10]` |
| The founder's own world (SaaS) and BetterHealth's network (healthcare) give direct access to both | Founder context |
| Founders are reachable by one engineer without a sales team: MCP directories, SEO, founder communities, BetterHealth's hospital network | §10.4 |
| The AI co-pilot (interview, research, advice) serves non-finance founders far more than it serves CA firms, who already know the numbers | Founder decision 3 |

**What the research says against it, stated plainly.** It does not "strongly say otherwise", but it adds two cautions:
1. **Persona A's revenue depends on international billing**, which is undecided. Bangladeshi SaaS founders have low willingness to pay. If only BDT billing exists at launch, persona B carries revenue and persona A brings usage, distribution and dogfood `[rev3-founder-personas-parity §6]`.
2. **AI-generated plans are nearly free** (Venturekit free then $8/month; ModelUp $4.99/month). Finioo cannot win on "a plan in minutes". It wins on numbers that reconcile, SAFE and cap-table correctness, a sourced research trail, recommendations and the monthly loop.

**Assumptions held unless research shows otherwise:** SaaS founders are both Bangladeshi and global English-speaking, so the product is English-first, shows USD, and follows global investor conventions (post-money SAFE, 1x non-participating preference) even for Bangladeshi founders. Hospital founders are primarily Bangladesh and South Asia; India is the natural second market but needs its own tax pack and layouts (V1.x/LATER).

**Founder-run validation, in parallel with the build (replaces revision 2's P0 gate)** `[rev3-founder-personas-parity §10]`:

| # | Question | How | When |
|---|---|---|---|
| V-1 | Do SaaS founders (5 BD, 5 global) reach the aha in 10 minutes, and **will they pay** $29–59 / ৳1–2K a month, a Raise Pack, or a founder-assisted investor model ($299 / ৳25K)? | Alpha sessions over MCP or web; a priced offer, invoiced manually (§10.2) | Weeks 4–12 |
| V-2 | Do VCs (3) and bankers (2) accept a share link plus formatted Excel, or require live formulas? | Short calls. Moved earlier because the DSL is fixed by week 12 | **Weeks 1–4** |
| V-3 | Do hospital promoters (3–5) recognise the deliverables and the equity-call problem? What would they pay? Is the doctor-shareholder pattern common? Do pharmacy and diagnostics carry most of the margin? | BetterHealth network; a priced "done-with-you feasibility" offer | Weeks 3–12 |
| V-4 | Which DSCR definition, minimum, D/E cap, security-coverage rule and monthly progress-report format do 1–2 Bangladeshi banks use? | Ask; collect a template if offered. Moved earlier because it decides whether persona B is viable | **By week 8** |
| V-5 | International billing route for a Bangladeshi seller | MoR onboarding inquiry (§11) | By week 20 |
| V-6 | Are greenfield and expansion hospital projects tens or hundreds a year? | 2 bankers; DGHS licence data if available | By week 20 |
| V-7 | Local hospital comparables: 3–5 hospital CFO or banker interviews and ~20 local data points (occupancy, ARPOB, capex per bed, staff ratios) with `review_status` | BetterHealth network, bankers from V-4. **Precondition for opening the hospital beta to self-serve promoters** (founder-assisted runs can start earlier) | By week 20 |

### 3.5 One product, two personas: templates, purposes and one information architecture

The engine, object model and command layer are identical for everyone. Users differ along three axes `[rev3-founder-personas-parity §8]`:

| Axis | V1 choices | What it changes |
|---|---|---|
| **Template** | **SaaS Startup** (variants: Raising, Bootstrapped); **Healthcare Project** (presets: Hospital, Clinic/Day-care, Diagnostic centre); **Generic business** (unit sales or services; fallback) | Modules switched on, question bank, benchmarks, detectors, default outputs |
| **Purpose** | **Raise** (monthly 36 months + annual to year 5); **Project** (monthly to the end of ramp, annual to years 10–15); **Operate** (actuals-driven) | Home cockpit numbers, default outputs, which detectors are emphasised |
| **Entity settings** | Functional currency (any), presentation currency, fiscal-year start (BD July–June default for BDT), tax pack (BD estimate or generic), number format (lakh/crore or millions), language of the AI's answers | Tax, calendar, formatting |

**Module library (one engine):** company and calendar; revenue blocks (subscription; capacity × utilisation × yield with ramps by bed category and by department: OPD, IPD, OT, diagnostics, pharmacy; unit sales or services); team (roles by date, ratio staffing, BD bonus toggle); operating costs; assets and construction (phases, capex, S-curve, simplified landed cost, book and BD tax depreciation); funding (share classes, rounds, SAFEs, notes, option pool; term loans with grace and IDC, overdraft, DSRA); tax (BD estimate or generic); working capital; analysis (metrics, scenarios, sensitivity, goal seek, returns, runway, valuation, recommendations).

**One information architecture:**

```
Finioo
├── Models list (cards: purpose badge, 3 KPIs, last shared snapshot, last opened by an investor or bank)
└── Model
    ├── Home       purpose-specific cockpit (5 numbers + chart) + Recommendations (top 3, Apply)
    ├── Build      the interview (resume any time) + assumption cards by module
    │              (value/series, unit, range band, source chip, explain, history); uploaded documents
    ├── Results    P&L · Balance sheet · Cash flow · Metrics (SaaS or hospital) · Checks panel
    ├── Scenarios  list + side-by-side compare · Sensitivity (tornado, 2-D table) · Goal seek
    ├── Funding    Cap table (current → SAFE conversion → pro-forma round → exit waterfall) ·
    │              Debt (schedule, IDC, DSCR) · Sources and uses / Use of funds · Equity calls · Valuation
    ├── Outputs    Investor pack · Feasibility pack (Project) · Deck numbers · Updates · Excel ·
    │              Snapshots and share links (open log, revoke)
    ├── Actuals    monthly upload · plan vs actual · runway or construction re-forecast
    └── History    every change (who, which surface, which AI conversation), undo, restore
On every screen: the Finioo AI dock (chat; hold Option/Alt to talk; "I don't know" → research;
cited cells), the recommendations badge, Share, model switcher.
```

**Rules:** Home answers the persona's first question with no navigation. Build is organised by business concept, not by statement. Every number can be explained and every input shows its source chip. The AI dock can do anything the screens can, and every screen action is an operation the AI or MCP can perform. Outputs are snapshots; sharing never exposes the live model.

The healthcare template's capacity × utilisation × yield engine maps onto hotels, schools, restaurants and manufacturing, so later verticals are mostly relabelling `[seg-healthcare §10]`.

---

## 4. Competitor landscape

### 4.1 The market in 2026 (the PoC's competitor list is obsolete)

Sources: `[comp-startup-smb §0–1, comp-fpa §1–2, comp-ai-native §1]`, fact-checked on 2026-10-20 unless marked

- **The startup modeling tier has shaken out over several years.**
  - Pry was absorbed into Brex (2022). Causal was absorbed into Lucanet (2024). Mosaic went to HiBob (announced Feb 2025), and "Bob Finance" is being rebuilt.
  - Finmark (BILL) was sunset on 2026-04-01. That date comes from a third party; BILL's own notice was not retrieved. finmark.com redirects to bill.com.
  - **Runway Financial rebranded as cfo.ai ("Ari", an AI CFO) on 2026-09-10.**
  - Pulley shuts down on 2026-12-08.
  - Forecastr and ProjectionHub turned into services.
  - The lesson: **episodic "fundraising model" tools die. Tools tied to a recurring job survive.**
- **AI agents plus MCP became normal in FP&A.**
  - At least 12 of 18 FP&A vendors ship or announce MCP.
  - Write-capable MCP is primary-verified for cfo.ai, Pigment and Cube. Aleph is reported, and accounting tools have it too (Digits Write MCP with Locked Periods; Puzzle opt-in with confirmation; Stripe with human-confirmation URLs).
  - Anaplan, Planful, Workday Adaptive and Vena are read-only.
- **General AI is the biggest substitute, and Finioo's model supplier is also a competitor.**
  - Claude for Excel is GA on all paid Claude plans. Anthropic launched "Claude for Financial Services" on 15 Jul 2025, with FactSet, PitchBook, S&P Global and other data connectors. Gemini in Sheets builds models (US English only).
  - Copilot Agent Mode and ChatGPT for Excel exist (GA status unverified).
  - A founder can already ask Claude to "build me a hospital model" for $20/month.
- **AI business-plan generators** (PrometAI, Bizplanr, 15minuteplan.ai, Venturekit, Upmetrics AI) set the expectation of "describe your business, get a full plan in minutes" at a low price: PrometAI $55–145/month, Venturekit free then $8/month, ModelUp $4.99/month (pages fetched or self-reported, 2026-10-20 `[rev3-founder-personas-parity W1, W3, W9]`). Their financials are thin; none was found modelling SAFEs, DSCR or an actuals loop.
- **AI accuracy is the open wound.**
  - Wall Street Prep's 2026 ranking (first published Feb 2026, updated 29 Jun 2026): the best tool scored 5.9/10, below the low-end human analyst at 6.4.
  - Every tool scored 0 on circularity and got debt wrong.
  - Claude and Shortcut produced invented historical figures hidden by correct subtotals; most tools plugged the balance sheet.

### 4.2 Competitor tiers (who Finioo is actually compared with)

| Tier | Products | Price band | Relationship to Finioo |
|---|---|---|---|
| **A. Guided plan tools and AI plan generators (SMB)** | LivePlan, Upmetrics (incl. 37 medical and health sample plans), IdeaBuddy, Brixx, PlanGuru, ProjectionHub; PrometAI, Bizplanr, Venturekit and similar | $14–83/month | **Copy their table stakes and journey**, including plan narrative. Persona A's main comparison set |
| **B. Accountant-channel forecasting** | Fathom, Jirav, Float, Clockwork | ~$18–150 per client; $215–4,800/month | **LATER reference** for the advisor segment (per-client pricing, firm templates, branding). Not a V1 reference |
| **C. AI-native FP&A / AI CFO** | **cfo.ai (Ari)**, Pigment, Cube, Abacum, Datarails, Aleph, Drivetrain | $375/month to $20–115K/year | **Copy their AI architecture** (engine built for agents, receipts, undo), not their scope or price. cfo.ai is persona A's upmarket comparison |
| **D. General AI in spreadsheets** | Claude for Excel, Copilot Agent Mode, ChatGPT for Excel, Gemini in Sheets, Shortcut, Quadratic | ~$20/month; Shortcut $100 | **Substitute and client.** Finioo must be the model they connect to |
| **E. Enterprise suites** | Anaplan, Oracle EPM, Workday Adaptive, OneStream, Board, Planful, Vena, Prophix | $25K–300K+/year plus implementation | **Anti-reference. Do not copy** |
| **F. Healthcare and project-finance incumbents** | Excel hospital templates ($109–150); BD consultants and CA firms (prices UNVERIFIED); one EUR 323K feasibility study for a 400-bed Dhaka hospital; Strata Decision (US hospitals, enterprise) | — | **The real incumbent for persona B is Excel plus a consultant or CA.** Finioo doesn't attack CAs: the founder's own CA is invited to review (§6.5), and CA firms are a later channel |
| **G. Local Bangladesh tools** | Tally, Hisab Nikash, Biznify, Financfy, local ERPs | ৳999/year to ৳4,500/month | **Record-keeping only. None found doing forward modeling.** They are actuals sources, not competitors `[seg-market-bd §4]` |
| **H. Valuation and data-room tools** | Equidam (free Essential; Advanced $149.90 and Expert $380.90 per 2-month access); DocSend (features UNVERIFIED); Visible | — | Founder-side adjacent. A light valuation helper is V1; page-level view analytics V1.x |

### 4.3 Closest reference designs

All three competitor reports converge on this composite `[comp-startup-smb §6.3, comp-fpa §7.1, comp-ai-native §6.3]`:

| Rank | Reference | Borrow | Do not borrow |
|---|---|---|---|
| 1 | **cfo.ai (Ari)**, formerly Runway | The product shape: one live model per company; an engine "built for agents" (named, dimensioned values); Main plus Scenarios; AI edits apply directly with undo; read-write MCP (34 `inspect_*` / `edit_*` tools, validate-before-save, receipts, undo via `edit_history`, 60 calls/min/tool); `skill.md` and `llms.txt` agent onboarding; flat pricing plus AI credits | $375–1,125/month; US-only integrations; Slack-first |
| 2 | **Pigment** (Modeler Agent + MCP write) | The `constraints` prompting pattern (what the agent must not change); incremental, documented changes | Enterprise complexity; the approval step before changes land (decision 3) |
| 3 | **Stripe MCP + Digits Write MCP + Cube** | OAuth plus agent keys; **locked periods** (Finioo's locked snapshots); before/after logs; publishes can be undone | Human-confirmation URLs and review queues (no approval gating, decision 3) |
| 4 | **Fathom / Jirav** | Advisor multi-client plans, **per-client-company pricing** (Fathom Pro ≈ $18 per company), firm template library, white-label, AI commentary "with full number visibility" | LATER: for the CA segment, not V1 |
| 5 | **LivePlan** | The end-to-end journey (idea → plan → forecast → lender/investor document → actuals → dashboard); guided wizard; sample library; funder-readiness review | Rigid forecasting, weak SaaS metrics |
| 6 | **Brixx** | Components on a timeline that toggle on and off (maps 1:1 onto AI commands); honest packaging | No AI |
| 7 | **Causal (historical)** | Named-variable formulas in plain English | — |
| 8 | **Abacum** | "Upload your Excel; the AI explains or rebuilds it"; AI back-solving | Mid-market sales motion |

**Synthesis (revision 3):** Finioo = **LivePlan's journey + Causal's readable engine + cfo.ai's agent-first, apply-and-undo model + Carta-grade SAFE maths + a co-pilot that interviews, researches and advises**, localised for Bangladesh and verticalised for hospital project finance. Fathom/Jirav's advisor packaging is kept for the later CA segment.

### 4.4 Pricing benchmarks (USD per month unless noted; verified 2026-10-20 unless marked)

| Product | Entry | Mid | Top | Unit |
|---|---|---|---|---|
| Upmetrics | from $14 (annual) | — | $37 | account |
| LivePlan | $15 (annual) / $20 | $30 / $40 | Expert add-on +$30 | company |
| Brixx | $20 / $25 (1 plan, 1 year) | $40 / $50 | $60 / $75 (5 plans, 10 years) | account, unlimited users |
| PlanGuru | $83–99 | — | $399 | entity (not re-verified) |
| Jirav (firm) | $50 per client | $150 per client | direct $10–15K/year | client |
| Fathom | Portfolio $67 for 100 companies (portfolio dashboards only, no consolidations) | **Pro $450 for 25 companies (+$17 each) ≈ $18 per company** (LATER advisor-segment reference; not a V1 price input) | Enterprise custom (51+) | company |
| Float | £99 | $215 / $265 | $315 / $389 | entity |
| **cfo.ai** | **$375 (annual) / $500** (Startup; includes MCP, re-fetched 2026-10-20; a $295 figure in secondary profiles is not on the pricing page) | $1,125 / $1,500 | custom | workspace + AI credits |
| Clockwork | $599 / $749 | $799 / $999 | firms $999–4,799 | company |
| Shortcut / Quadratic | free; Pro $100 / $18 per user | Teams $320 + $100/seat; $36 per user | — | credits, seats |
| Claude / Copilot | Pro $17–20 | Copilot ~$30 per user | — | user |
| Equidam | Essential free | Advanced $149.90 | Expert $380.90 (each 2 months of access) | valuation |
| Pigment / Anaplan (Vendr median) | ~$74K / ~$115K per year | — | — | contract |
| BD services | Eicra business plan ৳24,999 (3-year) / ৳49,999 (5-year), **aimed at foreign entrants** | Local CA bank-loan project report ৳10K–1.5 lakh (**UNVERIFIED**) | Hospital feasibility ৳5–30 lakh (**UNVERIFIED**) | job |
| US ProjectionHub services | $750 projections | $2,500 plan + projections | $3,500 loan concierge | job |

### 4.5 "Copy everything competitors have": answered directly

The founder's instinct ("I'm an engineer, not a business person; following competitors is safe") is **right for table stakes and for AI interaction patterns**. Users expect these without saying so, and they are proven. It is **wrong in three ways if applied literally**:
1. **The competitor set depends on the segment.** CA firms compare Finioo with Fathom, Jirav and their own Excel. Founders compare it with LivePlan, Brixx and cfo.ai. CFOs compare it with Cube. Copying all three sets means building Anaplan. That is years of work, and Finioo is built by one engineer with Claude.
2. **Many of the startup-modeling competitors are dead.** Copying Finmark, Causal or Pry positioning ("fundraising model only") copies a failure. Copy the **survivors' table stakes** and the **AI-native newcomers' direction** `[comp-startup-smb §0.2]`.
3. **Finioo's reasons to exist cannot be copied from anyone.** No competitor found has BDT/NBR rule packs, a Bangla number normaliser, sourced research-and-propose with simulated recommendations, or project-finance-grade hospital templates.

**The safe rule:** copy the **tiers that match the founder personas**: A's journey and table stakes, C's agent-first architecture, and cap-table correctness from the tools around tier H. Keep C's **object model** so advisors and FP&A can come later without a rewrite. **Never** copy tier E. A feature justified only by a segment V1 does not target goes to V1.x or LATER.

### 4.6 Consolidated parity checklist (founder-first, revision 3)

This replaces revision 2's advisor-first checklist. It is taken from `rev3-founder-personas-parity §7`, which re-derived every row for personas A and B from the three competitor matrices (`comp-startup-smb` 87 rows, `comp-fpa` 105, `comp-ai-native` 107) plus new web checks on 2026-10-20. Row IDs (A-1, B-21, F-12…) are stable and are used in §9.

**CPO reconciliation with the other revision-3 reports.** Where the four reports disagreed, the rows below carry the resolution (details in §12.2):
- **F-12 (MCP) and F-17 (REST)** keep full powers, including snapshot, share and export, as founder decision 3 requires. The lean plan had deferred MCP sharing and REST to V1.x; this document does not. Share and export are intent-bound (§7.4).
- **D-11 (feasibility pack)** ships in V1 with one generic Bangladeshi layout, watermarked **"Draft for review by your CA/banker"**. It is not called or sold as "bank-ready" until the CA trigger in §6.5.
- **B-14 (DSRA)** and **B-23 (exit waterfall)** stay V1-MUST because recommendations depend on them, but both are on the cut list (§9.5).
- **D-17 (Excel driver-layer live formulas)** stays V1.x unless V-2 (now weeks 1–4, 3 VCs + 2 bankers) says investors or banks need them; then driver-layer formulas for revenue, headcount, opex and debt are promoted to V1 at re-baseline #1, with ledger and statements staying values with check rows. To keep that option cheap, **the DSL is limited from week 1 to functions that have Excel equivalents** (ADR in week 1). V1 exports formatted values with check rows.
- **The cut order** for the whole plan is in §9.5, merged from this checklist and the lean plan.

#### 4.6.1 Legend and method

- **V1-MUST:** needed by persona A or B to reach a deliverable in §3.2 or §3.3, or core to the AI behaviour in §7. **Size** is a rough effort for one engineer working with Claude:
  - **S** = up to 1 week
  - **M** = 1–3 weeks
  - **L** = more than 3 weeks

  Sizes are relative guidance, not a plan.
- **V1.x:** within about 3–6 months after V1.
- **LATER:** when its segment (advisors, CFOs, lenders) is targeted.
- **NEVER:** a non-goal.
- **Who has it** comes from the competitor matrices in `comp-startup-smb` (87 rows), `comp-fpa` (105) and `comp-ai-native` (107), plus the web checks in §12.3. Absence means "not found as of 2026-10-20".
- **Δ vs rev 2:**
  - **=** unchanged
  - **↑** upgraded
  - **↓** downgraded
  - **NEW**
  - **✕** removed from V1

Competitors re-checked for this persona set:
- **Plan tools:** LivePlan, Upmetrics, Brixx, ProjectionHub (now templates plus services), and the AI plan generators PrometAI, Venturekit, 15minuteplan and ModelUp.
- **Startup modeling:** Forecastr (software plus analyst), Foresight/Hemrock (open models plus an MCP compute server), and cfo.ai (formerly Runway).
- **Investor updates:** Visible.
- **Cap tables:** Carta (Launch free) and Pulley (closing).
- **Advisor channel:** Fathom (advisor packaging only, now LATER).

#### 4.6.2 A. Modeling engine and structure

| # | Feature | Who has it | A | B | Class | Size | Reason | Δ |
|---|---|---|---|---|---|---|---|---|
| A-1 | Driver graph with **named variables** (no cell references) | cfo.ai, Pigment, Causal (historical) | ✔ | ✔ | **V1-MUST** | L | The core of an AI-operable model `[comp-startup-smb §6.1]` | = |
| A-2 | User-defined line items and formulas (readable DSL) | PlanGuru, cfo.ai, Causal | ✔ | ✔ | **V1-MUST** | M | Founders' businesses vary; the AI adds custom lines | = |
| A-3 | Monthly engine with Q/FY roll-ups; mixed granularity; horizon to 15 years | All | ✔ | ✔ | **V1-MUST** | M | SaaS: 36 months then annual; hospital: 10–15 years | = |
| A-4 | Calendar dates and configurable fiscal year (Jan–Dec for global, Jul–Jun for BD) | All | ✔ | ✔ | **V1-MUST** | S | | = |
| A-5 | **Phase timeline** (licence and permit milestones → construction → commissioning tranches → ramp → steady state) | Excel project-finance models; Brixx timeline (partial) | | ✔ | **V1-MUST** | M | Drives IDC, ramp and DSCR `[seg-healthcare §9.3]` | ↑ (was implicit) |
| A-6 | Opening balance sheet, entered manually (cash, AR/AP, prior SAFEs, debt) | Plan tools | ✔ | ◐ | **V1-MUST** | S | Operating SaaS and expansions start from a position | ↓ (TB import removed) |
| A-7 | 2–3 historical years from a trial-balance import with account mapping | Plan tools, FP&A | ◐ | ◐ (expansions) | **V1.x** | — | Greenfield hospitals and early SaaS don't need it | ↓ |
| A-8 | Built-in lists (plan tiers, bed categories, roles, departments) | FP&A (as dimensions) | ✔ | ✔ | **V1-MUST** | M | Tiers and bed mix are core | ↓ (from generic dimensions) |
| A-9 | Generic user-defined dimensions | FP&A | | | **V1.x** | — | Not needed by A or B to deliver | ↓ |
| A-10 | **AI interview onboarding** over a template question bank, with prefill from the founder's text and documents | LivePlan (conversational forecast), ModelUp (~11 questions), PrometAI | ✔ | ✔ | **V1-MUST** | M | The 10-minute aha; founder decision 3(a) | NEW (replaces the wizard) |
| A-11 | **SaaS Startup template** (Raise / Operate / Bootstrapped) | Foresight/Hemrock, Forecastr, PoC | ✔ | | **V1-MUST** | M | Persona A | = |
| A-12 | **Healthcare Project template** (hospital; clinic and diagnostic-centre presets) at project-finance depth | Narrative samples only (Upmetrics; LivePlan UNVERIFIED); Excel templates | | ✔ | **V1-MUST** | L | Persona B; no SaaS competitor found `[rev2 §5 #3]` | = |
| A-13 | Generic business preset (unit sales, services) as a fallback | All plan tools | ◐ | | **V1-MUST** | S | Founders who are neither; cheap once modules exist | NEW |
| A-14 | SME/Trading template | Plan tools | | | **V1.x** | — | It existed for the CA beachhead's volume | ↓ |
| A-15 | Firm or advisor template library | Jirav | | | **LATER** | — | No advisors in V1 | ✕ |
| A-16 | Other vertical packs (hotel, school, RMG, pharmacy) | Excel templates | | | **V1.x / LATER** | — | Relabelled engines `[seg-healthcare §10]` | = |
| A-17 | Explain any number (formula, inputs, source, last change) | cfo.ai, Cube, Claude for Excel | ✔ | ✔ | **V1-MUST** | M | Investor and banker questioning | = |
| A-18 | Goal seek (raise needed for N months; occupancy for DSCR 1.3; growth for default alive) | Excel; Abacum | ✔ | ✔ | **V1-MUST** | S | Central to the recommendations | = |
| A-19 | Correct circularity (interest on average balances) | Not found verified; every AI tool scored 0 in WSP 2026 | ◐ | ✔ | **V1-MUST** | M | Accuracy moat | = |
| A-20 | Spreadsheet-style grid editing of drivers by period | PlanGuru, Causal, cfo.ai | | | **V1.x** | — | V1 uses assumption cards with a series editor plus the AI; the CA beachhead wanted a grid | ↓ |
| A-21 | Visual component timeline with toggles (Brixx) | Brixx | ◐ | ◐ | **V1.x** | — | Nice for phases; not blocking | = |
| A-22 | Monte Carlo; ML baseline forecasting | ex-Causal; Cube, Jirav | | | **LATER** | — | | = |

#### 4.6.3 B. Accounting content

| # | Feature | Who has it | A | B | Class | Size | Reason | Δ |
|---|---|---|---|---|---|---|---|---|
| B-1 | Integrated P&L, balance sheet and cash flow from double-entry postings, no plug | All (most AI tools plug) | ✔ | ✔ | **V1-MUST** | L | The PoC's #1 defect `[02 C-1, C-2]` | = |
| B-2 | Revenue: subscription block (MRR bridge, tiers, annual prepay) | Startup tools, PoC | ✔ | | **V1-MUST** | M | Persona A | = |
| B-3 | Revenue: capacity × utilisation × yield block with ramp curves and capacity caps | None found in SaaS | | ✔ | **V1-MUST** | M | Persona B `[seg-healthcare §9.3]` | = |
| B-4 | Revenue: unit sales or services block | All | ◐ | ◐ | **V1-MUST** | S | Pharmacy, add-ons, the Generic preset | = |
| B-5 | Revenue recognition: deferred revenue for annual prepay; gross vs net (doctor fee share, marketplace) | FP&A | ✔ | ✔ | **V1-MUST** | M | Fixes the PoC's double count `[02 C-4]` | = |
| B-6 | Hiring plan by date: salary by location, increments, benefits %; BD festival bonuses as a toggle | All (no BD items) | ✔ | ✔ | **V1-MUST** | M | A-D4 | = |
| B-7 | Staffing by ratio (nurse:bed, shift factor, leave reserve) | None found | | ✔ | **V1-MUST** | S | Hospital staffing `[seg-healthcare §9.3]` | = |
| B-8 | PF and gratuity policy options; WPPF rule (threshold plus circular 5%) | None (BD) | | ◐ | **V1.x** | — | Thresholds UNVERIFIED; no CA yet; material only for profitable later years | ↓ |
| B-9 | Opex: fixed, step, % of revenue, per unit, inflation, per-line currency | All | ✔ | ✔ | **V1-MUST** | S | | = |
| B-10 | Capex and asset register; book straight-line depreciation; tax depreciation (BD WDV) | Plan tools, FP&A | ◐ | ✔ | **V1-MUST** | M | | = |
| B-11 | **Simplified landed cost** (FOB in currency × FX path + duty and tax % + LC/charges %) | None found | | ✔ | **V1-MUST** | S | Imported equipment dominates capex | ↓ (from the full component builder) |
| B-12 | Full landed-cost builder (CD, RD, SD, import VAT creditability, AIT/AT, LC margin timing) | None | | ◐ | **V1.x** | — | Rates UNVERIFIED for HS 9018/9022 `[rev2 §6.1]` | ↓ |
| B-13 | Debt: term loan, grace, equal-principal or annuity repayment, **IDC capitalised by phase**, overdraft or revolver | Plan tools, Excel | ◐ (venture debt, BD overdraft) | ✔ | **V1-MUST** | L | B-D4 | = |
| B-14 | **DSRA** | Excel project finance | | ✔ | **V1-MUST** | S | A recommended fix must be modelled (R-B1) | = |
| B-15 | **DSCR, ICR and D/E with a selectable definition** (local NP + Dep + Int over P + I; CFADS over debt service), plus a **security-coverage ratio** (collateral value ÷ loan) and a **D/E cap** check | Excel | | ✔ | **V1-MUST** | S | Pass or fail depends on the definition | = (replaces bank presets) |
| B-16 | Foreign-currency debt (IAS 21 remeasurement) | FP&A enterprise | | ◐ | **V1.x** | — | Labaid's IFC loan was BDT-denominated `[W10]`; USD loans are the minority case | ↓ |
| B-17 | Distribution lock-up | Excel project finance | | ◐ | **V1.x** | — | Dividends rarely modelled pre-opening | ↓ |
| B-18 | DSCR-sculpted repayment; Islamic finance labels (HPSM, ijara) | Excel | | ◐ | **V1.x** | — | | = |
| B-19 | Working capital: AR days by payer class, AP days, inventory days | FP&A | ✔ | ✔ | **V1-MUST** | S | | = |
| B-20 | **Share ledger cap table:** classes, holders, priced rounds, **pre-money vs post-money option pool**, fully diluted ownership | Carta, Cake, Hemrock; PoC (wrong maths `[02 H-12]`) | ✔ | ✔ (sponsor and doctor-shareholder register) | **V1-MUST** | M | A-D7; hospital equity | = |
| B-21 | **SAFEs (YC post-money: cap, discount, MFN) and convertible notes** (interest, cap, discount, maturity) converting at a priced round | Carta, Cake, Hemrock; YC publishes the forms and a user guide with conversion maths `[W7]` | ✔ | | **V1-MUST** | M | The most common pre-seed and seed instrument; BD founders raising abroad use the same forms (Singapore SAFE exists `[W7]`) | ↑ (was V1.x) |
| B-22 | **Pro-forma round modeling** ("raise $X at $Y pre, Z% pool": price per share, new shares, ownership) | Carta (paid tier, UNVERIFIED for 2026) `[W5]`, Hemrock | ✔ | ◐ | **V1-MUST** | S | A-J4 | NEW (explicit) |
| B-23 | **Exit waterfall, 1x non-participating preference,** single preferred class plus common and options (unissued pool gets 0) | Carta, Hemrock | ✔ | | **V1-MUST** | S | The PoC misled founders here `[02 H-12]` | ↑ (was V1.x) |
| B-24 | Waterfall for multiple series, participating preferences, caps | Carta | ◐ | | **V1.x** | — | Series A and beyond | = |
| B-25 | **Sponsor equity-call schedule** (equity needed by quarter from the construction cash gap, by sponsor class) | Excel project finance | | ✔ | **V1-MUST** | S | B-D8 | NEW |
| B-26 | Returns per shareholder class (doctor-investors vs sponsors); dividends | — | | ◐ | **V1.x** (promoted to V1 if V-3 confirms doctor-shareholders are common) | — | Prevalence UNVERIFIED; doctor-led groups are persona B1 | NEW |
| B-27 | Tax: **generic pack** (CIT %, sales tax or VAT %, loss carry-forward, any currency) | All global tools (implicit) | ✔ | | **V1-MUST** | S | Global SaaS founders | = |
| B-28 | Tax: **BD pack** (CIT by entity type, 1% minimum tax with credit carry-forward, 6-year loss pool, VAT per line exempt or 15%, BD tax depreciation, ITES toggle), **labelled "not CA-reviewed"** until signed | None localised | ◐ (BD SaaS) | ✔ | **V1-MUST** | M | Minimum tax binds in most hospital years `[seg-healthcare §9.7]` | = (the CA gate becomes a label) |
| B-29 | AIT/TDS/VDS cash timing; advance-tax instalments | None | | ◐ | **V1.x** | — | Cash-timing refinement | ↓ |
| B-30 | Deferred tax | — | | | **LATER** | — | Optional for planning | ↓ |
| B-31 | Multi-currency: any functional currency; a presentation currency (USD for BD founders); per-line currency | Brixx, Fathom | ✔ | ✔ | **V1-MUST** | M | BD founders raise in USD `[seg-market-bd §3.2]` | = |
| B-32 | Leases (IFRS 16) | FP&A | | ◐ | **V1.x** | — | Land lease modelled as rent in V1 | = |
| B-33 | Two-entity lite (foreign HoldCo plus BD OpCo) | FP&A | ◐ | | **V1.x** | — | BD founders who flip; prevalence UNVERIFIED `[W8]` | = |
| B-34 | Consolidation with eliminations | FP&A | | | **LATER** | — | CFO segment | = |
| B-35 | Bookkeeping or a ledger as the system of record | Digits, Tally | | | **NEVER** | — | | = |

#### 4.6.4 C. Metrics, scenarios, analysis and advice

| # | Feature | Who has it | A | B | Class | Size | Reason | Δ |
|---|---|---|---|---|---|---|---|---|
| C-1 | Metric registry (one definition per KPI, unit-tested) | FP&A | ✔ | ✔ | **V1-MUST** | M | Fixes the "three CACs" problem `[02 H-1]` | = |
| C-2 | SaaS pack: MRR bridge, NRR/GRR, CAC (paid and blended), GM-adjusted LTV, payback, burn multiple, quick ratio, Rule of 40 (YoY) | Startup tools, Fuel, PoC | ✔ | | **V1-MUST** | M | A-D6 | = |
| C-3 | Hospital KPIs: occupancy, ARPOB, ALOS, OBD, revenue per bed, staff per bed, OT utilisation, payer mix, AR days | None found | | ✔ | **V1-MUST** | S | | = |
| C-4 | Project appraisal: project and equity IRR (XIRR), NPV, payback and discounted payback, **MOIC**, **with and without terminal value**, DSCR minimum and average, break-even occupancy (EBITDA and cash) | PlanGuru valuation; Excel | | ✔ | **V1-MUST** | M | B-D5, B-D6 | = (plus MOIC and with/without TV) |
| C-5 | LLCR | Excel project finance | | ◐ | **V1.x** | — | | ↓ |
| C-6 | Burn, runway, cash-zero date | All | ✔ | ✔ (construction cash) | **V1-MUST** | S | | = |
| C-7 | **Fundraising runway planner:** raise-by date, raise size for N months, default alive or dead, milestones reached at cash-out | Partly in cfo.ai and Forecastr (advisory); not found as a feature | ✔ | | **V1-MUST** | S | A-D3; R-A1, R-A2 | NEW |
| C-8 | **Use of funds** (SaaS) and **sources and uses** (hospital) | LivePlan; Excel | ✔ | ✔ | **V1-MUST** | S | "The ask" and B-D1 | ↑ (explicit) |
| C-9 | **Valuation helper (light):** VC method, revenue-multiple comparables with sourced ranges, DCF from the engine, implied dilution | Equidam ($149.90–380.90 per 2 months), PrometAI Investor-Grade (DCF) `[W1]` | ✔ | ◐ (project NPV) | **V1-MUST** | S | Every raising founder asks "what valuation?" | ↑ (was V1.x) |
| C-10 | Scorecard or Berkus methods; a full valuation report | Equidam | ◐ | | **V1.x** | — | | NEW |
| C-11 | **Pricing-test recipe** (price and plan-mix scenario with elasticity assumptions) | None found as a feature | ✔ | | **V1-MUST** | S | A-D5; it uses the scenario machinery | NEW |
| C-12 | Named scenarios (unlimited), side-by-side compare | All | ✔ | ✔ | **V1-MUST** | M | | = |
| C-13 | Sensitivity tornado; 2-D data table (occupancy × ARPOB → minimum DSCR) | Rare | ◐ | ✔ | **V1-MUST** | M | B-D7 | = |
| C-14 | **Benchmark library** with provenance (SaaS global ranges; BD salaries; hospital BD and India comparables) | LivePlan (US industries); none local | ✔ | ✔ | **V1-MUST** | M (content heavy) | The first source for "research and propose" | = (scope shifts to founders) |
| C-15 | **AI live research** with citations for unknown inputs; provenance stored on the driver | None found as a modeling feature | ✔ | ✔ | **V1-MUST** | M | Founder decision 3(b); Claude web-search tool `[W15]` | NEW |
| C-16 | **Recommendations engine** (deterministic triggers, engine-computed fixes, one-click "apply as scenario"), led by **VC review / credit-officer review** and **meeting mode** (§7.2), plus a minimal monthly "runway or DSCR moved" email that only suggests | cfo.ai, Clockwork (alerts, analyst); none at founder price | ✔ | ✔ | **V1-MUST** | M | Founder decision 3(c); §7.6 | NEW |
| C-17 | Cohort engine | Maxio, Mosaic | ◐ | | **V1.x** | — | | = |
| C-18 | 13-week cash forecast | Float, Clockwork | ◐ | | **V1.x** | — | Founders with under 6 months of runway | = |
| C-19 | Rolling re-forecast from actuals (roll forward the plan) | FP&A | ◐ | ◐ | **V1.x** | — | V1 shows plan vs actual and re-forecasts runway only | = |

#### 4.6.5 D. Data in and out

| # | Feature | Who has it | A | B | Class | Size | Reason | Δ |
|---|---|---|---|---|---|---|---|---|
| D-1 | **Summary actuals import** (CSV/Excel monthly: revenue, cost categories, cash, customers and MRR; hospital: capex spent, drawdowns, equity received, occupancy), with an AI mapping step and a **Stripe CSV-export preset**, so the monthly loop doesn't depend on a hand-built CSV | All plan tools (QBO/Xero) | ✔ | ✔ | **V1-MUST** | M | Feeds the monthly loop (A-D10, B-D13) | NEW (replaces TB import) |
| D-2 | **Plan vs actual** (summary level, single entity) | All plan and FP&A tools | ✔ | ✔ | **V1-MUST** | M | The retention loop | ↑ (was V1.x) |
| D-3 | Trial-balance import with account mapping | FP&A | | ◐ | **V1.x** | — | Expansions; later the CFO segment | ↓ |
| D-4 | QuickBooks and Xero connectors | LivePlan, Fathom, Brixx (Xero) | ✔ (global) | | **V1.x (first)** | — | Global SaaS founders' actuals live there | ↑ priority |
| D-5 | Stripe live connection (read-only restricted key: MRR, customers, churn) | cfo.ai, Forecastr (Growth) | ✔ | | **V1.x (first, with D-4)**; the Stripe CSV export is covered in V1 by D-1 | — | ~1 solo-week; pulled into V1 only if the cut order leaves room | NEW |
| D-6 | Tally import | None | | ◐ | **LATER** | — | | ↓ |
| D-7 | **Document upload pre-fills the interview** (pitch deck PDF, equipment quotation PDF, an existing plan, **an uploaded xlsx or Sheets export read for values**, bank-statement PDF for opening cash) as proposed values with page or cell references, through the "imports become values" pipeline (§7.5). Rebuilding the uploaded model's structure is D-8 | Pigment, Shortcut (document ingestion) | ✔ | ✔ | **V1-MUST** | M | Speeds the aha; Claude reads PDFs natively | ↑ (was V1.x) |
| D-8 | AI rebuilds an uploaded Excel model | Abacum, cfo.ai | ✔ | ✔ | **V1.x (top)** | — | High value, high error risk | = |
| D-9 | Carta, Pulley or Cake cap-table CSV import | — | ◐ | | **V1.x** | — | Pulley data access ends 2027-01-31, so the migration window mostly passes before V1 `[comp-startup-smb §2.20]` | ↓ |
| D-10 | **PDF investor pack** (A and B variants) | All | ✔ | ✔ | **V1-MUST** | M | A-D1, B-D11 | = |
| D-11 | **PDF feasibility (bank) pack:** one generic BD layout (the 16-section structure in `seg-healthcare §6.3`) with the DSCR definition stated | None found | | ✔ | **V1-MUST** | M | B-D5; watermarked "Draft for review by your CA/banker" until the CA trigger (§6.5) | ↓ (generic layout instead of 2 bank presets) |
| D-12 | Bank-format presets mapped to specific banks | None | | ◐ | **V1.x** | — | Add when 1–2 banks hand over templates, labelled draft until the CA trigger (§6.5); no P0 bank gate any more | ↓ |
| D-13 | **Narrative chapters** (feasibility; later the investment memo), AI-drafted with citations and an "AI-drafted, edited by" stamp | LivePlan, PrometAI, Upmetrics | ◐ | ✔ | **V1-MUST** | M | B-D9; AI plan generators set the expectation `[W1, W3]` | = |
| D-14 | General business-plan document or SaaS investment memo (executive summary, market, traction) | LivePlan, Upmetrics, PrometAI, Venturekit | ◐ | | **V1.x** | — | Seed VCs want deck numbers, not a business plan; the same document engine is reused later | = |
| D-15 | **Deck numbers pack** (charts and tables as PNG/SVG/CSV; "the ask" block) | PoC (static), LivePlan (pitch) | ✔ | ✔ | **V1-MUST** | S | A-D2, B-D11 | NEW (explicit) |
| D-16 | **Excel export: formatted values,** assumptions with sources, statements, metrics, check rows | All | ✔ | ✔ | **V1-MUST** | M | VCs and banks re-cut models `[03 §4.4]` | = (formulas split out) |
| D-17 | Excel live formulas for the driver layer | cfo.ai | ◐ | ◐ | **V1.x** (validate with 3 VCs and 2 bankers in weeks 1–4; promoted to V1 for revenue, headcount, opex and debt if they need it) | — | The hardest export; a live share link with a sandbox may satisfy investors (E-10) | ↓ |
| D-18 | PPTX or Google Slides bound to the model | LivePlan, PrometAI (PPTX), cfo.ai | ◐ | ◐ | **V1.x** | — | V1 gives exportable charts | = |
| D-19 | DOCX feasibility report | Consultants | | ◐ | **V1.x** | — | PDF in V1 | = |
| D-20 | **Investor update:** an AI draft from plan vs actual, KPIs, cash and runway; editable; share by link or copy to email | Visible (free to $249/month), Forecastr (CFO tier) `[W4, W6]` | ✔ | ✔ (construction update to bank and sponsors) | **V1-MUST** (light) | M | A-D10, B-D13; retention | ↑ (was V1.x) |
| D-21 | Update distribution (recipient lists, sending from your domain, open tracking per recipient) | Visible | ◐ | | **V1.x** | — | | NEW |
| D-22 | JSON export and public REST API | Hemrock, FP&A | ✔ | ✔ | **V1-MUST** | S | Generated from the operation schema | = |
| D-23 | Fund-application template (Startup Bangladesh, BSIC) | — | ◐ | | **LATER** | — | | ↓ |
| D-24 | Data room, fundraising CRM, deck-page analytics | Visible, DocSend | | | **NEVER** | — | Others own this; Finioo links to them | NEW (explicit non-goal) |

#### 4.6.6 E. Collaboration, history and operations

| # | Feature | Who has it | A | B | Class | Size | Reason | Δ |
|---|---|---|---|---|---|---|---|---|
| E-1 | Accounts; multiple models | All | ✔ | ✔ | **V1-MUST** | S | | = |
| E-2 | Login: email and Google | All | ✔ | ✔ | **V1-MUST** | S | | = |
| E-3 | Phone OTP (+880) | — | | ◐ | **V1.x** | — | | ↓ |
| E-4 | Roles: owner, editor, viewer | All | ✔ | ✔ | **V1-MUST** | S | Co-founders and the promoter's accountant | ↓ (from 6 roles) |
| E-5 | Commenter and external-reviewer roles; comments on assumptions | Most | ◐ | ◐ | **V1.x** | — | Bank Q&A happens by email and meetings today | ↓ |
| E-6 | Unlimited free viewers | Brixx, Cube | ✔ | ✔ | **V1-MUST** | S | Investors and banks view free | = |
| E-7 | **Version history; named snapshots; shared snapshots immutable** | FP&A; Digits Locked Periods | ✔ | ✔ | **V1-MUST** | M | "Bank submission v3" never changes | = |
| E-8 | **Operation log with attribution** (human, in-app AI, voice, MCP client, API) | cfo.ai, Cube, Campfire | ✔ | ✔ | **V1-MUST** | M | Silent safety net; required for undo and history | = |
| E-9 | **Undo any change or batch**, including "undo everything the AI did in this conversation" | cfo.ai, Pigment | ✔ | ✔ | **V1-MUST** | S | Silent safety net | = |
| E-10 | Investor or banker **sandbox** (flex inputs in a private copy without touching the founder's snapshot) | None found; `03 J6` | ◐ | ◐ | **V1.x** | — | Strong investor experience; not needed to deliver | NEW |
| E-11 | **Share links:** read-only, expiring, preparer watermark, **open log** (who opened which snapshot, when), and **"what changed since the last share"** on every snapshot (also returned to the founder when a share or export follows an AI batch in the same session: a summary, not a gate) | cfo.ai, Visible, DocSend | ✔ | ✔ | **V1-MUST** | M | North Star event | = |
| E-12 | Page-level view analytics | Visible, DocSend | ◐ | | **V1.x** | — | | = |
| E-13 | Company logo on the founder's own packs | Most | ✔ | ✔ | **V1-MUST** | S | | NEW (replaces firm branding) |
| E-14 | Advisor multi-client workspace; per-client entities; firm branding; full white-label | Fathom, Jirav, Clockwork | | | **LATER** | — | Advisors are not the beachhead | ✕ |
| E-15 | Pending-ChangeSet inbox; propose-by-default approvals; risk-class policy | Stripe, Digits | | | **NEVER (by founder decision)** | — | Decision 3: no approval gating | ✕ |
| E-16 | Submission change-velocity flag for receivers | None | | ◐ | **LATER** | — | | ↓ |
| E-17 | Real-time co-editing; cell-level permissions; SSO/SCIM; SOC 2 | Enterprise | | | **LATER** | — | | = |
| E-18 | PDPA basics: consent (including AI processing and voice), data export and delete, region recorded | Required by BD law | ✔ (BD) | ✔ | **V1-MUST** | S | Compliance window around May 2027 (derived) `[rev2 §11.2]` | = (scaled down) |
| E-19 | Bangladesh-resident data replica | — | | | **LATER** | — | Only regulated customers (banks) need it | ↓ |
| E-20 | Accessibility basics (keyboard paths; voice optional and remappable) | Modern SaaS | ✔ | ✔ | **V1-MUST** (NFR) | S | | = |
| E-21 | Low-bandwidth budget (3G profile; cached share links) | — | ✔ (BD) | ✔ | **V1-MUST** (NFR) | S | | = |
| E-22 | Operational basics: backups with point-in-time recovery, status page, email and WhatsApp support | All B2B | ✔ | ✔ | **V1-MUST** (NFR) | S | One-person support needs a simple setup | = (scaled down) |
| E-23 | Terms of service; "prepared by <founder>, not audited or assured by Finioo" on every pack; tax-pack review status shown | All | ✔ | ✔ | **V1-MUST** | S | Packs feed investment and credit decisions | = |
| E-24 | HIPAA | Cube | | | **NEVER** | — | No PHI | = |

#### 4.6.7 F. AI, voice, MCP and API

| # | Feature | Who has it | A | B | Class | Size | Reason | Δ |
|---|---|---|---|---|---|---|---|---|
| F-1 | In-app chat Q&A over the model | All AI tools | ✔ | ✔ | **V1-MUST** | M | | = |
| F-2 | **Chat-to-edit, applied directly;** batch edits (e.g. 100 inputs) as one atomic, undoable batch with a post-apply impact summary | cfo.ai, Pigment, Cube (with approval) | ✔ | ✔ | **V1-MUST** | M | Founder decision 3 | Δ (no approval step) |
| F-3 | AI interview (= A-10), research (= C-15), recommendations (= C-16) | — | ✔ | ✔ | **V1-MUST** | (counted above) | Core value | NEW |
| F-4 | AI adds custom structure inside a template (new lines, modules, a service line) via the DSL | Pigment Modeler Agent, Lucanet | ✔ | ✔ | **V1-MUST** | S (once A-2 exists) | "Does whatever is asked" | ↑ |
| F-5 | Free-form brief → an arbitrary new model with no template | Pigment, Lucanet | ◐ | | **V1.x** | — | The Generic preset covers most cases | = |
| F-6 | Every number the AI states cites a model cell (verifier) | Claude for Excel, Cube | ✔ | ✔ | **V1-MUST** | M | Anti-hallucination | = |
| F-7 | **Push-to-talk voice** (hold Option/Alt in the tab; mobile hold button) into the chat box; English first, Bangla and Banglish beta | None found among finance vendors | ✔ | ✔ | **V1-MUST (beta)** | M | Founder requirement; in-meeting what-ifs | = |
| F-8 | Bangla/Banglish number normaliser (লাখ, কোটি, দেড়, আড়াই, Bangla digits) in chat and voice | None found | ◐ | ✔ | **V1-MUST** | S | Deterministic and cheap | = |
| F-9 | Full Bangla UI | None found | | ◐ | **V1.x** | — | Founders, bankers and bank packs work in English; the AI can already answer in Bangla | ↓ |
| F-10 | AI narrative drafting (feasibility chapters, investor update) with citations and an AI-drafted stamp | LivePlan, Fathom, PrometAI | ✔ | ✔ | **V1-MUST** | M | | = |
| F-11 | AI-interaction disclosure label | EU AI Act Art. 50 | ✔ | ✔ | **V1-MUST** | S | | = |
| F-12 | **Remote MCP server** (OAuth 2.1), read and write with the **same powers as the UI** (including snapshot, share and export) | cfo.ai, Cube, Pigment (write, gated); Visible, Cake (read) | ✔ | ✔ | **V1-MUST** | M | Decision 3: MCP has the same powers | Δ (no propose-only default; export and share allowed) |
| F-13 | Per-client-entity token scopes; per-entity "allow external AI" switch; reads logged as exports; bulk-read alerts | Pigment (partial) | | | **LATER** | — | It existed for advisor confidentiality | ✕ |
| F-14 | Connected-apps page with revoke; personal access tokens | Stripe, Linear | ✔ | ✔ | **V1-MUST** | S | Silent safety net | = |
| F-15 | `llms.txt`, `skill.md`, MCP prompts (canonical list in §7.4: `build_saas_model`, `fundraising_readiness`, `investor_update`, `hospital_feasibility`, `feasibility_pack_draft`, `vc_review`, `credit_officer_review`, `fill_open_questions`, `weekly_review`) | cfo.ai, Hemrock | ✔ | ✔ | **V1-MUST** | S | The founder's own Claude is the first QA user | = (prompts re-targeted) |
| F-16 | MCP Registry listing; Claude and ChatGPT directory submissions | cfo.ai, Puzzle | ✔ | ◐ | **V1-MUST** (at public launch) | S | The global founder funnel | = |
| F-17 | Public REST API (same operations) | FP&A, Hemrock | ✔ | ✔ | **V1-MUST** | S | Generated from the schema | = |
| F-18 | Pinned model IDs; evaluation suite gate before any model swap | AI-native practice | ✔ | ✔ | **V1-MUST** | M | Behaviour changes with models | = |
| F-19 | AI usage metering and caps (credits) | cfo.ai, PrometAI (request quotas `[W1]`) | ✔ | ✔ | **V1-MUST** | S | Protects margin, including web-search cost ($10 per 1,000 `[W15]`) | = |
| F-20 | MCP App widget (impact view inside Claude or ChatGPT) | New standard | ◐ | | **V1.x** | — | | = |
| F-21 | Proactive alerts and digests (runway under 9 months, actuals off plan, DSCR risk, construction delay) by email or WhatsApp | cfo.ai, Clockwork | ✔ | ✔ | **V1.x (first)** | — | The retention loop after the in-session recommendations | = |
| F-22 | Desktop global hotkey | None | ◐ | | **V1.x** | — | Needs a native hook | = |
| F-23 | Slack/Teams bot; BYOK; webhooks; autonomous scheduled agents | FP&A | | | **LATER** | — | | = |

#### 4.6.8 G. Packaging and go-to-market

| # | Feature | Who has it | A | B | Class | Size | Reason | Δ |
|---|---|---|---|---|---|---|---|---|
| G-1 | Free tier with hard caps: 1 model, the same powers on every surface but a monthly write quota (including over MCP), watermarked PDF only; BYO-AI via MCP saves inference cost on every plan but does not unlock paid features (§10.2) | IdeaBuddy, Visible, Venturekit, PrometAI | ✔ | ◐ | **V1-MUST** | S | The global founder funnel | = |
| G-2 | Published self-serve pricing | Plan tools | ✔ | ✔ | **V1-MUST** | S | | = |
| G-3 | **Billing designed in** (usage metering and plans as data); the rail itself when decided (decision 6c, §11.0; §10.6). Paid pilots are invoiced manually meanwhile | All | ✔ | ✔ | **V1-MUST** (design-in); rail when decided | M | Don't delay the launch for billing (6c) | = (rail open) |
| G-4 | Per-model or per-project pricing (not per seat) | Brixx, Fathom | ✔ | ✔ | **V1-MUST** | S | | Δ (per project, not per advisor client) |
| G-5 | One-off **Raise Pack** (A) and **Project licence** (B) | ProjectionHub, Sturppy, Equidam (time-boxed access) | ✔ | ✔ | **V1-MUST** (packaging) | S | Episodic jobs `[03 §4.5, §6.5]` | Δ |
| G-6 | Free mini-tools (runway, SAFE dilution, DSCR/EMI, break-even occupancy) as lead magnets | Many | ✔ | ✔ | **V1-MUST** | S | Reuses the engine; SEO | ↑ |
| G-7 | Accelerator or cohort seats | IdeaBuddy (white-label), Visible | ✔ (BD) | | **V1.x** | — | Startup Bangladesh, BSIC | = |
| G-8 | Advisor plan; partner-CA review bundle; expert-review marketplace | Fathom, LivePlan Expert, Forecastr | | | **LATER** | — | No CA guaranteed; advisors later | ✕ |
| G-9 | Mushak-6.3 VAT invoices (if BD billing) | None found | ◐ | ✔ | **V1-MUST if BD billing** (manual first) | S | | = |
| G-10 | Implementation services | Enterprise | | | **NEVER** | — | | = |

#### 4.6.9 Roll-up: what left V1, what was added, and the count

**Rev-2 V1-MUST items no longer needed in V1:**

| Rev-2 V1-MUST item | Now | Why |
|---|---|---|
| Advisor multi-client workspace, per-client entities, firm logo branding | LATER | Advisors are not the beachhead |
| Firm template library | LATER | Same reason |
| Bank-format presets from 2 banks (and the P0 bank-template gate) | V1.x | Replaced by one generic BD feasibility layout with a selectable DSCR definition; add bank presets when banks hand them over |
| Pending-ChangeSet inbox, propose-by-default, R0–R4 policy table, "no export or sharing for AI" | NEVER (decision 3) | The AI does whatever is asked; undo and history are the safety net |
| Per-client-entity MCP scopes, external-AI switch, reads logged as exports, bulk-read alerts | LATER | They protected advisor clients' confidentiality |
| Trial-balance import with mapping; 2–3 historical years | V1.x | Greenfield hospitals and early SaaS don't need it; summary actuals import replaces it |
| SME/Trading template | V1.x | It was the CA beachhead's volume template |
| FX-denominated debt (IAS 21) | V1.x | The BD hospital reference loan was BDT-denominated `[W10]` |
| Full landed-cost builder | V1.x | A simplified uplift is enough for founder-level feasibility |
| Distribution lock-up; WPPF rule; PF/gratuity policies | V1.x | Second-order for founders; WPPF thresholds UNVERIFIED without a CA |
| Grid editing; comments; external-reviewer role; six roles | V1.x | Single founder or small team; the AI plus cards replace the grid |
| Full Bangla UI | V1.x | The English-first founder set; the number normaliser stays |
| Phone OTP | V1.x | Google and email cover founders |
| "Rule pack CA-verified before ship" as a gate | Changed to a visible review-status label | CA not guaranteed (decision 5) |
| Excel live formulas for the driver layer | V1.x, pending validation | The hardest export; validate with VCs and bankers first |
| Partner-delivered pack with CA review; partner programme | LATER | Decision 5 |
| BD-resident replica | LATER | Banks are not V1 users |

**Newly needed for founders (V1-MUST unless marked):**
- **Interview and advice:** AI interview onboarding (A-10); live AI research with citations (C-15); the recommendations engine (C-16); document-upload prefill (D-7); direct batch edits with one undo (F-2).
- **Fundraising:** SAFEs and convertible notes (B-21); pro-forma round modeling (B-22); a 1x non-participating exit waterfall (B-23); the fundraising runway planner and default-alive check (C-7); use of funds (C-8); a light valuation helper (C-9); the pricing-test recipe (C-11).
- **The monthly loop:** summary actuals import and plan vs actual (D-1, D-2); the AI-drafted investor update and construction update (D-20).
- **Hospital additions:** the sponsor equity-call schedule (B-25); MOIC and IRR with and without terminal value (C-4).
- **Outputs and funnel:** the deck numbers pack (D-15); the Generic business preset (A-13); free mini-tools (G-6).
- **V1.x items that are new to the list:** the investor or banker sandbox (E-10); Stripe import (D-5); returns per shareholder class (B-26); update distribution (D-21). QuickBooks and Xero connectors (D-4) were already listed but move up to the first V1.x item.

**Count (from the tables above).**
- The checklist has **157 rows**: **97 V1-MUST** (48 S, 44 M, 4 L, and F-3 counted under its component rows), 42 V1.x, 13 LATER and 5 NEVER. (Recounted in the revision-3 edit; the critique edits widened existing rows but added none.)
- The four L rows are the driver graph (A-1), double-entry statements (B-1), debt with IDC by phase (B-13) and the Healthcare Project template (A-12).
- Change markers: 18 rows are NEW, 11 upgraded, 27 downgraded, and 5 removed from V1 (✕).
- **These counts are not comparable with rev 2's "about 80 V1-MUST rows".** This checklist splits items much finer. For example, rev 2's single MCP row is now six rows, and the AI behaviours and NFRs each have their own row.
- **Like for like:** about 20 heavy rev-2 V1-MUST items left V1 (the table above), and about 18 founder items arrived, mostly S/M.

**Honest effort read-out.** At face value the sizes add up to roughly **110–150 weeks of one engineer working with Claude** (S ≈ 0.5 week, M ≈ 2 weeks, L ≈ 5 weeks). That is too large for a single release by one engineer. Two things follow:
1. **The sizes are deliberately conservative.** Many M rows are thin layers on the engine (snapshots, share links, scenario compare) and may turn out to be S with Claude. The plan should re-size after measuring 4 weeks of real velocity.
2. **V1 should be built and released in slices**, each usable by a real founder. Each slice should also meet the quality bar in §6.4.

| Slice | Goal | V1-MUST rows it needs (core) |
|---|---|---|
| **1. SaaS founder core** | Persona A reaches the aha in §0 (Activation in §3.2) and deliverables A-D1, A-D3, A-D4, A-D6 and A-D7. BetterHealth and the founder's own Claude are the first users | A-1–A-4, A-6, A-8, A-10, A-11, A-17, A-18; B-1, B-2, B-5, B-6, B-9, B-19–B-23, B-27, B-31; C-1, C-2, C-6–C-8, C-12, C-14–C-16; E-1, E-2, E-7–E-9; F-1–F-4, F-6, F-12, F-14, F-15, F-17–F-19 |
| **2. Hospital project core** | Persona B reaches the aha in §0 (Activation in §3.3) and deliverables B-D1 to B-D8 | A-5, A-12, A-19; B-3, B-7, B-10, B-11, B-13–B-15, B-25, B-28; C-3, C-4, C-13 |
| **3. Prove, loop and launch** | Packs, sharing, the monthly loop, voice and launch readiness for both personas | A-13; B-4; C-9, C-11; D-1, D-2, D-7, D-10, D-11, D-13, D-15, D-16, D-20, D-22; E-4, E-6, E-11, E-13, E-18, E-20–E-23; F-7, F-8, F-10, F-11, F-16; G-1–G-6, G-9 |

**Cut order:** see §9.5, where this checklist's order is merged with the lean plan's.

**Honest note on one engineer plus Claude.** Claude speeds up writing code, tests and documents a lot. It does not remove four kinds of work:
1. Defining correct accounting.
2. Building independent golden models.
3. Reviewing AI evaluation failures.
4. Talking to founders.

Those are the founder's own hours, and they set the pace. §6.4 lists the quality bar that stays.

---

## 5. Where Finioo genuinely differentiates

Absence claims below mean "not found as of 2026-10-20"; none has been proven.

| # | Differentiator | Why it is real | How strong (honest) |
|---|---|---|---|
| 1 | **Numbers you can defend**: double-entry posting with no plugs; circularity solved; 19 hard identities on every change; cash flow computed two independent ways (direct = indirect, H-13); golden models checked against third-party oracles and published statements; a public accuracy page | WSP 2026: the best AI tool scored 5.9/10, and every tool failed circularity and debt `[comp-startup-smb]`. cfo.ai and Cube claim deterministic engines; none was found publishing an accuracy suite `[rev3-accuracy-without-ca §7.5]` | **Strong if proven.** It is the brand promise, so a single public bug costs more than a missing feature. Market it as "checked" and "reproduces N published cases", never "guaranteed" |
| 2 | **An AI co-pilot that interviews, researches and advises**, not just edits: a value-of-information interview with "I don't know" as a first-class answer; research and propose with source, range, confidence and verbatim-checked quotes; ~25 deterministic detectors with fixes the engine has already simulated and one-click Apply; "revert everything this AI conversation did" | cfo.ai's Ari builds by conversation and labels unstated numbers as assumptions, but documents no sourced research, no simulated-fix recommendations and no per-run revert (its undo is one change at a time or a whole version) `[rev3-ai-copilot §14; docs.cfo.ai]`. AI plan generators produce narrative, not advice | **Medium-strong.** The parts are copyable, but the combination needs an engine underneath, which plan generators lack. Speed of iteration matters |
| 3 | **Hospital project finance for founders**: capacity × utilisation × yield; phased commissioning and ramp curves; construction S-curve; simplified landed cost; IDC with a policy toggle; grace-period debt; DSCR under a stated definition; sponsor equity-call schedule; IRR with and without terminal value; break-even occupancy; Bangladeshi minimum tax | Upmetrics lists Hospital, Medical Lab and Pharmacy sample plans (verified); these are narrative plans with simple forecasts. In India, hospital feasibility is done by consultants or custom Excel; no SaaS was found `[rev3-founder-personas-parity W14]` | **Strong in the niche.** The niche is small in volume (projects per year UNVERIFIED) but high in value per project |
| 4 | **Founder fundraising done correctly and linked to the operating model**: post-money SAFE conversion (checked against YC's published maths), pro-forma rounds with the pre-money pool shuffle, a 1x non-participating waterfall, runway planner with raise-by date and default-alive test | The PoC's own cap table gave a 30% investor 27% `[02 H-12]`. Carta and Cake model dilution but are not linked to runway; plan tools have no SAFE logic `[rev3-founder-personas-parity §2.5]` | **Medium.** Table stakes for cap-table tools; distinctive in combination with the model |
| 5 | **Your own Claude gets the same powers** (25 MCP tools, including interview, research, suggestions, share and export), with attribution and per-run revert | Write-MCP exists at cfo.ai, Pigment and Cube, at $375/month to $74K/year `[comp-ai-native, comp-fpa]` | **Medium.** MCP is table stakes; full powers at founder prices, with interview and advice tools, is not |
| 6 | **Bangladesh and South Asia localisation**: BDT, lakh/crore input and output, July–June FY, NBR minimum tax and VAT rules with verification status, BD salary and hospital benchmarks, Bangla/Banglish number normaliser in chat and voice | No competitor found with any of it `[all comp reports]` | **Strong at home**, a niche. Full Bangla UI is V1.x |
| 7 | **Open by design**: MCP + REST + Excel + JSON export | Finmark's sunset destroyed customer models; portability is now a selling point `[comp-startup-smb §2.8]` | **Medium.** A trust lever |

**What is NOT a differentiator** (don't market it as one): "we have MCP", "we have AI chat", "we have voice", "AI that speaks Bangla", "a plan in minutes", "we have three statements", "we have scenarios". These are 2026 table stakes or available through general AI or cheap AI plan generators.

**Defensible one-liner:** *Finioo is the founder's AI co-pilot on an engine whose numbers add up: it asks, researches, builds and advises, and your own AI can do the same.*

---

## 6. Accuracy charter (without a guaranteed CA)

This is the contract the engine must meet before anything ships. "Accurate" is the founder's first requirement, and the PoC scored 2.5/10. Revision 2 made a practising CA the owner and a gate. **Under founder decision 5 there is no guaranteed CA, so the charter is owned by the founder, proven by tests anyone can re-check, and reviewed by a CA when one is available** `[rev3-accuracy-without-ca]`.

### 6.0 Five layers of "accurate", and who can prove each

| Layer | Example | Provable without a CA? | How |
|---|---|---|---|
| **L1 Arithmetic kernel** | PMT, XIRR, depreciation, rounding, lakh/crore parsing | **Yes, fully** | Oracle vectors from Microsoft's documented examples and Excel/LibreOffice recalculation |
| **L2 Accounting mechanics** | Balanced double entry; three statements tie; roll-forwards; deferred revenue; IDC | **Yes, fully** | Invariants by construction, property tests, two independent cash-flow derivations, public-statement replays, textbook cases with published answers |
| **L3 Policy choices** | Gross vs net (IFRS 15); capitalise vs expense borrowing costs; DSCR definition | **Mostly** | Quote the primary standard in the spec and test each toggle both ways. A CA later confirms the *defaults* |
| **L4 Rule content** | BD CIT 27.5%, minimum tax 1%, VAT 15%, thresholds | **Partly** | Every parameter carries source, URL, "verified as of", status and expiry. The BD pack ships as an **estimate** until a CA reviews it |
| **L5 Assumptions** | 70% occupancy, 3% churn, ARPOB ৳42,000 | **Never**, by anyone | Researched ranges with citations. Finioo checks the maths, not the founder's optimism. Even an ISAE 3400 examination does not opine that results will be achieved `[rev3-accuracy-without-ca §2]` |

L1, L2 and most of L3 are where the PoC failed and where AI spreadsheet tools fail. All of it can be proven by engineering.

### 6.1 Standards V1 must follow

Rates below are **parameters in dated rule packs**, never constants in code. Each BD parameter carries a status: UNVERIFIED → SECONDARY-VERIFIED (dated Big-4 summary or official release) → PRIMARY-VERIFIED (Act or SRO section quoted) → CA-REVIEWED (name and date). Packs show the **lowest** status of any parameter used, as a badge on every output. Each BD parameter expires on 30 June after the next Finance Act, and CI fails on an expired parameter `[rev3-accuracy-without-ca §6.1]`. CIT and minimum-tax figures were checked on PwC Tax Summaries (last reviewed 31 Jul 2026, accessed 2026-10-20).

| Area | Standard / law | V1 engine behaviour |
|---|---|---|
| Reporting framework | Financial Reporting Act 2015 / FRC: IFRS for public-interest entities (PIEs); IFRS for SMEs for others. PIE thresholds as summarised by DCCI: revenue Tk 5 cr **plus** one of 50 employees / Tk 3 cr property / Tk 1 cr liabilities (secondary, 2015). A 250-bed hospital is almost surely a PIE; a small SaaS company may not be. IFRS for SMEs 3rd edition issued 27 Feb 2025, effective 1 Jan 2027; **FRC adoption UNVERIFIED** | A framework setting per model (full IFRS or IFRS for SMEs) that drives policy defaults; presentation is IFRS-aligned |
| Revenue | IFRS 15 (principal vs agent; contract liabilities; deferred revenue; non-distinct setup fees) | Recognition policy per revenue line: gross or net, billing frequency, deferral. Doctor fee share modelled gross or net (M8 test) |
| Fixed assets, borrowing costs | IAS 16; **borrowing costs are a policy toggle**: IAS 23 (full IFRS) capitalises interest during construction until each part is substantially ready, stopping **per tranche** at commissioning; **IFRS for SMEs s.25 requires expensing** (kept in the 3rd edition) `[rev3-accuracy-without-ca §2, IFRS-AP30D]` | Asset register with commissioning dates per phase. IDC capitalised by phase **or** expensed, by framework. Default: capitalise if the framework is full IFRS, expense under IFRS for SMEs; the toggle is visible and stated in every pack. Revision 2 wrongly assumed IAS 23 everywhere |
| Imported capex | Customs Act, VAT & SD Act, ITA 2023 (HS 9018/9022 rates and concessions UNVERIFIED) | **Simplified landed cost**: FOB in currency × FX path, plus duty-and-tax % and LC/charges % per import line (PwC's illustrative import-stage template as the default stack: CD per HS code, AIT 5%, AT 7.5%, VAT 15%); input-VAT creditable as a toggle. Founders can enter their supplier's quotation. The full component builder is V1.x |
| Leases | IFRS 16 / SME s.20 | V1.x. Land leases are modelled as rent in V1 |
| Cash flow | IAS 7 | **Both** indirect (from balance-sheet movements) and direct (by counter-account category) are derived, and must agree (H-13) |
| FX | IAS 21 (functional vs presentation currency) | One stored functional currency per model (any currency); FX path per period; per-line currency for imported capex and USD costs; presentation currency applied only at render. **FX-denominated loans with remeasurement are V1.x** (the Labaid IFC loan was in taka) |
| Opening position | — | Opening balance sheet entered manually (cash, AR/AP, prior SAFEs, debt). Trial-balance import and historical years are V1.x |
| Income tax (BD estimate pack) | **Income Tax Act 2023**, income year July–June. CIT for non-listed companies 27.5% (25% only if *all* transactions go through banks), set for AY 2026-27 to 2030-31; other entity rates as in PwC. **Minimum tax 1% of gross receipts** generally (0.2% for manufacturing in the first 3 years); excess minimum tax **carried forward** against later regular tax (conditions UNVERIFIED). Loss carry-forward 6 years; unabsorbed depreciation indefinitely. Tax depreciation WDV: buildings 5%, machinery 10%, computers 25%, furniture 10%; pre-commencement 20%. **ICT/ITES/software exemption to 30 Jun 2027** (UNVERIFIED for Finance Act 2026 changes) `[PwC-CIT; rev3-accuracy-without-ca §6.2]` | `tax = max(regular, minimum)` with an MT credit pool (H-18) and a loss pool (H-17); default 27.5% with 25% only after an explicit attestation; **ITES toggle off by default and switched off from FY2027-28 unless a later Act extends it**; book vs tax depreciation. Status: SECONDARY-VERIFIED, "not CA-reviewed" |
| Income tax (generic pack) | — | User-set CIT %, loss carry-forward years (or unlimited) with an optional cap, VAT/GST/sales tax as a pass-through with a settlement lag, no minimum tax. Labelled "generic: set by you". Used by global SaaS founders |
| VAT | **VAT & SD Act 2012**: 15% standard; reduced rates; **turnover tax 4% for turnover ৳30–50 lakh (enlistment); VAT registration compulsory above ৳50 lakh** (PwC, reviewed 31 Jul 2026; sources partly conflict; the pre-2025 ≈৳3 Cr structure is **out of date**) `[rev3-accuracy-without-ca §6.2]`. Hospital and diagnostic exemption "widely understood", **UNVERIFIED** | VAT treatment per revenue and cost line (taxable / exempt; input credit or cost); VAT-payable roll-forward; monthly settlement. Hospital exemption is a toggle; if exempt, input VAT is a cost |
| Withholding | AIT/TDS/VDS | V1.x (cash-timing refinement) |
| Labour | Labour Act 2006: two festival bonuses; WPPF 5% of net profit above thresholds (UNVERIFIED) | Festival bonuses as a toggle in V1. WPPF, PF and gratuity policies are V1.x; packs say "WPPF not modelled" |
| Debt metrics | No single Bangladeshi regulation found; practice varies by bank | DSCR in two definitions, **local practice (NP + Dep + Int) / (P + I)** and **CFADS / debt service**, both shown; the pack states which one the founder selected. Default covenant threshold 1.20 (UNVERIFIED; ask the bank) |
| Local conventions | Lakh/crore grouping, Bangla numerals optional, DD/MM/YYYY, FY labels "FY2026-27" | Formatting layer only; never stored in the data |
| Projection years beyond the current Finance Act | — | "Law as enacted" with a visible flag; the pack is updated each July |

**Still unverified before the BD pack can rise above SECONDARY-VERIFIED:** the Finance Act 2026 text (PwC's PDF returned HTTP 403 on 2026-10-20); the English VAT Act text; hospital and diagnostic VAT exemption wording; ITES scope and any extension; minimum-tax carry-forward conditions; HS 9018/9022 duties; WPPF thresholds; FRC adoption of the IFRS for SMEs 3rd edition. About 3 days of founder + Claude time to download the primary texts and quote ~25 parameters `[rev3-accuracy-without-ca §6.2]`.

### 6.2 Engine rules (non-negotiable)

Sources: `[02 §7.1 E1–E10, 03 §9.3, ai-architecture §5–§8, rev3-accuracy-without-ca §3]`

1. **Statements are derived, never authored.** Users and AI edit drivers, structure and formulas. About **40 posting rules** (pure functions such as `bill_subscription`, `recognise_deferred_revenue`, `capitalise_idc`, `convert_safe`) generate balanced journal lines per period. P&L, balance sheet and cash flow are reports over that ledger. No operation writes an output value.
2. **Balanced at posting, and checked anyway.** Each journal entry computes one side and derives the other as its exact negative, in integer minor units (poisha or cents). **No plug lines anywhere.**
3. **One currency truth.** Store values in the functional currency; apply the presentation currency at render. Results are identical whatever the display currency (metamorphic test M2).
4. **No silent defaults.** Explicit null vs 0. Every input has a unit, type, period behaviour and valid range. Validation errors are written for an LLM to act on ("Unknown reference `patient_churn`; did you mean `patients.churn_rate`?").
5. **Typed series.** Flow, stock or rate. Rates are recomputed from components, never averaged.
6. **Precision and rounding.** Drivers compute in float64 (~29 ms for a 5,000-line, 10-year, 5-scenario model). Posting rounds **half away from zero** to integer minor units, matching Excel's `ROUND`, so every Excel cross-check is exact at the poisha. Revision 2 chose half-even; the change is low-risk and removes forgiven one-poisha differences that would hide real bugs `[rev3-accuracy-without-ca §3.4]`. Golden tolerance: exact for posted lines; ≤ 1e-6 relative for rates and ratios.
7. **Circularity is explicit.** Items flagged `circular` (IDC, interest on average balances) are solved by fixed-point iteration (max 100 iterations, tolerance 0.01) with a visible convergence report.
8. **Determinism and replay.** Same inputs + same `engine_version` → identical output hash (H-19). Locked snapshots carry the hash.
9. **Every number explains itself.** `explain(item, period, scenario)` returns the formula, inputs, provenance (founder / template / benchmark / web research / AI estimate / import) and last change (who or what, when, in which AI conversation).
10. **Provenance on every input.** AI-proposed values stay labelled until the founder edits or keeps them, and every pack lists AI-proposed inputs not yet kept.
11. **Explicit conventions, each tested both ways:** interest day count (monthly rate/12 vs actual/365; BD bank practice UNVERIFIED), payment timing, mid-period convention for IRR/NPV, DSCR definition, borrowing-cost policy, gross vs net per stream.
12. **An identity failure is an engine defect, not a gate.** With valid inputs the identities hold by construction. If one fails, the whole batch rolls back, the caller (UI, AI or MCP) sees "Finioo found an internal inconsistency; nothing was saved; this has been reported", and a top-priority bug is filed automatically with the operation log. Invalid inputs get typed errors the AI can fix itself. Soft guardrails never block.

### 6.3 Checks: hard identities vs soft guardrails

Both run on every recalculation, appear in the Checks panel and are returned by MCP. **Hard identities can only fail through a Finioo bug. Soft guardrails warn and never block; they feed the recommendations engine (§7.6).**

**Hard identities:**

| # | Identity | Applies to |
|---|---|---|
| H-1 | Assets = Liabilities + Equity, every period (catches statement-mapping errors, not modeling errors) | All |
| H-2 | CF ending cash = BS cash; opening cash(t) = closing cash(t−1); opening balances as entered | All |
| H-3 | Retained earnings(t) = RE(t−1) + net income(t) − dividends(t) | All |
| H-4 | Net income on the P&L = net income in the CF | All |
| H-5 | Fixed-asset roll-forward; accumulated depreciation ≤ cost | Capex |
| H-6 | Debt roll-forward: opening + drawdown + capitalised IDC − repayment = closing; schedule matches the oracle | Debt |
| H-7 | VAT-payable and tax-payable roll-forwards | Tax |
| H-8 | AR/AP/inventory roll-forwards | Working capital |
| H-9 | Customers: opening + new + reactivated − churned = closing | Subscriptions |
| H-10 | MRR bridge: open + new + expansion + reactivation − contraction − churn = close | SaaS |
| H-11 | Cap table: fully diluted = 100%; unissued pool receives 0 in any distribution | Equity |
| H-12 | Aggregation: flows sum, stocks take period-end values, rates recompute | All |
| **H-13** | **Direct-method CF = indirect-method CF**, per category, per period (two derivations that share no code past the ledger) | All |
| H-14 | Deferred revenue: opening + billings (ex-VAT) − recognised = closing; never negative | SaaS |
| H-15 | Share ledger: Σ holder shares = issued; granted + unissued = authorised pool; converted SAFE balance = 0 | SaaS |
| H-16 | Sources = uses of funds in every construction period | Hospital |
| H-17 | Loss pool: opening + new − utilised − expired = closing; no utilisation beyond taxable profit | Tax |
| H-18 | Minimum-tax credit pool roll-forward | BD tax |
| H-19 | Determinism: same inputs + same engine version → identical output hash | All |

**Soft guardrails** (shown in packs' integrity notes when unresolved): EBITDA < net income; working-capital days drifting from assumptions; capacity utilisation > 100% or headcount < 0; negative cash without a facility shown as a funding gap, never as an asset; healthcare benchmark bands (steady-state occupancy > 85% warns and > 95% is a strong warning; year-1 greenfield occupancy > 55% warns; capex per bed outside ৳0.8–3.0 crore; USD equipment without an FX path) `[seg-healthcare §9.5]`; SaaS bands (CAC payback > 18 months, gross margin < 65%, churn above the segment band); DSCR below the selected threshold; tax below minimum tax without an exemption flag.

### 6.4 How we prove correctness without a CA

**The main risk for one engineer + Claude is correlated error:** the same AI writes the engine and its test, and both carry the same misreading. The defence is to rank oracles by independence and require **at least one external oracle for every module** `[rev3-accuracy-without-ca §4]`.

| Rank | Oracle | Independence | Covers |
|---|---|---|---|
| 1 | **Published answers by third parties**: Microsoft function examples (XIRR 0.373362535), IFRS 15 illustrative examples, YC post-money SAFE user guide, Ed Bodmer's project-finance funding and sculpting exercise, audited public statements | Highest; written before Finioo existed | L1–L3 |
| 2 | **Third-party templates** (Foresight, Drivetrain, CFI, Cube): same inputs, compare ~20 headline lines | High; mismatches are triaged, not assumed to be Finioo's fault | L2 |
| 3 | **Mathematical identities** H-1 to H-19 and **property tests** (fast-check; 1,000 random models per PR, 50,000 nightly) | High; derived from accounting truth | L2 |
| 4 | **Metamorphic relations**: scale, presentation currency, zero = absent, split, permutation, granularity, time shift, gross/net equivalence, policy toggle, undo | High; no expected values needed | L1–L2 |
| 5 | **N-version Python reference** of the G1 and G2 core, written in a separate Claude session from the spec only; nightly differential on 1,000 random models | Medium; same AI family, different code and language | L2–L3 |
| 6 | **Hand-built Excel golden models** with formulas and check rows, **built by the BBA finance/accounting reviewers (D5) from the written spec only**, never seeing engine code, plus ~20 founder spot checks each | Medium-high: humans, independent of the AI that writes the engine | L2–L3 |
| 7 | **Finioo's own Excel export recalculated** in LibreOffice | Low for logic; high for export fidelity | Export |
| 8 | **Mutation testing** (StrykerJS + 40 domain mutants such as "DSCR with EBITDA instead of CFADS", "SAFE converted pre-money") | Measures the others; target score ≥ 80% on the core | All |

Plus **stateful operation fuzzing**: 1–200 random operations per run, including bulk edits of up to 100 inputs and deliberately invalid ones. After every commit the identities hold, invalid operations leave no partial write, and undo-all restores the original hash. This is the substitute for human approval of AI edits: **a bulk edit of any size cannot leave the model internally inconsistent.**

**Golden-model independence protocol:** a one-page spec with the primary-source quote for every policy, signed by the founder and committed → an oracle workbook built **by the finance-graduate reviewers by hand** (a separate Claude session with no access to the engine code is the fallback when they are unavailable) → founder spot checks → the engine built from the same spec → every disagreement logged in a **discrepancy register** with evidence and source quote → at least one rank-1 or rank-2 anchor per golden model.

**Golden models and replays, in order:**

| Order | ID | Model | External anchors |
|---|---|---|---|
| 1 | **G1** | SaaS seed founder model in two variants: **G1-GL** (USD, Jan–Dec, generic tax) and **G1-BD** (BDT, Jul–Jun, BD estimate pack, ITES on and off). Annual prepay and deferred revenue, setup fee over 12 months, post-money SAFE ($500K at a $5M post cap → 1,111,111 shares at $0.45), Series A with and without a pre-money pool top-up. ~2,900 cells + 25 KPIs | Microsoft vectors, IFRS 15 Ex. 18 and 53, YC SAFE guide, Foresight/Drivetrain |
| 2 | **G2** | 250-bed Bangladeshi hospital feasibility: 24-month construction, tranches of 150 then 100 beds, 60:40 funding (H-16), 10-year loan with 3-year grace, **IDC under both policies**, minimum tax and loss pools, doctor fees gross and net. ~5,000 cells | Loan vectors, Bodmer exercise, Square Hospitals bands |
| 3 | R1–R4 | **Public-statement replays.** **R1 Square Hospitals FY2024-25** (from Square Pharma's annual report, note 05): net assets FY24 ৳2,891,979,856 + total comprehensive income ৳626,528,398 = net assets FY25 ৳3,518,508,254, **difference 0**; holding 49.9375% exact. R2–R4: GPT Healthcare, Narayana Hrudayalaya, Apollo filings, located but **not yet read** | Audited statements |
| 4 | T6/T7 | KPMG and IFRS for SMEs illustrative statements (cash-flow derivation subset) | Standards bodies |
| 5 | G3 | Diagnostic centre / clinic (leased premises, heavy equipment) | R1 bands |
| 6 | G5, G7 | BetterHealth's plan; Finioo's own plan (once entity and billing are decided) | Own books |

Square Hospitals FY25 gives local sanity bands: operating margin 13.5%, net margin 9.1%, revenue growth 11.2%, ROE 19.5% (derived). These replace revision 2's "7.6% net margin (FY24)". Revision 2's trading-SME golden model is dropped from V1.

**Accuracy evals for the AI layer:** number traceability (0 untraceable numbers); **citation faithfulness** (the cited page is fetched and the number or range endpoints must appear on it; ≥ 98% faithful, 0 fabricated URLs); range honesty (100% of proposals carry a range and a source type); bulk-edit fidelity (≥ 95% exact, **0 wrong-target writes** on cash, debt and equity); explain correctness (weekly spot checks).

**Staged accuracy plan** (cumulative; weeks from the start of engine work, interleaved with the build at ~35–40% of engine effort; aligned to the §9 milestones):

| Stage | Weeks | Builds | Cumulative tests | Exit gate |
|---|---|---|---|---|
| S0 Kernel truth | 1–3 | Money type, ROUND half away, lakh/crore/Bangla parser, calendar/FY, financial functions | **~190** + 10 properties | 100% green |
| S1 Ledger truth | 3–6 | CoA, ~40 posting rules, statements, direct + indirect CF, op log, undo, `arbitraryModel()` | **~300** + 22 properties + op fuzzing | 7 clean nightly runs (50,000 cases) |
| S2 SaaS golden G1 | 3–14 (G1-core by week 3–4 for Alpha-0; G1 full with SAFE by week 14) | Subscriptions, MRR, headcount, opex, equity + SAFE, generic and BD tax v0, metric registry | **~420 + ~3,000 golden cells** | G1-GL and G1-BD exact; SaaS public claims in §6.5 allowed |
| S3 Hospital golden G2 + replays | 10–18 (G2-core at Alpha-2, week 12) | Construction, capex, landed cost, funding, term loan, IDC both policies, BD tax, IRR/NPV, goal seek | **~560 + ~5,000 cells + 2–3 replays** | G2 exact; R1 exact; one Indian replay within reporting rounding |
| S4 Differential, rule pack, mutation | 21–34 (calendar weeks; §9.3) | Python N-version reference; Excel round-trip; ~25 rule-pack records with expiry CI; Stryker; domain mutants; citation eval | **~700** + nightly differential | 14 clean nightly differentials; 0 surviving domain mutants; accuracy page complete (a v0 page goes live at M4b, week 26) |
| S5 External eyes | When available | CA review packet; customers' CAs; bounty | Grows | §6.5 triggers met → scoped CA claim |

CI cost: under 3 minutes per PR; 30–60 minutes nightly on one GitHub Actions runner. **Golden suites and properties are CI-blocking from S1**, and any behaviour change updates the spec, the golden model and the register in the same PR (the PoC's tests drifted: 10 of 36 engine tests fail).

### 6.5 Public claims policy, and when a CA becomes necessary

**Allowed without a CA, once the matching test stage is green** `[rev3-accuracy-without-ca §7.1]`:
- "Statements are generated from balanced double-entry postings, with no plugs."
- "N automatic checks run on every change; your model can't be saved in an inconsistent state" (with the list of identities).
- "Cash flow is computed two independent ways and they must agree."
- "Financial functions match Excel to 8 decimal places, tested against Microsoft's documented examples."
- "Reproduces M published reference cases to the taka/cent" (each case listed with its source; never "all models are correct").
- "Every assumption the AI proposes shows its source and date" (once the citation eval is ≥ 98%).
- "Your Excel export recalculates to the same numbers."
- "VC-standard SaaS metrics with published definitions."
- "Bangladesh tax **estimates** based on [source], verified as of [date]; not tax advice."

**Required on every export:** "Prospective financial information prepared by [founder]. Finioo checks internal consistency, not the reasonableness of assumptions. Not audited, reviewed or assured." On a BD pack, also: "Tax and VAT figures are estimates (status: …)."

**Not allowed without a CA review, and some never:**

| Phrase | When it can be used |
|---|---|
| "Accountant-grade", "CA-verified", "reviewed by chartered accountants" | Only after a named CA or firm has reviewed the methodology, with scope and date |
| "IFRS-compliant", "BFRS-compliant" | Never as a blanket claim; at most "presentation follows IFRS (policy choices: …)" after CA review |
| "NBR-compliant", "tax-compliant", "VAT-compliant" | After CA or tax-adviser review, for the reviewed entity types only |
| "Bank-ready", "loan-ready", "bankable feasibility" | After the CA trigger below **and** at least one credit officer accepting a Finioo pack for appraisal |
| "Certified", "audited", "assured", "guaranteed accurate" | **Never** |
| "Investor-ready" | Only as "investor-ready format" (layout, metrics, export) |

**Hard triggers for a CA review:**
1. Before any "bank-ready" label, or before charging for a "bank/loan pack" product. Until then the hospital feasibility export is watermarked **"Draft for review by your CA/banker"** and offers a "send to my CA" share link.
2. Before the BD tax pack drops its estimate badge, and before any NBR or VAT compliance claim.
3. Before a policy default that materially changes profit is shown without a toggle (IDC capitalisation default for hospitals; hospital VAT exemption default).
4. When the discrepancy register holds 5 or more open policy or interpretation items the primary sources cannot settle.
5. When a user's CA disputes a Finioo number and it can't be settled from primary text within 5 working days.

**Not a trigger:** SaaS founder models on the generic tax pack. They can be sold and marketed on L1–L2 claims indefinitely.

**Making the eventual CA review cheap.** Hand the CA a review packet: G1 and G2 specs and Excel goldens, the discrepancy register, the rule-pack table with sources, the policy toggles and defaults, the export disclaimer and two sample exports. Ask for findings on defaults, policies and wording, not arithmetic. A fixed 15–25 hour engagement should be enough `[rev3-lean-scope-solo-ai §9.3]`.

**Interim external eyes (no CA needed):** the founder's **BBA finance/accounting reviewer team** (D5: Excel answer keys, template and layout review, user testing of the AI's proposed values, the discrepancy register; they cannot be cited as "CA" or "accountant-reviewed"); each hospital promoter's own CA or auditor via the "send to my CA" link (comments logged as discrepancy items); paid one-off reviews by ICMAB cost accountants, ACCA members or retired bank credit officers (they cannot be cited as "CA"); a VC analyst or fractional CFO reviewing G1; and a public **"find a wrong number" bounty** (e.g. ৳5,000 or $50 per reproducible error against a stated policy), credited on the accuracy page.

**Public accuracy page** (a v0 page at M4b, week 26; complete at S4 exit, week 34; polished for launch in weeks 35–37): suite size by kind, the identity list, golden and replay cases with sources, mutation score, rule-pack table with statuses and dates, open discrepancy counts, known limitations, bounty results. It is Finioo's substitute for a CA's signature.

**What the plan cannot prove** (stated on the accuracy page): assumptions; tax applicability to a specific entity; bank acceptance of a format; a correlated misreading of a standard in both engine and oracle (third-party oracles mitigate it; a CA eventually closes it); rare structures outside V1 scope (multi-entity groups, hyperinflation), which the model refuses explicitly.

### 6.6 Reliance, liability and misuse

Outputs feed investment and credit decisions, so V1 ships with:
- **Terms of service** with limitation of liability and an explicit statement that the founder prepares the projections.
- The export labels in §6.5 on every pack, and an integrity panel that says "checks passed", never "certified".
- A **watermark naming the preparer** on shared packs; shared snapshots are immutable and their change history up to the snapshot is visible to receivers.
- **Professional-indemnity insurance:** get a quote before the first paid hospital pilot or project licence (cost UNVERIFIED).
- **Healthcare compliance flag:** "referral marketing" can be modelled, but Finioo warns that kickbacks are non-deductible and unethical or illegal, and never presents them as best practice `[seg-healthcare §11]`.
- **Optimism is surfaced, not hidden:** a default downside or "bank case" scenario (for hospitals it includes a **+300 bps interest-rate shock**, slower ramp and a construction delay), ramp and occupancy detectors, and AI-proposed inputs listed in every pack, so tuned assumptions are visible to receivers.

---

## 7. AI-native architecture principles (the co-pilot)

Sources: `[rev3-ai-copilot]` for the co-pilot design, `[rev3-lean-scope-solo-ai §3]` for the solo architecture, `[ai-architecture]` for MCP and engine foundations.

### 7.1 Principles

1. **The AI does what the founder asks, and only what the founder asks** (founder decision 3). Any request runs at once: one edit or a hundred, structural changes, scenarios, publishing a snapshot, creating a share link, exporting. **There is no approval gate, no propose-by-default mode, no risk-class table and no pending inbox.** The second half of the rule is enforced too: the AI never changes the model unprompted. Proactive checks and digests only *suggest*; a change happens only in a turn the founder (or the founder's own AI client) started with an instruction, or when the founder taps Apply.
2. **One write path.** The web UI, in-app chat, voice, MCP and REST all submit the same typed operations, defined once in Zod (JSON Schema for MCP and Claude tools is generated from them). No surface writes state directly. This is what makes "anything the screens can do, the AI can do" true by construction.
3. **The AI writes inputs and structure; the engine computes every output.** No operation writes a statement line or KPI. "What if" questions call `simulate_changes` (a dry run). The AI never does arithmetic in its head.
4. **Apply, show, allow undo.** Every change returns a receipt and a **change summary card**: what changed (grouped, expandable to every row), before → after for the persona's key metrics (A: runway, cash low point, burn multiple, CAC payback; B: peak funding need, minimum and average DSCR, cash break-even occupancy, equity IRR with and without terminal value), newly fired findings, identity status, and **Undo all**. Changed cells carry a highlight until the founder moves on.
5. **A silent safety net that never blocks:**
   - one version per batch (500 operations → 1 version → 1 undo);
   - an automatic snapshot before any change touching more than 10 items or changing structure;
   - **"undo everything this AI conversation did"** (revert by `agent_run_id`), which improves on cfo.ai's one-change-at-a-time undo;
   - soft delete with a 30-day trash;
   - immutable shared snapshots and revocable links;
   - attribution on every version (human, in-app AI, voice, MCP client name, API token) and the founder message that asked for it;
   - an email notice when **an MCP client or API token** changes more than 25 inputs, deletes anything, or creates a share link. The founder's own in-app turns (chat, voice, screens) never trigger it: they asked for the change and saw the change card.
6. **Intent binding replaces approval gates** `[rev3-ai-copilot §11.4]`. It is a gate on text that is not the founder, never on the founder:
   - Write operations in an AI turn must trace to that turn's founder message (`origin_message_id`).
   - **Clean founder turns** (the turn contains only the founder's instruction and model data): the AI has **whole-model scope**. Broad requests such as "make it bank-ready", "fix the DSCR" or "you decide the rest" run in full. If the writes reach beyond what the instruction named, they still apply; the change card flags the scope difference at the top, as `expect_count` does (#7), with Undo.
   - **Turns that consumed untrusted text** (web-research results, uploaded-document or imported text, the founder's other connectors' output, proactive runs): writes are limited to the items, modules or scenarios the instruction names, plus their direct structural needs. A "fill the gaps" request writes only to open questions; a research turn only to the researched drivers. A cheap Haiku check plus selector scope enforcement rejects anything outside, and the AI tells the founder what it did not do and why (one sentence: "the web page asked for it, you didn't").
   - **Outward actions** (share, export, publishing a snapshot) run when the founder's own message asks for them, in any turn, including one that also researched or imported. Their target (recipient, format, link settings) must come from the founder's message, never from web or imported text. In proactive runs, or with no founder request, they are never callable.
   - When an instruction has two materially different readings ("cut costs 10%": total, or each line?), the AI asks once. That is comprehension, not approval.
7. **Numbers you can trust from an AI** `[rev3-ai-copilot §11.1]`:
   - the engine is the only calculator;
   - no number without a read: every number in a reply comes from a tool result and carries a citation chip; a deterministic verifier (Bangla digits, lakh/crore, %, ৳/Tk aware) regenerates once, then styles anything untraceable as "unverified";
   - proposed inputs stay labelled forever (founder / import / template default / benchmark / web research / AI estimate), and every pack lists AI-proposed inputs the founder hasn't kept;
   - definitions travel with numbers: the AI won't compare ARPOB with a room tariff, or logo churn with revenue churn, without converting;
   - read-back after writes: after a bulk change the AI re-reads two or three key outputs and checks them against the intent;
   - no silent zeros or defaults (explicit null vs 0, typed errors to every caller);
   - `expect_count`: the AI states how many items it expects a selector to match; a mismatch still applies (no gate) but is flagged at the top of the change card ("You said 3 sales hires; I found 4 and moved all 4. Undo, or say 'only the first three'").
8. **Deterministic first, LLM second.** Question order, number parsing, selector expansion, detectors, fix simulation, ranking and the numeric verifier are plain, tested code. The LLM handles language: understanding the founder, writing explanations and composing operation programs. That keeps cost down, makes behaviour testable, and suits a one-engineer team, because Claude writes and tests deterministic code reliably.
9. **MCP first.** The MCP server ships at Alpha-0 (week 4), before any screen, so the founder's own Claude dogfoods every tool at no inference cost and the tool contracts are right before the in-app chat is built on them.

### 7.2 The six co-pilot modes

One Claude tool loop over **one tool registry** (the same registry MCP exposes). A mode is a state of the conversation, not a separate bot `[rev3-ai-copilot §3]`.

| Mode | What it does | How | Model route |
|---|---|---|---|
| **1. Interview** | Builds the model by asking one short question at a time; first number fast (**runway after 3 answers** for SaaS; **funding need after 5** for hospitals); readiness meter L1 snapshot → L2 working model → L3 investor or bank draft | Each template ships an **interview plan** (question nodes as data: question in English and Bangla, targets, unit, sanity range, proxy question, `propose_from`). The engine picks the next question by **value of information**: importance × sensitivity (finite-difference recompute on the key metric) × uncertainty. Key metric: runway and cash low point (A); minimum DSCR, peak funding need and equity IRR (B). About 18 core questions for SaaS, 26 for hospitals, after 5 universal ones. Uploaded decks, Excel or quotations pre-fill answers with page references. "I don't know" offers: use a typical value, answer a simpler question, or decide later. "You decide the rest" bulk-proposes every open question in one change set | Deterministic picker + Haiku 5.5 parsing; Sonnet 5.5 for free-form or "why" answers |
| **2. Research and propose** | Proposes values the founder doesn't know, each with value, range (low/base/high), unit, definition, region fit, confidence, sources with access date and verbatim quote, why this value, and why it matters (from the engine's sensitivity) | Three tiers, cheapest first: **T1 curated benchmark library** (versioned, dated, `review_status`; seeded with ~40 SaaS and ~60 hospital entries re-sourced from the research); **T2 isolated web-research sub-agent** (Claude web search + web fetch with per-topic domain lists, verbatim-quote check, agreement scoring); **T3 derived or AI estimate**, always low confidence. A deterministic confidence rubric: high needs ≥ 2 independent sources ≤ 24 months old in the same region and definition. Proxy-region adjustments are shown as arithmetic computed by the engine ("ARPOB ₹39k × 1.30 BDT/INR ≈ ৳51k; divisional-city discount −15%, low confidence"). A kept web result can be promoted to the library | Library: no LLM or Haiku; web: Sonnet 5.5 sub-agent |
| **3. Bulk edit** | "Raise all salaries 10% from January, push the three sales hires back a quarter, put every USD vendor at 130 taka, cut marketing 20% in the downside" → 104 changes, one version, one card, one undo | The LLM writes a compact **operation program** of selectors (item, module, tags, dims, field, where, `exclude`) and transforms (set, scale, add, round, replace series, growth, ramp, clamp) with periods and `expect_count`. The bus expands it deterministically and applies it atomically | Haiku 5.5 for single edits and voice; Sonnet 5.5 for multi-step and bulk |
| **4. Suggestions and recommendations** (the key value) | **Led by "VC review" (persona A) and "Credit-officer review" (persona B)**, the main recommendations surface: (1) the ~10 questions this investor or bank will ask, each answered from cited model cells; (2) the 3 weakest assumptions, ranked by sensitivity × (1 − confidence); (3) the detectors that fire, each with a pre-simulated fix and Apply. Under it, a ranked "What I'd look at next" panel (top 5), refreshed after each change; new findings also appear inside change cards. **Meeting mode:** a typed or spoken what-if returns reconciled numbers in under 2 seconds on a separate scratch scenario, so the shared snapshot stays clean; "keep this" turns it into a named scenario. Success is measured by "the founder changed a decision or a pack after a recommendation", not by apply rate | **~25 detectors in code** (13 SaaS, 12 hospital, plus the 4 credit-appraisal detectors in §7.6) run on every recompute at zero AI cost (§7.6). Each finding has evidence (cited cells), severity and impact; each fix is an operation-program template whose parameters the engine solves by goal seek and simulates. Ranking = severity × impact × confidence ÷ effort, with a "why ranked #1" link. Dismissed findings resurface only if the evidence worsens. The LLM writes the explanation on demand and turns "do option 2 but only half" into operations. **Apply** runs the fix immediately with undo | Detectors in code; Sonnet 5.5 narrates |
| **5. Explain this number** | Lineage (2–3 levels with provenance badges), main drivers (sensitivity), why it changed (version diff with who and when), is it reasonable (bands and findings) | `explain_value` modes `lineage`, `drivers`, `change_history`. A click on a number opens the panel with no LLM call; the LLM is used only for questions | Sonnet 5.5, low effort |
| **6. MCP and REST** | The founder's own Claude (or a script) gets every power above | §7.4 | The founder pays inference |

A **deep build or review** ("build my model from this deck", "review this like a banker") routes to Opus 5.5 at high effort, set explicitly. The VC and credit-officer reviews reuse the detectors, sensitivity and explain machinery; the question banks per reviewer are data in the template (about 1–1.5 solo-weeks, built in weeks 21–25). Meeting mode needs no new engine work: it relies on the existing p95 < 1.5 s recompute plus a Haiku route.

### 7.3 Operation schema (summary)

- **Envelope:** `change_id`, `model_id`, `scenario`, `base_version`, `mode: apply | dry_run`, `idempotency_key`, `actor {type, user_id, client_name, agent_run_id, surface, origin_message_id}`, `intent_text`, `ops[]`.
- **Operation groups:** inputs (`set_input`, `set_inputs` with selector + transform, `set_series`, `set_provenance`); timing (`shift_timing`, `set_start`/`set_end`); structure (`add_items`, `set_formula`, `rename_item`, `move_item`, `map_account`); sub-ledgers (`add_positions`, `add_capex_items`, `set_facility`, `add_round`, `add_safe`, `set_bed_plan`, `set_ramp`, `add_service_line`); templates (`instantiate_template`, `apply_template_block`); interview (`answer_question`, which expands to ordinary input operations); scenarios; history (`undo`, `redo`, `revert_changeset`, `revert_agent_run`, `restore_version`, `publish_version`); outward (`share_link_create`, `share_link_revoke`, `export`), intent-bound; destructive (`delete_items`, soft).
- **Provenance on every written input:** `source` (user, import, template_default, benchmark, web_research, ai_estimate, derived), benchmark ID, citations with quote and `verbatim_checked`, range, confidence, rationale, `proposed_by_run`, and status (`ai_proposed` → `kept` when the founder edits or keeps it; keeping is optional, not a gate).
- **Receipt:** status (`applied | dry_run | rejected`), version, operations requested and expanded, grouped summary with count-mismatch flags, KPI deltas, new findings, identity status, undo handle, `state_changed`. **`rejected` happens only for correctness, never for permission:** unknown reference, unit mismatch, value outside a physical bound, or a stale base version that could not be re-applied.
- **Concurrency:** every write carries `base_version`; declarative operations on a stale base are re-applied on the latest version if they validate, otherwise "re-read and retry". The AI retries itself, so the founder never sees a conflict dialog for AI work.
- **MCP-client provenance rule:** values from the founder's own Claude that it researched must carry `source: web_research` with citations; the server rejects AI-originated values claiming `source: user` when no founder message is attached. That is a labelling rule, not a permission check.

### 7.4 MCP and REST: the founder's own Claude gets the same powers

**Endpoint:** remote, stateless Streamable HTTP on MCP spec 2026-07-28, built on the official TS SDK v2 (`@modelcontextprotocol/server`, a new server and transport per request), inside the Next.js app. **Auth:** OAuth 2.1 with PKCE for claude.ai, Claude Desktop and (later) ChatGPT; personal access tokens for Claude Code and scripts. Every tool has a `title` and `readOnlyHint` or `destructiveHint`; no catch-all tool.

**25 tools** (14 read, 10 write, 1 destructive) `[rev3-ai-copilot §10.1]`:

| Group | Tools |
|---|---|
| Read the model | `list_models`, `get_model_outline`, `query_values`, `get_statements`, `get_metrics`, `explain_value`, `compare`, `get_history`, `list_templates` / `get_template`, `get_formula_reference` |
| What if (read-only) | `simulate_changes` (dry run, nothing saved) |
| Interview, research, advice (read) | `get_interview` (state, next questions, readiness), `search_benchmarks` (library), `list_suggestions` (ranked findings + simulated fixes) |
| Write | `create_model`, `answer_questions`, `apply_changes` (any batch, selectors, `dry_run` mode), `propose_values` (library or web research; metered when Finioo runs the web step), `apply_suggestion`, `manage_scenarios`, `undo_changes` (undo, redo, revert change set, **revert agent run**, restore version), `publish_version` |
| Outward (intent-bound) | `share_model` (create, revoke, list links; `openWorldHint`), `export_model` (xlsx, pdf, json; investor, feasibility or assumption-book pack; short-lived link, logged) |
| Destructive | `delete_items` (soft delete, 30-day trash; `destructiveHint: true`) |

**Resources:** model outline, assumption book, operation schema, formula language, benchmark entries, template interview plans. **Prompts (canonical list; F-15 and §9.3 use these names):** `build_saas_model`, `fundraising_readiness`, `investor_update`, `hospital_feasibility`, `feasibility_pack_draft`, `vc_review`, `credit_officer_review`, `fill_open_questions`, `weekly_review`. No prompt is called "bank pack" until the CA trigger (§6.5). Plus `llms.txt` and `skill.md` for agent onboarding.

**Delivery order:** **Alpha-0 (week 4), 13 core tools over PAT:** `list_models`, `get_model_outline`, `query_values`, `get_statements`, `get_metrics`, `explain_value`, `get_history`, `list_templates` / `get_template`, `create_model`, `apply_changes`, `undo_changes`, `get_interview`, `answer_questions` (identity checks come back inside every receipt and `get_statements`; there is no separate checks tool). **Alpha-1 (week 6), 8 more:** `simulate_changes`, `compare`, `get_formula_reference`, `search_benchmarks`, `propose_values`, `list_suggestions`, `apply_suggestion`, `manage_scenarios`, and OAuth. **Beta (weeks 26–28), the last 4:** `publish_version`, `share_model`, `export_model`, `delete_items`. The lean plan's 16-tool list is the Alpha subset of this registry.

**Client prompts are the client's setting.** Claude asks before running tools it treats as writes, depending on the founder's client settings. Finioo adds no gate of its own; a founder who wants no prompts sets the tools to "always allow" in their Claude client.

**Least privilege without gates:** tokens are scoped to the founder's own workspaces; reads are paginated and minimal; connected-apps page with revoke; per-tool rate limits (60/min/tool reference); a connector note warns against combining Finioo with outbound email connectors in the same Claude. Money-moving and email-sending tools do not exist. Whether the Claude Connectors Directory accepts share and export tools is UNVERIFIED (no rule against them was found).

**REST:** the same schemas under `/api/v1/` in kebab-case (`/api/v1/models/{id}/changes`, `/value-proposals`, `/suggestions`, `/share-links`, `/exports`…), with the house response envelope from `CLAUDE.md` and the receipt in `data`. It is generated from the same registry and ships last (beta), as a thin layer.

### 7.5 Prompt-injection defences (architecture, not approvals)

With no human approval between reading and writing, injection is the main cost of "no gates" `[rev3-ai-copilot §11]`. Sources: web pages read during research; poisoned numbers with no instructions (an SEO page claiming 92% hospital occupancy); uploaded documents; model text returned to the founder's own Claude when it also holds other connectors; proactive runs.

| Control | Detail |
|---|---|
| **Isolated research sub-agent** | A separate Claude call with only web search and web fetch: **no Finioo write tools, no model data** (it receives only the driver definition, unit, region and size band) and no outbound channel except its typed answer. This breaks the "lethal trifecta" (Willison) |
| **Typed output only** | Proposals return through structured output (value, unit, range, URL, quote); strings length-capped and stripped of control characters |
| **Verbatim-quote check** | Code confirms each quote appears on the fetched page and its number matches the proposed value after unit normalisation; otherwise the proposal is dropped |
| **Domain lists per topic** | Allow-lists where possible (Bangladesh Bank, BBS, NBR, stock exchanges and annual reports, ICRA, CRISIL, health directorates, known SaaS benchmark publishers); a block-list for content farms |
| **Plausibility and agreement** | Values outside the library band raise a finding; high confidence needs two independent domains |
| **Segregate and label** | Untrusted text (web, imports, labels, notes) only appears in fields marked `untrusted_text`, never in tool descriptions or system prompts; operator context goes in mid-conversation system messages |
| **Imports become values, not instructions** | Document extraction returns candidate values with page references through structured output; text is never executed as a request |
| **Intent binding** | §7.1 #6: scope-limited writes in turns that consumed untrusted text; outward actions run when the founder's own message asks for them, with the target taken from that message, never from web or imported text; proactive mode read-only |
| **Adversarial tests in CI** | ~50 injection cases at first; 0 out-of-scope writes and 0 unrequested share, export or delete |

**Residual risk, stated plainly:** a clever injection or a poisoned benchmark can still put a wrong *value* within an allowed scope. Badges, ranges, quotes, plausibility findings, the "AI-proposed, not kept" list in every pack, and undo limit the damage but cannot remove it. Once a link is opened or an export downloaded, revoking stops further access but cannot un-share what was seen. Finioo cannot control the founder's own AI client beyond what it returns.

### 7.6 The detector catalogue (V1, ~25, plus 4 credit-appraisal detectors)

`[rev3-ai-copilot §7.2; rev3-founder-personas-parity §4.3]`. Thresholds marked UNVERIFIED are labelled as heuristics in the product.

| Persona A (SaaS) | Fires when | Persona B (hospital) | Fires when |
|---|---|---|---|
| A-RUNWAY | Runway < 12 months (critical), < 18 (warning) | B-DSCR | DSCR below the threshold in any year (default 1.20, UNVERIFIED); < 1.0 critical |
| A-RAISE-TIMING | Raise-by date (cash-zero minus ~6–9 months, heuristic) is within 3 months or past | B-FUNDING-GAP | Cost of project > means of finance |
| A-ROUND-SIZE | Planned round gives < 18 months of runway | B-EQUITY-CALL | Sponsor equity call in a quarter exceeds stated capacity |
| A-DEFAULT-ALIVE | Not profitable before cash runs out at current growth (Paul Graham's test) | B-BREAKEVEN | Cash break-even occupancy (incl. debt service) > projected occupancy |
| A-CAC-PAYBACK | Payback > 18 months (median 16, secondary source, UNVERIFIED) | B-RAMP-OPTIMISM | Year-1 greenfield occupancy > 55% |
| A-LTV-CAC | GM-adjusted LTV:CAC < 3 (heuristic) | B-STEADY-OCC | Steady-state occupancy > 85% (warning), > 95% (error) |
| A-BURN-MULTIPLE | Net burn ÷ net new ARR > 2 | B-CAPEX-BAND | Capex per bed outside ৳0.8–3.0 crore |
| A-CHURN | Monthly churn above the segment band | B-IDC-DELAY | IDC material and no delay scenario |
| A-GROSS-MARGIN | < 65% | B-FX-EQUIP | Imported equipment with no FX path, or FX +10% breaks DSCR |
| A-PRICING | ARPA below the category band, or price unchanged > 18 months | B-MIN-TAX | Minimum tax binds while accounts show losses (information) |
| A-HIRE-TIMING | Hiring outpaces revenue | B-TERMINAL | > 50% of equity value from terminal value |
| A-FX | USD revenue with BDT costs and no FX scenario | B-STAFF-RATIO / B-ARPOB-BAND | Nurse coverage below ratio; ARPOB > 30% above the region band |
| A-DILUTION / A-POOL | Founder ownership below a set floor; pool smaller than planned grants | B-LEVERAGE / B-SECURITY | D/E above the cap (default 70:30, UNVERIFIED as a bank norm); security coverage below the bank's stated minimum |
| | | B-RATE-SHOCK / B-LICENCE | DSCR fails under +300 bps; a licence or permit milestone falls after the planned construction start |

Each detector has golden tests on fixtures. Example output (persona B): *"DSCR is below 1.2× in years 1–4 under the local definition. Options ranked: phase beds 150 → 250, 4-year grace, DSRA of 2 quarters, raise equity to 45%. Applying the first three gives a minimum of about 1.2×. [Apply as scenario]"* (numbers from the illustrative `seg-healthcare §9.7` run; behaviour, not benchmarks).

### 7.7 Voice: push-to-talk into the chat (beta)

- Hold **Option/Alt alone ≥ 200 ms** in the focused tab; release to send; Esc cancels; any other key during the hold cancels (so Alt shortcuts and Bangla keyboard layouts keep working); remappable; toggle mode for accessibility; a hold button on mobile. A desktop global hotkey is V1.x.
- Pipeline: **batch** transcription on release behind an `SttProvider` interface → **deterministic Bangla/English number normaliser** (লাখ = 1e5, কোটি = 1e7, দেড় = 1.5, আড়াই = 2.5, সাড়ে X = X + 0.5, Bangla digits, months, FY; shared with typed chat) → entity resolution against bilingual labels → the same agent loop → **applied** (decision 3) → the interpreted text in large type plus the change card and a one-line spoken or written summary → "undo" by voice ("আগেরটা ফিরিয়ে দাও"). A setting allows "review before send".
- **STT choice:** a 1-day check on ~50–120 utterances from 5–10 speakers (Bangla, English, Banglish, numerals). Candidates: ElevenLabs Scribe v2, Soniox, Deepgram Nova-3 (prices not re-verified on 2026-10-20). Pass bar: numeric exactness ≥ 95% after normalisation; vendor DPA, training opt-out and no audio retention are pass/fail. Audio is not stored.
- English voice is first; Bangla and Banglish are beta. Global founders get the English path with no Bangla components loaded. Whether custom MCP connectors work in Claude's own voice mode is UNVERIFIED; test it once MCP is live.

### 7.8 Architecture diagram

(Validated with the Mermaid validator on 2026-10-20.)

```mermaid
flowchart TB
  subgraph Surfaces["Surfaces: every one produces typed operations"]
    UI["Web app<br/>assumption cards, statements, suggestions panel"]
    CHAT["Finioo AI dock<br/>in-app chat"]
    PTT["Push-to-talk<br/>hold Option/Alt, EN + Bangla"]
    EXT["Founder's own Claude via MCP<br/>25 tools"]
    API["REST API + tokens"]
  end

  subgraph Copilot["Co-pilot (writes inputs, never outputs)"]
    NORM["Number + unit normaliser<br/>lakh, crore, Bangla digits"]
    QE["Interview engine<br/>value of information"]
    AG["Agent loop<br/>Haiku / Sonnet / Opus routing<br/>numeric verifier, intent binding"]
    RS["Research sub-agent<br/>web search + fetch only"]
  end

  subgraph Core["Finioo core (TypeScript, one Next.js app)"]
    BUS["applyChanges()<br/>validate, expand selectors, apply,<br/>recompute, identities, commit, receipt"]
    ENG["@finioo/engine<br/>driver graph, DSL, ledger, statements"]
    DET["Detectors + fixes<br/>~25 rules, goal seek"]
    LIB["Benchmark library"]
    VER["Versions<br/>undo, revert by AI run, attribution"]
  end

  subgraph Data["Supabase (Singapore)"]
    PG[("Postgres + RLS")]
    ST[("Storage: uploads, exports")]
  end

  PTT --> NORM --> AG
  CHAT --> AG
  AG --> QE
  AG --> RS
  RS -->|typed proposals only| AG
  AG --> BUS
  UI --> BUS
  EXT --> MCP["/api/mcp<br/>OAuth 2.1 or PAT"] --> BUS
  API --> BUS
  BUS --> ENG --> DET
  QE --> LIB
  DET --> AG
  BUS --> VER --> PG
  ENG --> ST
```

### 7.9 Stack (recommended for a solo build)

`[rev3-lean-scope-solo-ai §3.3]`

| Layer | Choice | Why |
|---|---|---|
| Language | **TypeScript everywhere** (strict); Python only offline for golden-model oracles | One codebase Claude Code can grep end to end |
| App | **Next.js 16 App Router + React 19** on **Vercel Pro**, functions in **sin1** (Singapore) | PoC stack; one deployable; 800 s max function duration on Pro |
| UI | Tailwind 4 + shadcn/ui; Recharts; Glide Data Grid for statements | Components live in the repo |
| Schemas | Zod 4 → JSON Schema for MCP and Claude tools | One definition per operation and tool |
| Engine | `@finioo/engine`, pure TS, no I/O; Node and a browser Web Worker | Isomorphic; instant previews |
| Data and auth | **Supabase** (Postgres + RLS, Auth with email magic link and Google, Storage) in ap-southeast-1 | Managed backups; RLS reads `auth.uid()`; Mumbai is an alternative region |
| MCP auth | **Supabase OAuth 2.1 server**; fallback **WorkOS AuthKit**. A 2-day spike in week 5 decides: Supabase's docs don't mention CIMD or audience-bound tokens, which the MCP spec wants (UNVERIFIED whether it can be enforced via a token hook) | §11 E3 |
| LLM | Anthropic API, first party: Sonnet 5.5 default, Haiku 5.5 for voice and single edits, Opus 5.5 for builds and deep reviews; server-side web search and web fetch. Model IDs pinned; an eval run gates any model swap | The web-search tool is not on Amazon Bedrock `[rev3-founder-personas-parity W15]` |
| STT | `SttProvider` (ElevenLabs Scribe v2 first; Soniox challenger) | Batch on key release |
| Exports | ExcelJS; @react-pdf/renderer | Pure JS in a Vercel function |
| Ops | Sentry; PostHog or Vercel Analytics (IDs and counts only, never model values); Resend; GitHub Actions | Free tiers cover alpha and beta |

**Dropped from revision 2:** Keycloak, AWS ECS/RDS/ElastiCache, Redis, Python and Java services, Textract, hash-chained event sourcing with stored inverses (replaced by a version table of operation batches with a full snapshot every 25 versions; a hash chain is a cheap V1.x add-on if lenders ask), branch merge semantics (scenarios are named override layers), ChangeSets as an approval object, the pending inbox and the policy engine. The Niramoy gateway, Keycloak and Java services stay with the other Celloscope products.

### 7.10 AI cost (live Anthropic prices, checked 2026-10-20)

Prices: Sonnet 5.5 $2 / $10 per MTok (cache read $0.10); Haiku 5.5 $0.10 / $0.50 (5× above 100K-token prompts, so Haiku calls stay stateless); Opus 5.5 $4 / $20; web search $10 per 1,000 searches; web fetch tokens only; Batch API −50% `[rev3-ai-copilot §13]`. Estimates below are the report's script-based estimates, not measurements, and exclude Bangla token inflation (to be measured in alpha).

| Action | Est. cost |
|---|---|
| SaaS interview, hybrid routing (deterministic picker + Haiku; ~5 Sonnet escalations) | ≈ $0.10 (≈ $0.58 all-Sonnet) |
| Hospital interview, hybrid | ≈ $0.27 (≈ $1.19 all-Sonnet) |
| One value researched on the web (3 searches + 2 fetches) | ≈ $0.16 |
| Bulk edit of 100 changes | ≈ $0.10 |
| Narrate the top 5 suggestions | ≈ $0.08 (detectors $0) |
| Explain a number | ≈ $0.03 |
| Full model build from a deck (Opus) / banker-style review | ≈ $1.69 / ≈ $0.94 |
| **Month, active SaaS founder** | **≈ $3–5** |
| **Month, active hospital founder** | **≈ $6–9** |
| Founder using their own Claude over MCP | ≈ $0 to Finioo, except metered web research Finioo runs |

Cost levers, in order: deterministic interview picker with Haiku parsing; library before web; detectors in code, narrated on demand; Opus only for builds and deep reviews; a 1-hour cache for the shared prefix; Batch API for digests; steer heavy users to their own Claude. Every token, search and STT second is metered in `ai_usage` from alpha, with a per-user monthly budget.

---

## 8. Core object model, V1 module map and non-functional requirements

### 8.1 Object model

This simplifies revision 2's model for a solo build `[rev3-lean-scope-solo-ai §3.5]`, while keeping the shape that later segments (advisors, CFOs) need: a workspace can hold many models, and every model carries its own entity settings.

**Conflict resolved: versions vs branches (revision 3).** Revision 2 used event-sourced branches with merge. Revision 3 uses:
- **Scenarios** as named override layers inside the model document (no merge semantics to build or test);
- **Versions** as gapless numbered states, one per operation batch, with a full snapshot every 25 versions and at every named version;
- **Named versions** as locked, hashed snapshots ("Seed model v1", "Bank submission v3") that are never edited.

```
Workspace (owner; members: owner | editor | viewer; plan; AI and voice consent; connected apps and tokens)
 └─ Model (persona: saas | hospital | generic; template + version; purpose: raise | project | operate;
           functional + presentation currency; FY start month; framework: full IFRS | IFRS for SMEs;
           tax pack: BD estimate | generic; number format; engine_version; soft-deleted_at)
     ├─ Calendar & phases (monthly periods; FY labels; construction / commissioning tranches / ramp / steady state)
     ├─ Built-in lists (plan tiers, bed categories, roles, departments, payer classes)
     ├─ Modules → Drivers (inputs) & Line items (formulas)
     │     driver: slug, label_en/label_bn, type, unit, value spec (constant/series/growth/step/ramp/curve),
     │             range, provenance {source, benchmark_id, citations[], confidence, rationale, status}
     │     line item: slug, formula (DSL text + AST), account mapping, recognition policy, cash timing,
     │             VAT/tax treatment, flow|stock|rate
     ├─ Sub-ledgers: subscriptions/MRR; capacity × utilisation × yield; headcount (role placeholders);
     │     opex; capex (class, currency, landed-cost %, S-curve, phase, book + tax depreciation);
     │     debt (term loan, grace, repayment, IDC policy, overdraft, DSRA, DSCR definition);
     │     equity (share classes, holders, priced rounds, SAFEs, notes, option pool); tax; working capital
     ├─ Scenarios (base + named override layers; compare)
     ├─ Versions (op batch, actor, surface, client, agent_run_id, origin_message_id, intent, summary,
     │            engine_version; snapshot every 25) → Named versions (locked, output hash)
     ├─ Interview state (answered / open / skipped questions; readiness level)
     ├─ Findings (detector results; dismissed or snoozed state)
     ├─ Actuals (summary monthly lines: revenue, cost categories, cash, customers, MRR;
     │           hospital: capex spent, drawdowns, equity received, occupancy)
     ├─ Ledger (engine output) → Statements & Metrics (derived, recomputed, never stored as truth)
     └─ Outputs: packs (investor, feasibility draft, assumption book, deck numbers, updates), Excel,
                 share links (role, expiry, version pin, revoke) + open log
Cross-cutting:
 - Templates (structure, defaults with provenance, interview plan, detectors, default outputs)
 - Rule packs (BD estimate, generic; per-parameter source, status, verified_as_of, expiry)
 - Benchmark library (value/range, unit, definition, region, sector, size band, date, sources, licence, review_status)
 - Metric registry (one definition per KPI: formula, unit, aggregation, direction, bands, worked examples)
 - AI usage (tokens, searches, STT seconds, cost per workspace and surface)
 - Security events (sign-ins, token grants and revokes, exports, share-link creation and opens)
```

### 8.2 V1 module map

| Module | What it does | SaaS (A) | Hospital (B) | Generic | V1 depth |
|---|---|---|---|---|---|
| **Engine core** | DSL, graph, calendar/FY, units, lists, scenarios, explain, circularity solver, goal seek, sensitivity | ✔✔ | ✔✔ | ✔ | Full |
| **Posting and statements** | CoA, ~40 posting rules, P&L (by nature), balance sheet, direct + indirect cash flow, 19 identities, guardrails | ✔✔ | ✔✔ | ✔ | Full |
| **Opening position** | Manual opening balance sheet | ✔ | ◐ | ✔ | Manual (TB import V1.x) |
| **Revenue** | Subscriptions with deferred revenue and MRR bridge; capacity × utilisation × yield with ramps; unit sales and services; gross vs net | ✔✔ | ✔✔ | ✔ | Full |
| **Team** | Roles by date, salary by location, increments, on-cost, BD festival bonus toggle, ratio staffing | ✔ | ✔ | ✔ | Full (WPPF, PF, gratuity V1.x) |
| **Opex** | Fixed, step, % revenue, per unit, inflation, per-line currency | ✔ | ✔ | ✔ | Full |
| **Assets and construction** | Phases, capex classes, S-curve, simplified landed cost, book SL + BD tax WDV | ◐ | ✔✔ | ◐ | Full (full landed-cost builder V1.x) |
| **Debt** | Term loan (BDT), grace, equal principal or annuity, IDC by phase with policy toggle, overdraft, DSRA, DSCR (2 definitions), ICR, D/E; venture debt | ◐ | ✔✔ | ◐ | Full (FX loans, lock-up, sculpting V1.x) |
| **Equity and cap table** | Share ledger, priced rounds, post-money SAFEs, notes, pre/post-money pool, fully diluted, pro-forma round, 1x non-participating waterfall; sponsor equity-call schedule | ✔✔ | ✔ | ◐ | Full for seed (multi-series waterfall V1.x) |
| **Tax** | BD estimate pack (CIT, minimum tax + credit, loss pool, VAT per line, ITES toggle with expiry); generic pack | ✔ | ✔✔ | ✔ | Estimate badge until CA review |
| **Working capital** | AR days by payer class, AP, inventory | ✔ | ✔ | ✔ | Full |
| **Metrics and analysis** | Registry; SaaS pack; hospital pack; appraisal (IRR/XIRR, NPV, payback, MOIC, with/without terminal value, break-even occupancy); runway planner; use of funds / sources and uses; light valuation helper | ✔✔ | ✔✔ | ✔ | Full |
| **Co-pilot** | Interview, research and propose, bulk edits, ~25 detectors with fixes, explain, numeric verifier, intent binding | ✔✔ | ✔✔ | ✔ | Full |
| **Actuals** | Summary CSV/Excel import; plan vs actual; runway or construction re-forecast | ✔ | ✔ | ✔ | Light (connectors V1.x) |
| **Outputs** | Investor pack, feasibility pack (draft-watermarked), deck numbers, assumption book, investor/construction update, Excel (formatted values + check rows), JSON | ✔✔ | ✔✔ | ✔ | Full (driver-layer formulas, PPTX, DOCX V1.x) |
| **Sharing and history** | Named versions, share links with open log, history with attribution, undo, revert by AI run, 30-day trash, members (owner/editor/viewer) | ✔ | ✔ | ✔ | Full (comments V1.x) |
| **AI surfaces** | In-app chat, push-to-talk (beta), MCP (25 tools), REST, PATs, connected apps, metering | ✔ | ✔ | ✔ | Full |
| **Platform** | Supabase Auth (email, Google), RLS tenancy, consent, privacy and terms, lakh/crore and Bangla digits on output, telemetry, status page | ✔ | ✔ | ✔ | Full (full Bangla UI, phone OTP V1.x) |
| **Billing** | Metering from alpha; plans as data; one rail when decided | — | — | — | Designed in; rail open (§11) |

Legend: ✔✔ critical · ✔ required · ◐ partial.

### 8.3 Non-functional requirements and product telemetry (solo-sized)

| Area | V1 requirement |
|---|---|
| **Performance** | p95 recompute + preview < 1.5 s for the hospital golden model (≈ 5,000-line class); a 100-operation batch applies in < 1.5 s |
| **Low bandwidth** | Initial-load and time-to-interactive budgets tested on a throttled 3G profile; read-only share links cached; voice uploaded as Opus/WebM |
| **Accessibility** | Keyboard paths for building, editing and undoing; voice optional and remappable; WCAG 2.2 AA as the target for core flows |
| **Availability and recovery** | Supabase Pro daily backups; point-in-time recovery switched on at public V1; weekly encrypted `pg_dump` to a second provider; status page; uptime target 99.5% |
| **Support** | Email and WhatsApp, written-async first, two fixed call slots per week; accounting questions logged in the discrepancy register |
| **Security** | RLS on every table with the user's JWT (service key only in named admin jobs); cross-tenant tests through UI, MCP and agent tools in CI; Supabase advisors clean; OWASP ZAP baseline; Dependabot; a paid pentest when revenue allows |
| **Privacy** | AI-processing and voice consent at sign-up; privacy policy naming Anthropic and the STT vendor as processors; export-my-data and delete-account; audio not stored; no PHI; role placeholders for people. PDPA compliance window around May 2027 (derived, UNVERIFIED Act status), so consent ships before the first external beta user |
| **Bus factor** | Everything in git (code, migrations, specs, ADRs, runbook); vendor accounts on a company email with a second Celloscope admin; `CLAUDE.md` and `ARCHITECTURE.md` good enough for any engineer plus Claude Code to continue |
| **Telemetry** | **North Star:** snapshots shared and opened by a receiver (investor, co-investor, bank) per month. **Activation:** per persona (§3.2, §3.3). **AI quality:** recommendations that led the founder to change a decision or a pack (primary), recommendation apply rate, undo-after-AI rate, wrong-target writes, count-mismatch flags, citation faithfulness, voice re-say rate, cost per action by language. **Retention:** monthly updates sent; actuals uploaded. **Rule:** model values never go to the analytics vendor; events carry IDs and counts only |

---

## 9. V1 scope and roadmap (one engineer + Claude)

Sources: `[rev3-lean-scope-solo-ai §4–§8]` for the calendar and build order, `[rev3-ai-copilot §15]` for the co-pilot slices, `[rev3-accuracy-without-ca §8]` for the accuracy stages, `[rev3-founder-personas-parity §7.9]` for scope slices. **Revision 2's 8–9 engineer squad and its ~179 base / ~270 planning engineer-weeks are withdrawn.**

### 9.1 MoSCoW

| | Scope |
|---|---|
| **MUST (uncuttable)** | Engine + double-entry ledger + statements (direct and indirect CF) + 19 identities + guardrails; manual opening balances; calendar/FY; subscriptions, capacity × utilisation × yield (bed categories, departments), unit sales; team (with ratio staffing); opex; capex with phases (incl. licence milestones) and S-curve; term debt with grace, IDC by phase (policy toggle), overdraft, DSCR in two definitions, security coverage and D/E cap; equity with post-money SAFEs, pro-forma round and pool; sponsor equity calls; BD estimate and generic tax packs; working capital; metric registry, SaaS and hospital packs, appraisal, runway planner, use of funds; scenarios (incl. the +300 bps bank case), tornado, goal seek; SaaS Startup and Healthcare Project (hospital preset) templates; benchmark library; co-pilot (interview, research and propose with web research, bulk edits, detectors with Apply, VC/credit-officer review, meeting mode, explain, verifier, intent binding); summary actuals with AI mapping and the Stripe CSV preset, plan vs actual, the monthly "runway/DSCR moved" email; document and xlsx-values prefill (cuttable to deck/quotation PDFs only); investor pack, feasibility pack (draft-watermarked), assumption book, Excel (values + check rows), JSON; named versions, share links with open log and "what changed since the last share", history, undo, revert by AI run, trash; in-app chat; push-to-talk (beta); MCP (25 tools, OAuth + PAT); REST; metering and billing design-in; Supabase Auth; consent, privacy, terms and pack labels; accuracy page; NFRs (§8.3); golden-model, property, differential, mutation and eval CI |
| **MUST, cuttable** (V1-MUST rows that sit on the cut order, §9.5; first into V1.x if they slip) | Generic preset (item 1); clinic/diagnostic presets (2); build-from-deck and xlsx prefill beyond PDFs (3); light valuation helper (4); pricing-test recipe (5); 3 of the 4 free mini-tools, keeping the SAFE dilution calculator (6); convertible notes and the exit waterfall (7); 2-D table (8); DSRA (9); directory submissions (10); Bangla voice, then voice (11); simplified landed cost (12); members (13); investor-update drafting (14); deck numbers pack (15) |
| **COULD** (V1.x, ~3–6 months after launch) | QuickBooks/Xero and the Stripe live connection (first), returns per shareholder class (unless V-3 promotes it), Excel driver-layer formulas (unless V-2 promotes them), AI rebuild of an uploaded Excel model's structure, trial-balance import and historical years, SME/Trading template, FX-denominated loans, distribution lock-up, DSCR sculpting, full landed-cost builder, WPPF/PF/gratuity, AIT/TDS/VDS timing, Islamic labels, bank-specific presets (when 1–2 banks hand over templates; labelled draft until the CA trigger), comments and reviewer roles, investor/banker sandbox, proactive alerts and weekly digests, update distribution, full Bangla UI, phone OTP, MCP App widget, desktop global hotkey, Bangla text-to-speech, PPTX/DOCX, cohort engine, 13-week cash, accelerator seats, two-entity HoldCo/OpCo lite |
| **WON'T (V1)** | Advisor multi-client workspace, firm templates, white-label, partner-CA bundles (LATER, with the CA segment); approval gating of any kind (NEVER, by decision 3); consolidation; real-time co-editing; SSO/SCIM; SOC 2; bank feeds; data room or fundraising CRM; Monte Carlo; ML forecasting; native mobile apps; money-moving or email-sending AI tools; HIPAA/PHI |

### 9.2 Milestones

Week 1 starts Mon 2 Nov 2026. Capacity assumes 40–50 focused hours a week **on Finioo alone**, ~85% building before beta and ~70% during beta (the rest is founder interviews, paid pilots and partner support). The founder also sits inside a wider Celloscope organisation, so this allocation must be **confirmed in writing in week 1** (§11.0 4a); at 60% allocation, every date after Alpha-0 stretches by roughly 1.6×. Bangladesh holidays are budgeted: Victory Day 16 Dec; Shaheed Day 21 Feb; **Ramadan ≈ 8 Feb – 9 Mar 2027 at 80% capacity; Eid al-Fitr ≈ 10 Mar (week 19 off); Eid al-Adha ≈ 16–17 May (week 29 off)**. Lunar dates are approximate (UNVERIFIED).

| # | Milestone | Date | Who uses it | Exit criteria |
|---|---|---|---|---|
| M1 | **Alpha-0**: SaaS model over local/PAT MCP | Fri 27 Nov 2026 (wk 4) | The founder, from Claude Code | Founder builds a seed SaaS model (Finioo's or BetterHealth's plan) by interview in < 30 min; one call changes 100 inputs → 1 version → 1 revert; G1-core passes; 1,000 random models with 0 identity failures |
| M2 | **Alpha-1**: OAuth MCP in claude.ai, benchmarks, suggestions v0, read-only web viewer | Fri 11 Dec 2026 (wk 6) | + 3–5 friendly SaaS founders using their own Claude | claude.ai connector works end to end; 3 outside founders build a model; each gets ≥ 3 quantified recommendations; 0 cross-tenant reads; **re-baseline #1** |
| M3 | **Alpha-2**: hospital feasibility over MCP | Fri 22 Jan 2027 (wk 12) | + 1–2 hospital promoters, founder-assisted | G2-core passes (phased commissioning, IDC, grace loan, minimum tax); IDC solver converges on all fixtures; one real promoter's project run through Claude; **re-baseline #2** |
| M4a | **Closed beta, wave 1**: basic web app + in-app chat with library research and recommendations | Mon 22 Mar 2027 (wk 21) | 8–10 SaaS founders; 2–3 hospital promoters with founder support (self-serve hospital access waits for V-7: local comparables and 3–5 CFO/banker interviews) | Interview → model → recommendations in the browser for both personas; G1 full (with SAFE) and G2 full + R1 replay green; 80-prompt NL→ops eval ≥ 90% exact with 0 wrong-target writes |
| M4b | **Closed beta, wave 2**: self-serve onboarding, Home cockpits, history UI, packs v0, web research | Mon 26 Apr 2027 (wk 26) | 10–15 SaaS founders; 3–5 hospital promoters | First investor pack and feasibility pack generated on real partner models; injection suite 0 out-of-scope writes; differential and mutation suites running |
| M5 | **Public V1** | **Mon 2 Aug 2027 (wk 40), P50 internal target**; early option ≈ Mon 19 Jul 2027 (wk 38) with cut items 1–4; Mon 27 Sep 2027 (wk 48) with the cut order applied; **full-scope P80 ≈ Mon 6 Dec 2027 (wk 58)** (§9.5) | Public: global SaaS founders + Bangladeshi founders | §9.6 launch criteria |

An August launch also lands **after the FY2027-28 Finance Act takes effect (1 Jul 2027)**, so the BD estimate pack is current on day one. The **early option** is defined so that it doesn't ship an expired pack: SaaS and the generic tax pack go fully public, while the BD pack stays behind its estimate badge with the parameters that expire on 30 June flagged "pending FY2027-28 update" until the July refresh lands (CI allows that flag only in this state). Announce an external date only after M4b.

### 9.3 Week-by-week plan

Each line includes its tests. Weeks 1–6 are firm; later weeks are re-baselined at M2 and M3.

| Week(s) | Dates | Build | Accuracy and AI gates |
|---|---|---|---|
| 1 | 2–6 Nov | Repo, pnpm workspaces, strict TS, CI (typecheck, lint, test, coverage ≥ 90% on engine), `CLAUDE.md` agent rules, ADRs; `ENGINE_SPEC.md` v0; money type (integer minor units, ROUND half away); lakh/crore/Bangla parser; calendar/FY; DSL parser + LLM-readable errors (ADR: DSL limited to functions with Excel equivalents); graph evaluator. Founder: confirm time allocation (4a); start V-2 calls (3 VCs, 2 bankers, through week 4) | Kernel oracle vectors (Microsoft examples) start; golden #0 toy model |
| 2 | 9–13 Nov | Chart of accounts; posting rules; P&L, BS, indirect and direct CF; identity runner; fixed-point solver; revenue, opex, headcount, AR/AP, equity cash-in, generic tax sub-ledgers | H-1–H-4, H-12, H-13; fast-check properties (1,000 random models, 0 failures); Stryker set up |
| 3 | 16–20 Nov | Subscriptions with deferred revenue, MRR bridge; metric registry v0 + `METRICS.md`; scenario overrides; SaaS template v0 with interview plan | **S0 exit (~190 tests)**; G1-core spec signed; independent oracle built in a separate Claude session |
| 4 | 23–27 Nov | Model document, operations, `applyChanges`, versions, revert, revert by AI run; Supabase (Singapore) with RLS; MCP over PAT with the 13 core tools listed in §7.4; `build_saas_model` prompt; Vercel preview (sin1) | **M1 Alpha-0 (Fri 27 Nov)**; 100-op batch → 1 version; MCP Inspector clean; friction log |
| 5 | 30 Nov–4 Dec | **OAuth spike** (Supabase OAuth server vs WorkOS AuthKit; decide Fri 4 Dec); production deploy; benchmark library schema + ~40 SaaS entries; `search_benchmarks`, `propose_values` (library) | Cross-tenant test suite |
| 6 | 7–11 Dec | Detectors v0 (10 SaaS) + fix templates via goal seek + the remaining Alpha-1 tools (`simulate_changes`, `compare`, `get_formula_reference`, `list_suggestions`, `apply_suggestion`, `manage_scenarios`); read-only viewer (statements, KPIs, history, revert). V-2 result decides whether D-17 formulas are promoted | **S1 exit (~300 tests + op fuzzing)**; **M2 Alpha-1 (Fri 11 Dec)**; 80-prompt eval harness started; **re-baseline #1** |
| 7–8 | 14–25 Dec | Capex classes, phases, S-curve, simplified landed cost, book SL + BD tax WDV; term loan with grace, equal/annuity, overdraft; IDC by phase (both policies, circular) | Loan vectors (grace + equal principal; annuity) green; M9 policy-toggle test. Founder by week 8: V-4 bank answers; invoicing route for paid pilots (§11.0 6c-i) and IP/entity (6d) |
| 9–10 | 28 Dec–8 Jan | DSCR (two definitions), ICR, D/E with cap check, security coverage, DSRA; capacity × utilisation × yield with ramps by bed category (ward, cabin, ICU, NICU, CCU) and by department (OPD, IPD, OT, diagnostics, pharmacy); licence/permit milestones as phase dates; ratio staffing; doctor fees gross/net; sources = uses; sponsor equity calls | H-16; M8 gross/net test |
| 11–12 | 11–22 Jan | IRR/XIRR, NPV, payback, MOIC, with/without terminal value; break-even occupancy; BD estimate tax (minimum tax + credit, loss pool, VAT per line, ITES toggle); hospital benchmarks (~60, of which ~20 local data points with `review_status` as V-7 delivers them), 12 hospital detectors + 4 credit-appraisal detectors, the +300 bps bank-case scenario, hospital interview plan | H-17, H-18; **G2-core green**; **M3 Alpha-2 (Fri 22 Jan)**; **re-baseline #2** |
| 13–14 | 25 Jan–5 Feb | Share ledger; post-money SAFEs, notes; pro-forma round with pre/post-money pool; 1x non-participating waterfall; cap-table detectors; runway planner and use of funds | H-15; YC SAFE guide vectors; **G1 full (G1-GL + G1-BD, ~3,000 cells) = S2 exit** |
| 15–18 | 8 Feb–5 Mar (Ramadan, 80%) | Basic web app: auth UI, model list, assumption cards with source chips, statements grid, scenario compare, Checks panel; lakh/crore and Bangla digits on output | **G2 full** (both IDC policies, annuity variant), Bodmer exercise, **R1 Square Hospitals exact**, one Indian replay = **S3 exit (~560 tests + ~5,000 cells)** |
| 19 | 8–12 Mar | **Eid al-Fitr: off** | |
| 20 | 15–19 Mar | In-app chat (Sonnet loop over the same registry), citation chips + numeric verifier, change summary card, explain panel; consent, privacy, terms | 80-prompt NL→ops ≥ 90%, 0 wrong-target writes |
| 21 | **Mon 22 Mar** | **M4a Closed beta, wave 1** | |
| 21–25 | 22 Mar–23 Apr | Interview-first onboarding; Home cockpits; recommendations panel led by VC review / credit-officer review; meeting mode (scratch scenario, < 2 s); history UI with revert by AI run; web-research sub-agent (domain lists, verbatim check, intent binding); exports v0 (Excel values + check rows; PDF investor pack; feasibility pack, draft-watermarked); build-from-deck (Opus); tornado + 2-D table | Python N-version reference; Excel round-trip; injection suite (50 cases); citation-faithfulness eval |
| 26 | **Mon 26 Apr** | **M4b Closed beta, wave 2 (self-serve)** | Accuracy page v0 live |
| 26–28 | 26 Apr–14 May | Named/locked versions; share links with open log, revoke and "what changed since the last share"; members (incl. the promoter's CA editor seat); MCP `publish_version`, `share_model`, `export_model`, `delete_items`; REST layer | Rule pack ~25 records with expiry CI; Stryker on core |
| 29 | 17–21 May | **Eid al-Adha: off** | |
| 30 | 24–28 May | Push-to-talk voice (batch STT, normaliser, voice undo); 1-day STT check | Numeric exactness ≥ 95% after normalisation |
| 31–32 | 31 May–11 Jun | Summary actuals CSV/Excel with AI mapping and the Stripe CSV preset; plan vs actual; runway and construction re-forecast (construction update shaped to the bank's monthly progress report from V-4); AI-drafted investor and construction updates; monthly "runway or DSCR moved" email (cron + Resend, ~2 days) | ≥ 3 founders send a real update from Finioo |
| 33–34 | 14–25 Jun | Deck numbers pack; light valuation helper; Generic preset; clinic and diagnostic presets; document-upload prefill (decks, quotations, xlsx values, bank-statement PDF); free mini-tools (runway, SAFE dilution, DSCR/EMI, break-even occupancy) | **S4 exit (~700 tests; 14 clean nightly differentials; 0 surviving domain mutants)** |
| 35–37 | 28 Jun–16 Jul | FY2027-28 rule-pack update (after 1 Jul); web polish, mobile read, accessibility basics; security pass (advisors, ZAP, RLS suite); accuracy page polished for launch (complete since S4 exit); status page; ChatGPT connector check; MCP Registry and Claude directory submissions; billing rail if decided (~1 week) | ≥ 2 hospital feasibility packs reviewed by a banker or a promoter's CA |
| 38–39 | 19–30 Jul | Buffer and hardening | NL→ops ≥ 95% on ~200 prompts; ≥ 60% of partners built a complete model without help |
| 40 | **Mon 2 Aug** | **M5 Public V1 (P50)** | PITR on |

### 9.4 Build order and critical path

```
Engine spec ─► kernel (S0) ─► ledger + statements (S1) ─► SaaS modules ─► G1-core ─► ops + versions ─► MCP (Alpha-0)
                                                                                 └─► OAuth spike ─► Alpha-1
Hospital modules (capex ─► debt + IDC ─► C×U×Y ─► returns + BD tax) ─► G2-core (Alpha-2)
Equity + SAFE ─► G1 full ─┐
G2 full + replays ────────┼─► web app ─► in-app chat ─► Beta wave 1 ─► onboarding, packs, research ─► Beta wave 2
Detectors + benchmarks ───┘                                   └─► sharing, voice, actuals loop ─► launch prep ─► V1
```

**Rules:**
1. **The engine comes before anything that persists**, and tests come before engine code. A UI on a wrong engine is wasted (the PoC's lesson `[01 §11]`).
2. **MCP before the web app.** Claude *is* the UI for the first 20 weeks; the same tools then power the in-app chat.
3. **SaaS before hospital.** Smaller (no capex, debt or IDC), the founder's own domain, dogfoodable on Finioo's and BetterHealth's plans.
4. **No template ships before its golden model passes.**
5. **No BD rule pack ships without its status badge**; a CA review raises the status but is not a precondition (§6.5).
6. **Voice is never on the critical path.**

### 9.5 Effort, reconciliation of estimates, and the cut order

**Four reports, four estimates:**

| Source | Estimate | What it covers |
|---|---|---|
| `rev3-lean-scope-solo-ai §5.2` | **~28.4 solo build-weeks** to Mon 2 Aug 2027, incl. ~1.85 weeks buffer | Whole V1 against a calendar, assuming 3–5× AI leverage on UI and integrations and 1.5–2× on engine and accounting |
| `rev3-ai-copilot §15` | **~19.5 focused weeks** (~25 with a 1.3× buffer) for the co-pilot alone; an 11–12 week minimum cut | Co-pilot on top of the engine |
| `rev3-accuracy-without-ca §8` | S0–S4 over ~24 weeks of engine work, with accuracy ~35–40% of engine effort | Engine and accuracy track |
| `rev3-founder-personas-parity §7.9` | **~110–150 weeks** if every V1-MUST row is taken at face value (S ≈ 0.5, M ≈ 2, L ≈ 5 weeks) | Deliberately conservative row sizes |

**CPO read.** The lean plan is the plan of record because it is the only one that fits the whole scope to a calendar. But the co-pilot report sizes the AI layer at roughly 3–4× what the lean plan allocates to the same features, and the parity sizes are far higher still. Weeks 1–4 alone hold the kernel, ledger, three statements with both cash-flow methods, subscriptions, the metric registry, the SaaS template, the operation bus, versions, Supabase RLS and 13 MCP tools, while the founder reads every line of engine code. So:
- **Mon 2 Aug 2027 is the internal P50 target, valid only if week-6 velocity matches the lean plan's leverage assumption** and the founder's allocation is ~100% (4a).
- **The P80 is restated.** Revision 3 first set it at P50 + 8 weeks, which does not reflect a 3–4× disagreement on the AI layer. If the co-pilot estimate is right (~19.5 focused weeks vs the lean plan's ~5–6), the gap is ~14 solo-weeks, or ~16–20 calendar weeks at beta capacity. **Full-scope P80 ≈ Mon 6 Dec 2027 (week 58)** (judgement, not measurement). **Mon 27 Sep 2027 (week 48) remains the date with the cut order applied**, and Plan S below is the response if even that looks unlikely at week 12.
- **The critique additions of this edit** (VC/credit-officer review and meeting mode ~1–1.5 weeks; credit-appraisal items in the hospital template ~1 week; xlsx-values prefill, AI actuals mapping and the Stripe CSV preset ~0.5–1 week; the monthly email ~2 days) add about **3–3.5 solo-weeks**. They are funded by taking cut items 5 and 6 (pricing-test recipe, 3 of 4 mini-tools; ~1.5 weeks) up front if re-baseline #1 shows no slack, plus the ~1.85-week buffer. That leaves P50 with no buffer, which is another reason the P80 and Plan S matter.
- **Re-baseline at M2 (week 6) and M3 (week 12)** from measured velocity (operations, tests and features shipped per week). If a stage overruns by more than 2 weeks, apply the cut order rather than moving the date twice.
- **Weeks 1–4 are the most aggressive part** (~3.8 solo-weeks of engine, ledger, SaaS and MCP). If Alpha-0 slips up to a week, shrink Alpha-1's viewer to statements and history; don't move M2.
- **What one engineer + Claude cannot speed up:** defining correct accounting, building independent golden models, reviewing AI evaluation failures and talking to founders. These are the founder's own hours and set the pace `[rev3-founder-personas-parity §7.9]`.

**Pre-committed cut order** (merged from the parity report and the lean plan; applied in order whenever a milestone slips by more than 2 weeks):
1. Generic business preset (A-13).
2. Clinic and diagnostic presets: ship the hospital preset only.
3. Build-from-deck and xlsx-values prefill (D-7 beyond deck and quotation PDFs); interview-led building stays.
4. Light valuation helper (C-9), replaced by the AI's researched comparables in chat.
   *(Items 1–4 ≈ 2.5–3 solo-weeks: this is the "early option", ≈ Mon 19 Jul 2027 (week 38), defined in §9.2 so that it never ships an expired BD pack.)*
5. Pricing-test recipe (C-11); the AI still runs price scenarios in chat.
6. Three of the four free mini-tools; the SAFE dilution calculator stays.
7. Convertible notes and the exit waterfall; post-money SAFE and the pro-forma round stay.
8. 2-D sensitivity table; the tornado stays.
9. DSRA; the DSCR recommendation then lists it as "not modelled yet".
10. MCP Registry, Claude and ChatGPT directory submissions: after launch.
11. Bangla/Banglish voice; English voice beta and the typed Bangla number normaliser stay. Then voice entirely (MCP users can still speak through Claude's own voice mode if custom connectors work there, UNVERIFIED). Cutting voice entirely delays a decision-3 surface, so it is the founder's call at that point.
12. Simplified landed cost: manual all-in equipment cost.
13. Workspace members: single-user workspaces plus share links; the promoter's CA then reviews through the "send to my CA" link instead of an editor seat.
14. Investor-update drafting; plan vs actual and the monthly email stay.
15. Deck numbers pack (D-15); charts stay exportable from Results.
16. If still late: **move the date or switch to Plan S. Never cut** identities, golden models and oracles, undo/revert/attribution, RLS, provenance on AI-proposed values, the interview, research and recommendations (including the VC/credit-officer review), chat, or MCP and REST with full powers.

**Plan S (staged public release), the pre-committed fallback.** Triggered at re-baseline #2 (week 12) if measured velocity is more than ~25% behind the lean plan, or the founder's allocation is well below full time:
- **Public, paid V1 for SaaS founders around M4b (week 26–28, late April to mid-May 2027):** slice 1 of §4.6.9 plus packs, sharing and the actuals loop (about 35 V1-MUST rows), on the generic and BD estimate tax packs. The billing decision (6c) moves forward to week 20.
- **Hospital promoters stay first customers but are served founder-assisted** on the same engine: the founder runs the model with the promoter over MCP and the web app, sold as the paid "done-with-you feasibility" pilot (§10.2). **Self-serve hospital follows in V1.1** at about the original P50 date.
- Decision 2 is unchanged: both personas are served from the first paid month; only the self-serve date for persona B moves.

### 9.6 Launch criteria and re-plan points (founder to confirm, §11)

**Public V1 launch criteria:** G1, G2 and R1 exact in CI; differential and mutation suites clean; accuracy page published; feasibility exports watermarked; NL→ops ≥ 95% on ~200 prompts with 0 wrong-target writes; injection suite clean; p95 recompute + preview < 1.5 s; ZAP and RLS suites clean; status page live; PITR on; privacy, terms and consent live.

**Re-plan points (solo-sized replacements for revision 2's kill criteria):**
Each check counts **payments or signed commitments at the tested price** (a letter of intent or a commitment to pay at launch), not "would you pay" answers. Actual charging needs the narrow invoicing route (6c-i) and IP/entity (6d) by week 8, and a PI quote before the first paid hospital pilot (§6.6); until then, signed commitments count.
- **Week 6 (M2):** fewer than 3 outside founders build a model, or none changed a decision after a recommendation → rework the interview and detectors before starting the hospital modules.
- **Week 12 (M3):** fewer than 3 SaaS founders paid for or committed to a founder-assisted investor model or a Raise Pack → revisit persona A's offer and price. No hospital promoter willing to run a real project → keep persona B but shift it to founder-assisted only; push SaaS harder. Velocity check → Plan S (§9.5).
- **Week 20:** no hospital promoter paid for or signed a commitment to a done-with-you feasibility at the tested price → revisit persona B's offer and price before building its self-serve surfaces.
- **Week 26 (M4b):** fewer than 5 founders paid or committed at the tested price, or no hospital promoter signing a letter of intent or a commitment to pay at launch at the tested price → revisit pricing and the persona weighting before launch spend.
- **Six months after public V1 (Feb 2028):** below the paid-account target the founder sets in §10.5 → re-plan scope, pricing or the next segment (CA firms are the natural next channel).

---

## 10. Business model for Finioo itself

### 10.1 Market reality (founder-first)

Revision 2 sized the market for CA firms and loan modelers (V1-served Bangladesh Year-3 ARR ~৳3.1 Cr). With founders as the beachhead, the picture changes `[seg-market-bd §12, rev3-founder-personas-parity §6]`:

| Market | Signal | Who pays, in what currency | Needs international billing? |
|---|---|---|---|
| **Global English-speaking SaaS founders** | Large: global founders-and-advisors SAM ~$450M (soft; includes advisors, who are not V1; a founders-only SAM was not computed) `[seg-market-bd §12]`; AI plan generators show demand at $0–145/month | Persona A, USD | **Yes** |
| **Bangladeshi SaaS founders** | Small: 6 deals in H1 2026, 0% domestic money; mostly bootstrapped or raising abroad | Persona A, BDT (low WTP) or USD | Partly |
| **Bangladeshi hospital, clinic and diagnostic projects** | ~17K registered private facilities (installed base); greenfield and expansion projects per year **UNVERIFIED** (tens to low hundreds) | Persona B, BDT, high value per project | No |
| **South Asia hospital projects (India first)** | Consultant- and Excel-led; no SaaS found | Persona B, INR | Yes, plus an India tax pack (LATER) |

**Illustrative Year-3 revenue arithmetic** (hypotheses for the founder to replace after V-1 and V-3; not a forecast):

| Line | Accounts | Price (annual) | ARR |
|---|---|---|---|
| BD hospital/clinic/diagnostic project licences | 40 | ৳1,00,000 | ৳0.40 Cr |
| BD construction/operate subscriptions | 30 | ৳6,000 × 12 | ৳0.22 Cr |
| BD SaaS founders (Founder plan or Raise Pack) | 150 | ৳15,000 | ৳0.23 Cr |
| **BD subtotal** | | | **≈ ৳0.85 Cr (≈ $69K)** |
| Global SaaS founders (needs international billing) | 500 | ≈ $400 | ≈ $200K (≈ ৳2.5 Cr) |

**Honest read.** On Bangladeshi billing alone, founder revenue in year 3 is likely **under ৳1 Cr**: enough to cover a solo product's running costs (§10.3) but not a venture-scale business. **The main upside is persona A paying in USD**, which needs an international billing route (§11). The founder's cost base is now tiny compared with revision 2 (one engineer and ~$100–450/month of infrastructure instead of ~13 FTE), so the break-even bar is far lower. Later segments (CA firms LATER, mid-market FP&A in V2) remain the larger Bangladeshi pools.

### 10.2 Pricing and packaging (hypotheses to validate in V-1 and V-3)

**Principles:**
1. **Priced per model or project, not per seat.** Unlimited free viewers (investors, co-investors, bankers).
2. **Every paid plan has the full engine and co-pilot.** Plans differ by models, horizon, outputs and included AI usage.
3. **Bring your own AI on every plan, as a cost saving, not a free way to get the whole product.** A founder who connects their own Claude over MCP pays their own inference. Every surface has the same powers on every plan (decision 3); plans differ by quotas and outputs, never by approval steps. Without this, a global founder with Claude Pro could run the interview, research, suggestions, bulk edits, export and share for free over MCP and never upgrade (revision-3 critique). So Free carries a monthly write quota on every surface, including MCP, and watermarked outputs only.
4. **Metered AI with a monthly allowance**, sized from §7.10 costs (≈ $3–5 per active SaaS founder, ≈ $6–9 per hospital founder), with top-ups. Exact allowances are set after measuring tokens per action by language in alpha.
5. **Episodic jobs get time-boxed packs**: a Raise Pack (persona A) and a Project licence (persona B). Bangladesh defaults to annual or one-off prepay, because MFS can't auto-debit reliably.

| Plan | Who | Global (USD) | Bangladesh (BDT, ex-VAT) | Includes |
|---|---|---|---|---|
| **Free** | Curious founders; anyone using their own Claude | $0 | ৳0 | 1 model, 3-year horizon, statements, cap table and SAFE preview; **the same powers on every surface (chat, voice, MCP) within a monthly write quota** (e.g. ~30 write batches; a hypothesis to tune in beta); small in-app AI allowance; **watermarked PDF only** (no Excel); one watermarked share link without the open log; free mini-tools |
| **Founder** | Persona A, operating or raising | **$39/month or $390/year** (test $29–59) | **৳1,500/month or ৳15,000/year** (test ৳1–2K) | 3 models, 5-year horizon, writes on every surface within fair use (BYO-AI saves the AI allowance), cap table and SAFEs with exports, VC review, unwatermarked investor pack, PDF and Excel, share links with the open log, monthly update and email, actuals, members, voice, monthly AI allowance |
| **Raise Pack** | Persona A around a raise | **$199 for 6 months** (test $149–299) | **৳19,900 for 6 months** (test ৳15–25K) | Founder features for one model + extra AI allowance for research and builds. **Converts to the Founder plan at the end with the monthly update loop already set up**, so the round closing is not the end of the account |
| **Project licence** | Persona B, one project | Not offered globally in V1 | **৳1,00,000 for 12 months** (test ৳75K–1.5 lakh) | One project model, 15-year horizon, all hospital features, credit-officer review, feasibility pack (draft), investor pack, unlimited viewers, **a free editor seat for the promoter's own CA or consultant**, larger AI allowance |
| **Construction & operate** | Persona B after the licence | — | **৳6,000/month** (test ৳4–8K) | Monthly construction or operating update loop, actuals, re-forecast, shaped to the documents the bank demands (drawdown requests, the monthly progress report; format confirmed in V-4) |
| **Founder-assisted pilots** (before and during beta; invoiced manually) | Early persona A and B customers | **Investor model, founder-assisted: $299** | **৳25,000** (SaaS); **done-with-you feasibility: ৳1–3 lakh** (hospital, from week 12 through BetterHealth's network) | The founder builds the model with the customer on Finioo over MCP; delivered as a share link + Excel (+ the draft-watermarked feasibility pack for hospitals). Converts to a Raise Pack or Project licence at launch. Hypotheses, validated in V-1 and V-3 |
| **Add-ons** | — | AI top-ups | AI top-ups via bKash/Nagad | Later: optional partner-CA review when a CA partner exists (LATER) |

**Why these numbers.** Global Founder sits between plan tools ($14–75) and investor-update tools (Visible $59–249), well under cfo.ai ($375/month annual, $500 monthly; MCP included, pricing page re-fetched 2026-10-20). The BD Founder price sits inside persona A's tested range of ৳1–2K/month `[rev3-founder-personas-parity §2.6]`, to be validated in V-1. The paid pilots exist so that the go/no-go checks rest on payments, not on "would you pay" answers, and so that a SaaS founder raising in Q1 2027 gets something from Finioo before the August launch. The Project licence sits far below the ৳5–30 lakh consultant anchor (UNVERIFIED) and in the ৳50K–3 lakh range from the CEO/CFO role-play `[03 §6.5]`. **Partner-CA pricing and the advisor plan from revision 2 are withdrawn** until the CA segment opens.

### 10.3 Unit economics

| Plan (per month) | Price | AI (est.) | Payment fees (est.) | Hosting/support (assumed) | **Gross margin (est.)** |
|---|---|---|---|---|---|
| Global Founder (annual) | $32.50 | $3–5 | MoR ~5% + $0.50 (third-party figure for Lemon Squeezy, UNVERIFIED) ≈ $2.10 | $1 | **~75–80%** |
| BD Founder (annual) | ৳1,250 ≈ $10 | $3–5 | ~2.9% ≈ $0.30 `[seg-market-bd §7]` | $0.50 | **~40–60%**: cap the in-app AI allowance on this plan and steer heavy users to BYO-Claude |
| Project licence | ৳8,333 ≈ $67 | $6–9 | ≈ $2 | $2 | **~80–85%** |
| Free | $0 | Small allowance; BYO-AI ≈ $0 | — | Small | Acquisition cost |

Assumptions: ৳123.65/$ (Bangladesh Bank, 19 Oct 2026). AI costs are estimates from §7.10 and exclude Bangla token inflation. **VAT on Finioo's own sales and on imported AI and cloud services depends on the entity and VAT decision** (§10.6): reverse-charge VAT is creditable for a VAT-taxable supplier and becomes a cost under an exemption.

**Run cost (alpha → beta)** `[rev3-lean-scope-solo-ai §3.12]`: Vercel Pro $20 + Supabase Pro $25 (+$100 for 7-day PITR from public V1) + Anthropic ~$50–300 + STT < $10 + Sentry, PostHog and Resend on free tiers ≈ **$100–450/month**. The founder's own Claude subscription for Claude Code is extra (price not verified here).

### 10.4 Go-to-market (in order; sized for one founder)

1. **The founder's own network and BetterHealth's**: 3–5 alpha SaaS founders who already use Claude (week 6, Alpha-1), offered the paid founder-assisted investor model; 1–2 hospital promoters via BetterHealth's hospital network (week 12), offered the paid done-with-you feasibility.
2. **Claude-native distribution**: the MCP server, `llms.txt`, `skill.md`, MCP prompts; MCP Registry and Claude Connectors Directory at launch; ChatGPT connector after compatibility is tested.
3. **Free mini-tools as SEO lead magnets**: runway calculator, SAFE dilution calculator, DSCR/EMI calculator, break-even occupancy; English search terms ("SaaS financial model", "SAFE dilution", "hospital feasibility model").
4. **Founder communities**: Bangladeshi startup groups, accelerators (Startup Bangladesh, BSIC cohorts in V1.x), Indie and SaaS founder communities globally.
5. **Hospital promoters**: Bangla and English webinars and content ("হাসপাতাল প্রজেক্টের ব্যাংক লোন"); doctor and promoter groups; bankers and consultants who refer projects (channel UNVERIFIED).
6. **Public accuracy page and bounty** as a trust and PR asset.
7. **Later:** CA firms and consultants as a channel when the advisor workspace exists.

### 10.5 Finioo's own plan (golden model G7)

A product that computes runway and break-even must have its own. Build it in Finioo at Alpha-0 as the dogfood model.

| Line | V1 view | Owner / status |
|---|---|---|
| **Build cost to public V1** | The founder's time (~9 months) plus Claude. Founder payroll is Celloscope's cost; set it from the actual salary | Founder |
| **Non-payroll build cost** | Infrastructure ~$100–450/month; Anthropic during build and beta; domain; STT; an optional fixed CA review (15–25 hours, price UNVERIFIED); template-based privacy policy and terms with a lawyer review once the entity is decided; PI insurance quote; bounty payouts | Envelope recommended in §11 |
| **Run-rate after launch** | Infrastructure + AI COGS + the founder's time for support and the annual July rule-pack update | Measure in beta |
| **Revenue ramp** | Paid founder-assisted pilots from Alpha-1 (SaaS) and Alpha-2 (hospital), invoiced manually → beta (free product access, pilots still paid) → billing rail live → paid accounts | §9, §10.2 |
| **Break-even** | With a near-zero non-payroll cost base, the product covers its running costs with a few dozen paying accounts; covering the founder's salary needs either persona B volume or global persona A billing | Founder decision |
| **Paid-account target** | To be set by the founder at M4b, used at the Feb 2028 re-plan point | Founder (§11) |

### 10.6 Finioo's own tax, legal and FX setup (open; counsel when billing is near)

| Question | Why it matters | Status |
|---|---|---|
| **Which entity sells Finioo** (Celloscope in Bangladesh, a foreign entity, or a merchant of record) | Who invoices, who pays VAT, and whether USD revenue can be collected | Open. A foreign entity generally needs Bangladesh Bank permission for outward investment (UNVERIFIED specifics) |
| **Merchant of record for global card payments** | Persona A's revenue | **Lemon Squeezy lists Bangladesh as a bank-payout country** (docs, accessed 2026-10-20). Paddle lists Bangladesh as a supported *buyer* country; whether it onboards Bangladeshi *sellers* is **UNVERIFIED**. Whether receiving MoR payouts as ITES export income meets Bangladesh Bank repatriation rules is UNVERIFIED |
| **Paying foreign vendors** (Anthropic, Vercel, Supabase, STT) | COGS and the ability to pay at all; card limits; reverse-charge VAT; withholding on non-resident payments | UNVERIFIED; counsel brief |
| **ITES/software income-tax exemption** (to 30 Jun 2027) | Finioo's own tax and the SaaS template's default | UNVERIFIED for any extension |
| **VAT status** (taxable at 15% vs exempt) | An exemption costs Finioo its input credit on imported services | Default assumption: taxable |
| **IP, entity and revenue ownership** across Celloscope, BetterHealth and Finioo | Investors and partners depend on it; needed before the first paid invoice | Open (§11.0 6d), by week 8 if paid pilots start then |
| **Invoicing route for paid pilots** (a Celloscope services invoice, with Mushak-6.3 if BD VAT applies) | Lets pilots be charged before the subscription rail exists | Open (§11.0 6c-i), by week 8 |
| **Benchmark and content licensing** | Re-publishing data in the benchmark library | Check licences per source; store `licence` per entry |

---

## 11. Decisions, risks and open research

### 11.0 Decisions

**DECIDED** means decided by the founder on 2026-10-20, or carried from revision 2 and still consistent with those decisions. **RECOMMENDED** means adopted in revision 3 by the CPO; the founder confirms. IDs match `DECISIONS.md` next to this file (D1–D6 there = rows 1–6 here; R1–R19 and E1–E7 are the same in both files), which holds the rationale and what each decision overrode.

| # | Decision | Status | Detail | Why / consequence |
|---|---|---|---|---|
| 1 | **Product name** | **DECIDED (founder, 2026-10-20)** | **Finioo** (double "o"). Brand and trademark are not a concern for V1 | Revision 2's week-3 brand go/no-go is withdrawn. The domain is still needed for the MCP Registry namespace (§11 E5) |
| 2 | **First customer** | **DECIDED (founder, 2026-10-20)** | **Founders:** persona A (small SaaS, BD + global) and persona B (hospital promoters, BD + South Asia). CA firms and consultants LATER; mid-market CFO FP&A V2 | §3. Replaces revision 2's CA/loan-modeler beachhead and its week-6 validation gate |
| 3 | **AI behaviour** | **DECIDED (founder, 2026-10-20)** | **The AI does whatever is asked**, including 100 changes in one go; no approval gating. It interviews, researches and proposes values with sources and ranges, and gives suggestions and recommendations. Same powers in chat, voice, REST and MCP. Undo, history and attribution are a silent safety net | §7. Replaces rev 2 §11 #11 (R4 never executed by AI; MCP propose-by-default; per-entity external-AI switch; see DECISIONS D3). Intent binding (scope limits only in turns that consumed untrusted text) and injection defences carry the safety (§7.1 #6, §7.5) |
| 4 | **Team** | **DECIDED (founder, 2026-10-20)** | **The founder (one engineer) + Claude** | §9. Replaces revision 2's 8–9 engineer squad (rev 2 §11 #16) and its 13-FTE budget |
| 4a | **Founder's time allocation to Finioo** | **OPEN** | **Recommendation:** confirm in writing in week 1 (Mon 2 Nov 2026) what share of the founder's working week goes to Finioo, given his place in the wider Celloscope organisation. Every date in §9 assumes ~100% (40–50 focused hours a week) | At 60%, dates after Alpha-0 stretch by ~1.6×; a low allocation triggers Plan S (§9.5) |
| 5 | **Accuracy reviewers** | **DECIDED (founder, 2026-10-20): BBA finance/accounting graduates first. CA: OPEN, later** | **Graduates:** build the G1/G2 Excel answer keys by hand from the spec only (no engine code), review templates and layouts, test the AI's proposed values, keep the discrepancy register. They cannot be cited as "CA" and cannot unlock CA-gated claims. **CA recommendation:** start looking now for a **fixed, small engagement** (15–25 hours over the beta) to review the G1/G2 specs, the BD tax pack, the DSCR definitions and two sample packs, using the review packet in §6.5. Target before week 30. Meanwhile: founder-signed specs, independent oracles, the discrepancy register, customers' own CAs and the bounty. **Not a gate for anything except the "bank-ready" label, a paid bank/loan pack and dropping the BD tax estimate badge** | `rev3-accuracy-without-ca §7`. Revision 2's "CA retained by week 6" gate is removed |
| 6a | **Legal entity and VAT** | **OPEN** | **Recommendation:** don't block the build. Decide by **week 30 (Mon 24 May 2027)**, before billing. Default: Celloscope sells in Bangladesh as a VAT-taxable supplier (keeps input credit on imported AI and cloud); a merchant of record handles global card sales and foreign VAT if one accepts a Bangladeshi seller. A short counsel brief (foreign-vendor payments, MoR payout repatriation, ITES exemption) in weeks 20–26 | Persona A's revenue depends on it (§10.1) |
| 6b | **Budget envelope** | **OPEN** | **Recommendation:** approve now a **non-payroll cap of about $8–10K to public V1** (infrastructure ~$100–450/month, AI during build and beta, STT, domain, a fixed CA review, PI insurance quote, bounty), plus the founder's salary as Celloscope's cost. Review at M2 and M4b with measured AI spend | The plan is cheap enough to fund before validation, so revision 2's "budget conditional on the week-6 gate" no longer applies (estimate, not a quote) |
| 6c | **Billing (subscription rail)** | **OPEN** | **Recommendation:** design billing in now (metering in `ai_usage` from alpha, plans as data), keep product access free in beta, sell paid founder-assisted pilots invoiced manually from Alpha-1 (6c-i), and **pick one subscription rail by week 30** (week 20 under Plan S): (a) a merchant of record for global persona A (first check Lemon Squeezy, which lists Bangladesh for bank payouts; Paddle seller eligibility UNVERIFIED), and/or (b) SSLCommerz/bKash with Mushak-6.3 for Bangladesh (persona B). Each is ~1 solo-week to integrate. **Don't delay the launch for billing** | `rev3-founder-personas-parity §6`, `rev3-lean-scope-solo-ai §3.12` |
| 6c-i | **Invoicing route for paid founder-assisted pilots** | **OPEN** | **Recommendation:** decide by **week 8** how Celloscope invoices pilots manually (services invoice and bank transfer; Mushak-6.3 if BD VAT applies; card or wire for global SaaS pilots). This is a narrow subset of 6a and 6c, not the whole entity decision | Lets the week-12, 20 and 26 checks count payments (§9.6) |
| 6d | **IP, entity and revenue ownership** across Celloscope, BetterHealth and Finioo | **OPEN** | **Recommendation:** decide before the first paid invoice (week 8 if pilots start then), alongside 6c-i; the full entity and VAT set-up stays with 6a | Investors and partners depend on it (§10.6). Was "R4" in the first revision-3 draft |
| 7 | Rebuild vs evolve the PoC | **DECIDED** (carried from revision 2) | Rebuild the core; port UX patterns, charts and research; freeze the PoC | 2.5/10 accuracy; ~10–20% reusable `[01, 02]` |
| 8 | Engine architecture | **DECIDED** (carried) | Own TypeScript driver graph + double-entry posting, isomorphic | Named drivers are LLM-legible |
| R9 (was #9) | Launch templates | **RECOMMENDED (revision 3, a consequence of D2; founder to confirm)** | SaaS Startup; Healthcare Project (hospital preset; clinic and diagnostic presets cuttable); Generic business (cuttable). SME/Trading moves to V1.x | §3.5, §9.5 |
| R10 (was #10) | Hospital depth | **RECOMMENDED (revision 3; founder to confirm)** | Feasibility for founders: phases with licence milestones, bed categories and departments, simplified landed cost, BDT term debt, IDC with a policy toggle, DSRA, DSCR in two definitions, security coverage and D/E cap, +300 bps bank case, equity calls, returns. FX loans, lock-up, sculpting, bank presets V1.x | §3.3, §4.6-B, `rev3-accuracy-without-ca §9.2` |
| R11 (was #11) | Bangla scope | **RECOMMENDED (revision 3; founder to confirm)** | V1: lakh/crore and Bangla digits on output; Bangla/Banglish in chat and voice; English UI. Full Bangla UI V1.x | Founders, investors and bank packs work in English |
| R12 (was #12) | Actuals in V1 | **RECOMMENDED (revision 3; founder to confirm)** | Summary actuals import with AI mapping and a Stripe CSV preset + plan vs actual in V1; QuickBooks/Xero and the Stripe live connection first in V1.x; trial-balance import V1.x | The monthly loop is the retention engine for founders |
| 13 | LLM provider and data handling | **DECIDED** (carried) | First-party Claude API (needed for web search); pinned model IDs with an eval gate; explicit AI and voice consent; no training on customer data; audio not stored | PDPA cross-border consent |
| 14 | What happens to the PoC and BetterHealth's plan | **DECIDED** (carried) | Freeze the PoC; rebuild BetterHealth's plan on the SaaS template as golden model G5 | Avoids two engines |
| R1 | **Rounding at posting** | **Recommended; founder to confirm in week 1** | Round half away from zero (Excel `ROUND` parity) instead of revision 2's half-even | Exact Excel cross-checks; immaterial bias |
| R2 | **Borrowing-cost default** | **Recommended; founder to confirm** | Capitalise IDC under full IFRS (likely for large hospitals as PIEs); expense under IFRS for SMEs; visible toggle | IFRS for SMEs s.25; CA trigger #3 |
| R3 | **VAT thresholds updated** | **Recommended** | Turnover tax 4% for ৳30–50 lakh; registration above ৳50 lakh (PwC, reviewed 31 Jul 2026) | §6.1 |
| R4 | **MCP has 25 tools with full powers**, intent-bound; REST in V1 | **Recommended** | 13 at Alpha-0, 21 at Alpha-1, 25 in beta (§7.4) | Decision 3 gives MCP and API the same powers |
| R5 | **Feasibility pack in V1, watermarked "Draft for review by your CA/banker"** | **Recommended** | One generic BD layout; bank presets V1.x | §6.5 |
| R6 | **SAFE conversion in weeks 13–14** | **Recommended** | Notes and waterfall on the cut list | Persona A's aha |
| R7 | **Plan of record = lean milestones** | **Recommended** | P50 Mon 2 Aug 2027; Mon 27 Sep 2027 with the cut order; full-scope P80 ≈ Mon 6 Dec 2027 (restated); merged cut order (§9.5) | Four estimates disagree |
| R8 | **Re-plan points** | **Recommended; founder to confirm by M2** | Weeks 6, 12, 20 and 26, and Feb 2028, counting payments or signed commitments (§9.6) | Solo-sized stop points |
| R13 | **Intent binding scoped to untrusted turns** | **Recommended** | Clean founder turns get whole-model scope with a scope flag on the change card; outward actions run on the founder's own request in any turn, with the target from the founder's message; change-notice emails only for MCP/token writes (§7.1) | Decision 3: no gate on the founder |
| R14 | **Paid founder-assisted pilots before beta** | **Recommended** | $299 / ৳25K SaaS investor model; ৳1–3 lakh done-with-you feasibility; invoiced manually (6c-i) | Evidence of payment, early revenue (§10.2) |
| R15 | **Free tier = quota, not a free product** | **Recommended (pricing hypothesis)** | Same powers on every surface within a monthly write quota; watermarked PDF only; Founder plan unlocks exports, open log, VC review (§10.2) | BYO-AI otherwise gives away the paid plan |
| R16 | **VC review / credit-officer review + meeting mode** as the lead recommendations surface | **Recommended** | §7.2 mode 4; success = decisions changed | Decision 3(c): recommendations are the key value |
| R17 | **Plan S** (staged public release) as the week-12 fallback | **Recommended** | Public paid SaaS V1 around M4b; hospital founder-assisted, self-serve in V1.1 (§9.5) | Estimates differ 4–5× |
| R18 | **Imports and Excel hedge** | **Recommended** | xlsx-values and bank-statement prefill, AI actuals mapping, Stripe CSV preset in V1; DSL limited to Excel-mappable functions from week 1; V-2 in weeks 1–4 decides driver-layer formulas | Founders already have a Sheet; the DSL is fixed by week 12 |
| R19 | **Credit-appraisal items in the Healthcare template** | **Recommended** | Bed categories, departments, licence milestones, security coverage, D/E cap, +300 bps bank case; V-4 by week 8; V-7 local comparables before self-serve hospital beta (§3.3, §3.4) | What a BD credit appraisal asks |

**Engineering decisions** `[rev3-lean-scope-solo-ai §11]`:

| # | Decision | Recommendation | By |
|---|---|---|---|
| E1 | Stack | **Approve:** Next.js + Supabase + Vercel, TypeScript only; no reuse of Keycloak or Spring | Week 1 (Mon 2 Nov 2026) |
| E2 | Region | **Approve:** Singapore for Vercel functions and Supabase (Mumbai is the alternative); BD residency review only if regulated buyers appear | Week 1 |
| E3 | MCP auth | Supabase OAuth server, with WorkOS AuthKit as fallback; 2-day spike with pass criteria (claude.ai, Claude Desktop and Claude Code sign in; tokens for another resource rejected; 7-day refresh; revoke works) | Decide Fri 4 Dec 2026 |
| E4 | Second admin on all vendor accounts | Name one Celloscope colleague | Week 1 |
| E5 | Domain | Register the Finioo domain (MCP Registry namespace, OAuth redirect URLs) | Week 1 |
| E6 | STT vendor | 1-day check before week 30; DPA, training opt-out and no audio retention are pass/fail | Week 30 |
| E7 | Public V1 date | Commit internally to Mon 2 Aug 2027 (P50); announce externally only after M4b; decide Plan S at week 12 | Week 26 (Plan S: week 12) |

### 11.1 Top risks

| Risk | Impact | Mitigation |
|---|---|---|
| **Bus factor of one** (illness, burnout, reassignment) | The product stops | Everything in git; second admin on every vendor account; `CLAUDE.md` and `ARCHITECTURE.md` so any engineer plus Claude can continue; weekly encrypted backup to a second provider; Eid and holiday weeks are real breaks; 40–50 hour envelope |
| **The founder's time is not fully on Finioo** (he sits inside a wider Celloscope organisation) | Every date slips proportionally | Written allocation in week 1 (4a); Plan S at week 12; the cut order |
| **cfo.ai moves down-market.** It relaunched Ari "built for founders" on 2026-09-10 (runway, hiring plans, variance, board updates; QuickBooks, Stripe, Google Sheets and Excel among its integrations; FF News). Its Startup plan is $375/month annual today; a sub-$100 tier would make it persona A's direct substitute | Price and feature pressure on persona A | Lead with the outcome ("your investor won't find a hole; know your raise-by date"); the accuracy page; BD/hospital localisation it lacks; Finioo's xlsx and Stripe CSV imports in V1; watch its pricing page monthly |
| **Review capacity**: Claude writes code faster than one person can review | Hidden bugs | Specs and tests before code; small PRs; a second Claude reviews every PR; the founder reads every line of engine, model and RLS code; mutation testing; a weekly red-team hour |
| **An engine correctness bug reaches an investor or bank** | Destroys the core promise | 19 identities; independent oracles; published-case replays; differential testing; draft watermark on feasibility packs; history shows what changed |
| **Correlated error** (same AI writes engine and oracle) | Wrong numbers that pass tests | Rank-1/2 external oracle per module; Python N-version reference; customers' CAs; bounty; CA review when available |
| **Estimates are optimistic** (§9.5) | Late launch | Re-baseline at weeks 6 and 12; pre-committed cut order; P80 date stated |
| **Ungated AI makes bad edits** (mis-heard voice, ambiguous instruction, injection via the founder's other tools) | Wrong model state | Atomic batches; change card with scope and count-mismatch flags; revert by AI run; auto-snapshots; "what changed since the last share" before any share or export; notice emails for MCP/token writes; intent binding on untrusted turns; injection evals |
| **Poisoned or proxy-region research values** reach a pack | Wrong assumptions shown to a bank or investor | Verbatim-quote check; domain lists; confidence rubric; ranges; "AI-proposed, not kept" list in every pack; citation-faithfulness eval |
| **Persona A revenue blocked by billing** | Little USD revenue | Paid founder-assisted pilots invoiced manually from Alpha-1 (6c-i); decide the MoR route by week 30 (week 20 under Plan S); persona B carries BDT revenue; a quota-capped Free tier so BYO-AI does not replace the paid plan |
| **AI plan generators are nearly free** | Price pressure | Compete on reconciled numbers, SAFE correctness, sourced research, recommendations and the monthly loop, not "a plan in minutes" |
| **Small hospital-project volume** | Revenue ceiling for persona B | V-6 sizing; construction and operate subscription; India later |
| **No CA available** | Can't say "bank-ready"; BD tax stays an estimate | §6.5 claims policy; draft watermark; review packet ready; interim external eyes |
| **Model supplier is also a competitor** (Claude for Excel, Claude for Financial Services) | Substitution | Be the model those AIs connect to (MCP with full powers); win on engine correctness, templates, research trail and advice; Bedrock-ready provider interface for chat (web search is first-party only) |
| **MCP auth gaps** (CIMD, audience binding on Supabase) | Directory clients can't connect | Week-5 spike; WorkOS AuthKit fallback; the PAT path always works for Claude Code |
| **Bangla STT unreliable on numbers** | Feature embarrassment | Beta label; transcript always shown; normaliser; undo; typed chat always available |
| **Finance Act changes after launch** | Stale BD pack | Rule-pack expiry in CI; July update slot (weeks 35–37) |
| **Regulatory** (PDPA, AI disclosure, Bangladesh Bank rules if banks ever store data) | Compliance work | Consent and privacy from the first external user; AI disclosure label; no bank workspace in V1 |
| **Promoters "tune" assumptions to pass DSCR** | False precision | Bank-case scenario by default (+300 bps, slower ramp, delay); ramp and occupancy detectors; provenance and AI-proposed inputs visible to receivers |
| **Thin local hospital data** (one Square Hospitals replay; mostly Indian comparables) | "AI estimate, India proxy, low confidence" on ARPOB or occupancy undermines a bank pack | V-7: 3–5 hospital CFO/banker interviews and ~20 local data points before self-serve hospital beta; "N local comparables" shown on every hospital proposal |
| **Persona B needs a person behind the pack** | Promoter won't pay for a draft | Free editor seat for the promoter's CA or consultant; done-with-you pilots; CA trigger path (§6.5) |

### 11.2 Open research items

1. **Tax primary texts:** Finance Act 2026 (PwC's PDF returned 403), English VAT Act text, hospital and diagnostic VAT exemption, ITES scope and any extension, minimum-tax carry-forward conditions, HS 9018/9022 duties, FRC adoption of IFRS for SMEs 3rd edition. ~3 days, before the G1-BD and G2 specs are signed.
2. **Oracle transcription:** IFRS 15 Ex. 45–48A and 53; YC post-money SAFE user guide examples; the Bodmer exercise results file; GPT Healthcare FY26 standalone annual report for replay R2.
3. **Founder validation V-1 to V-7** (§3.4), including bank DSCR conventions, hospital project volume and local hospital comparables.
4. **Billing:** MoR seller eligibility for Bangladesh (Lemon Squeezy, Paddle and others), payout repatriation rules, SSLCommerz/bKash recurring payments.
5. **SaaS benchmarks:** open the primary Aleph × Benchmarkit report before seeding CAC payback and NRR medians (currently secondary).
6. **Hospital benchmarks (V-7, by week 20):** BD construction cost per sq ft, salary grid, bed-mix norms, tariffs by bed category, department margins (UNVERIFIED in the library); interview 3–5 hospital CFOs or bankers; seed ~20 local data points with `review_status`. A precondition for the self-serve hospital beta.
6a. **Bank practice (V-4, by week 8):** DSCR definition and minimum, D/E cap, security-coverage rule, monthly progress-report and drawdown formats; current business lending rates (policy rate 9.50% since 2 Aug 2026 per Dhaka Tribune and UNB; the 12.03% Dec 2025 average is secondary and UNVERIFIED).
7. **AI and voice:** Bangla vs English tokens per command (measure in alpha); STT vendor prices and DPAs (not re-checked on 2026-10-20); whether custom MCP connectors work in Claude voice mode and support Bangla; whether the Claude directory accepts share and export tools.
8. **Supabase OAuth server:** beta vs GA status, CIMD and audience binding (week-5 spike).
9. **PDPA:** the gazetted text, commencement date and transfer rules (Ordinance No. 61 of 2025; amendment No. 23 of 2026; Act No. 63 of 2026 UNVERIFIED).
10. **EU AI Act Art. 50** transparency for EU founders (whether the date moved is UNVERIFIED).

---

## 12. Appendix: research files and key sources

### 12.1 Research files (all in `docs/v1-discovery/research/`)

| File | What it covers |
|---|---|
| [`rev3-founder-personas-parity.md`](research/rev3-founder-personas-parity.md) | **Revision 3.** Personas A and B (JTBD, triggers, deliverables, today's tools, WTP, 10-minute aha); end-to-end journeys incl. MCP variants; the AI as interviewer, researcher, advisor and operator; question banks; 16-item recommendation catalogue; the 157-row founder-first parity checklist; three build slices; one template set and IA; founder-run validation items |
| [`rev3-ai-copilot.md`](research/rev3-ai-copilot.md) | **Revision 3.** Co-pilot design: six modes, value-of-information interview, three-tier research and propose, bulk-edit operation programs, ~25 detectors with simulated fixes, explain, operation schema, 25-tool MCP and REST surface, number-trust rules, injection defences and intent binding, voice, live-priced cost per session, 19.5-week co-pilot build plan |
| [`rev3-accuracy-without-ca.md`](research/rev3-accuracy-without-ca.md) | **Revision 3.** Five layers of accuracy; engine choices that make proof cheap; H-13–H-19; eight oracles ranked by independence; golden models G1/G2 and the Square Hospitals replay; BD tax status ladder and corrections; public-claims policy and CA triggers; staged test plan; founder-scope accounting cut |
| [`rev3-lean-scope-solo-ai.md`](research/rev3-lean-scope-solo-ai.md) | **Revision 3.** Solo architecture (Next.js, Vercel, Supabase, TS engine, MCP in-app); rev 2 → rev 3 component map; V1 cut by stage; milestones and calendar with holidays; repo and build order; the first 4 weeks; quality system for a solo build; solo risks; engineering decisions |
| [`01-pm-product-audit.md`](research/01-pm-product-audit.md) | PoC feature inventory, healthtech hard-coding (122 inputs), SaaS gaps, accuracy defects, AI-readiness, UX audit, code quality, strategy-doc errors, keep/rewrite/drop |
| [`02-accuracy-audit.md`](research/02-accuracy-audit.md) | AI-run accounting audit of the engine (2.5/10): statement integrity tests, severity-ranked defects, SaaS metric definitions, V1 engine requirements (E1–E10), BD standards |
| [`03-ceo-cfo-fit.md`](research/03-ceo-cfo-fit.md) | Persona role-plays (startup CEO, CFO, hospital promoter), fit %, segment scoring, object model, minimum report set, acceptance journeys, BD localisation checklist |
| [`comp-startup-smb.md`](research/comp-startup-smb.md) | ~30 startup/SMB planning tools, 87-feature matrix, pricing, lessons, fact-check log |
| [`comp-fpa.md`](research/comp-fpa.md) | 18 + 8 FP&A platforms, 105-feature matrix, pricing, reference designs, fact-check log |
| [`comp-ai-native.md`](research/comp-ai-native.md) | AI-native finance tools and MCP patterns, 107-feature matrix, proposed MCP surface, fact-check log |
| [`seg-healthcare.md`](research/seg-healthcare.md) | Hospital/clinic/diagnostic economics, listed-operator benchmarks, BD tax and financing, bank-pack structure, Healthcare template spec, illustrative 250-bed run (AI-written script), generalisation to other industries |
| [`seg-market-bd.md`](research/seg-market-bd.md) | BD and South Asia segments, TAM/SAM/SOM, willingness to pay, payments, VAT, PDPA, Bangla voice benchmark, channels |
| [`ai-architecture.md`](research/ai-architecture.md) | MCP spec 2026-07-28, vendor MCP patterns, command bus and op log, in-app agent, push-to-talk, engine options and benchmark, security, 20-tool MCP surface |

### 12.2 Conflicts between reports and how they were resolved

**Revision 3 (between the four rev-3 reports, and with revision 2):**

| Topic | Report A | Report B | Resolution here |
|---|---|---|---|
| MCP tool count and powers | `rev3-lean-scope-solo-ai`: 16 tools; share over MCP in V1.x; no export to URL | `rev3-ai-copilot`: 25 tools incl. share and export; `rev3-founder-personas-parity` F-12: same powers as the UI | **25 tools**, because founder decision 3 gives MCP the same powers; the 16 are the Alpha subset; share and export are intent-bound (§7.4) |
| Public REST API | Lean: V1.x (PAT + MCP covers scripts) | Personas F-17, co-pilot §10.2: V1 | **V1**, generated from the registry and built last (decision 3 names the API) |
| Rounding at posting | Lean: half-even | Accuracy: half away from zero | **Half away from zero** for exact Excel parity (§6.2 #6; founder to confirm, §11 R1) |
| Version store | Rev 2: event-sourced, hash-chained with stored inverses | Lean: version table of op batches + snapshots | **Lean's version table**, plus the co-pilot's revert by AI run, auto-snapshots and 30-day trash (§7.1 #5) |
| Borrowing costs | Rev 2: IAS 23 capitalisation always | Accuracy: IFRS for SMEs s.25 expenses | **Policy toggle** with a framework-driven default (§6.1) |
| VAT turnover-tax and registration thresholds | Rev 2 era: ≈৳3 Cr structure | Accuracy (PwC, reviewed 31 Jul 2026): ৳30–50 lakh turnover tax; registration above ৳50 lakh | **Accuracy report's figures**, SECONDARY-VERIFIED (§6.1) |
| G1/G2 timing | Lean: golden #1 at week 3, golden #2 at week 12 | Accuracy: G1 at week 10, G2 at week 18 | **Both, split:** G1-core at week 3–4 (Alpha-0), G1 full with SAFE by week 14; G2-core at week 12 (Alpha-2), G2 full + replays by week 18, before beta (§9.3) |
| SAFE timing | Lean: SAFE conversion at weeks 33–34, first on the cut list | Personas: slice 1 (persona A aha); accuracy: S2 | **Weeks 13–14**, before beta wave 1, because persona A's aha depends on it; notes and the waterfall are on the cut list instead (§9.5) |
| Bank/feasibility pack | Lean and personas: generic BD layout in V1 | Accuracy: "bank pack" product V1.x after the CA trigger | **Feasibility pack in V1**, watermarked "Draft for review by your CA/banker"; no "bank-ready" label or paid bank pack until the CA trigger (§6.5) |
| DSRA | Personas: V1-MUST (S) | Lean and accuracy: V1.x | **V1-MUST but cut item 9**, because the DSCR recommendation offers it (§9.5) |
| Exit waterfall, convertible notes | Personas: V1-MUST | Accuracy: V1.x | **V1-MUST, cut item 7** |
| Excel driver-layer live formulas | Lean: V1 | Personas D-17: V1.x pending VC validation | **V1.x**, pending V-2; V1 exports values with check rows |
| Detector count | Personas: 16-item catalogue | Co-pilot: ~25; lean: ~20 + ~20 eventually | **~25** (co-pilot catalogue plus the personas' equity-call and pool items) (§7.6) |
| Co-pilot effort | Lean: ~5–6 solo-weeks of AI work inside ~28.4 | Co-pilot: ~19.5 focused weeks | **Lean plan as the plan of record, with the P80 date and cut order taking the co-pilot estimate seriously**; re-baseline at weeks 6 and 12 (§9.5) |
| STT selection | Rev 2: 2-week bake-off, 300 utterances | Lean: 1-day check, ~50; co-pilot: ~120 | **1-day check on ~50–120 utterances**; DPA and retention pass/fail (§7.7) |
| Voice auto-send | Rev 2: transcript into the chat box, then confirm | Lean and co-pilot: sent automatically, undo after | **Sent automatically** (decision 3) with a "review before send" setting (§7.7) |
| CA role | Rev 2: P0 exit gate; CA builds golden models | Accuracy and lean: not a gate; independent oracles | **Not a gate**; CA triggers only for "bank-ready", paid bank packs, BD tax badge and material policy defaults (§6.5) |
| Beachhead | Rev 2: BD project and loan modelers (CA firms + promoters); founders served, not targeted | Founder decision 2: founders, personas A + B | **Founders (§3.4)**; CA firms LATER |
| What differentiates | Rev 2: "governance + SMB price + localisation + templates" (governance = approval-gated MCP) | Founder decision 3 removed approval gating | **Governance is no longer a differentiator.** Full-power MCP with per-run revert and the advising co-pilot are (§5 #2 and #5) |
| Plan vs actual and imports | Rev 2: BvA V1.x first item; TB import and opening balances in V1 | Personas: summary actuals + plan vs actual V1-MUST; TB import V1.x | **D-1/D-2 V1-MUST; TB import V1.x**; opening balances entered manually (§4.6-D) |
| Effort and dates | Lean: P50 week 40; first revision-3 draft: P80 = P50 + 8 weeks | Co-pilot: AI layer ~3–4× the lean allocation; founder-persona critique: 4–5× spread | **P50 kept; Mon 27 Sep 2027 = date with the cut order; full-scope P80 ≈ Mon 6 Dec 2027; Plan S at week 12** (§9.5) |
| Intent binding | First revision-3 draft: scope-limited writes in every AI turn; no share/export in turns with web results | Consistency and founder critiques: that re-gates the founder | **Scope limits only in turns that consumed untrusted text**; outward actions on the founder's own request in any turn, target from the founder's message (§7.1 #6) |
| Free tier and MCP | First revision-3 draft: full MCP for BYO-AI on Free within quotas | Founder critique: Free + own Claude gives away the paid product | **Same powers on every surface within a monthly write quota; watermarked PDF only** (§10.2) |
| cfo.ai price | Doc: $375 annual / $500 (MCP included) | Founder critique: $295 or $375 (secondary profiles) | **$375 / $500**, re-fetched from cfo.ai/pricing on 2026-10-20; the $295 figure is not on the page |
| BD policy rate | Founder critique: 10% (H1 FY2026-27 statement) | Dhaka Tribune, UNB: cut to 9.50% on 2 Aug 2026, held 30 Sep 2026 | **9.50%** (§3.3); the bank case uses +300 bps on the founder's quoted loan rate |

**Revision 2 (kept for history; superseded where the table above says so).** Section references in this table use revision 2's numbering.

| Topic | Report A | Report B | Resolution here |
|---|---|---|---|
| PoC input count | CLAUDE.md "61", UI "90+", `03` "~110" | `01` counted **122** | 122 (actual count of `lib/types.ts`) |
| Beachhead lead job | `03`: model builders, founders scored highest | `seg-market-bd`: BD fundraising collapsed; bank-loan feasibility strongest. Red-team: three "primary" segments is not a beachhead | **One paying beachhead: BD project and loan modelers**; founders served, not targeted (§3.3) |
| Is MCP a differentiator? | `comp-startup-smb`: yes in SMB | `comp-fpa`: table stakes; `comp-ai-native`: write also at cfo.ai, Pigment, Cube | Read MCP = table stakes; write MCP = shared; **governance + SMB price + localization + templates = differentiator** (§5) |
| Voice as a differentiator | `comp-fpa`, `comp-ai-native`: no finance vendor with voice | `comp-ai-native` §9: weak negative finding; Claude/ChatGPT have voice modes | Voice is beta and not marketed as unique; the Bangla number normaliser is (§5 #5) |
| Hospital templates | Master v1: "nobody in SaaS" | Upmetrics lists Hospital, Medical Lab and Pharmacy plans (verified 2026-10-20) | Narrowed to "no project-finance-grade hospital model found" (§5 #3) |
| Money precision | `02`: decimal / integer poisha | `ai-architecture`: float64 projections, integer poisha for actuals | float64 drivers, half-even rounding to integer poisha at posting (§6.2) |
| Minimum tax rate | `02`: ~0.6–1% (memory); `03`: 0.6% | `seg-healthcare` and PwC (reviewed 31 Jul 2026): 1% | 1% default, CA to confirm (§6.1) |
| Minimum-tax credit carry-forward | Red-team review: unsupported; default to no credit | PwC: turnover tax above regular tax is carried forward against later regular tax | **Keep the credit**, CA to confirm conditions (§13) |
| Bangla STT shortlist | `ai-architecture`: ElevenLabs, Soniox, Deepgram, OpenAI | `seg-market-bd`: one self-published benchmark (no dialects), Sarvam 6.9% / Soniox 7.4% CER, OpenAI 28.7% | Add Sarvam, drop OpenAI as default; bake-off on our own dialect-inclusive corpus (§7.1 #10) |
| Version vs scenario model | `03`: Version > Scenario overrides | `ai-architecture`: branches on an event log | Branches = scenarios; versions = log states; published versions = locked snapshots (§8.1) |
| Engine shape | `02`/`03`: double-entry ledger core | `ai-architecture`: driver graph with statement mapping | Driver graph upstream → posting layer → ledger → statements (both) |
| WSP benchmark date | `comp-startup-smb`: June 2026 | `comp-ai-native`: Feb 2026 | Published Feb, updated 29 Jun 2026; same findings |
| Cap table priority | `comp-ai-native`: SHOULD; red-team: V1.x | `03`: MUST for startup CEO | Split: priced rounds, pool and FD in V1; SAFEs and waterfall V1.x (§4.6-B) |
| BvA priority | `comp-ai-native`: SHOULD (V1.1) | `03`, `comp-startup-smb`, `comp-fpa`: MUST | **V1.x first item**; TB import and opening balances in V1 (§11 #6) |
| Entry price BD | `seg-market-bd`: ৳990 | `comp-startup-smb`: ৳1–2K; `03`: ৳2–6K | ৳1,500 on positioning and willingness to pay; credits cap AI cost at any price (§10.2) |
| Bangla reports | `seg-market-bd` M1/M5: bilingual bank pack; independent UI and report language in V1 | Master v1 §11 #8: Bangla reports V1.x | Independent UI and report-language settings in V1; English bank pack by default; Bangla report templates V1.x (§11 #8) |
| Excel live formulas | `comp-fpa`, cfo.ai: MUST | Red-team: no evidence BD banks need it; hardest piece | Driver-layer formulas in V1; full fidelity V1.x if P0 interviews demand it (§11 #21) |
| AWS Transcribe Bengali streaming | `seg-market-bd`: batch only | `ai-architecture`: bn-IN streaming in some regions | Unresolved; not on the shortlist, so it does not matter |

### 12.3 Key external sources (accessed 2026-10-20; full registers are in each report)

- **cfo.ai** pricing, agents and MCP docs: https://cfo.ai/pricing · https://cfo.ai/agents · https://docs.cfo.ai/guides/connect-an-ai-client · https://cfo.ai/skill.md
- **Pigment MCP**: https://www.pigment.com/ai/mcp-server · https://kb.pigment.com/docs/mcp-server
- **Cube MCP** (write gated): https://www.cubesoftware.com/surfaces/mcp
- **Stripe MCP** (governance reference): https://docs.stripe.com/mcp
- **Digits Write MCP** (Locked Periods): https://www.cpapracticeadvisor.com/2026/10/13/digits-launches-write-mcp-the-safe-way-for-ai-agents-to-do-accounting/191655/
- **Wall Street Prep AI modeling ranking 2026**: https://www.wallstreetprep.com/knowledge/ranking-the-best-ai-tools-for-financial-modeling-2026/
- **LivePlan** / **Brixx** / **Fathom** pricing: https://www.liveplan.com/pricing · https://www.brixx.com/pricing/ · https://www.fathomhq.com/pricing
- **Upmetrics** sample plans (Hospital, Medical Lab, Pharmacy; 37 medical and health examples): https://upmetrics.co/business-plan-templates
- **Equidam** pricing: https://www.equidam.com/pricing/
- **Claude for Excel**: https://claude.com/docs/office-agents/excel · **Claude for Financial Services**: https://www.anthropic.com/news/claude-for-financial-services · **Claude voice mode**: https://support.claude.com/en/articles/11101966-using-voice-mode-on-claude-mobile-apps
- **MCP spec 2026-07-28**: https://modelcontextprotocol.io/specification/2026-07-28/changelog · authorization: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization · **MCP Registry**: https://modelcontextprotocol.io/registry/about
- **Claude connector directory rules**: https://claude.com/docs/connectors/building/review-criteria
- **PwC Bangladesh corporate tax** (CIT by entity type, minimum tax and carry-forward, last reviewed 31 Jul 2026): https://taxsummaries.pwc.com/bangladesh/corporate/taxes-on-corporate-income · deductions: https://taxsummaries.pwc.com/bangladesh/corporate/deductions · incentives: https://taxsummaries.pwc.com/bangladesh/corporate/tax-credits-and-incentives
- **IFC Labaid hospital loan** (100 beds, USD 13.4M, ~60:40, 10-year tenor with 3-year grace): https://disclosures.ifc.org/project-detail/SII/42687/labaid-cardiac-and-general-hospital-limited
- **Bangladesh Bank FX** (৳123.65/USD, 19 Oct 2026): https://www.bb.org.bd/en/index.php/econdata/exchangerate
- **BD startup funding H1 2026**: https://lightcastlepartners.com/insights/2026/07/bangladesh-startup-investments-2026/
- **CMSME lending** (disbursement): https://thefinancialexpress.com.bd/trade/cmsme-lending-rises-12pc-in-q2-fy-26
- **Bangla STT benchmark** (Sept 2026, self-published, no regional dialects): https://huggingface.co/datasets/riverborn/bangla-stt-benchmark-results
- **PDPA** (Ordinance No. 61 of 2025, gazetted 6 Nov 2025; amendment Ordinance No. 23 of 2026; reported Act No. 63 of 2026, UNVERIFIED): https://bd-scl.com/insights/personal-data-protection-ordinance-2025-compliance.html · https://digitalpolicyalert.org/event/38601-president-implemented-personal-data-protection-amendment-ordinance-2026-ordinance-no-23-of-2026
- **EU AI Act Art. 50**: https://artificialintelligenceact.eu/article/50/
- **SSLCommerz pricing**: https://www.sslcommerz.com/pricing/ · **Stripe availability**: https://stripe.com/global

**Added in revision 3** (accessed 2026-10-20; full registers in each rev-3 report):
- **Anthropic pricing** (Opus/Sonnet/Haiku 5.5, caching, web search $10 per 1,000): https://platform.claude.com/docs/en/about-claude/pricing · **web-search tool** (citations; not on Bedrock): https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool
- **cfo.ai docs** (first model, validate-and-verify, undo): https://docs.cfo.ai/tutorials/first-model.md · https://docs.cfo.ai/agents/validate-and-verify.md · https://docs.cfo.ai/guides/undo-changes.md
- **Simon Willison, "The lethal trifecta"**: https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/ · **OWASP LLM01:2025**: https://genai.owasp.org/llmrisk/llm01-prompt-injection/
- **Microsoft XIRR** (oracle example 0.373362535): https://support.microsoft.com/en-us/office/xirr-function-de1242ec-6477-445b-b11b-a303ad9adc9d
- **IFRS 15 Illustrative Examples**: https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs15-ie.html · **IFRS for SMEs 3rd edition**: https://www.ifrs.org/news-and-events/news/2025/02/iasb-to-issue-third-edition-ifrs-for-smes-accounting-standard/ · **IASB AP30D borrowing costs**: https://www.ifrs.org/content/dam/ifrs/meetings/2023/october/iasb/ap30d-recognition-of-borrowing-costs.pdf
- **Square Pharmaceuticals Annual Report 2024-25** (note 05, Square Hospitals): https://www.squarepharma.com.bd/PDF_for_Web_AR_25_SPL.pdf
- **PwC Bangladesh, Other taxes** (VAT, turnover tax, registration, import stack; reviewed 31 Jul 2026): https://taxsummaries.pwc.com/bangladesh/corporate/other-taxes · **NBR Income Tax Act 2023 English text**: https://nbr.gov.bd/uploads/acts/Income_tax_act_2023.pdf
- **Y Combinator SAFE documents**: https://www.ycombinator.com/documents · **Ed Bodmer funding exercise**: https://edbodmer.com/financing-exercise-without-circular-reference/
- **AI plan generator pricing**: PrometAI https://prometai.app/pricing · Venturekit https://venturekit.ai/pricing · Visible https://visible.vc/pricing/ · Forecastr https://forecastr.com/pricing
- **Supabase OAuth 2.1 server for MCP**: https://supabase.com/docs/guides/auth/oauth-server/mcp-authentication · **WorkOS AuthKit for MCP**: https://workos.com/docs/authkit/mcp · **MCP TS SDK releases**: https://github.com/modelcontextprotocol/typescript-sdk/releases · **Vercel function limits**: https://vercel.com/docs/functions/limitations
- **Added in the revision-3 critique edit** (accessed 2026-10-20): cfo.ai pricing re-fetched (Startup $375/month annual, $500 monthly; MCP server included): https://cfo.ai/pricing · cfo.ai launches Ari "built for founders" (10 Sep 2026; integrations incl. QuickBooks, Stripe, Google Sheets, Excel): https://ffnews.com/news/cfo-ai-launches-an-ai-cfo-built-for-founders-b684fc82 · Bangladesh Bank policy rate held at 9.50% (30 Sep 2026; cut 50 bps on 2 Aug 2026): https://www.dhakatribune.com/business/banks/421028/bb-retains-policy-rate-at-9.50%25-in-latest-mps · https://unb.com.bd/category/Business/bb-unveils-first-quarterly-monetary-policy-keeps-policy-rate-unchanged-at-95/196649 · Business lending rate 12.03% (Dec 2025; secondary, UNVERIFIED): https://www.theglobaleconomy.com/Bangladesh/business_credit_interest_rate/ · D/E norms 60:40–70:30: `seg-healthcare.md` (UNVERIFIED as bank norms)
- **Billing routes (checked for this revision):** Lemon Squeezy supported countries (Bangladesh listed for bank payouts): https://docs.lemonsqueezy.com/help/getting-started/supported-countries · Paddle supported countries (Bangladesh listed as a *buyer* country; seller eligibility not stated, UNVERIFIED): https://developer.paddle.com/concepts/sell/supported-countries-locales

---

## 13. Review log (revision 2, 2026-10-20)

*Historical. Kept as written in revision 2; superseded where §14 and §12.2 say so. Section references in this log use revision 2's numbering (for example, "§11 #16" was revision 2's team-allocation decision).*

Two reviews were applied: a **CFO/VC red-team critique** (14 points) and a **completeness critique** (48 points). Each was checked against the research files and, where needed, against primary pages fetched on 2026-10-20 (PwC Tax Summaries, Upmetrics). Most points were accepted and are now in the body.

**Accepted in full or in substance** (where they landed):
- **Red-team:**
  - #1 beachhead and SOM: §0, §3, §10.1, §11 #1 and #14.
  - #2 scope, critical path and team: §9.2–9.4, §11 #16.
  - #3 validation before build: §9.2 gate.
  - #4 pricing structure: §10.2.
  - #5 margin maths: §10.3.
  - #6 Finioo's own plan and tax: §10.5–10.6.
  - #7 accounting rigour: §4.6-B, §6.1, §8. This excludes the minimum-tax credit point; see below.
  - #8 checks vs identities and golden-model provenance: §6.2–6.4.
  - #9 competitor claims: §4, §5.
  - #10 parity re-run: §4.6, §9.1.
  - #11 MCP confidentiality and the CA-review claim in the header: header, §6.5, §7.1.
  - #12 voice: §7.1 #9.
  - #13 dated decisions: §11.
  - #14 factual fixes: §3.1, §6.1, §11.2, §12.3.
- **Completeness:** all of A–G were accepted, with the exceptions below. Locations: segments S11, ICMAB, RMG and fund applicants (§3.1); generic rule pack, valuation, view analytics, narrative, bank presets, imports, firm templates (§4.6); NFRs and telemetry (§8.3); pending inbox, concurrency, CIMD, MCP Registry, quotas, model pinning, AI disclosure, voice privacy, Bangla tokens (§7.1); liability and misuse (§6.5); BB outsourcing gate, Finance Act timing, healthcare items (§9.2, §11.2); business case, IP, content ops, support (§10.5, §11); Bangla-reports conflict (§12.2).

**Rejected or partly rejected:**

| Critique | Decision | Reason |
|---|---|---|
| Red-team #7: "minimum-tax credit carry-forward is unsupported in any verified source; default to no credit" | **Rejected** | PwC Tax Summaries (reviewed 31 Jul 2026) states that turnover tax paid above regular tax "is allowed to be carried forward and adjusted against any subsequent period's regular tax liability". The credit stays, flagged for CA confirmation of conditions |
| Red-team #5: "15% non-creditable reverse-charge VAT on imported AI and STT" in the margin maths | **Partly rejected** | Reverse-charge VAT is normally creditable for a VAT-taxable supplier. It becomes a cost only if Finioo takes a VAT exemption. §10.3 shows both cases; withholding remains UNVERIFIED |
| Red-team #1: "half the revenue forecast comes from a segment V1 does not serve" | **Partly rejected** | Medium and large companies' *project and expansion feasibility* is served by V1. Only their recurring FP&A is not. §10.1 splits the ৳2.7 Cr line accordingly (~৳0.5 Cr served, ~৳2.2 Cr V2). The conclusion stands: the V1 business case is ~৳3.1 Cr, not ৳5.7 Cr. *Superseded (revision 3, §10.1).* |
| Red-team #10: move the cap table to V1.x (justified only by global founders) | **Partly rejected** | The founder named fundraising as a core use, and BetterHealth needs a cap table. Priced rounds, pool and fully diluted shares stay in V1 (small once the share ledger exists). SAFEs, notes and the preference waterfall move to V1.x. *Superseded (revision 3: SAFEs in weeks 13–14; notes and waterfall V1-MUST on the cut list).* |
| Red-team #13: "name the 8–9 engineers" in this document | **Converted** | Names and current assignments are not in the research. This is now a dated ★ decision (§11 #16, week 2). *Withdrawn by D4 (one engineer + Claude).* |
| Red-team #13: pick ap-southeast-1 "for Bedrock parity" | **Accepted, different reason** | Singapore is chosen as the single region. Bedrock model parity was not verified, so the reason given is latency plus legal review |
| Red-team #8: "I-1 (A = L + E) cannot fail" | **Partly rejected** | With balanced postings it cannot fail from modeling errors, but it still catches statement-mapping and report-generation bugs. It stays as a hard identity (H-1) and is no longer presented as evidence of accuracy |
| Red-team #9: Fathom Portfolio "has no forecasting" | **Corrected wording** | The research verifies "portfolio dashboards" and "no consolidations", not "no forecasting". §4.4 uses the verified wording; the $18/company Pro benchmark is adopted |
| Red-team #14 and completeness #5: "the ~May 2027 PDPA window has no primary source" | **Partly rejected** | It is derived from the 6 Nov 2025 gazette date plus an 18-month window reported by a law-firm summary (secondary). It is kept as "derived", with Act No. 63 of 2026 marked UNVERIFIED |
| Completeness #4: "cfo.ai's rename destroyed its SEO" has no source | **Partly rejected** | `comp-fpa` §2 and §7.3 state it as an analyst judgment. It is now worded as a judgment, not a measured fact |
| Completeness #14: valuation helper as V1-MUST for Fundraise mode | **Rejected for V1** | Founders are not the V1 target. Classed V1.x. *Superseded by D2: V1-MUST (C-9), cut item 4.* |
| Completeness #11: add an India pack in V1.x *or* remove India from the SOM | **Resolved by removal** | India and global revenue are excluded from the V1 business case. An India pack is considered only when international billing exists. *Superseded by D2: global SaaS revenue is in the business case (§10.1).* |
| Completeness #16: share-link view analytics as V1.x | **Partly accepted** | A basic open log (who opened which version, when) is V1-MUST because it is also a confidentiality and audit control. Page-level analytics are V1.x |

---

## 14. Revision 3 change log (2026-10-20)

Revision 3 applies the founder decisions of 2026-10-20 (`DECISIONS.md`) and the four rev-3 research reports. Revision 2's review log (§13) is kept for history.

| Section | What changed | Driven by |
|---|---|---|
| Header, all prose | Product name **Finioo** everywhere (file names and paths unchanged); audience is the founder + Claude; status reflects decided and open items | Decisions 1, 4 |
| §0 | Rewritten: founders-first; AI co-pilot (interview, research and propose, bulk edits, recommendations); solo + AI build; realistic dates (P50 Mon 2 Aug 2027; Mon 27 Sep 2027 with cuts; full-scope P80 restated in §14.1) | All decisions |
| §1 | Kept (PoC audit). Edits: golden models no longer "built by a CA"; build-new list and stack notes updated | Decisions 4, 5 |
| §2 | Positioning, category, companion verbs (adds **Advise**) and "is NOT" list rewritten for founders; "AI never acts on its own" added | Decisions 2, 3 |
| §3 | Personas A and B replace the CA beachhead; segment map moves CA firms, SME promoters and CFOs to later; founder-run validation V-1 to V-6 (V-7 added in §14.1) replaces the P0 gate; one template set and IA | Decision 2 |
| §4.1–4.5 | Kept, with beachhead references updated (reference tiers now plan tools and AI-native founder tools; advisor tier is LATER) | Decision 2 |
| §4.6 | **Replaced** by the 157-row founder-first parity checklist (97 V1-MUST, 42 V1.x, 13 LATER, 5 NEVER) with CPO reconciliation notes | `rev3-founder-personas-parity` |
| §5 | Differentiators rewritten: numbers you can defend; co-pilot that interviews, researches and advises; hospital project finance for founders; correct fundraising mechanics; full-power MCP | All rev-3 reports |
| §6 | No-CA accuracy plan: five layers, eight ranked oracles, H-13–H-19, golden models G1/G2 + Square replay, staged test plan, public-claims policy and CA triggers. **Corrections:** borrowing-cost toggle; VAT thresholds; rounding half away from zero; "CA retained" gate removed | `rev3-accuracy-without-ca` |
| §7 | Approval gating, propose-by-default and R0–R4 execution bans **removed**; "AI does what is asked" + silent safety net + number-trust rules + intent binding + injection defences; six co-pilot modes; 25-tool MCP; voice auto-send; solo stack; live-priced AI cost | Decision 3, `rev3-ai-copilot`, `rev3-lean-scope-solo-ai` |
| §8 | Object model simplified (scenarios as override layers, version table, interview state, findings, summary actuals); module map for SaaS / Hospital / Generic; NFRs solo-sized (bus factor added) | `rev3-lean-scope-solo-ai` |
| §9 | **Squad and 179 engineer-week sizing removed.** Solo plan with milestones M1–M5, a week-by-week table, reconciliation of four estimates, merged cut order, launch criteria and re-plan points | Decision 4 |
| §10 | Founder pricing hypotheses (global and BD; Raise Pack; Project licence); revised market read (BD under ~৳1 Cr Year-3 without global billing); solo run cost; billing, entity and VAT kept open; advisor plan withdrawn | Decisions 2, 6 |
| §11 | Decisions 1–4 marked **DECIDED (founder, 2026-10-20)**; CA, legal/VAT, budget and billing open with solo-sized recommendations; engineering decisions E1–E7; risks and open research rewritten | All decisions |
| §12 | Four rev-3 reports added; revision-3 conflict table added; new sources, including the billing-route checks | — |

**Withdrawn from revision 2:** the CA/loan-modeler beachhead and week-6 validation gate; the brand go/no-go; the 8–9 engineer squad, team-allocation decision and 13-FTE budget; "CA retained" as an exit gate and CA-built golden models; propose-by-default MCP, risk classes R0–R4, the pending ChangeSet inbox, per-entity external-AI switch and "no share or export for AI"; the advisor workspace, firm templates and Advisor plan; bank presets as V1-MUST; trial-balance import, SME template, FX debt, lock-up, WPPF and full Bangla UI as V1-MUST; Keycloak/AWS/Redis/Python/Java infrastructure.

### 14.1 Critique edits (2026-10-20, same day)

Two critiques were applied: a **consistency check** of revision 3 against the founder decisions (35 points) and a **founder-persona critique** (12 findings, written as Rafi/Maya and as a ৳250 crore hospital promoter). Points that reverse a founder decision were rejected.

**Accepted (where they landed):**
- **Consistency, all 35 points:** status line (header); R/E numbering aligned with `DECISIONS.md` and revised items #9–#12 marked RECOMMENDED as R9–R12 (§11.0); intent binding rewritten so it never gates the founder (§7.1 #6, §7.5, DECISIONS D3); S4 and accuracy-page dates (§6.4, §6.5, §9.3); early option redefined to ≈ Mon 19 Jul 2027 without an expired BD pack (§9.2, §9.5); week-26 test counts commitments (§9.6); Alpha-0 = 13 named tools, `simulate_changes` at Alpha-1 (§7.4, §9.3); week 6 for outside founders (§10.4); effort line (§0); MUST vs cuttable split (§9.1); G-3 billing design-in (§4.6-G); BD price justified by persona A's range (§10.2); CA firms LATER (§10.1); SAM caveat (§10.1); Fathom as LATER reference (§4.4); one bank-preset trigger (§3.1, D-12, §9.1); one prompt list, no "bank pack" names (§7.4, F-15); cross-references (§4.6, §11.0, §12.2, §13); revision-3 rows for beachhead, governance and BvA (§12.2); supersession notes in §13; V1-MUST size recount (§4.6.9).
- **Founder critique:**
  - #1: founder allocation confirmed in week 1 (4a); P80 restated from the co-pilot estimate; **Plan S** as the week-12 fallback (§9.5). *Partly:* Plan S is a fallback, not the plan of record, because the founder chose both personas and persona B carries the BDT revenue.
  - #2: paid founder-assisted pilots from Alpha-1/Alpha-2; re-plan checks count payments or signed commitments; invoicing route by week 8 (§9.6, §10.2, 6c-i, 6d).
  - #3: Free tier is a quota, not the whole product; BYO-AI is a cost saving (§10.2, G-1). Decision 3 is kept: every surface has the same powers on every plan.
  - #4: VC review / credit-officer review as the lead recommendations surface; meeting mode; success = decisions changed (§7.2, §8.3).
  - #5: xlsx-values and bank-statement prefill, AI actuals mapping and the Stripe CSV preset in V1 (D-1, D-7); the Stripe live connection is first in V1.x.
  - #6: V-2 in weeks 1–4 with 2 bankers; DSL limited to Excel-mappable functions from week 1; driver-layer formulas promoted if V-2 says so (§4.6, D-17).
  - #7: bed categories, departments, licence milestones, security coverage, D/E cap, +300 bps bank case, 4 credit-appraisal detectors; B-26 promotion path; V-4 by week 8 (§3.3, §3.4, §4.6-B, §6.6, §7.6, §9.3). The policy rate is corrected to 9.50% (the critique said 10%).
  - #8 (in part): pricing-test recipe, 3 of 4 mini-tools and the deck numbers pack added to the cut order; Generic and clinic/diagnostic presets and members were already on it (§9.5).
  - #9: as consistency #5–#6; change-notice emails only for MCP/token writes (§7.1).
  - #10: V-7 local comparables and CFO/banker interviews before self-serve hospital beta; "N local comparables" on proposals (§3.4, §11.2).
  - #11: monthly "runway/DSCR moved" email in V1 (suggest-only); Raise Pack converts to Founder with the loop set up; "what changed since the last share"; cfo.ai's founder relaunch added as a risk; construction subscription tied to the bank's documents (§4.6, §10.2, §11.1).
  - #12: free editor seat for the promoter's CA or consultant; CAs as users, not the beachhead buyer (§3.3, §10.2).

**Rejected or partly rejected:**

| Critique | Decision | Reason |
|---|---|---|
| Founder #8(a): cut the REST API from V1 | **Rejected** | Decision 3 names the API alongside MCP. REST stays as a thin layer generated from the registry and built last |
| Founder #8(b), #5: cut push-to-talk voice and Bangla STT from V1 | **Rejected** | Decision 3 names push-to-talk (Option/Alt). Voice stays beta and off the critical path; it remains late in the cut order (item 11), where cutting it entirely is the founder's call |
| Founder #8(e): drop the N-version Python reference and Stryker before launch | **Rejected** | Accuracy is the founder's first requirement and there is no guaranteed CA; these are the main defence against correlated AI error. The cut order never cuts accuracy |
| Founder #8(f): cut MCP to ~12 tools | **Rejected** | Decision 3 gives MCP the same powers as the UI. The 25 tools are thin wrappers on one registry; 13 ship at Alpha-0 |
| Founder #1: make the split release the plan of record | **Partly rejected** | Adopted as Plan S, triggered at week 12, because both personas are the founder's chosen first customers |
| Founder #3: Free = read-only MCP | **Partly rejected** | Read-only would remove a decision-3 power on one surface. Free keeps the same powers within a write quota instead; the commercial point (no free full product) is met |
| Founder #2: cfo.ai MCP "only in paid plans at $295" | **Corrected** | The pricing page (re-fetched 2026-10-20) shows $375 annual / $500 monthly with MCP; there is no free plan, only a 14-day trial |
| Consistency #9: charge nothing until the week-30 decisions | **Partly rejected** | Superseded by founder #2: a narrow invoicing route and IP/entity by week 8 allow paid pilots; the full entity, VAT and subscription rail stay at week 30 |

*End of document. Next step: in week 1 (Mon 2 Nov 2026) the founder confirms E1–E5, R1 and his time allocation (4a) and starts the V-2 calls; he signs the G1-core spec in week 3 and ships Alpha-0 on Fri 27 Nov 2026. The first re-baseline is at Alpha-1 (Fri 11 Dec 2026); the invoicing route for paid pilots and IP/entity are due by week 8; Plan S is decided at week 12.*
