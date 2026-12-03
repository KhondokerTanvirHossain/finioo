# Phase 3 brief: an authoritative source for every formula

The founder's rule: Finioo never invents financial logic. Every formula in `FORMULA-CATALOGUE.md` must be confirmed by an **authoritative source**, which means a standard-setter, a statute, official documentation, or the canonical originator of a metric. A blog that merely repeats a formula is not enough unless it IS the originator (for example David Skok for CAC payback and LTV:CAC).

Order of authority:
1. **Law and regulation:** Bangladesh Income Tax Act 2023, VAT & SD Act 2012, the Finance Act, NBR rules, the Labour Act 2006 and Labour Rules 2015, Bangladesh Bank circulars.
2. **Accounting standards:** IFRS and IAS full, and IFRS for SMEs (the IFRS Foundation), with paragraph numbers. Bangladesh adopts these via the FRC.
3. **Official specifications and documentation:** Microsoft Excel function docs (PMT, IPMT, PPMT, XIRR, XNPV, ROUND, SLN, DDB…), the YC SAFE documents and user guide, the NVCA model documents.
4. **Canonical originators or industry bodies:** SaaS metrics (David Skok / For Entrepreneurs, SaaS Capital, KeyBanc/Sapphire SaaS survey definitions, Bessemer, a16z "16 metrics", Christoph Janz, the Paul Graham "default alive" essay); project finance (rating agencies, IFC, bank term sheets, CFI/WSP only as secondary support); hospital KPIs (WHO, AHRQ/CMS definitions, NABH, published annual reports of listed hospitals for ARPOB and ALOS definitions).
5. **Secondary references,** clearly marked as such. Use them only when nothing better exists.

For EACH catalogue ID in your domains, write:
- **ID and name.**
- **Source(s):** title, publisher, URL, section or paragraph, and a short exact quote (≤ 40 words) proving it. Access date 2026-10-21.
- **Verdict:**
  - **CONFIRMED:** the catalogue formula matches the source.
  - **CORRECTED:** the source differs. Give the corrected formula and explain.
  - **CONFLICT:** authoritative sources disagree. Give the options and a recommendation, and flag it FOUNDER DECISION.
  - **NO AUTHORITY:** nothing authoritative found. Give the best secondary source and mark it UNVERIFIED.
- **Bangladesh note** where local law or practice changes it.

Use WebSearch (load it via ToolSearch "select:WebSearch") and WebFetch. Read the primary documents, not summaries. For IFRS text, use ifrs.org, or a Big-4 IFRS handbook that quotes the paragraph. For Bangladesh law, use bdlaws.minlaw.gov.bd and nbr.gov.bd, and PwC Tax Summaries as secondary.

Write to `docs/v1-discovery/formulas/sources-<letters>.md`. Start with a summary table: ID, verdict, primary source. Then the detail. Don't edit `FORMULA-CATALOGUE.md`. Commit nothing.

Return: the file path; counts of CONFIRMED / CORRECTED / CONFLICT / NO AUTHORITY; and the list of every CORRECTED and CONFLICT item, one line each.
