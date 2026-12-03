# Finioo — Product Knowledge Base

> **Finioo: your business companion.** An AI-assisted business-modelling SaaS on a deterministic, double-entry engine. SaaS founders (B2B and B2C) come first, and the engine is generic enough to model any business. Built by the founder plus Claude, as a side project.

_Synced from Notion workspace `🦊 Finioo` (`41ba76463a8081deb7a5e0da3b903633`, last edited 2026-11-17; Notion snapshot reflects upstream git `business-model/` branch `feature/finioo-v1-discovery-and-brand` at commit `6d92a2b`, 2026-10-23)._

---

## Where Things Stand

- **Phase:** Requirements (6 of 14 modules drafted)
- **Design:** Design system done (59 components); experience canvas (Step 5) is next
- **Build:** Not started (engine + complete manual UI first, then AI/chat/voice/MCP layer)

### Next Up
- Collect multi-AI reviews for `M03`–`M06`
- Answer pending founder decisions (`PD-1`–`PD-5`, `FD-38`–`FD-47`, `PD-M02-1`, `B6`/`B7`, etc.)
- Write `M07` (Recommendations & VC/credit-officer review) and `M08` (Scenarios, sensitivity & goal seek)

---

## Knowledge Base Index

### Full Source-of-Truth Specs & Design (imported from `business-model/` @ `6d92a2b`)
- **Product Understanding & Decisions:** [FINIO_V1_PRODUCT_UNDERSTANDING.md](./v1-discovery/FINIO_V1_PRODUCT_UNDERSTANDING.md) · [DECISIONS.md](./v1-discovery/DECISIONS.md)
- **Requirements Modules (`M01`–`M06`):** [M01-engine.md](./v1-discovery/requirements/M01-engine.md) · [M02-saas-template.md](./v1-discovery/requirements/M02-saas-template.md) · [M03-supershop-template.md](./v1-discovery/requirements/M03-supershop-template.md) · [M04-services-template.md](./v1-discovery/requirements/M04-services-template.md) · [M05-metrics.md](./v1-discovery/requirements/M05-metrics.md) · [M06-interview-ai.md](./v1-discovery/requirements/M06-interview-ai.md)
- **Formulas (414 entries + sources):** [FORMULA-CATALOGUE.md](./v1-discovery/formulas/FORMULA-CATALOGUE.md) · `v1-discovery/formulas/sources-*.md`
- **Competitor Teardowns (6):** `v1-discovery/competitors/`
- **Research Reports (14):** `v1-discovery/research/`
- **Multi-AI Review Packets & Triages:** `v1-discovery/reviews/`
- **Design System & Brand (59 components, tokens, SVGs, CSS/TS types):** [design/finioo/README.md](./design/finioo/README.md) · [PRINCIPLES.md](./design/finioo/PRINCIPLES.md) · [design/finioo/system/project/README.md](./design/finioo/system/project/README.md)

### Notion Workspace Summaries & Trackers
- [Vision & Product](./vision-and-product.md) — Target audience, 6 core principles, first-run UX, V1 templates, tech stack, and open business questions
- [How We Work & Roadmap](./roadmap-and-workflow.md) — Order of work, 6-step requirements loop, timeline so far, and repo layout
- [Design & Brand](./design-and-brand.md) — B Plus direction, fox-with-glasses brand system, color palette, 12 design principles, 8-step design process, and Claude artifact links
- [Research, Competitors & Formulas](./research-competitors-formulas.md) — 414-formula catalogue, Phase 3 verification stats, 6 competitor teardowns, and 8 research reports
- [Requirements Modules](./requirements-modules.md) — All 14 modules (`M01`–`M14`), status, revisions, engine gaps, and pending decisions
- [Decision Log](./decision-log.md) — All 48 architectural, product, formula, and brand decisions (`Locked`, `Decided`, `Recommended`, `Proposed`, `Open`, `Superseded`)
- [Open Items & Next Steps](./open-items.md) — All 22 active, queued, and waiting action items across Founder, Designer, and Claude
- [Design System Components](./design-system-components.md) — Complete catalogue of 59 UI components (+ Cover) across Inputs, Actions, Charts, AI, and Data
- [Document Library](./document-library.md) — Complete 145-file index of upstream discovery, specs, reviews, design files, and legacy PoC docs
- [HealthBuddy Calculator PoC (Legacy)](./legacy-healthbuddy-poc.md) — Frozen predecessor app (`2.5/10` accuracy audit) and what carries over

---

## Context Notes (from Personal Projects Card)
- **Founder profile:** Senior backend engineer approaching Finioo without a formal finance/accounting background — hence the strict reference-first, double-entry, and external BBA/CA verification approach.
- **Recurring issues caught during early spec reviews:** Double-counted expenses, VAT-inclusive revenue treated as net, missing Bangladesh-specific items (TDS, export incentives, VAT-exempt groceries), and initial scope being too large for a single part-time builder.
- **Infrastructure note:** Shares a small AWS EC2 instance with other personal services (though V1 planned production stack is Next.js + TypeScript on Vercel + Supabase in Singapore).
- **Requirements validation chat:** <https://claude.ai/chat/adba6def-618f-426f-aeb6-75fab6ca6ef3>
