# Decision Log

_Synced from Notion `Decision Log` database (48 entries)._

## Locked (2)

| ID | Area | Date | Decision | Summary | Overrode | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `B10` | Design & brand | 2026-10-21 | **Final direction: B Plus** | B with five borrowed ideas: focused high-contrast key figures (A), one hero number per screen (C), condensed Instrument Sans figures (C), count-up/draw-in motion (C), ⌘K Spotlight bar (A). Reference for the design system. |  | docs/design/finioo/05-direction-b-plus.html |
| `B4` | Design & brand | 2026-10-21 | **Fox orange = Ember #F08223** | The board orange #F7931E was nearly identical to Bitcoin's #F7931A. |  | docs/design/finioo/README.md |

## Decided (16)

| ID | Area | Date | Decision | Summary | Overrode | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `B1` | Design & brand | 2026-10-21 | **Finioo has its own look, separate from Medioo** | Medioo is warm and colourful for everyone; Finioo is for numerate founders and wins on aesthetics. |  | docs/design/finioo/README.md |
| `B2` | Design & brand | 2026-10-21 | **Product feel: modern, minimal, Apple-like** | Neutral with one accent; numbers as heroes with rolling digits; dark mode first-class; ⌘K, hold ⌥ to speak; subtle sounds; spring motion; voice-driven. |  | docs/design/finioo/README.md |
| `B3` | Design & brand | 2026-10-21 | **Brand concept: a fox with round glasses; the 'oo' are its eyes** | Designer's concept (the founder's wife). Orange bridge joins the 'oo', topped with fox ears. |  | docs/design/finioo/README.md |
| `B5` | Design & brand | 2026-10-21 | **Palette: Forest, Ember, Sage, Cream, Sand, Night** | Forest #1F4D3A, Ember #F08223, Sage #A7C4A0, Cream #FFFAF2, Sand #F1E9DA, Night #0F1714 (proposed for dark mode). |  | docs/design/finioo/README.md |
| `B9` | Design & brand | 2026-10-21 | **Design direction B: Apple calm** | Most usable and readable: full Apple aesthetic, cards separate content, easy on the eye. |  | docs/design/finioo/README.md |
| `D1` | Product & scope | 2026-10-20 | **The product is named Finioo** | Name is Finioo (double o). Brand/trademark is not a concern for V1. Used in prose, packages (@finioo/engine) and MCP URIs (finioo://…). A domain is still needed. | Rev 2's standalone 'Finio' brand and its trademark/domain go/no-go | DECISIONS.md |
| `D10` | Product & scope | 2026-10-21 | **Chat-first first screen with a 'Fill it in myself' option** | First run asks 'Tell me about your business' with the model building on the right; a clear manual path (template or blank → guided inputs → results). Both paths use the same controls. |  | DECISIONS.md |
| `D11` | Product & scope | 2026-10-21 | **V1 templates: SaaS, Blank, Supershop/retail, Services/agency** | SaaS (flagship, B2B + B2C), Blank (build from scratch), Supershop/retail (inventory, margins, stock), Services/agency (people, utilisation, billable hours). Hospital, realtor, finance come after V1. | R9 (Healthcare and Generic templates in V1) | DECISIONS.md |
| `D12` | Engine & accuracy | 2026-10-22 | **Module 1 (engine) decisions accepted as recommended** | All 24 M01 recommendations accepted: engine defaults FD-01–05, 08, 14, 15, 22, 23, 28, 29, 34; product choices FD-11, 18, 26, 27, 30–33, 35–37. Tax/accounting items stay flagged for a CA. |  | DECISIONS.md; M01-engine.md §14 |
| `D13` | Team & plan | 2026-10-22 | **Finioo is a side project** | Founder's hours are limited. Rev 3 dates no longer hold. After the requirements modules, V1 is re-cut to a smaller first release sized for a side project; no date is a commitment until then. Every requirement is tagged MUST / SHOULD / LATER. |  | DECISIONS.md |
| `D14` | Process | 2026-10-22 | **Multi-AI review of every requirements module** | Each module gets a self-contained review packet pasted into ChatGPT, Gemini and Claude.ai. Claude triages each point as outdated, valid or wrong. No AI review is authoritative; human checks remain the external proof. |  | DECISIONS.md |
| `D2r` | Product & scope | 2026-10-21 | **D2 revised: SaaS first, a generic engine, templates for everything else** | Primary target is SaaS business models (B2B and B2C). The engine is fully configurable and generic so any business can be modelled. Templates are pre-built configurations; the hospital is one template in the library. | D2's two co-equal personas | DECISIONS.md |
| `D3` | AI | 2026-10-20 | **The AI does whatever is asked; no approval gating** | The AI interviews, researches and proposes values, bulk-edits and recommends, with no approval step. Every change returns a change card with KPI deltas and one-click undo. Same powers in chat, voice, REST and MCP. Narrowed by D9 to the helper scope. | Rev 2's R0–R4 risk classes, propose-by-default MCP, pending-ChangeSet inbox | DECISIONS.md |
| `D4` | Team & plan | 2026-10-20 | **The team is the founder (one engineer) + Claude** | One Next.js + TypeScript app on Vercel and Supabase (Singapore); pure-TS engine; managed services only. Bus factor of one is the top risk. | Rev 2's 8–9 engineer squad (\~13 FTE) and Keycloak/AWS/Java stack | DECISIONS.md |
| `D5` | Engine & accuracy | 2026-10-20 | **Accuracy reviewers: BBA finance graduates first, a CA later** | BBA finance/accounting graduates build the Excel answer keys (G1, G2) from the spec without seeing code, review layouts, test the AI. A CA (open) is needed only before 'bank-ready' claims, dropping the BD tax 'estimate' badge, or profit-changing defaults. | Rev 2's 'practising CA signed by week 6' gate | DECISIONS.md |
| `D9` | AI | 2026-10-21 | **Manual-first; AI is only a helper** | Finioo works completely without AI. All calculation is deterministic engine maths. The AI only changes input values and enables/disables parameters and components — never writes or changes formulas. Build order: engine + full manual UI first, then the AI/chat/voice/MCP layer. | Rev 3's 'MCP as the first interface' alpha; refines D3 | DECISIONS.md |

## Proposed (2)

| ID | Area | Date | Decision | Summary | Overrode | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `B6` | Design & brand | 2026-10-21 | **How the brand appears in the product (glasses only while working)** | Glasses beside the chat with six states (idle, glance, thinking, listening, alert, done). Full fox only for welcome, onboarding, empty states, milestones, marketing. Orange for shapes only. |  | docs/design/finioo/README.md |
| `B7` | Design & brand | 2026-10-21 | **App icon: fox head on forest green (+ night version, favicon)** | Follows the designer's board. |  | docs/design/finioo/README.md |

## Open (4)

| ID | Area | Date | Decision | Summary | Overrode | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `6c-i` | Business & legal |  | **Invoicing route for paid founder-assisted pilots** | How Celloscope invoices pilots manually (services invoice and bank transfer; Mushak-6.3 if BD VAT applies; card/wire for global). Target: week 8. |  | DECISIONS.md |
| `6d` | Business & legal |  | **IP, entity and revenue ownership (Celloscope / BetterHealth / Finioo)** | Decide before the first paid invoice, alongside 6c-i. |  | DECISIONS.md |
| `B8` | Design & brand |  | **Tagline** | Board says 'Smart finance for a brighter you' (reads like a consumer budgeting app). Alternatives on the brand-kit page. |  | docs/design/finioo/README.md |
| `D6` | Business & legal |  | **Legal entity, VAT, budget envelope and billing** | Recommendation: don't block the build; Celloscope sells in BD as VAT-taxable supplier; non-payroll cap \~\$8–10K to public V1; design billing in now, pick a subscription rail by week 30 (merchant of record for global, SSLCommerz/bKash for BD). | Rev 2's 'entity, VAT and counsel chosen by week 6' | DECISIONS.md |

## Recommended (19)

| ID | Area | Date | Decision | Summary | Overrode | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `E1–E5` | Tech stack | 2026-10-20 | **Stack, region, MCP auth spike, second admin, domain** | Next.js + Supabase + Vercel, TypeScript only; Singapore region; MCP auth spike (Supabase OAuth vs WorkOS AuthKit); second admin on all vendor accounts; register the domain. | Rev 2's Keycloak/AWS stack | DECISIONS.md |
| `E6` | Tech stack | 2026-10-20 | **STT vendor: 1-day check; DPA, training opt-out, no audio retention are pass/fail** | Voice is beta and off the critical path. |  | DECISIONS.md |
| `R1` | Engine & accuracy | 2026-10-20 | **Round half away from zero (Excel ROUND parity)** | Exact Excel cross-checks; immaterial bias. | Rev 2's half-even rounding | DECISIONS.md |
| `R10` | Product & scope | 2026-10-20 | **Hospital depth for founders** | Phases, bed categories, landed cost, BDT term debt, IDC toggle, DSRA, DSCR (2 definitions), equity calls, returns. Now template-level work, deferred until the hospital template is scheduled (D2r). |  | DECISIONS.md |
| `R11` | Product & scope | 2026-10-20 | **Bangla scope: lakh/crore and Bangla digits on output; Bangla in chat and voice; English UI** | Full Bangla UI in V1.x. | Rev 2's Bangla UI as V1-MUST | DECISIONS.md |
| `R12` | Product & scope | 2026-10-20 | **Actuals in V1: summary actuals, AI mapping, Stripe CSV preset, plan vs actual** | The monthly loop is the retention engine. QuickBooks/Xero/Stripe live connections in V1.x. |  | DECISIONS.md |
| `R13` | AI | 2026-10-20 | **Intent binding scoped to untrusted turns** | Scope limits apply only in turns that consumed web, imported or connector text, never to the founder's own instructions. |  | DECISIONS.md |
| `R14` | Business & legal | 2026-10-20 | **Paid founder-assisted pilots before beta** | SaaS investor model \$299 / ৳25K from Alpha-1; hospital done-with-you feasibility ৳1–3 lakh; invoiced manually. |  | DECISIONS.md |
| `R15` | Business & legal | 2026-10-20 | **Free tier is a quota, not the whole product** | Same powers on every surface within a monthly write quota; watermarked PDF only; BYO-AI is a cost saving. |  | DECISIONS.md |
| `R16` | AI | 2026-10-20 | **VC review / credit-officer review and meeting mode lead the recommendations** | Success = decisions changed, not apply rate. |  | DECISIONS.md |
| `R17` | Team & plan | 2026-10-20 | **Plan S (staged public release) at week 12 if behind** | Public paid SaaS V1 first; other templates follow. |  | DECISIONS.md |
| `R18` | Product & scope | 2026-10-20 | **Imports and Excel hedge** | xlsx-values and bank-statement prefill, AI actuals mapping, Stripe CSV preset in V1; DSL limited to Excel-mappable functions. |  | DECISIONS.md |
| `R19` | Product & scope | 2026-10-20 | **Credit-appraisal items in the Healthcare template; earlier bank checks** | V-4 by week 8; V-7 local comparables before the hospital beta. Deferred with the hospital template. |  | DECISIONS.md |
| `R2` | Engine & accuracy | 2026-10-20 | **Borrowing costs are a policy toggle (IAS 23 vs IFRS for SMEs s.25)** | Capitalise under full IFRS, expense under IFRS for SMEs. | Rev 2's IAS 23 capitalisation everywhere | DECISIONS.md |
| `R3` | Engine & accuracy | 2026-10-20 | **VAT thresholds updated (turnover tax 4% for ৳30–50 lakh; registration above ৳50 lakh)** | PwC, reviewed 31 Jul 2026. | Rev 2 VAT parameters | DECISIONS.md |
| `R4` | AI | 2026-10-20 | **MCP has 25 tools with full powers; REST in V1** | MCP and API get the same powers (D3), intent-bound. Tool set later narrowed by D9 (no formula-writing tools). | Lean plan's 16 tools | DECISIONS.md |
| `R5` | Product & scope | 2026-10-20 | **Feasibility pack in V1, watermarked 'Draft for review by your CA/banker'** | One generic BD layout; bank presets V1.x. |  | DECISIONS.md |
| `R6` | Product & scope | 2026-10-20 | **SAFE conversion before beta (weeks 13–14)** | Persona A's aha depends on SAFEs; notes and waterfall on the cut list. |  | DECISIONS.md |
| `R8` | Team & plan | 2026-10-20 | **Re-plan points at weeks 6, 12, 20, 26 and Feb 2028** | Count payments or signed commitments at the tested price, not 'would you pay' answers. |  | DECISIONS.md |

## Superseded (5)

| ID | Area | Date | Decision | Summary | Overrode | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `4a` | Team & plan | 2026-10-20 | **Founder's time allocation to Finioo** | Was open: what share of the week goes to Finioo. Resolved by D13 (Finioo is a side project; exact hours still to set). | — | DECISIONS.md |
| `D2` | Product & scope | 2026-10-20 | **First customers are founders (personas A and B)** | Persona A: small-SaaS founders (BD + global). Persona B: hospital/clinic/diagnostic founders and promoters. CA firms, consultants and FP&A later. Superseded by D2 revised. | Rev 2's beachhead of BD project and loan modelers (CA firms + promoters) | DECISIONS.md |
| `E7` | Team & plan | 2026-10-20 | **Public V1 date commitment rules** | Internal P50 commitment; announce only after M4b. Superseded by D13 (re-cut after requirements). |  | DECISIONS.md |
| `R7` | Team & plan | 2026-10-20 | **Plan of record = lean milestones (P50 2 Aug 2027)** | P50 Mon 2 Aug 2027; 27 Sep with cut order; full-scope P80 ≈ 6 Dec 2027. Dates no longer hold after D13 (side project) — V1 will be re-cut. |  | DECISIONS.md |
| `R9` | Product & scope | 2026-10-20 | **Launch templates: SaaS, Healthcare Project, Generic** | Replaced by D11. |  | DECISIONS.md |
