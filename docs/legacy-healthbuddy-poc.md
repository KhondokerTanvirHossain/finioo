# HealthBuddy Calculator PoC (Legacy Archive)

> **Reference only.** The PoC is frozen; Finioo rebuilds the core from scratch. Its own invented financial logic scored **2.5/10** on accuracy (`docs/v1-discovery/research/02-accuracy-audit.md`). `M02 §13.2` maps every old input.

---

## What It Was

A single-company financial model for **Niramoy / HealthBuddy**, a Bangladesh healthtech SaaS, built Dec 2025 – Feb 2026 as an investor and planning tool. It is the predecessor of Finioo.

- **Stack:** Next.js 16, TypeScript, Tailwind CSS, Vitest (99 passing tests), Docker deploy to EC2.
- **Scope:** one page with 13 tabs — a 5-scenario healthtech forecast (122 input fields, 83 monthly output series), dashboards, unit economics, MRR waterfall and movements, sensitivity, synthetic cohorts, a three-statement view, cap table with dilution and waterfall, fundraising and runway, plans and pricing, pitch deck, full-screen input editor with live impact.
- **Currency:** BDT stored, with a display-only currency toggle.

---

## Code Map (`healthbuddy-calculator/`)

| Folder | Contents |
| --- | --- |
| `lib/` | `calculations.ts`, `formulas.ts`, `scenarios.ts`, `capTableCalculations.ts`, `mrr-movements.ts`, `advanced-metrics.ts`, `validation.ts`, `export.ts`, tests |
| `components/` | Input panels and sidebars, charts, cap table, financial statements, fundraising, detailed breakdown, pitch deck, plans and pricing, full-screen editor, UI kit |
| `docs/` | Roadmaps, test plans, pricing strategy, Bangladesh defaults, health-sector geography, investor pitch deck, 5 Bangladeshi startup case studies |

---

## Also in the Upstream Repo Root

- Early planning guides (`START_HERE`, `ACTION_PLAN`, `HOW_TO_USE_CALCULATOR`, `SIMPLE_NUMBERS_EXPLAINED`), data-source guides and CSVs, TAM/SAM/SOM correction, deployment guides, `Healthbuddy Calculator.xlsx`, and the standalone `healthbuddy-calculator.html`.
- `docs/` CFO and engineering perspective requirements (v1, v2), UI/UX review and implementation guide.

---

## What Carries Over to Finioo

- The input inventory (as a checklist, not as logic).
- The `AssumptionCard` idea (number field + slider + benchmark band) — kept in the design system.
- Bangladesh case studies and market data as research background.

See [Document Library](./document-library.md) (section: *HealthBuddy PoC (legacy)*) for every PoC document.
