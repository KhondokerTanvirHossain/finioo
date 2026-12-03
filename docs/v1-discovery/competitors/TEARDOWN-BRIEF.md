# Competitor teardown brief (for each researcher)

The founder of Finioo wants to understand, very clearly, how the market leaders work. Finioo is an AI co-pilot that builds business models for founders: small SaaS founders, and hospital founders in Bangladesh. The founder is an engineer, not a finance person. Write for him: plain English, concrete, no jargon without a one-line explanation.

Context to skim first:
- `docs/v1-discovery/research/comp-startup-smb.md`
- `docs/v1-discovery/research/comp-fpa.md`
- `docs/v1-discovery/research/comp-ai-native.md`

These are our earlier competitor research. Build on them; don't repeat them.

## Research method
- Use WebSearch (load it via ToolSearch "select:WebSearch") and WebFetch if available.
- Read the product's OWN help centre, docs, knowledge base, templates, blog "how it works" posts, pricing page, changelog, and YouTube or demo transcripts. Read reviews too: G2, Capterra, Reddit, Product Hunt, and Trustpilot where relevant.
- Prefer primary sources. Cite a URL and the access date (2026-10-21) for every factual claim. Mark anything unverifiable UNVERIFIED.
- Go deep. Read 15–40 pages, not 3.

## Write `docs/v1-discovery/competitors/<slug>.md` with these sections
1. **In one paragraph:** what it is, who it's for, its status in 2026 (owner, rename, shutdown), and its price.
2. **The value it adds:** the jobs it does for the user, and its outcomes.
3. **Why people like it, and what they complain about:** quote real reviews, with the source.
4. **The workflow, step by step:** sign-up → first run/onboarding → building the model → inputs and assumptions → outputs/reports → actuals and the monthly loop → scenarios → sharing/collaboration → AI features.
   - For each step: what the user sees, what they type or click, and what the product does.
   - Include an ASCII or mermaid flow diagram.
5. **The concepts and data model:** how the product structures a business (e.g. revenue streams, personnel, expenses, assets, loans, drivers/variables, scenarios, time periods), named exactly as the product names them.
6. **Formulas and calculation logic:** everything the product documents about HOW it calculates.
   - Examples: revenue forecasting methods, subscription/churn maths, headcount and payroll burden, expenses, depreciation, loans and interest, taxes, cash flow and balance-sheet linkage, metrics (MRR, ARR, churn, CAC, LTV, payback, burn, runway), and cap-table/SAFE maths.
   - Write each formula out explicitly, with the product's own wording and a source link.
   - Say where they DON'T document something.
7. **Templates and industries:** especially anything healthcare, hospital or clinic.
8. **What Finioo should copy, what to avoid, and why.**
9. **Core formula requirements extracted:** a numbered list of the formulas or rules a Finioo engine needs, based on this product. Each line gives a short name, the formula, and the source.

Length: as long as needed to be complete (typically 4,000–9,000 words). Tables and diagrams are welcome.

Return: the file path, and a 10-line summary including the list of core formula requirements.
