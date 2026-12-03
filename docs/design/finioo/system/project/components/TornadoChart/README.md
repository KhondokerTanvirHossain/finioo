# TornadoChart

A TornadoChart ranks inputs by how far each moves one output, such as runway or IRR, when the input moves the same amount both ways.

## When to use
- Sensitivity: "which assumption matters most?" for runway (months), IRR or DSCR, with each input moved ±20% (or by its own realistic range).
- Not for scenarios that move several inputs at once (ScenarioCompareChart).

## Anatomy
1. `.fn-tornadochart` card with head and meta ("Each input ±20% · months").
2. `svg.fn-tornadochart-svg`: direction words at the top ends, vertical grid and month axis, `.fn-tornadochart-name` per input, `.fn-tornadochart-bar` pairs (`data-side="low"` in caution to the left, `high` in pos to the right), `.fn-tornadochart-base` line with "Base 8.4", optional `.fn-tornadochart-safe` reference line, `.fn-tornadochart-vals` end values, `.fn-tornadochart-hit` rows.
3. `.fn-tornadochart-summary`, `.fn-tornadochart-tip`.

## Variants and states
- With or without a reference line (the 9-month safe line).
- Hover or focus a row: the tooltip names both cases ("Churn +20% (3.0%) · ▼0.5").
- Motion: bars grow out from the base line on mount (70ms stagger by row).

## What the consumer provides
`title`, `base`, `reference`, `inputs` (label, low and high value and case words), `domain`, `unit`, `directions`, `summary`. Rows are sorted by swing, largest first. See `TornadoChartProps`.

## Do and don't
- Sort by swing so the longest bar is on top.
- Say which way each input moved in the tooltip; for churn and CAC the bad case is the increase.
- Use the same ±% for every input, or say per row when ranges differ.
- Don't use more than about 8 inputs.

## Accessibility
- One tab stop per chart: arrow keys move between marks, Home and End jump, Escape hides the tooltip. Each mark's `aria-label` says what its tooltip says; the tooltip itself is `aria-hidden`.
- The SVG is `role="group"` named by the title and the visible summary.
- Tooltips enhance, never gate: every value is also in a direct label, the summary or the table.
- Focus ring: 2px `focus` stroke on the mark's hit area, which is larger than the mark.
- Reduced motion: marks and labels show at their final state at once.
- Side, sign arrows and end values carry direction; caution and pos are never the only cue.

## Tokens
`surface`, `fg`, `fig`, `fg-2`, `fg-3`, `sep`, `focus`, `pos`, `caution`, `pop`, `pop-solid`, `font-sans`, `font-fig`, `space-8`, `space-14`, `space-16`, `space-18`, `radius-10`, `radius-14`, `shadow-sm`, `shadow-md`, `ease-count`, `duration-fade`.
