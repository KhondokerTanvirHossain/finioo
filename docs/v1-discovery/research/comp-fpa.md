# Competitive Intelligence: Mid-Market & Enterprise FP&A / Planning Platforms

> **For:** Finio V1 discovery (BetterHealth, formerly Niramoy / HealthBuddy), Celloscope Limited, Dhaka
> **Role:** Competitive-intelligence analyst
> **As of:** 2026-10-20. Unless a row says otherwise, every URL below was accessed on **2026-10-20**.
> **Scope:** Mid-market and enterprise FP&A / business-planning platforms, plus the 2025-2026 AI-native newcomers and AI "substitutes" that now compete for the same job.
> **Fact-checked:** 2026-10-20 by an independent skeptical pass. 35 claims were re-checked against primary sources: 22 fully confirmed, 7 confirmed in substance with a sub-detail left unverifiable, and 6 corrected. Inline markers read "(verified 2026-10-20: …)" or "UNVERIFIED". See **"Fact-check log"** at the end.

---

## 0. How to read this report (evidence rules)

| Tag | Meaning |
|---|---|
| **[V]** | Verified this session on a primary source (vendor site, docs, changelog, or press release). URL given. |
| **[S]** | Secondary source: analyst blog, review site, trade press, or **competitor-authored** comparison page. URL given. Treat with care. |
| **[M]** | Analyst background knowledge of the product as of 2024-2025. **Not re-verified for 2026.** Treat as **UNVERIFIED** for current state. |
| **UNVERIFIED** | Could not confirm, or sources conflict. |

**Research limits (please read):**
1. The shared web-search budget for this workflow ran out partway through. After that, only direct page fetches were possible. A few vendor sites also blocked fetching: Drivetrain returned HTTP 429, and Prophix and BusinessWire returned 403. For those vendors, claims come from search snippets or secondary sources and are tagged that way.
2. Several useful "landscape" pages are published by **Aleph**, which is itself a competitor (getaleph.com/answers/...). I used them only to point me at things to check. Where I could, I confirmed against the vendor's own page. Where I could not, the claim is tagged [S].
3. Almost no vendor in this category publishes prices. Pricing figures are a mix of the few published list prices **[V]** and third-party transaction data (Vendr medians reported via CostBench or Aleph) **[S]**.

---

## 1. Executive summary (the 12 things that matter for Finio)

1. **The category has gone AI-agent plus MCP in 2025-2026.** Nearly every serious vendor now ships three things: (a) an in-app chat or "analyst" agent, (b) a **"modeler" agent** that builds model structure from natural language, and (c) an **MCP server** so Claude, ChatGPT or Copilot can reach the plan. A product launched in 2027 without MCP and a modeler agent would look dated. Finio's "AI-driven from day zero, MCP from day one" plan is **now table stakes, not a differentiator**.
2. **Read/write MCP is the real differentiator.** The enterprise incumbents expose **read-only** MCP: Anaplan's AI Gateway [V] (its FAQ says "*initial* access is read-only", so this may change), Planful [V], and Workday Adaptive, whose 7 tools are all query/get tools [V]. The vendors that let an outside AI **write** to the model are the AI-native ones: **cfo.ai** ("reads and writes … every write can be undone") [V], **Pigment** (build and edit models from Claude, Cursor or Codex) [V], and **Cube** (MCP connection is "read and write") (verified 2026-10-20: https://www.cubesoftware.com/ai-agents). **Drivetrain**'s write capability is **UNVERIFIED**: the cited trade-press source does not mention edits or approvals, and the vendor page returned 429 (see fact-check log). Finio's "every change is AI-driven" vision sits in the **write-capable** group. Copy their guardrails.
3. **Runway no longer exists as "Runway."** Runway Financial **rebranded to cfo.ai on 2026-09-10** and launched **"Ari," an AI CFO agent** (verified 2026-10-20: https://siliconangle.com/?p=837986). The runway.com domain now serves Runway AI, the video/"world model" company (verified 2026-10-20: https://runway.com); when and how the domain changed hands is **UNVERIFIED**. cfo.ai is the **closest reference design for Finio** (see section 7).
4. **Consolidation is reshaping the field.** **Mosaic** went to **HiBob** (announced 2025-02-13, no price disclosed) and became "Bob Finance"; mosaic.tech now 301-redirects to hibob.com/finance, which says Bob Finance is being "reimagined" and will return "in a few months" (verified 2026-10-20: https://www.hibob.com/finance/). **Causal** went to **Lucanet** (2024-10-31), and causal.app now redirects to Lucanet xP&A [V]. **OneStream** was taken private by **Hg** for about $6.4B (announced Jan 2026, closed about end of Mar / early Apr 2026; General Atlantic and Tidemark minority) [S, verified 2026-10-20]. **Vena** is acquiring **Acterys** (financing announced 2026-04-22; close date **UNVERIFIED**) and reportedly **Morpheo AI** (announced 2026-07-28, **UNVERIFIED**: source returned 403) [S]. **Anaplan** (owned by Thoma Bravo) bought **Fluence** (announced 2024-04-26) and **Syrup Tech** (syrup.tech now 301-redirects to anaplan.com; deal date **UNVERIFIED**) [S/V]. Finmark redirects to BILL [S, UNVERIFIED this pass].
5. **Pricing splits into two worlds.** (a) **Published, self-serve SMB/startup pricing**: cfo.ai **$375/mo** (annual) or **$500/mo** (monthly) for Startup, and $1,125/mo for Growth (verified 2026-10-20: https://cfo.ai/pricing); Jirav from **$50/mo** (verified 2026-10-20: https://www.jirav.com/pricing); Fathom **$450/mo for 25 companies** (verified 2026-10-20: https://www.fathomhq.com/pricing); Maxio **$599/mo** (verified 2026-10-20: https://www.maxio.com/pricing). (b) **Quote-only mid-market/enterprise**, with Vendr medians of roughly **$26K** (Drivetrain), **$33K** (Datarails), **$34K** (Vena), **$40K** (Planful), **$74K** (Pigment) and **$115K/yr** (Anaplan) [S]. Implementation can add 50-150% of first-year subscription for Anaplan [S]. **Every one of these price points is out of reach for most Bangladeshi SMEs and hospitals.** That is Finio's opening.
6. **Healthcare and hospital templates are thin among generalist FP&A tools.** Vena has a healthcare page covering labor expense, occupancy, location, staff and grant planning; capex is mentioned only in passing, and patient volume and payer mix are not mentioned (verified 2026-10-20: https://www.venasolutions.com/industries/healthcare). However, its flagship hospital customer (Prime Healthcare, 44 hospitals) **built its own templates** [S]. The real healthcare-finance specialist is **Strata Decision (StrataJazz, plus Axiom from Syntellis, owned by Roper since 2023)**, used by more than 2,000 US hospitals [S]. None of these are priced or localized for South Asia. A **hospital business-model template** (beds, occupancy, ALOS, OPD/IPD volumes, payer mix, doctor revenue share, pharmacy, diagnostics, capex, debt) is a real gap Finio can own.
7. **No competitor localizes for Bangladesh.** None found offers BDT-first modeling, a Bangla UI, Bangladesh VAT/AIT/corporate-tax logic, bKash/Nagad billing, or integration with tools common in Bangladesh (Tally and local ERPs) **[UNVERIFIED for every vendor, since no evidence of any was found]**. Multi-currency exists, but only as an enterprise or consolidation feature (Cube Gold, Datarails all plans, Fathom Pro).
8. **"Deterministic engine, LLM orchestrates" is the winning architecture claim.** cfo.ai says figures are "computed by cfo.ai's own engine … never by a language model" and that each figure traces to its source line [V]. Pigment's Modeler Agent "proposes a plan … waits for approval" and "documents every change" [V]. Cube's agents "propose changes … the finance team reviews and approves" [V]. Finio's accuracy promise must be built this way: **the AI edits the model; the engine computes the numbers.**
9. **Surfaces matter as much as the app.** Leaders meet users where they already work: Excel and Google Sheets add-ins, Slack and Teams bots, PowerPoint and Slides decks, and MCP into Claude and ChatGPT. Cube calls these "surfaces" [V]. For Finio V1, the realistic set is **web app + in-app chat/voice + MCP + Excel export (with formulas) + shareable read-only pages**.
10. **Copying everything is not feasible, and it is not safe either.** The enterprise suites (Anaplan, Oracle EPM, Workday Adaptive, OneStream, Board) carry 15-25 years of consolidation, close, intercompany and workflow depth. A small team should hit **parity on table stakes and on the AI-native cluster**, and **explicitly defer enterprise-only features** (see sections 4 and 6).
11. **Distribution lesson: accountants and advisors.** Jirav [V] and Fathom [V] price **per client company** and sell through accounting and CFO-advisory firms, with white-labeling and multi-client portfolios. cfo.ai explicitly targets "fractional CFOs" [V]. In Bangladesh, chartered-accountant firms, hospital consultants and incubators are the analogous channel.
12. **Reference designs, in order:** **cfo.ai** for the overall product shape and AI/MCP pattern; **Pigment** for modeling semantics and the modeler-agent governance UX; **Abacum** for "upload your Excel and the AI explains or rebuilds it"; **Cube** for the agent taxonomy and multi-surface strategy; **Fathom/Jirav** for advisor packaging.

---

## 2. Landscape map and status as of 2026-10-20

| # | Product | Segment | Status / owner (as of 2026-10-20) | Key 2025-2026 events | Evidence |
|---|---|---|---|---|---|
| 1 | **cfo.ai ("Ari")**, formerly **Runway Financial** | Startups and SMB through mid-market; founders, CoS, fractional CFOs | **Rebranded** from Runway on **2026-09-10** (verified 2026-10-20: SiliconANGLE). Independent. runway.com now serves Runway AI (video) (verified 2026-10-20: https://runway.com); "sold Jul 2026" is **UNVERIFIED** | Ari AI-CFO agent; REAM/"Reambase" multidimensional engine; MCP at api.cfo.ai/mcp; published pricing | [S] https://siliconangle.com/?p=837986 ; [S] https://yespress.io/products/runway-financial.md ; [V] https://cfo.ai ; [V] https://cfo.ai/pricing |
| 2 | **Pigment** | Upper mid-market and enterprise | Independent (VC-backed). **UNVERIFIED:** latest round | Analyst Agent (GA Sept 2025 per [S]); **Modeler Agent GA** (blog 2026-09-03, verified 2026-10-20); Planner Agent "coming soon"; **Frames** (custom UIs); **MCP server** (read and write, verified 2026-10-20); ISO 27001 (**UNVERIFIED**: not shown on homepage) | [V] https://pigment.com/ ; [V] https://www.pigment.com/ai/mcp-server ; [V] https://www.pigment.com/blog/modeler-launch |
| 3 | **Abacum** | Mid-market (scale-ups) | Independent. $60M Series B led by Scale Venture Partners, 2025-06-11 (verified 2026-10-20: fintech.global) | Abacum Intelligence: AI Modeler, AI Spaces, MCP to Claude, ChatGPT and Gemini; Maxio partnership (Mar 2026, [S]) | [V] https://www.abacum.ai/product/intelligence ; [S] https://fintech.global/2025/06/11/abacum-secures-60m-to-expand-ai-powered-finance-platform/ |
| 4 | **Drivetrain** | Mid-market | Independent. **UNVERIFIED:** funding after Series A (2022) | Claims the "first MCP server built for finance" (trade-press article dated 2025-10-15). Write capability and approvals are **UNVERIFIED**: the cited article says only that it "maintains existing user permissions" | [S] https://itdigest.com/fintech/drivetrain-unveils-first-mcp-server-linking-ai-to-finance-data/ ; [S] https://www.drivetrain.ai/mcp-server (snippet only; site returned 429) |
| 5 | **Mosaic → Bob Finance** | Mid-market | **Acquired by HiBob** (announced 2025-02-13; no price in the release). Now an HR-plus-finance bundle | Rebranded "Bob Finance" (verified 2026-10-20: https://www.hibob.com/finance/). **New:** that page says Bob Finance is "getting a fresh new look" and will return "in a few months", so the module appears paused or being rebuilt. Reported $35M price is **UNVERIFIED** | [V] https://www.hibob.com/news/hibob-acquires-financial-planning-and-analysis-platform-mosaic-expanding-capabilities-to-empower-people-first-cfos/ |
| 6 | **Cube** (cubesoftware.com) | SMB to mid-market; spreadsheet-native | Independent. Repositioned as a "Financial Intelligence Platform" in 2026 [S] | **FP&Agents** with "Charlie" super-agent; MCP server, "read and write" (Silver and Gold tiers); unlimited users (verified 2026-10-20) | [V] https://www.cubesoftware.com/pricing ; [V] https://www.cubesoftware.com/ai-agents ; [V] https://www.cubesoftware.com/surfaces/headless |
| 7 | **Datarails** | SMB to mid-market; Excel-native | Independent | **FinanceOS** launched **2026-03-10** ("FP&A software is dead"): governed data layer plus MCP to Claude, ChatGPT and Copilot; usage-based pricing | [V] https://www.datarails.com/financeos-connects-data-to-ai/ ; [V] https://www.datarails.com/pricing/ |
| 8 | **Jirav** | SMB, accounting and CFO-advisory firms | Independent | Intelligent Auto-Forecast; firm pricing from $50/mo; no public MCP [S] | [V] https://www.jirav.com/pricing |
| 9 | **Vena** | Mid-market; Excel-native CPM | Independent (PE/VC-backed). Acquiring **Acterys** (credit facility "enabling the acquisition" reported 2026-04-22; close date **UNVERIFIED**) and **Morpheo AI** (announced 2026-07-28 per [S]; **UNVERIFIED**, BusinessWire returned 403) | **MCP GA** (Claude, ChatGPT, Copilot verified 2026-10-20; the "May 2026" date comes only from Aleph [S] because the changelog entry is undated); Vena Copilot for Teams; "Vena Omega" context engine; standalone Excel-native Consolidation (Aug 2026) | [V] https://developers.venasolutions.com/changelog/mcp-general-availability-release ; [S] https://www.businesswire.com/news/home/20260727639807/en/ |
| 10 | **Planful** | Mid-market to enterprise | Independent (PE-owned; **UNVERIFIED** owner today). CEO John Herr (Oct 2025) [S] | Planner Assistant GA (2026-04-29); **read-only MCP** (Claude now; ChatGPT, Copilot and Gemini "upcoming") | [V] https://planful.com/platform/mcp/ ; [V] https://planful.com/pressrelease/planful-launches-planner-assistant/ |
| 11 | **Anaplan** | Large enterprise | **Thoma Bravo** (taken private 2022). Acquired Fluence (2024) and Syrup Tech (2025) | **AI Gateway** (MCP, read-only, permissioned, throttled, audited); CoModeler, Custom Analyst, Agent Studio (Mar 2026, [S]); role-based Analyst agents | [V] https://www.anaplan.com/platform/anaplan-ai-gateway/ ; [S] https://www.thomabravo.com/press-releases/anaplan-announces-agreement-to-acquire-fluence-technologies |
| 12 | **Board** | Enterprise (EU-strong) | **Nordic Capital** majority (since 2019-2021) [S] | **Board Agents** on Microsoft Foundry (FP&A and Controller agents), announced 2026-01-21, global availability 2026-03-31 (verified 2026-10-20; release does not mention MCP); BARC "Market Leader" DACH 2026 (UNVERIFIED) | [S] https://www.board.com/news/board-collaborates-with-microsoft-to-bring-agentic-ai-into-the-core-of-enterprise-planning |
| 13 | **Prophix (Prophix One)** | Mid-market to enterprise | **Hg**-backed. Acquired Sigma Conso, plus 2025 deals (Talentia, Forest Grove, AllStrategy, Cradle) per [S] | Agents wave 2 (2026-04-22); Fall 2026 release with **MCP server** and Autonomous Planning Agent (2026-09-15) | [S] https://www.prophix.com/news/prophix-launches-next-wave-of-prophix-one-agents-defining-the-delegation-era-for-finance/ (403 on fetch) ; [S] https://finanzwire.com/press-release/prophix-etr-prophix-unlocks-value-for-customers-with-new-agent-and-secure-ai-ecosystem-access-TNScB95At2c |
| 14 | **Workday Adaptive Planning** | Mid-market to enterprise | Workday | **MCP server**: preview 2026-08-15, production **2026-10-23** (verified 2026-10-20; **not yet in production on 2026-10-20**), 7 read tools; Adaptive Decision Intelligence (May 2026, [S]); Rising 2026 "Sana" agent front end | [V] https://doc.workday.com/adaptive-planning/en-us/what-s-new/releases/2026r2-release-notes/2026r2-planning-for-hcm-and-financials/adaptive-planning-mcp-server.html ; [S] https://blog.workday.com/en-us/rising-product-announcements.html |
| 15 | **Oracle Fusion Cloud EPM** | Large enterprise | Oracle | Embedded AI agents across planning and close via Fusion AI Agent Studio | [S] https://www.oracle.com/epm/ |
| 16 | **Aleph** | SMB to mid-market; spreadsheet-centric | Independent. $29M Series B led by Khosla (about Sep 2025) [S] | Aleph Agent, AI Scan (variance), MCP (Claude, ChatGPT, Cursor); 150+ connectors | [V] https://www.getaleph.com/ ; [S] https://www.getaleph.com/answers/mcp-compatible-fpa-platforms |
| 17 | **Limelight** | Mid-market (ERP-connected: Sage, NetSuite, Dynamics) | Independent and bootstrapped [S]. No acquisition found | Power BI integration (Apr 2025). Two tiers: Starter (up to 5 users) and Unlimited; quote-only | [S] https://www.cfoshortlist.com/vendors/limelight ; [S] https://www.getaleph.com/answers/fpa-software-pricing-guide-2026 |
| 18 | **Maxio** (billing plus SaaS analytics) | B2B SaaS, $1M-$100M ARR | Independent (formed 2022 from SaaSOptics and Chargify). Acquired RevOps.io (2025) [S] | **Maxio MCP**; agents (Close, Collections, Pricing, Financial Analyst …); Grow at $599/mo | [V] https://www.maxio.com/pricing |
| — | **Chargebee** (RevenueStory / analytics) | SaaS billing | Independent | Not researched in depth (search budget). **UNVERIFIED** | — |

### Notable additions the brief missed

| Product | Why it matters to Finio | Status / evidence |
|---|---|---|
| **OneStream** | Enterprise CPM leader. Taken private by **Hg for about $6.4B** at $24/share, all-cash (announced Jan 2026; reported closed the week of 2026-04-02; General Atlantic and Tidemark are minority investors) (verified 2026-10-20: financierworldwide.com, alternativeswatch.com). SensibleAI agents; MCP support reportedly GA May 2026 (**UNVERIFIED**, [S] Aleph) | [S] https://www.financierworldwide.com/fw-news/2026/1/13/onestream-acquired-by-hg-in-64bn-deal |
| **Lucanet (incl. Causal)** | Causal was the closest "driver-graph for startups" product. It is now folded into Lucanet xP&A, and causal.app/pricing redirects there | [V] https://www.causal.app/pricing (redirect) ; [V] https://www.lucanet.com/en/press-releases/causal-joins-the-lucanet-group-31-10-2024/ |
| **Strata Decision (StrataJazz + Axiom/Syntellis)** | **The healthcare-specific FP&A incumbent.** Roper closed the Syntellis acquisition on 2023-08-07 and combined it with Strata; Strata serves "over 2,000 hospitals representing over 450 healthcare delivery systems" (verified 2026-10-20: tipranks-hosted Roper release). Directly relevant to the "hospital validates business model" persona | [S] https://www.tipranks.com/news/press-releases/roper-technologies-has-acquired-syntellis-performance-solutions |
| **Concourse** (concourse.ai) | AI **agents** for enterprise finance (Flux & Variance, Close, Forecast, AR, WBR) rather than a modeling tool. $12M Series A (Jan 2026; a16z, CRV, YC; amount and investors **UNVERIFIED**, source page blocked); 100+ finance departments and five named agents (verified 2026-10-20: https://concourse.ai/) | [V] https://concourse.ai/ ; [S] https://www.vcaonline.com/news/2026012706/concourse-raises-12m-series-a-and-expands-access-to-its-enterprise-grade-ai-agents-for-finance/ |
| **Fathom** | Advisor-channel reporting and forecasting; **published per-company pricing**; multi-currency consolidation; AI Commentary Writer | [V] https://www.fathomhq.com/pricing |
| **Claude for Excel / Copilot in Excel** | **Substitute threat, and bigger than first stated.** A founder can ask a general AI to build a 3-statement model in Excel. **Corrected 2026-10-20:** Claude for Excel, PowerPoint and Word are now "**generally available on all paid Claude plans**" (verified 2026-10-20: https://www.claude.com/claude-in-excel). The secondary source dated the Pro-plan beta rollout to 2026-01-23; the Oct 2025 research-preview date remains **UNVERIFIED** | [V] https://www.claude.com/claude-in-excel ; [S] https://www.financealliance.io/claude-in-excel-for-finance/ |
| **SAP Analytics Cloud (Joule)** | Enterprise incumbent. Reportedly no open MCP [S] | [S] https://www.getaleph.com/answers/best-ai-fpa-tools |
| **Centage, PlanGuru** | Low-cost published-price SMB planners: PlanGuru $99-$399/mo, Centage from $699/mo [S] | [S] Aleph pricing guide |

---

## 3. Product profiles

> Each profile follows the brief's fields. "—" means not found. Background knowledge is tagged [M].

### 3.1 cfo.ai ("Ari"), formerly Runway Financial ★ closest reference design

- **Positioning:** "AI CFO." Ari "connects to your ledger, bank and payroll, keeps one model of the company current, and tells you what changed before you ask." [V] https://cfo.ai
- **Target:** Founders at any stage, chiefs of staff, fractional CFOs; also an "I work at a company" path. [V] https://cfo.ai, https://cfo.ai/llms.txt
- **Status:** Runway Financial pivoted and rebranded on **2026-09-10**; CEO Siqi Chen; Reambase is "a proprietary multidimensional calculation engine designed specifically to help AI agents" (verified 2026-10-20: https://siliconangle.com/?p=837986). Old Runway pages redirect to cfo.ai [S Aleph]. No published migration plan for existing Runway customers [S Aleph].
- **Pricing [V] https://cfo.ai/pricing:**
  - **Startup:** $375/mo billed annually, or $500/mo billed monthly. Standard AI usage (resets monthly), up to 5 integrations, 500k synced rows/mo, **MCP server and Slack app**, proactive alerts, **unlimited models and scenarios**, 1 workspace.
  - **Growth:** $1,125/mo annual, or $1,500/mo monthly. 4x AI usage, 8 integrations, 2M rows/mo.
  - **Enterprise:** custom. Premium integrations (600+, incl. enterprise ERPs and warehouses), multiple workspaces, SSO/SAML, priority support, "Forward Deployed Finance Partner," shared Slack.
  - Annual billing saves 25%. 14-day trial ("Try it for free for 14 days") and "Launch Month: your first model, free" promotion, with no end date or terms stated (verified 2026-10-20: https://cfo.ai/pricing; all plan figures above re-confirmed).
  - **Note the packaging unit:** a flat workspace fee plus AI-usage quota plus integration slots. **Not per-seat.**
- **Modeling approach:** a multidimensional engine (**REAM / "Reambase"**) that assigns cell values by **named dimensions** (Region, Month, Customer) rather than grid positions, explicitly "built for agents" [S SiliconANGLE; V cfo.ai]. Docs concepts include **Model → Main version + Scenarios**, **Variables, Dimensions, table blocks, formulas** (with a formula-functions reference), **Snapshots and version history**, and **Pages** (reports) [V] https://docs.cfo.ai, https://cfo.ai/skill.md.
  - [M] Pre-pivot, Runway was a driver-based formula graph with "drivers," "databases," "plans," "scenarios" and "pages," plus "Ambient Intelligence" variance explanations.
- **Key features [V]:** a single live model rebuilt overnight after close; scenarios from one-line requests ("hiring wave," "slipped quarter," several at once); variance tracing to source lines; drafts board decks; proactive Slack alerts on metric moves; read-only page sharing; **Excel export "with formulas intact"**; import of existing spreadsheet models.
- **Integrations [V] https://cfo.ai, /llms.txt, docs:**
  - Accounting: QuickBooks Online, Xero, NetSuite (SuiteAnalytics); **Rillet** not found on the homepage or llms.txt in this pass (**UNVERIFIED**)
  - Payroll/HRIS (~50): ADP, Gusto, Rippling, Deel, Workday, BambooHR, HiBob, Paychex, Personio … (verified 2026-10-20: https://cfo.ai/llms.txt)
  - Banks: Mercury, Brex (homepage only; llms.txt does not name banks)
  - Billing: Stripe, Paddle
  - CRM: Salesforce, HubSpot
  - Warehouse/BI: Snowflake, Looker, Postgres
  - Spreadsheets: Google Sheets, Excel
  - Files: CSV and raw file upload
  - Machine-readable catalog: `cfo.ai/integrations.json`
- **Collaboration/permissions:** workspace membership is the grant. Agents act "under the same permission engine as the app." Read-only sharing of Pages [V]. Detailed roles are not documented [V docs].
- **AI features [V]:**
  - Ari chat ("Ask Ari anything")
  - Proactive monitoring and alerts
  - Variance investigation
  - Board-deck drafting
  - Scenario generation
  - External tool calls (Slack, calendar) governed by **allow / ask / deny** policies with human approval
  - Notifications require separate consent
- **MCP / API [V] https://cfo.ai/agents, /skill.md, /llms.txt:**
  - **MCP at `https://api.cfo.ai/mcp`** (Streamable HTTP, browser OAuth; access "requires an approved account").
  - **Reads and writes** "under the same permission engine as the app"; "every write lands in the changelog, and every write can be undone" (verified 2026-10-20: https://cfo.ai/agents; tool names and guardrails below re-confirmed at https://cfo.ai/skill.md).
  - Published **agent onboarding skill** (`cfo.ai/skill.md`) and **`llms.txt`**.
  - Named tools: `list_orgs`, `inspect_reference`, `inspect_variables`, `inspect_dimensions`, `inspect_table_blocks`. Other tools are discovered at connect time.
  - Agent guardrails: "Onboarding makes no model writes"; "inspect before change"; "**put alternative plans in a separate Scenario rather than changing Main**"; "never create test data in an empty workspace."
  - No separate public REST API is documented.
- **Localization / multi-currency:** — (not found). **UNVERIFIED**.
- **Reviews:** As Runway, G2 4.8/5 (38 reviews, mostly small businesses). Praised for a clean UI, scenario modeling and support. Criticized for setup when integrating many tools and for a learning curve [S] https://www.g2.com/products/runway-financial/reviews?page=2. **No reviews yet of cfo.ai/Ari specifically.**
- **Onboarding / time-to-value:** self-serve sign-up (`cfo.ai/start`), first model free (promo), "your first week" tutorial [V].
- **Strengths:** the most AI-native design in the category; honest "deterministic engine" accuracy story; MCP plus skill.md is the cleanest agent onboarding seen; published, flat pricing.
- **Weaknesses / risks:** the brand reset two months ago destroys SEO and review history; customer-migration uncertainty; US-centric integrations; positioned for startups, not hospitals or traditional SMEs.

### 3.2 Pigment

- **Positioning:** "Integrated business planning platform" with agentic AI across FP&A, sales/RevOps, workforce and supply-chain planning [V] https://pigment.com/
- **Target:** Upper mid-market and enterprise. Customers include Unilever, Siemens, **Anthropic** (also a technology partner), Danone, Carta, Uber, Figma, ServiceNow and Palo Alto Networks (verified 2026-10-20: https://pigment.com/).
- **Pricing:** not published (pricing URL 404s). Structure is a platform fee plus Explorer / Contributor / Editor licenses plus use-case modules [S].
  - Vendr median **$74,000/yr** (n=117; range $33.6K-$168.1K) (verified 2026-10-20 [S]: https://www.cfoshortlist.com/reports/pigment-pricing; the same page says Vendr data skews to small and first contracts, gives typical mid-market (100-200 users) at $200K-$400K/yr, and puts Vendr implementation at 20-50% of year-1)
  - CostBench: use-case add-ons $30-50K each [S] https://costbench.com/software/fpa-software/pigment/
  - 14-day free trial offered [V].
- **Modeling approach:** a multidimensional **metrics × dimensions (lists)** model with its own formula language. The "Graphite" engine is patent-pending, elastic, and propagates assumption changes [V; M].
- **Key features [V]:** Boards and dashboards; **Frames**, which are natural-language-built custom interfaces (input forms, executive views) that read and write the live model; consolidation; scheduled imports; centralized access control; APIs.
- **Integrations [V]:**
  - ERP: SAP, Sage Intacct, NetSuite
  - CRM: Salesforce
  - HRIS: HiBob, Lever, Greenhouse
  - Data: Azure SQL, Databricks, BigQuery, S3, GCS, SFTP
  - BI and spreadsheets: Looker, Excel, Google Sheets
  - AI: Mistral, Claude, ChatGPT
- **Collaboration:** governed permissions down to role, model and metric; audit trails [V]. [M] versions, comments and workflows.
- **AI [V]:**
  - **Modeler Agent (GA; blog dated 2026-09-03, "is now in GA"):** proposes a plan (structure, dimensions, metrics, formulas, blocks, views); users "review the actions the Modeler will take before it carries them out"; it leaves "a documented trail of what changed and why." Customer claims: **Corrected 2026-10-20:** Figma says the agent gets them "to more than 80% of the way to a solid starting point" and turns hours into minutes. This is **not** "80% less modeling time." Carta: build time from a week to 2 days. Access is requested through your CSM (verified 2026-10-20: https://www.pigment.com/blog/modeler-launch).
  - **Analyst Agent:** monitors, flags anomalies, writes reports.
  - **Planner Agent:** "coming soon."
  - **Agent Connectors** read Notion, Drive and Slack (Sept 2026, [S]).
- **MCP [V] https://www.pigment.com/ai/mcp-server:**
  - **Read and write**: query live metrics, and "Build and edit your Pigment model directly from tools like Claude, Cursor, and Codex"; "Every change lands in Pigment under the same governed permissions" (verified 2026-10-20: https://www.pigment.com/ai/mcp-server).
  - Enterprise identity; scope by role, model or metric; admin-approved assistants; query monitoring.
  - Pigment's own blog describes **Claude Cowork as a custom front end** [S/V] https://www.pigment.com/blog/mcp-connecting-claude-and-pigment-to-amplify-the-power-of-both
- **Healthcare templates:** none found on the homepage [V].
- **Localization:** **UNVERIFIED.** [M] multi-currency; French and English heritage.
- **Reviews:** G2 4.6, Gartner Peer Insights 4.7 [V homepage].
  - Complaints: web performance and slowness; formula auditing differs from spreadsheets; low adoption among non-finance users; consultants needed for minor changes [S] https://www.gartner.com/reviews/market/financial-planning-software/vendor/pigment
- **Onboarding:** typical enterprise implementation measured in months [M]. Customer claims show agents compressing this (Danone strategic planning from 2 weeks to 1 day) [V].

### 3.3 Abacum

- **Positioning:** "AI-native FP&A platform" for scale-ups [V] https://www.abacum.ai/
- **Target:** Mid-market. "Hundreds of companies in 31 countries" (CoreWeave, Strava, Replit) [S].
- **Status:** Independent. $60M Series B led by Scale Venture Partners, with Cathay Innovation, YC, Creandum, Kfund and Atomico (article dated 2025-06-11, verified 2026-10-20: https://fintech.global/2025/06/11/abacum-secures-60m-to-expand-ai-powered-finance-platform/). The "Feb 2026" date is therefore wrong. Maxio partnership (Mar 2026) [S, UNVERIFIED this pass].
- **Pricing:** quote-only; "Book a Demo" [V] https://www.abacum.ai/pricing
- **Modeling approach:** web platform with an Excel connector. Driver-based models, GAAP hierarchies, multi-entity consolidation, dynamic hierarchies, version control [V].
- **AI [V] https://www.abacum.ai/product/intelligence (page dated 2026-10-19):**
  - **AI Modeler:** builds, edits or **explains** models from plain language **or an uploaded Excel file**, and proposes variables and logic **for approval**.
  - AI Spaces: AI-generated dashboards.
  - Other features: AI Backsolving / goal seek, AI data cleaning and classification, anomaly detection, AI formulas, AI forecasting, Scenario Studio, AI summaries, workflow intelligence (routing and approvals).
- **MCP:** connects to "Claude, Gemini, or ChatGPT via MCP" with the same governance (verified 2026-10-20). The page describes only *asking questions* through MCP, so write access is **UNVERIFIED** and should be treated as read-only until shown otherwise. AI Modeler (from NL or an uploaded Excel file, with approval before building) re-confirmed 2026-10-20.
- **Security:** SOC 2 Type II, ISO 27001, GDPR [V].
- **Healthcare templates:** — not found.
- **Strengths:** strong "explain my inherited spreadsheet" story; approvals; workforce planning [M].
- **Weaknesses:** no published price; mid-market sales motion.

### 3.4 Drivetrain

- **Positioning:** "AI-native business planning platform" [S]
- **Target:** Mid-market.
- **Pricing:** quote-only; implementation included with no setup fees [S].
  - Vendr median about **$26.4K/yr** (range $18K-$36.5K) [S] https://resources.rework.com/de/tools/fpa-planning/centage-vs-vena-solutions-vs-drivetrain
  - Third-party estimate $2K-$10K/mo [S] https://eightx.co/blog/compare/how-much-does-drivetrain-cost
  - Capterra's "$25 flat/mo" figure is **UNVERIFIED** and likely wrong.
- **Modeling approach:** driver-based web platform [M]. **800+ connectors** [S].
- **AI/MCP:** announced in Oct 2025 as "the first MCP server built for finance" (ITDigest article dated **2025-10-15**). **Corrected 2026-10-20:** the cited article does **not** say the AI can "edit models and update assumptions" or that changes pass **approval steps**. It says only that the server "can be configured with Claude Desktop or any other MCP-compatible system" and "maintains existing user permissions." Aleph's MCP landscape page also does not state write access. **Write capability and approvals are UNVERIFIED** (vendor pages drivetrain.ai and /mcp-server returned 429 on three attempts). The earlier write claim may have come from a search snippet of the vendor page. Re-check it in a demo.
- **Implementation:** 4-6 weeks typical per its FAQ [S Aleph].
- **Healthcare:** —.
- **Strengths:** integration breadth; early MCP mover (write capability UNVERIFIED).
- **Weaknesses:** opaque pricing; review base smaller than incumbents [M].

### 3.5 Mosaic → Bob Finance (HiBob)

- **Status:** HiBob announced the acquisition on **2025-02-13** [V] https://www.hibob.com/news/hibob-acquires-financial-planning-and-analysis-platform-mosaic-expanding-capabilities-to-empower-people-first-cfos/
  - Rebranded "Bob Finance," an HR-plus-FP&A module (Bob Financial Insights and Bob Financial Planning). mosaic.tech 301-redirects to https://www.hibob.com/finance/, which says "Bob Finance is getting a fresh new look," the team is "reimagining Bob Finance," and it will return "in a few months" (verified 2026-10-20). **Treat it as in transition, not a stable competitor.**
  - Price ($35M) **UNVERIFIED**: the HiBob release discloses no terms. Whether it is sold standalone is **UNVERIFIED**; the page says it is "fully integrated within an HCM platform."
- **What Mosaic was [M]:** strategic finance for SaaS. Strong SaaS-metrics library (ARR, NRR, CAC payback), NetSuite/Salesforce/HRIS connectors, a headcount planner.
- **MCP:** **UNVERIFIED** [S Aleph says "check in a POC"].
- **Lesson:** HR-led consolidation shows that **workforce planning is the core of FP&A**. For a hospital, staffing (doctors, nurses, shifts) is the largest cost driver.

### 3.6 Cube (cubesoftware.com)

> Not to be confused with Cube.dev, the semantic-layer company, which has its own MCP server.

- **Positioning:** spreadsheet-native FP&A, now a "Financial Intelligence Platform" with agents [V/S]
- **Target:** SMB to mid-market.
- **Pricing [V] https://www.cubesoftware.com/pricing:**
  - Quote-only, priced by legal entities, data sources and AI/support level. **Unlimited users on all tiers.**
  - **Bronze:** 1 entity; web + Excel + Sheets; AI agents; 4 training hours.
  - **Silver:** up to 10 entities; adds Slack/Teams, PowerPoint/Slides, workflows, **MCP and headless**, SSO, SCIM, advanced RBAC; 12 hours of training.
  - **Gold:** up to 50 entities; adds multicurrency consolidation.
  - Add-ons: API access, extra modules, premium support.
  - Compliance: **SOC 1, SOC 2 Type 2, HIPAA** ("HIPAA compliant").
  - Free trial available (length not stated).
  - (Tier contents, entity limits, MCP on Silver+, unlimited users and compliance re-verified 2026-10-20: https://www.cubesoftware.com/pricing. The page is internally inconsistent on Gold support: "Premium support included" in one place, a premium add-on in the table.)
- **Modeling approach:** a multidimensional cube in the cloud, operated from Excel and Google Sheets add-ins plus a web workspace [V/M].
- **AI [V] https://www.cubesoftware.com/ai-agents:**
  - **FP&Agents** in four teams: Planner, Analyst, Business Partner (decks and board materials), Data Manager.
  - Coordinated by the **"Charlie" super-agent**, which plans the work, routes it, and returns one answer with sources.
  - Named capabilities: Smart Variance, Smart Forecaster, Deck Builder, Anomaly Detection.
  - Governance: agents **propose → finance approves**; role-based, **cell-level** permissions; agent activity sits in the same audit trail as human edits; figures trace to GL transactions (verified 2026-10-20).
- **MCP read/write:** the Cube MCP Server connection is "read and write". It pulls figures out and publishes plans and updates back (verified 2026-10-20: https://www.cubesoftware.com/ai-agents). Upgraded from [S] to [V].
- **Surfaces:** web, Excel, Sheets, Slack, Teams, PowerPoint, Slides, MCP (Claude, ChatGPT, Copilot, Gemini) [V/S].
- **Healthcare:** HIPAA compliance listed [V]. No hospital templates found.
- **Strengths:** a clear agent taxonomy; the broadest "surfaces" strategy; unlimited users.
- **Weaknesses:** Excel dependence; quote-only pricing.

### 3.7 Datarails

- **Positioning:** Excel-native FP&A and consolidation. Since **2026-03-10**, **FinanceOS**: "FP&A software is dead," replaced by a governed financial data layer for any AI [V] https://www.datarails.com/financeos-connects-data-to-ai/
- **Target:** SMB to mid-market; "thousands of companies" [V].
- **Pricing [V] https://www.datarails.com/pricing/:** quote-only tiers.
  - **Professional:** 2 users, 1 integration, AI Agents, FinanceOS AI Connector.
  - **Premium:** 5 users, 2 integrations, adds Spend.
  - **Expert:** 15 users + 50 viewers, 3 integrations, adds Cash, Close, Receivables, Desk.
  - FinanceOS is **usage-based** [V].
  - Vendr median **$33,300/yr** [S].
- **Features on all plans [V]:** dashboards, reporting, planning, Data Mapper, workflows, version control, permissions, allocations, multiple charts of accounts, **currency translation**, **intercompany eliminations**, AI Storyboards.
- **AI/MCP [V]:**
  - MCP connects to Claude, ChatGPT, Copilot, Cursor, Replit, Lovable, Gamma and Manus (verified 2026-10-20 on the FinanceOS release dated 2026-03-10, headline "FP&A Software is Dead", "usage-based pricing model"). **Base44** was not in the list fetched this pass (**UNVERIFIED**). Plan tiers (Professional 2 users/1 integration; Premium 5/2 plus Spend; Expert 15+50 viewers/3) and "currency translation" plus "intercompany eliminations" on all plans were re-verified 2026-10-20: https://www.datarails.com/pricing/.
  - Agents: Strategy, Reporting and Planning agents [S]; AR agents [V].
  - Customers can be live in 3-5 business days [V].
  - 600+ data sources [V]. A 400+ figure also circulates, so the exact number is **UNVERIFIED**.
- **Healthcare:** —.
- **Lesson:** an incumbent is publicly betting that **the AI client becomes the UI** and the vendor becomes the governed data and calculation layer. Finio should be **both**: a great UI and a great MCP backend.

### 3.8 Jirav

- **Positioning:** driver-based FP&A plus workforce planning for SMBs and **accounting/CFO-advisory firms** [V] https://www.jirav.com/pricing
- **Pricing (firm channel; "Accounting & CFO Advisory Wholesale Pricing"; verified 2026-10-20):**
  - **Controller Essentials:** from **$50/mo**; 1-year forecast.
  - **CFO Enterprise:** from **$150/mo**; 7-year forecasts, 5 active scenarios, drivers, staffing, bottom-up models.
  - Unlimited read-only users; up to 15 client admin/editor users.
  - **White-labeling** with firm logo.
  - Direct-business pricing exists on a separate page (not retrieved).
- **Features [V]:** pro-forma and historical **3-way financials**, budget vs. actual, KPI library, dashboards, commentary, scenario comparison, workforce analytics.
- **AI:** "Intelligent Auto-Forecast" and auto-generated budget [V]. No public MCP [S].
- **Integrations:** accounting (QBO, Xero, etc.), workforce/payroll, Excel and Sheets [V].
- **Lesson:** the **cheapest credible 3-statement plus driver tool, sold through accountants.** This is a good model for Bangladesh's CA firms.

### 3.9 Vena

- **Positioning:** Excel-native complete planning / CPM [M]
- **Target:** Mid-market.
- **Pricing:** quote-only (pricing URL 404). Vendr median **$34,286/yr** [S]. CostBench range $5K-$100K/yr [S].
- **AI/MCP:**
  - **MCP GA** for Claude, ChatGPT and Copilot, with admin onboarding and 2FA support (verified 2026-10-20: https://developers.venasolutions.com/changelog/mcp-general-availability-release). **The changelog entry carries no date.** "May 2026" comes from Aleph [S] only (**date UNVERIFIED**). Read/write: **UNVERIFIED**, since no changelog entry mentions write tools.
  - Vena Copilot for Teams (GA May 2025) with Reporting and Analytics agents; Planning Agent beta (Sept 2025) [S].
  - **Vena Omega** "cumulative context engine" built on the **Morpheo AI** acquisition (announced 2026-07-28) [S].
- **M&A:** **Acterys** (Power BI, Azure and Fabric write-back). **Corrected 2026-10-20:** the cited Pulse 2.0 article is dated **2026-04-22** and says the CIBC credit facility is "enabling the company's acquisition of Acterys". It gives no close date, so "closed Mar 2026" is **UNVERIFIED** [S] https://pulse2.com/vena-solutions-expanded-credit-facility-led-by-cibc-innovation-banking-supports-acterys-acquisition-and-growth/amp/. Morpheo AI: **UNVERIFIED** (BusinessWire 403).
- **Healthcare (verified 2026-10-20: https://www.venasolutions.com/industries/healthcare):**
  - Covers labor expense planning (wage rates for skilled and unskilled staff), occupancy, location, staff and **grant** planning, and regulatory reporting. **Corrected:** capital expenditure appears only as a market factor, not as a dedicated planning area.
  - Customers: American Health Partners, Providence, BCBS, CareRX, Bayshore.
  - **No patient-volume or payer-mix templates mentioned.**
  - Prime Healthcare (44 hospitals) built its own templates [S] https://venasolutions.com/customer-stories/prime-healthcare-formalized-budget-process
- **Strengths:** Excel familiarity; workflow.
- **Weaknesses:** Excel dependence; implementation effort [M].

### 3.10 Planful

- **Positioning:** structured planning, consolidation and close for the "office of finance" [M]
- **Pricing:** quote-only. Vendr median **$40,352/yr** [S]. The **Predict** add-on is reportedly about $35K-$90K/yr [S] (**UNVERIFIED**).
- **AI:**
  - Predict: Signals (anomaly detection, 2021) and Projections (ML forecasting) [S]
  - Analyst Assistant (2025)
  - **Planner Assistant GA 2026-04-29**: natural-language forecasts, built on the Predict engine (verified 2026-10-20: https://planful.com/pressrelease/planful-launches-planner-assistant/)
- **MCP (verified 2026-10-20: https://planful.com/platform/mcp/):**
  - **"Read-only by design."** OAuth; dimension, scenario and role security enforced.
  - **"Today: Claude"**; ChatGPT, Copilot and Gemini "upcoming" (no date).
  - Launch date not stated; Aleph says Jul 2026 [S].
- **Healthcare:** about 5% of G2 reviewers are from hospitals and healthcare [S]. No templates found.

### 3.11 Anaplan

- **Positioning:** "connected planning" for large enterprises (finance, supply chain, sales, workforce) [M]
- **Status:** Thoma Bravo (2022, about $10.4-10.7B) [S]. Acquired Fluence (consolidation; agreement announced **2024-04-26**, verified 2026-10-20 on thomabravo.com) and Syrup Tech (AI retail forecasting; syrup.tech now 301-redirects to anaplan.com, verified 2026-10-20; the "2025" deal date is **UNVERIFIED**).
- **Pricing:** quote-only. Vendr median **$114,609/yr** (range $30.6K-$301.9K, n=51). **Implementation runs 50-150% of first-year subscription** [S Aleph citing Vendr].
- **Modeling approach:** proprietary in-memory engine (Hyperblock; Polaris for sparse data), modules × lists × line items, own formula language [M].
- **AI:**
  - CoModeler, Custom Analyst, Agent Studio and 12 apps (press release 2026-03-27) [S]
  - Role-based Finance, Sales, Supply Chain and Workforce Analyst agents [V]
  - PlanIQ ML forecasting [M]
  - CoPlanner reportedly "free until 2026-10-15" [S] (**UNVERIFIED**)
- **MCP (verified 2026-10-20: https://www.anaplan.com/platform/anaplan-ai-gateway/):**
  - **AI Gateway; read-only at launch.** "*Initial* access is read-only, which means external AI cannot edit, overwrite, or delete models, formulas, or planning data." The word "initial" signals that write access may follow, so watch this.
  - Permission enforcement, timestamped audit logs, throttling and rate limiting.
  - Clients: Claude, Gemini, Copilot.
- **Healthcare:** **UNVERIFIED** (not found this session).
- **Weaknesses:** cost; scarce, expensive model-builders; long implementations [M/S].

### 3.12 Board

- **Positioning:** unified BI plus planning plus predictive ("Board Foresight") for enterprises; strong in retail and EU [M/S]
- **Status:** Nordic Capital majority [S]. BARC Market Leader DACH 2026 [S].
- **Pricing:** quote-only. Free trial reported; no self-serve tier [S].
- **AI:** **Board Agents** built on **Microsoft Foundry**, starting with FP&A and Controller agents, with Merchandiser and Supply Chain to follow (2026-01-21). Global availability from 2026-03-31, also via Microsoft Marketplace (verified 2026-10-20 on Board's own release). MCP: **UNVERIFIED** (the release does not mention MCP).
- **Localization:** [M] multi-language UI (EU heritage). **UNVERIFIED.**

### 3.13 Prophix (Prophix One)

- **Positioning:** "autonomous finance platform" for mid-market CPM: budgeting, consolidation, reporting [S]
- **Status:** Hg-backed. Acquired Sigma Conso, plus 2025 tuck-ins [S].
- **AI:**
  - Prophix One Intelligence (Apr 2025)
  - Agents wave 2 on **2026-04-22**: Copilot for Teams, Architect Agent (model set-up), Consolidation Agent [S]
  - **Fall 2026 release (2026-09-15):** **Prophix One MCP Server**, Autonomous Planning Agent with human oversight, Prophix One for Microsoft Office (verified 2026-10-20 on the wire copy of the vendor release: https://finanzwire.com/press-release/prophix-etr-prophix-unlocks-value-for-customers-with-new-agent-and-secure-ai-ecosystem-access-TNScB95At2c). MCP read/write: **UNVERIFIED**, since the release does not say. The 2026-04-22 agents wave-2 details are **UNVERIFIED** (prophix.com returned 403).
  - Virtual Financial Analyst [S]
- **Pricing:** quote-only [M].

### 3.14 Workday Adaptive Planning

- **Positioning:** mid-market/enterprise planning inside the Workday HCM and Financials suite [M]
- **Pricing:** quote-only. Third-party estimates vary about 10x:
  - About $25K/yr entry and $80K-$300K mid-market [S] https://www.cfoshortlist.com/reports/workday-adaptive-pricing
  - Modeler seats $3K-$6K/yr [S] https://redresscompliance.com/workday-adaptive-planning-licensing-white-paper
- **MCP (verified 2026-10-20, Workday doc, 2026R2):**
  - Preview **2026-08-15**; production **2026-10-23**. So on 2026-10-20 it is **still preview**. Aleph's "Oct 16" date is superseded by the primary doc.
  - Tools: `data-dimensional-query`, `metadata-search-by-term`, `metadata-search-by-ids`, `data-modeled-query`, `sheet-get`, `sheet-get-definition`, `model-account-get-formula`. All **read**.
  - OAuth; permissions enforced on every call; **every MCP call audit-logged**; regional endpoints.
  - Preview requires a UMSA opt-in.
- **AI:** Adaptive Decision Intelligence (announced 2026-05-27, early adopters) [S]; Workday **Sana**, "the new front door to Workday," also works inside Claude, Microsoft 365 Copilot, Teams, Slack and Google Gemini Enterprise; Decision Intelligence "now spans the full Workday portfolio" (verified 2026-10-20: https://blog.workday.com/en-us/rising-product-announcements.html; vendor blog, so [V])
- **Notable:** OfficeConnect (Excel/PPT reporting), workforce planning, "modeled sheets" [M].

### 3.15 Oracle Fusion Cloud EPM

- **Positioning:** a full EPM suite: Planning, Financial Consolidation and Close, Narrative Reporting, Account Reconciliation, EDM [M]
- **Pricing [S]:** **EPM Standard about $250/user/mo (10-user minimum)** and **EPM Enterprise about $500/user/mo (25-user minimum)** per licensing consultancies. A conflicting module-level source exists, so treat as **UNVERIFIED** list prices. https://www.version1.com/blog/oracle-epm-cloud-options-pricing-what-you-need-to-know/
- **AI [S] https://www.oracle.com/epm/:** embedded agents (Planning Agent with variance analysis, what-ifs and driver explainability); anomaly detection; narrative generation; extensible through **Fusion AI Agent Studio**. MCP: **UNVERIFIED**.
- **Lesson:** this is the "everything" benchmark. Do **not** chase it.

### 3.16 Aleph

- **Positioning:** AI-native FP&A **data layer** that keeps models in Excel and Sheets through two-way add-ins [V] https://www.getaleph.com/
- **Customers:** Zapier, YC, Harvey, Chess.com, Turo [V].
- **Pricing:** quote-only; free trial [V/S].
- **Integrations:** 150+ no-code connectors: NetSuite, Intacct, QBO, Xero, Stripe, Salesforce, HubSpot, Rippling, Snowflake, BigQuery [V].
- **AI:** Aleph Agent, AI Scan (variance detection and explanation), AI SQL editor, AI data cleaning [V].
- **MCP:** "Aleph MCP" exists (homepage, verified 2026-10-20). Aleph's own landscape page lists Claude and ChatGPT for "live, permissioned Q&A" [S]. **Cursor** support and the "May 2026" date are **UNVERIFIED** this pass. Aleph also argues "the AI should never write to the system of record" [S]. 150+ connectors and named customers re-verified 2026-10-20.
- **Note:** Aleph publishes a large SEO library comparing competitors. Its content is useful but biased.

### 3.17 Limelight

- **Positioning:** cloud FP&A with an Excel-like UI and deep ERP connectors (Sage Intacct, NetSuite, Dynamics) plus a Power BI integration (Apr 2025) [S]
- **Status:** bootstrapped and independent; no acquisition found [S].
- **Pricing:** quote-only. Two tiers: **Starter (up to 5 users)** and **Unlimited** [S Aleph pricing guide]. The pricing page returned no content.
- **AI/MCP:** — not found (**UNVERIFIED**).

### 3.18 Maxio (and the subscription-analytics adjacency)

- **Positioning:** B2B SaaS billing plus revenue recognition plus SaaS metrics [V] https://www.maxio.com/pricing
- **Pricing (verified 2026-10-20: https://www.maxio.com/pricing):** **Grow $599/mo** (up to $100K monthly billings); **Scale** is custom (over $100K). Unlimited users at no extra charge. Default terms are annual; monthly or quarterly payment is a premium option.
- **Metrics [V]:** MRR/ARR "snowball" (subscription momentum), churn, retention, CLV, CAC, cohorts, renewal rate, deferred revenue, DSO, A/R aging.
- **AI [V]:** **Maxio MCP**; agents (Close, Collections, Pricing, Utilization, Financial Analyst, Order Processing, Sync); audits and approvals.
- **Lesson:** Finio's existing PoC already has an MRR waterfall and cohorts. **SaaS metrics are table stakes for the startup persona but irrelevant for the hospital persona.** Template-driven packaging is required.

---

## 4. Feature parity matrix

**Columns (abbreviations):**

| Code | Product |
|---|---|
| **CFO** | cfo.ai/Runway |
| **PIG** | Pigment |
| **ABA** | Abacum |
| **DRV** | Drivetrain |
| **BOB** | Bob Finance/Mosaic |
| **CUB** | Cube |
| **DTR** | Datarails |
| **JIR** | Jirav |
| **VEN** | Vena |
| **PLF** | Planful |
| **ANA** | Anaplan |
| **BRD** | Board |
| **PRX** | Prophix |
| **ADP** | Workday Adaptive |
| **ORA** | Oracle EPM |
| **ALE** | Aleph |
| **LIM** | Limelight |
| **MAX** | Maxio |

**Cell legend:**

| Code | Meaning |
|---|---|
| **Y** | Confirmed on a primary source this session |
| **y** | Known from background knowledge, not re-verified (UNVERIFIED for 2026) |
| **P** | Partial, preview or limited |
| **E** | Enterprise tier or paid add-on only |
| **N** | Not offered or not found on reviewed pages |
| **?** | Unknown |
| **—** | Not applicable to that product's category |

**Class column (section 5):** **TS** = table-stakes, **C** = common, **D** = differentiator, **EO** = enterprise-only.

**Finio V1 column:** **MUST** / **SHOULD** / **LATER** / **NO** (recommendation; see section 6).

### 4.1 Modeling core

| # | Feature | CFO | PIG | ABA | DRV | BOB | CUB | DTR | JIR | VEN | PLF | ANA | BRD | PRX | ADP | ORA | ALE | LIM | MAX | Class | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Driver-based modeling (named drivers/variables feeding formulas) | Y | Y | Y | y | y | y | y | Y | y | y | y | y | y | y | y | P | y | — | TS | MUST |
| 2 | Spreadsheet-grid editing (cells, rows, time columns) | Y | y | y | y | y | Y | Y | y | Y | y | y | y | y | y | y | Y | y | — | TS | MUST |
| 3 | Multidimensional model (dimensions: dept, product, entity, region) | Y | Y | y | y | y | Y | y | P | y | y | Y | y | y | y | y | P | y | — | C | MUST (light: 2-3 dims) |
| 4 | Human-readable formula language plus function library | Y | Y | Y | y | y | y | Y | y | Y | y | y | y | y | y | y | Y | y | — | TS | MUST |
| 5 | Monthly time series with Q/Y roll-ups, multi-year horizon | Y | y | y | y | y | y | y | Y (1-7 yrs) | y | y | y | y | y | y | y | y | y | y | TS | MUST |
| 6 | Dependency trace / "where does this number come from" | Y | Y | Y | y | ? | Y | Y | ? | y | ? | y | ? | ? | Y (formula tool) | y | Y | ? | — | C | MUST |
| 7 | Goal seek / back-solve | ? | ? | Y | ? | ? | ? | ? | ? | ? | ? | y | ? | ? | ? | y | ? | ? | — | D | SHOULD |
| 8 | Prebuilt model templates | ? | Y (Frames examples) | Y (finance templates) | y | y | y | y | Y | y | y | y (apps) | y | y | y | y | ? | y | — | TS | MUST |
| 9 | Import an existing Excel model (structure, not just data) | Y | ? | Y (AI Modeler from Excel) | ? | ? | Y (native) | Y (native) | P | Y (native) | P | P | ? | P | P | P | Y (native) | P | — | D | MUST |
| 10 | Industry templates for healthcare/hospital | N | N | N | N | N | N | N | N | P (labor, occupancy, grants) | N | ? | ? | ? | ? | ? | N | N | — | D (rare) | MUST (Finio wedge) |

### 4.2 Inputs and drivers

| # | Feature | CFO | PIG | ABA | DRV | BOB | CUB | DTR | JIR | VEN | PLF | ANA | BRD | PRX | ADP | ORA | ALE | LIM | MAX | Class | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 11 | Headcount/workforce planning (roles, salaries, start dates, burden) | Y (hiring scenarios) | Y | y | y | Y | y | y | Y | Y (labor) | y | y | y | y | y | y | P | y | — | TS | MUST |
| 12 | Revenue builder (price × volume, segments, ramp) | y | y | y | y | y | y | y | Y | y | y | y | y | y | y | y | P | y | P | TS | MUST |
| 13 | Opex by department/cost center | y | y | y | y | y | y | y | Y | y | y | y | y | y | y | y | y | y | — | TS | MUST |
| 14 | Capex, fixed-asset and depreciation schedules | ? | y | y | ? | ? | y | y | y | y | y | y | y | y | y | Y | ? | y | — | C | MUST (hospitals are capex-heavy) |
| 15 | Debt/loan schedules (interest, amortization) | ? | y | y | ? | ? | y | y | y | y | y | y | y | y | y | y | ? | y | — | C | MUST |
| 16 | Working capital drivers (AR/AP days, inventory) | ? | y | y | y | ? | y | y | Y | y | y | y | y | y | y | y | ? | y | P | C | MUST |
| 17 | Tax/VAT logic (localized rules) | ? | P | P | ? | ? | P | P | P | P | P | P | P | P | P | P | ? | P | P | D (local) | MUST (BD VAT/AIT/CIT) |
| 18 | Allocations (shared-cost allocation rules) | ? | y | y | ? | ? | y | Y | y | y | y | y | y | y | y | Y | ? | y | — | C | SHOULD |

### 4.3 Financial statements and accounting integrity

| # | Feature | CFO | PIG | ABA | DRV | BOB | CUB | DTR | JIR | VEN | PLF | ANA | BRD | PRX | ADP | ORA | ALE | LIM | MAX | Class | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 19 | Integrated 3-statement model (P&L, BS, CF that balance) | y | y | y | y | y | y | y | Y | y | y | y | y | y | y | y | P | y | P | TS | MUST |
| 20 | Budget vs. actual / variance reporting | Y | Y | y | y | y | Y | Y | Y | Y | Y | y | y | y | y | y | Y | y | P | TS | MUST |
| 21 | Multi-entity consolidation | E | Y | Y | y | y | Y (by tier) | Y | P | Y | Y | Y | Y | Y | Y | Y | y | y | E | C | LATER |
| 22 | Intercompany eliminations | ? | y | y | ? | ? | y | Y | ? | Y (standalone consolidation) | Y | Y | y | Y | y | Y | ? | ? | — | EO | NO (V1) |
| 23 | Multi-currency translation | ? | y | y | y | y | E (Gold / add-on) | Y | ? | y | y | y | y | y | y | Y | ? | ? | y | C | SHOULD (BDT+USD) |
| 24 | Chart-of-accounts mapping from ledger | Y | y | Y (AI classification) | y | y | Y (Data Manager agent) | Y (Data Mapper) | y | y | y | y | y | y | y | y | Y (AI mappings) | y | — | TS (when actuals connected) | SHOULD |
| 25 | Accounting-standard awareness (GAAP/IFRS hierarchies) | ? | ? | Y | ? | ? | ? | ? | ? | y | y | y | y | y | y | y | ? | ? | Y (ASC 606) | C | SHOULD (IFRS/BFRS) |

### 4.4 SaaS and KPI metrics

| # | Feature | CFO | PIG | ABA | DRV | BOB | CUB | DTR | JIR | VEN | PLF | ANA | BRD | PRX | ADP | ORA | ALE | LIM | MAX | Class | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 26 | MRR/ARR waterfall (new, expansion, churn) | Y | y | y | y | Y | P | P | P | P | P | P | P | P | P | P | P | ? | Y | C (SaaS-focused tools) | MUST (SaaS template) |
| 27 | Churn, NRR, GRR | Y | y | y | y | Y | P | P | P | P | P | P | P | P | P | P | P | ? | Y | C | MUST (SaaS template) |
| 28 | CAC, LTV, payback | y | y | y | y | Y | P | P | P | P | P | P | P | P | P | P | P | ? | Y | C | MUST |
| 29 | Cohort analysis | ? | y | y | y | y | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | Y | D | SHOULD |
| 30 | Burn, runway, cash-zero date | Y | y | y | y | y | y | y | Y | y | y | y | y | y | y | y | y | y | P | TS (startup segment) | MUST |
| 31 | Custom KPI library / user-defined metrics | y | Y | y | y | y | y | y | Y | y | y | y | y | y | y | y | y | y | y | TS | MUST |
| 32 | Benchmarks / peer comparison | ? | N | ? | ? | y | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | D | LATER (BD benchmarks would be unique) |

### 4.5 Scenarios and forecasting

| # | Feature | CFO | PIG | ABA | DRV | BOB | CUB | DTR | JIR | VEN | PLF | ANA | BRD | PRX | ADP | ORA | ALE | LIM | MAX | Class | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 33 | Multiple scenarios (base/best/worst plus custom) | Y (unlimited) | Y | Y | y | y | y | y | Y (5 active in CFO Ent) | y | y | y | y | y | y | y | Y | y | P | TS | MUST |
| 34 | Side-by-side scenario comparison and diff | y | y | Y | y | y | y | y | Y | y | y | y | y | y | y | y | y | y | — | TS | MUST |
| 35 | Branch a scenario from Main without touching Main | Y | y | y | y | y | ? | ? | ? | ? | y | y | y | ? | y | y | ? | ? | — | C | MUST (AI writes go here) |
| 36 | Sensitivity / tornado analysis | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | y | ? | ? | ? | y | ? | ? | — | D | MUST (PoC has it) |
| 37 | Monte Carlo / probabilistic forecasting | N | ? | ? | ? | ? | ? | ? | ? | ? | ? | P | P | ? | ? | P | ? | ? | — | D | LATER |
| 38 | Snapshots, version history, locked budget versions | Y | y | Y | y | y | y | Y | y | y | y | y | y | y | y | y | Y | y | — | TS | MUST |
| 39 | Rolling forecasts (auto-roll with actuals) | Y (nightly rebuild) | y | y | y | y | y | y | y | y | y | y | y | y | y | y | y | y | — | C | SHOULD |
| 40 | ML/statistical baseline forecast | ? | P (Planner coming) | Y | y | ? | Y (Smart Forecaster) | y | Y (Auto-Forecast) | y | Y (Projections) | y (PlanIQ) | y (Foresight) | y | Y (Decision Intelligence) | Y | ? | ? | — | C | SHOULD |

### 4.6 Actuals and integrations

| # | Feature | CFO | PIG | ABA | DRV | BOB | CUB | DTR | JIR | VEN | PLF | ANA | BRD | PRX | ADP | ORA | ALE | LIM | MAX | Class | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 41 | SMB accounting (QBO, Xero) | Y | P | y | y | y | Y | Y | Y | y | y | P | P | y | y | P | Y | y | y | TS | SHOULD (Xero/QBO); MUST: CSV/Excel actuals |
| 42 | Mid-market ERP (NetSuite, Intacct, Dynamics) | Y | Y | y | y | y | y | Y | y | y | y | y | y | y | y | y | Y | Y | y | TS | LATER |
| 43 | Enterprise ERP (SAP, Oracle) | E | Y | ? | y | ? | ? | y | N | y | y | Y | Y | y | Y | Y | ? | ? | N | EO | NO |
| 44 | Bank feeds | Y (Mercury, Brex) | ? | ? | y | ? | ? | Y (Cash module) | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | — | C | LATER (BD banks lack open APIs) |
| 45 | CRM (Salesforce, HubSpot) | Y | Y | y | y | y | Y | y | ? | y | y | y | y | y | y | y | Y | ? | y | C | LATER |
| 46 | HRIS/payroll | Y (~50) | Y | y | y | Y (HiBob native) | Y | y | Y | y | y | y | y | y | Y (Workday HCM) | y | Y | ? | — | C | LATER |
| 47 | Billing/payments (Stripe, Paddle) | Y | ? | y | y | y | Y | y | ? | ? | ? | ? | ? | ? | ? | ? | Y | ? | Y (self) | C | LATER (bKash/Nagad/SSLCommerz exports) |
| 48 | Data warehouse (Snowflake, BigQuery, Databricks) | Y | Y | y | y | y | Y | y | ? | y | y | y | y | y | y | y | Y | ? | ? | C | NO (V1) |
| 49 | Excel/Google Sheets two-way add-in | P (Sheets source) | Y | Y | ? | y | Y | Y | Y | Y | y | y | y | Y (Office) | y (OfficeConnect) | y (Smart View) | Y | y | — | C | LATER (export now) |
| 50 | CSV/file upload of actuals | Y | Y | y | y | y | y | y | Y | y | y | y | y | y | y | y | y | y | y | TS | MUST |
| 51 | Integration count claimed | 600+ (Ent) | ~20 named | ? | 800+ | ? | n/a | 600+ | ? | ? | ? | ? | ? | ? | ? | ? | 150+ | ? | 20+ gateways | — | Excel + CSV + 2-3 local |

### 4.7 Collaboration, workflow and governance

| # | Feature | CFO | PIG | ABA | DRV | BOB | CUB | DTR | JIR | VEN | PLF | ANA | BRD | PRX | ADP | ORA | ALE | LIM | MAX | Class | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 52 | Multi-user workspace / organizations | Y | Y | Y | y | y | Y (unlimited users) | Y | Y | y | y | y | y | y | y | y | y | Y | Y | TS | MUST |
| 53 | Comments, @mentions, commentary on cells | ? | y | y | y | y | y | y | Y | y | y | y | y | y | y | y | y | y | — | TS | MUST |
| 54 | Role-based access (viewer/editor/admin) | P | Y | Y | Y | y | Y | Y | Y | y | Y | Y | y | y | Y | y | y | Y | y | TS | MUST |
| 55 | Fine-grained permissions (dimension/cell-level) | ? | Y | ? | y | ? | Y (cell-level) | Y | ? | y | Y (dimension security) | Y | y | y | Y | Y | ? | ? | — | EO/C | LATER |
| 56 | Budget submission/approval workflows and tasks | ? | y | Y | y | y | Y (Silver+) | Y | ? | Y | Y | Y | y | y | Y | Y | y | y | Y | C | SHOULD (simple approvals) |
| 57 | Full audit trail / change log (who, what, when) | Y | Y | Y | Y | y | Y | Y | ? | y | y | Y | y | Y (audit NLQ) | Y | Y | ? | ? | Y | TS | MUST |
| 58 | Undo/rollback of any change, incl. AI changes | Y | Y | Y | ? | ? | ? | Y (version control) | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | D | MUST |
| 59 | Real-time multiplayer co-editing | ? | y | y | ? | ? | P (Excel) | P (Excel) | ? | P (Excel) | ? | y | ? | ? | ? | ? | P | ? | — | D | LATER |

### 4.8 Reporting and sharing

| # | Feature | CFO | PIG | ABA | DRV | BOB | CUB | DTR | JIR | VEN | PLF | ANA | BRD | PRX | ADP | ORA | ALE | LIM | MAX | Class | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 60 | Dashboards and charts | Y (Pages) | Y | Y (AI Spaces) | y | y | y | Y | Y | y | y | y | Y (BI heritage) | y | y | y | y | y | Y | TS | MUST |
| 61 | Board pack / investor deck generation | Y (drafts deck) | Y (Analyst reports) | P | y | y | Y (Deck Builder) | Y (Storyboards) | Y (exec summary) | Y (Reporting Agent) | y | ? | ? | ? | y (OfficeConnect) | Y (Narrative Reporting) | ? | ? | — | C | MUST (PoC has pitch deck) |
| 62 | Export to PDF / PowerPoint | y | y | y | y | y | Y | y | y | y | y | y | y | y | y | y | y | y | y | TS | MUST |
| 63 | Export to Excel with live formulas | Y | ? | ? | ? | ? | n/a (native) | n/a (native) | ? | n/a (native) | ? | ? | ? | ? | ? | ? | n/a (native) | ? | — | D | MUST (trust/accountant sign-off) |
| 64 | Read-only share link (investors, board, lenders) | Y | y | Y | y | y | ? | ? | Y (unlimited RO users) | ? | ? | ? | ? | ? | ? | ? | ? | ? | — | C | MUST |
| 65 | Scheduled/auto-refreshed reports and alerts | Y | Y | y | Y | y | y | y | ? | y | y | y | y | y | y | y | y | y | y | C | SHOULD |
| 66 | Slack/Teams bot | Y (Slack) | P (agent connectors) | P | Y (Slack via MCP) | ? | Y (Silver+) | ? | N | Y (Teams) | ? | P | ? | Y (Teams) | P (Sana) | ? | ? | ? | ? | C | LATER (WhatsApp first for BD) |
| 67 | White-label / advisor multi-client portfolio | P (fractional CFO target) | N | N | N | N | N | N | Y | N | N | N | N | N | N | N | N | N | N | D | SHOULD (CA-firm channel) |

### 4.9 AI capabilities

| # | Feature | CFO | PIG | ABA | DRV | BOB | CUB | DTR | JIR | VEN | PLF | ANA | BRD | PRX | ADP | ORA | ALE | LIM | MAX | Class | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 68 | In-app NL chat Q&A over the model | Y | Y | Y | y | ? | Y | Y | N | Y | Y | Y | Y | Y | Y | Y | Y | ? | ? | TS (2026) | MUST |
| 69 | AI builds/edits model structure from NL ("modeler agent") | Y | Y (GA Sep 2026) | Y | ? (write via MCP UNVERIFIED) | ? | Y | Y (via FinanceOS) | N | ? | P (Planner Asst) | Y (CoModeler) | ? | Y (Architect Agent) | ? | ? | ? | N | N | C → TS | MUST (core vision) |
| 70 | AI plan → human approve → execute, with diff preview | Y (allow/ask/deny) | Y | Y | ? | ? | Y | Y | N | ? | ? | ? | ? | Y (human oversight) | ? | ? | ? | N | Y (approvals) | D | MUST |
| 71 | AI explains a number / model logic ("why") | Y | Y | Y | y | ? | Y | Y | N | Y | Y | Y | ? | Y | Y (Decision Intelligence) | Y | Y | ? | ? | TS (2026) | MUST |
| 72 | AI variance commentary / narrative generation | Y | Y | Y | y | ? | Y | Y | N | Y | Y | Y | Y | Y | Y | Y | Y | ? | ? | TS (2026) | MUST |
| 73 | Anomaly detection / proactive alerts | Y | Y | Y | ? | ? | Y | ? | N | ? | Y (Signals) | Y (Detector) | ? | Y | ? | Y | Y (AI Scan) | ? | ? | C | SHOULD |
| 74 | Autonomous/scheduled agents | Y | Y | P | Y | ? | Y | Y | N | P | P | Y | Y | Y | P | Y | Y | N | Y | C | SHOULD |
| 75 | AI builds model from uploaded Excel/PDF | Y (import) | ? | Y | ? | ? | ? | ? | N | ? | ? | ? | ? | ? | ? | ? | ? | N | N | D | MUST (huge for BD users with Excel) |
| 76 | AI-generated custom UI/views (Frames, Spaces) | ? | Y (Frames) | Y (Spaces) | ? | ? | ? | Y (Storyboards) | N | ? | ? | ? | ? | ? | ? | ? | ? | N | N | D | LATER |
| 77 | Voice input / push-to-talk | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | D (nobody found) | MUST (Finio unique, Bangla + English) |
| 78 | Multilingual AI (non-English prompts) | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | D | MUST (Bangla) |
| 79 | Deterministic engine; LLM never computes figures (stated) | Y | P (governed logic) | Y (traceable) | ? | ? | Y (trace to GL) | Y (governed layer) | — | ? | ? | ? | ? | ? | ? | ? | ? | — | — | D | MUST (accuracy promise) |

### 4.10 API and MCP

| # | Feature | CFO | PIG | ABA | DRV | BOB | CUB | DTR | JIR | VEN | PLF | ANA | BRD | PRX | ADP | ORA | ALE | LIM | MAX | Class | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 80 | Vendor-hosted MCP server | Y | Y | Y | Y | ? | Y (Silver+) | Y | N | Y (GA; date UNVERIFIED) | Y | Y (AI Gateway) | ? | Y (Fall 2026) | P (preview; prod 2026-10-23) | ? | Y | N | Y | TS (2026) | MUST |
| 81 | MCP **write** (AI edits model through MCP) | Y | Y | ? | ? (UNVERIFIED) | ? | Y | ? | — | ? | N (read-only) | N (read-only) | ? | ? | N (read tools only) | ? | N? (argues against) | — | ? | D | MUST (guarded) |
| 82 | MCP OAuth with per-user permissions enforced | Y | Y | Y | y | ? | Y | Y | — | Y (2FA) | Y | Y | ? | ? | Y | ? | ? | — | ? | TS (for MCP) | MUST |
| 83 | MCP audit log of every agent call | Y (changelog) | Y | Y | ? | ? | Y | Y | — | ? | ? | Y | ? | ? | Y | ? | ? | — | Y | TS (for MCP) | MUST |
| 84 | Agent onboarding docs (skill.md, llms.txt) | Y | ? | ? | ? | ? | ? | ? | — | Y (dev portal) | ? | ? | ? | ? | Y (docs) | ? | ? | — | ? | D | MUST (cheap, high leverage) |
| 85 | Public REST API | N? (MCP is entry point) | Y | ? | ? | ? | E (add-on) | ? | ? | Y | y | Y | y | y | Y | Y | ? | ? | y | C | MUST (same core as MCP) |
| 86 | Webhooks / event triggers | Y (triggers) | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | y | D | LATER |

### 4.11 Admin and security

| # | Feature | CFO | PIG | ABA | DRV | BOB | CUB | DTR | JIR | VEN | PLF | ANA | BRD | PRX | ADP | ORA | ALE | LIM | MAX | Class | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 87 | SSO/SAML | E | Y | y | y | y | E (Silver+) | y | ? | y | y | Y | y | y | Y | Y | ? | ? | ? | C (EO at SMB vendors) | LATER (Google/Microsoft login now) |
| 88 | SCIM provisioning | ? | ? | ? | ? | ? | E (Silver+) | ? | ? | ? | ? | y | ? | ? | y | y | ? | ? | ? | EO | NO |
| 89 | SOC 2 Type II | ? | y | Y | y | y | Y | y | y | y | y | y | y | y | Y | Y | ? | ? | ? | TS (for US buyers) | LATER (ISO 27001 path) |
| 90 | ISO 27001 | ? | Y (S) | Y | ? | ? | ? | ? | ? | ? | ? | y | y | ? | Y | Y | ? | ? | ? | C | LATER |
| 91 | HIPAA attestation | ? | ? | ? | ? | ? | Y | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | D | N/A (no PHI in business models; keep it that way) |
| 92 | Multiple workspaces / orgs per account | E | y | y | ? | ? | ? | ? | Y (firm → clients) | ? | ? | y | ? | ? | ? | y | ? | ? | ? | C | MUST |
| 93 | Data residency options | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | y | y | ? | y | Y | ? | ? | E (EU hosting) | EO | LATER (BD data-localization watch) |

### 4.12 Pricing, packaging and go-to-market

| # | Feature | CFO | PIG | ABA | DRV | BOB | CUB | DTR | JIR | VEN | PLF | ANA | BRD | PRX | ADP | ORA | ALE | LIM | MAX | Class | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 94 | Published prices | Y | N | N | N | N | N | N | Y | N | N | N | N | N | N | P (list via 3rd party) | N | N | Y | D (rare above SMB) | MUST |
| 95 | Free trial | Y (14-day) | Y (14-day) | ? | N (S) | ? | Y | ? | ? | ? | ? | ? | Y (S) | ? | ? | ? | Y | ? | ? | C | MUST |
| 96 | Free tier / freemium | P (first model free promo) | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | D | MUST (BD market) |
| 97 | Self-serve sign-up, no sales call | Y | P | N | N | N | P | P | P | N | N | N | N | N | N | N | P | N | N | D | MUST |
| 98 | Pricing unit | flat/workspace + AI usage + integrations | platform + seats + modules | quote | quote | bundle | entities + AI level; unlimited users | users + integrations; FinanceOS usage | per client company | quote | quote | quote | quote | quote | quote | per user/mo | quote | users | billing volume | — | Flat per workspace + AI credits (copy cfo.ai) |
| 99 | Usage-based AI pricing/credits | Y | ? | ? | N (AI included, S) | ? | Y (AI level) | Y (FinanceOS) | — | ? | E (Predict add-on) | ? | ? | ? | ? | ? | ? | — | ? | C (emerging) | MUST |
| 100 | Implementation/onboarding services | E (forward-deployed finance partner) | y | y | Y (included) | y | Y (4-12 h training) | Y (pro services) | y | y | y | Y (50-150% of ACV) | y | y | y | y | y | y | y | TS (mid-market+) | SHOULD (BDT-priced setup) |

### 4.13 Localization (critical for Bangladesh)

| # | Feature | CFO | PIG | ABA | DRV | BOB | CUB | DTR | JIR | VEN | PLF | ANA | BRD | PRX | ADP | ORA | ALE | LIM | MAX | Class | Finio V1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 101 | Non-English UI | ? | y (FR) | y (ES) | ? | ? | ? | ? | ? | ? | ? | y | y | y | y | Y | ? | ? | ? | C (enterprise) | MUST (Bangla) |
| 102 | BDT as base currency + lakh/crore number formatting | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | D (none found) | MUST |
| 103 | Bangladesh tax pack (VAT 15%, AIT/TDS, CIT, BFRS) | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | D (none found) | MUST |
| 104 | Local accounting integration (Tally, local ERPs) | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | D | SHOULD (Tally export import) |
| 105 | Local payments for subscription (bKash, Nagad, cards in BDT) | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N | D | MUST |

> **Matrix caveat:** cells marked "y" or "?" reflect the limits of a single session with a capped search budget. Before any feature decision depends on a specific cell, re-verify that cell with a demo or trial.

---

## 5. Feature classification summary

### 5.1 TABLE-STAKES (nearly everyone has it; Finio V1 must ship these)

- **Modeling:** driver-based modeling, grid editing, a formula language, monthly time series with roll-ups, templates.
- **Planning content:** headcount planning, revenue builder, opex by department, integrated 3-statement model, budget vs. actual.
- **Scenarios:** multiple scenarios, side-by-side comparison, snapshots/versions, burn/runway (startup segment), custom KPIs.
- **Data and collaboration:** CSV/Excel actuals, multi-user workspace, comments, RBAC, audit trail.
- **Reporting:** dashboards, PDF/PPT export.
- **AI (new table stakes in 2026):** NL chat Q&A, AI explanations and variance narrative, **a vendor MCP server with OAuth, permissions and audit**.

### 5.2 COMMON (most mid-market vendors have it)

- Multidimensional modeling.
- Capex/depreciation, debt schedules, working capital, allocations.
- Multi-entity consolidation, multi-currency, CoA mapping, GAAP hierarchies.
- MRR/ARR/churn/CAC (SaaS-focused vendors).
- Rolling forecasts, ML baseline forecasts.
- Integrations: CRM, HRIS, billing and warehouse connectors; Excel/Sheets add-ins.
- Approval workflows, board-pack generation, read-only sharing, scheduled reports, Slack/Teams.
- AI modeler agents (fast becoming table stakes), anomaly detection, autonomous agents, usage-based AI pricing.
- Public REST API, SSO, ISO 27001.

### 5.3 DIFFERENTIATORS (few have it; where Finio can win)

- **MCP write access with plan → approve → execute and undo.** Verified only for cfo.ai, Pigment and Cube (2026-10-20); Drivetrain is UNVERIFIED. Anaplan, Planful and Workday are read-only, though Anaplan says "initial" access is read-only.
- **Agent onboarding docs (skill.md, llms.txt).** Only cfo.ai clearly does this.
- **Deterministic-engine accuracy claim plus "trace every number."**
- **AI model-building from an uploaded Excel file.** Abacum and cfo.ai.
- **Excel export with live formulas.** cfo.ai. Accountants and lenders trust what they can audit in Excel.
- **Sensitivity/tornado and Monte Carlo.** Rare in this category, and Finio's PoC already has sensitivity.
- **Goal seek / back-solve.** Abacum.
- **Published pricing, free tier, self-serve.**
- **Advisor/white-label multi-client.** Jirav, Fathom.
- **Industry templates (healthcare/hospital).** Effectively nobody in generalist FP&A.
- **Voice/push-to-talk and multilingual AI.** Nobody found.
- **Full Bangladesh localization.** Nobody.

### 5.4 ENTERPRISE-ONLY (defer; do not chase in V1)

- Intercompany eliminations; enterprise ERP connectors (SAP/Oracle); SCIM; data residency; cell-level security; complex consolidation and close; disclosure management; supply-chain/IBP; 600-800-connector catalogs; forward-deployed implementation teams.

---

## 6. Pricing benchmark

### 6.1 Published (list) prices [V unless marked]

> Fact-check 2026-10-20: the cfo.ai, Jirav, Fathom and Maxio rows were re-fetched from the vendor pricing pages and match exactly. Fathom's $450 plan is labeled "Pro (Gold)", its Enterprise tier is custom for 51+ companies, and Portfolio has no consolidations. PlanGuru, Centage and Oracle rows were **not** re-verified.

| Vendor | Plan | Price | Currency / unit | Includes (key) | Source |
|---|---|---|---|---|---|
| cfo.ai | Startup | **$375/mo** annual; $500/mo monthly | USD per workspace per month | MCP, Slack, unlimited models/scenarios, 5 integrations, 500k rows, standard AI usage | https://cfo.ai/pricing |
| cfo.ai | Growth | **$1,125/mo** annual; $1,500/mo monthly | USD per workspace per month | 4x AI, 8 integrations, 2M rows | same |
| cfo.ai | Enterprise | Custom | — | SSO, multi-workspace, 600+ integrations, finance partner | same |
| Jirav (firm channel) | Controller Essentials | **from $50/mo** | USD per month (per client, wholesale) | 1-yr forecast, BvA, KPIs, AI auto-forecast | https://www.jirav.com/pricing |
| Jirav (firm channel) | CFO Enterprise | **from $150/mo** | USD per month | 7-yr, 5 scenarios, drivers, staffing | same |
| Fathom | Pro | **$450/mo for 25 companies** (+$17 each) | USD/AUD/GBP etc. per month | 3-way cash forecast, scenarios, consolidations, AI commentary | https://www.fathomhq.com/pricing |
| Fathom | Portfolio | **$67/mo for 100 companies** | per month | portfolio dashboards | same |
| Maxio | Grow | **$599/mo** | USD per month, billed annually; ≤$100k monthly billings | billing + SaaS metrics + agents + MCP | https://www.maxio.com/pricing |
| PlanGuru | Single / Analytics / Multi-unit | $99 / $199 / $399 per mo (+$29/user) | USD per month | SMB budgeting | [S] Aleph pricing guide |
| Centage | Starting | from $699/mo | USD per month, billed annually | SMB/mid-market budgeting | [S] Aleph pricing guide |
| Oracle EPM | Standard / Enterprise | ~$250 / ~$500 per user/mo (min 10 / 25 users) | USD per named user per month | full EPM | [S] https://www.version1.com/blog/oracle-epm-cloud-options-pricing-what-you-need-to-know/ (**UNVERIFIED** list) |

### 6.2 Quote-only vendors: third-party transaction benchmarks [S]

| Vendor | Median annual contract (USD) | Range / notes | Source |
|---|---|---|---|
| Drivetrain | ~$26,390 | $18K-$36.5K; implementation included | https://resources.rework.com/de/tools/fpa-planning/centage-vs-vena-solutions-vs-drivetrain |
| Datarails | ~$33,300 | tiers by users/integrations; FinanceOS usage-based | https://www.getaleph.com/answers/fpa-software-pricing-guide-2026 |
| Vena | ~$34,286 | CostBench $5K-$100K | same; https://www.costbench.com/compare/adaptive-planning-vs-vena/ |
| Planful | ~$40,352 | Predict add-on ~$35-90K (UNVERIFIED) | same |
| Pigment | ~$74,000 | $33.6K-$168.1K (n=117); mid-market 100-200 users $200-400K | https://www.cfoshortlist.com/reports/pigment-pricing |
| Anaplan | ~$114,609 | $30.6K-$301.9K (n=51); implementation 50-150% of yr-1 | Aleph pricing guide citing Vendr |
| Workday Adaptive | ~$25K entry; $80-300K mid-market | estimates differ ~10x across sources | https://www.cfoshortlist.com/reports/workday-adaptive-pricing |
| Cube, Abacum, Aleph, Board, Prophix, Limelight | not available | quote-only | vendor pages |

**Negotiation context [S]:** average negotiated savings run 10-22% and typical renewal uplift is 3-5% (Vendr via Aleph).

### 6.3 What this means in BDT (rough; FX assumption about BDT 122/USD, **UNVERIFIED for Oct 2026**)

| Benchmark | USD | ≈ BDT |
|---|---|---|
| cfo.ai Startup (annual) | $375/mo | ≈ BDT 45,750/mo |
| Jirav entry | $50/mo | ≈ BDT 6,100/mo |
| Fathom per company (Pro) | ~$18/mo | ≈ BDT 2,200/mo |
| Drivetrain median | ~$26K/yr | ≈ BDT 32 lakh/yr |
| Pigment median | ~$74K/yr | ≈ BDT 90 lakh/yr |

**Implication (hypothesis, not a pricing recommendation):** the global "AI-native SMB" floor (about $375/mo) is far above what most Bangladeshi SMEs, clinics and early startups pay for software. Finio can (a) undercut the global floor by a wide margin for BD, (b) use the **advisor/per-client** model (Jirav/Fathom) for CA firms, and (c) charge international users nearer cfo.ai and Jirav levels. A separate pricing study should validate this.

---

## 7. Lessons for Finio: copy, avoid, reference designs

### 7.1 Which products are the closest "reference design" for Finio, and why

| Rank | Reference | Borrow this | Why it fits Finio |
|---|---|---|---|
| **1** | **cfo.ai (Ari)** | Overall product shape: one live model per company; Main + Scenarios; **AI writes via MCP into a scenario, never silently into Main**; every write logged and undoable; deterministic engine; `skill.md` + `llms.txt` agent onboarding; flat workspace pricing + AI-usage quota; Slack-style proactive alerts; Excel export with formulas; read-only share pages | Same audience (founders, fractional CFOs, SMB), same "AI companion" thesis ("your business companion" ≈ "AI CFO"), same MCP-from-day-one stance. It is the newest design in the market, launched 2026-09-10 |
| **2** | **Pigment** | Modeling semantics (metrics × dimensions); **Modeler Agent UX: propose plan → show actions → wait for approval → incremental auditable changes → document why**; Frames (AI-built input forms and views); MCP that both reads and builds | Best-in-class governance pattern for AI-driven model edits. That is exactly Finio's "every change is AI-driven" requirement made safe |
| **3** | **Abacum** | **AI Modeler from an uploaded Excel file**; "explain how this inherited model calculates"; AI back-solving/goal seek; Scenario Studio | Most Bangladeshi users (hospital promoters, SMEs) already have an Excel plan from a consultant. "Upload it and Finio rebuilds and explains it" is the fastest time-to-value |
| **4** | **Cube** | Agent taxonomy (Planner / Analyst / Business Partner / Data Manager + orchestrator "Charlie"); "surfaces" strategy; **unlimited users** (price on value, not seats); cell-level permissions as the agent's permissions | Clear mental model for structuring Finio Bot's internal sub-agents and tools |
| **5** | **Jirav + Fathom** | Per-client pricing, white-label, multi-client portfolio for accountants and advisors; 3-way forecast; AI commentary | Distribution through Bangladeshi CA firms, hospital consultants and incubators |
| (anti-reference) | Anaplan / Oracle EPM / OneStream | — | Shows what **not** to attempt: consolidation/close depth, connector catalogs, 50-150% implementation costs |

### 7.2 What to COPY (concrete, prioritized)

1. **A deterministic calculation engine as the single source of truth.** The LLM may create, rename, connect and parameterize drivers. It never produces a number that is not computed by the engine (cfo.ai [V], Cube "trace to GL" [V]). This is Finio's accuracy guarantee and the answer to "must be accountant-grade."
2. **One command layer, many front ends.** Every mutation (UI click, chat, voice, MCP, REST) goes through the same typed command API with validation, permissions and audit. MCP tools are thin wrappers over it. Competitors that bolted MCP on later ended up read-only. Building it this way from day zero is what lets Finio offer **safe write access**.
3. **Plan → preview diff → approve → apply → undo**, for every AI change (Pigment [V], Cube [V], cfo.ai allow/ask/deny [V]; Drivetrain UNVERIFIED). Default AI writes go into a **scenario/branch**, not Main (cfo.ai skill.md [V]).
4. **Agent onboarding as a product surface:** publish `/llms.txt`, `/skill.md`, an MCP endpoint with OAuth, and tool discovery. Name read tools `inspect_*` / `list_*` and write tools explicitly, as cfo.ai does [V]. The founder's own Claude becomes the first QA user.
5. **Model import from Excel plus "explain this model"** (Abacum [V]).
6. **Templates as the packaging unit:** SaaS startup, hospital/clinic, diagnostic center, pharmacy, generic SME and trading, each with sensible BD defaults. The PoC's 61 healthtech inputs become **one template among many**.
7. **Version snapshots, a scenario compare view, and read-only share links** for investors, boards, banks and lenders (cfo.ai Pages [V], Jirav unlimited read-only users [V]).
8. **Excel export with live formulas** (cfo.ai [V]). Bangladeshi bankers and auditors will ask for the Excel file.
9. **Published, simple pricing with a free entry point**, plus AI usage credits (cfo.ai [V], Fathom [V], Maxio [V]).
10. **Proactive "what changed" alerts and variance narratives** (cfo.ai, Cube Smart Variance, Aleph AI Scan). For BD, deliver via **WhatsApp/email** before Slack.

### 7.3 What to AVOID

1. **Do not try for enterprise parity.** Defer consolidation with intercompany eliminations, SAP/Oracle connectors, SCIM, cell-level security and data residency. Anaplan-style implementations cost 50-150% of first-year subscription [S]; none of that fits a 17-person team or the BD market.
2. **Do not build an Excel-native product.** Vena, Datarails and Cube are tied to Microsoft's roadmap, and Datarails itself now says "FP&A software is dead" [V]. Be web-native, with Excel as import and export.
3. **Do not let the LLM compute or "remember" numbers.** It is the fastest way to lose the accuracy promise.
4. **Do not ship read-only MCP and call it AI-driven.** That is the incumbents' defensive posture (Anaplan, Planful, Workday). Finio's vision needs write access, made safe by the approve/undo pattern.
5. **Do not hide pricing behind "Book a demo."** 13 of 18 vendors do, and it is the most common buyer complaint in this category [S]. In BD's trust-sensitive market, transparent BDT pricing is a feature.
6. **Do not chase connector counts** (600-800 claims). In Bangladesh most actuals live in Excel, Tally or local ERPs. CSV/Excel mapping plus 2-3 local integrations beats 600 US connectors.
7. **Avoid per-seat pricing that penalizes viewers.** Cube offers unlimited users [V]; Jirav offers unlimited read-only users [V]. Hospital boards and investors should view for free.
8. **Avoid a brand reset after launch.** cfo.ai's rename lost Runway's SEO and review equity. Settle "Finio" (and its domain, trademark and Bangla transliteration) before public V1.
9. **Do not store PHI.** Cube advertises HIPAA [V], but Finio's hospital models need only aggregate operating assumptions. Keep patient-level data out to avoid a compliance burden.

### 7.4 Answering the founder directly: "whatever they have, we must have"

- **Safe version of that rule:** match **table-stakes (section 5.1)** plus the **AI-native cluster** (modeler agent, write-MCP with approvals, explain/variance narrative, Excel import/export). This is roughly **60-65 of the 105 rows** marked MUST in section 4.
- **Unsafe version:** copying the enterprise suites (section 5.4) would take years and does not serve BD buyers.
- **Where following competitors is not enough:**
  - **Nobody** offers Bangla, BDT/lakh-crore formatting, Bangladesh tax logic, local payments or hospital templates.
  - **Nobody** offers voice push-to-talk.
  - These are Finio's reasons to exist, and no competitor can be copied on them.

### 7.5 Suggested V1 scope cut (from this lens only; PM and finance lenses should refine it)

| Bucket | Items |
|---|---|
| **V1 MUST** | Rows 1-6, 8-17, 19-20, 26-28, 30-31, 33-36, 38, 50, 52-54, 57-58, 60-64, 68-72, 75, 77-85, 92, 94-99, 101-103, 105 |
| **V1 SHOULD (stretch)** | 7, 18, 23-25, 29, 39-41, 56, 65, 67, 73-74, 100, 104 |
| **LATER (V1.x/V2)** | 21, 32, 37, 42, 44-49, 55, 59, 66, 76, 86-87, 89-90, 93 |
| **NO** | 22, 43, 88 |

---

## 8. Open questions and items to re-verify (UNVERIFIED list)

1. **Drivetrain:** current pricing, MCP tool list, agents, and **whether MCP can write** (downgraded to UNVERIFIED on 2026-10-20). The site returned 429 again; only secondary sources were used.
2. **Bob Finance (ex-Mosaic):** sold standalone? MCP? Acquisition price ($35M is unverified).
3. **Prophix:** MCP details (press release only, via secondary wire).
4. **Board and Oracle EPM:** MCP availability.
5. **Pigment:** ~~Modeler Agent GA date~~. **Resolved 2026-10-20:** the blog dated 2026-09-03 says "now in GA." Aleph's March 2026 date is likely an early-access date.
6. **Workday Adaptive:** ~~MCP production date~~. **Resolved 2026-10-20:** the primary doc says 2026-10-23, so it is not in production on 2026-10-20.
7. **Abacum:** ~~Series B date~~ (**resolved**: 2025-06-11). MCP read/write is still open; the page describes Q&A only.
7a. **Vena:** MCP GA date (the changelog entry is undated), Acterys close date, and the Morpheo AI acquisition. All are UNVERIFIED.
7b. **Bob Finance:** the module is being "reimagined" and will return "in a few months." Re-check before treating it as an active competitor.
8. **cfo.ai:** pricing is the most recent (launch month); expect changes. Treatment of legacy Runway customers is unknown.
9. **All vendors:** localization (languages, BDT, South Asian tax), not checked in depth. "N" in rows 103-105 means **no evidence found**.
10. **Healthcare templates:** Anaplan, Workday, Oracle, Board and Planful may have healthcare industry pages not reached this session. Strata Decision (StrataJazz/Axiom) deserves its own deep dive for the hospital persona.
11. **Claude for Excel / Copilot in Excel:** availability, pricing and accuracy claims (secondary sources only). These are the most important **substitute** threats to watch.
12. **FX rate** for the BDT conversions.

---

## 9. Source index (all accessed 2026-10-20)

**Primary / vendor:**
- cfo.ai: https://cfo.ai , https://cfo.ai/pricing , https://cfo.ai/agents , https://cfo.ai/llms.txt , https://cfo.ai/skill.md , https://docs.cfo.ai
- Pigment: https://pigment.com/ , https://www.pigment.com/ai/mcp-server , https://www.pigment.com/blog/modeler-launch , https://www.pigment.com/blog/mcp-connecting-claude-and-pigment-to-amplify-the-power-of-both
- Abacum: https://www.abacum.ai/pricing , https://www.abacum.ai/product/intelligence
- Cube: https://www.cubesoftware.com/pricing , https://www.cubesoftware.com/ai-agents , https://www.cubesoftware.com/surfaces/headless
- Datarails: https://www.datarails.com/pricing/ , https://www.datarails.com/financeos-connects-data-to-ai/
- Jirav: https://www.jirav.com/pricing
- Vena: https://developers.venasolutions.com/changelog/mcp-general-availability-release , https://www.venasolutions.com/industries/healthcare
- Planful: https://planful.com/platform/mcp/ , https://planful.com/pressrelease/planful-launches-planner-assistant/
- Anaplan: https://www.anaplan.com/platform/anaplan-ai-gateway/
- Workday: https://doc.workday.com/adaptive-planning/en-us/what-s-new/releases/2026r2-release-notes/2026r2-planning-for-hcm-and-financials/adaptive-planning-mcp-server.html , https://blog.workday.com/en-us/rising-product-announcements.html
- Oracle: https://www.oracle.com/epm/
- Aleph: https://www.getaleph.com/
- Maxio: https://www.maxio.com/pricing
- Fathom: https://www.fathomhq.com/pricing
- Concourse: https://concourse.ai/
- HiBob/Mosaic: https://www.hibob.com/news/hibob-acquires-financial-planning-and-analysis-platform-mosaic-expanding-capabilities-to-empower-people-first-cfos/
- Lucanet/Causal: https://www.lucanet.com/en/press-releases/causal-joins-the-lucanet-group-31-10-2024/ , https://www.causal.app/pricing

**Secondary / press / third-party (bias noted):**
- SiliconANGLE on cfo.ai rebrand (2026-09-10): https://siliconangle.com/?p=837986
- Yespress Runway profile: https://yespress.io/products/runway-financial.md
- Aleph (competitor-authored): https://www.getaleph.com/answers/runway-alternatives-financial-planning , https://www.getaleph.com/answers/mcp-compatible-fpa-platforms , https://www.getaleph.com/answers/fpa-software-pricing-guide-2026 , https://www.getaleph.com/answers/best-ai-fpa-tools
- Drivetrain MCP: https://itdigest.com/fintech/drivetrain-unveils-first-mcp-server-linking-ai-to-finance-data/ ; pricing estimates: https://eightx.co/blog/compare/how-much-does-drivetrain-cost
- Pigment pricing: https://www.cfoshortlist.com/reports/pigment-pricing , https://costbench.com/software/fpa-software/pigment/
- Pigment reviews: https://www.gartner.com/reviews/market/financial-planning-software/vendor/pigment
- Runway G2: https://www.g2.com/products/runway-financial/reviews?page=2
- Abacum funding: https://fintech.global/2025/06/11/abacum-secures-60m-to-expand-ai-powered-finance-platform/
- Vena M&A: https://www.businesswire.com/news/home/20260727639807/en/ , https://pulse2.com/vena-solutions-expanded-credit-facility-led-by-cibc-innovation-banking-supports-acterys-acquisition-and-growth/amp/
- Vena Prime Healthcare: https://venasolutions.com/customer-stories/prime-healthcare-formalized-budget-process
- Prophix: https://www.prophix.com/news/prophix-launches-next-wave-of-prophix-one-agents-defining-the-delegation-era-for-finance/ , https://finanzwire.com/press-release/prophix-etr-prophix-unlocks-value-for-customers-with-new-agent-and-secure-ai-ecosystem-access-TNScB95At2c
- Board: https://www.board.com/news/board-collaborates-with-microsoft-to-bring-agentic-ai-into-the-core-of-enterprise-planning
- Anaplan M&A: https://www.thomabravo.com/press-releases/anaplan-announces-agreement-to-acquire-fluence-technologies , https://www.businesswire.com/news/home/20220320005039/en/Anaplan-to-be-Acquired-by-Thoma-Bravo-for-10.7-Billion
- OneStream: https://www.financierworldwide.com/fw-news/2026/1/13/onestream-acquired-by-hg-in-64bn-deal , https://www.alternativeswatch.com/2026/04/02/onestream-goes-private-again-6-4-billion-sale-hg-kkr/
- Strata/Syntellis: https://www.tipranks.com/news/press-releases/roper-technologies-has-acquired-syntellis-performance-solutions
- Concourse funding: https://www.vcaonline.com/news/2026012706/concourse-raises-12m-series-a-and-expands-access-to-its-enterprise-grade-ai-agents-for-finance/
- Oracle EPM pricing: https://www.version1.com/blog/oracle-epm-cloud-options-pricing-what-you-need-to-know/
- Workday Adaptive pricing: https://www.cfoshortlist.com/reports/workday-adaptive-pricing , https://redresscompliance.com/workday-adaptive-planning-licensing-white-paper
- Limelight: https://www.cfoshortlist.com/vendors/limelight
- Claude in Excel (secondary): https://www.financealliance.io/claude-in-excel-for-finance/

---

## Fact-check log

> **Fact-check pass:** 2026-10-20, skeptical re-verification of the most decision-relevant claims, trying to refute each one.
> **Method:** direct fetch of primary sources (vendor pages, docs, changelogs, vendor press releases); trade press only where the vendor blocked us.
> **Limits:** the shared WebSearch budget for this workflow was already used up when this pass started, so no new searches were possible. Only direct URL fetches were used. drivetrain.ai (429), prophix.com (403), businesswire.com (403) and vcaonline.com (bot wall) could not be read.
> **Verdicts:** **confirmed**; **corrected** (the report was wrong or overstated, and the text has been edited in place); **unverifiable** (could not confirm from a primary or reliable source, and the text is now marked UNVERIFIED).

| # | Claim checked (as originally written) | Verdict | What the source actually says / change made | Source (accessed 2026-10-20) |
|---|---|---|---|---|
| 1 | Runway Financial rebranded to cfo.ai on 2026-09-10 and launched "Ari"; Reambase engine | **confirmed** | Dated 2026-09-10. Runway Financial Inc. "rebrand[s] itself as" cfo.ai. CEO Siqi Chen. Reambase is a multidimensional engine "designed specifically to help AI agents" | https://siliconangle.com/?p=837986 ; https://cfo.ai |
| 2 | runway.com domain sold to Runway AI (video), Jul 2026 | **partly confirmed / date unverifiable** | runway.com serves Runway AI (video and world models). Nothing found on when or how the domain changed hands. "Jul 2026" marked UNVERIFIED | https://runway.com |
| 3 | cfo.ai pricing: Startup $375/mo annual, $500 monthly; Growth $1,125 / $1,500; Enterprise custom; 14-day trial; "first model free" | **confirmed** | Exact match, incl. MCP and Slack on Startup, 500k rows, 5 integrations; Growth 4x AI, 8 integrations, 2M rows. Trial upgraded from [S] to [V] | https://cfo.ai/pricing |
| 4 | cfo.ai MCP reads **and writes**; every write logged and undoable; endpoint api.cfo.ai/mcp | **confirmed** | "reads and writes the model under the same permission engine as the app … every write lands in the changelog, and every write can be undone." Access requires an approved account | https://cfo.ai/agents |
| 5 | cfo.ai skill.md tool names and guardrails (no writes during onboarding, inspect first, use a Scenario not Main, no test data) | **confirmed** | All four guardrails and the five named tools are present | https://cfo.ai/skill.md |
| 6 | cfo.ai integrations include Rillet; banks Mercury and Brex | **corrected (minor)** | Mercury and Brex are on the homepage. Rillet is not on the homepage or llms.txt (now UNVERIFIED). llms.txt names no banks. No REST API or multi-currency is documented | https://cfo.ai ; https://cfo.ai/llms.txt |
| 7 | Pigment MCP is read **and write** (build and edit models from Claude, Cursor, Codex) | **confirmed** | "Build and edit your Pigment model directly from tools like Claude, Cursor, and Codex"; governed permissions; admin-approved assistants | https://www.pigment.com/ai/mcp-server |
| 8 | Pigment Modeler Agent GA 2026-09-03; "Figma about 80% less modeling time" | **corrected** | GA confirmed ("is now in GA", dated 2026-09-03). **The Figma claim was misquoted.** The actual quote is "more than 80% of the way to a solid starting point", with hours turned into minutes. Carta (one week to two days) is confirmed | https://www.pigment.com/blog/modeler-launch |
| 9 | Pigment customers incl. Anthropic; G2 4.6, Gartner 4.7; ISO 27001 | **confirmed / ISO unverifiable** | Customers and ratings confirmed. Anthropic is also a technology partner. ISO 27001 is not shown on the homepage, so it is marked UNVERIFIED | https://pigment.com/ |
| 10 | Pigment Vendr median $74K/yr (n=117; $33.6K-$168.1K) | **confirmed** (secondary) | Exact match. Added caveats: Vendr data skews to small contracts; mid-market is $200-400K | https://www.cfoshortlist.com/reports/pigment-pricing |
| 11 | Anaplan AI Gateway MCP is read-only | **confirmed, with nuance** | "*Initial* access is read-only … cannot edit, overwrite, or delete." The wording implies writes may come later. Clients: Claude, Gemini, Microsoft Copilot | https://www.anaplan.com/platform/anaplan-ai-gateway/ |
| 12 | Planful MCP is read-only; Claude now; ChatGPT, Copilot and Gemini upcoming | **confirmed** | "read-only by design"; "Today: Claude". No dates for the others | https://planful.com/platform/mcp/ |
| 13 | Planful Planner Assistant GA 2026-04-29 | **confirmed** | GA on 2026-04-29; built on Predict | https://planful.com/pressrelease/planful-launches-planner-assistant/ |
| 14 | Workday Adaptive MCP: 7 read-only tools; preview 2026-08-15, production 2026-10-23; audit-logged | **confirmed** | Exact tool list, no write tools, "All MCP tool calls are recorded in the audit logs." **Added: not yet in production on 2026-10-20** | https://doc.workday.com/adaptive-planning/en-us/what-s-new/releases/2026r2-release-notes/2026r2-planning-for-hcm-and-financials/adaptive-planning-mcp-server.html |
| 15 | Workday Sana works inside Claude, M365 Copilot, Slack and Gemini | **confirmed** | Also Teams and "Google Gemini Enterprise". Upgraded to [V] (vendor blog) | https://blog.workday.com/en-us/rising-product-announcements.html |
| 16 | HiBob acquired Mosaic (announced 2025-02-13), rebranded "Bob Finance" | **confirmed + new finding** | Date confirmed; no price disclosed. **New:** mosaic.tech redirects to hibob.com/finance, which says Bob Finance is being "reimagined" and will return "in a few months," so the product is in transition | https://www.hibob.com/news/hibob-acquires-financial-planning-and-analysis-platform-mosaic-expanding-capabilities-to-empower-people-first-cfos/ ; https://www.hibob.com/finance/ |
| 17 | Causal joined Lucanet 2024-10-31; causal.app redirects to Lucanet xP&A | **confirmed** | Release dated 2024-10-31. The pricing page shows a redirect countdown to Lucanet xP&A | https://www.lucanet.com/en/press-releases/causal-joins-the-lucanet-group-31-10-2024/ ; https://www.causal.app/pricing |
| 18 | OneStream taken private by Hg for about $6.4B; announced Jan 2026; closed about Apr 2026 | **confirmed** (secondary) | $24/share all-cash; closed the week of 2026-04-02; General Atlantic and Tidemark are minority investors. KKR approved but is not a buyer | https://www.financierworldwide.com/fw-news/2026/1/13/onestream-acquired-by-hg-in-64bn-deal ; https://www.alternativeswatch.com/2026/04/02/onestream-goes-private-again-6-4-billion-sale-hg-kkr/ |
| 19 | Vena MCP GA May 2026 (Claude, ChatGPT, Copilot; 2FA) | **partly confirmed / date unverifiable** | Clients, 2FA and admin onboarding confirmed. **The changelog entry has no date.** "May 2026" rests only on Aleph [S]. Write access is not mentioned | https://developers.venasolutions.com/changelog/mcp-general-availability-release ; https://developers.venasolutions.com/changelog |
| 20 | Vena acquired Acterys (closed Mar 2026) and Morpheo AI (2026-07-28) | **corrected / unverifiable** | The cited Acterys source is dated **2026-04-22** and says the credit facility is "enabling the … acquisition", with no close date. "Closed Mar 2026" is unsupported. Morpheo could not be read (BusinessWire 403) | https://pulse2.com/vena-solutions-expanded-credit-facility-led-by-cibc-innovation-banking-supports-acterys-acquisition-and-growth/amp/ |
| 21 | Datarails FinanceOS launched 2026-03-10 ("FP&A software is dead"); usage-based; MCP clients incl. Base44 | **confirmed (Base44 unverifiable)** | Date, headline and usage-based pricing confirmed. Clients listed: Claude, ChatGPT, Copilot, Cursor, Replit, Lovable, Gamma, Manus. Base44 is not listed. Plan tiers re-confirmed | https://www.datarails.com/financeos-connects-data-to-ai/ ; https://www.datarails.com/pricing/ |
| 22 | Jirav firm-channel pricing from $50/mo and $150/mo; white-label; unlimited read-only users | **confirmed** | Exact match; page titled "Accounting & CFO Advisory Wholesale Pricing" | https://www.jirav.com/pricing |
| 23 | Fathom $450/mo for 25 companies (+$17 each); Portfolio $67/mo for 100 companies | **confirmed** | Exact match. Pro is labeled "Pro (Gold)"; Enterprise is custom for 51+; Portfolio has no consolidations | https://www.fathomhq.com/pricing |
| 24 | Maxio Grow $599/mo (up to $100K monthly billings); Maxio MCP; agents | **confirmed** | Exact match; unlimited users; annual by default | https://www.maxio.com/pricing |
| 25 | Cube tiers (Bronze 1 / Silver 10 / Gold 50 entities); MCP on Silver+; unlimited users; SOC 1, SOC 2, HIPAA; MCP "reads and writes" [S] | **confirmed; upgraded to [V]** | All tier facts confirmed. Write access is now primary-verified: the MCP connection is "read and write" | https://www.cubesoftware.com/pricing ; https://www.cubesoftware.com/ai-agents |
| 26 | Drivetrain MCP (2025-10-14) lets AI "edit models and update assumptions" with "approval steps" | **corrected → unverifiable** | **The cited source does not say this.** ITDigest (dated **2025-10-15**) says only that it works with "Claude Desktop or any other MCP-compatible system" and "maintains existing user permissions." Aleph's landscape page also does not claim write access. The vendor site returned 429 three times. Matrix rows 69, 70, 81 and 83 for DRV changed from Y to ?. Exec summary, section 5.3 and section 7.2 updated | https://itdigest.com/fintech/drivetrain-unveils-first-mcp-server-linking-ai-to-finance-data/ ; https://www.getaleph.com/answers/mcp-compatible-fpa-platforms |
| 27 | Abacum $60M Series B led by Scale VP; date Jun 2025 vs Feb 2026 "UNVERIFIED"; AI Modeler from Excel with approval; MCP to Claude, Gemini, ChatGPT | **confirmed; date resolved** | Article dated 2025-06-11, so the Feb 2026 date is wrong. AI Modeler (NL or Excel, approve before build) confirmed. MCP is described for Q&A only, so write access is still UNVERIFIED. SOC 2 Type II and ISO 27001 confirmed | https://fintech.global/2025/06/11/abacum-secures-60m-to-expand-ai-powered-finance-platform/ ; https://www.abacum.ai/product/intelligence |
| 28 | Roper closed the Syntellis acquisition 2023-08-07; Strata serves 2,000+ hospitals | **confirmed** | "over 2,000 hospitals representing over 450 healthcare delivery systems"; Syntellis combined with Strata | https://www.tipranks.com/news/press-releases/roper-technologies-has-acquired-syntellis-performance-solutions |
| 29 | Vena healthcare page covers labor, occupancy, grants **and capital**; no patient-volume or payer-mix templates | **corrected (minor)** | Labor, occupancy, location, staff and grant planning are confirmed. Capex is only a market factor, not a planning area. Patient volume and payer mix are absent (confirmed) | https://www.venasolutions.com/industries/healthcare |
| 30 | Board Agents on Microsoft Foundry (2026-01-21), GA 2026-03-31 | **confirmed** | FP&A and Controller first; Merchandiser and Supply Chain later; also on Microsoft Marketplace. **No MCP mention** | https://www.board.com/news/board-collaborates-with-microsoft-to-bring-agentic-ai-into-the-core-of-enterprise-planning |
| 31 | Prophix Fall 2026 release (2026-09-15) with MCP Server and Autonomous Planning Agent | **confirmed** (wire copy of vendor release) | All three items named. Read/write is not stated | https://finanzwire.com/press-release/prophix-etr-prophix-unlocks-value-for-customers-with-new-agent-and-secure-ai-ecosystem-access-TNScB95At2c |
| 32 | Anaplan acquired Fluence (2024) and Syrup Tech (2025) | **confirmed (Syrup date unverifiable)** | Fluence agreement announced 2024-04-26. syrup.tech 301-redirects to anaplan.com, consistent with the acquisition; the 2025 date was not confirmed | https://www.thomabravo.com/press-releases/anaplan-announces-agreement-to-acquire-fluence-technologies ; https://www.syrup.tech/ |
| 33 | Claude for Excel "reportedly went from research preview (Oct 2025) to Pro (Jan 2026)" | **corrected (understated threat)** | Anthropic's page now says Claude for Excel, PowerPoint and Word are "**generally available on all paid Claude plans**." The secondary source dates the Pro beta to 2026-01-23. The substitute threat is larger than the report implied | https://www.claude.com/claude-in-excel ; https://www.financealliance.io/claude-in-excel-for-finance/ |
| 34 | Aleph: 150+ connectors; named customers; MCP for Claude, ChatGPT and Cursor (May 2026) | **confirmed (Cursor and date unverifiable)** | 150+ connectors, customers and free trial confirmed. Aleph's own page lists Claude and ChatGPT only | https://www.getaleph.com/ ; https://www.getaleph.com/answers/mcp-compatible-fpa-platforms |
| 35 | Concourse: agents, 100+ finance departments, $12M Series A (a16z, CRV, YC) | **confirmed (funding unverifiable)** | Five agents and "100+ finance departments" confirmed. The funding amount and investors could not be read (bot wall) | https://concourse.ai/ |

**Net effect of corrections on Finio decisions:**
1. **Write-capable MCP is now primary-verified for only three vendors** (cfo.ai, Pigment, Cube), not four. That makes it more of a differentiator than the report first said. Anaplan's "initial" read-only wording means incumbents may follow.
2. **Claude in Excel and Office is GA on all paid Claude plans.** The "a general AI builds my model in Excel" substitute is real today. Finio's answer has to be what Excel plus Claude lacks: a deterministic engine, templates (hospital, BD tax), audit and undo, and shareable read-only views.
3. **Bob Finance (ex-Mosaic) is in a rebuild.** Drop it from the active-competitor set until it returns.
4. **Vena's M&A and MCP dates and Drivetrain's write capability are the weakest claims.** Do not cite them externally without a demo or a vendor confirmation.
5. **Not re-checked in this pass** (still as originally tagged): the "nobody has voice/push-to-talk" and "nobody localizes for Bangladesh" absence claims. Absence cannot be proven by fetch alone, and the search budget was exhausted. Also not re-checked: Oracle, PlanGuru and Centage prices; Limelight; Workday third-party pricing; G2 review counts; Finmark to BILL.
