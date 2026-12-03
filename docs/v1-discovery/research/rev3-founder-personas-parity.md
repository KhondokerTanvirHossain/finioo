# Rev-3 input: founder personas, journeys and the founder-first parity checklist

| | |
|---|---|
| **Document** | Research input for revision 3 of the Finioo V1 plan |
| **Date** | 2026-10-20 |
| **Role** | Senior PM, founder tools |
| **Supersedes** | `FINIO_V1_PRODUCT_UNDERSTANDING.md` (rev 2) **§3 (users and beachhead), §4.6 (parity checklist) and the AI approval policy in §7.1 #5**, where they conflict with the founder decisions of 2026-10-20. Rev 2 itself is not modified |
| **Inputs** | Rev 2; research reports `01`, `02`, `03`, `comp-startup-smb`, `comp-fpa`, `comp-ai-native`, `seg-healthcare`, `seg-market-bd`, `ai-architecture`; new web checks on 2026-10-20 (§11) |
| **Conventions** | `[03 §4]` cites a research report section. `[W#]` cites a web source in §11 (all accessed 2026-10-20). **UNVERIFIED** marks a claim that must not be used in marketing or as a product default until it is checked. "No CA review" means no chartered accountant has checked the statement |

---

## 0. Summary

**Who we build for.** We serve two founder personas with one product:
- **Persona A: the small-SaaS founder.** Bangladeshi and global, English-speaking. They raise money, manage runway, set prices, plan hiring and send investor updates.
- **Persona B: the hospital founder or promoter.** Primarily in Bangladesh and South Asia. They put ৳50–500 crore into a hospital, clinic or diagnostic centre and must convince co-investors and a bank.

These two personas have more in common than the rev-2 segment map suggests:
- **Both are fundraisers.** The SaaS founder raises SAFEs or a priced round. The hospital promoter raises sponsor equity, money from doctor-shareholders and a term loan.
- **Both need the same core:** an integrated model they can defend, a "how much money, from whom, when" plan, a shareable pack, and monthly updates afterwards.
- **They differ in the revenue engine and in depth.** SaaS revenue comes from a subscription engine. Hospital revenue comes from capacity × utilisation × yield. The hospital adds capex, construction, debt and DSCR depth.

**What changes from rev 2:**

| Area | Rev 2 | Rev 3 |
|---|---|---|
| Beachhead | CA firms and loan modelers; founders "served, not targeted" | **Founders are the beachhead.** Advisors, the multi-client workspace, bank presets, the firm template library and per-client MCP scopes leave V1 |
| AI policy | "Propose, then approve" with risk classes R0–R4 | **The AI does whatever the founder asks**, including changing 100 inputs in one go, sharing and exporting. Undo, history and attribution stay as a silent safety net |
| AI's role | Edit the model | **The AI is the interviewer, the researcher and the advisor.** It collects inputs, researches and proposes values the founder doesn't know (with ranges and sources), and makes recommendations. **The recommendations are the product's key value** |
| Founder features | SAFEs/notes, valuation helper, investor updates and plan-vs-actual were V1.x | **They become V1-MUST in light form.** Without them persona A has no reason to stay after the raise |
| Team and scope | An 8–9 engineer squad | **One engineer plus Claude.** About 20 heavy rev-2 V1-MUST items leave V1, including the advisor workspace, bank presets, trial-balance import, FX-denominated debt, the full landed-cost builder, Bangla UI, grid editing, comments and the approval machinery. About 18 founder items arrive, mostly small. **Even so, the V1-MUST list at face value is too large for one release by one engineer.** §7.9 gives three build slices and a cut order |

**The aha moment in the first 10 minutes:**
- **Persona A:** "I now know my cash-zero date, how much I must raise and when to start, and what the round does to my ownership. Every number reconciles."
- **Persona B:** "I can see my total project cost, how much equity my sponsors must put in each quarter, and that the bank's DSCR fails in years 1–4. One click shows the fix that makes it pass."

**One template set and one information architecture** serve both personas:
- **Templates** are presets over one shared module library. V1 ships **SaaS Startup**, **Healthcare Project** (hospital, with clinic and diagnostic-centre presets) and a **Generic business** fallback.
- **Purposes** (*Raise*, *Project*, *Operate*) change the home KPIs and the default outputs, not the engine.
- **One information architecture:** Home → Build → Results → Scenarios → Funding → Outputs → Actuals. A chat and voice dock plus a recommendations panel sit on every screen (§8).

**The biggest risks this report finds:**
1. **Persona A's revenue depends on international billing, which is undecided.** Bangladeshi SaaS founders have low willingness to pay: there were 6 deals in H1 2026 with 0% domestic money `[seg-market-bd §3.2]`. If only BDT billing exists at launch, **persona B is the revenue and persona A is usage, distribution and dogfood.** The billing decision should be taken knowing this.
2. **AI-generated plans are now nearly free.** Venturekit is free, then $8/month; ModelUp is $4.99/month `[W3, W9]`. Finioo cannot win on "a plan in minutes". It wins on numbers that reconcile, cap-table and SAFE correctness, a sourced research trail, recommendations, and the monthly loop.
3. **Without a CA, accuracy rests on independent golden models** built by the founder and Claude as a separate Excel implementation, on published oracles (YC's SAFE conversion maths, the Labaid/IFC deal structure) and on property tests. Bangladesh tax packs ship labelled "not yet reviewed by a chartered accountant" until a CA signs them.

---

## 1. What the founder decisions change, and how this report applies them

| # | Decision (2026-10-20) | Effect on this report |
|---|---|---|
| 1 | Name is **Finioo** | Used throughout. Brand is not discussed |
| 2 | First customer is founders: (A) small SaaS, (B) hospital promoters. Advisors and CFO FP&A come later | Personas, journeys and parity are re-derived for A and B. Rev-2 P3 (CA) and P4 (CFO) are LATER. Rev-2 P1 (Rafi) becomes persona A; rev-2 P2 (hospital CFO) is re-framed as the promoter, who may have a finance person |
| 3 | The AI does whatever is asked; it interviews, researches, proposes and recommends; there is no approval gating | The rev-2 risk-class table (R0–R4), the pending-ChangeSet inbox, propose-by-default MCP, the per-entity external-AI switch and "no export or sharing tool for AI" are **removed from V1**. Kept as silent safety: an operation log, undo (including "undo everything the AI did in this conversation"), attribution, immutable shared snapshots and revocable links. These **do not block** anything |
| 4 | The team is the founder (one engineer) plus Claude | Each V1-MUST row carries a rough size. Anything not needed by A or B to reach their first deliverable is moved out |
| 5 | A CA reviewer is not guaranteed and not from week 1 | No item depends on a CA gate. Tax packs ship with a visible "not CA-reviewed" status. Golden models use independent implementations and public oracles (§9) |
| 6 | Entity, VAT, budget and billing are undecided | Billing is a V1-MUST capability, but **which rail** is left open. §6 shows how each billing outcome changes the revenue weight of A vs B |

**Does the research "strongly say otherwise" about the persona assumptions?**

- **SaaS founders, Bangladesh and global: the assumption holds for usage but is weak for Bangladeshi revenue.**
  - Bangladeshi startup funding was $6M across 6 deals in H1 2026, with 0% domestic participation `[seg-market-bd §0, §3.2]`.
  - Bangladeshi SaaS founders exist, mostly bootstrapped or pre-seed, and raise from foreign investors in USD and English `[seg-market-bd §3.2]`.
  - So the product must be English-first, show USD, and follow global investor conventions (post-money SAFEs, a 1x non-participating preference) even for Bangladeshi founders.
- **Hospital founders, primarily Bangladesh and South Asia: the assumption holds.**
  - The Bangladesh demand thesis (keeping patients home who now go abroad), the bank-loan route and the tax mechanics are all local `[seg-healthcare §1, §3, §6]`.
  - India is the natural second market, because Indian banks and promoters also use project reports with DSCR. No dedicated SaaS for Indian hospital project reports was found; consultants and student-style Excel models dominate `[W14]`.

---

## 2. Persona A: the small-SaaS founder

### 2.1 Who they are (three states of the same person)

| Sub-persona | Example | Main job right now | Share of use (hypothesis) |
|---|---|---|---|
| **A1. Raising founder** (pre-seed to Series A) | Rafi, 14-person B2B SaaS in Dhaka, ৳1.2M MRR, raising $1.5M from a Singapore VC, two local angels and maybe Startup Bangladesh `[03 §4]`. Or Maya, a 6-person dev-tools SaaS in Lisbon raising a $750K pre-seed on SAFEs | Investor model, raise size, dilution, deck numbers, live what-ifs in meetings | Spiky. Intense for 2–3 months around a raise `[03 §4.1]` |
| **A2. Post-raise operating founder** | The same founders 1–18 months after closing | Monthly investor update, runway watch, hiring pace, plan vs actual, when to raise next | Monthly. This is the **retention loop** `[03 §4.5, comp-startup-smb §2.19]` |
| **A3. Bootstrapped founder** | A two-founder Bangladeshi SaaS selling to SMEs; a solo global indie SaaS | Pricing, profitability, "can we afford a hire?", default-alive check, sometimes a bank or overdraft loan | Monthly to quarterly. The lowest willingness to pay |

The same account moves A1 → A2 → A1 over a company's life. The product must not treat "fundraising model" as a one-off. Episodic tools of that kind died (Finmark sunset; Pulley shutting down; Forecastr and ProjectionHub turned into services) `[comp-startup-smb §0–1]`.

### 2.2 Jobs to be done

| # | When… | I want to… | So I can… | Frequency |
|---|---|---|---|---|
| A-J1 | …I decide whether and when to raise | know my cash-zero date, whether I am default alive, and when I must start raising | avoid raising from a position of weakness | Monthly, and constantly when runway is under 12 months |
| A-J2 | …I prepare a raise | build a defensible 3–5 year plan tied to the raise amount and the use of funds | answer VC analysts without a freelance modeler | Per raise |
| A-J3 | …an investor asks "what if churn is 4%?" | change it live (typed or spoken) and see runway, ARR and burn move | keep credibility in the meeting | Daily during a raise |
| A-J4 | …I negotiate terms | model SAFEs and notes converting, the pool top-up and the priced round, and see fully diluted ownership and the exit payout | understand dilution before I sign | Per raise |
| A-J5 | …I set or change prices | test price and plan-mix changes against conversion and churn | grow revenue without guessing | Quarterly |
| A-J6 | …I plan hiring | add roles by month and see the effect on burn and runway | hire as fast as the cash allows | Monthly |
| A-J7 | …a month closes | compare actuals with plan, re-forecast runway, and draft the investor update | keep investors informed in 30 minutes, not 2 days | Monthly |
| A-J8 | …I don't know a number (CAC, churn, salaries in Dhaka, AWS cost per user) | get a researched, sourced range and a proposed value | fill the model honestly instead of inventing numbers | Often in the first sessions |
| A-J9 | …I want advice | get concrete recommendations ("raise 4 months earlier", "annual prepay improves cash by X") I can apply as a scenario | make better decisions, not only better spreadsheets | Every session |

### 2.3 Trigger moments (when they look for a tool)

- **Runway drops below about 12 months**, or the board or lead investor asks "when do you raise?"
- **A VC asks for "the model"** after a first meeting, or a data-room checklist lands.
- **A term sheet or SAFE arrives** and the founder can't see what it does to their ownership `[03 §4.1]`.
- **The first investor-update deadline after a close.**
- **Pricing changes,** such as a new tier, a price rise, or a move to annual billing.
- **A key hire or team expansion** is planned.
- **An accelerator application or demo day** (e.g. Startup Bangladesh, BSIC, YC) needs standard financials `[seg-market-bd §3.2]`.
- **A tool dies or migrates,** e.g. Pulley shutting down on 2026-12-08 `[comp-startup-smb §2.20]`.

### 2.4 Deliverables they must walk away with

| # | Deliverable | What "good" looks like (VC-analyst standard) | V1 class |
|---|---|---|---|
| A-D1 | **Investor model** | Integrated P&L, balance sheet and cash flow; monthly for 36 months then annual to year 5; base, downside and upside cases; an assumptions tab with sources; checks pass `[03 §4.2]` | V1-MUST |
| A-D2 | **Deck numbers pack** | Revenue/ARR, burn, cash, headcount and unit-economics charts and tables, exportable as images or CSV; "the ask" (raise, use of funds, months of runway, milestones reached by cash-out) | V1-MUST |
| A-D3 | **Runway and burn plan** | Cash-zero date, default alive or dead, the raise-by date (cash-zero minus raise duration minus buffer), and the raise size needed for N months of runway | V1-MUST |
| A-D4 | **Hiring plan** | Roles by month, salaries by location, benefits, effect on burn | V1-MUST |
| A-D5 | **Pricing test** | Side-by-side price and plan-mix scenarios with explicit conversion and churn elasticity assumptions; effect on MRR, payback and runway | V1-MUST (a recipe on scenarios) |
| A-D6 | **Unit-economics pack** | CAC (paid and blended), payback, gross-margin-adjusted LTV, burn multiple, NRR/GRR, MRR bridge, Rule of 40 (year on year) with one definition per KPI `[02 H-1–H-9]` | V1-MUST |
| A-D7 | **Cap table and dilution** | Current shares; SAFEs and notes converted; pro-forma round with pre-money pool top-up; fully diluted ownership; exit waterfall with a 1x non-participating preference `[03 §4.2, 02 H-12]` | V1-MUST |
| A-D8 | **Valuation support** | VC-method and revenue-multiple ranges with sources; implied dilution at each valuation | V1-MUST (light) |
| A-D9 | **Excel file and live read-only link** | Formatted Excel (assumptions, statements, metrics, check rows); a link with an open log (who opened which snapshot, when) | V1-MUST (driver-layer live formulas V1.x; see §7 D-16) |
| A-D10 | **Monthly investor update** | KPIs, plan vs actual, cash and runway, highlights, lowlights and asks: AI-drafted, editable, shareable | V1-MUST (light) |

### 2.5 What they use today, and what hurts

| Tool | Typical cost | Pain |
|---|---|---|
| Google Sheets or Excel templates (Foresight/Hemrock Standard Financial Model, accelerator or VC templates) | Free to pay-what-you-want `[comp-startup-smb §2.18]` | They break when edited; formulas are hard to explain under questioning; not localised for Bangladesh (tax, salaries, BDT) `[03 §4.6]` |
| ChatGPT or Claude plus a spreadsheet (Claude for Excel is GA on paid Claude plans) | ~$20/month | Fast but unverifiable. In WSP's 2026 test every tool failed circularity and debt, and Claude and Shortcut invented historical figures behind correct subtotals `[comp-startup-smb §2.22]`. Guides now say "AI scaffolds; founders must own the inputs VCs grill you on" `[W12, W13]` |
| AI business-plan generators (PrometAI, Venturekit, 15minuteplan, Upmetrics AI, ModelUp, FinModel Pro) | $0–145/month `[W1, W3, W9]` | Narrative-first. The financials are thin or unreliable; a competitor's review rates 15minuteplan's forecasting 2.6/5 (competitor-authored) `[W2]`. No SAFE or cap-table logic, no actuals loop |
| Freelance modeler | $300–2,000 per model; ৳50K–2 lakh locally (UNVERIFIED) `[03 §4.6]` | A slow black box that can't be iterated live in a meeting |
| Carta, Cake or Pulley for the cap table | Carta Launch free (≤25 stakeholders, ≤$1M raised); priced-round modeling appears to need a paid tier (UNVERIFIED for 2026) `[W5]`; Pulley closes 2026-12-08 | Not linked to the operating model or runway. Cake and Carta do not list Bangladesh entities `[comp-startup-smb §2.20]` |
| Visible, Notion or email for investor updates | Visible free to $249/month `[W6]` | Numbers are pasted in by hand from the model, so they drift |
| cfo.ai (formerly Runway) | $375–1,500/month `[comp-startup-smb §2.11]` | Upmarket and US-integration-centric. Out of reach for BD and pre-seed founders |
| Forecastr (software plus analyst) | $5,000–10,000/year `[W4]` | Priced as a service |

**The common pain:** founders juggle 3–5 disconnected tools (model, cap table, deck, update tool, AI chat). The numbers drift apart, and nobody can show why a number is what it is.

### 2.6 Willingness to pay (WTP)

| Market | Evidence | WTP hypothesis (to test) |
|---|---|---|
| **Bangladesh** | ৳0–1,500/month self-serve (`seg-market-bd §3.1`); ৳2–6K/month during a raise, or a ৳15–40K one-off "Raise Pack" (`03 §4.5`); local SaaS tolerance ৳1–6K/month (`seg-market-bd §5.2`). Card cap of $300 per transaction on foreign SaaS (`seg-market-bd §7`) | **Free for most.** About ৳1,000–2,000/month or ৳15–25K/year when raising. Accelerator-sponsored seats. A one-off Raise Pack of about ৳15–25K. **Low volume:** dozens of raising companies a year, not thousands |
| **Global (English-speaking)** | Plan tools $14–75/month (LivePlan, Upmetrics, Brixx); PrometAI $55 and $145 monthly; Venturekit free, then $8/month (annual); ModelUp $4.99/month; Visible $59–249/month; Equidam $149.90–380.90 per 2 months of access; Carta Build ~$1,600/year (2023, likely outdated); cfo.ai $375+; Forecastr $5K+/year `[comp-startup-smb §5, W1, W3, W5, W6, W9, rev2 §4.4]` | **$29–59/month** while raising, or about $290–490/year. A one-off Raise Pack of about $149–299 (3–6 months). Free tier with BYO-AI via MCP. WTP rises if the investor-update loop replaces Visible or Notion (anchor $59–129) |

**What makes them pay:**
- A raise within 90 days.
- A term sheet or SAFE to understand.
- The investor-update habit (monthly value).
- Not having to pay a modeler.

**What makes them churn:** the round closes and nothing brings them back. That is why A-D10 (investor update) and plan vs actual are V1-MUST in rev 3.

### 2.7 The aha moment in the first 10 minutes

| Minute | What happens | What the founder feels |
|---|---|---|
| 0–1 | Sign in with Google. Choose "I'm a SaaS founder", or just type: "B2B SaaS, $18K MRR, 9 people, $420K in the bank, want to raise a seed." Optionally drop in a pitch deck PDF | No form wall |
| 1–4 | **The AI interviews** with about 8 questions it couldn't infer: plans and prices, new customers per month, churn, gross margin, team by role, other monthly costs, SAFEs already signed. For each question there is an **"I don't know" button.** The AI then proposes a value with a range and a source, e.g. "Seed-stage B2B SMB logo churn is often 2–4% per month; I'll use 3% and flag it" (benchmark library first, web research second) | "It knows my business model and doesn't make me fill 120 fields" |
| 4–6 | The model appears: cash-zero date, months of runway, default alive or dead, a burn and ARR chart, checks green. **First recommendations:** "At this burn you hit zero in Aug 2027. Raise-by date: Feb 2027 (6-month process + 3-month buffer). To get 24 months of runway at your hiring plan, raise ~$2.1M." | "I now know when I must raise and how much" |
| 6–8 | Hold Option/Alt and say "What if churn is 4% and we hire 3 engineers in March?" The change applies instantly; runway moves from 17 to 12 months, and one undo reverts it | "I can do this live in an investor meeting" |
| 8–10 | "We have two SAFEs: $150K at a $6M post-money cap and $100K at $8M. Model a $2M seed at $10M pre with a 10% pool." The pro-forma cap table appears: founders at X% fully diluted, the SAFE conversions shown, the pool shuffle explained. Share link created | "Finally I understand my dilution, and every number reconciles" |

**Activation (persona A):** within the first session, (1) a model with zero failed checks, (2) at least one what-if scenario, and (3) a cap table or runway view the founder saves or shares.

---

## 3. Persona B: the hospital founder or promoter

### 3.1 Who they are

| Sub-persona | Example | Size of money | Who actually uses Finioo |
|---|---|---|---|
| **B1. Doctor-led promoter group** | A group of senior consultants pooling equity, often with a local business family, for a 100–250 bed hospital in a divisional city `[seg-healthcare §2]` | ৳80–400 crore. Capex per bed of ৳0.9–2.5 crore (Labaid 1.66, GPT 0.9–1.0) `[seg-healthcare §9.2]` | The lead promoter (a doctor, often not a finance person) plus an accountant or a hired consultant |
| **B2. Business-family or conglomerate group** | A family group diversifying into a 250-bed tertiary hospital in Dhaka; possibly a DFI loan `[03 §6]` | ৳250–500+ crore | The group CFO or finance manager, with the chairman as the reader |
| **B3. Specialty or diagnostic founder** | A diagnostic-centre chain, eye hospital, dialysis or IVF centre, or mother-and-child hospital `[seg-healthcare §8]` | ৳5–80 crore | The founder-operator |
| **B4. Expansion of an existing facility** | A new tower, a cath lab or MRI service line, or a second branch | ৳10–150 crore | The CFO. This needs history (V1.x trial-balance import) |

A real Bangladeshi data point anchors the scale. IFC's loan to **Labaid Cardiac & General Hospital** (100 beds, Uttara) covered a project of **USD 13.4M** at about **60:40 debt to equity**, with a **10-year tenor including 3 years of grace**, and the loan was **denominated in BDT** `[seg-healthcare §6.2, W10]`. An older syndication shows the bank-led pattern: Agrani Bank led a ৳42 crore syndicated loan for a 250-bed, ৳84 crore Green Life Hospital on a 50% equity basis. The deal is historical; its date was not verified `[W11]`.

That the B1 doctor-shareholder pattern is common across Bangladeshi private hospitals is **UNVERIFIED**. `seg-healthcare §2` names it as a typical example; the prevalence needs 3–5 promoter interviews.

### 3.2 Jobs to be done

| # | When… | I want to… | So I can… |
|---|---|---|---|
| B-J1 | …we have land (or a lease) and an idea | know quickly whether a hospital of this size, in this city, with these services, is viable | decide go or no-go before spending on consultants and architects |
| B-J2 | …we design the project | size total project cost: land, civil, MEP, imported equipment at landed cost, IT, pre-operative costs, contingency, interest during construction (IDC) and working-capital margin `[03 §6.1]` | know how much money we really need |
| B-J3 | …we raise the money | design the means of finance: sponsor equity, money from doctor-shareholders and co-investors, and a term loan (amount, grace, tenor), with an **equity-call schedule** by quarter | tell each sponsor exactly how much and when |
| B-J4 | …we pitch co-investors | show equity IRR, payback, MOIC and per-share returns, with and without terminal value `[seg-healthcare §9.7]` | convince doctors and families to subscribe |
| B-J5 | …we apply to a bank | produce a feasibility report the credit committee accepts: cost of project, 10-year projections, a DSCR table under the bank's definition, break-even occupancy, sensitivity, and an assumption book with sources `[seg-healthcare §6.3]` | get the loan sanctioned without a 3–4 month consultant cycle |
| B-J6 | …the bank says "DSCR is too low in years 1–3" | see the fixes (phase beds, longer grace, DSRA, more equity, sculpting later), apply one, and resubmit the same day | avoid losing months in back-and-forth |
| B-J7 | …I don't know a number (occupancy ramp, ARPOB, nurse ratios, capex per bed, AMC %) | get a researched, sourced range and a proposed value, with Bangladeshi and Indian comparables | answer the banker's "where does 70% come from?" `[03 §6.4]` |
| B-J8 | …construction runs (24–36 months) | track capex spent and loan drawdowns against plan, re-plan for delays and overruns, and update the bank and sponsors | catch an IDC blow-up or an equity shortfall early |
| B-J9 | …we add a service line | appraise a cath lab, MRI or IVF unit on an incremental basis (NPV, IRR, payback) | make the capex decision properly |

### 3.3 Trigger moments

- **Land is secured,** or a lease or joint-venture offer arrives.
- **A sponsor group forms.** Doctors start asking "what will my shares return?"
- **A bank meeting is scheduled,** or a bank sends its appraisal checklist.
- **A DFI or PE investor shows interest** (IFC, BII, or Evercare/TPG-type investors) `[seg-healthcare §2]`.
- **The DGHS licence and approvals process starts.** Delays feed into IDC and DSCR `[seg-healthcare §7]`.
- **A cost overrun, FX move or construction delay** happens mid-project.
- **An expansion:** a new tower or a new service line.

### 3.4 Deliverables they must walk away with

| # | Deliverable | Contents | V1 class |
|---|---|---|---|
| B-D1 | **Cost of project and means of finance** | Land, building, MEP, equipment (landed), IT, pre-op, contingency, IDC, working-capital margin; sources (equity by sponsor class, term loan) `[seg-healthcare §6.3]` | V1-MUST |
| B-D2 | **Implementation schedule** | Construction S-curve; commissioning tranches (e.g. 150 then 250 beds); ramp curves per tranche | V1-MUST |
| B-D3 | **10–15 year projections** | P&L, balance sheet and cash flow; monthly in years 1–3, then annual; checks pass | V1-MUST |
| B-D4 | **Loan schedule and covenant table** | Drawdowns, IDC capitalised by phase, grace, repayments; DSCR yearly with minimum and average **under a stated definition** (local NP + Dep + Int, or CFADS); ICR, D/E, current ratio; DSRA | V1-MUST |
| B-D5 | **Investor returns** | Project IRR, equity IRR, NPV, payback and discounted payback, MOIC; **with and without terminal value side by side** `[seg-healthcare §9.7]` | V1-MUST |
| B-D6 | **Break-even** | Occupancy at EBITDA break-even and at cash break-even including debt service, per year | V1-MUST |
| B-D7 | **Sensitivity and scenarios** | Occupancy, ARPOB, capex overrun, a 6–12 month delay, +200 bp interest, FX on equipment; a 2-D table (occupancy × ARPOB → minimum DSCR) | V1-MUST |
| B-D8 | **Sponsor equity-call schedule** | Equity needed by quarter during construction, by sponsor class | V1-MUST (light) |
| B-D9 | **Feasibility report narrative** | Market (including the outward-medical-travel thesis), technical, regulatory and approvals, organisation, financial and risk chapters; AI-drafted with citations, edited by the founder | V1-MUST (PDF; DOCX V1.x) |
| B-D10 | **Assumption book** | Every driver with value, range, source, date and who set it (founder, template, benchmark, AI research) | V1-MUST |
| B-D11 | **Investor deck numbers** | Project summary, returns, ramp vs comparables chart, use of funds | V1-MUST |
| B-D12 | **Bank-ready Excel plus a locked "Bank submission vN" snapshot**, shared by link with an open log | | V1-MUST |
| B-D13 | **Monthly construction update** to the bank and sponsors | Capex spent vs plan, drawdowns, IDC, re-forecast opening date | V1-MUST (light, from summary actuals); full construction tracker V1.x |

### 3.5 What they use today, and what hurts

| Today | Cost | Pain |
|---|---|---|
| A consultancy or CA firm writes the feasibility study | ৳5–30 lakh, 3–4 months (UNVERIFIED range) `[03 §6.5]`; the extreme end is the EUR 323,860 donor co-funded bankable study for a 400-bed teaching hospital `[seg-healthcare §1]` | Slow; a black box; every bank comment means another paid revision; the model is not maintained during construction |
| The bank's own appraisal template, filled by the promoter's accountant | Staff time | Format-only, with no driver logic. Assumptions are tuned to pass DSCR `[seg-healthcare §11]` |
| In-house Excel | Staff time | Plugs, no IDC or minimum-tax logic, no sources |
| Excel hospital templates (FinModelsLab ~$109, Sharpsheets $119, eFinancialModels) | $100–150 one-time `[comp-startup-smb §2.23]` | Not Bangladeshi: no BDT, minimum tax, Bangladeshi benchmarks or bank layout |
| Narrative plan tools (Upmetrics hospital sample plans, LivePlan) | $14–40/month | Narrative, with no capacity × utilisation × yield engine, IDC or DSCR `[rev2 §5 #3]` |

**The common pain:** the promoter can't iterate. Every "what if we open 150 beds first?" costs a week and a consultant fee. And when the banker asks "where does 70% occupancy come from?", the promoter has no sourced answer.

### 3.6 Willingness to pay

| Market | Evidence | WTP hypothesis (to test) |
|---|---|---|
| **Bangladesh** | ৳50,000–3,00,000 per-project licence, or ৳1–5 lakh for a feasibility pack with expert review `[03 §6.5]`; consultant anchors ৳5–30 lakh (UNVERIFIED); SaaS ৳3–10K/month `[seg-market-bd §3.1]` | **A Project licence of ৳75K–1.5 lakh for 12 months for one project** (scenarios, bank and investor packs, unlimited viewers). Then **৳4–8K/month during construction** for the monthly update loop. Later: an optional partner-CA review when a CA partner exists |
| **South Asia (India)** | Consultants and student-style Excel; no SaaS found `[W14]` | Not in V1. It needs an India tax pack and CMA-style layouts (V1.x/LATER) |

This persona has the **highest per-account value and BDT-payable demand**, but **low volume.** The number of greenfield and expansion projects per year is UNVERIFIED; it could be tens to low hundreds `[rev2 §3.1 S5]`.

### 3.7 The aha moment in the first 10 minutes

| Minute | What happens | What the promoter feels |
|---|---|---|
| 0–2 | "We want a 250-bed hospital in Sylhet. Land is ours. About ৳300 crore. Bank loan 60%. Open in 2029." (typed or spoken, English or Banglish, e.g. "তিনশো কোটি", which the normaliser reads as 300 crore) | Talking about the project, not filling forms |
| 2–5 | **The AI interviews** about bed mix, phasing, services (OPD, diagnostics, OT, pharmacy), doctor engagement (salaried vs fee share), sponsor equity available, and the construction period. For each "don't know" it proposes values from the healthcare benchmark library. Example: "Greenfield year-1 occupancy: 20–30% (bank case), 35% (base). GPT Raipur ran at 12% in year 1 and Medanta broke even in its first year. I'll use the conservative bank case." It shows comparables and sources `[seg-healthcare §4.3]` | "It knows hospitals, and it shows where the numbers come from" |
| 5–7 | The feasibility snapshot appears: total project cost ৳X crore (including ৳Y crore IDC); equity ৳Z crore, with an **equity-call schedule** by quarter; break-even occupancy; equity IRR with and without terminal value | "Now I know how much my sponsors must put in, and when" |
| 7–9 | **A recommendation card in red:** "DSCR is 0.15–0.88 in years 1–4 under the local definition. A bank will likely ask for fixes. Options: (1) phase 150→250 beds, (2) 4-year grace, (3) DSRA of 2 quarters, (4) raise equity to 45%. Applying (1)+(2)+(3) gives a minimum DSCR of about 1.2." One click applies all three as a scenario and shows the before/after | "It told me what the bank will say, and how to fix it, before the meeting" |
| 9–10 | "Make a bank pack." A PDF and Excel are generated with sourced assumptions and the DSCR definition stated, saved as "Bank draft v1", with a share link | "This took 10 minutes, not 4 months" |

The DSCR numbers in this script come from the illustrative, AI-written `seg-healthcare §9.7` run. They show the behaviour; they are not benchmarks.

**Activation (persona B):** in the first session, a project with zero failed checks, a DSCR table, and at least one recommendation applied or one pack generated.

---

## 4. How the AI behaves for founders: interview → research → propose → recommend → act

Founder decision 3 makes this the core of the product. It is specified here so that the parity checklist (§7) can reference it.

### 4.1 The four AI roles

| Role | What it does | How it must work | Evidence it is wanted or feasible |
|---|---|---|---|
| **Interviewer** | Collects only the inputs the template needs and can't infer. Skips what it already knows from the founder's text, an uploaded deck or a quotation PDF | Each template defines a **question bank** (§4.2) with the driver each answer fills, the unit, the valid range and a fallback. The AI asks in batches of 3–5, in plain language, in English or Banglish. Answers become operations (`set_driver` and so on), so every answer is in history | ModelUp builds a 3-year model from about 11 questions `[W9]`; LivePlan has an "AI forecast builder through a conversation" `[comp-startup-smb §2.1]` |
| **Researcher** | When the founder says "I don't know", or the value looks off, it finds a **range plus a proposed point** with sources | Order: (1) Finioo's **benchmark library** (versioned, sourced, dated); (2) **live web research** via the Claude API web-search tool, which returns citations ($10 per 1,000 searches plus tokens; **not available on Amazon Bedrock**, so first-party API is required) `[W15]`. Every researched value stores `{value, low, high, unit, definition, sources[], as_of, method: "AI research"}` and appears in the assumption book | Founder decision 3(b). Bankers ask "where does 70% come from?" `[03 §6.4]`. Founder guides warn that AI otherwise "invents the inputs VCs grill you on" `[W13]` |
| **Advisor** | Gives **recommendations**: concrete, quantified and applicable as a scenario in one click | A recommendation catalogue (§4.3) of deterministic triggers on engine outputs, with the AI writing the explanation. The engine computes every number; the AI never does arithmetic `[rev2 §7.1 #3]` | Founder decision 3(c): "suggestions and recommendations are the key". cfo.ai, Clockwork and Fathom sell AI commentary and alerts `[comp-startup-smb §2.11–2.15]` |
| **Operator** | Does whatever is asked: one change or 100, structural edits, scenarios, sharing, exports, investor-update drafts | Requests become **one batch of typed operations**, applied atomically, with **one undo for the whole batch** and a **post-apply impact summary** (KPI deltas, checks). Hard-identity failures are engine errors, not permission gates: the batch is rejected with a diagnostic the AI can act on. Shared snapshots are never edited; edits go to the live model and a new snapshot is made on request | Founder decision 3 |

**Silent safety net (not gates).** These stay because they cost little and protect the founder without slowing them:
- The operation log, with actor, surface and client.
- "Undo everything the AI did in this conversation".
- Immutable shared snapshots, and links that can be revoked.
- An email notice when a link is created by the AI.
- Every number the AI states cites a model cell (verifier) `[rev2 §7.1 #8]`.

### 4.2 Minimum question banks (the interview)

**SaaS Startup (about 15 questions; about 8 asked on average after inference):**
1. What do you sell, to whom (B2B/B2C, SMB/mid-market/enterprise), and in which country or currency?
2. Pricing: plans, monthly price, annual-prepay discount.
3. Today: MRR (or pre-revenue), paying customers, and the last 3 months' new customers.
4. Expected new customers per month and growth, by channel (paid, outbound, organic). → "Don't know": benchmark growth rates by stage.
5. Logo and revenue churn; expansion. → "Don't know": stage and segment ranges with sources.
6. Gross-margin drivers: hosting per customer, payment fees, support.
7. Sales and marketing spend; CAC if known.
8. Team today: roles, salaries, location. Planned hires by month. → "Don't know": salary research by city and role (BD benchmark library; web research for global cities).
9. Other monthly costs (office, tools, legal).
10. Cash in bank today; any debt.
11. Money raised so far: SAFEs and notes (cap, discount, post- or pre-money), priced rounds, the share table.
12. The raise you plan: amount, instrument, target date, target runway.
13. Option pool today and the target after the round.
14. Fiscal-year start; entity country (tax pack: Bangladesh or generic); HoldCo flip planned?
15. Accounts receivable and payable terms if B2B (days).

**Healthcare Project (about 20 questions; about 12 asked on average):**
1. Facility type (hospital, clinic, diagnostic centre); city and region tier.
2. Licensed beds and bed mix (ward, cabin, ICU/HDU, NICU, day-care).
3. Phasing: beds per tranche and opening months.
4. Services and modules: IPD, OPD, emergency, OT/cath lab, lab, imaging, pharmacy, dialysis.
5. Land: owned (cost) or leased (rent); built-up area. → "Don't know": sq ft per bed range `[seg-healthcare §9.2]`.
6. Construction period and start date.
7. Construction and MEP cost per sq ft. → "Don't know": web research (Bangladeshi QS data is UNVERIFIED in the library); flagged as an estimate.
8. Equipment budget or list (upload quotation PDFs); currency; duty and LC charges.
9. Pricing: ARPOB target or tariff list; price escalation.
10. Occupancy ramp. → Bank, base and strong curves from comparables.
11. ALOS; OPD volume per room; tests per visit.
12. Doctor engagement per specialty: salaried, fee share or retainer.
13. Staffing ratios and the salary grid. → Ratio defaults; salary research.
14. Consumables %, utilities, AMC, marketing.
15. Payer mix and receivable days.
16. Sponsor equity available, and when; doctor-shareholders and other co-investors.
17. Loan: target amount or D:E, rate, tenor, grace, repayment profile, DSRA; Islamic or conventional (label).
18. The bank's DSCR definition if known; minimum DSCR covenant.
19. Entity type for tax (private limited, etc.); VAT status of services (exempt by default, flagged UNVERIFIED).
20. Exit or terminal-value assumption for the investor view.

### 4.3 Recommendation catalogue (V1 seed set)

Each recommendation has a **trigger** (deterministic, on engine output), a **quantified suggestion** (computed by the engine through goal seek or a scenario), and an **Apply as scenario** button.

| # | Persona | Trigger | Recommendation (example wording) |
|---|---|---|---|
| R-A1 | A | Cash-zero date less than 12 months away | "Start raising by <raise-by date>. At the current plan you need $X for 24 months of runway." |
| R-A2 | A | Default dead: break-even does not arrive before cash runs out at current growth and burn (Paul Graham's "default alive" test, `paulgraham.com/aord.html`, not re-fetched) | "Cut burn by $X/month or reach Y% growth to become default alive. Here are 3 levers ranked by effect." |
| R-A3 | A | Burn multiple above 2 | "Each new $1 of ARR costs $Z of burn. Delay hires A and B by one quarter to reach a burn multiple of 1.5." |
| R-A4 | A | CAC payback above 18–24 months (benchmark band) | "Payback is N months. Annual prepay at a 15% discount improves cash by $X in year 1." |
| R-A5 | A | Pricing below the benchmark band for the segment, or a single-plan model | "Test a +20% price with a 10% conversion drop and a new annual plan. Effect on MRR: +X%." (A pricing-test recipe) |
| R-A6 | A | Post-round pool smaller than planned hires' grants | "Your hiring plan needs ~N% pool. A pre-money top-up dilutes founders, not the new investor; here is the difference." |
| R-A7 | A | SAFE stack converts to more than 20–25% before the priced round | "Your SAFEs convert to X%. Consider a lower raise or a higher cap. Founders end at Y% fully diluted." |
| R-A8 | A | Model inconsistency, e.g. ARR growth implies more salespeople than are planned | "Hitting this growth needs ~N more account executives by <month>. Add them, or lower growth?" |
| R-B1 | B | DSCR below the covenant in any year | "DSCR is below 1.2× in years 1–4. Options ranked: phase beds, longer grace, DSRA, more equity. Applying 1+2+3 gives a minimum of 1.25×." |
| R-B2 | B | Equity IRR within 2–3 points of the lending rate, or most IRR coming from terminal value | "Equity IRR is 14.7%, but 4.4% without terminal value. Occupancy must reach X% or ARPOB ৳Y for an investable 18%." |
| R-B3 | B | Year-1 greenfield occupancy above 55%, or steady state above 85% | "This is above every comparable except Medanta. Banks will discount it. Switch to the bank case?" `[seg-healthcare §9.5]` |
| R-B4 | B | Minimum tax binding for several years | "Minimum tax (1% of gross receipts) applies in years 1–7 even with losses. That is ৳X crore of cash. This is expected; make sure your sponsors know." (BD rule pack, not CA-reviewed) |
| R-B5 | B | Imported equipment above X% of capex | "A 10% taka depreciation adds ৳X crore to project cost and Y months to payback. Consider a contingency or LC-margin timing." |
| R-B6 | B | Equity-call peak above the sponsors' stated capacity in a quarter | "Sponsors must put in ৳X crore in Q3 2028, above the ৳Y crore you said is available. Options: bring forward a tranche, add a co-investor, or reduce the bridge." |
| R-B7 | B | Construction delay or capex overrun shown in actuals | "A 6-month delay adds ৳X crore of IDC and moves the minimum DSCR to Y. Here is the revised bank update." |
| R-B8 | B | Any capacity utilisation above 100% (OT, imaging) | "MRI demand exceeds capacity from year 4. A second MRI pays back in N years." (A service-line case) |

---

## 5. End-to-end journeys

### 5.1 Persona A: first session → model → share with investors → monthly updates

| Stage | When | Surface | What the founder does | What Finioo does | Outputs and objects | Success signal |
|---|---|---|---|---|---|---|
| **0. Discover** | — | Google ("SaaS financial model", "SAFE dilution calculator"); MCP Registry and Claude directory; accelerator; LinkedIn and Facebook founder groups | Arrives with a question | Free mini-tools (runway calculator, SAFE dilution) lead into the full product | — | Sign-up |
| **1. First session** | 0–20 min | Web (chat dock plus Home); or the founder's own Claude via MCP | Describes the company; uploads a deck; answers the interview | Interview → model built from the SaaS template → research for unknown inputs → first recommendations → cap table | Model "Seed plan" (purpose *Raise*); assumption book; runway; cap table | Activation (§2.7) |
| **2. Deepen** | Days 1–14 | Web plus voice; MCP | Hiring plan, pricing test, downside case; asks "why is runway shorter?" | Explains any number; batch edits; goal seek ("what growth makes us default alive?"); valuation helper | Scenarios Base, Downside, Upside, Pricing-test; valuation range | 3+ scenarios; at least 1 recommendation applied |
| **3. Prove** | Weeks 2–6 | Outputs | Generates the investor pack and deck numbers; exports Excel; shares a link | Locks snapshot "Seed model v1"; open log; AI-drafted one-page investor summary | PDF investor pack; deck numbers (PNG/CSV); Excel; share link | A link opened by an investor (North Star event) |
| **4. In the meeting** | During the raise | Voice (Alt/Option) or chat, live | "What if churn is 4%?", "What if we raise $1.5M not $2M?" | Applies instantly in a scenario; one undo; a new snapshot if wanted | Snapshot "Seed model v2 (post-meeting)" | — |
| **5. Close** | Term sheet | Funding screen | Enters the final terms: SAFE conversions, priced round, pool | Pro-forma cap table, exit waterfall, use of funds updated; recommendation if the pool is short | Cap table snapshot "Post-seed" | — |
| **6. Operate (monthly loop)** | Every month | Actuals; Outputs | Uploads monthly actuals (CSV/Excel at summary level; QuickBooks, Xero and Stripe in V1.x) | Plan vs actual; runway re-forecast; **AI-drafted investor update** (KPIs, cash, highlights, asks) from the model; share link or copy to email | Monthly update; snapshot "Actuals Mar-27" | Monthly active founders; updates sent |
| **7. Next raise** | 12–24 months later | — | Re-opens the same model | History shows plan-vs-actual credibility; the raise-by recommendation fires | "Series A plan" | Re-activation without a rebuild |

**MCP variant (founder's own Claude).** In Claude, the founder says "Connect Finioo. Build my seed model from this Notion page and my Stripe CSV." Claude calls `create_model_from_template`, the interview tools and batch `apply_operations`. The founder opens Finioo to see, share and export. Same operations, same history. The MCP prompts `build_saas_model`, `fundraising_runway_check` and `investor_update` make this one click.

### 5.2 Persona B: first session → feasibility → share with co-investors and bank → construction updates

| Stage | When | Surface | What the promoter does | What Finioo does | Outputs and objects | Success signal |
|---|---|---|---|---|---|---|
| **0. Discover** | — | BetterHealth hospital network; promoter or doctor webinars; Bangla and English Facebook and YouTube content ("হাসপাতাল প্রজেক্টের ব্যাংক লোন"); banker or consultant referral (UNVERIFIED channels) | — | Free mini-tools: DSCR/EMI calculator, break-even occupancy | — | Sign-up |
| **1. First session** | 0–30 min | Web chat plus voice (English/Banglish) | Describes the project | Interview → Healthcare Project template → benchmark-based proposals → feasibility snapshot → DSCR recommendation | Model "Sylhet 250-bed" (purpose *Project*) | Activation (§3.7) |
| **2. Deepen** | Weeks 1–6 | Build; Funding; Scenarios | Uploads equipment quotations; sets bed mix, doctor models, tariffs; refines phasing | Extracts quotation lines into capex items (proposed, editable); landed-cost uplift; sensitivity; goal seek ("occupancy needed for DSCR 1.3") | Scenarios Bank case, Base, Phased; 2-D DSCR table | 3+ scenarios; a sensitivity table generated |
| **3. Prove to sponsors and co-investors** | Weeks 2–8 | Outputs | Generates the investor pack; shares a link with doctor-investors and the family board | Equity IRR and MOIC (with and without terminal value), equity-call schedule, per-share view (classes V1.x) | Investor pack; snapshot "Sponsor pack v1" | Links opened |
| **4. Prove to the bank** | Months 2–6 | Outputs | Generates the feasibility pack and edits the AI-drafted chapters; shares with the bank; receives queries | Pack with the DSCR definition stated, assumption book, Excel; each bank revision is a new snapshot; the history shows what changed between v1 and v3 | "Bank submission v1…v3"; Excel; PDF | Loan sanctioned (self-reported) |
| **5. Construction (monthly)** | 24–36 months | Actuals; Outputs | Uploads monthly capex spent, drawdowns and equity received (CSV) | Plan vs actual on capex and timeline; IDC re-computed; delay and overrun recommendations; AI-drafted bank and sponsor update | Monthly construction update | Monthly active |
| **6. Opening and ramp** | From opening | Actuals | Uploads monthly occupancy, revenue and costs at summary level | Ramp vs plan; DSCR re-forecast; refinance or covenant alerts (V1.x) | Monthly operating update | Becomes the operating-MIS persona (V2) |

**MCP variant.** A promoter's finance person or a consultant using Claude: "Using Finioo, build a 150-bed diagnostic-heavy hospital in Rajshahi and tell me what equity we need for a minimum DSCR of 1.25." This uses the MCP prompt `hospital_feasibility`.

---

## 6. Willingness to pay, revenue weight and the billing decision

| | Persona A (SaaS) | Persona B (hospital) |
|---|---|---|
| Volume | Large globally; small paying volume in BD | Small (tens to low hundreds of projects a year in BD, UNVERIFIED) |
| Ticket | $29–59/month or a $149–299 pack globally; ৳1–2K/month or a ৳15–25K pack in BD | ৳75K–1.5 lakh per project-year, plus ৳4–8K/month in construction |
| Currency | USD mostly (global); BDT (BD) | BDT |
| Needs international billing? | **Yes, for most of its revenue** | No |
| Distribution leverage | High: MCP directories, SEO, founder communities, accelerators | Medium: BetterHealth network, banks, consultants |

**Implication for the undecided billing decision (decision 6):**

| If at public launch… | Then |
|---|---|
| Only BDT billing exists (SSLCommerz/bKash, Mushak-6.3) | Persona B carries revenue. Persona A is served on Free plus BYO-AI (global) and paid BDT plans (BD). Market to A for usage and distribution, not revenue |
| International billing also exists (merchant of record or a foreign entity; route UNVERIFIED for a Bangladeshi seller `[rev2 §10.6]`) | Persona A becomes a real revenue line. Price the global Founder plan at $29–59/month with a Raise Pack |
| Neither is ready | Launch Free plus a manual-invoice "founding customer" offer (bank transfer) for persona B. Don't delay the product for billing |

These are WTP hypotheses, not prices. They should be tested in 10 founder conversations (5 BD, 5 global) and 3–5 promoter conversations before pricing is set.

---

## 7. Consolidated parity checklist (founder-first, re-derived)

### 7.1 Legend and method

- **V1-MUST:** needed by persona A or B to reach a §2.4 or §3.4 deliverable, or core to the AI behaviour in §4. **Size** is a rough effort for one engineer working with Claude:
  - **S** = up to 1 week
  - **M** = 1–3 weeks
  - **L** = more than 3 weeks

  Sizes are relative guidance, not a plan.
- **V1.x:** within about 3–6 months after V1.
- **LATER:** when its segment (advisors, CFOs, lenders) is targeted.
- **NEVER:** a non-goal.
- **Who has it** comes from the competitor matrices in `comp-startup-smb` (87 rows), `comp-fpa` (105) and `comp-ai-native` (107), plus the web checks in §11. Absence means "not found as of 2026-10-20".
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

### 7.2 A. Modeling engine and structure

| # | Feature | Who has it | A | B | Class | Size | Reason | Δ |
|---|---|---|---|---|---|---|---|---|
| A-1 | Driver graph with **named variables** (no cell references) | cfo.ai, Pigment, Causal (historical) | ✔ | ✔ | **V1-MUST** | L | The core of an AI-operable model `[comp-startup-smb §6.1]` | = |
| A-2 | User-defined line items and formulas (readable DSL) | PlanGuru, cfo.ai, Causal | ✔ | ✔ | **V1-MUST** | M | Founders' businesses vary; the AI adds custom lines | = |
| A-3 | Monthly engine with Q/FY roll-ups; mixed granularity; horizon to 15 years | All | ✔ | ✔ | **V1-MUST** | M | SaaS: 36 months then annual; hospital: 10–15 years | = |
| A-4 | Calendar dates and configurable fiscal year (Jan–Dec for global, Jul–Jun for BD) | All | ✔ | ✔ | **V1-MUST** | S | | = |
| A-5 | **Phase timeline** (construction → commissioning tranches → ramp → steady state) | Excel project-finance models; Brixx timeline (partial) | | ✔ | **V1-MUST** | M | Drives IDC, ramp and DSCR `[seg-healthcare §9.3]` | ↑ (was implicit) |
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

### 7.3 B. Accounting content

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
| B-15 | **DSCR, ICR and D/E with a selectable definition** (local NP + Dep + Int over P + I; CFADS over debt service) | Excel | | ✔ | **V1-MUST** | S | Pass or fail depends on the definition | = (replaces bank presets) |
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
| B-26 | Returns per shareholder class (doctor-investors vs sponsors); dividends | — | | ◐ | **V1.x** | — | Prevalence UNVERIFIED | NEW |
| B-27 | Tax: **generic pack** (CIT %, sales tax or VAT %, loss carry-forward, any currency) | All global tools (implicit) | ✔ | | **V1-MUST** | S | Global SaaS founders | = |
| B-28 | Tax: **BD pack** (CIT by entity type, 1% minimum tax with credit carry-forward, 6-year loss pool, VAT per line exempt or 15%, BD tax depreciation, ITES toggle), **labelled "not CA-reviewed"** until signed | None localised | ◐ (BD SaaS) | ✔ | **V1-MUST** | M | Minimum tax binds in most hospital years `[seg-healthcare §9.7]` | = (the CA gate becomes a label) |
| B-29 | AIT/TDS/VDS cash timing; advance-tax instalments | None | | ◐ | **V1.x** | — | Cash-timing refinement | ↓ |
| B-30 | Deferred tax | — | | | **LATER** | — | Optional for planning | ↓ |
| B-31 | Multi-currency: any functional currency; a presentation currency (USD for BD founders); per-line currency | Brixx, Fathom | ✔ | ✔ | **V1-MUST** | M | BD founders raise in USD `[seg-market-bd §3.2]` | = |
| B-32 | Leases (IFRS 16) | FP&A | | ◐ | **V1.x** | — | Land lease modelled as rent in V1 | = |
| B-33 | Two-entity lite (foreign HoldCo plus BD OpCo) | FP&A | ◐ | | **V1.x** | — | BD founders who flip; prevalence UNVERIFIED `[W8]` | = |
| B-34 | Consolidation with eliminations | FP&A | | | **LATER** | — | CFO segment | = |
| B-35 | Bookkeeping or a ledger as the system of record | Digits, Tally | | | **NEVER** | — | | = |

### 7.4 C. Metrics, scenarios, analysis and advice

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
| C-16 | **Recommendations engine** (deterministic triggers, engine-computed fixes, one-click "apply as scenario") | cfo.ai, Clockwork (alerts, analyst); none at founder price | ✔ | ✔ | **V1-MUST** | M | Founder decision 3(c); §4.3 | NEW |
| C-17 | Cohort engine | Maxio, Mosaic | ◐ | | **V1.x** | — | | = |
| C-18 | 13-week cash forecast | Float, Clockwork | ◐ | | **V1.x** | — | Founders with under 6 months of runway | = |
| C-19 | Rolling re-forecast from actuals (roll forward the plan) | FP&A | ◐ | ◐ | **V1.x** | — | V1 shows plan vs actual and re-forecasts runway only | = |

### 7.5 D. Data in and out

| # | Feature | Who has it | A | B | Class | Size | Reason | Δ |
|---|---|---|---|---|---|---|---|---|
| D-1 | **Summary actuals import** (CSV/Excel monthly: revenue, cost categories, cash, customers and MRR; hospital: capex spent, drawdowns, equity received, occupancy) | All plan tools (QBO/Xero) | ✔ | ✔ | **V1-MUST** | M | Feeds the monthly loop (A-D10, B-D13) | NEW (replaces TB import) |
| D-2 | **Plan vs actual** (summary level, single entity) | All plan and FP&A tools | ✔ | ✔ | **V1-MUST** | M | The retention loop | ↑ (was V1.x) |
| D-3 | Trial-balance import with account mapping | FP&A | | ◐ | **V1.x** | — | Expansions; later the CFO segment | ↓ |
| D-4 | QuickBooks and Xero connectors | LivePlan, Fathom, Brixx (Xero) | ✔ (global) | | **V1.x (first)** | — | Global SaaS founders' actuals live there | ↑ priority |
| D-5 | Stripe import (MRR, customers, churn) | cfo.ai, Forecastr (Growth) | ✔ | | **V1.x** | — | | NEW |
| D-6 | Tally import | None | | ◐ | **LATER** | — | | ↓ |
| D-7 | **Document upload pre-fills the interview** (pitch deck PDF, equipment quotation PDF, existing plan) as proposed values | Pigment, Shortcut (document ingestion) | ✔ | ✔ | **V1-MUST** | M | Speeds the aha; Claude reads PDFs natively | ↑ (was V1.x) |
| D-8 | AI rebuilds an uploaded Excel model | Abacum, cfo.ai | ✔ | ✔ | **V1.x (top)** | — | High value, high error risk | = |
| D-9 | Carta, Pulley or Cake cap-table CSV import | — | ◐ | | **V1.x** | — | Pulley data access ends 2027-01-31, so the migration window mostly passes before V1 `[comp-startup-smb §2.20]` | ↓ |
| D-10 | **PDF investor pack** (A and B variants) | All | ✔ | ✔ | **V1-MUST** | M | A-D1, B-D11 | = |
| D-11 | **PDF feasibility (bank) pack:** one generic BD layout (the 16-section structure in `seg-healthcare §6.3`) with the DSCR definition stated | None found | | ✔ | **V1-MUST** | M | B-D5 | ↓ (generic layout instead of 2 bank presets) |
| D-12 | Bank-format presets mapped to specific banks | None | | ◐ | **V1.x** | — | Add when 1–2 banks hand over templates; no P0 bank gate any more | ↓ |
| D-13 | **Narrative chapters** (feasibility; later the investment memo), AI-drafted with citations and an "AI-drafted, edited by" stamp | LivePlan, PrometAI, Upmetrics | ◐ | ✔ | **V1-MUST** | M | B-D9; AI plan generators set the expectation `[W1, W3]` | = |
| D-14 | General business-plan document or SaaS investment memo (executive summary, market, traction) | LivePlan, Upmetrics, PrometAI, Venturekit | ◐ | | **V1.x** | — | Seed VCs want deck numbers, not a business plan; the same document engine is reused later | = |
| D-15 | **Deck numbers pack** (charts and tables as PNG/SVG/CSV; "the ask" block) | PoC (static), LivePlan (pitch) | ✔ | ✔ | **V1-MUST** | S | A-D2, B-D11 | NEW (explicit) |
| D-16 | **Excel export: formatted values,** assumptions with sources, statements, metrics, check rows | All | ✔ | ✔ | **V1-MUST** | M | VCs and banks re-cut models `[03 §4.4]` | = (formulas split out) |
| D-17 | Excel live formulas for the driver layer | cfo.ai | ◐ | ◐ | **V1.x** (validate with 3 VCs and 2 bankers first) | — | The hardest export; a live share link with a sandbox may satisfy investors (E-10) | ↓ |
| D-18 | PPTX or Google Slides bound to the model | LivePlan, PrometAI (PPTX), cfo.ai | ◐ | ◐ | **V1.x** | — | V1 gives exportable charts | = |
| D-19 | DOCX feasibility report | Consultants | | ◐ | **V1.x** | — | PDF in V1 | = |
| D-20 | **Investor update:** an AI draft from plan vs actual, KPIs, cash and runway; editable; share by link or copy to email | Visible (free to $249/month), Forecastr (CFO tier) `[W4, W6]` | ✔ | ✔ (construction update to bank and sponsors) | **V1-MUST** (light) | M | A-D10, B-D13; retention | ↑ (was V1.x) |
| D-21 | Update distribution (recipient lists, sending from your domain, open tracking per recipient) | Visible | ◐ | | **V1.x** | — | | NEW |
| D-22 | JSON export and public REST API | Hemrock, FP&A | ✔ | ✔ | **V1-MUST** | S | Generated from the operation schema | = |
| D-23 | Fund-application template (Startup Bangladesh, BSIC) | — | ◐ | | **LATER** | — | | ↓ |
| D-24 | Data room, fundraising CRM, deck-page analytics | Visible, DocSend | | | **NEVER** | — | Others own this; Finioo links to them | NEW (explicit non-goal) |

### 7.6 E. Collaboration, history and operations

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
| E-11 | **Share links:** read-only, expiring, preparer watermark, **open log** (who opened which snapshot, when) | cfo.ai, Visible, DocSend | ✔ | ✔ | **V1-MUST** | M | North Star event | = |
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

### 7.7 F. AI, voice, MCP and API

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
| F-15 | `llms.txt`, `skill.md`, MCP prompts (`build_saas_model`, `fundraising_runway_check`, `investor_update`, `hospital_feasibility`, `bank_pack`) | cfo.ai, Hemrock | ✔ | ✔ | **V1-MUST** | S | The founder's own Claude is the first QA user | = (prompts re-targeted) |
| F-16 | MCP Registry listing; Claude and ChatGPT directory submissions | cfo.ai, Puzzle | ✔ | ◐ | **V1-MUST** (at public launch) | S | The global founder funnel | = |
| F-17 | Public REST API (same operations) | FP&A, Hemrock | ✔ | ✔ | **V1-MUST** | S | Generated from the schema | = |
| F-18 | Pinned model IDs; evaluation suite gate before any model swap | AI-native practice | ✔ | ✔ | **V1-MUST** | M | Behaviour changes with models | = |
| F-19 | AI usage metering and caps (credits) | cfo.ai, PrometAI (request quotas `[W1]`) | ✔ | ✔ | **V1-MUST** | S | Protects margin, including web-search cost ($10 per 1,000 `[W15]`) | = |
| F-20 | MCP App widget (impact view inside Claude or ChatGPT) | New standard | ◐ | | **V1.x** | — | | = |
| F-21 | Proactive alerts and digests (runway under 9 months, actuals off plan, DSCR risk, construction delay) by email or WhatsApp | cfo.ai, Clockwork | ✔ | ✔ | **V1.x (first)** | — | The retention loop after the in-session recommendations | = |
| F-22 | Desktop global hotkey | None | ◐ | | **V1.x** | — | Needs a native hook | = |
| F-23 | Slack/Teams bot; BYOK; webhooks; autonomous scheduled agents | FP&A | | | **LATER** | — | | = |

### 7.8 G. Packaging and go-to-market

| # | Feature | Who has it | A | B | Class | Size | Reason | Δ |
|---|---|---|---|---|---|---|---|---|
| G-1 | Free tier with hard caps (including MCP quotas); BYO-AI via MCP | IdeaBuddy, Visible, Venturekit, PrometAI | ✔ | ◐ | **V1-MUST** | S | The global founder funnel | = |
| G-2 | Published self-serve pricing | Plan tools | ✔ | ✔ | **V1-MUST** | S | | = |
| G-3 | **At least one billing rail** (which one depends on decision 6; §6) | All | ✔ | ✔ | **V1-MUST** | M | | = (rail open) |
| G-4 | Per-model or per-project pricing (not per seat) | Brixx, Fathom | ✔ | ✔ | **V1-MUST** | S | | Δ (per project, not per advisor client) |
| G-5 | One-off **Raise Pack** (A) and **Project licence** (B) | ProjectionHub, Sturppy, Equidam (time-boxed access) | ✔ | ✔ | **V1-MUST** (packaging) | S | Episodic jobs `[03 §4.5, §6.5]` | Δ |
| G-6 | Free mini-tools (runway, SAFE dilution, DSCR/EMI, break-even occupancy) as lead magnets | Many | ✔ | ✔ | **V1-MUST** | S | Reuses the engine; SEO | ↑ |
| G-7 | Accelerator or cohort seats | IdeaBuddy (white-label), Visible | ✔ (BD) | | **V1.x** | — | Startup Bangladesh, BSIC | = |
| G-8 | Advisor plan; partner-CA review bundle; expert-review marketplace | Fathom, LivePlan Expert, Forecastr | | | **LATER** | — | No CA guaranteed; advisors later | ✕ |
| G-9 | Mushak-6.3 VAT invoices (if BD billing) | None found | ◐ | ✔ | **V1-MUST if BD billing** (manual first) | S | | = |
| G-10 | Implementation services | Enterprise | | | **NEVER** | — | | = |

### 7.9 Roll-up: what left V1, what was added, and the count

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
- The checklist has **157 rows**: **97 V1-MUST** (47 S, 46 M, 4 L), 42 V1.x, 13 LATER and 5 NEVER.
- The four L rows are the driver graph (A-1), double-entry statements (B-1), debt with IDC by phase (B-13) and the Healthcare Project template (A-12).
- Change markers: 18 rows are NEW, 11 upgraded, 27 downgraded, and 5 removed from V1 (✕).
- **These counts are not comparable with rev 2's "about 80 V1-MUST rows".** This checklist splits items much finer. For example, rev 2's single MCP row is now six rows, and the AI behaviours and NFRs each have their own row.
- **Like for like:** about 20 heavy rev-2 V1-MUST items left V1 (the table above), and about 18 founder items arrived, mostly S/M.

**Honest effort read-out.** At face value the sizes add up to roughly **110–150 weeks of one engineer working with Claude** (S ≈ 0.5 week, M ≈ 2 weeks, L ≈ 5 weeks). That is too large for a single release by one engineer. Two things follow:
1. **The sizes are deliberately conservative.** Many M rows are thin layers on the engine (snapshots, share links, scenario compare) and may turn out to be S with Claude. The plan should re-size after measuring 4 weeks of real velocity.
2. **V1 should be built and released in slices**, each usable by a real founder. Each slice should also meet the minimum quality bar in §9.

| Slice | Goal | V1-MUST rows it needs (core) |
|---|---|---|
| **1. SaaS founder core** | Persona A reaches the §2.7 aha and deliverables A-D1, A-D3, A-D4, A-D6 and A-D7. BetterHealth and the founder's own Claude are the first users | A-1–A-4, A-6, A-8, A-10, A-11, A-17, A-18; B-1, B-2, B-5, B-6, B-9, B-19–B-23, B-27, B-31; C-1, C-2, C-6–C-8, C-12, C-14–C-16; E-1, E-2, E-7–E-9; F-1–F-4, F-6, F-12, F-14, F-15, F-17–F-19 |
| **2. Hospital project core** | Persona B reaches the §3.7 aha and deliverables B-D1 to B-D8 | A-5, A-12, A-19; B-3, B-7, B-10, B-11, B-13–B-15, B-25, B-28; C-3, C-4, C-13 |
| **3. Prove, loop and launch** | Packs, sharing, the monthly loop, voice and launch readiness for both personas | A-13; B-4; C-9, C-11; D-1, D-2, D-7, D-10, D-11, D-13, D-15, D-16, D-20, D-22; E-4, E-6, E-11, E-13, E-18, E-20–E-23; F-7, F-8, F-10, F-11, F-16; G-1–G-6, G-9 |

**Cut order** (moves to V1.x in this order if the plan does not fit). It respects the founder's stated requirements: chat, voice, API and MCP with full powers; interview, research and recommendations.
1. Generic business preset (A-13).
2. Clinic and diagnostic presets: ship the hospital preset only.
3. Document-upload prefill (D-7).
4. Valuation helper (C-9), replaced by the AI's researched comparables in chat.
5. 2-D sensitivity table: keep the tornado (part of C-13).
6. MCP directory submissions (F-16): after launch.
7. Bangla and Banglish voice: keep English voice beta and the typed Bangla number normaliser (part of F-7).
8. Simplified landed cost (B-11): manual all-in equipment cost.

The full sizing, the calendar and the release plan belong to the plan document, not this one.

**Honest note on one engineer plus Claude.** Claude speeds up writing code, tests and documents a lot. It does not remove four kinds of work:
1. Defining correct accounting.
2. Building independent golden models.
3. Reviewing AI evaluation failures.
4. Talking to founders.

Those are the founder's own hours, and they set the pace. §9 lists the minimum quality bar that stays.

---

## 8. One template set and one information architecture for both personas

### 8.1 One module library, three templates, three purposes

```
Module library (one engine; every module emits typed line items → double-entry postings)
├── Company & calendar      FY, currency (functional + presentation), entity type → tax pack (BD | Generic)
├── Revenue blocks          [Subscription] [Capacity × Utilisation × Yield + ramp] [Unit sales / services]
├── Team                    roles by date, salary by location, ratio-driven staffing, BD bonuses toggle
├── Operating costs         fixed / step / % revenue / per unit / inflation / currency
├── Assets & construction   phases timeline, capex items, S-curve, simplified landed cost, depreciation (book + BD tax)
├── Funding                 Equity: share classes, holders, priced rounds, SAFEs, notes, option pool
│                           Debt: term loans (grace, IDC by phase, repayment), overdraft, DSRA
├── Tax                     BD pack (min tax + credit, losses, VAT per line, ITES toggle) | Generic pack
├── Working capital         AR by payer class, AP, inventory
└── Analysis                metrics registry, scenarios, sensitivity, goal seek, returns, runway, valuation, recommendations

Templates (presets of modules + question bank + benchmarks + recommendation rules + default outputs)
├── SaaS Startup            Subscription + Team + Opex + Funding(equity-heavy) + Generic/BD tax
│                           variants: Raising · Bootstrapped
├── Healthcare Project      C×U×Y + Assets & construction + Team(ratios) + Funding(debt + sponsor equity) + BD tax
│                           presets: Hospital · Clinic/Day-care · Diagnostic centre   (dialysis, IVF: V1.x)
└── Generic business        Unit sales/services + Team + Opex + Funding   (fallback; also the base for V1.x SME/hotel/school)

Purposes (chosen at creation; changeable)
├── Raise      monthly 36m + annual to Y5; Home = runway, raise-by date, raise size, post-round ownership, ARR & burn multiple
├── Project    monthly to end of ramp (Y3), annual to Y10–15; Home = total project cost, equity required + next call,
│              min DSCR (year), break-even occupancy, equity IRR (with / without TV)
└── Operate    actuals-driven; Home = cash & runway vs plan, plan-vs-actual revenue and burn
               (hospital in construction: capex & drawdown vs plan, delay months, IDC change)
```

**Why one set works for both:**
- **The Funding module is shared.** Founders raise equity: SAFEs and rounds for persona A; sponsor and doctor-shareholder equity for persona B. Both may take debt: venture debt or a BD overdraft for A, the term loan for B.
- **Outputs come from one document engine** with different section sets. The investor pack serves both; the feasibility pack is Project-only; the update serves both (monthly investor update for A, construction or bank update for B).
- **Vertical expansion stays data.** Hotel, school, restaurant and manufacturing reuse capacity × utilisation × yield `[seg-healthcare §10]`.

### 8.2 One information architecture

```
Finioo
├── Models list (cards: purpose badge, 3 KPIs, last shared snapshot, last opened by investor/bank)
└── Model
    ├── Home            purpose-specific cockpit (5 numbers + chart) + Recommendations feed (top 3, "Apply as scenario")
    ├── Build           the interview (resume anytime) + assumption cards grouped by module
    │                   card = value/series, unit, range band, source chip (Founder | Template | Benchmark | AI research),
    │                   explain, history; documents tab (uploaded deck/quotations → proposed values)
    ├── Results         P&L · Balance sheet · Cash flow · Metrics (SaaS or Hospital pack) · Checks panel (green/red)
    ├── Scenarios       list + compare side-by-side · Sensitivity (tornado, 2-D table) · Goal seek
    ├── Funding         Cap table (current → SAFE conversion → pro-forma round → exit waterfall) ·
    │                   Debt (schedule, IDC, DSCR table) · Sources & uses / Use of funds · Equity calls · Valuation
    ├── Outputs         Investor pack · Feasibility pack (Project) · Deck numbers · Updates (monthly) ·
    │                   Excel · Snapshots & share links (open log, revoke)
    ├── Actuals         monthly upload · plan vs actual · runway / construction re-forecast
    └── History         every change (who/what surface/AI conversation), undo batch, restore snapshot
Global, on every screen:
    Finioo AI dock (chat; hold Option/Alt to talk; "I don't know" → research; shows cited cells)
    Recommendations badge · Share button · Model switcher
Settings: account, AI & voice consent, connected apps (MCP/API tokens, revoke), billing, language/number format
```

**Information-architecture rules:**
1. **Home answers the persona's first question** without any navigation. The 5 numbers depend on the purpose.
2. **Build is organised by business concept** (the modules), not by statement.
3. **Every number on every screen can be explained, and every input shows its source chip.**
4. **The AI dock can do anything the screens can do,** and every screen action is also an operation the AI or MCP can perform.
5. **Outputs are snapshots.** Sharing never exposes the live model.

---

## 9. The minimum quality bar that survives "one engineer + Claude" and "no guaranteed CA"

These are not approval gates on the AI. They are the engine's own correctness checks. Without them the product's core claim ("numbers you can defend") fails.

| Proof | Rev-3 version | Why it stays |
|---|---|---|
| Hard identities on every recalculation (A = L + E; CF cash = BS cash; retained-earnings, debt, asset and cap-table roll-forwards) | As in `rev2 §6.3` H-1 to H-12 | An unbalanced or broken state is an engine bug; the AI gets a diagnostic |
| **Golden models** | (1) The SaaS seed model, built independently by the founder in Excel with Claude, separately from the engine code; (2) the 250-bed hospital with phased IDC, DSRA and minimum tax, built the same way; (3) BetterHealth's own plan; (4) Finioo's own plan. A CA re-checks them when available | No CA is guaranteed, so independence comes from **two separate implementations** |
| **Public oracles** | SAFE conversions match YC's SAFE user-guide sample maths `[W7]`; the loan, IRR/XIRR, NPV and PMT functions match Excel; the Labaid structure (USD 13.4M, about 60:40, 10-year tenor with 3-year grace) reproduces as a sanity case `[W10]` | Cheap and authoritative |
| Property and mutation tests | Random models keep the identities; mutated golden models are caught | A balanced sheet proves little on its own `[rev2 §1.2]` |
| AI evaluations | Natural language → operations, including batches; research answers must carry a source; recommendations must cite engine values; number verifier | The AI now applies without approval, so evaluation quality matters more |
| Tax-pack status label | "BD FY2026-27 pack: prepared from PwC Tax Summaries (reviewed 31 Jul 2026), not reviewed by a chartered accountant", shown in packs until a CA signs it | Honest under decision 5 |

---

## 10. Open validation items (founder-run, lightweight)

These replace rev 2's P0 gate (bank templates, CA LOIs) with founder-sized checks that can run in parallel with building.

| # | Question | How | Effort |
|---|---|---|---|
| V-1 | Do SaaS founders (5 BD, 5 global) reach the aha in 10 minutes, and would they pay $29–59 or ৳1–2K/month, or a Raise Pack? | Clickable prototype or alpha session plus a price question | 10 calls |
| V-2 | Do VCs (3) accept a share link plus a formatted Excel, or do they require live formulas? | Short calls | 3 calls |
| V-3 | Do hospital promoters (3–5) recognise the deliverables and the equity-call problem? What would they pay for a 12-month project licence? Is the doctor-shareholder pattern common? | Through the BetterHealth network | 3–5 meetings |
| V-4 | Which DSCR definition do 1–2 Bangladeshi bank SME or corporate desks use, and what minimum? | Ask; collect a template if offered (feeds the V1.x presets) | 2 meetings |
| V-5 | International billing route for a Bangladeshi seller (merchant of record or entity) | Counsel or MoR onboarding inquiry | — |
| V-6 | Are greenfield and expansion hospital projects tens or hundreds per year? | 2 bankers plus DGHS licence data if available | — |

---

## 11. Sources

All web sources were accessed on 2026-10-20. Research-report citations use the bracket form throughout (e.g. `[03 §4]`).

| ID | Source | URL | What it supports | Status |
|---|---|---|---|---|
| W1 | PrometAI pricing | https://prometai.app/pricing | Explore free; Application-Ready $55/month; Investor-Grade $145/month (DCF valuation, stress testing, PowerPoint export); AI request quotas; no Excel export or cap table listed | Verified (page fetched). Annual prices not shown |
| W2 | Upmetrics comparison of 15minuteplan | https://upmetrics.co/tools/15minuteplan | 15minuteplan forecasting rated 2.6/5; pricing unclear | Competitor-authored; treat as indicative. Official pricing page returned 404; **15minuteplan price UNVERIFIED** |
| W3 | Venturekit pricing | https://venturekit.ai/pricing | Free tier (3 full plans/month); Pro $8/month billed annually; Agency $38/month; PDF export only | Verified (page fetched) |
| W4 | Forecastr pricing | https://forecastr.com/pricing | Essentials $5,000/year; Growth $10,000/year; CFO Services custom (investor updates and board presentations); "Vibe code your financial model. Open beta starts in November"; no cap table | Verified |
| W5 | Carta Launch and SAFE modeling (help page, release notes, PricingSaaS change logs, 2023 partner pricing) | https://carta.com/equity-management/launch/ · https://releasenotes.carta.com/understand-dilution-and-ownership-with-the-new-safe-modeling-tool-1kKTTy · https://pricingsaas.com/companies/carta · https://carta.com/partners/partner-pricing/ | Launch is free (≤25 stakeholders, ≤$1M raised); SAFE modeling in Launch changed over 2024–25; priced-round modeling appears in Build (2023 partner price $1,600/year) | **Partly UNVERIFIED.** Carta's pricing page was not retrievable; 2026 tier contents conflict across sources |
| W6 | Visible.vc pricing | https://visible.vc/pricing/ | Starter free; Base $59 ($69); Core $129 ($149); Growth $199 ($249); MCP server on Base and above | Verified |
| W7 | Y Combinator SAFE documents | https://www.ycombinator.com/documents | Post-money SAFE (cap only, discount only, uncapped MFN) plus a pro-rata side letter; valuation-cap SAFEs for Canada, Cayman and Singapore; a user guide with sample conversion maths | Verified |
| W8 | Flip structures (India-focused; no Bangladesh-specific source found) | https://inc42.com/resources/why-many-indian-startups-are-considering-reverse-flipping/amp/ | The flip concept; the HoldCo/OpCo need | **Bangladesh prevalence UNVERIFIED** |
| W9 | ModelUp (Product Hunt-type listing) and FinModel Pro | https://www.hunted.space/product/modelup · https://www.producthunt.com/products/finmodel-pro/launches/finmodel-pro-2 | About 11 questions to a 3-year model; Pro $4.99/month; "investor-ready models in seconds" | Self-reported listings; low evidence of quality |
| W10 | IFC disclosure, Labaid Cardiac & General Hospital (#42687) | https://disclosures.ifc.org/project-detail/SII/42687/labaid-cardiac-and-general-hospital-limited | A-loan up to USD 8.1M equivalent **in taka**; 100-bed hospital in Uttara; signed Dec 2023, invested Apr 2025 | Verified via search result and `seg-healthcare` S16 |
| W11 | The Daily Star: Agrani Bank-led ৳42 crore syndication for Green Life Hospital | https://www.thedailystar.net/news-detail-72 | Bank-led syndication; 250 beds, ৳84 crore, 50% equity | **Historical; date UNVERIFIED** |
| W12 | eFinancialModels guide on AI financial modeling | https://www.efinancialmodels.com/?p=652669 | AI cuts first-draft time from 20+ to under 4 hours but errs on debt-schedule circularity | Vendor blog; indicative |
| W13 | Causo guide, "AI for startup financial modeling in 2026: scaffold, then own" | https://hub.causo.ai/guides/ai-for-startup-financial-modeling-2026 | AI "invents the inputs VCs grill you on" (CAC, churn, ramp) | Vendor blog; indicative |
| W14 | Redseer feasibility modeler case study; CEPT University hospital project reports; Aviaan Accounting | https://redseer.com/casestudies/feasibility-analysis-and-modeler/ · https://portfolio.cept.ac.in/2016/M/ft/construction-project-formulation-appraisal-5639-monsoon-2016/feasibility-study-for-hospital-project-monsoon-2016-pt100516 · https://aviaanaccounting.com/market-research-and-feasibility-study-for-hospital-in-india/ | Indian hospital feasibility is done by consultants or custom models with IRR and DSCR; no SaaS found | Search finding; absence is "not found", not proven |
| W15 | Claude API web-search tool documentation | https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool | A server-side search with citations; $10 per 1,000 searches plus tokens; not available on Amazon Bedrock; domain filtering; `max_uses` | Verified |
| — | Paul Graham, "Default Alive or Default Dead?" | http://paulgraham.com/aord.html | The default-alive concept used in C-7 and R-A2 | Well-known essay; not re-fetched this session |
| — | Research reports | `docs/v1-discovery/research/*.md` | Competitor matrices, pricing, segment sizing, hospital template, accuracy defects | As cited per row |

*End of report.*
