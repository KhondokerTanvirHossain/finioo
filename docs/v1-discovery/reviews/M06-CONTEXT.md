# Context: read before the spec

**Finioo** is a business-modelling SaaS: three-statement forecasts, metrics and scenarios. One engineer with an AI assistant is building it as a **side project**. It is Bangladesh-first (BDT, lakh/crore, Bangladesh tax and VAT) and also global.

## Already decided: do not reopen
- **The engine is generic, and templates are configurations of it.** V1 templates: SaaS (flagship), Blank, Supershop/retail and **Services/agency**. Hospital and other templates come after V1.
- **Manual-first.** All maths is deterministic engine code from a verified formula catalogue. The AI only changes input values, switches components on or off, and adds or removes items of types already in the model. It never writes formulas or creates structure, so every metric is engine code, never AI arithmetic.
- **First screen:** chat-first, plus a "Fill it in myself" manual form.
- **IFRS for SMEs** in V1.
- **Reference-first.** Every rule must cite an authoritative source; unsourced items are UNVERIFIED and never ship as defaults.
- **Module 1 decisions are accepted:**
  - one list (dimension) per line;
  - the BD festival bonus is on (up to one month's basic after a year of service);
  - rounding matches Excel;
  - a funding-gap line, never negative cash.
- **Bangladesh VAT:** monthly returns and settlement (restored by the 14 Oct 2026 ordinance). The 4% VAT turnover-tax regime applies to turnover of ৳30–50 lakh. Turnover (income) tax applies when receipts are ≥ ৳50 lakh.
- **DSCR:** Bangladesh Bank form, EBITDA ÷ (interest + principal due).
- **Module 1's services primitives are accepted:** billable hours with a demand cap; contracts recognised straight-line, by % complete, by milestone or at a point in time; retainers; contractors; collection profiles; bad debt labelled as an expected-loss planning forecast (Section 11 uses incurred loss). The golden model G3 (a services agency) is part of Module 1.
- **FX:** in V1, foreign-currency revenue is translated for convenience only; full FX accounting is later.
- **The AI's permission boundary (FD-33, accepted):** the AI may set input values, toggle components, add or remove instances of existing types, and manage scenarios. It may never create structure, wiring or formulas. API and MCP tokens have the same limits (FD-37).
- **Templates M02–M04 and the metrics library M05 are written and under separate review.** Where their interviews disagree with Module 6, Module 6 lists the mismatch and the templates will be corrected; you don't need to review the templates themselves.
