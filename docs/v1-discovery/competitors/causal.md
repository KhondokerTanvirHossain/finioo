# Competitor teardown: Causal (causal.app), now Lucanet xP&A

> **Researched:** 2026-10-21.
> **Method:**
> - **The live successor docs.** Lucanet's xP&A documentation (about 95 pages) is the renamed Causal manual. I pulled every page listed in Lucanet's `llms.txt`. I also read the xP&A release notes, the Lume/agent pages, and Lucanet's xP&A solution page.
> - **The old Causal site, via the Wayback Machine.** The old Causal docs (2022, 2023 and 2025 captures), the pricing pages (2022 and 2024), the template gallery (2021 and 2024), the 2021 "Startup Suite" page, the features page, and 14 Causal blog posts.
> - **Live checks.** `curl` against causal.app, docs.causal.app and the pricing, templates and formulae paths. A headless browser against two public template models on my.causal.app.
> - **Reviews.** G2 (Wayback capture of 2025-09-07), Capterra (an archived profile), Product Hunt (archived), plus search-engine summaries.
>
> **Citation style:** each claim carries a tag such as `[L13]` or `[A9]`. The tag points to the **Sources** table at the end. **L** = live page read on 2026-10-21. **A** = archived page read on 2026-10-21 via the Wayback Machine. **S** = secondary or third-party. Every source was accessed on **2026-10-21**.
>
> **Builds on:** `research/comp-startup-smb.md` §2.9, `research/comp-fpa.md` (Lucanet row), and `research/comp-ai-native.md` §C11. Those files cover the acquisition and the redirect. This file goes one level deeper, into **how Causal calculates** and **what Lucanet changed in 2025–2026**.
>
> **Could not read:**
> - **Template formulas.** The public template models on my.causal.app now need a login (see §7.3). So I could not open a template and read its formulas.
> - **Formulas shown only as screenshots.** Several Causal docs and blog formulas exist only as images. Where Lucanet's docs give the image's alt-text, I quote that. Elsewhere I mark the formula UNVERIFIED.
> - **Review sites.** G2, Capterra, TrustRadius and Software Advice returned HTTP 403 to automated fetching. G2 and Capterra are quoted from Wayback captures.
> - **Videos.** I did not transcribe YouTube or Vimeo videos.

---

## 1. In one paragraph

**Causal** was a browser-based "spreadsheet for numbers" from London. Instead of cells like `B7`, you build a business model from **named variables**, joined by **plain-English formulas** such as `Revenue = Customers * Price`. It added **categories** (later called dimensions), **time**, **scenarios**, and **ranges with Monte Carlo simulation** (`5 to 10`) [A12][A11][A8]. It sold first to founders and startup finance teams. Later it moved up to 100–500-person "Series-C-ish" companies, on annual contracts of about $18K–$36K [S1].

**What happened to it:**
- **Acquisition.** **Lucanet** (Berlin, a "CFO Solution Platform") acquired Causal on **2024-10-31**. Causal's team stayed together as Lucanet's "xP&A Centre of Excellence" [A1].
- **Rename.** In 2026 the product is sold only as **Lucanet xP&A** (Extended Planning & Analysis), inside the Lucanet platform [L5][L6].
- **The domain.** causal.app 301-redirects to Lucanet's xP&A page [L1]. The pricing, templates and formulae paths show a holding page: "Causal has joined Lucanet… Redirecting in 20… Existing Causal customer? Log in to your account" [L2].
- **The docs.** docs.causal.app has 301-redirected to support.lucanet.com since at least the Wayback capture of **2026-05-10** [L3][A48]. Lucanet's video tutorials still "show the user interface of the former product Causal", and note that "Categories in Causal" are now called "Dimensions in xP&A" [L42].
- **Positioning.** Lucanet sells xP&A as enterprise "unified financial and operational planning", with "natural language formulas" and the **Modeler Agent** (released **2026-06-30**) [L5][L45].
- **Monte Carlo is gone.** Lucanet **discontinued Monte Carlo simulations and JavaScript formulas after the end of August 2026**, as part of a new calculation engine [L45]. That was Causal's most famous feature.

**Price:**
- **Today:** none published. The xP&A page offers "Request demo", and existing Lucanet customers are told to ask their Lucanet contact for an xP&A licence [L5][L6].
- **Historically:**
  - **2022:** Free ($0, 5 models, 25 category items), Startup $250/mo (2 members), Business custom [A3].
  - **Aug 2024:** Reporting **$99/mo** (it "Doesn't support forecasting"), Modelling **$250/mo**, Growth custom. A "Startup programme" gave the Modelling plan for $99/mo for 6 months to teams under 10 people that had raised under $500k [A4].

---

## 2. The value it adds

### 2.1 The jobs it does

| Job (what the user wants) | How Causal / xP&A does it | Outcome claimed | Source |
|---|---|---|---|
| "Build a financial model without fragile cell formulas" | Named variables and readable formulas. One formula covers every month and every dimension item | "a single Causal formula can do the work of 10s, and even 100s of spreadsheet formulas"; "100x fewer formulas" | [A43-G2 vendor text][L5] |
| "Model a business with many products, regions, employees" | **Dimensions** (formerly Categories). A variable is broken down by a list. Lookups are replaced by linked dimensions | No VLOOKUPs. Add a product once and it flows everywhere | [L19][A32] |
| "See actuals and forecast in one place" | Variables link to data (Xero, QuickBooks, HRIS, Stripe, warehouses). Data overrides the formula up to the **Last actual date**; the formula takes over after it | "Put your financial reporting on autopilot" | [L25][L28][A8] |
| "Compare budget vs actuals every month" | Save a **Named Version** ("Budget 2024"). Add a table with a Versions column and "show variance" | Monthly BvA without copy-paste | [A18][L37] |
| "What-if" | **Scenarios** override some cells or variables. Everything else stays linked to the base | "Spin up new scenarios in 1 click and compare them side-by-side" | [L18][A8] |
| "How uncertain is this?" (historical) | Ranges (`1 to 5`) and distributions, run through Monte Carlo. Distribution charts. Uncertainty bands on charts | "forecasts with uncertainty bands" | [A11][A12][A36] — **discontinued after Aug 2026** [L45] |
| "Show investors and staff without sending a spreadsheet" | **Dashboards** with adjustable inputs. Share by link. Embed in Notion. Live charts in Google Slides and Slack (via the Plus extension) | "share the link… rather than a jumble of tabs" | [L34][A24][A25] |
| "Plan headcount and payroll" | Employee dimension, start/end dates, a headcount flag, salary/12, overheads %. HRIS wizard | Payroll is "by far… the biggest expense item" for startups | [A17][L17] |
| "Let department heads submit numbers safely" | **Propose changes** workflow (Data Collector → Editor approves) | Only approved values enter the model | [L36][A41] |
| "Get started from my data in minutes" | **Wizards** (P&L and Runway, Full P&L and Balance sheet, Headcount plan, Sales and Pipeline report) and, in 2026, the **Modeler Agent** | "Go from idea to working model in minutes" | [L9][L5][L10] |

### 2.2 The outcomes it markets

- **Customers named by Causal:**
  - ClassDojo (200 staff) "eliminated the need for a finance FTE".
  - Branch Insurance (420 staff) "improved their forecast accuracy by 70%".
  - Prefect (85 staff) plans "with 2x the accuracy in 1/3 the time" [A41].
- **Lucanet's claims:** "100x fewer formulas", "20+ hrs saved every month", "€50k+ reclaimed annually" [L5]. These are vendor numbers with no stated method.
- **Performance:** in an internal test, Lucanet says xP&A "supports hundreds of millions of cells", calculated on remote servers. The comparison is a 16.4M-cell Excel file that took about 25 seconds to open [L43]. The default limit is **150 million cells** per organisation [L39]. In 2025 Causal's default was 1 million [A26].

---

## 3. Why people like it, and what they complain about

### 3.1 Ratings snapshot

| Site | Rating | Count | Note | Source |
|---|---|---|---|---|
| G2 ("Causal", now listed under Lucanet AG) | **4.6 / 5** | **256 reviews**, 170 from small businesses (≤50 staff) | Wayback capture of 2025-09-07 | [A43] |
| Product Hunt | 4.7 / 5 | 6 reviews; 2022 Golden Kitty award | archived | [A45] |
| Capterra | 4.8 | 18 reviews | quoted via search summary; Capterra blocked fetching | [S2] |

### 3.2 What people like (verbatim)

- **The "Causal way" replaces cell references.** *"I really like the ability to quickly collapse up months into quarters into years without SUMIF formulas. I also like that formulas are based on names rather than cell references. It seamlessly integrates into Xero as well."* (G2) [A43]
- **Monte Carlo was a real reason to buy.** *"The first legitimate excel killer I've come across… A standout feature is the emphasis on Monte Carlo simulations, which seamlessly incorporates variables with uncertainty."* Also: *"for anybody interacting with the model, they can play with those ranges of inputs and quickly see the modification in the results."* (G2) [A43]
- **Non-finance founders could build serious models.** *"We've been able to build out some crazy in-depth financial models and forecasts, despite not having a CFO/financial specialist on the team yet."* Also: *"Everything is all connected and changes flow downstream so we can see the effects throughout the sales funnel and right through to our bottom line."* (G2) [A43]
- **Templates lowered the start-up cost.** *"Causal offers several different out-of-the-box financial models, which makes it very easy to get started. But it's still extremely flexible… many very well made videos by the founder himself."* (G2) [A43]
- **Speed against Excel.** *"I can create in hours what would have taken me days in Excel."* (Capterra, 1001–5000 staff) [A44]
- **Investors and banks.** *"I've used the software to present business cases to investors and banks with great success, and I do not loose participants in complex spreadsheets no longer."* (Capterra, 11–50 staff) [A44]
- **Actuals linked to accounting.** *"Causal has also significantly reduced the EOM reporting time and because its all connected to our books less room for data entry error."* (G2) [A43]

### 3.3 What people complain about (verbatim)

- **The learning curve.** This is the most common complaint.
  - *"There is a steep learning curve due to the product being so advanced."*
  - *"It was a little challenging getting started and learning the Causal way-- I did hire an amazing consultant."*
  - *"It is quite tech-heavy and so it takes some getting used to."* (all G2) [A43]
  - Causal's own pricing FAQ admits it takes "~30 minutes to learn [the core concepts], and a couple of hours of modelling to really understand the 'Causal way'" [A4].
- **After the acquisition.** *"Poor experience with the Causal team and application after Lucanet acquisition… Clean visual interface, yet support and feature progress have degraded since the Lucanet deal… billing continued after cancellation, and post-acquisition the company feels more rigid and transactional."* (G2) [A43]
- **Missing finance templates.** *"For a cash-focussed startup, having a pre-built template of a direct cash flow (which we managed to do manually in the end) would have been REALLY helpful."* (G2) [A43]
- **Integration gaps.**
  - *"It lacks some key integrations for SaaS, such as Recurly… you cant link the cash summary [from Xero]… expenses coming through as a positive deduction in the formula."* (G2) [A43]
  - *"Originally, The software would only use accounting on a Cash basis"* (later fixed to accrual). (Capterra) [A44]
- **Plan limits.** *"They also quoted the top tier as unlimited categories, but… it is actually limited to 3000 categories."* (G2) [A43]
- **Export and fit.**
  - *"Export functionality is a bit limited currently."*
  - *"They have a couple of use cases in mind which makes things somewhat difficult to apply to my unique case."* (Capterra) [A44]
- **Dashboards.** *"I would like… to be able to set up different dashboards for different stakeholders for one model."* (G2, later addressed by Views) [A43]

**Takeaway for Finioo:** people loved the **readable model** and the **uncertainty**. They struggled with the **abstraction**: variables, dimensions and time modifiers are a new mental model. That is the gap an AI co-pilot can close, because the AI can write the formulas while the human reads them.

---

## 4. The workflow, step by step

The flow below describes **Lucanet xP&A in 2026**. Where the old self-serve Causal differed, that is noted.

```mermaid
flowchart TD
  A[Sign-up<br/>2022-24: self-serve, 14-day trial<br/>2026: Lucanet licence + demo] --> B{Create model}
  B -->|Generate a model| C[Modeler Agent<br/>plain-language prompt → plan → Build model]
  B -->|Wizard| D[P&L and Runway / Full P&L+BS /<br/>Headcount / Sales & Pipeline<br/>connect Xero/QBO/HRIS first]
  B -->|Basic| E[Blank model]
  B -->|Template<br/>old Causal| T[Template gallery<br/>Startup Suite etc.]
  C --> F[Spreadsheet workspace<br/>Sections → Groups → Variables]
  D --> F
  E --> F
  T --> F
  F --> G[Inputs section<br/>constants, ranges, per-period values]
  G --> H[Formulas + dimensions + time modifiers<br/>one formula per variable]
  H --> I[Link variables to data<br/>data wins up to Last actual date]
  I --> J[Dashboard<br/>charts, tables, adjustable inputs]
  J --> K[Scenarios & Named Versions<br/>Budget 2026 vs Actuals]
  K --> L[Monthly loop: roll Last actual date forward<br/>→ refresh data → BvA table → comment]
  L --> M[Share: model / folder / View / link / embed<br/>roles: Editor, Data collector, Viewer]
  M --> N[Propose changes → Editor approves]
  H -. AI .-> O[Ask AI: suggest variables / Prompt AI / Vibe Mode<br/>forecast function<br/>Explain / Fix with AI]
  L -. AI .-> P[Lume Analyst Agent<br/>read-only Q&A, charts, PPT/XLSX]
```

### Step 1. Sign-up and access

- **Old Causal (2022–2024):**
  - **What the user sees:** "Try Causal for free" or "Start 14-day trial". The 2022 Free plan gave 5 models and 25 category items [A3].
  - **What happens next:** a quickstart told users to "Watch the 4-minute tutorial video", read *Creating Variables & Creating Formulas*, then *Creating Visuals*, then build. The advanced concepts (categories, time, linking models, data, views/versions/scenarios) came later [A22].
- **2026 (Lucanet xP&A):**
  - There is no self-serve sign-up. The docs say: "Do you already use the Lucanet CFO Solution Platform…? Speak to your Lucanet contact about an xP&A license", or "Request demo" [L6].
  - Existing Causal customers can still log in at my.causal.app [L2].
  - AI features only work if a **License Manager** has switched on the platform's AI features [L10][L11][L38].

### Step 2. First run: create a model

- **What the user sees:** a **Create Model** dialog with three groups [L9]:
  - **Recommended → "Generate a model"** opens the **Modeler Agent**.
  - **Basic → "New model"**: a blank model.
  - **Wizard**: "P&L and Runway", "Full P&L and balance sheet report", "Headcount plan" and "Sales and Pipeline Report". Wizards guide the setup "using your data".
- **What they type or click (Modeler Agent):**
  1. Type a prompt, such as "Create a SaaS revenue model with ARR, churn, and expansion" [L10].
  2. The agent returns a **plan card** before building anything. In Lucanet's example the plan lists:
     - **Inputs:** active customers (100), average ARPU ($50), new customer growth (5%), churn (2%), expansion (1%).
     - **Outputs:** MRR, ARR, total active customer count, average ARPU.
     - **Sections:** Inputs, Customer Metrics, Revenue Metrics, Summary [L10].
  3. The user chats to change the plan, for example "Add a salary increase % input that applies from April", then clicks **Build model** [L10].
- **What the product does:** it generates "sections, variable groups, variables, timesteps, aggregations, and formulas" in "the standard xP&A formula language". After that, "all cells are editable, all formulas are visible and modifiable" [L45][L10].
- **Documented limits** [L10]:
  - The agent **does not create dimensions**. You must create Department, Employee and similar dimensions first, and name them exactly in the prompt.
  - It **does not read or connect data sources**.
  - It **cannot edit a model after it is built**. Use "Fix with AI" or edit by hand.
- **Old Causal wizards** [A20]:
  1. "Head to the Data Wizard button… connect directly to your data (QBO/Xero for the P&L, and any of our supported HRIS's for Headcount)".
  2. Configure the P&L structure, for example one row per marketing GL code or an "Aggregated" marketing row.
  3. "Get a model + dashboard report generated for you out-of-the-box". It shows history month by month with drill-down, and "a month-by-month forecast going forward (using basic assumptions that can be adjusted)".
  - The "basic assumptions" are **not documented**.

### Step 3. Building the model

- **What the user sees:** the **Spreadsheet** workspace. Rows are **variables**, grouped into **Groups** inside **Sections**. Columns are time steps. There is a **Formula** column, plus an optional **Data** column [L22][L7][A27].
- **What they type or click:**
  - "New Variable" at the end of a section offers three choices: **Create new variable**, **Create from data**, and **Import variable** (reference a variable from another model) [L22].
  - **Pick a format:** Number, Currency, Date, Percent or Boolean.
    - Advanced formatting includes **Magnitude** units: "thousand, lakh, million, crore, billion, trillion". This is directly relevant for Bangladesh.
    - "Lower is better" shows decreases in green [L22].
  - Type the formula in the Formula column (double-click, or F2). Autocomplete inserts variable names as coloured tokens [L12][L22]:
    - **blue** = this model,
    - **green** = a linked model,
    - **purple** = a helper variable.
- **What the product does:**
  - It recalculates every cell for every month and every dimension item.
  - It shows errors on the variable, with "Explain with AI" and "Fix with AI" [L38].
  - It counts **cells** as variables × dimension items × time steps × scenarios × cohorts [L39].

### Step 4. Inputs and assumptions

- **The Inputs section is special.** Every variable in it becomes an **adjustable input at the top of the Dashboard**. Viewers can change inputs to explore, and "These changes aren't saved to your model, unless they have edit access" [L34].
- **Ways to enter an assumption:**
  - a constant: `25`;
  - per-period values (single-click a cell to create a new "period" for that time step);
  - "Split by Month/Quarter/Year" recipes [A31];
  - a range (historical): `1 to 5` [A12];
  - a dimension total "splashed" down to the items: Equal split, Pro-Rata, Repeat all leaves, or Repeat [L12].
- **Relative-time inputs.** "Mo 1, Mo 2…" inputs (for example a retention curve or seasonality) are set by ticking **Relative time** in Format [L24].

### Step 5. Outputs and reports

- **Charts and tables** [L33][L34][A8]:
  - Bar, line and combo charts, tables, a statistic tile, funnel, freeform text, a distribution chart (historically for ranges) and a waterfall (added 2025-07-25).
  - Charts can be created from the spreadsheet (right-click a variable, then "Create chart") or on the **Dashboard**.
  - A time aggregation picker rolls months up to quarters or years.
- **Exports** [L41]:
  - "Raw" values go to CSV, Excel, Google Sheets or Parquet. Raw exports can also be synced to an external system on a schedule.
  - "Formatted" values go to Excel only.
  - The "Percentile" export column is marked **Deprecated**.
- **Old Causal sharing extras:**
  - Embed a whole model or a single chart (it needs a public or private link) [A25].
  - Live charts in Google Slides, Slack and Notion via the third-party **Plus** Chrome extension. Example: "Send this MRR metric to the #gtm channel every day at 9AM" [A24].

### Step 6. Actuals and the monthly loop

- **The core rule:** "When a variable is linked to data, it will take its value from the data source if data exists, and will fall back to its formula if data does not exist" [L28]. Data "cannot be overridden" [L21].
- **Last actual date** [L25]:
  - It is set automatically the first time data is connected.
  - Charts show forecast months as dashed lines.
  - Data beyond the date is held back (a **blue dot** signals new data) until you roll forward.
- **The monthly roll-forward** [L25][A18]:
  1. Click **Last actual date** in the column header.
  2. Pick the new month.
  3. Choose which data sources to refresh, which linked models to roll, and whether to save a version (auto-named "Latest Oct '23 forecast").
- **Budget vs Actuals (BvA)** [A18][A21]:
  1. Build the budget, either "Driver-based" or "Hardcoded".
  2. Click **Versions** and save "2024 Budget".
  3. Connect actuals.
  4. Build a table and add a **Versions** column. Set Base version = budget and Additional version = **Actuals version**. Toggle "show variance" (as a % or a number).
  5. Investigate variances with **transaction drill-down** and comments.
  6. Share the dashboard.
- **Versions** are read-only snapshots. If a data source changes later, versions are **not** re-evaluated, but rolling back to one does re-evaluate it [L37].

**Integrations, then and now:**

| Type | Causal, Aug 2024 (pricing page) [A4] | Lucanet xP&A, 2026 docs [L28][L29][L30][L31][L32] |
|---|---|---|
| Accounting | QuickBooks, Xero, Puzzle ("Standard"; 1 included in every plan) | Puzzle, QuickBooks, Xero. Connected via the third-party **Merge** API; the default import is "one variable per GL Account" plus two tracking dimensions |
| ERP | NetSuite, Workday ($500/mo add-on) | **Not in the integrations table.** NetSuite is mentioned only in passing on the drill-down page |
| HRIS / payroll | HiBob, Gusto, BambooHR, "+12" | 26 systems via Merge (Altera, BambooHR, Deel, Gusto, HiBob, Humaans, Personio, Paylocity, QuickBooks Payroll, SageHR…) |
| CRM | HubSpot, Salesforce | **Salesforce only.** Default variables are Amount Closed/Created, Opportunities Closed/Created, and weighted versions; dimensions are Account, Owner, Stage… |
| Payments / billing | Stripe ($150/mo) | Stripe |
| Spreadsheets | Excel, Google Sheets, CSV (free) | Google Sheets and Excel Online (synced); Excel and CSV upload (manual). Three formats: **Table**, **Transactions**, **Time-series** |
| Warehouses / BI | BigQuery, Redshift, Snowflake, Postgres, Databricks ($250/mo) | BigQuery, Databricks, Looker, MS SQL Server, MySQL, Postgres, Redshift, Snowflake |
| Other | Email + Slack notifications; Webhook; a token-on-request REST API [A23] | Webhook; **Lucanet Consolidation & Financial Planning (CFP)** as a data source and as an export target |

- **Drill-down:** you can drill into the transactions behind any value that came from data [A27][L28].
- **Data connections are private by default.** A user must share a connection before others can use it [L28].

### Step 7. Scenarios

- **How to create one:** right-click a variable and choose "New Scenario", or open Scenarios and click **+** [L18].
- **Rules** [L18]:
  - Overriding a cell unlinks only that cell from the default scenario.
  - Overriding a whole variable unlinks the variable.
  - Everything else keeps flowing from the base.
  - Changed cells turn **pink**.
  - "Reset override" re-links a cell or variable.
- **Scope:** scenarios apply across all linked models [L18].
- **Comparison:** scenarios and versions can be compared side by side in charts and tables [L18].

### Step 8. Sharing and collaboration

- **Organisation roles** [L40]:
  - **Administrator** and **Editor** can build and share.
  - **Data collector** can comment, annotate, and *propose* value or dimension-item changes, but cannot change formulas or structure.
  - **Viewer** can see shared dashboards and build private models only.
- **Model access levels:** Full access, Can edit, **Can create change proposals**, and Can view [L35].
- **Other sharing options** [L35][L40]:
  - **Views** (saved filters) can be shared, so each department head sees only their part.
  - Linked models can be shared separately, for example a P&L without the salary model.
  - Models can be shared by public or private link.
- **Multi-player editing and audit logs** came with the "Causal 2.0" launch, along with comments that tag people on cells and **approval workflows** [A41].
- **Propose changes** (2026 docs) [L36]:
  - A Data Collector drafts proposal items and submits them.
  - An Editor approves or rejects, then **applies** the approved items.
  - Proposals are tracked in a **Proposals** workspace.

### Step 9. AI features

| AI feature | When | What it does | Source |
|---|---|---|---|
| **Ask AI → Suggest variables** | Causal docs (2025), xP&A release 2025-05-28 | "Up to 5 suggestions for names and formulas completely on its own, including adding new hardcoded assumptions." Accept or reject individually or in bulk. Suggestions are based on "names of the variables and… the formulas you are already using" | [A16][L11][L45] |
| **Prompt AI** | xP&A 2025-07-25 | Type a request ("help me set up X"). AI proposes the variables typically used, into the Inputs section | [L11][L45] |
| **Vibe Mode** | 2025 | A model setting. Each time you add a variable, AI auto-suggests the next ones | [A16][L11] |
| **`forecast()` formula function** | xP&A 2025-05-28 | `forecast(timestep, past_values, growth_rate)` "Forecasts your future inputs based on historical data using AI". Recommends at least 13 data points. **The algorithm is not documented** | [L13][L45] |
| **Explain with AI / Fix with AI** | 2026-01-30 / 2026-04-09 | Explains an error (summary, why, impact, common fixes). Proposes a corrected formula, shown as original vs proposed value, with Accept or Dismiss. "It cannot verify whether the formula reflects your intended calculation" | [L38][L45] |
| **Modeler Agent** | 2026-06-30 | Plain-language prompt → reviewable plan → built model in native formulas (see Step 2) | [L10][L45] |
| **Lume + Analyst Agent** | 2026 | A chat layer across Lucanet. The Analyst Agent answers questions on xP&A and consolidation data, makes charts, PowerPoint and Excel files. It **"only reads your data; it never writes back"**. It rebuilds its data model daily (up to 15 minutes) | [L46][L47][L48] |
| **MCP / public API** | — | Lucanet's xP&A docs and `llms.txt` contain **no mention of MCP** (a grep found 0 hits). Old Causal had a token-on-request REST API: clone a model, POST `delta` values (including ranges such as `"2 to 4"`), and GET `/eval`, which returned per-cell distributions. It is unclear whether that API survives in xP&A (UNVERIFIED) | [L6][A23] |

---

## 5. The concepts and data model

These are the names the product itself uses. Old Causal names are in brackets.

| Concept | Definition (product's words) | Notes for Finioo | Source |
|---|---|---|---|
| **Organisation** | Holds users, teams, data connections and a cell budget | Cell limit: 150M (xP&A) vs 1M default (Causal 2025) | [L39][A26] |
| **Folder** | Groups models. Can be shared | — | [L7] |
| **Model** | "Think of it like a structured spreadsheet where you can input data, build formulas, and run calculations." "Similar to a tab in a spreadsheet." The base model = the **default scenario** | One model per area (P&L, Headcount, Revenue), linked together | [L7][L9] |
| **Linked models** | Smaller models that reference each other's variables (green tokens). Scenarios apply across them | Lets you keep salaries private while sharing the P&L | [L22][L35] |
| **Section** | A block of variables, e.g. **Inputs**, Customer Metrics. The Inputs section drives the dashboard controls | A UI concept that is also an API concept | [L34][L10] |
| **Group** | A set of variables inside a section. Can be nested | — | [L22] |
| **Variable** | "The building blocks of your models." One row, or a top row plus one row per dimension item. Has a **format** (Number, Currency, Date, Percent, Boolean), a **formula**, optional **data links**, and three **aggregation** settings | The unit an LLM should read and write | [L7][L22][L23] |
| **Period** (of a variable) | A span of time steps with its own formula or value. "By default, every variable has one single period" | How you say "price is 10 until March, then 12" | [A31] |
| **Dimension** (Category) | "Basically a list" (SKU, Employee, Department, Country). Variables are broken down by it. Supports hierarchies (levels), **types**, **linked dimensions** (Employee → Team) and **locked items** | Replaces copy-pasted rows and VLOOKUP | [L19][A32][L13] |
| **Dimension item** | One member of the list. Can carry metadata columns (start date, salary, title) | The Employee "table" in the bottom panel works like a mini database | [A17][L21] |
| **Override** | A dimension row or cell whose formula differs from the top-row formula. Has a "Reset override" button | Explicit exceptions; data can never be overridden | [L21] |
| **Time settings** | Start and end, granularity (daily, weekly, monthly, quarterly, yearly; "Monthly… is almost always what you want"), fiscal year | Time steps are indexed from 0 | [A28][L13] |
| **Last actual date** | A model-level cut-off between actuals and forecast | Drives styling, data import and `lastActualDate` | [L25] |
| **Cohort** | A built-in dimension "that reflects the time period of the model" (one item per month) | Enables `t - cohort` formulas | [L17][L15] |
| **Data source / data item** | A connection (Xero, HRIS, Sheet…) and its line items (a GL account, an employee field…). Has a data aggregation (Sum, Average, Median, Initial, Final, Count) | "Create model" from a data source generates the skeleton in one click | [L28][A27] |
| **Scenario** | "A live variant of your model in which some variables (or cells of a variable) have different values or formulas." The structure does not change | Discrete what-ifs | [L18] |
| **Version** | An automatic snapshot or a **Named Version**. Read-only. Used for BvA and rollback. The **Actuals version** contains months up to the Last actual date | — | [L37][L25] |
| **View** | "Saved filters on your model, to show only specific variables, dimension items, scenarios, time periods, and charts". Can be shared | Per-stakeholder dashboards | [L7][L35] |
| **Dashboard** | "The visual layer": inputs at the top, charts below, an optional read-only spreadsheet | The investor-facing artefact | [L7][L34] |
| **Proposal / proposal item** | A suggested cell or dimension change awaiting Editor approval | Human-in-the-loop write path | [L36] |
| **Helper variables** | `t`/`timestep`/`date`, `month`, `quarter`, `year`, `fiscalmonth`, `fiscalyear`, `daysinmonth`, `numtimesteps`, `today`, `lastActualDate`, `cohort`, `blank` | Purple tokens | [L15] |

**What Causal does *not* have as first-class objects:** there are no "Revenue stream", "Employee", "Loan" or "Asset" components with built-in maths, unlike Brixx or LivePlan. Everything is a variable plus a formula. The finance structure (P&L, balance sheet, cash flow) exists only as **template conventions** and the docs' "common formulas" [L17]. That makes Causal maximally flexible, but each user, or now the Modeler Agent, has to rebuild standard accounting logic.

---

## 6. Formulas and calculation logic

### 6.1 The formula language: syntax

| Element | Syntax and behaviour | Source |
|---|---|---|
| Operators | `+ - * / ^ > < =`; not-equal is `<>` or `!=`; `%` is modulo | [L12][L13] |
| Variable reference | Type the name; autocomplete makes a token. A name can contain spaces ("Annual Salary") | [L12] |
| Comments | `// text` to the end of the line | [L12] |
| If | `if condition then X else Y`. **"Every if statement must have an else"**. `and`/`or`; nested `else if`; lists with `in [11, 12, 1, 2]` and `not in [...]`; dimension items in conditions (`if Department = Sales then 10% else 5%`) | [L16][L21] |
| Percent literals | `50%` = 0.5 | [L22] |
| Dates | `date(2021,12,24)` returns the **time-step index** (11 in a monthly model starting Jan 2021); `date(yyyy,mm)` also works | [L13][L22] |
| Blanks | "Blank values are treated like 0s in most formulas (blank + 7 = 7), *except* in… avg, min/max/median, count etc where blanks will be excluded (avg(5,10,blank) = 7.5)". The `blank` helper tests for emptiness | [L12][A30] |
| Errors | `error()` asserts an invalid state; `if_error(Y/X, Z)` guards divide-by-zero | [L13] |
| Ranges (historical) | `1 to 5` = "range from 1 to 5 (technical detail: symmetric triangle distribution)"; `(0 to 1) * MyVariable`; `sample(3, 5)` = discrete | [A12][L12] |

### 6.2 Time: modifiers and helpers

By default, a reference to **another** variable returns its *current* value. A reference to the variable **itself** returns its *previous* value. This is what makes running balances one-liners [L14][A29].

| Modifier | Meaning | Example | Source |
|---|---|---|---|
| `[this]` / current | Value at the same time step | `Headcount (current)` | [L14] |
| `[previous]` | Value at t−1 | In June, `Customers[previous]` = May | [L14] |
| `t-k`, `t+k` | Look back or forward k steps. Outside the model range → the empty value (0 or none) | `t-12`, `t+3` | [L14] |
| `final` | Value at the last time step. Auto-updates if the model is extended | — | [L14] |
| Absolute | A fixed step, `0` = first step, or `date(YYYY,MM)` | — | [L14] |
| Spans | `a:b`. **"Spans always need to be aggregated"** (sum, avg…) | `sum(Products sold[0:5])`; rolling `avg(X[t-3:t-1])` | [L14] |
| `[all]` | All time steps (returns the sum when displayed; used as an array in functions) | `finance.irr(Cash Flows[all])` | [L14][L13] |
| Picker presets | this month, previous month, 1 year ago, last 3/12 months, calendar ytd, last 3 months of actuals, cumulative, all months | — | [L14 alt-text] |

Helper variables [L15]:
- `timestep` (= `t` = `date`) is the current index.
- `month` is 1–12 and `quarter` is 1–4.
- `year`, `fiscalmonth`, `fiscalyear`.
- `daysinmonth`.
- `numtimesteps`, used as in "X / numtimesteps" to spread a total evenly.
- `today` is the index of today.
- `lastActualDate` "returns none" unless the setting is on.

**Rolling granularities** [L26]:
- Weeks roll into the month of the week's **start date**.
- Days roll into weeks counted from the model start.
- Going down a level is "done by division": an annual 120 becomes a monthly 120/12 = 10.
- Custom 4-4-5 calendars need support to enable them.

### 6.3 Aggregation (how a variable rolls up)

Each variable has three independent aggregation settings [L23][L20]:

| Aggregation | Default | Options | Typical use |
|---|---|---|---|
| **Dimension** (across items) | Sum | Average, Median, Min, Max, **Formula**, No Aggregation | % inputs → Average; ratios → **Formula** |
| **Time** (months → quarters and years; finer → coarser models) | Sum | Average, Min/Max, Final/Initial, Formula | Balance-sheet items such as Cash → **Final** |
| **Data** (transactions → a time step) | Sum | Average, Median, Initial, Final, Count | Cumulative data → Final; averages via Count |

**"Formula" aggregation**, the product's own worked example [L20]:
- Profit Centre A: sales 100K, costs 90K, so GM = 10%.
- Profit Centre B: sales 1M, costs 500K, so GM = 50%.
- **Sum** shows 60% (wrong).
- **Average** shows 30% (wrong).
- **Formula** recomputes `(ΣSales − ΣCosts) / ΣSales` = (1.1M − 0.59M) / 1.1M = **46.4%**.

This matters for any ratio (margin, churn %, ARPU, occupancy %).

**Median across several dimensions** is computed over the lowest-level cells [L20].

**Averaging several data items:** create Total (Sum), Count (Count), then `Average = Total / Count` [A27].

### 6.4 Dimensions inside formulas

- **One formula for all items.** A formula on the top row "will be automatically applied in the same way across all dimension items". Example: `Salaries = Headcount this month * Annual Salary / 12`, evaluated per employee [L21].
- **Implicit lookups.** `Taxes = Price by Product * Tax percentage by Product Group`. Price is by Product, tax % is by Product Group, and xP&A matches them through the Product → Product Group link "without any manual lookups" [L19].
- **Dimension modifiers** on a reference [L14]:
  - **Group by** a linked dimension (Salaries by Employee → by Team).
  - **Filter** to item(s) (only Engineering).
  - **Aggregate** away a dimension (sum across it) or keep **All**.
- **Splashing** (top-down entry) distributes a total to the items [L12]:
  - **Equal split** gives each item an equal share, level by level.
  - **Pro-Rata** distributes in proportion to the items' current values.
  - **Repeat all leaves** (the default) puts the same number on each leaf.
  - **Repeat** puts the number on level 1 and splits it evenly below.

### 6.5 Built-in functions

**Math** [L13][A9]:
- `abs`, `avg` (also avgif), `first_nonzero_value`, `log`, `log10`, `exp`, `sqrt`.
- `max`, `min`, `mod` / `%`, `reverse`.
- `round`, `rounddown`, `roundup` (each with optional decimal places).
- `signchange(Var[all])`: "Timestep on which the first sign change occurs". Useful for "month we turn profitable".
- `spread(x, y)`, `sum` (also sumif and countif), `sumproduct`.
- Older docs also listed `is_empty` [A10].

**Time** [L13]: `date`, `month_from_date`, `year_from_date`.

**Financial** (Excel-like) [L13]:

| Function | Form |
|---|---|
| Loan payment | `pmt(rate, nper, pv, [fv], [type])`; `finance.PMT(fractional rate, number of payments, principal)` |
| Interest part of a payment | `ipmt(rate, per, nper, pv, [fv], [type])` |
| Principal part of a payment | `ppmt(rate, per, nper, pv, [fv], [type])` |
| Cumulative interest | `cumipmt(rate, periods, value, start, end, type)` |
| Amortisation | `finance.AM(principal, rate, period, yearOrMonth, payAtBeginning)` |
| Present / future value | `pv`, `fv`, `finance.PV`, `finance.FV`, `pvif(rate,nper)`, `fvifa(rate,nper)` |
| Rate of an annuity | `rate(nper, pmt, pv, [fv], [type], [guess])` |
| NPV | `finance.NPV(rate, initial investment, cash flows[all])`. Note: **the rate is in percent**, so `finance.npv(10, -500, 200, 300, 200)` means 10% |
| IRR / XIRR | `finance.IRR(Cashflows[all], [guess])`; `finance.xirr(values, timesteps, steps_per_year)`, e.g. `finance.xirr([-10,11],[0,12],12) = 10%` |
| Others | `finance.CAGR(begin, end, periods)`, `finance.CI` (compound interest), `finance.IAR` (inflation-adjusted return), `finance.LR` (leverage ratio), `finance.PI` (profitability index), `finance.R72` (rule of 72), `finance.ROI(Cashflows[all])`, `finance.WACC(E, D, cost of equity, cost of debt, tax rate)` |
| Removed | `finance.DF(rate, n)[index]` (discount factor) was in the 2022 docs; it is absent from 2025/2026 [A10][L13] |

**Statistical** [L13]: `stdev`, `variance`.

**Probability** (Causal docs 2022–2025; **absent from Lucanet 2026**) [A10][A9]:
- `beta`, `binomial`, `cauchy`, `chisq`, `exponential`, `gamma`, `invgamma`, `pareto`, `poisson`, `uniform`.
- `lognormal(μ, σ²)` and `lognormal_from_interval(from, to, confidence_percent)`.
- `normal(mean, variance)` and `normal_from_interval(from, to, confidence_percent)`.
- `triangle(from, to, confidence_percent)`.

**Other** [L13]:
- `flat_cohort_forecast(oldCohorts[all], newCohorts[all], retentionRates[all], lastDataDate, t, [additionalChurn])`. It "Forecasts cohort data without the cohort dimension". **The internal maths is not documented.**
- `forecast(...)`: AI, see §4 Step 9.
- `is_data(X)` returns 1 if the value came from data.
- `is_locked(item)`.
- `last_data_timestep(Var[all])`.
- `sample(...)`.
- **Ramps**, written out in §6.6.

### 6.6 Selected functions written out

**`spread(x[0:t], y[0:t])`.** This is "similar in functionality to sumproduct in Excel, but more intuitive" [L13].

Lucanet's example: new customers pay a $100 sign-up fee in month 1, then $10/month. With `x = New customers` and `y = Payments` (100, 10, 10, …), the spread row starts at 10,000 in Oct '21 [L13 alt-text]. Read mathematically (my reading, consistent with the example), it is a **convolution**:

```
spread(x, y)[t] = Σ_{k=0..t} x[k] · y[t − k]
```

This is exactly the maths for revenue by cohort with a pricing schedule, deferred billing, or a payment plan.

**Ramps** (go-live curves for new products, new hospital wards, new sales reps) [L13]:
- `ramp(timestep, start, end, from, to)` is linear.
- `quadratic_ramp(timestep, start, end, [startValue], [endValue])`.
- `logistic_ramp(timestep, start, end, steepness, from, to)` is an S-curve. Example: `logistic_ramp(timestep, date(2022,1), date(2022,10), 1.8, 100, 200)`.
- `gaussian_ramp(timestep, centre, width, height)` is a bell curve. Example: `gaussian_ramp(timestep, date(2022,10), 2, 100)`.
- `ramp_normalized(timestep, start, end)` is "A ramp with the cumulative sum of 1. Useful for distributing a fixed value over a time period."
- The exact curve equations (for example the logistic formula and what "1.8" means) are **not documented**.

### 6.7 Uncertainty and Monte Carlo (historical, discontinued after August 2026)

- **The method** [A11]: "When variables are in the format of a range (e.g. 0 to 100, uniform(0,100)), a Monte Carlo simulation is run… Monte Carlo will randomly pick a value from the distribution and compute the whole model as if it were that random constant value. This process is repeated multiple times to generate distributions for the output variables."
- **Shapes** [A11][A12]:
  - `# to #` is a **symmetric triangle** distribution: "the center value is the most likely value, while the edges of the range are the least likely".
  - `uniform(from,to)`, `poisson(λ)`, and the other probability functions above.
- **Sampling noise is visible.** The docs' example: range 0 to 100, theoretical average 50, "Experimental average 50.3", "output range: 0.7 to 98.3" [A11]. The number of iterations was not documented. A third-party benchmark claims "1K iter" (UNVERIFIED) [S3].
- **Display.** Outputs show a mean plus an **uncertainty interval**. There is a model setting "Default Uncertainty Interval" [L49], and a "Distribution" chart type [L33]. The default percentile band is **not documented** (UNVERIFIED).
- **Product rationale** [A36], from the blog "Forecasting with uncertainty":
  - Average inputs do not give average outputs.
  - Stacking every worst case is far too pessimistic. In the blog's example, ten departments each budget $800k–$1M at 90% confidence. Budgeting $10M gives ">99.9%" confidence, while "$9.2M" already gives 90%.
- **Simulation-based LTV** [A35]. The product argued LTV should be **simulated** when churn depends on customer age (e.g. 5% in months 1–3, 2% in months 4–12). Simulate thousands of customers, each surviving month m with probability `1 − churn[m]` and earning `revenue − cost` per month, then average the distribution.
- **Status:** "JavaScript formulas and Monte Carlo simulations will no longer be supported after the end of August 2026" (release note dated **2026-07-17**) [L45]. The 2026 function list has no distribution functions [L13], although the formula page still mentions `sample(3, 5)` and "ranges" [L12].

### 6.8 Revenue, SaaS metrics and churn

Causal's own "SaaS metrics" doc (2023) and the identical 2026 Lucanet page are the only places where the product **documents** metric formulas [A13][L17]. Where Lucanet supplies screenshot alt-text, I quote the formula.

| Metric | The product's own definition | Formula as written | Source |
|---|---|---|---|
| **CAC** (lag-aware) | "Calculated using direct Marketing Spend and Sales/Marketing Staff Costs in the appropriate period." Example: $1m spend in Jan, 2 months in the funnel, 4 new customers in Mar → CAC(Mar) = $1m/4 = $250k, **not** $2m/4 | `CAC = S&M payroll[t − Time in funnel] / New Customers[t]`. The alt-text reads `'Sales and marketing payroll' (t - 'Time in funnel') / 'Time in funnel'`, which looks like an alt-text error; the prose says divide by New Customers | [L17][A13] |
| **CAC** (sales-cycle variant, blog) | "CAC would be the Marketing expense from 3 months prior and the average of the Sales expense over the last 3 months" (marketing funnel 1 month, sales funnel 3 months) | `CAC_total[t] = Marketing[t − (sales cycle)] + avg(Sales[t−2 : t])` | [A34] |
| **CAC payback** | "ARPU… multiplying this by your Gross Profit Margin… Taking CAC and dividing by this Contribution" | `Payback (periods) = CAC / (ARPU × Gross margin %)` | [L17] |
| **ACV / CAC** | "Annual Contract Value in the period and divide by CAC" | `ACV / CAC` | [L17] |
| **Magic Number** | "Net New ARR or New ARR + Expansion ARR − Churned ARR and dividing it by CAC". Bands: <0.5 bad; 0.5–0.75 norm; >0.75 invest | `(New ARR + Expansion ARR − Churned ARR) / CAC` (note: divides by CAC, not prior-quarter S&M) | [L17] |
| **LTV** | "(Average Order Size in the Period × Average # of Orders in the Period × Contract Length) / Churn Rate" | as quoted | [L17] |
| **LTV** (blog, "typical") | The formula is shown as an image only. The blog then argues it is wrong when churn varies with customer age and recommends simulation | UNVERIFIED (image) | [A35] |
| **LTV : CAC** | "dividing LTV by CAC… 3:1 is considered an ideal ratio" | `LTV / CAC` | [A42] |
| **Burn Multiple** | "−Net Operating Cashflow divided by Net New ARR". Bands: <1x Amazing, 1–1.5x Great, 1.5–2x Good, 2–3x Suspect, >3x Bad | `−Net operating cash flow / (New ARR + Expansion ARR − Churned ARR)` | [L17] |
| **Net Revenue Retention** | "(Beginning ARR − Churned ARR + Expansion ARR) / Beginning ARR". ≥100% solid, >110% exceptional. (Contraction is not mentioned) | as quoted | [L17] |
| **Customer retention** | "(Total Customers at End of Period − New Customers in Period) / Customers at the Beginning of Period" | as quoted | [L17] |
| **Logo churn** | "customers lost in a given period / total customers at the beginning of that period" | as quoted | [A39][A42] |
| **Revenue churn** | "ARR dollars lost associated with churned customers in a given period / ARR at the beginning of that period" | as quoted | [A39] |
| **Non-renewal rate** | "customers lost in a given period / customers who were up for renewal during that period". Warns that "net churn" is misleading | as quoted | [A39] |
| **ARPU** | "total revenue divided by the number of users for a given period" | `Revenue / Users` | [A42] |
| **Gross profit / net profit / margin** | "Gross Profit (Total Revenue − Total Cost of Goods), Net Profit (Gross Profit − Operating Expenses)… Profit Margin (Net Profit / Total Revenue)" | as quoted | [A38] |

**Revenue drivers seen in Causal material:**

- **Compound growth** (hiring-plan blog) [A33]. "We're multiplying Current Revenue by Revenue Growth once for each month into the future", with Revenue Growth as a range. The formula image is missing. The implied form is `Revenue[t] = Current Revenue × (1 + g)^timeStep` (UNVERIFIED exact form).
- **Sales-capacity-driven SaaS** (hiring-plan template, verbatim assumptions) [A33]:
  - "You start with 20 customers, generating $2k worth of MRR."
  - "1 salesperson initially, and hire an additional salesperson every 2 months."
  - "Each salesperson has a target of bringing in 2 new customers per month."
  - "2% of your customers churn each month (which equates to a 78% annual retention rate)."
  - Note that 0.98¹² = 0.785.
  - The template derives support headcount ("max of 16 different customers" per support person), engineers ("1 engineer for every $25k of MRR") and PMs ("engineer/product manager ratio of 4").
- **Operator SaaS model** (Alex Oppenheimer's "Operating SaaS Model", a Causal template) [A37]. Inputs as defined by the author:
  - "Customer Churn % — monthly logo churn".
  - "Average Upsell % — monthly average upsell/upgrade as a % of beginning MRR".
  - "Average Downsell % — … contraction as a % of beginning MRR".
  - "Average New MRR Growth — increase in the size of an average new customer".
  - CAC built with the sales-cycle attribution described above.
  - The MRR roll-forward these definitions imply is `MRR[t] = MRR[t−1] × (1 − churn% + upsell% − downsell%) + New customers[t] × Avg new-customer MRR[t]`. This is my derivation; the template's actual formula is UNVERIFIED.
- **Modeler Agent's SaaS plan** (2026) [L10]:
  - Inputs: active customers, ARPU, new-customer growth %, churn %, expansion %.
  - Outputs: MRR, ARR, active customers, ARPU.
  - The generated formulas are not shown. The likely form is `Customers[t] = Customers[t−1] × (1 + growth − churn)`, `MRR = Customers × ARPU × (1 + expansion)^t`, `ARR = 12 × MRR` (UNVERIFIED).
- **Cohorts** [L17]:
  - `New Activated Users = New signups by Cohort[cohort] × Activation by Cohort[t − cohort]`.
  - "cohort is 0 for Jan '22, 1 for Feb '22… t is 2 and cohort is 1. t-cohort will return 1, so the 2nd month activation rate (25%) is applied."
  - Cohort data can be imported in **time-series** format (Variable | Cohort | dates…) or **transactions** format (Date | … | Cohort).
- **Seasonality** [L17]:
  - **(a) % of annual total.** `Annual Target × %Seasonality[month − 1]`. The −1 aligns the 1–12 month index with the 0-based time step, for a model that starts in January ("if the model was to start in February, −2 should be applied").
  - **(b) Variance to average.** Normal months = 100%, peaks 120%, troughs 90%, multiplied onto a baseline.
- **Historical-average forecast** [L15 alt-text]: `avg(New Users[lastActualDate − 2 : lastActualDate])`.
- **Actual vs forecast switch** [L15 alt-text]: `Churn % = if date > lastActualDate then Churn forecast input % else Churn / Beginning users`.

### 6.9 Headcount and payroll

All of these come from the product's "Common Formulas: Headcount" doc. The 2026 Lucanet version gives each screenshot's formula as alt-text [L17][A14]:

| Item | Formula (product's wording) |
|---|---|
| **Active headcount** (per employee, a 0/1 flag) | `if date >= Start Date and (date <= End Date or End Date = none) then 1 else 0`. End Date must have "Empty Value… None". "The Total of all Employees will reflect Total Headcount" |
| **Headcount by department** | `Headcount (current)` grouped by Department (via the Employee → Department link) |
| **New hire flag** | `if date = Start Date then 1 else 0`. "useful for things like New Hire Capex (e.g. Laptops)" |
| **Monthly salary** | `Headcount this month * Annual Salary / 12` (per Employee) [L21] |
| **Bonus** | `if month = 1 and Start Date < date − 6 then Adjusted Annual Salary (current) * Bonus Target % * Headcount (current) else 0`. Paid in January, only to staff with at least 6 months' tenure |
| **Benefits (flat per head)** | `Benefits per Employee $ * Headcount (current)` |
| **Payroll processing fee (% of pay)** | `(Salaries and Wages (current) + Bonus (current)) * Payroll Processing Fee %` |
| **Country-specific employer cost** | `if Geography = 'US' then Salary (current) * SS % else Headcount (current) * Flat fee` |
| **Overheads (simple template)** | A single "Taxes and overheads" % that "represents all the non-salary costs of employing someone… If you're not sure, then 25% is a reasonable estimate" [A17] |
| **Advanced template** | Adds "annual salary increases and bonuses, as well as breaking out different payroll overheads separately (taxes, benefits, payroll processing fees)" [A17] |
| **FTE** | HiBob provides "FTE (timeseries)", the FTE % per employee per month (2026-08-24) [L44]. How FTE multiplies into salary is not documented |

**The planned-hires workflow** [A17]:
1. Add rows to the Employee dimension, leaving End date blank.
2. Assign each new Title to a Department.
3. When the person actually joins, delete the planned row; the HRIS row replaces it.

**Not documented:** pay raises by date (only "Add a salary increase % input that applies from April" appears, as a prompt example [L10]), commission plans, and accrual vs cash timing of bonuses.

### 6.10 Expenses

- **Per head:** `rate × Headcount`. **% of a base:** `% × base` [L17].
- **Vendor Template:** "track costs, subscription start/end dates and allocations to each department" [A5]. Its formulas are not published.
- **OpEx grouping advice:** group 50–100 GL accounts into "10–15 digestible rows" [A38].
- **Not documented:** inflation indexing and step-fixed costs. Both can be built with `if` and ramps.

### 6.11 Balance sheet, cash flow, runway

From the product's "Balance Sheet and Cashflow" common formulas, with alt-text [L17]:

| Item | Formula |
|---|---|
| **Current Year Earnings** | `if month = 1 then Net Income else Current Year Earnings (previous) + Net Income` |
| **Retained Earnings** | `if month = 1 then Retained Earnings (previous) + Current Year Earnings (previous) else Retained Earnings (previous)` |
| **Balance check** | `Total Assets (current) − Total Liabilities (current) − Total Equity (current)` (should be 0) |
| **Indirect cash-flow sign rule** | "For Assets, cash change is asset item\|previous − asset item\|current. For Liability and Equity… (current − previous)" |
| **Ending cash** | `Ending Cash Balance (previous) + sum(Cashflow from Operations, Cashflow from Investing, Cashflow from Financing)` |
| **Change in working capital** | `(Total Current Assets (previous) + Total Current Liabilities (current)) − (Total Current Assets (current) + Total Current Liabilities (previous))` |

**Runway:**
- The startup-model guide defines it only as "Runway (how many months until you run out of cash)" [A38].
- The "Forecasting with uncertainty" example uses `months = cash / monthly expenses` ($40,000 / $2,500 = 16), then shows why that is too crude under uncertainty [A36].
- **"Default alive"** = "current growth rate implies they will reach profitability before using up their runway" [A40].
- `signchange(Net Income[all])` can find the break-even month [L13].
- **The P&L + Cash Runway template's actual runway formula is not documented** (the template is login-gated) [L4].

**Not documented anywhere:** depreciation schedules (no SLN/DB function exists [L13]), corporate tax and tax-loss carry-forward, VAT, accounts receivable and payable from days (DSO/DPO), and deferred revenue.

### 6.12 Loans, investment, valuation, cap table

- **Loans.** Use `pmt` / `ipmt` / `ppmt` / `cumipmt` / `finance.AM` [L13]. The **Loan Repayments Template** splits payments into interest and principal [A5]. Its formulas are not published.
- **Investment maths.** `finance.NPV`, `finance.IRR`, `finance.xirr`, `finance.WACC` [L13].
- **Cap table and SAFEs.** No built-in maths. There are only templates:
  - "**Convertible notes model**: Investor's ownership after conversion and expected IRR after an exit event".
  - "**Employee Cash Compensation Calculator**: the value of their compensation package under different exit scenarios".
  - "**VC model**" templates [A5].
  - Their formulas are not published.

### 6.13 Currency and consolidation

- **Rates.** Without Lucanet Consolidation (CFP), xP&A uses "**Auto rates**… live rates from the external provider **Open Exchange Rates**". With CFP, it uses CFP rates, and since 2026-09-30 it can use different rate sets before and after the Last actual date (actual vs plan rates) [L27][L44].
- **Settings levels:** rates are set at organisation level, and can be overridden at model, variable or dimension level [L27].
- **Consolidation recipe** (Causal) [A19]:
  - One data connection per entity, billed individually.
  - An **Entity** dimension.
  - Line-item variables mapped to GL accounts per entity.
  - Inter-company items are either excluded (no entity breakdown), or offset with an "Inter-company Consolidation" item, so that "Causal's automatic 'sum' aggregation should now result in a consolidated value of" zero.

### 6.14 Goal seek

A beta in 2023 [A15]:
- Right-click a variable, set "a sensible range for the input variable/s", then target a value or a max/min.
- **Limits:** the result is shown in a pop-up for you to hardcode yourself. It works on constants only, so time series need one period at a time. The input must be in the Inputs section.
- **2026 status:** not in the Lucanet docs (UNVERIFIED whether it survives).

### 6.15 What is not documented (the gaps)

1. How the **templates** (SaaS, P&L + Runway, Headcount, 3-statement) compute MRR, churn, CAC, LTV, payroll and cash. The public template models need a login as of 2026-10-21 [L4].
2. How many **Monte Carlo** iterations were run, the default percentile band, and whether samples were independent per month or per run. Partly hinted: "different Monthly Expenses in each month" [A36].
3. The algorithm behind the **`forecast()`** AI function [L13].
4. How **`flat_cohort_forecast`** works internally [L13].
5. **Depreciation**, **tax**, **working-capital days**, **deferred revenue**, **SAFE/cap table** maths: none are documented as built-ins.
6. Any **healthcare** driver logic (see §7.4).

---

## 7. Templates and industries

### 7.1 What the template library contained (Aug 2024 gallery) [A5]

| Category | Templates (product's own one-line description) |
|---|---|
| **Startup** | **Headcount + Hiring Plan (simple)**: "Headcount model aimed at early stage companies up to 50 people". **B2B SaaS Revenue**: "Forecast your inbound and outbound leads to determine revenue, and understand what kind of sales funnel you need". Founder Break-Even Calculator. Loan Repayments Template. Employee Cash Compensation Calculator. Startup recurring liquidity calculator. Convertible notes model. Vendor Template. Growing an engineering team |
| **Finance** | **Profit & Loss + Cash Runway**: "Gain a clear picture of your revenue, expenses and runway". **Integrated 3 statement model**: "Build consolidated financial statements quickly. Connect your data, change your assumptions and forecast away". **Three Statement Template (Presentation Only)**. **Detailed Headcount Model**: "breakdown of your headcount and payroll costs by Department… plan your future hires". **Driver-based headcount**: "builds off the Detailed Headcount Template to add driver based hiring". **Marketing-driven SaaS Revenue**: "multiple products… revenue growth is driven by marketing spend". **Sales-driven SaaS Revenue**: "Understand sales rep productivity". **Cohort analysis** (simple and advanced). **Multi-Entity and Currency Consolidation**. Tesla 3-statement model. Currency Hedging |
| **Financial services** | VC model (seed fund focused), VC Model (simple) |
| **Marketing** | Google Ads Forecaster, Paid search forecaster |
| **Personal finance** | Buy vs Rent (US/UK), Student loan (UK), FAANG compensation, Join a startup or Google?, ETH mining, VTI Hedging |

**Earlier (May 2021) library** [A6]:
- It featured community templates: "**SaaS Financial Model** by Taylor Davidson", "**SaaS model (advanced)**" and "**E-commerce financial model**" (both also by Taylor Davidson), "**Startup Runway Calculator**: Find out when your company will run out of money", plus "Indie.vc model" and "POKT economic model (crypto)".
- It also had a "**Healthcare insurance model** by Flow: Choosing a healthcare provider". That is a *personal* insurance-choice calculator, not a provider business model.

**"The Causal Startup Suite":**
- **2021 version:** **Startup Runway Calculator**, **KPI Tracker + Notion template**, **Employee Compensation Calculator** and **Sales/Marketing Funnel** [A7].
- **2023 docs version:** **B2B SaaS Revenue Model**, **Headcount + Hiring Plan**, **Profit & Loss + Cash Runway** and **Employee Compensation Calculator**. Each docs page was just "Click here to view the model template" plus a video walkthrough [A49].

### 7.2 What replaced templates in 2026

- **Wizards:** P&L and Runway, Full P&L and balance sheet report, Headcount plan, and Sales and Pipeline Report [L9].
- **Accounting connection choices:** when you connect Xero or QuickBooks you choose "xP&A's **P&L and Runway report**", "**Full P&L and balance sheet report**", or "Advanced" (manual) [L29].
- **The Modeler Agent:** example shortcuts include "Create a SaaS Revenue model with ARR, churn, and expansion" and a personnel-expense prompt [L10].
- **The template gallery link:** the 2026 Lucanet docs still point readers to "more fulsome templates… https://www.causal.app/templates", which is now a redirect holding page [L17][L2].

### 7.3 How the named templates calculate MRR, churn, CAC, LTV, payroll and cash

**Honest answer:** the templates' formulas cannot be read today.
- Every template card linked to a public model at `my.causal.app/models/<id>`, for example B2B SaaS Revenue = 92219, P&L + Cash Runway = 89799, Integrated 3-statement = 135609, Headcount (simple) = 89789 [A5].
- On 2026-10-21 these returned "Model may not exist or you may need to log in to access it" [L4].
- The Wayback Machine has no usable captures of the template detail pages (`/casual-templates/<slug>` captures are empty Webflow shells) [A5].

What the product *did* document about the same calculations is the closest evidence:

| Item | Best evidence of how Causal computes it | Confidence |
|---|---|---|
| **MRR** | Sales-capacity template: customers = previous + reps × 2 new − 2% churn; MRR per customer as an input [A33]. Operator SaaS model: MRR roll-forward with churn, upsell and downsell % of beginning MRR, plus new-customer MRR [A37]. Modeler Agent: customers × ARPU, ARR = 12 × MRR [L10] | Medium: inputs documented, formulas inferred |
| **Churn** | Monthly logo churn % applied to the previous month's customers (2%/month = 78%/yr) [A33]. Historical churn = Churn / Beginning users, switching to an input after `lastActualDate` [L15]. Cohort/retention-curve variant via `t − cohort` [L17] | Medium–high |
| **CAC** | S&M payroll (and marketing) lagged by "Time in funnel", divided by New Customers [L17][A34] | High (documented) |
| **LTV** | `(order size × orders × contract length) / churn` [L17], or simulation [A35] | High that both appear; which one the templates used is unknown |
| **Payroll** | Employee dimension × active flag × salary/12, plus overheads % (default 25%), bonus and benefits [L17][L21][A17] | High |
| **Cash** | `Ending cash = previous + CFO + CFI + CFF`; indirect CF sign rule; working-capital change [L17]. Runway = months until cash < 0 [A38] | High for the 3-statement logic; the runway formula itself is not shown |

### 7.4 Healthcare, hospital, clinic

- **No** hospital, clinic, diagnostic-centre or pharmacy template has ever appeared in Causal's gallery. That covers the 2021 and 2024 captures, and there is none in the 2026 docs [A5][A6][L6].
- The only health item was the personal "Healthcare insurance model" (2021) [A6].
- Lucanet's xP&A marketing names no healthcare use case [L5].
- **Implication:** Causal's *engine* concepts map well onto a hospital model, for example a `Ward` dimension, `Beds × Occupancy % × daysinmonth × Tariff`, `ramp()` for occupancy ramp-up, and an Employee dimension for doctors and nurses. But **no vertical content exists**, so Finioo's hospital templates are uncontested here.

---

## 8. What Finioo should copy, what to avoid, and why

### 8.1 Copy

1. **Named variables plus one formula per variable, across all time and all dimension items.** This is the single best idea in the category for an AI co-pilot. An LLM can read `Salaries = Headcount × Annual Salary / 12` and explain it to a doctor, but it cannot do that with `=SUMPRODUCT(Sheet3!F7:F90…)`. Lucanet chose to build its 2026 Modeler Agent on exactly this language [L10][L45].
2. **Dimensions with links instead of lookups** (Employee → Department, Product → Product Group, Ward → Department). Plus explicit **overrides** with a "reset" button. This is how a hospital model stays small: one `Revenue per bed-day` formula across 12 wards [L19][L21].
3. **Three aggregation settings per variable** (dimension, time, data), including **Formula aggregation** for ratios and **Final** for balances. This prevents the classic "occupancy % summed across wards" bug [L20][L23].
4. **The data-precedence rule and the Last actual date.** Data wins where present, the formula fills the rest, there is one cut-off date, and the forecast is drawn dashed. Monthly roll-forward is a single click that also saves a version [L25][L28]. This is the cleanest "actuals loop" design in the category.
5. **Scenarios as overrides on a shared base,** with pink highlighting and reset. Plus **Named Versions** for "Bank submission v1", which can never change silently [L18][L37].
6. **Time-modifier vocabulary** (`previous`, `t−k`, spans, `lastActualDate`, `cohort`, `t − cohort`, relative-time inputs "Mo 1, Mo 2"). It covers retention curves, ramp-ups, seasonality and lagged CAC without special-case code [L14][L15][L24].
7. **The plan-before-build agent pattern.** The Modeler Agent shows the inputs, outputs and sections first, and the user edits the plan before anything is written [L10]. Finioo's "AI proposes, engine calculates, human confirms" already matches. Copy the **plan card** UI literally.
8. **"Explain with AI" and "Fix with AI" on errors,** with the honest caveat that "it cannot verify whether the formula reflects your intended calculation" [L38].
9. **Propose → approve → apply, with roles** (Data collector vs Editor) [L36]. This is the right model for "the hospital CFO lets ward managers submit their numbers".
10. **Display units of lakh and crore** (Magnitude format) [L22]. Essential for BDT.
11. **The dashboard-inputs pattern.** Variables in the Inputs section become sliders for viewers, and viewers' changes are not saved [L34]. This is perfect for investor and bank meetings.
12. **The `spread()` convolution and ramp functions.** These are the right primitives for payment plans, deferred billing, and new-service ramp-ups [L13].

### 8.2 Avoid

1. **Making users learn the abstraction.** The #1 complaint was the learning curve and "the Causal way". Users hired consultants [A43][A4]. Finioo's AI should *write* the variables, dimensions and time modifiers. The founder should only need to *read* them.
2. **Shipping without accounting rails.** Causal had no built-in depreciation, tax, working-capital days or loan objects. Every user rebuilt the balance sheet, and reviewers asked for a direct cash-flow template [A43][§6.11]. Finioo needs a fixed three-statement backbone with tax, assets and loans *underneath* the free-form drivers.
3. **Betting the brand on one advanced feature that the engine cannot sustain.** Monte Carlo was the most-loved differentiator [A43], yet it was **dropped** in the 2026 engine rewrite [L45]. Sampling noise also confused users ("the range of the cell and the value are not the numbers you inputted") [A11]. If Finioo offers uncertainty, use **deterministic sensitivity (tornado charts) and three-point scenarios** first. Add sampling only when the engine can afford it, and show it as a band clearly labelled "simulated".
4. **Templates locked behind a login and then lost.** The template library vanished from public view in the transition [L4]. Finioo's hospital and SaaS templates should be **documented, open formula sheets** (a public "how we calculate" page). That builds trust with banks and CAs.
5. **Moving upmarket and abandoning founders.** Causal went from a $0 tier to $250/mo to enterprise-only, and the G2 reviews soured ("more rigid and transactional") [A3][A4][A43]. Keep a real founder tier.
6. **A read-only AI analyst with no write path.** The Analyst Agent "never writes back" [L48], and the Modeler Agent cannot edit a model after it is built [L10]. Finioo's promise is the opposite: one command bus that the chat, MCP and UI all use to read *and* write, behind confirmation.
7. **Undocumented AI forecasting.** `forecast()` gives no method or confidence interval [L13]. Finioo should name its method (for example a seasonal-naive or linear trend) and show the history it used.

---

## 9. Core formula requirements extracted

Each line gives the name, the rule or formula, and the source tag.

1. **Variable = one formula over all time steps and all dimension items.** The top-row formula applies to every item; a row or cell edit is an explicit *override* with reset [L21].
2. **Self-reference defaults to the previous step.** `X` inside X's own formula = `X[t−1]`; other variables default to `[t]` [L14].
3. **Time modifiers:** `[t−k]`, `[t+k]`, `[final]`, absolute `[n]` / `[date(y,m)]`, spans `[a:b]` (must be aggregated), `[all]`. Out-of-range → empty (0/none) [L14].
4. **Time index:** steps start at 0; `date(y,m,d)` → step index; helpers `month` (1–12), `quarter`, `year`, `fiscalmonth`, `fiscalyear`, `daysinmonth`, `numtimesteps`, `today`, `lastActualDate`, `cohort` [L13][L15].
5. **Blank semantics:** blank = 0 in arithmetic, but excluded from avg/min/max/median/count [L12][A30].
6. **If syntax:** `if c then a else b`, `else` mandatory; `and`/`or`; `in [..]` / `not in [..]`; dimension items usable as conditions [L16].
7. **Data precedence:** `value[t] = data[t] if data exists (and t ≤ Last actual date) else formula[t]`; data cannot be overridden [L28][L21][L25].
8. **Dimension aggregation:** Sum by default; Average, Median (over lowest-level cells), Min, Max, **Formula** (recompute the ratio from aggregated parts), None [L20].
9. **Time aggregation:** Sum by default; **Final** for stocks (cash, balances, headcount); Average, Initial, Formula [L23].
10. **Data aggregation:** Sum by default; Average, Median, Initial, Final (cumulative data), Count [L23][A27].
11. **Granularity conversion:** weeks roll into the month of their start date; downscaling divides evenly (`annual / 12`) [L26].
12. **Splashing a total to items:** Equal split, Pro-Rata (by current values), Repeat all leaves (default), Repeat [L12].
13. **Implicit lookup through linked dimensions:** `A[by Product] × B[by Product Group]` resolves via the Product → Group map [L19].
14. **Spread (convolution):** `spread(x,y)[t] = Σ_{k≤t} x[k]·y[t−k]`, for fee schedules, deferred billing and payment plans [L13] (math form inferred from the example).
15. **Ramps:** linear `ramp(t,start,end,from,to)`, `quadratic_ramp`, `logistic_ramp` (S-curve), `gaussian_ramp`, `ramp_normalized` (sums to 1) [L13].
16. **Cohort revenue / activation:** `New[cohort] × Rate[t − cohort]`, with relative-time rate inputs "Mo 1…Mo n" [L17][L24].
17. **Seasonality:** `AnnualTarget × Seasonality%[month − startMonthOffset]` (shares sum to 100%) or `Baseline × Index%` (average = 100%) [L17].
18. **Historical average driver:** `avg(X[lastActualDate−2 : lastActualDate])` [L15].
19. **Actual-vs-forecast switch:** `if t > lastActualDate then input else actual-derived` (e.g. churn % = churned / beginning users) [L15].
20. **Customers roll-forward:** `Customers[t] = Customers[t−1] + New[t] − Customers[t−1] × churn%`; 2%/month ≈ 78% annual retention [A33].
21. **MRR roll-forward:** `MRR[t] = MRR[t−1] × (1 − churn% + upsell% − downsell%) + New customers × new-customer MRR`; `ARR = 12 × MRR` [A37][L10] (derived from the input definitions).
22. **Logo churn** = lost customers / customers at the beginning; **revenue churn** = churned ARR / beginning ARR; **non-renewal** = lost / up-for-renewal [A39].
23. **Customer retention** = (end customers − new customers) / beginning customers [L17].
24. **NRR** = (beginning ARR − churned ARR + expansion ARR) / beginning ARR. Finioo should also subtract contraction [L17].
25. **Lagged CAC** = S&M cost[t − time in funnel] / new customers[t]. Sales-cycle variant: marketing[t − cycle] + avg(sales[t−cycle+1 : t]) [L17][A34].
26. **CAC payback (periods)** = CAC / (ARPU × gross margin %) [L17].
27. **Magic number** = (new + expansion − churned ARR) / CAC; bands <0.5, 0.5–0.75, >0.75 [L17].
28. **LTV (simple)** = (order size × orders per period × contract length) / churn rate; **LTV:CAC** target 3:1 [L17][A42].
29. **LTV (age-dependent churn)** = expected value of Σ_m S(m) × (revenue − cost), where S(m) = Π_{i<m}(1 − churn_i). Causal simulated this; Finioo can compute it in closed form [A35] (closed form is Finioo's choice).
30. **Burn multiple** = −net operating cash flow / net new ARR; bands <1 amazing … >3 bad [L17].
31. **Active-employee flag** = `if t ≥ start and (t ≤ end or end = blank) then 1 else 0`; total headcount = Σ flags [L17].
32. **New-hire flag** = `if t = start then 1 else 0` (drives one-off hire capex) [L17].
33. **Monthly salary** = flag × annual salary / 12 [L21].
34. **Employer overheads** = salary × overhead % (default 25% if unknown), or a per-country rule (`if country = X then salary × % else headcount × flat fee`) [A17][L17].
35. **Bonus** = `if month = bonusMonth and start < t − 6 then salary × bonus% × flag else 0` [L17].
36. **Benefits** = per-head $ × headcount; **payroll fee** = (salaries + bonus) × fee % [L17].
37. **Current-year earnings** = `if month = 1 then NI else CYE[t−1] + NI` [L17].
38. **Retained earnings** = `if month = 1 then RE[t−1] + CYE[t−1] else RE[t−1]` [L17].
39. **Balance check** = assets − liabilities − equity = 0 [L17].
40. **Indirect cash flow:** asset Δcash = prev − curr; liability/equity Δcash = curr − prev; ΔWC = (CA[t−1] + CL[t]) − (CA[t] + CL[t−1]) [L17].
41. **Ending cash** = cash[t−1] + CFO + CFI + CFF [L17].
42. **Runway** = months until projected cash < 0. Simple form = cash / net burn. **Default alive** = profitability month ≤ cash-out month. `signchange()` finds the crossing [A38][A36][A40][L13].
43. **Loan maths:** `pmt`, `ipmt`, `ppmt`, `cumipmt`, amortisation schedule [L13].
44. **Investment maths:** NPV (rate as a percent argument), IRR, XIRR (with steps-per-year), CAGR, WACC [L13].
45. **FX:** convert at a rate per period. Separate actual-rate and plan-rate sets split at the Last actual date. Auto rates fall back to Open Exchange Rates [L27][L44].
46. **Consolidation:** an Entity dimension, sum aggregation, and an "inter-company" item that nets to zero [A19].
47. **Uncertainty (optional, later):** `a to b` = symmetric triangle; uniform, normal_from_interval(from,to,conf); report the mean plus an interval. Note that Causal dropped this in 2026 [A11][A10][L45].
48. **Cell budget:** cells = variables × dimension items × time steps × scenarios (× cohorts). Enforce a limit and show it [L39].

---

## Sources

All sources accessed **2026-10-21**. "Wayback" links resolve to the nearest capture. The capture date is given where it was pinned.

### Live (L)

| Tag | Source |
|---|---|
| L1 | `curl -I https://causal.app` → `301 location: https://www.lucanet.com/en/solutions/extended-planning-and-analysis/` |
| L2 | https://www.causal.app/pricing (same page at /templates and /formulae): holding page "Causal is now part of Lucanet… Redirecting in 20… Existing Causal customer? Log in to your account" |
| L3 | `curl -I https://docs.causal.app` → `301 location: https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis.html` |
| L4 | https://my.causal.app/models/92219 and https://my.causal.app/models/89799, loaded in a headless browser: "Model may not exist or you may need to log in to access it." |
| L5 | https://www.lucanet.com/en/solutions/extended-planning-and-analysis/ |
| L6 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis (last_updated 2026-05-30) |
| L7 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/basic-concepts-and-Elements |
| L8 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/process-description-xpa |
| L9 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/creating-model |
| L10 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/creating-model/modeler-agent (last_updated 2026-09-30) |
| L11 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/modeling-your-data/create-edit-variables/creating-variables-using-AI |
| L12 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/modeling-your-data/create-andedit-formulas |
| L13 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/modeling-your-data/create-andedit-formulas/functions |
| L14 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/modeling-your-data/create-andedit-formulas/variable-modifiers |
| L15 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/modeling-your-data/create-andedit-formulas/helper-variables |
| L16 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/modeling-your-data/create-andedit-formulas/if-statements-in-formulas |
| L17 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/modeling-your-data/create-andedit-formulas/common-formulas- (formulas quoted from the image alt-text in the `.md` version) |
| L18 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/viewing-and-visualizing-data/using-scenarios |
| L19 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/modeling-your-data/using-dimensions |
| L20 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/modeling-your-data/using-dimensions/aggregating-dimensions |
| L21 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/modeling-your-data/using-dimensions/dimensions-variables-and-formulas |
| L22 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/modeling-your-data/create-edit-variables |
| L23 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/modeling-your-data/create-edit-variables/aggregation-functions |
| L24 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/modeling-your-data/create-edit-variables/relative-time-for-variables |
| L25 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/modeling-your-data/working-with-time/last-actual-date |
| L26 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/modeling-your-data/working-with-time/time-granularities |
| L27 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/modeling-your-data/currency---fx-conversion |
| L28 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/integrating-data |
| L29 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/integrating-data/connecting-to-a-data-source/connecting-to-accounting-erp |
| L30 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/integrating-data/connecting-to-a-data-source/connecting-to-payroll-provider |
| L31 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/integrating-data/connecting-to-a-data-source/connecting-to-crm |
| L32 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/integrating-data/connecting-to-a-data-source/connecting-to-a-spreadsheet |
| L33 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/viewing-and-visualizing-data/using-tables-charts |
| L34 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/viewing-and-visualizing-data/using-dashboards |
| L35 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/working-with-models/sharing-a-model-folder/sharing-model |
| L36 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/working-with-models/propose-changes-to-model |
| L37 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/working-with-models/versioning-a-model |
| L38 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/working-with-models/handling-errors-in-a-model |
| L39 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/working-with-models/cells-and-limits |
| L40 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/user-roles-xPA |
| L41 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/working-with-models/exporting-a-model |
| L42 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/x-pa-video-tutorials |
| L43 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/xpa-vs-excel |
| L44 | https://support.lucanet.com/en/whats-new/whats-new-xpa (entries 2026-07-23 to 2026-09-30) |
| L45 | https://support.lucanet.com/en/whats-new/whats-new-xpa/older-versions (incl. **2026-07-17 "JavaScript Formulas and Monte Carlo Simulations Discontinued"**, 2026-06-30 Modeler Agent, 2026-06-25 new calculation engine, 2026-04-09 Fix with AI, 2026-01-30 Troubleshooting with AI, 2025-05-28 AI functionalities and `forecast`) |
| L46 | https://support.lucanet.com/en/documentation/lume (last_updated 2026-10-12) |
| L47 | https://support.lucanet.com/en/documentation/lume/agents |
| L48 | https://support.lucanet.com/en/documentation/lume/agents/analyst-agent (last_updated 2026-09-16) |
| L49 | https://support.lucanet.com/en/documentation/xp-a---extended-planning-and-analysis/working-with-models/editing-model-settings |
| — | https://support.lucanet.com/llms.txt (used to enumerate the 95 xP&A pages; 0 matches for "MCP") |

### Archived (A), via the Wayback Machine

| Tag | Source |
|---|---|
| A1 | Causal blog, "Causal joins the Lucanet Group", 2024-10-31: https://web.archive.org/web/2025/https://www.causal.app/blog/causal-joins-the-lucanet-group (also Lucanet's press release https://www.lucanet.com/en/press-releases/causal-joins-the-lucanet-group-31-10-2024/, verified in `research/comp-fpa.md`) |
| A3 | Causal pricing, Dec 2022: http://web.archive.org/web/20221212130420/https://www.causal.app/pricing |
| A4 | Causal pricing, Aug 2024: https://web.archive.org/web/20240801000000/https://www.causal.app/pricing |
| A5 | Template gallery, Aug 2024: http://web.archive.org/web/20240826051521/https://www.causal.app/templates (and empty `/casual-templates/<slug>` captures of Sep 2025) |
| A6 | Template gallery, May 2021: http://web.archive.org/web/20210507110934/https://www.causal.app/templates |
| A7 | Startup Suite page, 2021: http://web.archive.org/web/20211026154608/https://www.causal.app/startup-suite |
| A8 | Features page, Oct 2025: http://web.archive.org/web/20251007014205/https://www.causal.app/features |
| A9 | Causal functions doc, Dec 2025: http://web.archive.org/web/20251208190038/https://docs.causal.app/formulas/functions |
| A10 | Causal functions doc, 2022 (Probability section): https://web.archive.org/web/2022/https://docs.causal.app/formulas/functions |
| A11 | Values with Uncertainty: https://web.archive.org/web/2022/https://docs.causal.app/formulas/values-with-uncertainty (captures 2022-09-27 to 2025-12-08) |
| A12 | Creating formulas, 2023: http://web.archive.org/web/20231209044408/https://docs.causal.app/formulas/creating-formulas |
| A13 | SaaS Metrics, 2023: https://web.archive.org/web/2023/https://docs.causal.app/formulas/common-formulas/saas-metrics |
| A14 | Headcount common formulas, 2023: https://web.archive.org/web/2023/https://docs.causal.app/formulas/common-formulas/headcount |
| A15 | Goal seek (beta), 2023: http://web.archive.org/web/20230604102401/https://docs.causal.app/formulas/functions/goal-seek |
| A16 | AI-assisted Planning, 2025: https://web.archive.org/web/2025/https://docs.causal.app/variables/ai-assisted-planning |
| A17 | Headcount Planning guide: http://web.archive.org/web/20251117145515/https://docs.causal.app/guide/headcount-planning |
| A18 | Budget vs. Actuals guide: http://web.archive.org/web/20251018074544/https://docs.causal.app/guide/budget-vs-actuals |
| A19 | Consolidation guide: http://web.archive.org/web/20251018075256/https://docs.causal.app/guide/consolidation |
| A20 | P&L / Headcount Wizard, 2023: https://web.archive.org/web/2023/https://docs.causal.app/getting-started/profit-and-loss-headcount-wizard |
| A21 | BvA workflow, 2023: https://web.archive.org/web/2023/https://docs.causal.app/getting-started/common-workflows/budget-vs.-actuals-bva |
| A22 | Quickstart, 2023: https://web.archive.org/web/2023/https://docs.causal.app/getting-started/quickstart |
| A23 | Causal API: http://web.archive.org/web/20240227171551/https://docs.causal.app/data/integrations/other/causal-api |
| A24 | Connecting to Slides, Slack and more (Plus): https://web.archive.org/web/2025/https://docs.causal.app/charts-and-dashboards/connecting-to-slides-slack-and-more |
| A25 | Embedding charts: https://web.archive.org/web/2025/https://docs.causal.app/charts-and-dashboards/embedding-charts |
| A26 | Cells and Limits (1M default): https://web.archive.org/web/2025/https://docs.causal.app/managing-models/cells-and-limits |
| A27 | Linking variables to data: https://web.archive.org/web/2025/https://docs.causal.app/data/working-with-data/linking-variables-to-data-items |
| A28 | Time settings: http://web.archive.org/web/20251208184318/https://docs.causal.app/time/time-settings |
| A29 | Time modifiers: https://web.archive.org/web/2025/https://docs.causal.app/formulas/variable-modifiers-in-formulas/time-modifiers |
| A30 | Blank values: https://web.archive.org/web/2025/https://docs.causal.app/formulas/helper-variables/none-values |
| A31 | Changing a variable over time, 2023: https://web.archive.org/web/2023/https://docs.causal.app/variables/creating-variables/changing-a-variable-over-time |
| A32 | Concept: Categories: https://web.archive.org/web/2025/https://docs.causal.app/concept/categories |
| A33 | Blog, "How to build a hiring plan": https://web.archive.org/web/2025/https://www.causal.app/blog/how-to-build-a-hiring-plan |
| A34 | Blog, "CAC is not Sales & Marketing expense" (Alex Oppenheimer): https://web.archive.org/web/2025/https://www.causal.app/blog/cac-is-not-sales-marketing-expense |
| A35 | Blog, "You just can't calculate LTV in a spreadsheet": http://web.archive.org/web/20251213230553/https://causal.app/blog/you-just-cant-calculate-ltv-in-a-spreadsheet |
| A36 | Blog, "Forecasting with uncertainty": http://web.archive.org/web/20251003090224/https://causal.app/blog/forecasting-with-uncertainty |
| A37 | Blog, "Modeling SaaS with Causal" (Oppenheimer): https://web.archive.org/web/2025/https://www.causal.app/blog/modeling-saas-with-causal-answering-key-operating-questions |
| A38 | Blog, "How to build a startup financial model (2024)": http://web.archive.org/web/20251213223354/https://causal.app/blog/how-to-build-a-startup-financial-model-2024 |
| A39 | Blog, "Churn: how it works operationally…": https://web.archive.org/web/2025/https://www.causal.app/blog/churn-how-it-works-operationally-and-ways-to-calculate-it |
| A40 | Blog, "Default alive": http://web.archive.org/web/20251117123343/https://causal.app/blog/default-alive |
| A41 | Blog, "Introducing Causal 2.0": http://web.archive.org/web/20251213212645/https://causal.app/blog/introducing-causal-for-startups |
| A42 | Blog, "The key components of a SaaS financial model": http://web.archive.org/web/20251213213812/https://causal.app/blog/the-key-components-of-a-saas-financial-model |
| A43 | G2 reviews (4.6/5, 256 reviews), capture 2025-09-07: http://web.archive.org/web/20250907063446/https://www.g2.com/products/lucanet-ag-causal/reviews (includes Causal's vendor description) |
| A44 | Capterra profile, archived 2023 page: https://web.archive.org/web/2026/https://www.capterra.com/p/217236/Causal/ |
| A45 | Product Hunt reviews (4.7, 6 reviews), archived: https://web.archive.org/web/2025/https://www.producthunt.com/products/causal/reviews |
| A48 | Wayback CDX for docs.causal.app/formulas/values-with-uncertainty: 200 responses through 2025-12-08, **301 on 2026-05-10** |
| A49 | Startup Suite docs pages, 2023: https://web.archive.org/web/2023/https://docs.causal.app/getting-started/the-causal-startup-suite/headcount-+-hiring-plan |

### Secondary (S)

| Tag | Source | Note |
|---|---|---|
| S1 | Sacra, "Taimur Abdaal, CEO of Causal, on the primitives of financial modelling" (2022-05-17): https://sacra.com/research/taimur-abdaal-causal-financial-modelling-primitives/ | CEO interview; $18K–$36K contracts; 100–500-person target |
| S2 | Capterra Causal reviews, via search summary: https://www.capterra.com/p/217236/Causal/reviews/ | Page returned 403; the rating of 4.8 (18) is UNVERIFIED |
| S3 | eFinancialModels benchmark: https://www.efinancialmodels.com/financial-modeling-software-8-platforms-benchmarked/ | "Monte Carlo (1K iter) 20-40 sec". UNVERIFIED; the page has internal contradictions |
| — | AICentral (https://www.aicentralresources.com/tool/causal) and BARC (https://barc.com/review/lucanet/), via search summaries | Claim that self-serve plans were "folded into enterprise xP&A contracts" and that CFP–xP&A integration is "work in progress". UNVERIFIED (not opened) |
