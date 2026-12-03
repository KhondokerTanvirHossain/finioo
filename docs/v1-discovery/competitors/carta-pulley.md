# Carta and Pulley teardown: the fundraising maths, written out

> **Researcher brief:** `docs/v1-discovery/competitors/TEARDOWN-BRIEF.md`.
> **Builds on:** `research/comp-startup-smb.md` §2.20 (status, prices and the "stay a *modeling* cap table" lesson). That material is not repeated here.
> **Focus:** how a founder models a round, and the exact maths behind it. Each formula is checked against the YC SAFE documents and the Carta and Pulley help centres. The golden model G1's equity case is checked line by line in §6.2.
> **Access date for every source:** 2026-10-21.
> **Tags:** **[V]** = read on the primary page; **[3P]** = third-party page; **[S]** = search-result snippet only (the page itself returned 403 or 404 to our fetcher); **UNVERIFIED** = not confirmed.

### Short glossary (read this first)

| Term | Plain meaning |
|---|---|
| **Cap table** | The list of who owns which shares and options. |
| **Pre-money valuation** | What the company is said to be worth just *before* new money comes in. |
| **Post-money valuation** | Pre-money plus the new money. |
| **Price per share (PPS)** | Pre-money valuation ÷ the agreed count of shares before the round. |
| **Fully diluted (FD) shares** | Every share that exists or could exist: issued shares, granted options, promised options, the unissued option pool, and convertibles on an as-converted basis. |
| **Option pool / ESOP** | Shares set aside for future employee options. "Unissued" or "available" means not yet granted. |
| **Option pool shuffle** | The investor asks that the pool be enlarged *inside* the pre-money. Only the existing holders pay for the top-up, so the real pre-money is lower than the headline. |
| **SAFE** | Simple Agreement for Future Equity (YC, 2013). Cash now; shares later, at the next priced round. It is not debt and charges no interest. |
| **Post-money SAFE** | The 2018 YC standard. The cap is a *post-money* number, so ownership is simply purchase amount ÷ cap. |
| **Pre-money SAFE** | The older "original" YC SAFE. The cap is a pre-money number. SAFEs dilute each other, and the Series A pool top-up does not dilute them. |
| **Valuation cap** | The highest valuation at which the SAFE or note converts. |
| **Discount** | The SAFE or note converts at, for example, 80% of the new investors' price. |
| **MFN** | "Most favoured nation". If the company later issues a convertible on better terms, this holder may switch to those terms. |
| **Convertible note** | A loan that converts to shares. It carries interest and a maturity date, and ranks ahead of SAFEs and preferred stock if the company is sold or shut down. |
| **Pro rata right** | An existing investor's right to buy enough of the next round to keep its percentage. |
| **Liquidation preference (1x, non-participating)** | In a sale, the preferred investor takes the *greater* of (a) its money back once, or (b) what it would get by converting to common. It cannot take both. |
| **Waterfall** | The order in which sale proceeds are paid out: debt, then preferred, then common. |
| **409A** | A US tax-law valuation of the common stock. It sets the minimum strike price for employee options. |

---

## 1. In one paragraph

**Carta** (eShares Inc., d/b/a Carta) is the dominant US equity-management platform. It records the cap table and option grants, does 409A valuations, runs SAFE financings, and offers round, pro-forma and exit modelling. It also serves law firms and funds (Fund ERP, Carta Law). In 2026 it is active and growing by absorbing Pulley's customers. It exposes a hosted MCP server; directories describe it as read-only with OAuth, but Carta's own docs page returned 404 to us, so this is UNVERIFIED at primary [S: https://mcpservers.org/remote-mcp-servers/carta ; https://docs.carta.com/api-platform/docs/carta-mcp (404)]. Its current price list could not be read (carta.com returned 403 to every fetcher). Third parties and search snippets say **Launch is free up to 25 stakeholders and $1M raised**, and that Build, Grow and Scale are quote-based. One partner sheet (2023) showed Build at $1,600/yr + $80 per stakeholder above 20, and Grow (which adds 409A) at $3,900/yr + $130 above 30 [S: https://carta.com/partners/partner-pricing/ ; https://www.capterra.com/p/220278/Carta/pricing/]. Treat all Carta prices as UNVERIFIED.

**Pulley** (YC W20, founded 2019 by Yin Wu; >$50M raised from Stripe, Founders Fund and others) was the founder-friendly challenger. It offered a cheap cap table, a well-liked **Fundraise Modeler**, in-house 409As and token cap tables. On 2026-09-15 it announced it would **shut down on 2026-12-08**. Data stays viewable in limited form to 2027-01-31, and Carta is the "exclusive" migration partner. Customers who opt in by 2026-11-30 keep their Pulley price for a first full year on Carta [V: https://pulley.com/pricing banner; https://pulley2025.pulley.com/guides/faq-what-is-happening-with-pulleys-shutdown; 3P: https://www.remio.ai/post/pulley-shutdown-ends-a-seven-year-challenge-to-carta]. Last list prices: **Startup $1,200/yr** (25 stakeholders, includes the "fundraise modeler") and **Growth $3,500/yr** (40 stakeholders, adds 409A). Angels writing ≤$50K count as half a stakeholder [V: https://pulley.com/pricing]. No official reason for the shutdown has been given [3P: remio, runtimewire].

---

## 2. The value they add (jobs and outcomes)

| Job the founder hires it for | Carta | Pulley | Outcome for the founder |
|---|---|---|---|
| "Before I sign this SAFE, how much of my company am I selling?" | **SAFE modeling tool** (Raise funds → Modeling tools → Model your SAFEs) [V C-SAFE] | Fundraise Modeler, "pre and post-money SAFEs" [V P-MOD] | A % and a share count per investor, before signing |
| "What does the Series A do to everyone?" | **Round modeling** (Model priced rounds) + **Deal Pro Forma** for lawyers [V C-ROUND, C-PF] | Fundraise Modeler: "Funding Round shares issued, price per share… All ownership percentages shown on each step" [V P-MOD] | Price per share, new shares, pool top-up, each holder's % after the round |
| "How big must the pool top-up be to hit the investor's 10%?" | "Option pool after round" input; the tool solves the top-up [V C-ROUND] | "Unallocated Option Pool % (After equity Round)"; "Pulley will automatically calculate how many shares need to be issued" [V P-EQ] | The exact number of shares to authorise |
| "Who gets how much if we sell for $X?" | **Waterfall** with breakpoints and a sensitivity chart [V C-WF] | "create waterfall reports for different exit scenarios" (FAQ only; no help article found) [V P-FM] | Founder's take-home at each exit value |
| "Set the employee strike price legally" | 409A (Grow tier) [S] | 409A in Growth tier, "most… in less than 5 business days" [V P-409a] | IRS safe harbour for option grants |
| "Send the lawyer a model they can check" | Excel export "with all the formulas… full working deal pro forma" [V C-PFFAQ] | Excel export, "the only difference is that Excel includes the formulas" [V P-XL] | Fewer lawyer hours; a shared source of truth |

**Key insight:** both products sell *certainty about ownership*. The YC user guide states the core founder pain: "These unknowable elements meant that founders had a hard time planning out their fundraise… they often ended up selling a lot more than they really wanted to" [V YC-UG p.4].

---

## 3. Why people like them, and what they complain about

### 3.1 Pulley: what made founders like it

| Theme | Evidence (quote, source) |
|---|---|
| **The modeller shows every SAFE's dilution** | "Pulley modeling allows a founder to actually see the dilutive impact of each SAFE" (Kelly B., lawyer, 2022) [3P: https://findstack.com/products/pulley/reviews] |
| **What-if speed** | "easy-to-use Fund Raising Modelling to perform 'what-if analysis'" (Craig N., CEO, 2021); "the funding simulator is amazing. Love it!" (Scott S., CEO, 2022) [3P Findstack] |
| **Cheaper and simpler than Carta** | "Easier and cheaper than Carta, great team to work with"; "Carta is big, painful to work with, cumbersome." (Nick D., Founder & CEO, 2023) [3P Findstack] |
| **Free modelling at the start** | "was free for me to do modeling" (Ali A., co-founder, 2022) [3P Findstack]. Pulley "introduced free access for early-stage startups" with its 2020 Series A [3P remio] |
| **Ease of use** | "Pulley is SIMPLE to use, customer service is outstanding" (Noel G., CEO, 2022) [3P Findstack]. G2 4.7/5; G2's summary praises "ease of use and responsive customer support" [S: https://www.g2.com/products/pulley-pulley/reviews (403)] |
| **Lawyers liked the pro forma** | "Pulley has become an essential part of any pre-Series A financing." (Kelly Boyd, attorney) [V https://pulley.com/fundraising-modeling] |
| **Trust** | After Carta's January 2024 incident, where a Carta employee pitched a secondary sale to a Linear angel using cap-table data, Carta exited secondaries "to prioritize trust" [3P: https://techcrunch.com/2024/01/08/after-taking-credibility-hit-carta-announces-it-is-exiting-the-secondaries-business-we-have-decided-to-prioritize-trust]. Pulley reportedly saw demo requests rise "eightfold" [3P remio, UNVERIFIED]. Linear's CEO is now quoted on Pulley's site [V P-FUND] |
| **YC-native** | YC W20 company; supported "pro-rata rights and YC's participation rights" [V P-FM]; a Storylane demo is titled "YC S22 Demo" [V https://app.storylane.io/share/kdo714zrvmfd] |

**Complaints about Pulley:**
- "wished the fundraising modeler was more powerful and usable… Carta still leads in that regard" [S: G2 snippet].
- Capterra reviewers wanted "CSV export of fundraising models" and could not "export the option modeling table" [S: Capterra snippet].
- Per-stakeholder pricing "may become an issue at some point" [S: G2 snippet].
- Pulley's own help page lists what the modeller **cannot** do: "Modeling multiple different fundraising rounds; Isolating investors post-fundraising rounds; Multiple Equity Plans active" [V P-LIM].
- Modelling in one currency only [V P-CUR].
- In the end the company shut down, which is the ultimate data-portability complaint.

**Synthesis: why founders liked Pulley.** It was the *founder's* tool, not the lawyer's. It was free or cheap at formation. It had one screen with four inputs (new money, pre-money, target pool %, closing date) and showed a full pro forma at every step. It handled pre- and post-money SAFEs, discounts, pro rata and pool refreshes correctly, which spreadsheets usually get wrong. And it exported to Excel *with formulas*, so a lawyer could audit it. Its weakness was depth: one round at a time, and a narrow product that a 2026 founder can approximate with "AI-enhanced spreadsheets" [3P: an ex-employee quoted in coverage; see comp-startup-smb §1].

### 3.2 Carta

| Like | Evidence |
|---|---|
| All-in-one, including 409A | "409a valuations included."; "Getting valuations done was a headache, but not anymore." [3P Findstack Carta, 4.4/5 from 191] |
| Pro formas | "run pro formas of proposed financings" (Melanie H., founder) [3P Findstack] |
| Support (mixed) | "The support team is always extremely helpful" vs "Wait time for callbacks sometimes takes more than one business day" [3P Findstack] |
| Depth for lawyers | Deal Pro Forma: "100% accurate for all the terms described below"; handles "iterative conversion math for both pre- and post-money SAFEs… various definitions for company capitalization" [V C-PFFAQ] |

| Complaint | Evidence |
|---|---|
| Price for early-stage | "For early stage companies, it's expensive."; "pricing for smaller companies is high." [3P Findstack] |
| Founder modeller too simple | "the calculator for projected future rounds [should be] more sophisticated" [3P Findstack]. Carta itself says the founder scenario tool "is only meant to be directionally correct" [V C-PFFAQ] |
| Paywalls inside the modeller | Multi-round modelling and cap-table export are for "customers using the Premium version of the tool… Reach out to your account team to upgrade" [V C-ROUND] |
| Trust (2024) | The secondaries incident above |

---

## 4. The workflow, step by step

### 4.1 Overall flow

```mermaid
flowchart TD
  A[Sign up - Carta Launch free / Pulley Startup] --> B[Onboard cap table: import or concierge]
  B --> C[Record securities: common, options, pool, SAFEs, notes]
  C --> D{What are you modelling?}
  D -->|Raising on SAFEs| E[SAFE model: add each SAFE pre/post, cap, discount]
  D -->|Priced round| F[Round model: new money, pre-money, target pool %, closing date]
  F --> G[Advanced terms: conversion method, pool pre/post, pro rata]
  E --> H[Outputs: price/share, SAFE %, new-investor %, per-holder table]
  G --> H
  H --> I[Save / duplicate scenario / compare]
  I --> J[Export Excel with formulas -> lawyer]
  J --> K[Close round -> convert SAFEs on the real cap table]
  K --> L[409A refresh after round]
  H --> M[Exit waterfall: exit value, debt, date -> breakpoints, payouts]
```

### 4.2 Step-by-step table (brief's steps mapped to these products)

| Step | Carta: what the user sees and does | Pulley: what the user sees and does |
|---|---|---|
| **Sign-up** | Choose plan; Launch is free up to 25 stakeholders and $1M raised [S] | Pick Startup or Growth; "concierge onboarding" [V P-PRICE] |
| **First run / onboarding** | Cap table imported or built. Warning: "Make sure your cap table is fully up-to-date before modeling" [V C-WF] | Record each security. SAFEs and notes are added via New → Existing Contract, with fields Issue date, Valuation cap, Conversion discount, Maturity, Interest rate, Accrual period, Day count basis, and Pre- or Post-money ("advance terms") [V P-CN] |
| **Building the model: SAFEs** | **Raise funds → Modeling tools → Model your SAFEs → Get started → Add investment.** Fields: *Stakeholder name; Investment Type (SAFE / Convertible note); Dilution type (Pre-money / Post-money); Investment amount; Valuation cap; Discount percentage.* Notes use "Total investment amount with interest" [V C-SAFE] | **Fundraising (left nav) → Fundraise Modeler** [V P-MOD]. Existing SAFEs are pulled from the cap table |
| **Inputs: priced round** | *Priced Round Terms*: Total investment amount, Pre-money valuation, **Target post-money option pool %**. Carta **pre-fills pre-money and investment "using industry benchmarks"** [V C-SAFE]. The full round tool adds *Option pool after round* and *Closing date* [V C-ROUND] | **Total New Money** ("includes the lead investor and the pro-rata from existing investors"), **Pre-money valuation** ("money raised through the existing SAFEs should be included in the pre-money"), **Unallocated Option Pool % (After equity Round)**, **Closing Date** (drives note interest) [V P-EQ] |
| **Advanced assumptions** | *Advanced terms*: **Conversion method**, **Option pool increase** (pre-money vs post-money method), **Investor pro rata rights** [V C-ROUND]. The Deal Pro Forma adds share classes and shadow series, promised options, authorised-share buffer, secondaries and anti-dilution [V C-PF, C-AD] | Pro rata toggles; pool refresher; pre/post SAFE flags [V P-FM] |
| **Outputs** | **Explore tab**: stakeholder dropdown → *Ownership %* and *Share value*; a **slider to test different pre-money valuations**; a *Cap Table Overview* with Post-money valuation, Price per share, SAFE/Note %, New investor %. Then a **Stakeholder breakdown** tab and a **Share Class breakdown** tab, which shows the pool impact [V C-SAFE]. The round tool shows a *Capitalization Breakdown* table that updates live [V C-ROUND]. The Pro Forma has three tabs: *Pro forma*, *Schedule of purchasers*, *Pre-financing summary cap table* [V C-PF] | A full pro forma showing each founder, employee, current investor and new investor, with "All ownership percentages shown on each step of the Funding Round" [V P-MOD, P-FM] |
| **Actuals / monthly loop** | Not applicable in the FP&A sense. The "actuals" are the real cap-table ledger, and **409A is the recurring loop** (≤12 months or after a material event) [V P-409b] | Same. Pulley tracks 409A expiry and warns before a grant if the 409A is stale [V P-409b] |
| **Scenarios** | *Create new model*, duplicate, rename ("Series B - $10M valuation"). **Premium:** "+ Add Financing Round 2", one scenario per round (R1, R2), stacked results [V C-ROUND] | "Default Model" button switches models [V P-NEW]. **No multi-round** [V P-LIM] |
| **Sharing** | Waterfall: Save / Save as new; Share with company users; Copy link; Export PDF or Excel [V C-WF]. Pro forma: Export → Downloads [V C-PF] | Save and share models; Excel export with formulas (turn on iterative calculation; a "Circuit breaker" cell resets iterations) [V P-XL, P-FM] |
| **Close** | Deal Pro Forma → close round; SAFEs convert | Add the preferred class, *then* the preferred shares, *then* "Convert Notes" from the SAFE tab's Actions, entering "debt cancelled" so the investment is not double-counted [3P snippet of https://help.pulley.com/en/articles/6128853] |
| **Exit** | **Raise funds → Modeling tools → waterfall.** Inputs: *Exit value\**, *Cap table\** (master or a saved pro forma), *Non-convertible debt*, *Projected exit date\**. *Advanced terms*: vesting (Standard / Accelerated), conversion terms (Allow conversion / Treat convertibles as debt only) [V C-WF] | FAQ claims waterfall reports [V P-FM]; no help article found |
| **AI** | MCP server (read-only per directories; UNVERIFIED). AI in document templates ("Carta's AI reads the document and places the variable") [V C-RN]. No AI in the modelling maths | "Term Sheet Scanner… uses AI to break down terms and flag atypical ones" [V P-FM] |

### 4.3 The Pulley modeller, in screen order (reconstructed from its help pages)

```
┌───────────────────────── Fundraise Modeler ────────────────────────────┐
│ [Default Model ▼]                                     [Export to Excel] │
│                                                                         │
│ STEP 1  SAFEs / Notes (pulled from cap table)                           │
│   Investor  | Amount | Cap | Discount | Pre/Post | Pro rata? | → shares │
│                                                                         │
│ STEP 2  Equity round                                                    │
│   Total New Money [$5,000,000]   Pre-money valuation [$15,000,000]      │
│   Unallocated Option Pool % (After round) [10%]  Closing date [..]      │
│                                                                         │
│ STEP 3  Pro forma: every holder, shares and % after each step           │
│   Holder | Today | After SAFE conversion | After pool top-up | After A  │
└─────────────────────────────────────────────────────────────────────────┘
```

This layout is an illustration built from [V P-EQ, P-MOD, P-FM]. The screenshots themselves were not readable.

---

## 5. Concepts and data model (as the products name them)

| Concept | Carta name | Pulley name | YC SAFE term |
|---|---|---|---|
| New investors' money | *Investment / Total investment amount / Estimated new investment* | *Total New Money* | — |
| Valuation before money | *Pre-money valuation* ("Post-money valuations are not currently supported" in the Deal Pro Forma) [V C-PFFAQ] | *Pre-money valuation* | — |
| Target pool | *Option pool after round / Target post-money option pool %* | *Unallocated Option Pool % (After equity Round)* | *Unissued Option Pool* |
| Pool top-up method | *Option pool increase*: **Pre-money method / Post-money method** | "option pool refreshers" | "increase to the Unissued Option Pool in connection with the Equity Financing" |
| Promised but ungranted options | *Promised options* | — | *Promised Options* |
| How convertibles hit the new price | *Conversion method*: **Percentage-ownership** (shown in the tool as "Pre-financing dilution"), **Pre-money** ("Post-financing dilution"), **Dollars-invested** (not in the founder tool) [V C-ROUND] | "ownership percentage method" [V P-SHARES] | — |
| SAFE flavour | *Dilution type* / *Valuation cap type*: Pre-money / Post-money; *Fixed %* (YC 7%, Techstars) [V C-FIX] | Pre/Post-money flag | Post-Money Valuation Cap; Discount Rate; MFN |
| Note terms | *Principal, Valuation Cap, Conversion Discount*; interest by day count *Actual/365, 30/360, Actual/360* [V C-DC] | Interest rate, Accrual period, Day count basis [V P-CN] | — |
| Share classes | *Shadow classes* auto-created "based on share price" [V C-PFFAQ] | Preferred class added before conversion | *Standard Preferred Stock* / *Safe Preferred Stock* ("shadow preferred", e.g. Series A-1, A-2) [V YC-UG §B.1] |
| Exit | *Exit value, Non-convertible debt, Projected exit date, Breakpoints (From, To, Delta, Value in tier)* | "waterfall reports" | *Liquidity Event, Cash-Out Amount, Conversion Amount, Liquidity Capitalization* |
| Anti-dilution | *Broad-based WA, Narrow-based WA, Full-ratchet* [V C-AD] | "anti-dilution provisions" [V P-FM] | — |

Neither product models revenue, costs or cash. Their "business model" is only the **securities ledger**. Time enters only through the *closing date* (note interest), the *exit date* (vesting and interest) and the 409A expiry.

---

## 6. Formulas and calculation logic, with worked examples

All examples use **Finioo's G1 golden cap table** unless stated:

- Founders: **9,000,000** common.
- Unissued option pool: **1,000,000**.
- FD before the SAFE: **10,000,000**.
- SAFE: **$500,000** post-money at a **$5,000,000** cap.
- Series A: **$3,000,000** at **$15,000,000** pre-money, measured on a fully diluted basis that includes the converted SAFE shares.

The arithmetic was run in a script (`calc.py` / `wf.py` in the session scratchpad).

### 6.1 Pre-money vs post-money

**Formula (YC, Carta, Pulley agree):**

```
Post-money = Pre-money + New money
New investor % = New money ÷ Post-money
```

YC: "if a company is raising $2 million at a $10 million pre-money valuation… generally that's the same as saying… $12 million post-money" [V YC-UG p.3]. Carta Example A: $9M pre + $1M → $10M post, investor 10%, existing "diluted by 10% to 90%" [V C-ROUND]. Pulley: "New Money / (New Money + Pre-money Valuation)" [V P-EQ].

**Golden:** $15M + $3M = $18M post. Series A % = 3 ÷ 18 = **16.67%**.

**The catch:** "pre-money" only means something once you say **which shares it covers**. YC footnote 1: if $1M of SAFEs is agreed to sit *outside* a $40M pre-money, the new investor gets "a little bit less" than 20% and "the effective post-money valuation will be greater than $50 million" [V YC-UG p.4]. Carta turns this choice into its **Conversion method** setting (§6.10).

### 6.2 SAFE conversion: post-money SAFE (the current YC standard). Golden check.

**The rule, from the SAFE itself** [V YC-CAP §1(a), §2]:
- On an Equity Financing, the SAFE converts into "**the greater of**":
  - (1) Purchase Amount ÷ the lowest price per share of Standard Preferred; or
  - (2) Purchase Amount ÷ **Safe Price**.
- "**Safe Price** means the price per share equal to the Post-Money Valuation Cap divided by the Company Capitalization."
- "**Company Capitalization**" is calculated as of immediately before the Equity Financing, as-converted, without double counting. It:
  - "Includes all shares of Capital Stock issued and outstanding;
  - Includes all Converting Securities [*including this Safe* and other Safes and notes];
  - Includes all (i) issued and outstanding Options and (ii) Promised Options; and
  - Includes the Unissued Option Pool, except that any increase to the Unissued Option Pool in connection with the Equity Financing will only be included to the extent that the number of Promised Options exceeds the Unissued Option Pool prior to such increase."

The definition contains the SAFE itself, so it is **circular**. YC solves it algebraically [V YC-UG App. II, Ex.1]:

```
CC = Existing FD (shares + options + promised + unissued pool) + CC × Σ(SAFE purchase ÷ SAFE post-money cap)
CC = Existing FD ÷ (1 − Σ ownership_i)
Shares_i = CC × ownership_i          (= Purchase_i ÷ Safe Price_i)
```

YC's own numbers: CC = 10,000,000 ÷ (100% − 15%) = **11,764,705**; Investor A = 11,764,705 × 5% = **588,235**; Investor B = 11,764,705 × 10% = **1,176,470** [V YC-UG p.20].

Carta writes the same thing as "Valuation Cap Price = Valuation Cap / (Pre-money Fully-Diluted + Total Converted Shares)". It notes: "Carta's calculator does not include the option pool increase in the denominator for Post-money SAFEs… under the assumption that the number of Promised Options does not exceed the unissued Option Pool before the increase" [V C-ROUND]. Pulley: "Price per share = Valuation Cap / Company Capitalization; Number of shares = Investment / Price per share" [V P-HOW].

**Golden arithmetic:**

| Step | Calculation | Result |
|---|---|---|
| SAFE ownership | $500,000 ÷ $5,000,000 | **10.00%** |
| Existing FD | 9,000,000 founders + 1,000,000 unissued pool | 10,000,000 |
| Company Capitalization | 10,000,000 ÷ (1 − 0.10) | 11,111,111.11 |
| Safe Price | $5,000,000 ÷ 11,111,111.11 | **$0.4500** |
| SAFE shares | $500,000 ÷ $0.45 = 1,111,111.11 → round down | **1,111,111** |
| Cap or Series A price? | Series A price $1.35 (next table) > $0.45, so the Safe Price gives more shares | Cap applies; the holder gets **Safe Preferred** (shadow series) with a $500K liquidation amount |
| Post-SAFE FD | 10,000,000 + 1,111,111 | 11,111,111 |
| Founders / pool / SAFE | 9.0M, 1.0M, 1.111M ÷ 11.111M | **81.00% / 9.00% / 10.00%** |

This is **exactly YC's own illustration**. In §Q&A B.5, YC takes a cap table of Founders 90%, Outstanding Options 8%, Unissued Pool 2% and adds "$500k in safes with a Post-Money Valuation Cap of $5 million". The result is Founders **81%**, Options 7.2%, Unissued 1.8%, Safes **10%**: "that 10% ownership (0.5/5 = 10%) applied across the cap table, diluting each row by 10%" [V YC-UG pp.11–12]. G1 ✔.

**Series A on top (golden):** YC's formula is "Series A Price per Share = pre-money valuation / (total fully diluted shares post safe conversion + option pool increase)" [V YC-UG p.20]. Carta's **Percentage-ownership** method is "Price Per Share = Pre-money Valuation / (Pre-money Fully-Diluted Share Count + Option Pool Increase + Converted Shares)" [V C-ROUND]. Pulley says the SAFE money is "included in the pre-money" [V P-EQ].

| Step | Calculation | Result |
|---|---|---|
| Series A PPS | $15,000,000 ÷ 11,111,111 (no pool top-up) | **$1.3500** |
| New shares | $3,000,000 ÷ $1.35 = 2,222,222.2 → round down | **2,222,222** |
| Post FD | 11,111,111 + 2,222,222 | **13,333,333** |
| Founders | 9,000,000 ÷ 13,333,333 | **67.50%** |
| Pool (unissued) | 1,000,000 ÷ 13,333,333 | **7.50%** |
| SAFE (Series A-1 Safe Preferred) | 1,111,111 ÷ 13,333,333 | **8.33%** |
| Series A | 2,222,222 ÷ 13,333,333 | **16.67%** |
| Check | 13,333,333 × $1.35 | $18.0M post ✔ |

**Verdict:** G1 (1,111,111 shares at $0.45, then $1.35 / 2,222,222 / 16.67% / 8.33%, founders 67.50%) **matches the YC documents and Carta's and Pulley's documented methods**. `CapTableView/preview.html` shows the same figures.

Two engine traps found while checking:

1. **Rounding order.** If the engine floors CC to 11,111,111 *first* and then divides $5M by it, the Safe Price is $0.4500000045 and $500,000 ÷ that = 1,111,110.99, which floors to **1,111,110**: off by one share. YC computes **shares = CC × ownership%** and rounds *down* at the end (588,235.29 → 588,235). For the new-money price, YC rounds the PPS to 4 dp ($1.1144) and then floors the shares (5,000,000 ÷ 1.1144 = 4,486,719) [V YC-UG p.20]. Finioo should use exact fractions, compute shares as CC × %, and round down once at the end.
2. **"The greater of" test.** Run both legs (Safe Price and Standard price) every time, not "cap only" (see §6.5).

### 6.3 The option pool shuffle (pool top-up included pre-money)

**Rule:**
- Carta, *Pre-money method*: "increasing the option pool size before new investments… shields new investors from dilution due to the option pool expansion".
- Carta, *Post-money method*: "expands the option pool after the new investment… new investors facing some dilution" [V C-ROUND].
- Pulley: the pool % input is "Size of equity plan *after* the equity round… not the amount the equity plan will increase by" [V P-EQ].

**Solving the top-up X** (pre-money method, target t = available pool % post-round):

```
Post FD = (PreFD_incl_conversions + X) × (Post-money ÷ Pre-money)
Available pool after = (Existing unissued + X) = t × Post FD
⇒ X = [t × (Post/Pre) × PreFD − Existing unissued] ÷ [1 − t × (Post/Pre)]
PPS = Pre-money ÷ (PreFD + X)
```

The rule is documented; this closed form is our algebra. Carta: "Carta's model calculates the price per share and fully diluted shares to achieve the target post-money option pool" [V C-ROUND].

**Check against YC Example 1:**
- Inputs: FD after SAFEs 11,764,705; 100,000 available; target 10%; $5M on $15M.
- X = (0.1 × 20/15 × 11,764,705 − 100,000) ÷ (1 − 0.1 × 20/15) = **1,694,570**. YC rounds to **1,695,000**.
- PPS = 15,000,000 ÷ (11,764,705 + 1,695,000) = **$1.1144** [V YC-UG p.20].
- Resulting pool: 1,795,000 ÷ 17,946,424 = 10.00% ✔.

**Golden variant (G1 case 2; 10% available pool post-money; the target is our choice, so pin it in the G1 spec):**

| Step | Calculation | Result |
|---|---|---|
| Post/Pre | 18 ÷ 15 | 1.2 |
| Top-up X | (0.10 × 1.2 × 11,111,111 − 1,000,000) ÷ (1 − 0.12) | **378,788** |
| PPS | 15,000,000 ÷ (11,111,111 + 378,788) | **$1.3055** |
| New shares | 3,000,000 ÷ 1.305494 → round down | **2,297,979** |
| Post FD | 11,111,111 + 378,788 + 2,297,979 | 13,787,878 |
| Founders / SAFE / Pool / Series A | | **65.27% / 8.06% / 10.00% / 16.67%** |
| "Effective" pre-money to old holders | 15,000,000 − 378,788 × 1.3055 | **≈ $14.51M** |

**What the shuffle does:** the Series A still gets exactly 16.67% (its $3M buys 1/6 of $18M). The founders fall from 67.50% to **65.27%**, and the post-money SAFE holder falls from 8.33% to **8.06%**. The post-money SAFE is diluted by a Series A pool increase because its Company Capitalization *excludes* that increase [V YC-CAP; YC-UG p.4: "the safes are diluted by the new or increased option pool adopted as part of the Series A"]. This fixes `02-accuracy-audit` H-12, where the ESOP was added post-money.

Carta's simple pool examples to reproduce in tests [V C-ROUND]:
- **Example B (pre-money method):** $9M pre, $1M in, 10% pool → investor **10%**, existing "diluted by 20% to 80%".
- **Example C (post-money method):** investor **9%**, existing **81%**.

Pulley's shortcut ("≈25% + 6%" for $5M on $15M with an existing 4% pool → 10%) is approximate [V P-EQ]. Do not copy it as a formula.

### 6.4 The pre-money SAFE (the older "original" standard)

**Rule** [V YC-UG §B.4 table; Ex.2]:

| Included in "Company Capitalization"? | Original (pre-money) SAFE | Post-money SAFE |
|---|---|---|
| Outstanding capital stock | Included | Included |
| Outstanding options | Included | Included |
| Promised options | Included* | Included |
| Unissued option pool | Included | Included |
| **Option pool increase (Series A)** | **Included** | **Excluded** |
| **SAFEs, notes, other convertibles** | **Excluded** | **Included** |

```
Safe Price (pre-money SAFE) = Pre-Money Valuation Cap ÷ (Pre-financing FD shares + Option Pool Increase)
```

This is YC's Example 2: $3,800,000 ÷ (10,000,000 + 1,700,000) = **$0.3248** → 615,763 shares [V YC-UG p.25]. Carta uses the same formula for "Pre-money Valuation Cap Type… convertible notes and pre-money SAFEs" [V C-ROUND]. Pulley's list of what the pre-money capitalization includes and excludes: it "Excludes this SAFE, other SAFEs, and convertible notes", and the Series A pool increase "is commonly omitted in error" [V P-GUIDE].

**Worked comparisons (golden base, no Series A pool top-up unless stated):**

| Case | Pre-money SAFE | Post-money SAFE |
|---|---|---|
| One $500K SAFE; pre cap $4.5M vs post cap $5M | 4.5M ÷ 10M = **$0.45** → **1,111,111** sh (10.0%) | **$0.45** → **1,111,111** (10.0%). *Identical when there is only one SAFE and no pool top-up* |
| Two $500K SAFEs on those caps | each $0.45 → 1,111,111; each **9.09%**; founders **73.64%** | CC = 10M ÷ 0.8 = 12.5M; each 1,250,000 (**10.00%**); founders **72.00%** |
| One $500K SAFE + Series A 10% pool shuffle ($3M on $15M) | X = 384,615; Safe Price = 4.5M ÷ 10,384,615 = **$0.4333** → 1,153,846 sh; PPS $1.30; founders **65.00%**; SAFE **8.33%** (not diluted by the pool) | (§6.3) founders **65.27%**; SAFE **8.06%** |

**Lesson for founders (and Finioo's AI):**
- Post-money SAFEs cost founders more when there are **several** SAFEs, because the SAFEs do not dilute each other.
- Pre-money SAFEs cost founders more when the Series A has a **big pool top-up**, because the SAFE is shielded from it.
- YC's reason for switching to post-money was **certainty**, not cheapness: "the answer to 'how much of the company are we selling?' was dependent on a recursive loop… plus a hypothetical assumption about the Series A option pool increase" [V YC-UG p.4].
- Pulley's rough pre-money estimate is "Investment ÷ (Valuation + Investment)", and "all of the ownership calculations will be under-estimates" because they assume no pool increase [V P-GUIDE].

**Mixed stacks:** YC Example 2 computes the pre-money SAFE *first*. Its shares then enter the post-money SAFE's CC: (10,000,000 + 615,763) ÷ (1 − 10%) = **11,795,292** → 1,179,529 [V YC-UG p.25]. YC warns that mixing "creates cap table uncertainty, and the company will have to commit to careful cap table modeling" [V YC-UG §F.4].

### 6.5 Valuation cap and/or discount, and the "greater of shares" rule

**Discount-only SAFE** [V YC-DISC]:
- "Discount Rate" = "[100 minus the discount]%".
- "Discount Price means the lowest price per share of the Standard Preferred Stock sold in the Equity Financing multiplied by the Discount Rate."
- Shares = Purchase ÷ Discount Price.

**Cap and discount together:** Carta: "Convertible Price = **MIN**(Valuation Cap Price, Discount Price, Investor Price Per Share)" [V C-ROUND]. Pulley: "Cap price $1.00, discount price $2.00 → Converts at $1.00 (lower price wins)" [V P-GUIDE]. **Note:** YC *removed* the cap-and-discount post-money form in v1.1 (2021-08-28): "We did not encounter situations where the combo safe was the preferred choice" [V YC-UG App. III]. Its documents page offers only Cap-only, Discount-only and MFN-only, plus the pro rata side letter [V https://www.ycombinator.com/documents]. Finioo must still support the combination, because notes and non-YC SAFEs use it.

**Worked examples (golden base):**

1. **Cap and 20% discount, Series A at $15M pre:**
   - Cap price $0.45.
   - Discount price 0.8 × $1.35 = $1.08.
   - Series A price $1.35.
   - MIN = **$0.45**: the cap wins and the discount is irrelevant.
2. **Discount only (20%), Series A $15M pre (percentage-ownership method):**
   - The SAFE shares raise the PPS denominator: PPS = 15M ÷ (10M + S) and S = 500K ÷ (0.8 × PPS). This is circular.
   - Solved: **S = 434,783** shares, **PPS = $1.4375**, discount price **$1.15**.
3. **The "close to the cap" trap (YC §B.2–B.3, §D.3):** a flat round at **$4.5M pre** with the $5M post cap SAFE.
   - If the SAFE took 1,111,111 cap shares, the Series A PPS would be 4.5M ÷ 11,111,111 = $0.405, which is *below* the $0.45 Safe Price.
   - The "greater of" clause therefore gives the holder Standard Preferred at the round price. Solving S = 500K ÷ PPS with PPS = 4.5M ÷ (10M + S) gives **S = 1,250,000** at **$0.40**: 11.1% before the new money instead of the "estimated" 10%.
   - YC: "the safe holder will receive a greater number of shares than was originally estimated" [V YC-UG §D.3]. YC Example 1 Q5 shows the same flip for Investor B (1,216,360 shares, not 1,176,470) [V YC-UG p.23].

### 6.6 MFN (most favoured nation)

**Rule** [V YC-MFN §3; YC-UG App. I]:
- If the Company issues "Subsequent Convertible Securities with terms more favorable… (including… a valuation cap and/or discount)", it must send an MFN Notice.
- The investor has **10 days** to elect.
- The company then "amend[s] and restate[s] this instrument to be **identical**" to the later security. There is **no cherry-picking**, and the MFN is typically used **once**.
- Side letters that don't change economics are excluded (v1.2, Feb 2023).
- If a priced round happens first, the MFN SAFE converts at the new investors' price. In a sale, it gets its Purchase Amount back.
- Pulley adds: "MFNs can apply to any term, not just valuation"; an MFN at $10M can amend down to a later $9M cap [V P-GUIDE].
- **YC's standard deal** is $125K post-money SAFE for 7% plus **$375K uncapped MFN SAFE** that "will automatically convert… on the terms of the lowest cap SAFE" [V https://www.ycombinator.com/deal]. This is why Carta added "Add fixed %" for YC and Techstars convertibles [V C-FIX].

**Worked example:**
- A $375K uncapped MFN, then the company signs the golden $500K at a $5M post cap.
- The MFN holder elects and becomes $375K at a $5M post cap.
- Σ ownership = 10% + 7.5% = 17.5%. CC = 10,000,000 ÷ 0.825 = **12,121,212**.
- SAFE A: 1,212,121 sh; MFN SAFE: **909,091** sh; Safe Price **$0.4125**.
- Founders: 9.0M ÷ 12.12M = **74.25%** (vs 81.00% without the MFN).

**Engine rule:** an MFN SAFE is a *placeholder* whose terms are filled in by the best later convertible issued before conversion. Without one, it converts at the round price.

### 6.7 Convertible notes (interest, cap, discount)

**What the products document:**
- Interest accrues to the round's *closing date*. Pulley: "the interest accrual in the model will calculate up to the Closing Date" [V P-EQ]. Carta: "The closing date can be used as the desired conversion for interest calculations" [V C-PF].
- Day count: **Actual/365** ("actual number of days elapsed… 365 days"), **30/360** ("Each month is treated as having 30 days"), **Actual/360** if the note says "actual calendar days elapsed" [V C-DC].
- Carta Europe's form also offers compounding with a chosen accrual period, simple annual, or one-time fixed interest [S: https://support.europe.carta.com/hc/en-gb/articles/4408743845905].
- Conversion price = MIN(cap price, discount price, round price). Notes use the **pre-money cap formula**: Cap ÷ (Pre-money FD + Option Pool Increase) [V C-ROUND].
- In Carta's SAFE tool, the note is entered as "Total investment amount with interest" [V C-SAFE]. **Neither product publishes the interest formula itself**; we derive it from the day-count conventions.
- In a sale, notes are **debt**: senior to SAFEs and preferred [V YC-UG §A.3, §F.5].

```
Days = closing date − issue date (per day-count convention)
Simple interest        = Principal × rate × Days ÷ 365  (or 360)
Annual compounding     = Principal × [(1 + rate)^(Days/365) − 1]
Conversion amount      = Principal + accrued interest
Cap price (pre-money)  = Cap ÷ (pre-money FD + option pool increase)
Discount price         = Round PPS × (1 − discount)
Shares                 = Conversion amount ÷ MIN(cap price, discount price, round PPS)
```

**Worked example (golden base; a note *instead of* the SAFE):**
- Inputs: $500,000, 6%, issued 2027-03-01, Series A closes 2028-07-01, $5M **pre-money** cap, 20% discount, $3M at $15M pre, no pool top-up, percentage-ownership method.

| Step | Result |
|---|---|
| Days (Actual/365) | 488 |
| Interest: simple A/365 | $500,000 × 6% × 488/365 = **$40,109.59** |
| Interest: 30/360 (480 days) | $40,000.00 |
| Interest: annual compound | $40,509.83 |
| Conversion amount (simple A/365) | **$540,109.59** |
| Cap price | $5,000,000 ÷ 10,000,000 = **$0.50** |
| Note shares | 540,109.59 ÷ 0.50 = **1,080,219** |
| Series A PPS | 15,000,000 ÷ 11,080,219 = **$1.3538** (discount price $1.083 > $0.50, so the cap wins) |
| Series A shares / post FD | 2,216,044 / 13,296,263 |
| Note % / founders % / Series A % | **8.12% / 67.69% / 16.67%** |

The three interest conventions differ by about $500 on this note. Finioo must store the convention per instrument.

### 6.8 Pro rata

**YC side letter, verbatim** [V YC-PR]: "Pro rata share… is the ratio of (x) the number of shares of Capital Stock issued from the conversion of all of the Investor's Safes with a 'Post-Money Valuation Cap' to (y) the Company Capitalization." The right is to buy that share "of Standard Preferred Stock being sold in the Equity Financing". It ends at the initial closing. It exists only for post-money-cap SAFEs [V YC-UG §E.2].

**Carta** [V C-PFFAQ]:
- *Investor pro rata* follows "the NVCA calculation (the proportion of the investor's fully-diluted and converting shares to total fully-diluted and converting shares)".
- *Convertible pro rata* = "converted shares divided by the Company Capitalization" × total new financing allocation.

**Pulley** [V P-GUIDE]: Pro-rata allocation = Ownership % before Series A × round size. Price = Series A PPS (**no discount**). Shares = allocation ÷ price. Pulley also says pro rata is *inside* the stated round: "Total New Money… includes the lead investor and the pro-rata from existing investors" [V P-EQ].

**Golden:**
- Pro rata share = 1,111,111 ÷ 11,111,111 = **10.00%**.
- Right to buy 10% × 2,222,222 = **222,222** Series A shares for **$300,000**.
- If the round stays $3M, the lead's cheque shrinks to $2.7M. If the round grows, recompute everything.

**YC backsolve formula** (how much *extra* the round must sell if new investors insist on their %) [V YC-UG p.1]:

```
Safe Pro Rata Allocation % = NewInvestors% ÷ (100% − SafesWithProRata%) − NewInvestors%
```

- YC's example: 25% ÷ 85% − 25% = **4.41%**. Then: safe dilution 15% × (100% − 39.41%) = 9.09%; options 8% × (100% − 9.09% − 39.41%) = 4.12%; total 52.62%.
- Golden: 16.67% ÷ 90% − 16.67% = **1.85%** extra.
- YC also gives the inverse for capping pro rata grants: SafesWithProRata% = 100% − NewInvestors% ÷ TotalRound%. Example: 100% − 25%/28% = **10.7%** [V YC-UG §E.3].

**Why pro rata still dilutes:** Pulley's example says a 10% post-money SAFE holder with pro rata is protected from new money "but is still diluted by the equity pool increase" [V P-PR2]. In YC Example 1, Investor B ends at **9.06%**, not 10%, for that reason [V YC-UG p.21].

### 6.9 Dilution per holder and fully diluted shares

**Definitions:**
- **Fully diluted** = capital stock + outstanding options + promised options + unissued pool (+ as-converted convertibles in a pro forma). YC's tables show **"Outstanding Ownership"** (excluding the unissued pool) next to **"Fully Diluted Ownership"** [V YC-UG pp.19–30]. Pulley adds: "Legal documents list share counts, not ownership percentages" [V P-GUIDE].
- **Dilution factor** for a holder over an event = 1 − (% after ÷ % before). Carta reports an "Existing stakeholder dilution factor" [V C-ROUND].

**Golden table:**

| Holder | Today | After SAFE | After Series A | Dilution by SAFE | by Series A | Total |
|---|---|---|---|---|---|---|
| Founders | 9,000,000 (90.00%) | 81.00% | **67.50%** | 10.0% | 16.67% | **25.0%** |
| Unissued pool | 1,000,000 (10.00%) | 9.00% | 7.50% | 10.0% | 16.67% | 25.0% |
| SAFE → Series A-1 | — | 1,111,111 (10.00%) | 8.33% | — | 16.67% | — |
| Series A | — | — | 2,222,222 (16.67%) | — | — | — |
| **FD total** | 10,000,000 | 11,111,111 | **13,333,333** | | | |
| Outstanding (excl. unissued pool) | 9,000,000 | 10,111,111 | 12,333,333 | | | |

Founders' outstanding ownership after A = 9.0M ÷ 12.33M = **72.97%**, compared with 67.50% fully diluted. Finioo should show both, labelled, as YC does.

### 6.10 Carta's three "conversion methods": the hidden negotiation

Carta documents this explicitly. It is the clearest statement of a point that spreadsheets usually hide [V C-ROUND]:

| Method (Carta label) | Price per share | Post-round valuation | Who pays for convertibles |
|---|---|---|---|
| **Percentage-ownership** ("Pre-financing dilution"; "most common") | Pre ÷ (Pre FD + Pool increase + **Converted shares**) | Pre + New money | Existing holders only. New investors "best" |
| **Pre-money** ("Post-financing dilution") | Pre ÷ (Pre FD + Pool increase) | Pre + New + **Converted value** | Existing *and* new investors. Founders "best" |
| **Dollars-invested** (not in the founder tool) | Pre ÷ (Pre FD + Pool increase + Converted shares − Shares from convertible principal) | Pre + New + Principal + Interest | Middle |

If you use the post-money pool method, "the option pool increase would be excluded from the denominators" [V C-ROUND].

**Golden under the "Pre-money" method:**
- PPS = 15M ÷ 10,000,000 = **$1.50**. The SAFE still converts at $0.45 → 1,111,111.
- New shares: 3M ÷ 1.50 = 2,000,000. Post FD = 13,111,111.
- Founders **68.64%**, Series A **15.25%**.
- Post-money = 13,111,111 × 1.50 = **$19.67M** = 15 + 3 + 1.667 (the converted value).
- **G1 uses Percentage-ownership.** The spec should name the method.

### 6.11 Exit waterfall with 1x non-participating preference

**Carta's documented algorithm ("breakpoint analysis")** [V C-WF]:
1. **Pay debt.** Non-convertible debt, plus convertibles "initially treated as debt" (principal + accrued interest + any Change-in-Control premium). The total is breakpoint 1.
2. **Pay preferred.** "Liquidation preference = Original Issue Price × Outstanding Shares", × the multiplier, + accrued non-cash dividends. Senior classes are paid first. **Pari passu** classes "split proportionally based on each class's liquidation preference". Example: $30M available vs $20M + $30M prefs → $12M / $18M.
3. **Pay common**, then add groups as they come "in the money":
   - options when the common value per share reaches the strike ("New participants only receive the difference between the current and previous breakpoint share prices");
   - convertibles when "the total value of the converted shares exceeds the convertible's debt payout";
   - **non-participating preferred** when the common price per share passes "its per-share liquidation preference". At that point it "forfeits its liquidation preference".
4. **Final ("infinity") tier.** Everyone shares pro rata.
   - **Participating** preferred takes its pref *and* shares in the rest, optionally up to a cap such as 1.5x.
   - Only **vested** options count unless Accelerated is chosen. Option payouts are **net of exercise cost**.
   - **Unissued pool is not paid.**

The **YC SAFE before a priced round** gets, in a Liquidity Event, the greater of the **Cash-Out Amount** (its purchase amount) and the **Conversion Amount** = Purchase ÷ Liquidity Price. **Liquidity Price** = Post-Money Valuation Cap ÷ **Liquidity Capitalization**, which **excludes the Unissued Option Pool** and excludes SAFEs taking cash [V YC-CAP §1(b), §2]. It is "junior to payment of outstanding indebtedness… on par with… other Safes and/or Preferred Stock… senior to… Common" [V YC-CAP §1(d)].

⚠ **Divergence:** Carta's waterfall treats SAFEs as **debt** in step 1 [V C-WF]. The YC SAFE says it is **on par with preferred, junior to debt** [V YC-CAP]. The pay-out order differs when proceeds are short. Finioo should follow the instrument (YC).

**Golden waterfall after Series A** (Series A 2,222,222 sh, OIP $1.35, pref $3.0M; Series A-1 Safe Preferred 1,111,111 sh, OIP $0.45, pref $0.5M; pari passu, 1x non-participating per YC "identical… liquidation multiple"; founders 9,000,000 common; 1,000,000 unissued pool **excluded**; no debt):

Breakpoints:

| # | Description | From | To | Delta |
|---|---|---|---|---|
| 1 | Series A + A-1 prefs, pari passu | $0 | **$3.50M** | $3.50M |
| 2 | Common alone until $0.45/sh | $3.50M | **$7.55M** | 9,000,000 × 0.45 = $4.05M |
| 3 | Common + A-1 (converted) until $1.35/sh | $7.55M | **$16.65M** | 10,111,111 × 0.90 = $9.10M |
| 4 | Everyone pro rata (∞) | $16.65M | ∞ | — |

Payouts:

| Exit | Series A | Series A-1 (SAFE) | Founders | Who converts |
|---|---|---|---|---|
| $2M | $1,714,286 | $285,714 | **$0** | none (prefs split 3 : 0.5) |
| $3M | $2,571,429 | $428,571 | **$0** | none |
| $5M | $3,000,000 | $500,000 | $1,500,000 | none |
| $10M | $3,000,000 | $769,231 | **$6,230,770** | A-1 converts |
| $16.65M | $3,000,000 | $1,500,000 | $12,150,000 | indifferent point for A |
| $50M | $9,009,008 | $4,504,504 | **$36,486,487** | both convert (= FD-outstanding pro rata) |

**Compared with Finioo's current engine (H-12):** at a $3M exit, naïve pro rata on FD gives founders 67.5% × $3M = **$2.03M**. The correct answer is **$0**. Pro rata is only right above $16.65M, and even then the denominator must be outstanding shares (12.33M), not FD.

**Golden SAFE in a sale *before* the Series A:**
- Liquidity Cap = 9,000,000 ÷ 0.9 = 10,000,000 (unissued pool excluded); SAFE as-converted = 1,000,000 sh.
- **$3M sale:** $0.30/sh → as-converted $300K < $500K → SAFE takes **$500K cash**; founders $2.5M.
- **$10M sale:** $1.00/sh → SAFE converts → **$1.0M**; founders $9.0M.
- This mirrors YC's $10M and $3M examples [V YC-UG pp.21–22].

### 6.12 409A

**What the products document:** process and rules, **not maths**.
- Needed before the first option grant. Refresh at least every 12 months and after a material event; a SAFE or note with a cap is a material event. Safe harbour when done by a qualified independent appraiser, with a written report, within 12 months [V P-409b; https://help.pulley.com/en/articles/4781717].
- Pulley: draft "within just 5 business days"; free in Growth; "over 2,000 valuations" [V P-409a].
- Carta: "proprietary modeling software to assign an initial value to all share classes"; the waterfall plus "OPM engine" computes breakpoints [S: https://carta.com/blog/the-carta-409a-valuation-process/ ; V C-RN].
- The methodology (OPM backsolve, DLOM) is **not documented** by either product. Third parties describe the OPM backsolve: each class is a call option whose strikes are the waterfall breakpoints [3P: https://wipfli.com/insights/articles/vflt-your-startups-409a-valuation-and-the-backsolve-method].

**Finioo implication:** do not compute 409As. Store the 409A FMV and its expiry as an input. Reuse the waterfall breakpoints (§6.11), which are also the OPM strikes, if a rough "common value" estimate is ever needed. Label it "not a 409A".

### 6.13 Anti-dilution (documented by Carta only)

Types supported: broad-based weighted average, narrow-based weighted average, full ratchet [V C-AD].

```
Conversion Ratio = Original Issue Price ÷ Conversion Price
```

Carta does **not** publish the weighted-average formula. The standard NVCA formula is CP₂ = CP₁ × (A + B) ÷ (A + C), where:
- A = shares outstanding before;
- B = shares the new money would buy at CP₁;
- C = shares actually issued.

That formula is from general knowledge, UNVERIFIED against these sources. **Out of Finioo V1 scope** (down rounds).

### 6.14 What they do **not** document

- Pulley's full SAFE share formula: only "post-money = pre-money + investment… we use the ownership percentage method" [V P-SHARES].
- Pulley's waterfall algorithm (no help article found).
- Carta's note interest formula: day-count conventions are given, compounding maths is not.
- Rounding rules (whole shares, price decimals). We inferred YC's from its examples.
- Carta's founder SAFE tool states no formulas at all [V C-SAFE].
- 409A methodology in both products.
- Carta's "industry benchmarks" used to pre-fill pre-money and investment [V C-SAFE]: the source data is not disclosed.

### 6.15 Calculation pipeline (how the pieces fit)

```mermaid
flowchart LR
  A[Cap table: common, options, promised, unissued pool] --> B[Convertibles list]
  B --> C1[Pre-money SAFEs & notes: price = cap ÷ preFD+poolIncrease]
  C1 --> C2[Post-money SAFEs: CC = FD ÷ 1-Σown; shares = CC×own]
  C2 --> D[Pool top-up X solve to target % post]
  D --> E[Round PPS by conversion method]
  E -->|circular: discount, greater-of| C1
  E --> F[New money shares, pro rata allocation]
  F --> G[Pro forma: FD & outstanding % per holder]
  G --> H[Waterfall: debt → prefs pari/senior → common → conversions → ∞]
```

---

## 7. Templates and industries

- **No industry templates.** Neither product has sector templates (healthcare or otherwise). The model is the same securities ledger for every company.
- **Healthcare touchpoints:** Pulley's pro rata article uses a "health tech startup raising a $3 million Series A" with "Anatomy Capital, a founder-focused health tech fund" [V P-PR1]. Pulley's valuation team cites biotech experience [V P-409a]. Pulley's site lists "Coravista health" among its logos [V P-FUND]. None of this is hospital-specific.
- **Country fit for Finioo's personas:**
  - The YC SAFE is a US (Delaware) instrument. YC also publishes **Canada, Cayman and Singapore** cap-only SAFEs and side letters [V YC-DOCS]. These are relevant to Bangladeshi SaaS founders, who usually raise through a Delaware or Singapore holding company (see `seg-market-bd`).
  - There is **no Bangladesh form**.
  - A Bangladesh hospital project (persona B) raises sponsor equity and term debt, not SAFEs. The waterfall-with-debt logic (§6.11 step 1) and the sponsor/JV split are what carry over.
  - Pulley could not model in multiple currencies [V P-CUR]. Finioo must handle **USD instruments on a BDT cash model**.

---

## 8. What Finioo should copy, what to avoid, and why

### Copy

1. **Pulley's four-input round screen**: new money, pre-money, *target pool % after the round*, closing date. Show a **step-by-step pro forma** (today → SAFE conversion → pool top-up → new money) with every holder's shares and %. This is the single feature founders praised. Our `CapTableView` already has this shape.
2. **Carta's live sensitivity**: a **pre-money slider** in the SAFE model [V C-SAFE], and a **payout curve by exit value** in the waterfall [V C-WF]. Founders understand curves faster than tables.
3. **Name the hidden choices**: Carta's *conversion method* and *pool method* settings. Default to the market standard (percentage-ownership, pre-money pool). Have the AI *say so* in one sentence ("Your Series A price assumes the SAFE converts inside the $15M pre-money…").
4. **Breakpoint table + plain-English payout**: Carta's From / To / Delta / Value-in-tier and its "layer cake" analogy [V C-WF] are well suited to an engineer founder.
5. **Excel export with live formulas** (both products), including the circular calculations: Pulley's "Circuit breaker" cell plus the iterative-calculation instruction [V P-XL]. This matches comp-startup-smb's portability lesson.
6. **Show both "fully diluted" and "outstanding" %**, as YC's tables do.
7. **YC fixed-percentage and MFN handling**, because many seed founders take the YC deal [V YC-DEAL; C-FIX].
8. **409A as an input with an expiry reminder**, as Pulley does [V P-409b], not as a computation.

### Avoid

1. **Becoming a system of record** (repeat of comp-startup-smb §2.20). Pulley raised >$50M and still shut down. Stay a **model linked to the cash plan**, with import from Carta (CSV / MCP).
2. **Directionally-correct maths.** Carta admits its founder tool is "only meant to be directionally correct" [V C-PFFAQ]. Pulley's "≈25% + 6%" shortcut is loose [V P-EQ]. Finioo's promise is accuracy: implement the exact CC algebra, the greater-of test and the pool solve, and test them against YC's published numbers (§9 tests T-1 to T-6).
3. **Treating SAFEs as debt in the waterfall** (Carta [V C-WF]). Follow the YC instrument: on par with preferred, junior to debt.
4. **Paying out the unissued pool at exit** (our H-12 bug), and pro-rata-only exits. Both are wrong below the conversion breakpoints.
5. **Paywalling multi-round modelling** (Carta "Premium") or lacking it altogether (Pulley [V P-LIM]). Founders need SAFE → Seed → A in one chain, linked to runway.
6. **Pre-filling valuations from undisclosed "industry benchmarks"** without showing the source. If Finioo's AI suggests a valuation, cite where it came from.
7. **Single-currency modelling** (Pulley).

### Why this matters for Finioo specifically

Persona A (SaaS founder) needs the round maths **connected to the cash model**: SAFE cash in month 3, Series A in month 18, the pool top-up feeding the hiring plan. Neither Carta nor Pulley does this; they stop at ownership. That gap is Finioo's wedge. The fundraising maths must still be at least as correct as Carta's, because a founder will check our numbers against the lawyer's pro forma.

---

## 9. Core formula requirements extracted

Each line gives a short name, the formula, and the source. Prefixes: YC-UG = SAFE User Guide; YC-CAP/DISC/MFN/PR = YC forms; C- = Carta support; P- = Pulley.

1. **Post-money**: Post = Pre + New money; New investor % = New ÷ Post. [YC-UG p.3; C-ROUND Ex.A; P-EQ]
2. **Round PPS, percentage-ownership method (default)**: PPS = Pre ÷ (Pre FD + Pool increase + Converted shares). [YC-UG p.20; C-ROUND]
3. **Round PPS, "pre-money" method (option)**: PPS = Pre ÷ (Pre FD + Pool increase); Post = Pre + New + Converted value. [C-ROUND]
4. **Round PPS, dollars-invested method (option, V1.x)**: PPS = Pre ÷ (Pre FD + Pool inc + Converted − Shares from principal). [C-ROUND]
5. **New shares** = floor(New money ÷ PPS), with PPS held at a fixed precision (YC uses 4 dp). [YC-UG p.20, inferred]
6. **Pool top-up, pre-money method**: X = [t × (Post/Pre) × PreFD − Unissued] ÷ [1 − t × (Post/Pre)], with t = target available pool % post. [C-ROUND rule; YC-UG Ex.1 numbers; algebra ours]
7. **Pool top-up, post-money method**: the pool is created after the money, so X is excluded from the PPS denominator and everyone, including new investors, is diluted. [C-ROUND Ex.C]
8. **Post-money SAFE Company Capitalization**: CC = (issued stock + outstanding options + promised options + unissued pool + other converting securities' shares) ÷ (1 − Σ post-money-SAFE ownership). Excludes the round's pool increase unless promised options exceed the unissued pool. [YC-CAP §2; YC-UG p.20]
9. **Post-money SAFE ownership** = Purchase ÷ Post-money cap; shares = floor(CC × ownership). [YC-UG Quick Start, p.20]
10. **Safe Price** = Post-money cap ÷ CC. [YC-CAP §2; P-HOW]
11. **Greater-of conversion**: shares = max(Purchase ÷ Standard PPS, Purchase ÷ Safe Price). If the Standard leg wins, the holder gets Standard Preferred, and the PPS solve becomes circular. [YC-CAP §1(a); YC-UG §B.2–B.3, Ex.1 Q5]
12. **Pre-money SAFE / note cap price** = Pre-money cap ÷ (Pre-financing FD + Pool increase), excluding all SAFEs and notes. [YC-UG §B.4, Ex.2; C-ROUND; P-GUIDE]
13. **Mixed stack order**: convert pre-money instruments first; their shares enter post-money CC. [YC-UG Ex.2]
14. **Discount price** = Standard PPS × (1 − discount). [YC-DISC; P-GUIDE]
15. **Convertible price** = MIN(cap price, discount price, round PPS). [C-ROUND; P-GUIDE]
16. **MFN**: the MFN instrument adopts the full terms of the best later convertible before conversion (no cherry-picking, one-time). With none, it converts at the round PPS; in a sale before then, Cash-Out = Purchase. [YC-MFN §1, §3; YC-UG App. I; YC-DEAL]
17. **Fixed-% convertible (YC 7%)**: shares = CC × fixed %, with pre/post capitalization type and target class. [C-FIX; YC-DEAL]
18. **Note interest**: simple = P × r × days ÷ basis; compound = P × [(1 + r)^(days/365) − 1]; day count ∈ {Actual/365, 30/360, Actual/360}; accrue to the closing (or exit) date; conversion amount = P + interest. [C-DC; P-EQ; C-WF; S C-EU-CLN]
19. **YC pro rata share** = SAFE conversion shares ÷ CC; right = share × Standard Preferred sold, at the Standard PPS (no discount). [YC-PR; P-GUIDE]
20. **NVCA investor pro rata** = holder's (FD + converting) shares ÷ total (FD + converting) shares. [C-PFFAQ]
21. **Pro rata sits inside the stated round** unless the round size is changed. [P-EQ]
22. **YC pro rata backsolve**: extra % = N ÷ (1 − P) − N; inverse cap on grants: P_max = 1 − N ÷ Total round %. [YC-UG p.1, §E.3]
23. **Fully diluted** = stock + outstanding options + promised + unissued pool (+ as-converted convertibles in pro forma). **Outstanding** excludes the unissued pool. Report both. [YC-UG tables]
24. **Dilution factor** per holder per event = 1 − %after ÷ %before. [C-ROUND]
25. **Liquidation preference** = OIP × outstanding shares × multiple + accrued dividends. [C-WF]
26. **Waterfall order**: debt (incl. note principal + interest + CoC premium) → preferred by seniority (pari passu: split in proportion to preference) → common → add options at strike (net of exercise cost; vested only unless accelerated) → convert convertibles when converted value > debt payout → convert non-participating preferred when common PPS > its per-share preference → ∞ tier pro rata. [C-WF]
27. **Participating preferred**: pref + pro rata share of the remainder, stopping at the cap multiple if set. [C-WF]
28. **SAFE in a Liquidity Event**: max(Cash-Out = Purchase, Conversion Amount = Purchase ÷ (Cap ÷ Liquidity Cap)). Liquidity Cap excludes the unissued pool and cash-out instruments. Ranks on par with preferred, junior to debt (**not** treated as debt). [YC-CAP §1(b), §1(d), §2; contrast C-WF]
29. **Safe Preferred Stock** liquidation amount per share = Safe Price, so the aggregate equals the Purchase Amount (1x, same multiple as Standard). [YC-UG §B.1–B.2, p.21 table]
30. **Unissued pool gets no exit proceeds.** [YC-CAP Liquidity Capitalization; C-WF]
31. **409A as an input**: FMV per common share + report date; invalid after 12 months or a material event (incl. a capped SAFE or note). Block or flag grants below FMV. [P-409b]
32. **Anti-dilution (V1.x)**: Conversion ratio = OIP ÷ Conversion price; broad/narrow weighted average and full ratchet. [C-AD]
33. **Precision rule**: exact rational maths for circular solves; round shares down once, at the end. [inferred from YC-UG; G1 off-by-one finding §6.2]

**Acceptance tests to add to the golden suite** (all numbers from published sources):
- **T-1** YC Ex.1: CC 11,764,705; 588,235 / 1,176,470; PPS $1.1144; pool +1,695,000; Series A 4,486,719 sh.
- **T-2** YC Ex.1 Q5: Investor B takes 1,216,360 sh (the Standard leg wins); Investor A 590,334; PPS $0.6577.
- **T-3** YC Ex.2: pre-money SAFE $0.3248 → 615,763; post-money CC 11,795,292.
- **T-4** YC liquidity: $10M → A 561,764 sh, $0.8901/sh; $3M → both cash out.
- **T-5** Carta pool examples B/C: 10% / 80% and 9% / 81%.
- **T-6** G1: 1,111,111 @ $0.45; $1.35; 2,222,222; 67.50 / 7.50 / 8.33 / 16.67%. G1 shuffle (10% target): X 378,788; $1.3055; 65.27 / 8.06 / 10.00 / 16.67%. G1 waterfall at $3M / $10M / $50M as in §6.11.

---

### Source key (all accessed 2026-10-21)

- **YC-UG**: YC Post-Money Safe User Guide (v1.2, Feb 2023, current link): https://bookface-static.ycombinator.com/assets/ycdc/SAFE%20User%20Guide-a47c6588327d73aa2799e61ed7c2cae9f1a0ee9acfa9c43b62039dc06e715832.pdf (Feb 2023 copy: https://bookface-static.ycombinator.com/assets/ycdc/Website%20User%20Guide%20Feb%202023%20-%20final-28acf9a3b938e643cc270b7da514194d5c271359be25b631b025605673fa9f95.pdf)
- **YC-CAP**: https://bookface-static.ycombinator.com/assets/ycdc/Postmoney%20Safe%20-%20Valuation%20Cap%20Only%20-%20FINAL-f2a64add6d21039ab347ee2e7194141a4239e364ffed54bad0fe9cf623bf1691.docx
- **YC-DISC**: https://bookface-static.ycombinator.com/assets/ycdc/Postmoney%20Safe%20-%20Discount%20Only%20-%20FINAL-b9ecb516615d60c6c4653507442aa2561023004368232b7d6e75edc9629acc99.docx
- **YC-MFN**: https://bookface-static.ycombinator.com/assets/ycdc/Postmoney%20Safe%20-%20MFN%20Only%20-%20FINAL-2bc87fa3d2ec5072a60d653aec9a885fb43879781e44341fa720a8e7d1cc42ff.docx
- **YC-PR**: https://bookface-static.ycombinator.com/assets/ycdc/Pro%20Rata%20Side%20Letter-d6dd8d827741862b18fba0f658da17fb4e787e5f2dda49584b9caea89bf42302.docx
- **YC-DOCS**: https://www.ycombinator.com/documents
- **YC-DEAL**: https://www.ycombinator.com/deal
- **C-KB**: https://support.carta.com/kb/en/scenario-modeling-424055
- **C-ROUND**: https://support.carta.com/kb/guide/en/how-to-model-a-priced-round-9cH5WJu18X/Steps/3724599
- **C-SAFE**: https://support.carta.com/kb/guide/en/how-to-use-the-safe-modeling-tool-0O11w3ZebE/Steps/3842763
- **C-WF**: https://support.carta.com/kb/guide/en/how-to-model-your-exit-using-waterfall-U1Ndh9Uk4h/Steps/3838371
- **C-PF**: https://support.carta.com/kb/guide/en/how-to-build-a-pro-forma-model-FxlKgFnPKK/Steps/3709642
- **C-PFFAQ**: https://support.carta.com/kb/guide/en/frequently-asked-questions-about-the-deal-pro-forma-tool-L6JEqtVb3A/Steps/3709774
- **C-FIX**: https://support.carta.com/kb/guide/en/how-to-add-a-fixed-percentage-convertible-e-g-techstars-yc-to-a-pro-forma-TqZsbV5Iio/Steps/3709742
- **C-AD**: https://support.carta.com/kb/guide/en/how-to-add-anti-dilution-provisions-to-a-pro-forma-model-bsz6lsRw0j/Steps/3709684
- **C-DC**: https://support.carta.com/kb/guide/en/how-to-select-a-day-count-basis-for-interest-accrual-on-convertible-notes-Ceo7oCNH1e/Steps/3725408
- **C-RN**: https://releasenotes.carta.com/sg/en/
- **C-EU-CLN** [S]: https://support.europe.carta.com/hc/en-gb/articles/4408743845905-Issuing-Convertible-Loan-Notes-Individually
- **P-HOW**: https://help.pulley.com/articles/4781657-how-do-post-money-safes-convert
- **P-EQ**: https://help.pulley.com/en/articles/4781661-how-do-i-model-an-equity-round-ex-series-a
- **P-MOD**: https://help.pulley.com/en/articles/4781672-how-do-i-model-fundraising-on-pulley
- **P-SHARES**: https://help.pulley.com/en/articles/5407654-how-does-the-fundraiser-modeler-calculate-the-number-of-shares-for-a-safe
- **P-XL**: https://help.pulley.com/en/articles/5519114-how-do-i-use-the-excel-version-of-fundraising-modeling
- **P-NEW**: https://help.pulley.com/en/articles/6128777-how-do-i-create-a-new-fundraising-model
- **P-LIM**: https://help.pulley.com/en/articles/6128828-what-are-the-limitations-of-pulley-s-fundraising-modeler
- **P-PR1**: https://help.pulley.com/en/articles/4781472-how-do-pro-rata-rights-impact-me
- **P-PR2**: https://help.pulley.com/en/articles/4781654-how-does-pro-rata-affect-my-dilution
- **P-PREPOST**: https://help.pulley.com/en/articles/4781671-how-do-i-know-if-my-investment-is-a-pre-money-or-post-money-safe
- **P-CN**: https://help.pulley.com/en/articles/6080410-how-do-i-record-a-convertible-note
- **P-CUR**: https://help.pulley.com/en/articles/5407696-does-pulley-support-modeling-in-multiple-currencies
- **P-409a**: https://help.pulley.com/en/articles/4781719-how-are-409a-valuations-done-on-pulley
- **P-409b**: https://help.pulley.com/en/articles/15555315-understanding-409a-valuations
- **P-GUIDE**: https://pulley.com/guides/modeling-dilution
- **P-FM**: https://pulley.com/fundraising-modeling
- **P-FUND**: https://pulley.com/products/fundraising
- **P-PRICE**: https://pulley.com/pricing
- **P-FAQ**: https://pulley2025.pulley.com/guides/faq-what-is-happening-with-pulleys-shutdown
- **Reviews** [3P]: https://findstack.com/products/pulley/reviews ; https://findstack.com/products/carta/reviews ; G2 and Capterra returned 403 (search snippets only).
- **News** [3P]: https://www.remio.ai/post/pulley-shutdown-ends-a-seven-year-challenge-to-carta ; https://runtimewire.com/article/pulley-shuts-down-carta-customer-migration ; https://techcrunch.com/2024/01/08/after-taking-credibility-hit-carta-announces-it-is-exiting-the-secondaries-business-we-have-decided-to-prioritize-trust ; https://eqvista.com/pulley-shutdown-key-date-data/
- **Carta pricing** [S, UNVERIFIED]: https://carta.com/partners/partner-pricing/ ; https://www.capterra.com/p/220278/Carta/pricing/ ; https://costbench.com/compare/carta-vs-pulley/
- **Carta MCP** [S, UNVERIFIED]: https://mcpservers.org/remote-mcp-servers/carta ; https://docs.carta.com/api-platform/docs/carta-mcp (404 on access)
