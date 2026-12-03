# Step 3 brief: three design directions on the same screens

**Date:** 2026-10-21

**Status:** brief for building directions A, B and C.

**Read first:**
- [`README.md`](README.md): brand decisions B1–B8.
- [`PRINCIPLES.md`](PRINCIPLES.md): 12 approved principles.
- [`03-brand-kit.html`](03-brand-kit.html): logo symbols, the glasses mascot and its six states, and the palette. Fox orange is **Ember `#F08223`**.
- [`../../v1-discovery/FINIO_V1_PRODUCT_UNDERSTANDING.md`](../../v1-discovery/FINIO_V1_PRODUCT_UNDERSTANDING.md): §0, §2.3, §3.2–3.5 and §7.1–7.7.

## What every direction must show (the same content, so they can be compared)

Each direction is **one HTML page** (a claude.ai artifact) with:

1. A **header** with:
   - the direction's name and a short idea statement;
   - its type choices: Latin, Bangla, and numbers;
   - its core tokens as swatches.
2. A **scene switcher** with four desktop screens. Each screen sits in a laptop-size frame, about 1280×800, scaled to fit the page width.
3. A **light/dark toggle** on the page that sets `data-theme` on `<html>`, so both themes can be compared.
4. A short **"why this direction"** note.
5. A short **"trade-offs"** note.

Every screen uses the agreed shell: **chat on the left (~360–400 px), with the panel on the right showing whatever the conversation is about**, plus tabs: Home · Build · Results · Scenarios · Funding · Outputs · History. The chat header holds the **Finioo glasses mascot**, using the brand-kit geometry with ears off and the states from the brand kit. Composer hint: "Ask Finioo… · hold ⌥ to speak". The compact wordmark or the glasses mark sits in the top-left.

### Screen 1: First run (SaaS founder)
- **Chat:**
  - Finioo: "Tell me about your business."
  - Founder: "B2B SaaS for clinics in Dhaka. ৳3,000 a month per clinic, 52 paying clinics, 6 people."
  - Finioo: "How much cash do you have in the bank today?"
  - Founder: "৳38.5 lakh"
  - Finioo: "Got it. What's your monthly churn? If you're not sure, I can propose one."
  - Founder: "Not sure"
- **AI-proposed value card** in the chat:
  - Churn **2.5% / month**, range 1.5–4.0%.
  - Source: "SMB SaaS benchmark (example source)".
  - Label: "AI-proposed".
  - Buttons: [Use 2.5%] [Change].
- **Right panel**, building live:
  - KPIs: **MRR ৳1.56 L** · **Runway 8.4 mo** · **Cash-zero Jun 2027**.
  - A cash curve drawing from ৳38.5 L down to zero in Jun 2027.
  - "Still to fill": pricing tiers · hiring plan · fundraising.
  - A progress sense, for example "Model 40% complete".

### Screen 2: Return-visit home (SaaS founder, a month later)
- **Chat:**
  - Finioo opens with: "Welcome back, Nadia. Since 20 Sep your runway fell from 9.0 to 7.2 months, mostly because churn rose to 3.5% (plan 2.0%)."
  - Founder: "Move the two February hires to April."
  - **Change card:** "2 changes applied · Runway 7.2 → 8.4 mo · Cash-zero Apr → Jun 2027 · [Undo]".
  - The glasses show the "done" state.
- **Right panel (Home):**
  - KPIs with arrows showing which way each moved:

    | KPI | Value | Change |
    |---|---|---|
    | Runway | 8.4 mo | ▲1.2 vs before the change; ▼0.6 vs last visit |
    | MRR | ৳1.56 L | ▲8% |
    | Churn | 3.5% | ▲1.5 pts, shown red-amber |
    | CAC payback | 7.7 mo | — |

  - **What changed since your last visit:** October actuals imported: revenue +4% vs plan, churn 3.5% vs 2.0% plan. "You (via Claude · MCP) added 2 hires in Feb."
  - **Top recommendations**, each with its impact pre-computed and a button:
    1. **Start your raise by December.** Runway is below the 9-month safe line. [See plan]
    2. **Offer annual plans at 15% off.** Brings ৳4.8 L of cash forward. [Apply]
    3. **Fix churn first.** Each 0.5 pt of churn costs about 0.4 months of runway. [Explore]

### Screen 3: Hospital founder, DSCR view
- **Context:** "Shanti General Hospital · 250 beds · Mirpur, Dhaka". Label it "Example model" in the UI.
- **Chat:**
  - Founder: "Will the bank accept this?"
  - Finioo: "Not yet. DSCR is below the bank's 1.25 minimum in years 1–4. Three ways to fix it:"
  - Then the recommendation cards (below).
  - The glasses show the "alert" state.
- **Right panel:**
  - KPIs:
    - **Total project cost ৳420 Cr**
    - **Debt ৳252 Cr · Equity ৳168 Cr (60:40)**
    - **Loan 10 yr @ 11.5%, 3-yr grace**
    - **Break-even occupancy 58%**
  - **DSCR chart** for operating years Y1–Y10: 0.62, 0.88, 1.04, 1.18, 1.31, 1.42, 1.51, 1.58, 1.63, 1.69. Draw a **minimum line at 1.25**. Y1–Y4 are below it and drawn in the risk colour. Values are labelled.
  - **Occupancy ramp** Y1–Y5: 35%, 52%, 64%, 72%, 76%.
  - **Project cost breakdown** (৳ Cr): Land 95 · Building 170 · Medical equipment 110 · Pre-operating 15 · Interest during construction 18 · Working capital 12 = 420.
  - **Recommendations:**
    1. Phase 100 beds to year 3. Debt falls by ৳58 Cr and DSCR rises in Y1–Y2. [Simulate]
    2. Ask the bank for a 4-year grace period. [Simulate]
    3. Raise the equity share to 45%. [Simulate]

### Screen 4: Financial statement table (SaaS founder, Results tab)
- **Title:** "Income statement · ৳ lakh · fiscal year Jul–Jun". Toggles: [Monthly | Quarterly | Yearly] [৳ | $] [lakh/crore | million].
- **Columns:** FY27 · FY28 · FY29. FY27 is labelled "Actual + forecast"; the others "Forecast".

| Line | FY27 | FY28 | FY29 |
|---|---|---|---|
| Revenue | 24.6 | 58.0 | 131.0 |
| Cost of revenue | (5.4) | (12.2) | (26.2) |
| **Gross profit** | **19.2** | **45.8** | **104.8** |
| Gross margin | 78.0% | 79.0% | 80.0% |
| Sales & marketing | (22.0) | (32.0) | (42.0) |
| Research & development | (31.5) | (40.0) | (50.0) |
| General & admin | (9.8) | (14.0) | (20.0) |
| **EBITDA** | **(44.1)** | **(40.2)** | **(7.2)** |
| Depreciation & amortisation | (1.2) | (1.8) | (2.4) |
| **Profit before tax** | **(45.3)** | **(42.0)** | **(9.6)** |
| Tax (minimum tax, estimate) | (0.2) | (0.4) | (0.8) |
| **Net profit** | **(45.5)** | **(42.4)** | **(10.4)** |

- **Check strip:** "✓ Balance sheet balances · ✓ Cash flow ties both ways · 19 checks passed".
- **Explain this number:** one cell (FY28 Revenue 58.0) is selected and opens an **explain popover** showing:
  - **Formula:** Σ monthly MRR × 12 months.
  - **Drivers:** Clinics (start 52 → end 140), ARPA ৳3,000 → ৳3,450, churn 2.5%.
  - **Source tags:** "Actual" (Jul–Oct 2026) · "Forecast" · "AI-proposed: churn".
- **Chat:** Founder: "Why does R&D jump in FY28?" Finioo answers that 3 engineers are hired in Q1 FY28 per the hiring plan, with a link "show in Build".
- The tax line carries an **"estimate"** label (principle 9).

### Bangla check (all directions)
Somewhere on screen 1 or 2, show one Finioo message in Bangla with a Bangla number, to test the type pairing: "আপনার রানওয়ে এখন ৮.৪ মাস। ক্যাশ শেষ হবে জুন ২০২৭-এ।"

## Constraints (from the decisions and principles)
- **Minimal, modern, Apple-like.** No generic SaaS dashboard look and no "AI-generated" clichés:
  - purple gradients;
  - cream plus serif plus terracotta;
  - emoji icons;
  - everything centred;
  - a uniform heavy radius;
  - a thick coloured side-stripe on cards.
- **Neutral interface. Ember `#F08223` is used only for the brand moment and the main action**, and never for small text. Forest green `#1F4D3A` may appear as brand ink but is not required in the UI. Red or amber only for real risk.
- **Numbers:** tabular figures everywhere, big and crisp. Negative numbers in brackets in statements.
- **Interactive bits that sell the feel:**
  - the change card's **Undo** works, and the KPI digits **roll** back and forth;
  - the glasses animate their state;
  - hovering any KPI shows its explain hint;
  - all motion respects `prefers-reduced-motion`.
- **Data is example data.** Mark it "Example" wherever someone might take it for real figures.

## Page contract (claude.ai artifacts)
- No `<!doctype>`, `<html>`, `<head>` or `<body>` tags. Start the file with `<meta charset="utf-8">`, `<title>`, `<meta name="claude:viewport-fit-sides" content="cover">`, then the font links and `<style>`.
- **Fonts:** Google Fonts only, via a `<link>` to fonts.googleapis.com, each with a real fallback stack. No other external resources. No libraries are needed.
- **Theme:**
  - Every colour is a token, defined first on bare `:root` with light values.
  - Dark values go in `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { … ; color-scheme: dark } }` and again in `:root[data-theme="dark"] { … ; color-scheme: dark }`.
  - For a dark-first direction, mirror the whole pattern.
  - `body` sets `background` and `color` from tokens.
  - No literal colours that work in one theme only.
- **Layout:**
  - The page side gutter is `padding-left: max(16px, env(safe-area-inset-left, 0px))`, with the matching `padding-right`, and `padding-block` for vertical spacing.
  - Works at 400 px phone width: the screen frames scale down, or scroll horizontally inside their own `overflow-x: auto` container.
  - The page body never scrolls sideways.
- **Code:** no `alert`, `confirm` or `prompt`. Visible focus states. Close every tag. Any `localStorage` use goes in `try`/`catch`.
- **Copy:** plain, specific and active. Name things the way founders say them.
