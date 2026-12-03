# HeatmapChart

A HeatmapChart is a grid of one measure binned into a one-hue ramp with the value printed in every cell, used for cohort retention.

## When to use
- Monthly cohorts × months since start (revenue or logo retention), occupancy by ward × month, collections by payer × month.
- Not for one row (use a bar chart) or for values with a sign (use a diverging chart).

## Anatomy
1. `.fn-heatmapchart` card with head and meta.
2. `svg.fn-heatmapchart-svg`: column headings, `.fn-heatmapchart-name` and `.fn-heatmapchart-count` per row, `.fn-heatmapchart-cell` (`data-c`, radius-4, 2px gaps) with `.fn-heatmapchart-v` values (`data-in="surface"` on c1/c2, `fg` elsewhere), `.fn-heatmapchart-hit` per cell with `data-row` and `data-col`.
3. `ul.fn-heatmapchart-scale`: the bins with `.fn-heatmapchart-key` swatches.
4. `.fn-heatmapchart-summary`, `.fn-heatmapchart-tip`.

## Variants and states
- Triangular (cohorts) or full grids. Unobserved cells stay empty.
- Arrow keys move by row and column; the other cells dim while one is active.
- Motion: cells fade in along the diagonal.

## What the consumer provides
`title`, `rowHeading`, `columns`, `rows` (label, count, values), `bins` (4 edges for 5 bins), `format`, `measureLabel`, `summary`. See `HeatmapChartProps`.

## Do and don't
- More of the measure gets more contrast: darker in light mode, brighter in dark mode (the ramp flips with the theme).
- Print the value in every cell; colour only groups.
- Skip c3 for cells: no text colour holds 4.5:1 on it in light mode.
- Don't use more than 5 bins or more than one hue.

## Accessibility
- One tab stop per chart: arrow keys move between marks, Home and End jump, Escape hides the tooltip. Each mark's `aria-label` says what its tooltip says; the tooltip itself is `aria-hidden`.
- The SVG is `role="group"` named by the title and the visible summary.
- Tooltips enhance, never gate: every value is also in a direct label, the summary or the table.
- Focus ring: 2px `focus` stroke on the mark's hit area, which is larger than the mark.
- Reduced motion: marks and labels show at their final state at once.
- Cell text is `surface` on c1/c2 and `fg` on c4–c6: at least 4.5:1 in both themes.

## Tokens
`surface`, `fg`, `fg-2`, `fg-3`, `sep-strong`, `focus`, `c1`, `c2`, `c4`, `c5`, `c6`, `pop`, `pop-solid`, `font-sans`, `font-fig`, `space-6`, `space-10`, `space-14`, `space-16`, `space-18`, `radius-4`, `radius-10`, `radius-14`, `shadow-sm`, `shadow-md`, `duration-fade`.
