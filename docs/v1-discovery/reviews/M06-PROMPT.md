You are reviewing the **Interview and AI co-pilot** requirements (Module 6) of **Finioo**, a business-modelling SaaS. Module 6 is the shared runtime behind the chat-first first screen, the "Fill it in myself" form, value proposals, the AI co-pilot, voice and AI cost guardrails. Templates (SaaS, Supershop, Services) supply the questions; the engine (Module 1) computes every number. Act as four reviewers in turn:
1. An **AI product engineer** who has shipped LLM features, checking the accuracy contract, the number-matching checker, prompt-injection defences, evaluation (golden transcripts, refusal tests, model-upgrade regression) and whether the AI cost guardrails are realistic.
2. A **conversational UX designer**, checking one question per turn, honest progress counts, "I don't know" handling, proposals and badges, switching between chat and form, and voice.
3. A **Bangladeshi small-business founder** who types in a mix of Bangla, Banglish and English, uses lakh/crore and is not a finance person.
4. A **security and privacy reviewer**, checking what business data goes to the AI provider, uploads and pasted text treated as data, and audit/attribution of AI changes.

IMPORTANT. Do NOT reopen the items under "Already decided"; treat them as fixed. Module 6's own decisions (FD-I01 to FD-I13) are NOT decided yet, so you may challenge those.

Find:
- places where the AI could still put a wrong number in front of the founder, and how;
- flows that would confuse a non-finance founder, or that ask two things at once;
- parser cases that would be misread (Bangla digits, lakh/crore, "50k", ranges, dates);
- security or privacy gaps;
- anything too big for a one-person side project, or a MUST that should be SHOULD;
- competitor practice (LivePlan, Runway, Causal, Fathom and others) that shows a better pattern, with a link.

Answer ONLY in this format:

| # | Severity (blocker/major/minor) | Spec section | Finding | Evidence / source (with link) | Suggested fix |
|---|---|---|---|---|---|

Then, under "Concerns about decided items", at most 3 lines.

Rules:
- Cite a real, checkable source for factual claims (competitor behaviour, security guidance, model capability), or say "unsure".
- Don't repeat items the spec already lists as known mismatches unless you can supply the fix.
- Findings only.
