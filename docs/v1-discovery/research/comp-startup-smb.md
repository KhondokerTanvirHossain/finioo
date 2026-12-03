# Competitive Intelligence: Startup and SMB Financial Modeling / Business-Plan Tools

**Prepared for:** Finio ("your business companion") public V1 planning, by BetterHealth (formerly Niramoy, formerly HealthBuddy), Celloscope Limited, Dhaka.
**Role:** Competitive-intelligence analyst.
**Research date:** 2026-10-20. Unless stated otherwise, every URL below was accessed on 2026-10-20.
**Evidence legend used throughout:**

| Tag | Meaning |
|---|---|
| **[V]** | Verified on the vendor's own page (pricing page, product page, docs) on 2026-10-20 |
| **[3P]** | Reported by a third party (review site, news, competitor blog). Plausible, not confirmed by the vendor |
| **[UNVERIFIED]** | From analyst background knowledge or a single weak source. Re-check before relying on it |

**Method limits (read this):** The web-search budget for this run ran out partway through, so some items could only be checked by fetching vendor pages directly, and a few could not be checked at all. Those are tagged [UNVERIFIED]. "Not mentioned on vendor page" does **not** prove a feature is absent. It means the vendor does not market it. The current Finio PoC was inspected in `/Users/tanvirhossain/Documents/000_office/umr/business-model/healthbuddy-calculator` (5-year horizon, no tax or VAT logic, CSV export only, cap table, MRR movements, scenarios).

---

## 0. Executive summary (the 12 things that matter)

1. **The startup and SMB modeling category is going through a shake-out in 2026.** Finmark (BILL) was sunset on 2026-04-01 [3P] (verified 2026-10-20: https://metapraxis.com/finmark-alternatives, third-party; BILL's own notice not retrieved) and finmark.com now 301-redirects to bill.com [V] (verified 2026-10-20: `curl -I https://finmark.com`). Pry (Brex) redirects to brex.com [V] (verified 2026-10-20). Causal (Lucanet) redirects to Lucanet's enterprise xP&A page [V] (verified 2026-10-20). Runway Financial became the "AI CFO" agent cfo.ai/Ari in Sep 2026 (verified 2026-10-20: https://siliconangle.com/?p=837986, dated 2026-09-10), and runway.com now belongs to the AI video company Runway [V] (verified 2026-10-20: https://runway.com/pricing). Pulley's banner says it shuts down 2026-12-08 [V] (verified 2026-10-20: https://pulley.com/pricing). Forecastr is now software plus a dedicated analyst at $5k–$10k/yr [V] (verified 2026-10-20: https://forecastr.com/pricing). Mosaic was acquired by HiBob, announced 2025-02-13 (verified 2026-10-20: hibob.com press release; mosaic.tech now 301-redirects to hibob.com).
2. **Why they are dying:** use is episodic (around a fundraise), willingness to pay is low, and (per one ex-Pulley employee quoted in coverage) founders increasingly use **AI-enhanced spreadsheets** instead of dedicated tools [3P]. "Copy what competitors have" is therefore dangerous if it means copying the *dead* ones. The founder's stance should be: **copy the survivors' table-stakes, copy the AI-native newcomers' direction.**
3. **The survivors fall into four shapes.** (a) Cheap guided business-plan tools (LivePlan $15–40/mo, Upmetrics "from $14/mo billed yearly" [corrected 2026-10-20; the earlier $7–19 tier figures are UNVERIFIED and contradicted by the vendor's own headline], IdeaBuddy, Brixx $20–75/mo). (b) Actuals-connected forecasting sold through accountants (Fathom, Float, PlanGuru, Clockwork, Jirav). (c) Enterprise and mid-market FP&A with AI agents and MCP (Cube, Pigment, Vena, Datarails, Lucanet). (d) AI agents on top of spreadsheets (Shortcut, Claude for Excel, Copilot in Excel, cfo.ai Ari).
4. **MCP is already table stakes in enterprise FP&A** (Aleph, Datarails, Cube, Pigment, OneStream, Vena, Planful, Anaplan, plus Workday in preview) [3P, Aleph, Oct 2026]. **In the SMB and startup tier few have it.** Visible.vc (investor updates) [V], Cake Equity (cap table) [V], Hemrock/Foresight (open source) [V] and **cfo.ai (Ari), the closest AI-native competitor**, advertise MCP. **[Corrected 2026-10-20]** cfo.ai's pricing page lists "MCP server and Slack app" in its Startup plan, and its docs say AI clients such as Claude Code and Codex "can work on your Model through the cfo.ai MCP server" (verified 2026-10-20: https://cfo.ai/pricing, https://docs.cfo.ai). LivePlan, Upmetrics, Brixx, Float, Fathom, PlanGuru and Clockwork do not mention MCP or a public API on their pages [V] (re-verified 2026-10-20 on each vendor's pricing/home page). **Finio's "MCP from day zero, read and write" is still a differentiator at the sub-$100/mo tier, but it is not unique among AI-native finance tools.** Write-capable MCP is rare even in enterprise. **[Corrected 2026-10-20]** The Aleph guide (third party) lists Vena as able to update plans, but Vena's own 2026-10-06 release describes only *read* access (UNVERIFIED for write). Cube's own MCP page *does* confirm write-back: an assistant can publish a reforecast back to Cube, "gated by the Use MCP (Write) permission", logged in the audit trail and undoable (verified 2026-10-20: https://www.cubesoftware.com/surfaces/mcp).
5. **Accuracy is the open wound of AI modeling.** Wall Street Prep's June 2026 test of Shortcut, Claude (Opus 4.6), Copilot Agent Mode and ChatGPT 5.2 found hallucinated historical figures (Shortcut and Claude), hardcoded values (Claude and ChatGPT), balance-sheet "plugs" (most tools), and no circularity and incorrect debt in **all four** tools [3P, WSP] (verified 2026-10-20: https://www.wallstreetprep.com/knowledge/ranking-the-best-ai-tools-for-financial-modeling-2026/; corrected: not every failure appeared in every tool). The best tool scored 5.9, below even the low analyst benchmark of 6.4 (analyst range 6.4–9.4). **Finio's moat should be "AI proposes, a deterministic accounting engine computes and proves it balances".** The AI must never write numbers straight into the statements.
6. **No SaaS competitor ships hospital, clinic or diagnostic-center templates.** ProjectionHub has an empty "Healthcare and Fitness" category [V]. Hospital models exist only as one-off Excel files (eFinancialModels, FinModelsLab hospital bundle about $109, Sharpsheets clinic and nursing-home templates at $119) [3P]. BetterHealth's domain knowledge is a defensible vertical wedge.
7. **No competitor localizes for Bangladesh.** Nobody offers BDT-first modeling, NBR VAT or tax rules, Bangla UI, bKash/Nagad payment, or BD salary and benchmark defaults. Global tools sell in USD, GBP, AUD or EUR, by card [V for Brixx, Float, Fathom].
8. **The table stakes Finio still lacks:** accounts and auth, saved multi-model workspaces, a three-statement engine with tax, loans and assets, actuals import with budget-vs-actual, PDF and Excel export, sharing with viewer and editor roles, version history, industry templates, a guided onboarding wizard, and an AI writing assistant.
9. **Where Finio's PoC is ahead:** a cap table plus round modeling inside the same model, an MRR waterfall, cohorts, sensitivity analysis, a pitch deck auto-populated from the model, and Bangladesh healthtech defaults. No single SMB competitor has all of these together.
10. **Closest reference designs.** Use **LivePlan** for user journey and breadth (idea → plan → forecast → actuals → pitch). Use **Brixx** for modeling UX simplicity and honest packaging (all features in every tier, priced by plan count and horizon). Use **cfo.ai (Ari) plus Cube's MCP** for the AI-native architecture (an agent operating a spreadsheet layer built for agents, OAuth MCP, every answer traceable to source). Use **Fathom and Clockwork** for the accountant/advisor channel.
11. **Pricing anchors (USD, monthly).** Business-plan tools cost $7–40. Forecasting tools with actuals cost $20–389. AI-analyst tools cost $599–1,499. Accountant multi-client plans cost $450–3,999. Analyst-included services cost $5k–30k+ per year. For Bangladesh, Finio needs a free tier and a PPP-adjusted paid tier (see section 6).
12. **Recommended positioning:** "The accountant-grade business model you can build by talking to it, in BDT and Bangla, with vertical templates (hospital, clinic, diagnostic center, pharmacy, healthtech SaaS), open to your own AI through MCP."

---

## 1. Landscape map (status as of 2026-10-20)

| # | Product | Segment | Status (2026-10-20) | Evidence |
|---|---|---|---|---|
| 1 | **LivePlan** (Palo Alto Software) | SMB business plan + forecast | Independent, active. Standard/Premium/Team tiers, AI features | [V] liveplan.com/pricing |
| 2 | **Upmetrics** | SMB/startup business plan + forecast | Active, AI assistant | [V] pricing headline; [3P] tier detail |
| 3 | **IdeaBuddy** | Idea-stage planning + financial plan | Active, AI credits, white-label tier | [V] ideabuddy.com/pricing (prices not rendered) |
| 4 | **Brixx** (UK) | SMB forecasting (timeline model) | Active, transparent pricing, no AI marketed | [V] brixx.com/pricing |
| 5 | **PlanGuru** | SMB/advisor budgeting + forecasting | Active, PlanGuru LLC, App + Desktop | [V] planguru.com; price [3P] |
| 6 | **ProjectionHub** | SBA-loan projections | **Pivoted to Excel templates + done-for-you services.** No SaaS described on the site | [V] projectionhub.com, /pricing |
| 7 | **Forecastr** | Startup model + fundraising | **Pivoted to software plus a dedicated analyst** ($5k / $10k / custom per year). "Vibe Modeling" open beta | [V] forecastr.com/pricing |
| 8 | **Finmark** (BILL) | Startup FP&A | **Sunset 2026-04-01.** finmark.com 301 → bill.com. No successor inherits models | [V] redirect; [3P] date (Metapraxis, FinLoom citing BILL notice) |
| 9 | **Causal** (Lucanet) | Driver-graph modeling | **Absorbed.** causal.app 301 → Lucanet xP&A (demo-only). Acquired 2024 | [V] redirect; [3P] Wikipedia/DLA Piper |
| 10 | **Pry** (Brex) | Startup planning | **Absorbed.** pry.co 301 → brex.com. Acquired Apr 2022 for about $90M | [V] redirect; [3P] |
| 11 | **Runway Financial → cfo.ai "Ari"** | AI CFO agent for founders | **Rebranded and pivoted Sep 2026.** runway.com belongs to Runway AI (video). **Has an MCP server** (corrected 2026-10-20) | [V] cfo.ai, cfo.ai/pricing, docs.cfo.ai, runway.com; [3P] SiliconANGLE (2026-09-10), Aleph |
| 12 | **Fathom** (fathomhq.com) | Management reporting + forecasting for accountants/SMB | Active. AI Commentary Writer. Footer: "© 2026 The Access Group and Fathom" (verified 2026-10-20) | [V] fathomhq.com/pricing |
| 13 | **Float** (floatapp.com, UK) | Cash-flow forecasting | Active, **moved upmarket** (Growth from $215/mo USD annual) | [V] floatapp.com/pricing |
| 14 | **Fuel Finance** | Outsourced FP&A/CFO + software | Active. Custom pricing, AI Copilot | [V] fuelfinance.me/pricing |
| 15 | **Clockwork** (clockwork.ai) | AI FP&A for SMB + firms | Active. "Mira" AI analyst, $599+/mo | [V] clockwork.ai/pricing |
| 16 | **FinLoom** | SMB planning on top of accounting | Newcomer. $49.99/mo finance module, "AI Analysis" | [V] its own blog (competitor-authored) |
| 17 | **Sturppy** | Founder models | Active. One-time $147 Founder plan reported | [3P] |
| 18 | **Foresight → Hemrock** (Taylor Davidson) | Open-source models + web tools | **Rebranded.** foresight.is 301 → hemrock.com. Pay-what-you-want, **API + MCP server** | [V] hemrock.com |
| 19 | **Visible.vc** | Investor updates, data rooms, fundraising CRM | Active. Free → $249/mo, **MCP server listed** | [V] visible.vc/pricing |
| 20 | **Carta** | Cap table | Active, market leader, taking Pulley customers | [3P]; carta.com/pricing returned 403 |
| 21 | **Pulley** | Cap table | **Shutting down 2026-12-08.** Carta migration offer | [V] pulley.com/pricing banner; [3P] |
| 22 | **Cake Equity** | Cap table (20 countries) | Active. Free (5 stakeholders) to $2,750/yr+, **MCP on Team/Pro** (the MCP section is tagged "Coming soon!" on the Cake Intelligence page; read/query only described) | [V] cakeequity.com/pricing, /cake-intelligence (verified 2026-10-20) |
| 23 | **Jirav** | SMB/accountant FP&A | Active. Firm plans from $50/client/mo, direct $10k–15k/yr | [3P] |
| 24 | **Mosaic → HiBob** | Mid-market FP&A | Acquired by HiBob, announced 2025-02-13; capabilities to be embedded "into Bob". The product name "Bob Finance" is UNVERIFIED | [V] hibob.com press release (verified 2026-10-20) |
| 25 | **Cube** | Mid-market FP&A (Excel/Sheets-native) | Active. Bronze/Silver/Gold/Strategic tiers, AI agents in every plan, **MCP listed under Silver** on pricing page, but MCP page says "generally available to all Cube customers" (conflict). **MCP write-back confirmed** (permission-gated) | [V] cubesoftware.com/pricing, /surfaces/mcp (verified 2026-10-20) |
| 26 | **Lucanet xP&A** | Enterprise CFO platform | Active. "Modeler Agent" (natural language → model) | [V] lucanet.com |
| 27 | **Shortcut** (Fundamental Research Labs) | AI finance agent for Excel / web | Active. Ranked #1 in WSP 2026 test | [V] shortcut.ai; [3P] WSP |
| 28 | **Claude for Excel / Copilot in Excel / ChatGPT** | General AI in spreadsheets | Active | [3P] WSP (Jun 2026) |
| 29 | **Excel template marketplaces** (eFinancialModels, FinModelsLab, Sharpsheets, Eloquens, Wall Street Prep) | One-time templates | Active. Hospital/clinic templates exist here | [3P]; Eloquens status [UNVERIFIED] |
| 30 | **"Kept / Teampay-type tools"** | Spend management | Out of scope: these are spend and AP tools, not modeling. "Kept" could not be identified | [UNVERIFIED] |

**Takeaway:** Out of the ten startup-modeling brands an analyst would have named in 2023, **five are gone or no longer self-serve** (Finmark, Causal, Pry, Runway, Mosaic), one is closing (Pulley), and two changed business model (Forecastr, ProjectionHub). A Finio launching in 2027 competes mainly with LivePlan and Upmetrics at the low end, Fathom, Float and Clockwork in the middle, and **general AI plus Excel** everywhere.

---

## 2. Product profiles

### 2.1 LivePlan (Palo Alto Software, Eugene, Oregon). The closest "breadth" reference
- **Positioning:** Business planning and financial forecasting for small businesses and founders, "from idea to funder-ready plan."
- **Target:** Solo founders, small businesses, SBA/bank-loan applicants, educators and incubators.
- **Status:** Independent, active [V].
- **Pricing [V] (liveplan.com/pricing):**
  - Standard: $20/mo monthly, or $15/mo billed annually.
  - Premium: $40/mo monthly, or $30/mo billed annually.
  - Team tier: shown in the comparison table (1 company, 5 contributors, unlimited guests) without a price.
  - LivePlan Expert add-on: $30/mo for 1:1 video support.
  - 35-day money-back guarantee. No free trial shown.
- **Modeling approach:** A guided template wizard. Revenue streams, personnel, expenses, assets, loans and investments are entered as structured forms, and the statements are generated automatically. There is no free-form grid.
- **Key features [V]:**
  - Step-by-step instructions and 550+ sample plans.
  - Lender-ready statements and a full financial forecast.
  - Idea Validation (AI), market and industry research, and a pitch presentation.
  - Funder readiness review.
  - Up to 10 what-if scenarios.
  - Budget vs. actual dashboards with 20+ trend reports.
  - Auto-updating profit and cash forecast.
  - Industry benchmarks covering "1,000+ industries".
- **Integrations [V]:** QuickBooks Online and Xero (actuals sync). Spreadsheet import.
- **Exports [V]:** Excel/Google Sheets (CSV), PDF, Word and PowerPoint.
- **Collaboration [V]:** Share with team, advisors and investors. Access control and comments.
- **AI [V]:**
  - "LivePlan Assistant" and "Help me Write".
  - One-click rewrite and refine.
  - An AI forecast builder "through a conversation" (Team table).
  - Automated financial analysis and AI-driven board reports.
- **API/MCP:** Not mentioned [V].
- **Localization:** The features page says plans "also supports your local currency symbol" (verified 2026-10-20: https://www.liveplan.com/features). That is currency-symbol display, not multi-currency modeling. No non-English UI mentioned.
- **Healthcare templates:** None mentioned on the features page. The sample library likely contains medical-practice plans [UNVERIFIED].
- **Fact-check note (2026-10-20):** Pricing ($20/$15 Standard, $40/$30 Premium, Team unpriced, Expert $30/mo, 35-day money-back, no free trial, no API/MCP) re-verified at https://www.liveplan.com/pricing. The features page confirms Excel and PowerPoint export and QuickBooks/Xero sync; PDF and Word export were not mentioned there (UNVERIFIED on this pass).
- **Review themes [UNVERIFIED, general knowledge of G2/Capterra]:**
  - Strengths: easy for non-finance users; produces bank-ready documents.
  - Weaknesses: rigid forecasting, limited custom formulas, weak for SaaS and startup metrics, upsell between tiers.
- **Time to value:** Under an hour for a first plan (guided).
- **What Finio should take:** the full journey, the guided wizard, the sample library, actuals and BvA, document plus pitch exports, and the funder-readiness review.

### 2.2 Upmetrics
- **Positioning:** AI business-plan software for startups and small businesses.
- **Pricing:**
  - "From $14 a month billed yearly" and a 15-day money-back guarantee [V] (verified 2026-10-20: https://upmetrics.co/pricing). The page also advertises a 10% "WELCOME-10" annual discount.
  - Tier detail [3P, search summary of the official page]: Starter $9/mo ($7 annual); Premium $19/mo ($14 annual), which includes AI assistance. **(UNVERIFIED, likely outdated: the vendor's own 2026-10-20 headline says the lowest price is $14/mo billed yearly, which contradicts a $7 annual Starter.)**
  - A $37 "Professional" tier appears in Upmetrics' own blog [V, upmetrics.co blog].
- **Approach:** Guided wizard with a business-plan editor and financial forecast.
- **Features [V via own blog]:**
  - 5-year projections and "what-if" scenarios.
  - Automatic account mapping.
  - Monthly cash flow and forecast vs. actual.
- **AI [V via own blog]:**
  - AI revenue and expense stream suggestions.
  - AI baseline forecasts.
  - An AI assistant that can "read and answer questions about your model".
- **Integrations:** QuickBooks/Xero for actuals [UNVERIFIED].
- **API/MCP:** None mentioned.
- **Healthcare:** None mentioned.
- **Lesson:** This is the price floor for global plan tools (about $14/mo and up billed yearly, per the vendor; corrected 2026-10-20). It shows that "AI reads your model and answers" is already a cheap-tier feature.

### 2.3 IdeaBuddy
- **Positioning:** From idea to validated plan. Canvas, guide, financial plan and business plan.
- **Pricing [V partial]:**
  - Free tier: 1 idea, 1 collaborator, 10 AI requests.
  - Dreamer and Founder tiers (prices did not render); annual billing "save up to 60%".
  - White Label (custom quote): own logo, colors, domain and user management.
  - Enterprise, school and non-profit plans.
  - 15-day trial and 15-day money-back guarantee. Payment by Paddle, PayPal or cards.
- **AI:** Smart suggestions and writing enhancement, metered by AI-request credits that refill each billing cycle.
- **Exports:** PDF, Word and Excel.
- **Lessons:**
  - AI-credit metering is a pricing model worth copying, because LLM cost per user is real.
  - A **white-label tier** for incubators, banks and universities fits Bangladesh well (e.g., a-to-i / Startup Bangladesh / bank SME desks) [suggestion].

### 2.4 Brixx (UK). Reference for modeling UX and honest packaging
- **Positioning:** "Simple financial planning. Built in minutes." A spreadsheet replacement.
- **Target:** Entrepreneurs, SMB owners, accountants and advisors.
- **Pricing [V] (USD, excluding tax):** All features are included in every tier, with unlimited users (editor/viewer). Annual billing saves 20%.

| Tier | Monthly | Annual | Plans | Horizon |
|---|---|---|---|---|
| Foundations | $25/mo | $20/mo | 1 plan | 1 year |
| Professional | $50/mo | $40/mo | 3 plans | 3 years |
| Enterprise | $75/mo | $60/mo | 5 plans (+$5/mo each) | 10 years |

- **Approach:** A **timeline of components**. Drag sales, hires and costs along a timeline, and toggle each element on or off to see its impact. Side-by-side plan comparison.
- **Features [V]:**
  - What-if analysis and reforecasting.
  - Industry templates.
  - Revenue, expenditure, asset, funding and tax calculations.
  - P&L, balance sheet, cash flow, budget and tax reports.
  - Cash warnings when the balance nears zero.
  - Export to PDF, PNG and Excel.
- **Integrations [V]:** Xero (model creation plus actuals sync). QuickBooks not mentioned.
- **Multi-currency:** "Planning in all major currencies" [V, FAQ].
- **AI:** None marketed [V].
- **API/MCP:** None marketed.
- **Lesson:** The **component-on-a-timeline** mental model is the most approachable non-spreadsheet modeling UX in the category. It is also a perfect target for AI commands ("move the second clinic opening to March 2028").

### 2.5 PlanGuru
- **Positioning:** Budgeting, forecasting and performance review for SMBs, non-profits and accountants/advisors.
- **Pricing:**
  - Single-entity App: $83/mo paid annually; additional users $25/mo [3P, search snippet of the official page].
  - $99/mo month-to-month; App and Desktop editions [3P, Capterra/GetApp].
  - Advisor plans exist [V], price not captured.
  - Free trial [V].
- **Approach:** Spreadsheet-like grid with **20+ forecasting methods** plus custom methods. Forecasts up to 10 years, including from non-financial data.
- **Features [V]:**
  - Integrated three statements with an auto-solved cash flow.
  - Multi-department budgets and unlimited consolidated projections.
  - What-if analysis and BvA.
  - Financial ratios and a **business valuation tool**.
  - Payroll utility; notes payable and line-of-credit tools.
  - Export to PDF, Word and Excel, plus a custom Excel report builder.
  - Up to 5 years of GL history import.
- **Integrations [V]:** QuickBooks Desktop/Online, Xero, Excel import.
- **AI:** None marketed [V].
- **Lesson:** Accountant-grade depth (forecast methods, debt tools, valuation) inside an old-fashioned UX. Finio should match this **calculation depth**, not the UX.

### 2.6 ProjectionHub
- **Status:** Pivoted [V]. It now offers:
  - 100+ CPA-built Excel templates (individual purchase, or ProjectionHub+ at $499 one-time for lifetime access).
  - Services: SBA Readiness Review (free), SBA Consultation $150, SBA Pre-Qualification $500, Financial Projections $750, Business Plan + Projections $2,500, and a $3,500 SBA concierge bundle with an approval guarantee.
- **Software:** An app.projectionhub.com login exists, but the site no longer markets SaaS.
- **AI:** None.
- **Healthcare:** A "Healthcare and Fitness" filter exists, but no medical template is visible.
- **Lesson:** In the US, **lender-driven demand (SBA)** sustains this business. The Bangladesh equivalent is **bank and NBFI loan applications** (project proposals for term loans, SME loans and refinance schemes), where banks want projected statements in a standard format. That is a concrete V1 use case for the "hospital group" persona [suggestion].

### 2.7 Forecastr
- **Status:** Software plus a human analyst [V]. forecastr.co → forecastr.com.
- **Pricing [V]:**
  - Essentials: $5,000/yr. Custom model, BvA, KPI dashboard, basic fundraising support, monthly forecast updates, AI chatbot; integrates with accounting systems, LLMs, Google Sheets and CSV.
  - Growth: $10,000/yr. Adds custom scenarios, advanced fundraising support, departmental scorecards, alerts, and CRM and billing integrations.
  - CFO Services: custom. Adds multi-entity consolidation and board decks.
- **AI:** Built-in chatbot. "Vibe Modeling" open beta "starting in November" [V].
- **Lesson:** Founders want an answer, not a tool. The market pays roughly 10–30x more for **model plus human**. Finio could offer a "Finio Expert review" add-on (as LivePlan Expert does at $30/mo) through BetterHealth/Celloscope finance partners.

### 2.8 Finmark (BILL). Dead, a lesson
- **History:**
  - BILL announced the acquisition in Nov 2022 and completed it on 2022-11-16 [3P].
  - BILL's 2022 FAQ promised "Finmark is not going away" [3P].
  - **Sunset 2026-04-01.** Data not exported was lost; export was possible only to CSV/XLSX; no successor product inherits models [3P, Metapraxis/FinLoom citing BILL notice].
  - finmark.com 301 → bill.com [V].
  - Forecasting now lives in BILL Cash Flow Forecasting inside BILL Team/Corporate plans [3P].
- **Lessons for Finio:**
  1. Customers fear lock-in. **Full export (Excel with live formulas and JSON) plus an open API and MCP is a trust feature**, not just a developer feature.
  2. A modeling tool that is not connected to actuals and daily operations becomes a "nice to have" and gets cut.

### 2.9 Causal (Lucanet)
- **History:** Acquired by Lucanet in 2024 (BusinessCloud, 2 May 2024; DLA Piper notice, Nov 2024) [3P].
- **Status:** causal.app now 301-redirects to Lucanet's xP&A solution page, which has sales-led calls to action (watch/request demo, contact sales, webinar, solution brief), no Causal branding and no public pricing [V] (verified 2026-10-20; DLA Piper deal notice dated 2024-11-20). Lucanet markets a "Modeler Agent" that turns plain-language requirements into structured xP&A models [V].
- **Historical value (as reference design) [UNVERIFIED, pre-2025 knowledge]:**
  - Variables and formulas written in plain English ("Revenue = Customers × ARPU") instead of cell references.
  - Time-series dimensions and automatic sensitivity/Monte Carlo (ranges such as "5 to 10").
  - Beautiful published dashboards.
  - A free tier, with paid tiers around $250+/mo.
- **Lesson:** **Causal's "named-variable formula graph" is the best engine model for an AI-driven product.** Named drivers are easy for an LLM to read, edit and explain, unlike cell grids. Its fate (acquired into enterprise) also shows that a pure modeling tool without a distribution channel struggles alone.

### 2.10 Pry (Brex)
- **History:** Acquired by Brex in Apr 2022 for about $90M (10-person team) [3P].
- **Status:** pry.co 301 → brex.com [V]. No standalone product.
- **Lesson:** Bank feeds plus runway was the hook. Spend and bank platforms buy planning tools as retention features.

### 2.11 Runway Financial → cfo.ai "Ari". AI-native reference
- **History:**
  - Runway raised $27.5M in 2023 [3P TechCrunch].
  - In 2026 it pivoted from planning software to an AI CFO agent, "Ari", and rebranded as cfo.ai (Sep 2026) [3P SiliconANGLE, Aleph].
  - runway.com now belongs to the AI-video company Runway, whose page offers a "Runway MCP" for creative work. Older roundups linking runway.com point to the wrong product [V].
- **cfo.ai product [V]:**
  - "Your AI CFO" for founders, chiefs of staff and fractional CFOs.
  - Connects ledger, bank and payroll, and maintains **one current model**.
  - Answers variance questions **linked to source lines**.
  - Models scenarios ("cost and EBITDA of hiring 30 salespeople").
  - Drafts board decks and talking points, and sends proactive alerts.
  - Runs on **"REAM, a spreadsheet layer designed for agents rather than people."**
- **Integrations [V]** (marked read-only): NetSuite, QuickBooks, Rippling, ADP, Mercury, Brex, Stripe, Paddle, Salesforce, HubSpot, Snowflake, Looker, Google Sheets, Excel.
- **Pricing [V] (corrected 2026-10-20: https://cfo.ai/pricing):**
  - 14-day free trial on every plan, plus a "Launch Month · Your first model, free" promotion.
  - Startup: **$375/mo billed annually, $500/mo monthly**. Standard AI usage, up to 5 integrations, 500k synced rows/mo, **MCP server and Slack app**, proactive alerts, unlimited models and scenarios.
  - Growth: **$1,125/mo annually, $1,500/mo monthly**. 4x AI usage, 8 integrations, 2M rows/mo.
  - Enterprise: custom (ERPs, data warehouses, SSO/SAML, a "Forward Deployed Finance Partner").
  - Extra AI credits purchasable. The previously cited $295/$1,000 (yespress, Sep 2026) is outdated.
- **MCP [V] (corrected 2026-10-20):** Yes. The pricing page lists "MCP server" in the Startup plan, and https://docs.cfo.ai says AI clients such as Claude Code and Codex "can work on your Model through the cfo.ai MCP server". Exact tool list and read/write scope: UNVERIFIED.
- **Engine:** SiliconANGLE (2026-09-10) names the engine "Reambase", which assigns values by business dimensions rather than grid positions; the homepage calls it "REAM, a spreadsheet infra designed specifically for agents".
- **Lesson:** This is the closest thing to the Finio vision (an agent that builds and maintains the model). Its key architectural idea, **a model layer designed for agents**, validates Finio's "every change is AI-driven via API/MCP" plan, and it **already ships an MCP server**, so Finio's "MCP from day zero" is parity with this competitor, not a first. Its weakness for Finio's market is a US-only integration set and pricing ($375+/mo).

### 2.12 Fathom (fathomhq.com)
- **Positioning:** Management reporting, analysis, forecasting and consolidation, mostly sold through accountants and advisors.
- **Pricing [V] (USD shown; AUD, NZD, CAD, GBP, EUR and ZAR selectable; excluding tax):**
  - Pro (Gold): $450/mo for 25 companies, +$17 per extra company.
  - Portfolio: $67/mo for 100 companies (about $0.67/company/mo).
  - Enterprise: custom for 51+.
  - 14-day trial on both Pro and Portfolio. Monthly billing, no contract.
- **Features [V]:**
  - Branded management reports and **three-way cash-flow forecasting**.
  - Budgets, scenarios and what-ifs; driver-based planning and rolling forecasts.
  - **Multi-currency consolidations with eliminations** and custom FX rates.
  - Custom KPIs, chart-of-accounts customization, and benchmarking/ranking of clients.
- **Integrations [V]:** Xero, QuickBooks Online/Desktop, MYOB, FreeAgent, Excel, Google Sheets. Daily sync.
- **AI [V]:** **Commentary Writer**, "AI report commentary with full number visibility".
- **API/MCP:** Not mentioned [V] (re-verified 2026-10-20).
- **Ownership (corrected 2026-10-20):** The pricing-page footer reads "© 2026 The Access Group and Fathom. All rights reserved." That indicates Fathom is part of The Access Group (verified 2026-10-20: https://www.fathomhq.com/pricing; acquisition date not checked).
- **Pricing note:** Pro $450/mo for 25 companies, +$17 per extra; Portfolio $67/mo for 100 companies; Enterprise custom; 14-day trial (verified 2026-10-20).
- **Lesson:** The **accountant channel** is the distribution engine for SMB finance tools. AI commentary "that shows its work" is the trust pattern to copy.

### 2.13 Float (UK)
- **Positioning:** Cash-flow forecasting on top of Xero/QuickBooks.
- **Pricing [V] (excluding VAT; GBP/USD/AUD/EUR; annual saves 20%; 14-day trial, no card):**

| Tier | GBP monthly / annual | USD monthly / annual | What it includes |
|---|---|---|---|
| Small Business (under £2m revenue) | from £99/mo | – | Lighter version |
| Growth (single entity) | £199 / £159 | $265 / $215 | Unlimited users, 8 scenarios, 13-week + 36-month forecasts, onboarding |
| Scale (multi-entity) | £295 / £235 | $389 / $315 | Consolidation; extra entities £59/£47 each up to 5 |

  Earlier list prices of $59/$99/$199 still appear on Capterra; they are outdated [3P].
- **AI/MCP (corrected 2026-10-20):** The footer "Float for AI" link goes to https://floatapp.com/ai-info-page. It is a structured briefing *for* LLMs about Float, not an AI feature. It mentions no MCP server, public API or AI assistant; integrations are one-way from Xero/QuickBooks Online (Sage Intacct "coming soon"). The homepage's only AI-adjacent feature is "Intelligent Suggestions" (recurring-cost detection). Pricing (Growth £199/£159, $265/$215; Scale £295/£235, $389/$315; Small Business from £99; 14-day trial, no card) re-verified 2026-10-20.
- **Lesson:** Cash flow is the **retention loop** (weekly use), unlike the fundraising model (episodic use). Even Float moved upmarket, which leaves the low end open.

### 2.14 Fuel Finance
- **Positioning:** An all-in-one FP&A solution combining AI with human CFO support; SaaS and professional-services focus.
- **Pricing:**
  - Custom, via demo [V].
  - Essential $1,199/mo and Growth $2,399/mo per a directory [3P].
- **Features [V]:**
  - Managerial P&L, cash flow and balance sheet; AR/AP aging; plan/actual.
  - KPIs (MRR/ARR, churn, CAC, LTV:CAC, runway, revenue per employee).
  - Scenario, capacity and department budgeting.
  - Entity consolidation.
  - Fuel AI Copilot, AI Dashboard & Metrics Builder, AI anomaly detection.
- **Lesson:** Its **KPI catalogue** is a checklist for Finio's SaaS-metrics module, and the PoC already covers most of it.

### 2.15 Clockwork (clockwork.ai). AI-analyst reference at the SMB tier
- **Pricing [V] (per company, not per seat; 14-day trial, no card, **business plans only**: firm plans have no free trial and "start with a conversation"; verified 2026-10-20: https://www.clockwork.ai/pricing. Note the page says monthly is "20% more", but business monthly prices are about 25% higher):**
  - Business plans:
    - Predict: $599/mo annual, $749 monthly.
    - Advance: $799 / $999.
    - Ultimate: $1,199 / $1,499.
    - Concierge: from $30k/yr.
  - Firm plans:
    - Start: $999 / $1,199.
    - Scale: $1,999 / $2,399.
    - Growth: $3,999 / $4,799.
    - Enterprise: custom.
- **Features [V]:**
  - **Mira AI FP&A analyst**.
  - 5-year three-statement model and 52-week cash-flow forecast.
  - Scenario planning and a headcount planner with payroll integration.
  - Consolidation (3 entities, or unlimited on Ultimate).
  - Board-ready report templates and Smart Alerts in Slack/Teams.
  - Custom chart of accounts and class-level permissions.
  - For firms: white-label reporting, weekly Mira client briefings, anomaly detection, SSO and audit logs, and SOC 2 Type 2.
- **Integrations [V]:** QuickBooks Online/Desktop, Xero, Excel, Google Sheets, payroll.
- **API/MCP:** Not mentioned [V].
- **Lesson:** AI analyst plus three statements plus accountant white-label is a **$600–4,800/mo** product in the US. Finio can deliver a similar core at a fraction of the price for South Asia.

### 2.16 FinLoom (newcomer)
- **What it is:** Self-serve planning (P&L, budgets, BvA, forecast, cash flow, runway, 3 scenarios) on top of QuickBooks, Xero, Wave, Sage, FreshBooks or Zoho (CSV import). "AI Analysis". About 5-minute setup.
- **Pricing:** $49.99/mo finance module ("plans from $4.99") [V, own blog, competitor-authored].
- **Signal:** Newcomers are explicitly harvesting Finmark refugees.

### 2.17 Sturppy
- **Positioning:** Planning for early-stage founders (Sturppy Planning) plus "Sturppy Plus" for AI-driven financial operations.
- **Pricing [3P, inconsistent]:**
  - Founder: $147 one-time (1 model, extra models $45, up to 5 collaborators, hosted read-only live link).
  - Premium: $899 one-time (custom-built model plus consultation).
  - Agency: $199/mo.
- **Lessons:** One-time pricing for episodic fundraising use, and a **hosted live read-only link** for investors.

### 2.18 Foresight → Hemrock (Taylor Davidson)
- **Status:** foresight.is 301 → hemrock.com [V].
- **Offer [V]:**
  - Open-source financial models (Standard Financial Model), pay what you want.
  - Web tools: cap table, exit waterfall and fund economics builders, with save-to-web, share links and export to spreadsheet.
  - Portfolio tool for investment firms (NAV, TVPI).
  - **API ("All tools, for people and agents"), MCP server, "Hemrock Anywhere"**.
  - **MCP detail (verified 2026-10-20: https://www.hemrock.com/mcp):** 13 tools: prompt/guide tools plus `cap_table_compute`, `exit_waterfall_compute` and `fund_economics_compute` on hosted engines. OAuth or bearer key. 10 free calculations per product, then $20/yr for 6,000 calculations. It is a **compute** MCP (runs calculations, returns results); it does not edit a stored user model.
  - The Portfolio product "runs on your own infrastructure with your own AI provider" (verified 2026-10-20).
  - Workshops $75–175 per seat; working sessions $395/hr (verified 2026-10-20); custom models $0.5k–10k (not re-checked).
- **Lesson:** Even a one-person template business now ships **API + MCP + "bring your own AI"**. That is exactly the openness Finio intends.

### 2.19 Visible.vc
- **Pricing [V] (annual / monthly):**
  - Starter: free (2 users, 100 update recipients, 1 data room with 25 files).
  - Base: $59 / $69.
  - Core: $129 / $149 (unlimited users, dashboard sharing and embedding, per-slide analytics).
  - Growth: $199 / $249 (5 data rooms, watermarking, variance reporting, formula builder).
  - Enterprise: contact sales.
- **Features [V]:**
  - Investor updates, data rooms, fundraising CRM pipelines and deck analytics.
  - KPI dashboards.
  - **AI Inbox and an MCP Server**, listed under "AI Features" for Base, Core and Growth; Starter's access is ambiguous on the page (verified 2026-10-20: https://visible.vc/pricing/). Read/write scope UNVERIFIED.
  - Integrations (Zapier, API) metered by tier.
- **Lesson:** "Investor updates from the model" is a natural Finio extension. The founder persona's job doesn't end at the model, it continues monthly to investors.

### 2.20 Cap-table tools: Carta, Pulley, Cake Equity
- **Carta:**
  - Pricing page blocked the fetcher (403).
  - Third parties say Launch is free up to 25 stakeholders and $1M raised; Build covers priced-round modeling; paid tiers are quote-based [3P, conflicting].
  - Carta is absorbing Pulley customers, keeping their Pulley pricing for a year [3P].
- **Pulley:**
  - Shutting down 2026-12-08 [V banner], with limited data access until 2027-01-31 (verified 2026-10-20 in Pulley's own FAQ: https://pulley2025.pulley.com/guides/faq-what-is-happening-with-pulleys-shutdown). Pulley states an "exclusive partnership with Carta"; current Pulley pricing is honored for the first full year on Carta.
  - Last list prices [V]: Startup $1,200/yr (25 stakeholders), Growth $3,500/yr (40 stakeholders, 409A); also had a "fundraise modeler".
- **Cake Equity [V]:**
  - Tiers:
    - Free: 5 stakeholders.
    - Build: $1,000/yr, 25 stakeholders, +$1 each. Fundraising modelling, SAFEs/notes, vesting, e-sign.
    - Team: $2,750/yr, 40 stakeholders (+$5 each). Adds **AI access (MCP)**, "Connect Claude, Codex or any AI assistant to your cap table", and 2× 409A.
    - Pro: custom, 100 stakeholders (+$60 each) (ASC 718, Rule 701, international option pools).
  - **MCP caveat (verified 2026-10-20: https://www.cakeequity.com/cake-intelligence):** the nav labels Cake MCP "Live", but the "Open Access" section describing it is tagged "Coming soon!". It describes querying only (no write). Access is "scoped to exactly the access you allow". Treat as read-only and possibly not GA.
  - Free migration from Carta, Pulley or spreadsheets. 20 countries listed (India and Singapore included; **Bangladesh not listed**).
- **Lessons:**
  - Finio's PoC cap table should stay a **modeling** cap table: round, dilution and ESOP-pool planning linked to the cash model. Do not build a legal system of record, which is a regulated, low-margin, consolidating market (Pulley died).
  - Import from Carta/Cake via CSV, and possibly via their MCP [suggestion].

### 2.21 Mid-market and enterprise FP&A (aspiration reference only)
- **Cube [V]:**
  - Quote-based tiers: Bronze (1 entity), Silver (10), Gold (50, multicurrency consolidation), Strategic.
  - Four AI agents in every plan: Data, Analyst, Planner, Business Partner.
  - **MCP + headless on Silver/Gold** per the pricing page; the MCP page instead says it "is generally available to all Cube customers, and usage limits may apply" (conflict, verified 2026-10-20). OAuth, works with Claude, ChatGPT and Copilot. "Every answer traces to the source transaction."
  - **Write-back confirmed (verified 2026-10-20: https://www.cubesoftware.com/surfaces/mcp):** an assistant can publish a reforecast back to Cube, "gated by the Use MCP (Write) permission". Read and write are separate grants, writes are logged in the audit trail, and publishes can be undone. This is the closest existing pattern to Finio's "AI proposes, permissioned write, undo".
  - Excel/Sheets-native.
  - About $15k–50k/yr per a third party [3P].
- **Lucanet [V]:** Modeler Agent (natural language → model). Demo only.
- **MCP-enabled FP&A [3P, Aleph, Oct 2026]:**
  - Aleph, Datarails, Cube and Pigment: MCP live.
  - OneStream and Vena: GA May 2026. Aleph says Vena includes "plan updates under existing permissions". **UNVERIFIED for write:** Vena's own release of 2026-10-06 describes only "read access to general ledger, transaction and operational data" (https://www.venasolutions.com/newsroom/vena-advances-finance-ai-with-new-analytics-agent-and-expanded-mcp-capabilities, accessed 2026-10-20).
  - Cube: write-back confirmed on Cube's own page (see above), although Aleph does not list it as write-capable.
  - Anaplan and Planful: read-only.
  - Workday Adaptive: preview, with production "scheduled October 16, 2026" per Aleph (not checked against Workday).
- **Jirav [3P]:**
  - Firm plans $50–150/client/mo.
  - Direct plans: Starter $10k/yr, Pro $15k/yr.
- **Mosaic:** Now HiBob "Bob Finance" [3P].
- **Abacum, Drivetrain, Datarails:** About $20k–60k/yr [3P, Metapraxis]. Drivetrain's pricing page returned 429 [UNVERIFIED].
- **Lesson:** Enterprise buyers now expect MCP, agents and audit trails. Finio can bring those patterns down-market.

### 2.22 AI-in-spreadsheet tools: the real "competitor" for many founders
- **Wall Street Prep ranking, 2026-06-29 [3P]:**
  - Shortcut 5.9, Claude (Opus 4.6, Excel add-in) 5.5, Copilot (Agent Mode, GPT-5) 4.4, ChatGPT 5.2 2.5.
  - Analyst benchmarks: top 9.4, mid 7.9, low 6.4.
  - Failures: hallucinated historicals that still summed to correct subtotals (Shortcut and Claude; Claude's persisted on a retry), hardcodes (Claude and ChatGPT), plugs (most tools), and no circularity, incorrect debt and incorrect share counts (all four). Versions tested: Shortcut v7.4, Claude Opus 4.6, Copilot Agent Mode (GPT-5), ChatGPT 5.2 (verified 2026-10-20: https://www.wallstreetprep.com/knowledge/ranking-the-best-ai-tools-for-financial-modeling-2026/, updated 2026-06-29).
  - Their verdict: good for "0 → 60%", and risky end-to-end.
- **Shortcut [V]:**
  - Excel add-in, web, Windows desktop agent and CLI; SOC 2 Type II and on-prem options.
  - Claims 76% vs Claude for Excel 66% vs Copilot 59% on its own 20-task evaluation, 3 runs per task, July 2026 (vendor-reported; verified as stated on https://www.shortcut.ai/ on 2026-10-20). Also claims $5.09 vs $8.17 cost per completed task vs Claude for Excel.
  - Targets hedge funds, PE, banks and FP&A teams.
- **Claude for Excel (corrected 2026-10-20):** Announced 2025-10-27 "in beta as a research preview for Max, Enterprise, and Teams users" (https://www.anthropic.com/news/advancing-claude-for-financial-services). As of 2026-10-20 the product page says it is "generally available on all paid Claude plans", which includes Pro (https://claude.com/claude-in-excel). The "opened to Pro in Jan 2026" date is UNVERIFIED.
- **Implication for Finio:** The founder's own Claude will soon build a "60% model" in Excel for free. **Finio must win on the remaining 40%:**
  - Guaranteed integrity (balancing, cash tie-out, tax rules).
  - Vertical templates and benchmarks (BD salaries, hospital bed-occupancy norms).
  - Persistence, versioning and collaboration.
  - Lender and investor-grade outputs.
  - Actuals.
  - And being the **system Claude talks to** through MCP, instead of Claude improvising in a spreadsheet.

### 2.23 Excel template marketplaces (the hospital persona's current alternative)
- **eFinancialModels:**
  - Hospital models: outpatient and inpatient pricing by department, diagnostics and pharmacy pricing.
  - A 10-year bottom-up hospital model with DCF and IRR; free protected version and paid editable version.
  - Self-described 500+ (or 7,000+) models [3P].
- **FinModelsLab:** Hospital Financial Model in the Hospital Bundle, $109 (list $149) (verified 2026-10-20 on financialmodelslab.com; note the cited URL is the *Hospital Marketing Mix* product page, which shows the bundle price).
- **Sharpsheets:** Nursing home, orthopedic clinic and medical clinic templates at $119 (list $179) [3P] (UNVERIFIED: sharpsheets.io returned 403 on 2026-10-20).
- **Eloquens and Wall Street Prep templates:** Status not verified this run [UNVERIFIED].
- **Lesson:** Hospital investors currently buy a $100–150 spreadsheet or hire a consultant. A **guided, validated hospital model inside a SaaS** (with BD defaults and lender-format output) has no direct competitor.

---

## 3. Feature parity matrix (84 features × 16 columns)

**Columns:**
- LP = LivePlan
- UM = Upmetrics
- IB = IdeaBuddy
- BX = Brixx
- PG = PlanGuru
- FT = Fathom
- FL = Float
- CW = Clockwork
- FC = Forecastr
- ARI = cfo.ai Ari
- CB = Cube (upmarket reference)
- VS = Visible
- CK = Cake Equity
- HR = Hemrock/Foresight
- XL = Excel + AI agent (Claude for Excel / Shortcut / Copilot)
- PoC = current Finio PoC

**Cell legend:**

| Code | Meaning |
|---|---|
| **Y** | Verified on the vendor page |
| **Y?** | Believed present [UNVERIFIED] |
| **P** | Partial or limited |
| **N** | Not offered or not marketed |
| **?** | Unknown |
| **–** | Not applicable to that product category |

The last column gives the classification (section 4).

### 3.1 Modeling core
| # | Feature | LP | UM | IB | BX | PG | FT | FL | CW | FC | ARI | CB | VS | CK | HR | XL | PoC | Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Guided step-by-step wizard | Y | Y | Y | Y | P | N | N | P | P | N | N | – | – | N | N | N | TABLE-STAKES (plan tools) |
| 2 | Industry templates / sample plans | Y (550+) | Y? | Y | Y | ? | N | N | Y (firm lib) | P | N | ? | – | – | Y | N | P (healthtech only) | TABLE-STAKES |
| 3 | Driver-based assumptions | P | P | P | Y? | Y | Y | P | Y? | Y | Y | Y | – | – | Y | Y | Y (hard-wired) | TABLE-STAKES |
| 4 | Custom drivers / user-defined formulas | P? | ? | N? | P? | Y | Y? | N? | ? | Y | Y | Y | P | – | Y | Y | N | COMMON |
| 5 | Spreadsheet-grid editing | N | N | N | N | Y | N | N | ? | Y? | Y | Y | N | – | Y | Y | N | COMMON |
| 6 | Visual timeline / component toggles | N | N | N | Y | N | N | P? | N | N | N | N | – | – | N | N | N | DIFFERENTIATOR |
| 7 | Horizon at least 5 years | Y? | Y | ? | Y (10, top tier) | Y (10) | Y | N (36 mo) | Y | Y? | ? | Y | – | – | Y? | Y | Y (5) | TABLE-STAKES |
| 8 | Monthly granularity | Y | Y | Y? | Y | Y | Y | Y (+weekly) | Y (+weekly) | Y | Y | Y | – | – | Y | Y | Y | TABLE-STAKES |
| 9 | Multiple revenue-stream types (unit, subscription, billable, etc.) | Y | Y | Y? | Y | Y | Y | P | Y? | Y | Y | Y | – | – | Y | Y | P (fixed streams) | TABLE-STAKES |
| 10 | Headcount / personnel planning | Y | Y | Y? | Y | Y | Y? | P | Y | Y | Y | Y | – | – | Y | Y | Y (phased team) | TABLE-STAKES |
| 11 | Loans / debt / financing schedule | Y | Y? | Y? | Y | Y | Y? | P | ? | Y | ? | Y | – | – | Y? | P | P (equity only) | TABLE-STAKES |
| 12 | Fixed assets and depreciation | Y | Y? | ? | Y | Y | Y? | N | ? | Y? | ? | Y | – | – | Y? | P | N | TABLE-STAKES |
| 13 | Tax: income tax and VAT/GST/sales tax | Y | Y? | ? | Y | Y | Y? | P | ? | Y? | ? | Y | – | – | ? | P | N | TABLE-STAKES |
| 14 | Multi-entity consolidation | N | N | N | N? | Y | Y | Y (Scale) | Y | P (CFO tier) | ? | Y | – | – | N | P | N | ENTERPRISE-ONLY |
| 15 | Multi-currency modeling | P (local currency symbol only, verified 2026-10-20) | ? | ? | Y | ? | Y | ? | ? | ? | ? | Y (Gold/add-on) | – | P | ? | Y | P (display toggle) | COMMON |
| 16 | Goal seek / solve-for | N? | N? | N? | N? | ? | ? | N? | ? | ? | Y? (agent) | ? | – | – | N | Y | N | DIFFERENTIATOR |

### 3.2 Financial statements and integrity
| # | Feature | LP | UM | IB | BX | PG | FT | FL | CW | FC | ARI | CB | VS | CK | HR | XL | PoC | Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 17 | P&L | Y | Y | Y | Y | Y | Y | P | Y | Y | Y | Y | N | N | Y | Y | Y | TABLE-STAKES |
| 18 | Balance sheet | Y | Y | ? | Y | Y | Y | N | Y | Y | Y? | Y | N | N | Y | Y | Y | TABLE-STAKES |
| 19 | Cash-flow statement | Y | Y | Y? | Y | Y | Y | Y | Y | Y | Y | Y | N | N | Y | Y | Y | TABLE-STAKES |
| 20 | Automatic balancing / integrity checks shown to the user | ? | ? | ? | ? | Y (auto-solved CF) | Y (3-way) | – | Y? | ? | ? | ? | – | – | ? | N (WSP: plugs) | ? | DIFFERENTIATOR (if made visible) |
| 21 | Short-term cash (13/52-week) | N | N | N | N | N | ? | Y | Y | N | ? | Y? | – | – | N | P | N | COMMON |
| 22 | Ratios and KPI library | Y | Y? | ? | ? | Y | Y | P | Y | Y | Y | Y | Y | – | Y | P | Y | TABLE-STAKES |

### 3.3 Startup and SaaS metrics, equity
| # | Feature | LP | UM | IB | BX | PG | FT | FL | CW | FC | ARI | CB | VS | CK | HR | XL | PoC | Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 23 | MRR/ARR and MRR waterfall | N | N? | N | N | N | P? | N | ? | Y? | Y? | Y? | Y | – | Y? | P | Y | COMMON (startup tools) |
| 24 | Churn / cohort analysis | N | N | N | N | N | N | N | ? | Y? | ? | Y? | P | – | ? | P | Y | DIFFERENTIATOR (SMB tier) |
| 25 | Unit economics (LTV, CAC, payback) | N | N | N | N | N | P | N | ? | Y | ? | Y | Y? | – | Y? | P | Y | COMMON (startup tools) |
| 26 | Burn and runway | P | P | P | P (cash warnings) | P | Y | Y | Y | Y | Y | Y | Y? | – | Y | P | Y | TABLE-STAKES |
| 27 | Cap table | N | N | N | N | N | N | N | N | N | N | N | N | Y | Y | N | Y | DIFFERENTIATOR (inside a model) |
| 28 | Round / dilution / SAFE modeling | N | N | N | N | N | N | N | N | P | N | N | N | Y | Y | P | Y | DIFFERENTIATOR |
| 29 | Valuation (DCF, business valuation, exit waterfall) | N? | N? | N | N | Y | N | N | N | N? | N | ? | N | P (409A) | Y | Y | ? | COMMON |

### 3.4 Scenarios and analysis
| # | Feature | LP | UM | IB | BX | PG | FT | FL | CW | FC | ARI | CB | VS | CK | HR | XL | PoC | Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 30 | Named scenarios (base/best/worst) | Y (10) | Y | ? | Y | Y | Y | Y (8) | Y | Y | Y | Y | – | – | Y? | Y | Y (3) | TABLE-STAKES |
| 31 | Side-by-side scenario/plan comparison | ? | ? | ? | Y | ? | ? | Y? | ? | ? | ? | Y | – | – | ? | P | Y | COMMON |
| 32 | Sensitivity / tornado | N? | N? | N | N | N? | N? | N | ? | ? | ? | ? | – | – | ? | P | Y | DIFFERENTIATOR |
| 33 | Monte Carlo / ranges | N | N | N | N | N | N | N | N | N | N | ? | – | – | N | P | N | DIFFERENTIATOR (ex-Causal) |
| 34 | Toggle components on/off for what-if | N | N | N | Y | N | N | Y? | N | N | N | N | – | – | N | N | N | DIFFERENTIATOR |

### 3.5 Actuals and integrations
| # | Feature | LP | UM | IB | BX | PG | FT | FL | CW | FC | ARI | CB | VS | CK | HR | XL | PoC | Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 35 | QuickBooks | Y | Y? | N? | N | Y | Y | Y | Y | Y | Y | Y | ? | – | N | N | N | TABLE-STAKES (global) |
| 36 | Xero | Y | Y? | N? | Y | Y | Y | Y | Y | Y? | ? | Y | ? | – | N | N | N | TABLE-STAKES (global) |
| 37 | Other ledgers (MYOB, FreeAgent, NetSuite, Sage, Zoho) | N | ? | N | N | N | Y | Y? | N | ? | Y (NetSuite) | Y | – | – | N | N | N | COMMON |
| 38 | Bank feeds | N | N | N | N | N | N | via ledger | N | N | Y | ? | – | – | N | N | N | COMMON (startup) |
| 39 | Payroll / HRIS | N | N | N | N | N | N | N | Y | ? | Y | Y | – | Y? | N | N | N | COMMON |
| 40 | Billing (Stripe/Paddle) | N | N | N | N | N | N | N | N | Y (Growth) | Y | Y? | ? | – | N | N | N | COMMON (SaaS) |
| 41 | CRM (HubSpot/Salesforce) | N | N | N | N | N | N | N | N | Y (Growth) | Y | Y | Y? | – | N | N | N | ENTERPRISE-ONLY in SMB |
| 42 | Excel / Google Sheets / CSV import | Y | ? | ? | ? | Y | Y | ? | Y | Y | Y | Y | Y | Y | Y | Y | N | TABLE-STAKES |
| 43 | Budget vs actual / variance | Y | Y | ? | P | Y | Y | Y? | Y | Y | Y | Y | Y (Growth) | – | ? | P | N | TABLE-STAKES |
| 44 | Rolling reforecast from actuals | P | ? | N | Y | Y? | Y | Y | Y? | Y | Y | Y | – | – | ? | P | N | COMMON |

### 3.6 Collaboration
| # | Feature | LP | UM | IB | BX | PG | FT | FL | CW | FC | ARI | CB | VS | CK | HR | XL | PoC | Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 45 | Multi-user workspace | Y | Y? | Y (1 collab, free) | Y | P (+$25/user) | Y | Y | Y | Y | ? | Y | Y | Y | Y? | P | N | TABLE-STAKES |
| 46 | Roles and permissions (viewer/editor/admin) | Y | ? | ? | Y | ? | Y? | ? | Y (class-level) | ? | ? | Y | Y | Y | ? | P | N | TABLE-STAKES |
| 47 | Comments / annotations | Y | ? | ? | ? | ? | Y? | ? | ? | ? | ? | Y? | ? | ? | ? | Y | N | COMMON |
| 48 | Version history / snapshots / audit of changes | ? | ? | ? | ? | Y (archive budget) | ? | ? | Y (audit log, firm Growth) | ? | ? | Y? | ? | ? | ? | P | N | COMMON → must-have for AI edits |
| 49 | Unlimited users included | N | ? | N | Y | N | Y (Portfolio) | Y | ? | ? | ? | ? | Y (Core+) | N | ? | – | – | COMMON |

### 3.7 Reporting, documents and sharing
| # | Feature | LP | UM | IB | BX | PG | FT | FL | CW | FC | ARI | CB | VS | CK | HR | XL | PoC | Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 50 | Interactive dashboards / charts | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | P | Y | TABLE-STAKES |
| 51 | PDF export | Y | Y? | Y | Y | Y | Y | Y? | Y? | ? | ? | Y | Y? | Y? | ? | P | N | TABLE-STAKES |
| 52 | Excel export | Y (CSV) | Y? | Y | Y | Y | Y | Y? | ? | ? | ? | Y | ? | Y? | Y | Y | P (CSV) | TABLE-STAKES |
| 53 | Pitch deck / PPT from the model | Y | Y? | ? | N | N | N | N | P (board templates) | P (CFO tier) | Y | ? | – | – | N | P | Y (23 slides) | COMMON |
| 54 | Business-plan document writer | Y | Y | Y | N | N | N | N | N | N | N | N | – | – | N | N | N | TABLE-STAKES (plan tools) |
| 55 | Share live read-only link | Y? | ? | Y | Y? | Y? | Y? | ? | Y? | ? | ? | Y | Y | Y | Y | N | N | COMMON |
| 56 | Board / management report packs | Y (AI) | ? | N | P | Y | Y | P | Y | Y | Y | Y | Y? | – | ? | P | P | COMMON |
| 57 | Investor updates | N | N | N | N | N | N | N | N | P | P | N | Y | Y? | N | N | N | DIFFERENTIATOR (adjacent) |
| 58 | White-label / advisor branding | N | ? | Y | N | ? | Y | ? | Y (firm Scale) | – | N | ? | Y (own domain) | – | ? | – | N | COMMON (channel) |
| 59 | Industry benchmarks | Y (1,000+ industries) | ? | ? | ? | N | Y (client ranking) | N | ? | ? | ? | ? | ? | Y (equity) | ? | N | P (BD case studies) | DIFFERENTIATOR |

### 3.8 AI
| # | Feature | LP | UM | IB | BX | PG | FT | FL | CW | FC | ARI | CB | VS | CK | HR | XL | PoC | Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 60 | AI writing assistant (narrative) | Y | Y | Y | N | N | N | N | N | N | Y | Y? | ? | – | N | Y | N | TABLE-STAKES (plan tools, 2026) |
| 61 | AI generates the model / forecast from a prompt | Y (conversation, Team) | Y (baseline) | P | N | N | N | N | Y? | P (Vibe beta) | Y | Y (Planner) | N | N | N | Y | N | COMMON (2026) |
| 62 | AI chat Q&A over the model ("explain this number") | P | Y | P | N | N | N | ? | Y (Mira) | Y | Y | Y | Y? | Y | Y | Y | N | COMMON (2026) |
| 63 | AI report commentary with traceable numbers | Y (auto analysis) | ? | N | N | N | Y | ? | Y (briefings) | ? | Y | Y | ? | – | N | P | N | COMMON |
| 64 | AI anomaly detection / proactive alerts | N | N | N | N | N | ? | ? | Y | Y | Y | Y | ? | – | N | N | N | DIFFERENTIATOR (SMB) |
| 65 | AI agent performs model edits (write actions) | P | P | N | N | N | N | N | P (Mira offers to save a scenario) | ? | Y | Y (MCP write, permission-gated, verified 2026-10-20) | N | ? | ? | Y (unsafe) | N | DIFFERENTIATOR |
| 66 | Voice input / push-to-talk command | N | N | N | N | N | N | N | N | N | ? | ? | N | N | N | N (OS-level only) | N | DIFFERENTIATOR (no one) |
| 67 | AI usage metering / credits | ? | ? | Y | – | – | – | – | ? | – | ? | ? | ? | ? | BYO-AI | per-seat | – | COMMON (packaging) |

### 3.9 API and MCP
| # | Feature | LP | UM | IB | BX | PG | FT | FL | CW | FC | ARI | CB | VS | CK | HR | XL | PoC | Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 68 | Public REST API | N | N | N | N | N | N | N (verified 2026-10-20) | N | N | ? (docs) | Y (add-on) | Y | ? | Y | – | N | COMMON (upmarket) |
| 69 | MCP server (read) | N | N | N | N | N | N | N (verified 2026-10-20) | N | N | Y (verified 2026-10-20) | Y | Y | Y | Y | (client) | N | DIFFERENTIATOR in SMB; TABLE-STAKES in enterprise |
| 70 | MCP write (agent can change plans) | N | N | N | N | N | N | N | N | N | Y? (docs: "work on your Model") | Y ("Use MCP (Write)" permission) | ? | N (query only described) | N (compute only) | – | N | DIFFERENTIATOR (Cube confirmed on vendor page; Vena claimed by Aleph but UNVERIFIED) |
| 71 | OAuth-scoped AI access / permission scoping | – | – | – | – | – | – | – | – | – | ? | Y | ? | Y ("scoped to exactly the access you allow") | ? | – | N | DIFFERENTIATOR |
| 72 | Zapier / webhooks | N? | N? | N? | N? | N? | N? | ? | N? | ? | ? | ? | Y | ? | ? | – | N | COMMON |
| 73 | Open source / self-host / bring-your-own-AI | N | N | N | N | N | N | N | N | N | N | N | N | N | Y | – | N | DIFFERENTIATOR (niche) |

### 3.10 Admin and security
| # | Feature | LP | UM | IB | BX | PG | FT | FL | CW | FC | ARI | CB | VS | CK | HR | XL | PoC | Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 74 | SSO (Google/Microsoft/SAML) | ? | ? | ? | ? | ? | ? | ? | Y (firm Growth) | ? | ? | Y? | ? | ? | ? | Y | N | ENTERPRISE-ONLY (SAML); Google login TABLE-STAKES |
| 75 | Audit log | ? | ? | ? | ? | ? | ? | ? | Y (firm Growth) | ? | ? | Y? | ? | ? | ? | ? | N | ENTERPRISE-ONLY → Finio must-have for AI |
| 76 | SOC 2 / security certification | ? | ? | ? | ? | ? | ? | ? | Y (Type 2) | ? | ? | Y? | ? | ? | ? | Y (Shortcut) | N | ENTERPRISE-ONLY |
| 77 | Data residency / on-prem | N | N | N | N | Desktop edition | N | N | N | N | N | ? | N | N | Y (self-host) | Y (Shortcut on-prem) | N | ENTERPRISE-ONLY |

### 3.11 Pricing and packaging
| # | Feature | LP | UM | IB | BX | PG | FT | FL | CW | FC | ARI | CB | VS | CK | HR | XL | PoC | Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 78 | Free tier | N | N | Y | N | N | N | N | N | N | N | N | Y | Y | Y (PWYW) | Y (limited) | Y (no accounts) | COMMON |
| 79 | Free trial | N (35-day refund) | N (15-day refund) | Y (15 d) | ? | Y | Y (14 d) | Y (14 d) | Y (14 d) | N | Y | N | – | – | – | – | – | TABLE-STAKES |
| 80 | Accountant / advisor multi-client plan | N | ? | N | Y (partner pricing) | Y | Y | Y (partner) | Y | N | Y (fractional CFO) | N | – | – | Y | – | N | COMMON |
| 81 | Human expert services add-on | Y ($30/mo) | N | N | N | Y (Launch) | N | Y (onboarding) | Y (Concierge) | Y (core) | N | Y | Y (support mgr) | Y (migration) | Y | – | N | COMMON |
| 82 | One-time purchase option | N | N | N | N | N | N | N | N | N | N | N | N | N | Y | – | – | DIFFERENTIATOR (ProjectionHub, Sturppy) |

### 3.12 Localization and vertical fit
| # | Feature | LP | UM | IB | BX | PG | FT | FL | CW | FC | ARI | CB | VS | CK | HR | XL | PoC | Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 83 | Non-English UI (e.g., Bangla) | ? | ? | ? | N? | N | N? | N | N | N | N | ? | N | N | N | Y (LLM) | N | DIFFERENTIATOR |
| 84 | BDT-native, BD tax/VAT and salary defaults | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | P (BDT, salaries, no tax) | DIFFERENTIATOR (unique) |
| 85 | Local payments (bKash/Nagad/SSLCommerz) | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | DIFFERENTIATOR (unique) |
| 86 | Healthcare / hospital / clinic template | ? | ? | ? | N | N | N | N | N | N | N | N | – | – | N | N | P (healthtech marketplace) | DIFFERENTIATOR (only Excel marketplaces) |
| 87 | Lender / bank-loan-ready format | Y (SBA) | Y? | ? | ? | ? | N | N | N | N | N | N | – | – | N | N | N | COMMON in US; DIFFERENTIATOR in BD |

**Coverage of the current PoC:**

| Status | Feature numbers | Count |
|---|---|---|
| Has | 3, 7, 8, 10, 17, 18, 19, 22, 23, 24, 25, 26, 27, 28, 30, 31, 32, 50, 53, 78 | 20 |
| Partial | 2, 9, 11, 15, 52, 56, 59, 84, 86 | 9 |
| Missing | Everything else | about 58 |

The missing items include most table stakes: 1, 12, 13, 35, 36, 42, 43, 45, 46, 51, 54, 60 and 79.

---

## 4. Feature classification summary

### 4.1 TABLE-STAKES. V1 cannot launch without these
1. User accounts with saved, multiple models/workspaces (implied by every product).
2. Guided onboarding wizard plus industry templates or sample plans (LivePlan, Upmetrics, IdeaBuddy, Brixx).
3. Integrated three statements: P&L, balance sheet, cash flow, monthly granularity, 5+ year horizon.
4. Revenue-stream types, headcount, opex, **assets and depreciation, loans/debt, equity funding, income tax and VAT**.
5. Named scenarios (at least 3; competitors offer 8–10).
6. Burn and runway, ratios and KPI library.
7. Budget vs. actual. Actuals import, at minimum from Excel/CSV, with QuickBooks and Xero for global users.
8. Dashboards and charts. **PDF and Excel export**.
9. Sharing with viewer/editor roles; multi-user.
10. AI writing assistant for plan narrative (2026 plan-tool baseline).
11. Free trial (14 days typical) or free tier; annual discount of 20–25%.

### 4.2 COMMON. Strongly expected by at least one Finio persona
- Custom drivers and formulas.
- Spreadsheet-like grid view.
- Side-by-side scenario comparison.
- Short-term cash forecast (13/52-week).
- MRR/ARR, unit economics.
- Valuation (DCF / exit waterfall).
- Comments, version history.
- Share links, board report packs, pitch deck.
- White-label and accountant multi-client plans.
- AI model generation from a prompt, AI Q&A over the model, AI commentary.
- Public API, Zapier/webhooks.
- Expert-service add-on.
- AI-credit metering.

### 4.3 DIFFERENTIATORS. Where Finio can win
- **MCP server with write capability, OAuth-scoped, from day zero.** No SMB *plan* tool (LivePlan, Upmetrics, Brixx, PlanGuru) has it. **Corrected 2026-10-20:** cfo.ai already ships an MCP server at $375+/mo, and Cube's MCP confirms permission-gated write-back on its own page. Vena's write capability is claimed only by a third party (UNVERIFIED). Finio's differentiation is therefore price tier plus localization plus write with diff/approve, not "first to MCP".
- **Agentic edits with diff/approve/undo and an audit log.** cfo.ai is moving here, and the Excel agents do it unsafely.
- **Push-to-talk voice commands.** Nobody has this.
- **Visible integrity proofs**: balance check, cash tie-out, "explain the trace" for every number. This answers the WSP-documented failure of AI agents.
- Timeline/component toggles (Brixx) and sensitivity/Monte Carlo (ex-Causal).
- **Cap table plus round modeling inside the operating model.**
- Investor updates.
- **Vertical templates (hospital, clinic, diagnostic center, pharmacy, healthtech SaaS)**.
- **Bangladesh localization** (BDT, Bangla, NBR VAT/tax, bKash/Nagad, BD benchmarks, bank-loan proposal format).

### 4.4 ENTERPRISE-ONLY. Defer past V1 unless cheap
- Multi-entity consolidation with eliminations (hospital groups will eventually need this, so plan the data model for it).
- SAML SSO.
- SOC 2.
- Data residency / on-prem.
- CRM and data-warehouse connectors.
- Class-level permissions.

---

## 5. Pricing benchmark (list prices, USD unless noted, as of 2026-10-20)

| Product | Entry price | Mid | Top / notes | Billing unit | Free tier / trial | Source |
|---|---|---|---|---|---|---|
| Upmetrics | "From $14/mo billed yearly" [V 2026-10-20]; $7/$9 Starter UNVERIFIED and contradicted by vendor headline | $14 / $19 Premium (AI) [3P] | $37 "Professional" per own blog | per account | 15-day money-back | [V headline] / [3P] |
| LivePlan | $15/mo annual / $20 monthly | $30 / $40 Premium | Team (price not shown); Expert +$30/mo | per company | 35-day money-back | [V] |
| IdeaBuddy | Free (1 idea, 10 AI requests) | Dreamer / Founder (not rendered) | White-label custom | per account | Free + 15-day trial | [V partial] |
| Brixx | $20/mo annual / $25 monthly (1 plan, 1 yr) | $40 / $50 (3 plans, 3 yrs) | $60 / $75 (5 plans, 10 yrs), +$5/plan | per account, unlimited users | ? | [V] |
| FinLoom | "from $4.99" | $49.99/mo finance module | – | per company | ? | [V own blog] |
| PlanGuru | $83/mo annual (1 entity, 1 user) | +$25/user | Advisor plans (quote) | per entity | Free trial | [3P]/[V] |
| Sturppy | $147 one-time (Founder) | $199/mo Agency | $899 one-time Premium (done-for-you) | per model | inconsistent | [3P] |
| Float | from £99/mo (Small Business) | Growth $215 / $265 | Scale $315 / $389, +£47–59/entity | per entity, unlimited users | 14-day trial | [V] |
| cfo.ai (Ari) | Startup $375/mo annual / $500 monthly (includes MCP server) | Growth $1,125 / $1,500 | Enterprise custom | per company | 14-day trial | [V] (corrected 2026-10-20: https://cfo.ai/pricing) |
| Fathom | Portfolio $67/mo for 100 cos | Pro $450/mo for 25 cos, +$17/co | Enterprise custom | per connected company | 14-day trial | [V] |
| Clockwork | Predict $599/mo annual / $749 monthly | Advance $799 / $999 | Ultimate $1,199 / $1,499; Concierge $30k+/yr; Firms $999–3,999/mo | per company (business); per firm | 14-day trial | [V] |
| Jirav | Firms $50–150/client/mo | Direct Starter $10k/yr | Pro $15k/yr | per client / per company | – | [3P] |
| Forecastr | $5,000/yr (with analyst) | $10,000/yr | CFO Services custom | per company | – | [V] |
| Fuel Finance | ~$1,199/mo | ~$2,399/mo | Custom | per company | demo | [3P] |
| Cube | quote (~$15k+/yr) | Silver (MCP) | Gold / Strategic | per entity / data | demo | [V tiers] / [3P $] |
| Visible.vc | Free | $59–129/mo annual | $199 / $249 Growth | per company | Free tier | [V] |
| Cake Equity | Free (5 stakeholders) | $1,000/yr (25) | $2,750/yr (40, MCP); Pro custom | per company + stakeholder overage | Free | [V] |
| Pulley (closing) | $1,200/yr (25) | $3,500/yr (40) | Enterprise | per company | – | [V] |
| Carta | Launch "free" up to 25 stakeholders / $1M raised | Build ~$5,988/yr? | quote | per company | conflicting | [3P, conflicting] |
| Hemrock / Foresight | Pay what you want (models) | $75–175 workshops | $395/hr; custom models $0.5k–10k | per item | Yes | [V] |
| ProjectionHub | Templates (one-time; listed "free" + paid) | ProjectionHub+ $499 lifetime | Services $150–3,500 | one-time | – | [V] |
| Excel hospital templates | ~$109 (FinModelsLab bundle) | $119 (Sharpsheets clinic) | eFinancialModels (varies) | one-time | free protected versions | [3P] |
| Claude for Excel / Copilot / Shortcut | bundled in AI subscriptions | Shortcut Teams | Enterprise | per seat | Shortcut "Start for free" | [V] / [3P] |

**Observations:**
- **Price bands:**
  - Plan tools cluster at **$14–40/mo**.
  - Actuals-connected forecasting at **$20–400/mo**.
  - AI-analyst FP&A at **$600–1,500/mo**.
  - Analyst-included services at **$5k–30k/yr**.
  - Accountant channels price per client/company: **$0.67–$150 per client per month**.
- **Packaging patterns worth copying:**
  - **Brixx** prices by number of plans and forecast horizon, with every feature in every tier and unlimited users. That is simple and honest.
  - **Fathom and Clockwork** price **per company, not per seat**. Seats suppress collaboration, and collaboration is what drives virality.
  - **IdeaBuddy** meters **AI credits**.
  - **Cake and Visible** offer a **free tier** with hard caps.
- **Bangladesh implication [analysis, not sourced]:**
  - USD $15–40/mo is a meaningful amount for a BD SME or student founder.
  - A credible ladder would be:
    - Free: 1 model, limited AI.
    - "Founder": about BDT 1,000–2,000/mo.
    - "Business": about BDT 4,000–8,000/mo, with actuals, team and lender pack.
    - "Advisor/Institution": multi-client or white-label for CA firms, banks, incubators and hospital developers, at about BDT 25k+/mo or annual contracts.
    - An international USD price list near LivePlan/Brixx levels ($19–49).
  - Validate this with the pricing workstream.

---

## 6. Lessons for a small Bangladesh-based team

### 6.1 Copy (strongly)
1. **LivePlan's end-to-end journey**: idea validation → guided plan → forecast → pitch/lender document → actuals and BvA → dashboard. The hospital group and the founder both follow this arc. It is the best map for Finio's information architecture.
2. **Brixx's component-timeline model and honest pricing.** A model is a set of components (a revenue line, a hire, a clinic opening, a loan) placed on a timeline and toggled on or off. This maps cleanly to AI commands and to MCP tools (`add_component`, `move_component`, `toggle_component`).
3. **Causal's named-driver formula graph** as the engine ("Beds × Occupancy × ALOS × Tariff"). LLMs can read, write and explain named variables reliably, but not A1 cell references.
4. **cfo.ai's "model layer designed for agents"** and **Cube's MCP** pattern (OAuth-scoped, "every answer traces to the source"). Implement Finio's API first, then expose the same command set to the in-app bot, voice and MCP, so that **one command bus** carries every change. This is consistent with the founder's "every change is AI-driven via API or MCP".
5. **Fathom's "commentary with full number visibility"** and **Clockwork's alerts**: AI narration that cites the exact drivers and line items it used.
6. **The accountant/advisor channel** (Fathom, Clockwork, PlanGuru, Jirav). In BD that means CA/CMA firms, bank SME desks, incubators/accelerators (e.g., Startup Bangladesh, BIDA programs) and hospital consultants. Build a multi-client "Advisor" workspace and white-label output early.
7. **Free tier with caps plus AI-credit metering** (IdeaBuddy, Visible, Cake). It controls LLM cost and drives top-of-funnel in a price-sensitive market.
8. **Full export (Excel with formulas, PDF, JSON) and an open API**. After Finmark's sunset and Pulley's shutdown, data portability is a selling point.
9. **Expert-review add-on** (LivePlan Expert $30/mo, Forecastr analysts). Offer "Finio Review by a Chartered Accountant" for loan and investor submissions.

### 6.2 Avoid
1. **Do not copy the dead products' positioning** ("startup financial model for fundraising" only). Its use is episodic and churn is high: Finmark, Pry and Runway are all gone. Anchor Finio in a **recurring job**: monthly actuals vs plan, cash, and investor or board updates.
2. **Do not let the LLM compute numbers.** WSP 2026 shows frontier agents hallucinate historicals and plug balance sheets. Finio's AI should emit **typed commands** (set driver, add component, create scenario) to a deterministic engine. The engine computes, validates (BS balances, cash ties out, no negative inventory, etc.) and shows a diff for approval. AI output that changes numbers must be undoable and logged.
3. **Do not build a legal cap-table system of record.** Pulley's failure shows that market is a consolidating, compliance-heavy niche. Keep cap table and rounds as *modeling* features with import.
4. **Do not chase US-centric integrations first** (QuickBooks, Xero, Stripe, Mercury) as the core BD value. Offer CSV/Excel import with smart mapping at V1, then the ledgers BD SMEs actually use. **Tally is widely used in South Asia [UNVERIFIED for BD share], so validate with users.** QuickBooks and Xero matter only for the international segment.
5. **Do not price per seat.** Price per workspace or company, with plan and horizon limits (Brixx, Fathom, Clockwork).
6. **Do not build enterprise features (consolidation with eliminations, SAML, SOC 2) for V1.** Design the data model for multi-entity so hospital groups can be supported later.
7. **Do not hard-wire one business model** (the PoC's main limitation, with 61 healthtech inputs). Competitors that serve "different users for different reasons" all use **templates over a generic engine**.

### 6.3 Closest "reference designs" for Finio, and why
| Rank | Reference | What to borrow | Why it fits Finio |
|---|---|---|---|
| 1 | **LivePlan** | Journey, guided wizard, sample library, lender/investor documents, BvA, pricing level | Same breadth of personas (new business, loan applicant, operator). Proves a $15–40/mo mass-market SaaS works for non-finance users |
| 2 | **Brixx** | Component-timeline UX, toggles, plan comparison, simple all-features packaging | Simplest modeling UX for non-finance users. Its objects map 1:1 to AI/MCP commands |
| 3 | **cfo.ai (Ari)** plus **Cube MCP** | Agent-first architecture, one live model, answers traced to source lines, OAuth MCP, proactive alerts | The founder's vision ("every change AI-driven, MCP from day zero") is what these two are converging on, but upmarket and US-only |
| 4 | **Causal (historical)** | Named-variable formula graph, ranges and Monte Carlo, published dashboards | Best engine abstraction for LLM read/write and explanation |
| 5 | **Fathom / Clockwork** | Accountant multi-client channel, AI commentary with visible numbers, white-label | Distribution strategy for BD (CA firms, banks, incubators) |
| 6 | **Visible / Cake / Hemrock** | Investor updates; MCP for adjacent data; open "tools for people and agents" | Shows MCP has reached small vendors; Finio can interoperate with them |

**Synthesis:** Finio = **LivePlan's journey + Brixx's UX + Causal's engine + cfo.ai's agent + Cube's MCP**, localized for Bangladesh and verticalized for healthcare. No single competitor combines these, and at the SMB price point none combines more than two.

### 6.4 What "follow the competitors" should mean for the founder
- **Follow for table stakes** (sections 4.1 and 4.2). These are proven and low-risk, and users will expect them without saying so.
- **Do not follow for strategy.** The startup-modeling incumbents are mostly being shut down, absorbed or turned into services. The **surviving direction** is AI agents operating a trustworthy model, connected to real data, distributed through advisors.
- **Lead where nobody is** (at the SMB price point; note that cfo.ai and Cube already ship MCP upmarket, per the fact-check log): write-capable MCP with scoped permissions, voice commands, visible integrity proofs, Bangla/BDT/NBR localization, and hospital/clinic/diagnostic templates with BD benchmarks.

### 6.5 Suggested V1 must-have list derived from this research (input to PRD)
1. Generic driver/component engine with three statements, tax/VAT, assets, debt and equity, plus automated integrity checks.
2. Template system:
   - Generic SMB, SaaS, marketplace, services, retail/e-com.
   - Hospital, clinic, diagnostic center, pharmacy.
   - BetterHealth healthtech (migrate the PoC as a template).
3. Guided wizard plus AI "describe your business" model generation. The AI fills the template through commands, and the user approves the diff.
4. Scenarios (unlimited or at least 10), comparison, sensitivity; cap table and rounds; SaaS metrics (from the PoC).
5. Actuals: CSV/Excel import with AI column mapping; BvA; reforecast.
6. Outputs:
   - PDF/Excel/PPT.
   - Business-plan narrative (AI-written).
   - Bank-loan proposal pack (BD format).
   - Investor one-pager, share link.
7. Collaboration: workspaces, roles, comments, version history, audit log of every human or AI change.
8. AI surface:
   - In-app Finio bot (chat).
   - Push-to-talk voice (Option/Alt), with Bangla and English speech.
   - Explain-any-number.
   - Proactive alerts.
9. Open surface: public REST API plus a **remote MCP server (OAuth, read + write tools, dry-run/preview mode)**, documented for Claude and other clients.
10. Packaging: free tier, per-workspace pricing, AI credits, Advisor/white-label tier, bKash/Nagad/card billing, BDT and USD price lists.

---

## 7. Sources (all accessed 2026-10-20)

**Vendor pages (primary):**
- LivePlan pricing: https://www.liveplan.com/pricing ; features: https://www.liveplan.com/features
- Upmetrics pricing: https://upmetrics.co/pricing ; AI tools blog: https://upmetrics.co/blog/best-ai-financial-modeling-software-tools
- IdeaBuddy pricing: https://ideabuddy.com/pricing
- Brixx: https://www.brixx.com/ ; pricing: https://www.brixx.com/pricing/
- PlanGuru: https://www.planguru.com/
- ProjectionHub: https://www.projectionhub.com/ ; pricing: https://www.projectionhub.com/pricing
- Forecastr pricing: https://forecastr.com/pricing (redirect from forecastr.co)
- Finmark redirect: https://finmark.com → 301 https://www.bill.com/
- Causal redirect: https://causal.app → 301 https://www.lucanet.com/en/solutions/extended-planning-and-analysis/
- Pry redirect: https://pry.co → 301 https://brex.com/
- cfo.ai (Ari): https://cfo.ai
- runway.com (now Runway AI video): https://runway.com/pricing
- Fathom pricing: https://www.fathomhq.com/pricing
- Float pricing: https://floatapp.com/pricing/
- Fuel Finance pricing: https://fuelfinance.me/pricing
- Clockwork pricing: https://www.clockwork.ai/pricing
- Hemrock (Foresight redirect): https://foresight.is → https://www.hemrock.com/
- Visible pricing: https://visible.vc/pricing/
- Pulley pricing (shutdown banner): https://pulley.com/pricing
- Cake Equity pricing: https://www.cakeequity.com/pricing ; Cake Intelligence: https://www.cakeequity.com/cake-intelligence
- Cube pricing: https://www.cubesoftware.com/pricing ; Cube MCP: https://www.cubesoftware.com/surfaces/mcp
- Shortcut: https://www.shortcut.ai/

**Third-party (secondary):**
- Aleph, "MCP for finance teams" (Oct 2026): https://www.getaleph.com/answers/mcp-guide-finance-teams
- Aleph, Runway alternatives: https://www.getaleph.com/answers/runway-alternatives-financial-planning
- Wall Street Prep, "Ranking the Best AI Tools for Financial Modeling (2026)", updated 2026-06-29: https://www.wallstreetprep.com/knowledge/ranking-the-best-ai-tools-for-financial-modeling-2026/
- Metapraxis, Finmark alternatives (sunset 2026-04-01): https://metapraxis.com/finmark-alternatives
- FinLoom, Finmark shut down (2026-04-21): https://www.finloom.io/blog/finmark-shut-down-alternative.html
- BILL press release, Finmark acquisition completed: https://www.bill.com/press-release/bill-completes-acquisition-of-finmark ; Finmark FAQ: https://help.finmark.com/en/articles/6711419-bill-acquisition-of-finmark-faq
- Lucanet/Causal: https://en.wikipedia.org/wiki/LucaNet ; https://businesscloud.co.uk/news/german-cfo-tech-firm-swoops-for-causal/ ; https://www.dlapiper.com/en-gb/news/2024/11/dla-piper-advises-lucanet-on-acquisition-of-financial-planning-and-analysis-platform-causal
- Brex/Pry: https://thepaypers.com/fintech/news/brex-acquires-pry-in-usd-90-mln-deal
- Runway → cfo.ai: https://siliconangle.com/?p=837986 ; https://yespress.io/products/runway-financial.md ; https://techcrunch.com/2023/07/17/runway-lands-27-5m-to-streamline-financial-planning-for-businesses
- HiBob/Mosaic: https://www.hibob.com/news/hibob-acquires-financial-planning-and-analysis-platform-mosaic-expanding-capabilities-to-empower-people-first-cfos/ ; https://www.mosaic.tech/post/mosaic-acquired-by-hibob
- Pulley shutdown coverage: https://eqvista.com/pulley-shutdown-key-date-data/ ; https://runtimewire.com/article/pulley-shuts-down-carta-customer-migration ; https://www.startupresearcher.com/news/pulley-shuts-down-as-carta-takes-its-cap-table-customers
- Carta pricing (conflicting third-party): https://costbench.com/software/equity-management/carta/ ; https://capterra.com/p/220278/Carta/pricing/
- Float third-party pricing (outdated list): https://www.capterra.com/p/226486/Float-Cash-Flow/
- PlanGuru third-party pricing: https://www.capterra.com/p/90928/PlanGuru/pricing/ ; https://www.trustradius.com/products/planguru
- Jirav pricing: https://pricingsaas.com/companies/jirav ; https://eightx.co/blog/compare/how-much-does-jirav-cost
- Sturppy: https://www.capterra.ca/software/1014406/sturppy ; https://softwarefinder.com/accounting-software/sturppy
- Fuel Finance third-party: https://zoftwarehub.com/products/fuel/zoftware-analysis
- Clockwork help center: https://intercom.help/clockwork/en/articles/15851733-billing-plans-pricing
- Fathom AI Commentary Writer: https://www.fathomhq.com/author/ellie-nicholls
- QuickBooks MCP (Intuit open source) write-ups: https://auditfriendly.co/answers/quickbooks-mcp-server-ai-agents ; https://www.codewords.ai/blog/quickbooks-mcp
- Claude for Excel: https://www.financealliance.io/claude-in-excel-for-finance/
- Hospital/clinic templates: https://www.efinancialmodels.com/downloads/general-hospital-financial-model-421290/ ; https://financialmodelslab.com/products/hospital-marketing-mix ; https://sharpsheets.io/templates/clinic-financial-model/

**Not verified this run (re-check before external use):**
- Carta official pricing (403).
- Drivetrain pricing (429).
- ~~Float AI/MCP page (404).~~ Resolved 2026-10-20: /ai-info-page is an LLM briefing page, no MCP or API.
- Upmetrics full tier table.
- IdeaBuddy paid prices.
- Float ownership. (Fathom resolved 2026-10-20: footer credits The Access Group.)
- Eloquens and Wall Street Prep template store status.
- LivePlan multi-currency and healthcare sample plans.
- Whether any of LivePlan, Upmetrics, Brixx, Fathom or Clockwork have an undocumented API or MCP.
- Tally's share among BD SMEs.
- Identity of "Kept".

---

## Fact-check log

**Checked by:** a skeptical fact-checker on 2026-10-20, working against primary sources where possible.
**Method:** Each claim was re-fetched from the vendor's own page (pricing, docs, press release) or checked with an HTTP HEAD request for redirects. **Limit:** the shared web-search budget for this workflow ran out before this pass started. No search engine was used. Every check below is a direct fetch of a known URL, so claims whose primary page was blocked (403/404) are marked unverifiable rather than re-searched.

| # | Claim (as originally written) | Verdict | Correction / note | Source (accessed 2026-10-20) |
|---|---|---|---|---|
| 1 | finmark.com 301-redirects to bill.com | Confirmed | – | `curl -I https://finmark.com` → 301 `https://www.bill.com:443/` |
| 2 | Finmark sunset 2026-04-01; data inaccessible after | Confirmed (third party) | BILL's own notice was not retrieved; Metapraxis quotes it | https://metapraxis.com/finmark-alternatives |
| 3 | BILL completed the Finmark acquisition 2022-11-16 | Confirmed | – | https://www.bill.com/press-release/bill-completes-acquisition-of-finmark |
| 4 | pry.co 301 → brex.com; Brex bought Pry Apr 2022 for ~$90M | Confirmed (redirect primary; price third party) | The "10-person team" detail is not in the cited article (UNVERIFIED) | `curl -I https://pry.co`; https://thepaypers.com/fintech/news/brex-acquires-pry-in-usd-90-mln-deal (dated 2022-04-20) |
| 5 | causal.app 301 → Lucanet xP&A; acquired 2024; "demo-only" page; Modeler Agent | Confirmed with a minor correction | The page is sales-led (demo, contact sales, webinar, brochure), not strictly "demo-only". The Modeler Agent is confirmed | `curl -I https://causal.app`; https://www.lucanet.com/en/solutions/extended-planning-and-analysis/ ; DLA Piper notice dated 2024-11-20 |
| 6 | Runway Financial pivoted and rebranded as cfo.ai / Ari in Sep 2026 | Confirmed | SiliconANGLE, updated 2026-09-10. The engine is called "Reambase" there and "REAM" on cfo.ai | https://siliconangle.com/?p=837986 ; https://cfo.ai |
| 7 | runway.com now belongs to Runway AI (video), with a "Runway MCP" | Confirmed | – | https://runway.com/pricing |
| 8 | cfo.ai pricing: Startup $295/mo, Growth $1,000/mo | **Corrected** | Startup **$375/mo annual ($500 monthly)**, Growth **$1,125/mo annual ($1,500 monthly)**, Enterprise custom, 14-day trial | https://cfo.ai/pricing |
| 9 | cfo.ai: "MCP not mentioned" (matrix: "?") | **Corrected** | **cfo.ai has an MCP server** (in the Startup plan). Docs say Claude Code and Codex "can work on your Model through the cfo.ai MCP server". The executive summary, matrix rows 69/70 and section 4.3 were updated | https://cfo.ai/pricing ; https://docs.cfo.ai |
| 10 | Pulley shuts down 2026-12-08; data access to 2027-01-31; Carta migration | Confirmed | 2027-01-31 now confirmed by Pulley's own FAQ, not just third parties. Pulley pricing is honored for the first year on Carta | https://pulley.com/pricing ; https://pulley.com/ ; https://pulley2025.pulley.com/guides/faq-what-is-happening-with-pulleys-shutdown |
| 11 | Pulley last prices: Startup $1,200/yr (25 stakeholders), Growth $3,500/yr (40) | Confirmed | – | https://pulley.com/pricing |
| 12 | Forecastr: Essentials $5k/yr, Growth $10k/yr, CFO custom, AI chatbot, Vibe Modeling beta "in November" | Confirmed | Essentials explicitly includes a "dedicated financial analyst". The beta announcement gives no year | https://forecastr.com/pricing |
| 13 | Mosaic acquired by HiBob, announced 2025-02-13, now "Bob Finance" | Partly corrected | Date confirmed on HiBob's release. The name "Bob Finance" does **not** appear there (UNVERIFIED). mosaic.tech now 301-redirects to hibob.com/blog | hibob.com press release (URL in section 7) |
| 14 | LivePlan: Standard $20 / $15 annual; Premium $40 / $30; Team unpriced; Expert $30/mo; 35-day money-back; no trial; no API/MCP | Confirmed | – | https://www.liveplan.com/pricing |
| 15 | LivePlan currency selection "believed to exist" | Corrected / clarified | The features page says it "supports your local currency symbol" (display only, not multi-currency) | https://www.liveplan.com/features |
| 16 | Upmetrics: Starter $9 ($7 annual), Premium $19 ($14 annual) | **Corrected / unverifiable** | The vendor's own headline is "from $14/month billed yearly". That contradicts a $7 annual Starter. Price floor changed from $7 to $14 in the summary and tables | https://upmetrics.co/pricing |
| 17 | Brixx: $25/$50/$75 monthly, $20/$40/$60 annual; 1/3/5 plans; 1/3/10-year horizon; unlimited users; no AI | Confirmed | Extra Enterprise plans $5/mo ($4 annual) | https://www.brixx.com/pricing/ |
| 18 | Fathom: Pro $450/mo for 25 cos (+$17), Portfolio $67/mo for 100, 14-day trial, Commentary Writer, no API/MCP; ownership UNVERIFIED | Confirmed; ownership **resolved** | Footer reads "© 2026 The Access Group and Fathom" | https://www.fathomhq.com/pricing |
| 19 | Float: Growth £199/£159 ($265/$215), Scale £295/£235 ($389/$315), from £99 Small Business, 14-day trial; "Float for AI" page 404 | Confirmed; AI page **resolved** | "Float for AI" (/ai-info-page) is an LLM briefing page. No MCP, no API, no AI assistant | https://floatapp.com/pricing/ ; https://floatapp.com/ai-info-page |
| 20 | Clockwork: Predict $599/$749 … Growth firm $3,999/$4,799; Mira; 14-day trial; SOC 2; no API/MCP | Confirmed with a correction | The 14-day trial applies to **business plans only**. Firm plans have no trial. No MCP/API on the homepage either | https://www.clockwork.ai/pricing ; https://www.clockwork.ai/ |
| 21 | Cube: MCP on Silver+; OAuth; Claude/ChatGPT/Copilot; traceable answers; write unknown ("?") | **Corrected** | **Write-back confirmed**: "publish a reforecast back to Cube, gated by the Use MCP (Write) permission", audit-logged and undoable. Tier conflict: the pricing page puts MCP under Silver, while the MCP page says "generally available to all Cube customers" | https://www.cubesoftware.com/pricing ; https://www.cubesoftware.com/surfaces/mcp |
| 22 | Aleph: Vena MCP is read **and write**; "only Vena confirmed" write | **Corrected / unverifiable** | Aleph (third party, Oct 2026) does say so, but Vena's own 2026-10-06 release describes only read access. Cube, not Vena, is the vendor-confirmed write example | https://www.getaleph.com/answers/mcp-guide-finance-teams ; https://www.venasolutions.com/newsroom/vena-advances-finance-ai-with-new-analytics-agent-and-expanded-mcp-capabilities |
| 23 | Visible.vc: free to $249/mo; MCP server, tier unclear | Confirmed | MCP Server and AI Inbox are listed for Base/Core/Growth. Starter is ambiguous | https://visible.vc/pricing/ |
| 24 | Cake Equity: Free (5) / Build $1,000/yr (25) / Team $2,750/yr (40, MCP) / Pro custom; Bangladesh not listed | Confirmed, with caveat | The Cake Intelligence page tags its MCP "Open Access" section "Coming soon!" while the nav says "Live". Only querying is described (read) | https://www.cakeequity.com/pricing ; https://www.cakeequity.com/cake-intelligence |
| 25 | Hemrock (ex-Foresight): foresight.is → hemrock.com; API + MCP; pay-what-you-want; workshops $75–175; $395/hr | Confirmed | The MCP is a compute/guidance server (13 tools; 10 free calcs, then $20/yr for 6,000). It does not edit stored user models | `curl -I https://foresight.is`; https://www.hemrock.com/ ; https://www.hemrock.com/mcp |
| 26 | WSP 2026 ranking: Shortcut 5.9, Claude 5.5, Copilot 4.4, ChatGPT 5.2 2.5; analysts 9.4/7.9/6.4; all failures in every tool | Scores confirmed; failure attribution **corrected** | Hallucinated historicals: Shortcut and Claude. Hardcoding: Claude and ChatGPT. No circularity and wrong debt: all four. Updated 2026-06-29 | https://www.wallstreetprep.com/knowledge/ranking-the-best-ai-tools-for-financial-modeling-2026/ |
| 27 | Shortcut: Excel add-in, web, Windows desktop, CLI; SOC 2 Type II; on-prem; 76% vs 66% vs 59% | Confirmed (vendor-reported benchmark) | 20 tasks × 3 runs, July 2026 | https://www.shortcut.ai/ |
| 28 | Claude for Excel: research preview Oct 2025, opened to Pro Jan 2026 | Partly corrected | Announced 2025-10-27 as a beta research preview for Max, Enterprise and Teams. Now "generally available on all paid Claude plans". The Jan 2026 Pro date is UNVERIFIED | https://www.anthropic.com/news/advancing-claude-for-financial-services ; https://claude.com/claude-in-excel |
| 29 | ProjectionHub pivoted to templates and services: ProjectionHub+ $499 lifetime; services $150–$3,500 | Confirmed | – | https://www.projectionhub.com/pricing |
| 30 | FinModelsLab hospital model ~$109 (list $149); Sharpsheets clinic $119 (list $179) | FinModelsLab confirmed; Sharpsheets unverifiable | FinModelsLab: the Hospital Bundle is $109 (list $149). Sharpsheets returned 403 | https://financialmodelslab.com/products/hospital-marketing-mix ; sharpsheets.io (403) |
| 31 | Runway raised $27.5M in 2023 | Confirmed | Series A, 2023-07-17, led by Initialized; $33.5M total | https://techcrunch.com/2023/07/17/runway-lands-27-5m-to-streamline-financial-planning-for-businesses |
| 32 | PlanGuru: 20+ methods, 10-year horizon, QB/Xero/Excel, free trial, no AI | Confirmed | Prices are not on the homepage, so the $83/$99 figures remain [3P] | https://www.planguru.com/ |

**Still unverifiable after this pass:** Carta pricing (403), eFinancialModels hospital model (403), Sharpsheets (403), IdeaBuddy paid prices (not rendered), Upmetrics tier table, the "Bob Finance" product name, Vena MCP write capability, cfo.ai MCP tool list and write scope, Jirav and Fuel Finance third-party prices, Drivetrain pricing.

**Net effect on conclusions:**
1. The claim that the SMB/startup tier "almost nobody has MCP" is weaker than first written. **cfo.ai, the closest AI-native competitor, ships an MCP server at $375/mo**, alongside Visible, Cake (possibly not GA) and Hemrock (compute only). Finio's MCP is a differentiator against plan tools (LivePlan, Upmetrics, Brixx, PlanGuru) and accountant tools (Fathom, Float, Clockwork), not against AI-native entrants.
2. **Cube, not Vena, is the vendor-confirmed model for permission-gated MCP write with audit and undo.** Use Cube's "separate read and write grants, audit-logged, undoable publishes" pattern as Finio's reference.
3. The low-end price floor is about **$14/mo** (Upmetrics headline), not $7.
4. The WSP accuracy finding still holds: every AI tool failed circularity and debt, and the best still scored below a low-tier analyst. The "deterministic engine" moat is unchanged.
