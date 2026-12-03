# LivePlan (Palo Alto Software): competitor teardown

> **Slug:** `liveplan` · **Researched:** 2026-10-21 · **For:** the Finioo founder (an engineer, not a finance person)
> **Builds on:** `docs/v1-discovery/research/comp-startup-smb.md` §2.1. That section covered positioning, pricing and the feature list. This teardown goes deeper into **how LivePlan works and how it calculates**. It does not repeat that material except where it corrects it.
>
> **How to read the citations.** Every factual claim carries a source tag such as **[H24]** (LivePlan Help Centre), **[W3]** (liveplan.com), **[B1]** (Business Plan Pro and Tim Berry) or **[R1]** (reviews). The full URLs are in §10. All sources were accessed on **2026-10-21**.
> - **UNVERIFIED** means we could not confirm the claim from a primary source.
> - **DERIVED** means we rebuilt a formula by recomputing Palo Alto's own published sample numbers. The numbers are LivePlan's or Business Plan Pro's; the inference is ours.

---

## ⚠ Corrections to our earlier research

1. **LivePlan now has an MCP connector.**
   - It launched in **July 2026** as an "early access experiment" at `https://mcp.liveplan.com/mcp`, with **read and write** tools for plans, forecasts, scenarios, milestones and actuals [H54][H55].
   - Its help page "Why doesn't LivePlan offer an API?" now says "LivePlan does offer an MCP connector" [H53].
   - `comp-startup-smb.md` says "LivePlan… do[es] not mention MCP or a public API". That is no longer true. **Finioo's "MCP from day zero" is not unique even at the $15–40/month tier.**
2. **Plan exports to PDF and Word** (confirmed in the glossary [H57]). Our earlier note marked Word as UNVERIFIED.
3. **Healthcare samples exist, but there is no hospital.** The earlier note said "likely contains medical-practice plans [UNVERIFIED]". The library has **35 "Medical & Health" samples and 0 hospitals** [W11]. See §7.

---

## 1. In one paragraph

**What it is.** LivePlan is a cloud business-planning and forecasting app for small businesses, first-time founders, bank and SBA loan applicants, students and incubators.
- It guides a non-finance user from idea to pitch to written plan to a three-statement forecast. (The three statements are profit and loss, balance sheet and cash flow.)
- It then tracks **actuals vs. forecast** from QuickBooks Online or Xero [W2][H58].

**Owner and status in 2026.** It is made by **Palo Alto Software** of Eugene, Oregon, which is still independent. We found no acquisition or rename (absence UNVERIFIED).
- Palo Alto also made the desktop **Business Plan Pro** (BPP). LivePlan inherited BPP's financial logic.
- BPP was **retired** "after 26 years". The support page was last updated 11 Nov 2025 [H63].
- LivePlan is shipping fast in 2026: AI Plan Review, Idea Canvas, an AI pitch deck, Help Me Forecast, an MCP connector, version history, and debt-service and startup-cost tables [H55].

**Price** [W1]:

| Plan | Monthly billing | Annual billing (per month) |
|---|---|---|
| Standard | $20 | $15 |
| Premium | $40 | $30 |
| Team | Shown in the comparison table, no price given | – |
| LivePlan Expert (add-on, 1:1 video help) | $30 | – |

- There is a **35-day money-back guarantee** and no trial.
- The **Idea Canvas is free** [H59].

---

## 2. The value it adds

| Job the user hires it for | What LivePlan does | Outcome the user gets |
|---|---|---|
| "Is my idea any good?" | **Idea Canvas** with AI suggestions and an evidence-based **Idea Check**, which gives a confidence rating, risks and next steps. It supports Business Model Canvas and Lean Canvas, offers "Suggested Pivots", and claims "every data point is cited" [W4][H60] | A one-page model of the business with research behind each box |
| "I need a business plan for the bank or SBA" | A guided plan outline with instructions and examples, Help Me Write, 550+ samples and "SBA-approved templates" [W2][W9] | A formatted plan (PDF or Word) [H57] with lender-ready tables (§4.6) |
| "I need the numbers and I'm not a finance person" | A **structured forecast**: you add items (a revenue stream, an employee, a loan) through form wizards. There are no cells or formulas, and statements are generated automatically [W7][H2] | A linked P&L, balance sheet and cash flow, plus 10 lender tables [W7] |
| "Will a funder say yes?" | **Plan Review** rates each section *Strong / Needs Improvement / Attention Required / Not Started*, checks the narrative against the forecast, and writes "the exact questions a funder will ask" [W3] | A readiness verdict and a Q&A prep sheet |
| "Pitch investors" | An **AI pitch deck** built from the plan, with financial charts "live-linked to your LivePlan forecast" [W6] | A PPTX, PDF or shareable link that stays current |
| "Run the business month to month" | QuickBooks Online and Xero sync, **Actuals + Forecast**, a Dashboard with 29 trend metrics, and an AI **Monthly Review** (Premium) [H44][H46][H40] | A budget-vs-actual (BvA) view and an AI explanation of what changed and what to do next |
| "Compare with my industry" | **Industry Data** (US only, from Vertical IQ, by NAICS industry code) [H52] | Benchmark margins, collection and payment days, and ratios |

**In one sentence:** LivePlan sells *confidence and a document*. The forecast is a means to a plan that a banker or investor will accept, and then to a monthly check-in.

---

## 3. Why people like it, and what they complain about

**Ratings snapshot:**

| Site | Rating | Reviews | Source |
|---|---|---|---|
| Trustpilot | 4.4 | 130 | [R1] |
| Capterra | 4.5 | ~200 | Aggregator and search snippets [R2][R4]. One aggregator table says 4.0, which conflicts |
| G2 | 4.2 | 39 | [R2] |
| Xero App Store | 4.2 | 10 | [R3] |

G2, Capterra and Reddit blocked automated reading (HTTP 403, or no Reddit results in search). Capterra quotes below come from search-engine snippets of the Capterra review pages, so treat them as **secondary**.

### What people like
- **Easy for first-timers.**
  - "I have never created a business plan before, so I like how easy and friendly it is to use." (Noel, Trustpilot, 28 Dec 2025 [R1])
  - "It's a huge time-saver compared to starting from a blank document." (Brian, Trustpilot, 18 Mar 2026 [R1])
- **Accountants recommend it.** "LivePlan is the one that's actually stuck." (Matt, an accountant who recommends it to clients, Trustpilot, 10 Mar 2026 [R1])
- **The AI expands thin notes.** "Definitely worth every penny." The reviewer says the AI turned brief notes into a 43-page plan (Ivan V, Trustpilot, 15 Mar 2026 [R1]).
- **Funding outcomes (self-reported).**
  - "The bank was impressed by the business plan and secured [our] loan." (Capterra, 2013, via snippet [R4])
  - "I was able to receive 'start-up' funding…" (Capterra, 2020, via snippet [R4])
- **Forecasting is simple.**
  - "LivePlan shines by keeping it all simple and nimble." (Fabien Gendron, Xero App Store [R3])
  - "The financial forecasting tools are top notch." (Tony R., Capterra, via [R2])
- **Market research.** It is the "'killer feature' that justifies the investment." (Sedek, Trustpilot, via [R2])

### What people complain about
- **The model is rigid.**
  - A CFO rated it 3/5: "inflexible, not exportable to Excel, output too rigid structured." (Capterra snippet [R4]). Note that Excel export now exists on Premium [H58].
  - Another reviewer wanted to "apply a percentage change rather than entering actual amounts", and noted that "quarterly and semi-annual forecasting is absent" (Capterra snippets [R4]).
  - "It is not possible to copy a forecast from one plan into another." (Software Advice reviewer, via [R2])
- **Scenario and timeline limits.** A user wanted "to choose a different starting point (year/month) for a different forecast". LivePlan replied that this is "currently not possible" (Xero App Store [R3]).
- **Integration breaks.** The Xero integration "broke for no apparent reason and couldn't be restored or reset by our team" several times over five years (Fabien Gendron [R3]).
- **Dashboard depth.** The Scorecard shows only "two years of data based on when your 'Forecast' date started", and the data is hard to drill into. This was a 1-star review; the user planned to cancel [R3].
- **Billing and refunds.**
  - "I ended up paying them $400 and I didn't even use it once." (George K., Capterra, via [R2])
  - A card was charged again after cancelling (Majid N., Capterra, via [R2])
  - A refund was refused 30 minutes after an accidental purchase (Reilly Fox, Trustpilot, 22 Aug 2026 [R1])
- **International gaps.**
  - The UI is English only, the industry data is US only, and there is "no Crore or Lakh" number formatting [H56].
  - An aggregator flags missing languages such as Arabic [R2].

**Pattern.** Praise is about **guidance and the document**. Complaints are about **modeling flexibility, time structure, and billing**. Nobody praises the forecast engine's power; people praise that they did not have to understand it.

---

## 4. The workflow, step by step

```mermaid
flowchart LR
  A[Sign up / free Idea Canvas] --> B[Company created<br/>name + description + NAICS by AI]
  B --> C[Idea Canvas<br/>9 core + 3 optional blocks<br/>Idea Check, evidence badges]
  C --> D[Plan outline<br/>Help Me Write, samples,<br/>reference files]
  B --> E[Forecast<br/>Help Me Forecast chat OR wizards<br/>OR import spreadsheet OR QuickBooks/Xero]
  E --> F[Auto statements<br/>P&L, Balance, Cash Flow<br/>+ lender tables]
  D --> G[Plan Review<br/>section ratings + funder Q&A]
  F --> G
  F --> H[Pitch deck<br/>live-linked charts]
  G --> I[Download plan PDF/Word,<br/>deck PPTX/PDF/link]
  F --> J[Scenarios ≤10<br/>Premium]
  E --> K[Connect QBO/Xero<br/>map accounts]
  K --> L[Dashboard + Actuals+Forecast<br/>29 trend metrics]
  L --> M[Monthly Review on the 1st<br/>AI summary]
  M --> E
  N[MCP connector<br/>Claude/ChatGPT/Gemini CLI] -.read/write.-> E
  N -.-> D
  N -.-> L
```

### 4.1 Sign-up and first run
- **What the user sees.**
  - The free Idea Canvas is the front door: "a free way to begin developing your business idea" [H59].
  - Paying users land in a **Home** section with a "LivePlan Guide" and progress indicators [H55].
- **What they type.** A company name and a free-text **Company information** description. The description is "used as context by AI tools (Idea Canvas, Market Research, LivePlan Assistant)" [H37].
- **What the product does.**
  - The AI Assistant assigns a **NAICS** industry code when the company is created, which drives benchmarks [H52].
  - Defaults are a **3-year forecast** with **2 years of monthly detail** [H37].

### 4.2 Idea → pitch (Idea Canvas)
- **Sections.**
  - Core: Problems Worth Solving, Target Market, Our Solutions, Competition, Our Advantages, Sales Channels, Marketing Activities, Sources of Revenue, Major Costs.
  - Optional: Team and Key Roles, Partners and Resources, Milestones [H60].
- **What the user clicks.** **Help & Suggestions** in each section "generates AI-powered ideas based on what you've already added" [H60].
- **What the product does.**
  - The Assistant researches each entry and shows **Evidence Badges**.
  - **Idea Check** returns a confidence rating, risks and next steps [H60].
  - Marketing claims each section is scored "based on real research from forums, reviews, and customer discussions". The scoring method is **not documented** [W4].
- **Output.** A view-only web link or PDF [H60]. The Canvas "connects directly" to the plan builder, pitch deck and forecast [W4].

### 4.3 Plan
- **What the user sees.** A chaptered outline (Executive Summary, Opportunity, Execution, Company, Financial Plan; visible in the samples [W12]) with instructions and examples.
- **What they do.**
  - Write in sections and use **AI to refine selected text**: "Auto-Improve", "Make Longer", "Make Shorter", "Fix Mistakes", "Adjust Tone" [W5].
  - Upload **Plan Reference Files** for context [H55].
  - Import an existing plan (April 2026) [H55].
- **What the product does.** It inserts live forecast charts and tables into the plan.
  - Optional tables include Startup Costs (Sept 2026) and Debt Service Coverage (Aug 2026) [H55].
  - There is no built-in break-even table. Users run the free calculator and paste a screenshot [H62].

### 4.4 Forecast (the core)
There are four ways in:

1. **Wizards per item.** "Add revenue stream", then pick a type, then step through screens (for example *Units*, then *Unit Prices*), then **Save & Exit** [H3].
2. **Help Me Forecast** (Aug 2026). A guided Q&A: "Answer what you know, and Help Me Forecast proposes entries for you to review and add" [H15][H55]. Marketing says "Behind the chat is a real financial model that stays consistent" [W5].
3. **Import Forecast** (Sept 2026). Upload spreadsheets; Help Me Forecast reviews them and adds forecast items [H55].
4. **Forecast Builder from accounting data** (Premium). Map QuickBooks or Xero accounts, then LivePlan builds a starting forecast using a rate-of-change rule (§6.11) [H39].

**Item types (the "tables").** Revenue, Direct Costs, Personnel, Expenses, Assets, Financing (Loan / Investment / Line of Credit / Other), Dividends, plus Taxes, Cash Flow Assumptions and Initial Balances [H23][H28][H19][H35].

**Helpers** [H7][H55]:
- **Forecast Groups**: parent/child entries with roll-up totals.
- **Apply values right**: fills the rest of the months with the current value.
- **Adjust FY**: changes a whole fiscal year by ±%.
- Inline editing and forecast notes.

**What the product does.** It recalculates every statement on every save. There are no formulas to maintain [W7].

### 4.5 Inputs and assumptions (one-time setup)
- **Company options** [H37]:
  - Forecast length (3 or 5 years) and monthly detail (1, 2, 3 or 5 years).
  - First year and fiscal-year start month.
  - Currency **symbol** (display only; no conversion) and number separator.
  - **Multi-month charges**: spread (accrual) or recognise immediately (cash).
  - Plan language: 8 options, which translate titles and labels only.
- **Taxes:** one overall income-tax %, one sales-tax %, and a payment frequency [H28].
- **Cash Flow Assumptions:** sales on credit and days to get paid; purchases on credit and days to pay; an inventory on/off switch [H19][H20][H21].
- **Initial Balances** (existing companies): opening cash, AR, inventory, assets, AP, taxes payable, paid-in capital. An equation banner shows Assets = Liabilities + Equity [H35].

### 4.6 Outputs and reports
- **Statements:** P&L, Balance Sheet and Cash Flow, monthly then annual [H41][H42][H43].
- **Lender-ready set:** "Revenue Forecast, Expense Budget, Profit & Loss, Balance Sheet, Cash Flow, Personnel Plan, Asset Purchases, Direct Costs, Funding Sources, and Key Financial Assumptions" [W7].
- **Plan downloads:** PDF or Word [H57].
- **Pitch downloads:** PPTX, PDF or a live link [W6].
- **Excel export** is Premium [H58].
- **Forecast Report** can include Startup Cost and Debt Service Coverage tables [H55].

### 4.7 Actuals and the monthly loop (Premium)
1. **Connect** QuickBooks Online or Xero. QuickBooks Desktop has reached end of support [H1 category list]. Manual entry and CSV upload are alternatives [H40].
2. **Map** accounts to forecast items. Unmapped accounts show in red until you map or **Exclude** them. After changes to the chart of accounts you **Sync** and re-map [H48]. Owners and contributors with Dashboard access can change mappings [H48].
3. **Actuals + Forecast** toggle on the P&L.
   - Completed months show actuals; future months stay forecast.
   - Hovering shows actual, forecast and difference.
   - "Show actuals through" holds back months whose books are not closed.
   - The forecast is never overwritten [H44].
4. **Dashboard.**
   - Overview cards and **Trends** for 29 metrics (marketing says "40+" [W8]).
   - Each metric is compared with the forecast, the previous period and the same period last year.
   - Partial periods are prorated linearly.
   - An "On pace for" projection appears [H46][H47].
5. **Monthly Review** is generated on the 1st for the prior month.
   - An AI summary covers *Key Variances, Successes, Concerns, Next Steps, Looking Forward*.
   - Variance cards cover Revenue, Expenses, Net Profit, Cash and YTD.
   - It exports to PDF [H40].
6. **Reforecast.** After re-mapping, reapply the rate-of-change logic [H45]. A **rolling forecast** is manual: move the start date with "Keep values in the same actual months", then add a year [H34].

### 4.8 Scenarios (Premium)
- **Up to 10 scenarios per company** [H38]. Each can be:
  - a copy of an existing scenario,
  - started blank, or
  - built from accounting data.
- **Active scenario.** The active one feeds Pitch financials, Forecast, Benchmarks and the Dashboard. Only one scenario goes into a download.
- **Comparison.** A drop-down compares scenarios on charts; hovering shows the detail.
- **Recovery.** Deleted scenarios can be restored for 7 days [H38].
- **Limits.**
  - All scenarios share one start date [R3][H37].
  - There are no driver-level sensitivities or probability ranges (none documented).

### 4.9 Sharing and collaboration
- **Roles** [H57]:
  - **Owner.**
  - **Contributors** can edit Pitch, Plan, Forecast and Schedule. Standard and Premium allow 5.
  - **Guests** can view and comment in the Plan. Unlimited.
- **History.** Company Activity log (Mar 2026), Plan Version History (Jun 2026), Forecast Version History (Sep 2026) [H55].
- **Sharing outward.** Publish the Idea Canvas or pitch as a web link; share Dashboard PDFs with "a narrative explanation you can paste into an email" [W8].

### 4.10 AI features (full inventory)

| Feature | What it does | Tier | Source |
|---|---|---|---|
| LivePlan Assistant | Umbrella "suite of AI-powered features": writing, forecast suggestions, benchmark data | Standard and Premium | [H57][W5] |
| Help Me Write and Rewrite & refine | Drafts sections; Auto-Improve, Longer, Shorter, Fix, Tone | Both | [W5] |
| Plan Reference Files | Uploads that give the AI context | Beta, Jan 2026 | [H55] |
| Idea Canvas: Help & Suggestions, Idea Check | Suggestions, evidence badges, confidence, pivots | Canvas free; AI scope UNVERIFIED | [H60][W4] |
| Market Research | "Deep research" with cited sources | Premium (Beta Feb 2026) | [H55][W5] |
| AI Plan Review (Plan Review) | Section ratings, forecast-vs-narrative check, funder Q&A, "Overall Conclusion" | Both (marketing) | [W3] |
| AI Pitch Deck | Plan → 14 default slides, live charts | Both | [W6] |
| Help Me Forecast | Conversational forecast builder | Both | [W5][H55] |
| Import Forecast | AI reads uploaded spreadsheets into forecast items | Sept 2026 | [H55] |
| Monthly Review AI summary | Variance narrative | Premium | [H40] |
| NAICS auto-assignment | Picks the benchmark industry | Premium data | [H52] |
| **MCP connector** | External agents read and write plan, forecast, scenarios, milestones and actuals; 5 guided prompts | Early access; actuals tools Premium | [H54] |

- **Turning AI off.** AI features "can be turned off in 'Manage Account'" [W5].
- **No numbers invented?** Marketing contrasts LivePlan with ChatGPT's "black box of questionable math" and says it uses "validated financial models with built-in formulas" [W16]. Whether the AI ever writes numbers that bypass the engine is **not documented**.

**MCP tool surface** [H54]. This is directly relevant to Finioo's design.
- **Accounts and companies:** list, select, create, update settings.
- **Plan:** outline, section content, search, add chapter, add library or custom section, replace content.
- **Milestones:** CRUD (create, read, update, delete).
- **Scenarios:** list, compare two, create (optionally a copy), delete (never the last one).
- **Forecast line items:** one tool family covering revenue streams, expenses, personnel, direct costs, funding, dividends and assets. Tools: *list, get build options, build, update, delete, apply seasonal pattern* ("without changing annual totals").
- **Statements:** forecast summary, P&L, cash flow, balance sheet, **cash low point**, tax settings; update tax rates.
- **Dashboard:** KPI cards and actuals vs. forecast; manual actuals entry (Premium).
- **Permissions:** inherits LivePlan permissions. Claude's per-tool "Always allow / Ask every time / Never allow" applies. LivePlan warns that changes "may not be easily reversible".
- **Documentation conflict:** whether contributors (not only owners) can use it [H54].

---

## 5. The concepts and data model

Names below are LivePlan's own.

```
Account (billing; holds Active + Archived Companies)            [H57]
└─ Company  ("a container")                                      [H57]
   ├─ Idea Canvas (chapters → sections → short entries)          [H60]
   ├─ Pitch (one-page) / Pitch Deck (slides)                     [H57][W6]
   ├─ Plan (chapters → sections → topics; text, charts, tables,
   │        custom tables, milestones schedule)                  [H55]
   ├─ Forecast
   │   ├─ Options: length (yrs), monthly detail (yrs), start, FY,
   │   │           currency symbol, multi-month charges           [H37]
   │   ├─ Scenario 1..10 (one Active)                            [H38]
   │   │   ├─ Revenue        → Revenue Streams (forecast items)
   │   │   ├─ Direct Costs   → items (some linked to a stream; flag "Inventory Cost")
   │   │   ├─ Personnel      → individual or group; Regular or Direct labor;
   │   │   │                   on-staff or contract; Employee Taxes & Benefits items
   │   │   ├─ Expenses       → items (incl. % of revenue)
   │   │   ├─ Assets         → Long-term or Current
   │   │   ├─ Financing      → Loan | Investment | Line of Credit | Other
   │   │   ├─ Dividends
   │   │   ├─ Taxes          → income %, sales %, payment schedule
   │   │   ├─ Cash Flow Assumptions → A/R, A/P, Inventory
   │   │   └─ Initial Balances (existing company)
   │   └─ Forecast Groups (parent/sub-entries, roll-ups)         [H55]
   ├─ Milestones (Premium)                                       [H57]
   ├─ Industry Data / Benchmarks (NAICS, Vertical IQ, US)        [H52]
   └─ Dashboard
       ├─ Accounting connection (QBO / Xero / manual / CSV)
       ├─ Mapping: chart of accounts → forecast items            [H48]
       ├─ Actuals + Forecast, Trends (29 metrics), Overview
       └─ Monthly Review                                         [H40]
Roles: Owner · Contributor (edit) · Guest (view + comment)       [H57]
```

### Entry patterns
Most items share the same three or four entry patterns. This is the heart of LivePlan's simplicity:

| Pattern | Meaning | Where it is used |
|---|---|---|
| **Constant amount** | One value per month or per year, from a start month | Units, hours, signups, salaries, expenses, investments, dividends [H3][H5][H4][H11][H30][H29] |
| **Varying amounts over time** | A month-by-month (or year) grid | Same items [H3] |
| **% of overall revenue / % of a specific revenue stream** | Linked driver, constant or varying % | Revenue-only streams, direct costs, direct labor, expenses, commissions, CAC [H6][H12][H18][H14] |
| **One-time amount** | A single dated value | Assets, investments, dividends [H22][H30][H29] |
| **% of net profit** | Payout share | Dividends [H29] |
| **Annual change %** (Premium) | Same month last year × (1+g) | Any varying entry [H7] |

### Revenue stream types [H2]
| Type | Inputs |
|---|---|
| **Unit sales** | Units × unit price |
| **Billable hours** | Hours × hourly rate |
| **Recurring charges** | Signups, upfront fee, renewal charge, renewal period, churn % |
| **Revenue only** | Totals, or % of another stream |

### Time
- Months, rolled into fiscal years.
- Monthly detail for 1, 2, 3 or 5 years [H37]. The revenue article says "up to three years of monthly detail" [H2], which conflicts with the 5-year option in Company options [H37].
- **No quarterly granularity** [R4].
- All scenarios share one start date [R3].

### What is *not* in the model
- **Drivers/variables.** There are no named variables beyond "% of a stream". There is no free formula grid; the only in-cell arithmetic is "Quickly calculate simple formulas within cells" [H1 list].
- **Cohorts, MRR/ARR, CAC/LTV.** "LivePlan does not calculate your customer acquisition cost" [H18].
- **Cap table, valuation, SAFE.** Valuation is "outside the scope of the app" [H32].
- **Multi-entity consolidation.** "LivePlan isn't configured to combine them" [H33].
- **Multi-currency.** Not supported [H37].
- **Capacity constraints** (for example, a bed cap). Users fake them with churn = 100% tricks [H4].

---

## 6. Formulas and calculation logic

**How the evidence is graded:**
- **Documented**: the help text states it.
- **Documented by example**: the help text gives a worked example; we write the formula it implies.
- **DERIVED**: we rebuilt it from Palo Alto's published sample numbers.
- **UNDOCUMENTED**: LivePlan says nothing.

### 6.1 Revenue
| # | Item | Formula / rule | Status |
|---|---|---|---|
| R1 | Unit sales | `Revenue_t = Units_t × UnitPrice_t`. LivePlan "will automatically calculate the totals" [H3] | Implied by the inputs; Tim Berry states "units × price" as the standard method [B8] |
| R2 | Billable hours | `Revenue_t = Hours_t × HourlyRate_t` [H5] | Implied |
| R3 | Revenue only, % of stream | `Revenue_t = p_t × Revenue(source stream)_t`. Revenue "scales in direct proportion to another revenue stream" [H6] | Documented |
| R4 | Recurring: customers | `Cust_end,t = Cust_begin,t × (1 − churn) + Signups_t`. Churn is "the percentage of customers that cancel… in a given month", applied to "the number of customers you have at the beginning of each month, before any new signups are added" [H4] | Documented by rule |
| R5 | Recurring: non-monthly plans | Churn applies only in renewal months: "the churn rate applies only to quarterly renewals (and not for the months in between)" [H4] | Documented |
| R6 | Recurring: billing | `Billed_t = (customers renewing in t) × RenewalCharge + Signups_t × UpfrontFee`. "Subscribers are not charged for the period in which they've canceled" [H4]. Whether new signups pay a renewal charge in their first month: **UNDOCUMENTED** | Partly documented |
| R7 | Recurring: churn estimate | `churn = expected cancellations in month ÷ customers at start of month` [H4] | Documented |
| R8 | Fractional customers / rounding | **UNDOCUMENTED** [H4] | – |
| R9 | Multi-month charges (accrual) | With "Spread out multi-month charges", a 2–12-month prepayment is recognised over the months of service. The unrecognised part is a **Prepaid Revenue** liability, and the cash flow shows **Change in Prepaid Revenue** [H17][H42] | Documented (mechanics only) |
| R10 | Year-over-year growth (Premium) | `Value(month m, year Y) = Value(m, Y−1) × (1 + g_Y)`. The toggle changes "the growth period from the same period in the previous year" [H7] | Documented by rule; compounding implied |
| R11 | Adjust FY | `Value_m ← Value_m × (1 + x%)` for every month of the selected fiscal year [H7] | Documented |
| R12 | Seasonality (MCP) | "Apply seasonal patterns to revenue streams **without changing annual totals**", i.e. `Σ months stays the same; Value_m = AnnualTotal × weight_m` with `Σ weight = 1` [H54] | Documented by behaviour; weights UNDOCUMENTED |
| R13 | Sales tax | `SalesTaxCollected_t = rate × taxable revenue_t`. It is a liability, not revenue. For VAT/GST, use one **net** rate: "a 25% rate with a 5% credit gives a 20% net rate" [H28] | Documented by example |
| R14 | Negative revenue | Allowed (refunds and discounts) [H1 list] | Documented (title only) |

### 6.2 Direct costs and gross margin
| # | Item | Formula / rule | Status |
|---|---|---|---|
| D1 | Definition | Direct costs are "costs of sales, costs of goods sold, or just COGS". Test: "if you sold no product at all this month, would you still have this cost to pay?" [H16] | Documented |
| D2 | Gross margin | `Gross Margin = Revenue − Direct Costs`. LivePlan calls this "the difference between the revenue and direct costs" [H41] | Documented |
| D3 | Direct cost methods | Constant, varying, % of overall revenue, % of a specific stream. Items can be "linked" to a revenue stream and are deleted with it [H3][H12] | Documented (methods inferred from the shared pattern) |
| D4 | Per-unit direct cost | `DirectCost_t = Units_t × UnitCost_t` (the Business Plan Pro sales-forecast method [B8]). LivePlan's per-unit option: **UNVERIFIED** | Inherited |
| D5 | Inventory flag | Each direct cost can be set as **Inventory Cost**. "Direct labor is not included in the inventory calculation" [H21][H55] | Documented |

### 6.3 Personnel and payroll burden
| # | Item | Formula / rule | Status |
|---|---|---|---|
| P1 | Individual | `Pay_t` = a monthly or annual amount; annual raise % "applied over the forecast" [H11] | Documented |
| P2 | Group | `Pay_t = Headcount_t × SalaryPerFTE_t`. "The single full-time salary is multiplied by the group's total staff count" [H11] | Documented |
| P3 | Part-time | Enter headcount as a decimal: "20 hours/week is 0.5". The salary must be the full-time amount: "$1,500/month at 0.5 is entered as $3,000" [H13] | Documented by example |
| P4 | Hourly pay | Not supported: "LivePlan can accept a total monthly or annual salary only" [H13] | Documented |
| P5 | Raise | `Salary_{year n} = Salary_{year n−1} × (1 + raise%)`. Timing within the year: **UNDOCUMENTED** | Partly documented |
| P6 | Employee Taxes & Benefits % | `ETB_t = r × Wages_t` (on-staff staff only). Example: "for every $1,000 paid in wages, an additional $200 is spent on taxes and benefits" (20%) [H9]. "You'll pay taxes for on-staff employees but not for contract workers" [H10] | Documented by example |
| P7 | Itemised benefits | Add **Employee Taxes or Benefits** items as % or fixed amounts. Example: 7.65% payroll tax plus a $17,250/year health premium [H8] | Documented |
| P8 | Where burden lands | Burden lands in **Operating Expenses**, on the "Employee Taxes & Benefits" line, even for direct labor: "consolidated under Operating Expenses, rather than being split" [H8][H9] | Documented |
| P9 | Placement of wages | Regular labor → Operating Expenses. Direct labor → Direct Costs [H10] | Documented |
| P10 | Commission or bonus | A separate Personnel item: Direct labor, % of overall revenue or of one stream (example: 3.25%). Burden applies if on-staff [H14] | Documented |
| P11 | Head count | Each individual counts as 1; a group adds its count. Shown only when headcount is above 1 [H10] | Documented |
| P12 | Default burden in samples | 20%. Park Square: $16,320 on $81,600 wages. Bright House: $131,520 on $657,600 [W12][W14] | DERIVED |
| P13 | Business Plan Pro origin | "Payroll Taxes 15%" applied to **total payroll** as one G&A line: $12,625 × 15% = $1,894 [B1] | DERIVED |

### 6.4 Operating expenses
| # | Item | Formula / rule | Status |
|---|---|---|---|
| E1 | Methods | Fixed amount, % of total revenue, % of one stream, constant or varying [H18] | Documented |
| E2 | Start-up costs | No separate entry point. Put pre-revenue expenses and assets in months before revenue, then fund them with Investment or Loan [H36]. The Startup Costs table "totals any expenses or costs entered before your first month of revenue" [H55] | Documented |
| E3 | CAC | Entered as a marketing expense ($ or % of revenue); "LivePlan does not calculate your customer acquisition cost" [H18] | Documented |
| E4 | Operating Income | `Operating Income = Gross Margin − Operating Expenses`. LivePlan says "Operating Income is also referred to as EBITDA". Interest, taxes and D&A sit **below** this line [H41] | Documented. Non-standard naming: an accountant's "operating income" (EBIT) is usually after depreciation |

### 6.5 Assets, depreciation, amortisation
| # | Item | Formula / rule | Status |
|---|---|---|---|
| A1 | Long-term vs current | A long-term asset "continues to provide value for several years"; a current asset "is used up within 12 months" [H22] | Documented |
| A2 | Purchase entry | One-time, constant or varying amounts [H22] | Documented |
| A3 | Depreciation | Record the "full value… and then calculate the value it will lose" each month over the useful life. Choosing "Forever (do not depreciate)" turns depreciation off. Life is 1–50 years [H22][H35]. **The method is not named** | Documented loosely |
| A4 | Straight-line | `MonthlyDep = Cost ÷ (UsefulLifeYears × 12)`. Check: Element Health's assets ($420k/10y + $135k/5y + $55k/7y + $32k/3y) give **$87,524/yr**, exactly the sample's D&A [W13] | DERIVED |
| A5 | Current-asset amortisation | Over 1–12 months, or "Keep at full value"; the P&L line is "Amortization of Other Current Assets" [H22][H35] | Documented |
| A6 | Sale of asset | `Gain/Loss = Proceeds − Book value at sale`, booked in the sale month. It appears on the cash flow under operations [H22][H42] | Documented |
| A7 | No appreciation | "the recorded value of an asset must remain at the purchase price until the asset is sold" [H32] | Documented |
| A8 | Business Plan Pro origin | Depreciation was a **manually entered** P&L row ($100/month on a $4,000 asset). Accumulated depreciation on the balance sheet = Σ depreciation [B1][B9] | DERIVED |

### 6.6 Loans, lines of credit, investments, dividends
| # | Item | Formula / rule | Status |
|---|---|---|---|
| F1 | Loan | "Traditional loans with regular, equal monthly payments over a fixed term." "LivePlan will automatically calculate amortization with principal and interest included in each payment" [H23] | Documented (method not stated) |
| F2 | Payment formula | `PMT = P × i ÷ (1 − (1+i)^−n)`, with `i = APR/12`. Standard annuity, **UNVERIFIED** in LivePlan text. In the Element Health sample, 12 months interest-only on $1,325,000 at 10.25% is "about $11,300/month", which equals `1,325,000 × 10.25%/12 = $11,318` [W13] | Interest-only part DERIVED |
| F3 | Monthly interest | `Interest_t = OpeningBalance_t × APR/12`. Business Plan Pro: $7,000 × 10%/12 = $58 [B1] | DERIVED (BPP); LivePlan UNVERIFIED |
| F4 | Variable rate | A rate per month or year; LivePlan "adjusts interest and principal" [H24] | Documented |
| F5 | Interest-only, deferral, balloon | Advanced loan settings: N interest-only months (principal unchanged), 0% periods, balloon payment (Aug 2026) [H26][H55] | Documented |
| F6 | P&L treatment | Only interest hits the P&L: "interest is the only actual cost your business incurs in the loan" [H24] | Documented |
| F7 | Debt classification | Repaid within 12 months → Short-Term Debt. Longer loans are "divided into Short-Term Debt and Long-Term Debt", i.e. `ShortTerm = principal due in the next 12 months` [H24] | Documented |
| F8 | Line of credit | Inputs: limit, starting balance, draws, repayments. "Pay interest only on the amount actually drawn". Shown as Short-Term Debt [H25] | Documented |
| F9 | Other financing | Free-form receipts and repayments; interest on the balance (method UNDOCUMENTED) [H26] | Partly documented |
| F10 | Convertible note | A loan whose final payment equals principal plus accrued interest, offset by an Investment of the same amount in the same month [H31] | Documented |
| F11 | Investment | Not on the P&L; on the balance sheet as **Paid-In Capital** (carried forward); "Investments Received" in financing cash flow [H30] | Documented |
| F12 | Dividends | One-time, constant, varying, or **% of net profit**. "Subtracted from Earnings to calculate your Retained Earnings"; reduces cash in the month paid; not on the P&L [H29] | Documented |
| F13 | Funding need | "Locate the largest deficit balance in the first 12 months" of Cash at End of Period, then add a buffer [H36] | Documented |
| F14 | Business Plan Pro start-up table | `Total Requirements = Start-up Expenses + Start-up Assets`. `Opening Cash = Investment + Liabilities − Start-up Expenses − non-cash Start-up Assets` ($44,550 + $7,000 − $6,550 − $850 − $4,000 = **$40,150**). `Loss at Start-up = −Start-up Expenses`, which becomes opening Retained Earnings [B1] | DERIVED |

### 6.7 Taxes
| # | Item | Formula / rule | Status |
|---|---|---|---|
| T1 | Income tax rate | One overall %: "should cover all applicable income taxes — federal, state, local"; 20% suggested if unsure [H28] | Documented |
| T2 | Loss periods | "In any period where your net profit is negative, LivePlan won't calculate any income tax." "The business must first offset its past losses with its current profits before any tax is due" [H28] | Documented |
| T3 | Formula (from the worked example) | `Tax_t = rate × max(0, CumulativeProfit_t − CumulativeProfit_{t−1}^{taxed})`. Equivalently, tax is charged only once cumulative profit is positive, on the amount above zero. Example at 25% on $1,000/month revenue: month 1 loss $1,500; month 2 +$1,000 → no tax; month 3 cumulative +$500 → tax **$125**; after that **$250/month** [H28] | Documented by example |
| T4 | Accrued vs paid | Tax accrues monthly in Taxes Payable and is paid monthly, quarterly, annually or on a custom schedule. Year-end accruals "are paid at the start of the following year" [H28] | Documented |
| T5 | Placement | P&L shows income tax only. Balance sheet shows income and sales tax payable. Cash flow shows Change in Income/Sales Tax Payable [H28][H42] | Documented |
| T6 | Business Plan Pro origin | `Tax = rate × (PBIT − Interest)`, **including negative tax** when "Include Negative Taxes = TRUE": January PBIT −$14,469, interest $58 → tax **−$4,358** at 30% [B1]. LivePlan replaced this with loss-offset (T2) | DERIVED |
| T7 | Pass-through | Samples set tax to $0 for LLCs (Element Health) [W13] | Sample practice |

### 6.8 Cash-flow assumptions (working capital)
| # | Item | Formula / rule | Status |
|---|---|---|---|
| C1 | A/R inputs | "Sales on credit" % (overall or per stream) and "Days to get paid" [H20] | Documented |
| C2 | A/P inputs | "Purchases on credit" % (overall or per expense) and "Days to pay" [H20] | Documented |
| C3 | P&L effect | None, "except to possibly move some revenues and some expenses to future months" [H20] | Documented |
| C4 | Defaults | Tim Berry, describing LivePlan: 60 days, or 90 in slow-paying industries [B4] | Founder blog |
| C5 | Cash sales (BPP) | `CashSales_t = Sales_t × (1 − credit%)`: $5,000 × 50% = $2,500 [B1] | DERIVED |
| C6 | Collections (BPP, 30 < D < 60) | Credit sales of month t are collected `(60−D)/30` in month t+1 and `(D−30)/30` in month t+2. With D = 44 that is 16/30 and 14/30, which reproduces Feb **$1,333**, Mar **$3,833** and Apr **$7,667** exactly [B1] | DERIVED. LivePlan's current algorithm is UNVERIFIED |
| C7 | Collection days (ratio) | `CollectionDays = 365 × avg(A/R) ÷ annual credit sales` [B2]. Barnum Painters: 365 × $20,486 ÷ $168,250 = **44** [B1] | Documented [B2] and DERIVED |
| C8 | Payment days (ratio) | `PaymentDays = 365 × avg(A/P) ÷ new payables for the year` [B2] | Documented [B2] |
| C9 | A/P accrual base (BPP) | New A/P included payroll, opex, inventory purchases, interest and taxes: $15,599 + $120 cash spending = $15,719 total spend in January [B1]. BPP's month-by-month A/P payment split could not be reproduced (**UNVERIFIED**) | Partly DERIVED |
| C10 | Inventory (LivePlan) | Settings: **Months to keep on hand** and **Minimum order size**. Each month: `Inv = Inv_prev − Usage + Purchases`. An automatic purchase triggers when inventory falls below the target, and it is at least the minimum order. Example: 3 months on hand, $1,500 minimum, $1,000/month usage, start $4,000 → $3,000 → $2,000 (below $3,000) → order $1,500 → **$3,500** [H21] | Documented by example |
| C11 | Inventory formula (implied) | `If Inv_prev − Usage_t < M × Usage then Purchase_t = max(MinOrder, M × Usage − (Inv_prev − Usage_t))`. Whether "usage" means the current month or future months is **UNVERIFIED** (the example uses flat usage) | Implied |
| C12 | Inventory (BPP origin) | Target ending inventory = **this month's direct cost**; purchase only when `Inv_prev − COGS_t < COGS_t`. This reproduces Jan $2,150, Aug $11,700 and Sep $0 [B1] | DERIVED |
| C13 | Custom purchases | Added in the entered month; they do not switch off automatic buying [H21] | Documented |

### 6.9 Statement linkage
| # | Item | Formula / rule | Status |
|---|---|---|---|
| S1 | P&L | `Net Profit = Revenue − Direct Costs − Operating Expenses − Interest − Income Taxes − D&A`. `Net Profit % = Net Profit ÷ Revenue` [H41] | Documented |
| S2 | Cash flow (indirect) | **Operations** = Net Profit ± Gain/Loss on asset sale + D&A + ΔA/R + ΔInventory + ΔA/P + ΔIncome/Sales Tax Payable + ΔPrepaid Revenue. LivePlan shows each Δ already signed as its cash effect: a negative ΔA/R or ΔInventory reduces cash; a positive ΔA/P or Δtax payable increases it [H42]. **Investing** = −Assets Purchased + proceeds of sales. **Financing** = Investments Received − Dividends ± ΔShort-Term Debt ± ΔLong-Term Debt. `Net Change in Cash = Ops + Investing + Financing`. `Cash_end = Cash_begin + Net Change` [H42] | Documented |
| S3 | Balance sheet | `Assets = Liabilities + Equity`. Equity = Paid-in Capital + Retained Earnings + Earnings [H43][B6] | Documented |
| S4 | Earnings roll | Earnings = current fiscal-year-to-date profit ("accumulate month by month"). Retained Earnings = prior years' profits − dividends, rolled at year end [H43]. BPP check: −$6,550 + $4,539 = **−$2,011** [B1] | Documented and DERIVED |
| S5 | Opening balances | Opening cash, A/R (with collection timing), inventory, long-term assets and accumulated depreciation, other current assets, A/P, taxes payable and paid-in capital are entered. Debt, prepaid revenue and **retained earnings are calculated automatically**, so retained earnings acts as the balancing plug [H35] | Documented |
| S6 | Two methods agree | Direct and indirect cash flow "when applied correctly, give the same results" [B5] | Documented [B5] |

### 6.10 Metrics, ratios and the dashboard
| # | Metric | Formula | Status |
|---|---|---|---|
| M1 | Current ratio | `Current Assets ÷ Current Liabilities`; "above 1.0 is the best-case" [H49]. BPP: $47,565 / $7,826 = **6.08** [B1] | Documented and DERIVED |
| M2 | Quick ratio | `(Current Assets − Inventory) ÷ Current Liabilities` [H49]. BPP: **4.96** [B1] | Documented and DERIVED |
| M3 | Acid test (BPP) | `Cash ÷ Current Liabilities` = **4.55** [B1] | DERIVED |
| M4 | Spend ratios | Revenue spent on rent, marketing and payroll; payroll includes "salaries and wages for on-staff and contract employees" plus related expenses [H49] | Documented (ratio form implied) |
| M5 | Interest coverage | `PBIT ÷ Interest` = $7,184 / $700 = **10.26** [B1] | DERIVED |
| M6 | A/R turnover | `Credit Sales ÷ Ending A/R` = **53.13** [B1] | DERIVED |
| M7 | Inventory turnover | `COGS ÷ Average Inventory` (Berry's definition [B2]). BPP year 2: $131,703 ÷ $5,280 = **24.94** [B1] | Documented and DERIVED |
| M8 | Return ratios | ROE = `Net Profit ÷ Net Worth` (10.67%). Pre-tax return on net worth = `(PBIT − Interest) ÷ Net Worth` (15.24%). Pre-tax ROA = `(PBIT − Interest) ÷ Total Assets` (12.87%) [B1] | DERIVED |
| M9 | Others (BPP) | Net working capital = CA − CL. Debt to net worth = Liabilities ÷ Net Worth. Total asset turnover = Sales ÷ Total Assets. Sales per employee = Sales ÷ headcount [B1] | DERIVED |
| M10 | Cash burn rate | "One of the 29 metrics tracked in the LivePlan Dashboard", shown for both actuals and forecast. **The formula is UNDOCUMENTED** [H50] | – |
| M11 | Runway | **UNDOCUMENTED.** Only the MCP "cash low point" read tool exists [H54] | – |
| M12 | Trend comparison | Actual vs forecast, previous period and same period last year. In-progress accumulating metrics are prorated: "five days into a 30-day month, actuals are compared to 5/30 of the prior month's value" [H46] | Documented |
| M13 | On pace for | Projects the period-end value from actuals to date and the remaining days, i.e. `≈ ActualToDate × TotalDays ÷ ElapsedDays` [H47] | Documented loosely |
| M14 | Variance % | **UNDOCUMENTED** (the stripe shows "comparison percentages") [H46] | – |
| M15 | Break-even | `Units = Fixed ÷ (Price − VariableCost)`. `Revenue = Fixed ÷ ((Price − VariableCost) ÷ Price)`. Contribution margin = Price − Variable cost. Example: $1,000 fixed, $25 price, $10 cost → **67 units** [W15]. BPP: $13,144 ÷ (1 − 1,200/4,000) = **$18,777** [B1] | Documented and DERIVED |
| M16 | Debt Service Coverage table | It shows "whether operating income covers debt payments" [H55]. **Formula UNDOCUMENTED** (likely Operating Income ÷ (Principal + Interest)) | – |
| M17 | SaaS metrics (MRR, ARR, LTV, payback, NRR) | **Not offered** (CAC is explicitly not calculated [H18]) | – |
| M18 | Cap table, SAFE, dilution, valuation | **Not offered** [H32] | – |

### 6.11 Forecast Builder and Reforecast (actuals → forecast)
| # | Item | Formula / rule | Status |
|---|---|---|---|
| B1f | 13+ months of actuals | Find the months with actuals in both years. Sum each year over those months. `r = Σ current-year months ÷ Σ same prior-year months − 1`. Then `Forecast(m) = PriorYearActual(m) × (1 + r)` for months without actuals, and later years compound at r. Example: Jun–Aug last year $30,000, this year $36,000 → **+20%**, applied to Sep–May [H39][H45] | Documented by example |
| B2f | Fewer than 13 months | "Use the most recent available values and copy them year-over-year" (flat) [H39] | Documented |
| B3f | Reforecast | After re-mapping, "applies the same rate of change logic" [H45] | Documented |
| B4f | Opening month | Initial balances are imported from actuals into an inserted first month [H35] | Documented |

---

## 7. Templates and industries

**Sample plan library** [W10]:
- **565 plans across 23 industry categories** (category counts summed; the library is marketed as "550+").
- In LivePlan, the library opens in a browser tab. Samples **cannot be imported**, only copied and pasted [H61].
- Marketing says "every one of them has a working financial model behind it" [W9].

**Medical & Health: 35 samples, 0 hospitals** [W11]. Our classification:

| Group | Count | Samples |
|---|---|---|
| **Hospital** | **0** | – |
| Clinics and practices (care delivery) | 12 | Family Medicine Clinic, **Element Health Walk-In** (urgent care), Occupational Health, Psychological Health Center, Dental Office, Clinical Glow Med Spa, Chiropractic, Chiropractic Clinic, Chiropractic Services, Family Chiropractic, Physical Therapy Massage, Sports Therapy |
| Diagnostics and labs | 4 | Laboratory, Medical Scanning Lab, Dental Laboratories, Hearing Testing Systems |
| Residential and home care | 5 | Nursing Home (Bright House), Canyon Vista Home Care, Home Health Care, Home Health Care Services, Key West Senior Care |
| Pharmacy | 1 | Pharmacy |
| Healthcare business services | 7 | Medical Billing, Medical Transcription, Medical Services Management, Health Plan Administration, Benefits Administration, Medical Language Translation, Medical Internet Marketing |
| Equipment and software | 5 | Medical Equipment, Medical Equipment – Supplies, Medical Equipment Developer, Surgical Medical Equipment, **Medical Software** |
| Veterinary | 1 | Veterinary Clinic |
| **Total** | **35** | |

**How LivePlan's best healthcare samples model a clinic.** These are useful as reference patterns for Finioo's hospital and clinic templates.

- **Element Health Walk-In** (2026-era urgent care, New Mexico) [W13]
  - **Revenue:** "visits multiplied by net collected revenue per visit, by stream". There are four payer streams; 2028 shares are Insured 72%, Self-pay 10%, Occupational health 12%, Workers' comp 6%.
  - **Net revenue per visit:** Insured $138/$145/$150, Self-pay $180/$185/$195 (2027/28/29).
  - **Volume ramp:** 8 visits/day at opening, reaching 48/day average in 2029.
  - **Direct costs** as % of revenue: supplies 8%, lab and teleradiology 4.5%, occupational-health screening 18% of that stream, card fees 2.8% of self-pay.
  - **Revenue cycle management** at 6% of collections.
  - **Employer taxes** about 20% of wages, plus a separate health-insurance line (about 28% total).
  - **Assets** depreciated straight-line: leasehold 120 months, equipment 60, furniture 84, IT 36.
  - **Loan:** SBA 7(a) of $1.325M at 10.25%, 120 months, 12 months interest-only.
  - **Results:** the first profitable month is about 22 months after opening; cash low point about $173k.
  - Its "Most sensitive assumption" is visit volume: 5 fewer visits/day is about $22k/month.
- **Bright House nursing home** [W14]
  - Capacity: 14 assisted-living residents plus 10 of 11 skilled-nursing beds.
  - Price: "Medicare patients are billed at roughly $135/day".
  - Collections: **60 days**, which "averages our private residents' monthly up-front payment" with the "typical 60-90 day reimbursement rate from Medicare".
  - Employee-related expenses: 20%.
- **Park Square Family Medicine** [W12]
  - Older and thinner. Revenue is shown as totals only.
  - The sample admits it "shows unrealistic profits".

**Takeaway.**
- LivePlan has **no beds × occupancy × ALOS × tariff driver**. (ALOS is average length of stay.)
- It has **no payer-mix object** and **no capacity cap**. The samples express these ideas in prose and in pre-computed "revenue only" numbers.
- The best sample (Element Health) does the payer-mix maths **outside** the tool's native objects and documents it in text.
- That is exactly the gap Finioo's hospital templates can fill.

---

## 8. What Finioo should copy, what to avoid, and why

### Copy
1. **The end-to-end arc in one "Company" container**: Idea Canvas → Plan → Forecast → Plan Review → Pitch → Dashboard → Monthly Review [W2][H40].
   - *Why:* this is the journey both personas follow (the SaaS founder, and the hospital founder seeking a bank loan).
   - The recurring Monthly Review is what keeps a plan tool from being a one-off purchase.
2. **Four or five entry patterns reused everywhere**: constant / varying / % of revenue / % of a stream / one-time, plus an annual change % [H3][H18][H7].
   - *Why:* a non-finance user learns one mental model.
   - These map 1:1 to AI and MCP tool arguments (`build_item(type, pattern, values)`).
3. **Typed revenue streams**: unit, hourly, subscription, revenue-only and % of another stream [H2].
   - *Why:* most SMB revenue fits these. For hospitals, **add a capacity type** (beds × occupancy × tariff, OPD visits × fee × payer mix) that LivePlan lacks.
4. **Plan Review as a funder-readiness gate** [W3]:
   - section ratings (Strong / Needs Improvement / Attention Required / Not Started),
   - a **narrative-vs-forecast consistency check** (for example, a full-time operation described but part-time staff budgeted),
   - generated funder questions ("How did you arrive at $4,500/month rent?").
   - *Why:* it turns the AI into a critic, not only a writer. For Bangladesh, run it against what local banks and NBFIs ask for.
5. **The tax loss-offset rule** (no tax until cumulative profit is positive) [H28] instead of BPP's negative tax.
   - *Why:* it is closer to real tax law. Bangladesh specifics must still be added: minimum tax, turnover tax, carry-forward limits.
6. **Initial balances with a live "Assets = Liabilities + Equity" banner** [H35], and **retained earnings as the plug**.
   - *Why:* it makes the balance proof visible. Finioo should *show* the proof, not just plug it.
7. **Inventory with "months on hand" and "minimum order size"** [H21], and per-item inventory flags [H55].
   - *Why:* a pharmacy or diagnostic centre needs this; it is simple to explain.
8. **Forecast Builder's rate-of-change rule** for seeding from actuals [H39]. It is transparent and explainable in one sentence.
9. **Actuals overlay that never overwrites the forecast**, plus "Show actuals through" for months whose books are not closed [H44].
10. **The MCP tool surface shape** [H54]:
    - one generic `forecast_item` tool family with `get_build_options`;
    - a scenario compare tool;
    - a "cash low point" read;
    - seasonality that preserves annual totals;
    - five guided prompts.
    - *Why:* it is a validated blueprint from the market leader. Finioo should match it and then go further (diff/approve/undo, audit log).
11. **Lender table set**: Startup Costs, Debt Service Coverage, Use and Sources of Funds, Key Assumptions [W7][H55]. These are table stakes for a bank file.
12. **Live-linked pitch deck charts** [W6]: one source of truth for the numbers across plan, deck and dashboard.

### Avoid
1. **Undocumented maths.**
   - LivePlan never publishes its A/R timing, loan amortisation, depreciation method, burn rate or variance % (§6).
   - *Why avoid:* Finioo's moat is "the AI proposes, a deterministic engine computes and **explains every number**". Publish a formula spec and show a "why this number" trace.
2. **Display-only currency and no lakh/crore** [H37][H56].
   - *Why avoid:* this disqualifies LivePlan in Bangladesh. Finioo needs BDT-first formatting (১,২৩,৪৫,৬৭৮ / 1,23,45,678) and lakh/crore labels.
3. **One flat income-tax % and one net VAT %** [H28].
   - *Why avoid:* Bangladesh VAT has multiple rates with input credit, plus advance tax, minimum tax and source deductions. Model the tax rules properly.
4. **No named drivers and no cross-item formulas.**
   - Users fake capacity caps with 100% churn [H4], and there are no quarterly views [R4].
   - *Why avoid:* LLMs reason well over named variables ("Beds × Occupancy"), not over form wizards.
5. **Scenarios as full forecast copies** that share one start date [H38][R3].
   - *Why avoid:* copies drift apart. Prefer **scenario = a set of overrides on a base** so the AI can diff and explain them.
6. **No SaaS metrics** (MRR, ARR, churn cohorts, CAC, LTV, payback) and no cap table [H18][H32].
   - *Why avoid:* this fails the SaaS-founder persona outright.
7. **Gating the monthly loop behind the higher tier.** Dashboard, Monthly Review, scenarios and Excel export are all Premium [H58].
   - *Why avoid:* the recurring job is the retention engine. Keep a minimal actuals-vs-plan loop in every tier.
8. **Billing friction** (auto-renewal complaints [R2][R1]).
   - *Why avoid:* trust matters more in Bangladesh, where people pay with bKash or Nagad. Use explicit renewal reminders and easy cancellation.
9. **"Operating Income = EBITDA" naming** [H41].
   - *Why avoid:* it confuses accountants. Use standard names (EBITDA, EBIT) and show both.
10. **Unclear AI write semantics.** LivePlan warns MCP changes "may not be easily reversible" [H54].
    - *Why avoid:* Finioo should make every AI or MCP write a **proposed change set**, with diff, approve, undo and an audit log.

---

## 9. Core formula requirements extracted

Each line gives a short name, the formula or rule, and its source. Grades follow §6: Doc = documented, Ex = documented by example, Der = DERIVED, Inf = inferred or standard.

1. **Unit revenue**: `Rev_t = Units_t × Price_t`. [H3][B8] (Doc)
2. **Hourly revenue**: `Rev_t = Hours_t × Rate_t`. [H5] (Doc)
3. **Linked revenue**: `Rev_t = p_t × Rev(stream)_t`. [H6] (Doc)
4. **Subscription customers**: `C_end = C_begin × (1 − churn) + New_t`, churn on opening customers before new ones; for non-monthly plans, churn applies in renewal months only. [H4] (Doc)
5. **Subscription billing**: `Billed_t = Renewing_t × RenewalCharge + New_t × UpfrontFee`; no charge in the cancellation period. [H4] (Doc, partly)
6. **Deferred revenue**: a prepayment for k months is recognised `1/k` per month; the remainder sits in the Prepaid Revenue liability; `ΔPrepaid` goes into operating cash flow. [H17][H42] (Doc)
7. **YoY growth**: `V(m,Y) = V(m,Y−1) × (1+g)`; Adjust FY scales a year by `(1+x)`. [H7] (Doc)
8. **Seasonality**: `V_m = AnnualTotal × w_m`, `Σw = 1` (annual total preserved). [H54] (Doc by behaviour)
9. **Sales tax / VAT**: `Tax_t = rate × TaxableRev_t`; a liability, not revenue; net rate = rate − credit. [H28] (Ex)
10. **Gross margin**: `Revenue − Direct Costs`. [H41] (Doc)
11. **Direct cost drivers**: constant, varying, `% × Revenue` or `% × Stream`; per-unit `Units × UnitCost`. [H12][B8] (Doc / Inf)
12. **Group payroll**: `Pay_t = FTE_t × SalaryPerFTE_t`; part-time as decimal FTE with full-time salary. [H11][H13] (Doc / Ex)
13. **Raises**: `Salary_Y = Salary_{Y−1} × (1 + raise%)`. [H11] (Doc)
14. **Payroll burden**: `ETB_t = r × Wages_t(on-staff only)`, default example 20%, booked to OpEx; plus itemised fixed benefits. [H8][H9][H10][W12] (Ex / Der)
15. **Commission**: `Comm_t = % × Revenue (or stream)` as direct labor, burdened if on-staff. [H14] (Doc)
16. **Expense drivers**: fixed, varying, `% × Revenue`, `% × Stream`. [H18] (Doc)
17. **Operating income**: `GM − OpEx` (LivePlan's "EBITDA"). [H41] (Doc)
18. **Straight-line depreciation**: `Cost ÷ (LifeYears × 12)` per month, life 1–50 years or "never". [H22][H35][W13] (Der)
19. **Current-asset amortisation**: `Cost ÷ k` over k = 1–12 months. [H22][H35] (Doc)
20. **Asset sale**: `Gain = Proceeds − (Cost − AccumDep)`, in the sale month. [H22] (Doc)
21. **Loan payment**: `PMT = P·i / (1 − (1+i)^−n)`, `i = APR/12`; supports variable rates, interest-only months, deferral and balloon. [H23][H24][H26][H55] (Inf, standard)
22. **Interest**: `Interest_t = OpeningBalance_t × APR/12`; only interest goes to the P&L. [B1][H24] (Der / Doc)
23. **Debt split**: `ShortTerm = principal due within 12 months`; `LongTerm = rest`. [H24] (Doc)
24. **Line of credit**: `Bal_t = Bal_{t−1} + Draw_t − Repay_t`, `≤ Limit`; interest on the drawn balance only. [H25] (Doc)
25. **Convertible note**: accrue interest; at conversion, `Loan → 0` and `PaidInCapital += P + accrued interest`. [H31] (Doc)
26. **Equity**: an investment increases Paid-in Capital and cash; it never touches the P&L. [H30] (Doc)
27. **Dividends**: one-time, constant, varying or `% × NetProfit`; reduce Retained Earnings and cash; not on the P&L. [H29] (Doc)
28. **Income tax with loss offset**: `Tax_t = rate × max(0, CumProfit_t − max(CumProfit_{<t}, 0))`, i.e. no tax until cumulative profit is positive (worked example $125, then $250). [H28] (Ex)
29. **Tax payable timing**: accrue monthly; pay monthly, quarterly, yearly or on a custom schedule; year-end balance paid the next year. [H28] (Doc)
30. **Cash sales**: `Sales × (1 − credit%)`. [B1] (Der)
31. **A/R collection**: credit sales collected after D days (BPP split for 30 < D < 60: `(60−D)/30` at t+1, `(D−30)/30` at t+2); generalise to any D. [B1][H20] (Der)
32. **A/P payment**: credit purchases paid after D_pay days (same lag engine as A/R). [H20][B2] (Inf)
33. **Inventory reorder**: `if Inv_prev − Use_t < M × Use then Buy = max(MinOrder, M×Use − (Inv_prev − Use_t))`; `Inv_t = Inv_prev − Use_t + Buy_t`. [H21] (Ex)
34. **Cash flow (indirect)**: `CFO = NP + D&A − Gain + ΔAP + ΔTaxPayable + ΔPrepaid − ΔAR − ΔInventory`; `CFI = −Capex + SaleProceeds`; `CFF = Equity − Dividends + ΔDebt`; `Cash_end = Cash_begin + CFO + CFI + CFF`. [H42][B5] (Doc)
35. **Balance sheet identity**: `Assets = Liabilities + PaidIn + RetainedEarnings + Earnings(YTD)`; at year end, `RE += Earnings − Dividends`. [H43][B1] (Doc / Der)
36. **Opening position**: user enters opening balances; debt, prepaid revenue and retained earnings are calculated; show the identity live. [H35] (Doc)
37. **Start-up table**: `Requirements = StartupExpenses + StartupAssets`; `OpeningCash = Funding − StartupExpenses − NonCashStartupAssets`; `Loss at Start-up = −StartupExpenses`. [B1] (Der)
38. **Funding need**: `Need = |min(CashEnd_t over first 12 months)| + buffer`. [H36][B7] (Doc)
39. **Break-even**: `Units = Fixed ÷ (P − V)`; `Revenue = Fixed ÷ ((P − V)/P)`. [W15][B1] (Doc)
40. **Liquidity ratios**: `Current = CA/CL`; `Quick = (CA − Inv)/CL`; `AcidTest = Cash/CL`. [H49][B1] (Doc / Der)
41. **Efficiency ratios**: `CollectionDays = 365 × avgAR / CreditSales`; `PaymentDays = 365 × avgAP / NewPayables`; `InvTurnover = COGS / avgInv`. [B2][B1] (Doc / Der)
42. **Return and coverage ratios**: `InterestCoverage = PBIT/Interest`; `ROE = NP/NetWorth`; `PreTaxROA = (PBIT − Int)/Assets`. [B1] (Der)
43. **Debt service coverage**: `DSCR = OperatingIncome ÷ (Principal + Interest)`. [H55] (table exists; formula Inf)
44. **Seed from actuals**: `r = Σ overlap months this year ÷ Σ same months last year − 1`; `F(m) = LastYearActual(m) × (1+r)`; fewer than 13 months → copy last values. [H39] (Ex)
45. **BvA proration**: an in-progress period is compared with `PriorValue × elapsedDays/totalDays`; "On pace for" `= ActualToDate × totalDays/elapsedDays`. [H46][H47] (Doc)
46. **Gaps Finioo must add** (LivePlan has none of these):
    - burn and runway: `Burn = −ΔCash/month`, `Runway = Cash ÷ Burn`;
    - MRR, ARR, LTV, CAC payback;
    - cap table and SAFE;
    - capacity drivers (beds × occupancy × tariff);
    - payer mix;
    - multi-rate VAT;
    - lakh/crore formatting. [H18][H32][H50][H56] (UNDOCUMENTED at LivePlan)

---

## 10. Sources (all accessed 2026-10-21)

### LivePlan Help Centre [H]

| ID | Article | URL |
|---|---|---|
| H1 | Help Centre home and category lists | https://help.liveplan.com/ |
| H2 | Forecasting your revenue streams | https://help.liveplan.com/understanding-the-numbers/forecasting-revenue-expenses-direct-costs-personnel/forecasting-your-revenue-streams |
| H3 | Forecasting unit sales revenue streams | https://help.liveplan.com/understanding-the-numbers/forecasting-revenue-expenses-direct-costs-personnel/forecasting-unit-sales-revenue-streams |
| H4 | Entering recurring charges (subscription) revenue streams | https://help.liveplan.com/understanding-the-numbers/forecasting-revenue-expenses-direct-costs-personnel/entering-recurring-charges-subscription-revenue-streams |
| H5 | Entering billable hours revenue streams | https://help.liveplan.com/understanding-the-numbers/forecasting-revenue-expenses-direct-costs-personnel/entering-billable-hours-revenue-streams |
| H6 | Forecasting revenue-only streams | https://help.liveplan.com/understanding-the-numbers/forecasting-revenue-expenses-direct-costs-personnel/forecasting-revenue-only-streams |
| H7 | How do I forecast sales growth? | https://help.liveplan.com/understanding-the-numbers/forecasting-revenue-expenses-direct-costs-personnel/how-do-i-forecast-sales-growth |
| H8 | Employee taxes and benefits | https://help.liveplan.com/understanding-the-numbers/forecasting-revenue-expenses-direct-costs-personnel/employee-taxes-and-benefits |
| H9 | Learn more: Employee taxes and benefits | https://help.liveplan.com/understanding-the-numbers/forecasting-revenue-expenses-direct-costs-personnel/learn-more-employee-taxes-and-benefits |
| H10 | Entering personnel | https://help.liveplan.com/understanding-the-numbers/forecasting-revenue-expenses-direct-costs-personnel/entering-personnel |
| H11 | Entering regular labor employees | https://help.liveplan.com/understanding-the-numbers/forecasting-revenue-expenses-direct-costs-personnel/entering-regular-labor-employees |
| H12 | Entering direct labor employees | https://help.liveplan.com/understanding-the-numbers/forecasting-revenue-expenses-direct-costs-personnel/entering-direct-labor-employees |
| H13 | Part-time personnel | https://help.liveplan.com/understanding-the-numbers/forecasting-revenue-expenses-direct-costs-personnel/how-can-i-represent-part-time-personnel-in-my-forecast |
| H14 | Commissions or bonuses | https://help.liveplan.com/understanding-the-numbers/forecasting-revenue-expenses-direct-costs-personnel/entering-commissions-or-bonuses-in-your-forecast |
| H15 | Entering expenses | https://help.liveplan.com/understanding-the-numbers/forecasting-revenue-expenses-direct-costs-personnel/entering-expenses |
| H16 | Direct costs vs expenses | https://help.liveplan.com/understanding-the-numbers/forecasting-revenue-expenses-direct-costs-personnel/what-is-the-difference-between-direct-costs-and-expenses |
| H17 | Prepaid revenue or deferred income | https://help.liveplan.com/understanding-the-numbers/forecasting-revenue-expenses-direct-costs-personnel/entering-prepaid-revenue-or-deferred-income |
| H18 | Customer acquisition cost for a subscription | https://help.liveplan.com/understanding-the-numbers/forecasting-financing-taxes-advanced-topics/entering-customer-acquisition-cost-for-a-subscription |
| H19 | Cash flow assumptions | https://help.liveplan.com/understanding-the-numbers/forecasting-financing-taxes-advanced-topics/cash-flow-assumptions |
| H20 | Adding A/R and A/P | https://help.liveplan.com/understanding-the-numbers/forecasting-financing-taxes-advanced-topics/adding-accounts-receivable-and-accounts-payable-to-your-forecast |
| H21 | Adding and managing inventory | https://help.liveplan.com/understanding-the-numbers/forecasting-financing-taxes-advanced-topics/adding-and-managing-inventory |
| H22 | Entering asset purchases | https://help.liveplan.com/understanding-the-numbers/forecasting-financing-taxes-advanced-topics/entering-asset-purchases |
| H23 | Entering financing | https://help.liveplan.com/understanding-the-numbers/forecasting-financing-taxes-advanced-topics/entering-financing |
| H24 | Entering loans, interest, and loan payments | https://help.liveplan.com/understanding-the-numbers/forecasting-financing-taxes-advanced-topics/entering-loans-interest-and-loan-payments |
| H25 | Entering a line of credit | https://help.liveplan.com/understanding-the-numbers/forecasting-financing-taxes-advanced-topics/entering-a-line-of-credit |
| H26 | Entering loans with custom terms | https://help.liveplan.com/understanding-the-numbers/forecasting-financing-taxes-advanced-topics/entering-loans-with-custom-terms |
| H27 | How is interest expense added | https://help.liveplan.com/understanding-the-numbers/forecasting-financing-taxes-advanced-topics/how-is-interest-expense-added-to-my-forecast |
| H28 | Setting tax rates | https://help.liveplan.com/understanding-the-numbers/forecasting-financing-taxes-advanced-topics/setting-tax-rates |
| H29 | Entering distributions and dividends | https://help.liveplan.com/understanding-the-numbers/forecasting-financing-taxes-advanced-topics/entering-dividends-and-distributions |
| H30 | Entering an investment | https://help.liveplan.com/understanding-the-numbers/forecasting-financing-taxes-advanced-topics/entering-an-investment |
| H31 | Entering convertible debt | https://help.liveplan.com/understanding-the-numbers/forecasting-financing-taxes-advanced-topics/entering-convertible-debt |
| H32 | Asset appreciation or company valuation | https://help.liveplan.com/understanding-the-numbers/forecasting-financing-taxes-advanced-topics/how-do-i-represent-asset-appreciation-or-company-valuation |
| H33 | Multiple locations or related businesses | https://help.liveplan.com/understanding-the-numbers/forecasting-financing-taxes-advanced-topics/can-i-forecast-for-multiple-locations-or-related-businesses |
| H34 | Rolling forecast | https://help.liveplan.com/understanding-the-numbers/forecasting-financing-taxes-advanced-topics/how-to-create-a-rolling-forecast-in-liveplan |
| H35 | Initial balances for an existing company | https://help.liveplan.com/understanding-the-numbers/forecasting-setup-and-management/entering-initial-balances-for-an-existing-company |
| H36 | Start-up costs and funding | https://help.liveplan.com/understanding-the-numbers/forecasting-setup-and-management/entering-start-up-costs-and-funding-in-liveplan |
| H37 | Company options | https://help.liveplan.com/understanding-the-numbers/forecasting-setup-and-management/company-options |
| H38 | Using multiple forecasts to create scenarios | https://help.liveplan.com/understanding-the-numbers/forecasting-setup-and-management/using-multiple-forecasts-to-create-scenarios |
| H39 | Forecast Builder | https://help.liveplan.com/understanding-the-numbers/forecasting-setup-and-management/forecast-builder |
| H40 | LivePlan's Monthly Review | https://help.liveplan.com/understanding-the-numbers/forecasting-setup-and-management/liveplan-s-monthly-review |
| H41 | Reading the P&L | https://help.liveplan.com/understanding-the-numbers/forecasting-setup-and-management/reading-the-profit-and-loss-p-l-statement |
| H42 | Reading the Cash Flow statement | https://help.liveplan.com/understanding-the-numbers/forecasting-setup-and-management/reading-the-cash-flow-statement |
| H43 | Reading the Balance Sheet | https://help.liveplan.com/understanding-the-numbers/forecasting-setup-and-management/reading-the-balance-sheet |
| H44 | Actuals + Forecast | https://help.liveplan.com/understanding-the-numbers/performance-tracking-dashboard-and-industry-data/actuals-forecast |
| H45 | Adjusting the automated starting forecast | https://help.liveplan.com/understanding-the-numbers/performance-tracking-dashboard-and-industry-data/adjusting-the-automated-starting-forecast |
| H46 | Comparing actuals with Dashboard Trends | https://help.liveplan.com/understanding-the-numbers/performance-tracking-dashboard-and-industry-data/comparing-actuals-to-your-forecast-with-dashboard-trends |
| H47 | Using the Dashboard Overview | https://help.liveplan.com/understanding-the-numbers/performance-tracking-dashboard-and-industry-data/using-the-dashboard-overview |
| H48 | Mapping your accounting solution | https://help.liveplan.com/understanding-the-numbers/performance-tracking-dashboard-and-industry-data/mapping-your-accounting-solution-to-liveplan-data |
| H49 | Metrics and ratios on the Dashboard | https://help.liveplan.com/understanding-the-numbers/performance-tracking-dashboard-and-industry-data/metrics-and-ratios-available-on-the-liveplan-dashboard |
| H50 | Where is my cash burn rate? | https://help.liveplan.com/understanding-the-numbers/performance-tracking-dashboard-and-industry-data/where-is-my-cash-burn-rate-in-liveplan |
| H51 | Where are the KPIs? | https://help.liveplan.com/understanding-the-numbers/performance-tracking-dashboard-and-industry-data/where-are-the-key-performance-indicators-kpi-in-liveplan |
| H52 | About LivePlan's Industry Data | https://help.liveplan.com/understanding-the-numbers/performance-tracking-dashboard-and-industry-data/about-liveplan-s-industry-data |
| H53 | Why doesn't LivePlan offer an API? | https://help.liveplan.com/liveplan-basics/quick-answers/why-doesn-t-liveplan-offer-an-api |
| H54 | Using the LivePlan MCP Connector | https://help.liveplan.com/using-the-liveplan-mcp-connector |
| H55 | What's new in LivePlan (release log Aug 2025 – Sep 2026) | https://help.liveplan.com/liveplan-basics/quick-answers/what-s-new-in-liveplan |
| H56 | Can I use LivePlan outside the U.S.? | https://help.liveplan.com/liveplan-basics/quick-answers/can-i-use-liveplan-outside-the-u-s |
| H57 | Glossary of LivePlan terms | https://help.liveplan.com/liveplan-basics/quick-answers/glossary-of-liveplan-terms |
| H58 | LivePlan Standard and LivePlan Premium | https://help.liveplan.com/liveplan-basics/quick-answers/liveplan-standard-and-liveplan-premium |
| H59 | Start with the free Idea Canvas | https://help.liveplan.com/liveplan-basics/quick-answers/is-there-a-free-trial-of-liveplan |
| H60 | Working in the LivePlan Idea Canvas | https://help.liveplan.com/writing-about-your-business/creating-your-pitch/working-in-the-liveplan-idea-canvas |
| H61 | Accessing the sample plan library | https://help.liveplan.com/writing-about-your-business/writing-your-business-plan/accessing-the-sample-plan-library |
| H62 | Adding a break-even analysis to your plan | https://help.liveplan.com/writing-about-your-business/writing-your-business-plan/adding-a-break-even-analysis-to-your-plan |
| H63 | End of support: Business Plan Pro | https://help.liveplan.com/liveplan-basics/quick-answers/end-of-support-business-plan-pro-sales-and-marketing-pro |

### liveplan.com [W]
| ID | Page | URL |
|---|---|---|
| W1 | Pricing | https://www.liveplan.com/pricing |
| W2 | Features | https://www.liveplan.com/features |
| W3 | Plan Review | https://www.liveplan.com/features/plan-review |
| W4 | Idea Canvas | https://www.liveplan.com/features/idea-canvas |
| W5 | AI-Powered LivePlan Assistant | https://www.liveplan.com/features/ai-powered-liveplan-assistant |
| W6 | Pitch Deck | https://www.liveplan.com/features/pitch-deck |
| W7 | Automatic Financials | https://www.liveplan.com/features/easy-financials |
| W8 | Performance Dashboard | https://www.liveplan.com/features/performance-dashboard |
| W9 | Samples & Examples | https://www.liveplan.com/features/samples-and-examples |
| W10 | Sample plan library index | https://www.liveplan.com/sample-business-plans |
| W11 | Medical & Health samples | https://www.liveplan.com/sample-business-plans/medical-and-health |
| W12 | Family Medicine Clinic (Park Square) | https://www.liveplan.com/sample-business-plans/medical-and-health/family-medicine-clinic-business-plan |
| W13 | Element Health Walk-In | https://www.liveplan.com/sample-business-plans/medical-and-health/element-health-walk-in |
| W14 | Nursing Home (Bright House) | https://www.liveplan.com/sample-business-plans/medical-and-health/nursing-home-business-plan |
| W15 | Break-even calculator | https://www.liveplan.com/ai-tools/break-even-calculator |
| W16 | LivePlan vs GPT | https://www.liveplan.com/compare/liveplan-vs-gpt |

### Business Plan Pro and Tim Berry, Palo Alto Software founder [B]
| ID | Source | URL |
|---|---|---|
| B1 | Business Plan Pro sample "Barnum Painters" (© 1995–2006). Full Start-up, General Assumptions, Personnel, P&L, Cash Flow, Balance Sheet, Ratios and Break-even tables, monthly and annual; used for the DERIVED formulas | https://cdn.paloalto.com/paloalto/win/academic/faculty/distribute_plans/barnumpainters_bpp.pdf |
| B2 | Standard Business Plan Financials: Important Cash Flow Vocabulary | https://timberry.com/standard-business-plan-financials-important-cash-flow-vocabulary/ |
| B3 | How to Project Cash Flow | https://timberry.com/standard-business-plan-financials-how-to-project-cash-flow/ |
| B4 | Standard Business Plan Cash Flow: LivePlan | https://timberry.com/standard-business-plan-cash-flow-liveplan/ |
| B5 | Indirect Cash Flow Forecasting | https://timberry.com/indirect-cash-flow-forecasting/ |
| B6 | Projected Balance | https://timberry.com/standard-business-plan-financials-projected-balance/ |
| B7 | Business Plan Financials: Starting Costs | https://timberry.com/business-plan-financials-starting-costs/ |
| B8 | How to Forecast Sales | https://timberry.com/standard-business-plan-financials-how-to-forecast-sales/ |
| B9 | Keep the Balance Simple | https://timberry.com/standard-business-plan-financials-keep-the-balance-simple/ |

### Reviews [R]
| ID | Source | URL |
|---|---|---|
| R1 | Trustpilot | https://www.trustpilot.com/review/liveplan.com |
| R2 | CheckThat.ai aggregator (quotes Capterra, Trustpilot and Software Advice reviewers; secondary) | https://checkthat.ai/brands/liveplan/reviews |
| R3 | Xero App Store reviews | https://apps.xero.com/us/app/liveplan/reviews |
| R4 | Capterra review pages, via search-engine snippets only (direct fetch returned HTTP 403) | https://www.capterra.com/p/142049/LivePlan/reviews/?page=4 , ?page=5 , ?page=7 |

**Not reachable:** G2 (HTTP 403), Software Advice (HTTP 403), The CFO Club (HTTP 403), Indie Hackers (HTTP 403). Reddit returned no results in search.
