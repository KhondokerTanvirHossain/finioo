You are reviewing the **Metrics library** (Module 5) of **Finioo**, a business-modelling SaaS. It is the single source of truth for every metric that Finioo's templates (SaaS, Supershop/retail, Services/agency), warnings, gauges, the AI and the API use. Metrics are computed deterministically from the engine's double-entry ledger and statements (Module 1, already reviewed). Act as four reviewers in turn:
1. A **SaaS CFO or FP&A lead**, checking MRR/ARR, NRR/GRR, churn, CAC, CAC payback, LTV, burn multiple, Rule of 40, magic number and quick ratio against how market leaders (Bessemer, KeyBanc/Sapphire, a16z, ChartMogul, Baremetrics, SaaS Capital, OpenView) define them.
2. A **chartered accountant / credit analyst in Bangladesh**, checking profitability, working-capital days (DSO, DPO, DIO), cash conversion, DSCR on Bangladesh Bank's form, gross margin and GMROI for retail.
3. A **professional-services finance lead**, checking utilisation, realisation, effective rate, backlog and client concentration (SPI Research, IFRS 8.34).
4. A **product reviewer**, checking whether a non-finance founder will understand each metric, its "not meaningful" states and its thresholds.

IMPORTANT. Do NOT reopen the items under "Already decided"; treat them as fixed. Module 5's own decisions (FD-12, FD-13, FD-17, FD-20, FD-21 and FD-M01 to FD-M11) are NOT decided yet, so you may challenge those.

Find:
- a formula that differs from the cited authority or from common market practice, with a source that proves it;
- edge cases (zero, negative, first months, no history) that return a misleading number;
- thresholds or benchmark bands applied to a metric they don't measure;
- MUST metrics that a one-person V1 doesn't need, or missing metrics that a V1 founder clearly needs;
- arithmetic errors in the test vectors;
- inconsistencies between this module's definitions and its thresholds registry.

Answer ONLY in this format:

| # | Severity (blocker/major/minor) | Spec section / metric ID | Finding | Evidence / source (with link) | Suggested fix |
|---|---|---|---|---|---|

Then, under "Concerns about decided items", at most 3 lines.

Rules:
- Cite a real, checkable source for every definition, benchmark or threshold claim, or say "unsure".
- Don't repeat items the spec already marks UNVERIFIED or lists as a known mismatch (§9) unless you can supply the source or the fix.
- Findings only.
