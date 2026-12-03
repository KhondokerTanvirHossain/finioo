# Competitive Intelligence: AI-Native / Agentic Finance, Modeling & MCP-Enabled Tools

**For:** Finio ("your business companion"), formerly the HealthBuddy / Niramoy revenue calculator. BetterHealth / Celloscope Limited, Dhaka.
**Role:** Competitive-intelligence analyst. Category: AI-native and agentic finance, modeling, and MCP-enabled tools.
**As of:** 2026-10-20. **All sources accessed 2026-10-20** unless a note says otherwise.
**Method:** Vendor sites, pricing pages, docs, changelogs and press releases came first. Trade press and directories were used only where no primary source was found, and are labeled *(secondary)*. Anything not confirmed is marked **UNVERIFIED**.
**Research limits:** The web-search budget for this run ran out partway through. G2, Capterra and Reddit review coverage is therefore thin, and a few vendor pages returned 403 errors (Datarails support docs, SumProduct). These gaps are flagged inline. Section 9 lists what should be re-checked.
**Fact-check pass (2026-10-20):** A skeptical re-verification of ~30 decision-relevant claims against primary sources was run and edited in place. Inline markers read "(verified 2026-10-20: <url>)", "Corrected 2026-10-20" or "UNVERIFIED". See the **Fact-check log** at the end. The fact-check's web-search budget was exhausted, so it used direct page fetches only; pages that returned 403/429 (openai.com, GlobeNewswire, Microsoft/elevenforum, Post Register, eFinancialModels) are marked UNVERIFIED.

---

## 0. TL;DR (read this if nothing else)

1. **The category has changed since the PoC.** In 2025-2026 every serious finance-software vendor shipped two things: an **in-app AI agent** and a **hosted MCP server** so outside AIs such as Claude, ChatGPT and Copilot can reach their data. In the FP&A category this now looks like **table stakes, not a differentiator**. Pigment, Cube, Datarails, Drivetrain, Vena, Aleph, cfo.ai (formerly Runway), Digits, Puzzle, Rillet, Numeric, Stripe, QuickBooks and Xero all have one [S17, S21, S23, S32, S33, S31, S14, S38, S40, S41, S43, S47, S45, S46].
2. **What still separates vendors is MCP write access with safety controls.** Many servers are read-only or document only reads (Vena confirmed read-only; Datarails, Drivetrain and Daloopa document only read tools; Planful and Anaplan per a competitor survey [S33, S25, S32, S51, S30]). A growing group lets an outside AI change the model:
   - **cfo.ai** (MCP tools "can read your Model and, when you ask, change Pages, tables, formulas, Scenarios, and connections"; changes are versioned and undoable) (verified 2026-10-20: https://docs.cfo.ai/guides/connect-an-ai-client)
   - **Pigment** ("Build and edit your Pigment model directly") [S17] (verified 2026-10-20: https://www.pigment.com/ai/mcp-server)
   - **Cube** (scenario publish-back gated by a separate "Use MCP (Write)" permission; publishes can be undone) [S21] (verified 2026-10-20: https://www.cubesoftware.com/surfaces/mcp)
   - **Aleph** (write tools such as `manage_block` create/update/delete and `manage_dashboard`) (verified 2026-10-20: https://getaleph.com/apps/mcp)
   - **Digits** ("Write MCP", 13 Oct 2026, with Locked Periods and an admin review queue) [S39] (verified 2026-10-20: CPA Practice Advisor URL in S39)
   - **Puzzle** (opt-in read-write, with user confirmation) [S40] (verified 2026-10-20: https://puzzle.io/api-mcp)
   - **Numeric** (writes tasks, comments, flux explanations) [S43]
   - **Stripe** (write tools, but risky writes need human approval through a URL) [S47] (verified 2026-10-20: https://docs.stripe.com/mcp)

   Finio's "every change can be AI-driven via MCP" vision sits in this group. Note that the closest analogue, cfo.ai, already ships MCP write, so MCP write is **not** a differentiator against cfo.ai; governance (locks, review queues, scoped write) is. The safety patterns Finio needs already exist in these products.
3. **The biggest threat is the general assistants, not FP&A vendors.** Claude for Excel (GA, verified 2026-10-20: https://claude.com/docs/office-agents/excel), Microsoft Excel Agent Mode (GA per secondary sources; UNVERIFIED on a primary source), ChatGPT for Excel (GA May 2026 per the earlier draft; UNVERIFIED, openai.com returned 403, and the only reachable secondary describes a paid-plan beta in US/Canada/Australia) and Gemini in Sheets (22 Apr 2026, verified) all build three-statement models from a prompt for about $20 a month [S2, S7, S8, S9]. A Bangladeshi founder can already ask Claude to "build me a hospital model". Finio has to be what that AI connects to (a structured, validated, localized model that is saved and shared), not a competitor to it.
4. **Accuracy is the open gap in the market.** In an independent Wall Street Prep benchmark (Feb 2026), the best AI tool scored 5.9/10 against a low-end human analyst's 6.4 [S12] (confirmed 2026-10-20 as reported on Shortcut's page, https://shortcut.ai/blog/posts/wsp-ranked-1; the original WSP article was not checked, and Shortcut is the tool that ranked first):
   - Every tool scored **0 on circularity** (interest on cash and debt).
   - Claude and Shortcut **made up historical figures**, and the error was hidden because the subtotals still added up.

   Finio's "must be accurate" requirement points to one architecture. A deterministic calculation engine does all the math. The LLM only proposes structured changes to named assumptions. The engine checks integrity (balance sheet balances, cash ties out) after every change.
5. **The closest reference design is cfo.ai (formerly Runway Financial, rebranded 10 Sep 2026)** [S15, S16]. It has:
   - Ari, an "AI CFO" agent.
   - Reambase, a calculation engine "built for AI agents", in which values carry named dimensions instead of cell addresses like B7.
   - An MCP server and Slack app on its $375/month Startup plan [S14] (verified 2026-10-20: https://cfo.ai/pricing). The MCP server is **read-write**: AI clients can change Pages, tables, formulas, Scenarios and connections, with version history for undo (verified 2026-10-20: https://docs.cfo.ai/guides/connect-an-ai-client).

   Copy its architecture, not its price point. For the "AI builds and edits a governed model" pattern, copy Pigment's Modeler Agent plus MCP write [S18, S17]. For safe agent writes, copy Digits Locked Periods and Stripe's human confirmation [S39, S47].
6. **No AI-native tool found offers healthcare or hospital templates, Bangla, BDT, Bangladesh VAT/tax, bKash/Nagad, or voice input inside a finance model.** Each is a real, defensible differentiator for Finio. Hospital models today are sold as static Excel templates (eFinancialModels) or as legacy FP&A toolkits (Centage) [S58].
7. **Pushback on "whatever they have, we must have":** following competitors is safe for **table stakes and AI interaction patterns**. It is a trap for **enterprise FP&A scope**:
   - 600-700+ integrations [S23, S27]
   - multi-entity consolidation
   - SSO and SOC 2
   - approval workflows
   - ERP replacement (Numeric, Campfire, Rillet)

   Section 8 gives a parity list split into MUST / SHOULD / LATER / SKIP.

---

## 1. Landscape map (who is who, as of 2026-10-20)

| Segment | Products | Relevance to Finio |
|---|---|---|
| **A. General AI assistants inside spreadsheets** | Claude for Excel / Claude for Financial Services (Anthropic); Microsoft Copilot in Excel / Agent Mode; ChatGPT for Excel (OpenAI); Gemini in Google Sheets | **Highest threat and highest leverage.** These are free-form model builders for ~$20/mo. They are also the *clients* Finio's MCP server will serve. |
| **B. AI-first spreadsheet / Excel agents** | Shortcut (shortcut.ai); Endex; Tracelight; Quadratic | Benchmarks for AI model-building UX and accuracy. Mostly aimed at finance professionals (IB, PE, consulting). |
| **C. AI-native FP&A / "AI CFO" platforms** | **cfo.ai (formerly Runway)**; Pigment; Cube; Datarails; Abacum; Drivetrain; Aleph; Vena; Bob Finance (formerly Mosaic, HiBob); Causal (Lucanet); Lucanet; Fuel Finance; Concourse | **Direct functional competitors** for the "run the business / plan / fundraise" job. Most are sales-led and priced for the US/EU mid-market. |
| **D. AI-native accounting / ERP (actuals)** | Digits; Puzzle; Rillet; Campfire; Numeric; Basis; QuickBooks (Intuit Assist + MCP); Xero (JAX + MCP) | Sources of **actuals**, not models. Their **MCP write-safety patterns** are the best in the market. |
| **E. Billing / payments data** | Stripe (MCP) | Reference for MCP auth, scopes, sandboxing and human confirmation. Not a competitor. |
| **F. Institutional research / IB AI** | Rogo; Hebbia; Model ML; Daloopa; Concourse (enterprise FP&A agents) | Adjacent only. Enterprise-priced, investment-banking and buy-side focused. Useful for "trace every number to a source" UX. |

**Status changes to note (verified unless marked):**
- **Runway Financial became cfo.ai.** It rebranded and pivoted to an agent ("Ari") for founders, announced **10 Sep 2026** [S15, S16] (verified 2026-10-20: PR Newswire dateline "Sept. 10, 2026", "cfo.ai (formerly Runway)"; SiliconANGLE names the company Runway Financial Inc., founded 2020). The runway.com domain now belongs to Runway (the AI video company). One secondary source says it was sold [S15-search]. **Anyone who remembers "Runway" as a finance tool should now look at cfo.ai.**
- **HiBob acquired Mosaic.** Announced 13 Feb 2025 [S34] (verified 2026-10-20: hibob.com news release, dated 13 Feb 2025, "subject to closing conditions"). mosaic.tech now redirects (301) to hibob.com/finance, where the product is "Bob Finance". The page banner says "Bob Finance is getting a fresh new look… We'll be back in a few months" (verified 2026-10-20: https://www.hibob.com/finance/). That makes it effectively **paused for new buyers**.
- **Lucanet acquired Causal** (reported 4 Nov 2024 by CFOtech) [S35] (verified 2026-10-20). causal.app/pricing now says "Causal has joined Lucanet to deliver Extended Planning and Analysis (xP&A)" and shows no public pricing (verified 2026-10-20: https://www.causal.app/pricing). Lucanet promotes a **Modeler Agent** ("describe the model in plain language… formulas included") on its "Lume" conversational layer [S36]. Launch date UNVERIFIED (one secondary source says July 2026).
- **Microsoft Excel Agent Mode** went GA on web in Dec 2025 and on Windows/Mac in early 2026 *(secondary, quoting the Microsoft Excel Blog)* [S7, S60]. (UNVERIFIED on a primary source 2026-10-20: elevenforum and the Microsoft Tech Community returned 403 or an unrelated post.)
- **ChatGPT for Excel**: beta 5 Mar 2026; the earlier draft said GA 5 May 2026 "across all plans", running on GPT-5.5 [S8]. **UNVERIFIED 2026-10-20**: openai.com and help.openai.com returned 403. The only reachable source (GEND blog, describing March 2026) says beta on Plus/Pro/Business/Enterprise/Edu/Teachers, **US, Canada and Australia only**, powered by **GPT-5.4**, with Google Sheets "coming soon" and ChatGPT's finance connectors **not yet supported inside the add-in**. Treat GA, "all plans" (including Free) and GPT-5.5 as unconfirmed.
- **Claude for Excel**: rolled out to all Pro users on 24 Jan 2026 *(secondary)* [S5]. Now GA for Pro/Max/Team/Enterprise [S2] (verified 2026-10-20: https://claude.com/docs/office-agents/excel, "generally available to Pro, Max, Team, and Enterprise plans"). One secondary source puts GA on 7 May 2026 [S6] (UNVERIFIED).
- **Gemini in Sheets** "build and edit complex spreadsheets": 22 Apr 2026 (Rapid Release; Scheduled Release from 6 May 2026), **"currently available in the US in English only"** [S9] (verified 2026-10-20: Workspace Updates blog).
- **Funding signals:**
  - Rillet: $100M Series C at a $1B valuation, Aug 2026 [S41] (amount and valuation verified 2026-10-20 on https://www.rillet.com/blog press-release listing; the Aug 2026 date and ICONIQ lead are UNVERIFIED, the press source returned 429)
  - Basis: $100M Series B at $1.15B, Feb 2026 [S44] (verified 2026-10-20: SiliconANGLE 24 Feb 2026; led by Accel, GV and Lloyd Blankfein)
  - Rogo: $160M Series D at $2B, Apr 2026 *(secondary)* [S48]
  - Model ML: $75M Series A, Nov 2025 [S50]
  - Concourse: $12M Series A, Jan 2026 [S52]
  - Campfire: $35M Series A, Jun 2025 [S42]
- **No shutdowns found** among the candidates. Bob Finance's "returning in a few months" banner is the closest thing to one.

---

## 2. Product profiles

Legend for confidence: **[V]** = verified on a primary source; **[S]** = secondary source only; **UNVERIFIED** = no confirming source found in this run.

### 2.A General AI assistants in spreadsheets

#### A1. Claude for Excel and Claude for Financial Services (Anthropic)
| Field | Detail |
|---|---|
| Positioning | An Excel add-in that lets Claude "ask questions about open workbooks, adjust assumptions while preserving formula relationships, debug errors, and build or populate models" [S2][V]. "Claude for Financial Services" adds finance data connectors and Agent Skills on top [S1][V]. |
| Target | Finance professionals: analysts, IB, PE, FP&A. Plans: Pro, Max, Team, Enterprise [S2][V]. |
| Status | Independent (Anthropic). FS expansion post dated 27 Oct 2025 [S1][V]. Excel opened to all Pro users 24 Jan 2026 [S5][S]. GA [S2][V]; GA date 7 May 2026 [S6][S]. |
| Pricing | Uses the Claude plan: Free $0 (no Excel add-in); Pro $17/mo annual ($200 billed up front) or $20 monthly; Max from $100/mo; Team Standard $20/$25 per seat, Premium $100/$125 per seat; Enterprise $20/seat/mo annual with a 20-seat minimum, plus usage at API rates [S3][V] (verified 2026-10-20: https://claude.com/pricing; the pricing page does not name Claude in Excel, but "Claude for Microsoft 365" is excluded from Free and included on Pro/Max/Team/Enterprise). |
| Modeling approach | Works on the existing Excel grid, so Excel does all calculation. Claude edits cells and formulas. |
| Key features | Cell-level citations you can click; updating assumptions while keeping dependencies intact; tracing #REF!/#DIV/0 errors to their root cause; building a three-statement model from a trial balance; populating LBO templates; pivots, conditional formatting, data validation; persistent instructions (e.g. currency or locale); "overwrite protection"; confirmation before risky operations; shares context with Claude for PowerPoint, Word and Outlook [S2][V]. |
| Limitations (vendor-stated) | Not recommended for final deliverables without human review or for audit-critical calculations. **No Excel Data Tables** (so no classic sensitivity tables), no macros/VBA. Explicit **prompt-injection warning** for untrusted workbooks. Chat history is stored locally in IndexedDB and does not sync. Excel activity is **not in Enterprise audit logs** (Compliance API coverage is in beta) [S2][V] (verified 2026-10-20: https://claude.com/docs/office-agents/excel). |
| Integrations | MCP connectors inside Excel, e.g. S&P Global, LSEG, Daloopa, PitchBook, Moody's, FactSet [S4][V-vendor X post]. FS connectors: S&P Capital IQ, Daloopa, Morningstar, PitchBook (added July 2025), plus Aiera, Third Bridge, Chronograph, Egnyte, LSEG, Moody's, MT Newswires (added 27 Oct 2025) [S1][V] (verified 2026-10-20: anthropic.com news post). Can be deployed through Bedrock, Vertex AI, Azure AI Foundry or an LLM gateway [S2][V]. |
| AI features | Agent Skills: comps, DCF, due-diligence packs, teasers, earnings analyses, initiating coverage [S1][V]. Skills apply automatically [S2][V]. |
| MCP / API | Acts as an **MCP client** (it consumes connectors). It is not a server for your model. Claude API available separately. |
| Localization | Multilingual model. Locale preferences set through instructions. No product-level Bangla/BDT localization (UNVERIFIED). |
| Reviews | Independent WSP benchmark (Feb 2026): Claude 5.5/10 overall; 3/10 on historical data accuracy; 0 on circularity [S12][S, via Shortcut's summary]. Shortcut's internal benchmark (Jul 2026): Claude for Excel 66% vs Shortcut 76% [S11][vendor claim]. |
| Time-to-value | Minutes (marketplace install, sign in). |
| **Relevance** | (1) It is the most likely **client** of Finio's MCP server. The founder's own Claude will test through it. (2) It is also the default "free alternative" for a Bangladeshi founder who already pays for Claude Pro. |

#### A2. Microsoft Copilot in Excel / Agent Mode
| Field | Detail |
|---|---|
| Positioning | An agentic mode in Excel that plans, builds and iterates on workbooks from natural language. |
| Status | GA on Excel for web, Dec 2025. GA on Windows, with Mac rolling out, in early 2026. Lets users choose OpenAI (GPT-5.2) or Anthropic (Claude Opus 4.5) models and includes web-grounded search [S7][S, quoting Microsoft Excel Blog]. One report said it was not yet available in the EU/UK [S7][S]. UNVERIFIED as of Oct 2026. |
| Pricing | Needs a commercial Microsoft 365 Copilot licence (widely reported at **$30/user/mo**, annual) or **Microsoft 365 Premium ($19.99/mo, individuals)**. SMB "Copilot Business" reported at $21 list ($18 promotional) [S56][S, third-party pricing blogs; not verified on microsoft.com]. |
| Modeling approach | Excel grid. |
| AI features | Agent Mode; "Analyst" agent in Excel for Premium [S56][S]. Voice: UNVERIFIED. |
| MCP / API | MCP is GA in Copilot Studio (Microsoft blog, from search results) [S33-search]. Copilot is an MCP *client*. |
| Reviews | WSP: Copilot 4.4/10, but 8/10 on historical data accuracy, the best of the four tools tested [S12][S]. |
| **Relevance** | Strong in organizations that already run Microsoft 365. Price sensitivity makes it less relevant to Bangladeshi SMBs. |

#### A3. ChatGPT for Excel and Google Sheets (OpenAI)
| Field | Detail |
|---|---|
| Positioning | An "Excel add-in that brings ChatGPT directly into workbooks" to build and update models, run scenarios, and generate outputs from cells and formulas [S8][V]. |
| Status | Beta 5 Mar 2026. Earlier draft: "generally available across all plans—powered by GPT-5.5", with a Google Sheets version [S8]. **UNVERIFIED (2026-10-20)**: openai.com returned 403 on re-check. The reachable secondary (GEND, describing March 2026) says beta for Plus/Pro/Business/Enterprise/Edu/Teachers in the US, Canada and Australia, powered by GPT-5.4, with Sheets "coming soon". |
| Pricing | Included in ChatGPT plans. Plan prices not re-verified in this run (UNVERIFIED). Free-plan availability UNVERIFIED. |
| Integrations | Financial data integrations in ChatGPT (FactSet, Dow Jones Factiva, LSEG, Daloopa, S&P Global) plus MCP for proprietary sources [S8-secondary GEND blog]. Per GEND, the Excel add-in **did not yet support** these ChatGPT apps/connectors (as of March 2026; current state UNVERIFIED). |
| Reviews | WSP (earlier ChatGPT, pre-add-in): 2.5/10 [S12][S]. |
| **Relevance** | Same role as Claude. It is a client of Finio's MCP server (ChatGPT supports MCP connectors) and a free-form substitute for Finio. |

#### A4. Gemini in Google Sheets (Google)
| Field | Detail |
|---|---|
| Positioning | Builds whole spreadsheets "from one prompt" (it plans first, then builds) and edits existing models "side-by-side". Pulls context from Gmail, Drive and Chat. Uses OR-Tools for optimization problems [S9][V]. |
| Status / availability | Launched 22 Apr 2026 (Scheduled Release domains from 6 May 2026). **US and English only.** Workspace Business Standard/Plus, Enterprise Standard/Plus, AI Expanded Access / AI Ultra Access add-ons, Google AI Pro for Education, and Google AI Pro/Ultra. Promotional higher limits ran through 15 Jul 2026; per-user limits after that [S9][V] (verified 2026-10-20: Workspace Updates blog). |
| Accuracy claim | 70.48% on SpreadsheetBench (vendor-reported) [S9][V] (verified 2026-10-20). |
| **Relevance** | Not available in Bangla or in Bangladesh today. Still worth watching, because Google Sheets is the default tool for Bangladeshi SMBs. |

### 2.B AI-first spreadsheet / Excel agents

#### B1. Shortcut (shortcut.ai)
| Field | Detail |
|---|---|
| Positioning | "The most accurate finance agent" / "The best way to build and edit Excel with AI" [S11][V]. |
| Target | Hedge funds, PE, banks, asset managers, FP&A, accounting and consulting firms, family offices [S11][V]. |
| Status | Independent. Has trained its own finance LLM ("Pivot 0.5") [S11][V-vendor claim]. |
| Pricing [S10][V] | **Free** $0 (20 credits/week). **Pro $100/mo** (billed annually; a monthly toggle exists but no monthly price is shown) with 1,000 credits/mo, unlimited file edits and **Platform API access**. **Teams $320/mo + $100/seat/mo** (billed annually) with 1,000 pooled credits. **Enterprise** custom (SSO, custom permissions, **BYOK and private gateway**, SLAs, optional unlimited seats/credits). About 2-15 credits per message (verified 2026-10-20: https://shortcut.ai/pricing). *Older figures ($49 Pro, Oct 2025; $125, Sep 2026) appear in third-party posts. Use the live pricing page.* |
| Modeling approach | Excel grid (add-in), plus a web workbook, a Windows desktop agent, and a **CLI** [S11][V]. |
| Key features | Builds detailed models; traces outputs to source files; PowerPoint outputs; on-prem and customer-owned storage options; SOC 2 Type II; zero data retention with model providers [S11][V]. |
| Accuracy claims | 76% vs Claude for Excel 66% vs Copilot 59% on 20 finance tasks, 3 runs each (internal, Jul 2026). $5.09 vs $8.17 per task [S11][vendor] (verified 2026-10-20 as a vendor claim: https://shortcut.ai). Ranked first in WSP at 5.9/10, but with failures: hallucinated historicals masked by subtotals, and 0 on circularity [S12]. |
| MCP | Not mentioned on the pricing page or homepage [S10, S11]. Platform API exists. |
| Templates | A templates page exists. No healthcare templates found (UNVERIFIED). |
| **Relevance** | The best example of how to **publish accuracy benchmarks and cost-per-task**, and of shipping across surfaces (web, add-in, desktop, CLI). Its pricing is a ceiling for "power user" AI tiers. |

#### B2. Quadratic
- An AI spreadsheet with Python/SQL cells. Has an **official hosted MCP server** at `mcp.quadratichq.com` (OAuth 2.0, revocable per client in settings). Clients: ChatGPT (custom connectors need a paid ChatGPT plan), Claude, Cursor, VS Code, Windsurf. Capabilities: read sheets, write cells, formulas and charts, run Python/SQL [S54][V-vendor] (verified 2026-10-20: https://www.quadratichq.com/ai/mcp).
- Pricing: Personal free; **Pro $18/user/mo** (annual, $20 of AI credits); **Business $36/user/mo** (annual, $40 of AI credits, on-demand purchases); Enterprise custom [S54][V] (verified 2026-10-20: https://www.quadratichq.com/pricing).
- **Relevance:** Shows how to price "AI credits in dollars" alongside a seat. It also shows a spreadsheet exposing **write** MCP to outside agents.

#### B3. Endex and Tracelight (Excel-native agents)
- **Endex:** an Excel-native agent with citations, trace references, firm templates and PDF-to-table. $14M round led by the OpenAI Startup Fund (vendor site) [S53][V-vendor]. Enterprise-gated *(secondary)*.
- **Tracelight:** a UK company with a $3.6M seed (Aug 2025). It "builds and reviews financial models alongside you right inside Excel" and claims 7 of the 10 largest consultancies as users [S53][S].
- **Relevance:** Shows that "model review / audit agent" is its own product category. A Finio "model health check" feature is worth building.

### 2.C AI-native FP&A / "AI CFO" platforms

#### C1. cfo.ai (formerly Runway Financial), the closest analogue
| Field | Detail |
|---|---|
| Positioning | "AI CFO". Ari connects to your ledger, bank and payroll, "keeps one financial model current", explains variances by tracing them to source lines, drafts board decks from the model, models scenarios ("hire 30 salespeople → EBITDA"), and sends proactive updates such as overnight close summaries [S13][V]. |
| Target | Founders, chiefs of staff, fractional CFOs [S13][V]. Customers listed include SmartProperty, Clad, Ordinal, Iron & Resin, Kyber, Jobandtalent [S13][V]. |
| Status | Rebranded from Runway Financial (founded 2020) to cfo.ai on **10 Sep 2026**. Pivoted from a planning and modeling tool to an agent. Founders reach Ari **through Slack** and also get direct access to the underlying model [S15][V-press] (verified 2026-10-20: SiliconANGLE and PR Newswire). Funding: $33.5M total, Series A *(secondary, job site; UNVERIFIED, neither launch article mentions funding)*. |
| Pricing [S14][V] | **Startup $375/mo annual ($500 monthly)**: standard AI usage, up to 5 integrations, 500k synced rows/mo, **MCP server and Slack app**, proactive alerts and triggers, unlimited models and scenarios, 1 workspace. **Growth $1,125/mo annual ($1,500 monthly)**: 4x AI usage, 8 integrations, 2M rows. **Enterprise** custom: 600+ integration catalog, SSO/SAML, a "Forward Deployed Finance Partner". 14-day trial. Annual billing saves 25% (verified 2026-10-20: https://cfo.ai/pricing). AI credit top-ups: not re-confirmed on the pricing page fetch (UNVERIFIED). *A secondary source lists older prices ($295 Startup, $1,000 Growth). Use the live page.* |
| Modeling approach | **Reambase / "REAM"**: "a multidimensional calculation engine built specifically for AI agents". Values are tied to business dimensions (Region, Month, Customer) instead of grid coordinates like B7, so every value carries its meaning [S15][V-press; S13]. The product is a driver/formula graph, not a spreadsheet. |
| Integrations | NetSuite, QuickBooks (ledger); Rippling, ADP (payroll); Mercury, Brex (bank); Stripe, Paddle (billing); Salesforce, HubSpot (CRM); Snowflake, Looker (warehouse/BI); Google Sheets, Excel [S13][V]. |
| AI features | Proactive monitoring 24/7, investigation, alerts, scenario modeling, board deck drafting, Slack interface [S13, S15][V]. |
| MCP / API | MCP server on paid tiers [S14][V]. **Corrected 2026-10-20:** the MCP server is **read-write**, not read-only. Endpoint `https://api.cfo.ai/mcp`; no API keys, the user approves the connection once in the browser (approval page valid 60 minutes) and the connection then acts as the user's account; ChatGPT connects via OAuth. Tools are the same workspace tools Ari uses; read-only tools are marked as such. Tools "can read your Model and, when you ask, change Pages, tables, formulas, Scenarios, and connections"; changes apply immediately unless directed into a new Scenario, and every change is in version history so it can be undone (verified 2026-10-20: https://docs.cfo.ai/guides/connect-an-ai-client). The "read-only" wording on cfo.ai refers to **data ingestion** from ledgers and banks ("nothing writes back to your ledger or your bank"), not to MCP (verified 2026-10-20: https://cfo.ai/pricing FAQ). |
| Healthcare templates | None found. |
| Localization | US-centric integrations. Multi-currency UNVERIFIED. |
| Reviews | Too new to have meaningful G2/Reddit signal for "cfo.ai". Legacy Runway reviews not checked in this run (UNVERIFIED). |
| **Relevance** | **This is the closest match to "Finio = your business companion"**: an agent that keeps one live model, aimed at founders, with an engine designed for AI, MCP, and proactive alerts. Copy the architecture (named, dimensional model plus agent plus MCP plus alerts). Avoid the price ($375+/mo is out of reach in Bangladesh) and the US-only integration set. |

#### C2. Pigment
| Field | Detail |
|---|---|
| Positioning | Enterprise "intelligent planning" (FP&A plus business planning). |
| AI features [S18][V] | (Re-checked 2026-10-20 on https://www.pigment.com/ai: Planner is labeled "Coming soon"; Analyst and Modeler carry "Meet the…" calls to action but no explicit "live" label.) **Analyst Agent** (presumed live): scans metrics, flags anomalies, builds reports. **Modeler Agent** (presumed live): "Describe what you want to build in natural language" and it builds governed models. **Planner Agent**: "Coming soon" (scenario simulation and forecasting). **Supervisor Agent**: orchestrates the others. **Custom Agents**: built from uploaded documents. Data, Navigation and Documentation assistants. **Predictions** (ML forecasts). "Frames" for custom interfaces. G2 4.6/5, Gartner 4.7/5 (vendor-cited). |
| MCP [S17, S19, S20][V] | Announcement date: earlier draft said Nov 2025; the announcement blog's structured data shows **3 Sep 2026** (re-checked 2026-10-20), so the launch date is **UNVERIFIED**. Clients: the MCP page names Claude, ChatGPT, Cursor and Codex; the announcement blog names ChatGPT, Claude, ServiceNow and Agentforce. **Mistral was not found on either page (corrected).** **Write:** "Build and edit your Pigment model directly from tools like Claude, Cursor, and Codex" under governed permissions (verified 2026-10-20: https://www.pigment.com/ai/mcp-server). Modeling tools only appear when "advanced mode" is enabled. Enabling MCP requires the Security Administrator, Workspace Administrator or Primary Owner role. **One MCP endpoint per workspace, and separate Test and Deploy endpoints.** Only Number/Integer/Boolean metrics are readable, and only with AI Data Access enabled. A per-block **"AI data access"** switch. Without the "Use AI Agents" permission, all MCP tool calls on that Application fail (verified 2026-10-20: https://kb.pigment.com/docs/mcp-server). **Agent Connectors** let Pigment agents read from Notion, Google Drive and Slack. |
| Pricing | Not public. Vendr-based estimates: median about **$74k/yr** (117 purchases, range about $34k-$168k) or an average of about $87k/yr [S29][S]. |
| Modeling approach | Multidimensional metric/dimension engine with grid views (Y*, prior knowledge, not re-verified). |
| Reviews | Few cons surfaced in this run. One comparison site notes that implementation is "manageable, but not trivial" and that positioning across FP&A and business planning can create expectation gaps for non-finance users [S59][S]. |
| **Relevance** | **Reference design for "AI builds and edits a governed model" and for scoped MCP write**, including per-metric AI access, test vs deploy endpoints, and a permission for agent use. Enterprise-only in practice. |

#### C3. Cube (cubesoftware.com)
| Field | Detail |
|---|---|
| Positioning | "The MCP Server for Finance". An "Agentic Finance Layer" under Excel and Sheets. "Every answer traces to the source transaction" [S21][V]. |
| AI features | Agent teams: **Data Agents, Analyst Agents, Planner Agents, Business Partner Agents**, orchestrated by "Charlie". Shows an AI full-year reforecast against budget [S21, S22][V]. |
| MCP | Clients: Claude, ChatGPT, Copilot, "any MCP-compatible" assistant, over OAuth [S21][V]. An assistant can **publish a scenario back to Cube**, "gated by the Use MCP (Write) permission"; "Reading and writing are separate grants"; everything else is read-only; every change is logged with before/after values and "publishes can be undone"; the connection inherits the user's Cube permissions [S21][V] (upgraded from [S] to verified 2026-10-20: https://www.cubesoftware.com/surfaces/mcp). |
| Pricing [S22][V] | Quote-only. **Tiers are defined by legal-entity count**, and users and dimensions are unlimited on every plan; however the FAQ says the quote depends on "entities, users, data sources, and AI and support levels", so "priced purely per entity" is an over-simplification (corrected 2026-10-20). **Bronze** (1 entity): web, Excel and Sheets, **HIPAA compliant**; no Slack/Teams, Workflows, MCP or SSO. **Silver** (up to 10 entities, "Most popular"): adds Slack, Teams, PowerPoint and Slides, Workflows, **"MCP & headless for AI assistants"**, SSO/SCIM/advanced RBAC. **Gold** (up to 50): multicurrency consolidation included (an add-on on other tiers). **Strategic** (50+ entities or >1TB data). API access is an add-on on any plan (verified 2026-10-20: https://www.cubesoftware.com/pricing). |
| Reviews | Limited customization compared with heavier suites; some ERP data-pull difficulties during setup [S59][S]. |
| **Relevance** | Shows **"headless / MCP as a paid surface"** (MCP only on Silver and up) and **"unlimited users, price by entity"**. Both are useful packaging ideas. |

#### C4. Datarails
| Field | Detail |
|---|---|
| Positioning | "FinanceOS". Consolidates data from 600+ sources into a governed semantic layer and exposes it to AI through an MCP server. Consolidation logic (eliminations, FX, allocations) is applied before agents query anything [S23][V]. Fortune covered the pivot on 10 Mar 2026 [S26]. |
| Pricing [S24][V] | (Tiers verified 2026-10-20: https://www.datarails.com/pricing/; the pricing page does not use the word "MCP".) Quote-only. **Professional** (2 users, 1 integration): FinanceOS, Datarails AI Agents, FinanceOS AI Connector. **Premium** (5 users, 2 integrations): adds Spend. **Expert** (15 users plus 50 viewers, 3 integrations): adds Cash, Close, Receivables, Desk. **AI Storyboards** (live editable presentations). AI chat, automated agents, custom agents. |
| MCP | Endpoint `mcp.datarails.com/mcp`, OAuth 2.1, bounded by Datarails permissions, a **paid feature**. Clients: Claude Code/Desktop/.ai, ChatGPT, Lovable, Copilot (coming) [S25][S, support doc via search; page returned 403]. Tools reported as **read-only** (data model discovery, profiling, filtered rows, grouped aggregations, metrics, generating **Excel "intelligence workbooks"**) [S25][S]. Re-check 2026-10-20: the public MCP page (https://www.datarails.com/finance-mcp-server) confirms 600+ sources, consolidation before agent queries, per-user permission checks, a unified agent-query log, and clients "Claude, ChatGPT, Microsoft Copilot", but does **not** state read-only vs write, so read-only status remains **UNVERIFIED** (support doc still 403). "Paid feature": the FinanceOS AI Connector is included in every (quote-only) tier. |
| Reviews | Lengthy setup; a steep learning curve for advanced features; occasional bugs; costs more than some rivals; weaker dashboards; trouble with subsidiaries on different ERPs [S59][S, Capterra/SelectHub]. |
| **Relevance** | Shows "MCP returns Excel workbooks", a good pattern for Bangladeshi bankers who want Excel. Also shows the cost of being Excel-native: heavy setup. |

#### C5. Abacum
- Positioning: "The AI-native FP&A platform you can actually run." Personas: CFO, FP&A, RevOps, HR. Industry pages include **Healthcare** and Life Sciences, but these are industry pages, not hospital model templates [S27][V].
- AI: **AI Modeler** ("builds financial models from plain-language requests, no formulas needed"). Abacum Intelligence covers backsolving, data cleaning, classification, anomaly detection, modeling, scenario planning, forecasting, formulas and summaries [S27][V].
- Integrations: 700+, plus Excel connector, self-service ETL. SOC 2 Type II, ISO 27001, GDPR [S27][V].
- MCP/API: **not mentioned** on the homepage or pricing page [S27][V] (homepage re-verified 2026-10-20: https://www.abacum.ai/; 700+ integrations, SOC 2 Type II, ISO 27001, GDPR, and "AI Modeler: financial models in plain language. No formulas needed." confirmed). A competitor-authored source says Abacum has an MCP connection listing ChatGPT and Gemini [S30][S]. **UNVERIFIED.**
- Pricing: demo only. Vendr median **$22,500/yr** (4 purchases) [S28][S].
- **Relevance:** **"AI Backsolving"** (goal-seek through AI) and the AI Modeler are features to copy.

#### C6. Drivetrain
- MCP server documented: tenant-specific SSE endpoint (`https://<tenant>.drivetrain.ai/drive/api/v1/public/atlas/sse`); auth by OAuth (Claude, ChatGPT) or a Drivetrain API key header; **metrics retrieval** through natural language [S32][V-vendor docs] (verified 2026-10-20). **Corrected:** a Drivetrain admin role is required only for the API-key path; the Claude OAuth path needs Owner privileges in the Claude workspace to install, and the ChatGPT path needs no specific Drivetrain role. Write access not documented (and read-only not stated either), so treat as read-only.
- Pricing: sales-led, no free tier *(secondary, May 2026)*. Markets "conversational planning" (Drivetrain blog, from search results).

#### C7. Aleph (getaleph.com)
- Hosted MCP at `mcp.getaleph.com/mcp` with OAuth 2.0 and user-level access (tools work on tables "available to the user"); AI features must first be enabled in workspace settings. Connection guides for Claude Desktop/Claude.ai, Claude Code, Cursor, VS Code with Copilot and ChatGPT [S31][V-vendor] (verified 2026-10-20: https://getaleph.com/apps/mcp). "Entity scoping" is **not documented** on that page (UNVERIFIED).
- **Corrected 2026-10-20: Aleph's MCP supports writes.** Tools include `manage_block` (create, update or delete blocks), `manage_dashboard` (update dashboard properties, layouts and filters), `patch_pass_through_columns` and `trigger_integration_refresh` (verified 2026-10-20: https://getaleph.com/apps/mcp).
- Pricing not public. Estimated $20k-$40k/yr for 100-500 users *(CFO Shortlist estimate)* [S31][S].
- Aleph publishes a **useful but self-interested** MCP comparison of FP&A vendors, last updated Oct 2026 [S30]. Its claims about rivals are marked [S] throughout this report.

#### C8. Vena
- **MCP GA.** Works with Claude, ChatGPT and Microsoft Copilot. 2FA. Admin onboarding [S33][V-changelog] (verified 2026-10-20). The **"May 2026" GA date is UNVERIFIED**: the changelog entry and index show no dates (other MCP entries have June and July 2026 slugs).
- Per Vena's FAQ the server is **read-only today** for retrieving and analyzing data. Write-back happens through the Excel template add-in, and "Future capabilities may include creating or modifying models, data tools and related assets" (no timeline) [S33][V] (verified 2026-10-20: https://developers.venasolutions.com/docs/faq-limitations).
- Vena Copilot for Microsoft Teams launched in 2025 [S33-search].

#### C9. Planful, Anaplan, Workday Adaptive (enterprise; brief)
- Per Aleph's Oct 2026 survey (secondary, competitor-authored): **Planful**, vendor MCP server, read-only. **Anaplan**, MCP through an AI Gateway, read-only planning data. **Workday Adaptive**, MCP server in preview, with production scheduled for 16 Oct 2026 [S30][S]. **UNVERIFIED** on primary sources.
- Out of scope for Finio's market. Listed for completeness.

#### C10. Bob Finance (formerly Mosaic, HiBob)
- Acquisition announced 13 Feb 2025 [S34]. mosaic.tech now 301-redirects to hibob.com/finance [V].
- Features on the page: 30+ live integrations, 150+ out-of-the-box metrics, custom metric builder, connected three-statement models, vendor-level budget vs actuals, unlimited scenarios, AI that "identifies performance drivers, summarizes trends, drafts board-ready presentations". **Being redesigned; returns "in a few months"** [S34][V] (verified 2026-10-20: https://www.hibob.com/finance/). "MCP: live people context for AI" appears in HiBob's navigation, with no detail.
- Claim: "60-70% of customers are switching from spreadsheets" [S34][V]. That is a **useful signal for Finio's buyers, who are also leaving spreadsheets**.

#### C11. Causal (now Lucanet) and the Lucanet Modeler Agent
- Causal was well known for **named-variable, formula-in-plain-English modeling, with Monte Carlo ranges**. That description comes from prior knowledge and was not re-verified (Y*). It is now part of Lucanet, with no public pricing [S35][V].
- **Lucanet Modeler Agent**: "Describe the model you need in plain language, and watch it come together in real time, formulas included." Pattern-based AI forecasting. Your team "reviews and approves every output". Regional data residency [S36][V-vendor webinar page] (verified 2026-10-20; the page gives no webinar or launch date, so launch timing stays UNVERIFIED).
- **Relevance:** Causal's old UX (variables as readable formulas, ranges for uncertainty) is still the best **human-readable model** design to copy, and suits Finio's non-finance users such as hospital founders.

#### C12. Fuel Finance ("Fuel AI CFO")
- A chat assistant on top of a Fuel FP&A account: what-if scenarios, alerts, dashboards. Integrations include QuickBooks, HubSpot, Stripe and banks. **Early access/beta with a waitlist** [S55][V-vendor, possibly stale]. Ukraine/US based.

#### C13. Concourse (concourse.ai)
- "The AI execution layer for enterprise finance." Prebuilt agents (flux/variance, close, forecasting, AR, weekly business reviews) plus custom agents. **Outputs delivered into email, Slack, Teams, Excel, PowerPoint, ChatGPT and Claude.** Shows SQL/Python transparency. Uses multiple models per task. SOC 1/2 Type II. Customers include Palo Alto Networks [S52][V].
- $12M Series A, Jan 2026. "Start for free… usage-based plans" per the press release [S52][S]. The current site is sales-led.
- **Relevance:** "Deliver the answer wherever the user already is", including **inside Claude and ChatGPT**. In Bangladesh the equivalent surface is WhatsApp (recommendation, not research).

### 2.D AI-native accounting / ERP (actuals sources, and the best MCP-safety patterns)

#### D1. Digits
| Field | Detail |
|---|---|
| Positioning | AI-native general ledger. "24/7 AI bookkeeping". Ask Digits (chat). AI quality review. Agentic Close for firms [S37][V]. |
| Pricing [S37][V] | **Essentials $65/mo**, **Core $100/mo** (dimensional accounting, automated schedules), **Pro $250/mo** ("Coming soon"; adds budget vs actuals). 30-day trial. **US entities only.** One subscription per business or location. **Accounting firms are billed per client account, not per seat**; "Firm Free Books" is free until a paying client is added (verified 2026-10-20: https://digits.com/pricing). |
| MCP | **Free MCP server** launched 21 Apr 2026, read-only by design [S38][V-press] (UNVERIFIED on re-check 2026-10-20: GlobeNewswire returned 403). **Write MCP launched 13 Oct 2026**: agents can create, update and delete records in transactions (including journal entries), bills, invoices and chart of accounts. **Locked Periods**: each proposed edit to a locked period goes to a review queue for an admin to approve or reject before it posts. Agents act under the signed-in user's permissions. "Available today at no cost to Digits customers". Clients: Claude, ChatGPT, Cursor "and any MCP-compatible tool" [S39][S, CPA Practice Advisor] (verified 2026-10-20). Developer API and MCP are on every plan [S37][V] (verified 2026-10-20). |
| **Relevance** | **The best write-safety pattern to copy**: open periods are editable, locked or published ones need human approval. For Finio, a "published version" (sent to an investor or bank) should be locked the same way. |

#### D2. Puzzle
- Pricing [S40][V]: **Starter $30/mo** (1 seat, **25 lifetime AI credits**), **Core $72/mo** (5 seats, **25 lifetime AI credits**), **Complete $120/mo** (unlimited seats, 100 AI credits/mo), **Scale $360/mo** (unlimited seats, 300 AI credits/mo). **Corrected 2026-10-20:** the page has a Monthly/Yearly toggle ("Yearly · Save 20%") but does not state which billing cycle the displayed prices reflect, so "monthly equivalents on annual billing" is UNVERIFIED. Bookkeeping add-on: "Core + Expert Reviewed" $171/mo including software (only up to $10K/mo expenses); Full Service priced by slider. AI Suite (Chat, Cowork, Close) on all plans (verified 2026-10-20: https://puzzle.io/pricing).
- MCP [S40][V]: **read-only by default; read-write is opt-in, and "Built-in approval checks require your confirmation for proposed transaction updates"** (verified 2026-10-20: https://puzzle.io/api-mcp). Choose which companies to expose. Sessions **re-authenticate every 5 days**. Built-in **skills** guide agents through categorization, reconciliation and close. Clients: Claude.ai/Desktop/Code, ChatGPT, Codex, Cursor, Windsurf. Currently alpha and rate-limited. API on request (Brex, Deel, Ramp build on it).
- Company news: "Puzzle 2.0", with a new CEO and CTO, Sep 2026 *(secondary, directory)*. UNVERIFIED.
- **Relevance:** Shows **AI credits metered by tier** and **"skills shipped with the MCP server"**. Finio's MCP should ship skills such as "build a hospital model" and "prepare a bank loan pack".

#### D3. Rillet
- AI-native ERP: real-time general ledger, continuous close, AI agents "with complete audit trails and human sign-off where required". 600+ customers. **$100M Series C at a $1B valuation, Aug 2026** (ICONIQ) [S41][V-press].
- MCP: hosted at `https://api.rillet.com/mcp` (HTTP). **OAuth2 (primary) or API-key bearer.** Mirrors the public API. Agents only get tools the user is allowed to use. Clients: Claude Desktop/Web, Claude Code, Cursor [S41][V-docs] (verified 2026-10-20: https://docs.api.rillet.com/v2.0/docs/mcp). The current doc does **not** mention a sandbox endpoint and does not say which tools write (both UNVERIFIED).

#### D4. Campfire
- AI-native ERP for startups. **Ember** is the AI accounting agent. **"The first ERP with an MCP store"** (14 May 2026): Ember connects to Ramp, HubSpot, Stripe and Salesforce, and **users can paste any hosted MCP server URL**. Ember drafts accruals, reconciles Stripe, produces **cash forecasts from unposted AP, open POs and live CRM pipeline**, and drafts invoices. **Every action Ember takes "creates a real entry in your books — timestamped, attributed, auditable", attributed to Ember in the audit trail** [S42][V-vendor] (verified 2026-10-20: Campfire blog dated 14 May 2026).
- Pricing: contact sales [S42][S]. $35M Series A, Jun 2025 [S42][V-press].
- **Relevance:** Finio as an **MCP client** (Finio's bot pulling from the user's other tools) is a V2 idea. Tagging every agent action in the audit log is a V1 must-have.

#### D5. Numeric
- Has broadened from close management into **ERP replacement**. Products: ERP Replacement, Close & Analytics, Cash, Billing & Revenue (ASC 606). In-app AI is called "Prism". Quote-only, priced by transactions and seats [S43][V].
- **MCP: bidirectional** (corrected 2026-10-20). The MCP blog post is dated **15 Oct 2026**; the earlier "Apr 2026" date is UNVERIFIED. It reads tasks, comment threads, task event history, reports, GL transaction lines and chart of accounts, and **writes** tasks (create, edit, reassign, submit), comments and flux explanations, and builds reports. **There is no journal-entry posting tool on Numeric's own server**; in the accruals workflow the entry is posted to NetSuite/QuickBooks via that GL's MCP (corrected). It enforces the user's Numeric role server-side over per-user OAuth. Tool enablement is controlled by **the Claude administrator**, who can also restrict the connector to read-only for the workspace; users can require manual approval before writes. The server runs inside Numeric's SOC 2 Type II environment and "will be in scope for the 2026 annual audit" [S43][V-vendor help/blog] (verified 2026-10-20: https://numeric.io/blog/numeric-mcp-server ; https://help.numeric.io/articles/5446387341-what-is-the-numeric-mcp).

#### D6. Basis
- AI agents for **accounting firms**, including autonomous preparation of a partnership tax return. **$100M Series B at $1.15B, 24 Feb 2026** (led by Accel, GV and Lloyd Blankfein) [S44][V-press] (verified 2026-10-20: SiliconANGLE). No MCP found. Not a modeling competitor.

#### D7. QuickBooks Online (Intuit)
- **Official open-source MCP server** `intuit/quickbooks-online-mcp-server`: **145 tools, 29 entity types, 11 reports** (P&L, BS, CF, TB, GL, aging). **Read and write** (create, update, delete for most entities; tax codes/rates/agencies are read-only and some entities have no delete), with `QUICKBOOKS_DISABLE_WRITE/UPDATE/DELETE` flags. **Local stdio, not hosted.** MIT/Apache licence inconsistency on the page [S45][V] (verified 2026-10-20: https://github.com/intuit/quickbooks-online-mcp-server).
- Intuit Assist plus agents (Accounting, Payments, Finance, Customer) *(secondary)*. UNVERIFIED.
- **Relevance:** A future **actuals import** source for Finio. QuickBooks has limited use in Bangladesh; Tally and local ERPs are more common (UNVERIFIED market claim, needs local validation).

#### D8. Xero
- Official **XeroAPI MCP server**: read and write, **self-hosted local stdio**, needs an OAuth app, tested with Claude Desktop and Cursor [S46][V-developer FAQ via search].
- **JAX ("Just Ask Xero")** is the in-product AI companion and is separate from MCP *(secondary)*.
- Hosted third-party MCP options exist (StackOne, 71 actions) [S46][S].

### 2.E Stripe (MCP reference implementation)
- Remote MCP at `https://mcp.stripe.com`. **OAuth for interactive clients; "agent API keys" for autonomous agents.** **Corrected 2026-10-20:** customers must migrate by 30 Nov 2026; "Starting in December, Stripe MCP will stop accepting full-access secret keys **and restricted API keys without the Agent tag**" (unsupported keys get a 401 with an OAuth discovery challenge). Permissions are set **per environment (live vs sandbox)**. Admins can switch MCP on or off for the whole team, configured separately for live and sandbox. Users and admins can see and revoke OAuth sessions, scoped to the account and environment being viewed [S47][V] (verified 2026-10-20: https://docs.stripe.com/mcp).
- Tools: `stripe_api_search/details/read/write` (a **generic read/write over the API**, which keeps the context window small); analytics in preview; docs search; implementation planner [S47][V].
- **Human confirmation:** some writes (refunds, outbound payments) return a URL that a person must open and approve. Approval gives the agent a token to retry. Approvals expire after **24 hours** [S47][V].
- Also recommends **turning on client tool-approval** and warns about prompt injection across servers [S47][V].
- **Relevance:** **The best public template for Finio's MCP design** (auth, scopes, sandbox, confirmation tokens, session revocation, tool-call logs).

### 2.F Institutional research / IB AI (adjacent)
| Product | Positioning | Status / funding | Pricing | MCP / API | Relevance |
|---|---|---|---|---|---|
| **Rogo** (rogo.com) | AI platform for financial institutions; "hundreds of purpose-built financial agents"; 450+ institutions, 60K users [S48][V] | Independent. $160M Series D at $2B, Apr 2026 [S48][S]. Acquired Arvo [S48][S] | Demo/sales | Not mentioned [S48][V] | Low (IB) |
| **Hebbia** | "AI built for the rigor of finance". **Matrix** (rows = companies, columns = questions, each cell sourced from documents) and **Max** ("top bucket analyst") [S49][V] | Independent. No acquisition found [S49][S] | Demo only | Not mentioned [S49][V] | The **Matrix grid** is good UX for sourced assumptions |
| **Model ML** | Agentic platform for research, due diligence, modeling and documents; outputs to Word, PowerPoint and Excel [S50][S] | $75M Series A, Nov 2025 [S50][S] | Enterprise | UNVERIFIED | Low |
| **Daloopa** | Fundamentals for 4,300+ tickers, every data point linked to its source [S51][V] | Independent | Enterprise | **Hosted MCP** `mcp.daloopa.com/server/mcp` (verified 2026-10-20). **Corrected:** the docs' tool list has **10 tools** (discover companies/series/documents, fundamentals, document content, stock prices, skills, search, expert-call transcripts on request), although the overview text still says "three tools". Auth method and explicit read-only status are not stated on the page (UNVERIFIED); all tools are read/search in nature [S51] | Shows that **"every number links to its source"** is a selling point |

---

## 3. Capability snapshot: MCP, API, chat-to-edit, voice, agents

| Product | Hosted MCP server | MCP **write** | Public API | In-app chat | **Chat edits the model** | Voice input | Agents / proactive |
|---|---|---|---|---|---|---|---|
| Claude for Excel | Client only (consumes connectors) [S2] | n/a | Claude API | Y | Y [S2] | Not in add-in docs (UNVERIFIED); Claude apps have voice mode [S3] | Skills [S1] |
| Excel Agent Mode | Client (Copilot Studio supports MCP) | n/a | Graph/Office JS | Y | Y [S7] | UNVERIFIED | Analyst agent [S56] |
| ChatGPT for Excel/Sheets | Client (MCP for proprietary sources) [S8] | n/a | OpenAI API | Y | Y [S8] | UNVERIFIED in add-in | - |
| Gemini in Sheets | UNVERIFIED | n/a | - | Y | Y (plan, then build; side-by-side) [S9] | UNVERIFIED | - |
| Shortcut | Not mentioned [S10, S11] | - | **Y** (Platform API, Pro) [S10] | Y | Y | N found | CLI workflows [S11] |
| Quadratic | **Y** [S54] | **Y** (write cells/formulas) [S54] | UNVERIFIED | Y | Y | N found | - |
| **cfo.ai (formerly Runway)** | **Y** (paid tiers/trial; `api.cfo.ai/mcp`) [S14] | **Y** (Pages, tables, formulas, Scenarios, connections; versioned) (verified 2026-10-20: docs.cfo.ai) | Docs site with agent guide (docs.cfo.ai); REST API UNVERIFIED | Y (Slack) | Y [S13] | N found | **Ari: proactive 24/7 monitoring and alerts** [S13, S15] |
| **Pigment** | **Y** [S17] | **Y** (build/edit model; advanced mode) [S17, S19] | Y* | Y | Y (Modeler Agent) [S18] | N found | Analyst, Modeler, Planner (soon), Supervisor, Custom [S18] |
| **Cube** | **Y** (Silver+) [S21, S22] | **Y** (publish scenario; "Use MCP (Write)") [S21] | Add-on [S22] | Y | Y | N found | Data/Analyst/Planner/Business Partner agents [S21] |
| Datarails | **Y** (included in all quote-only tiers) [S23, S25] | N? (read-only per secondary [S25]; UNVERIFIED on primary) | UNVERIFIED | Y | UNVERIFIED | N found | AI agents, custom agents, Storyboards [S24] |
| Abacum | UNVERIFIED [S27 vs S30] | UNVERIFIED | N found | Y | Y (AI Modeler) [S27] | N found | Anomaly detection, AI forecasting [S27] |
| Drivetrain | **Y** [S32] | N documented | UNVERIFIED | Y | UNVERIFIED | N found | "Conversational planning" |
| Aleph | **Y** [S31] | **Y** (blocks, dashboards; verified 2026-10-20) [S31] | UNVERIFIED | Y | UNVERIFIED | N found | - |
| Vena | **Y** (GA May 2026) [S33] | **N** (read-only; write via Excel) [S33] | Y* | Y (Vena Copilot) | via Excel | N found | Teams Copilot |
| Lucanet (Causal) | UNVERIFIED | - | - | Y (Lume) | Y (Modeler Agent) [S36] | N found | Workflow agents [S36] |
| **Digits** | **Y** (free) [S38] | **Y** (Oct 2026, Locked Periods) [S39] | **Y** (all plans) [S37] | Y (Ask Digits) | Y via MCP write | N found | 24/7 AI bookkeeping, Agentic Close [S37] |
| **Puzzle** | **Y** (alpha) [S40] | **Opt-in, with confirmation** [S40] | Y (on request) [S40] | Y | P | N found | AI Close, Cowork [S40] |
| Rillet | **Y** [S41] | Mirrors API (UNVERIFIED which writes) | **Y** [S41] | Y | Y* | N found | Agents in the ledger [S41] |
| Campfire | Acts as **MCP client** ("MCP store") [S42]; server UNVERIFIED | - | UNVERIFIED | Y | Y (Ember) | N found | Ember [S42] |
| Numeric | **Y** [S43] | **Y** (tasks, comments, flux explanations; no JE tool) [S43] | UNVERIFIED | Y (Prism) | Y | N found | Prism daily review items [S43] |
| QuickBooks | **Y** (official, *local stdio*) [S45] | **Y** (flags to disable) [S45] | **Y** | Intuit Assist [S] | Y* | UNVERIFIED | Intuit agents [S] |
| Xero | **Y** (official, *local*) [S46] | **Y** [S46] | **Y** | JAX [S] | Y* | UNVERIFIED | JAX |
| **Stripe** | **Y** [S47] | **Y** (plus human confirmation) [S47] | **Y** | - | - | - | - |
| Daloopa | **Y** (10 read/search tools) [S51] | N found [S51] | Y | - | - | - | - |

**Key reading:**
- **No finance or modeling vendor was found offering voice input or push-to-talk.** (Consumer Claude/ChatGPT apps have voice mode, but not inside a finance model.) Finio's "press Option/Alt and speak" is a **differentiator**. Bangla speech makes it even more distinctive.
- **Chat-to-edit is now common.** Without it Finio would look dated.
- **MCP write with governance** (cfo.ai, Pigment, Cube, Aleph, Digits, Puzzle, Stripe, Numeric) is the frontier. **Many FP&A MCP servers are still read-only or document only reads** (Vena confirmed; Drivetrain, Datarails, Planful, Anaplan unconfirmed). Corrected 2026-10-20: cfo.ai and Aleph were previously listed as unverified/read-only and are now confirmed write-capable.

---

## 4. Feature parity matrix (107 features, 12 products)

**Columns:**
- CLX = Claude for Excel
- MXA = Excel Copilot / Agent Mode
- CGX = ChatGPT for Excel
- GEM = Gemini in Sheets
- SHC = Shortcut
- CFO = cfo.ai (formerly Runway)
- PIG = Pigment
- CUB = Cube
- DTR = Datarails
- ABA = Abacum
- DIG = Digits
- PUZ = Puzzle

**Cell legend:**
- **Y** = offered, verified (see profile sources)
- **Y\*** = believed offered (category norm or prior knowledge), not re-verified 2026-10-20
- **P** = partial, add-on, higher tier only, or preview
- **G** = the AI can *generate* it inside a spreadsheet, but it is not a native, maintained product feature
- **N** = not offered or not found on the vendor pages checked
- **?** = unknown or UNVERIFIED
- **-** = not applicable

**Class:**
- **TS** = table-stakes (nearly everyone in the relevant segment has it)
- **C** = common
- **D** = differentiator
- **E** = enterprise-only

**Finio V1:** MUST / SHOULD / LATER / SKIP (recommendation).

### A. Modeling engine
| # | Feature | Class | CLX | MXA | CGX | GEM | SHC | CFO | PIG | CUB | DTR | ABA | DIG | PUZ | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A1 | Spreadsheet grid (cells + formulas) | C | Y | Y | Y | Y | Y | P | Y* | Y | Y | P | N | N | SHOULD (grid *view* over a structured model) |
| A2 | Named-variable / driver graph (values carry meaning, not "B7") | D | N | N | N | N | N | Y | Y* | P | N | Y* | N | N | **MUST (core architecture)** |
| A3 | Multi-dimensional (region, product, department, facility) | C | G | G | G | G | G | Y | Y* | Y | Y* | Y* | P | P | SHOULD (segments/departments in V1) |
| A4 | Monthly time engine with fiscal calendar | TS | G | G | G | G | G | Y* | Y* | Y* | Y* | Y* | Y | Y | **MUST** (Bangladesh fiscal year Jul-Jun) |
| A5 | Prebuilt model template library | C | P (Skills) | ? | ? | N | Y | ? | Y* | ? | Y* | Y* | N | N | **MUST** |
| A6 | **Healthcare / hospital / clinic templates** | D (white space) | N | N | N | N | N | N | N | N | N | P (industry page only) | N | N | **MUST** |
| A7 | Natural language to full model | C (becoming TS) | Y | Y | Y | Y | Y | Y | Y | Y | ? | Y | N | N | **MUST** |
| A8 | Trace/explain any number to drivers or source (citations) | C | Y | Y* | Y* | ? | Y | Y | ? | Y | ? | ? | Y | ? | **MUST** |
| A9 | Goal seek / backsolve | C | Y* | Y* | Y* | ? | ? | ? | ? | ? | ? | Y | - | - | SHOULD ("what price do I need to break even?") |
| A10 | Correct circularity (interest on average cash/debt) | D | N | N | N | ? | N | ? | ? | ? | ? | ? | - | - | **MUST** (iterative solver; every AI tool scored 0 in WSP [S12]) |
| A11 | Automatic integrity checks (BS balances, cash ties) | C | G | G | G | G | G | ? | ? | ? | ? | ? | Y | Y | **MUST** |
| A12 | Deterministic engine; LLM never does arithmetic | TS | Y | Y | Y | Y | Y | Y | Y* | Y* | Y* | Y* | Y | Y | **MUST** |

### B. Inputs and drivers
| # | Feature | Class | CLX | MXA | CGX | GEM | SHC | CFO | PIG | CUB | DTR | ABA | DIG | PUZ | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| B1 | Driver-based revenue (volume x price, funnels) | TS | G | G | G | G | G | Y | Y* | Y* | Y* | Y* | N | N | **MUST** |
| B2 | Headcount / workforce planning | TS (FP&A) | G | G | G | G | G | Y | Y* | Y* | Y* | Y | N | N | **MUST** (doctors, nurses, shifts) |
| B3 | Pricing tiers / plan mix | C | G | G | G | G | G | ? | Y* | ? | ? | ? | N | N | **MUST** |
| B4 | Cohort / retention modeling | C | G | G | G | G | G | ? | Y* | ? | ? | ? | N | N | SHOULD |
| B5 | Debt / loan schedules | C | G | G | G | G | G | Y* | Y* | Y* | ? | ? | N | N | **MUST** (hospital project finance) |
| B6 | Capex and depreciation schedules | C | G | G | G | G | G | Y* | Y* | Y* | ? | ? | ? | ? | **MUST** |
| B7 | Working capital (AR/AP/inventory days) | C | G | G | G | G | G | Y* | Y* | Y* | ? | ? | N | N | **MUST** (insurance and corporate receivables) |
| B8 | Seasonality / ramp curves | C | G | G | G | G | G | Y* | Y* | Y* | ? | ? | N | N | SHOULD |
| B9 | Per-assumption source/benchmark citation | D | P (connectors) | P (web) | P | Y (web/workspace) | Y (trace to source files) | ? | ? | ? | ? | ? | N | N | **MUST** (Bangladesh benchmark library) |

### C. Statements and accounting
| # | Feature | Class | CLX | MXA | CGX | GEM | SHC | CFO | PIG | CUB | DTR | ABA | DIG | PUZ | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| C1 | P&L | TS | G | G | G | G | G | Y | Y* | Y | Y | Y | Y | Y | **MUST** |
| C2 | Balance sheet | TS | G | G | G | G | G | Y* | Y* | Y* | Y* | Y* | Y | Y | **MUST** |
| C3 | Cash-flow statement | TS | G | G | G | G | G | Y* | Y* | Y* | Y* | Y* | Y | Y | **MUST** |
| C4 | Integrated three-statement *forecast* | TS (FP&A) | Y | G | G | G | Y | Y* | Y* | Y* | Y* | Y* | N | N | **MUST** |
| C5 | Multi-entity consolidation | E | N | N | N | N | N | P | Y* | Y | Y | ? | N | P | LATER |
| C6 | Multi-currency and FX | C | G | G | G | G | G | ? | Y* | P (add-on/Gold) | Y | ? | N (US only) | ? | **MUST** (BDT base, USD reporting, FX assumption) |
| C7 | Local tax engine (VAT, corporate tax, AIT/TDS) | D | N | N | N | N | N | N | N | N | N | N | P (US) | P (US) | **MUST** (Bangladesh) |
| C8 | Actuals ledger / bookkeeping (system of record) | - | N | N | N | N | N | N | N | N | N | N | Y | Y | **SKIP** (integrate; don't build) |

### D. Startup / SaaS / operating metrics
| # | Feature | Class | CLX | MXA | CGX | GEM | SHC | CFO | PIG | CUB | DTR | ABA | DIG | PUZ | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| D1 | MRR/ARR and waterfall | C | G | G | G | G | G | Y* | Y* | ? | Y* | Y* | N | P | **MUST** (already in PoC) |
| D2 | Churn / NRR / GRR | C | G | G | G | G | G | Y* | Y* | ? | Y* | Y* | N | N | **MUST** |
| D3 | CAC / LTV / payback | C | G | G | G | G | G | Y* | Y* | ? | Y* | Y* | N | N | **MUST** |
| D4 | Burn and runway | TS | G | G | G | G | G | Y | Y* | Y* | Y* | Y* | ? | Y | **MUST** |
| D5 | Cap table / dilution / round modeling | D | G | G | G | G | G | N | N | N | N | N | N | N | SHOULD (already in PoC) |
| D6 | Valuation (DCF, comps) | C (IB) | Y (Skills) | G | G | G | Y | N | N | N | N | N | N | N | SHOULD |
| D7 | Non-SaaS operating KPIs (bed occupancy, ARPOB, ALOS, payer mix, OT utilization) | D | G | G | G | G | G | N | N | N | N | N | N | N | **MUST** (hospital template) |

### E. Scenarios and analysis
| # | Feature | Class | CLX | MXA | CGX | GEM | SHC | CFO | PIG | CUB | DTR | ABA | DIG | PUZ | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| E1 | Named scenarios (base/best/worst) | TS | G | G | G | G | G | Y | Y | Y | Y | Y | N | N | **MUST** |
| E2 | Side-by-side scenario comparison | C | G | G | G | G | G | Y* | Y* | Y* | Y* | Y* | N | N | **MUST** |
| E3 | Sensitivity / tornado tables | C | P (no Data Tables) | G | G | G | G | ? | ? | ? | ? | ? | N | N | **MUST** |
| E4 | Monte Carlo / ranges | D | N | N | N | N | N | ? | ? | ? | ? | ? | N | N | LATER (Causal-style ranges) |
| E5 | Budget vs actuals variance | TS (FP&A) | G | G | G | G | G | Y* | Y* | Y | Y | Y | P (Pro, coming soon) | Y | SHOULD (V1.1 after actuals import) |
| E6 | Rolling reforecast | C | G | G | G | G | G | Y | Y* | Y | Y* | Y* | N | N | LATER |
| E7 | ML / AI statistical forecasting | C | N | N | N | N | N | Y | Y | Y | Y | Y | N | N | LATER |
| E8 | Conversational what-if ("hire 30 reps → EBITDA") | C | Y | Y | Y | Y | Y | Y | P (Planner soon) | Y | ? | Y | N | N | **MUST** |

### F. Actuals and integrations
| # | Feature | Class | CLX | MXA | CGX | GEM | SHC | CFO | PIG | CUB | DTR | ABA | DIG | PUZ | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F1 | Accounting connectors (QBO/Xero/NetSuite) | TS (FP&A) | N | N | N | N | N | Y | Y* | Y | Y | Y | - | - | SHOULD (Excel/CSV first; Tally/QBO/Xero later) |
| F2 | Bank feeds | C | N | N | N | N | N | Y | ? | ? | ? | ? | Y (12k+) | Y | LATER |
| F3 | CRM (Salesforce/HubSpot) | C | N | N | N | N | N | Y | Y* | Y | Y | Y | N | N | LATER |
| F4 | HRIS / payroll | C | N | N | N | N | N | Y | Y* | Y | Y | Y | Y | ? | LATER |
| F5 | Billing / payments (Stripe etc.) | C | N | N | N | N | N | Y | Y* | Y | Y | ? | ? | Y | LATER (bKash/Nagad/SSLCommerz) |
| F6 | Data warehouse (Snowflake etc.) | E | N | N | N | N | N | Y | Y* | Y | Y | ? | N | N | SKIP |
| F7 | CSV / Excel import | TS | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | **MUST** |
| F8 | Live two-way Excel/Sheets sync | C | - | - | - | - | - | Y | ? | Y | Y | Y | N | N | SHOULD (export in V1, sync later) |
| F9 | External market/benchmark data | C (IB) | Y | Y (web) | Y | Y (web) | ? | N | N | N | N | N | N | N | SHOULD (Bangladesh public datasets) |
| F10 | "600+ integrations" breadth | E | - | - | - | - | - | P (Ent 600+) | ? | ? | Y (600+) | Y (700+) | Y (banks) | ? | **SKIP** |

### G. Collaboration and governance
| # | Feature | Class | CLX | MXA | CGX | GEM | SHC | CFO | PIG | CUB | DTR | ABA | DIG | PUZ | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| G1 | Real-time multi-user editing | C | Y (Excel co-auth) | Y | Y | Y | ? | ? | Y* | ? | ? | ? | ? | Y | SHOULD |
| G2 | Comments / notes | C | Y* | Y* | Y* | Y* | ? | ? | Y* | ? | ? | ? | Y | ? | SHOULD |
| G3 | Version history / restore | TS | Y* | Y* | Y* | Y* | ? | ? | Y* | ? | ? | ? | ? | P (Scale) | **MUST** |
| G4 | Roles / permissions (RBAC) | TS | P | P | P | P | P (Ent) | ? | Y | Y (Silver+) | Y | ? | Y | ? | **MUST** (owner/editor/viewer/advisor) |
| G5 | Approval workflows | E | N | N | N | N | N | ? | Y* | Y (Silver+) | ? | ? | P (locked-period queue) | N | LATER |
| G6 | Audit log including AI-agent actions | C | N (not in Ent audit log) | ? | ? | ? | ? | ? | ? | Y (lineage) | Y (unified audit log) | ? | ? | ? | **MUST** (tag every agent change) |
| G7 | Locked / published versions | D | N | N | N | N | N | ? | P (Test vs Deploy) | ? | ? | ? | Y (Locked Periods) | ? | **MUST** |
| G8 | Preview/diff and human confirm before AI edits apply | D | Y (confirm risky ops, overwrite protection) | ? | ? | Y (plan review) | ? | ? | ? | ? | ? | ? | Y (review queue) | Y (confirm) | **MUST** |

### H. Reporting and sharing
| # | Feature | Class | CLX | MXA | CGX | GEM | SHC | CFO | PIG | CUB | DTR | ABA | DIG | PUZ | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| H1 | Dashboards and charts | TS | G | G | G | Y | G | Y | Y | Y | Y | Y | Y | Y | **MUST** |
| H2 | Board / investor deck generation | C | Y (via PowerPoint add-in) | Y* | ? | ? | Y | Y | Y* | Y (Slides) | Y (Storyboards) | Y (summaries) | N | N | SHOULD (PoC already has a pitch deck) |
| H3 | PDF export | C | Y* | Y* | Y* | Y* | ? | ? | Y* | Y* | Y* | Y* | Y* | Y* | **MUST** |
| H4 | Excel export with live formulas | C | Y | Y | Y | Y (Sheets) | Y | ? | ? | Y | Y | Y | ? | ? | **MUST** (Bangladeshi bankers and investors expect Excel) |
| H5 | External view-only share link | C | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | **MUST** |
| H6 | Proactive alerts / scheduled digests | D→C | N | N | N | N | N | Y | Y (Analyst) | Y* | Y (automated agents) | Y (anomalies) | Y* | ? | SHOULD |
| H7 | Slack / Teams surface | C | N | Y (Teams) | N | N | N | Y (Slack) | Y* | Y | Y (M365 Copilot agent) | ? | ? | ? | LATER (WhatsApp/email more relevant locally) |
| H8 | Lender / feasibility report pack (bank-loan format) | D | N | N | N | N | N | N | N | N | N | N | N | N | **MUST** (hospital and SME persona) |

### I. AI
| # | Feature | Class | CLX | MXA | CGX | GEM | SHC | CFO | PIG | CUB | DTR | ABA | DIG | PUZ | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| I1 | In-app chat over the model | TS (2026) | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | **MUST** |
| I2 | Chat-to-edit (AI changes assumptions/structure) | C | Y | Y | Y | Y | Y | Y | Y | Y | ? | Y | Y (via MCP) | P | **MUST** |
| I3 | Variance / driver explanation | C | Y | Y* | Y* | ? | Y | Y | Y | Y | Y | Y | P | P | SHOULD |
| I4 | Anomaly detection | C | N | N | N | N | N | Y | Y | Y* | ? | Y | Y | Y | LATER |
| I5 | Autonomous 24/7 monitoring agent | D | N | N | N | N | N | Y | Y | Y | Y | ? | Y | Y | LATER (V2) |
| I6 | Specialist agent roster (analyst/modeler/planner) | C (FP&A) | P (Skills) | Y* (Analyst) | N | N | N | N (single Ari) | Y | Y | Y | P | N | N | SHOULD (internal; user sees one "Finio bot") |
| I7 | User-defined custom agents/skills | D | Y (Skills) | ? | ? | N | ? | ? | Y | ? | Y | ? | N | Y (MCP skills) | LATER |
| I8 | Document ingestion (PDF/quotes/bank statements → assumptions) | C | Y* | Y* | Y* | Y (files/emails) | Y | ? | Y (custom agents from docs) | ? | ? | ? | Y (vault) | Y (inbox) | SHOULD |
| I9 | **Voice / push-to-talk inside the product** | D | N found | ? | ? | ? | N | N | N | N | N | N | N | N | **MUST** (founder requirement) |
| I10 | **Bangla-language AI and UI** | D | ? (model only) | ? | ? | N (US English only) | N | N | N | N | N | N | N | N | **MUST** |
| I11 | Model choice / BYO model / BYOK | E | Y (Bedrock/Vertex/Foundry) | Y (OpenAI/Anthropic) | N | N | Y (Ent BYOK) | ? | ? | ? | ? | ? | ? | ? | LATER |
| I12 | Published accuracy benchmarks/evals | D | P (Vals AI cited) | N | N | Y (SpreadsheetBench) | Y | N | N | N | N | N | Y (95% auto-book claim) | Y (85-90% claim) | SHOULD (golden-model test suite) |
| I13 | Prompt-injection guardrails / confirmations | C | Y | ? | ? | ? | ? | ? | ? | ? | ? | ? | Y | Y | **MUST** |
| I14 | AI usage metering / credits | C | Y (plan limits) | Y | ? | Y (limits after 15 Jul) | Y (credits) | Y (top-ups) | ? | ? | ? | ? | N | Y (credits) | **MUST** |

### J. API and MCP
| # | Feature | Class | CLX | MXA | CGX | GEM | SHC | CFO | PIG | CUB | DTR | ABA | DIG | PUZ | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| J1 | Public REST API | C | - | - | - | - | Y (Pro) | ? | Y* | P (add-on) | ? | N found | Y | Y (on request) | **MUST** (MCP sits on it) |
| J2 | Hosted remote MCP server (OAuth) | TS (B2B finance, 2026) | client | client | client | ? | N | Y | Y | Y (Silver+) | Y (paid) | ? | Y | Y (alpha) | **MUST** |
| J3 | MCP read (model, metrics, statements) | TS | - | - | - | - | N | Y | Y | Y | Y | ? | Y | Y | **MUST** |
| J4 | MCP **write** (edit model/records) | D | - | - | - | - | N | Y (corrected 2026-10-20) | Y | Y | ? (read-only per secondary) | ? | Y | P (opt-in plus confirm) | **MUST** |
| J5 | Scoped AI permissions (per metric/model/write scope) | D | - | - | - | - | - | ? | Y | Y | Y (perm-bounded) | ? | Y | Y (choose companies) | **MUST** |
| J6 | Sandbox / test environment for agents | D | - | - | - | - | - | ? | Y (Test/Deploy endpoints) | ? | ? | ? | ? | ? | **MUST** (founder testing; "draft" models) |
| J7 | Agent API keys (non-OAuth, autonomous) | D | - | - | - | - | Y (API) | ? | ? | ? | ? | ? | ? | ? | SHOULD (copy Stripe [S47]) |
| J8 | CLI / agent plugins / shipped skills | D | Y (Skills) | - | - | - | Y (CLI) | ? | ? | ? | ? | ? | ? | Y (skills) | LATER (ship MCP prompts/skills in V1) |
| J9 | Webhooks / events | C | - | - | - | - | ? | Y (triggers) | ? | ? | ? | ? | ? | ? | LATER |
| J10 | Product acts as MCP *client* (pulls the user's other tools) | D | Y | Y (Copilot Studio) | Y | ? | ? | ? | Y (Agent Connectors) | ? | ? | ? | ? | ? | LATER (Campfire "MCP store" pattern [S42]) |

### K. Admin and security
| # | Feature | Class | CLX | MXA | CGX | GEM | SHC | CFO | PIG | CUB | DTR | ABA | DIG | PUZ | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| K1 | SSO / SAML | E | Y (Ent) | Y | Y* | Y | Y (Ent) | Y (Ent) | Y* | Y (Silver+) | ? | ? | ? | ? | LATER (Google sign-in in V1) |
| K2 | SOC 2 Type II | TS (US B2B) | Y* | Y* | Y* | Y* | Y | ? | Y* | Y | ? | Y | ? | ? | LATER (design controls now) |
| K3 | HIPAA | E/niche | - | - | - | - | - | ? | ? | Y | ? | ? | - | - | SKIP (Finio holds business data, not PHI) |
| K4 | Data residency choice | E | P (via cloud platforms) | Y* | ? | ? | Y (on-prem) | ? | ? | ? | ? | ? | ? | ? | LATER |
| K5 | No training on customer data / retention policy | C | Y (30-day deletion) | Y* | Y* | Y* | Y (ZDR) | ? | ? | ? | ? | ? | ? | ? | **MUST** (published policy) |

### L. Pricing and packaging
| # | Feature | Class | CLX | MXA | CGX | GEM | SHC | CFO | PIG | CUB | DTR | ABA | DIG | PUZ | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| L1 | Free tier | C (PLG) / rare in FP&A | N (Pro required) | N | ? (UNVERIFIED; March 2026 beta was paid plans only) | N | Y (20 credits/week) | N | N | N | N | N | N | P (2 months free) | **MUST** |
| L2 | Public self-serve pricing | D (vs FP&A) | Y | Y* | Y | Y | Y | Y | N | N | N | N | Y | Y | **MUST** |
| L3 | Free trial | C | - | - | - | - | Y | Y (14 days) | Y | ? | ? | ? | Y (30 days) | Y | **MUST** |
| L4 | AI-credit metering with top-ups | C | Y | Y | ? | Y | Y | Y | ? | ? | ? | ? | N | Y | **MUST** |
| L5 | Per-seat pricing | C | Y | Y | Y | Y | P (+$100/seat) | N (per workspace) | ? | N (unlimited users) | Y (users per tier) | ? | N (per entity) | Y (seats per tier) | P (flat per workspace; extra collaborators) |
| L6 | Accountant/advisor per-client pricing | D | N | N | N | N | N | N | N | N | N | N | Y | P | SHOULD (Bangladeshi CA firms and consultants) |
| L7 | Local currency billing and local payments (BDT, bKash/Nagad) | D | N | N | N | N | N | N | N | N | N | N | N | N | **MUST** |
| L8 | Enterprise custom contracts | C | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | ? | ? | LATER |

### 4.1 Classification roll-up (category view)

- **Table stakes (missing any of these makes Finio look unfinished):**
  - deterministic engine (A12)
  - monthly time engine (A4)
  - driver-based revenue and headcount (B1-B2)
  - P&L, balance sheet and cash flow, integrated (C1-C4)
  - burn and runway (D4)
  - named scenarios (E1)
  - CSV/Excel import (F7)
  - version history and RBAC (G3-G4)
  - dashboards (H1)
  - in-app chat (I1)
  - hosted MCP server with read access (J2-J3)
  - for FP&A buyers: accounting connectors (F1) and budget vs actuals (E5)
- **Common (expected by sophisticated buyers):**
  - NL-to-model (A7)
  - tracing and citations (A8)
  - goal seek (A9)
  - templates (A5)
  - multi-currency (C6)
  - SaaS metrics (D1-D3)
  - sensitivity (E3)
  - chat-to-edit (I2)
  - variance explanation (I3)
  - board deck (H2)
  - Excel export (H4)
  - AI credits (I14)
  - public API (J1)
- **Differentiators (few or no competitors have them; Finio can lead):**
  - named, AI-readable driver graph (A2), shared mainly with cfo.ai and Pigment
  - correct circularity (A10)
  - healthcare and hospital templates plus operating KPIs (A6, D7)
  - Bangladesh tax engine (C7)
  - per-assumption benchmark citations (B9)
  - locked and published versions plus preview-diff-confirm for AI edits (G7-G8)
  - lender/feasibility pack (H8)
  - **voice push-to-talk (I9)**
  - **Bangla (I10)**
  - **MCP write with scopes and sandbox (J4-J6)** (note, 2026-10-20: plain MCP write is shared with cfo.ai, Pigment, Cube, Aleph, so the differentiator is the *governance* around it at an SMB price, not write itself)
  - local billing (L7)
  - advisor per-client pricing (L6)
- **Enterprise-only (do not chase in V1):**
  - consolidation (C5)
  - data warehouse (F6)
  - 600+ integrations (F10)
  - approval workflows (G5)
  - SSO (K1)
  - data residency (K4)
  - BYO model (I11)

---

## 5. Pricing benchmark

| Product | Segment | Entry price | Mid | Top / Enterprise | Billing unit | Free tier / trial | Source |
|---|---|---|---|---|---|---|---|
| Claude (incl. Claude for Excel) | General AI | Pro **$17/mo** annual ($20 monthly) | Max from **$100/mo** | Team $20-25/seat std, $100-125/seat premium; Ent $20/seat + usage (20-seat min) | per user | Free plan (no Excel add-in) | [S3][V] |
| Microsoft 365 Premium / Copilot | General AI | M365 Premium **$19.99/mo** (individual) | Copilot Business ~$21/user | M365 Copilot **~$30/user/mo** | per user | - | [S56][S] |
| ChatGPT for Excel | General AI | Included in paid ChatGPT plans (Free-plan access and "all plans" GA UNVERIFIED) | - | - | per user | ? | [S8] (UNVERIFIED 2026-10-20, openai.com 403); plan prices UNVERIFIED |
| Gemini in Sheets | General AI | Included in Workspace Business Std/Plus, Google AI Pro/Ultra | - | AI Expanded/Ultra add-ons | per user | - | [S9][V] |
| Shortcut | Excel agent | Free (20 credits/week) | **Pro $100/mo** (annual), 1,000 credits | **Teams $320/mo + $100/seat**; Ent custom | credits + seats | Free | [S10][V] |
| Quadratic | AI spreadsheet | Free | **Pro $18/user/mo** ($20 AI credits) | **Business $36/user/mo**; Ent custom | per user + AI $ | Free | [S54][V] |
| **cfo.ai (formerly Runway)** | AI CFO / FP&A | **Startup $375/mo** annual ($500 monthly) | **Growth $1,125/mo** annual ($1,500 monthly) | Enterprise custom | per workspace + AI credits | 14-day trial | [S14][V] |
| Pigment | Enterprise FP&A | quote | Vendr median ~**$74k/yr** (range ~$34k-$168k) | ~$87k-$227k/yr | annual contract | Trial offered | [S29][S] |
| Cube | Mid-market FP&A | quote (Bronze, 1 entity) | Silver (≤10 entities; MCP here) | Gold / Strategic | tiers by **legal-entity count**, unlimited users; quote also depends on users, data sources, AI and support | Demo | [S22][V] (verified 2026-10-20) |
| Datarails | SMB/mid FP&A | quote (Professional, 2 users) | Premium (5 users) | Expert (15 users + 50 viewers) | users + modules | Demo | [S24][V] |
| Abacum | Mid-market FP&A | quote | Vendr median ~**$22.5k/yr** (n=4) | est. $75k-$150k+ | annual | Demo | [S28][S] |
| Aleph | FP&A | quote | est. $20k-$40k/yr (100-500 users) | - | annual | Trial (per directory) | [S31][S] |
| Drivetrain | FP&A | sales-led | - | - | annual | No free tier | [S32-search][S] |
| Digits | AI GL | **Essentials $65/mo** | **Core $100/mo** | **Pro $250/mo** (coming soon) | per entity; firms per client | 30-day trial | [S37][V] |
| Puzzle | AI accounting | **Starter $30/mo** | **Core $72/mo; Complete $120/mo** | **Scale $360/mo** | per company + AI credits (Starter/Core: 25 lifetime credits) | Starter 2 months free | [S40][V] (verified 2026-10-20; billing cycle of displayed prices not stated, yearly saves 20%) |
| LivePlan (SMB business plans; adjacent) | Business plan + forecast | ~$15-20/mo | ~$40/mo (Premium) | - | per user | 35-day money-back | [S57][S] |
| Static hospital Excel templates (eFinancialModels) | Templates | one-off purchase (price not checked) | - | - | one-off | - | [S58][S] |

**Pricing reading for Finio** (recommendation, not research):
1. Self-serve SMB finance tools cluster at **$15-$120/mo**. AI-heavy power tiers sit at **$100-$375/mo**. Enterprise FP&A starts around **$20k/yr**.
2. Credit-metered AI is now normal (Shortcut, Puzzle, Quadratic, cfo.ai, Claude). Passing LLM cost through credits protects margins.
3. A Bangladesh-first price needs to sit **well below** these numbers. Use a free tier, a founder tier in BDT, and a project tier (e.g. one hospital feasibility model with lender pack and advisor seats), plus AI credit packs payable through bKash/Nagad. Validate actual price points through the pricing workstream; this report gives only the reference band.

---

## 6. Lessons for a small Bangladesh-based team

### 6.1 What to copy (and from whom)

| # | Copy this | From | Why it matters for Finio |
|---|---|---|---|
| 1 | **A model engine designed for AI**: named, dimensioned variables, not cell addresses | cfo.ai Reambase [S15]; Pigment metrics/dimensions [S18]; Causal's readable formulas [S35] | LLMs edit "Bed occupancy (Year 2) = 65%" reliably. They edit "Sheet3!F27" badly. This is the base for accuracy, explainability and MCP. |
| 2 | **The LLM proposes, the engine calculates, a human confirms** | Claude for Excel confirmations and overwrite protection [S2]; Puzzle "proposed updates need your confirmation" [S40]; Lucanet "review and approve every output" [S36] | Prevents the "made-up historicals hidden by correct subtotals" failure WSP documented [S12]. |
| 3 | **Locked / published versions with a review queue for agent edits** | Digits Locked Periods [S39] | The version sent to a bank or investor must never change silently. |
| 4 | **MCP security model**: OAuth for people; agent API keys for autonomous agents; per-environment (sandbox vs live) permissions; session list and revocation; admin on/off switch; **confirmation URL with a 24-hour approval token for risky writes**; tool-call logs | Stripe [S47] | A complete, public, production-tested blueprint. Copy it nearly as-is. |
| 5 | **Scoped AI data access** (per model or metric "AI access" switch; a "use AI agents" permission; separate test and deploy endpoints) | Pigment [S19] | Lets users connect their own Claude without exposing everything. |
| 6 | **Generic read/write tools plus a few high-level tools**, to keep MCP context small | Stripe `stripe_api_read/write` [S47]; Daloopa's ~10 tools [S51] | Don't expose 145 tools (QuickBooks [S45]). Expose about 10-15 well-described tools plus "skills". |
| 7 | **Ship skills/prompts with the MCP server** | Puzzle built-in skills [S40]; Claude Agent Skills [S1]; Stripe skills [S47] | "Build a 100-bed hospital model in Dhaka", "Prepare a bank loan pack", "Fundraising readiness check". |
| 8 | **Every number is traceable** (click a number to see its drivers, sources and who or what changed it) | Claude cell citations [S2]; Cube lineage [S21]; Daloopa source links [S51]; Hebbia Matrix [S49] | Accountant-grade trust, which is what a CFO persona will check first. |
| 9 | **Every agent action tagged in the audit log** | Campfire "Ember action" [S42]; Datarails unified audit log [S23]; Numeric [S43] | Required for the "every change AI-driven" vision to be safe. |
| 10 | **Proactive companion behaviour** (alerts when runway drops, variance explained, weekly digest) | cfo.ai Ari [S13]; Pigment Analyst [S18] | This is what "business companion" means in practice. Plan for V1.x/V2. |
| 11 | **Deliver where the user already is** | Concourse into Claude/ChatGPT/Slack/Excel [S52]; cfo.ai via Slack [S15] | In Bangladesh: Claude/ChatGPT through MCP, email, and possibly WhatsApp (a hypothesis to validate). |
| 12 | **Publish accuracy evaluations** | Shortcut benchmarks and cost-per-task [S11]; Gemini SpreadsheetBench [S9] | A "Finio accuracy suite" of golden models (hospital, SaaS, clinic) that every release must pass. Doubles as marketing. |
| 13 | **Credits-based AI pricing with top-ups** | Shortcut, Puzzle, Quadratic, cfo.ai [S10, S40, S54, S14] | Keeps LLM cost under control at Bangladeshi price points. |
| 14 | **Advisor / firm pricing (per client, not per seat)** | Digits [S37] | Chartered accountants and consultants in Dhaka who build models for hospitals and SMEs are a distribution channel. |
| 15 | **AI backsolve** ("what price or volume do I need to break even?") | Abacum [S27] | Very high value for non-finance founders. |
| 16 | **Excel output** (MCP or export returns a real workbook with formulas) | Datarails "Excel intelligence workbooks" [S25]; Claude/ChatGPT Excel | Bangladeshi banks and investors still expect Excel. |

### 6.2 What to avoid

1. **Building another Excel add-in or "AI on a grid" product.** Anthropic, Microsoft, OpenAI and Google now ship this for about $20/mo or free [S2, S7, S8, S9]. Finio cannot win there.
2. **Letting the LLM do arithmetic or hold the model state.** That is how hallucinated numbers and broken circularity happen [S12]. All math lives in the engine. Every AI change is a structured, validated diff.
3. **Enterprise FP&A scope in V1:**
   - multi-entity consolidation
   - 600+ connectors
   - data warehouse sync
   - approval workflows
   - SSO
   - SOC 2 audits

   These are what make Pigment cost ~$74k/yr [S29] and Datarails slow to implement [S59]. None of it matters to a Dhaka founder or hospital promoter in V1.
4. **Becoming a ledger or ERP** (Digits, Puzzle, Rillet, Campfire, Numeric). It needs a regulated and accounting-heavy team and is not Finio's job. Import actuals instead.
5. **MCP write without governance.** No read-only default, no scopes, no confirmations, no locks. Vena chose read-only (confirmed) and Datarails reportedly did too (UNVERIFIED on primary) [S33, S25]; Cube separates read and write grants and makes publishes undoable [S21]. Finio can offer write access, but only behind the controls above.
6. **Quote-only, demo-gated selling.** It doesn't work for Bangladeshi SMB economics and goes against the PLG/self-serve norm of AI tools.
7. **US-only assumptions**: Gemini Sheets is US-English only [S9], Digits is US entities only [S37]. Finio's moat is the reverse: Bangla, BDT, Bangladesh VAT/tax, local benchmarks, bKash/Nagad.
8. **Relying on local stdio MCP** (QuickBooks and Xero official servers run locally [S45, S46]). End users won't run Node processes. Finio needs a **hosted remote MCP with OAuth**, like Stripe, Pigment, Digits and Puzzle.
9. **Too many raw MCP tools.** QuickBooks has 145 [S45]. Large tool lists hurt agent accuracy and use up context.

### 6.3 Closest "reference designs" for Finio (ranked)

| Rank | Reference | What to take | What not to take |
|---|---|---|---|
| **1** | **cfo.ai (formerly Runway Financial)** [S13-S16] | The overall shape: an **AI companion that keeps one live model** for founders; an engine built for agents (Reambase); MCP (read-write, versioned, with "new Scenario" sandboxing of agent changes, verified 2026-10-20) and Slack included on the entry plan; proactive alerts; "explain variance to source line"; "draft board deck from model". It is **the same job Finio is targeting**, and it came out of a modeling-first product (Runway) pivoting to an agent, which is the same path Finio is on. | $375-$1,125/mo pricing; US integration stack; the Slack-first surface. |
| **2** | **Pigment (Modeler Agent + MCP write)** [S17-S19] | **"Describe the model in natural language, get a governed model."** MCP *write* to build and edit models. Per-metric AI access; test vs deploy endpoints; agent permissions; a specialist-agent roster behind one orchestrator. | Enterprise complexity and price. |
| **3** | **Stripe MCP + Digits Write MCP** [S47, S39] | The **governance layer** for "every change is AI-driven": OAuth plus agent keys, sandbox vs live, confirmation tokens, locked periods with a review queue, session revocation, tool logs. | Nothing. Copy it closely. |
| **4** | **Claude for Excel** [S2] | **Interaction UX**: cell-level (in Finio, variable-level) citations, "change X and keep the dependencies", root-cause debugging, persistent instructions (locale, currency), overwrite protection, prompt-injection warnings. It is also the **client** Finio must work well with. | The grid-first approach. |
| **5** | **Causal (historical) / Lucanet Modeler Agent** [S35, S36] | Formulas that read like English for non-finance users. Uncertainty ranges (Monte Carlo) later. | - |
| **6** | **Shortcut** [S10-S12] | Accuracy discipline: published benchmarks, cost-per-task, multi-surface delivery (web, add-in, CLI), credits pricing. | IB/PE focus; Excel dependence. |
| **7** | **Puzzle** [S40] | SMB-friendly self-serve pricing ($30-$360) with AI credits; MCP read-only by default with opt-in writes and confirmation; skills shipped with MCP; re-authentication every 5 days. | Being a ledger. |

**Why cfo.ai is #1 and not Pigment:** Finio's users are founders, hospital promoters, CEOs and CFOs of small and mid-size organizations, not enterprise FP&A teams. cfo.ai is the only reviewed product that combines (a) founder focus, (b) a model engine built for AI agents, (c) MCP on the entry tier, and (d) "companion" behaviour (proactive, conversational). Pigment is the reference for *how* the AI should build and govern models. cfo.ai is the reference for *what product* Finio is.

---

## 7. Finio's defensible position (synthesis)

> **Finio = the governed, localized business-model engine that your AI (and ours) can safely build and edit.**
> Claude, ChatGPT and Copilot are the interfaces (through MCP and the in-house chat/voice). Finio is the **system of record for the model**: structured, validated, versioned, explainable, and correct for Bangladesh.

The white space, confirmed by this scan:
1. **Industry templates with operating KPIs**: hospital, clinic, diagnostic center, pharmacy, health SaaS, then non-health SMEs. No AI-native competitor offers them. Today they exist only as static Excel files [S58].
2. **Bangladesh localization**: Bangla UI and AI, Bangla voice, BDT, Jul-Jun fiscal year, VAT/AIT/corporate tax, local salary and benchmark library, bKash/Nagad billing. No competitor reviewed has any of this.
3. **Lender and investor-ready outputs**: bank loan / feasibility pack, investor deck, Excel export with live formulas.
4. **Voice-first AI editing** (push-to-talk, Bangla and English). No finance competitor found offers this.
5. **Accuracy you can audit**: a deterministic engine, circularity solved, integrity checks, per-assumption sources, an AI-change audit trail, locked published versions, and a published accuracy suite.

---

## 8. "Whatever they have, we must have": a reality-checked parity list

The founder's instinct that following competitors is safe is **right for table stakes and for AI interaction patterns**. It is **wrong for enterprise breadth**. Proposed split:

**V1 MUST (public launch):**
- Engine and statements: A2, A4, A5, A6, A7, A8, A10, A11, A12; B1-B3, B5-B7, B9; C1-C4, C6, C7.
- Metrics and scenarios: D1-D4, D7; E1-E3, E8.
- Data in and governance: F7; G3, G4, G6, G7, G8.
- Outputs: H1, H3, H4, H5, H8.
- AI: I1, I2, I9, I10, I13, I14.
- API and MCP: J1-J6.
- Policy and pricing: K5; L1-L4, L7.

**V1 SHOULD (if capacity allows, else V1.1):**
- A1, A3, A9; B4, B8; D5, D6; E5; F1, F8, F9; G1, G2; H2, H6; I3, I6, I8, I12; J7; L6.

**LATER (V2+):**
- C5; E4, E6, E7; F2-F5; G5; H7; I4, I5, I7, I11; J8-J10; K1, K2, K4; L8.

**SKIP:**
- C8 (ledger); F6 (warehouse); F10 (600+ connectors); K3 (HIPAA, unless Finio ever touches PHI).

**Proposed V1 MCP surface** (derived from the patterns above; for the architecture workstream):
- Read tools:
  - `list_models`
  - `get_model_summary`
  - `get_statements(model, scenario, period_range)`
  - `get_metric(name)`
  - `explain(metric, period)` (returns the driver tree plus sources)
- Edit tools:
  - `propose_changes(model, changes[])` returns a diff, the impact on key metrics, and a `change_set_id`
  - `apply_change_set(change_set_id)` applies directly in draft or sandbox models; for published or locked models it returns an approval URL (Stripe/Digits pattern)
  - `create_model_from_template(template, params)`
  - `create_scenario` / `compare_scenarios`
- Output tools:
  - `export(model, format=xlsx|pdf|lender_pack)`
- MCP **prompts/skills**:
  - "Build hospital model"
  - "Fundraising readiness"
  - "Bank loan pack"
  - "Explain this month's variance"
- Auth and environments: OAuth (users) and agent API keys (autonomous). Scopes: `read`, `write:draft`, `write:published`. Draft vs published environments. Session list with revocation. Every call logged with actor = `agent:<client>`.
- The in-house **Finio bot (chat and Option/Alt push-to-talk)** should call **the same tool layer** as external MCP clients. That gives one code path, one audit trail, and one eval suite. It is also how "every change is AI-driven via API or MCP" becomes true by construction.

---

## 9. UNVERIFIED items and gaps to re-check before decisions

1. ~~**cfo.ai MCP write capability.**~~ **Resolved 2026-10-20:** cfo.ai docs confirm read-write MCP (https://docs.cfo.ai/guides/connect-an-ai-client). Remaining gap: the full MCP tool list page was not read.
2. **Abacum MCP/API.** Not on Abacum's pages [S27]. A competitor-authored source claims an MCP connection [S30].
3. **Microsoft Agent Mode pricing, regions (EU/UK) and model choice.** Sources are secondary [S7, S56]. Check microsoft.com and the Excel Tech Community blog.
4. **ChatGPT plan prices**, and whether ChatGPT for Excel works on the Free plan [S8].
5. **Datarails MCP tools list and read-only status.** The support page returned 403; this report relies on a search snippet and third-party listing [S25].
6. **Planful, Anaplan and Workday Adaptive MCP statuses** come only from Aleph (a competitor) [S30].
7. **G2/Capterra/Reddit review themes** for Pigment, Cube, Abacum, Shortcut, cfo.ai and Digits. Coverage was thin because the search budget ran out. Run a dedicated review-mining pass.
8. **Voice features.** No finance vendor found with voice input. A negative finding is weaker than a positive one. Re-check Copilot in Excel voice and the Claude/ChatGPT add-ins.
9. **Healthcare templates.** No AI-native vendor found with hospital templates. Re-check Pigment/Cube/Datarails template galleries and LivePlan's sample plans.
10. **Bangladesh-specific claims** (Tally prevalence, no open-banking APIs, WhatsApp as a preferred surface). These are hypotheses for the local market-research workstream, not findings of this report.
11. Shortcut's current prices differ across sources. The live pricing page [S10] ($100 Pro) was used.
12. Bob Finance relaunch timing ("in a few months") [S34].

---

## 10. Sources (all accessed 2026-10-20)

- **[S1]** Anthropic, "Advancing Claude for Financial Services" (27 Oct 2025): https://www.anthropic.com/news/advancing-claude-for-financial-services
- **[S2]** Claude docs, "Use Claude for Excel": https://claude.com/docs/office-agents/excel (redirected from support.claude.com/en/articles/12650343)
- **[S3]** Claude pricing: https://claude.com/pricing
- **[S4]** Claude on X, Excel add-in supports MCP connectors: https://x.com/claudeai/status/2023817143096406246
- **[S5]** The Decoder, Claude Excel for all Pro subscribers (secondary): https://the-decoder.com/anthropic-activates-claudes-excel-integration-for-all-pro-subscribers ; iPhonesoft (24 Jan 2026): https://iphonesoft.fr/2026/01/24/claude-debarque-officiellement-excel-abonnes-pro
- **[S6]** Claude Excel/PowerPoint guide, GA 7 May 2026 (secondary): https://pasqualepillitteri.it/en/news/265/claude-excel-powerpoint-ai-add-ins-guide
- **[S7]** Agent Mode in Excel GA (secondary, quoting the Microsoft Excel Blog): https://www.elevenforum.com/t/agent-mode-in-excel-is-now-generally-available-on-excel-for-web.42799/latest ; https://www.elevenforum.com/t/agent-mode-in-excel-is-now-generally-available.44116/latest ; https://sumproduct.com/news/agent-mode-in-excel-is-now-generally-available-on-the-desktop/ (403 on direct fetch)
- **[S8]** OpenAI, "ChatGPT for Excel": https://openai.com/index/chatgpt-for-excel/ ; GEND blog (secondary): https://www.gend.co/blog/chatgpt-for-excel-financial-analysis
- **[S9]** Google Workspace Updates (22 Apr 2026): https://workspaceupdates.googleblog.com/2026/04/build-and-edit-complex-spreadsheets-with-Gemini-in-Google-Sheets.html
- **[S10]** Shortcut pricing: https://shortcut.ai/pricing
- **[S11]** Shortcut homepage: https://shortcut.ai
- **[S12]** Shortcut summary of the Wall Street Prep ranking (Feb 2026): https://shortcut.ai/blog/posts/wsp-ranked-1
- **[S13]** cfo.ai homepage: https://cfo.ai
- **[S14]** cfo.ai pricing: https://cfo.ai/pricing
- **[S15]** SiliconANGLE, "Cfo.ai launches an agentic CFO for business founders" (10 Sep 2026): https://siliconangle.com/2026/09/10/exclusive-ai-finance-cfo-ai-launches-an-agentic-cfo-for-business-founders/
- **[S16]** PR Newswire, "cfo.ai Launches an AI CFO Built for Founders": https://www.prnewswire.com/news-releases/cfoai-launches-an-ai-cfo-built-for-founders-302875320.html
- **[S17]** Pigment MCP server: https://www.pigment.com/ai/mcp-server
- **[S18]** Pigment AI: https://www.pigment.com/ai
- **[S19]** Pigment KB, MCP Server: https://kb.pigment.com/docs/mcp-server
- **[S20]** Pigment MCP announcement blog: https://www.pigment.com/blog/pigment-mcp-announcement
- **[S21]** Cube MCP Server: https://www.cubesoftware.com/surfaces/mcp
- **[S22]** Cube pricing: https://www.cubesoftware.com/pricing
- **[S23]** Datarails finance MCP server: https://www.datarails.com/finance-mcp-server
- **[S24]** Datarails pricing: https://www.datarails.com/pricing/
- **[S25]** Datarails FinanceOS MCP technical docs (403; via search snippet): https://support.datarails.com/hc/en-us/articles/25849710214556-Datarails-FinanceOS-MCP-Server-Technical-Documentation ; API Evangelist listing: https://apis.apievangelist.com/store/financeos-mcp/
- **[S26]** Fortune on Datarails FinanceOS (10 Mar 2026): https://fortune.com/2026/03/10/datarails-aims-disrupt-itself-ai-financeos-didi-gurfinkel
- **[S27]** Abacum homepage and pricing: https://www.abacum.ai/ ; https://www.abacum.ai/pricing
- **[S28]** Vendr, Abacum: https://vendr.com/marketplace/abacum
- **[S29]** CFO Shortlist, Pigment pricing: https://www.cfoshortlist.com/reports/pigment-pricing ; Vendr buyer guide: https://www.vendr.com/buyer-guides/pigment
- **[S30]** Aleph, "MCP-compatible FP&A platforms" (competitor-authored, updated Oct 2026): https://www.getaleph.com/answers/mcp-compatible-fpa-platforms
- **[S31]** Aleph MCP connector: https://getaleph.com/apps/mcp ; CFO Shortlist Aleph pricing: https://www.cfoshortlist.com/reports/aleph-pricing
- **[S32]** Drivetrain, Connect MCP clients: https://integrations.drivetrain.ai/extending-drivetrain/using-the-drivetrain-mcp-server/connect-common-mcp-clients ; xpay listing (secondary): https://www.xpay.sh/saas-pricing/drivetrain-ai/
- **[S33]** Vena MCP GA changelog: https://developers.venasolutions.com/changelog/mcp-general-availability-release ; FAQ: https://developers.venasolutions.com/docs/faq-limitations ; Vena Copilot for Teams: https://www.venasolutions.com/newsroom/vena-copilot-for-microsoft-teams-is-here-bringing-fpa-expertise-and-agentic-ai-where-work-happens
- **[S34]** HiBob acquires Mosaic (13 Feb 2025): https://www.hibob.com/news/hibob-acquires-financial-planning-and-analysis-platform-mosaic-expanding-capabilities-to-empower-people-first-cfos/ ; Bob Finance: https://www.hibob.com/finance/ (mosaic.tech 301 redirect observed)
- **[S35]** Causal / Lucanet: https://www.causal.app/pricing ; CFOtech: https://cfotech.com.au/story/lucanet-acquires-causal-to-enhance-planning-solutions
- **[S36]** Lucanet Modeler Agent webinar: https://www.lucanet.com/en/resource-hub/webinars/modeler-agent-build-financial-models-plain-language/
- **[S37]** Digits pricing: https://digits.com/pricing
- **[S38]** GlobeNewswire, Digits launches MCP server (21 Apr 2026): https://www.globenewswire.com/news-release/2026/04/21/3278035/0/en/Digits-Launches-MCP-Server-Connecting-AI-Tools-Directly-to-its-Real-Time-AI-Native-Ledger.html
- **[S39]** CPA Practice Advisor, Digits Write MCP (13 Oct 2026): https://www.cpapracticeadvisor.com/2026/10/13/digits-launches-write-mcp-the-safe-way-for-ai-agents-to-do-accounting/191655/
- **[S40]** Puzzle pricing and API/MCP: https://puzzle.io/pricing ; https://puzzle.io/api-mcp
- **[S41]** Rillet MCP docs: https://docs.api.rillet.com/v2.0/docs/mcp ; Series C (19 Aug 2026): https://www.postregister.com/businessreport/healthcare/rillet-raises-100m-series-c-at-1b-valuation-to-build-accounting-superintelligence/article_e3a8f1db-fd77-57b7-bbb6-8878e820a72e.html
- **[S42]** Campfire MCP store (14 May 2026): https://www.campfire.ai/blog/campfire-is-the-first-erp-with-an-mcp-store ; PYMNTS $35M: https://www.pymnts.com/back-office/2025/campfire-raises-35-million-for-ai-driven-erp-system-for-startups/
- **[S43]** Numeric pricing: https://www.numeric.io/pricing ; MCP blog: https://numeric.io/blog/numeric-mcp-server ; help: https://help.numeric.io/articles/5446387341-what-is-the-numeric-mcp
- **[S44]** SiliconANGLE, Basis $100M (24 Feb 2026): https://siliconangle.com/2026/02/24/ai-accounting-startup-basis-secures-100m-1-15b-valuation-firms-adopt-agent-based-workflows/
- **[S45]** Intuit QuickBooks Online MCP server: https://github.com/intuit/quickbooks-online-mcp-server
- **[S46]** Xero developer FAQ: https://developer.xero.com/faq ; Carly blog (secondary): https://www.usecarly.com/blog/xero-mcp/ ; StackOne: https://stackone.com/connectors/xero/mcp/
- **[S47]** Stripe MCP docs: https://docs.stripe.com/mcp
- **[S48]** Rogo: https://rogo.com/ ; Dealroom, $160M at $2B (secondary): https://dealroom.co/news/128138-rogo-raises-160m-at-2b-to-bring-ai-to-investment-bankings-back-office/
- **[S49]** Hebbia: https://www.hebbia.com ; Wikipedia: https://en.wikipedia.org/wiki/Hebbia
- **[S50]** SiliconANGLE, Model ML $75M (24 Nov 2025): https://siliconangle.com/2025-11-24/financial-ai-startup-model-ml-nabs-75m-investment/
- **[S51]** Daloopa MCP docs: https://docs.daloopa.com/docs/daloopa-mcp
- **[S52]** Concourse: https://concourse.ai/ ; VCA Online, $12M Series A (Jan 2026): https://www.vcaonline.com/news/2026012706/concourse-raises-12m-series-a-and-expands-access-to-its-enterprise-grade-ai-agents-for-finance/
- **[S53]** Endex: https://endex.ai ; Tech.eu, Tracelight $3.6M: https://tech.eu/2025/08/07/tracelight-raises-36m-seed-round-and-launches-ai-tool-for-financial-modelling/
- **[S54]** Quadratic MCP: https://www.quadratichq.com/ai/mcp ; pricing: https://www.quadratichq.com/pricing
- **[S55]** Fuel Finance AI CFO: https://fuelfinance.me/ai-cfo
- **[S56]** Copilot pricing (secondary): https://eesel.ai/blog/copilot-pricing ; M365 Premium: https://the-decoder.com/microsoft-365-premium-promises-more-office-ai-features-than-chatgpt-plus-for-one-cent-less/
- **[S57]** LivePlan on GetApp (secondary): https://www.getapp.com/sales-software/a/liveplan/
- **[S58]** eFinancialModels hospital model: https://www.efinancialmodels.com/downloads/general-hospital-financial-model-421290/ ; Centage Healthcare FP&A toolkit: https://www.centage.com/blog/healthcare-fp-a-toolkit
- **[S59]** SelectHub, Datarails vs Cube: https://www.selecthub.com/fp-and-a-software/datarails-vs-cube/ ; Capterra, Datarails reviews: https://capterra.com/p/177451/DataRails/reviews/?page=5 ; rfp.wiki Pigment vs Datarails: https://www.rfp.wiki/vendors/pigment/datarails
- **[S60]** Microsoft 365 roadmap, Agent Mode in Excel for desktop: https://mc.merill.net/message/RM542182

---

## Fact-check log

**Run:** 2026-10-20, skeptical fact-checker pass. **Method:** each claim was re-fetched from the primary source where reachable (vendor pricing pages, docs, changelogs, press releases) with an attempt to refute it. The web-search budget for this session was exhausted, so only direct page fetches were used. Every source below was accessed 2026-10-20.
**Verdicts:** *confirmed* = primary source matches. *corrected* = the report was wrong or materially incomplete and has been edited. *unverifiable* = the primary source was unreachable or silent, and the claim is now marked UNVERIFIED inline.

| # | Claim (as originally stated) | Verdict | What the source says / change made | Source |
|---|---|---|---|---|
| 1 | Runway Financial rebranded to cfo.ai on 10 Sep 2026; Ari agent; Reambase engine; Slack access | confirmed | PRN dateline "Sept. 10, 2026", "cfo.ai (formerly Runway)". SiliconANGLE: Runway Financial Inc. (founded 2020), Reambase "multidimensional calculation engine", Slack access plus direct model access. Neither article mentions funding, so $33.5M is now marked UNVERIFIED. | https://www.prnewswire.com/news-releases/cfoai-launches-an-ai-cfo-built-for-founders-302875320.html ; https://siliconangle.com/2026/09/10/exclusive-ai-finance-cfo-ai-launches-an-agentic-cfo-for-business-founders/ |
| 2 | cfo.ai pricing: Startup $375 annual / $500 monthly; Growth $1,125 / $1,500; MCP server and Slack app on Startup; 14-day trial | confirmed | Exact match. Annual saves 25%. AI-credit top-ups not seen on the page (marked UNVERIFIED). | https://cfo.ai/pricing |
| 3 | cfo.ai MCP write is UNVERIFIED; one source says "read-only" | **corrected** | The MCP is **read-write**: tools "can read your Model and, when you ask, change Pages, tables, formulas, Scenarios, and connections". Changes are versioned and undoable. Endpoint `api.cfo.ai/mcp`, browser approval with no API keys. "Read-only" on cfo.ai refers to ledger/bank ingestion. TL;DR, the C1 profile, the capability table, matrix J4 and section 9 were updated. Strategic impact: MCP write alone does not differentiate Finio from its #1 reference. | https://docs.cfo.ai/guides/connect-an-ai-client ; https://docs.cfo.ai ; https://cfo.ai/pricing |
| 4 | HiBob acquired Mosaic (13 Feb 2025); Bob Finance is being redesigned and returns "in a few months"; "60-70% switching from spreadsheets" | confirmed | Release dated 13 Feb 2025, subject to closing. Banner: "getting a fresh new look… We'll be back in a few months". The FAQ claim is present. | https://www.hibob.com/news/hibob-acquires-financial-planning-and-analysis-platform-mosaic-expanding-capabilities-to-empower-people-first-cfos/ ; https://www.hibob.com/finance/ |
| 5 | Lucanet acquired Causal (Oct-Nov 2024); no public pricing | confirmed (wording tweaked) | CFOtech 4 Nov 2024. causal.app: "Causal has joined Lucanet to deliver Extended Planning and Analysis (xP&A)". No pricing. The "CFO Solution Platform" wording was replaced. | https://cfotech.com.au/story/lucanet-acquires-causal-to-enhance-planning-solutions ; https://www.causal.app/pricing |
| 6 | Lucanet Modeler Agent: plain-language model building, human approval, data residency | confirmed / date unverifiable | The quotes match. No launch or webinar date is on the page. | https://www.lucanet.com/en/resource-hub/webinars/modeler-agent-build-financial-models-plain-language/ |
| 7 | Claude pricing: Pro $17/$20, Max from $100, Team $20/$25 and $100/$125, Enterprise $20/seat + usage, 20-seat min | confirmed | Exact match. Pro annual is $200 billed up front. The pricing page lists "Claude for Microsoft 365" as excluded from Free. | https://claude.com/pricing |
| 8 | Claude for Excel GA for Pro/Max/Team/Enterprise; no Data Tables or VBA; not in Enterprise audit logs; local IndexedDB history; prompt-injection warning | confirmed | All of these are stated verbatim in the docs. | https://claude.com/docs/office-agents/excel |
| 9 | Anthropic FS post dated 27 Oct 2025, with the connector list | confirmed (clarified) | Date confirmed. S&P Capital IQ, Daloopa, Morningstar and PitchBook were July 2025 additions; the others were added in October. | https://www.anthropic.com/news/advancing-claude-for-financial-services |
| 10 | ChatGPT for Excel: GA 5 May 2026 "across all plans", GPT-5.5, with a Sheets version | **unverifiable (downgraded from [V])** | openai.com and help.openai.com return 403. The only reachable source (GEND) describes a March 2026 beta on paid plans in US/CA/AU, GPT-5.4, Sheets "coming soon", and finance connectors not yet in the add-in. The "Free tier" cell in matrix L1 was changed from Y to ?. | https://openai.com/index/chatgpt-for-excel/ (403) ; https://www.gend.co/blog/chatgpt-for-excel-financial-analysis |
| 11 | Microsoft Excel Agent Mode GA (web Dec 2025; desktop early 2026), GPT-5.2 / Claude Opus 4.5 choice | unverifiable | elevenforum returned 403, and a guessed Microsoft Tech Community URL returned an unrelated post. Remains secondary-only. | https://www.elevenforum.com/t/agent-mode-in-excel-is-now-generally-available.44116/latest (403) |
| 12 | Gemini in Sheets: 22 Apr 2026, US English only, 70.48% SpreadsheetBench, limits after 15 Jul 2026 | confirmed | Also: Scheduled Release from 6 May 2026, and AI Expanded/Ultra add-ons plus AI Pro for Education are eligible. | https://workspaceupdates.googleblog.com/2026/04/build-and-edit-complex-spreadsheets-with-Gemini-in-Google-Sheets.html |
| 13 | Shortcut pricing: Free (20 credits/wk), Pro $100 (annual) + Platform API, Teams $320 + $100/seat, Enterprise BYOK; no MCP | confirmed | No monthly price is displayed. MCP is not mentioned. | https://shortcut.ai/pricing |
| 14 | Shortcut internal benchmark: 76% vs Claude 66% vs Copilot 59%; $5.09 vs $8.17/task (Jul 2026) | confirmed (vendor claim) | Matches. 20 tasks × 3 runs. | https://shortcut.ai |
| 15 | WSP Feb 2026: Shortcut 5.9, Claude 5.5, Copilot 4.4, ChatGPT 2.5; low-end human 6.4; all scored 0 on circularity; hallucinated historicals | confirmed (secondary) | Matches Shortcut's summary. The original WSP article was not checked, and the summary comes from the tool that ranked first. | https://shortcut.ai/blog/posts/wsp-ranked-1 |
| 16 | Pigment MCP: announced Nov 2025; clients include Mistral; write via "Build and edit your Pigment model directly" | **corrected (partial)** | Write is confirmed. Mistral is not named; the pages name Claude, ChatGPT, Cursor and Codex, and the blog names ServiceNow and Agentforce. The announcement blog's structured date is **3 Sep 2026**, so Nov 2025 is UNVERIFIED. | https://www.pigment.com/ai/mcp-server ; https://www.pigment.com/blog/pigment-mcp-announcement |
| 17 | Pigment KB: endpoint per workspace, Test/Deploy endpoints, advanced mode, Number/Integer/Boolean only, AI Data Access, Use AI Agents permission | confirmed | Also: the admin roles that can enable MCP are Security Admin, Workspace Admin and Primary Owner. | https://kb.pigment.com/docs/mcp-server |
| 18 | Pigment agents: Analyst and Modeler "live", Planner "coming soon"; G2 4.6, Gartner 4.7 | confirmed (softened) | Planner is labeled "Coming soon". Analyst and Modeler are not explicitly labeled live, so the report now says "presumed live". The ratings match. | https://www.pigment.com/ai |
| 19 | Cube MCP write gated by "Use MCP (Write)" (was [S] via search) | confirmed (upgraded to verified) | "publishes the scenario back to Cube, gated by the Use MCP (Write) permission". Read and write are separate grants, and publishes can be undone. | https://www.cubesoftware.com/surfaces/mcp |
| 20 | Cube pricing "by legal entities"; MCP from Silver; HIPAA on Bronze; multicurrency consolidation on Gold; API add-on | **corrected (nuance)** | Tiers are defined by entity count and users are unlimited, but the FAQ says the quote depends on entities, users, data sources, AI and support. Multicurrency consolidation is an add-on below Gold. The rest is confirmed. | https://www.cubesoftware.com/pricing |
| 21 | Datarails MCP is read-only, a paid feature; tiers Professional/Premium/Expert | partly unverifiable | The tiers are confirmed. The MCP page confirms 600+ sources, consolidation before queries, the permission model and the audit log, but says nothing on read vs write, and the support doc is still 403. The read-only claim stays secondary. The AI Connector is in every tier. | https://www.datarails.com/pricing/ ; https://www.datarails.com/finance-mcp-server |
| 22 | Vena MCP GA May 2026; read-only, with write-back via Excel | confirmed / date unverifiable | Read-only is confirmed, and "future capabilities may include creating or modifying models". The GA changelog entry carries no date. | https://developers.venasolutions.com/docs/faq-limitations ; https://developers.venasolutions.com/changelog |
| 23 | Digits pricing: $65 / $100 / $250 (Pro coming soon); 30-day trial; US only; firms billed per client; API and MCP on all plans | confirmed | Exact match. | https://digits.com/pricing |
| 24 | Digits Write MCP launched 13 Oct 2026, with Locked Periods review queue, user permissions, free, works with Claude/ChatGPT/Cursor | confirmed | Matches. Writes cover transactions (including JEs), bills, invoices and COA. The 21 Apr 2026 read-only MCP launch is unverifiable (GlobeNewswire 403). | https://www.cpapracticeadvisor.com/2026/10/13/digits-launches-write-mcp-the-safe-way-for-ai-agents-to-do-accounting/191655/ |
| 25 | Puzzle pricing $30/$72/$120/$360 as "monthly equivalents on annual billing"; credits | **corrected** | The prices match, but the billing cycle is not stated (yearly saves 20%). Starter and Core include only **25 lifetime** AI credits. The bookkeeping add-on is "Core + Expert Reviewed" at $171 including software. | https://puzzle.io/pricing |
| 26 | Puzzle MCP: read-only default, opt-in write with confirmation, 5-day re-auth, skills, alpha/rate-limited, API on request | confirmed | Exact match. | https://puzzle.io/api-mcp |
| 27 | Rillet: $100M Series C at $1B (Aug 2026, ICONIQ); MCP at api.rillet.com/mcp, OAuth2 or API key, mirrors the API; sandbox endpoint | confirmed / partly unverifiable | The amount and valuation appear on Rillet's blog listing; the date and lead are not shown (press page 429). The MCP endpoint, auth and permission model are confirmed. A sandbox endpoint is **not** in the current docs (marked UNVERIFIED). | https://www.rillet.com/blog ; https://docs.api.rillet.com/v2.0/docs/mcp |
| 28 | Basis: $100M Series B at $1.15B, Feb 2026 (Accel, GV) | confirmed | 24 Feb 2026. Leads were Accel, GV and Lloyd Blankfein. | https://siliconangle.com/2026/02/24/ai-accounting-startup-basis-secures-100m-1-15b-valuation-firms-adopt-agent-based-workflows/ |
| 29 | Numeric MCP (Apr 2026) writes task updates, comments and **journal entries**; admins toggle tools; in SOC 2 scope | **corrected** | The blog is dated 15 Oct 2026 (Apr 2026 is unverified). There is **no JE tool** on Numeric's server; JEs go through the GL's own MCP. Tool enablement is controlled by the *Claude* administrator. SOC 2: "will be in scope for the 2026 annual audit". | https://numeric.io/blog/numeric-mcp-server ; https://help.numeric.io/articles/5446387341-what-is-the-numeric-mcp |
| 30 | Aleph MCP write capability UNVERIFIED; entity scoping | **corrected** | Write tools exist (`manage_block` create/update/delete, `manage_dashboard`, `patch_pass_through_columns`, `trigger_integration_refresh`). Entity scoping is not documented on the page. | https://getaleph.com/apps/mcp |
| 31 | Drivetrain MCP: tenant SSE, claude.ai OAuth, metrics retrieval, admin role required | **corrected (nuance)** | SSE and tenant-specific are confirmed. Admin is required only for the API-key path; Claude OAuth needs a Claude workspace Owner to install. No write tools are documented. | https://integrations.drivetrain.ai/extending-drivetrain/using-the-drivetrain-mcp-server/connect-common-mcp-clients |
| 32 | Daloopa: hosted read-only MCP, OAuth, 3 tools | **corrected** | The docs list **10 tools**, though the overview text still says "three". Auth and an explicit read-only statement are not on the page. | https://docs.daloopa.com/docs/daloopa-mcp |
| 33 | Stripe MCP: OAuth plus agent keys; full-access secret keys stop working 30 Nov 2026; human-confirm URL with 24h expiry; tool names | **corrected (nuance)** | Migrate by 30 Nov 2026. From December, **both** full-access secret keys **and restricted keys without the Agent tag** are rejected (401). The confirmation flow, 24-hour expiry, tool names and the tool-approval/prompt-injection advice are confirmed. | https://docs.stripe.com/mcp |
| 34 | QuickBooks official MCP: 145 tools, 29 entities, 11 reports, CRUD, write-disable flags, local stdio, licence inconsistency | confirmed | Exact match (some entities are read-only or have no delete). | https://github.com/intuit/quickbooks-online-mcp-server |
| 35 | Quadratic hosted MCP (OAuth; read/write cells, formulas, charts; Python/SQL); Pro $18, Business $36 | confirmed | Also: ChatGPT custom connectors require a paid ChatGPT plan. | https://www.quadratichq.com/ai/mcp ; https://www.quadratichq.com/pricing |
| 36 | Campfire "first ERP with an MCP store" (14 May 2026), paste any hosted MCP URL, Ember actions attributed in the audit trail | confirmed | Matches. | https://www.campfire.ai/blog/campfire-is-the-first-erp-with-an-mcp-store |
| 37 | Abacum: no MCP or API on the homepage; 700+ integrations; AI Modeler; SOC 2 / ISO 27001 | confirmed | Matches. A Healthcare industry page link exists; its content was not read. | https://www.abacum.ai/ |
| 38 | SelectHub cons for Datarails and Cube | confirmed | Matches (weaker dashboards, subsidiary/ERP data issues; limited customization, ERP pull difficulties). | https://www.selecthub.com/fp-and-a-software/datarails-vs-cube/ |
| 39 | eFinancialModels sells a static hospital Excel model | unverifiable | 403 on fetch. The claim stays secondary. | https://www.efinancialmodels.com/downloads/general-hospital-financial-model-421290/ (403) |

**Net effect on conclusions:**
- **The biggest substantive correction is #3 (cfo.ai MCP is read-write).** Together with Aleph (#30), this means MCP write is no longer a "small group" capability among FP&A-style tools. Finio's MCP differentiation must rest on *governance* (draft vs published, locked versions with approval queue, scoped write grants, per-agent audit), localization, and SMB pricing, not on write access itself.
- **The ChatGPT for Excel status (#10) should not be cited as fact** until openai.com is reachable. The "free alternative" threat argument still holds through Claude Pro and Gemini.
- **Pricing for the reference band is confirmed** for Claude, cfo.ai, Shortcut, Quadratic, Digits and Puzzle. That makes the section 5 pricing band reliable apart from the Puzzle billing-cycle caveat.
- **Still open:** the Microsoft Agent Mode GA and pricing; Datarails read-only status; Vena GA date; Pigment MCP launch date; Rillet round date and lead; the Digits April read-only launch.
