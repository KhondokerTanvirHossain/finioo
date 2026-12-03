# Rev 3: Proving accountant-grade accuracy without a chartered accountant (Finioo V1)

| | |
|---|---|
| **Role** | Financial modelling expert + test engineer |
| **Date** | 2026-10-20 |
| **Input** | `FINIO_V1_PRODUCT_UNDERSTANDING.md` (rev 2), `research/02-accuracy-audit.md`, `03-ceo-cfo-fit.md`, `seg-healthcare.md`, `seg-market-bd.md`, `ai-architecture.md`, `comp-*.md`, the PoC in `healthbuddy-calculator/`, plus web research done today (sources in §12, all accessed 2026-10-20) |
| **Founder decisions applied** | Name **Finioo**. First customers are **founders**: (A) small-SaaS founders, Bangladeshi and global; (B) founders/promoters putting big money into a **hospital**, mainly Bangladesh/South Asia. AI does whatever it is asked, including bulk edits, with no approval gate. Team = **one engineer (the founder) + Claude**. **No CA at the start**; a CA may join later. Entity, VAT, budget and billing are undecided |
| **Scope** | How Finioo reaches and **proves** accountant-grade accuracy with no CA: engine invariants, property tests, golden models from public sources, cross-checks against independently built Excel models, differential testing, the tax content that can be sourced from primary text, the public-claims policy, the moment a CA becomes necessary, a staged plan with test counts, and the minimal accounting scope founders need in V1 |
| **Not legal or tax advice** | Every Bangladesh tax item below keeps its verification status. **UNVERIFIED** items must not become product defaults or marketing copy |

---

## 0. Summary (one page)

**The core idea.** Rev 2 treated "accurate" as something a CA signs. Without a CA, Finioo has to treat it as something **anyone can re-check**. "Accurate" splits into five layers, and only one of them truly needs a professional's judgement:

| Layer | Example | Provable without a CA? | How |
|---|---|---|---|
| L1 Arithmetic kernel | PMT, XIRR, depreciation, rounding, lakh/crore parsing | **Yes, fully** | Oracle vectors from Microsoft's own examples and from Excel/LibreOffice recalculation |
| L2 Accounting mechanics | Balanced double entry; the three statements tie; roll-forwards; deferred revenue; IDC | **Yes, fully** | Invariants by construction, property tests, cash flow derived two independent ways, public-statement replays, textbook examples with published answers |
| L3 Policy choices | Gross vs net (IFRS 15), capitalise vs expense borrowing costs (IAS 23 vs IFRS for SMEs s.25), DSCR definition | **Mostly** | Quote the primary standard text in the spec and test the policy toggle both ways. A CA confirms the *defaults* later |
| L4 Rule content | BD CIT 27.5%, minimum tax 1%, VAT 15%, thresholds | **Partly** | Every parameter carries source, URL, "verified as of", status and expiry. It ships as an "estimate" pack until a CA reviews it |
| L5 Assumptions | 70% occupancy, 3% churn, ARPOB ৳42,000 | **Never "proven"**, by anyone | AI-researched ranges with citations. Finioo checks the maths, not the founder's optimism |

**What Finioo can say publicly without a CA (§7):** *"Every statement is generated from balanced double-entry postings, with no plugs. N checks run on every change. Finioo reproduces M published reference cases to the taka; see the accuracy page."* It may **not** say "CA-verified", "certified", "IFRS-compliant", "bank-ready", "audit-ready", "tax-compliant" or "guaranteed".

**When a CA becomes necessary (§7.3):** before any output is labelled **bank-ready** or sold as a bank or loan pack; before the Bangladesh tax pack loses its "estimate" badge; and before any compliance claim. Until then, hospital founders get a **"Draft for your CA/banker"** export. Their own CA becomes Finioo's first external reviewer, and every discrepancy they raise feeds the test suite.

**Golden models, in order (§5):**
1. **G1, SaaS seed founder model.** Comes first: it is simpler, it is the founder's own world, and it exercises deferred revenue, SAFEs and runway.
2. **G2, 250-bed hospital feasibility.** Exercises capex, construction, IDC, grace-period debt, DSCR, minimum tax and loss pools.
3. Both are backed by third-party oracles that the Finioo team did not write:
   - Microsoft's XIRR example;
   - IFRS 15 illustrative examples;
   - the YC post-money SAFE user guide;
   - Ed Bodmer's project-finance funding and sculpting exercise, which has published results;
   - **Square Hospitals' FY2024-25 numbers, which reconcile exactly** (§4.7, verified today);
   - Indian listed-hospital statements (Apollo, Narayana, GPT Healthcare) on the NSE archive.

**Test counts (§8):** roughly **190 tests by week 3**, **~420 plus ~3,000 golden cells by week 10** (G1 green), **~560 plus ~5,000 golden cells and 3 public replays by week 18** (G2 green), and **~700 plus nightly differential and mutation runs by week 24**. Property tests run 1,000 cases per PR and 50,000 nightly.

**Scope cut for founders (§9):** rev 2 carried a lender-modeller payload: advisor workspaces, 2 bank presets, TB import with 3 historical years, FX debt, DSRA/lock-up, a full landed-cost builder, WPPF, per-line AIT/TDS/VDS and Islamic labels. For V1 these become **V1.x**. **Post-money SAFE conversion moves *into* V1**, because founders raise on SAFEs.

**Five changes to rev 2 that this report recommends:**
1. Remove "CA retained" as a P0 gate and "no engine work until the CA signs the specs". Replace them with **published specs + a discrepancy register + a deferred CA review**.
2. **Borrowing-cost policy must be a toggle.** IFRS for SMEs s.25 requires expensing (the IASB kept this in the 3rd edition), while full IFRS (IAS 23) requires capitalisation. A large hospital is probably a public-interest entity (PIE) on full IFRS. Rev 2 assumed IAS 23 everywhere.
3. **The VAT turnover-tax and registration thresholds in rev 2 (≈৳3 Cr) are out of date.** PwC (reviewed 31 Jul 2026) gives **4% turnover tax for ৳30–50 lakh and registration above ৳50 lakh**.
4. **Round half away from zero** at posting, to match Excel `ROUND`, instead of half-even. This makes every Excel cross-check exact (§3.4).
5. Make the AI's "research and propose values" auditable with a **citation-faithfulness eval**: every proposed number must appear on the page it cites.

---

## 1. What the founder decisions change for accuracy

| Decision | Consequence for the accuracy plan |
|---|---|
| Founders first, not CA firms or lenders | The first readers of Finioo's output are **VC analysts** (SaaS) and **bank credit officers** (hospital). VC analysts re-check integrity (does the BS balance, does CF tie, are SaaS metrics defined correctly) but rarely tax detail. Credit officers care about DSCR definition, minimum tax and the cost-of-project table. So **SaaS accuracy can be fully proven in-house**. Hospital **mechanics** can be proven in-house, but hospital **"bank-ready"** needs external eyes |
| AI does whatever it is asked, including 100 inputs at once | Accuracy can no longer lean on a human approving each AI diff. The engine itself must be robust to **any sequence of valid operations**. That calls for **stateful fuzzing of operation sequences** (§4.4), invariants on every commit and a zero-vs-null discipline (the PoC's `\|\|` defaults turned "0% premium" into 100%; `02 H-7`). Undo and history stay as a silent safety net |
| AI researches and proposes values the founder doesn't know | A new failure mode: **a hallucinated benchmark is a wrong number**, even when the engine is perfect. It needs a citation-faithfulness eval and visible provenance (§4.10) |
| Team = 1 engineer + Claude | Three things follow. (a) The test suite must be **generated and maintained cheaply**, which favours property, metamorphic and golden tests over thousands of hand-written examples. (b) **Independence is the main risk**: the same AI writing the engine and the oracle can repeat the same misreading, so third-party oracles carry more weight than self-built ones (§4.5). (c) No 13-FTE accuracy programme; the plan in §8 is sized for one person |
| CA not guaranteed, not from week 1 | Specs are signed by the founder and published. A **discrepancy register** records every judgement call with its primary-source quote, so a CA review later costs days, not months (§7.4) |
| Entity, VAT and billing undecided | Not an engine-accuracy issue. Finioo's own plan becomes golden model G7 once decided |

---

## 2. Five layers of "accurate", and who can prove each

1. **L1 Arithmetic kernel.** Pure functions with exact answers. Microsoft documents XIRR as iterative, "accurate within 0.000001 percent", giving up after 100 tries. Its published example (−10,000 / 2,750 / 4,250 / 3,250 / 2,750 on 1-Jan-08 … 1-Apr-09) returns **0.373362535** [MS-XIRR]. My independent bisection gives 0.373362534. The 1e-9 gap is exactly why every oracle test needs a stated tolerance (here 1e-8).
2. **L2 Accounting mechanics.** Double entry is mechanical. "Debits = credits", "RE(t) = RE(t−1) + NI − dividends" and "CF closing cash = BS cash" are mathematical identities. If the ledger is built correctly they hold by construction, so they can be tested exhaustively by machine. **This is where the PoC failed (BS plug, fabricated CF), and it needs no CA to fix or prove.**
3. **L3 Policy.** A standard gives the rule, and the rule can be quoted. Examples:
   - IFRS 15 decides gross vs net by control before transfer; the IASB publishes Examples 45–48A, with Example 48 as an agent case [IFRS15-IE].
   - Borrowing costs depend on the framework: IAS 23 capitalises, IFRS for SMEs s.25 expenses. The IASB voted 10 of 13 in Oct 2023 to keep expensing in the 3rd edition [IFRS-AP30D].

   The engine can implement **both** branches and test each against the quoted text. A CA's job is only to confirm which **default** fits a given founder.
4. **L4 Rule content.** Rates and thresholds come from law. They can be sourced from primary text: the NBR's Authentic English Text of the Income Tax Act 2023 [NBR-ITA]. They can be cross-checked against Big-4 summaries: PwC Tax Summaries, reviewed 31 Jul 2026 [PwC-CIT, PwC-OT]. **Applying** them to a specific entity (ITES eligibility, hospital VAT exemption, WPPF applicability) is professional judgement, so CA review is genuinely needed for "compliant" claims.
5. **L5 Assumptions.** Nobody can prove a future occupancy rate. Finioo shows ranges, sources and dates. A CA examining prospective financial information under ISAE 3400 also does **not** opine that the results will be achieved; they report only on whether the assumptions are a reasonable basis and the information is properly prepared [ISAE3400]. So a CA does not "make the forecast accurate" either. This is worth telling founders plainly.

**Conclusion:** L1 and L2 (and most of L3) are where the PoC failed and where competitors fail. In the 2026 Wall Street Prep test cited in rev 2, every AI spreadsheet tool failed on circularity and debt. All of that can be proven by an engineer with good tests. L4 needs a dated source discipline and, eventually, a CA. L5 needs honesty, not certification.

---

## 3. Engine design choices that make proof cheap

These are additions to rev 2 §6.2–6.3. Each one exists to make a class of test either possible or trivial.

### 3.1 Postings are generated by a small set of tested rules

Every economic event is posted by one of about **40 posting rules**. Each rule is a pure function from an event to journal lines, and the credit side is always derived as the exact negative of the debit side. Examples:
- `bill_subscription`
- `recognise_deferred_revenue`
- `accrue_salary`
- `pay_vat`
- `capitalise_idc`
- `draw_loan`
- `convert_safe`

Consequences:
- A trial-balance-per-period check (Σ all accounts = 0) is guaranteed, so it costs nothing to assert.
- **Each posting rule gets 2 hand-checked tests** (~80 tests in total). After that, correctness of the statements reduces to correct **mapping** of accounts to statement lines, plus correct **drivers**.

### 3.2 Cash flow computed two independent ways and required to agree

- **Indirect:** NI + non-cash items + Δ working-capital balances + investing and financing movements, taken from balance-sheet deltas (IAS 7).
- **Direct:** classify every journal line that touches a cash account by the **category of its counter-account** (operating, investing or financing).

The two derivations share no code past the ledger. A wrong account mapping, a wrong sign or a missing non-cash add-back makes them disagree. **This is an internal differential test that runs on every recalculation**, and it is far stronger than "BS balances", which a mapping error survives. This is new hard identity **H-13**.

### 3.3 Additional hard identities for founder models (added to rev 2's H-1 to H-12)

| # | Identity | Persona |
|---|---|---|
| H-13 | Direct-method CF = indirect-method CF, per category, per period | All |
| H-14 | Deferred revenue: opening + billings (ex-VAT) − recognised = closing; never negative | SaaS |
| H-15 | Share ledger: Σ holder shares = issued shares; granted + unissued pool = authorised pool; SAFE converted ⇒ SAFE liability/equity balance = 0 | SaaS |
| H-16 | Sources = uses of funds in every construction period (equity + debt drawn + IDC funded = capex + IDC + pre-op + WC margin) | Hospital |
| H-17 | Loss pool: opening + new losses − utilised − expired = closing; no utilisation beyond taxable profit; nothing older than the statutory limit | All (tax) |
| H-18 | Minimum-tax credit pool: opening + (minimum − regular, when positive) − utilised = closing | BD tax |
| H-19 | Determinism: same inputs + same engine version ⇒ identical output hash | All |

**What happens when a hard identity fails under "AI does whatever is asked".** A failed identity is **an engine defect, not a policy gate**. With valid inputs the identities hold by construction, so a failure means Finioo has a bug.
- The operation batch is rolled back.
- The user, the bot or the MCP caller sees "Finioo found an internal inconsistency; nothing was saved; this has been reported".
- A P0 bug is filed automatically, with the operation log attached.

Invalid inputs (wrong type, out of range, unknown reference) are rejected with machine-readable errors that the AI can fix itself. That is a type check, not an approval step. Soft guardrails (DSCR < 1.2, occupancy > 85%) **never block**.

### 3.4 Rounding: match Excel instead of half-even

Rev 2 chose half-even rounding to integer poisha at posting. Excel's `ROUND` rounds half away from zero, and Excel has no built-in half-even function. Finioo's main external oracles are Excel and LibreOffice workbooks, both independently built ones and Finioo's own export (§4.8). Half-even would create one-poisha differences that the tests must forgive, and forgiving tolerances hide real bugs.
- **Recommendation:** round half away from zero to integer poisha (or cents, for USD-functional models) at posting.
- Accounting standards do not prescribe a rounding method, and the bias of at most 0.5 poisha per posting is immaterial.
- Golden tolerance becomes **exact at the poisha for posted lines** and **≤ 1e-6 relative for rates and ratios**.
- *Decision for the founder; low risk either way.*

### 3.5 Explicit conventions, each tested both ways

Each of these is a named setting carried in the model, shown in exports, and covered by tests for every value it can take:
- **Interest day count:** monthly rate/12 vs actual/365. Bangladeshi bank practice is UNVERIFIED.
- **Payment timing:** beginning vs end of period.
- **Mid-period convention** for IRR/NPV.
- **DSCR definition:** local (NP + Dep + Int)/(P + I) vs CFADS/DS.
- **Borrowing-cost policy:** capitalise (IAS 23) vs expense (IFRS for SMEs s.25).
- **Revenue gross vs net**, per stream.

---

## 4. The test architecture: eight kinds of oracle, ranked by independence

The weakness of a one-engineer + one-AI team is **correlated error**: Claude writes the engine and Claude writes the test, and both carry the same misreading of IAS 23. The defence is to rank oracles by how independent they are from Finioo's own code and reasoning, and to require at least one **external** oracle for every module.

| Rank | Oracle | Independence | Covers |
|---|---|---|---|
| 1 | **Published answers by third parties**: Microsoft function docs, IFRS illustrative examples, YC SAFE guide, Bodmer exercise results, audited public statements | Highest; written before Finioo existed | L1, L2, L3 |
| 2 | **Third-party templates** (Foresight, Drivetrain, CFI, Cube): enter the same inputs and compare outputs | High; independent authors (their own bugs are possible, so compare headline lines only) | L2 |
| 3 | **Mathematical identities** (H-1 to H-19) and **properties** | High; derived from accounting truth, not from Finioo's code | L2 |
| 4 | **Metamorphic relations** (scale, split, zero, permute) | High; no expected values needed | L1, L2 |
| 5 | **N-version reference implementation** (Python, written from the spec only, in a separate Claude session with no access to the engine code) | Medium; same AI family, different code path and language | L2, L3 |
| 6 | **Hand-built Excel golden** (formulas, FAST-style layout, written from the spec only) | Medium; as above, plus the founder's manual spot checks | L2, L3 |
| 7 | **Finioo's own Excel export recalculated by LibreOffice/HyperFormula** | Low for logic (same author), high for export fidelity | Export |
| 8 | **Mutation testing** (Stryker plus domain mutants) | Not an oracle; measures how strong the others are | All |

### 4.1 Kernel oracles (L1)

- **Sources:**
  - Microsoft support examples for XIRR, XNPV, PMT, IPMT, PPMT, IRR, NPV, SLN, DB and DDB [MS-XIRR and siblings];
  - values recalculated in LibreOffice headless from a generated vector workbook;
  - closed-form identities. For example, total interest under equal-principal repayment is P·r·(n+1)/2.
- **Example known-answer vectors.** I computed these and they are reproducible:

| Case | Inputs | Expected |
|---|---|---|
| XIRR (Microsoft doc example) | −10,000 @1-Jan-08; 2,750 @1-Mar-08; 4,250 @30-Oct-08; 3,250 @15-Feb-09; 2,750 @1-Apr-09 | 0.373362535 (tolerance 1e-8) |
| Grace + equal principal | ৳100 cr, 3%/quarter, 8 quarters interest-only, then 28 equal instalments | Grace interest ৳24.0 cr; amortisation interest ৳43.5 cr; total ৳67.5 cr; instalment ৳3.5714286 cr |
| Grace + annuity | Same, annuity over 28 quarters | PMT ৳5.329323 cr; first instalment = interest 3.000000 + principal 2.329323; total interest ৳73.221054 cr |
| Minimum tax binding | Revenue ৳80.5 cr; regular tax 0 (loss) | Tax = 1% × 80.5 = ৳0.805 cr; MT credit pool +0.805 (carry-forward per [PwC-CIT]) |
| VAT pass-through | B2B invoice ৳100 net, 15% | AR 115; revenue 100; output VAT payable 15 |
| Lakh/crore parser | "দেড় কোটি", "1.5 cr", "১৫০ লাখ", "15,000,000" | All parse to 15,000,000.00 BDT |

- **Count:** ~120 vectors in stage 0, plus ~60 money/rounding/parser tests.

### 4.2 Property-based tests (L2)

- **Tool:** fast-check (MIT; 4.x; confirm the exact version with `npm view fast-check version` at setup, because sources disagree [FC]). It runs inside Vitest, which the PoC already uses.
- **Generator:** an `arbitraryModel()` that builds random but valid founder models. It draws from:
  - 1–6 revenue streams (subscription monthly or annual, usage, one-off, gross or net);
  - 0–30 roles;
  - 0–10 opex lines;
  - 0–5 assets;
  - 0–3 loans (grace, equal or annuity);
  - 0–4 equity events (priced round, post-money SAFE, pool top-up);
  - FX path on or off;
  - tax pack generic or BD;
  - horizons of 12–180 months.

  It is shrinkable, so a failure reduces to a minimal model that reproduces it.
- **Properties** (each asserted for every period of every generated model):
  1. Trial balance sums to 0.
  2. A = L + E.
  3. Direct CF = indirect CF (H-13).
  4. CF closing cash = BS cash; opening(t) = closing(t−1).
  5. RE roll-forward.
  6. Every roll-forward: fixed assets, debt, deferred revenue, AR, AP, VAT, tax payable, loss pool, MT credit, customers, MRR bridge.
  7. Aggregation: flows sum, stocks take the period-end value, rates are recomputed. Monthly → quarterly → FY is consistent for July–June and January–December fiscal years.
  8. No `NaN`, no ±∞ and no float in any posted amount (integers only).
  9. Accumulated depreciation ≤ cost; loan balance ≥ 0; a loan is fully repaid by maturity unless a balloon is set.
  10. Cap table sums to 100% fully diluted; the unissued pool receives 0 in any distribution.
  11. Determinism hash is stable across two runs and across Node and browser.
  12. Negative cash with no facility is reported as a funding gap and never shown as an asset.
- **Budget:** 1,000 runs per property on every PR (~seconds at the benchmarked ~29 ms per recompute); 50,000 nightly; seeds of failing cases saved as permanent regression tests.

### 4.3 Metamorphic relations (L1, L2): no expected values needed

| # | Relation | Catches |
|---|---|---|
| M1 | **Scale:** multiply every money input by k (10, 1/120) → every money output × k, within 1 poisha per posting; ratios unchanged | The PoC's USD-mode corruption (`02 C-8`) |
| M2 | **Presentation currency** changes no stored number; switching the display BDT → USD → BDT is the identity | Same |
| M3 | **Zero equals absent:** a stream with volume 0 gives outputs identical to deleting that stream | The `\|\|` default bug (`02 H-7`) |
| M4 | **Split:** two streams with half volume each = one stream with full volume (for linear drivers) | Double counting |
| M5 | **Permutation:** reordering streams, roles or assets in the model changes nothing | Order-dependent state |
| M6 | **Granularity:** a monthly model aggregated to FY = the same model run with annual periods, for drivers defined annually (within stated tolerance for intra-year timing) | Off-by-one, partial periods |
| M7 | **Time shift:** moving the start date by exactly 12 months shifts every non-tax output by 12 months (tax packs disabled) | Calendar bugs |
| M8 | **Gross/net equivalence:** for an agent stream, gross revenue − pass-through cost (principal view) and net revenue (agent view) give the same profit and cash, and different revenue | `02 C-4` telemedicine double count |
| M9 | **Policy toggle:** capitalising vs expensing borrowing costs leaves total cash identical; cumulative profit over the asset's life is equal once depreciation is fully run off | IDC errors |
| M10 | **Undo:** apply N operations then undo N → identical output hash to the start | Op-log bugs |

### 4.4 Stateful operation fuzzing: the "AI changes 100 inputs" test

- **Tool:** fast-check model-based testing (`fc.commands`) over the **Operation catalogue**: `set_driver`, `add_stream`, `delete_role`, `add_loan`, `convert_safe`, `bulk_set` and so on.
- **Each run:** 1–200 random operations, including bulk operations touching up to 100 inputs and deliberately invalid operations.
- **After every commit:**
  - all hard identities hold;
  - invalid operations were rejected with a typed error and no partial write;
  - `explain()` still resolves for every output line.
- **At the end:** undo-all restores the original hash, and replaying the log reproduces the final hash.
- **Budget:** 300 runs per PR; 5,000 nightly.
- This is the main **substitute for human approval of AI edits**: a bulk edit of any size cannot leave the model internally inconsistent.

### 4.5 Golden models built independently (Excel), and the independence protocol

Rev 2 required that golden models be "built from scratch in Excel by the finance domain lead (a practising CA)". Without a CA, use this protocol so that a golden model is still an *independent* oracle:

1. **Spec first, in prose.** A one-page spec per golden model, covering inputs, policies and conventions, **with the primary-source quote for every policy**: the IFRS paragraph, the Act section or the PwC line with its review date. The founder signs it and it is committed to the repo.
2. **Oracle session.** A separate Claude session with **no access to the engine repository** builds the workbook from the spec. It must write **formulas, not values** (via openpyxl), in a FAST-style layout: one formula per row, left-to-right time, inputs separated from calculations, plus check rows. The ICAEW Financial Modelling Code is used as the style guide [ICAEW-FMC]. LibreOffice headless recalculates the workbook and the values are extracted.
3. **Founder spot checks.** About 20 cells per golden model are checked with a calculator against the spec: first and last period of each schedule and every policy-sensitive line. Each check is recorded.
4. **Engine session.** The engine is built from the same spec.
5. **Triage.** Every disagreement goes to the **discrepancy register** with the evidence, the decision and the source quote. Neither side "wins" by default.
6. **External anchors.** Every golden model must also reproduce at least one rank-1 or rank-2 oracle (§4.6–4.7), so that correlated misreadings are caught by an author who is not Claude.

**Why this matters, with a real example.** Rev 2 notes that the illustrative hospital script from `seg-healthcare §9.7` "is not a seed". On inspection, `scratchpad/model/h.py`:
- labels `staff_per_bed = 0.20` (৳20 lakh) as "12 lakh" in a comment;
- has no balance sheet or working capital;
- finances IDC from the loan but computes equity on capex excluding IDC.

These are exactly the slips that a second independent build plus the identity checks would catch. Spreadsheet field audits show this is normal, not exceptional: Panko's survey of later, better-designed audits finds errors in at least 86% of audited spreadsheets, with cell error rates of 1–5% [PANKO]. **An Excel golden model is an oracle only once it has itself passed the identity checks.** The Excel golden carries the same check rows as the engine: BS balance, CF tie and roll-forwards.

### 4.6 Third-party reproductions (rank 1–2)

| ID | Source | What to reproduce | Status of answer key |
|---|---|---|---|
| T1 | Microsoft function documentation [MS-XIRR] | Every documented example for the financial functions Finioo uses | Published values |
| T2 | **IFRS 15 Illustrative Examples** (IFRS Foundation HTML, 2026 edition) [IFRS15-IE] | Ex. 18 (health club, 100/month straight-line), Ex. 22 (right of return: revenue 9,700, refund liability 300, asset 180), Ex. 23A/23B (price concessions: 80,000 / 50,000), Ex. 45/48 (agent), Ex. 46 (principal), Ex. 53 (non-refundable upfront fee) | Published in the text. Examples beyond Ex. 24 were not read in full today: **read and transcribe before use** |
| T3 | **YC Post-Money SAFE User Guide** [YC-SAFE] | Conversion examples: SAFE ownership = investment ÷ post-money cap, then conversion in a priced round with pool | Published. Transcribe exact figures from the PDF (not opened today, so UNVERIFIED) |
| T4 | **Ed Bodmer, "Project Finance Model Funding and Sculpting Exercise"** [BODMER] | Funding with up-front or pro-rata equity, IDC (circular), DSCR-sculpted repayment, DSRA; the page invites comparing results with his | His results are downloadable; confirm the file is still available |
| T5 | **Foresight Runway Budgeting Tool ($0+)** and **Standard Financial Model ($149)** [FORESIGHT]; Drivetrain free SaaS three-statement template [DRIVETRAIN]; CFI and Cube free three-statement templates [CFI, CUBE] | Enter identical inputs into the template and into Finioo; compare revenue, EBITDA, closing cash and BS totals on ~20 headline lines | Templates are independent but **not authoritative**. A mismatch is triaged, not assumed to be Finioo's fault. Licences allow personal use; do not redistribute |
| T6 | **KPMG Guide to annual financial statements: Illustrative disclosures** (Sept 2025; March 2026 edition) [KPMG-IFS] | Cash-flow derivation: from the illustrative opening/closing balance sheet and P&L, Finioo's indirect CF builder reproduces the operating, investing and financing subtotals for the subset of items Finioo models | The statements are published. The full entity is complex (acquisitions, OCI), so use a **subset reconciliation** |
| T7 | **IFRS for SMEs 3rd edition, Illustrative Financial Statements** (companion volume to the Feb 2025 standard; effective 1 Jan 2027) [IFRS-SME] | Same as T6, simpler entity | Availability or pricing for free download is UNVERIFIED |
| T8 | **a16z "16 Startup Metrics"** [A16Z] and rev 2's metric registry (`02 §5`) | Definitions (bookings vs revenue, recurring vs total, blended vs paid CAC). Each KPI gets two worked examples computed by hand from the definition | Definitions published; examples are self-built (rank 6) |

### 4.7 Public-statement replays (rank 1): audited numbers that must reconcile

The idea: take a real company's audited **opening** position and **actual** flows for a year, push them through Finioo's posting layer, and require Finioo's **closing** position and cash flow to match the audited ones, within the reporting rounding. This tests the ledger and statement derivation against reality, not against Finioo's own beliefs.

| ID | Entity | Accessible data | Test | Verified today? |
|---|---|---|---|---|
| R1 | **Square Hospitals Ltd** (Dhaka; 49.94% associate of Square Pharmaceuticals PLC) | Summarised financials in Square Pharma's FY2024-25 annual report, note 05 [SQ-AR25] | **Equity roll-forward** (below) and **equity-method share** | **Yes**: numbers extracted from the PDF |
| R2 | **GPT Healthcare (ILS Hospitals)**, Eastern India mid-market, 5 hospitals, 719 beds | FY26 investor presentation (`seg-healthcare` S7); full annual report via NSE/BSE (listed; annual-report URL UNVERIFIED) | Standalone BS FY25 → FY26: PPE roll-forward (additions − depreciation), borrowings roll-forward, equity roll-forward, CF subtotals | Presentation verified in `seg-healthcare`; AR not opened |
| R3 | **Narayana Hrudayalaya** standalone FY2026 (year ended 31 Mar 2026) | NSE integrated filing (Ind AS), standalone and consolidated versions, 22 May 2026 [NSE-NH] | PPE, borrowings, lease and equity roll-forwards; IDC disclosed in the PPE note if any | Filing located; contents not read |
| R4 | **Apollo Hospitals Enterprise** FY2025-26 | Annual report on the NSE archive, updated 28 Aug 2026 [NSE-APOLLO] | Same as R3 (standalone) | Report located; contents not read |
| — | **Evercare Dhaka** | Unlisted; no public statements found | Not usable as a replay. Use only the press-reported acquisition value per bed (`seg-healthcare` S15) as a guardrail input | — |

**R1, worked and verified (amounts in Taka, from [SQ-AR25] note 05):**

| Square Hospitals Ltd | 30 Jun 2024 | 30 Jun 2025 |
|---|---|---|
| Current assets | 548,939,578 | 798,049,728 |
| Non-current assets | 4,068,061,908 | 4,119,706,158 |
| Current liabilities | 1,232,142,446 | 1,204,617,110 |
| Non-current liabilities | 492,879,184 | 194,630,522 |
| **Net assets (derived)** | **2,891,979,856** | **3,518,508,254** |
| Gross revenue | 6,181,629,988 | 6,872,604,838 |
| Profit from operations | 738,646,255 | 926,193,056 |
| Profit after tax = total comprehensive income | 468,759,024 | 626,528,398 |
| Square Pharma's share of profit | 234,086,537 | 312,872,619 |

**Checks a test can assert exactly:**
1. **Net assets FY24 + TCI FY25 = net assets FY25**: 2,891,979,856 + 626,528,398 = 3,518,508,254, **difference 0**. This implies no dividends or other equity movements in FY25, or that they net to zero.
2. Share of profit ÷ PAT = **0.4993750** in both years. The holding is 49.9375%, shown as "49.94%" in the report. This tests that Finioo stores the exact percentage, not the rounded display.
3. Bangladesh hospital ratios for guardrails, all derived:
   - operating margin **13.5%**;
   - net margin **9.1%**;
   - revenue growth **11.2%**;
   - ROE on average equity **19.5%**.

   These replace the "7.6% net margin (FY24)" in `seg-healthcare` as the latest local data point.

R1 is small, but it is the only **Bangladeshi** hospital with audited numbers in the public domain that I found. It anchors the hospital template's sanity bands to a real local operator.

### 4.8 Differential testing (rank 5 and 7)

1. **N-version Python reference (rank 5).**
   - A separate Claude session implements the **G1 and G2 core mechanics** in about 1,500 lines of plain Python: posting rules, the three statements, debt, tax and SAFE.
   - It is written from the published specs only and never sees the TypeScript.
   - Nightly, 1,000 random models from `arbitraryModel()` are serialised to JSON and run in both.
   - All posted amounts must match exactly; metrics must match within 1e-9 relative.
   - Disagreements are triaged into the discrepancy register.
   - Cost: about 2–3 weeks of Claude time, which is cheap. Value: it is the most powerful single defence against logic bugs in a one-engineer team.
2. **Excel export round-trip (rank 7).**
   - Every golden model and 100 random models are exported to `.xlsx` with live formulas for the driver layer.
   - The export is recalculated headless in LibreOffice, with HyperFormula as an alternative (GPLv3, or a commercial licence [HYPERFORMULA]; acceptable for internal test tooling that is not distributed; confirm with counsel if bundled).
   - Every driver-layer cell must equal the engine within the posting tolerance.
   - This proves the export a founder sends to a VC is **the same model**. It is a direct answer to `03 §4.4` deal-breaker #3 ("No Excel export with formulas").
3. **PoC vs new engine.** Not useful as an oracle, because the PoC is wrong (2.5/10). Use the PoC's healthtech scenario only as a **migration fixture**: the new engine's SaaS template, fed corrected inputs, must explain *why* the numbers differ, citing the 02-audit defect IDs.

### 4.9 Mutation testing (measures the oracles)

- **Code mutants:** StrykerJS with the Vitest runner [STRYKER] on `engine/ledger`, `engine/subledgers`, `engine/tax` and `engine/metrics`. Target **mutation score ≥ 80%** on these modules by stage 4, measured incrementally per PR.
- **Domain mutants:** a catalogue of 40 deliberate modelling errors injected into the golden model definitions. Each must be caught by at least one test. Examples:
  - map deferred revenue to AR;
  - flip the sign of depreciation;
  - shift the loan drawdown by one period;
  - post VAT as revenue;
  - apply churn after new adds;
  - compute DSCR with EBITDA instead of CFADS;
  - capitalise IDC after commissioning;
  - convert a SAFE pre-money instead of post-money;
  - use the rounded 49.94% instead of the exact holding.

  **Each surviving mutant is a missing test, and the suite is not "done" until it is written.**

### 4.10 Accuracy evals for the AI layer (L5 provenance, plus L1–L2 through the bot)

| Eval | What it checks | Gate |
|---|---|---|
| **Number traceability** (from rev 2) | Every number the bot states resolves to a model cell or a cited source | 0 untraceable numbers |
| **Citation faithfulness (new)** | When the AI researches and proposes a value (e.g. "SaaS seed-stage monthly logo churn 2–4%"), the cited URL is fetched and the number, or the range endpoints, must appear on the page; the access date is stored | ≥ 98% faithful; 0 fabricated URLs |
| **Range honesty** | Proposed values come as a range plus a point estimate and a source type (primary data / analyst report / blog / AI estimate) | 100% labelled |
| **Bulk-edit fidelity** | "Raise all engineering salaries 12% from July and push every hire by one quarter" → the exact intended set of operations (precision and recall on the targeted inputs) | ≥ 95% exact; **0 wrong-target writes** on the dangerous subset (cash, debt, equity) |
| **Explain correctness** | "Why is March cash −৳2.1 Cr?" is answered with the actual top-3 drivers from the lineage, not plausible prose | Spot-checked weekly |

---

## 5. Golden-model catalogue and order

### 5.1 Order and rationale

| Order | ID | Model | Why this position | External anchors |
|---|---|---|---|---|
| 1 | **G1** | **SaaS seed founder model** in two variants: G1-BD (BDT functional, Jul–Jun FY, BD tax estimate pack) and G1-GL (USD functional, Jan–Dec FY, generic tax) | Founder persona A; the founder's own domain; exercises the most common founder mechanics (subscriptions, annual prepay, CAC, headcount, SAFE → priced round, runway). Smaller than G2, so it validates the ledger, statements and test harness first | T1, T2 (Ex. 18 and Ex. 53), T3, T5 (Foresight/Drivetrain), T8 |
| 2 | **G2** | **250-bed hospital feasibility** (Bangladesh) | Founder persona B; exercises construction, IDC, grace debt, DSCR, minimum tax, loss pools and WDV tax depreciation, all absent from G1 | T1 (loan vectors), T4 (Bodmer), R1 (Square Hospitals bands), R2–R4 (Indian replays) |
| 3 | R1–R4 | Public-statement replays | Ledger versus reality | Audited statements |
| 4 | T6/T7 | IFRS illustrative statements: CF derivation subset | Standards-level presentation | KPMG / IFRS Foundation |
| 5 | G3 | Diagnostic centre / clinic (variant of G2: no construction, leased premises, heavy equipment) | Most common real BD project size | R1 bands |
| 6 | G5 | BetterHealth on the SaaS template (dogfood) | Real data from the company | Founder's own books |
| 7 | G7 | Finioo's own plan (once entity, VAT and billing are decided) | Dogfood | — |

Rev 2's "trading SME" golden model (G2 in rev 2) is **dropped from V1**, because SMEs are not the beachhead.

### 5.2 G1 spec: SaaS seed founder model

- **Horizon:** 60 months: monthly for 36, then annual. Start 1 Jan 2027 (G1-GL) or 1 Jul 2026 (G1-BD).
- **Opening position:** cash $250k / ৳3 cr; share capital from founders 9,000,000 shares; unissued pool 1,000,000.
- **Revenue:**
  - Three plans (Starter / Pro / Business), with 30% of new Pro and Business customers on **annual prepay**. This drives deferred revenue and H-14.
  - One-off onboarding fee on Business, recognised over 12 months as a non-distinct setup fee, mirroring IFRS 15 Ex. 53.
  - Expansion through plan upgrades: 1.5% of Pro per month moves to Business.
  - Logo churn by plan.
  - Paid acquisition by channel (spend → CPA → new customers); organic as % of base, with a saturation cap.
- **COGS:** hosting per active customer; payment fees as a % of **billings** (not revenue); support headcount by ratio.
- **People:** 14 roles with start dates, salaries, an annual increment, employer on-cost % (G1-BD: two festival bonuses as an option), and a hiring plan pulled forward after the round.
- **Opex:** tools per head, rent, marketing by channel, professional fees.
- **Capex:** laptops (3-year straight line).
- **Equity:**
  - Post-money SAFE of $500k at a $5m post-money cap in month 3. Its conversion reproduces T3's structure: 1,111,111 SAFE shares on a 10,000,000-share base, SAFE price $0.45.
  - Series A in month 18: $3m at $15m pre-money (fully diluted, including converted SAFE shares, no pool top-up). Price $1.35; 2,222,222 new shares; Series A 16.67%; SAFE 8.33% post. A second case adds a **pre-money pool top-up** (the option-pool shuffle) to test `02 H-12`'s ESOP error.
- **Debt:** none in base; a venture-debt variant adds $500k, 12 months interest-only, then 24-month annuity.
- **Tax:**
  - G1-GL: generic flat 21% on positive taxable profit, losses carried forward indefinitely (user-set, labelled "generic").
  - G1-BD: estimate pack (§6), with the ITES exemption **toggle off by default** and a second run with it on.
- **VAT:** G1-BD runs with VAT 15% on domestic B2B billings as a pass-through, and with VAT off (export of service). The VAT treatment of SaaS exports is UNVERIFIED.
- **Outputs compared:** 60 lines × 48 periods ≈ **2,900 cells**, plus 25 KPIs:
  - MRR bridge reconciles to 0;
  - NRR/GRR (trailing 12 months);
  - blended and paid CAC;
  - GM-adjusted LTV;
  - payback;
  - burn multiple (quarterly);
  - Rule of 40 (YoY + EBITDA margin, trailing 12 months);
  - runway and cash-zero date;
  - fully diluted cap table after each event.

### 5.3 G2 spec: 250-bed hospital feasibility (Bangladesh)

Inputs start from `seg-healthcare §9.7`'s illustrative case, made internally consistent and extended:

- **Timeline:** 24-month construction (monthly), S-curve capex; tranche 1 of 150 beds commissioned at month 25; tranche 2 of 100 beds at month 49; 10 operating years (annual). Year 1 is also produced monthly so a partial year can be tested.
- **Capex (৳ cr):**
  - building and MEP 200 (book life 40 years; BD tax 5% WDV);
  - medical equipment 140, of which 60% is USD-priced with a simple landed-cost stack: duties and taxes as user % per [PwC-OT] illustrative template (CD per HS code, AIT 5%, AT 7.5%, VAT 15%); creditability is a toggle;
  - IT 12;
  - furniture 16;
  - pre-operating 16;
  - contingency 16.
- **Funding:** 60:40 debt:equity on project cost (H-16 sources = uses); equity first, then pro-rata.
  - Term loan at 12.5%, **10-year tenor including 3-year grace** (mirroring IFC #42687 Labaid: a BDT loan, 10-year tenor, 3-year grace [IFC-LABAID]), quarterly equal principal.
  - Variant: annuity.
- **Borrowing-cost policy:** run **both** IAS 23 capitalisation (default if the entity is a PIE on full IFRS) and IFRS for SMEs s.25 expensing. Under IAS 23, capitalisation stops **per tranche** at commissioning.
- **Operations:**
  - 3 bed categories (ward / cabin / ICU) × occupancy ramp (bank case 30/40/55/62/68%) × ARPOB ৳42,000 + 6%/yr;
  - OPD and diagnostics as capacity × utilisation × price;
  - pharmacy at margin;
  - doctor fees modelled as principal (gross revenue + fee cost) **and** as agent (net), checked with M8;
  - staff by ratio; consumables 22%; other variable 15%; fixed costs with inflation.
- **Working capital:** AR days by payer (self-pay 2, corporate 60, insurance 45; UNVERIFIED defaults); inventory 30 days; AP 45 days.
- **Tax (BD estimate pack):**
  - CIT 27.5% (25% with an explicit bank-transactions attestation);
  - minimum tax 1% of gross receipts, with excess carried forward against later regular tax [PwC-CIT];
  - losses carried forward 6 years;
  - WDV tax depreciation by class;
  - pre-commencement expenses amortised at 20%;
  - hospital VAT exemption assumed with input VAT **not** recoverable (UNVERIFIED; a toggle).
- **Outputs compared:** cost of project and means of finance; 10-year three statements; DSCR yearly/min/average in **both** definitions; project and equity IRR (XIRR on dated flows) with and without terminal value; NPV; payback; EBITDA and cash break-even occupancy (goal seek); tornado on occupancy, ARPOB, capex +15%, 6-month delay, +200 bp. About **120 lines × 14 periods ≈ 1,700 annual cells + 36 monthly periods ≈ 5,000 cells**.
- **External anchors:**
  - The Bodmer exercise (T4) reproduced as a separate test, for IDC circularity and DSRA when added.
  - Loan vectors from §4.1.
  - R1 bands: steady-state operating margin around Square Hospitals' 13.5% (FY25) and Indian EBITDA comps of 17.5–21% (`seg-healthcare §4.2`).

---

## 6. Tax and VAT content: what can be sourced from primary text, and how to date it

### 6.1 The rule-pack record (each parameter is data, never code)

```
{ id: "bd.cit.other_company.rate", value: 0.275,
  applies: { income_years: "2026-27..2030-31", entity: "non-listed company" },
  condition_variant: { value: 0.25, condition: "all receipts and payments by bank transfer (user attestation)" },
  primary_source: { title: "Income Tax Act 2023 (Authentic English Text) + Finance Act 2026", url: "...", section: "..." , quote: "..." },
  secondary_source: { title: "PwC Tax Summaries – Bangladesh – Taxes on corporate income", url: "...", reviewed: "2026-07-31" },
  verified_as_of: "2026-10-20", verified_by: "founder+Claude", status: "SECONDARY-VERIFIED",
  ca_reviewed: null, expires: "2027-06-30" }
```

**Status ladder:**
- **UNVERIFIED:** a guess or a press report only. Never used as a default; requires the user to opt in.
- **SECONDARY-VERIFIED:** a Big-4 summary or official press release, dated.
- **PRIMARY-VERIFIED:** the section of the Act, Finance Act or SRO is quoted.
- **CA-REVIEWED:** applied to a template by a CA, with name and date.

The tax pack shows the **lowest** status of any parameter used in the model, as a badge on every output.

**Expiry:** every BD parameter expires on 30 June after the next Finance Act. CI fails if any shipped parameter has expired, which forces the July update.

### 6.2 Bangladesh items for founder models (status as of 2026-10-20)

| Parameter | Value | Best source found | Status | Notes |
|---|---|---|---|---|
| CIT, non-listed company | 27.5%; 25% if all transactions are through banks; set for AY 2026-27 to 2030-31 | PwC, reviewed 31 Jul 2026 [PwC-CIT]; UNB budget report (`seg-healthcare` S22) | SECONDARY-VERIFIED | Primary: the Finance Act 2026 text was not fetched (PwC's Finance Act PDF returned HTTP 403 today) |
| Minimum tax on gross receipts | 1% general; 0.2% for manufacturing in the first 3 years; higher for tobacco, beverages and mobile operators | [PwC-CIT] | SECONDARY-VERIFIED | |
| Carry-forward of excess minimum tax | "Turnover tax paid in excess of regular tax … allowed to be carried forward" against later regular tax | [PwC-CIT] (quoted) | SECONDARY-VERIFIED | Conditions UNVERIFIED |
| Business loss carry-forward | 6 years; unabsorbed depreciation indefinitely | PwC Deductions (`seg-healthcare` S20) | SECONDARY-VERIFIED | Primary: ITA 2023 English text [NBR-ITA] |
| Tax depreciation | Buildings 5%, machinery 10%, computers 25%, furniture 10% (WDV); pre-commencement 20% | PwC Deductions (`seg-healthcare` S20) | SECONDARY-VERIFIED | |
| **ICT/ITES/software income exemption** | Exempt 1 Jul 2024 to **30 Jun 2027** for listed activities (including software development and SaaS), conditional on return filing; added by Finance Act 2024 to the Sixth Schedule | Legal summary [LEGALSEBA]; Daily Star on expiry [DS-ITES] | **UNVERIFIED** for Finance Act 2026 changes | Default **off**. The industry has asked for an extension to 2031 and the IMF has recommended ending it. **It expires inside G1-BD's horizon**, so the pack must switch it off from FY2027-28 unless a later Act extends it |
| VAT standard rate | 15% | [PwC-OT], reviewed 31 Jul 2026 | SECONDARY-VERIFIED | Reduced rates 1.5–10% exist |
| **Turnover tax / VAT registration** | **4% turnover tax for turnover ৳30–50 lakh (enlistment); registration compulsory above ৳50 lakh** | [PwC-OT]; TBS/BSS and DFDL on the 2025 ordinance [DFDL-VAT] | SECONDARY-VERIFIED (sources partly conflict) | **Rev 2 used ≈৳3 Cr. That is the pre-2025 structure and is now out of date** |
| Hospital/diagnostic VAT exemption | "Widely understood" to be exempt under the First Schedule | None primary found today | **UNVERIFIED** | Toggle; if exempt, input VAT is a cost |
| Import stage (equipment) | CD per HS code; AIT 5%; AT 7.5%; VAT 15% (PwC illustrative template, total incidence 52% in its example) | [PwC-OT] | SECONDARY-VERIFIED (as an illustration) | The HS 9018/9022 rates and concessions are UNVERIFIED. Founders enter their supplier's TTI quote |
| WPPF 5% of net profit | Applicability thresholds | — | UNVERIFIED | V1.x |
| Reporting framework | PIE status under FRA 2015: revenue Tk 5 cr **plus** one of 50 employees / Tk 3 cr property / Tk 1 cr liabilities (as summarised by DCCI) | [DCCI-FRA] | SECONDARY (2015 summary) | A 250-bed hospital will almost surely be a PIE, which implies full IFRS and IAS 23 capitalisation. A small SaaS company may not be |
| IFRS for SMEs 3rd edition | Issued 27 Feb 2025; effective 1 Jan 2027; borrowing costs still expensed (s.25) | [IFRS-SME], [IFRS-AP30D] | SECONDARY-VERIFIED (IASB) | Adoption by Bangladesh's FRC: UNVERIFIED. A reported FRC circular of 24 Jun 2026 on IFRS 19 is UNVERIFIED |

**Primary-text availability:**
- The NBR has published the **Authentic English Text of the Income Tax Act 2023** [NBR-ITA]. Per DFDL, it incorporates amendments **up to Finance Act 2024 only** [DFDL-ITA]. Finance Act 2025 and Finance Act 2026 changes must be overlaid from the Finance Act texts (Bangla gazette) or Big-4 summaries.
- The NBR also issued a press release on the authentic English texts of the **VAT Act 2012** and the **Customs Act 2023** (PDF dated Nov 2025). Its content was not machine-readable today, so the English VAT text still needs to be located.
- **Action, about 3 days of founder + Claude time:** download the three English texts and the Finance Act 2026 (Bangla), extract the sections for the ~25 parameters above, quote them into the rule-pack records, and raise each record to PRIMARY-VERIFIED where the text is unambiguous.

### 6.3 Global SaaS founders

**Ship no US, UK or India tax pack in V1.** Ship a **generic pack** instead:
- user-set CIT %;
- loss carry-forward years (or unlimited) and an optional cap on usage as a % of profit;
- VAT/GST/sales tax as a pass-through % with a settlement lag;
- no minimum tax.

Label it "generic: set by you". The accuracy claim for global founders is therefore purely about mechanics (L1–L2). That is provable and is what a VC analyst checks.

---

## 7. Public claims policy, and the moment a CA becomes necessary

### 7.1 Allowed now, without a CA (once the matching test stage is green)

| Claim | Precondition | Wording rule |
|---|---|---|
| "Statements are generated from balanced double-entry postings, with no plugs" | Stage 1 green | Factual description of the mechanism |
| "N automatic checks run on every change; your model can't be saved in an inconsistent state" | Stage 1 green; N comes from the live suite | Publish the list of identities |
| "Cash flow is computed two independent ways and they must agree" | H-13 live | — |
| "Financial functions match Excel to 8 decimal places, tested against Microsoft's documented examples" | Stage 0 green | Name the functions |
| "Reproduces M published reference cases to the taka/cent; see the accuracy page" | Each case green in CI | List each case and its source; never generalise to "all models are correct" |
| "Every assumption the AI proposes shows its source and date" | Citation eval ≥ 98% | — |
| "Your Excel export recalculates to the same numbers" | §4.8.2 green | — |
| "VC-standard SaaS metrics with published definitions" | Metric registry tests green | Link to the definitions |
| "Bangladesh tax **estimates** based on [source], verified as of [date]; not tax advice" | Rule pack at least SECONDARY-VERIFIED | The badge shows the status |

**Required on every export:**
- "Prospective financial information prepared by [user]. Finioo checks internal consistency, not the reasonableness of assumptions. Not audited, reviewed or assured."
- On a BD pack: "Tax and VAT figures are estimates (status: …)".

### 7.2 Not allowed without CA review (and some never)

| Phrase | When it can be used |
|---|---|
| "Accountant-grade", "CA-verified", "reviewed by chartered accountants" | Only after a named CA or firm has reviewed the methodology, and only with scope and date ("Methodology reviewed by X, Oct 2027: G1, G2 and the BD rule pack FY2027-28") |
| "IFRS-compliant", "BFRS-compliant" | **Never as a blanket claim.** At most "presentation follows IFRS (policy choices: …)", after CA review |
| "NBR-compliant", "tax-compliant", "VAT-compliant" | After CA or tax-adviser review of the pack, and only for the reviewed entity types |
| "**Bank-ready**", "loan-ready", "bankable feasibility" | After the CA trigger in §7.3, **and** after at least 1 credit officer has accepted a Finioo pack for appraisal |
| "Certified", "audited", "assured", "guaranteed accurate" | **Never.** A product can't be certified; an ISAE 3400-style examination is a per-engagement opinion by a practitioner [ISAE3400] |
| "Investor-ready" | Allowed only as "investor-ready format" (layout, metrics, export). It must not imply that the numbers were validated |

### 7.3 The moment a CA review becomes necessary (hard triggers)

1. **Before any "bank-ready" label, or before charging for a "bank / loan pack" product.** Hospital founders submit to banks, and a credit decision may rest on the output. Until then the hospital export is watermarked **"Draft for review by your CA/banker"** and offers a "send to my CA" share link.
2. **Before the BD tax pack defaults to "on"** without an estimate badge, and before any NBR/VAT compliance claim.
3. **Before a policy default that changes profit materially** is shown without a toggle. Examples: IDC capitalisation default for hospitals; hospital VAT exemption default.
4. **When the discrepancy register holds 5 or more open "policy/interpretation" items** that the primary sources cannot settle.
5. **When a user's CA disputes a Finioo number** and the team cannot settle it from primary text within 5 working days.

**What is NOT a trigger:** SaaS founder models with the generic tax pack. These can be sold and marketed on the L1–L2 claims indefinitely without a CA.

### 7.4 Make the eventual CA review cheap: the "review packet"

When a CA becomes available, even for a fixed-fee 3–5 day engagement, hand them:
- the G1 and G2 specs and Excel goldens;
- the discrepancy register;
- the rule-pack table with sources;
- the list of policy toggles and defaults;
- the export disclaimer text;
- 2 sample exports.

Ask for findings on **defaults, policies and wording**, not on arithmetic, which the suite already proves. Output: dated sign-off records that move rule-pack items to CA-REVIEWED, plus the scoped claim in §7.2.

**Interim external eyes (no CA needed):**
1. **The founder's own CA, for hospital persona B.** Every hospital promoter has an auditor or CA, so the "send to my CA" link turns each of them into a reviewer. Log their comments as discrepancy items.
2. **ICMAB cost accountants, ACCA members or retired bank credit officers** in Dhaka for paid one-off reviews. They cannot use "CA" in claims.
3. **A VC analyst or fractional CFO** reviewing G1.
4. **A public "find a wrong number" bounty:** for example ৳5,000 or $50 for any reproducible error against a stated policy, with the fix and test credited on the accuracy page. This is cheap, credible to founders, and generates independent tests.

### 7.5 Public accuracy page (live from closed beta)

The page publishes:
- suite size by kind (unit / property / metamorphic / golden cells / replays / evals);
- the list of identities;
- golden and replay cases with sources;
- the mutation score;
- the rule-pack table with statuses and dates;
- open discrepancy items (counts and categories);
- known limitations (§10);
- bounty results.

This is Finioo's substitute for a CA's signature, and it is something no competitor found in the research publishes (`rev 2 §5 #1`).

---

## 8. Staged accuracy plan for 1 engineer + Claude

Weeks are counted from the start of engine work. Accuracy work is interleaved with the build (about 35–40% of engine effort); it is not a separate team. Counts are **cumulative** and are targets. Claude writes most of the tests; the founder reviews specs, spot-checks goldens and triages discrepancies.

| Stage | Weeks | Builds | New tests (approx.) | Cumulative | Exit gate |
|---|---|---|---|---|---|
| **S0 Kernel truth** | 1–3 | Money type (integer poisha/cents, ROUND half away), lakh/crore/Bangla parser, calendar/FY, financial functions | 60 money/parser + 120 function vectors (Microsoft examples, LibreOffice-recalculated workbook, closed forms) + 10 properties | **~190 tests; 10 properties** | 100% green; property runs 1,000/PR |
| **S1 Ledger truth** | 3–6 | CoA, ~40 posting rules, statements, direct + indirect CF, H-1–H-4, H-12, H-13, H-19, `arbitraryModel()` generator, op log, undo | 80 posting-rule tests; 12 identity properties; 10 metamorphic; op-sequence fuzz (300/PR) | **~300 tests; 22 properties; fuzz** | 50,000 nightly property cases clean for 7 consecutive nights; M3 (zero = absent) and M1 (scale) green |
| **S2 SaaS golden (G1)** | 6–10 | Subscriptions + deferred revenue, MRR engine, headcount, opex, light capex, equity + post-money SAFE + pool, generic tax, BD estimate tax v0, metrics registry | G1 spec + independent Excel (≈2,900 cells as 1 golden suite, ~60 line assertions); T1 complete; T2 (Ex. 18, 53 and agent cases: 6); T3 SAFE (10); T5 (Foresight or Drivetrain, ~20 headline lines); 25 KPIs × 2 worked examples (50); H-14 and H-15 | **~420 tests + ~3,000 golden cells** | G1-GL and G1-BD exact at the poisha; all T-cases green; **public claims of §7.1 for SaaS allowed** |
| **S3 Hospital golden (G2) + replays** | 10–18 | Construction calendar, capex classes and currency, landed-cost stack, funding plan (H-16), term loan (grace, equal/annuity), IDC both policies, tax WDV, minimum tax + MT credit (H-18), loss pool (H-17), WC days by payer, IRR/XIRR, NPV, goal seek, sensitivity | 60 debt/tax unit vectors; G2 Excel (≈5,000 cells); T4 Bodmer reproduction; R1 Square (4 exact checks); R2 or R3 Indian standalone replay (~30 roll-forward checks); M8 and M9 | **~560 tests + ~5,000 golden cells + 2–3 replays** | G2 exact; R1 exact; R2/R3 within reporting rounding. Hospital output still watermarked "Draft for your CA" |
| **S4 Differential + rule pack + mutation** | 18–24 | Python N-version reference (G1+G2 core); Excel export round-trip; BD rule pack with ~25 PRIMARY- or SECONDARY-VERIFIED records and expiry CI; Stryker; domain-mutant catalogue; citation-faithfulness eval | 40 rule-pack record tests + 20 tax scenario tests; 40 domain mutants; 50 AI-eval cases for accuracy (bulk edits, citations); nightly differential on 1,000 random models | **~700 tests + nightly differential (1,000 models) + mutation score ≥ 80% on the core** | Differential clean for 14 nights; 0 surviving domain mutants; accuracy page published |
| **S5 External eyes** | Whenever available (target: before hospital "bank-ready") | CA review packet; customers' CAs; bounty | Each external finding becomes ≥ 1 regression test | Grows | §7.3 triggers satisfied → scoped CA claim |

**Running cost in CI:**
- per PR: under 3 minutes (unit + 1,000 property runs + golden suites);
- nightly: about 30–60 minutes (50,000 properties, 5,000 op-fuzz runs, 1,000-model differential, incremental Stryker).

This fits a single GitHub Actions runner.

**The PoC lesson.** 10 of 36 engine tests fail today because the tests were written once and the engine drifted. Here, **golden suites and properties are CI-blocking from S1**, and every behaviour change must update the spec, the golden model and the register in the same PR.

---

## 9. Minimal accounting scope founders need in V1, versus what can wait

Rev 2 was built for lender-facing modellers. The table below re-cuts it for the two founder personas. "V1" means in the first public release; "V1.x" means 3–6 months later.

### 9.1 Persona A: SaaS founder (Bangladesh + global)

| Capability | V1 / V1.x / Later | Why |
|---|---|---|
| Monthly engine, 36 monthly months + annual to year 5; any FY start (BD July–June default for BDT models) | **V1** | VC expectation (`03 §4.2`) |
| Functional currency per model (BDT or USD …) + presentation currency + FX path; per-line currency for USD-billed costs | **V1** | Global founders, BD founders with USD costs; M1/M2 tests |
| Subscriptions: plans, seats, monthly/annual billing, **deferred revenue**, setup fees; usage and one-off streams; gross vs net per stream | **V1** | Core IFRS 15 mechanics; fixes `02 C-4/H-8` |
| Customer/MRR engine with bridge, churn, expansion via plan moves, channel-level acquisition (spend → CPA → customers), saturation cap | **V1** | CAC as an output (`02 H-1`) |
| COGS (hosting, payment fees on billings, support), opex (fixed, % revenue, per head, per customer), inflation | **V1** | |
| Headcount by role/date with increments and on-cost %; BD festival-bonus option | **V1** | Biggest cost line |
| Light capex + straight-line depreciation | **V1** | |
| AR/AP days; VAT/GST/sales tax as a pass-through with settlement lag | **V1** | B2B SaaS |
| Equity: priced rounds into cash and share capital; **post-money SAFE conversion**; pre-money pool shuffle; fully diluted cap table | **V1** (SAFE moved up from rev 2's V1.x) | Founders' named job; small once the share ledger exists |
| Venture debt / simple term loan (interest-only + annuity/balloon) | **V1** | Cheap reuse of G2 debt |
| Tax: generic pack; BD estimate pack (CIT, minimum tax, loss carry-forward, ITES toggle with expiry) | **V1** | |
| Metrics registry (MRR/ARR, NRR/GRR, CAC blended/paid, GM-adjusted LTV, payback, burn multiple, runway/cash-zero date, Rule of 40) | **V1** | |
| Opening balances by manual entry; "actuals-lite" (monthly actuals for ~15 key lines) | **V1** | Founders with 12–24 months of history; cheap |
| Trial-balance import with mapping; budget vs actuals with variance commentary | V1.x | Retention, not the first win |
| Liquidation-preference exit waterfall; convertible notes with interest; MFN | V1.x | Pre-exit analysis; SAFEs cover most seed rounds |
| Capitalised development (IAS 38), share-based payment expense (IFRS 2), deferred tax, IFRS 16 leases | V1.x | Rarely decision-relevant at seed; adds policy risk without a CA |
| HoldCo/OpCo two-entity consolidation (the "flip") | V1.x | `03 §4.3` |
| Cohort engine by vintage; Monte Carlo | Later | |

### 9.2 Persona B: hospital founder/promoter (Bangladesh / South Asia)

| Capability | V1 / V1.x / Later | Why |
|---|---|---|
| Monthly construction phase + annual operating years (10–15); partial first operating year | **V1** | Bank horizon |
| Capex by asset class and currency with an S-curve; contingency; pre-operating costs | **V1** | |
| **Simple landed-cost stack** (user %s per import line, BD illustrative defaults from [PwC-OT], input-VAT creditable toggle) | **V1** | Full HS-code builder → V1.x |
| Funding plan with sources = uses (H-16); equity-first or pro-rata | **V1** | |
| Term loan: grace, equal-principal or annuity, quarterly; one floating-rate path; **IDC with policy toggle** (IAS 23 capitalise per tranche / IFRS for SMEs expense) | **V1** | The core bank mechanic |
| DSCR in both definitions (stated on every output); ICR; D/E | **V1** | Cheap formulas; the definition decides pass or fail |
| Capacity × utilisation × yield revenue (bed categories, OPD, diagnostics, pharmacy); ramp curves per tranche; doctor fees gross or net | **V1** | |
| Staff by ratio; consumables %; fixed costs with inflation | **V1** | |
| Book depreciation (SL by class) **and** BD tax depreciation (WDV) | **V1** | Needed for minimum tax and loss-pool behaviour (`seg-healthcare §9.7`: the minimum tax binds for 7 years) |
| Minimum tax 1% + MT credit carry-forward; loss carry-forward 6 years; CIT tiers | **V1** (estimate badge) | |
| WC by payer class (2–3 classes); inventory and payable days | **V1** | |
| Returns: project/equity IRR (XIRR), NPV, payback, terminal value shown with and without; break-even occupancy (goal seek); tornado + 2-D table | **V1** | Promoter's decision |
| DSRA, distribution lock-up, DSCR-sculpted repayment | V1.x | Bank-negotiation stage; Bodmer exercise already covers the tests |
| Foreign-currency loans with IAS 21 remeasurement | V1.x | The Labaid IFC loan was **BDT-denominated**; most BD hospital debt is in taka |
| Islamic modes (HPSM/ijara labels on the same engine) | V1.x | |
| WPPF rule; per-line AIT/TDS/VDS; deferred tax; IFRS 16 leases | V1.x | Each needs CA judgement on applicability |
| **Bank-format presets (2 banks), "bank pack" product, narrative chapters** | V1.x, **after the CA trigger (§7.3)** | Until then: "Draft for your CA/banker" export |
| Trial-balance import, 3 historical years, BvA after opening | Later | Greenfield projects have no history |
| Advisor multi-client workspace, firm template library, white-label | Later | CA firms are not the beachhead |

**Net effect on accounting scope.**
- Removed from V1 relative to rev 2: about 9 accounting workstreams (FX debt, DSRA/lock-up, full landed cost, WPPF, AIT/TDS/VDS per line, Islamic labels, TB import + history, bank presets, trading-SME golden).
- Added to V1: 2 (post-money SAFE conversion, borrowing-cost policy toggle).
- Re-sized: actuals-lite.
- In rev 2 §9.4 terms, the sub-ledger block falls from ~24 base engineer-weeks to roughly **12–14**. The reports block loses the bank presets. The accuracy track in §8 is sized to match.

---

## 10. What this plan cannot prove (state it on the accuracy page)

1. **Assumptions.** Occupancy, churn and ARPOB can be sourced and ranged, never proven.
2. **Tax applicability** to a specific entity: ITES eligibility, hospital VAT exemption, WPPF. These need a professional, so they stay UNVERIFIED or estimate until reviewed.
3. **Bank acceptance.** Whether a credit officer accepts the format depends on the bank, not on accuracy. Evidence comes from the market, not from tests.
4. **Correlated misreading of a standard** by the same AI in both engine and oracle. Third-party oracles mitigate this, and a CA review eventually closes it.
5. **Rare structures** outside the generator's space: multi-entity groups, hyperinflation, complex hybrids. Out of V1 scope; the model refuses them explicitly rather than computing them wrongly.

---

## 11. Changes recommended to the V1 plan (rev 2 → rev 3)

| # | Rev 2 | Rev 3 recommendation |
|---|---|---|
| 1 | "CA retained by week 6" as a P0 exit gate; "no engine work beyond skeleton until the CA signs golden-model specs" | Remove both. Replace with founder-signed published specs, independent Excel oracles (§4.5), third-party oracles, a discrepancy register and the CA triggers of §7.3 |
| 2 | Six golden models built by a CA | Order: G1 SaaS → G2 hospital → replays (R1 Square verified; R2–R4 Indian listed) → T6/T7 IFRS illustrative → G3 clinic/diagnostic → G5/G7 dogfood. Trading SME dropped |
| 3 | IAS 23 IDC capitalisation as the behaviour | Policy toggle: IAS 23 (default for full-IFRS PIEs) vs IFRS for SMEs s.25 (expense), with M9 metamorphic test |
| 4 | Turnover tax ≈ below ৳3 Cr | 4% for ৳30–50 lakh; registration above ৳50 lakh (PwC, reviewed 31 Jul 2026), SECONDARY-VERIFIED |
| 5 | Half-even rounding at posting | Half away from zero (Excel `ROUND` parity); exact golden comparison |
| 6 | Hard identities H-1–H-12 | Add H-13 to H-19 (direct = indirect CF, deferred revenue, share ledger, sources = uses, loss pool, MT credit, determinism) |
| 7 | Hard identity failure "blocks the commit" (with propose/approve around AI) | No approval gate. Identity failure = engine defect: roll back, report, auto-file P0. Invalid inputs get typed errors the AI can fix itself |
| 8 | "Bank pack with 2 bank presets" as V1-MUST | V1.x, after the CA trigger. V1 ships a "Draft for your CA/banker" export |
| 9 | SAFEs/notes V1.x | Post-money SAFE conversion V1; notes and waterfall V1.x |
| 10 | AI evals focus on NL → operation | Add citation faithfulness, range honesty and bulk-edit fidelity (§4.10) |
| 11 | Square Hospitals FY24 net margin 7.6% (press) | FY25 from the audited associate note: revenue ৳687.3 cr, operating margin 13.5%, net margin 9.1%, ROE 19.5% |

---

## 12. Sources (all accessed 2026-10-20)

| Key | Source | URL | Used for |
|---|---|---|---|
| MS-XIRR | Microsoft Support, XIRR function | https://support.microsoft.com/en-us/office/xirr-function-de1242ec-6477-445b-b11b-a303ad9adc9d | Example (0.373362535), 0.000001% accuracy, 100 tries, 365-day basis (fetched) |
| IFRS15-IE | IFRS Foundation, IFRS 15 Illustrative Examples (2026 issued HTML) | https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs15-ie.html | Examples 1–24 read (numbers quoted); 45–48A and 53 listed, **not read**: transcribe before use |
| IFRS-SME | IFRS Foundation: third edition of IFRS for SMEs (issued 27 Feb 2025, effective 1 Jan 2027) | https://www.ifrs.org/news-and-events/news/2025/02/iasb-to-issue-third-edition-ifrs-for-smes-accounting-standard/ ; https://www.ifrs.org/content/dam/ifrs/shop/more-details/ifrs-smes-2025-more-details.pdf | Effective date; illustrative statements volume |
| IFRS-AP30D | IASB Agenda Paper 30D, Oct 2023, Recognition of borrowing costs (SMEs) | https://www.ifrs.org/content/dam/ifrs/meetings/2023/october/iasb/ap30d-recognition-of-borrowing-costs.pdf ; vote summary at https://www.iasplus.com/en/meeting-notes/iasb/2023/october | s.25 expense retained (10 of 13 votes per search summary; read the paper to confirm) |
| KPMG-IFS | KPMG, Guide to annual financial statements: Illustrative disclosures (Sept 2025; 2026 edition) | https://kpmg.com/xx/en/home/services/audit/international-financial-reporting-standards/ifrs-illustrative-financial-statements.html ; https://assets.kpmg.com/content/dam/kpmgsites/xx/pdf/ifrg/2025/isg-2025-ifs.pdf | T6 |
| ICAEW-FMC | ICAEW Financial Modelling Code | https://www.icaew.com/technical/technology/excel-community/improve-your-financial-modelling-practice | Golden-workbook style guide |
| PANKO | Panko, "What We Don't Know About Spreadsheet Errors Today" (arXiv 1602.02601); "Spreadsheet Errors: What We Know" (arXiv 0802.3457) | https://arxiv.org/pdf/1602.02601 ; https://arxiv.org/pdf/0802.3457 | ≥ 86% of audited spreadsheets have errors; cell error rates 1–5% (search summary; primary table not re-read) |
| ISAE3400 | ISAE 3400, The Examination of Prospective Financial Information (MIA reproduction) | https://mia.org.my/box/2022/04/ISAE_3400.pdf | What a CA can and cannot assure on projections |
| BODMER | Edward Bodmer, Project Finance Model Funding and Sculpting Exercise; Sculpting course | https://edbodmer.com/financing-exercise-without-circular-reference/ ; https://edbodmer.com/sculpting-course/ | T4 |
| YC-SAFE | Y Combinator, Post-Money SAFE User Guide (PDF) | https://bookface-static.ycombinator.com/assets/ycdc/SAFE%20User%20Guide-a47c6588327d73aa2799e61ed7c2cae9f1a0ee9acfa9c43b62039dc06e715832.pdf | T3 (PDF not opened: UNVERIFIED exact examples) |
| FORESIGHT | Foresight (Taylor Davidson) model storefront | https://tdavidson.gumroad.com/ ; https://tdavidson.gumroad.com/l/standard | T5 |
| DRIVETRAIN | Drivetrain, SaaS financial model / 3-statement template in Google Sheets | https://drivetrain.ai/templates-cheat-sheets/saas-financial-model-template-in-google-sheets ; https://www.drivetrain.ai/templates-cheat-sheets/3-statement-model-template-in-google-sheets | T5 |
| CFI / CUBE | CFI 3-statement model; Cube free 3-statement template | https://corporatefinanceinstitute.com/resources/financial-modeling/3-statement-model/ ; https://www.cubesoftware.com/templates/3-statement-model | T5 |
| A16Z | a16z, 16 Startup Metrics | https://a16z.com/16-startup-metrics/ | T8 |
| SQ-AR25 | Square Pharmaceuticals PLC Annual Report 2024-25, consolidated note 05 (associates: Square Hospitals Ltd) | https://www.squarepharma.com.bd/PDF_for_Web_AR_25_SPL.pdf | R1, extracted and reconciled today (§4.7) |
| NSE-NH | Narayana Hrudayalaya, integrated filing (Ind AS), FY ended 31 Mar 2026 | https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_160449_22052026225937_iXBRL_WEB.html | R3 (located; not read) |
| NSE-APOLLO | Apollo Hospitals Enterprise Annual Report 2025-26 (updated 28 Aug 2026) | https://nsearchives.nseindia.com/annual_reports/AR_30779_APOLLOHOSP_2025_2026_U_16736806_28082026154612.pdf | R4 (located; not read) |
| IFC-LABAID | IFC disclosure #42687, Labaid Cardiac and General Hospital | https://disclosures.ifc.org/project-detail/SII/42687/labaid-cardiac-and-general-hospital-limited | Total cost US$13.4m, loan up to US$8.1m in BDT, 10-year tenor, 3-year grace, equity ~US$5.4m, 100 beds (fetched) |
| PwC-CIT | PwC Worldwide Tax Summaries, Bangladesh, Taxes on corporate income (last reviewed 31 Jul 2026) | https://taxsummaries.pwc.com/bangladesh/corporate/taxes-on-corporate-income | CIT, minimum tax, carry-forward (fetched) |
| PwC-OT | PwC Worldwide Tax Summaries, Bangladesh, Other taxes (last reviewed 31 Jul 2026) | https://taxsummaries.pwc.com/bangladesh/corporate/other-taxes | VAT, turnover tax, registration, import-stage stack (fetched) |
| NBR-ITA | NBR, Income Tax Act 2023, Authentic English Text | https://nbr.gov.bd/uploads/acts/Income_tax_act_2023.pdf | Primary text (amendments to FA 2024) |
| DFDL-ITA | DFDL, Update from NBR: Official English Version of the Income Tax Act 2023 | https://www.dfdl.com/insights/legal-and-tax-updates/bangladesh-update-from-nbr/ | Coverage up to FA 2024 |
| NBR-VATPR | NBR press release on the Authentic English Text of the VAT Act 2012 and Customs Act 2023 | https://nbr.gov.bd/uploads/public-notice/Press_Release_on_Publication_of_Authentic_English_Text_of_Value_Added_Tax_Act,_2012_and_Customs_Act,_2023.pdf | Existence only (content not machine-readable) |
| DFDL-VAT | DFDL, Updates on Amendments to the VAT Law (2025 ordinance) | https://www.dfdl.com/insights/legal-and-tax-updates/bangladesh-updates-on-amendments-to-the-vat-law/ | Registration threshold change (search summary) |
| LEGALSEBA | Legal Seba, Tax exemption for ITES in Bangladesh | https://legalseba.com/bd-resources/tax-exemption-for-information-technology-enabled-services-ites-in-bangladesh/ | ITES list and dates (secondary) |
| DS-ITES | The Daily Star, IT sector experts call for extended tax holiday | https://www.thedailystar.net/business/economy/news/it-sector-experts-call-extended-tax-holiday-4213486 | Expiry 30 Jun 2027; extension not indicated (secondary) |
| DCCI-FRA | DCCI on FRA 2015 thresholds for SME financial reporting | https://dhakachamber.com/media/news/dcci-calls-for-increasing-threshold-limit-for-financial-reporting-of-sme-industries-under-financial-reporting-act | PIE thresholds (secondary, older) |
| FC | fast-check package listings (versions conflict) | https://cloudsmith.com/navigator/npm/fast-check ; https://snyk.io/advisor/npm-package/fast-check | Property testing tool |
| STRYKER | StrykerJS + Vitest runner (third-party guide) | https://qaskills.sh/blog/mutation-testing-stryker-guide-2026 | Mutation testing; confirm on stryker-mutator.io |
| HYPERFORMULA | HyperFormula licensing | https://hyperformula.handsontable.com/docs/guide/licensing.html | Recalculation oracle licence (GPLv3 / commercial) |
| PwC-FA26 | PwC Bangladesh, Finance Act 2026 key amendments | https://www.pwc.com/bd/en/assets/pdfs/budget/finance-act-2026-key-amendments.pdf | **HTTP 403 today; not read.** Next research action |

**Next research actions (in order; about 1 week of founder + Claude time):**
1. Read the PwC Finance Act 2026 PDF and the NBR VAT English text, and settle ITES, the VAT thresholds and the hospital VAT exemption.
2. Transcribe IFRS 15 Ex. 45–48A and 53, and the YC SAFE guide examples, into test vectors.
3. Download the Bodmer exercise and confirm his results file.
4. Pull the GPT Healthcare FY26 annual report (standalone) for replay R2.
5. Confirm current fast-check and Stryker versions with `npm view` at setup.
