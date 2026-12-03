# StatementTable

A StatementTable shows a financial statement (income statement, balance sheet, cash flow) with tabular condensed figures, bracketed negatives, totals, certainty-tagged columns and a selectable cell that opens its explanation.

## When to use
- Results tab statements and any bank- or investor-ready table of amounts by period.

## Anatomy
1. `.fn-statementtable` card (padding 4 / 6 / 6) with `.fn-statementtable-head` (title + unit and fiscal convention).
2. `<table>` with an `.fn-sr` caption. Header cells: `.fn-statementtable-yr` + a Tag (Actual + forecast / Forecast).
3. Rows: `<th scope="row">` label (`fg-2`), `<td>` figures (`fig`, 14.5px, stretch 86%).
4. Figures: `.fn-roll` (base primitive, `src/js/roll.js`) with `data-roll-count="<delay ms>"` for count-up; positives end with `.fn-statementtable-pad` (an invisible ")") so they line up with "(45.5)".
5. Selected cell: `td[data-selected]` > `button.fn-statementtable-cell` + ExplainPopover.

## Variants and states
- Row kinds via `data-row` (space-separated): `total` (weight 600), `rule` (stronger rule below), `margin` (indented % row), `net` (15.5px bottom line).
- Tax lines carry an Estimate tag after the label.
- Row hover: `fill-2`. Selected cell: 1px ring; 2px `fg` ring while its explanation is open.
- `data-compact` for tighter padding beside a hero card.
- Motion: rows count up on mount, staggered top to bottom (28ms per row).

## What the consumer provides
`title`, `convention`, `unit`, `columns` (label, certainty, mixed), `rows` (label, values, kind, certainty), `decimals`, `selected`, `explain`. See `StatementTableProps`.

## Do and don't
- State the unit and the fiscal convention in the title ("৳ lakh · fiscal year Jul–Jun").
- Write negatives in brackets and keep 1 decimal for lakh/crore.
- Tag every column; label tax as Estimate.
- Don't use minus signs or red for negatives in statements.
- Don't add vertical rules or zebra stripes; hairlines and tone separate rows.
- Don't truncate labels; let the label column take 40%.

## Accessibility
- Real `<table>` semantics: `th scope="col"` / `scope="row"`, a caption with the unit and bracket convention.
- Negative figures carry `data-roll-label="minus 45.5"` so screen readers do not drop the sign.
- The selected cell is a `<button>` with `aria-expanded`, `aria-controls` and `aria-haspopup="dialog"`; Enter opens, Esc closes and returns focus.
- Header `fg-3` on `surface` only.

## Tokens
`surface`, `fg`, `fig`, `fg-2`, `fg-3`, `sep`, `sep-strong`, `fill`, `fill-2`, `font-sans`, `font-fig`, `space-4`, `space-6`, `space-8`, `space-10`, `space-12`, `space-24`, `radius-7`, `radius-14`, `shadow-sm`, `duration-press`, `duration-fade`, `duration-spring`, `duration-count`, `ease-spring`, `ease-count`. Springs run on the base `--spring` curve, built from `ease-spring`. Figures roll with the base `.fn-roll` primitive. Composes Tag and ExplainPopover; see their token lists.
