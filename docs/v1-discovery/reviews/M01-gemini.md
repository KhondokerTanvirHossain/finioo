# Module 1 review: Gemini (received 2026-10-22)

| # | Severity | Spec section | Finding | Evidence / source | Suggested fix |
|---|---|---|---|---|---|
| 1 | major | §4.1.4 | The setup-fee release on churn (FD-34 option a) recognises unearned revenue in the termination month. That can conflict with IFRS 15, where unfulfilled performance obligations are derecognised or refunded rather than recognised as revenue when no service is delivered. | IFRS 15.B49 | Treat unearned setup fees on termination as a contract-liability derecognition or adjustment, not as revenue. |
| 2 | major | §6.8 | The funding-gap movement (`move_funding_gap = FundingGap(t) - FundingGap(t-1)`) has no explicit clamp against the prior period's balance during rapid cash inflows. This risks drift or wrong liability reversals. | IAS 7 | Bound reductions in the funding gap to the previous period's outstanding balance. |
| 3 | minor | §7.45 | Requiring a custom pure-JavaScript maths library (pow, exp, log) to avoid differences between runtimes is too much to build and maintain for one engineer. | ECMA-262 | Use the standard runtime maths in V1 unless exact cross-runtime hash parity is legally required. |

**Concerns about decided items** (ignored: these are decided)
- FD-27, IFRS for SMEs only.
- FD-30, one dimension per line.
- FD-33, strict limits on what the AI may change.
