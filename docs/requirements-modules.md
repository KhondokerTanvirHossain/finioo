# Requirements Modules (`M01`–`M14`)

_Synced from Notion `Requirements Modules` database (14 modules total: 2 Reviewed & revised, 4 Awaiting AI reviews, 8 Planned)._

---

## Summary Table

| # | Code | Module | Status | Rev | Last Updated | Spec File |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `M01` | Generic calculation engine | Reviewed & revised | Rev 6 | 2026-10-23 | `docs/v1-discovery/requirements/M01-engine.md` |
| 2 | `M02` | SaaS template (B2B and B2C) | Reviewed & revised | Rev 2 | 2026-10-23 | `docs/v1-discovery/requirements/M02-saas-template.md` |
| 3 | `M03` | Supershop / retail template | Awaiting AI reviews | Rev 1 | 2026-10-23 | `docs/v1-discovery/requirements/M03-supershop-template.md` |
| 4 | `M04` | Services / agency template | Awaiting AI reviews | Rev 1 | 2026-10-23 | `docs/v1-discovery/requirements/M04-services-template.md` |
| 5 | `M05` | Metrics library | Awaiting AI reviews | Rev 1 | 2026-10-23 | `docs/v1-discovery/requirements/M05-metrics.md` |
| 6 | `M06` | Interview and AI co-pilot | Awaiting AI reviews | Rev 1 | 2026-10-23 | `docs/v1-discovery/requirements/M06-interview-ai.md` |
| 7 | `M07` | Recommendations and VC / credit-officer review | Planned *(next)* | — | — | — |
| 8 | `M08` | Scenarios, sensitivity and goal seek | Planned *(next)* | — | — | — |
| 9 | `M09` | Cap table, SAFEs and financing packs | Planned | — | — | — |
| 10 | `M10` | Actuals import and plan vs actual | Planned | — | — | — |
| 11 | `M11` | Outputs, packs, export and sharing | Planned | — | — | — |
| 12 | `M12` | History, undo, versions and trash | Planned | — | — | — |
| 13 | `M13` | MCP and REST transport | Planned | — | — | — |
| 14 | `M14` | Accounts, settings and billing | Planned | — | — | — |

---

## Module Details

### `M01` — Generic calculation engine (`Rev 6`, Reviewed & revised)
- **Scope:** Engine and accounting core: named drivers with dimensions and time, typed components (revenue, cost, people, assets, loans, tax, equity), double-entry posting, three statements, 19 identities, rounding, scenario storage, command bus with actor limits, undo hooks, `explain()`, golden models `G1`–`G3`.
- **Key numbers:** 2 blockers + 14 major + 20 minor from red-team review; 39 multi-AI points triaged; engine gaps `EG-01`–`EG-28` folded in.
- **Engine gaps:** Next: fold `EG-S*`, `EG-M*`, `EG-I*` into Rev 7.
- **Pending decisions:** `PD-1` to `PD-5` (server-only compute, vertical slices, snapshot undo, Python differential later, monthly BD VAT). All 24 FD decisions accepted (`D12`).
- **Review files:** `M01-engine-REVIEW.md`; `reviews/M01-TRIAGE.md`; `M01-chatgpt/claude/gemini.md`; `M01-REVIEW-PACKET.md`.
- **Notes (from Notion page body):**
  - The engine every template configures. Templates only *configure* `M01` primitives; anything missing is raised as an engine gap (`EG-xx`) and folded into the next `M01` revision.
  - Revision 2 applied the red-team review; revision 4 applied the multi-AI triage (BD VAT back to monthly per the 14 Oct 2026 ordinance); revision 5 folded M02 gaps `EG-01`–`13`; revision 6 folded M02 rev 2 (`EG-14`–`17`) and M03 (`EG-18`–`28`) and reconciled the `G2` golden model.
  - Readable review page: <https://claude.ai/artifact/X8FdbpmMGVZYkjLRz2Leo9>

### `M02` — SaaS template (B2B and B2C) (`Rev 2`, Reviewed & revised)
- **Scope:** The V1 flagship template: B2B / B2C / hybrid presets, subscription streams, pipeline, team, funding; ~90 inputs with sourced benchmarks; 18-question interview; 13 detectors; `G1-B2C` golden model.
- **Key numbers:** Claude.ai review: 21 valid, 1 partly valid, 0 wrong.
- **Engine gaps:** `EG-01`–`EG-17` (folded into M01 rev 5/6).
- **Pending decisions:** `FD-38` to `FD-47`; `PD-M02-1` (investor update → `SHOULD`).
- **Review files:** `reviews/M02-TRIAGE.md`; `M02-review-1.md`; `M02-REVIEW-PACKET.md`.

### `M03` — Supershop / retail template (`Rev 1`, Awaiting AI reviews)
- **Scope:** Retail template: inventory and stock purchase methods, margins, working capital, write-offs, VAT, DSCR (Bangladesh Bank form).
- **Key numbers:** 91 inputs; 16-question interview; 9 detectors; 12 decisions.
- **Engine gaps:** `EG-R01`–`EG-R11` (folded into M01 rev 6 as `EG-18`–`28`).
- **Pending decisions:** `FD-R01` to `FD-R12` (hold until the M03 reviews are in).
- **Review files:** `reviews/M03-REVIEW-PACKET.md` (waiting for founder to collect reviews).

### `M04` — Services / agency template (`Rev 1`, Awaiting AI reviews)
- **Scope:** Services template: two presets, billable hours with a demand cap, contracts (straight line, % complete, milestone, point in time), people and contractors, shared capacity pool, collections and bad debts, BD festival bonus, `G3` agency golden model.
- **Key numbers:** 10 detectors; `FD-S01`–`S12`; `G3` mismatches `G-1` to `G-8`.
- **Engine gaps:** `EG-S01`–`EG-S10` (`EG-S01` shared capacity pool is `MUST`) — fold into M01 rev 7.
- **Pending decisions:** `FD-S01` to `FD-S12`.
- **Review files:** `reviews/M04-REVIEW-PACKET.md`.

### `M05` — Metrics library (`Rev 1`, Awaiting AI reviews)
- **Scope:** One definition per metric for every template, detector, gauge, the AI and MCP/API. Thresholds registry. Cross-module consistency list.
- **Key numbers:** 84 metrics (54 `MUST`); thresholds registry with 11 inconsistencies; 30 cross-module mismatches.
- **Engine gaps:** `EG-M01`–`EG-M06` — fold into M01 rev 7.
- **Pending decisions:** `FD-12`/`13`/`17`/`20`/`21`; `FD-M01` to `FD-M11`.
- **Review files:** `reviews/M05-REVIEW-PACKET.md`.

### `M06` — Interview and AI co-pilot (`Rev 1`, Awaiting AI reviews)
- **Scope:** Shared interview runtime: deterministic runner and parser, proposals and AI-proposed badges, `FD-33` operation mapping, number-matching checker, golden transcripts, voice read-back, guardrails.
- **Key numbers:** 13 decisions; cross-module mismatches `X-I01` to `X-I20`.
- **Engine gaps:** `EG-I01`–`EG-I06`.
- **Pending decisions:** `FD-I01` to `FD-I13` (`FD-I03` voice read-back and `FD-I09` manual share links narrow `D3` — need founder OK).
- **Review files:** `reviews/M06-REVIEW-PACKET.md`.

### `M07` — Recommendations and VC / credit-officer review (Planned — next)
- **Scope:** Recommendations with pre-simulated impact and Apply; VC review / credit-officer review; meeting mode. Uses the engine's `simulate` (dry-run) and `explain`.

### `M08` — Scenarios, sensitivity and goal seek (Planned — next)
- **Scope:** Sensitivity, tornado, two-way tables, goal seek and the scenario comparison UI, on top of `M01`'s scenario storage and fast recompute.

### `M09` — Cap table, SAFEs and financing packs (Planned)
- **Scope:** Cap-table maths, post-money SAFE and note conversion, round modelling, DSCR and IRR packs, via the financing component interface.

### `M10` — Actuals import and plan vs actual (Planned)
- **Scope:** Actuals import and mapping, true-up reconciliation, plan vs actual, using `M01`'s actuals/forecast split and `LastClose`.

### `M11` — Outputs, packs, export and sharing (Planned)
- **Scope:** Investor and feasibility packs, Excel export, share links with open log, and the number display contract.

### `M12` — History, undo, versions and trash (Planned)
- **Scope:** History, undo, redo, revert-by-run, named versions and trash on the operation log.

### `M13` — MCP and REST transport (Planned)
- **Scope:** MCP and REST transport, auth and tool list, on the operation schema and actor limits.

### `M14` — Accounts, settings and billing (Planned)
- **Scope:** User accounts, workspace settings, plans, quotas and billing.
