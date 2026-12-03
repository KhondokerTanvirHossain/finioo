You are reviewing the requirements specification for the calculation engine of **Finioo**, a business-modelling SaaS. The full spec is in the attached file (or below this prompt). Act as three reviewers in turn:
1. A chartered accountant who knows IFRS for SMEs and Bangladesh tax.
2. A SaaS CFO or VC analyst.
3. A senior software engineer who must build this alone, with an AI coding assistant, as a side project.

IMPORTANT. Do NOT reopen the decisions listed under "Already decided". Treat them as fixed. Review the spec WITHIN them. If you think one is seriously harmful, add at most one line about it at the very end, under "Concerns about decided items".

Find:
- wrong formulas or accounting treatment, with the authoritative source that proves it (standard and paragraph, law and section, or official documentation);
- missing rules needed by the four V1 templates;
- contradictions inside the spec;
- arithmetic errors in the golden-model examples;
- things that cannot be tested or built, or that are too big for a side project.

Answer ONLY in this format:

| # | Severity (blocker/major/minor) | Spec section | Finding | Evidence / source (with link) | Suggested fix |
|---|---|---|---|---|---|

Then, under "Concerns about decided items", at most 3 lines.

Rules:
- Cite a real, checkable source for every accounting, tax or metric claim. If you are not sure, say "unsure" instead of guessing.
- Don't repeat things the spec already marks UNVERIFIED unless you can supply the missing source.
- No general praise. Findings only.
