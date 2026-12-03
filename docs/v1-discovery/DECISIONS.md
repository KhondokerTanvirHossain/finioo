# Finioo V1: Decision log

The decisions that shape Finioo V1, newest first within each date. Each entry gives the decision, why it was taken, what follows from it, and what it overrode. The detail lives in `FINIO_V1_PRODUCT_UNDERSTANDING.md` (revision 3, edited the same day after a consistency check and a founder-persona critique; see its §14.1); section references point there. IDs match that document's §11.0: D1–D6 here are rows 1–6 there; R1–R19, E1–E7, 4a, 6c-i and 6d are the same in both files.

**Status values:** **DECIDED** (by the founder) · **OPEN** (founder decision pending; a recommendation is given) · **RECOMMENDED** (adopted in revision 3 by the CPO; founder to confirm).

---

## 2026-10-20: founder decisions

### D1. The product is named Finioo: DECIDED

| | |
|---|---|
| **Decision** | The product name is **Finioo** (double "o"). Brand and trademark are not a concern for V1 and are not raised again |
| **Rationale** | Founder's call; removes a blocking brand review before UI work |
| **Consequences** | "Finioo" is used in all prose, packages (`@finioo/engine`) and MCP resource URIs (`finioo://…`). File names and paths stay unchanged. A domain is still needed for the MCP Registry namespace and OAuth redirects (E5, week 1) |
| **Overrode** | Revision 2's standalone "Finio" brand and its week-3 trademark/domain/transliteration go/no-go (rev 2 §11 #2) and the "brand collision" risk |

### D2. The first customers are founders (personas A and B): DECIDED

| | |
|---|---|
| **Decision** | **Persona A:** small-SaaS founders, Bangladeshi and global English-speaking (fundraising, runway, pricing, unit economics, hiring plan, investor updates). **Persona B:** founders and promoters investing big money in a hospital, clinic or diagnostic centre, primarily Bangladesh/South Asia (feasibility, capex, construction, loans, investor and bank pitch, ramp-up). CA firms, consultants and lender-facing modelers come later; mid-market CFO FP&A stays V2 |
| **Rationale** | Both personas are fundraisers with the same core need (a defensible model, a funding plan, a shareable pack, a monthly loop), differing only in revenue engine and depth, which templates handle. They are reachable by one engineer without a sales team, and the AI co-pilot helps non-finance founders most. Research does not strongly contradict it, but warns that persona A's revenue depends on international billing and that AI plan generators are nearly free (§3.4) |
| **Consequences** | Templates: SaaS Startup, Healthcare Project (hospital, clinic, diagnostic), Generic. Founder features enter V1: SAFEs, pro-forma round, waterfall, runway planner, valuation (light), investor update, summary actuals with plan vs actual. Leave V1: advisor workspace, firm templates, bank presets, trial-balance import, SME template, per-client MCP scopes. Founder-run validation V-1 to V-7 runs alongside the build (§3.4); paid founder-assisted pilots start before beta (R14). Persona B carries BDT revenue; persona A needs a global billing route for revenue (§10.1) |
| **Overrode** | Revision 2's single beachhead of "Bangladesh project and loan modelers" (CA firms + promoters), founders "served, not targeted", the CA-firm Advisor plan and partner programme, and the week-6 validation gate (bank templates, CA LOIs, live projects) |

### D3. The AI does whatever is asked; no approval gating: DECIDED

| | |
|---|---|
| **Decision** | The AI executes what the founder asks, including changing 100 inputs in one go, structural edits, sharing and exporting, with no approval step. It **interviews** the founder for inputs, **researches and proposes** values the founder doesn't know (with sources, benchmarks and ranges), and gives **suggestions and recommendations**, which are the key value. Same powers through in-app chat, push-to-talk voice (Option/Alt), REST and MCP (the founder's own Claude), on every plan; plans differ by quotas and outputs, never by approval steps (R15). Undo, history and attribution exist only as a silent safety net |
| **Rationale** | Changing many inputs by hand is slow; founders want the AI to do the work and advise. Safety comes from engine checks, undo and architecture, not from asking permission |
| **Consequences** | Every change applies at once and returns a change card with KPI deltas and one-click undo; auto-snapshots, revert of everything one AI conversation did, a 30-day trash and attribution sit underneath (§7.1). The AI never changes the model unprompted; suggestions apply only on Apply or instruction. **Intent binding** never gates the founder: in clean founder turns the AI has whole-model scope and flags any scope difference on the change card; writes are scope-limited only in turns that consumed untrusted text (web results, imported or uploaded text, other connectors, proactive runs). Outward actions run when the founder's own message asks for them, in any turn; their target (recipient, format) must come from the founder's message, never from web or imported text; in proactive runs or with no founder request they are never callable. Change-notice emails go out only for MCP-client or token writes (R13). A research sub-agent with no write tools and no model data, verbatim-quote checks and injection evals defend against prompt injection (§7.5). MCP exposes 25 tools with full powers (§7.4) |
| **Overrode** | Revision 2's risk classes R0–R4 as execution rules, propose-by-default MCP, the pending-ChangeSet inbox, "R4 (sharing, export, billing, members) never executed by AI", "no delete by voice", the per-entity "allow external AI" switch, voice confirm-before-apply, and rev 2 §11 #11 |

### D4. The team is the founder (one engineer) + Claude: DECIDED

| | |
|---|---|
| **Decision** | Finioo V1 is built by the founder, the only engineer, together with Claude as the AI coding agent |
| **Rationale** | Founder's call; the scope and architecture must fit |
| **Consequences** | One Next.js + TypeScript app on Vercel and Supabase (Singapore); a pure-TS engine; MCP inside the app; managed services only (§7.9). Engine first and tests first, MCP as the first UI, SaaS before hospital. Milestones: Alpha-0 Fri 27 Nov 2026, Alpha-1 Fri 11 Dec 2026, Alpha-2 Fri 22 Jan 2027, beta Mon 22 Mar and Mon 26 Apr 2027, **public V1 P50 Mon 2 Aug 2027; Mon 27 Sep 2027 with the cut order applied; full-scope P80 ≈ Mon 6 Dec 2027 (restated from the co-pilot estimate)**; re-baseline at weeks 6 and 12; a pre-committed cut order that never cuts accuracy; Plan S at week 12 if velocity is well behind (§9, R7, R17). Every date assumes the founder works ~100% on Finioo, which is not yet confirmed (4a). Bus factor of one is the top risk (second admin on all accounts, everything in git) |
| **Overrode** | Revision 2's 8–9 engineer squad (~13 FTE), team-allocation decision (rev 2 §11 #16), ~179 base / ~270 planning engineer-weeks, Keycloak/AWS/Redis/Python/Java stack, and the September 2027 launch plan built on that squad |

### 4a. The founder's time allocation to Finioo: OPEN

| | |
|---|---|
| **Decision** | Pending: what share of the founder's working week goes to Finioo, given his place in the wider Celloscope organisation |
| **Recommendation** | Confirm in writing in week 1 (Mon 2 Nov 2026). The plan assumes 40–50 focused hours a week on Finioo alone |
| **Consequences** | At 60% allocation, dates after Alpha-0 stretch by ~1.6×; a low allocation triggers Plan S (R17) |
| **Overrode** | Nothing; this makes an implicit assumption of D4 explicit (founder-persona critique #1) |

### D5. Accuracy reviewers: finance graduates first (DECIDED 2026-10-20), a CA later (OPEN)

| | |
|---|---|
| **Decision** | The founder starts with **BBA finance/accounting graduates** as the accuracy team. A chartered accountant joins later; none is guaranteed and none is available from week 1 |
| **Role of the finance graduates** | (1) **Build the Excel answer keys by hand** for G1 (SaaS + SAFE round) and G2 (250-bed hospital) from the written spec only, without seeing engine code. This is the strongest fix for the "same AI writes engine and test" risk (§6.4). (2) Review templates and statement layouts against real investor and bank documents. (3) Test the AI interview and the "research and propose" values as users, and flag wrong numbers. (4) Maintain the discrepancy register with a source quote for every judgement call. **They do not** sign off tax/VAT rules, drop the "estimate" badge, or allow a "bank-ready" or "accountant-grade" claim; those still wait for the CA (§6.5) |
| **Recommendation** | Seek a **fixed, small engagement** (15–25 hours over the beta, target before week 30) to review the golden-model specs, the BD tax estimate pack, DSCR definitions and two sample packs, using a prepared review packet. Until then: founder-signed specs, independent oracles (published answers, third-party templates, a separate Python implementation, audited statements such as Square Hospitals FY2024-25), a discrepancy register, customers' own CAs, and a public bounty (§6.4–6.5) |
| **Consequences** | No CA gate on the build. Public claims are limited to what tests prove ("balanced double entry, no plugs, N checks, reproduces M published cases"). A CA is required only before: a "bank-ready" label or a paid bank/loan pack; the BD tax pack dropping its "estimate" badge; showing a profit-changing policy default without a toggle. Hospital feasibility exports are watermarked "Draft for review by your CA/banker" |
| **Overrode** | Revision 2's "finance domain lead (practising CA) signed by week 6" P0 exit gate, "no engine work until the CA signs the golden-model specs", CA-built golden models, and "no rule pack ships without CA sign-off" |

### D6. Legal entity, VAT, budget envelope and billing: OPEN

| Item | Recommendation (solo-sized) | By |
|---|---|---|
| **Legal entity and VAT** | Don't block the build. Default: Celloscope sells in Bangladesh as a VAT-taxable supplier (keeps input credit on imported AI and cloud). A short counsel brief in weeks 20–26 on foreign-vendor payments, merchant-of-record payout repatriation and the ITES exemption | Week 30 (Mon 24 May 2027) |
| **Budget envelope** | Approve now a non-payroll cap of about **$8–10K to public V1** (infrastructure ~$100–450/month, AI, STT, domain, a fixed CA review, PI insurance quote, bounty); founder salary as Celloscope's cost. Review at Alpha-1 and beta wave 2 with measured spend (estimate, not a quote) | Now; review wk 6 and wk 26 |
| **Billing (subscription rail)** | Design it in now (usage metering from alpha, plans as data); keep product access free in beta; sell paid founder-assisted pilots invoiced manually from Alpha-1 (R14, 6c-i); pick one subscription rail by week 30 (week 20 under Plan S): a merchant of record for global persona A (Lemon Squeezy lists Bangladesh for bank payouts; Paddle's Bangladesh seller eligibility UNVERIFIED) and/or SSLCommerz/bKash with Mushak-6.3 for persona B. Don't delay launch for billing | Week 30 (Plan S: week 20) |
| **6c-i. Invoicing route for paid pilots** | How Celloscope invoices founder-assisted pilots manually (services invoice and bank transfer; Mushak-6.3 if BD VAT applies; card or wire for global SaaS pilots). A narrow subset of entity/VAT and billing | Week 8 |
| **6d. IP, entity and revenue ownership** across Celloscope, BetterHealth and Finioo | Decide before the first paid invoice, alongside 6c-i; the full entity and VAT set-up stays with the first row. (Was "R4" in the first revision-3 draft of §11.0) | Week 8 (before the first paid invoice) |

**Consequences:** pricing stays a set of hypotheses (§10.2: global Founder ~$39/month, Raise Pack ~$199 converting to Founder, BD Founder ৳1,500/month inside persona A's ৳1–2K range, hospital Project licence ~৳1 lakh/year with a free editor seat for the promoter's CA, founder-assisted pilots $299 / ৳25K and ৳1–3 lakh) until V-1 and V-3 validation. A PI insurance quote is needed before the first paid hospital pilot (§6.6). **Overrode:** revision 2's "entity, VAT and counsel route chosen by week 6", BDT billing as a V1 launch requirement, and the budget conditional on the week-6 gate.

---

## 2026-10-20: revision 3 resolutions (RECOMMENDED; founder to confirm)

| # | Decision | Rationale | Overrode |
|---|---|---|---|
| R1 | **Round half away from zero** at posting (Excel `ROUND` parity) | Exact Excel cross-checks; immaterial bias | Rev 2's half-even rounding |
| R2 | **Borrowing costs are a policy toggle**: capitalise under full IFRS (IAS 23, per tranche), expense under IFRS for SMEs (s.25) | IFRS for SMEs requires expensing; large hospitals are likely PIEs on full IFRS | Rev 2's IAS 23 capitalisation everywhere |
| R3 | **VAT thresholds updated**: turnover tax 4% for ৳30–50 lakh; registration above ৳50 lakh (PwC, reviewed 31 Jul 2026) | Rev 2-era ≈৳3 Cr structure is out of date | Rev 2 VAT parameters |
| R4 | **MCP has 25 tools with full powers** (incl. share, export, publish), intent-bound; REST in V1 | Decision 3 gives MCP and API the same powers | Lean plan's 16 tools with sharing and REST in V1.x; rev 2's ~20 propose-by-default tools |
| R5 | **Feasibility pack in V1, watermarked "Draft for review by your CA/banker"**; one generic BD layout; bank presets V1.x | Persona B needs a pack; "bank-ready" needs a CA | Rev 2's 2 bank presets as V1-MUST |
| R6 | **SAFE conversion in weeks 13–14** (before beta); notes and waterfall on the cut list | Persona A's aha depends on SAFEs | Lean plan's SAFE at weeks 33–34 as first cut item |
| R7 | **Plan of record = lean milestones; P50 Mon 2 Aug 2027; Mon 27 Sep 2027 with the cut order applied; full-scope P80 ≈ Mon 6 Dec 2027**; early option ≈ Mon 19 Jul 2027 without an expired BD pack; merged cut order (§9.2, §9.5) | Four estimates disagree (28 to 150 weeks); the first draft's "P80 = P50 + 8 weeks" did not reflect a 3–4× gap on the AI layer; re-baseline at weeks 6 and 12 | Rev 2's September 2027 squad plan; the first draft's P80 and Mon 5 Jul early option |
| R8 | **Re-plan points** at weeks 6, 12, 20 and 26, and Feb 2028, counting payments or signed commitments at the tested price (§9.6) | "Would you pay" answers prove little | Rev 2's kill criteria (week 6, week 36, Mar 2028) |
| R9 | **Launch templates:** SaaS Startup; Healthcare Project (hospital preset; clinic and diagnostic presets cuttable); Generic (cuttable); SME/Trading V1.x | A consequence of D2 | Rev 2's template set |
| R10 | **Hospital depth for founders:** phases with licence milestones, bed categories and departments, simplified landed cost, BDT term debt, IDC toggle, DSRA, DSCR (2 definitions), security coverage and D/E cap, +300 bps bank case, equity calls, returns; FX loans, lock-up, sculpting, bank presets V1.x | A consequence of D2 and R19 | Rev 2's lender-grade depth |
| R11 | **Bangla scope:** lakh/crore and Bangla digits on output; Bangla/Banglish in chat and voice; English UI; full Bangla UI V1.x | Founders, investors and bank packs work in English | Rev 2's Bangla UI as V1-MUST |
| R12 | **Actuals in V1:** summary actuals with AI mapping and a Stripe CSV preset + plan vs actual; QuickBooks/Xero and Stripe live connection first in V1.x; TB import V1.x | The monthly loop is the founder retention engine | Rev 2's BvA as V1.x and TB import in V1 |
| R13 | **Intent binding scoped to untrusted turns** (see D3) | Decision 3: no gate on the founder | The first draft's scope limits in every AI turn and "no share/export in turns with web results" |
| R14 | **Paid founder-assisted pilots before beta:** SaaS investor model $299 / ৳25K from Alpha-1; hospital done-with-you feasibility ৳1–3 lakh from week 12, draft-watermarked; invoiced manually (6c-i) | Evidence of payment; something for founders raising in Q1 2027 | The first draft's "beta free, charging after week 30" |
| R15 | **Free tier is a quota, not the whole product:** same powers on every surface within a monthly write quota; watermarked PDF only; BYO-AI is a cost saving on every plan | Free + the founder's own Claude would otherwise replace the paid plan | The first draft's "full MCP for BYO-AI on Free" |
| R16 | **VC review / credit-officer review and meeting mode** lead the recommendations; success = decisions changed (§7.2) | Recommendations are the key value (D3); threshold checks alone repeat what founders know | Apply rate as the main measure |
| R17 | **Plan S** (staged public release) at week 12 if velocity is >~25% behind or allocation is low: public paid SaaS V1 around M4b; hospital founder-assisted, self-serve in V1.1 (§9.5) | Estimates differ 4–5×; D2 is kept (both personas served from the first paid month) | — |
| R18 | **Imports and Excel hedge:** xlsx-values and bank-statement prefill, AI actuals mapping, Stripe CSV preset in V1; DSL limited to Excel-mappable functions from week 1; V-2 (3 VCs + 2 bankers) in weeks 1–4 decides driver-layer formulas | Founders already have a Sheet; the DSL is fixed by week 12 | V-2 by week 12; all imports beyond documents V1.x |
| R19 | **Credit-appraisal items in the Healthcare template** and earlier bank checks: V-4 by week 8; V-7 (local comparables, 3–5 CFO/banker interviews) before the self-serve hospital beta (§3.3, §3.4) | What a Bangladeshi credit appraisal asks; thin local data | V-4 by week 20 |
| E1–E5 | Stack (Next.js + Supabase + Vercel, TS only); Singapore region; MCP auth spike by Fri 4 Dec 2026 (Supabase OAuth vs WorkOS AuthKit); second admin on all vendor accounts; register the domain | Solo build, managed services, bus factor | Rev 2's Keycloak/AWS stack and Keycloak-vs-managed AS decision at week 22 |
| E6 | STT vendor: 1-day check before week 30; DPA, training opt-out and no audio retention are pass/fail | Voice is beta and off the critical path | Rev 2's 2-week, 300-utterance bake-off |
| E7 | Public V1 date: commit internally to Mon 2 Aug 2027 (P50); announce externally only after M4b (week 26); decide Plan S at week 12 | Estimates disagree | Rev 2's September 2027 public date |

**Rejected critique points** (logged in the main document's §14.1): cutting REST, push-to-talk voice, the N-version Python reference and Stryker, or MCP to ~12 tools (each would reverse D3 or the accuracy charter); a read-only MCP on the Free plan (replaced by a write quota so every surface keeps the same powers).

## Carried from revision 2 (still DECIDED)

Rebuild the core and freeze the PoC; own isomorphic TypeScript engine (driver graph + double-entry posting); first-party Claude API with pinned model IDs, explicit AI and voice consent and no training on customer data; BetterHealth's plan rebuilt on the SaaS template as a golden model.

---

## Design and brand decisions

Brand and design decisions (B1–B8) are logged in [`docs/design/finioo/README.md`](../design/finioo/README.md). That file is the index of every design page, file and decision.

Locked on 2026-10-21:
- **B1.** Finioo has its own look, separate from Medioo.
- **B3.** The brand is a fox with glasses; the "oo" in Finioo are its eyes.
- **B4.** The fox orange is **Ember `#F08223`**.

---

## D2 revised (founder, 2026-10-21): SaaS first, a generic engine, templates for everything else

**Decision.** The primary target is **SaaS business models, both B2B and B2C**. The engine must be **fully configurable and generic**, so that any business can be modelled: a hospital, a supershop, a realtor, a bank, a hedge fund, a mutual fund, or a solo shopkeeper. **Templates are pre-built configurations, and there can be many.** Without a template, a user can still build any model with every knob available.

**Overrides:** D2's two co-equal personas (SaaS founders and hospital founders). The hospital becomes **one template in the library**.

**Consequences:**
- The engine is designed as generic primitives:
  - named variables with dimensions and time;
  - typed components (revenue, cost, people, assets, loans, tax, equity);
  - integrated statements.
- Templates are configurations of those primitives.
- The SaaS template (B2B and B2C) is the V1 flagship.
- Hospital and project-finance formulas (catalogue domains J and K) and their founder decisions become template-level work. They are deferred until that template is scheduled.
- Experience-map journeys J2 and J5 (hospital) are replaced by "start from another template" and "build from blank".

---

## D9 (founder, 2026-10-21): manual-first; AI is only a helper

**Decision.** Finioo works **completely without AI**, as a manual modelling tool. All calculation is deterministic mathematics in the engine, drawn from the verified formula catalogue. The AI is a helper chatbot: it **changes input values and enables or disables parameters and components**, using the same controls a user has in the manual interface. It never writes or changes formulas or engine logic.

**Refines:** D3 ("the AI does whatever is asked"). That still holds, but only within the helper scope. Unlike cfo.ai, where the AI writes formulas, Finioo's AI never authors formulas.

**Consequences:**
- **Build order changes.** The engine and the complete manual interface come first: every knob, template and statement usable by hand. The AI layer (chat, voice, recommendations, MCP) comes after and operates those same controls. This replaces revision 3's "MCP as the first interface" alpha.
- **Smaller AI surface.** The AI and MCP tools become read the model, set inputs, toggle or add/remove components from the configured set, manage scenarios, and explain. There are no formula-writing tools. This makes AI accuracy much easier to guarantee.
- **The experience must stand alone without chat.** The manual build flow (template → inputs → results) is the primary path. The chat panel is optional help, so the first-run design needs revisiting.

---

## D10 (founder, 2026-10-21): chat-first first screen, with a "fill it in myself" option

The first run stays **chat-first**: "Tell me about your business", with the model building on the right. A clear **"Fill it in myself"** option leads to the manual path: pick a template or blank, fill guided inputs, see results. Both paths produce the same model through the same controls (D9). D9 still governs the *build order*: the manual path and engine are built first, and the chat layer is added on top before V1 ships.

## D11 (founder, 2026-10-21): V1 templates

The V1 templates are:
- **SaaS**, as the flagship, covering both B2B and B2C;
- **Blank**, a fully configurable model built from scratch;
- **Supershop / retail**, covering inventory, margins and stock;
- **Services / agency**, covering people, utilisation and billable hours.

All other industry templates, including hospital, realtor and finance businesses, come after V1. Their formulas stay in the catalogue as template-level work. This replaces R9: the Healthcare and Generic templates are no longer in V1, and Generic is now "Blank".

---

## D12 (founder, 2026-10-22): Module 1 decisions accepted as recommended

The founder accepted all 24 Module 1 recommendations (`requirements/M01-engine.md` §14). They are:

- **Engine defaults:** FD-01, 02, 03 (staged), 04, 05, 08, 14, 15, 22, 23, 28, 29, 34.
- **Product choices:** FD-11, 18, 26, 27, 30, 31, 32, 33, 35, 36, 37.

Each one is a reversible default from cited sources. The tax and accounting items stay flagged for a CA review when one is engaged.

## D13 (founder, 2026-10-22): Finioo is a side project

The founder's time on Finioo is limited; the exact hours are not yet decided. The dates in revision 3 assumed close to full time, so they no longer hold. After the requirements modules are done, V1 is re-cut to a smaller first release sized for a side project, and dates are set from the founder's real weekly hours. Until then, no date is a commitment.

## D14 (founder, 2026-10-22): multi-AI review of requirements

Each requirements module also gets external review from other AI models (ChatGPT, Gemini, Claude.ai and others). The founder pastes a self-contained review packet into each model and brings back the answers. Claude then triages every point against the sources, sorting it into **outdated** (contradicts a recorded decision), **valid** (applied), or **wrong** (rejected with reason). No AI review is treated as authoritative. Human checks remain the external proof: the BBA golden-model rebuilds, a CA later, and real founders.
