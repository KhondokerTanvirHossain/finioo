# How We Work & Roadmap

## Order of Work

**Product understanding → requirements (14 modules) → UI/UX (design steps 5–8) → build.**

Build order once building starts (D9): the engine and the complete manual UI first, then the AI layer (chat, voice, recommendations, MCP) on top of the same controls.

---

## Requirements Loop (per Module)

1. **Reference-first draft.** Gather 3–5 reference implementations, adopt the consensus, cite each rule. When references disagree, show options with a recommendation. Anything unsourced is `UNVERIFIED`.
2. **Scope tags.** Every requirement is `MUST` / `SHOULD` / `LATER` (D13).
3. **Engine gaps.** A template never invents engine logic; it lists gaps (`EG-xx`) that are folded into the next M01 revision.
4. **Multi-AI review (D14).** A self-contained review packet is pasted into ChatGPT, Gemini and Claude.ai.
5. **Triage.** Every point is sorted as valid (applied), partly valid, wrong (rejected with reason), outdated (contradicts a decision) or duplicate.
6. **Founder decisions.** `FD-xx` items are answered; accepted ones are logged in the [Decision Log](./decision-log.md).

Human checks remain the external proof: BBA graduates rebuild golden models `G1`–`G3` in Excel from the spec, a CA reviews later, and real founders test.

---

## Module Status

See [Requirements Modules](./requirements-modules.md). As of the last synced commit (2026-10-23):
- `M01`–`M06` drafted (`M01` rev 6 and `M02` rev 2 reviewed)
- `M03`–`M06` review packets waiting for multi-AI reviews
- **`M07` (recommendations) and `M08` (scenarios) are next**

---

## Timeline So Far

| Date | What Happened |
| --- | --- |
| Dec 2025 – Feb 2026 | HealthBuddy / Niramoy calculator PoC built (Next.js), then halted |
| 2026-10-20 | Finioo V1 product discovery; revision 3 product understanding; D1–D6 |
| 2026-10-21 | Brand kit (fox), design principles, directions A/B/C, B Plus locked; design system parts 1–3 (59 components); six competitor teardowns; 414-formula catalogue and Phase 3 sources; D2r, D9, D10, D11 |
| 2026-10-22 | M01 engine spec + red-team review + multi-AI triage (rev 2–5); D12, D13, D14; M02 SaaS template |
| 2026-10-23 | M02 rev 2; M03 Supershop; M01 rev 6; M04 Services; M05 Metrics; M06 Interview & AI co-pilot |

---

## Dates

Revision 3's milestones (Alpha-0 27 Nov 2026 … public V1 P50 2 Aug 2027) assumed near full-time work and **no longer hold** (D13). V1 will be re-cut and dated from real weekly hours after the requirements modules are done.

---

## Upstream Reference Repository

- Repo folder: `business-model/` — branch `feature/finioo-v1-discovery-and-brand`
- `docs/v1-discovery/` — product understanding, decisions, requirements, reviews, research, competitors, formulas
- `docs/design/finioo/` — brand, directions, design system
- `healthbuddy-calculator/` — the legacy PoC (reference only)
