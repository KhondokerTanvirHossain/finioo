# Teardown: cfo.ai "Ari" (formerly Runway Financial)

> **Slug:** `cfo-ai-runway` · **Researched:** 2026-10-21 · **For:** the Finioo founder (engineer, not a finance person)
>
> **What this file adds to our earlier research.** `research/comp-fpa.md` §3.1, `research/comp-startup-smb.md` §2.11 and `research/comp-ai-native.md` §C1 already cover cfo.ai's positioning, pricing, integrations and the fact that its MCP server can write. This teardown goes one level down. It covers how the product is structured, how it calculates, what the workflow looks like screen by screen, and what Finioo's engine must copy. Facts already established there are repeated here only when the reasoning needs them.

---

## How to read the citations

Every source was accessed on **2026-10-21**. Short keys are used inline:

| Key | Source |
|---|---|
| **[P]** | cfo.ai pricing page: https://cfo.ai/pricing |
| **[H]** | cfo.ai homepage: https://cfo.ai |
| **[L]** | cfo.ai agent-format site file: https://cfo.ai/llms.txt |
| **[SK]** | cfo.ai agent setup skill: https://cfo.ai/skill.md |
| **[SA]** | SiliconANGLE, "Exclusive: Cfo.ai launches an agentic CFO for business founders", updated 2026-09-10: https://siliconangle.com/2026/09/10/exclusive-ai-finance-cfo-ai-launches-an-agentic-cfo-for-business-founders/ |
| **[B0]–[B4]** | cfo.ai blog: [B0] index https://cfo.ai/blog · [B1] https://cfo.ai/blog/finance-ai-agent (2026-09-20) · [B2] https://cfo.ai/blog/headcount-planning-template-build-a-plan-finance-backs (2026-04-06) · [B3] https://cfo.ai/blog/custom-metrics-without-the-spreadsheet-chaos (2025-09-30) · [B4] https://cfo.ai/blog/how-to-model-different-pricing-strategies-and-their-pl-impact (2026-04-22) |
| **[D: /path]** | A cfo.ai documentation page at `https://docs.cfo.ai/path`. The whole doc set (113 pages) was read from https://docs.cfo.ai/llms-full.txt, which carries each page's source URL. |
| **[R: /path]** | A legacy **Runway** documentation page at `https://docs.runway.com/path`. **docs.runway.com no longer resolves** (DNS lookup failed on 2026-10-21), so every [R] page was read from the Internet Archive's Markdown snapshot of 2026-05-20, for example https://web.archive.org/web/20260520003802/https://docs.runway.com/concepts/scenarios.md. 56 pages were retrieved. |
| **[RW-P] / [RW-M]** | Runway's old marketing pages, from Internet Archive snapshots: pricing as of 2026-02-19 (https://web.archive.org/web/20260219174208/https://runway.com/pricing) and the "Modeling" product page as of 2025-10-11 (https://web.archive.org/web/20251011042848/https://runway.com/product/modeling) |
| **[RW-I]** | Runway "Ambient Intelligence" waitlist page, snapshot 2025-08-15: https://web.archive.org/web/20250815084123/https://intelligence.runway.com/ (the live host no longer resolves) |
| **[G2]** | G2 AI summary page for Runway Financial: https://ai.g2.com/product/runway-financial |
| **[G2-p2]** | G2 reviews page 2: https://www.g2.com/products/runway-financial/reviews?page=2. **Direct fetch returned HTTP 403**, so these quotes come from search-engine snippets of that page. Treat them as lower confidence. |
| **[PH]** | Product Hunt reviews: https://www.producthunt.com/products/runway-financial/reviews |
| **[DR]** | Datarails, "Runway Financial: reviews, pros, cons & competitors", updated 2026-09-23: https://www.datarails.com/runway-financial-reviews-and-competitors/ (written by a competitor) |

"Not documented" means I searched the full cfo.ai doc set and the 56 archived Runway pages and found nothing. **UNVERIFIED** means a claim I could not confirm from a primary source.

---

## 1. In one paragraph

**cfo.ai** is a US AI-finance company that sells **Ari**, "your AI CFO": an AI agent that connects to a company's accounting system, payroll and other tools, builds **one live financial model of the company**, answers questions against it, and "speaks first when something needs attention" [L][H]. It is the same company as **Runway Financial** (founded 2020 by Siqi Chen and Arya Asemanfar). Runway was a driver-based planning tool for startup finance teams. It **rebranded to cfo.ai on 2026-09-10** and turned from a modeling tool into an agent [SA]. The runway.com domain now belongs to Runway, the AI-video company, and the old help site docs.runway.com is offline. The target user is **founders at any stage**: those with no finance team, those with a fractional CFO, and those with a finance team that is tired of rebuilding the spreadsheet [L]. **Price** [P]: Startup **$375/month billed annually or $500/month billed monthly**; Growth **$1,125/month annually or $1,500/month monthly**; Enterprise custom. Annual billing saves 25%. There is a 14-day free trial (a card is required), a "Launch Month · Your first model, free" banner, and AI credits that can be topped up. The price is **per workspace, not per user** [D: /concepts/plans-and-usage]. Note that the docs call the entry plan **"Starter"** while the pricing page calls it **"Startup"** [D: /reference/plans-and-billing][P]. **The pivot also changed the business model.** As late as February 2026, Runway sold **Core / Growth / Enterprise** tiers behind "Book a demo to unlock". It gave the reason "Publishing flat numbers would be misleading". Tiers were "based on the number and type of integrations", with "unlimited seats", and onboarding was handled by "a dedicated customer success manager" [RW-P]. cfo.ai moved to **published, self-serve, card-up-front pricing with metered AI usage**.

---

## 2. The value it adds

cfo.ai sells the outcome "you have a CFO" rather than "you have a modeling tool". From its own pages, the jobs it does are:

| Job the user hires it for | What the product does | Outcome it promises | Source |
|---|---|---|---|
| "I don't have a current model of my company" | Reads the ledger, payroll, CRM and billing, and builds Pages (P&L, cash, headcount) with formulas | "One live model of the company, rebuilt overnight off the close" | [L] |
| "How long does our cash last?" | Builds a monthly cash forecast from balance-sheet cash at Last close plus inflows and outflows. It names the first month cash drops below a minimum or zero | Cash runway, with the month it runs out | [D: /guides/forecast-cash] |
| "Can we afford to hire / cut / raise?" | Creates a **Scenario** (a branch of the plan), makes the change there, and compares it with **Main** | "Model the big bet, then take it" | [H][D: /guides/test-a-decision-in-a-scenario] |
| "Why did this number move?" | Traces a cell to its formula, its inputs and the source rows | "Find what moved, down to the invoice" | [H][D: /guides/ask-about-a-number] |
| "Board meeting next week" | Drafts a board deck or PDF from the Model | "Your board deck arrives, two weeks early" | [H][D: /guides/get-a-pdf-or-slides] |
| "Month-end review" | After the close: moves Last close, checks against the books, compares actuals with plan, explains variances | A repeatable monthly loop, which can be scheduled | [D: /guides/close-the-month] |
| "Tell me when something is wrong" | Scheduled **Triggers** and proactive alerts by email or Slack | "It messages you first when something moves" | [H][D: /concepts/automation] |
| "I want to use Claude or ChatGPT on my numbers" | An MCP server that lets outside AI tools read and change the Model as the user | Works in the tools the user already uses | [D: /agents/mcp-tools] |

**Its central accuracy promise** is that the language model does not do the arithmetic. "The math is always deterministic. Every figure is computed by cfo.ai's own calculation engine, built for financial modeling, and never by a language model. Each one prints its lineage back to the source line. Every write is undoable" [L]. The docs say the same thing: "Ari does not do the arithmetic. It writes formulas, and cfo.ai's calculation engine computes every number from them" [D: /concepts/how-cfoai-works]. Its blog puts the division of labour this way: "Language models are good at interpreting a request and explaining a result", while "arithmetic precision and input certainty are separate" [B1].

**What it replaces:** "a fractional CFO, an outsourced finance firm, or a finance hire, at a small fraction of what any of those cost" [L].

**What it explicitly does not do:** bookkeeping, posting back to QuickBooks or any other source, the month-end close itself, and preparing or filing tax or VAT returns [D: /concepts/working-with-ari]. "Ingestion is read-only, and nothing writes back to your ledger or your bank" [P].

---

## 3. Why people like it, and what they complain about

**Caveat on evidence.** cfo.ai/Ari is six weeks old. I found **no independent review of Ari** on G2, Capterra, Reddit or Product Hunt. Searches for "cfo.ai review" return only launch coverage. Every review below is about **Runway**, the predecessor product. G2 lists Runway Financial at **4.8/5 from 38 reviews** [G2]. No Capterra listing was found.

### What people liked (Runway era)

- **Speed to value.** "We were up and running within a matter of days, not months, a stark contrast to other tools I've used." Andrew Maher, Superhuman [PH].
- **A safe place for what-ifs.** "With Runway, we now have a sandbox where we can play around with different what-if scenarios." Derek Ou-Ponticelli [PH].
- **Interface and integrations.** A reviewer says Runway "provides a clean and intuitive interface for tracking our startup's cash flows in real time", and another that "the integration with Gusto and QBO makes it easy to pull in relevant data" [G2-p2, via search snippet].
- **Scenario modeling.** "The scenario modeling feature is especially useful for planning different growth decisions and understanding the total impact" [G2-p2, via search snippet].
- **Support.** G2's AI summary (August 2025) says reviewers praise "ease of integration with other systems, the user-friendly design" and responsive support [G2]. Runway assigned every customer a dedicated CXM (customer experience manager) [R: /get-started/introduction].

### What people complained about (Runway era)

- **Formulas are hard without help.** "Some formulas can be difficult to build or customize without support" (G2 AI summary) [G2].
- **Vocabulary.** A reviewer reports "a steep learning curve getting familiar with the terminology (drivers vs dimensions)" [G2-p2, via search snippet]. This matters for Finioo. Even trained finance users found "driver", "dimension", "segment" and "database" confusing.
- **Setup effort.** "The setup process can be challenging, especially when integrating multiple financial tools" [G2-p2, via search snippet].
- **Stability.** "The product can be unstable at times" [G2].
- **Not enough AI (2025).** Reviewers said "the platform lacks AI-generated suggestions or automation for forecasting or analysis" [G2]. This is the gap the 2026 pivot to Ari addresses.
- **Small review base and short track record.** "Runway is quite new and has an untested track record of long term success" [DR]. That source is a competitor.

### What the founder and early users say about Ari (vendor-selected, not independent)

- Garry Tan, CEO of Y Combinator: "cfo.ai is the truth. If you want to know what the heck your company is spending on and if it is driving to ROI..." [H]
- Nirav Suraiya, FP&A leader: "It basically got to the same recommendations that I had gotten to with Claude in like a month in almost 30 minutes." [H]
- Siqi Chen, CEO, on why they rebuilt: "The problem is structural. Spreadsheets were designed around how humans see and work, not how LLMs work." And: "A chatbot waits for you to ask it something, but that's not how a CFO works." [SA]

**Read-across for Finioo:** the Runway-era praise is for scenarios and integrations. The complaints are about jargon, hand-written formulas and setup. Ari's answer is to let the AI write the formulas and do the setup, while keeping the structured engine underneath. That is the same bet Finioo is making.

---

## 4. The workflow, step by step

### 4.0 Flow diagram

```mermaid
flowchart TD
    A[Sign up at app.cfo.ai<br/>Google / Microsoft / email code] --> B[Choose plan, add card<br/>14-day trial starts]
    B --> C[Welcome chat: Ari researches the company,<br/>shows a brief + starting card]
    C -->|My business: describe it| D1[Ari builds Model from text;<br/>every guess labeled 'assumption']
    C -->|Upload an existing model| D2[Ari reads workbook, shows plan card,<br/>rebuilds tabs as Pages]
    C -->|Connect my data| D3[OAuth to QuickBooks / Xero / NetSuite / Rillet;<br/>first load minutes to hours]
    C -->|Something hypothetical| D4[Sample business, labeled as sample]
    D1 & D2 & D3 & D4 --> E[Plan card: assumptions listed → Build it]
    E --> F[Pages appear in sidebar:<br/>Table blocks + Canvas blocks]
    F --> G[Check a number: Mention cell in chat →<br/>formula, inputs, source rows]
    G --> H[Change an assumption<br/>by typing or asking Ari]
    H --> I[Version history: Undo / Restore]
    F --> J[Scenario: branch of Main → compare → merge or delete]
    F --> K[Monthly loop: refresh → move Last close →<br/>tie to books → BvA → update assumptions]
    K --> L[Share link / Excel export / PDF or deck from Ari]
    K --> M[Automate: Skill + Trigger → email / Slack]
    F --> N[Outside AI tools via MCP: same Model, same undo]
```

### 4.1 Sign-up

- **What the user sees:** app.cfo.ai with **Continue with Google**, **Sign in with Microsoft**, or work email plus a six-digit code [D: /tutorials/first-model].
- **What they do:** choose a plan, select **Start free trial**, and add a card. "Nothing is charged until the trial ends." The card is needed "to confirm you're a real person". One trial per workspace [D: /reference/plans-and-billing].
- **What the product does:** creates a **workspace** (the company's home, holding one Model) and opens a chat named **Welcome**. Ari runs company research and shows "a short brief about your company" [D: /tutorials/first-model].

### 4.2 First run and onboarding

- **What the user sees:** a starting card, **"Where would you like to start?"**, with **My business**, **Something hypothetical** and **Other…**. After **My business** it asks **"What should I work from?"**, with three tabs: describe it, upload an existing model, or connect your books [D: /tutorials/first-model][D: /reference/chat].
- **What they type:** for example, "We sell [an annual software subscription] to [small accounting firms] for about [$6,000 a year]. Last month revenue was about [$80,000]. We have [9] employees and about [$1.2 million] in the bank. Build a 12-month model so I can see how long our cash lasts." "You do not need exact numbers. Ari labels every number you did not give it as an assumption" [D: /tutorials/first-model].
- **What the product does:** for a large build, Ari first shows a **plan card**: "what it will create and the assumptions it will use". The user edits it and presses **Build it**. The approval is saved in the chat as "Build it — with these selected assumptions:" [D: /guides/approve-ari-actions]. Ari's steps collect in an **Activity** group, and Pages appear in the sidebar one at a time. Ari runs on the server, so the user can close the tab [D: /concepts/working-with-ari].
- **The documented "first 15 minutes" loop:** build → trace a number you know → change an assumption ("hire two more engineers…") → **undo it from Version history** [D: /tutorials/first-model]. Then a five-day "first week": build out the forecast, build a shareable Page, test a decision in a Scenario, ask Ari to "review my Model without changing it", and schedule a weekly Trigger [D: /tutorials/first-week].

### 4.3 Building the model

There are three ways to build, and the user can mix them on the same Page [D: /concepts/how-cfoai-works]:

1. **Ask Ari** (the main path). Ari writes Variables, Dimensions, formulas and Pages. The docs teach a prompt style: "name the decision, the period, and the detail you need, fence off what must not move" [D: /guides/get-better-answers].
2. **By hand.** Add a **Table block**, type a row name (this creates a **Variable**), segment it by a **Dimension**, and write a formula in the formula editor [D: /guides/build-a-table][D: /tutorials/first-table-by-hand].
3. **Import a spreadsheet.** "Each tab you are importing becomes a Page with the same name." Copies of one layout (one tab per product) become one Variable segmented by a Dimension. Case-selector tabs become Scenarios. Lookup tables become Dimension mappings. Macro outputs arrive as values. "Ari keeps the source's forecasting method. If it thinks another method fits better, it proposes the change instead of making it silently" [D: /guides/import-a-spreadsheet-model]. An optional built-in Skill, **Model migration tie-out**, builds a reconciliation Page against the old workbook [D: /guides/turn-on-built-in-skills].

The forecast guide gives Ari a **menu of forecast methods** by revenue type (see §6.4).

### 4.4 Inputs and assumptions

- **An assumption is just a Variable**: "Price, churn rate, average salary, and conversion rate are inputs rather than results, but they are values you can change, compare, and use in formulas. When Ari estimates a value you did not give it, it labels that value as an assumption" [D: /concepts/variables-and-dimensions].
- **Provenance is queryable.** "Which numbers in this forecast are assumptions, and where did each one come from?" Ari lists each one with its source: "your books, something you told it, research, or its own estimate" [D: /guides/build-a-forecast].
- **Your numbers outrank Ari's.** "A number you typed, imported, or agreed to is part of your plan. Ari changes it only when you ask for the change or agree to it. A number Ari produces is a proposal until you have seen it." When two inputs disagree, Ari "shows you both with its recommendation and keeps your plan until you choose" [D: /concepts/working-with-ari].
- **Typed values are overrides.** A typed number is saved as "that cell's own formula" and shown with a dashed underline [D: /concepts/formulas].

### 4.5 Outputs and reports

- **Pages** hold **Table blocks** (calculated grids), **Canvas blocks** (custom charts and interactive visuals that Ari writes as code) and **Text blocks** [D: /concepts/pages-and-blocks].
- **Three statements:** "Build a P&L, balance sheet, and cash flow statement that tie together." Ari maps each ledger account to a reporting line, adds a **balance check**, and checks that the cash-flow statement ties to balance-sheet cash [D: /guides/build-financial-statements].
- **Dashboards:** "Build a KPI dashboard Page with monthly burn, cash balance, and months of cash runway…". There are also Canvas templates such as **KPI scorecard**, **Cash balance**, **Budget variance table** and **Executive summary** [D: /guides/build-a-dashboard].
- **Export:** **Download spreadsheet** exports Pages to Excel "with live formulas". There is no PDF button; the user asks Ari for a PDF, board deck or Word document [D: /guides/download-a-spreadsheet][D: /guides/get-a-pdf-or-slides].
- **Sliders never change the model.** "A slider previews; it never changes the Model" [D: /tutorials/first-week].

### 4.6 Actuals and the monthly loop

- **Connections** refresh once a day in a nightly run from 02:00 UTC. There is no "Sync now" button; the user asks Ari. A CSV upload never refreshes [D: /reference/imported-data].
- **Last close** is the month-end boundary. It **"does not move on its own"**: "closing a month is your decision, and a month whose books are still open would otherwise show partial numbers as Actuals" [D: /concepts/actuals-and-forecast].
- **The documented routine** [D: /guides/close-the-month]:
  1. "Refresh QuickBooks and tell me when the import has finished."
  2. "We finished closing September. Set Last close to September 30, 2026."
  3. "Compare September's Actuals with QuickBooks and list every account that differs."
  4. "Compare last month's Actuals with the Forecast and explain the three biggest differences."
  5. "Update the assumptions behind those differences… Show me each change."
  6. "Review the Board summary Page. Flag any number that looks stale or inconsistent." Then share, export, or save a **Snapshot**.
  - The routine can be scheduled: "On the 5th of every month at 9 AM, move Last close to the end of the previous month, compare… and email me the three biggest differences."
- **Before the close:** the built-in **Flash report** Skill reads the current month "with actuals, committed spend, and estimates kept apart", and builds it "in a Scenario of its own" [D: /guides/turn-on-built-in-skills].

### 4.7 Scenarios

- **Create:** "Create a Scenario called Hire two engineers in Q1. Add two engineers at $150,000 a year each starting in January, and compare cash and cash runway with Main." By hand: Scenario picker → **Create scenario** [D: /guides/test-a-decision-in-a-scenario].
- **Compare:** the table header's **Compare** shows other Scenarios or earlier periods, with **Value**, **Variance** and **Variance %** [D: /guides/compare-scenarios].
- **Adopt:** **Merge** lists "every change the Scenario holds, across the whole Model", then deletes the Scenario. A merge can be undone [D: /guides/merge-a-scenario].
- **Freeze:** a **Snapshot** pins a plan, for example the board-approved budget, so later syncs and edits do not reach it [D: /concepts/scenarios].
- Full mechanics are in §5.3.

### 4.8 Sharing and collaboration

- **Every workspace member is an administrator.** "There is no view-only role, no editor role, no per-person access to single Pages, and no user groups" [D: /concepts/sharing-and-access].
- **Read-only access is a share link** to chosen Pages, in **one Scenario**. It needs no sign-in, can have a password, never allows editing, and never expires until turned off. Choosing a Snapshot as the Scenario freezes the numbers for the reader [D: /concepts/sharing-and-access].
- **Chats are private** to the person who started them and cannot be shared [D: /concepts/sharing-and-access].
- **No cell comments.** "cfo.ai has no comments on cells" [D: /reference/glossary]. Runway had cell and block comments with @-mentions [R: /guides/sharing/comments]. This is a regression.
- **Runway's richer permissions are gone.** Runway had four roles (**Admin, Manager, Member, Guest**), per-page access levels, and **data anonymization** for salaries [R: /guides/sharing/permissions][R: /guides/sharing/data-anonymization]. cfo.ai dropped all of this in favour of "everyone is admin, outsiders get a link".

### 4.9 AI features

| Feature | What it does | Source |
|---|---|---|
| **Ari chat** (web and Slack DMs) | Reads the Model, the open Page and mentioned cells; builds Variables, formulas and Pages. In Slack it works in Main unless another Scenario is named | [D: /concepts/working-with-ari][D: /guides/use-ari-in-slack] |
| **Mentions** | Right-click → **Mention cell in chat** (⌘L) pins Ari to an exact cell, row, table or Page | [D: /guides/ask-about-a-number] |
| **Plan card and question forms** | Before large builds, Ari lists the assumptions and waits for **Build it** | [D: /guides/approve-ari-actions] |
| **Memory** | Private and workspace-shared facts. A definition that should calculate, such as churn, "belongs in the Model as a Variable with a formula" | [D: /concepts/ari-memory][D: /guides/teach-ari] |
| **Skills** | Saved procedures Ari follows when a request matches. Built-ins (Model audit, Flash report, Model migration tie-out) and four sample Skills | [D: /concepts/automation][D: /reference/sample-skills] |
| **Triggers** | Scheduled prompts that run unattended. A run "makes a reasonable assumption, keeps going, and states the assumption"; merges and outside emails wait for a human | [D: /concepts/automation] |
| **Guides** | Saved walkthroughs that spotlight cells or blocks for a board member | [D: /guides/create-a-guide] |
| **Canvas blocks** | Ari writes custom React-style visuals; `validate_code_blocks` renders them in a browser to catch errors | [D: /agents/canvas-blocks] |
| **MCP server** | `https://api.cfo.ai/mcp`, OAuth, **36 tools**, read and write; rate limit 60 calls per minute per tool | [D: /agents/mcp-tools] |
| **Outside services** | Ari can call other MCP servers and APIs (for example Mercury) under **allow / ask / deny** policies | [L][D: /guides/give-ari-another-service] |
| **Model audit** | "Check that the formulas, mappings, and statements hold together, that the Model ties to your ledger and bank, and what is still typed in or estimated" | [D: /guides/turn-on-built-in-skills] |

**How Ari's AI evolved from Runway's.** In 2025, Runway's AI was a waitlisted add-on called **Ambient Intelligence**. Its pitch: "Today's AI is disconnected. It's a tool that has to be switched on". Ambient Intelligence instead "automatically highlights deviations from forecasts, explains terms, and surfaces deep insights". It had three features [RW-I]:
- **Driver Explanations:** "Hover over terms like 'Gross Margin' or 'Burn' to see easy-to-understand descriptions based on your model".
- **BvA Variance:** "automatically analyzes your Budgets vs. Actuals and highlights variances".
- **Scenario Comparisons:** "proactively summarizes differences between your different scenarios".

The product page also advertised a beta "AI analyst" [RW-M]. In all of this, the AI *commented on* a human-built model. Ari *builds and edits* the model. The "speaks first" idea survived the pivot; the human-only authoring did not.

**When Ari asks first and when it does not:** "Ari does not ask before each change to the Model, because every change is recorded and can be undone. It asks first before things it cannot take back, such as an email to someone other than you or a change to who can see your data" [D: /concepts/working-with-ari]. **AI usage** is metered per workspace. When it runs out, "Ari stops at its next step… Nothing is lost" [D: /concepts/plans-and-usage].

---

## 5. The concepts and data model

### 5.1 cfo.ai's vocabulary (current product)

| Term (exact product name) | What it is | Spreadsheet analogy |
|---|---|---|
| **Workspace** | A company's home: one Model, Pages, Scenarios, connections, team | The file |
| **Model** | "Your company's shared financial model: its Variables, Dimensions, formulas, and Scenarios." One per workspace | The whole workbook's logic |
| **Variable** | "A named line of your Model, such as Revenue, Headcount, Cash, or Price, with one value for each period and each item it is broken down by." Type: number, text, date, or true/false | A row |
| **Dimension** | "A list of categories that breaks Variables down, such as Department, Region, Product, or Date" | Department or region columns |
| **Dimension item** | One entry, such as Sales in Department | A category value |
| **Segment** | "A slice of a Variable named by one or more Dimension items" | A sub-row |
| **Address** | "A Variable, an item from each of its Dimensions, and a period", such as Revenue for Sales in March 2026 | A cell reference like B7 |
| **Formula** | An **expression** plus a **scope** (where it applies) plus, optionally, a **formula range** (Actuals or Forecast) | A cell formula |
| **Override** | A value typed into one cell, saved as that cell's own formula | A hard-coded cell |
| **Dimension mapping** | "A one-way lookup that assigns each item of one Dimension to an item of another, such as GL accounts to P&L lines", with an optional **catch-all** | VLOOKUP table |
| **Last close** | "The end of the last period whose books you have closed." Splits **Actuals** from **Forecast** | The actuals/forecast divider column |
| **Time rollup** | A Variable's rule for quarters and years: **SUM**, **LAST** or **AVERAGE** | SUM vs end-of-period |
| **Aggregation** | How imported rows in one period combine: Sum or Last | SUMIFS vs latest value |
| **Main** | "The Scenario that holds your plan" | The base case |
| **Scenario** | "A branch of your Model where you can try a different plan" | A copy of the file |
| **Snapshot** | "A copy of Main or a Scenario pinned to one moment in its history" | "Budget_FINAL_v3.xlsx" |
| **Version history** | "The record of every change to the Model, yours and Ari's" | (none) |
| **Page / Table block / Canvas block / Text block** | Reports built from blocks; Pages "do not hold copies of numbers" | Report tabs |
| **Connection, Saved query, Sync setup** | Data sources and the queries that bring rows in | Data import |
| **Skill, Trigger, Guide** | Saved procedure, schedule, walkthrough | Macros, roughly |

Sources: [D: /reference/glossary][D: /concepts/variables-and-dimensions][D: /concepts/formulas][D: /concepts/scenarios].

**There are no built-in business objects.** cfo.ai has **no native "revenue stream", "employee", "loan", "asset", "funding round" or "cap table" objects.** Everything is a Variable and a Dimension, and Ari builds structures from them. Payroll is "Payroll broken down by Department, not separate Engineering Payroll and Sales Payroll Variables". A product line is "one new item in a Dimension" [D: /concepts/variables-and-dimensions]. The design rule Ari applies: "when the business adds one more department, product, or customer, what has to change? The right answer is one new item in a Dimension, plus one mapping row" [D: /concepts/variables-and-dimensions].

**Alternative futures are Scenarios, never Variables.** "A base case, an upside, and a downside never happen together, so adding them up answers nothing. Each one is a Scenario" [D: /concepts/variables-and-dimensions].

**The engine.** SiliconANGLE calls it **Reambase**, "a proprietary multidimensional calculation engine designed specifically to help AI agents navigate through spreadsheets". Instead of grid positions like B7, it assigns values by named dimensions such as Region, Month or Customer [SA]. The site calls it **REAM**: "a spreadsheet built for agents rather than for trained eyes, because a conventional spreadsheet is two-dimensional and written like code, and an agent cannot work in one" [L].

### 5.2 Runway's vocabulary (inherited, 2025 docs)

| Runway term | Meaning | What it became in cfo.ai |
|---|---|---|
| **Driver** | "A time series that tracks numerical or date-based values over time." Unsegmented (e.g. `Burn`, `Runway`) or segmented (e.g. `Amount [Account][Class]`). Types: Number, Date, **Attribute** | **Variable** |
| **Dimension / dimension value** | "A data type… used to categorize data" | **Dimension / Dimension item** |
| **Segment of a driver** | "A single portion of a segmented driver" | **Segment** |
| **Database** | "Where all your structured data lives—both integration-synced and manually created." Has **driver columns** with column-level **default formulas**, **Segment by** columns, and **Other columns** (metadata) | Saved queries plus Table blocks; no separate "database" object |
| **Model** | "Tables of related drivers", with **driver groups** and **Expand by Dimension** | Table block |
| **Lookup** | Mapping table, like VLOOKUP | **Dimension mapping** |
| **Page / blocks** | Driver table, chart, database, **plan timeline**, text/media blocks | Page with Table, Canvas and Text blocks |
| **Scenario / Main / draft scenario** | Versions of the model; Main is "your live, official model" | **Main / Scenario** (no drafts) |
| **Plan** | "Used to tag forecast overrides with real-world business context (e.g. hiring plans, initiatives, contracts)" | **Not found in cfo.ai docs** (the word "plan" now means the financial plan or the subscription) |
| **Last close** | "A global, manually adjusted setting" | **Last close**, now **per Scenario** |
| **Role / access level** | Admin, Manager, Member, Guest; Full, Edit, View, No access per page | Everyone is an administrator; share links |
| **KPI** | Drivers can be marked as KPIs, which then show on plan details | Not found in cfo.ai docs |

Sources: [R: /get-started/glossary][R: /concepts/drivers/drivers-basics][R: /concepts/models/models-basics][R: /concepts/plans][R: /concepts/scenarios][R: /concepts/last-close][R: /guides/sharing/permissions].

**The Runway P&L pattern is a stack of databases.** A P&L was built as a chain: "1. Root: Vendor + GL Account Name + Class → 2. Mid-level: GL Account Name + Class → 3. GL-Level: GL Account Name → 4. Reporting Category → 5. Summary: Parent Category". Each level's database used the previous one as its source with fewer segments, and a lookup mapped GL accounts to reporting categories [R: /guides/modeling/building-p-and-l]. cfo.ai replaced this with **one Variable plus a Dimension mapping** (Account → Reporting Line). "A new account in your books needs one new mapping row, not a new formula" [D: /concepts/dimension-mappings]. That is a big simplification and worth copying.

**Runway "Plans" were a nice idea that did not survive.** In Runway, any forecast change could be tagged with a **Plan**, such as "Q3 marketing push" or "Series A raise". One cell could carry several plans. Plans appeared on a draggable **Plan Timeline**. If a `+10` change was stretched from one month to two, "each month will apply a `+5`", while an `=` change "is repeated across all months" [R: /concepts/plans]. Untagged edits went to a "Default Plan". Future-dated employees were tagged automatically. I found no equivalent in cfo.ai's docs. Its nearest substitutes are Scenarios and version history.

### 5.3 How Main, Scenarios, Snapshots and undo work (both generations)

**cfo.ai (current)** [D: /concepts/scenarios][D: /guides/undo-changes][D: /guides/merge-a-scenario]:

```
            ┌──────────── nightly syncs land here ─────────────┐
            ▼                                                  │
   MAIN (the plan) ──branch──► Scenario "Hire 2 engineers"     │
     │  stores everything        stores ONLY the differences;  │
     │                           reads all else from Main      │
     │                           (incl. new Actuals) ◄─────────┘
     │                                │
     │◄──────── Merge (applies all diffs, deletes Scenario; undoable)
     │
     └──pin──► Snapshot "Board budget 2027" (no syncs, no edits from source reach it;
                                             still typeable; cannot merge/restore/undo)

   Version history (per Scenario): every write, by a person, Ari, or an MCP client
     • Undo   = reverse one change or batch; later changes to the SAME things are undone too (with a confirm dialog)
     • Restore = return the whole Scenario to a point; itself a recorded, undoable change
     • ⌘Z    = only your own edits in this browser tab
```

Key rules, quoted:
- "A Scenario branches from Main. It stores only what differs from Main… and reads everything else from there."
- "If you set a cell in a Scenario to the value it already inherits, nothing is saved, and the cell keeps following Main. To make a number hold still while Main moves, give the Scenario a different value."
- "Connected data is shared. A Scenario… never makes a private copy of an integration."
- "Each Scenario has its own Last close. A new Scenario follows Main's Last close until someone changes it in that Scenario" [D: /concepts/actuals-and-forecast].
- "A change a Scenario inherited from Main cannot be undone from inside the Scenario. Undo it in Main."
- MCP: `edit_history` offers `undo`, `redo` and `revert`. "Each operation returns its new changelog entry and the action that reverses it" [D: /agents/mcp-tools].
- Agent rule: "Writes apply to the live Model immediately… reverse a wrong change rather than patching over it" [D: /agent-instructions].

**Runway (legacy) differed in four useful ways** [R: /concepts/scenarios][R: /guides/modeling/bva]:
1. **Draft scenarios.** "To protect it from accidental changes, Runway automatically creates a draft scenario anytime you make data edits" in Main. The user then chose **Save draft as**, **Compare & merge** (Admins only), or **Discard draft**. View changes (filters, sorts, column widths) and integration settings applied directly to Main.
2. **"Pull updates from Main" switch.** Turning it off froze a scenario against Main's edits and integration syncs. This is how a budget was locked for budget-vs-actuals. cfo.ai split this into a separate Snapshot object.
3. **Per-scenario settings:** **Allow merging**, **Editing** disabled, **Who can view**.
4. **Last-writer-wins merges.** If Bob and Alice edit the same driver in separate scenarios, "when Alice later merges, her changes overwrite Bob's in the main scenario."

---

## 6. Formulas and calculation logic

This is the most important section for Finioo's engine. I quote the product's own wording where possible.

### 6.1 The formula language (cfo.ai)

**Names, not cells.** "A formula names Variables, not cells. There are no addresses such as `B7`" [D: /reference/formula-syntax]. Names with spaces use backticks: `` Revenue - `Cost of Goods Sold` ``. "A formula stores the Variable itself, not its name, so renaming a Variable updates every formula that uses it" [D: /reference/formula-syntax].

**Implicit address matching (the core idea).** "A plain name in a formula reads the other Variable at the same address as the cell being calculated. When cfo.ai calculates Revenue for Sales in March, `Headcount` in Revenue's formula reads Headcount for Sales in March" [D: /concepts/formulas]. So `` `Units Sold` * Price `` is written once and works for every department and month.

**Syntax table** [D: /reference/formula-syntax]:

| You write | Meaning |
|---|---|
| `Revenue[Department = "Sales"]` | Filter to one item; the other dimensions follow the cell |
| `Revenue[Department in {"Sales","Marketing"}]`, `[Department in any]`, `[... not in {...}]` | Sets |
| `Revenue[Department in any] where Revenue > 10000` | Conditional selection (`this.` refers to the cell being calculated) |
| `Revenue[-1]`, `Revenue[1]`, `Revenue[-12]` | Period offsets at the cell's own grain |
| `sum(Revenue[Date.Month in [-12]:[-1]])` | Relative date range |
| `sum(Revenue[Date.Month in startofyear([0]):[0]])` | Year to date |
| `` `Tax Rate`$ `` | **Absolute reference**: does not adjust to the row or period |
| `` `List Price`$[Plan = this.Plan] `` | Lookup (the cfo.ai replacement for VLOOKUP) |
| `Account.Bucket`, `sum(Amount[Bucket = "COGS"])` | Read through a Dimension mapping |
| `50%` | 0.5; `17 % 5` = 2 (remainder) |
| `null` | Empty value |

**Operator precedence:** parentheses and functions → unary minus → `^` → postfix `%` → `* / %` → `+ -` → comparisons → `in` → `not` → `and` → `or`. "`^` works from right to left, unlike in Excel: `2 ^ 3 ^ 2` is… 512." `and` and `or` short-circuit: "`false and` an error is false" [D: /reference/formula-syntax].

**Null rules:** "Arithmetic treats an empty value as 0: `null + 1` is 1. Dividing by an empty value is a division by zero… A comparison with an empty value, other than `= null`, is itself empty, so `if` takes its third argument" [D: /reference/formula-syntax].

**38 functions** [D: /reference/functions]: aggregation (`sum, product, average, min, max, count, first, last, median, stdev, var`), math (`abs, sqrt, ceiling, floor, round`), conditional (`if` with all three arguments required, `iferror`), date parts (`year, month, day, quarter, half, weekday, weeknum, isoweeknum`), truncation (`startofday … startofyear`), and date arithmetic (`dateadd, datedif, daysin, date, edate, eomonth`). Notes: `count` behaves "like Excel's COUNTA"; `stdev` and `var` are sample statistics (n−1).

**Deliberately absent** [D: /reference/functions]:
- **"No financial functions"** (no `NPV`, `IRR`, `PMT`): "Build the schedule with period formulas, such as a balance that reads `[-1]`, or ask Ari to calculate the figure."
- No `TODAY()` or `NOW()`: "A formula calculates for every period, and `Date.Month` is the period being calculated."
- No text functions and no `&` operator.
- `SUMIF` → filtered `sum`; `VLOOKUP` → bracket lookup or mapping; `SUMPRODUCT` → "A Variable for the product on each item, then a `sum`."

**Runway's older language** [R: /concepts/formulas/formulas-syntax][R: /concepts/formulas/functions-operators]. It was edited mostly through **formula pills** in a point-and-click editor rather than typed text. The function list overlapped, with a few differences:
- Runway had `coalesce`, `single` (an error unless exactly one value), `sumProduct`, `netWorkDays`, `dateSub`, `endOfMonth`, `roundDown`, and the context functions `thisMonth()`, `lastMonth()`, `thisQuarter()`, `thisYear()`, **`lastClose()`** and `daysInMonth()`.
- References defaulted to "**This month**", except that a driver referencing itself defaulted to "**Last month**" to avoid circular logic.
- Date-range options included "**Most recent value**" (the last non-null value) and "`<Driver> months ago`".
- "**This Segment**" did dynamic matching on the current row's dimensions.
- Runway had no financial functions either.

### 6.2 Which formula fills a cell (precedence)

**cfo.ai** [D: /concepts/formulas]:
> "When several formulas could fill a cell, cfo.ai uses the most specific one… 1. A value or formula typed into one cell wins in that cell. 2. A formula that names more Dimensions beats one that names fewer… 3. Among formulas that name the same Dimensions, one that applies to its own rows only beats one that also applies to the rows beneath it. 4. Then a formula for a named item beats one that covers every item… One item beats a list of items. 5. When two formulas are still tied, the one saved most recently wins."
>
> "Formulas that cfo.ai generates, such as the read of a connected column or the 0 for an empty cell, rank below every formula someone saved. A formula range, Actuals or Forecast, decides when a formula applies, not how it ranks."

**Uncovered cells:** "A cell that no formula covers and that holds no value reads a default that depends on the Variable's type: 0 for a number, and an empty value for text or a date" [D: /concepts/formulas].

**Odd edge case:** "A formula whose scope spans the months, shown as **All Months**…, but that is saved with no range applies in Actuals only" [D: /concepts/actuals-and-forecast].

**Runway (legacy) inheritance** [R: /concepts/databases/formulas-in-databases][R: /concepts/drivers/drivers-basics]:
- Actuals: "1. An explicitly set actuals formula for the driver 2. A default actuals formula set at the column level in the database 3. If no actuals formula is available, the driver falls back to its forecast formula."
- Forecast: "1. An explicitly set forecast formula… 2. A default forecast formula set at the column level… 3. If none is set, Runway uses the global default formula: `self * last month`" (written `self.last_month` on another page).
- Hardcodes: "Hardcoded values always take precedence over formulas—whether on the actuals or forecast side of the last close boundary" [R: /concepts/last-close].

**The difference matters.** Runway's default of "repeat last month" silently flat-lined a forecast. cfo.ai's default of 0 makes a gap visible, and Ari warns when moving Last close leaves Variables without a formula (it names up to 10) [D: /concepts/actuals-and-forecast].

### 6.3 Actuals, Forecast and Last close

- "Periods up to and including Last close are **Actuals**… Later periods are the **Forecast**." A new workspace starts with Last close at the end of the previous calendar month [D: /concepts/actuals-and-forecast].
- **Two formula ranges per Variable.** Example: Payroll reads the ledger in Actuals and uses `` Headcount * `Average Salary` `` in Forecast [D: /concepts/actuals-and-forecast].
- **Moving Last close rewrites nothing.** "No formula is rewritten; each formula range follows Last close wherever it moves… A forecast that grows from the last actual month now grows from February's actual instead of January's."
- **Opening balance trap.** "A formula that reads the previous month, such as `` `Cash Balance`[-1] + `Net Cash Flow` ``, starts from the last Actuals month, so that month needs a value" [D: /guides/actuals-and-forecast-formulas].
- **Run-rate presets.** In a Forecast formula, the preset **Last 3 months of actuals** means "the three months that end with the Last close month, the same months for every cell". So "a Forecast formula that averages Revenue with the Last 3 months of actuals filter reads a run rate: every Forecast month uses the average of the last three closed months" [D: /reference/formula-syntax]. Presets for 6 and 12 months, YTD and QTD also exist.
- **Calendar years only.** "cfo.ai has no fiscal-year setting. Quarters, half-years, and years always follow the calendar" [D: /concepts/actuals-and-forecast]. **This is a gap for Bangladesh**, whose fiscal year runs July to June.
- **Runway**: Last close was "a global, manually adjusted setting". It could be moved into the current month "to preview how actuals are progressing" or back "to load in a budget" [R: /concepts/last-close].

### 6.4 Revenue forecasting methods

cfo.ai's forecast guide lists the method Ari should use for each revenue type [D: /guides/build-a-forecast]:

| Revenue comes from | Method (quoted) |
|---|---|
| Subscriptions or ARR | "Customers by plan: opening customers, new customers, churn, renewals, and price" |
| A sales pipeline | "won deals in the month they closed, and open deals weighted by their probability in the month each is expected to close. Revenue then follows each contract's start date and terms" |
| Usage or transactions | "Volume times price" |
| Projects or services | "Projects or billable people times their rate" |
| A steady history | "A run rate or growth rate from your recent actuals" |

Costs: "Payroll follows headcount, hosting follows customers or usage, and a percentage of revenue fits only a cost that really moves with revenue." Ari also warns against growing from an unusual last month ("a one-time bill or a large refund"); the user can "start from an average instead".

**Subscription identities written out in the docs** [D: /reference/formula-syntax]:
```
`Ending Customers`     = `Beginning Customers` + `New Customers` - `Churned Customers`
`Subscription Revenue` = Customers * `Average Subscription Price`
```
**Churn rate example** [D: /guides/teach-ari]: "a Churn rate Variable calculated as lost customers divided by customers at the start of the month":
```
`Churn Rate` = `Churned Customers` / `Beginning Customers`
```
**Generic patterns** [D: /guides/write-a-formula]:
```
Gross profit        = Revenue - `Cost of Goods Sold`
Gross margin        = if(Revenue <> 0, (Revenue - `Cost of Goods Sold`) / Revenue, 0)
MoM change          = Revenue - Revenue[-1]
Growth rate         = iferror(Revenue / Revenue[-1] - 1, 0)
Same month last yr  = Revenue[-12]            (use [-4] on a quarterly row)
Running balance     = `Cash Balance`[-1] + `Net Cash Flow`
Total across dim    = sum(Revenue[Department in any])
Share of total      = iferror(Revenue / sum(Revenue[Department in any]), 0)
TTM                 = sum(Revenue[Date.Month in [-11]:[0]])
Trailing 3-mo avg   = average(Revenue[Date.Month in [-3]:[-1]])
YTD                 = sum(Revenue[Date.Month in startofyear([0]):[0]])
Per-item constant   = `Annual Salary`$[Employee = this.Employee] / 12
```

**Runway's revenue recognition recipe** for contracts [R: /guides/modeling/revenue-recognition]:
```
Contract End Date       = DateAdd(Contract Start Date, Contract Term, 'm')
Contract Term (months)  = DateDiff(Contract Start Date, Contract End Date, ...)
Monthly Recognized Rev  = sum(Contracts.Contract Value
                              where Contract Start Date.Month <= This month
                                and Contract End Date.Month  >  This month
                                and Segment = This Segment)
                          / Contract Term Length (Months)
Revenue (forecast)      = sum(Monthly Recognized Revenue [all customers, all contracts])
```
Check: "select all months of values and check whether count and sum… match the Contract Term Length and Contract Value." Runway's docs did not cover deferred revenue or billing timing in this recipe. cfo.ai's three-statement Skill lists the lines "Customer Prepayments Received", "Deferred Revenue Recognized", "Change in Deferred Revenue" and "Deferred Revenue Balance" [D: /reference/sample-skills], **but no formula for them is documented**.

**Seasonality** [R: /guides/modeling/seasonal-forecasting]:
- Seasonality factor (actuals) = "1 month's value of ARR… divided by the sum of the last rolling 12 months of ARR".
- Forecast factor = the factor for the **One Year Ago** month.
- Quarterly pattern: "80% of a quarter's quota in the last month and 10% in the other months", with `Quarter End = thisQuarter() + 2 months`.

**Cohorts** [R: /guides/modeling/cohorts]: build a Cohorts database with `Cohort Age` (months since start) and an Assumptions database keyed by **Cohort Age × Tier**. Each cohort's growth rate is looked up by its current age and tier with "This Segment". The worked formula appears only in a screenshot; **not documented as text**.

**Pricing changes** [B4]: the blog lists the drivers to move (conversion, ASP/ARPU/ACV, churn, expansion, support cost, billing timing) but gives **no formulas**. It cites one example: "a 5% discount drives 12% volume lift, but gross margin drops from 75% to 71%… revenue up 6.4%". That arithmetic is internally consistent: 0.95 × 1.12 = 1.064.

### 6.5 Headcount and payroll

**cfo.ai conventions Ari follows "unless you tell it otherwise"** [D: /guides/build-a-headcount-plan]:
- "A month's headcount counts everyone employed at any point in the month, so the start month and the termination month both count. If you report month-end headcount, say so."
- "Annual pay divided by twelve is a full month's pay, and a monthly rate is a month's pay as it stands. Partial months follow the employment dates."
- "Loaded cost, such as taxes and benefits, comes from the records when they have it. Otherwise it comes from an assumption Ari states in the Model."
- "An empty termination date means the person is still employed." Hourly pay "needs an hours assumption".
- Planned hires are "its own labeled row… kept separate from the people in your records." With no roster, Ari creates "Placeholder hire 1"-style employees that add up to the totals given.
- An HR roster field such as pay rate: "Each employee's latest value in each period. A period with no value carries the previous one forward, and an explicit zero replaces it" [D: /reference/imported-data].

**Headcount from capacity** (sample Skill) [D: /reference/sample-skills]:
```
`Headcount per Unit` [Department]  — input
`Headcount` [Department]      = `Headcount per Unit` * `Total Units`$[Date.Month = this.Date.Month]
`Average Salary` [Department] — input
`Personnel Cost` [Department] = `Headcount` * `Average Salary` / 12 * `Payroll Load Multiplier`
`Ratio Growth`                = `Ratio Growth`[-1] * `Ratio Decay`     // seeded positive, decay ~0.94
`Headcount per Unit` [Dept]   = `Headcount per Unit`[-1] * (1 + `Ratio Growth`$[Date.Month = this.Date.Month])
```
The rationale: "A monthly hiring rate compounds… a 7.7%/month rate that matches one year of real hiring yields 30,000 employees four years out." Diagnostics: revenue per employee, units per employee, support ratio per 100 units, profit per corporate employee. "Never let a bottom-up headcount plan sit beside a top-down labor percentage with no tie between them."

**Runway headcount and prorated salary** [R: /guides/modeling/headcount-planning][R: /guides/modeling/prorated-salaries]:
```
Headcount[Dept] = count(Employees
                        where Department = This Department
                          and Start date <= This Month
                          and Termination date >= This Month)

Prorated Monthly Salary =
  if(start date in this month,
       (dateDiff(Start Date, end of month, days) + 1) / daysInMonth() * Annual Salary / 12,
  if(termination date in this month,
       dateDiff(start of termination month, Termination Date, days) / daysInMonth() * Annual Salary / 12,
     Annual Salary / 12))
```
(The proration logic is reconstructed from the guide's step-by-step text; the exact formula is in a screenshot.)

**Legacy HRIS gating:** "Before the start date, any formulas for the row's fields evaluate to `NULL`", written as `if(thisMonth() < this.Start Date, [column's formula], NULL)` [R: /concepts/databases/hris-databases]. **As printed, that condition is inverted** (it returns the formula before the start date). It is probably a documentation error. Finioo should test this edge case explicitly.

**Burden %:** cfo.ai's blog says base-salary-only budgets are "short on true costs by 30 to 40%" and lists what "fully burdened cost" includes (payroll taxes, health benefits, equity, bonuses, software, equipment, overhead), but gives **no formula** [B2]. A sales ramp example: "25% productivity in month one, 50% in month two, 75% in month three" [B2].

**Commissions** [R: /guides/modeling/commissions]: `Commission Rate = if(DEAL_TYPE = "New Business", 8%, 3%)`; `Payout Date = dateAdd(Close Date, 90, days)`; and per-AE `Commissions = sum(Deals.Commissions Paid where Name = This Name)`.

**Quota and ramp** [R: /guides/modeling/quota-attainment]: annual quota by nested `IF` on seniority and market ("$1m… $500k… $200k"); `months_since_start = max(0, dateDiff(Start Date, this month))`; `monthly_quota = Annual Quota / 12 × ramp`, with "a 2-month cliff before AEs start closing deals and… 6 months to get fully ramped up"; `Bookings Capacity = monthly_quota × attainment %`. The exact ramp curve is **not documented as text**.

### 6.6 Expenses, depreciation, loans, interest, taxes

| Topic | What is documented | Source |
|---|---|---|
| Opex forecast | Run rate: average of the last 3, 6 or 12 months of actuals (preset), or a percentage of revenue ("Forecast Software Spend as 4% of Revenue") | [D: /guides/build-a-forecast][D: /guides/actuals-and-forecast-formulas] |
| Vendors | "Forecast expenses from headcount and our five largest vendors" (prompt example) | [D: /guides/build-a-forecast] |
| Spreading an annual fee | `` `Annual Fee` / 365 * daysin(Date.Month, "month") `` | [D: /reference/functions] |
| Interest | Only as a circular-reference example: `` `Cash Balance`[-1] * `Interest Rate` `` (read last month's cash to avoid a loop) | [D: /guides/fix-formula-errors] |
| Loans and amortization | **Not documented.** No PMT; "Build the schedule with period formulas" | [D: /reference/functions] |
| Depreciation | **Not documented** beyond the line names "Depreciation and Amortization", "Cash Capital Expenditures" and "Property and Equipment Net" in the three-statement Skill | [D: /reference/sample-skills] |
| Taxes | **Not documented.** cfo.ai "does not prepare or file tax or VAT returns. You can plan tax payments in your forecast like any other cost". Skills say "Do not invent tax rates", and "Do not use… a 21% tax rate" | [D: /concepts/working-with-ari][D: /reference/sample-skills] |
| FX | cfo.ai: "does not convert currencies on its own… Ask Ari to convert to your reporting currency at a rate you choose", kept as an assumption. Runway: average or end-of-month XE rates; "Use division when converting from a foreign currency to USD… multiplication when converting from USD" | [D: /guides/consolidate-entities][R: /guides/modeling/fx-rate] |
| Consolidation | "The group total adds up the entities." Intercompany: "cfo.ai does not eliminate them on its own"; add an "eliminations line" | [D: /guides/consolidate-entities] |

### 6.7 Cash flow and balance-sheet linkage

- **Cash forecast:** "Ari starts from your cash at Last close, then adds the money coming in and subtracts the money going out, month by month. It names the first month the balance falls below your minimum, or below zero… If cash never falls that low within the forecast, Ari says it lasts through the last forecast month" [D: /guides/forecast-cash].
- "The starting balance comes from the cash accounts on your balance sheet at Last close. When Ari has no balance to read, it uses a starting balance you can edit."
- **Timing:** "Cash moves when money is paid, which can be a different month from when it is earned. Ask Ari to use your real payment terms, such as customers paying 30 days after the invoice or annual contracts paid up front." This is an instruction to Ari; **no documented receivables or payables formula** exists.
- **Raised vs considered:** "money you have actually raised stays separate from a raise you are only considering", with raises modeled as Scenarios ("Bridge round: raise $2 million in March").
- **13-week view:** weekly formulas are needed, "because formulas written for months do not fill week columns"; weekly actuals need dated transactions such as a bank CSV.
- **Three-statement integrity checks** [D: /guides/build-financial-statements][D: /reference/sample-skills]:
  - "Check that assets equal liabilities plus equity in every month, and name any difference." → `Balance Check = Total Assets − (Total Liabilities + Stockholders Equity)`, which must equal 0.
  - "The cash flow statement shows operating, investing, and financing cash flow and the net change in cash. That change must match the change in cash on the balance sheet."
  - Skill rules: "Use correct monthly aggregation for flows. Use closing-value behavior for balance-sheet stocks such as Cash Balance. Calculate margins only when the denominator exists and is nonzero… Do not double-count source rollups and their children."
  - Cash Flow Statement rows (in order): Net Income, D&A, Stock-Based Compensation, Customer Prepayments Received, Deferred Revenue Recognized, Change in Deferred Revenue, Working Capital Intensity of Revenue Growth, Other Working Capital Change, **Operating Cash Flow**, Cash CapEx, **Free Cash Flow**, Net Debt Draws, Equity Issuance, **Financing Cash Flow**, **Net Change in Cash**, **Cash Balance**.
  - Income Statement rows run from Revenue → Gross Profit → Opex groups → Operating Income → Interest, Other → Pre-Tax → Tax → Net Income, then the non-GAAP block (Adjusted EBITDA = Net Income + D&A + SBC + other adjustments, by line order; **the exact formula is not stated**).

### 6.8 Totals, rollups and aggregation (the "plumbing" rules)

[D: /concepts/totals-and-rollups]

| Kind of total | Rule |
|---|---|
| **Breakdown total** (parent row) | "A formula saved with the table that adds up the rows directly beneath it." Typed bottom rows also get a saved 0 so blanks count as 0 |
| **Percent Variables** | "never summed above its breakdown". The parent gets the bottom-row formula on its own inputs (a "ratio of the totals") or a blank. "cfo.ai does not average rates, because no rate for the whole follows from the parts' rates without weights" |
| **Summary column** (SUM, AVG, LAST, TOTAL) | Summarizes only the cells shown on that table; saves no formula |
| **Time rollup** | **SUM** for flows, **LAST** for balances and counts ("keeps a missing closing month empty"), **AVERAGE** for means. Ari sets SUM by default and LAST for balances. Percentages, text, dates and formulas without time get none |
| **No rollup** | Quarter and year cells read **0**. "cfo.ai does not add up the months on its own" |
| **Source aggregation** | Sum (transactions) or Last (balances, current department) |
| **Starting formulas on import** | Variable = `sum` over the source column; Dimension = `last` |

**Variance definitions:**
- BvA: `Variance = Actual − Budget`, and `` Variance % = if(`Budget` <> 0, (`Actual` − `Budget`) / abs(`Budget`), null) ``. "Dividing by the budget's absolute value keeps the sign right for a negative budget" [D: /guides/budget-vs-actuals].
- Scenario comparison: "**Variance** is the compared Scenario's value minus the value in the Scenario you are viewing. **Variance %** is that difference divided by the viewed value." Colors follow the Variable's "Higher is better / Lower is better" setting [D: /guides/compare-scenarios].
- Runway: "if actuals exceed budget, Variance and Variance % appear green". Expenses should be set so a positive variance is red [R: /guides/modeling/bva].

**Circular references** [D: /concepts/formulas]: three causes are named: two Variables reading each other in the same period, a Variable reading itself, and a parent formula reaching its children. "A formula that reads the previous period is not circular." Error codes: `#CIRC!`, `#REF!`, `#DIV/0!`, `#VALUE!`, `#NAME?`, `#NUM!`, `#ERR!`, `#NO_ROLLUP` [D: /reference/formula-errors].

### 6.9 Metrics definitions (MRR, ARR, churn, CAC, LTV, payback, burn, runway)

**This is the biggest documentation gap.** Neither cfo.ai nor Runway publishes a metrics library with fixed definitions.

| Metric | cfo.ai / Runway documentation |
|---|---|
| **Burn** | Used in prompts ("monthly burn", "How much cash did we burn last month") and as a Runway example driver name `Burn`. **No formula documented** (gross vs net not specified) [D: /guides/build-a-dashboard][D: /guides/use-ari-in-slack][R: /get-started/glossary] |
| **Cash runway** | "Months of cash runway" used in prompts; the cash guide defines runway operationally as **the first month cash falls below a minimum or zero**, not as cash ÷ burn [D: /guides/forecast-cash] |
| **MRR / ARR** | **Not defined.** The blog advises "Set clear rules for what counts (subscription only vs. including services)" and tracking "new, expansion, churn, and net ARR" [B3] |
| **Churn rate** | One example only: "lost customers divided by customers at the start of the month" [D: /guides/teach-ari] |
| **CAC, LTV, payback, NRR** | **Not defined.** The blog mentions "CAC and net retention by cohort" and "Industry leaders hit 110-130% NRR" [B3][B4] |
| **Gross margin** | Defined (§6.4) |
| **Revenue per employee** | Named as a headcount diagnostic, no formula [D: /reference/sample-skills][B2] |
| **Variance / Variance %** | Defined (§6.8) |

The design choice is explicit: "Numbers and definitions that should calculate, such as a churn rate, belong in the Model as Variables and formulas, where every Page can use them" [D: /concepts/ari-memory]. Runway's old marketing site had a public "Glossary" and an article "ACV vs ARR vs TCV: What they mean, how to use them, and why they matter" in its navigation [RW-P]. Those pages could not be retrieved, so their definitions are **UNVERIFIED**. They were marketing content, not product logic. In other words, **cfo.ai lets each company define its own metrics, and Ari writes them.** The cost is that two companies' "runway" may not mean the same thing, and the user cannot compare against a standard.

### 6.10 Cap table, SAFEs, valuation

**Not documented.** There are no cap-table, SAFE, dilution, waterfall or valuation features in the cfo.ai docs or the archived Runway docs. Carta is listed only as an MCP connector that Ari can query live [D: /reference/integrations]. Fundraising appears only as a cash inflow in a Scenario ("raise $2 million in March") [D: /guides/forecast-cash].

### 6.11 Simulation rule for interactive "what-if" sliders

The **forecast-simulator** sample Skill states a precise invariant [D: /reference/sample-skills]: "At default slider settings the simulated series must sit **exactly** on the baseline. If it drifts, every delta the user reads is contaminated by model error." It offers two methods:
- **(A)** Re-run the same recurrence in code.
- **(B)** Scale by ratio: `g = ((1+traffic)(1+price)) / ((1+D.traffic)(1+D.price)); sim = base[i] * g^i` ("At defaults `g === 1`, so `sim === base`").

"Sliders must never write to the model."

---

## 7. Templates and industries

**cfo.ai has no template gallery in the usual sense.** It replaces templates with Ari building from a description, plus a few reusable pieces:

| Asset | What it is | Source |
|---|---|---|
| Starting card | **My business** (describe, upload, connect) or **Something hypothetical** → **A business like mine** / **Another business, I'll choose**: a sample model "labeled as a sample" | [D: /guides/build-a-forecast][D: /reference/chat] |
| Canvas block templates | **KPI scorecard**, **Cash balance**, **Budget variance table**, **Executive summary**; the agent docs also show a `hiring-plan-decision` template | [D: /guides/build-a-dashboard][D: /agents/canvas-blocks] |
| Sample Skills (4) | `three-statement-buildout`, `forecast-simulator`, `headcount-from-capacity`, `interactive-profitability-bridge` | [D: /reference/sample-skills] |
| Built-in optional Skills (3) | **Model audit**, **Flash report**, **Model migration tie-out** | [D: /guides/turn-on-built-in-skills] |
| Blog "templates" | Headcount planning, QBR; these are articles, not downloadable models | [B0][B2] |
| Prompt library | Example requests grouped by goal | [D: /reference/prompt-library] |

**SaaS:** the default worldview is a US venture-backed SaaS company. The examples use annual software subscriptions, ARR, AEs and quotas, and the homepage demo company is "a Series D business around $120M of revenue" (fictional) [L].

**Headcount and revenue:** covered as guides (§6.4, §6.5), not as templates.

**Runway (legacy):** the docs mention "our library of example orgs" and link to an example cohort model inside app.runway.com [R: /guides/modeling/building-p-and-l][R: /guides/modeling/cohorts]. I could not find a public Runway template gallery. runway.com/templates has no Wayback snapshot, and runway.com now serves the AI-video company. **UNVERIFIED** whether one existed.

**Healthcare, hospital, clinic:** **none.** A search of the full cfo.ai doc set and all 56 archived Runway pages for "health", "hospital", "clinic" and "patient" found nothing, apart from **Healthie** (a health-practice software tool) appearing in the long list of connectors available through Fivetran [D: /reference/integrations]. There are no occupancy, bed, OPD/IPD, payer-mix or doctor-revenue-share concepts. The engine is generic enough to model them (Dimensions for department or payer, Variables for beds and occupancy), but **Ari would have to invent the structure each time**.

**Localization:** no Bangladesh, BDT or South-Asia content. There is no fiscal-year setting (calendar only), no automatic FX, and no direct bank feeds ("No direct bank feed. Bank balances reach cfo.ai through your accounting system's balance sheet, or upload a CSV") [D: /reference/integrations]. Integrations are US-centric. Zoho Books is supported through Fivetran; Tally is not listed.

---

## 8. What Finioo should copy, what to avoid, and why

### Copy

1. **"The LLM writes formulas; the engine computes."** This is the same principle as Finioo's PoC lesson. cfo.ai has turned it into marketing ("never by a language model") and into a design rule: every number has a formula, every formula has inputs, every input has a source [L][D: /concepts/how-cfoai-works]. *Why:* it makes an AI-built model checkable by a non-finance founder.
2. **Named, dimensional addressing with implicit matching.** One formula, `` `Units Sold` * Price ``, fills every department and month because plain names "read the same address". *Why:* LLMs edit names reliably and cell addresses badly. It also makes adding a new hospital department "one new item", not new formulas.
3. **The precedence ladder for formulas** (cell override > more dimensions > own rows only > named item > most recent), with **generated formulas ranked below saved ones**. *Why:* without a deterministic ladder, an AI and a human editing the same model will fight.
4. **Actuals and Forecast formula ranges split by a manually moved Last close**, per Scenario. *Why:* this is exactly the monthly loop Finioo needs for a hospital. "Closing a month is your decision."
5. **Scenario = sparse diff on Main that keeps receiving Main's actuals**; **Snapshot = frozen copy**; **Merge = apply diff and delete**. *Why:* this is cheap to store, intuitive, and lets AI changes go into a sandbox. Make "put alternatives in a Scenario, not Main" an agent rule, as cfo.ai does [SK].
6. **Version history with Undo (one change, plus dependants) and Restore (to a point), both recorded as changes**, and exposed to agents through `edit_history`, which returns "the action that reverses it". *Why:* this is what makes it safe to let AI write without asking every time.
7. **"Your numbers outrank Ari's"** and the **assumption label with provenance** (books, user, research, AI estimate). *Why:* this matches Finioo's no-CA accuracy problem; the founder must see which numbers are guesses.
8. **Totals rules:** never sum percentages; ratio of totals at the parent; explicit SUM, LAST or AVERAGE rollups; a balance check; cash tie-out. *Why:* these are the bugs a non-finance founder will never spot, so the engine must prevent them.
9. **The plan card before big builds** ("Build it — with these selected assumptions") and **review-only mode** ("Review my Model without changing it"). *Why:* a cheap, transparent approval step.
10. **The capacity-ratio headcount pattern** instead of compounding growth rates. *Why:* hospitals scale staff by beds and patient volume (nurses per occupied bed, doctors per OPD session), which is the same pattern.
11. **The simulator invariant**: a slider at its default must reproduce the baseline exactly, and sliders never write. *Why:* it keeps "what-if" previews honest.
12. **Agent-facing docs** (`llms.txt`, `skill.md`, `llms-full.txt`, one action block per call, refusals that name the problem). *Why:* Finioo's MCP-first vision needs this level of machine-readable documentation.

### Avoid

1. **Undefined metrics.** cfo.ai never defines burn, runway, MRR, CAC, LTV or payback. Ari makes them up per company. *Why avoid:* Finioo's users are not finance people. They need **standard, documented definitions** (with an option to customize), or "runway" will mean different things on different days.
2. **No financial functions** (no PMT, NPV or IRR) and **no loan, depreciation or tax objects**. *Why avoid:* hospital founders in Bangladesh borrow (term loans, leases) and buy equipment. Finioo needs first-class loan, asset and tax schedules, not "ask the AI to build a schedule".
3. **Calendar-only fiscal years.** *Why avoid:* Bangladesh's fiscal year is July to June. Finioo must support a configurable fiscal-year start from day one.
4. **No automatic FX and no automatic eliminations.** This is acceptable for a US startup but not for a BDT/USD hospital buying imported equipment.
5. **"Everyone is admin" and no comments.** cfo.ai removed Runway's roles, per-page access, salary anonymization and cell comments. *Why avoid:* a hospital has a board, investors and department heads; salary privacy matters. Keep at least viewer, editor and owner roles and salary masking.
6. **Price and stack.** $375–$1,500 per month and US integrations (QuickBooks, Gusto, Mercury). This is out of reach for the Bangladesh segment. Finioo's opening is the same engine design at a local price, with CSV/Excel and Tally-style imports.
7. **Runway's silent default of "repeat last month".** cfo.ai changed this to a visible 0 plus a warning. Finioo should never silently flat-line a forecast.
8. **Last-writer-wins merges** (Runway). Finioo should detect conflicts when two Scenarios change the same cell.
9. **Hidden logic in screenshots.** Several Runway formulas (cohorts, quota ramp, prorated salary) existed only as images. Finioo's templates should ship formulas as text, which both humans and the AI can read.

---

## 9. Core formula requirements extracted

Each line gives a short name, the rule or formula, and its source (all accessed 2026-10-21).

1. **Implicit address matching**: a plain reference reads the referenced Variable at the calculating cell's own dimension items and period. [D: /concepts/formulas]
2. **Bracket filters and sets**: `X[Dim = "a"]`, `X[Dim in {…}]`, `X[Dim in any]`, `X[Dim not in {…}]`, `… where X > k`; un-named dimensions follow the cell. [D: /reference/formula-syntax]
3. **Period offset**: `X[-n]` reads n periods back at the cell's grain; `X[-12]` = same month last year (monthly); `X[-4]` (quarterly). [D: /reference/formula-syntax]
4. **Date-range aggregation**: `sum(X[Date.Month in [-11]:[0]])` (TTM); `startofyear([0]):[0]` (YTD); ranges include both ends; a reversed range matches nothing. [D: /reference/formula-syntax]
5. **Absolute reference**: `X$` does not follow the row or period; `X$[Key = this.Key]` performs a lookup. [D: /reference/formula-syntax]
6. **Formula precedence**: cell override > more dimensions named > own-rows-only > named item > list > most recently saved; generated formulas rank below saved ones. [D: /concepts/formulas]
7. **Uncovered cell default**: number = 0; text or date = empty; never silently "repeat last month" (contrast Runway's `self * last month`). [D: /concepts/formulas][R: /concepts/databases/formulas-in-databases]
8. **Null arithmetic**: `null + 1 = 1`; `x / null` = divide-by-zero error; comparisons with null are null, so `if` takes the else branch; test with `= null`. [D: /reference/formula-syntax]
9. **Operator rules**: `^` is right-associative; `50%` = 0.5; `a % b` = remainder; `and` and `or` short-circuit; `if` requires 3 arguments. [D: /reference/formula-syntax][D: /reference/functions]
10. **Actuals and Forecast ranges**: periods ≤ Last close use the Actuals formula, later periods the Forecast formula; Last close is per Scenario and moves only by user action; moving it rewrites no formula. [D: /concepts/actuals-and-forecast]
11. **Missing-formula warning on close**: when Last close moves, list the Variables left with no formula in months that changed side. [D: /concepts/actuals-and-forecast]
12. **Run rate**: `Forecast X = average(X over the N months ending at Last close)`, with N ∈ {3, 6, 12}, the same for every forecast month. [D: /reference/formula-syntax][D: /guides/build-a-forecast]
13. **Growth**: `growth = iferror(X / X[-1] − 1, 0)`; `MoM Δ = X − X[-1]`. [D: /guides/write-a-formula]
14. **Customer roll-forward**: `Ending Customers = Beginning + New − Churned`; `Beginning = Ending[-1]`. [D: /reference/formula-syntax]
15. **Subscription revenue**: `Subscription Revenue = Customers × Average Subscription Price` (by plan Dimension). [D: /reference/formula-syntax][D: /guides/build-a-forecast]
16. **Churn rate**: `Churn Rate = Churned Customers / Beginning Customers` (monthly). [D: /guides/teach-ari]
17. **Pipeline bookings**: `Bookings(m) = Σ won deals closed in m + Σ open deals × probability, placed in expected close month m`; revenue follows contract start and terms. [D: /guides/build-a-forecast]
18. **Usage and services revenue**: `Revenue = Volume × Price`; `Revenue = Billable people (or projects) × Rate`. [D: /guides/build-a-forecast]
19. **Straight-line revenue recognition**: `Monthly Rev = Contract Value / Term (months)` for months where `Start ≤ month < End`; `End = DateAdd(Start, Term, months)`. [R: /guides/modeling/revenue-recognition]
20. **Seasonality factor**: `Factor(m) = X(m) / Σ X(m−11…m)`; `Forecast factor(m) = Factor(m − 12)`. [R: /guides/modeling/seasonal-forecasting]
21. **Gross profit and margin**: `GP = Revenue − COGS`; `GM = if(Revenue ≠ 0, GP / Revenue, 0)`; margins only when the denominator exists and is non-zero. [D: /guides/write-a-formula][D: /reference/sample-skills]
22. **Headcount (active in month)**: `HC(m) = count(employees with Start ≤ end of m and (Termination empty or Termination ≥ start of m))`; start and termination months both count by default; month-end headcount is an option. [D: /guides/build-a-headcount-plan][R: /guides/modeling/headcount-planning]
23. **Monthly salary and proration**: `full month = Annual / 12`; partial month = `Annual / 12 × days employed in month / days in month` (start day inclusive). [D: /guides/build-a-headcount-plan][R: /guides/modeling/prorated-salaries]
24. **Loaded personnel cost**: `Personnel Cost = Headcount × Average Salary / 12 × Payroll Load Multiplier`; the load comes from records or a stated assumption. [D: /reference/sample-skills][D: /guides/build-a-headcount-plan]
25. **Capacity-driven headcount**: `HC[dept] = HC per Unit[dept] × Units`; optional decaying ratio growth `g(m) = g(m−1) × decay`, `ratio(m) = ratio(m−1) × (1 + g(m))`. [D: /reference/sample-skills]
26. **Sales ramp and capacity**: `monthly quota = Annual Quota / 12 × ramp(months since start)` (a cliff, then a linear ramp to 100%); `Bookings capacity = Σ monthly quota × attainment %`. [R: /guides/modeling/quota-attainment][B2]
27. **Commissions**: `Commission = Deal Value × rate(deal type)`, paid at `Close Date + delay`. [R: /guides/modeling/commissions]
28. **Percent-of-revenue cost**: `Cost = r × Revenue`, allowed only for costs that really move with revenue. [D: /guides/build-a-forecast][D: /guides/actuals-and-forecast-formulas]
29. **Day-count spreading**: `Monthly = Annual Fee / 365 × daysin(month)`. [D: /reference/functions]
30. **Running balance**: `Cash(m) = Cash(m−1) + Net Cash Flow(m)`; the opening balance comes from balance-sheet cash at Last close (or an editable input). [D: /guides/write-a-formula][D: /guides/forecast-cash]
31. **Cash-out / threshold month**: `first m > Last close where Cash(m) < Minimum` (or < 0); if none, "lasts through the last forecast month". [D: /guides/forecast-cash]
32. **Interest without circularity**: `Interest(m) = Cash Balance(m−1) × Interest Rate`. [D: /guides/fix-formula-errors]
33. **Circular-reference detection**: same-period mutual reads, self-reads, and parent-reads-children are errors (`#CIRC!`); `[-1]` reads are allowed. [D: /concepts/formulas]
34. **Balance check**: `Total Assets − (Total Liabilities + Equity) = 0` every month; report the amount, month and accounts on failure. [D: /guides/build-financial-statements]
35. **Cash tie-out**: `CFO + CFI + CFF = Net Change in Cash = Cash(m) − Cash(m−1)` on the balance sheet. [D: /guides/build-financial-statements][D: /reference/sample-skills]
36. **Free cash flow**: `FCF = Operating Cash Flow − Cash CapEx` (by statement line order; not given as an explicit formula). [D: /reference/sample-skills]
37. **Breakdown totals**: parent = Σ direct children; blank typed children count as 0; percentage Variables are never summed (use the ratio of totals or leave blank). [D: /concepts/totals-and-rollups]
38. **Time rollups**: SUM for flows, LAST for balances and counts (missing closing month stays empty), AVERAGE for means; no rollup → quarter and year read 0 and are flagged. [D: /concepts/totals-and-rollups]
39. **Source aggregation**: imported rows in a period combine by Sum (transactions) or Last (balances, attributes); sparse attributes carry forward the last non-null value, and an explicit 0 overrides. [D: /reference/imported-data][R: /guides/modeling/propagating-sparse-data]
40. **Account mapping**: `Line(acct)` = mapping lookup with a catch-all ("Other"); unmapped accounts stay visible so statements still sum to the ledger; mappings are one-way with no effective dates. [D: /concepts/dimension-mappings]
41. **BvA variance**: `Var = Actual − Budget`; `Var % = if(Budget ≠ 0, (Actual − Budget) / |Budget|, null)`; a "higher/lower is better" flag per Variable sets the colour. [D: /guides/budget-vs-actuals]
42. **Scenario variance**: `Var = Compared − Viewed`; `Var % = Var / Viewed`. [D: /guides/compare-scenarios]
43. **Scenario inheritance**: a Scenario stores only diffs and reads everything else (including new actuals) from Main; setting a value equal to the inherited value stores nothing. [D: /concepts/scenarios]
44. **Undo semantics**: undoing change C also undoes later changes that touched the same objects (with confirmation); Restore(t) is itself an undoable change. [D: /concepts/scenarios][D: /guides/undo-changes]
45. **FX translation**: `Amount_reporting = Amount_local / Rate(local per USD)` (or × for the reverse); average rate for flows, end-of-month rate for balances; the rate is an editable assumption. [R: /guides/modeling/fx-rate][D: /guides/consolidate-entities]
46. **Consolidation**: `Group = Σ Entities − Eliminations`, with eliminations as explicit lines (never implicit). [D: /guides/consolidate-entities]
47. **Plan-tag adjustments (Runway)**: `+Δ` stretched over n months distributes as Δ/n per month; `=v` repeats v; cell value = base forecast + Σ tagged adjustments. [R: /concepts/plans]
48. **Simulation invariant**: `sim(defaults) ≡ baseline`; ratio method `sim_i = base_i × g^i`, with `g = Π(1+x_live) / Π(1+x_default)`; previews never write. [D: /reference/sample-skills]

**Not documented anywhere, so Finioo must define its own:** burn (gross and net), runway in months (cash ÷ burn), MRR, ARR, NRR, CAC, LTV, payback, loan amortization (PMT), depreciation methods, tax computation, working-capital days (DSO/DPO), deferred-revenue roll-forward, the Adjusted EBITDA formula, and cap-table/SAFE maths.
