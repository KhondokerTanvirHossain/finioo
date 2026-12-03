# Vision & Product

> **Finioo is "your business companion":** a business-modelling SaaS on a deterministic, double-entry engine. A founder builds a model by hand or by talking to Finioo; every number reconciles, explains itself and can be undone.

_Source in upstream repo: `docs/v1-discovery/FINIO_V1_PRODUCT_UNDERSTANDING.md` (rev 3) and `docs/v1-discovery/DECISIONS.md`._

---

## Who It Is For

- **Primary target: SaaS business models, B2B and B2C** (D2 revised). The SaaS template is the flagship.
- **The engine is generic and fully configurable.** It must model any business: a hospital, a supershop, a realtor, a bank, a hedge fund, a mutual fund, a solo shopkeeper.
- **Templates are pre-built configurations**, and there can be many. A user with no template can still build anything from Blank.
- **The hospital is one example template**, after V1.

---

## Core Principles

1. **Manual-first (D9).** Finioo works completely without AI. All calculation is deterministic engine maths from the verified formula catalogue.
2. **AI is a helper, never the calculator.** The AI changes input values and switches parameters or components on and off — the same controls a user has. It never writes or changes formulas.
3. **No approval gates (D3 within D9).** The AI does what it's asked, even 100 inputs at once. Every change returns a change card with KPI deltas and one-tap Undo; history, snapshots and attribution are the silent safety net.
4. **Reference-first requirements.** Every calculation, metric definition, layout and default is copied from market leaders or accepted standards (IFRS for SMEs, YC SAFE docs, Bangladesh Bank formats) with a citation. Anything without a source is marked `UNVERIFIED` and never a default.
5. **Accuracy without a guaranteed CA (D5).** Balanced double entry, no plugs, identities checked on every change, golden models rebuilt independently in Excel by BBA finance graduates; a CA reviews later.
6. **Bangladesh-native and global.** BDT and USD, lakh/crore and million, Bangla digits on output, Bangla/Banglish in chat and voice, `DD/MM/YYYY`; English UI in V1.

---

## First Run (D10)

- Chat-first: **"Tell me about your business"**, with the model building itself live on the right.
- A clear **"Fill it in myself"** path: pick a template or Blank → guided inputs → results.
- Both paths drive the same controls and produce the same model.

---

## V1 Templates (D11)

| Template | Covers |
| --- | --- |
| **SaaS** (flagship) | B2B and B2C presets: subscriptions, pipeline, churn, team, runway, fundraising |
| **Blank** | Build any model from scratch with every knob available |
| **Supershop / retail** | Inventory, stock purchases, margins, working capital |
| **Services / agency** | People, utilisation, billable hours, contracts, capacity |

After V1: hospital/clinic, realtor, finance businesses and more.

---

## Why It Can Win

- **Numbers that reconcile:** double entry, circularity solved, identities on every change, cash flow computed two ways.
- **An AI that does the work and advises:** value-of-information interview, sourced proposals for unknown inputs, deterministic checks with pre-simulated fixes and Apply.
- **Founder fundraising done right:** post-money SAFEs, the option-pool shuffle, runway linked to the operating model.
- **Open by design:** the founder's own Claude gets the same powers over MCP, plus Excel and JSON export.

---

## Team and Way of Working

- **Founder (one engineer) + Claude** (D4). **Side project** (D13): V1 will be re-cut after the requirements modules and sized to real weekly hours.
- Order of work: **product understanding → requirements → UI/UX → build**. Build order: engine and full manual UI first, then the AI / chat / voice / MCP layer.
- Planned stack: one Next.js + TypeScript app on Vercel, Supabase in Singapore, a pure-TypeScript engine.
- Brand lineage: HealthBuddy → Niramoy → BetterHealth → **Finioo**. Company: Celloscope Limited, Dhaka.

---

## Still Open

- Legal entity, VAT, budget envelope and billing rail (`D6`, `6c-i`, `6d`).
- A CA for a fixed, small review (`D5`).
- Exact weekly hours and the re-cut V1 scope (`D13`).
