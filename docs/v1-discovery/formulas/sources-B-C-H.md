# Phase 3 sources: Revenue (B), Costs and people (C), Startup and SaaS metrics (H)

| | |
|---|---|
| **Status** | Phase 3 draft. This file confirms or corrects every B, C and H entry in `FORMULA-CATALOGUE.md` against an authoritative source. It does not edit the catalogue |
| **Brief** | `SOURCES-BRIEF.md` (same folder) |
| **Access date** | 2026-10-21 for every source below |
| **Entries covered** | 117 (B-01 to B-46, C-01 to C-35, H-01 to H-36) |
| **Result** | 59 CONFIRMED · 11 CORRECTED · 6 CONFLICT (all FOUNDER DECISION) · 41 NO AUTHORITY |
| **Not** | Tax or legal advice. Bangladesh items that depend on the 2025–2026 Labour Act amendments are marked UNVERIFIED |

## How to read this file

- **Verdicts** follow the brief: CONFIRMED, CORRECTED, CONFLICT (always FOUNDER DECISION), NO AUTHORITY (best secondary source given and marked UNVERIFIED).
- **NO AUTHORITY (Engine).** Most of the 41 NO AUTHORITY items are rules the catalogue already labels "Source needed: Engine" or "FMC". These are modelling conventions or plain arithmetic, and no standard-setter defines them. They must be proved by Finioo's own property and metamorphic tests (Rev3 §4), not by a citation. They are not defects.
- **Source codes** in square brackets, such as [IFRS15] or [SKOK-DEF], point to the register below. Each entry gives the paragraph or section and a verbatim quote of 40 words or fewer.
- **IFRS text.** IFRS text behind the ifrs.org paywall was read in the EU-endorsed version (Regulation (EU) 2023/1803), which reproduces the IASB wording. The only differences are typographic, such as straight apostrophes and "i.e.". The Illustrative Examples and IFRS for SMEs were read on ifrs.org.
- **Bangladesh law.** The live bdlaws.minlaw.gov.bd site timed out, so Labour Act section pages were read in Wayback Machine copies dated 2024–2025. These cover amendments up to 2018. act-952 is the official Bengali text. English quotes come from an unofficial English translation as amended to 2018, checked against the Bengali for meaning.
- **Search limit.** The web-search budget for this session ran out before three lookups could be made: CIMA's definition of a stepped cost (C-10), Bass (1969) (B-27) and the official 2026 Labour Amendment Act text. Those items say so.

---

## Summary table

| ID | Name | Verdict | Primary source |
|---|---|---|---|
| B-01 | Revenue stream types | CONFIRMED | IFRS 15.22 |
| B-02 | Unit sales | CONFIRMED | IFRS 15.47 |
| B-03 | Per-customer / service mix | CONFIRMED | IFRS 15.47, B16 |
| B-04 | Billable hours | CONFIRMED | IFRS 15.B16 |
| B-05 | Usage revenue | CONFIRMED | IFRS 15.50–51, B16 |
| B-06 | Revenue linked to another stream | NO AUTHORITY (Engine) | — |
| B-07 | Direct-amount revenue | NO AUTHORITY (Engine) | — |
| B-08 | Refunds, discounts and returns | **CORRECTED** | IFRS 15.51, 55, 106, B21 |
| B-09 | Subscription customer roll-forward | CONFIRMED | a16z 16 Metrics #11; ChartMogul |
| B-10 | Churn at renewal only (non-monthly) | CONFIRMED | Janz 2015; Skok SaaS Metrics 2010 |
| B-11 | Renewal cohorts | NO AUTHORITY (Engine) | — |
| B-12 | Churn-rate conversions | CONFIRMED | Skok SaaS Metrics 2.0 |
| B-13 | Plan mix | NO AUTHORITY (Engine) | — |
| B-14 | Subscription billings | CONFIRMED | IFRS 15.106; Skok definitions; a16z #7 |
| B-15 | Subscription revenue (monthly-normalised) | CONFIRMED | IFRS 15.35(a), 39, IE Ex. 18 |
| B-16 | Ratable recognition | CONFIRMED | IFRS 15.35(a), IE Ex. 18; SMEs 23.15 |
| B-17 | Deferred revenue roll-forward | **CORRECTED** | IFRS 15.105–108 |
| B-18 | Non-distinct setup fees | CONFIRMED | IFRS 15.B48–B49, IE Ex. 53 |
| B-19 | Cash-basis revenue view | CONFIRMED | IAS 1.27 (IAS 8.6M after IFRS 18) |
| B-20 | Expansion and contraction | CONFIRMED | ChartMogul MRR movements; Skok |
| B-21 | Reactivation | CONFIRMED | ChartMogul; Stripe |
| B-22 | Seat-based pricing | CONFIRMED | Skok SaaS Metrics 2.0 |
| B-23 | Price changes for existing customers | CONFIRMED | IFRS 15.18, 21(a) |
| B-24 | Paid acquisition funnel | CONFIRMED | Skok; a16z #8 (CAC as output) |
| B-25 | Free-to-paid conversion with lag | NO AUTHORITY (Engine) | — |
| B-26 | Referral (viral) acquisition | CONFIRMED | Skok, Viral Marketing |
| B-27 | Market saturation cap | NO AUTHORITY | Bass (1969), not fetched |
| B-28 | Sales-capacity bookings | CONFIRMED | Skok SaaS Metrics 2.0 (Sales Capacity) |
| B-29 | Pipeline-weighted bookings | NO AUTHORITY | — |
| B-30 | Dated B2B contracts | CONFIRMED | IFRS 15.35, 18–21 |
| B-31 | Convolution ("spread") | NO AUTHORITY (Engine) | — |
| B-32 | Seasonality preserving annual total | NO AUTHORITY (FMC) | — |
| B-33 | Seasonality index | NO AUTHORITY (FMC) | — |
| B-34 | Seasonality from history | NO AUTHORITY (FMC) | — |
| B-35 | Period-over-period growth | NO AUTHORITY (Engine) | — |
| B-36 | YoY growth on the same month | NO AUTHORITY (FMC) | — |
| B-37 | Adjust a fiscal year by x% | NO AUTHORITY (Engine) | — |
| B-38 | Seed forecast from actuals | NO AUTHORITY (Engine) | — |
| B-39 | Split annual total into months | NO AUTHORITY (FMC) | — |
| B-40 | Ramp curves | NO AUTHORITY (Engine) | — |
| B-41 | Principal vs agent | **CORRECTED** | IFRS 15.B34–B37; SMEs 23.4 |
| B-42 | Pass-through collections | CONFIRMED | IFRS 15.47 |
| B-43 | Marketplace GMV and take rate | CONFIRMED | IFRS 15.B36 |
| B-44 | Capacity-limited volume | NO AUTHORITY (Engine) | — |
| B-45 | Capacity × occupancy × rate | CONFIRMED | IFRS 15.31, 47; IFRS 9.5.5.15 |
| B-46 | Non-recurring revenue lines | **CORRECTED** | a16z 16 More #2; Stripe; ChartMogul |
| C-01 | What counts as cost of sales | CONFIRMED | IAS 1.103; IFRS 18.82(a); a16z #3 |
| C-02 | Cost as % of revenue | NO AUTHORITY (Engine) | — |
| C-03 | Cost per unit | CONFIRMED | IAS 2.10 |
| C-04 | Cost per active customer | NO AUTHORITY (Engine) | — |
| C-05 | Cost per employee | NO AUTHORITY (Engine) | — |
| C-06 | Cost as % of another cost | NO AUTHORITY (Engine) | — |
| C-07 | Gross profit and gross margin | CONFIRMED | IAS 1.103; IFRS 18.82(a) |
| C-08 | Fixed operating cost | NO AUTHORITY (Engine) | — |
| C-09 | Revenue-dependent spend without circularity | NO AUTHORITY (Engine) | — |
| C-10 | Step-fixed cost | NO AUTHORITY | CIMA terminology, not fetched |
| C-11 | Inflation and escalation | CONFIRMED (data source) | BBS CPI release |
| C-12 | Foreign-currency cost lines | CONFIRMED | IAS 21.21–22 |
| C-13 | Prepaid expenses | CONFIRMED | IAS 1.27–28 |
| C-14 | Payment-gateway fees | NO AUTHORITY (Engine) | — |
| C-15 | Development cost | **CORRECTED** | IAS 38.57 |
| C-16 | Capitalised development | CONFIRMED | IAS 38.57, 97 |
| C-17 | Employee roster and active flag | NO AUTHORITY (FMC) | — |
| C-18 | Group roles and FTE | NO AUTHORITY (Engine) | — |
| C-19 | Monthly salary and proration | CONFIRMED | IAS 19.11; BLA s.122 |
| C-20 | Hourly pay | NO AUTHORITY (Engine) | — |
| C-21 | Annual increment | NO AUTHORITY | — (no statute) |
| C-22 | Planned hires and placeholders | NO AUTHORITY (Engine) | — |
| C-23 | Employer burden % | CONFIRMED | PwC Tax Summaries (no social security in BD) |
| C-24 | Itemised employer costs | CONFIRMED | BLA s.264; IAS 19.51 |
| C-25 | Threshold-based employer levy | NO AUTHORITY | — (country law; none in BD) |
| C-26 | Bangladesh festival bonus | **CORRECTED** | Labour Rules 2015 r.111(5); IAS 19.19–20 |
| C-27 | Provident fund, gratuity, WPPF | **CORRECTED** | BLA ss.2(10), 231(f), 232, 234, 264; IAS 19.67 |
| C-28 | Burden follows the wage | CONFIRMED | IAS 2.12; IFRS 18.78 |
| C-29 | Performance bonus | CONFIRMED | IAS 19.19–20 |
| C-30 | Sales commission | **CORRECTED** | IFRS 15.91–94 |
| C-31 | Capacity-driven headcount | NO AUTHORITY (Engine) | — |
| C-32 | Hiring lead time | NO AUTHORITY (Engine) | — |
| C-33 | New-hire flag and one-off costs | NO AUTHORITY (Engine) | — |
| C-34 | Payroll cash timing | CONFIRMED | BLA s.123(1) |
| C-35 | Payroll withholding (salary TDS) | CONFIRMED | Income Tax Act 2023 ss.86, 146 |
| H-01 | One definition per metric | CONFIRMED | a16z 16 More #12 |
| H-02 | MRR | CONFIRMED | ChartMogul; Stripe; a16z #2 |
| H-03 | ARR | CONFIRMED | Skok definitions; ChartMogul |
| H-04 | MRR bridge | CONFIRMED | Stripe; ChartMogul; Hsu (Social Capital) |
| H-05 | Net new MRR | CONFIRMED | Skok definitions; ChartMogul |
| H-06 | Logo churn rate | CONFIRMED | a16z #11; ChartMogul |
| H-07 | Gross revenue churn | CONFIRMED | Janz 2015; Baremetrics; Stripe; SaaS Capital |
| H-08 | Net revenue churn | CONFIRMED | a16z #11; Skok definitions |
| H-09 | Customer retention rate | NO AUTHORITY | Baremetrics (secondary) |
| H-10 | Non-renewal rate | NO AUTHORITY | Janz 2015 (concept only) |
| H-11 | GRR | CONFIRMED | SaaS Capital 2025; KBCM 2021 |
| H-12 | NRR | CONFIRMED | SaaS Capital 2025; KBCM 2021 |
| H-13 | ARPA and ARPU | CONFIRMED | ChartMogul; a16z 16 More #3 |
| H-14 | Blended CAC | CONFIRMED | Skok definitions; a16z #8 |
| H-15 | Paid CAC | **CORRECTED** | a16z #8 |
| H-16 | Lagged CAC | NO AUTHORITY | Causal (secondary) |
| H-17 | Subscription gross margin | CONFIRMED | KBCM 2021; Skok |
| H-18 | LTV | **CONFLICT · FOUNDER DECISION (FD-12)** | Skok 2013 and 2015; a16z #5 |
| H-19 | LTV with age-dependent churn | CONFIRMED | Skok 2015 (DCF LTV); a16z #5 |
| H-20 | LTV : CAC | **CORRECTED** | Skok definitions; Janz napkin |
| H-21 | CAC payback | CONFIRMED | Skok definitions; KBCM; BVP |
| H-22 | Magic number | **CONFLICT · FOUNDER DECISION (new)** | Leckie/Hummer Winblad 2008; Scale VP |
| H-23 | Gross and net burn | **CONFLICT · FOUNDER DECISION (FD-11)** | a16z #12; Carta |
| H-24 | Burn multiple | CONFIRMED | Sacks 2020 |
| H-25 | Runway | **CONFLICT · FOUNDER DECISION (FD-11)** | a16z #12; Carta; Graham 2015 |
| H-26 | Cash-zero date and low point | NO AUTHORITY (Engine) | — |
| H-27 | Default alive | **CORRECTED** | Graham, "Default Alive or Default Dead?" |
| H-28 | Fundraising planner | NO AUTHORITY | — (FD-17) |
| H-29 | Rule of 40 | **CONFLICT · FOUNDER DECISION (FD-13)** | Feld 2015; Wilson 2015; BVP |
| H-30 | SaaS quick ratio | **CONFLICT · FOUNDER DECISION (new)** | Hamid (SaaStr 2017); Hsu 2015 |
| H-31 | Growth rates | CONFIRMED | a16z #10 (CMGR) |
| H-32 | Revenue per employee | NO AUTHORITY | — |
| H-33 | Contribution per customer | CONFIRMED | a16z #5 |
| H-34 | Bookings, billings, revenue | CONFIRMED | a16z #1, #7; Skok definitions |
| H-35 | ACV and ACV : CAC | CONFIRMED | a16z #4 |
| H-36 | Cohort retention matrix | CONFIRMED | a16z #11 |

**Counts by domain.**

| Domain | CONFIRMED | CORRECTED | CONFLICT | NO AUTHORITY | Total |
|---|---|---|---|---|---|
| B Revenue | 24 | 4 | 0 | 18 | 46 |
| C Costs and people | 14 | 4 | 0 | 17 | 35 |
| H Metrics | 21 | 3 | 6 | 6 | 36 |
| **Total** | **59** | **11** | **6** | **41** | **117** |

---

## Source register

Every source was accessed on 2026-10-21.

### Accounting standards (order of authority 2)

| Code | Document | Publisher | URL |
|---|---|---|---|
| IFRS15 | IFRS 15 *Revenue from Contracts with Customers*, including Appendices A and B (EU-endorsed text in Regulation (EU) 2023/1803) | IASB / EU Publications Office | https://eur-lex.europa.eu/eli/reg/2023/1803/oj (fetched via https://publications.europa.eu/resource/celex/32023R1803) |
| IFRS15-IE | IFRS 15 Illustrative Examples (2026 edition) | IFRS Foundation | https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs15-ie.html |
| IFRS15-SUM | IFRS 15 standard summary page | IFRS Foundation | https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/ |
| TRG16 | TRG Agenda Paper 16, *Stand-ready obligations*, 26 Jan 2015 | IFRS Foundation / FASB staff | https://www.ifrs.org/content/dam/ifrs/meetings/2015/january/trg-rev/rev-rec/ap16-stand-ready-obligations.pdf |
| SME23 | IFRS for SMEs (2015), Section 23 Revenue (Module 23 training material containing the full section text) | IFRS Foundation | https://www.ifrs.org/content/dam/ifrs/supporting-implementation/smes/module-23.pdf |
| SME3 | IFRS for SMEs Accounting Standard, third edition (Feb 2025; effective 1 Jan 2027) | IFRS Foundation | https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2025/issued/html-ifrs-for-smes.html |
| SME28 | IFRS for SMEs (2015), Section 28 Employee Benefits (Module 28) | IFRS Foundation | https://www.ifrs.org/content/dam/ifrs/supporting-implementation/smes/module-28.pdf |
| IAS1, IAS2, IAS19, IAS21, IAS38, IFRS9 | As named (EU-endorsed text, Regulation (EU) 2023/1803) | IASB / EU | Same as IFRS15 |
| IFRS18 | IFRS 18 *Presentation and Disclosure in Financial Statements* (Regulation (EU) 2026/338, which also deletes IAS 1) | IASB / EU | https://publications.europa.eu/resource/celex/32026R0338 |

### Bangladesh law (order of authority 1)

| Code | Document | Publisher | URL |
|---|---|---|---|
| BLA | Bangladesh Labour Act 2006 (Act XLII of 2006) as amended to 2018. Official Bengali text on bdlaws, read in Wayback copies dated 2024–2025. English: unofficial translation (OGR Legal) | Legislative and Parliamentary Affairs Division; OGR Legal | https://bdlaws.minlaw.gov.bd/act-952.html ; English: https://cdn2.ogrlegal.com/files/labour/act/Bangladesh-Labour-Act-2006_English-Upto-2018.pdf |
| BLR | Bangladesh Labour Rules 2015 (Gazette 15 Sep 2015). Bengali gazette; English unofficial translation | Ministry of Labour and Employment; OGR Legal | https://cdn2.ogrlegal.com/files/labour/rules/Labour-Rules-2015.pdf ; https://cdn2.ogrlegal.com/files/labour/rules/Bangladesh-Labour-Rules-2015-English_Unofficial.pdf |
| ITA | Income Tax Act 2023, Authentic English Text (SRO 404-Law/2025) | National Board of Revenue | https://nbr.gov.bd/uploads/acts/Income_tax_act_2023.pdf |
| BBS | BBS homepage CPI release (September 2026) | Bangladesh Bureau of Statistics | https://bbs.gov.bd/ |
| PwC-BD | Worldwide Tax Summaries, Bangladesh: Corporate "Other taxes" and Individual "Other taxes" (secondary) | PwC | https://taxsummaries.pwc.com/bangladesh/corporate/other-taxes ; https://taxsummaries.pwc.com/bangladesh/individual/other-taxes |
| BD-AMEND | Labour (Amendment) Ordinance 2025 and Labour (Amendment) Act 2026, reported by Mahbub & Company (20 Jan 2026), MiHCM (14 Oct 2026) and Prothom Alo (13 Apr 2026). **Secondary, UNVERIFIED.** The official gazette was not obtained | various | — |

### SaaS and startup metric originators (order of authority 4)

| Code | Document | Author / publisher | URL |
|---|---|---|---|
| SKOK-M2 | "SaaS Metrics 2.0 – A Guide to Measuring and Improving what Matters" (2013-01-16) | David Skok, For Entrepreneurs | https://www.forentrepreneurs.com/saas-metrics-2/ |
| SKOK-DEF | "SaaS Metrics 2.0 – Detailed Definitions" (2013-01-13, later edited) | David Skok | https://www.forentrepreneurs.com/saas-metrics-2-definitions/ |
| SKOK-2010 | "SaaS Metrics – A Guide to Measuring and Improving What Matters" (2010-02-17) | David Skok | https://www.forentrepreneurs.com/saas-metrics/ |
| SKOK-SK | "Startup Killer: the Cost of Customer Acquisition" (2009-12-22) | David Skok | https://www.forentrepreneurs.com/startup-killer/ |
| SKOK-LTV | "What's your TRUE customer lifetime value (LTV)? – DCF provides the answer" (2015-12-10) | David Skok | https://www.forentrepreneurs.com/ltv/ |
| SKOK-LTVCAC | "Why early-stage startups should wait to calculate LTV:CAC…" (2017-06-28, with Jared Sleeper) | David Skok | https://www.forentrepreneurs.com/ltv-cac/ |
| SKOK-VIRAL | "Lessons Learned – Viral Marketing" (2009-12-06) | David Skok | https://www.forentrepreneurs.com/lessons-learnt-viral-marketing/ |
| A16Z | "16 Startup Metrics" (2015-08-21) | Jordan, Hariharan, Chen, Kasireddy, a16z | https://a16z.com/16-startup-metrics/ |
| A16Z-M | "16 More Startup Metrics" (2015-09-23) | Hariharan, Chen, Jordan, a16z | https://a16z.com/16-more-startup-metrics/ |
| PG | "Default Alive or Default Dead?" (October 2015) | Paul Graham | https://paulgraham.com/aord.html |
| JANZ15 | "Why (most) SaaS startups should aim for negative MRR churn" (Feb 2015) | Christoph Janz, Point Nine | https://christophjanz.blogspot.com/2015/02/why-most-saas-startups-should-aim-for.html |
| JANZ16 | "What does it take to raise capital, in SaaS, in 2016?" (SaaS Funding Napkin, May 2016) | Christoph Janz | https://christophjanz.blogspot.com/2016/05/what-does-it-take-to-raise-capital-in.html |
| JANZ17 | "How public SaaS companies report churn…" (Dec 2017) | Christoph Janz | https://christophjanz.blogspot.com/2017/12/how-public-saas-companies-report-churn.html |
| FELD | "The Rule of 40% For a Healthy SaaS Company" (2015-02-03) | Brad Feld | https://feld.com/archives/2015/02/rule-40-healthy-saas-company/ |
| WILSON | "The 40% Rule" (2015-02-10) | Fred Wilson, AVC | https://avc.com/2015/02/the-40-rule/ |
| HAMID | "Mamoon Hamid: The Numbers That Actually Matter to Founders" (SaaStr transcript of his 2017 talk, published 2017-08-16) | SaaStr | https://www.saastr.com/mamoon-hamid-social-capital-numbers-actually-matter-founders-video-transcript/ |
| HSU1, HSU2 | "Diligence at Social Capital", Part 1 (2015-09-22) and Part 2 (2015-09-28) (Wayback copies) | Jonathan Hsu, Social Capital | https://web.archive.org/web/20201204074206/https://medium.com/swlh/diligence-at-social-capital-part-1-accounting-for-user-growth-4a8a449fddfc ; https://web.archive.org/web/20201204074204/https://medium.com/swlh/diligence-at-social-capital-part-2-accounting-for-revenue-growth-551fa07dd972 |
| SACKS | "The Burn Multiple" (2020-04-23) | David Sacks, Craft Ventures | https://sacks.substack.com/p/the-burn-multiple-51a7e43cb200 |
| SC | "What is a Good Retention Rate for a Private SaaS Company in 2025?" (2025-09-18) | SaaS Capital | https://www.saas-capital.com/blog-posts/what-is-a-good-retention-rate-for-a-private-saas-company/ |
| SC-RB32 | Research Brief 32: 2025 B2B SaaS Retention Benchmarks (PDF) | SaaS Capital | https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf |
| KBCM | 2021 Private SaaS Company Survey (12th annual) | KeyBanc Capital Markets | https://www.forentrepreneurs.com/wp-content/uploads/2021/10/2021-KBCM-SaaS-Survey.pdf |
| BVP100 | "Scaling to $100 Million" (2021-09-21) | Bessemer Venture Partners | https://www.bvp.com/atlas/scaling-to-100-million |
| BVP10 | "10 Laws of Cloud" | Bessemer | https://www.bvp.com/atlas/10-laws-of-cloud |
| BVP-SOC23 | "State of the Cloud 2023" (2023-04-11) | Bessemer | https://www.bvp.com/atlas/state-of-the-cloud-2023 |
| BVP-X | "The Rule of X" (2024-01-02) | Bessemer | https://www.bvp.com/atlas/the-rule-of-x |
| HW | "Magic Number for SaaS Companies" (2008-03-17; Wayback copy) | Lars Leckie, Hummer Winblad | http://web.archive.org/web/20240713191130/http://www.hwvp.com/articles/2008/magic-number-for-saas-companies |
| SCALE-P | "A Primer on SaaS Sales Efficiency" (2020-09-08) | Dale Chang, Scale Venture Partners | https://www.scalevp.com/blog/a-primer-on-saas-sales-efficiency |
| SCALE-01 | "From $0 to $1M: The Magic Number" (2021-09-15) | Scale Venture Partners | https://www.scalevp.com/blog/from-0-to-1m-the-magic-number |
| SCALE-H | "SaaS Metrics: A History of the Magic Number" | Scale Venture Partners | https://www.scalevp.com/blog/saas-metrics-a-history-of-the-magic-number |

### Industry convention (MRR movement vocabulary; secondary but named in the brief)

| Code | Document | URL |
|---|---|---|
| CM-MRR | ChartMogul SaaS metrics library, MRR (updated 2026-09-08) | https://chartmogul.com/saas-metrics/mrr/ |
| CM-ARR | ChartMogul, ARR | https://chartmogul.com/saas-metrics/arr/ |
| CM-ARPA | ChartMogul, ARPA | https://chartmogul.com/saas-metrics/arpa/ |
| CM-LTV | ChartMogul, LTV (library) | https://chartmogul.com/saas-metrics/ltv/ |
| CM-LTVH | ChartMogul Help Center, Customer Lifetime Value chart | https://help.chartmogul.com/article/208-chart-customer-lifetime-value-ltv |
| CM-CHEAT | ChartMogul SaaS metrics cheat sheet | https://chartmogul.com/saas-metrics/cheat-sheet/ |
| CM-NMC | ChartMogul Help Center, Net MRR Churn Rate | https://help.chartmogul.com/article/207-chart-net-mrr-churn-rate |
| BM-MRR, BM-QR, BM-LTV, BM-CH, BM-RET, BM-GL | Baremetrics Academy: MRR, Quick ratio, LTV, MRR churn, Retention rate, Glossary | https://baremetrics.com/academy/saas-calculate-mrr ; /saas-quick-ratio ; /saas-calculating-ltv ; /churn-mrr ; /retention-rate ; /saas-metrics |
| STRIPE | Stripe Billing docs, "Analytics" → "Billing metric definitions" | https://docs.stripe.com/billing/subscriptions/analytics |
| CARTA | Carta Learn, "Burn Rate" (Wayback copy dated 2025-10-18; the live page returns 403) | https://web.archive.org/web/20251018115100/https://carta.com/learn/startups/metrics/burn-rate/ |

---

## B. Revenue

### B-01 Revenue stream types · CONFIRMED
- **Source:** [IFRS15] para 22: "identify as a performance obligation each promise to transfer to the customer either: (a) a good or service (or a bundle of goods or services) that is distinct; or (b) a series of distinct goods or services that are substantially the same". [IFRS15-SUM], the five steps: "To recognise revenue under IFRS 15, an entity applies the following five steps:" These are identify the contract, identify the performance obligations, determine the price, allocate it, and recognise revenue.
- **Finding:** IFRS 15 has no list of "stream types". It requires every stream to pass through the same five steps. The catalogue's design, typed streams that all post through one recognition rule (B-16) and one cash rule, is consistent with that. The type list itself is a product choice.
- **Bangladesh:** Bangladesh adopts full IFRS (as IFRS-based Bangladesh standards) through the Financial Reporting Council. Non-public interest entities may use IFRS for SMEs. Section 23 of the 2015 edition is the older risks-and-rewards model; the third edition (effective 2027) aligns with IFRS 15 ([SME3] 23.3).

### B-02 Unit sales · CONFIRMED
- **Source:** [IFRS15] para 47: "The transaction price is the amount of consideration to which an entity expects to be entitled in exchange for transferring promised goods or services to a customer, excluding amounts collected on behalf of third parties (for example, some sales taxes)."
- **Finding:** `Units × Price` is the transaction price for a fixed unit price, provided `Price` excludes VAT.
- **Bangladesh:** `Price` must be entered net of VAT, or VAT must be stripped out (domain E). VAT is an amount "collected on behalf of third parties".

### B-03 Per-customer or per-service charge (and service mix) · CONFIRMED
- **Source:** [IFRS15] para 47 (as B-02). [IFRS15] para B16: "the entity may recognise revenue in the amount to which the entity has a right to invoice."
- **Finding:** Both forms are price × quantity. The service-mix form is a weighted quantity. B16's practical expedient (revenue = what the entity has a right to invoice, where that matches the value delivered) supports per-service billing.

### B-04 Billable hours · CONFIRMED
- **Source:** [IFRS15] para B16 (as B-03). The B16 expedient applies where the amount invoiced "corresponds directly with the value to the customer of the entity's performance completed to date". Hourly billing is the standard example.
- **Finding:** `Hours × Rate` is recognised as performed. The capacity form `Staff × Hours × Utilisation` is a volume driver (Engine).

### B-05 Usage revenue · CONFIRMED
- **Source:** [IFRS15] para 50: "If the consideration promised in a contract includes a variable amount, an entity shall estimate the amount of consideration to which the entity will be entitled". Para 51: "An amount of consideration can vary because of discounts, rebates, refunds, credits, price concessions, incentives, performance bonuses, penalties or other similar items." Para B16 (right to invoice).
- **Finding:** `Volume × Price` recognised in the month of use is the B16 outcome. The tiered formula is arithmetic (Engine), and its correctness is a test matter.
- **Note:** Usage is **not** MRR unless it is committed. See B-46 and H-02.

### B-06 Revenue linked to another stream · NO AUTHORITY (Engine)
- **Finding:** `p × Revenue_source` is a modelling driver. No standard defines it. It must still satisfy IFRS 15 recognition for the stream it represents.
- **Best secondary:** LivePlan help (catalogue LP §6.1 R3). UNVERIFIED as authority.

### B-07 Direct-amount revenue · NO AUTHORITY (Engine)
- **Finding:** This is an input convention. No outside definition applies.

### B-08 Refunds, discounts and returns · **CORRECTED**
- **Sources:**
  - [IFRS15] para 51 (refunds and discounts are variable consideration; quoted at B-05).
  - Para 55: "An entity shall recognise a refund liability if the entity receives consideration from a customer and expects to refund some or all of that consideration to the customer."
  - Para B21: "(a) revenue for the transferred products in the amount of consideration to which the entity expects to be entitled (therefore, revenue would not be recognised for the products expected to be returned); (b) a refund liability".
  - Para 106: "A contract liability is an entity's obligation to transfer goods or services to a customer for which the entity has received consideration".
  - [IFRS15-IE] Example 22, "Right of return".
- **What is confirmed:** refunds and discounts are contra-revenue, never an expense (para 51).
- **What is corrected:** the catalogue deducts `Refunds = refund% × New billings` from the **revenue of the billing month**. This is wrong for any plan billed in advance for more than one month. A refund of an annual prepayment mostly returns **unearned** money. That money sits in deferred revenue (para 106) and was never revenue. Deducting it from one month's revenue understates that month's revenue. It also leaves deferred revenue too high, so the refunded customer's revenue would still be released in later months.
- **Corrected formula (subscriptions):**
  - `Refund(t) = refund% × New billings(t)`, split into an earned part and an unearned part.
  - `Refund_unearned(t)` reduces the contract liability: `DR_close = DR_open + Billings − Refund_unearned − Revenue_recognised`.
  - `Refund_earned(t)` (the share for service already delivered) reduces revenue.
  - Simplest default: refunds happen in the signup month, so `Refund_earned = Refund × (1/R)` for a plan of R months and the rest is unearned.
  - For monthly plans (R = 1) this collapses to the catalogue's formula.
- **Other streams:** `Net revenue = Gross revenue × (1 − refund%)` is the para B21(a) outcome. Revenue is not recognised for expected returns. The refund liability and the return asset stay Later, as the catalogue says.
- **Fixes the catalogue should cite:** identity H-14 (DR ≥ 0) and the deferred-revenue roll-forward B-17.

### B-09 Subscription customer roll-forward · CONFIRMED (FD-14 remains an engine choice)
- **Sources:**
  - [A16Z] §11 "Churn": "Monthly unit churn = lost customers/prior month total".
  - [CM-CHEAT] customer churn: "divide the number of customers who churned in a period by the number of customers at the start of that period."
  - [SKOK-DEF] Customer Lifetime: "If you start with a cohort of 100 customers and apply a constant churn rate every month, you'll get an exponential decay".
- **Finding:** Churning the opening base and then adding new customers matches the a16z and ChartMogul denominators.
- **Variant documented:** [STRIPE] defines the subscriber churn rate as "the number of total churned subscribers in the past 30 days, divided by the number of active subscribers 30 days ago, plus the total new subscribers in the past 30 days". The denominator is start plus new. This is a reporting variant. It does not fit a driver model, because new customers in month t cannot churn in month t under B-09. Not adopted.
- **FD-14 (fractional customers):** no authority addresses it. It stays an engine choice.

### B-10 Churn on non-monthly plans happens at renewal only · CONFIRMED
- **Sources:**
  - [JANZ15]: "if some of your customers are on annual plans, you need to calculate the churn rate of that customer segment separately."
  - [JANZ17]: mixing annual plans into a monthly churn rate means "you're underestimating your true churn rate."
  - [SKOK-2010]: "SaaS businesses need to identify renewal dates and treat the renewal as a sales cycle".
- **Finding:** The originators treat annual-plan churn as a renewal event measured on its own segment. Churn only at renewal follows from the contract term itself.

### B-11 Renewal cohorts · NO AUTHORITY (Engine)
- **Finding:** This is the bookkeeping needed to implement B-10. There is nothing to cite.

### B-12 Churn-rate conversions · CONFIRMED
- **Source:** [SKOK-M2] "Guidelines for Churn": "At 2% monthly churn, you are losing about 22% of your revenue every year."
- **Finding:** 1 − 0.98¹² = 21.5% ≈ 22%, which is compound, not 2% × 12 = 24%. This confirms `annual retention = (1 − m)^12` and the inverse `m = 1 − (1 − a)^(1/12)`.
- **Supporting:** [SC] defines churn as "(1 – 'gross retention')", an annual figure.
- **Caveat (Skok):** on the definitions page, a lifetime computed as `1/annual churn` is in years. The period of the rate must match the period of ARPA.

### B-13 Plan mix · NO AUTHORITY (Engine)
- **Finding:** The Σ share = 1 validation is an engine integrity rule.

### B-14 Subscription billings · CONFIRMED
- **Sources:**
  - [SKOK-DEF]: "Billings is the amount that you have invoiced that is due for payment shortly."
  - [A16Z] §7 Billings: "calculated by taking the revenue in one quarter and adding the change in deferred revenue from the prior quarter to the current quarter."
  - [IFRS15] para 106: the contract liability is presented "when the payment is made or the payment is due (whichever is earlier)."
- **Finding:** The catalogue's billings formula, with billing in advance in the signup month, is consistent. The a16z identity `Billings = Revenue + ΔDeferred revenue` is the check (H-34). Billings never drive recognition; see B-15.
- **Bangladesh:** Billings here are ex-VAT for the deferred-revenue roll-forward (para 47). VAT on the invoice goes to output-VAT payable (domain E).

### B-15 Subscription revenue (monthly-normalised) · CONFIRMED
- **Sources:**
  - [IFRS15] para 35(a): "the customer simultaneously receives and consumes the benefits provided by the entity's performance as the entity performs".
  - Para 39: "an entity shall recognise revenue over time by measuring the progress towards complete satisfaction of that performance obligation."
  - [IFRS15-IE] Example 18, IE94: "the best measure of progress towards complete satisfaction of the performance obligation over time is a time-based measure and it recognises revenue on a straight-line basis throughout the year at CU100 per month."
- **Caveat:** [TRG16] para 15 says "it generally would not be appropriate under the new revenue standard to default to a straight-line revenue attribution method". Para 16 says straight-line is appropriate where the customer benefits evenly. That fits SaaS access. Record this judgement in the methodology note.
- **Bangladesh / SMEs:** [SME23] 23.15: "When services are performed by an indeterminate number of acts over a specified period of time, an entity recognises revenue on a straight-line basis over the specified period". The same answer applies under IFRS for SMEs.
- **Note:** counting a new customer for a full month in its start month is a monthly-granularity convention. It is acceptable, but should be stated.

### B-16 Ratable recognition of contracts and prepayments · CONFIRMED
- **Sources:** As B-15 (para 35(a), Example 18, [SME23] 23.15). Third edition [SME3] 23.66(c): "an output method based on time elapsed, if control of the goods or services is transferred evenly over time".
- **Finding:** `V / n` per month over the term is the time-based measure. Cash follows billing, not recognition (para 106).

### B-17 Deferred revenue (contract liability) roll-forward · **CORRECTED**
- **Sources:**
  - [IFRS15] para 106 (contract liability, quoted at B-08). Para 106 on timing: "when the payment is made or the payment is due (whichever is earlier)".
  - Appendix A, contract asset: "An entity's right to consideration in exchange for goods or services that the entity has transferred to a customer when that right is conditioned on something other than the passage of time".
  - Para 108: "A receivable is an entity's right to consideration that is unconditional. A right to consideration is unconditional if only the passage of time is required before payment of that consideration is due."
- **What is confirmed:** `DR_close = DR_open + Billings_exVAT − Revenue_recognised`, with DR ≥ 0 (identity H-14).
- **What is corrected:** the catalogue says unbilled revenue recognised before billing "is a contract asset". Under para 108 it is a **receivable (unbilled receivable)** when only the passage of time stands between performance and the invoice falling due. That is the normal case for usage or monthly-in-arrears billing. It is a **contract asset** only when payment depends on something else, such as a milestone or delivery of a later element.
- **Corrected rule:** `Unbilled_close = Unbilled_open + Revenue_recognised_before_billing − Billed_later`, presented as "Unbilled receivables" by default, with a per-stream option "conditional → contract asset".
- **Also:** B-08's unearned refunds reduce DR (see B-08).

### B-18 Non-distinct setup and onboarding fees · CONFIRMED
- **Sources:**
  - [IFRS15] para B48: "Examples include joining fees in health club membership contracts, activation fees in telecommunication contracts, setup fees in some services contracts".
  - Para B49: "the upfront fee is an advance payment for future goods or services and, therefore, would be recognised as revenue when those future goods or services are provided."
  - Para B51: "the costs of setup activities do not depict the transfer of services to the customer."
  - [IFRS15-IE] Example 53, IE274: "The upfront fee is, in effect, an advance payment for the future transaction processing services."
- **Finding:** Spreading the fee over the period of service, with the contract term as default, is confirmed.
- **Caveat:** B49 extends the period beyond the contract term when a renewal option gives the customer a material right (B40). The catalogue's "contract term" default is the minimum. A "benefit period" override should stay available.

### B-19 Cash-basis revenue view · CONFIRMED
- **Source:** [IAS1] para 27: "An entity shall prepare its financial statements, except for cash flow information, using the accrual basis of accounting." After IFRS 18 the same sentence sits in IAS 8 para 6M ([IFRS18]).
- **Finding:** A cash view may exist only as a report. It must never be the ledger.

### B-20 Expansion and contraction through plan moves · CONFIRMED
- **Sources:**
  - [CM-MRR]: "Expansion MRR: Extra revenue from existing customers upgrading…" and "Contraction MRR: Revenue lost when customers downgrade…".
  - [SKOK-DEF]: "Expansion MRR/ACV The increase in MRR from expansion in your installed base in the current month."
  - [A16Z] §11: "Net churn: (MRR lost minus MRR from upsells) in a given month/MRR at the beginning of the month."
- **Finding:** Both of the catalogue's forms produce these movements. Plan moves are preferable because they reconcile customers and MRR together (identity H-10). No source prescribes one modelling form over the other.

### B-21 Reactivation · CONFIRMED
- **Sources:**
  - [CM-MRR]: "Reactivation MRR: Revenue from previously churned customers returning to a paid plan."
  - [STRIPE] MRR growth adds "new MRR, reactivation MMR, and expansion MRR" (the "MMR" typo is Stripe's).
  - [HSU2]: "MRR(t) - MRR(t - 1 month) = new(t) + resurrected(t) + expansion(t) - churned(t) - contraction(t)".
- **Finding:** Reactivation is a separate bridge component, as the catalogue says.

### B-22 Seat-based pricing · CONFIRMED
- **Source:** [SKOK-M2] "The Power of Negative Churn": "Use a pricing scheme that has a variable axis, such as the number of seats used, the number of leads tracked, etc. That way, as your customers expand their usage of your product, they pay you more."
- **Finding:** Seat growth on existing accounts is expansion revenue, as the catalogue says. `Accounts × Seats × Price` is arithmetic.

### B-23 Price changes for existing customers · CONFIRMED
- **Sources:**
  - [IFRS15] para 18: "A contract modification is a change in the scope or price (or both) of a contract that is approved by the parties to the contract."
  - Para 21(a): "account for the contract modification as if it were a termination of the existing contract and the creation of a new contract, if the remaining goods or services are distinct".
- **Finding:** A subscription month is a distinct service in a series (para 22(b)), so a price change is accounted for **prospectively** from its effective date. "At next renewal" is a commercial assumption about *when* the new price takes effect, not an accounting rule. Both options in the catalogue are compliant.

### B-24 Paid acquisition funnel by channel · CONFIRMED
- **Sources:**
  - [SKOK-SK] CAC: "take your entire cost of sales and marketing over a given period, including salaries and other headcount related expenses, and divide it by the number of customers that you acquired in that period."
  - [A16Z] §8 also defines blended and paid CAC as cost ÷ customers acquired.
- **Finding:** Every originator defines CAC as a ratio of spend to customers acquired. It is therefore an output, never an input. The funnel arithmetic (spend ÷ CPA, or the CPC × conversion chain) is Engine.

### B-25 Free-to-paid conversion with a lag · NO AUTHORITY (Engine)
- **Finding:** No originator defines a lag-distribution formula. Σ lag = 1 is an engine conservation rule.

### B-26 Referral (viral) acquisition on new users only · CONFIRMED
- **Source:** [SKOK-VIRAL] "The Viral Coefficient (K)": "multiply the number of invitations by the conversion rate", shown as `K = i * conv%`. Also "The Viral Coefficient must be greater than 1 to have viral growth." and "The Viral Cycle Time is the time that it takes for this cycle to complete."
- **Finding:** `invites_per_user × invite_conv` is Skok's K. The cycle-time distribution is his "ct". In his model each cycle's newly joined users generate the next cycle's invitations. That matches "new users only" and corrects the PoC defect M-1.

### B-27 Market saturation cap · NO AUTHORITY
- **Finding:** The canonical diffusion model is Bass (1969), "A New Product Growth for Model Consumer Durables", *Management Science* 15(5). The publisher page returned 403, and the search budget was exhausted, so no quote was obtained. **UNVERIFIED.**
- The hard cap `min(…, SAM × share − Cust_open)` is an engine constraint. The logistic curve is a standard mathematical form, not a sourced business rule.

### B-28 Sales-capacity bookings · CONFIRMED
- **Source:** [SKOK-M2] "Sales Capacity": "When computing Sales Capacity, if a newer rep is still ramping and only expected to deliver 50% of quota, they can be counted as half of a productive rep. That is often referred to as Full Time Equivalent or FTE".
- **Finding:** Counting reps × ramp% × quota is Skok's FTE method. The ramp curve itself is an input.

### B-29 Pipeline-weighted bookings · NO AUTHORITY
- **Finding:** Probability-weighted pipeline is CRM practice. No originator source was found. UNVERIFIED, and the entry is Later.

### B-30 Dated B2B contracts · CONFIRMED
- **Sources:** [IFRS15] para 35(a) and 39 (B-15). Paras 18–21 (B-23).
- **Finding:** Ratable recognition between the start and end dates, and a renewal at an escalated price, treated as a new contract or a prospective modification (para 21(a)), are consistent.

### B-31 Convolution ("spread") · NO AUTHORITY (Engine)
- **Finding:** This is a mathematical primitive. It needs tests, not a citation.

### B-32 Seasonality that preserves the annual total · NO AUTHORITY (FMC)
- **Finding:** Neither the FAST Standard nor the ICAEW Financial Modelling Code prescribes seasonality formulas. Σ w = 1 is an engine invariant (metamorphic test: the annual total is unchanged).

### B-33 Seasonality index · NO AUTHORITY (FMC)
- **Finding:** As B-32. Normalising the index to a mean of 1 is an engine invariant.

### B-34 Seasonality from history · NO AUTHORITY (FMC)
- **Finding:** The ratio-to-trailing-12 method is Runway's documented practice (catalogue cfo §9.20), which is secondary. UNVERIFIED.

### B-35 Period-over-period growth · NO AUTHORITY (Engine)
- **Finding:** This is arithmetic. For reported growth, see H-31, where a16z confirms CMGR.

### B-36 YoY growth and inflation on the same month · NO AUTHORITY (FMC)
- **Finding:** This is a modelling convention. The "smooth" conversion `(1 + g)^(1/12) − 1` is the same compounding identity as B-12.

### B-37 Adjust a fiscal year by x% · NO AUTHORITY (Engine)

### B-38 Seed a forecast from actuals · NO AUTHORITY (Engine)

### B-39 Splitting an annual total into months · NO AUTHORITY (FMC)
- **Finding:** As B-32. "No hidden ramp" is an engine rule.

### B-40 Ramp curves · NO AUTHORITY (Engine)
- **Finding:** Causal documents the functions but not the equations (catalogue Cau §9.15). The catalogue's anchored S-curve passes exactly through a and b by construction. It must be specified and tested. No convention exists for the steepness k.

### B-41 Principal vs agent per stream · **CORRECTED** (FD-09 stays open)
- **Sources:**
  - [IFRS15] para B35: "An entity is a principal if it controls the specified good or service before that good or service is transferred to a customer."
  - Para B36: "the entity recognises revenue in the amount of any fee or commission to which it expects to be entitled in exchange for arranging for the specified goods or services to be provided by the other party."
  - Para B37 indicators: "(a) the entity is primarily responsible for fulfilling the promise"; "(b) the entity has inventory risk"; "(c) the entity has discretion in establishing the price".
  - [IFRS15-IE] Examples 45 and 48 (agent), 46, 46A and 47 (principal), 48A (principal and agent in one contract).
  - [SME23] 23.4: "In an agency relationship, an entity (the agent) shall include in revenue only the amount of its commission."
- **What is confirmed:** the two formulas (gross with the partner share in cost of sales; net with a pass-through liability), and that profit and cash are identical either way.
- **What is corrected:** the catalogue's *reason* for the default ("gross keeps benchmarks comparable") is not an IFRS criterion. Under B34–B37 gross or net is a **conclusion from a control assessment** of each arrangement, not a policy choice made for comparability.
- **Corrected rule:** the per-stream setting must be answered through the B37 questions:
  1. Who is primarily responsible for the service?
  2. Who bears the risk?
  3. Who sets the price?
  
  Gross applies only if the entity controls the service before it reaches the customer. FD-09's proposed split (hospital-billed consultant fees gross; visiting doctors' chamber fees collected on their behalf net) is *plausible*, but only where the hospital sets the fee and is responsible for the service. The founder decision should be reframed as "default answers to the B37 questions for each hospital fee type".
- **Bangladesh:** no local deviation. BFRS follows IFRS 15.

### B-42 Pass-through collections (agent) · CONFIRMED
- **Source:** [IFRS15] para 47, the transaction price is "excluding amounts collected on behalf of third parties (for example, some sales taxes)."
- **Finding:** The partner's share is neither revenue nor expense. It is a payable.

### B-43 Marketplace GMV and take rate · CONFIRMED
- **Source:** [IFRS15] para B36 (quoted at B-41). [SME3] 23A.20: "An agent shall recognise as revenue the amount of the fee or commission it expects to be entitled to".
- **Finding:** For an agent, revenue = GMV × take rate. GMV is a KPI. Its exclusion from ARR is confirmed by [A16Z] §2 (ARR "should exclude one-time (non-recurring) fees and professional service fees").

### B-44 Capacity-limited volume · NO AUTHORITY (Engine)

### B-45 Generic capacity × occupancy × rate · CONFIRMED
- **Sources:**
  - [IFRS15] para 31: "An asset is transferred when (or as) the customer obtains control of that asset." (Revenue only for what is delivered.)
  - [IFRS9] para 5.5.15: "an entity shall always measure the loss allowance at an amount equal to lifetime expected credit losses for: (a) trade receivables or contract assets that result from transactions that are within the scope of IFRS 15".
- **Finding:** Voids reduce delivered volume and therefore revenue. Non-payment is an expected-credit-loss expense under the simplified approach, not a direct cost. Both confirm the catalogue's departure from Brixx.

### B-46 Non-recurring revenue lines · **CORRECTED**
- **Sources:**
  - [A16Z] §2: "ARR (annual recurring revenue) is a measure of revenue components that are recurring in nature. It should exclude one-time (non-recurring) fees and professional service fees."
  - [A16Z-M] §2: "It should exclude one-time fees, professional service fees, and any variable usage fees."
  - [STRIPE] MRR excludes "any metered (usage based) products."
  - [CM-MRR]: "MRR excludes one-time fees like setup charges."
  - [KBCM] p.2: "ARR is defined as committed annual recurring revenue run-rate".
- **What is confirmed:** one-off, services, ads, GMV and setup fees are excluded.
- **What is corrected:** the catalogue counts "contracted usage" as recurring without saying how much of it. The sources exclude **variable** usage. Only the **committed** (minimum or prepaid) part of a usage contract counts, in line with KBCM's "committed".
- **Corrected rule:** `recurring = subscription fees + committed usage minimums`. Usage above the commitment (overage) has `recurring = false`.

---

## C. Costs and people

### C-01 What counts as cost of sales · CONFIRMED
- **Sources:**
  - [IAS1] para 103: "The second form of analysis is the 'function of expense' or 'cost of sales' method … At a minimum, an entity discloses its cost of sales under this method separately from other expenses."
  - [IFRS18] para 82(a): "present a separate line item for its cost of sales, if the entity classifies operating expenses in functions that include a cost of sales function."
  - [A16Z] §3 Gross profit: "in general all costs associated with the manufacturing, delivery, and support of a product/service should be included."
- **Finding:** IFRS requires a cost-of-sales line under the function method but does not list its contents for services. The a16z wording, "delivery, and support", is the canonical SaaS convention. It confirms hosting, third-party delivery costs and customer support in COGS. The LivePlan test is a usable heuristic, though it is secondary.
- **Note:** IFRS 18 replaces IAS 1 for periods beginning on or after 1 January 2027. Under IFRS 18 para 83, an entity using the function method must also disclose depreciation, amortisation and employee-benefit totals by nature in one note.

### C-02 Cost as a % of revenue · NO AUTHORITY (Engine)

### C-03 Cost per unit · CONFIRMED (where stock is held)
- **Source:** [IAS2] para 10: "The cost of inventories shall comprise all costs of purchase, costs of conversion and other costs incurred in bringing the inventories to their present location and condition."
- **Finding:** When the unit cost includes purchase and conversion, `Units × UnitCost` is cost of sales for inventory. Where no stock is held it is Engine.

### C-04 Cost per active customer or user · NO AUTHORITY (Engine)
- **Finding:** Using the average of opening and closing customers is a convention. No source exists.

### C-05 Cost per employee · NO AUTHORITY (Engine)

### C-06 Cost as a % of another cost · NO AUTHORITY (Engine)

### C-07 Gross profit and gross margin · CONFIRMED
- **Sources:** [IAS1] para 103 (cost of sales method, quoted at C-01). [IFRS18] para 82(a). [A16Z] §3 ("Gross profit").
- **Finding:** `GP = Revenue − Cost of sales`, and `GM% = GP / Revenue`. Use "gross profit" for the amount and "gross margin" for the percentage.

### C-08 Fixed operating cost · NO AUTHORITY (Engine)

### C-09 Revenue-dependent spend without circularity · NO AUTHORITY (Engine)

### C-10 Step-fixed cost · NO AUTHORITY
- **Finding:** The intended authority, the CIMA Official Terminology ("stepped fixed cost"), could not be fetched because the search budget was exhausted. **UNVERIFIED.** The `ceil(Driver / capacity) × cost` form is standard management-accounting arithmetic.

### C-11 Inflation and escalation · CONFIRMED (data source); default figure to update
- **Source:** [BBS] homepage: "Inflation: 8.34% (September, 2026); Food (National): 7.22% (September, 2026); Non-food (National): 9.30% (September, 2026)".
- **Finding:** The compounding formula is Engine. The data source for Bangladesh default ranges is BBS. Bangladesh Bank republishes it, but its page could not be read because of a bot check.
- **Correction to the catalogue's text (not its formula):** the cited "CPI 9.4% in May 2026" (Seg §3) is superseded. The latest official point-to-point figure is **8.34% (September 2026)**. The AI must cite the BBS release and month whenever it proposes a rate.

### C-12 Foreign-currency cost lines · CONFIRMED
- **Source:**
  - [IAS21] para 21: "by applying to the foreign currency amount the spot exchange rate between the functional currency and the foreign currency at the date of the transaction."
  - Para 22: "an average rate for a week or a month might be used for all transactions in each foreign currency occurring during that period. However, if exchange rates fluctuate significantly, the use of the average rate for a period is inappropriate."
- **Finding:** A monthly average rate for flows is confirmed.
- **Bangladesh:** BDT/USD has moved sharply in some months, for example around exchange-regime changes. The FX path should flag any month whose intra-month move exceeds a threshold. For such months the second sentence of para 22 requires transaction-date rates.

### C-13 Prepaid expenses · CONFIRMED
- **Source:** [IAS1] para 27 (accrual basis, quoted at B-19). Para 28: "an entity recognises items as assets, liabilities, equity, income and expenses … when they satisfy the definitions and recognition criteria for those elements in the Conceptual Framework."
- **Finding:** A payment for future months is an asset that is expensed as the periods pass.

### C-14 Payment-gateway fees on gross collections · NO AUTHORITY (Engine)
- **Finding:** This is a contract fact of each gateway, not a standard. Charging the fee on gross collections, including agent pass-through, follows from how gateways bill.

### C-15 Development cost · **CORRECTED** (labelling)
- **Source:** [IAS38] para 57: "shall be recognised if, and only if, an entity can demonstrate all of the following: (a) the technical feasibility of completing the intangible asset so that it will be available for use or sale". Criteria (b) to (f) follow.
- **What is corrected:** IAS 38.57 is mandatory ("shall"). When all six criteria are met, development cost **must** be capitalised. "All expensed in V1" is therefore a **simplification that departs from IFRS** for companies that meet the criteria, not a neutral choice.
- **Corrected rule:** keep expensing in V1. Every statement pack must carry a methodology note: "Development costs are expensed. Under IAS 38.57 some may qualify for capitalisation; this model does not assess that." The AI must not describe the treatment as IFRS-compliant.

### C-16 Capitalised development (IAS 38) · CONFIRMED
- **Source:**
  - [IAS38] para 57 (as C-15).
  - Para 97: "Amortisation shall begin when the asset is available for use, i.e. when it is in the location and condition necessary for it to be capable of operating in the manner intended by management."
  - Also para 97: "If that pattern cannot be determined reliably, the straight-line method shall be used."

### C-17 Employee roster and active flag · NO AUTHORITY (FMC)
- **Finding:** Month-end headcount for KPIs is a reporting convention. Cost proration is covered by C-19.

### C-18 Group roles and FTE · NO AUTHORITY (Engine)

### C-19 Monthly salary and proration · CONFIRMED
- **Sources:**
  - [IAS19] para 11: "the entity shall recognise the undiscounted amount of short-term employee benefits expected to be paid in exchange for that service: (a) as a liability (accrued expense)… (b) as an expense".
  - [BLA] s.122(2): "No wage period shall exceed 1 (one) month."
- **Finding:** IAS 19 ties the expense to the service rendered, so a partial month carries a partial cost. Proration by calendar days is a convention. No standard fixes the day basis (calendar or working days).
- **Bangladesh:** a monthly wage period is lawful. In Bangladesh practice, final-settlement wages are often calculated on a 30-day month. Offer "30-day month" as a per-model option and say the choice is a convention.

### C-20 Hourly pay · NO AUTHORITY (Engine)

### C-21 Annual increment · NO AUTHORITY
- **Finding:** Neither the Labour Act nor IAS 19 prescribes increments. Timing is a policy input.
- **Bangladesh:** sector minimum-wage gazettes issued under BLA ss.138–139 may set annual increments for their sector. There is no national minimum wage (s.139(1): the Board recommends "the minimum rates of wages for all or any class of workers employed in such industry"). For a hospital or clinic, check whether any sector gazette applies; none was verified here.

### C-22 Planned hires and placeholders · NO AUTHORITY (Engine)

### C-23 Employer burden as a percentage · CONFIRMED
- **Source:** [PwC-BD] Corporate "Other taxes": "Social security is not mandatory in Bangladesh." Individual "Other taxes": "Provident fund and gratuity are the major social security contributions."
- **Finding:** Bangladesh has no employer payroll tax or national-insurance contribution. This confirms the catalogue's rule of no silent burden % and itemised statutory items for Bangladesh (C-24, C-26, C-27).

### C-24 Itemised employer costs · CONFIRMED
- **Sources:**
  - [IAS19] para 51: "the entity shall recognise the contribution payable to a defined contribution plan in exchange for that service".
  - [BLA] s.264(9): "Every permanent worker shall, after completion of 1 (one) year of his service … subscribe … not less than seven percent and not more than eight per cent of his monthly basic wages; and the employer shall contribute to it an equal amount."
- **Finding:** `p × wages` and `amount × headcount` cover every Bangladesh item. The provident fund is `employer% × basic` with 7% ≤ employer% ≤ 8% where a fund exists. It is a defined contribution plan, expensed as payable (para 51).

### C-25 Threshold-based employer levy · NO AUTHORITY
- **Finding:** This is country payroll law (UK NI in the Brixx example), outside this file's scope. No Bangladesh equivalent exists ([PwC-BD], C-23). The entry stays Later and must cite the country's statute when built.

### C-26 Bangladesh festival bonus · **CORRECTED** (FD-18 to be revised)
- **Sources:**
  - [BLR] rule 111(5), unofficial English translation: "Workers employed in every factory or establishment who have completed 1 (one) year of their employment continuously, shall be provided with two festival bonus in every year". The proviso reads: "Provided that, the festival bonus shall not be more than the monthly basic wages, it shall be considered as additional to wages."
  - The Bengali gazette text says the same: "প্রতিটি উৎসব ভাতা মাসিক মূল মজুরির অধিক হইবে না".
  - [BLA] s.2(2A) (inserted 2018): "'festival allowance' means festival allowance of the workers of factories and establishments which is paid on the occasion of respective religious festival as determined by the Rules."
  - [IAS19] para 19: "(a) the entity has a present legal or constructive obligation to make such payments as a result of past events; and (b) a reliable estimate of the obligation can be made." Para 20: "Such plans create a constructive obligation as employees render service".
- **What is confirmed:** two bonuses a year; accrue the expense monthly (IAS 19.19–20) and pay the cash at the festivals ("on the occasion of respective religious festival"). The Rules set no payment date.
- **What is corrected:**
  1. **The size is a cap, not a fixed amount.** The rule says each bonus "shall not be more than the monthly basic wages". So `k ≤ 1` by law. One full basic per festival is common *practice*, not a statutory amount. The input should read "Bonus per festival, as a share of basic (legal maximum 1.0; common practice 1.0)". Founders paying more than basic are paying a contractual or discretionary bonus.
  2. **Eligibility.** Only employees with at least one year of continuous service at the festival date are entitled. The model must apply `eligible(e, festival) = 1[service_e ≥ 12 months at festival date]` per roster row, or per cohort for group roles.
  3. **Scope.** The rule covers "workers" as the Act defines them, which excludes managerial and administrative staff. Most employers pay all staff by policy. The default should be "all staff (policy)", with the note that the statute covers workers.
- **Corrected formula:**
  - `Bonus_cash(e, f) = k × Basic_e × eligible(e, f)` at each festival month f, with 0 ≤ k ≤ 1 (default 1).
  - P&L: accrue `Σ_f expected Bonus(e, f) / 12` per month of service, reversing for leavers. In short: accrue over the service year and true up at payment.
- **Bangladesh, open item (UNVERIFIED):** the readable parts of the Labour (Amendment) Rules 2022 do not mention rule 111. The 2025 Ordinance and 2026 Act ([BD-AMEND]) are reported to raise festival *holidays* from 11 to 13 days, with no change to the bonus. The official 2026 text was not obtained.

### C-27 Provident fund, gratuity and WPPF · **CORRECTED**
- **Sources:**
  - **Gratuity.** [BLA] s.2(10), as substituted in 2013: "'gratuity' means the wages of at least 30 (thirty) days, at the rate of the wages a worker received last, for every completed year of his service or for a period of his service exceeding 06(six) months". It continues: "or, in the case of his service of more than 10 (ten) years, the wages of 45 (forty five) days at the rate of the wages he received last".
  - **Provident fund.** [BLA] s.264(1): "Any establishment in the private sector may constitute a provident fund for the benefits of its workers." s.264(10): a fund is compulsory "if at least three-fourths of the total number of workers employed therein so demand". s.264(9) is quoted at C-24.
  - **WPPF applicability.** [BLA] s.232(1) applies to a company where "(a) the amount of its paid up capital on the last day of an accounting year is not less than taka 1 (one) crore; (b) the value of its permanent assets on the last day of an accounting year is not less than taka 2 (two) crore."
  - **WPPF payment.** [BLA] s.234(1)(b): "pay, within 9 (nine) months of the close of every year, five percent (5%) of the net profit of the previous year at the proportion of 80:10:10".
  - **WPPF base.** [BLA] s.231(f): "'profits', in relation to a company, means the net profit as defined in section 119 of the Companies Act, 1994".
  - **Accounting.** [IAS19] para 67: "An entity shall use the projected unit credit method to determine the present value of its defined benefit obligations and the related current service cost". [SME28] 28.19 allows simplifications "If an entity is not able, without undue cost or effort, to use the projected unit credit method".
- **What is corrected:**
  1. **Gratuity base.** The base is **last-drawn wages** (the s.2(45) definition, which is broader than basic), not basic. The rate is 30 days per completed year, 45 days after 10 years. Service over 6 months counts as a year. Many employers' gratuity schemes use basic by contract, which is lawful only if the result is at least the statutory amount. Accounting: gratuity is a **defined benefit** obligation. IAS 19.67 requires the projected unit credit method; IFRS for SMEs 28.19 permits a simplified calculation. A "years of service × monthly basic" accrual is the SMEs-style simplification and must be labelled as such.
  2. **WPPF thresholds.** The thresholds in s.232 are **company-size tests** (paid-up capital ≥ Tk 1 crore, or permanent assets ≥ Tk 2 crore, at year end), not profit thresholds as the catalogue implies. Rate 5%, split 80:10:10, paid within 9 months of year end.
  3. **WPPF base.** The base is "net profit" under Companies Act 1994 s.119. Whether that profit is measured before or after the WPPF charge is not settled by the text fetched here. Both treatments appear in Bangladeshi practice. Either way the result has a closed form, so no iterative solver is needed:
     - before WPPF: `WPPF = 5% × P`
     - after WPPF: `WPPF = P × 5/105`
     
     Recommend 5% of profit before WPPF and before tax, the more common and non-circular reading, with the alternative selectable. **UNVERIFIED pending ICAB or FRC guidance.**
  4. **Provident fund (2026 change, UNVERIFIED).** [BD-AMEND] reports that s.264 was rewritten. Establishments with 100 or more permanent workers must keep a provident fund, or may join the national Progoti pension scheme. The official text was not obtained. Until it is, model the provident fund as an optional, founder-entered item.
- **Tax note:** [ITA] s.49(u) allows a deduction of an "amount, not exceeding 5% (five percent) of the disclosed net business profits, payable to Workers Participation Fund". Contributions to a recognised provident fund and an approved gratuity fund are deductible (Second Schedule).
- **Other Bangladesh cost items (for the "not modelled" list):**
  - Maternity leave: BLA s.46, 8 + 8 weeks paid, reported raised to 120 days by the 2025–2026 amendments (UNVERIFIED).
  - Earned leave and encashment on separation: BLA ss.117 and 11 ("the employer shall pay him wages in lieu of the unavailed leave").

### C-28 Burden follows the wage · CONFIRMED
- **Sources:**
  - [IAS2] para 12: "The costs of conversion of inventories include costs directly related to the units of production, such as direct labour. They also include a systematic allocation of fixed and variable production overheads".
  - [IFRS18] para 78: "classify and present expenses in line items in a way that provides the most useful structured summary of its expenses, using one or both of these characteristics … (a) the nature of expenses; or (b) the function".
- **Finding:** Classifying by function puts all employee-benefit cost of a delivery employee (IAS 19 "employee benefits" include employer contributions) in the delivery function. LivePlan's split is not supported.

### C-29 Performance bonus · CONFIRMED
- **Source:** [IAS19] paras 19–20 (quoted at C-26).
- **Finding:** Accrue over the plan year as service is rendered. The measurement should reflect expected forfeiture by leavers (para 20). The catalogue's eligibility factor does this. Causal's practice of expensing in the payment month is not compliant.

### C-30 Sales commission · **CORRECTED**
- **Sources:**
  - [IFRS15] para 91: "An entity shall recognise as an asset the incremental costs of obtaining a contract with a customer if the entity expects to recover those costs."
  - Para 92: costs "that it would not have incurred if the contract had not been obtained (for example, a sales commission)."
  - Para 94: "an entity may recognise the incremental costs of obtaining a contract as an expense when incurred if the amortisation period of the asset that the entity otherwise would have recognised is one year or less."
- **What is corrected:**
  1. **Timing.** Under the expedient the expense falls **when incurred**: when the deal closes and the commission obligation arises. That is not "when the related revenue is recognised". A % of a stream's revenue is incurred as that revenue is earned, so the two coincide only in that case.
  2. **Scope of the expedient.** The para 94 expedient is available **only** when the amortisation period would be one year or less. Commissions on multi-year contracts, or on contracts whose expected renewals extend the benefit beyond a year without a commensurate renewal commission, must be capitalised and amortised under para 91.
- **Corrected rule:**
  - V1 expenses commissions when the deal closes, under the para 94 expedient.
  - The engine flags any stream with a contract term over 12 months, warning "commission capitalisation required under IFRS 15.91; not modelled".
  - Cash is paid `delay` days after close.

### C-31 Capacity-driven headcount · NO AUTHORITY (Engine)
- **Finding:** Rounding up to whole people (FD-14) is an engine choice. Healthcare staffing ratios are domain K (HOSP sources).

### C-32 Hiring lead time · NO AUTHORITY (Engine)

### C-33 New-hire flag and one-off hire costs · NO AUTHORITY (Engine)
- **Finding:** Capitalising laptops above a threshold falls under IAS 16, which is domain D.

### C-34 Payroll cash timing · CONFIRMED
- **Source:** [BLA] s.123(1): "The wages of a worker shall be paid before the expiry of the seventh working day following the last day of the wage period in respect of which the wages is payable."
- **Finding:** Paying in the same month, the catalogue's default, is lawful. A delay of up to the 7th working day of the next month is also lawful. Offer "+1 month (by 7th working day)" as an option. On termination, the 2013 amendment to s.123(2) allows payment by the 30th working day.

### C-35 Payroll withholding (salary TDS) · CONFIRMED
- **Sources:**
  - [ITA] s.86(1): "A person responsible for payment of any employment under the head 'Income from employment' to a payee shall, at the time of making such payment, deduct tax".
  - s.146(1): "All sums deducted or collected under the provisions of this Part shall be deposited to the Government by the person making the deduction or collection within the prescribed time".
- **Finding:** Tax withheld is a liability until it is deposited. It has a cash-timing effect only, not a P&L effect, as the catalogue says.

---

## H. Startup and SaaS metrics

### H-01 One definition per metric · CONFIRMED
- **Source:** [A16Z-M] §12 Active users: "(1) clearly define it; (2) make sure it's a true representation of 'activity' on your platform; and (3) be consistent in applying that definition." [A16Z] §11: "there are varying definitions for how churn is measured."
- **Finding:** The originators themselves warn that definitions vary. A public registry with one formula per metric is the remedy they point to.

### H-02 MRR · CONFIRMED
- **Sources:**
  - [CM-MRR]: "Formula: MRR = amount paid for a subscription ÷ number of months in the billing interval." Also: "MRR excludes one-time fees like setup charges."
  - [STRIPE]: "MRR is the sum of the monthly-normalized value of all your `active` and `past_due` subscriptions. MRR calculations exclude any taxes…, any subscribers on free plans, and any metered (usage based) products."
  - [A16Z] §2 (exclude one-time and professional-service fees).
- **Finding:** Recurring only, monthly-normalised, ex-tax. See B-46 for usage.
- **Note:** Stripe counts `past_due` subscriptions until they are cancelled. Finioo's driver model has no past-due state, so this has no effect.

### H-03 ARR · CONFIRMED
- **Sources:** [SKOK-DEF]: "Annualized Run Rate = MRR x 12". [CM-ARR]: "Formula: Annualized Run Rate = MRR × 12."
- **Variants:**
  - ChartMogul notes that the stricter "Annual Recurring Revenue" counts only contracts of 12 months or longer.
  - [KBCM]: "committed annual recurring revenue run-rate".
  - [BVP100]: "ARR gives full credit for the annualized recurring contract and nets out non-recurring revenue."
- **Recommendation:** keep `12 × MRR` and label it "ARR (run-rate)". All sources agree for subscription-only MRR.

### H-04 MRR bridge · CONFIRMED (add an FX term for multi-currency models)
- **Sources:**
  - [STRIPE] MRR growth: "starting with the MRR at the beginning of the period, adding any new MRR, reactivation MMR, and expansion MRR, subtracting any contraction MRR and any churn MRR, and adjusting for any foreign currency (FX) impact."
  - [HSU2] (quoted at B-21).
  - [CM-MRR] lists New Business, Expansion, Contraction, Churned and Reactivation MRR. It also lists a sixth, "Neutral MRR", a change that does not move MRR.
- **Finding:** The five-component identity is confirmed.
- **Addition:** where any subscription is priced in a non-functional currency (C-12), the bridge needs an **FX movement** term, as in Stripe. Otherwise identity H-10 breaks when rates move. Alternative: hold foreign MRR at a constant budget rate.

### H-05 Net new MRR · CONFIRMED
- **Sources:**
  - [SKOK-DEF]: "Net New MRR = New MRR + Expansion MRR – Churned MRR". Skok's "Churned" includes downgrades; he does not separate contraction.
  - ChartMogul Help Center, Net MRR Movements: "Net MRR: The sum of all Net MRR movements in the report interval."
- **Finding:** The catalogue's five-term form is the ChartMogul and Stripe decomposition of Skok's three terms.

### H-06 Logo churn rate · CONFIRMED
- **Sources:** [A16Z] §11: "Monthly unit churn = lost customers/prior month total". [CM-CHEAT] (quoted at B-09).
- **Variants:**
  1. a16z and ChartMogul: lost ÷ start of period. Adopted.
  2. [STRIPE]: lost ÷ (start + new).
  3. Baremetrics: lost in the last 30 days ÷ active 30 days ago, which is the same as option 1 on a rolling window.
- **Recommendation:** variant 1 (the catalogue's). It matches the roll-forward B-09.

### H-07 Gross revenue churn · CONFIRMED
- **Sources:**
  - [JANZ15]: "by February 28 you've lost $4,000 of these $100,000 due to downgrades and cancelations, your gross MRR churn rate is 4%".
  - [BM-CH]: "(MRR lost to downgrades and cancellations in the last 30 days ÷ MRR 30 days ago) × 100".
  - [STRIPE]: churned revenue is "the sum of churned MRR plus total contraction MRR in the period."
  - [A16Z] §11: "Gross churn: MRR lost in a given month/MRR at the beginning of the month."
- **Variants:**
  1. Include contraction: Janz, Baremetrics, Stripe, and SaaS Capital (churn = 1 − GRR). Adopted.
  2. Churned MRR only, as in Causal and as in Skok's "% MRR Churn", where Skok's churned MRR is not split.
- **Recommendation:** variant 1. Causal's omission is not supported by any originator.

### H-08 Net revenue churn · CONFIRMED
- **Sources:**
  - [A16Z] §11: "Net churn: (MRR lost minus MRR from upsells) in a given month/MRR at the beginning of the month." The same section warns: "net revenue churn understates the losses (as it blends upsells with absolute churn)."
  - [SKOK-DEF]: % Net MRR Churn = (Churned MRR − Expansion MRR) / Previous Month's MRR.
- **Variant:** [CM-NMC] also subtracts reactivation: "Churn MRR plus Contraction MRR minus Expansion MRR minus Reactivation MRR, all divided by Starting MRR".
- **Recommendation:** the catalogue's form, which excludes reactivation (a16z and Skok). Reactivated customers were not in opening MRR, so crediting them against the opening base mixes populations. Show it next to gross churn, as a16z advises.

### H-09 Customer retention rate · NO AUTHORITY
- **Finding:** No originator was found. Best secondary: [BM-RET]: "Customer Retention Rate = ((CE-CN)/CS)*100". **UNVERIFIED.**
- In Finioo's roll-forward this equals `1 − logo churn − churned new customers`. With B-09 (new customers do not churn in their first month) it is exactly `1 − H-06 + Reactivated/Customers_start`. The registry must show that link, so the two metrics never disagree.

### H-10 Non-renewal rate · NO AUTHORITY
- **Finding:** [JANZ15] supports measuring annual-plan churn on its own segment (quoted at B-10) but gives no formula. "Lost ÷ up for renewal" is the natural measure. **UNVERIFIED.**

### H-11 Gross revenue retention (GRR) · CONFIRMED
- **Sources:**
  - [SC] "How to Calculate Gross Revenue Retention": "GRR is the same formula, excluding the upsells, cross-sells, and price increases. (For easy calculation, set each customer's 2024 MRR to be less than or equal to their 2023 MRR.) For this reason, gross retention cannot exceed 100%."
  - [KBCM] p.23 gross dollar churn: "On a dollar basis, what percentage of ARR contracted as of 12/31/19, churned during 2020? (Excluding benefits of upsells and expansions)".
  - [BVP100] Gross retention "nets out the revenue from customers who turned off or downgraded your service, but does not account for any expansion."
- **Finding:** Trailing-12 base cohort, ≤ 100%, as the catalogue says.
- **Note:** SaaS Capital caps *each customer* at its prior-year MRR. In a driver model that applies cumulative churn and contraction rates without expansion, the result is equal or more conservative.
- **Benchmarks:** [SC-RB32]: "Across all SaaS companies, the 2025 median net retention is 101% and the median gross retention is 91%." Also: "GRR must be at least 90%."

### H-12 Net revenue retention (NRR) · CONFIRMED
- **Sources:**
  - [SC] "How to Calculate Net Revenue Retention": "We define net retention as: (Monthly Recurring Revenue in December of 2024 only from customers who were customers in December 2023) ÷ (Total MRR in December 2023)".
  - [KBCM] p.25: "How much did your existing ARR base at the end of 2020 expand or contract, adding upsells and expansions from existing customers, subtracting gross dollar churn?"
  - [BVP100]: net retention "differs from gross retention by accounting for the upsells and expansion revenue".
- **Variants:**
  1. **Point-in-time 12-month cohort** (SaaS Capital, KBCM): MRR or ARR now from the customers of 12 months ago ÷ their MRR or ARR then. Adopted.
  2. **Monthly NRR** `1 + (Expansion − Contraction − Churn)/MRR_open`. Not an originator definition, and it must never be annualised by ×12, which was PoC defect H-9. If it is annualised at all, do it by compounding 12 actual monthly factors. The cohort form (1) is preferred.
  3. **Causal's form** omits contraction. Not supported by any source.
- **Recommendation:** variant 1, including contraction. Show monthly NRR only as a diagnostic.
- **Benchmarks:** [BVP-SOC23]: "Net revenue retention: 100% (good), 110% (better), 120+% (best)". SaaS Capital 2025 median 101% (H-11).

### H-13 ARPA and ARPU · CONFIRMED
- **Sources:** [CM-ARPA]: "the ARPA formula is the sum of all your customers' MRR / number of customers." [A16Z-M] §3 ARPU: "total revenue divided by the number of users for a specific time period".
- **Naming conflict:** [BM-GL] and [STRIPE] call `MRR / active customers` "ARPU". That is ChartMogul's ARPA.
- **Recommendation:** keep the catalogue's labels (ARPA = MRR per paying account; ARPU = revenue per average user) and show the formula in every tooltip. LTV and payback use ARPA, which matches Skok ("ARPA").

### H-14 Blended CAC · CONFIRMED
- **Sources:**
  - [SKOK-DEF]: CAC = "Sum of all Sales & Marketing expenses / No of new Customers Added". The formula is an image, transcribed.
  - [SKOK-SK]: "including salaries and other headcount related expenses".
  - [A16Z] §8: "blended CAC [total acquisition cost / total new customers acquired across all channels]".
  - [KBCM] defines the CAC ratio as "Fully-loaded S&M spend".
- **Finding:** Fully loaded sales and marketing (including payroll with burden, and tools) ÷ new paying customers is confirmed.
- **Note:** Skok suggests that early-stage companies count "only a portion of those salaries and expenses in the early days". Offer this only as a labelled adjustment, never a default.

### H-15 Paid CAC · **CORRECTED**
- **Source:** [A16Z] §8: "investors consider paid CAC [total acquisition cost/ new customers acquired through paid marketing] to be more important than blended CAC".
- **What is corrected:** a16z's paid CAC keeps the **total acquisition cost** in the numerator and removes organically acquired customers from the denominator. The catalogue's `paid media spend / paid-attributed customers` is a **channel cost per acquisition (CPA)**. It is useful, but it is not a16z's "paid CAC".
- **Corrected rule:**
  - `CAC_paid = total S&M acquisition cost / new customers acquired through paid channels` (a16z).
  - Keep the catalogue's ratio, renamed `CPA_channel = channel media spend / channel-attributed customers` (B-24).

### H-16 Lagged CAC · NO AUTHORITY
- **Finding:** No originator text defining a lag was found. Skok's definitions page discusses an early-stage salary adjustment, not a lag. Best secondary: Causal (catalogue Cau §9.25). **UNVERIFIED.** Keep lag 0 as the default.

### H-17 Subscription gross margin · CONFIRMED
- **Source:** [KBCM] CAC payback footnote: "Defined as # of months of subscription gross profit required to recover the fully-loaded cost of acquiring a customer; calculated by dividing CAC ratio by subscription gross margin". [SKOK-DEF] LTV uses "Gross Margin %".
- **Finding:** Subscription gross margin, separate from services margin, is the input KBCM uses for payback. The catalogue's use of it in LTV and payback is confirmed.

### H-18 LTV (gross-margin adjusted) · **CONFLICT · FOUNDER DECISION (FD-12)**
- **Sources and variants:**

| # | Source | Formula | Churn basis | Margin | Cap or guard |
|---|---|---|---|---|---|
| 1 | [SKOK-DEF] 2013 | `ARPA × GM% / Customer Churn Rate` (images, transcribed). "it's quite common to use the simpler version of the formula that is not Gross Margin adjusted." | Customer | Optional | None |
| 2 | [SKOK-LTV] 2015 | Corrects variant 1: "I should have been more precise and used the term Dollar Churn Rate". The old formula "ceases to work properly when you have very long customer lifetimes and negative churn. LTV can become infinite". Fix: a DCF LTV, "We recommend using a 10% discount rate". | Dollar (revenue) | Yes | **Discounting**, not a cap |
| 3 | [A16Z] §5 | "Lifetime value is the present value of the future net profit from the customer over the duration of the relationship." "LTV = Contribution margin from customer multiplied by the average lifespan of customer." With little data, "we prefer to measure 12 month and 24 month LTV". | Monthly churn (unit) | Contribution margin | Present value; 12- and 24-month LTV |
| 4 | [CM-LTV] | "LTV = ARPA × Gross Margin ÷ Customer Churn Rate." In-app [CM-LTVH]: ARPA ÷ "a six-month trailing average of Customer Churn Rate" (no margin) | Customer | Library: yes; app: no | Trailing average |
| 5 | [BM-LTV], [STRIPE] | `ARPU / user (subscriber) churn` | Customer | No | None |
| 6 | Catalogue (Audit) | `ARPA × SubscriptionGM% × min(1/gross MRR churn, 60)` | Gross revenue | Yes | **60-month cap: no authority found** |

- **The conflict:**
  - The originators disagree on customer churn versus dollar churn. Skok moved to dollar churn in 2015.
  - They disagree on margin (gross margin versus contribution margin versus none).
  - Most importantly, **no authoritative source supports a fixed 60-month cap**. Janz's only example assumes a three-year lifetime, which is an illustration, not a rule. The originator's own fix for runaway LTV is **discounting** (Skok 2015; a16z "present value").
- **Recommendation:** change FD-12 from "cap at 60 months" to Skok's DCF form. For a constant monthly gross MRR churn `c` and monthly discount rate `d`, the discounted series sums exactly to a closed form:

  `LTV = ARPA × SubscriptionGM% / (c + d)`, with `d = 1.10^(1/12) − 1 ≈ 0.797%`.

  - Derivation (Engine): Σ_{k≥1} (1 − c)^{k−1}/(1 + d)^k = 1/(c + d).
  - It is finite when c = 0, so no cap is needed.
  - It uses gross churn, so negative net churn cannot make it infinite.
  - Show the undiscounted Skok-2013 figure `ARPA × GM% / c` as a secondary line with the label "undiscounted".
  - If the founder prefers to keep a 60-month cap, it must be labelled "Finioo policy, not a market standard".
- **Founder decision:** (a) DCF at 10% (recommended); (b) undiscounted with a 60-month cap (current FD-12); (c) a16z 12- and 24-month LTV for companies with under 12 months of data. Gate the metric on data maturity in any case: [SKOK-LTVCAC] says "LTV:CAC calculated from company data becomes relevant when the growth process becomes both repeatable and scalable".

### H-19 LTV with age-dependent churn · CONFIRMED
- **Sources:** [SKOK-LTV] (DCF LTV, 10% discount rate); [A16Z] §5 ("present value of the future net profit").
- **Finding:** `Σ S(m) × margin(m) / (1 + d)^m` is the DCF form both originators describe. With constant churn it reduces to the H-18 closed form.

### H-20 LTV : CAC · **CORRECTED** (bands)
- **Sources:**
  - [SKOK-DEF]: "Our guideline for a successful SaaS business is that this number should be higher than 3." The caveat: "(The guideline assumes you are using the simpler LTV formula that does not include a Gross Margin adjustment, and that you have a Gross Margin of 80% or higher.)"
  - [SKOK-SK]: "3x appears to be a rough minimum for SaaS businesses".
  - [JANZ16] napkin (Series C): "CLTV/CAC > 4x".
- **What is confirmed:** `LTV / CAC_blended`.
- **What is corrected:** the catalogue applies Skok's "≥ 3" band to a **gross-margin-adjusted** LTV. Skok states that his 3× assumes the *unadjusted* LTV and at least 80% gross margin. On a GM-adjusted LTV the equivalent threshold is about **3 × 0.8 = 2.4**.
- **Corrected rule:** show the band against the LTV variant it was written for:
  - Skok 3× on undiscounted, unadjusted LTV;
  - Janz 4× for later-stage companies.
  
  "< 1 loses money on each customer" is correct only for a GM-adjusted (or contribution) LTV. Bands are guidance, and are suppressed before the company's growth is "repeatable and scalable" ([SKOK-LTVCAC]).

### H-21 CAC payback · CONFIRMED
- **Sources:**
  - [SKOK-DEF] Months to recover CAC = `CAC / (Avg MRR per Customer × Gross Margin %)` (image, transcribed). The current page says: "it is quite common to see very healthy SaaS businesses taking around 20 months to recover CAC. If you are above 24 months, I believe that you should aim to improve".
  - [SKOK-SK]: "Aim to recover your CAC in < 12 months".
  - [KBCM]: "calculated by dividing CAC ratio by subscription gross margin".
  - [BVP10]: "CAC payback is the time period needed to fully repay your sales and marketing expenses, on a gross margin adjusted basis."
- **Variants:**
  1. Per customer (Skok; the catalogue). Adopted.
  2. Aggregate: prior-quarter S&M ÷ (new or net new ARR × GM) × 12 (BVP via [KBCM]'s ratio form). The exact BVP formula is in an image and was not verified.
- **Benchmarks:**
  - Skok: < 12 months originally; ~20 months is now "common"; > 24 months should improve.
  - BVP100: SMB < 12, mid-market < 18, enterprise < 24.
  - [BVP-SOC23]: "CaC Payback: 12-18 months (good), 6-12 months (better), 0-6 months (best)".
  - Cite the source next to the band.

### H-22 Magic number · **CONFLICT · FOUNDER DECISION (new)**
- **Sources and variants:**

| # | Source | Formula | Revenue basis | Threshold |
|---|---|---|---|---|
| 1 | [HW] Lars Leckie, 2008 (earliest published; credits Josh James, Omniture) | "Magic Number = (QRev[X] – Qrev[X-1])*4/ExpSM[X-1]", where QRev = "Quarterly Recurring Revenue" | Recurring revenue | "if you are below 0.75 then step back and look at your business, if you are above 0.75 then start pouring on the gas"; above 1.5 exceptional |
| 2 | [SCALE-P], [SCALE-01] Scale VP | "replacing ARR with GAAP revenue… It then annualizes that figure (*4)"; "annualized new (GAAP) revenue as a percentage of last quarter's Sales & Marketing expense" | Total GAAP revenue | [SCALE-H]: "a Magic Number of 0.7x is a fairly healthy efficiency baseline" |
| 3 | [SCALE-P] "Net Sales Efficiency"; Sapphire/KBCM "net magic number" (secondary, UNVERIFIED) | Net new ARR ÷ S&M for the period | ARR | ~0.5 median (secondary) |
| 4 | Causal (catalogue) | Net new ARR ÷ CAC | — | Not supported: CAC is a per-customer amount |

- **The conflict:** the numerator is recurring revenue (1), total revenue (2) or ARR (3). The threshold is 0.75 or 0.7.
- **Recommendation:** keep the catalogue's formula. It is **exactly Leckie's 2008 originator formula**, built on recurring revenue, which keeps services revenue from inflating it. Use Leckie's single 0.75 threshold, with > 1.5 as exceptional, and cite Scale's 0.7 as an alternative. Drop Causal's three-band scale, which no originator uses.
- **Founder decision:** confirm the recurring-revenue numerator and the 0.75 threshold.

### H-23 Gross and net burn · **CONFLICT · FOUNDER DECISION (FD-11)**
- **Sources and variants:**

| # | Source | Definition |
|---|---|---|
| 1 | [A16Z] §12 | "Monthly cash burn = cash balance at the beginning of the year minus cash balance end of the year / 12". This is −Δcash and **includes financing flows** |
| 2 | [A16Z] §12 | "Net burn [revenues (including all incoming cash you have a high probability of receiving) – gross burn]" (sign inverted as printed). "Gross burn on the other hand only looks at your monthly expenses + any other cash outlays." |
| 3 | [CARTA] (secondary) | "Net burn rate = (gross burn rate) - (monthly revenue)"; "Gross burn rate is the company's total monthly cash outflow… It does not factor in revenue." |
| 4 | [SACKS] | Uses "Net Burn" without defining it |
| 5 | Causal (catalogue) | −net operating cash flow (excludes capex) |
| 6 | Catalogue FD-11 | `NetBurn = max(0, −(CFO + CFI))` |

- **The conflict:** a16z gives both a −Δcash form (1) and a gross-minus-receipts form (2). Form 2's "any other cash outlays" includes capex, but is silent on loan principal and on equity or debt inflows.
- **Recommendation:** keep FD-11, `NetBurn = max(0, −(CFO + CFI))` and `GrossBurn = operating + investing cash outflows`.
  - It is the cash-flow-statement reading of a16z's form 2: cash receipts minus all spending, including capex, before financing.
  - It excludes equity and loan *inflows*, which would make −Δcash meaningless as a burn rate.
  - Report **debt service** (interest and principal repayments) on a separate "financing outflows" line next to burn. Runway (H-25) uses projected cash, so it already captures them.
  - Note IAS 7 policy: interest paid may sit in operating or financing activities. Finioo's choice in domain G determines which side of the line interest falls on.
- **Founder decision:** confirm FD-11 with the debt-service line added.

### H-24 Burn multiple · CONFIRMED
- **Source:** [SACKS] "How to Measure Capital Efficiency": "Burn Multiple = Net Burn / Net New ARR". Bands: "Under 1x: Amazing", "1 - 1.5x: Great", "1.5 - 2x: Good", "2 - 3x: Suspect", "Over 3x: Bad". The bands are in an image and were transcribed.
- **Related:** [BVP-SOC23]: "The Bessemer Efficiency Score metric (Net New ARR / Net Burn)" is the inverse.
- **Finding:** Quarterly is consistent with Sacks's worked example ("burned $2M in the quarter while adding $1M to its ARR"). Null when net new ARR ≤ 0 is an engine guard. Net burn is taken from H-23, because Sacks does not define it.

### H-25 Runway · **CONFLICT · FOUNDER DECISION (FD-11)**
- **Sources and variants:**

| # | Source | Form |
|---|---|---|
| 1 | [A16Z] §12 | "Investors tend to focus on net burn to understand how long the money you have left in the bank will last". Implies **cash ÷ net burn** |
| 2 | [CARTA] (secondary) | Worked example: "$700,000 in its bank account, its cash runway is 10 months". Cash ÷ net burn |
| 3 | [PG] | Forward projection to profitability "on the money they have left", using Trevor Blackwell's calculator, which projects month by month |
| 4 | cfo.ai / Causal (catalogue) | Months to the first projected month with cash below the minimum, or below zero |

- **The conflict:** the ratio (1, 2) is the only form with an explicit sourced definition. The forward projection (3, 4) is what a forecasting model can do better, and Graham's test is itself a forward projection.
- **Recommendation:** keep FD-11.
  - The headline is forward runway (form 4), because it captures growth, seasonality and debt service.
  - Show `Cash / trailing-3-month NetBurn` beside it, labelled "simple runway (cash ÷ net burn)". This is the sourced form, and the one investors compute.
  - The engine guards stay: never negative; "not burning" when net burn ≤ 0; never days = months × 30.
- **Founder decision:** confirm FD-11 as it stands.

### H-26 Cash-zero date and cash low point · NO AUTHORITY (Engine)

### H-27 Default alive · **CORRECTED**
- **Source:** [PG]: "Assuming their expenses remain constant and their revenue growth is what it has been over the last several months, do they make it to profitability on the money they have left?" Also: "Trevor Blackwell has made a handy calculator you can use to find out."
- **What is corrected:** Graham's test is **not** "on the current plan with no new funding". It fixes **expenses at their current level** and **extrapolates recent revenue growth**. A plan that budgets future hiring, or assumes faster growth, does not answer Graham's question.
- **Corrected rule:**
  1. **"Default alive (Graham test)":**
     - Expenses are held flat at the trailing-3-month level.
     - Revenue grows at the trailing CMGR (H-31) over the last 3 to 6 months (the window is a setting).
     - There is no new funding.
     - Alive if monthly profit reaches ≥ 0 before cash reaches zero.
  2. **"Plan survives without new funding":** the catalogue's current definition, kept as a second, differently named indicator.
- Only (1) may use the words "default alive".

### H-28 Fundraising planner · NO AUTHORITY (FD-17)
- **Finding:** No originator source for a 6-month lead time or a 3-month buffer was found. [A16Z] §12 says only that investors look at burn to see how much "time left to raise funds or reduce expenses". FD-17's figures are Finioo policy and must be labelled as such. **UNVERIFIED.**

### H-29 Rule of 40 · **CONFLICT · FOUNDER DECISION (FD-13)**
- **Sources and variants:**

| # | Source | Growth term | Profit term |
|---|---|---|---|
| 1 | [FELD] 2015 (popularised it; heard it from a late-stage investor) | "Just do year-over-year growth rate of monthly MRR." | "I prefer to use EBITDA here as the baseline". "The 40% rule is that your growth rate + your profit should add up to 40%." Scope: "at least $50 million in revenue" |
| 2 | [WILSON] 2015 | "Your annual revenue growth rate" | "operating margin" |
| 3 | [BVP100], [BVP10] | "ARR YoY Growth Rate" | "FCF margin of ARR" (BVP's "efficiency score"; "companies should have efficiency scores of 40%+") |
| 4 | [BVP-X] 2024 | Growth × ~2 multiplier | FCF margin |
| 5 | Catalogue | YoY revenue growth (TTM vs prior TTM) | EBITDA margin (TTM) |

- **The conflict:** the profit term is EBITDA (Feld), operating margin (Wilson) or FCF (Bessemer). The growth term is run-rate MRR or ARR growth (Feld, Bessemer) or TTM revenue growth (the catalogue). No originator uses TTM revenue growth.
- **Recommendation:**
  - Growth: use **YoY growth of MRR/ARR (run-rate)**, which Feld and Bessemer agree on.
  - Profit: **EBITDA margin (TTM)** as the default, per Feld and FD-13. FCF margin (Bessemer) is the option.
  - TTM revenue growth may be offered for non-SaaS templates.
  - Show Feld's scale caveat (meaningful at scale) as a note when ARR is small.
- **Founder decision:** confirm EBITDA as the default margin, and change the growth term to run-rate YoY.

### H-30 SaaS quick ratio · **CONFLICT · FOUNDER DECISION (new)**
- **Sources and variants:**

| # | Source | Numerator | Denominator | Benchmark |
|---|---|---|---|---|
| 1 | [HAMID], originator: "We coined it at this conference two years ago." | "brand new revenue from new customers. You add to that expansion revenue from existing customers" | "customers that you've lost or customers that have contracted" | "a quick ratio of four, is quite desirable, four or above." |
| 2 | [HSU1], [HSU2], Social Capital's growth accounting | User form: "Quick Ratio = (new + resurrected)/churned". The dollar form is computed from a bridge that includes "resurrected", so reactivation is presumably included (inference) | churned + contraction | "quick ratio greater than 4" |
| 3 | [BM-QR] | "(New MRR + Expansion MRR)" | "(Contraction MRR + Churned MRR)" | — |
| 4 | Catalogue | New + Expansion + **Reactivation** | Churned + Contraction | — |

- **The conflict:** the originator (Hamid) and Baremetrics exclude reactivation. Social Capital's own published growth accounting (Hsu) includes "resurrected" in the user form.
- **Recommendation:** keep reactivation in the numerator, as the catalogue does, following Hsu (Social Capital, Hamid's firm, 2015). Finioo's bridge (H-04) carries reactivation as its own component. Leaving it out would make `Quick − 1` inconsistent with net new MRR ÷ lost MRR. Label the metric "Quick ratio (incl. reactivation)" and cite the ≥ 4 benchmark to Hamid.
- **Founder decision:** include or exclude reactivation. Recommendation: include.

### H-31 Growth rates · CONFIRMED
- **Source:** [A16Z] §10 "Month-on-month (MoM) growth": "investors often prefer to measure it as CMGR (Compounded Monthly Growth Rate)". The formula: "CMGR = (Latest Month/ First Month)^(1/# of Months) -1".
- **Finding:** MoM, YoY and CMGR are confirmed. Null on a zero base (A-12) is an engine guard. Runway's `iferror(…, 0)` is rejected.

### H-32 Revenue per employee · NO AUTHORITY
- **Finding:** No originator definition was found. TTM revenue ÷ average headcount is common practice. **UNVERIFIED.**

### H-33 Contribution per customer (unit economics) · CONFIRMED
- **Source:** [A16Z] §5: "LTV = Contribution margin from customer multiplied by the average lifespan of customer."
- **Finding:** a16z builds unit economics on contribution margin per customer. The catalogue's `ARPA × GM% − variable cost not in COGS` is that contribution margin.

### H-34 Bookings, billings and revenue kept apart · CONFIRMED
- **Sources:**
  - [A16Z] §1: "Bookings is the value of a contract between the company and the customer." Also: "Revenue is recognized when the service is actually provided or ratably over the life of the subscription agreement."
  - [A16Z] §7 (billings = revenue + Δ deferred revenue, quoted at B-14).
  - [SKOK-DEF]: Bookings are "The total dollar value of all new contracts signed. Usually taken as an annualized number even if the contract period is longer than one year."
- **Variant:** bookings at total contract value (a16z) versus annualised (Skok).
- **Recommendation:** store TCV bookings and show annualised bookings (ACV, H-35) beside them. The identity `Billings − Revenue = ΔDeferred revenue` is confirmed by a16z.

### H-35 ACV and ACV : CAC · CONFIRMED
- **Source:** [A16Z] §4: "ACV (annual contract value), on the other hand, measures the value of the contract over a 12-month period." TCV "also includes the value from one-time charges, professional service fees, and recurring charges."

### H-36 Cohort retention matrix · CONFIRMED
- **Source:** [A16Z] §11: "Retention by cohort Month 1 = 100% of installed base Latest Month = % of original installed base that are still transacting".
- **Finding:** Each cohort is indexed to 100% at month 1 and computed from real cohort data (B-31), never synthesised.

---

## Founder decisions raised or changed by this file

| ID | Item | Recommendation |
|---|---|---|
| FD-09 (reframed) | B-41 principal vs agent | Decide by answering the IFRS 15.B37 control questions for each fee type, not by benchmark comparability |
| FD-11 | H-23 burn, H-25 runway | Keep: net burn = −(CFO + CFI); forward runway as the headline with cash ÷ net burn beside it. **Add** a debt-service line |
| FD-12 (changed) | H-18 LTV | Replace the 60-month cap with Skok's DCF closed form `ARPA × GM% / (c + d)`, d from 10% a year |
| FD-13 (changed) | H-29 Rule of 40 | EBITDA margin (TTM) + **run-rate YoY ARR growth** (not TTM revenue growth); FCF option |
| FD-18 (changed) | C-26 festival bonus | Bonus ≤ 1 basic per festival by law (default 1.0); apply the one-year eligibility; accrue and true up |
| New | H-22 magic number | Recurring-revenue numerator (Leckie 2008); threshold 0.75 |
| New | H-30 quick ratio | Include reactivation (Social Capital / Hsu), labelled |

## Open verification items

1. **Bangladesh Labour (Amendment) Act 2026** (reported as Act 43 of 2026). Obtain the gazette. Check s.264 (provident fund mandatory at 100 or more workers; Progoti option), s.46 (maternity 120 days) and s.27(4) (resignation benefits). Affects C-24 and C-27.
2. **WPPF base.** Is profit measured before or after the WPPF charge (Companies Act 1994 s.119)? Check ICAB or FRC guidance. Affects C-27.
3. **CIMA stepped-cost definition** (C-10) and **Bass (1969)** (B-27). The search budget ran out.
4. **Bessemer's CAC payback formula** sits in an image on BVP100. The text confirms only "gross margin-adjusted ARR".
5. **KBCM/Sapphire 2023–2025 glossaries** are gated. The 2021 KBCM survey was used instead.
