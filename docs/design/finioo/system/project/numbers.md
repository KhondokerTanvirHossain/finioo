# Numbers

Numbers are Finioo's product, so these formatting rules are as binding as the colour tokens.

## Setting figures
- Use the **Figures** styles (`fig` family: Instrument Sans, condensed) with `font-variant-numeric: tabular-nums lining-nums`. Digits always line up in columns.
- Key figures use `fig` ink. Their units (mo, L, Cr, %, x) use the `label` style in `fg-2`, at normal width, separated from the figure by a thin space or 4px.
- **Negatives in statements go in brackets:** (45.5), never −45.5. Give each positive an invisible closing-bracket width so it lines up with the negatives. In running text, write "a loss of ৳45.5 L".
- **Signs on changes:** ▲ 1.2 and ▼ 0.6, paired with `pos`, `caution` or `risk` and a word. For example: "▼0.6 vs last visit".
- **Decimals:** keep only the precision that means something. Runway gets 1 decimal (8.4 mo). Ratios get 2 (1.25×). Percentages get 1 (3.5%). Statement amounts in lakh or crore get 1 (24.6). Never show more than the engine actually knows.

## Currency and scale
- **The default is BDT with lakh/crore grouping.**
  - Amounts: ৳1,56,000, which is ৳1.56 L. ৳4,20,00,00,000 is ৳420 Cr.
  - Abbreviations: **L** = lakh (1,00,000) and **Cr** = crore (1,00,00,000). Spell them out in Bangla: লাখ and কোটি.
- **The international scale is million and thousand:** $412K, $3.4M. Users choose it per model with the **lakh/crore | million** toggle. USD always comes with a stated exchange rate and its date: "৳122.5 = $1 (21/10/2026)".
- **The currency symbol comes before the figure with no space:** ৳38.5 L and $412K. Set the ৳ sign in the `bn` family, because Instrument Sans has no glyph for it.

## Dates and periods
- Dates are written **DD/MM/YYYY**: 21/10/2026. Months are written "Jun 2027" in English and "জুন ২০২৭" in Bangla.
- **Fiscal years are Jul–Jun by default** (Bangladesh). Write FY27 for Jul 2026–Jun 2027, and state the convention in every statement title. Global models may use Jan–Dec. Always name the convention.

## Bangla digits
- **Text in Bangla uses Bangla digits:** "আপনার রানওয়ে এখন ৮.৪ মাস।" The decimal point stays a full stop.
- **Tables, charts and outputs stay in Latin digits** unless the founder switches the whole interface to Bangla.
- **Figures quoted from documents stay as printed.**

## Certainty labels (tags)
Every figure that is not a plain actual carries one tag:

| Tag | Meaning | Style |
|---|---|---|
| **Actual** | Imported or entered actuals | Solid outline, `fg-2` |
| **Forecast** | Engine output from assumptions | Dotted outline, `fg-2` |
| **Estimate** | Rule-based approximation, e.g. tax before a chartered accountant has reviewed it | Dashed outline, `fg-2` |
| **AI-proposed** | A value the AI researched; shows its source, range and date | `ember-soft` ground, `fg` text, glasses glyph |

## Examples
- KPI: label "Runway", figure **8.4**, unit "mo", sub-line "Cash-zero Jun 2027 · ▼0.6 vs last visit".
- Statement row: "Net profit  (45.5)  (42.4)  (10.4)", with the totals at weight 600.
- DSCR: **0.62**, then "min 1.25" in `fg-2`, then "Fails Y1–Y4". The failing values are set in `risk`, and each one is labelled.
