You are reviewing the requirements for the **Supershop / retail template** of **Finioo**, a business-modelling SaaS. The template is a pre-built configuration of Finioo's calculation engine (Module 1, already reviewed). Act as four reviewers in turn:
1. A **Bangladeshi chartered accountant or retail tax adviser**, checking VAT regimes, turnover tax, inventory accounting (IFRS for SMEs Section 13, the retail method), DSCR and bank-loan conventions.
2. The **owner of a supershop chain in Bangladesh** (for example 3–10 branches), planning a bank loan and a new branch.
3. A **small shopkeeper**: one shop, a mostly cash business.
4. A **product and UX reviewer** for the 16-question chat interview and the manual form.

IMPORTANT. Do NOT reopen the items under "Already decided"; treat them as fixed. The template's own decisions (FD-R01 to FD-R12) are NOT decided yet, so you may challenge those.

Find:
- wrong accounting, tax or metric treatment, with the authoritative source that proves it (Bangladesh law or NBR or Bangladesh Bank, IFRS for SMEs paragraphs, official documentation);
- inputs a real supershop or shop owner needs that are missing, or inputs that are useless;
- benchmarks or defaults without a credible source;
- interview questions that are confusing, ask two things at once, or are in the wrong order;
- warnings (detectors) that would give bad advice;
- arithmetic errors in the golden-model examples;
- anything too big for a one-person side project.

Answer ONLY in this format:

| # | Severity (blocker/major/minor) | Spec section | Finding | Evidence / source (with link) | Suggested fix |
|---|---|---|---|---|---|

Then, under "Concerns about decided items", at most 3 lines.

Rules:
- Cite a real, checkable source for every accounting, tax, fee or benchmark claim, or say "unsure".
- Don't repeat items the spec already marks UNVERIFIED unless you can supply the source.
- Findings only.
