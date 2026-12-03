# Teardown: AI business-plan generators (PrometAI, Upmetrics, 15 Minute Plan, Venturekit, Bizplanr) plus ProjectionHub

| | |
|---|---|
| **Slug** | `ai-plan-generators` |
| **Researched** | 2026-10-21. **Every URL in this file was accessed on 2026-10-21** unless a different date is given next to it. |
| **Method** | About 200 pages read across the six products: vendor help centres, pricing pages, feature pages, sample plans, blog posts, changelogs, YouTube descriptions, Trustpilot, AppSumo, Capterra and G2 (the last two mostly through search snippets, because they block automated reading). One onboarding, Venturekit's, was walked live in a browser with a "family medical clinic in Dhaka" idea. 15 Minute Plan's and Bizplanr's question lists were read from the form definitions their own pages send to the browser, so the labels below are exact. |
| **Builds on** | `research/comp-startup-smb.md` §2.2 (Upmetrics) and §2.6 (ProjectionHub). Two earlier findings are **corrected** here: Upmetrics no longer has a Starter tier, and ProjectionHub's healthcare category is **not** empty (its filter rendered badly; the category pages hold about 15 healthcare and fitness templates). |
| **Bias warning** | **Upmetrics Inc. owns Bizplanr** and publishes "reviews" of PrometAI, Venturekit and 15 Minute Plan on upmetrics.co/tools. Those pages are competitor marketing. They are quoted below only where nothing better exists, and they are labelled. |
| **Labels** | **UNVERIFIED** = could not be confirmed from a primary source. **Inferred** = our own deduction from numbers or code, not stated by the vendor. |

**Words used in this file (one line each).**
- **P&L / income statement**: revenue minus costs, giving profit, for a period.
- **Cash flow statement**: where cash came from and went, for a period.
- **Balance sheet**: what the business owns and owes on a date. Assets = liabilities + equity.
- **Three-statement model**: all three statements, linked so they agree with each other.
- **COGS / cost of sales**: costs that rise with each sale (materials, direct labour).
- **Opex**: running costs (rent, salaries, marketing).
- **Depreciation**: spreading the cost of equipment over its useful life.
- **Amortisation (loans)**: paying a loan back in instalments of principal plus interest.
- **DSCR (debt service coverage ratio)**: cash the business earns that is available to pay debt, divided by the debt payments due (principal + interest). Banks want it above about 1.25.
- **SAFE**: a "simple agreement for future equity", an investor note that turns into shares at the next priced round.
- **Cap table**: who owns what percentage of the company.
- **Actuals / budget vs actual (BvA)**: real numbers from the books, compared with the plan.
- **Churn**: the share of subscribers who cancel in a period.
- **TAM / SAM / SOM**: total market, the part you can serve, the part you can realistically win.
- **DCF**: valuing a business by discounting its future cash flows to today.

---

## 1. In one paragraph

The **AI business-plan generators** are the tools a founder in 2026 finds first when they search "business plan". They promise a full, investor-style plan in minutes from a few typed sentences. **PrometAI** (prometai.app; Armenian-led team, Delaware address; free tier, then $55 and $145 a month) generates a slide-style plan with a 3-year, three-statement forecast, valuation and stress tests from about five fields. **Upmetrics** (Upmetrics Inc., Los Angeles HQ since Sept 2025, product team in Surat, India; $19 or $49 a month, $14 or $37 billed yearly) is the most complete: an AI plan writer on top of a real driver-based forecast with QuickBooks/Xero actuals, up to 10 years. **15 Minute Plan** (15minuteplan.ai; operator "Chip Business Solution", Bangkok listing; one-time $69 for 3 plans or $99 for 10) is a 7-step form that produces a narrative plan and a P&L only. **Venturekit** (Venturekit Inc., Toronto; free, then $19 a month or $96 a year, $49 a month for agencies) asks four questions and five AI-written multiple-choice questions, then generates everything, including all the numbers, by AI. **Bizplanr** (bizplanr.ai, owned by Upmetrics) is a free 5-tab generator that funnels into Upmetrics. **ProjectionHub** (Adam Hoeksema, Indiana; SaaS shut on 15 June 2023) is the counter-example: no AI at all, but 109 free CPA-built Excel templates with real industry drivers, including about 10 medical ones, sold through a $499 lifetime library and $150–$3,500 human SBA-loan services. All six are active in 2026.

**The short verdict for Finioo.** The generators set the founder's expectation for **speed** (a draft in 2–15 minutes) and **effortless input** (no blank pages, AI suggestions everywhere). They do not set the bar for **numbers**. Only Upmetrics has a forecast engine you could defend in front of a bank, and even it computes DSCR wrongly. None has SAFE or cap-table maths. None models a hospital from beds, occupancy and payer mix. ProjectionHub shows what lenders actually need (DSCR, break-even, monthly statements, BvA) but asks founders to fill blue cells in Excel.

---

## 2. The value it adds

### 2.1 The jobs the generators do

| Job | Who does it best | How |
|---|---|---|
| "Give me a plan I can show a bank, investor, visa officer or teacher, today" | All five generators | Narrative sections (executive summary, market, SWOT, marketing, operations, team, risks, finance) written by an LLM |
| "Don't make me face a blank page" | Venturekit, 15 Minute Plan, Upmetrics | AI suggestion chips, pre-ticked answers, "Regenerate suggestions", "Draft my revenue" |
| "Tell me the numbers I don't know" | Venturekit (fully AI), PrometAI (AI-filled), Upmetrics (AI drafts per section) | AI invents revenue streams, costs and staff from the business description |
| "Make the financial statements" | Upmetrics (real engine), ProjectionHub (Excel), PrometAI, Venturekit | Three statements, monthly or annual |
| "Get my loan approved" | ProjectionHub (human + template), 15 Minute Plan (SBA pages, separate DSCR calculator) | SBA language, DSCR, use of funds, human review |
| "Help me pitch" | PrometAI (deck-first), Upmetrics (pitch builder), Venturekit (deck) | Slides from plan content |
| "Research my market" | Upmetrics (AI industry reports), PrometAI (TAM/SAM/SOM), Venturekit (competitors), 15 Minute Plan (live web research for the industry section) | LLM plus web search |
| "Track real results against the plan" | Upmetrics (QuickBooks/Xero), ProjectionHub (BvA Excel template) | Actuals import or manual actuals tab |

### 2.2 Outcomes they claim (all company-reported, unaudited)

- PrometAI: "From idea to investor-ready plan in two minutes"; "Average time to complete: 1.6 minutes"; "Trusted by 100,000+ Founders" (https://prometai.app).
- Upmetrics: "Get your first draft in under 10 minutes" (https://upmetrics.co/features/ai-plan-generator); "110K+ Entrepreneurs helped" (https://upmetrics.co/about-us) versus "500k+" on another page (https://upmetrics.co/features/ai-financial-forecasting-assistant). The two figures contradict each other.
- 15 Minute Plan: "get a business plan in under 15 minutes" (https://15minuteplan.ai/).
- Venturekit: "Trusted by 750k small businesses", "82 hrs" saved, "3x more likely to get a loan" (https://venturekit.ai).
- Bizplanr: "over 5000+ business plans every month across 90+ countries" (press release, 13 Mar 2025: https://upmetrics.co/newsroom/upmetrics-launches-bizplanr).
- ProjectionHub: "more than 50,000" entrepreneurs helped; Indiana programme "310 businesses get approved for $24.3 million in loans" (Adam Hoeksema's LinkedIn: https://www.linkedin.com/in/adamhoeksema/).

### 2.3 Pricing side by side

| Product | Model | Entry | Main tier | Top tier | Free use | Refunds | Source |
|---|---|---|---|---|---|---|---|
| **PrometAI** | Subscription; AppSumo lifetime deal | Explore $0 (1 plan, 25 AI requests, no PDF) | Application-Ready $55/mo (2 plans, 200 AI requests, PDF, dashboards, currency) | Investor-Grade $145/mo (5 plans, 500 requests, PowerPoint, DCF and stress tests, NDA and term-sheet templates); Enterprise custom | Yes, view online only | "Money-back guarantee", window not stated | https://prometai.app/pricing ; https://prometai.app/faq |
| **Upmetrics** | Subscription | (Starter discontinued) | Premium $19/mo or $14/mo yearly: 1 company, 7-year forecast, QuickBooks/Xero, Excel export, unlimited AI | Professional $49/mo or $37/mo yearly: 3 companies, 10-year forecast, custom templates, client management | No free trial; "7-day free demo access" | 15-day money-back | https://help.upmetrics.co/article/163-upmetrics-pricing ; https://upmetrics.co/pricing |
| **15 Minute Plan** | One-time payment | Starter $69 list (about 10 pages, 3 plans) | Pro $99 list (about 30 pages, up to 10 plans) | — | Free preview: executive summary, industry overview, SWOT, objectives, STP | Half refund only if you submit a Word file flagging 10 weak sections and 5 are judged valid | https://15minuteplan.ai/sba-loan-business-plan-template ; https://15minuteplan.ai/refundPolicy |
| **Venturekit** | Subscription, credits | Free (limited plan view) | Pro $19/mo or $96/yr, 3 plan credits per month | Agency $49/mo or $456/yr, 20 credits | Yes, partial sections | Terms: "non-refundable unless stated otherwise" | https://venturekit.ai/en/pricing ; https://help.venturekit.ai/en/articles/10151057-how-does-subscription-billing-work |
| **Bizplanr** | Free funnel into Upmetrics | Basic free, no login, PDF | "Upmetrics AI" $14/mo | — | Yes | Not stated | https://bizplanr.ai/pricing-plans |
| **ProjectionHub** | Free templates + one-time library + services | Templates free (email-gated) | ProjectionHub+ $499 one-time lifetime | Services: $150 consult, $500 pre-qualification, $750 projections, $2,500 plan + projections, $3,500 with SBA concierge | Yes | Partial refund guarantees on SBA services | https://www.projectionhub.com/pricing |

Two pricing lessons. First, the market tolerates **one-time payments** for a plan (15 Minute Plan, ProjectionHub+, PrometAI on AppSumo), because founders need a plan at a moment, not every month. ProjectionHub's founder said so directly when he killed his SaaS: "You can't force product-market fit… the market wanted spreadsheets" (Starter Story, 18 Dec 2021: https://www.starterstory.com/stories/i-grew-my-spreadsheet-templates-side-hustle-into-a-240k-year-business). Second, **human help sells at 10–50× software prices** (ProjectionHub $750–$3,500; PrometAI "Time Saver" done-for-you service, price not shown).

---

## 3. Why people like them, and what they complain about

### 3.1 The pattern across all six

| They like | They complain about |
|---|---|
| Speed: "Process was indeed a 15 minute one" | **The financials**: generic, unrealistic, hard or impossible to edit, statements that don't tie to the inputs |
| Not starting from a blank page; good suggested answers | Generic text "didn't really sound like my business" |
| A plan good enough to show someone | Billing: surprise annual renewals, hard refunds |
| Human support (Venturekit's "Sophie", ProjectionHub's CPAs) | Regeneration or bugs that lose the user's own numbers |
| | Jargon and abbreviations |

### 3.2 Quotes by product

**PrometAI** (Trustpilot 4.7 from 43 reviews, https://www.trustpilot.com/review/prometai.app; AppSumo 4.2 from 4 reviews, https://appsumo.com/products/promet-ai/reviews/)
- Praise: "This is a cool tool that saved me from having to deal with financial modeling part" (Mari, Trustpilot, 28 Oct 2025).
- Praise: "giving you a full business plan in a couple of minutes" (Hristijan, Trustpilot, 18 Nov 2025).
- Praise with a caveat: "the draft is really, really useful - Non-DCF Financials will be the test." (Jeff Stacey, Trustpilot, 2 Feb 2026).
- Praise: "there is a lot of flexibility to tweak it to the numbers that works for you." (AD79315, AppSumo, 5★).
- Complaint: "the AI regeneration feature can overwrite carefully entered assumptions with its own defaults"; "updated assumptions were correctly saved in one part of the model but older assumptions remained in other parts"; the "downloaded PDF still contained older revenue projections" (cstorecenter, AppSumo, 4★, 27 Aug 2026). The founder replied: "once you have entered or approved a number, PrometAI treats it as yours."
- Complaint: "The thing that makes it hard is all the abbreviations used." The same reviewer used Claude's Chrome extension to fill in PrometAI's forms (AppSumo, 4★, 2 Sep 2026).
- Complaint: generation "happened with limited upfront control"; the vendor then added an optional pre-generation step (AppSumo reviews page).
- Request: "A collaboration feature for co-founders working on the plan together would be a game changer." (Product Hunt: https://www.producthunt.com/products/prometai/reviews). Several Product Hunt reviewers share names with PrometAI staff, so treat its 5.0 rating with caution.
- Request: "adding a chat bar would make it greater." (Trustpilot).

**Upmetrics** (Trustpilot 4.0 from 168 reviews, https://www.trustpilot.com/review/upmetrics.co; Capterra about 4.9 from about 115 reviews, search snippet, UNVERIFIED)
- Praise: "The financial services offerd was a huge help in doing what would have otherwise taken us a year or more to complete." (Eric Behling, Trustpilot, 5★, Jan 2026).
- Praise: "Upmetrics is a phenomenal tool that has made a drastic improvement to our planning." (David F, Trustpilot, 5★, Feb 2026).
- Complaint: "The website constantly reconnects and feels very slow and frustrating"; "the one user slot logs you out of other devices in order to try and justify their silly pricing plan." (celestin, Trustpilot, 2★, Apr 2026).
- Complaint: "Be careful of automatic renewals"; "automatically renewed at full price without notification" (Steph, Trustpilot, 3★, Sep 2025).
- Complaint (Capterra snippet, UNVERIFIED wording): "At the beginning, the platform takes a little time to get used to, especially when working with the financial forecasting tools." Another Capterra reviewer said the financials reset when only a date needed changing (snippet, UNVERIFIED).
- Third-party summary: financial tools are "the number one pain point we found in the verified reviews"; "it's tough to adjust financial tables" (CrazyEgg, snippet only, page now 404, UNVERIFIED).

**15 Minute Plan** (Trustpilot 4.4 from 207 reviews; the company has not replied to negative reviews: https://www.trustpilot.com/review/15minuteplan.ai)
- Praise: "The system leads you through the whole process with all relevant questions." (Barbara Morrison, 5★, Apr 2025).
- Praise: "Super simple to use and they give very good suggested responses while setting up" (Scot Stearns, 5★, Aug 2025).
- Praise: "Process was indeed a 15 minute one." (nedcarleton, 5★).
- Complaint: "the AI … changed my name as the CEO and replaced it with another persons name!!!!" (1★, Jun 2024).
- Complaint: "Great service but hard to find the pdf file" (Clinton W, 3★, Sep 2026).
- Competitor view (biased, Bizplanr/Upmetrics): "It generates generic and cookie-cutter plans"; "You only see a few sections before paying" (https://bizplanr.ai/15minuteplan-ai-alternatives).

**Venturekit** (Trustpilot 3.8 from 108 reviews, split 47% five-star and 39% one-star: https://www.trustpilot.com/review/www.venturekit.ai)
- Praise: "Such a great tool to have when creating a business plan, so helpful, simple to use" (Brandon, 5★, 10 Mar 2025).
- Complaint: "You cant edit the financials section after the AI generates far off figures." (PR, 1★, 19 Mar 2025).
- Complaint: "Still cant update the balance sheet section and profit and loss which isnt aligning with the revenue I imputed." (Jack, 1★, 21 Mar 2025).
- Complaint: "The financials were especially weak, just basic estimates without much logic behind them." / "most of the content felt generic. It didn't really sound like my business" (SEOtahir Expert, 1★, 11 Jun 2025).
- Complaint: "editing was a pain. I couldn't change anything in the financials" (Kajal Mali, 2★, 12 Jun 2025).
- Complaint: "Tables and charts are unrealistic and often unformattable." (Alessandro, 1★, 18 Sep 2025).
- Complaint: "I was deceived into an annual billing of $96." (Steve McNeer, 1★, 26 Mar 2026).
- FutureTools flags it as "flagged for either trying to game the upvote system, poor customer reviews, or shady practices" (https://www.futuretools.io/tools/venturekit).

**Bizplanr** (no Trustpilot reviews; Capterra 5.0 from 10 reviews, snippets via https://www.capterra.com.au/software/1067228/Bizplanr, UNVERIFIED wording)
- Praise: "with just a few questions about the business, it generated a complete, well-structured plan."
- Praise: "Even the free version has a lot to offer."
- Limit: "not … a complete solution if you're raising capital or building a plan for a board presentation."
- Third party: "Limited templates for specific niches" (https://techbriefly.com/ai-tools/bizplanr/).

**ProjectionHub** (on-site testimonials: https://www.projectionhub.com/what-our-customers-are-saying; G2 about 4.6 from 4 and Capterra about 4.7 from 6, snippets, UNVERIFIED)
- "This is a must for anyone starting or managing their business." (Kraig Morgan, Above Best Care, home healthcare).
- "Template use is quite intuitive and easy to follow once you have reviewed the guides." (Jonathan Webster, Primary Care Medical Group).
- "The video explanations and color coding is all great - and really helps to make sense of things." (Lucy Swain, Healthlinx UK).
- "For someone who is not template savvy, after my 3rd try, I finally got it . . ." (Sandra Gutierrez, body sculpting). This is the honest cost of the Excel approach.
- "We got approved for our loan at last—thanks so much for all your help." (Dave Peachey, HVAC).

---

## 4. The workflow, step by step

### 4.0 The common shape

Every generator follows one of two shapes. Finioo has to choose between them consciously.

```
SHAPE A: "Generate first, edit after" (PrometAI, Venturekit, Bizplanr free)

  idea + 3-5 fields ──► [LLM writes everything, incl. numbers] ──► plan ──► edit
                                    ▲                                    │
                                    └──── "Regenerate" (may overwrite) ◄─┘

SHAPE B: "Ask, then generate" (15 Minute Plan, Upmetrics, ProjectionHub)

  questions in a fixed order ──► financial inputs ──► engine/table ──► plan
       (AI suggests answers)      (defaults offered)    (deterministic)
```

```mermaid
flowchart LR
  S[Sign-up or anonymous start] --> Q[Questions: idea, place, name, uniqueness, purpose]
  Q --> F{Financial inputs asked?}
  F -- No: Venturekit, PrometAI, Bizplanr free --> AI[AI invents numbers]
  F -- Few: 15 Minute Plan --> PCT[Revenue + growth + cost % defaults]
  F -- Per section: Upmetrics --> DR[Draft my revenue / team / funding]
  F -- Excel blue cells: ProjectionHub --> XL[Template drivers]
  AI --> OUT[Plan + statements]
  PCT --> OUT
  DR --> OUT
  XL --> OUT
  OUT --> ED[Edit / regenerate]
  OUT --> ACT{Actuals?}
  ACT -- Upmetrics: QuickBooks/Xero --> BVA[Plan vs actual]
  ACT -- ProjectionHub: BvA template --> BVA
  ACT -- Others --> NONE[None]
```

### 4.1 PrometAI

```
Dashboard → "Create New Business Plan"
  → popup: Company Name, Country, Language, High-Level Description,
           Anticipated Project Size [, Currency, Number format, Design]
  → (optional since Sep 2026) pre-generation: stage, purpose, tone, differentiation
  → AI drafts ~43 slides + 3-year financials
  → edit in "presentation view or structured input mode"
  → "Regenerate" / "Regenerate with instructions"
  → PDF (paid) / PowerPoint (top tier) / share link
```

| Step | What the user sees and does | What the product does | Source |
|---|---|---|---|
| Sign-up | Free "Explore" tier, no card | 1 plan, 25 AI requests | https://prometai.app/pricing |
| First run | One popup: Company Name, Country of Operations, Language, High-Level Description, Anticipated Project Size; optional Currency, Numbering Format, Design Preferences. An older version also asked state, city, a **GICS** industry (sector, industry, sub-industry, a standard industry list) and a logo | Drafts the full plan from these fields alone | https://prometai.app/tutorial ; https://prometai.app/blog/how-to-write-a-business-plan-with-aI |
| Alternative start | "Entrepreneur Journey": "I have an idea" (Idea Name, Country, Idea Description, Current Status) or "looking for an idea" (country, name, role, core skills, fields of interest, prior experience), in which case **the AI proposes the idea itself** | 100+ milestone roadmap | https://prometai.app/tutorial |
| Building the model | No numeric questions up front. The input page has about 9 sections. "AI will generate all sections of this page, except for the 'General Information' section" (older tutorial text, search snippet) | Every assumption is AI-pre-filled | https://prometai.app/tutorial (snippet, no longer on the live page) |
| Inputs and assumptions | Edit "revenue model, team structure, pricing, and market assumptions". Expenses tool: COGS Formation, COGS Calculations, SG&A. Categories "COGS, Admin, CAPEX, and Borrowings" | "Projections are updated instantly as assumptions evolve" | https://prometai.app/blog/how-to-master-business-budget-planning-with-ai ; https://prometai.app/entrepreneur-journey/expenses |
| Outputs | P&L, balance sheet, cash flow (direct and indirect methods since v4.3.2), break-even, valuation, stress tests, scenarios, dashboards. Slide format: Shopify's test produced "a 43-slide pitch deck" | — | https://prometai.app/news/financial-planning-gets-smarter-with-prometai-v4-3-2 ; https://www.shopify.com/blog/ai-business-plan-generator |
| Actuals | Only "Custom ERP integration… QuickBooks and NetSuite" for Enterprise. No self-serve BvA | — | https://prometai.app/faq ; https://prometai.app/enterprise-solutions |
| Scenarios | Revenue ±15%, costs ±20%, named scenarios ("Growth Under Pressure", "The Perfect Storm") | Recomputes profit | https://prometai.app/business-plan-templates/hospital-business-plan |
| Sharing | View-only link (from AppSumo tier 3); no real-time co-editing | — | https://appsumo.com/products/promet-ai/ |
| AI features | Regenerate with instructions, "Retrain AI" after edits, logo and image generation, trademark search, presentation copilot, MCP (AppSumo tiers 5–6, opt-in). **No chat assistant.** | — | https://prometai.app/news ; https://appsumo.com/products/promet-ai/ |

### 4.2 Upmetrics (and Upmetrics AI)

Upmetrics rebuilt its onboarding in 2026. It is now **profile-first**: one free-text box plus optional files and a website link, then an AI-extracted profile.

```
Create Company → name
  → ONE free-text box ("industry, products or services, location, team,
     customers, business stage, and company background")
     + optional: attach files (plan, deck, notes) + add a link (website)
  → "Here's what I found": Identity / What you do / Team & products /
     Strategy / Operations
  → "What do you want to walk out with?": plan / pitch deck / forecast /
     "Add more details first"
  → Business Profile: chat on left, structured fields on right, completion meter
  → Plan: Generate with AI → Preferences (Purpose, Tone, Audience, Depth)
          → editable outline → Generate Full Plan
  → Forecast: per section, "What does your business sell?" → "Draft my revenue"
          → edit AI list → "Add these streams"   |  "I'd rather set it up myself"
  → Actual tab: connect QuickBooks Online / Xero → map accounts → overlay
  → Publish: secret link, choose reports; export PDF/DOC/Excel (no formulas)
```

| Step | What the user sees and does | What the product does | Source |
|---|---|---|---|
| Sign-up | Paid only (15-day money-back). Bizplanr is the free front door | — | https://help.upmetrics.co/article/163-upmetrics-pricing |
| First run | Company name, then one box: "You can include details such as your industry, products or services, location, team, customers, business stage, and company background." Attach files, add a link. "Setting this company up for someone else? → Invite someone" | AI parses text, files and website into a profile | https://help.upmetrics.co/article/202-setting-up-a-new-workspace |
| Profile | "Here's what I found" with five sections. Business Profile page with chat and "+ Add" fields. "You don't need to complete every field before moving forward." | Completion indicator; "What's next?" | same |
| Plan generation | Generate with AI → review profile → Purpose, Writing Tone, Audience, Depth → edit outline → Generate Full Plan. The marketing page adds an "AI-generated Q&A you can edit": "the AI generates the specific questions worth asking about your business. Edit the wording, remove what doesn't fit, or add your own." "Skip anything you'd rather answer later" | LLM writes sections | https://help.upmetrics.co/article/186-create-your-business-plan-using-ai-assistance ; https://upmetrics.co/features/ai-plan-generator |
| Forecast setup | Start from Scratch (financial-year start month, plan duration, forecast start) / Import from Excel / Copy from another company | — | https://help.upmetrics.co/article/45 (forecast setup), article 249 (settings) |
| Building the model | Each section opens with a plain prompt: Revenue "What does your business sell?" → **Draft my revenue**; Expenses "What does it cost to run the business?" → **Draft my expenses**; Personnel "Who does the work?" → **Draft my team**; Funding "How is the business funded?" → **Draft my funding**; also Cost of Sales, Assets, Dividends | AI returns groups and items with assumptions (prices, volumes, growth, headcount, salaries). User edits, then "Add these streams / roles / sources". Escape hatch: **"I'd rather set it up myself"** | https://help.upmetrics.co/article/295-financial-forecasting-made-simpler-and-faster-with-ai |
| Checks | **"Worth a look"** flags: "a number that stays flat the whole time, or one that grows faster than it seems to. Not errors, just a prompt to double-check." | — | same, and https://upmetrics.co/product-update/september-2026 |
| Import | Excel/CSV of P&L, balance sheet or cash flow: "Read My Spreadsheet" → AI maps lines → "Add These To My Plan" | Values become forecast items | help articles 709, 524 |
| Outputs | P&L, balance sheet, cash flow, break-even, ratio analysis, A/R, A/P, inventory, tax and funding reports. Monthly, quarterly or yearly; up to 7 years (Premium) or 10 (Professional) | "the Excel sheet won't include any formulas" | help article 199 ; https://upmetrics.co/pricing |
| Actuals | Actual tab → Add Actual Data → OAuth → map chart of accounts to forecast streams ("Exclude from Forecast", "Add New Stream"). "We only fetch Profit & Loss and balance sheet report data." Auto-sync on visit | Overlays actuals on charts and reports | https://help.upmetrics.co/article/287 ; article 289 |
| Scenarios | No scenario object. Add alternative streams and "Include or Exclude these streams via toggle" | — | help article 501 |
| Sharing | Up to 5 team members, unlimited guests, comments, versions, "Secret Unique Link" (Private / Public / Invite Only) | — | https://upmetrics.co/pricing ; help article 482 |
| AI features | Ask AI writing assistant (Summarize, Rephrase, Simplify, Translate; tone; audience); agents **Plan Analyst, Market Research, Financial Analyst** ("When am I reaching Breakeven?"), **Compliance Analyst**; AI industry research reports (Feb 2026); AI pitch deck; SWOT, Business Model Canvas, Lean Canvas with AI-suggested answers. AI can be switched off per company | — | help articles 527, 314, 293, 514 ; https://upmetrics.co/product-update/february-2026 |

### 4.3 15 Minute Plan

```
Step 1 Objective → 2 Business info → 3 Customer groups → 4 Products/services
 → 5 Success drivers & weaknesses → 6 Currency & initial investment
 → 7 Revenue, growth, cost % & language → register → pay (Stripe)
 → "Once you click Generate Plan, you will not be able to edit your inputs."
 → plan (Word export) + 5-year P&L ; "Talk To Plan" edits per section
```

| Step | What the user sees and does | What the product does | Source |
|---|---|---|---|
| Sign-up | Anonymous until after step 7; then Google or email, then Stripe | Answers saved in the browser while typing | https://15minuteplan.ai/form/register |
| Onboarding | 7 fixed steps (full question list in §8.2) | AI suggestion buttons on steps 3–6 ("Regenerate Suggestions") | https://15minuteplan.ai/form/objective and the following /form/ pages |
| Inputs | Expected first-year revenue (required), annual growth %, and 10 cost lines as % of revenue with defaults: "edit percentages or leave as is". Live totals: "Your First Year Total Cost is", "Net Profit is", "Net Profit Margin is" | Defaults are **fixed constants, not AI estimates** | https://15minuteplan.ai/form/finance |
| Generation | Narrative by GPT-4o mini (GPT-3.5 Turbo fallback). The industry section uses live web search, then summarisation, tagged "Sourced live data from the internet" with reference links | — | site code (inferred from the page scripts) |
| Outputs | First-year monthly P&L, 5-year annual P&L, initial-investment table. **No balance sheet, no cash flow, no DSCR or loan schedule**: the company's own SBA page marks these "No… Bring them from your accountant" | — | https://15minuteplan.ai/sba-loan-business-plan-template |
| Editing | An "EditFinance" panel for revenue, growth and cost %; "Talk To Plan" per section ("What would you like to change about this…", "in testing phase"). Going back to edit inputs costs one plan quota | — | site code; https://15minuteplan.ai/form/register |
| Actuals, scenarios, sharing | None. Saved under "My Plans" | — | — |
| Separate tool | Free "Business Loan Payment and DSCR Calculator", **not linked to the plan**: "calculator numbers do not transfer automatically" | — | https://15minuteplan.ai/loan-payment-dscr-calculator |

### 4.4 Venturekit (walked live, 2026-10-21)

```
1 "What's your business idea?"
2 "Where is your business located?" (pre-filled from IP: "Dhaka, Dhaka Division,
   Bangladesh") + language + currency
3 "What makes your business unique?" + AI "Ideas" chips + "More"
4 "What is your business name?" + AI name chips + "More"
5 "Just a few final details. You can change this later."
   AI "Concept" paragraph + 5 AI-written multiple-choice questions,
   defaults pre-ticked, one-line rationale, "Not sure", "Custom"
6 Sign up → plan + all financials generated in ~30 seconds
→ Financials: Overview / Financial Reports; side-panel editor; scenarios
```

| Step | What the user sees and does | What the product does | Source |
|---|---|---|---|
| Onboarding | Six dots, six screens, described above and in §8.2 | Location pre-filled from IP; AI chips; AI-written questions with pre-ticked defaults | live walk-through of https://venturekit.ai/en/business-plan/onboarding |
| Generation | Nothing financial is asked. "Within 30 seconds or so" | **All numbers are AI estimates** that the help centre tells you to review | https://nesslabs.com/venturekit-featured-tool ; https://help.venturekit.ai/en/articles/12955943-how-to-make-changes-to-your-financial-data |
| Editing the plan | Gear icon: Currency, Currency Format, Location, Business Summary. Changing the summary does not fully regenerate: "the core of the plan does not fully regenerate". For a big change, start a new plan | — | https://help.venturekit.ai/en/articles/10523663-how-to-change-the-information-in-your-business-plan |
| Building the model | Click a category, side panel opens. Add or delete categories under Revenue, Expenses, Financing, Dividends; "+Add Revenue Stream" with **"Generate ideas"** | — | https://help.venturekit.ai/en/articles/10214623-how-to-add-or-delete-categories-in-your-financial-tables |
| Outputs | "three-way financial statements": P&L, Cash Flow, Balance Sheet; taxes "automatically calculated and applied based on your location"; PDF only | — | https://venturekit.ai/en/forecast ; https://help.venturekit.ai/en/articles/10503971-adjusting-print-settings |
| Scenarios | From Scratch / Duplicate / Customize; each with its own start date and 2–6 year length; "Move Timeline, Keep Order" or "Move Period, Keep Dates". The selected scenario is what gets exported | — | https://help.venturekit.ai/en/articles/10968827-how-to-create-alternate-financial-scenarios |
| Actuals, cap table, DSCR | None found | — | — |
| AI features | "Assistant" ("An AI chatbot that knows your business inside and out"), feasibility studies by prompting it, market research with "weekly updates", pitch deck, Business Model Canvas, Radar | — | https://venturekit.ai/en/assistant ; https://help.venturekit.ai/en/articles/11632849-all-about-feasibility-studies |

### 4.5 Bizplanr

```
5 tabs (all fields required): About Business → Customers & Your Solution
 → Company Stage & Information → Funding Details → Ownership
 → "Generate a Business Plan" (OpenAI, gpt-4o by default) → PDF
 → to edit: "upgrade to Upmetrics AI" (draft is pushed into Upmetrics)
Separate free "AI Financial Model Generator": ~15 numeric fields → LLM returns
 statements and chart data as JSON
```

The free generator asks for **no financial numbers** except funds raised and funds sought (https://bizplanr.ai/create-business-plan). The separate financial-model tool (https://bizplanr.ai/tools/financial-model-generator) asks for: Business Name, Industry, Business Stage, Country, Currency, Forecast Period (Years), Primary Revenue Stream Type (Product / Service / Subscription), Average Price / Fee per Unit, Yearly Sales, Yearly Growth Rate (%), Fixed Yearly Expenses, Variable Cost per Unit, Marketing Budget, Other Expenses, Starting Capital / Assets (optional), Loans or External Funding (Yes/No). It promises "It links everything into a proper 3-statement model automatically". The site's script receives the statements and chart series as AI-returned JSON (`revenue_vs_expenses`, `net_profit_trend`, `cash_flow_trend`), which suggests **the LLM does the arithmetic** (inferred). Bizplanr's own dental sample plan (https://bizplanr.ai/business-plan-examples/dental) does not reconcile: startup costs are about $583.6k in the text but $675k in the table; P&L net profit differs from cash-flow net profit; the cash flow ends negative while the balance sheet shows positive cash.

### 4.6 ProjectionHub (no AI; for contrast)

```
Old SaaS (2012–15 Jun 2023), per the 2018 video guide:
 Signup → Add business → Choose business model → Add revenue (monthly or
 Google Sheet) → Assets → Liabilities → Investors → Reports → Scenarios (≤5)

Today: template page → email form → download .xlsx → watch video →
 fill "only the blue cells" → free expert review → (optional) $750 done-for-you
```

| Step | What the user does | What the product does | Source |
|---|---|---|---|
| Find template | Pick from 109 industry templates | — | https://www.projectionhub.com/pricing ; sitemap |
| Fill | Tabs: Financial Snapshot/At-A-Glance; Custom [Industry] Revenue Model; Expenses (first 3 months split out for startup costs); Staffing/Salaries (taxes, benefits, owner draw); General Assumptions (fixed assets, loans, investments, AR/AP/inventory); monthly and annual IS, CF, BS | Excel formulas compute "interest costs and asset depreciation, ensuring the balance sheet… balances" | https://www.projectionhub.com/post/common-troubleshooting-questions-about-projectionhub-templates ; https://www.projectionhub.com/financial-projection-template/dental-office |
| Learn | YouTube walkthrough with fixed chapters: Overview of Financial Outputs; Navigating Input Assumptions; Calculating Revenue Projections; Planning for Operating Expenses; Adding Employee Salaries & Owner Draw | — | https://youtu.be/9zUoQA6hPS4 (medical practice, 10 Jan 2024) |
| Industry ratios | (old SaaS) tick percent-of-sales lines, "Apply Industry Ratios"; (today) an Industry Data Tool from "IRS tax returns" for 50+ industries | Benchmarks fill expense % | https://blog.projectionhub.com/financial-projections-medical-practice/ ; https://www.projectionhub.com/data/industry-financial-data |
| Actuals | Budget vs Actual template: "use the Actuals Input tab to track your actual revenue performance which will generate an updated income statement to compare against your projected income statements" | — | https://www.projectionhub.com/financial-projection-template/budget-vs-actual |
| Human help | Free projection review; $750 fill-out; SBA pre-qualification $500 | — | https://www.projectionhub.com/pricing |

---

## 5. The concepts and data model

How each product structures a business, **in its own words**.

| Concept | PrometAI | Upmetrics | 15 Minute Plan | Venturekit | Bizplanr (free tools) | ProjectionHub |
|---|---|---|---|---|---|---|
| Top level | Business Plan; Entrepreneur Journey | Company → Business Profile; Business Plan; Finance Forecasting module | Plan (one quota slot) | Business Plan (one credit) | Plan | Template workbook (old SaaS: Business → Business Model per location) |
| Revenue | "Revenue Formation", "Revenue Calculations" by year, business line and quarter; top-down from TAM/SAM/SOM | **Revenue Streams** of 5 types: Unit Sales, Charge Per Service, Recurring Charges, Hourly Charges, Fixed Amount; grouped as groups → items | "Expected First Year Revenue" + "How much do you expect your revenue to grow each year?" | Revenue types: Unit Sales, Billable Hours, Recurring Charges, Revenue Only, Varying Amounts Over Time | Revenue stream type: Product / Service / Subscription | "Custom [Industry] Revenue Model" (e.g. patients, visits, services, % collected) |
| Direct costs | "COGS Formation", "COGS Calculations", per product, "scales with revenue" | **Cost of Sales**: General Costs, Revenue-specific Costs, Direct Personnel Costs (Direct Labor) | COGS as % of revenue (default 40%) | COGS | Variable Cost per Unit | Variable expenses as % of revenue |
| People | "SG&A Personnel" | **Personnel**: Direct / Indirect Labor; Individual Employee or Group of Employees; On-staff vs Contract Workers; **Burden Rate** | "Wages and Benefits" as % of revenue (default 6%) | Personnel (fixed, % of revenue, varying) | — | Staffing/Salaries incl. taxes, benefits, **Owner Draw** |
| Running costs | "SG&A Other", fixed vs variable | **Expenses**: Constant, Per Unit, Per Employee, % of Revenue, Varying/One-time | Marketing 5%, Rent 0%, G&A 1%, Utilities 0%, Other 1% (defaults) | Operating Expense | Fixed Yearly Expenses, Marketing Budget, Other Expenses | Fixed; Variable %; "Variable Expenses Tied to Inflation" |
| Assets | "CAPEX" | **Assets**: Long-term or Current; One-time / Recurring / Varying; useful life or "Forever (do not depreciate)" | "Initial Investment" items (not linked to statements); Depreciation as % of revenue (default 2%) | Capital Expense (current or long-term asset) | Starting Capital / Assets | Fixed assets: "Leasehold improvements", "Equipment", "Buildings" |
| Funding | "Loans/Borrowings/Interest"; "Anticipated Project Size" (equity) | **Funding**: Loan, Line of Credit, Other Financing (Borrowed), Owner's Contribution, Common Stock, Preferred Stock | Interest as % of revenue (default 0%) | Financing: Loan or Investment | Loans or External Funding (Yes/No) | Liabilities; Investors; Seller note (acquisition) |
| Payouts | — | **Dividends**: Direct Amount or % of Net Income | — | Dividends: one-time, repeating, % of net profit | — | Owner distributions |
| Tax | "profit after tax" shown; no rate input documented | **Taxes**: income tax (per-year rate), Sales Tax (renameable VAT/GST, filing frequency), tax on purchases reclaimable or not | Tax 20% of earnings before tax (default) | "automatically calculated… based on your location" | — | Built into template |
| Working capital | — | **Cashflow Assumptions**: Sales on credit %, Days to get paid, bad debt %, Purchases on credit %, Days to pay; **Inventory** per stream | — | — | — | AR/AP/inventory in General Assumptions |
| Opening position | — | **Starting Balances**: cash, A/R, assets, inventory, A/P, taxes payable, existing debt, paid-in capital, retained earnings | — | — | — | Existing Business template: up to 5 years of history |
| Time | Year 1–3, annual (quarterly revenue) | Financial year start, plan duration 1–10 years, monthly | Year 1 monthly, years 2–5 annual | Monthly; 2–6 years per scenario | 1–5 years | Year 1 monthly, 5 years |
| Scenarios | Stress test (±%), named scenarios | Include/exclude toggles | None | **Scenarios** (duplicate, customise, shift timeline) | None free | Duplicate the file (old SaaS: up to 5) |
| Actuals | Enterprise ERP only | **Actual** tab, QuickBooks Online / Xero | None | None | None | **Actuals Input** tab (BvA template) |

Sources for this table: §4 rows above; Upmetrics help articles 47–76, 249, 476 (https://help.upmetrics.co/article/47-forecasting-your-revenue-or-sales-streams and siblings); https://15minuteplan.ai/form/finance; https://help.venturekit.ai/en/articles/10214623-how-to-add-or-delete-categories-in-your-financial-tables; https://bizplanr.ai/tools/financial-model-generator; https://prometai.app/blueprint.

**Observation.** Upmetrics and Venturekit use almost the same revenue taxonomy as LivePlan (unit sales, billable hours/service, recurring, revenue only, varying). That is the de facto standard non-finance founders now expect. A hospital founder does not fit any of these types: a bed-day is neither a "unit sale" nor "recurring". Only ProjectionHub writes an **industry-specific revenue model** per template.

---

## 6. Formulas and calculation logic

What each product **documents** about how it calculates. Where nothing is documented, it says so.

### 6.1 PrometAI

PrometAI's formulas are in educational "Blueprint" articles. **None says this is what the engine runs.**

| # | Formula (PrometAI wording) | Source |
|---|---|---|
| P1 | "Revenue = Units Sold × Price per Unit." | https://prometai.app/blueprint/revenue-calculations |
| P2 | Subscription revenue per month = subscribers × weekly fee × 4 weeks. Worked bakery example: 10,000 × $5 + 15,000 × $3 + 500 × $20 × 4 + $10,000 = $145,000 a month | same |
| P3 | "Total Revenue - Cost of Goods Sold (COGS) = Gross Profit"; "Gross Profit - Operating Expenses = Operating Income"; "Operating Income + Other Income - Other Expenses = Net Profit" | https://prometai.app/blueprint/income-statement |
| P4 | "Interest Expense = Outstanding Principal × Interest Rate × Time." Example: $1.5M at 6.5% = $97,500 a year | https://prometai.app/blueprint/loans-borrowings-and-interest-expenses |
| P5 | "Terminal Value = (Final Year Cash Flow × (1 + LTGR)) / (Discount Rate − LTGR)." LTGR = long-term growth rate, "often falls between 1% and 5%" | https://prometai.app/blueprint/long-term-growth-rate |
| P6 | Startup cost of capital (build-up): industry base rate + illiquidity premium, then **multiplied by the survival rate**, e.g. "7.5% (15% * 50%)" | https://prometai.app/blueprint/cost-of-capital-methodology |
| P7 | Valuation methods named: "DCF, Multiples, and Residual Value"; the DCF, Multiples and Asset-based pages are marked "TBA" | https://prometai.app/faq ; https://prometai.app/blueprint |
| P8 | Hospital template value haircut: "$4,959k → $2,479k after startup risk" (a 50% survival haircut on value) | https://prometai.app/business-plan-templates/hospital-business-plan |

**An error to avoid (P6).** Multiplying the discount rate by a survival probability *lowers* the rate for a riskier company, so it raises the value. That is backwards. Survival risk should cut the **value** (as the hospital template in P8 does), or raise the rate. PrometAI's docs and its templates disagree with each other.

**Not documented:** growth formulas, churn, depreciation method, tax-rate logic, working capital, loan amortisation, break-even, DCF mechanics, scenario mechanics, the SG&A scaling the blog says the engine "handles".

### 6.2 Upmetrics (the most documented)

| # | Formula or rule (Upmetrics wording) | Source |
|---|---|---|
| U1 | Unit Sales revenue: "enter the number of units you expect to sell, along with the price for each" → revenue = units × price | https://help.upmetrics.co/article/47-forecasting-your-revenue-or-sales-streams |
| U2 | Charge Per Service: "number of customers ... along with the service charges for each" → revenue = customers × charge | same |
| U3 | Hourly Charges: hours × "per-hour pricing" | same |
| U4 | Volume or price as **Constant Amount** with "percentage change over time" (+/-), or **Varying Amounts Over Time**. Whether the % compounds, and per which period, is **not documented** | help articles 48, 50, 483 |
| U5 | Refund rate and sales-tax rate per stream; start and end period | help articles 48, 52, 299 |
| U6 | **Churn:** "Enter the percentage of customers you expect to cancel their subscriptions during each renewal period." "Churn is calculated using the customers you have at the beginning of the period before new signups are added." Example: 5 of 100 cancel = 5%. Renewal period "monthly, quarterly, every six months, or another available interval". Plus One-time Setup Fee | https://help.upmetrics.co/article/51-forecasting-recurring-charges |
| U7 | "Gross Margin = Revenue – Cost of Sales" | help article 53 |
| U8 | Cost of Sales methods: Constant, **Per Unit**, **Per Employee**, **% of Overall Revenue**, **% of Other Cost of Sales**, One-time/Varying | help article 53 |
| U9 | Group of Employees: cost = FTE count × one employee's salary; "expected salary increase" monthly or yearly | help articles 66–68 |
| U10 | **Burden Rate**: "tax and benefits percentage, also known as the Burden Rate", applied to on-staff employees only, not contract workers → payroll cost = salary × (1 + burden %) | same |
| U11 | Direct Labor goes to Cost of Sales; Indirect Labor goes to operating expenses | same |
| U12 | **Inventory:** "End of Month Inventory: Starting Inventory (including starting balance inventory) − (Used Inventory) + (Purchased Inventory)". Reorder: "either the amount you need to cover your current sales or the minimum purchase amount you specified, whichever is larger". "Any starting balance inventory will be used first" | help article 49 |
| U13 | **Depreciation**, straight-line only in examples: "($21,500 – $0) / 20 years = $1075 annual depreciation". Useful-life table: computers 5, autos 8, fencing 20 years. "Forever (do not depreciate)" option | help articles 71, 72 |
| U14 | Loans: amount, term (months), receive date, interest rate, interest start date, repayment method ("calculated repayments, fixed payments, or adjustments over time"), repayment start date (grace). The **amortisation formula is not documented** | help articles 56, 58 |
| U15 | Deferred, interest-only and balloon loans: use **Other Financing (Borrowed)** with manual "Amount Received" and "Amount Repaid"; interest is computed automatically and will "continue accruing during the deferred payment period" | help articles 58–62 |
| U16 | Debt due within 12 months is "Short-Term Debt", otherwise "Long-Term Debt"; only interest hits the P&L | same |
| U17 | Convertible note: an Other Financing loan repaid in the conversion month with "outstanding principal plus applicable interest", plus an investment entry of the same amount. **No SAFE, no cap table** | help article 63 |
| U18 | Income tax: one rate or "a different rate for each year"; "Enter 0 for a year ... offset by a loss carryforward". Automatic loss carry-forward is **not documented** | help article 74 |
| U19 | Sales tax (VAT/GST): multiple rates; filing Monthly / Two-monthly / Quarterly / Annually with timing ("Two months after quarter ends"); tax on purchases "I reclaim it on my return" or "it stays in my costs" | same |
| U20 | Receivables and payables: "Sales on credit" %, "Days to get paid", "Average bad debt percentage"; "Purchases on credit" %, "Days to pay"; global or per stream | help article 76 |
| U21 | Dividends: Direct Amount or % of Net Income; they "reduce earnings when calculating Retained Earnings" | help article 57 |
| U22 | Starting balances must satisfy "Assets = Liabilities + Equity" | help article 476 |
| U23 | **Break-even:** "Break-Even Quantity = Fixed Cost / (Selling Price per Unit- Variable Cost per Unit)". Example $1000/($50−$10) = 25 | https://help.upmetrics.co/article/229-how-to-add-break-even-analysis-to-your-business-plan |
| U24 | Current ratio = current assets / current liabilities; Quick = (current assets − inventory) / current liabilities; Current Liabilities = AP + Short Term Debt + Income Tax Payable + Sales Tax Payable | https://help.upmetrics.co/article/520-understanding-the-ratio-analysis-report |
| U25 | Interest Coverage Ratio: "EBIT / Interest Expenses(Interest On Loan)" | same |
| U26 | **Debt Service Coverage Ratio: "EBIT / Amount Repaid of Loan"** | same |
| U27 | **Cash Flow Margin: "(Net Operating Cash / Net Income) * 100"** | same |
| U28 | Debt to EBITDA: "Total Liabilities / EBITDA"; ROCE = EBIT / (Total Assets − Current Liabilities); ROE on average equity | same |

**Two documented formulas are wrong by banking convention.**
- **U26 DSCR.** Banks use *cash available for debt service* (roughly EBITDA, or net operating income) divided by **principal + interest**. Upmetrics uses EBIT (after depreciation, so too low) divided by **principal only** (so the denominator is too low). The errors partly cancel and partly don't. A bank officer will recompute it and get a different number. Compare ProjectionHub's correct definition in §6.6.
- **U27 Cash Flow Margin.** The usual definition is operating cash flow ÷ **revenue**. Upmetrics divides by net income, which is a cash-conversion ratio under the wrong name.

**Not documented:** loan amortisation formula, line-of-credit draw logic, how bad debt reaches the P&L, payroll-tax caps, direct or indirect cash-flow method, the compounding rule for growth, and a full subscription roll-forward (opening customers − churn + new = closing).

### 6.3 15 Minute Plan

**The company documents no formulas.** Everything below is **inferred** from its sample plan ("May's Diner") and its finance-step code.

| # | Rule (inferred) | Evidence |
|---|---|---|
| F1 | Every cost line = % of revenue, including wages, rent, depreciation and interest | Finance step: "Enter Yearly Business Operations Cost (edit percentages or leave as is)"; sample wages are 6% of revenue every month |
| F2 | Default percentages: COGS 40, Wages 6, Marketing 5, Rent 0, G&A 1, Depreciation 2, Utilities 0, Other 1, Interest 0, Tax 20 | https://15minuteplan.ai/form/finance (form defaults) |
| F3 | Tax = 20% × earnings before tax, monthly | sample plan |
| F4 | Year N+1 revenue = Year N revenue × (1 + growth %). Sample at 15%: 1,000,000 → 1,150,000 → 1,322,500 | sample plan |
| F5 | Year 1 monthly split is a geometric ramp: each month ≈ 8.88% above the last, so January ≈ annual ÷ 20 and December ≈ 2.55 × January; the 12 months sum to the annual figure. Sample: Jan 50,000, Dec 127,499 | sample plan (our arithmetic: (1.0888¹² − 1) / 0.0888 ≈ 20) |
| F6 | The "Initial Investment" table does **not** flow into any statement; depreciation is not linked to it; interest is not linked to any loan | sample plan |

The company's own SBA page admits the gaps: balance sheet and cash flow "No… Bring them from your accountant or bookkeeping software"; DSCR or loan schedule "No… 'Interest expense' is a cost line you enter as a percent, not a loan schedule" (https://15minuteplan.ai/sba-loan-business-plan-template).

Its separate **DSCR calculator** is better documented than its plan (https://15minuteplan.ai/loan-payment-dscr-calculator):
- Inputs: loan amount, APR, term (≤360 months), interest-only months (0–24), other debt, operating cash flow (EBITDA), target DSCR (1.10 / 1.25 / custom), a stress test sales drop of 0–50%, revenue, and the share of lost sales that reaches cash flow.
- Outputs: amortised payment, annual debt service, DSCR, **the largest loan at the target DSCR**, stressed DSCR, and comparisons at 5, 7 and 10 years.
- It cites an SBA 7(a) Small minimum of 1.10 (Procedural Notice 5000-876777, effective 2026-03-01; UNVERIFIED by us against SBA) and says 1.25 is "a rule of thumb … not an SBA rule".
- "A high DSCR is not an approval." "The numbers you type stay in your browser."

### 6.4 Venturekit

**Nothing is documented** beyond the input structure: revenue grows from the first month's value at a growth rate; recurring charges have churn; costs can be fixed, % of revenue or varying; loans carry interest; dividends can be % of net profit; tax is "based on your location" (https://venturekit.ai/en/forecast; https://help.venturekit.ai/en/articles/10214623-how-to-add-or-delete-categories-in-your-financial-tables). The compounding rule, amortisation, depreciation method, payroll burden, tax rates by country and working capital are all undocumented. Users report that later months cannot be edited individually except in the "Varying Amounts Over Time" type, which has an "Apply Values Right" fill (https://help.venturekit.ai/en/articles/13337015-how-to-set-up-financial-data-for-a-seasonal-business; Upmetrics' competitor review https://upmetrics.co/tools/venturekit, biased).

### 6.5 Bizplanr

**Nothing is documented.** The free financial-model tool appears to let the LLM compute the statements (inferred from AI-returned JSON chart data), and the showcase dental plan's three statements do not agree with each other (§4.5).

### 6.6 ProjectionHub (blog-documented, lender-oriented)

| # | Formula or rule (ProjectionHub wording) | Source |
|---|---|---|
| H1 | **DSCR** = net operating income ÷ total debt service. NOI: "the income generated by the business after operating expenses are deducted, but before taxes and interest". Debt service: "the total amount of debt payments (both principal and interest) due within a given period, usually one year". "Most SBA lenders want to see a DSCR of at least 1.25 to 1." Examples $100k/$80k = 1.25; $230k/$90k ≈ 2.56 | https://www.projectionhub.com/post/understanding-the-debt-service-coverage-ratio-dscr-for-your-sba-loan (12 Dec 2024) |
| H2 | **Forward DSCR** for a new loan: NOI ÷ "what your debt service will be once you have the SBA loan". Worked example $1M, 10 years, 8%: DSCR 1.91 in year 1 dropping below 1.25 in years 2–3 | https://projectionhub.com/post/cash-flow-requirements-for-an-sba-loan (17 Jan 2023) |
| H3 | **Break-even**: "take your sales price minus your cost to produce to come up with your Gross Profit per unit… Take your total overhead divided by your gross profit per unit… number of units or billable hours you need to sell each month to breakeven" | https://blog.projectionhub.com/financial-projection-basics-2-why-create-financial-projections/ |
| H4 | Break-even point is where "income exceeds your expenses including interest" | https://www.projectionhub.com/post/how-to-prepare-realistic-financial-projections-for-startups (6 May 2022) |
| H5 | Revenue bottom-up: "forecast sales orders then multiply… by the average planned price"; detail monthly in year 1, quarterly in years 2–3, annual in years 4–5 | same |
| H6 | Three expense types: fixed; variable as a "percentage of revenue"; "Variable Expenses Tied to Inflation… increasing maybe 2 to 3% each year" | https://blog.projectionhub.com/3-types-expenses-business/ |
| H7 | Vet clinic revenue = average annual spend per pet ($183 blended) × active customers; capacity "2 to 2.5 exam rooms per veterinarian"; working-capital reserve = 6 months of operating costs | https://www.projectionhub.com/post/opening-a-profitable-vet-clinic-numbers-you-need-to-know |
| H8 | Medical revenue drivers on template pages: patient visits from "capacity and marketing efforts"; collections = fees × "what percentage of fees will be successfully collected to account for things like insurance billing" | https://www.projectionhub.com/financial-projection-template/chiropractor-practice ; /urgent-care ; /pediatric-care |
| H9 | Home health revenue = patients × "what percent of patients require each service" × "the hourly rate per service provider" × "how many hours per week on average" | https://www.projectionhub.com/financial-projection-template/home-healthcare |
| H10 | Residential care revenue = rooms per category × average price per month × occupancy, with "estimated capacity growth month over month until you reach near capacity" | https://www.projectionhub.com/financial-projection-template/nursing-home-and-assisted-living |
| H11 | SBA acquisition: 90% SBA loan + 5% seller note on full standby + 5% buyer equity; 10-year term; DSCR ≥ 1.25 | https://www.projectionhub.com/post/guide-to-seller-notes-and-sba-loans-for-buying-a-business (13 Jan 2023) |
| H12 | Medical practice valuation: DCF at 10% discount and 4% growth, P/E 7, "two to six times" annual profits. **Its worked terminal-value arithmetic is wrong** | https://www.projectionhub.com/post/how-to-value-a-medical-practice |
| H13 | Old SaaS: grow or decline a line by a % over N months; "Apply Industry Ratios" to percent-of-sales lines | https://blog.projectionhub.com/use-formulas-project-expenses-revenue/ |

**Not documented:** payroll-tax rates, the amortisation method, global DSCR (business + owner's personal cash flow), owner-salary add-backs, and which ratios the "At-A-Glance" tab shows.

### 6.7 The DSCR problem in one table

| Product | DSCR numerator | DSCR denominator | Correct by bank convention? |
|---|---|---|---|
| Upmetrics | EBIT | Principal repaid | **No** (both sides) |
| ProjectionHub | NOI (after opex, before tax and interest) | Principal + interest | Yes |
| 15 Minute Plan calculator | Operating cash flow (EBITDA) entered by user | Annual debt service (amortised) | Yes, but separate from the plan |
| PrometAI, Venturekit, Bizplanr | — | — | Not offered |

Finioo's plan already says DSCR must be computed "under a stated definition". This table is the evidence for why: the market leader in this category gets it wrong.

---

## 7. Templates and industries (healthcare focus)

### 7.1 Counts

| Product | Library | Healthcare count | Healthcare items |
|---|---|---|---|
| PrometAI | About 108 templates in 17 categories (https://prometai.app/business-plan-templates) | **5** in "Health & Medical" | Dental, Home Health Care, **Hospital**, Medical Spa, Pharmacy; plus Veterinary Clinic, Wellness Center |
| Upmetrics | 343 /template/ pages in the sitemap (marketing says "400+"), 24 categories (https://upmetrics.co/template-sitemap.xml) | **37** in "Medical & Health Care" incl. fitness and CBD; about 28 truly medical | Medical practice, urgent care, **hospital**, dental, chiropractic, optometrist, physical therapy, counselling practice, rehab centre, pharmacy, apothecary, **telemedicine**, **medical lab**, mobile phlebotomy, home health, non-medical home care, assisted living, senior day care, sober living, medical billing, medical transport, medical equipment manufacturing, med spa, IV hydration, health coaching, wellness centre, vet clinic (https://upmetrics.co/sample-business-plans/medical-and-health-care) |
| 15 Minute Plan | No library; free-text business type; one example plan (a diner) | **0** | — |
| Venturekit | No public library; about 12 "customer stories" | **0** templates (one massage therapy story) | Generative instead: the clinic test produced clinic-specific questions (§8.2) |
| Bizplanr | 320 samples, 23 categories (https://bizplanr.ai/business-plan-examples) | **14** in "Medical & Health Care" | Dental, home health care, IV hydration, med spa, mobile phlebotomy, pharmacy, plus beauty and fitness. **No clinic, hospital or medical practice** |
| ProjectionHub | 109 Excel templates | About **10 medical + 5 fitness/adjacent** | Medical Office, Urgent Care, Chiropractor, Dental, Pediatric, Optometrist, Dermatologist, Home Healthcare, Nursing Home & Assisted Living, Med Spa; plus Gym, Spa, Veterinary Clinic, Veterinary Urgent Care, Non-Emergency Medical Transport, Biotechnology (https://www.projectionhub.com/template-category/healthcare-financial-projection-templates) |

### 7.2 What the healthcare templates actually contain

**PrometAI "Meridian General Hospital"** (https://prometai.app/business-plan-templates/hospital-business-plan). Revenue $1,596k in year 1 rising to $3,661k in year 3; mix in year 3: emergency 40%, surgery 25%, diagnostics 20%, other 15%; raise $4,084k, of which $4,080k is construction and equipment; year-3 gross margin 45%, EBITDA 27%, profit after tax $437k; TAM "$1.33 trillion". It has good **qualitative** content (payer mix, "billed charges are not collected revenue", denied claims, accreditation, staffing scarcity, phased department opening). It has **no beds, no occupancy, no patient volumes and no prices**. A full-service hospital earning $1.6M a year is not plausible. The numbers are a generic template wearing a hospital label.

**PrometAI dental and pharmacy.** Dental: investment $319k, revenue $206k → $498k; capacity described as "chairs, dentists, and working hours" but with no numbers. Pharmacy: streams named (prescriptions, compounding, screenings, telepharmacy) with no split (https://prometai.app/business-plan-templates/dental-business-plan ; /pharmacy-business-plan).

**Upmetrics and Bizplanr samples** are narrative plans. Bizplanr's dental sample is the most numeric: startup costs, Year 1 monthly projections, 3-year P&L with EBITDA, balance sheet, cash flow, break-even **in visits per year**, ratios and a 10-year SBA 7(a) amortisation table ($525k at about 11%). But, as noted in §4.5, its statements contradict each other.

**ProjectionHub** is the only one whose healthcare templates use **operational drivers**:

| Template | Revenue drivers it names | Source |
|---|---|---|
| Medical Office | Patient consultations, procedures, diagnostics; "Adjust fee structures, insurance reimbursements"; "a number of active patients all utilizing various services" | https://www.projectionhub.com/financial-projection-template/medical-office |
| Urgent Care | "expected patient traffic, influenced by location, service demand, and operational capacity"; "insurance reimbursement based on the typical percentage of fee collected"; ancillary labs, x-rays, medication | /urgent-care (page also has a "Tailored for fintech startups" copy error and Lorem ipsum) |
| Chiropractor | Patient visits from "capacity and marketing efforts"; membership-plan patients; % of fees collected | /chiropractor-practice |
| Dermatologist | Return visits ("how often those patients will return"), price and frequency per service, "expected insurance reimbursement rates for each service, accounting for different insurance providers and plans", adding treatment rooms or locations | /dermatologist |
| Home Healthcare | Patients × % needing each service × hourly rate × hours per week | /home-healthcare |
| Nursing Home & Assisted Living | Room categories × rooms × monthly price; monthly occupancy ramp to near capacity | /nursing-home-and-assisted-living |
| Pediatric, Optometrist | Visits, add-ons, memberships, eyewear sales, % collected | /pediatric-care ; /optometrist-eye-doctor |

**Gap across all six:** nobody models a hospital from **beds × occupancy × length of stay**, outpatient visits per doctor, operating-theatre cases, diagnostic tests per patient, **payer mix** (cash, insurance, corporate, government) with a different collection rate per payer, or **phased commissioning** of a building. ProjectionHub's "capacity × ramp × % collected" pattern is the closest, and it is designed for a US clinic, not a 250-bed Bangladeshi hospital. No product offers BDT confirmed on screen, Bengali, or Bangladeshi tax.

---

## 8. What Finioo should copy, what to avoid, and why

### 8.1 Comparison: where the AI generators are weak

| Capability | PrometAI | Upmetrics | 15 Minute Plan | Venturekit | Bizplanr (free) | ProjectionHub |
|---|---|---|---|---|---|---|
| Linked three statements | Yes (since v4.3.2) | **Yes** | **No** (P&L only) | Yes (users report P&L and balance sheet not matching inputs) | Claimed; LLM-computed; sample does not reconcile | Yes (Excel) |
| Numbers from a deterministic engine | Unclear; assumptions failed to propagate (AppSumo review) | Yes | Yes, but trivial (% of revenue) | Engine after AI-guessed inputs | **No** (inferred) | Yes |
| Monthly detail | No (annual, 3 years) | Yes (1–10 years) | Year 1 only | Yes | No | Year 1 monthly |
| Driver-based revenue (price × volume, churn) | Units × price in docs; top-down TAM in product | Yes (5 types, churn) | **No** (one revenue number + growth) | Yes (5 types, churn) | Price × units in the separate tool | Yes, industry-specific |
| Headcount and payroll burden | "SG&A Personnel", no formula | Yes (burden rate, FTE groups) | **No** (wages % of revenue) | Personnel, no burden documented | No | Yes (taxes, benefits, owner draw) |
| Loan schedule with grace period | Interest = P × r × t only | Yes (amortisation undocumented; grace via repayment start) | **No** | Loan with interest, undocumented | No | Yes |
| **Actuals / plan vs actual** | Enterprise custom only | **Yes** (QuickBooks Online / Xero; P&L and BS only) | No | No | No | Manual BvA template |
| Scenarios | Stress ± % | Toggles only | No | **Yes**, proper scenarios | No | Duplicate file |
| **DSCR** | No | Yes, **wrong formula** | Separate calculator only | No | No | Yes (blog; acquisition template UNVERIFIED) |
| **SAFE / cap table** | No (term-sheet template only) | No (convertible note as two entries) | No | No | No | No |
| Valuation | DCF, multiples (docs "TBA", one formula wrong) | No | No | No | No | Blog only |
| Excel export with formulas | No Excel | Excel **without formulas** | No (Word) | No (PDF) | No | Native Excel |
| Formulas documented | Educational only, partly wrong | **Mostly** | No | No | No | Blog |
| Source or rationale for AI numbers | No | No (only "Worth a look" flags) | No (fixed defaults) | **One-line rationale** for qualitative defaults only | No | IRS-based industry ratios |
| Hospital drivers (beds, occupancy, payer mix) | No | No | No | No | No | No (closest: nursing home rooms × occupancy) |
| BDT / Bengali | Currency "others" (BDT UNVERIFIED) | 100+ currency formats; 95+ content languages (Bengali UNVERIFIED) | 16 languages, no Bengali | ~11 currencies seen, no BDT | 17 currencies, no BDT; English only | No |

**The five weaknesses, in plain words.**
1. **Thin financials.** Three of five generators either have no balance sheet and cash flow (15 Minute Plan) or produce statements users say don't tie to their inputs (Venturekit, Bizplanr's sample). Reviews make the financials the number-one complaint everywhere. Only Upmetrics has a real engine, and it is a LivePlan-style engine with an AI front end, not something new.
2. **No actuals.** Only Upmetrics connects to bookkeeping, and only for P&L and balance sheet. The generators treat the plan as a document you produce once, so there is no monthly loop and no reason to keep paying, which is why their billing complaints are about unwanted renewals.
3. **No SAFE or cap table.** Not one product models a SAFE, a priced round, dilution or an option pool. A SaaS founder raising money gets a "funding request" paragraph and an equity line.
4. **No correct DSCR inside the plan.** Banks decide on DSCR. Upmetrics' formula is wrong, 15 Minute Plan's correct calculator is disconnected from the plan, and the others don't have one. ProjectionHub explains DSCR best but sells a spreadsheet and humans.
5. **No provenance for AI numbers.** When the AI fills a number, none of them says where it came from, how confident it is, or what range is reasonable. Venturekit gives a one-line rationale, but only for qualitative choices. This is exactly where Finioo's "research and propose with source, range and date" fits.

### 8.2 What their question flows teach Finioo's interview

#### The exact question flows, side by side

**15 Minute Plan (7 steps, exact labels, from the form pages https://15minuteplan.ai/form/objective → /business-info → /customer-group → /product-and-service → /success-drivers → /investment-items → /finance)**
1. "Is this an existing or an upcoming business?" · "What will you use this business plan for?" (investors; banks; self-learning; school project; workplace project; "non-financial institution for approval (e.g. getting visa approval, franchise approval, tenant approval)"; other)
2. "Answer these questions as if you were speaking to a person": "Your business name" · "Your business description" (e.g. "hotel / restaurant / online clothing store") · "Number of employees" · "Do you offer a product or service?" · "How can customers get your product or service?" (online / physical / both) · "Where do you serve your customers?"
3. Customer Groups 1–3: description + income level (low / medium / high); AI pre-filled, "Regenerate Suggestions"
4. Products/Services 1–5: name + description; AI suggestions
5. Success Drivers 1–3 and Weaknesses 1–3; AI suggestions
6. "Select plan currency" · "Total Initial Investment" · "What will you spend your initial investment on?" (up to 10 items; AI suggestions; must sum to the total)
7. "Expected First Year Revenue" · "How much do you expect your revenue to grow each year?" · "Enter Yearly Business Operations Cost (edit percentages or leave as is)" · "Select plan language"; live Net Profit and margin

**Bizplanr (5 tabs, all required, from https://bizplanr.ai/create-business-plan)**
1. "Business Name" · "Write something about your business idea" · "I am" (starting a business / running my own / incubator / partner / consultant / plan writer / accountant / educator / student / other)
2. "What products or services do you offer?" · "Who are your target customers?" · "Where do you serve your customers?"
3. Industry (22 options incl. "Medical & Health Care") · "Company Stage" (Discover → Exit) · "Is this company currently in operation?" · "Company Type" · "No. of Employees"
4. "What is your current funding situation?" · "Last funding round" · "Total funds raised" · "Looking for additional funds…?" · "How much funds are you seeking?" · "What is the purpose of the business planning?"
5. Name, email, currency (17, no BDT), country → Generate

**Venturekit (6 screens, observed live)**
1. "What's your business idea?"
2. "Where is your business located?" (IP pre-fill) + language + currency
3. "What makes your business unique?" (AI chips + "More"; minimum 5 characters; no skip)
4. "What is your business name?" (AI name chips, localised: "DhakaWell Medics")
5. "Just a few final details. You can change this later." AI "Concept" paragraph, then 5 AI-written multiple-choice questions for *this* business. For the clinic: "Where should CareNest Clinic operate?", "What services should the clinic emphasize?", "How should CareNest Clinic be positioned?", "How should patients access care?", "What operating style should the clinic use?" Each has pre-ticked defaults, a rationale ("A local Dhaka clinic is the most reasonable starting point because it keeps operations simple and focused before expanding later."), **"Not sure"** and **"Custom"**
6. Sign up

**PrometAI (1 screen)**: Company Name → Country → Language → High-Level Description → Anticipated Project Size → (optional: currency, number format, design; optional since Sep 2026: stage, purpose, tone, differentiation). GICS industry has **"Find the best matches"**.

**Upmetrics (profile-first)**: name → one free-text box + files + website → AI "Here's what I found" (Identity / What you do / Team & products / Strategy / Operations) → choose goal → per forecast section, a plain question ("What does your business sell?", "What does it cost to run the business?", "Who does the work?", "How is the business funded?") → AI draft → edit → add; or "I'd rather set it up myself".

**ProjectionHub (Excel order)**: business info → business model → revenue drivers → startup costs (first 3 months) → staff and owner draw → fixed assets, loans, investment, AR/AP/inventory → outputs.

#### Lessons on question ORDER

| # | Lesson | Evidence | What Finioo does |
|---|---|---|---|
| O1 | **Ask the purpose first.** "What will you use this plan for?" changes everything downstream: a bank wants DSCR and collateral, an investor wants runway and ownership | 15 Minute Plan Q1; Bizplanr tab 4; Upmetrics "Purpose, Audience" before the outline | Question 1 or 2: "Who will see this: a bank, investors, your partners, or just you?" It sets the key metric for value-of-information ordering (runway for investors, minimum DSCR for banks) |
| O2 | **New or existing business early.** It decides whether opening balances and history are needed | 15 Minute Plan Q1; Bizplanr "currently in operation?"; ProjectionHub Existing Business template | Ask in the first five. Existing → offer upload of last year's accounts to pre-fill |
| O3 | **One free-text "describe it" beats 40 fields.** Then extract a profile and show "Here's what I found" for confirmation | Upmetrics 2026 rebuild ("no forms with 40 fields"); Venturekit Q1 | Start with "Tell me about the business in a few sentences, or upload a deck." Show extracted facts as cards to confirm |
| O4 | **Location before money.** It sets currency, tax pack, language and local benchmarks; pre-fill it | Venturekit Q2 with IP pre-fill ("Dhaka, Dhaka Division, Bangladesh") | Pre-fill country from the browser; it selects BDT, the Bangladesh tax-estimate pack and local benchmarks |
| O5 | **Qualitative before quantitative, but not for long.** Everyone asks idea → customers → products before numbers. 15 Minute Plan puts the only hard number (first-year revenue) at step 7 | 15 Minute Plan, Bizplanr, Venturekit | Keep the warm-up to the 5 universal questions, then go straight to the numbers with the highest value of information (Finioo plan: runway after 3 answers, funding need after 5) |
| O6 | **Ask per model section with a plain question, not per field.** "Who does the work?" is better than "Enter headcount, salary, burden rate" | Upmetrics "Draft my team" prompts | Use these four plain section questions as interview node prompts, with Bangla versions |
| O7 | **Do not lock inputs after generation.** 15 Minute Plan: "Once you click Generate Plan, you will not be able to edit your inputs"; editing costs a quota. Venturekit: changing the summary does not regenerate the core | https://15minuteplan.ai/form/register ; Venturekit help | The interview is resumable at any time and every answer is an ordinary editable input |
| O8 | **Show the consequence live while they answer.** 15 Minute Plan shows "Net Profit is… Net Profit Margin is…" as the user types costs | /form/finance | Show runway, funding need or minimum DSCR updating after each answer: this is the aha |
| O9 | **Generate-first needs an optional control step.** PrometAI users complained of "limited upfront control"; the vendor added an optional pre-generation step but kept generate-first as the default | AppSumo reviews | Offer "You decide the rest" (bulk propose) as the generate-first path, and the interview as the controlled path. Both produce the same editable model |
| O10 | **Upload as an answer.** Website URL, deck, prior plan and Excel all pre-fill the profile | Upmetrics setup and Excel import | Already Finioo D-7. Confirms it is now expected at $14/month |

#### Lessons on "I don't know" handling

| # | Pattern | Who | Good or bad | Finioo rule |
|---|---|---|---|---|
| D1 | **Pre-ticked default + one-line rationale + "Not sure" + "Custom"** | Venturekit step 5 | **The best pattern found.** The founder sees what the AI would assume and why, and can reject it in one click | Use it for every proposed value, and add what Venturekit lacks: a **source, a range and a date** for numbers |
| D2 | AI suggestion chips with "More" / "Regenerate Suggestions" | Venturekit (uniqueness, name), 15 Minute Plan (customers, products, drivers, investment items) | Good for text, removes the blank page | Use chips for qualitative answers (service lines, positioning). For numbers, chips should be benchmark values with labels ("typical Dhaka 100-bed: 65% occupancy, source…") |
| D3 | Defaults shown inline with "edit percentages or leave as is" | 15 Minute Plan finance step | **Bad as built**: the defaults are fixed constants (COGS 40%, tax 20%) for every business on earth, with no source, and they silently become "your" numbers | Defaults must be industry- and country-specific, cited, and marked "estimate" until the founder confirms |
| D4 | "Find the best matches" button for a hard classification | PrometAI GICS | Good for taxonomy questions the founder can't answer | Use for "which template / which service lines" from the description |
| D5 | "I'd rather set it up myself" escape from the AI draft | Upmetrics every section | Good: respects experts | Always offer a manual path next to "propose for me" |
| D6 | "Skip anything you'd rather answer later"; "You don't need to complete every field" + completion meter | Upmetrics | Good | Finioo's "decide later" plus readiness meter L1 → L3 |
| D7 | "Worth a look" flags on suspicious AI or user numbers ("flat the whole time", "grows faster than it seems to") | Upmetrics Sep 2026 | Good, low-noise wording: "Not errors, just a prompt to double-check" | Copy the tone for Finioo's ~25 detectors |
| D8 | AI invents every number with no question asked | Venturekit, PrometAI, Bizplanr | **Bad**: produces the "far off figures" and "basic estimates without much logic" complaints | Never generate a number without provenance; prefer one proxy question ("How many beds?") over an invented total |
| D9 | Regeneration overwrites founder numbers | PrometAI | **Bad**, and a trust-killer. The vendor's fix: "once you have entered or approved a number, PrometAI treats it as yours" | Hard rule: a founder-confirmed value is never changed by AI regeneration or bulk propose, only by an explicit founder instruction |
| D10 | Required fields with no skip ("Minimum 5 characters"; Bizplanr all fields required) | Venturekit step 3, Bizplanr | Bad: forces fake answers | "I don't know" is always a valid answer |
| D11 | Abbreviations and jargon | PrometAI ("all the abbreviations used") | Bad for non-finance founders | Plain labels with a one-line explanation; finance term in brackets |

#### The interview pattern Finioo should ship, in one picture

```
Question (plain words, English/Bangla)                 e.g. "How many beds in phase 1?"
  ├─ Answer with a number ──────────────► value (source: founder)
  ├─ Upload / "it's in my deck" ────────► value (source: deck p.4)
  └─ "I don't know" ─► three offers (Venturekit D1 + Finioo's plan):
        1. Use a typical value: 100 beds  [range 50–200, source, date]  ✓ pre-ticked
           "Why: most first-phase private hospitals in Dhaka open 50–150 beds…"
        2. Answer a simpler question:  "Roughly how big is the land/building?"
        3. Decide later  → stays on the "to confirm" list, marked estimate
  then: live update of funding need / minimum DSCR / runway (15 Minute Plan O8)
  and:  never overwritten by AI once confirmed (PrometAI D9)
```

### 8.3 Copy

1. **Upmetrics' section prompts and draft flow.** "What does your business sell?" → "Draft my revenue" → editable list → "Add these streams", with "I'd rather set it up myself". This is the right granularity for AI help: one model section at a time, reviewable.
2. **Upmetrics' data model breadth** as the minimum bar for a generic business: five revenue types, churn on opening customers, burden rate, direct vs indirect labour, receivable/payable days, inventory, sales tax with reclaim choice, starting balances that must balance. Founders who compare tools will compare against this.
3. **Venturekit's step-5 question card**: business-specific questions written by the AI, defaults pre-ticked with a rationale, "Not sure" and "Custom". Localised suggestions (it named a Dhaka clinic "DhakaWell Medics").
4. **15 Minute Plan's purpose question and live profit line.** Ask what the plan is for; show the consequence while typing.
5. **Venturekit's scenario mechanics**: duplicate a scenario, shift its start date ("What if the bank takes an extra 3 months to finance?") with "Move Timeline, Keep Order" vs "Move Period, Keep Dates". Hospital construction delays need exactly this.
6. **ProjectionHub's lender knowledge**: correct DSCR (NOI ÷ principal + interest), forward DSCR on the new loan, "largest loan at target DSCR" (also in 15 Minute Plan's calculator), break-even in visits per month, a 6-month working-capital reserve, and per-industry revenue models with a "% collected" step for insurance. Also its **human review** upsell.
7. **Upmetrics' "Worth a look" tone** for checks.
8. **One-time or per-plan pricing as an option** for hospital promoters who need one feasibility pack (15 Minute Plan, ProjectionHub+, PrometAI lifetime deals).

### 8.4 Avoid

1. **LLM arithmetic** (Bizplanr's financial tool, inferred). Its sample plan does not reconcile. Finioo's rule that the AI never does the arithmetic is the right answer.
2. **Fixed, unsourced defaults** (15 Minute Plan: COGS 40%, tax 20%, wages 6% of revenue for every business).
3. **Everything as a % of revenue**, including wages, depreciation and interest (15 Minute Plan). It cannot model a hospital, whose costs are mostly fixed before the first patient arrives.
4. **Top-down revenue from TAM/SAM/SOM** as the engine (PrometAI). Banks and investors want bottom-up capacity × utilisation × price.
5. **Regeneration that overwrites user numbers** (PrometAI) and **locked inputs after generation** (15 Minute Plan, Venturekit).
6. **Wrong formulas in public docs** (Upmetrics' DSCR and Cash Flow Margin; PrometAI's survival-adjusted discount rate; ProjectionHub's terminal-value arithmetic). Every documented formula in Finioo must be one that the answer-key tests check.
7. **A hospital template with no hospital drivers** (PrometAI's "Meridian General Hospital": no beds, no volumes, $1.6M revenue).
8. **Disconnected calculators** (15 Minute Plan's DSCR tool: "calculator numbers do not transfer automatically").
9. **Excel export without formulas** (Upmetrics). Finioo's Excel export should keep live formulas so a banker's analyst can audit it.
10. **Dark billing**: unwanted annual renewals (Upmetrics, Venturekit), punitive refunds (15 Minute Plan), and inflated or contradictory claims ("SBA-approved", 110K vs 500K users). Trust is the product in finance.
11. **Jargon without explanation** (PrometAI abbreviations).

### 8.5 Why this matters for positioning

Founders arrive expecting **generator speed**. They leave generators because of **the numbers**. Finioo's pitch line for this segment: *"As fast as an AI plan generator, but every number reconciles, shows where it came from, and passes the bank's DSCR test, with SAFEs and actuals included."* The cheapest credible rival on numbers is Upmetrics at $14 a month billed yearly, and it has no SAFE, no correct DSCR, no hospital drivers, no provenance and no MCP.

---

## 9. Core formula requirements extracted

Each line: short name: formula or rule. (Source.)

1. **Units revenue:** revenue_t = units_t × price_t. (PrometAI P1; Upmetrics U1.)
2. **Per-service revenue:** revenue_t = customers_t × charge per service. (Upmetrics U2.)
3. **Billable-hours revenue:** revenue_t = hours_t × hourly rate. (Upmetrics U3; Venturekit "Billable Hours".)
4. **Constant-with-change series:** value_t = value_(t−1) × (1 + g), with the compounding period stated explicitly and +/- allowed. (Upmetrics U4, undocumented compounding: Finioo must document it.)
5. **Subscription roll-forward:** churned_t = churn% × opening customers_t (before new sign-ups); closing = opening − churned + new; revenue = billing customers × recurring price per renewal period + new × setup fee. (Upmetrics U6.)
6. **Refunds and sales tax on revenue:** net revenue = gross × (1 − refund%); sales tax collected = taxable revenue × rate, settled per filing frequency and lag. (Upmetrics U5, U19.)
7. **Cost of sales methods:** constant; per unit sold; per employee; % of revenue (total, stream or item); % of another cost-of-sales line; varying. (Upmetrics U8.)
8. **Gross margin:** gross profit = revenue − cost of sales. (Upmetrics U7; PrometAI P3.)
9. **Income-statement chain:** gross profit − opex = operating income (EBIT); + other income − other expenses − interest = EBT; − tax = net income. (PrometAI P3.)
10. **Group headcount:** cost = FTE × salary per FTE, with salary escalation monthly or yearly, start and end dates. (Upmetrics U9.)
11. **Payroll burden:** employer cost = salary × (1 + burden%), for on-staff only, not contractors. (Upmetrics U10.)
12. **Labour classification:** direct labour → cost of sales; indirect → opex. (Upmetrics U11.)
13. **Inflation-tied expenses:** expense_y = expense_(y−1) × (1 + inflation%), typically 2–3% (country-specific for Bangladesh). (ProjectionHub H6.)
14. **Straight-line depreciation:** (cost − salvage) ÷ useful life, with a "do not depreciate" option (land). (Upmetrics U13.)
15. **Inventory roll-forward:** closing = opening − used + purchased; purchase = max(needed for sales, minimum order); opening stock used first. (Upmetrics U12.)
16. **Receivables and payables:** AR = credit sales × days to collect ÷ days in period; bad debt = credit sales × bad-debt%; AP likewise with purchases on credit and days to pay. (Upmetrics U20.)
17. **Loan schedule:** amortising payment (standard annuity), interest from interest start date, repayment start date (grace period) with interest accruing during grace, manual and interest-only and balloon options; current portion = due within 12 months. (Upmetrics U14–U16; 15 Minute Plan calculator.)
18. **Simple interest check:** interest = outstanding principal × rate × time. (PrometAI P4.)
19. **Income tax:** tax = rate_y × taxable profit, rate per year, with an explicit loss carry-forward rule (not "enter 0"). (Upmetrics U18; 15 Minute Plan F3.)
20. **Dividends:** fixed amount or % of net income; reduce retained earnings; cash outflow in financing. (Upmetrics U21; Venturekit.)
21. **Opening balance check:** opening assets = liabilities + equity, enforced. (Upmetrics U22.)
22. **Break-even units:** fixed costs ÷ (price − variable cost per unit); also in visits or billable hours per month, with interest counted as fixed cost. (Upmetrics U23; ProjectionHub H3, H4.)
23. **DSCR (bank convention):** DSCR = net operating income (or cash available for debt service, stated definition) ÷ (principal + interest due in the period); flag below 1.25 (configurable per lender; SBA 7(a) Small 1.10). **Not** EBIT ÷ principal. (ProjectionHub H1; 15 Minute Plan calculator; Upmetrics U26 as the anti-example.)
24. **Forward DSCR on a proposed loan:** NOI_y ÷ debt service of the new loan schedule, per year. (ProjectionHub H2.)
25. **Maximum loan at target DSCR:** solve loan amount so that NOI ÷ annual debt service = target, given rate, term and interest-only months; plus stressed DSCR after a sales drop × flow-through %. (15 Minute Plan calculator.)
26. **Liquidity ratios:** current = current assets ÷ current liabilities; quick = (current assets − inventory) ÷ current liabilities. (Upmetrics U24.)
27. **Interest coverage:** EBIT ÷ interest expense. (Upmetrics U25.)
28. **Cash flow margin (correct):** operating cash flow ÷ revenue (label Upmetrics' OCF ÷ net income as "cash conversion" if shown). (Upmetrics U27 as the anti-example.)
29. **Leverage and return ratios:** debt ÷ EBITDA (use debt, not total liabilities), ROCE = EBIT ÷ (total assets − current liabilities), ROE on average equity. (Upmetrics U28, corrected.)
30. **Capacity-ramp revenue (healthcare):** volume_t = capacity × utilisation_t, utilisation ramping month by month to a stated ceiling; revenue = volume × price per category. (ProjectionHub H10; Finioo hospital capacity × utilisation × yield.)
31. **Collected revenue (insurance / payer):** cash revenue = billed fees × % collected, per payer class. (ProjectionHub H8; PrometAI hospital narrative "billed charges are not collected revenue".)
32. **Service-mix revenue:** patients × % needing each service × rate × hours (or units) per patient. (ProjectionHub H9.)
33. **Working-capital reserve:** reserve = N months of operating costs (default 6), shown in use of funds. (ProjectionHub H7.)
34. **Acquisition funding stack:** senior loan % + seller note % (standby) + equity % = price; DSCR on combined debt. (ProjectionHub H11.)
35. **Terminal value (Gordon growth):** TV = CF_final × (1 + g) ÷ (r − g), requiring r > g. (PrometAI P5; ProjectionHub H12 as a warning to test the arithmetic.)
36. **Startup risk in valuation:** apply survival probability to **value**, not to the discount rate. (PrometAI P6 anti-example, P8.)
37. **Stress test:** recompute with revenue × (1 ± a%) and costs × (1 ± b%) and report profit, cash low point and minimum DSCR. (PrometAI hospital template ±15% / ±20%.)
38. **Scenario timing shift:** shift a scenario's start date either keeping sequence ("Move Timeline, Keep Order") or keeping calendar months ("Move Period, Keep Dates"). (Venturekit.)
39. **Year-1 seasonal split, if an annual total is given:** distribute by an explicit monthly profile; never a hidden geometric ramp. (15 Minute Plan F5 as the anti-example.)
40. **Plan vs actual:** variance = actual − plan per line and period, from mapped accounts; re-forecast remaining periods from the latest actual. (Upmetrics actuals; ProjectionHub BvA template.)

None of the six products documents SAFE conversion, option-pool, dilution or cap-table maths, so those requirements must come from the cap-table teardowns, not from this category.

---

## Sources (all accessed 2026-10-21)

**PrometAI:** https://prometai.app ; https://prometai.app/pricing ; https://prometai.app/faq ; https://prometai.app/about-us ; https://prometai.app/tutorial ; https://prometai.app/news ; https://prometai.app/news/financial-planning-gets-smarter-with-prometai-v4-3-2 ; https://www.prometai.app/news/prometai-v1-2-0-release-global-startup-planning ; https://prometai.app/blueprint ; https://prometai.app/blueprint/revenue-calculations ; https://prometai.app/blueprint/income-statement ; https://prometai.app/blueprint/loans-borrowings-and-interest-expenses ; https://prometai.app/blueprint/long-term-growth-rate ; https://prometai.app/blueprint/cost-of-capital-methodology ; https://prometai.app/blueprint/personnel-expenses ; https://prometai.app/entrepreneur-journey/expenses ; https://prometai.app/entrepreneur-journey/sales/revenue-calculation ; https://prometai.app/investor ; https://prometai.app/enterprise-solutions ; https://prometai.app/partner-program/consultants ; https://prometai.app/business-plan-templates ; https://prometai.app/business-plan-templates/hospital-business-plan ; https://prometai.app/business-plan-templates/dental-business-plan ; https://prometai.app/business-plan-templates/pharmacy-business-plan ; https://prometai.app/blog/how-to-write-a-business-plan-with-aI ; https://prometai.app/blog/how-to-master-business-budget-planning-with-ai ; https://prometai.app/blog/how-to-make-financial-projections-for-business-plan ; https://appsumo.com/products/promet-ai/ ; https://appsumo.com/products/promet-ai/reviews/ ; https://www.trustpilot.com/review/prometai.app ; https://www.producthunt.com/products/prometai ; https://www.shopify.com/blog/ai-business-plan-generator ; https://upmetrics.co/tools/prometai (competitor).

**Upmetrics:** https://upmetrics.co/pricing ; https://upmetrics.co/about-us ; https://upmetrics.co/newsroom/upmetrics-united-states-headquarters ; https://upmetrics.co/features/ai-plan-generator ; https://upmetrics.co/features/ai-financial-forecasting-assistant ; https://upmetrics.co/features/financial-forecasting ; https://upmetrics.co/features/ai-assistant ; https://upmetrics.co/product-update/february-2026 ; https://upmetrics.co/product-update/september-2026 ; https://upmetrics.co/sample-business-plans/medical-and-health-care ; https://upmetrics.co/template-sitemap.xml ; help articles at https://help.upmetrics.co/article/ numbers 45, 47, 48, 49, 50, 51, 52, 53, 56, 57, 58–63, 66–68, 70, 71, 72, 74, 76, 163, 177, 180, 186, 199, 202, 221, 226, 229, 249, 287, 289, 293, 295, 299, 314, 476, 482, 483, 484, 485, 501, 514, 520, 524, 527, 541, 709, 710 ; https://www.trustpilot.com/review/upmetrics.co ; https://www.cbinsights.com/company/upmetrics.

**15 Minute Plan:** https://15minuteplan.ai/ ; https://15minuteplan.ai/form/objective ; /form/business-info ; /form/customer-group ; /form/product-and-service ; /form/success-drivers ; /form/investment-items ; /form/finance ; /form/register ; /form/example-plan ; https://15minuteplan.ai/sba-loan-business-plan-template ; https://15minuteplan.ai/lender-credit-memo-and-loan-documents ; https://15minuteplan.ai/loan-payment-dscr-calculator ; https://15minuteplan.ai/terms ; https://15minuteplan.ai/refundPolicy ; https://www.trustpilot.com/review/15minuteplan.ai ; https://seekingalpha.com/pr/19596934-15minuteplan-ai-introduces-novel-ai-powered-business-plan-creation-tool ; https://upmetrics.co/tools/15minuteplan (competitor).

**Venturekit:** https://venturekit.ai ; https://venturekit.ai/en/pricing ; https://venturekit.ai/en/business-plan ; https://venturekit.ai/en/business-plan/onboarding (walked live) ; https://venturekit.ai/en/forecast ; https://venturekit.ai/en/assistant ; https://venturekit.ai/en/market-research ; https://venturekit.ai/en/pitch-deck ; https://venturekit.ai/en/terms ; https://venturekit.ai/en/guides ; help articles https://help.venturekit.ai/en/articles/10151057-how-does-subscription-billing-work , 10134614-how-to-use-credits , 10150355-pro-vs-agency , 10279291-how-to-manage-your-subscription , 10175740-selecting-your-business-plan-language , 10523663-how-to-change-the-information-in-your-business-plan , 12955943-how-to-make-changes-to-your-financial-data , 10214623-how-to-add-or-delete-categories-in-your-financial-tables , 13337015-how-to-set-up-financial-data-for-a-seasonal-business , 10968827-how-to-create-alternate-financial-scenarios , 10503971-adjusting-print-settings , 11632849-all-about-feasibility-studies ; https://www.trustpilot.com/review/www.venturekit.ai ; https://nesslabs.com/venturekit-featured-tool ; https://www.analyticsvidhya.com/blog/2024/04/craft-your-business-plan-in-just-a-click-with-venturekit/ ; https://www.futuretools.io/tools/venturekit ; https://upmetrics.co/tools/venturekit (competitor).

**Bizplanr:** https://bizplanr.ai/ ; https://bizplanr.ai/about ; https://bizplanr.ai/pricing-plans ; https://bizplanr.ai/create-business-plan ; https://bizplanr.ai/tools ; https://bizplanr.ai/tools/financial-model-generator ; https://bizplanr.ai/features/financial-forecasting ; https://bizplanr.ai/business-plan-examples ; https://bizplanr.ai/business-plan-examples/industry/medical-and-health-care ; https://bizplanr.ai/business-plan-examples/dental ; https://bizplanr.ai/15minuteplan-ai-alternatives ; https://upmetrics.co/newsroom/upmetrics-launches-bizplanr ; https://play.google.com/store/apps/details?id=com.ai.bizplanr ; https://apps.apple.com/us/app/bizplanr-ai-business-planner/id6504663394 ; https://www.capterra.com.au/software/1067228/Bizplanr (snippet) ; https://techbriefly.com/ai-tools/bizplanr/ ; https://upmetrics.co/tools/bizplanr (owner).

**ProjectionHub:** https://www.projectionhub.com/pricing ; https://www.projectionhub.com/about ; https://www.projectionhub.com/projectionhubplus ; https://www.projectionhub.com/faqs ; https://www.projectionhub.com/template-category/healthcare-financial-projection-templates ; https://projectionhub.com/template-category/heath-and-fitness-financial-projection-templates ; https://www.projectionhub.com/financial-projection-template/ medical-office , urgent-care , chiropractor-practice , dental-office , pediatric-care , optometrist-eye-doctor , dermatologist , home-healthcare , nursing-home-and-assisted-living , med-spa , gym , budget-vs-actual ; https://www.projectionhub.com/consulting-services/sba-prequalification-service ; https://www.projectionhub.com/consulting-services/template-fill-out-service ; https://www.projectionhub.com/data/industry-financial-data ; https://www.projectionhub.com/post/understanding-the-debt-service-coverage-ratio-dscr-for-your-sba-loan ; https://projectionhub.com/post/cash-flow-requirements-for-an-sba-loan ; https://www.projectionhub.com/post/guide-to-seller-notes-and-sba-loans-for-buying-a-business ; https://www.projectionhub.com/post/how-to-prepare-realistic-financial-projections-for-startups ; https://www.projectionhub.com/post/opening-a-profitable-vet-clinic-numbers-you-need-to-know ; https://www.projectionhub.com/post/how-to-value-a-medical-practice ; https://www.projectionhub.com/post/common-troubleshooting-questions-about-projectionhub-templates ; https://blog.projectionhub.com/financial-projection-basics-2-why-create-financial-projections/ ; https://blog.projectionhub.com/3-types-expenses-business/ ; https://blog.projectionhub.com/use-formulas-project-expenses-revenue/ ; https://blog.projectionhub.com/video-guide-on-how-to-create-financial-projections-with-projectionhub/ ; https://blog.projectionhub.com/financial-projections-medical-practice/ ; https://blog.projectionhub.com/creating-financial-projection-scenarios-in-projectionhub/ ; https://blog.projectionhub.com/projectionhub-releases-v2-of-app-to-help-entrepreneurs-conquer-financial-projections ; https://blog.projectionhub.com/projectionhub-3-0-new-features-pricing-and-industry-support/ ; https://www.projectionhub.com/what-our-customers-are-saying ; https://www.starterstory.com/stories/i-grew-my-spreadsheet-templates-side-hustle-into-a-240k-year-business ; https://www.linkedin.com/in/adamhoeksema/ ; https://iedc.in.gov/ssbci/ssbci-technical-assistance-providers/projection-hub ; https://youtu.be/9zUoQA6hPS4.

**Still UNVERIFIED after this pass:** PrometAI founding year, legal entity, language list and BDT support; Upmetrics' Capterra and G2 ratings and the Purpose/Tone/Audience option values; 15 Minute Plan's operator country and the SBA procedural notice it cites; Venturekit's link to Looka and its trial terms; Bizplanr's paid price (sources say $14/mo, $99 one-time and $7/mo); whether ProjectionHub's acquisition template computes DSCR, and when its templates became free; the date of ProjectionHub's SaaS shutdown (from a snippet of a now-dead page).
