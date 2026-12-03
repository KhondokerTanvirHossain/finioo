# Context: read before the spec

**Finioo** is a business-modelling SaaS. Users build financial models of their business: a three-statement forecast, metrics, scenarios and fundraising. The builder is one engineer with an AI coding assistant, working on it as a side project. Bangladesh-first (BDT, lakh/crore, Bangladesh tax and VAT), and usable globally.

## Already decided: do not reopen
- **Primary target: SaaS business models, B2B and B2C.** The engine is generic and fully configurable so that any business can be modelled. Templates are saved configurations.
- **V1 templates:** SaaS (B2B and B2C), Blank (build anything), Supershop/retail, Services/agency. Hospital, realtor, banking and fund templates come AFTER V1, so don't ask for hospital or project-finance features in V1.
- **Manual-first:** the product works fully without AI. All maths is deterministic code from a verified formula catalogue. The AI is only a helper: it changes input values, switches components on or off, adds or removes items of types already in the model, and runs scenarios. It never writes formulas, creates structure or edits tax rules.
- **First screen:** chat-first ("Tell me about your business"), with a "Fill it in myself" manual option.
- **Accounting framework:** IFRS for SMEs in V1. Full IFRS / IFRS 18 comes later.
- **Rules are reference-first:** every financial rule must come from an authoritative source (IFRS/IAS, Bangladesh law, NBR, Bangladesh Bank, Excel documentation, YC SAFE documents, the people who originally defined each metric). Items without a source are marked UNVERIFIED.
- **All 24 decisions in §14 of the spec are accepted:**
  - rounding half away from zero, like Excel;
  - loan interest at rate ÷ 12;
  - a funding-gap line instead of an invented overdraft;
  - a labelled opening balancing figure;
  - a SAFE held as a liability at cost (simplified);
  - the BD festival bonus on, with PF, gratuity and WPPF later;
  - one dimension per line;
  - custom formulas by manual users through a pattern picker only;
  - and the rest.
- **Bangladesh VAT:** monthly returns and settlement are the default. The VAT & SD (Amendment) Ordinance 2026, gazetted 14 Oct 2026, restored monthly returns after a brief quarterly regime. The quarterly option is LATER.

## What I want from you
A critical review of the spec within those decisions. Use the prompt's format.
