# Finio V1 Discovery: Bangladesh and South Asia Market Research (B2B SaaS)

| Field | Value |
|---|---|
| Role | Market analyst, Bangladesh and South Asia B2B SaaS |
| Product | **Finio, "your business companion"**: AI-driven business modeling and financial planning SaaS (successor to the HealthBuddy / Niramoy revenue-calculator PoC) |
| Research date | 2026-10-20 (all sources accessed 2026-10-20 unless noted) |
| FX used | **BDT 123.65 per USD**: Bangladesh Bank weighted average rate, sheet dated 2026-10-19 [S1] |
| Status | Discovery input for Phase 2 / public V1 planning. **This is not a final business case.** |
| Evidence tags | **[V]** verified on a primary or near-primary source this session. **[S]** secondary source (press, vendor blog, law-firm summary). **UNVERIFIED** means from memory or inference, not confirmed this session. Treat it as a hypothesis. |

> **Research limitation, stated up front:** The workflow's shared web-search budget ran out partway through this task. The last part of the research used direct fetches of known primary URLs only. Several items are marked UNVERIFIED because of this, and section 14 lists them. A follow-up run should close those gaps first.

---

## 0. Executive summary (read this if nothing else)

1. **On its own, the Bangladesh market is real but small.** A bottom-up sizing with explicit assumptions (section 12) gives:
   - BD TAM of about **৳946 crore (~$76M) per year**.
   - BD SAM of about **৳166 crore (~$13M) per year**.
   - A realistic Year-3 SOM of about **৳5–6 crore ARR (~$0.4–0.5M)**.

   Finio must be designed from day one to sell to **South Asia (India first) and global English-speaking founders and advisors**. Bangladesh should serve as the home market, the design lab and the vertical-template moat, not the whole business.
2. **Startup fundraising, the PoC's original use case, is collapsing in Bangladesh.**
   - Funding was **$124M across 12 deals in 2025**, but $110M of that was one M&A deal (SILQ). Excluding it, the total was about $14M.
   - H1 2026 funding was **$6M across 6 deals at 4 companies**, down 95% YoY. Domestic investors contributed 0% [S2][S3][S4].
   - The cumulative total from 2013 to H1 2026 is only $1.1B, with 381 early-stage deals [S4].
   - **Implication:** in Bangladesh, the "pitch to investors" persona is a brand and PLG wedge with low willingness to pay. It is not a revenue engine. Global founders are the revenue opportunity for that persona.
3. **The money in Bangladesh is in credit, compliance and capex decisions, not equity.**
   - CMSME lending was **Tk 701.7 billion in a single quarter** (Oct–Dec 2025). Outstanding CMSME loans are **Tk 3.14 trillion** [S5].
   - About **387,000 CMSMEs** received loans in one quarter (Q4 2024) [S5].
   - Bangladesh Bank requires CMSME lending to reach **25% of total lending by 2025, rising to 27% by 2029** [S5].
   - The banking sector is under stress: NPL ratio of 30.6% in December 2025 [S6], NBFI bad loans at 37.1%, 9 NBFIs being wound up and 5 Islamic banks merged [S7]. This pushes lenders toward cash-flow-based underwriting and therefore toward credible projections (DSCR, break-even, working capital).
   - **Recommendation:** a "bank-loan-ready project report" (feasibility pack) is the strongest monetisable job-to-be-done in Bangladesh.
4. **Formal-company base.** RJSC lists **316,150 registered entities**, including **228,073 private limited companies**. New registrations rose **25% to 12,786 in FY2025-26**, the highest in four years, and One Person Companies grew +235% [S8].
   - The 2024 Economic Census counts **11.70M economic units**, of which **4.2% are small (~491K), 0.31% medium (~36K) and 0.08% large (~9.4K)** [S9].
   - Many registered entities are dormant, so the active figure is materially lower [S10].
5. **The healthcare vertical is a genuine moat, but a narrow market.**
   - Registered private facilities in 2021 were **4,452 hospitals, 1,397 clinics and 10,291 diagnostic centres**, about 17K in total [S11]. More recent official counts were not found.
   - BetterHealth's domain knowledge (bed occupancy, ALOS, doctor revenue share, payer mix, equipment leasing) lets it ship templates that no global tool has.
   - **Recommendation:** use the "new hospital or diagnostic centre feasibility" template as the flagship vertical template.
6. **The consultant and feasibility-report market is the price anchor.**
   - A Dhaka business-plan service charges **৳24,999 for 3-year projections and ৳49,999 for 5-year projections** [S12].
   - The US benchmark (ProjectionHub) charges **$750 for projections, $2,500 for plan + projections and $3,500 with loan concierge** [S13].
   - Finio at ৳1–3K per month is about 1/10th of one consultant job. That is the core value message: "a bank-ready model in an afternoon, for a tenth of the consultant's fee". Partner with CA firms and consultants rather than fighting them.
7. **Tools in use today and their prices.**
   - Excel and paper *khata* dominate (UNVERIFIED share).
   - Tally is the incumbent accounting tool. In India it costs ₹22,500 one-time for Silver, or ₹750 per month on rental [S14]. A BD reseller quotes Tk 18–25K for single-user Silver [S15].
   - Local cloud tools cost from **৳999 per year** (Hisab Nikash) through ৳1–2K per month (Biznify) to ৳4,500 per month (Financfy) [S15].
   - Zoho Books has **no Bangladesh edition** [S16].
   - QuickBooks and Xero are weak on local compliance [S15].
   - **None of these tools does forward-looking business modeling.** This is a white space in Bangladesh.
8. **Payments.**
   - **Stripe does not support Bangladesh.** Only India appears in South Asia, as a "preview" [S17].
   - Paddle accepts Bangladeshi buyers, priced in USD and tax-inclusive. Bangladesh as a *seller* country is UNVERIFIED [S18].
   - SSLCommerz charges **৳25,500 setup plus 2.5% for cards and MFS (3.5% for AMEX)** and supports card tokenization [S19][S20].
   - bKash Tokenized Checkout binds a wallet to a merchant so that later payments need only a PIN. The customer is still present. True merchant-initiated auto-debit is UNVERIFIED [S21].
   - **Recommendation:** default to annual or quarterly prepaid plans and bank-transfer invoices with a Mushak-6.3 VAT invoice for B2B. Bill international customers through a foreign entity (Stripe or Paddle).
9. **Tax.**
   - SaaS is taxed at the 15% standard VAT rate, including for non-resident providers [S22][S23], although NBR primary text was not verified.
   - The FY2026-27 budget proposes **full VAT exemption for local startups' services, imported services and rent until 30 June 2035, plus 0% (or 0.1%) turnover tax** [S24][S25][S26]. Final enactment was not verified.
   - **Action:** get tax counsel on whether a separate Finio entity spun out of Celloscope would qualify as a "startup" (turnover below Tk 100 crore, incorporated, plus other conditions [S25]). The saving is roughly 13% of price, about 15/115.
10. **Data protection.**
    - The Personal Data Protection Ordinance 2025 (Ord. No. 61) was gazetted on **6 November 2025** [S27]. It was amended on **5 February 2026** (Ord. No. 23), which added a requirement that a **synchronised real-time copy of restricted or CII cloud data be kept in Bangladesh** [S28]. It was reportedly enacted as the **Personal Data Protection Act No. 63 of 2026 on 10 April 2026** [S29][S30].
    - There is an **18-month compliance window to about May 2027** [S27].
    - Fines are reported at **1–2% of turnover (2–5% for significant data fiduciaries)** [S27].
    - Finio is mostly business data, but payroll lines with names, user accounts and AI calls to foreign LLMs are personal-data processing and cross-border transfers.
    - **Recommendation:** design for consent, regional hosting choice and a Bangladesh-resident option for banks and enterprises from V1.
11. **Bangla voice.** Push-to-talk on Option/Alt in Bangla is now **technically viable**. In an independent September 2026 benchmark of 1,001 Bangla clips (measured from Bangladesh):
    - Sarvam saarika:v2.5 (batch): **6.9% CER / 18.2% WER**.
    - Soniox stt-rt-v5 (streaming): **7.4% CER / 19.7% WER**.
    - OpenAI gpt-4o-transcribe: **28.7% CER**.
    - Google chirp_2: **21.9% CER**.
    - Amazon Transcribe: Bengali in batch only [S31][S32].
    - Mixed Bangla-English ("Banglish") and lakh/crore number parsing will be the real accuracy problem. Build a domain number normaliser and confirm-before-apply UX.
12. **Go-to-market.** The highest-leverage channels are:
    - (a) CA, cost-accountant and consultancy partners who already prepare loan project reports. There are 259 CA firms [S33].
    - (b) Bank and NBFI SME desks, with co-branded "loan-ready plan" templates.
    - (c) Startup Bangladesh, BSIC and accelerators: free seats for portfolio companies. Startup Bangladesh has 36 portfolio startups [S34].
    - (d) Bangla content on Facebook and YouTube for SME owners, and LinkedIn for Dhaka corporates (UNVERIFIED channel data).
    - (e) The BetterHealth hospital network for the healthcare vertical.

---

## 1. Method and source conventions

- I prioritised primary sources: Bangladesh Bank, RJSC (via FE reporting of official data), BBS (via press), vendor pricing pages, Stripe and Paddle docs, Hugging Face benchmark data and LightCastle / Startup Bangladesh reports.
- Every factual claim cites a source ID `[S#]`. Section 15 is the source register with URLs. **Access date for all: 2026-10-20.**
- Numbers derived by me (sizing, conversions) are labelled **"derived"** and show their arithmetic.
- Anything recalled from memory and not re-checked is labelled **UNVERIFIED**.
- The earlier `TAM_SAM_SOM_CORRECTED_CALCULATION.md` in this repo sized the **consumer digital-health app** (Statista digital health of $849M for 2024–2029). **It is not reusable for Finio.** Finio is a B2B and prosumer business-modeling SaaS. Its market is organisations and advisors that make planning decisions, not patients.

---

## 2. Macro context, Bangladesh, October 2026

| Indicator | Value | Source |
|---|---|---|
| FX | ৳123.65 / USD (WAR, 2026-10-19) | [S1] [V] |
| GDP per capita | ~$2,800 (2026) | [S4] [S] |
| GDP growth 2026 (est.) | ~5% | [S4] [S] |
| Startup investment / GDP | 0.03% (2025), the same as Pakistan. India is 1.07% and Singapore 2.24% | [S4] [S] |
| Banking NPL ratio | 30.60% (Dec 2025) | [S6] [S] |
| NBFI bad-loan ratio | 37.11% (Jan 2026 report) | [S7] [S] |
| Bank consolidation | 5 Islamic banks merged into "Sammilito Islami Bank". 9 NBFIs being wound up | [S7] [S] |
| Tax-to-GDP | ~7.3%. NBR missed its FY2025-26 target | [S25] [S] |
| Political / fiscal | Elected parliament. FY2026-27 budget presented in parliament on 11 June 2026 | [S25][S26] [S] |
| Digital payments | 239.3M MFS accounts (Jan 2025). 40.27M debit, 2.75M credit and 8.70M prepaid cards (June 2026) | [S35][S36] [S] |
| Card e-commerce | ~Tk 21.85 bn per month on average (Aug 2025 to Jun 2026). Tk 23.60 bn in June 2026 | [S36] [S] |

**What this means for Finio:**
- Liquidity and credit discipline are the dominant business stories in 2026.
- Founders and SME owners are being asked "can you repay?" much more often than "what's your TAM?"
- Finio's Bangladesh positioning should lead with **cash flow, debt service, break-even and scenario stress-testing**. Fundraising and cap tables are secondary.

---

## 3. Who needs business modeling in Bangladesh and South Asia (demand segments)

### 3.1 Segment overview

| # | Segment | Size (BD) | Trigger / job-to-be-done | What they use today | Indicative WTP (BD) | Evidence |
|---|---|---|---|---|---|---|
| A | **Funded and fundraising startups** | Very small funded base: 12 deals in 2025 and 6 deals at 4 companies in H1 2026. 381 early-stage deals in total from 2013 to H1 2026. Startup Bangladesh portfolio: 36 | Investor model, runway, cap table, pitch deck | Excel or Google Sheets templates, sometimes Causal or Brixx-style tools, sometimes consultants | Low: ৳0–1,500 per month. Expect free tiers and accelerator-sponsored seats | [S2][S3][S4][S34] |
| B | **Pre-seed founders / new companies** | 12,786 new RJSC entities in FY26, including 8,494 companies and 818 OPCs | "Is my idea viable?", bank account and loan, early hiring plan | Excel, YouTube templates, friends who are CAs | Low to medium: ৳500–1,500 per month, mostly annual prepay | [S8] |
| C | **Established SMEs (small and medium)** | ~491K small and ~36K medium economic units (census 2024). Formal subset UNVERIFIED | Bank loan or working-capital renewal, expansion, new branch, pricing, budget | Tally, local cloud ledgers, Excel, outsourced accountant | Medium: ৳1,000–5,000 per month for core tools. One-off ৳25–50K paid to consultants | [S9][S15][S12] |
| D | **Large corporates and groups** | ~9.4K large units. 3,895 public limited companies | Annual budget, FP&A, new-venture business case, board packs | Excel, ERP (SAP, Oracle, local), Big-4 or local consultants | High: ৳5–20 lakh per year for enterprise FP&A (UNVERIFIED) | [S9][S8] |
| E | **Hospitals, clinics, diagnostics: new builds and expansions** | 4,452 private hospitals, 1,397 clinics and 10,291 diagnostic centres (2021). Dhaka district alone: 827 hospitals and clinics, 1,544 diagnostic centres | Feasibility for a new hospital or wing, equipment financing, bed and occupancy plan, doctor revenue share | Consultancies (for example, LightCastle has done hospital feasibility work), government tenders for public projects, Excel | Medium to high per project: ৳50K–৳20 lakh for consulting (UNVERIFIED). SaaS ৳3–10K per month | [S11][S37][S38] |
| F | **CA firms, cost accountants, consultancies (prepare reports for clients)** | 259 CA firms, 613 practising CAs and 12,000+ staff. ICMAB is the cost-accountant body (counts UNVERIFIED) | Produce bank project profiles, feasibility studies and CMA-style projections for many clients | Excel templates and in-house models | High per seat: ৳5–15K per month for a multi-client "Advisor" plan (UNVERIFIED) | [S33] |
| G | **Banks and NBFIs (lenders, SME desks)** | ~62 scheduled banks (Oct 2025, before the merger) and NBFIs under consolidation | Standardised borrower projections, DSCR checks, portfolio stress tests | Internal Excel, credit-risk systems, consultants | Enterprise: ৳5–25 lakh per year (UNVERIFIED) | [S5][S7][S39] |
| H | **Development organisations and programmes** (IFC, UNDP, a2i, SME Foundation, BRAC, IDLC programmes, Startup Bangladesh, BSIC) | Dozens of programmes (UNVERIFIED) | Train entrepreneurs, evaluate grantees, standardise applications | Excel templates, training manuals | Programme licences: ৳2–20 lakh per programme (UNVERIFIED) | [S4][S34] |
| I | **Educators** (BBA/MBA programmes, for example IBA-DU, BRAC, NSU) | UNVERIFIED | Teach financial modeling and case competitions | Excel | Edu licences (low). Strategic for brand | UNVERIFIED |

### 3.2 Segment detail and evidence

#### A/B. Startups and founders

- **2025:** $124M across 12 deals. $110M was the SILQ Group (ShopUp + Sary) M&A, so the ecosystem excluding it raised about $14M. Global investors supplied 99% of the capital, and local investors put in less than $1M across 3 deals [S2][S3].
- **H1 2026:** $6M, the lowest H1 in five years. There were 6 deals at 4 companies with an average ticket of about $1M. **Domestic participation was 0%.** Sector split: Software & Tech 35%, Fintech 29%, Health 26%, Logistics 10% [S4][S40].
- **Cumulative 2013 to H1 2026:** $1.1B. Early stage accounted for $223M (381 deals) and late stage for $879M (73 deals). 98% of late-stage capital was foreign [S4].
- **Policy tailwinds:**
  - BSIC, a domestic VC vehicle of about $35M funded from banks' net profits.
  - The Startup Bangladesh fund's Tk 1,000 crore target.
  - A Tk 500 crore refinancing facility at a 4% capped rate [S4].
  - The FY27 budget's Tk 500 crore startup / AI innovation fund (Tk 200 crore from government and Tk 300 crore from the Bangladesh Bank CSR fund) [S24][S25].
  - Startup Bangladesh Ltd has invested in **36 startups** (about Tk 109 crore) [S34].
- **Read-through:**
  - Fundraising features (cap table, dilution, investor deck) are table stakes because competitors have them, but they will **not pay the bills in Bangladesh**.
  - Bangladeshi founders who do raise money raise from **foreign** investors, so the outputs must be in **USD and English and investor-standard** (three-statement, SaaS metrics, cohort, runway). The BDT/USD toggle and an English-first investor export matter.
  - The new state funds (Startup Bangladesh, BSIC, the Tk 500 crore fund) will need **standardised applicant financials**. That is a B2G and programme-licence opportunity for Finio's "fund application template" plus a portfolio-monitoring view. This is UNVERIFIED as demand. Validate with Startup Bangladesh and BSIC.

#### C/D. Formal companies and SMEs

- **RJSC registry (as of June 2026):** 316,150 entities, made up of 228,073 private limited companies, 63,309 partnerships, 16,917 societies, 3,895 public limited companies, 1,455 OPCs and 1,279 foreign companies [S8].
- **FY2025-26 new registrations:** 12,786 (+25%), including 8,494 companies (+15.2%) and 818 OPCs (+235%). The annual series fell from 14,826 (FY21) to 10,225 (FY25) before this rebound [S8][S41].
- **The registry overstates active companies.** ICAB itself notes that "active entities are much lower" than the 300K registered [S10][S33].
- **Economic Census 2024 (BBS):** 11,702,792 units (final). Split: micro 57%, cottage 39%, small 4.2%, medium 0.31%, large 0.08% [S9].
  - **Derived:** about 491.5K small, 36.3K medium and 9.4K large.
- **Credit demand, the core Bangladesh trigger:**
  - Oct–Dec 2025 CMSME disbursement was Tk 701.70 bn (+12% YoY). Private commercial banks contributed 82.6% and finance companies Tk 20.89 bn.
  - Outstanding CMSME loans were Tk 3.14 trillion (16.76% of all loans).
  - 386,907 CMSMEs borrowed in Q4 2024.
  - The Bangladesh Bank target is 25% of lending to CMSMEs by end-2025, rising at least 0.5 percentage points per year to 27% by 2029 [S5].
- **Budget relief for small firms:** the FY27 proposal makes SME turnover tax-free up to Tk 50 lakh (Tk 70 lakh for women and disabled entrepreneurs) [S25][S26].
  - Read-through: micro and small firms have little *tax* reason to model. Their reason is *credit*.

#### E. Hospitals, clinics and diagnostics (BetterHealth's home vertical)

- **Registered private facilities in 2021:** 4,452 hospitals, 1,397 clinics, 10,291 diagnostic centres and 839 dental clinics, 16,979 in total. Hospitals grew about 4x over 20 years and diagnostic centres about 6x [S11].
  - A national 2025-26 DGHS count was **not found** (UNVERIFIED).
- **Dhaka district:** 827 registered private hospitals and clinics and 1,544 diagnostic centres [S37].
- **Regulatory churn:** DGHS crackdowns listed more than 1,000 unlicensed facilities and closed 727 in early 2024 [S42]. Licensing and compliance costs belong in hospital models.
- **Consulting precedent:**
  - LightCastle Partners contracted with International Hospital Group for a hospital feasibility study (macro, health sector and competitor hospitals) [S38].
  - Government tenders for hospital feasibility (for example, the DGFP 30–50-bed MCH hospitals, and Sheikh Hasina Medical University in Khulna) are lump-sum, quality-and-cost-based consulting assignments [S38].
- **Read-through:**
  - A hospital feasibility model is a high-value, multi-stakeholder artefact used by investors, banks and boards. It is a strong "Finio vertical template" use case.
  - The model needs domain drivers that the PoC already partly has: beds, occupancy, ALOS, OPD/IPD mix, doctor revenue share, diagnostics attach rate, consumables, equipment capex and leasing, and licensing.

#### F. CA firms and consultancies (channel and power users)

- ICAB states **259 CA firms**, 613 practising CAs plus 145 other CAs, and **12,000+ professional staff** [S33].
- ICMAB disputes the auditor counts and puts practising CAs at about 500 [S33].
- These firms and the wider consultancy and "project profile" cottage industry prepare bank loan project reports, feasibility studies and business plans.
- **Price anchor:**
  - A Dhaka business-plan service: Basic ৳24,999 (3-year projections, 3 revisions) and Standard ৳49,999 (5-year projections, 5 revisions) [S12].
  - Clutch lists BD business-plan writers at about $25–49 per hour [S43].
- **Read-through:** this group is a **partner and channel**, not a competitor. Recommended features:
  - Multi-client workspace and white-label PDF.
  - Client-view links.
  - A "review by a verified CA" marketplace badge, as ProjectionHub does with expert services [S13].

#### G. Banks and NBFIs

- About 62 scheduled banks (October 2025), with consolidation under way (5 Islamic banks merged). NBFIs are shrinking (9 being wound up) and under heavy NPL stress [S7][S39].
- **Read-through, opportunity:**
  - (1) A co-branded "borrower plan" template distributed by bank SME desks. This gives the bank standardised DSCR and cash-flow outputs.
  - (2) An enterprise lender workspace to receive borrower models and run stress scenarios.
- **Read-through, constraints:**
  - Long sales cycles.
  - Likely on-shore data residency (see section 9).
  - VAT deducted at source by withholding entities (UNVERIFIED for this session; standard BD practice).
  - IT security audits.
- This is **V1.x / V2, not V1**. V1 should simply *export lender-standard outputs*.

#### H. Development organisations and programmes

- Relevant actors include IFC, UNDP, a2i, SME Foundation, BRAC (BRAC Bank's SME focus), IDLC, Startup Bangladesh and BSIC.
- Programme-specific figures were not collected this session (UNVERIFIED).
- **Recommended play:** "programme licences" give cohorts of entrepreneurs Finio seats plus a programme-manager dashboard. This is a common edtech and fintech pattern in Bangladesh (UNVERIFIED).

### 3.3 South Asia (beyond Bangladesh), summary

| Country | Why it matters | Key facts | Status |
|---|---|---|---|
| **India** | Largest English-capable SME and startup base. CA-driven bank-loan "project report" and CMA-data culture | Startup India reports a 600K-strong registered startup *community* (not a DPIIT count) [S44]. DPIIT-recognised startup count UNVERIFIED (memory: ~1.5–2 lakh). Zoho Books India: ₹749–₹7,999 per org per month (annual) [S16]. TallyPrime: ₹22,500 Silver / ₹67,500 Gold one-time, or ₹750 / ₹2,250 per month rental [S14]. India startup funding H1 2026: ~$14bn [S4] | Partially verified |
| **Pakistan** | Similar macro to Bangladesh (startup investment 0.03% of GDP) [S4]. Urdu and English | Stripe not supported [S17] | Partially verified |
| **Sri Lanka, Nepal** | Small English-capable SME bases | Not researched this session | UNVERIFIED |

India is the logical second market because of language (English), the CA-driven loan-project-report culture and a SaaS payment rail (Stripe India preview, Razorpay; UNVERIFIED for Razorpay subscription terms this session). It is also the most competitive (Zoho, Tally, many CMA-report tools; UNVERIFIED).

---

## 4. What they use today and what they pay

### 4.1 Software in use (Bangladesh-relevant)

| Tool | Type | Price (as published) | BD relevance | Source |
|---|---|---|---|---|
| Excel / Google Sheets | Spreadsheet | ~Free / M365 | Dominant for modeling (UNVERIFIED share) | UNVERIFIED |
| Paper / digital *khata* | Ledger | Free | Many SMEs still informal | [S15] [S] |
| **TallyPrime** | Desktop accounting | India: Silver ₹22,500 one-time (+18% GST) / ₹750 per month. Gold ₹67,500 / ₹2,250 per month. TSS renewal ₹4,500 / ₹13,500 per year (page updated 13 July 2026). BD reseller: Tk 18–25K Silver, Gold "Tk 1.6 lakh+" | Incumbent accounting in BD (UNVERIFIED share). Has a BD country page | [S14][S15] |
| Zoho Books | Cloud accounting | Global: $0 / $10 / $20 / $30 / $100 / $200 per month (annual). India: ₹749–₹7,999 | **No Bangladesh edition** (editions list excludes BD) | [S16] [V] |
| QuickBooks, Xero | Cloud accounting | Not captured | "Weaker on local compliance" (vendor-authored claim) | [S15] [S] |
| Hisab Nikash | Local accounting | **৳999 per year** | Low-price Bangla tool | [S15] [S] |
| Biznify | Local retail / ERP | ৳1,000–2,000 per month | Bangla interface | [S15] [S] |
| Financfy | Local cloud accounting | ৳4,500 per month (Mini) | Multi-branch SMEs | [S15] [S] |
| Troyee | Local ERP (private cloud / on-prem) | ৳15,000–3,00,000 one-time | Security-conscious mid-market, VAT compliance | [S15] [S] |
| Sunshine IT | Local | 55,000–250,000 (currency not stated) | SMS P&L reports | [S15] [S] |
| HisabPlus, Tallyboi, TallyKhata, Hishabee | Local POS / ledger / accounting | Subscription (prices not found) | NBR VAT (Mushak) invoices, bKash/Nagad tracking | [S15][S45] [S] |
| PiHR (HR / payroll, as a BD SaaS price reference) | Local HR SaaS | ~৳2,500 per month (≤25 staff) to ৳6,000 per month (100 staff) | Shows BD SMB SaaS price tolerance | [S46] [S] |

**Gap observed:** every local tool sells **record-keeping** (ledger, POS, VAT invoice, payroll). **None was found that sells forward-looking business modeling, scenarios, feasibility or projections.** Finio has no direct local competitor. Its competitors are **Excel plus consultants** in Bangladesh, and global planning tools such as LivePlan and Brixx for internationally minded users.

### 4.2 Services in use (consultants, feasibility reports)

| Offering | Price | Market | Source |
|---|---|---|---|
| Business plan, Basic (3-year projections, 3 revisions) | **৳24,999** | Dhaka (aimed at foreign entrants) | [S12] [V vendor page] |
| Business plan, Standard (5-year projections, 5 revisions) | **৳49,999** | Dhaka | [S12] |
| BD business-plan writers (hourly) | ~$25–49 per hour | Clutch BD | [S43] [S] |
| Hospital feasibility study (private / international client) | Undisclosed | LightCastle / IHG | [S38] |
| Government feasibility consulting (hospital and industrial) | Lump-sum, 12-month assignments, values not published | BPPA / CPTU tenders | [S38][S47] |
| Bank-loan project report by a local CA or consultant | **UNVERIFIED estimate ৳10K–৳1.5 lakh** depending on loan size. Industrial projects higher | BD | UNVERIFIED. Validate with 10 quote calls |
| US: financial projections | $750 | ProjectionHub | [S13] [V] |
| US: business plan + projections | $2,500 | ProjectionHub | [S13] |
| US: plan + projections + SBA concierge | $3,500 | ProjectionHub | [S13] |
| US: all-template library | $499 one-time | ProjectionHub+ | [S13] |

**Read-through:**
- The willingness to pay for *an outcome* (a bank-accepted report) is roughly ৳25K–50K at the low end in Bangladesh.
- A subscription at ৳1–3K per month is easy to justify if Finio produces a *report a banker accepts*.
- **Recommended hybrid (copied from ProjectionHub):** software plus an optional paid "expert review / done-with-you" service delivered by partner CA firms, with Finio taking a revenue share.

---

## 5. Willingness to pay and pricing benchmarks

### 5.1 Global business-planning / FP&A tools (price anchors for the international tier)

| Product | Price | Notes | Source |
|---|---|---|---|
| **LivePlan** | Standard $20 per month ($15 annual). Premium $40 ($30 annual). Expert add-on $30 per month | AI idea validation, "Help me write", pitch generation, P&L / BS / CF, 10 scenarios, QBO / Xero | [S48] [V] |
| **Brixx** | $25 / $50 / $75 per month (annual $20 / $40 / $60). Unlimited users | 1 / 3 / 5 plans, 1–10-year horizons, Xero actuals, PDF / Excel export | [S49] [V] |
| **Fathom** | Pro $450 per month for 25 companies ($17 per extra company). Portfolio $67 per month for 100 companies | Advisor / accountant multi-company model. 3-way forecasting, AI commentary writer. **No MCP mentioned** | [S50] [V] |
| **ProjectionHub** | Templates free–$499. Services $150–$3,500 | Lender (SBA) focus, hybrid software + service | [S13] [V] |
| **Causal** | No public pricing. **Now part of Lucanet** (xP&A) | Acquisition confirms consolidation of modern modeling tools into CFO suites | [S51] [V] |

> Competitor depth (Runway Financial, Pigment, Abacum, Cube, Jirav, Finmark, PlanGuru, Mosaic, Forecastr, Foresight and others), including their 2025–26 AI and MCP moves, is out of scope for this segment report. It belongs to the competitor research stream. Note: `runway.com` resolves to Runway (the AI video company), not the FP&A tool. Use the correct domain in the competitor stream.

### 5.2 PPP and local-currency pricing evidence

| Benchmark | Global USD | India (INR, annual) | Ratio (derived, at ~₹88/$, UNVERIFIED FX) |
|---|---|---|---|
| Zoho Books Standard | $10 | ₹749 (~$8.5) | ~0.85x |
| Zoho Books Professional | $20 | ₹1,499 (~$17) | ~0.85x |
| Zoho Books Elite | $100 | ₹4,999 (~$57) | ~0.57x |
| Zoho Books Ultimate | $200 | ₹7,999 (~$91) | ~0.45x |
| TallyPrime Silver rental | n/a | ₹750 per month (~$8.5) | n/a |

Sources: [S16][S14].

**Pattern:** Indian entry tiers are priced at about 0.85x of USD and top tiers are discounted harder (0.45–0.6x).

**Bangladesh SMB SaaS price tolerance** (from local tools):
- ৳999 per year at the floor.
- ৳1–6K per month for core operations tools.
- ৳15K–3 lakh one-time for ERP licences [S15][S46].

### 5.3 Recommended Finio price architecture (hypothesis to test, not decided)

| Tier | Who | BDT (monthly / annual, ex-VAT) | USD (international) | Key limits / value |
|---|---|---|---|---|
| **Free** | Students, curious founders | ৳0 | $0 | 1 model, 3-year horizon, watermark exports, small AI quota, MCP read-only |
| **Starter / Founder** | Solo founders, micro-SMEs | **৳990 / ৳9,900** (~$8 / $80) | $19 per month ($15 annual) | 3 models, scenarios, 3-statement model, bank-loan pack, Bangla voice, MCP read and write |
| **Business** | SMEs, hospitals in planning, startups raising | **৳2,990 / ৳29,900** (~$24 / $242) | $49 per month ($39 annual) | Unlimited models, 5 seats, vertical templates (hospital, diagnostics, retail, SaaS), cap table and fundraising, comments, version history |
| **Advisor / Firm** | CA firms, consultants, accelerators | **৳7,990 / ৳79,900** (~$65 / $646) for 10 client workspaces. +৳500 per extra client | $149 per month for 10 clients | White-label PDF, client links, multi-client dashboard, review workflow. Fathom-style per-client economics |
| **Enterprise / Lender / Programme** | Banks, NBFIs, hospital groups, development programmes | From **৳5 lakh per year** | From $5K per year | SSO, Bangladesh-resident hosting option, audit log, borrower intake, portfolio stress tests, API / MCP quotas |
| Add-on: **Expert review** | Anyone | ৳15K–50K per report via partner CA | $300–$1,500 | Human sign-off. Finio revenue share |

**Pricing principles for Bangladesh:**
- **Annual prepay as the default**, quoted as "2 months free". This works around the lack of reliable wallet auto-debit (section 7).
- **Prices exclude VAT for B2B.** Issue a Mushak-6.3 invoice so the customer can claim input VAT (UNVERIFIED that every buyer can rebate).
- **BYO-AI via MCP lowers Finio's cost to serve.** When a user connects their own Claude, the AI tokens are on them. Free and Starter tiers can therefore be generous on "AI via your own Claude" and stingy on "AI via Finio bot". This is a structural margin advantage.
- **Show the consultant comparison on the pricing page:** "A feasibility report from a consultant: ৳25,000–50,000. Finio Business for a whole year: ৳29,900."

---

## 6. Bangladesh-specific demand signals and triggers (when do people buy?)

| Trigger | Who | Timing | Evidence |
|---|---|---|---|
| Bank / NBFI loan application or renewal | SMEs, hospitals, diagnostics | Year-round. CMSME targets push lenders | [S5] |
| New company formation | Founders | ~12.8K per year, rising | [S8] |
| Budget season (FY runs July to June) | Corporates, SMEs | Budget published around June. Corporate budgeting around April–June (UNVERIFIED) | [S25] |
| Fund / grant application (Startup Bangladesh, BSIC, Tk 500 crore fund) | Startups | When calls open (UNVERIFIED cadence) | [S4][S24][S34] |
| Hospital / diagnostic new build or expansion | Healthcare investors | Project-based | [S11][S38] |
| Investor pitch | Startups (mostly to foreign VCs) | Rare in Bangladesh in 2026 | [S4] |

---

## 7. Payment rails and billing operations

| Rail | Status for Finio | Cost | Recurring? | Source |
|---|---|---|---|---|
| **Stripe** | **Not available to Bangladeshi entities.** Supported-countries page lists India only as "preview" in South Asia | n/a | n/a | [S17] [V] |
| **Paddle (merchant of record)** | Bangladesh is a supported **buyer** country (priced in USD, tax-inclusive). Bangladesh as a **seller** country is not stated. BDT currency not confirmed | ~5% + fees (UNVERIFIED this session) | Yes (subscriptions) | [S18] [V partial] |
| **SSLCommerz** | Leading BD aggregator. Cards, 10 MFS brands (bKash, Nagad, Rocket, Upay), 10 internet-banking brands, EMI via 30+ banks. "17,973 businesses" | **৳25,500 one-time setup. 2.5% cards and MFS. 3.5% AMEX** | Card **tokenization** and saved cards (OTP). Subscription billing not advertised | [S19][S20] [V] |
| **bKash Tokenized Checkout** | Binds the customer's bKash account to the merchant's customer ID. Later payments need only the PIN, with no number or OTP | Merchant fee by agreement | **Customer-present PIN payments.** Merchant-initiated auto-debit **UNVERIFIED** (community libraries describe "agreement-based recurring", but no official spec was seen) | [S21] [S] |
| Nagad | Being privatised. Tk 111,355 crore transacted in Q1 2026 (+21% YoY) | n/a | UNVERIFIED | [S35] [S] |
| Local cards | 40.3M debit, 2.75M credit, 8.7M prepaid (June 2026) | ~2.5% via gateway | Tokenized via SSLCommerz | [S36][S19] |
| Bank transfer / BEFTN / cheque | Standard for B2B and enterprise | Low | Invoice-based | UNVERIFIED (standard practice) |
| BD customers paying **foreign** SaaS by card | Bangladesh Bank allows international-card online payments for permitted purposes such as software, **capped at $300 per transaction** and within annual entitlements (2020 clarification) | FX markup | Possible but friction-heavy | [S52] [S, dated 2020] |

**Billing design implications:**
1. **Two billing stacks.**
   - (a) **BD stack:** SSLCommerz (cards + MFS) plus bank transfer, BDT, with Mushak-6.3 VAT invoices.
   - (b) **International stack:** Stripe or Paddle via a **foreign entity** (Singapore, UK, US or UAE; legal advice needed). Paddle could start buyer-side in USD if Celloscope can onboard as a seller (UNVERIFIED).
2. **Default to annual or quarterly prepaid plans in Bangladesh**, with renewal reminders and one-click re-pay links over SMS, email and WhatsApp. Treat card tokenization as an upgrade path, not an assumption.
3. **Dunning and retry** only works for tokenized cards. MFS renewals are customer-initiated, so expect higher involuntary churn on monthly MFS plans.
4. A local, BDT-billed Finio has a **real advantage over foreign tools** for Bangladeshi buyers: no $300 per-transaction cap, no dual-currency card and no FX markup [S52].
5. Payment-gateway fees themselves carry 15% VAT in Bangladesh [S53].

---

## 8. Tax, VAT and invoicing

| Topic | Finding | Evidence level |
|---|---|---|
| Standard VAT | 15% (VAT & SD Act 2012). Reduced rates 5%, 7.5% and 10%. Turnover tax 4% for small enterprises | [S22] [S] |
| SaaS / digital services | 15% standard rate, including non-resident providers, who must register or appoint a local VAT agent | [S22] [S] |
| Software VAT change | A practitioner blog says the Finance Ordinance 2025 ended years of exemption and put domestic software and SaaS at 15% from FY2025-26. Exports to foreign customers paid in FX are zero-rated, with the IT export exemption "until June 2027". Inbound B2B is reverse charge | [S23] [S, not verified against NBR] |
| VAT registration threshold | > BDT 5M turnover: 15% VAT registration. BDT 3–5M: 4% turnover-tax enlistment | [S22] [S] |
| Returns | Monthly Mushak-9.1, due on the 15th | [S22] [S] |
| **FY2026-27 startup relief (proposed)** | Full exemption from the 15% VAT on services provided by local startups, on imported services they use and on premises rent, until **30 June 2035**. Turnover tax for startups / tech businesses: **0%** (Future Startup, Daily Star) or **0.1%** (Dhaka Tribune), conflicting. Startup definition: turnover < Tk 100 crore, incorporated under the Companies Act 1994, plus other conditions | [S24][S25][S26] [S, proposal stage, final passage UNVERIFIED] |
| Freelancer / ITES income | FY27 proposal extends freelancer tax benefits beyond ITES to all freelancing income | [S25][S26] [S] |
| VAT deducted at source (VDS) | Banks, NBFIs, listed companies and government bodies withhold VAT on services | UNVERIFIED this session (standard BD practice) |

**Implications:**
- **Pricing display:** show BDT prices *excluding* VAT for B2B (Advisor, Enterprise) and *including* VAT for self-serve consumer-style tiers, or show both. Generate a **Mushak-6.3 compliant tax invoice** automatically.
- **Entity structure decision:** if Finio sits in a qualifying "startup" entity, its BDT sales may be VAT-exempt until 2035. That is a ~13% price advantage, or margin, versus a VAT-charging competitor. Seek **tax counsel before launch.**
- **Product feature (Finio as a modeling tool):** Bangladeshi users need **BD tax presets** in their models: 15% VAT, the turnover-tax regime, corporate income-tax tiers (UNVERIFIED rates this session), advance tax / AIT and VDS. These are table stakes for "accountant-grade" in Bangladesh and should be versioned by fiscal year, because they change every June.

---

## 9. Regulatory: data protection, localisation, AI and hosting

### 9.1 Personal data protection timeline

| Date | Event | Source |
|---|---|---|
| 9 Oct 2025 | Council of Advisers approved the Personal Data Protection Ordinance 2025 (57 sections, consent-based, data-subject rights, four data classes: public/open, internal, confidential, restricted) | [S54] [S] |
| 6 Nov 2025 | Gazetted as **Ordinance No. 61 of 2025**. **18-month compliance window to about May 2027** | [S27] [S] |
| 5 Feb 2026 | **PDP (Amendment) Ordinance 2026, No. 23.** Requires at least one **synchronised real-time copy of cloud-stored data in Bangladesh** for **restricted** data or data handled by **critical information infrastructure**. Replaced MD imprisonment with fines | [S28] [S] |
| 10 Apr 2026 | Reported as **Personal Data Protection Act No. 63 of 2026** (Government Press publication). A **National Data Management Act 2026** was reportedly also enacted. Regulator reported as the National Data Governance (and Interoperability) Authority | [S29][S30][S55] [S, gazette text not verified] |

**Key obligations reported** (secondary sources, verify against the gazette):
- Explicit opt-in consent.
- Purpose and retention notices.
- Access, correction, deletion and objection to automated decisions.
- Breach notification (timeline not confirmed).
- Children's data protections.
- A Chief Data Officer obligation.
- Cross-border transfer only with consent, or to "adequate" jurisdictions. **The adequacy list has not been published.**
- **Confidential and restricted data must be stored in Bangladesh.**
- Fines of 1–2% of turnover, or 2–5% for significant data fiduciaries [S27][S29][S30].

### 9.2 What this means for Finio V1

| Data in Finio | Personal? | Risk | V1 design response |
|---|---|---|---|
| User accounts (name, email, phone) | Yes | Low–medium | Consent at signup, privacy notice in Bangla and English, DSAR self-service (export and delete) |
| Business model data (revenue, costs) | Generally no (business data) | Commercially sensitive | Encryption at rest and in transit, tenant isolation, audit log |
| Payroll lines with named employees and salaries | **Yes** | Medium | Allow role-based placeholders ("Senior Nurse x 4"). Flag named-person fields |
| Hospital models | Business data. No patient-level data should ever be needed | Low if enforced | Block or warn on PHI-like uploads |
| **AI calls to foreign LLMs (Finio bot, voice STT)** | Contains whatever the user typed or said | **Cross-border transfer** | Explicit consent to AI processing, a vendor DPA, zero-retention settings where available, a toggle to disable AI for sensitive workspaces |
| **MCP / BYO-Claude** | The user's own client pulls their data out | User-initiated export | Scoped OAuth tokens, per-workspace MCP permissions, audit log of MCP reads and writes, revocation |
| Bank / NBFI enterprise data | Possibly "confidential/restricted". Banks may also face Bangladesh Bank IT and outsourcing rules (UNVERIFIED) | High | **Offer a Bangladesh-resident deployment** (local DC or local cloud region) for Enterprise in V1.x |

**Hosting recommendation (hypothesis):**
- V1 multi-tenant cloud in a nearby region (for example, AWS ap-south-1 Mumbai or ap-southeast-1 Singapore) with region choice recorded per workspace.
- Contractual and technical readiness to add a Bangladesh-resident replica for regulated customers before the ~May 2027 window ends.
- Note that the existing Niramoy/MedScribe stack already runs on AWS (per the repo CLAUDE.md).

---

## 10. Language and voice

### 10.1 Bangla UI expectations

- Local SMB tools explicitly sell "Bangla interface" and "Bangla support" as differentiators (Biznify, Hisab Nikash) [S15].
- Formal financial statements, bank submissions and investor materials in Bangladesh are prepared largely in **English** (UNVERIFIED but consistent with IFRS-based reporting and foreign-investor dominance [S2]).

**Recommendation for V1:**
- **Full bilingual UI (English and Bangla),** with independent language choice for UI and outputs. For example, the UI in Bangla while the bank report is in English.
- **Number formatting is a must-have:**
  - South Asian grouping (১২,৩৪,৫৬৭ / 12,34,567).
  - **Lakh and crore** units in display and input ("৫০ লাখ", "2.5 crore").
  - Bangla numerals as an option.
  - DD/MM/YYYY dates.
  - A **July–June fiscal year** preset (the Bangladesh FY [S25]) alongside January–December and April–March (India).
- Glossary-controlled Bangla financial terminology. The repo's `product/MASTER_GLOSSARY.md` approach can be extended.

### 10.2 Bangla speech-to-text (for the Option/Alt push-to-talk "Finio bot")

Independent benchmark, September 2026, measured from Bangladesh. Data: 1,001 BanSpeech clips across 13 domains, median 2.1 s, regional dialects excluded. Prices checked on 24 September 2026 [S31]:

| Mode | Provider / model | CER | WER | Latency | List $/hr |
|---|---|---|---|---|---|
| Batch | **Sarvam saarika:v2.5** | **6.9%** | **18.2%** | 0.99 s | $0.31 |
| Batch | Soniox stt-async-v5 | 8.1% | 21.5% | 7.58 s | $0.10 |
| Batch | Deepgram nova-3 | 10.1% | 23.9% | 2.15 s | $0.26 |
| Batch | Gemini 2.5 Flash | 13.3% | 27.0% | 3.85 s | ≥$0.12 |
| Batch | ElevenLabs scribe_v1 | 14.7% | 26.0% | 1.39 s | $0.22 |
| Batch | Google Cloud chirp_2 | 21.9% | 41.4% | 4.13 s | $0.96 |
| Batch | OpenAI gpt-4o-transcribe | 28.7% | 45.1% | 1.11 s | $0.36 |
| Batch | Groq whisper-large-v3 | 30.7% | 71.7% | 0.66 s | $0.11 |
| Streaming | **Soniox stt-rt-v5** | **7.4%** | **19.7%** | first partial 1.85 s, final 2.46 s | $0.12 |
| Streaming | **Sarvam saaras:v3-realtime** | 9.0% | 20.3% | first partial 1.35 s, final 0.88 s | $0.31 |
| Streaming | Deepgram nova-3 | 17.5% | 33.3% | 2.33 s / 1.55 s | $0.46 |
| Streaming | ElevenLabs scribe_v2_realtime | 38.6% | 55.4% | 3.13 s / 1.36 s | $0.39 |

- **Amazon Transcribe** lists Bengali (bn-IN) as **batch only, no streaming** [S32]. This matters because the existing stack is AWS.
- **Sarvam pricing:** the official pricing page says ₹30 per hour of STT (₹45 with diarization), while its Bengali page says ₹1.25 per minute, which conflicts [S56].
- Caveat: this is a single, self-published benchmark (Zenodo DOI). Academic work confirms that Whisper-family models struggle on long-form Bengali (27–34% WER) [S57].

**Implications for the voice UX:**
- Push-to-talk commands are short utterances of 2–10 s. The benchmark clip lengths match this well.
- **Use Sarvam or Soniox for Bangla, with a fallback.** Do not default to Whisper or OpenAI for Bangla.
- An ~18–20% WER means **a command must always be shown as text and confirmed** ("Set doctor revenue share to 30% from Month 6? ✔/✖") before it mutates the model. That fits "every change is AI-driven" only if every change is **previewable and undoable**.
- **The biggest real-world risk is code-switching and numbers:** "fifty lakh", "পঞ্চাশ লাখ", "5 crore 20 lakh", "২০ পার্সেন্ট". Build a deterministic **BD number and unit normaliser** after STT and before the LLM, and test it with a Finio-specific evaluation set of about 500 recorded commands from real users. Dialect performance (Chattogram, Sylhet) is untested: dialects were excluded from the benchmark [S31].

---

## 11. Go-to-market channels for B2B SaaS in Bangladesh

| Channel | Why | How (concrete) | Evidence |
|---|---|---|---|
| **1. CA, cost-accountant and consultant partners** | They already sell the outcome (projections and feasibility) at ৳25–50K+ per job [S12]. 259 CA firms and 12K staff [S33] | Free Advisor seat for the first 50 firms. Revenue share on "Expert review". White-label PDF. ICAB / ICMAB CPD webinars (UNVERIFIED) | [S12][S33] |
| **2. Bank and NBFI SME desks** | CMSME lending ~Tk 700 bn per quarter with regulatory targets [S5]. Lenders need standardised projections | Co-branded "Loan-ready plan" template (DSCR, ICR, break-even, working capital) that borrowers fill in Finio and submit as PDF or link. Start with 1–2 SME-focused lenders (BRAC Bank, IDLC, etc.; UNVERIFIED appetite) | [S5] |
| **3. Startup programmes and funds** | Startup Bangladesh (36 portfolio companies), BSIC ($35M), the Tk 500 crore fund, accelerators | Free seats for cohorts. "Fund application financials" template. Portfolio-monitoring view for the fund | [S4][S34][S24] |
| **4. BetterHealth / healthcare network** | Owned channel and domain credibility. 4.4K hospitals and 10K diagnostic centres | "New hospital / diagnostic centre feasibility" template and webinar series. Hospital-association partnerships (UNVERIFIED names) | [S11] |
| **5. Content-led PLG in Bangla** | SME owners consume Bangla video and social content (UNVERIFIED channel stats) | YouTube or Facebook series: "ব্যাংক লোনের জন্য প্রজেক্ট প্রোফাইল ১ ঘণ্টায়". Free calculators (break-even, loan EMI / DSCR, VAT) as SEO and lead magnets | UNVERIFIED |
| **6. LinkedIn and events for corporates** | Dhaka corporates and CFOs. BASIS SoftExpo and similar (UNVERIFIED dates) | CFO roundtables. Case studies with the first 5 enterprise customers | UNVERIFIED |
| **7. Universities** | Future users and brand | Free edu licences, case-competition sponsorship (IBA-DU, NSU, BRACU; UNVERIFIED) | UNVERIFIED |
| **8. Global PLG (non-BD)** | The revenue upside is outside Bangladesh | English SEO ("hospital feasibility model", "startup financial model template"), Product Hunt, the **MCP directories and Claude ecosystem** (an "AI-native business modeling" angle), templates marketplace | Inference |

**Sales motion by segment:**
- **Self-serve:** founders and SMEs, with a WhatsApp-based human assist. WhatsApp support is the norm in Bangladesh (UNVERIFIED).
- **Partner-led:** CA firms and consultants.
- **Founder-led enterprise sales:** lenders and hospital groups, with 3–9-month cycles (UNVERIFIED).

---

## 12. Market sizing: TAM / SAM / SOM

> All sizing below is **derived** by me from the cited counts and explicit price assumptions. Prices are annualised ARR potential, ex-VAT. FX is ৳123.65 / $ [S1]. Change any assumption and the totals move linearly. The point is the *order of magnitude* and *where the money is*.

### 12.1 Bangladesh: bottom-up

**Counts:** small 491,517, medium 36,279, large 9,362 (11,702,792 × 4.2% / 0.31% / 0.08%) [S9]. Professional firms ~1,750 (259 CA firms [S33] plus ~1,500 consultancies, cost-accountant practices and project-profile preparers, **UNVERIFIED**). Lenders ~84 (~58 banks after the merger plus ~26 NBFIs after liquidations; **UNVERIFIED** exact counts, base from [S39][S7]).

| Segment | Units | Price assumption (৳/yr) | **TAM (৳ crore)** | SAM reach % (digitally mature, formal, reachable, with a modeling need) | SAM units | **SAM (৳ crore)** |
|---|---|---|---|---|---|---|
| Large enterprises | 9,362 | 1,20,000 | 112.3 | 50% | 4,681 | 56.2 |
| Medium enterprises | 36,279 | 60,000 | 217.7 | 30% | 10,884 | 65.3 |
| Small enterprises | 491,517 | 12,000 | 589.8 | 5% | 24,576 | 29.5 |
| CA firms and consultancies | ~1,750 | 1,00,000 | 17.5 | 60% | 1,050 | 10.5 |
| Banks and NBFIs | ~84 | 10,00,000 | 8.4 | 50% | 42 | 4.2 |
| **Total** | | | **~৳946 crore (~$76.5M)** | | | **~৳166 crore (~$13.4M)** |

Notes:
- Healthcare facilities (~17K [S11]) and startups and new companies (~12.8K per year [S8]) are **inside** the small, medium and large census counts, so they are not added again. They are *vertical lenses* used for GTM prioritisation, not additional market.
- Micro and cottage units (96% of all units) are excluded from TAM. They are not realistic payers for modeling software.

**Bangladesh SOM, Year 3 after public V1 (bottom-up, derived):**

| Customer type | Paying accounts | ARPA (৳/yr) | ARR (৳ crore) |
|---|---|---|---|
| Founders and small SMEs (Starter / Business mix) | 1,500 | 12,000 | 1.80 |
| Medium and large companies and hospitals (Business / multi-seat) | 300 | 90,000 | 2.70 |
| Advisor / firm accounts | 80 | 1,00,000 | 0.80 |
| Enterprise (lenders, hospital groups, programmes) | 4 | 10,00,000 | 0.40 |
| **Total Bangladesh SOM** | | | **~৳5.7 crore (~$0.46M) ARR**, about **3.4% of SAM** |

### 12.2 South Asia ex-Bangladesh (India-led): top-down with explicit assumptions (mostly UNVERIFIED inputs)

| Component | Assumption | Derived SAM |
|---|---|---|
| India digitally mature SMEs with a planning need | 300,000 firms (UNVERIFIED, about 2% of a ~1.4–1.5 crore GST-registered base, UNVERIFIED) × ₹12,000 per year | ₹360 crore ≈ **$41M** (at ~₹88/$, UNVERIFIED) |
| India CA firms (project reports / CMA data for bank loans) | ~80,000 firms (UNVERIFIED) × 20% × ₹30,000 per year | ₹48 crore ≈ **$5.5M** |
| India startups | ~175,000 recognised (UNVERIFIED) × 15% × ₹10,000 per year | ₹26 crore ≈ **$3.0M** |
| Pakistan, Sri Lanka, Nepal | ~20% of India's SAM (UNVERIFIED) | **~$10M** |
| **South Asia ex-BD SAM** | | **~$60M** |
| **SOM, Year 3** | 0.3–0.8% of SAM | **~$0.2–0.5M ARR** |

### 12.3 Global English-speaking founders and SMB advisors

| Component | Assumption | Derived |
|---|---|---|
| SAM | ~1.5M founders, SMBs and advisors per year in English-speaking markets actively buying planning or forecasting tools (UNVERIFIED) × ~$300 per year (LivePlan $180–480, Brixx $240–720 [S48][S49]) | **~$450M** |
| SOM, Year 3 | 2,000–5,000 paying accounts × ~$300 | **~$0.6–1.5M ARR** |

### 12.4 Combined view

| Market | SAM | Year-3 SOM (ARR) | Role |
|---|---|---|---|
| Bangladesh | ~$13M | ~$0.46M | Home market, vertical templates, partners, design lab |
| South Asia ex-BD | ~$60M (soft) | ~$0.2–0.5M | Second market (India CA / bank-loan use case) |
| Global English | ~$450M (soft) | ~$0.6–1.5M | Revenue upside via AI-native / MCP positioning |
| **Total** | | **~$1.3–2.5M ARR** | |

**Honest read:**
- Bangladesh alone supports a **profitable niche business**, not a venture-scale one.
- The **global AI-native (MCP and BYO-Claude) positioning** is what could change the trajectory, because it is a distribution channel where Finio competes on product rather than geography.
- The Bangladesh-specific features (lakh/crore, Bangla voice, VAT presets, loan packs, hospital templates) are the **moat at home** and the **proof of "accountant-grade"** abroad.

---

## 13. Market-driven requirements for Finio V1 (what this research says must exist)

| # | Requirement | Why (evidence) |
|---|---|---|
| M1 | **Bank-loan / feasibility report pack:** DSCR, ICR, break-even, payback, NPV/IRR, working capital, loan amortisation, sensitivity. Bilingual PDF and Excel export | Core Bangladesh trigger is credit [S5]. The consultant anchor is ৳25–50K [S12] |
| M2 | **Vertical templates:** hospital / clinic, diagnostic centre, retail / SME trading, SaaS / startup, manufacturing (UNVERIFIED priority order beyond healthcare) | Healthcare base [S11]. Startup base [S4] |
| M3 | **BD localisation:** lakh/crore input and output, South Asian digit grouping, Bangla numerals option, DD/MM/YYYY, a July–June FY preset, BDT/USD with dated FX | [S1][S25] |
| M4 | **BD tax presets versioned by fiscal year:** 15% VAT, turnover tax, startup exemptions (FY27), corporate tax tiers, AIT / VDS | [S22][S24][S25] |
| M5 | **Bilingual UI and outputs** (independent UI language and report language) | [S15] (local tools sell Bangla) |
| M6 | **Bangla and English push-to-talk** via Sarvam or Soniox, with a confirm-before-apply diff and undo | [S31][S32] |
| M7 | **Advisor / multi-client workspace** with white-label output and client links | CA channel [S33]. Fathom model [S50] |
| M8 | **Two billing stacks:** BD (SSLCommerz, MFS, bank transfer, Mushak-6.3) and international (foreign entity with Stripe or Paddle) | [S17][S18][S19] |
| M9 | **PDPA-ready by design:** consent, DSAR, AI-processing consent, region choice, audit log, MCP permission scopes, BD-resident option planned before ~May 2027 | [S27][S28][S29] |
| M10 | **Investor-grade exports in USD and English** (three-statement, cap table, runway) | BD startups raise from foreign investors (99–100% foreign) [S2][S4] |
| M11 | **Expert-review marketplace (V1.1):** partner CA sign-off as a paid add-on | ProjectionHub hybrid [S13] |
| M12 | **Programme / fund portfolio view (V1.x):** for accelerators, Startup Bangladesh, BSIC, development programmes | [S4][S34] |

---

## 14. Risks, open questions and the UNVERIFIED list (next research actions)

### 14.1 Key risks

1. **Small Bangladesh market and low willingness to pay.** Mitigation: international from day one, annual prepay, the partner channel.
2. **Startup-funding winter in Bangladesh** ($6M in H1 2026) [S4]. Mitigation: lead with SMEs, lenders and the healthcare vertical in Bangladesh, and with founders globally.
3. **Payments friction:** no Stripe and no proven MFS auto-debit [S17][S21]. Mitigation: annual plans, card tokenization, a foreign entity.
4. **Regulatory uncertainty:** PDPA gazette text, adequacy list, BD-resident copy for restricted data [S27][S28]. Mitigation: hosting abstraction and legal review in Q4 2026 / Q1 2027.
5. **Tax regime changes every June.** Mitigation: versioned tax presets and an annual content update process.
6. **Bangla voice accuracy on numbers and dialects** [S31]. Mitigation: a normaliser, confirmation UX and a Finio evaluation set.
7. **Consultants see Finio as a threat.** Mitigation: position Finio as their productivity tool, with a revenue share.
8. **Brand name "Finio" collisions** (domains, trademarks, existing fintech brands). **Not checked this session (UNVERIFIED).** Run a trademark and domain search before public launch.

### 14.2 UNVERIFIED items to close in the next research run (search budget exhausted this session)

| # | Item | Suggested source |
|---|---|---|
| U1 | Actual BD consultant price list for bank-loan project reports and hospital feasibility studies | 10 phone or email quotes (CA firms, LightCastle, project-profile shops). e-GP award values |
| U2 | Gazetted English / Bangla text of PDPA No. 63 of 2026: transfer rules, breach timeline, CDO, commencement | bdlaws.minlaw.gov.bd, dpp.gov.bd |
| U3 | NBR primary text on 15% VAT for software / SaaS (Finance Ordinance 2025) and non-resident digital-service registration | nbr.gov.bd SROs and Finance Act |
| U4 | Final passage of FY27 startup VAT / turnover-tax relief, and the "startup" definition | Finance Act 2026 gazette |
| U5 | bKash merchant-initiated recurring (agreement) capability and fees | bKash merchant team, developer.bka.sh |
| U6 | Paddle onboarding for Bangladesh-based sellers. Lemon Squeezy / FastSpring alternatives | Paddle sales |
| U7 | DGHS 2025–26 count of registered private hospitals, clinics and diagnostic centres. Pipeline of new hospital projects | DGHS Health Bulletin, MIS |
| U8 | Current counts of scheduled banks and NBFIs (after the merger) | Bangladesh Bank list |
| U9 | India DPIIT-recognised startup count, GST-registered base, number of CA firms. India CMA-report tool pricing | DPIIT, GSTN, ICAI |
| U10 | Bangla UI usage and social-channel stats for BD SMEs (Facebook / YouTube / WhatsApp penetration among SME owners) | DataReportal 2026 Bangladesh, BTRC |
| U11 | Bangladesh Bank rules on banks' use of offshore cloud / SaaS (outsourcing and ICT security guidelines) | Bangladesh Bank ICT Security Guideline (latest) |
| U12 | Corporate income-tax rates FY2026-27 for presets | Finance Act 2026 |
| U13 | Qualitative WTP: 20 customer interviews (5 founders, 5 SMEs, 4 hospital promoters, 4 CA firms, 2 bank SME heads) with a Van Westendorp price test | Primary research |

---

## 15. Source register (all accessed 2026-10-20)

| ID | Source | URL |
|---|---|---|
| S1 | Bangladesh Bank, exchange rate sheet (19 Oct 2026, WAR ৳123.65) | https://www.bb.org.bd/en/index.php/econdata/exchangerate |
| S2 | The Financial Express, "Startups fetch $124m in 2025" (LightCastle data) | https://thefinancialexpress.com.bd/trade/startups-fetch-124m-in-2025 |
| S3 | LightCastle Partners, Bangladesh startup investments H1 2026 | https://lightcastlepartners.com/insights/2026/07/bangladesh-startup-investments-2026/ |
| S4 | Startup Bangladesh / LightCastle report, as covered by Dhaka Tribune: "Bangladesh startup funding craters 95% to $6m in H1'2026" | https://www.dhakatribune.com/amp/business/416169/report-bangladesh-startup-funding-craters-95%25-to |
| S5 | The Financial Express, "CMSME lending rises 12pc in Q2 FY26", plus the BB 27% target and Q4 2024 borrower count (search summary of FE / TBS) | https://thefinancialexpress.com.bd/trade/cmsme-lending-rises-12pc-in-q2-fy-26 ; https://thefinancialexpress.com.bd/economy/bb-sets-27pc-loan-target-for-cmsme-by-2029 |
| S6 | Future Startup, reading of FY2026-27 budget startup provisions (NPL 30.60% Dec 2025, tax/GDP 7.3%) | https://futurestartup.com/2026/06/30/the-new-budget-wants-to-take-startups-seriously-a-close-reading-of-the-fy2026-27-national-budgets-startup-provisions/ |
| S7 | Daily Star / Observer / Ittefaq coverage of bank mergers and NBFI liquidations (search summary) | https://online.thedailystar.net/node/4074251 ; https://en.ittefaq.com.bd/13384/bb-plans-five-bank-merger-by-november |
| S8 | The Financial Express, "New entity registration with RJSC up 25pc in FY26" | https://thefinancialexpress.com.bd/trade/new-entity-registration-with-rjsc-up-25pc-in-fy26 |
| S9 | UNB / FE / TBS on the BBS Economic Census 2024 (11,702,792 units; size split) | https://unb.com.bd/category/bangladesh/economic-census-2024-report-released-economic-units-grew-nearly-50-in-a-decade/183102 ; https://thefinancialexpress.com.bd/economy/total-number-of-economic-units-stand-at-11877364 |
| S10 | The Financial Express op-ed, "The myth of 300,000 registered entities with RJSC" | https://thefinancialexpress.com.bd/opinions/the-myth-of-300000-registered-entities-with-rjsc |
| S11 | Dhaka Tribune, "Private healthcare facilities growing in number" (5 Jul 2021) | https://www.dhakatribune.com/bangladesh/health/251564/private-healthcare-facilities-growing-in-number |
| S12 | Eicra, Business plan writing services (BDT 24,999 / 49,999) | https://www.eicra.com/business-plans |
| S13 | ProjectionHub, pricing | https://www.projectionhub.com/pricing |
| S14 | Tally Solutions, "Total cost of TallyPrime in India" (updated 13 Jul 2026) | https://tallysolutions.com/business-guides/tallyprime-total-cost-of-ownership-india/ |
| S15 | Ambala IT (Tallyboi), "Top 10 accounting software in Bangladesh 2026" (vendor-authored) | https://ambalait.com/blogs/top-10-accounting-software-in-bangladesh-why-local-solutions-beat-global-giants-in-2026 |
| S16 | Zoho Books pricing (global and India) | https://www.zoho.com/books/pricing/ ; https://www.zoho.com/in/books/pricing/ |
| S17 | Stripe, global availability | https://stripe.com/global |
| S18 | Paddle, supported countries and locales | https://developer.paddle.com/concepts/sell/supported-countries-locales |
| S19 | SSLCommerz, pricing | https://www.sslcommerz.com/pricing/ |
| S20 | SSLCommerz, home (methods, tokenization, 17,973 businesses) | https://www.sslcommerz.com/ |
| S21 | bKash, Tokenized Checkout terms (via search summary; page 403 on fetch) plus community libraries | https://www.bkash.com/page/tokenized_checkout ; https://docs.rs/crate/bkash-rs/latest/source/README.md |
| S22 | Kintsugi, Bangladesh VAT guide 2026 (secondary) | https://trykintsugi.com/sales-tax-guides/apac/bangladesh |
| S23 | Rakib Hassan, "VAT on software services Bangladesh: 2026 SaaS compliance guide" (13 Jul 2026, secondary) | https://rakibhassan.eu/vat-on-software-services-bangladesh/ |
| S24 | Dhaka Tribune, "Budget FY27 bets on AI with Tk500cr innovation fund" and "Budget proposes major VAT relief for startups" | https://www.dhakatribune.com/amp/business/412366/budget-fy27-govt-unveils-tk500cr-ai-and-startup ; https://www.dhakatribune.com/business/412346/budget-proposes-major-vat-relief-for-startups |
| S25 | Future Startup, close reading of FY2026-27 budget startup provisions (30 Jun 2026) | https://futurestartup.com/2026/06/30/the-new-budget-wants-to-take-startups-seriously-a-close-reading-of-the-fy2026-27-national-budgets-startup-provisions/ |
| S26 | The Daily Star, "Budget FY27: Who stands to win and lose from tax changes" (11 Jun 2026) | https://www.thedailystar.net/business/bangladesh-budget-2026-27/news/budget-fy27-who-stands-win-and-lose-tax-changes-4195716 |
| S27 | BD-SCL, "Personal Data Protection Ordinance 2025 compliance" (localisation, fines, Ord. 61 gazetted 6 Nov 2025, 18-month window) | https://bd-scl.com/insights/personal-data-protection-ordinance-2025-compliance.html |
| S28 | Digital Policy Alert, PDP (Amendment) Ordinance 2026, No. 23 (5 Feb 2026) | https://digitalpolicyalert.org/event/38601-president-implemented-personal-data-protection-amendment-ordinance-2026-ordinance-no-23-of-2026 ; https://digitalpolicyalert.org/change/18757-personal-data-protection-amendment-ordinance-2026-ordinance-no-23-of-2026 |
| S29 | ConsentStack, Bangladesh PDPA 2026 summary (effective 10 Apr 2026) | https://www.consentstack.io/regulations/bd-pdpo |
| S30 | Securiti, "Overview of Bangladesh's Personal Data Protection Act, 2026" (Law 63 of 2026; via search summary, page 403 on fetch) | https://securiti.ai/bangladesh-personal-data-protection-act-overview/ |
| S31 | Riverborn, Bangla STT benchmark results (Sep 2026) | https://huggingface.co/datasets/riverborn/bangla-stt-benchmark-results ; https://github.com/riverbornai/bangla-speech-to-text-benchmark/releases/tag/v1.0.0 |
| S32 | AWS, Amazon Transcribe supported languages | https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html |
| S33 | The Daily Star / FE, ICAB vs ICMAB statements (259 CA firms, 613 practising CAs) | https://www.thedailystar.net/business/news/icab-icmab-lock-horns-over-audit-capacity-roles-3921196 ; https://thefinancialexpress.com.bd/trade/icab-refutes-misinformation-made-by-icmab-audit-profession |
| S34 | BSS / Observer, Startup Bangladesh portfolio of 36 startups (~Tk 109 crore), June 2026 | https://www.bssnews.net/js-session/393938/ ; https://observerbd.com/news/578830 |
| S35 | The Financial Express, MFS accounts at 239.3M (Jan 2025); Daily Star on Nagad 2026 | https://thefinancialexpress.com.bd/economy/bangladesh-mfs-accounts-surge-by-20-million-in-a-year-transactions-up-32pc |
| S36 | The Financial Express, "From cash to cards: e-commerce shift gathers pace" (card base June 2026) | https://thefinancialexpress.com.bd/trade/from-cash-to-cards-e-commerce-shift-gathers-pace |
| S37 | Dhaka Tribune, Dhaka healthcare facilities (827 hospitals and clinics, 1,544 diagnostic centres) | https://www.dhakatribune.com/bangladesh/health/413765/not-just-ad-din-dhaka%E2%80%99s-healthcare-death-traps |
| S38 | LightCastle, agreement with International Hospital Group; BPPA / CPTU tenders | https://lightcastlepartners.com/news/lightcastle-signs-agreement-with-international-hospital-group-to-assess-the-health-sector-of-bangladesh/ ; https://bangla.bppa.gov.bd/advertisement-services/details-7082.html |
| S39 | Observer (Oct 2025), 62 scheduled banks | https://observerbd.com/news/547673 |
| S40 | Dhaka Tribune (as S4) | see S4 |
| S41 | The Financial Express, "Steady new business reg reflects resilience" | https://thefinancialexpress.com.bd/economy/steady-new-business-reg-reflects-resilience-amid-political-shifts |
| S42 | BenarNews, unlicensed hospitals closed (2024) | https://www.benarnews.org/english/news/bengali/hospitals-closed-02012024134822.html |
| S43 | Clutch, business plan writing services in Bangladesh | https://clutch.co/bd/writing-services/business-plan |
| S44 | Startup India portal (600K community; page updated 14 Sep 2026) | https://www.startupindia.gov.in/ |
| S45 | HisabPlus blog (vendor) | https://hisabplus.com/Blog/accounting-software-for-small-business-bangladesh |
| S46 | IceHrm / Acciyo / Techland, HR software prices in BD (vendor / secondary) | https://icehrm.com/blog/top-hr-software-for-companies-in-bangladesh/ ; https://www.acciyo.com/hr-software-price-in-bangladesh/ |
| S47 | BPPA tender notice (industrial nagar feasibility; 12 months) | https://www.bppa.gov.bd/advertisement-services/details-7555.html |
| S48 | LivePlan, pricing | https://www.liveplan.com/pricing |
| S49 | Brixx, pricing | https://brixx.com/pricing/ |
| S50 | Fathom, pricing | https://www.fathomhq.com/pricing |
| S51 | Causal, pricing page (now part of Lucanet) | https://www.causal.app/pricing |
| S52 | TBS, "Bangladesh Bank issues clarification on online payments through international cards" ($300 per transaction, 2020) | https://www.tbsnews.net/node/135475 |
| S53 | Moneybag, "Payment gateway for digital services and SaaS in Bangladesh" (vendor) | https://moneybag.com.bd/payment-gateway-for-digital-services-and-saas-in-bangladesh/ |
| S54 | Dhaka Tribune, "Government approves Personal Data Protection Ordinance, 2025" (9 Oct 2025) | https://www.dhakatribune.com/bangladesh/393590/bangladesh-government-approves-personal-data |
| S55 | SSRN, Azam, "Governance-capacity assessment of the 2025 ordinances and 2026 acts"; Greenleaf and Al Razi critique | https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7436740 ; https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7241378 |
| S56 | Sarvam AI, pricing docs and Bengali STT page | https://docs.sarvam.ai/api-reference-docs/pricing ; https://www.sarvam.ai/apis/speech-to-text/bengali |
| S57 | arXiv, Bengali long-form ASR / diarization studies (2026) | https://arxiv.org/pdf/2603.03158 ; https://arxiv.org/pdf/2605.08214 |
