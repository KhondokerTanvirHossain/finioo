# Research, Competitors & Formulas

## Formula Foundation

- **Formula Catalogue:** 414 entries across 13 domains, with 19 founder decisions and 72 gap entries (`docs/v1-discovery/formulas/FORMULA-CATALOGUE.md`).
- **Phase 3 verification** against authoritative sources (IFRS / IFRS for SMEs, YC SAFE docs, Bangladesh Bank formats, competitor help centres):

| Verdict | Count |
| --- | --- |
| Confirmed | 208 |
| Corrected (the corrected rule is used) | 57 |
| Conflict (founder decision) | 12 |
| No authority (`UNVERIFIED`) | 137 |

Source files: `sources-A-G-L-M.md`, `sources-B-C-H.md`, `sources-D-E-F-J.md`, `sources-I-K.md`. Engine-level formula decisions were accepted in `D12`; metric definitions live in `M05`; hospital-only formulas wait for that template.

- Research summary page: [Market leaders and formulas](https://claude.ai/artifact/9P6jbA5Hu7RCMFK1pF76Nw)
- Decisions review page: [What we decided](https://claude.ai/artifact/VQmdRC6eyo4pkkSMyjYbY2)

---

## Competitor Teardowns (2026-10-21)

All in `docs/v1-discovery/competitors/`.

| Competitor | What We Take From It |
| --- | --- |
| **cfo.ai "Ari" (formerly Runway)** | Named line items, precedence, scenarios as diffs. Its AI writes formulas — Finioo's never does (`D9`). |
| **Causal (now Lucanet xP&A)** | Engine rules for drivers and dimensions |
| **LivePlan** | Forecast blocks, billable hours, months on hand, inventory turnover |
| **Brixx (+ IdeaBuddy)** | Components as activities, stock purchase methods, write-off, VAT |
| **Carta + Pulley** | Fundraising maths written out: SAFEs, option pool, waterfall |
| **AI plan generators + ProjectionHub** | What near-free AI plans do and don't do |

---

## Research Reports (`docs/v1-discovery/research/`)

- **01 PM product audit** — where the PoC stood (13 tabs, 122 inputs, 83 output series).
- **02 Accuracy audit** — the PoC's invented logic scored **2.5/10** on accuracy; the reason for reference-first.
- **03 CEO / CFO / hospital-promoter fit** — personas, segment ranking, core object model.
- **AI architecture** — command bus and MCP-first design (formula-authoring part superseded by `D9`).
- **Competitive intelligence** — AI-native tools, mid-market FP&A, startup/SMB tools.
- **Segments** — healthcare providers; Bangladesh and South Asia B2B SaaS market.
- **Revision 3 inputs** — accuracy without a CA, the AI co-pilot, founder personas and parity, lean scope for a solo founder.
- **Design-process lessons** from IntelliDrugs and Medioo.

Every document is listed with a summary in [Document Library](./document-library.md).
