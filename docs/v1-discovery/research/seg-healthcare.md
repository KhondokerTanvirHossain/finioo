# Segment research: hospital, clinic, diagnostic centre and pharmacy business models, and the Finio "Healthcare Provider" template

**Role:** healthcare finance and hospital feasibility (project finance, South Asia)
**Prepared:** 2026-10-20, for the Finio V1 discovery (BetterHealth / Celloscope Limited)
**Scope:** how provider business models and feasibility studies are built in Bangladesh and India; benchmarks from listed operators; financing, tax and regulation in Bangladesh; existing tools and consultants; a full template specification for Finio; what carries over to other industries.

---

## 0. How to read this report

**Verification tags**, used for every factual claim:

| Tag | Meaning |
|---|---|
| **[V]** | I opened the primary or near-primary document or page on 2026-10-20 and read the figure there. |
| **[S]** | The figure comes from a search-engine summary of the cited page. The URL is real, but I did not open the full page (the publisher blocked it with a 403/404 or bot wall, or time ran out). Treat it as likely but re-check it. |
| **UNVERIFIED** | Practitioner knowledge or my own estimate, with no source found this session. It must be validated before it ships as a default. |

Source IDs (S1, S2 and so on) point to the source register in Section 12. **The access date for every source is 2026-10-20.**

**FX used for conversions** (Bangladesh Bank, effective 19-Oct-2026) [V, S26]: **USD 1 = BDT 123.65** (WAR), **INR 1 = BDT 1.30**, EUR 1 = BDT 139.0.

**Research limitation:** the session's web-search budget ran out partway through. Some items stay UNVERIFIED that more searches could probably have closed, mainly DGHS licence fee tables, the VAT First Schedule wording for hospital services, and medical-equipment import-duty concessions. They are listed in Section 11 ("Open verification list").

---

## 1. Executive summary (for the Finio product team)

1. **Every healthcare provider model, from a 30-bed clinic to a 1,000-bed tertiary hospital, rests on one driver chain: capacity × utilization × yield.** For hospitals that is *operational beds × occupancy × ARPOB*, with ALOS turning occupied bed-days into admissions. For OPD it is *rooms × sessions × patients*. For diagnostics it is *machines × tests/day × price*. Listed Indian chains report exactly these KPIs every quarter: occupancy 60-75%, ARPOB ₹39k-₹78k per day (≈ BDT 51k-101k), ALOS about 4 days, EBITDA margin 18-25% [V: S4, S5, S6, S7]. Finio's template should be built on this chain rather than on top-down revenue growth rates, which the PoC uses.
2. **The PoC has none of the provider mechanics.** A grep of `healthbuddy-calculator/lib` finds no occupancy, beds, depreciation, DSCR, IRR or minimum-tax logic. The PoC models a HealthTech SaaS, not a hospital. A hospital promoter or bank cannot use it today.
3. **What a bank needs** (Bangladesh or India) is a fixed artefact: cost of project and means of finance, construction schedule with interest during construction, a 10-year projection, DSCR by year, break-even occupancy, IRR/NPV/payback, and sensitivity. The template has to produce that "bank pack" in one click. Real Bangladesh data point: IFC's loan to **Labaid Cardiac & General Hospital** (100 beds, Uttara) was **USD 13.4m total project cost, about 60:40 debt:equity, 10-year tenor including 3-year grace** [V, S16].
4. **Bangladesh tax mechanics materially change hospital economics and must be first-class in the engine:**
   - Corporate tax is 27.5% for non-listed companies (25% if all transactions go through banks) [V, S19].
   - **A minimum tax of 1% of gross receipts applies even in loss years** [V, S19]. In my illustrative 250-bed model it is the binding tax for seven of ten years.
   - Losses carry forward 6 years and unabsorbed depreciation indefinitely [V, S20].
   - Tax depreciation runs at 5% for buildings, 10% for machinery and 25% for computers [V, S20]. It differs from book depreciation, so deferred tax is needed.
   - No currently effective hospital tax holiday was confirmed. The 2021 proposal of a 10-year break for 200/250-bed hospitals outside Dhaka/Ctg/Gazipur/Narayanganj could not be confirmed as enacted [V, S23; UNVERIFIED status].
5. **The cost of money in Bangladesh is high and must be modelled explicitly.** Policy rate 10%, held in the July-December 2026 MPS [S, S24]. All-bank weighted-average lending rate 11.86% and NBFI rate 13.75% in June 2026 [V, S25]. Inflation 9.4% in May 2026 [S, S24]. Taka at 123.65/USD [V, S26]. Imported equipment is a large share of capex, so FX on capex and on foreign-currency loans is a core sensitivity.
6. **Ramp-up risk is the single biggest feasibility risk, and bankers know it.** CRISIL's rating view: greenfield hospitals reach operating breakeven in 3-4 years, and early losses can strain debt metrics for 2-3 years, so beds are commissioned in phases [S, S11]. The best operators do it faster: Medanta in the first full year, GPT/ILS Howrah within 8 months [V, S6, S7]. Some are slower: GPT Raipur ran at **12.35% occupancy in year 1** [V, S7]. Evercare Dhaka's in-patient and out-patient footfall came in **30% and 22% below investment-case expectations** [S, S15]. Finio needs (a) ramp curves as first-class objects, (b) a "demand haircut" scenario by default, and (c) DSCR stress in years 1-4.
7. **The Bangladesh demand context is strong but almost entirely self-pay.**
   - Out-of-pocket spending is 68.5% (NHA 2020), about 73% (DCCI, 2025) or 79.3% (World Bank, 2023), depending on source [S/V, S29, S31].
   - Health insurance covers about 2.5% of the population [V, S29].
   - About USD 5bn a year leaves the country for treatment abroad, and **about 482,000 Bangladeshis were treated in India in 2024** [V, S29].
   - Payer-mix and receivable-days logic must default to cash-heavy for Bangladesh and insurer/TPA/scheme-heavy for India.
8. **Doctor engagement model changes the cost structure.** Medanta mostly salaries its doctors: employee cost ≈ 24.9% of revenue, other expenses ≈ 31.7% [V, S6]. Fortis and GPT mostly pay fee-for-service: employee cost 15.9% and 17.6%, other expenses (which include professional fees) 40.5% and 44.8% [V, S4, S7]. The template must let the user pick salaried, fee-for-service (% share), retainer plus incentive, or a minimum guarantee per specialty. Otherwise two hospitals with identical economics will look very different.
9. **Existing alternatives are Excel templates, consultants and US-only hospital FP&A suites.**
   - Excel templates such as eFinancialModels' hospital models (prices not verified).
   - Consultants: LightCastle (Bangladesh), Alinea, Big-4. One donor co-funded a bankable feasibility study for a 400-bed Dhaka teaching hospital with **EUR 323,860** [V, S17].
   - Enterprise hospital FP&A suites (Strata's StrataJazz/Axiom, US-centric, AI analytics announced in March 2026 [S, S42]).

   **Nobody serves a Bangladeshi or Indian promoter group, bank credit officer or hospital CFO with a guided, benchmark-backed, AI-operable model that outputs a bank-ready feasibility pack in BDT with local tax rules.** That gap is Finio's wedge in this vertical.
10. **The template generalizes.** Capacity × utilization × yield, phased commissioning, staffing by ratio, capex and depreciation (book vs tax), debt with grace and IDC, minimum tax, payer-specific receivables, DSCR/IRR/NPV and benchmark guardrails form a reusable "asset-heavy operating business" engine. It also covers hotels (rooms × occupancy × ADR, the direct analogue of beds × occupancy × ARPOB), schools, manufacturing, restaurants and retail. Section 10 maps it.

---

## 2. Who uses a healthcare provider model, and why (personas for Finio)

| Persona | Typical Bangladesh example | Job to be done | Horizon / granularity | Must-have outputs |
|---|---|---|---|---|
| **Promoter group building a hospital** | Doctors pooling equity with a business family for a 100-250 bed hospital in a divisional city | "Is this viable? How much equity do we need? What do we tell the bank?" | 10-15 years, annual (monthly in years 1-3) | Cost of project & means of finance, ramp, IRR, DSCR, break-even occupancy, bank pack |
| **Bank / NBFI credit officer** | Term-loan desk at a private commercial or Islamic bank | Test the promoter's numbers; stress DSCR; fit to credit-risk grading | Loan tenor (7-12 yr) | DSCR table, sensitivity, security cover, covenant checks |
| **DFI / PE investor** | IFC, BII, TPG Rise/Evercare-type investors | Underwrite growth or acquisition; compare to India comps | 5-7 yr hold | Equity IRR, MOIC, EV/EBITDA exit, per-hospital KPIs |
| **Hospital CFO / CEO (operating)** | 400-bed Dhaka tertiary hospital | Annual budget, monthly MIS, plan-vs-actual, new service-line cases (cath lab, IVF, oncology) | Monthly, 12-36 months | Departmental P&L, KPI dashboard, variance, capex appraisal |
| **Diagnostic-chain operator** | Multi-branch lab + imaging chain | Branch rollout, machine purchase/lease vs reagent rental | Monthly, per branch | Branch P&L, test-mix margin, payback per machine |
| **Pharmacy owner / chain** | Model pharmacy or hospital outpatient pharmacy | Store economics, inventory, credit | Monthly | GM by category, inventory days, store payback |
| **Government / PPP adviser** | PPP Authority transaction adviser | Viability-gap funding, availability payments | Concession term (15-30 yr) | Project IRR, VGF need, risk allocation |
| **BetterHealth itself** | Selling SaaS to hospitals | Size the customer's economics for the sales pitch | n/a | Shareable "your hospital's numbers" view |

**Design implication:** one template, three **modes**: *Feasibility* (greenfield/brownfield), *Operating Budget & MIS*, *Transaction/Valuation*. They share a driver schema and differ in time granularity and in which outputs are shown.

---

## 3. Market context: Bangladesh (with India as reference)

| Indicator | Value | Source / status |
|---|---|---|
| Bangladesh healthcare market (hospitals, diagnostics, devices, pharma) | ~USD 14bn (2025) → ~USD 23bn by 2030-33 | DCCI seminar keynote, United Hospital MD, Dec-2025 [V, S29]. Industry estimate, not official |
| Private-sector share of service delivery | ~60% | [V, S29] |
| Spend on treatment abroad | ~USD 4-5bn/yr; ~482,000 Bangladeshis treated in India in 2024; ~52% of Indian medical visas go to Bangladeshis | [V, S29] |
| Out-of-pocket share of health spending | 68.5% (BNHA 2020); ~73% (DCCI 2025); 74% (WHO 2020); 79.3% (World Bank 2023) | [S/V, S29, S31]. Use 70-75% as the planning value and show the range |
| Health-insurance coverage | ~2.5% of population; insurance penetration ~0.5% of GDP; no stand-alone health insurer | [V, S29, S30] |
| Catastrophic spending | Health spending pushed 6.3m people below the poverty line (2022, BIDS) | [V, S30] |
| Registered private hospitals/clinics | 5,054 (end-2019) or 5,321 (D4I, 2021) | [S, S32, S49]. No current DGHS figure found |
| Registered diagnostic centres | 9,529 (end-2019) | [S, S32] |
| Hospital beds | Private 91,537 vs public 54,660 (2019); a BBS pre-pandemic survey counted 105,183 private vs 52,807 government | [S, S32] |
| Health workforce | ~85,000 nurses (2023); doctor:nurse ≈ 1:0.75 vs WHO 1:3; only ~18% of required nurses employed | [S, S34] |
| JCI-accredited hospitals | Evercare Dhaka (claims first), United Hospital (Aug-2023) | [V, S14, S48] |
| Operating context for 2026 | Policy rate 10%, inflation 9.4% (May-26), private credit growth ~5% | [S, S24] |

**India reference (for benchmarks):** ICRA's sample of listed hospitals ran at 63.5% occupancy in FY2025, with FY2026 guided at 62-64% and an operating margin of 22-24% [S, S9]. ICRA's July 2026 update keeps the outlook Positive with **13-15% revenue growth and a 6-8% ARPOB rise in FY2027** [S, S8]. CRISIL sees capex of Rs 12,500-13,000 crore a year in FY25-26, with about 50% of additions greenfield [V, S10].

**Why India comps matter for Bangladesh:** Bangladeshi promoters and banks benchmark against Kolkata, Chennai and Delhi hospitals because that is where patients go. GPT Healthcare (ILS Hospitals, Kolkata) says **Bangladeshi patients historically contributed up to 10% of its revenue** [V, S7]. Reverse leakage (the "keep patients at home" thesis) is the standard demand argument in a Bangladesh hospital feasibility study.

---

## 4. Operating benchmarks from listed and known operators

### 4.1 Hospital KPI table (latest reported)

| Operator (period) | Operational beds | Occupancy | ARPOB / day | ARPOB in BDT (×1.30) | ALOS | Hospital EBITDA margin | Source |
|---|---|---|---|---|---|---|---|
| **Apollo Hospitals** (Q1 FY27, Apr-Jun 2026) | ~8,352 (secondary) | ~70% (vs 65% YoY) | not disclosed in sources read | n/a | n/a | Healthcare services 24% | [V, S1; S, S2] |
| **Max Healthcare** (Q4 FY26) | ~6,000 (network) | >75% | ₹77,900 | ~101,300 | Temporarily higher (not quantified) | 26.8% (network) | [S, S3] |
| **Fortis** (Q1 FY27) | 4,940 (24 hospitals, PL table) | 69% | ₹74.3k (PL calc) / ₹2.71 cr p.a. | ~96,600 | n/a | 21.5% (hospital) | [V, S4] |
| **Narayana Health – India** (Q1 FY27) | 5,461 India operational | n/a in sources | ₹52.6k (₹19.2 mn p.a.) | ~68,400 | **4.3 days** (target 3.9-4.0) | ~23-24% | [V, S5] |
| **Medanta / Global Health** (FY26) | ~3,737 capacity | 61.6% | ₹66,550 | ~86,500 | n/a | 20.8% | [V, S6] |
| **GPT Healthcare / ILS** (FY26), Eastern India mid-market | 719 (5 hospitals) | 45.9% overall; 55.9% ex-new unit | ₹39,243 | ~51,000 | n/a | 18.8% (23.1% ex-new unit) | [V, S7] |
| **Square Hospitals, Dhaka** (FY24) | 400 | not disclosed | Implied: Tk 42,300 per *available* bed-day; ~Tk 56k-60k per occupied bed-day at 70-75% occupancy (my calculation; occupancy UNVERIFIED) | n/a | n/a | Net margin 7.6% (PAT Tk 46.87 cr on revenue Tk 618 cr) | [V, S13] |
| **Evercare Dhaka** | 425 beds, JCI | n/a | n/a | n/a | n/a | n/a | [V, S14] |

**Fortis, by hospital margin bucket (Q1 FY27)** [V, S4]. This is the clearest public evidence that occupancy and ARPOB drive hospital margin:

| EBITDA margin bucket | # hospitals | Revenue share | Operational beds | ARPOB (₹ mn p.a.) | Occupancy |
|---|---|---|---|---|---|
| >20% | 14 | 70.3% | 3,212 | 27.1 | 74% |
| 15-20% | 4 | 18.0% | 809 | 31.9 | 66% |
| 10-15% | 2 | 4.1% | 331 | 20.8 | 54% |
| <10% | 4 | 6.4% | 588 | 19.3 | 54% |

**GPT Healthcare, per hospital (FY26)** [V, S7]. Mid-market Eastern India, the closest public comparator to a Bangladeshi divisional-city hospital:

| Hospital (commissioned) | Beds | FY26 revenue (₹ cr) | Occupancy | ARPOB (₹) |
|---|---|---|---|---|
| Dum Dum (2000) | 85 | 79.8 | 62.4% | 41,227 |
| Salt Lake (2011) | 205 | 138.9 | 51.5% | 36,029 |
| Agartala (2013) | 155 | 159.7 | 66.2% | 42,684 |
| Howrah (2019) | 116 | 66.0 | 43.6% | 35,767 |
| Raipur (May-2025) | 158 | 27.7 | **12.35%** (Q4: 14.26%) | 42,440 |

GPT states its own strategy as: "Secure over 90% revenue from cash and insured patients", "industry-fastest break-even (8-10 months)", and "**capex per bed at ₹7-8 Mn**" [V, S7].

> **Definition warning for Finio:** in Indian investor reporting, ARPOB = *total hospital revenue (IP + OP) ÷ occupied bed-days*. It is not room tariff. Finio must store the definition with each benchmark, or users will compare a room rate against an all-in ARPOB.

### 4.2 Cost structure (% of revenue)

| Line | Fortis Q1 FY27 | Narayana Q1 FY27 (consolidated, incl. UK/Cayman) | Medanta FY26 | GPT FY26 | Notes |
|---|---|---|---|---|---|
| Material / consumables / pharmacy COGS | 22.5% | 19.2% | 22.6% | 18.8% | [V, S4-S7] |
| Employee cost | 15.9% | 27.0% | 24.9% | 17.6% | Medanta salaries most doctors; Fortis/GPT pay fees |
| Other expenses (incl. professional/doctor fees, utilities, maintenance, admin) | 40.5% | 36.3% | 31.7% | 44.8% | Doctor fees sit here at Fortis/GPT |
| **EBITDA** | **21.1%** | **17.5%** | **20.8%** | **18.8%** | |
| Depreciation | 4.8% | 5.8% | 5.0% | 5.7% | |
| Finance cost | 3.2% | 3.2% | n/a | 1.7% | |

**Other operating data points worth encoding:**
- Fortis receives a **3% management fee on revenue** under its Gleneagles O&M contracts, a benchmark for "managed hospital" deals [V, S4].
- Fortis reinvests about 50% of annual EBITDA in brownfield beds [V, S4].
- Narayana's clinics produce about 30% of hospital OPD footfall, the feeder-network effect [V, S5].
- Medanta FY26 payer mix: **cash + international 56%, TPA/insurance 25%, government schemes (CGHS/ECHS) 11%, PSU & corporates 5%, others 3%** [V, S6].
- Medanta FY26 specialty mix: cardiac 21%, cancer 14%, neuro 11%, digestive/hepatobiliary 11%, kidney & urology 8%, ortho 6%, internal medicine 6%, liver transplant 3%, others 20% [V, S6].

### 4.3 Ramp-up and breakeven of new hospitals (the most important feasibility assumption)

| Evidence | What happened | Source |
|---|---|---|
| CRISIL rating view (Global Health Patliputra) | Greenfield hospitals break even at operating level within **3-4 years**; gestation losses plus high debt strain coverage in years 1-3; mitigated by phased bed commissioning | [S, S11] |
| Medanta Lucknow (FY21), Patna (FY23) | Breakeven in first full operating year | [V, S6] |
| Medanta Noida | Commercialised Sep-2025 with 300 beds → 433 operational by Q1 FY27 (scope 550); EBITDA breakeven expected Q2 FY27 (~12 months); brownfield beds accretive in 6-9 months | [V, S6] |
| GPT Howrah (116 beds) | EBITDA breakeven within 8 months | [V, S7] |
| GPT Raipur (158 beds) | Occupancy 12.35% in year 1, ~17% in Q1 FY27; FY26 EBITDA –₹13.8 cr; breakeven targeted around month 20 | [V, S7; S for month-20 target] |
| Fortis Manesar / Greater Noida | Manesar 187 beds at ~60% occupancy; Greater Noida at 10% EBITDA margin, targeting mid-teens by FY27-end | [V, S4] |
| Apollo new hospitals | EBITDA loss ₹38 cr in Q1 FY27 | [V, S1] |
| Evercare Dhaka (BII post-investment) | IP and OP footfall came in **30% and 22% below** expectations at investment (attributed mainly to Chattogram facility delays from COVID) | [S, S15] |

**Default ramp curves for Finio** (occupancy on *operational* beds). These are my synthesis of the evidence above, UNVERIFIED as a statistical norm:

| Year from commissioning | Conservative (bank case) | Base | Strong-brand operator |
|---|---|---|---|
| Y1 | 20-30% | 35% | 45-55% |
| Y2 | 40% | 55% | 65% |
| Y3 | 55% | 65% | 72% |
| Y4 | 62% | 72% | 75% |
| Y5+ (steady state) | 65-70% | 75% | 78-80% |

Rules: never default steady-state occupancy above 80-85%. Re-ramp each newly commissioned bed tranche: blended occupancy falls when beds are added, as Medanta's flat 60-62% shows across three years of additions [V, S6].

---

## 5. How a hospital feasibility model is actually built (driver tree)

### 5.1 Capacity layer

- **Bed categories** (each has its own count, tariff, occupancy and nursing ratio): general ward, semi-private, private cabin (single/deluxe/VIP suite), HDU, ICU (medical/surgical), CCU, NICU, PICU, isolation, labour/delivery (LDR), day-care beds, dialysis stations, emergency observation beds.
- **Licensed vs built vs operational vs census beds.** The DGHS licence category depends on bed capacity [S, S33]. Feasibility uses *operational* beds per period and commissioning phases (e.g., 150 → 250).
- **OT complex:** number of OTs × hours/day × days/year × utilisation ÷ (average case duration + turnaround) = surgery capacity. Cath labs, endoscopy suites and IVF labs are treated the same way.
- **OPD:** consult rooms × sessions/day × patients/session × days. Specialty clinic schedules are often visiting-consultant based in Bangladesh.
- **Diagnostics:** per modality (lab analyser, X-ray, USG, CT, MRI, mammography, echo, ECG, endoscopy, cath): capacity/day × utilisation.
- **Emergency:** visits/day, admission conversion.

### 5.2 Volume layer

```
Occupied bed-days (OBD)  = Σ_category  operational_beds × days × occupancy
IP admissions            = OBD ÷ ALOS                      (by category or blended)
Surgeries                = IP admissions × surgical_share + day-care cases
OPD visits               = capacity × utilisation   OR  catchment population × visit rate × market share
OPD → IP conversion      = admissions from OPD ÷ OPD visits         (UNVERIFIED default 2-5%)
Diagnostics volume       = OPD visits × tests/visit + IP admissions × tests/admission + walk-in/referral
Pharmacy                 = IP drugs/consumables per OBD + OP pharmacy attach × OPD visits × basket
```

Two cross-checks to run on every model:
- **Top-down:** ARPOB × OBD should reconcile to the sum of departmental revenue within ±5%.
- **Catchment:** implied admissions ÷ (catchment population × hospitalisation rate) gives an implied market share. Flag it above about 15-20% for a new entrant (UNVERIFIED rule of thumb).

### 5.3 Price / yield layer

- **Room/bed tariff** per category, plus **packages** (normal delivery, C-section, CABG, angioplasty, TKR, cataract and so on) priced as bundles.
- **Professional fees:** consultant visit, surgeon, anaesthetist, ICU round fees. Billed separately in Bangladesh; private hospitals bill bed rent, oxygen, doctor rounds and medicines separately [S, S40].
- **Diagnostics price list** per test; in Bangladesh some tests (e.g., dengue) have government-capped prices [S, S41].
- **Pharmacy:** MRP-based billing; hospital margin = MRP – procurement cost. The retail commission from manufacturers is contested (the BCDA demanded a 25% increase in Oct-2025; 500,000 drug traders) [V, S37]. The exact current % is UNVERIFIED.
- **Payer realisation:** discount by payer (corporate contracts, insurer tariffs, government scheme rates, staff/poor-patient free beds). Bad debt % by payer.
- **Escalation:** price inflation per line (BD CPI 9.4% in May-26 [S, S24]; ICRA sees 6-8% ARPOB rise in India FY27 [S, S8]).

**Bangladesh price points found** (all dated, use only as sanity ranges):
- Private ICU bed above Tk 25,000/day (recent report).
- Government ICU about Tk 1,000/day.
- Neonatal ICU about Tk 6,000/day at one mid-tier hospital.
- Medium-standard private ICU about Tk 15,000/day excluding doctor, drug and test charges (older report).

All four are [S, S40]. A current Dhaka tariff survey is needed (UNVERIFIED).

### 5.4 Cost layer

| Cost block | Driver | Benchmark default (range) | Source / status |
|---|---|---|---|
| Medical consumables + drugs (COGS) | % of IP/pharmacy/diagnostic revenue | 19-23% of total revenue | [V, S4-S7] |
| Pharmacy COGS (if pharmacy is a separate profit centre) | % of pharmacy revenue | 75-85% | UNVERIFIED |
| Lab reagents | % of lab revenue, or per-test cost | 15-30% of lab revenue; imported reagents (BD imported USD 84.8m of lab reagents in 2024) give FX exposure | [S, S41]; % UNVERIFIED |
| Doctors, salaried | Headcount × grade salary | Medanta-type: employee cost ~25% of revenue | [V, S6] |
| Doctors, fee-for-service | % of professional-fee billing, or per-case fee | Consultant share 50% (routine) to 60-70% (specialised) of the professional fee in one illustrative source | [S, S38], low reliability |
| Doctors, retainer + incentive / minimum guarantee | Fixed monthly + % above threshold | n/a | Model as a formula |
| Nurses | Beds × nurse:bed ratio by unit × shift factor × leave reserve | India SIU: ward 1:3 (1:9 per shift), ICU 1:1 (1:3 per shift), +30% leave reserve; INC cited as 1:6 general ward, 1:1 ICU; BD "national standard" 1:4 (older) | [S, S34, S35] |
| Other clinical staff (technicians, pharmacists, OT/CSSD, physio) | Ratio per modality/OT/bed | UNVERIFIED | |
| Non-clinical staff (admin, billing, IT, security, housekeeping, F&B, laundry) | Ratio per bed, or outsourced contract | Total staff per bed in Indian tertiary care ~3-6; BD typically lower (UNVERIFIED) | UNVERIFIED |
| Salary on-costs (BD) | Festival bonuses (customarily two per year), provident fund, gratuity, group insurance, WPPF (5% of net profit where Labour Act applies) | UNVERIFIED whether WPPF applies to hospital companies; must be a toggle | UNVERIFIED |
| Utilities | Power (grid + diesel generator backup), medical gases, water, HVAC | 3-6% of revenue | UNVERIFIED |
| Repairs & maintenance / AMC/CMC | % of equipment cost after warranty | 5-8% of equipment cost per year | UNVERIFIED |
| Housekeeping, laundry, dietary, security (often outsourced) | Per bed per month or % revenue | n/a | UNVERIFIED |
| Marketing & patient acquisition | % revenue + launch budget | 2-4% steady; higher in launch | UNVERIFIED |
| Referral commissions (BD informal practice) | Reported 10-50% of test value to referring doctors | **Compliance flag: illegal/unethical; not tax-deductible ("bribes and kickbacks")** | [S, S36]; [V, S20] |
| Management/O&M fee (if third-party operated) | % revenue | 3% (Fortis–Gleneagles) | [V, S4] |
| Insurance, licences, accreditation (JCI/NABH-type) | Fixed annual | n/a | UNVERIFIED |
| Rent (if leased) | IFRS 16: right-of-use asset + lease liability | n/a | Accounting rule |

### 5.5 Capex layer

| Item | Driver | Benchmark | Source / status |
|---|---|---|---|
| Total capex per bed, India | Mixed greenfield/brownfield | ₹1.2 cr/bed (ICRA: ~Rs 40,000 cr for 34,000+ beds, FY26-30, my division) to ₹2.1-2.2 cr/bed (listed chains, incl. acquisitions); Apollo plan ₹6,100 cr for 3,512 beds ≈ ₹1.74 cr/bed | [S, S12] (divisions are mine) |
| Capex per bed, efficient mid-market India | Greenfield | ₹7-8 mn/bed (GPT) ≈ BDT 0.9-1.0 cr | [V, S7] |
| **Capex per bed, Bangladesh private (DFI-financed)** | Labaid Uttara: USD 13.4m / 100 beds | **≈ USD 134k ≈ BDT 1.66 cr per bed** | [V, S16] |
| Capex per bed, Bangladesh government | Nilphamari 1,000-bed specialised hospital, Tk 2,459.34 cr | ≈ Tk 2.46 cr/bed (incl. heavy equipment; foreign financed) | [S, S45] |
| Acquisition value per bed | Evercare Dhaka (then Apollo Dhaka): ~USD 118m / BDT 10bn for 425 beds | ≈ BDT 2.35 cr/bed at deal-time FX (operating asset incl. goodwill) | [S, S15] |
| Built-up area per bed | sq ft/bed | 600-1,200 sq ft per bed (India listed); 500-800 minimum (Delhi cost guide) | [S, S46], low reliability |
| Construction cost | per sq ft | ₹3,000 (Tier 2) to ₹7,000 (Tier 1) per sq ft; Delhi guide ₹2,500-8,500 | [S, S46]; BD rates UNVERIFIED |
| Capex split | Civil+MEP / medical equipment / IT / furniture / pre-op / contingency | Civil 35-45% + MEP 25-35% of construction; medical equipment 20-30% of project (US-oriented source) | [S, S46]; split UNVERIFIED for BD |
| Pre-operative expenses | Salaries during pre-opening, recruitment, training, licensing, launch marketing | 3-5% of project cost | UNVERIFIED |
| Interest during construction (IDC) | Drawdown schedule × rate | Computed, then capitalised | Mechanic |
| Contingency | % of hard cost | 5-10% | UNVERIFIED |
| Working-capital margin | Months of opex + receivables | Computed from WC schedule | Mechanic |
| Replacement capex | Equipment refresh cycle 7-10 yrs; maintenance capex % revenue | 2-4% of revenue | UNVERIFIED |

**Imported equipment and FX:** import cost layers are customs duty (HS-specific), regulatory duty, supplementary duty, VAT 15%, advance income tax (example 5%) and advance tax (7.5%) [V, S21]. Concessional duty for hospital equipment is UNVERIFIED. The taka has moved from about 85 per USD (2020, UNVERIFIED) to 123.65 [V, S26], so the model needs a currency field per capex line and an FX path.

### 5.6 Construction and commissioning timeline

- Typical phases: land acquisition and approvals (6-12 months), design (3-6), civil construction (18-30), MEP and fit-out (6-9, overlapping), equipment installation and commissioning (3-6), licensing and soft opening. UNVERIFIED norms. Fortis's FMRI 200-bed tower was waiting for its occupancy certificate after civil completion [V, S4], which illustrates the regulatory lag.
- Bed commissioning is phased: Medanta Noida opened 300 beds and reached 433 within about 10 months, with headroom to 550 [V, S6].

### 5.7 Depreciation: book vs tax (Bangladesh)

| Asset class | Book life (IFRS/IAS 16 policy; India Schedule II reference) | Bangladesh tax depreciation rate | Source |
|---|---|---|---|
| Hospital building (RCC) | 40-60 yrs (Sch II: 60 yrs RCC non-factory) | 5% | [S, S39]; [V, S20] |
| Medical/surgical equipment | 10-15 yrs (Sch II: 13 yrs imaging/diagnostic; 15 yrs other) | 10% (machinery & plant) | [S, S39]; [V, S20] |
| Furniture, fittings, office equipment | 8-10 yrs | 10% | [V, S20] |
| Computers / IT hardware | 3-5 yrs | 25% | [V, S20] |
| Software (local / foreign) | 3-5 yrs | 20% / 10% amortisation | [V, S20] |
| Motor vehicles / ambulances | 8 yrs | 10% (20% if on hire); cost capped at BDT 6m for tax | [V, S20] |
| Pre-commencement expenditure | n/a (expensed or capitalised per policy) | 20% amortisation | [V, S20] |

### 5.8 Tax and statutory (Bangladesh, FY2026-27 onward)

| Item | Rule | Source |
|---|---|---|
| Corporate income tax, non-listed company | 27.5%; 25% if all receipts/payments are by bank transfer | [V, S19, S22] |
| Listed company (IPO ≥10% of paid-up capital) | 22.5% (20% with bank-transaction condition) | [V, S19] |
| Listed (IPO <10%) | 25% (22.5% with condition) | [V, S19] |
| Private medical/dental colleges (relevant when a hospital has a teaching arm) | PwC: 5%; UNB budget article: "concessional 10%". **Conflict, verify** | [V, S19, S22] |
| **Minimum (turnover) tax** | **1% of gross receipts**, payable even if loss-making; reduced proportionally where exemptions apply; excess carried forward against later regular tax | [V, S19] |
| Loss carry-forward | 6 assessment years; unabsorbed depreciation indefinitely; no carry-back | [V, S20] |
| Non-deductible | Bribes/kickbacks, penalties; commissions to shareholder-directors | [V, S20] |
| CSR | Deductible up to 20% of income or BDT 120m; 10% rebate | [V, S20] |
| VAT | Standard 15%; exempt goods/services per First Schedule plus notifications. **Whether hospital, clinical and diagnostic services are exempt is UNVERIFIED** (widely understood to be exempt). If exempt, input VAT on purchases becomes a cost, not a credit | [V, S21]; exemption UNVERIFIED |
| Hospital tax holiday | 2021 budget-era proposal: 10-year holiday for 200-bed specialised / 250-bed general hospitals outside Dhaka, Chattogram, Gazipur, Narayanganj. Enactment/current status **UNVERIFIED** | [V, S23] |
| Withholding/advance taxes | AIT and AT at import stage (example 5% AIT, 7.5% AT) creditable | [V, S21] |
| WPPF (Labour Act 5% of net profit) | Applicability to hospital companies UNVERIFIED; model as a toggle | UNVERIFIED |

---

## 6. Financing (Bangladesh)

### 6.1 Cost of capital in October 2026

| Indicator | Value | Source |
|---|---|---|
| Bangladesh Bank policy (repo) rate | 10% (unchanged since Oct-2024; held in the Jul-Dec 2026 MPS) | [S, S24] |
| SLF / SDF corridor | 11.5% / 7.5% (a later SDF cut to 8.0% was also reported; conflicting) | [S, S24] |
| All-bank weighted-average lending rate | **11.86%** (June 2026) | [V, S25] |
| All-bank weighted-average deposit rate | 6.16%; spread 5.70% | [V, S25] |
| NBFI weighted-average lending rate | 13.75% | [V, S25] |
| Spread cap | 4.0 pp (excl. cards/consumer), effective 29-Jun-2026 | [V, S25] |
| Reference-rate regime | SMART (6-month T-bill average + margin) was used from Jul-2023; current regime is market-based. **Status of SMART after 2024 UNVERIFIED in this session** | [S] |
| Single-borrower exposure | Up to 25% of bank capital (15% cap suspended to 30-Jun-2028), May-2026 circular | [S, S28] |
| Debt:equity rule for foreign-owned firms' taka term loans | Raised from 50:50 to 60:40 | [S, S27] |
| **Planning default for a hospital term loan** | 12-14% floating, 7-10 yr tenor, 1-3 yr grace (incl. construction), quarterly instalments | UNVERIFIED (derived from the rates above and the IFC/Labaid structure) |

### 6.2 Real structures

- **Labaid Cardiac & General Hospital (IFC #42687)** [V, S16]:
  - Total project cost USD 13.4m for 100 beds.
  - IFC senior secured A-loan up to USD 8.1m, **denominated in BDT**, **10-year tenor incl. 3-year grace**.
  - Equity about USD 5.4m (≈60:40 D:E). Blended with IDA20 PSW Local Currency Facility (concessionality 17.4% of project cost).
  - Targets: 105,000 patients/yr, 500 direct jobs. Signed Dec-2023; invested Apr-2025.
- **Evercare / STS Holdings** [S, S15]: about BDT 10bn (USD 118m) acquisition of Apollo Hospitals Dhaka (425 beds) by TPG's Evercare Health Fund with CDC/BII, announced Jan-2020.
- **Prime Bank Foundation teaching hospital** [V, S17]: the Dutch Good Growth Fund / DA contributed EUR 323,860 toward a **bankable feasibility study** by Alinea International (partners International Hospital Group, Philips) for a 400-bed teaching hospital with nursing and medical colleges.
- **Islamic finance:** Islamic banks are a large share of Bangladeshi banking. Hospital project finance will often come as HPSM (diminishing musharaka) or ijara rather than interest-bearing loans (UNVERIFIED for specific hospital deals). Islami Bank's "Health Care Investment Scheme" is a patient-side product (max Tk 30 lakh) [S]. **Finio must support profit-rate/rental-based Islamic structures with the same cash-flow engine, labelled correctly.**

### 6.3 What a Bangladeshi bank feasibility / project appraisal pack contains

This is the practitioner-standard structure (UNVERIFIED as a regulation; it reflects the common credit-appraisal format and the FMO "bankable feasibility" concept [V, S17]). Bangladesh Bank's credit-risk-grading and large-loan rules shape it.

1. Executive summary and loan request (amount, tenor, grace, security)
2. Promoter/sponsor profile, net worth, group exposure (single-borrower limit check)
3. Project description: location, land title, bed mix, services, phasing
4. Market and demand analysis: catchment, competition, reverse-leakage thesis, pricing
5. Technical: site plan, built-up area, MEP, equipment list with quotations, utilities, medical waste
6. Regulatory approvals: DGHS licence (category by beds; 2-year validity from FY2026-27 [S, S33]), DoE location/environmental clearance [S, S33], narcotics licence [S, S33]; building plan approval, fire licence, radiation licence for imaging, DGDA pharmacy drug licence, trade licence (each UNVERIFIED as exact names/authorities)
7. Organisation and manpower plan, with salary schedule
8. **Cost of project and means of finance** (land, building, equipment, pre-op, IDC, contingency, WC margin ↔ equity, term loan, other)
9. Implementation schedule (Gantt)
10. Financial projections, 10 years: P&L, balance sheet, cash flow
11. Ratio analysis: current ratio, D/E, interest cover, **DSCR (yearly, minimum, average)**, ROE, ROCE
12. Break-even analysis (occupancy and revenue; cash vs accounting break-even)
13. Project IRR, equity IRR, NPV, payback, discounted payback
14. Sensitivity: ±10-20% on occupancy, ARPOB, capex overrun, 6-12 month delay, interest +200 bp, FX
15. Risk analysis and mitigants; security cover (collateral/project assets, personal guarantees)
16. Annexes: quotations, licences, land documents, CVs

Indicative covenant thresholds banks/DFIs use: minimum DSCR about 1.2-1.5×, D/E 60:40 to 70:30, DSRA of 1-2 quarters. All UNVERIFIED as Bangladesh-specific norms; they should be user-editable "covenant presets".

---

## 7. Regulation and licensing (Bangladesh)

| Topic | What we know | Status |
|---|---|---|
| Governing law | Medical Practice and Private Clinics and Laboratories (Regulation) Ordinance, 1982, still applied in 2025 enforcement | [S, S33] |
| Licence categories | Conditions depend on licence category and bed capacity (DGHS directives Feb-2024) | [S, S33] |
| Licence validity | **2 years, effective FY2026-27** (Aug-2026 report); new licences need DoE location/environmental clearance; narcotics licence where narcotics are used | [S, S33]; page blocked, re-verify |
| Staffing conditions | BMDC-recognised specialist anaesthetist for procedures; pathology, microbiology, biochemistry and radiology specialists by category; registered physician as assistant surgeon; doctors must be present when patients are admitted | [S, S33] |
| Enforcement | Licence display at entrance; suspension/cancellation on inspection; 1,227 unlicensed facilities closed in early 2024 | [S, S33, S41] |
| Accreditation | JCI: Evercare Dhaka, United Hospital (Aug-2023) | [V, S14, S48] |
| Price controls | Government-set rates for some tests (e.g., dengue) | [S, S41] |
| PPP | Bangladesh Railway hospital PPP tenders (Kamalapur 250-bed + medical college; Chattogram 500-bed) drew weak response; a medical college is non-profit by law, which conflicts with PPP returns | [S] |
| Licence fees by bed size | **UNVERIFIED (not found)** | Needs DGHS schedule |

**Template implication:** a "Regulatory & approvals" checklist schedule with cost and lead time per approval. Delays feed the construction/commissioning timeline, so a 6-month licence delay shows up in IDC and DSCR.

---

## 8. Clinic, diagnostic centre and pharmacy variants

### 8.1 Diagnostic centre (lab + imaging)

- **Revenue:** Σ_test (volume × price). Volume = walk-in + doctor-chamber referrals + hospital/corporate contracts + home-collection. Chamber model: rented consulting rooms (rent income) generate test referrals (attach rate). That is the core Bangladesh diagnostic-chain flywheel (UNVERIFIED as quantified).
- **Costs:** reagents per test (imported, FX-exposed [S, S41]); machine purchase vs **reagent-rental** (vendor places the analyser, the lab commits to reagent volumes) [S, S41]; radiologist/pathologist reporting fees (per-report or salaried); film/consumables; AMC; helium/maintenance for MRI; power backup.
- **KPIs:** tests/day per branch, revenue per patient, B2C:B2B mix (Fortis's Agilus diagnostics 53:47, target 55-58% B2C, 4,493 touchpoints, 10.05m tests in Q1 FY27; diagnostic EBITDA margin 27.1%) [V, S4], machine utilisation, reagent cost %, TAT.
- **Benchmarks:** Indian listed diagnostics EBITDA 20-28% (Agilus 27.1% [V, S4]); Bangladesh margins UNVERIFIED.

### 8.2 Clinic / polyclinic / day-care centre

- Capacity = rooms × sessions × doctors; procedure rooms; day-care beds (no overnight). Revenue = consultations + procedures + in-house lab/pharmacy. Doctors are mostly on fee-share.
- Narayana's clinic network: OPD volumes about 30% of hospital OPD footfall; clinics lose about ₹150m/quarter but are run as feeders [V, S5]. **The template must allow a "feeder" unit whose value shows up in the hub's volume, not its own P&L.**

### 8.3 Pharmacy (retail / model pharmacy / hospital OP pharmacy)

- Revenue = footfall × conversion × basket, or prescriptions × fill rate. Gross margin = manufacturer trade commission (statutory/industry-set; current % UNVERIFIED; BCDA demanding +25% and citing India/Pakistan >30% [V, S37]) + OTC/FMCG margin.
- Working capital: inventory days (expiry write-offs), supplier credit, cold chain.
- Apollo's pharmacy distribution segment runs at 6% EBITDA (HealthCo) with 7,440 stores [V, S1], the benchmark for pharmacy-heavy models.

### 8.4 Other healthcare sub-verticals the template should support via modules (V1.x)

Dialysis centre (stations × shifts × sessions/week), IVF centre (cycles × success-linked pricing), eye hospital (OT throughput-led), mother & child hospital (delivery volume-led), nursing/elder care (occupancy × monthly fee), medical college + teaching hospital (seats × fees + hospital, concessional tax).

---

## 9. The Finio "Healthcare Provider" template: specification

### 9.1 Template structure

```
Healthcare Provider (template family)
├── Mode: Feasibility | Operating Budget & MIS | Transaction/Valuation
├── Facility type preset: Multi-specialty hospital | Specialty hospital | Clinic/Day-care
│                         | Diagnostic centre | Pharmacy | Dialysis | (custom)
├── Region/benchmark profile: BD-Dhaka-tertiary | BD-divisional-city | BD-district
│                             | IN-Tier1 | IN-Tier2/East | Custom
├── Modules (toggle): IPD · OPD · Emergency · OT/Cath · Diagnostics-Lab · Imaging
│                     · Pharmacy · Day-care · Dialysis · Ambulance · F&B/Parking · Feeder clinics
│                     · Teaching (college) · Managed/O&M fee
└── Engines (shared, generic): Time & phasing · Capacity×Utilisation×Yield · Staffing-by-ratio
                              · Capex & depreciation (book+tax) · Debt (conventional+Islamic)
                              · Working capital by payer · Tax (BD/IN rules) · 3-statement
                              · Returns (IRR/NPV/DSCR) · Scenarios & sensitivity · Benchmarks & guardrails
```

### 9.2 Inputs (drivers) with defaults

Defaults are for the **BD-divisional-city, 200-300 bed multi-specialty, Feasibility** profile. Every default carries `{value, unit, range_low, range_high, source_id, verified_flag, as_of}`.

**A. Project & timing**

| Driver | Unit | Default | Range | Basis |
|---|---|---|---|---|
| Model start date / FY convention | date | 1 Jul (BD FY) | Jul / Apr (IN) / Jan | BD fiscal year Jul-Jun |
| Construction period | months | 24 | 18-36 | UNVERIFIED |
| Projection horizon | years | 10 (bank) / 15 (investor) | 5-20 | Practice |
| Periodicity | — | Monthly Y1-3, annual after | — | Design choice |
| Currency / reporting unit | — | BDT, crore/lakh formatting | BDT/USD/INR | Local convention |

**B. Capacity & phasing**

| Driver | Unit | Default | Range | Basis |
|---|---|---|---|---|
| Licensed beds | # | 250 | 30-1,000 | Example |
| Bed mix (ward / cabin / ICU-HDU / NICU / day-care) | % | 45 / 35 / 12 / 4 / 4 | — | UNVERIFIED |
| Commissioning tranches | beds @ month | 150 @ M0; +100 @ M24 | — | Phasing per CRISIL view [S11] |
| OTs / cath labs | # | 6 / 1 | — | UNVERIFIED |
| OPD consult rooms | # | 40 | — | UNVERIFIED |
| Operating days/year | days | 365 IP / 310 OPD | — | UNVERIFIED |

**C. Utilisation & volume**

| Driver | Unit | Default | Range | Basis |
|---|---|---|---|---|
| Occupancy ramp (per tranche) | % by year | 35/55/65/72/75 | see §4.3 | [S6, S7, S11] |
| Steady-state occupancy cap | % | 78 | 65-85 | Listed comps 62-75% [S1-S7] |
| ALOS (blended) | days | 4.0 | 3.0-6.0 | Narayana 4.3 [S5]; BD UNVERIFIED |
| ALOS by unit (ICU / ward / cabin / NICU) | days | 4 / 4 / 3.5 / 7 | — | UNVERIFIED |
| OPD visits/room/day | # | 25 | 15-40 | UNVERIFIED |
| OPD→IP conversion | % | 3 | 2-6 | UNVERIFIED |
| Tests per OPD visit / per admission | # | 1.2 / 6 | — | UNVERIFIED |
| Surgical share of admissions | % | 35 | 20-55 | UNVERIFIED |
| OT utilisation | % of available hours | 60 | 40-80 | UNVERIFIED |

**D. Price & payer**

| Driver | Unit | Default | Range | Basis |
|---|---|---|---|---|
| Top-down ARPOB (all-in, per occupied bed-day), Y1 | BDT | 42,000 | 30,000-65,000 | Square implied ~56-60k at Dhaka tertiary [S13]; GPT ₹39k ≈ BDT 51k [S7]. Divisional-city discount UNVERIFIED |
| OR bottom-up tariffs | BDT per bed-day / package / test | user list | — | Tariff schedule |
| Price escalation | %/yr | 6 | 4-9 | BD CPI 9.4% [S24]; ICRA ARPOB +6-8% [S8] |
| Payer mix (self-pay / corporate / insurance / govt-NGO / international) | % revenue | 80 / 12 / 3 / 3 / 2 | — | OOP 70-79% [S29, S31]; insurance 2.5% of population [S29]; split UNVERIFIED |
| Discount / realisation by payer | % | 0 / 10 / 15 / 25 / 0 | — | UNVERIFIED |
| Bad debt by payer | % | 1 / 0.5 / 1 / 2 / 0 | — | UNVERIFIED |
| Free/charity beds (licence or policy) | % beds | 0-10 | — | UNVERIFIED |

**E. Costs**

| Driver | Unit | Default | Range | Basis |
|---|---|---|---|---|
| Consumables & drugs | % revenue | 22 | 18-25 | [S4-S7] |
| Doctor model per specialty | enum | fee-for-service | salaried / FFS / retainer+incentive / MG | [S4, S6, S7] |
| Doctor FFS share | % prof-fee or % revenue | 18% of total revenue (if not itemised) | 12-25 | Derived from Fortis/GPT "other expenses" (UNVERIFIED split) |
| Nurse ratios (ward / cabin / ICU / NICU), per shift | patients per nurse | 6 / 4 / 1-2 / 2 | — | [S34, S35] |
| Shift factor / leave reserve | × / % | 3 shifts / 30% | — | SIU [S35] |
| Salary grid by role (monthly, BDT) | BDT | user/benchmark table | — | **UNVERIFIED; BD salary survey needed** |
| Annual increment | % | 8 | 5-12 | UNVERIFIED |
| Festival bonus | × basic/yr | 2 | — | BD practice, UNVERIFIED |
| Utilities | % revenue (+ diesel per outage hour) | 4.5 | 3-6 | UNVERIFIED |
| AMC/CMC | % equipment cost after warranty | 6 | 5-8 | UNVERIFIED |
| Marketing | % revenue (+ launch Tk) | 3 | 2-5 | UNVERIFIED |
| Admin & other fixed | BDT/yr + inflation | user | — | — |
| Management / O&M fee | % revenue | 0 (3 if managed) | 2-5 | [S4] |

**F. Capex & funding**

| Driver | Unit | Default | Range | Basis |
|---|---|---|---|---|
| Land | owned (cost) / leased (IFRS 16) | leased | — | — |
| Built-up area per bed | sq ft | 900 | 600-1,200 | [S46] |
| Construction + MEP cost | BDT/sq ft | **UNVERIFIED** | — | Needs BD QS data |
| Medical equipment (by department list, USD/EUR-denominated) | currency | list | — | Quotations |
| All-in capex per bed (cross-check) | BDT cr | 1.6 | 0.9-2.5 | Labaid 1.66 [S16]; GPT 0.9-1.0 [S7]; govt 2.46 [S45] |
| Pre-operative expenses | % project | 4 | 3-5 | UNVERIFIED |
| Contingency | % hard cost | 5 | 5-10 | UNVERIFIED |
| Debt : equity | % | 60 : 40 | 50:50-70:30 | Labaid [S16]; BB foreign-firm rule [S27] |
| Term-loan rate | % | 12.5 floating | 11-15 | WALR 11.86%, NBFI 13.75% [S25] |
| Tenor / grace | yrs | 10 / 3 (incl. construction) | 7-12 / 1-3 | Labaid [S16] |
| Repayment profile | enum | equal principal, quarterly | annuity / sculpted to DSCR / balloon | Practice |
| Islamic mode | toggle | off | HPSM / ijara / murabaha | UNVERIFIED |
| DSRA | quarters of debt service | 0 | 0-2 | UNVERIFIED |
| FX path | BDT/USD by year | 123.65 + 4%/yr depreciation | — | [S26]; drift UNVERIFIED |

**G. Tax & statutory (BD preset)**: CIT 27.5% / 25% bank-only toggle; minimum tax 1% gross receipts; loss c/f 6 yrs; tax depreciation table (§5.7); VAT treatment per revenue line (exempt / 15% / reduced); input-VAT cost toggle; WPPF toggle; tax-holiday toggle (location- and bed-conditioned, status UNVERIFIED).

### 9.3 Calculation schedules (engine)

1. **Timeline & phasing**: construction months, tranche commissioning, ramp curves per tranche (blended occupancy computed, not typed).
2. **Volume schedule**: OBD by bed category → admissions (÷ALOS) → surgeries; OPD; diagnostics by modality with capacity caps (a utilisation >100% raises a hard error); pharmacy.
3. **Revenue schedule**: by department × payer; gross → discounts → net; top-down ARPOB reconciliation.
4. **Doctor payout schedule**: per specialty and engagement model (salary, % share, MG top-up).
5. **Manpower schedule**: headcount by role from ratios and beds/OTs/modalities, with shift factor and leave reserve; salary grid × increments + bonuses + PF/gratuity; hiring 1-3 months before tranche opening (pre-op).
6. **Opex schedule**: variable (% revenue or per-OBD/per-test) + fixed (with inflation).
7. **Capex schedule**: by asset class and currency, drawdown curve, FX conversion, IDC; replacement capex by asset life.
8. **Depreciation**: book (SLM by class, IAS 16) and tax (WDV per BD rates) → deferred tax.
9. **Debt schedule**: drawdown, IDC capitalisation, grace, repayment profile, floating-rate path, DSRA, Islamic-mode labels; covenant tests.
10. **Working capital**: receivable days by payer (default self-pay 2, corporate 60, insurance 45, govt 120; UNVERIFIED), inventory days (pharmacy/consumables 30-45), payable days (30-60).
11. **Tax schedule**: taxable profit, loss pool aging, **max(regular, minimum tax)**, minimum-tax credit carry-forward, advance taxes.
12. **Three statements**: P&L, balance sheet (must balance; checks visible), cash flow (indirect).
13. **Returns**: project IRR/NPV (FCFF), equity IRR/NPV (FCFE), payback & discounted payback, terminal value (EV/EBITDA multiple or Gordon), MOIC.
14. **Break-even**: EBITDA break-even occupancy, cash break-even occupancy including debt service, per year.
15. **Scenarios & sensitivity**: base/bank/upside presets; tornado on occupancy, ARPOB, ALOS, salary inflation, capex overrun, delay months, interest rate, FX; 2-D data tables (occupancy × ARPOB → DSCR min).

### 9.4 Outputs

| Output | Audience | Contents |
|---|---|---|
| **KPI dashboard** | All | Operational beds, occupancy, OBD, ALOS, admissions, ARPOB, revenue/bed, EBITDA/bed, cost/OBD, nurses per occupied bed, staff per bed, OT utilisation, test volumes, payer mix, AR days |
| **Bank pack (PDF/DOCX/XLSX)** | Banks/DFIs | §6.3 structure: cost of project & means of finance, implementation schedule, 10-yr statements, DSCR table (yearly/min/avg), BEP, IRR/NPV/payback, sensitivity, ratio sheet |
| **Investor pack** | PE/DFI | Equity IRR, MOIC, EV/EBITDA exit, comps table (§4.1), ramp vs comps chart |
| **Monthly MIS** (Operating mode) | CFO/CEO | Plan vs actual by department and payer, variance drivers (volume / price / mix / cost), rolling forecast |
| **Capex appraisal** (service-line case) | CFO/board | Incremental NPV/IRR/payback of e.g. a cath lab, MRI or IVF unit |
| **Excel export with live formulas** | Bankers/consultants | Must be auditable; a bank will not accept a black box |

### 9.5 Guardrails (benchmark-driven validation), essential for "accurate"

Each rule has a severity (info / warning / error) and cites its benchmark:

- Steady-state occupancy >85% → warning; >95% → error. Comps cluster at 60-75% [S1-S7].
- Year-1 occupancy >55% on a greenfield → warning ("Medanta-class only"; GPT Raipur 12%) [S6, S7].
- ALOS outside 2.5-7 days for general multi-specialty → warning [S5].
- ARPOB more than 30% above the regional profile → warning with comps shown.
- Consumables <15% or >30% of revenue → warning [S4-S7].
- EBITDA margin at maturity >30% → warning (comps 17.5-26.8%) [S3-S7].
- Capex/bed outside BDT 0.8-3.0 cr → warning [S7, S16, S45].
- Nurse coverage below ICU 1:2 per shift → warning [S35].
- DSCR <1.0 in any year → error-level flag in the bank pack, with suggestions (longer grace, sculpting, DSRA, phase beds, more equity).
- Minimum tax binding → info (explain why tax is due despite losses) [S19].
- Equipment priced in USD with no FX path → error.
- Doctor model "FFS" but no professional-fee revenue line → error (double-count/omission check).
- Balance sheet imbalance / cash < 0 without revolver → error.

### 9.6 AI / MCP hooks specific to this template

These sit on top of Finio's general MCP (out of scope here). Healthcare-specific tool verbs that the Finio bot and external Claude clients should be able to call:

- `healthcare.create_model({facility_type, mode, region_profile, beds, city})` scaffolds the model from a preset with sourced defaults.
- `healthcare.set_bed_plan({tranches:[{beds, category_mix, open_month}]})`
- `healthcare.set_ramp({tranche_id, curve:"conservative|base|strong|custom", values?})`
- `healthcare.set_doctor_model({specialty, model, share_pct?, salary?, mg?})`
- `healthcare.add_service_line({type:"cath_lab|mri|ivf|dialysis|...", capex, capacity, price, start})`
- `healthcare.apply_benchmark_profile({profile_id})` / `healthcare.explain_benchmark({driver})` returns source, date and verification flag.
- `finance.set_loan({amount|ds_target, rate, tenor, grace, profile, islamic_mode?})`
- `analysis.breakeven_occupancy({year})`, `analysis.dscr_table()`, `analysis.sensitivity({drivers, range})`
- `report.generate({type:"bank_pack|investor_pack|mis", format:"pdf|docx|xlsx"})`
- Voice/chat examples a Bangladeshi promoter would actually say: *"Make the ICU 30 beds and open the second tower in year 3"*, *"What occupancy do we need to pay the bank?"*, *"Show me if the dollar goes to 140"*, *"Doctors on 70:30 fee share for surgery, salaried for emergency"*.

Every AI-applied change must produce a diff (driver, old → new, source of new value) and be reversible. Bankers will ask "who changed the occupancy assumption?", so an audit trail is a must-have, not a nice-to-have.

### 9.7 Illustrative run of the template (not a benchmark)

This run demonstrates what the engine must compute and why the Bangladesh mechanics matter.

**Assumptions:** 250 beds built, 150 open in Y1 and 250 from Y3. Capex BDT 400 cr ex-land (≈1.6 cr/bed). D:E 60:40 at 12.5%; IDC capitalised (BDT 30 cr); 10-yr tenor with 3-yr grace (2 construction + 1 operating year). Occupancy 35→55→55→68→75→78%. ARPOB BDT 42,000, +6%/yr. Consumables 22%, doctor fees 18%, variable other 15%, staff BDT 20 lakh per operational bed-year (+8%/yr), fixed other BDT 15 cr (+7%/yr). BD tax rules as in §5.8. Script: `/private/tmp/claude-501/-Users-tanvirhossain-Documents-000-office-umr-business-model/b6d078f5-6a47-4db4-9b2c-9f68eb0d00d1/scratchpad/model/h.py`.

| Yr | Op. beds | Occ. | ARPOB (BDT) | Revenue (cr) | EBITDA (cr) | Margin | Tax (cr) | Min-tax binding? | PAT (cr) | DSCR |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 150 | 35% | 42,000 | 80.5 | –8.8 | –11% | 0.8 | Yes | –71.9 | –0.28 |
| 2 | 150 | 55% | 44,520 | 134.1 | 11.9 | 9% | 1.3 | Yes | –51.8 | 0.15 |
| 3 | 250 | 55% | 47,191 | 236.8 | 31.1 | 13% | 2.4 | Yes | –28.8 | 0.43 |
| 4 | 250 | 68% | 50,023 | 310.4 | 58.3 | 19% | 3.1 | Yes | 2.6 | 0.88 |
| 5 | 250 | 75% | 53,024 | 362.9 | 75.6 | 21% | 3.6 | Yes | 24.1 | 1.24 |
| 6 | 250 | 78% | 56,205 | 400.0 | 85.5 | 21% | 4.0 | Yes | 44.1 | 1.54 |
| 7 | 250 | 78% | 59,578 | 424.0 | 89.0 | 21% | 4.2 | Yes | 52.1 | 1.76 |
| 8 | 250 | 78% | 63,152 | 449.5 | 92.5 | 21% | 17.6 | No | 47.1 | 1.72 |

Results:
- Project IRR (10 yrs + exit at 8× EBITDA): 14.5%; without terminal value: 4.4%.
- Equity IRR: 14.7%.
- EBITDA break-even occupancy (Y5 prices, 250 beds): about 40%. Cash break-even including debt service: about 67%.

**What this teaches the product:**
- A textbook "60:40, 10-year, 3-year grace" loan **fails DSCR in years 1-4**, even though mature margins look like the listed comps. Real projects fix this with sponsor support, DSRA, sculpted repayment, longer grace or slower phasing, and Finio must suggest those fixes.
- The **1% minimum tax binds for seven years** because loss pools and WDV allowances shield regular tax.
- The **terminal-value assumption dominates** returns. The UI must show IRR with and without terminal value side by side.
- A 14-15% equity IRR against a 10% policy rate and 11.9% lending rate is thin. Bangladeshi promoters will need the sensitivity view to see what occupancy or ARPOB makes the project investable.

---

## 10. What generalizes to other industry templates

The hospital template breaks down into **generic engines plus an industry driver pack**. The mapping:

| Generic engine | Hospital | Hotel | Restaurant | Manufacturing | Retail chain | School / university | SaaS | Marketplace |
|---|---|---|---|---|---|---|---|---|
| **Capacity unit** | Beds, OTs, rooms, machines | Rooms | Seats | Lines/machines (units/hr) | Stores × sq ft | Seats/sections | (none: demand-led) | (none) |
| **Utilisation** | Occupancy, OT utilisation | Occupancy | Table turns | Capacity utilisation, OEE | Footfall × conversion | Fill rate | Seats used | Liquidity / fill rate |
| **Yield** | ARPOB, package price | ADR → RevPAR | Avg check | Price per unit | Basket / sales per sq ft | Fee per student | ARPU | Take rate × GMV |
| **Duration driver** | ALOS | Length of stay | Dwell time | Cycle time | — | Programme years | Lifetime (1/churn) | Repeat rate |
| **Mix** | Payer mix, specialty mix | Segment mix (corporate/OTA) | Menu mix | Product mix (BOM) | Category mix | Programme mix | Plan mix | Category mix |
| **Variable COGS** | Consumables % | F&B cost | Food cost 28-35% (UNVERIFIED) | BOM + scrap | COGS | Materials | Hosting | Payment/fulfilment |
| **Labour by ratio** | Nurse:bed, staff/bed | Staff/room | Staff/cover | Operators/line/shift | Staff/store | Teacher:student | Support/1k customers | Ops/1k orders |
| **Professional share** | Doctor fee-share | — | — | — | — | Visiting faculty | Sales commission | Driver/partner payout |
| **Phased capacity + ramp** | Bed tranches | Room inventory | New outlets | New lines | Store rollout | Batches/years | (n/a) | City launches |
| **Capex + book/tax depreciation** | Yes | Yes | Yes | Yes (heavy) | Yes | Yes | Light (capitalised dev) | Light |
| **Debt with grace/IDC** | Yes | Yes | Some | Yes | Some | Yes | Rare (venture debt) | Rare |
| **Payer/customer receivable days** | By payer | OTA/corporate | ~0 | B2B terms | ~0 | Fee terms | Annual prepay (deferred revenue) | Escrow/settlement |
| **BD tax specifics** (min tax 1%, CIT tiers, VAT by line) | Yes | Yes | Yes (VAT on F&B) | Yes (0.2% min tax for first 3 yrs of manufacturing [V, S19]) | Yes | Concessional rates for education [V, S19] | Yes | Yes |
| **Returns / DSCR / BEP** | Occupancy BEP | Occupancy BEP | Covers BEP | Utilisation BEP | Sales/sq ft BEP | Fill-rate BEP | CAC payback, Rule of 40 | Contribution margin per order |

**Recommendation:** build V1 on (1) a time/phasing engine, (2) a generic "capacity × utilisation × yield" revenue block with ramp curves and caps, (3) a staffing-by-ratio block, (4) capex/depreciation (book + tax), (5) debt (conventional + Islamic), (6) working capital by customer class, (7) a jurisdiction tax pack (BD first, then IN), (8) 3-statements, returns, DSCR and sensitivity, and (9) a **benchmark library with provenance**. Ship Healthcare Provider as the first deep vertical pack, since it matches the company's domain credibility and BetterHealth's customers. Use SaaS (the PoC's heritage) as the second, and Hotel/Restaurant/Manufacturing/School as fast follows that mostly re-label the same engines.

---

## 11. Gaps, risks and the open verification list

**Must verify before V1 defaults ship (UNVERIFIED items):**
1. VAT First Schedule wording for hospital, clinic, diagnostic and pharmacy services, and input-VAT treatment.
2. Current status of any hospital tax holiday (Income Tax Act 2023 Sixth Schedule / Finance Act 2025-2026).
3. Medical-college concessional tax rate: 5% (PwC) vs 10% (UNB).
4. DGHS licence categories, fees and staffing/space norms by bed size; 2-year validity confirmation.
5. Import duty and concessions on HS 9018/9022 medical equipment.
6. Bangladeshi hospital salary grid by role (nurse, MO, consultant, technician, admin), festival-bonus practice, WPPF applicability.
7. Bangladeshi construction cost per sq ft for hospital-grade buildings (QS data) and the equipment share of capex.
8. Bangladeshi hospital occupancy, ALOS and ARPOB. No Bangladeshi operator publishes them; Square's financials are visible only through Square Pharma's associate disclosure [V, S13]. **Primary-research opportunity:** interview 5-10 hospital CFOs and collect anonymised benchmarks. This becomes a Finio data moat.
9. Pharmacy retail commission % in Bangladesh.
10. Bank covenant norms in Bangladesh (minimum DSCR, D/E, DSRA) and the current reference-rate regime after SMART.
11. Receivable days by payer in Bangladesh (corporate, insurers, NGO/government schemes).

**Product risks specific to this vertical:**
- **False precision:** promoters will "tune" occupancy to make DSCR pass. Guardrails, scenario defaults and showing comps beside every key input are the defence.
- **Benchmark misuse:** ARPOB definitions differ (all-in vs room). Store definitions with values.
- **Compliance:** informal referral commissions are a real cost line in some Bangladeshi diagnostic models. Finio should allow "referral marketing" but flag that kickbacks are non-deductible and unethical/illegal [V, S20; S, S36]. Never present them as best practice.
- **Data sensitivity:** hospital models contain salaries and sponsor finances. Workspace permissions and audit logs are needed (consistent with the CLAUDE.md healthcare-compliance rules), even though the data is not PHI.

---

## 12. Source register (all accessed 2026-10-20)

| ID | Source | URL | Level |
|---|---|---|---|
| S1 | Kotak Neo – Apollo Hospitals Q1 FY27 results (13-Aug-2026) | https://www.kotakneo.com/news/stocks/apollo-hospitals-results-q1-fy27-revenue-pat/ | V |
| S2 | OmniCuris / OC Academy – Apollo bed expansion & occupancy Q1 FY27 | https://www.omnicuris.com/medshots/daily_updates/apollo-hospitals-bed-expansion-q1-fy27_13-Aug-26_14-08 ; https://www.ocacademy.in/blogs/apollo-hospital-bed-expansion-q1-fy27-growth/ | S |
| S3 | Angel One – Max Healthcare Q4 FY26 results; Max earnings call transcript (NSE) | https://oga-prod.angelone.in/news/stocks/max-healthcare-q4-revenue-rises-10-percent-yoy-to-rs-2664-crore-expands-capacity-and-strengthens-growth-pipeline ; https://nsearchives.nseindia.com/corporate/MAXHEALTH_29052026175302_SE_Intimation_Earnings_Call_Transcript.pdf | S |
| S4 | PL Research – Fortis Healthcare Q1 FY27 result update (8-Aug-2026) | https://plindia.com/ResReport/FORH-8-8-26-PL.pdf | V |
| S5 | PL Research – Narayana Hrudayalaya Q1 FY27 result update (4-Aug-2026) | https://plindia.com/ResReport/NARH-4-8-26-PL.pdf | V |
| S6 | PL Research – Global Health (Medanta) (25-Aug-2026) | https://plindia.com/ResReport/MEDANTA-25-8-26-PL.pdf | V |
| S7 | GPT Healthcare (ILS Hospitals) – Investor Presentation Q4 & FY26 (May-2026) | https://ilshospitals.com/wp-content/uploads/2026/05/GPTHealthcareIPQ4&FY26.pdf | V |
| S8 | ICRA – "Strong demand and 6-8% rise in ARPOB to support healthy revenue growth of 13-15% in FY2027" (Jul-2026) | https://www.icra.in/Research/ViewResearchReport/7044 | S (404 on fetch) |
| S9 | Newsgram – ICRA hospital outlook (Dec-2025) | https://www.newsgram.com/health/2025/12/30/indian-hospital-industry-revenue-seen-growing-reports-icra | S |
| S10 | CRISIL Ratings – "Picture of health" (Jul-2025) | https://www.crisilratings.com/en/home/our-business/ratings/newsletters/2025/july/article-of-the-month/picture-of-health.html | V |
| S11 | CRISIL rating rationale – Global Health Patliputra (2023) | https://www.crisil.com/mnt/winshare/Ratings/RatingList/RatingDocs/GlobalHealthPatliputraPrivateLimited_June%2023,%202023_RR_321822.html | S |
| S12 | Business Standard – hospital chains' 34,000-bed expansion; ICRA capex summaries | https://business-standard.com/health/india-s-leading-hospital-chains-plan-expansion-with-34-000-new-beds-125040700933_1.html ; https://www.icra.in/Rating/DownloadResearchSummaryReport?id=6779 | S |
| S13 | The Business Standard – Square Hospitals revenue Tk618cr, FY24 | https://www.tbsnews.net/economy/stocks/square-hospitals-revenue-reaches-tk618cr-profit-grows-27-fy24-1013706 | V |
| S14 | Evercare Hospital Dhaka – About us | https://www.evercarebd.com/en/dhaka/about-us | V |
| S15 | TPG/Evercare acquisition of Apollo Dhaka; BII investment page | https://globalprivatecapital.org/?p=20305 ; https://impactalpha.com/tpg-growths-evercare-snaps-up-bangladesh-hospital-group-sts/ ; https://www.bii.co.uk/en/our-impact/investment/chemistry-holdings-limited-investment-01/ | S (BII 403) |
| S16 | IFC disclosure – Labaid Cardiac and General Hospital Ltd (#42687) | https://disclosures.ifc.org/project-detail/SII/42687/labaid-cardiac-and-general-hospital-limited | V |
| S17 | FMO / Dutch Good Growth Fund – International-quality teaching hospital in Bangladesh | https://da.fmo.nl/2020/case-studies/international-quality-teaching-hospital-in-bangladesh | V |
| S18 | LightCastle Partners – hospital feasibility study for International Hospital Group | https://lightcastlepartners.com/news/lightcastle-signs-agreement-with-international-hospital-group-to-assess-the-health-sector-of-bangladesh/ | S |
| S19 | PwC Worldwide Tax Summaries – Bangladesh, Taxes on corporate income (reviewed 31-Jul-2026) | https://taxsummaries.pwc.com/bangladesh/corporate/taxes-on-corporate-income | V |
| S20 | PwC – Bangladesh, Deductions (reviewed 31-Jul-2026) | https://taxsummaries.pwc.com/bangladesh/corporate/deductions | V |
| S21 | PwC – Bangladesh, Other taxes (reviewed 31-Jul-2026) | https://taxsummaries.pwc.com/bangladesh/corporate/other-taxes | V |
| S22 | UNB – Budget 26-27: no change in corporate tax rates (11-Jun-2026) | https://unb.com.bd/category/Bangladesh/budget-26-27-no-change-in-corporate-tax-rates/187943 | V |
| S23 | The Business Standard – Tax break for new hospitals in backwaters (Jun-2021) | https://www.tbsnews.net/economy/budget/tax-break-new-hospitals-backwaters-254368 | V |
| S24 | UNB / Dhaka Tribune / Ittefaq – BB MPS Jul-Dec 2026, policy rate 10% | https://unb.com.bd/category/Business/bangladesh-bank-keeps-policy-rate-at-10pc-reaffirms-flexible-exchange-rate/189535 ; https://www.dhakatribune.com/business/414000/explainer-monetary-policy-presents-high-stakes ; https://en.ittefaq.com.bd/17176/bb-adopts-cautious-mps-to-curb-inflation | S |
| S25 | The Financial Express – June spread remains unchanged (lending 11.86%) | https://thefinancialexpress.com.bd/bangladesh/june-spread-remains-unchanged-at-57pc | V |
| S26 | Bangladesh Bank – Exchange rate (effective 19-Oct-2026) | https://www.bb.org.bd/en/index.php/econdata/exchangerate | V |
| S27 | The Financial Express – BB eases loan rules for foreign investors (D:E 60:40) | https://thefinancialexpress.com.bd/economy/bangladesh/bangladesh-bank-eases-loan-rules-to-attract-foreign-investors | S |
| S28 | The Business Standard – Cenbank raises single-borrower limit (May-2026) | https://www.tbsnews.net/node/1439296 | S |
| S29 | UNB – USD 5bn spent abroad annually (DCCI, 13-Dec-2025) | https://unb.com.bd/category/Bangladesh/usd-5-billion-spent-abroad-annually-due-to-healthcare-gaps-in-bangladesh-dcci/175121 | V |
| S30 | The Business Standard – Health insurance in Bangladesh (29-Oct-2024) | https://www.tbsnews.net/node/979516 | V |
| S31 | Financial Express (BNHA 68.5%); Daily Star (WHO 74%); World Bank OOP series | https://thefinancialexpress.com.bd/print/medical-cost-a-head-rose-to-54-in-2020-1672887239 ; https://www.thedailystar.net/opinion/editorial/news/make-healthcare-affordable-dream-3213966 ; https://statisticsoftheworld.com/country/bangladesh/SH.XPD.OOPC.CH.ZS | S |
| S32 | Dhaka Tribune – Private healthcare facilities growing; TBS – BBS bed survey | https://www.dhakatribune.com/amp/bangladesh/health/251564/private-healthcare-facilities-growing-in-number ; https://www.tbsnews.net/node/264364 | S |
| S33 | Observer BD – DGHS licence (Aug-2026); Prothom Alo – Ad-din licence conditions (2025) | https://observerbd.com/news/587357 ; https://en.prothomalo.com/bangladesh/8kg3sy0ov6 | S (Observer bot-walled) |
| S34 | Daily Star – Shortage of nurses; Bonik Barta – nurse shortage 82% | https://www.thedailystar.net/opinion/editorial/news/shortage-nurses-urgent-crisis-4203666 ; https://en.bonikbarta.com/bangladesh/2AkGPWv89oGNdGYp | S |
| S35 | The Hitavada / Medical Dialogues – SIU & INC nurse norms (India) | https://www.thehitavada.com/Encyc/2021/5/9/Beds-increased-but-what-about-medical-staff-.html ; https://medicaldialogues.in/ima-supports-sc-directive-to-govt-on-nurses-working-condition | S |
| S36 | Daily Star – Commission trade traps patients; FE – Unethical practice | https://www.thedailystar.net/node/670846 ; https://thefinancialexpress.com.bd/views/opinions/unethical-practice-by-medical-professionals | S |
| S37 | UNB – Chemists & druggists demand 25% commission hike (9-Oct-2025) | https://unb.com.bd/category/Bangladesh/chemists-druggists-demand-25-commission-hike-from-pharmaceutical-companies/170153 | V |
| S38 | Doctorpreneur Academy – revenue-sharing with consultants (blog; low reliability) | https://thedoctorpreneuracademy.com/?p=7556 | S |
| S39 | Companies Act 2013 Schedule II (useful lives) | https://ca2013.com/schedule/schedule-ii/ | S |
| S40 | bdnews24 – ICU costs; Prothom Alo / FE ICU charge reports | https://bdnews24.com/bangladesh/bdb6265d51b0 ; https://thefinancialexpress.com.bd/health/private-caregivers-charge-high-as-public-hospitals-have-dearth-of-icu-beds-1619321074 | S |
| S41 | Ken Research – Bangladesh clinical laboratories market 2026-2031 | https://www.kenresearch.com/industry-reports/bangladesh-clinical-laboratories-market.md | S |
| S42 | Strata Decision – Healthcare brochure (Mar-2026) | https://www.stratadecision.com/sites/default/files/2026-03/hc_brochure_hc.1139.02.26.pdf | S |
| S43 | eFinancialModels – hospital financial model templates | https://www.efinancialmodels.com/downloads/hospital-financial-model-template-438130/ | S (403; price not verified) |
| S44 | IndiaMART – hospital project consultancy listing | https://m.indiamart.com/pd-consulting-engineers/project-management-services.html | S (low reliability) |
| S45 | UNB – Govt clears Tk 2,459 cr specialised hospital (Nilphamari) | https://unb.com.bd/category/Bangladesh/govt-clears-tk-2459-cr-specialsed-hospital-for-northern-region/178105 | S |
| S46 | Construction Estimator India – cost to build a hospital (low reliability) | https://constructionestimatorindia.com/?p=1893 | S |
| S48 | Dhaka Tribune – United Hospital attains JCI accreditation (24-Aug-2023) | https://www.dhakatribune.com/business/323389/united-hospital-attains-jci-accreditation | V |
| S49 | Data for Impact – Improving private health care data collection (Bangladesh, 2021) | https://www.data4impactproject.org/wp-content/uploads/2021/05/Improving-Private-Health-Care-Data-Collection_fs-21-517_d4i-1.pdf | S |

### 12.1 Existing tools, templates and consultants for this job today (summary)

| Category | Examples | Price | What they lack for Finio's target user |
|---|---|---|---|
| Excel templates | eFinancialModels hospital / health-centre models (10-yr, DCF, IRR, break-even, scenarios) [S, S43] | Not verified (UNVERIFIED; typically tens to a few hundred USD) | No BD tax/minimum tax, no benchmarks, no AI, static, no bank-pack automation, error-prone |
| Local consultants / CA firms | LightCastle Partners (hospital feasibility for International Hospital Group) [S, S18]; local CA firms preparing bank project profiles | UNVERIFIED (est. BDT 2-15 lakh for a bank project profile; much higher for full market studies) | Slow, one-off, the model stays with the consultant, no living updates |
| International advisers | Alinea International + IHG + Philips (bankable FS, 400-bed Dhaka teaching hospital); Big-4 | DA contribution alone EUR 323,860 [V, S17] | Unaffordable for most BD promoters |
| Indian marketplace consultants | Hospital project consultancy listings | ₹5 lakh/project; "DPR" ₹25,000 (asking prices) [S, S44] | Quality unknown |
| Enterprise hospital FP&A | Strata (StrataJazz + Axiom after the Syntellis integration, Jan-2025; AI predictive analytics announced 31-Mar-2026) [S, S42] | Enterprise (UNVERIFIED) | US payer model (Medicare/DRG), not feasibility, not South Asia, unaffordable |
| Generic FP&A / modelling SaaS | (covered in the separate competitor research stream) | — | No healthcare driver pack or local benchmarks |

---

*End of segment report. Primary-research next step: CFO interviews at 5-10 Bangladeshi hospitals and diagnostic chains to replace the UNVERIFIED Bangladesh operating defaults with anonymised, consented benchmarks.*
