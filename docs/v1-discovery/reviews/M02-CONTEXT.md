# Context: read before the spec

**Finioo** is a business-modelling SaaS. Users build financial models: a three-statement forecast, metrics, scenarios and fundraising. One engineer with an AI coding assistant is building it as a **side project**. It is Bangladesh-first (BDT, lakh/crore, Bangladesh tax and VAT) and also global.

## Already decided: do not reopen
- **Primary target: SaaS business models, both B2B and B2C.** The engine is generic, and templates are configurations of it.
- **V1 templates:** SaaS, Blank, Supershop/retail and Services/agency. Hospital and other templates come after V1.
- **Manual-first.** The product works fully without AI, and all maths is deterministic engine code from a verified formula catalogue. The AI is only a helper: it changes input values, switches components on or off, and adds or removes items of types already in the model. It never writes formulas or creates structure (lines, lists, links). That is why the template must ship every plan slot and channel the AI might need.
- **First screen:** chat-first ("Tell me about your business"), with a "Fill it in myself" manual form.
- **IFRS for SMEs** in V1.
- **Reference-first.** Every rule, metric definition and benchmark must cite an authoritative source. Anything unsourced is UNVERIFIED and never ships as a default.
- **Module 1 (the engine) is reviewed and accepted.** The metric definitions themselves (burn, runway, LTV, Rule of 40 and so on) are finalised in a later Metrics module. LTV is shown as both simple and discounted.
- **Bangladesh VAT** settles monthly (the ordinance of 14 Oct 2026 restored monthly returns).
