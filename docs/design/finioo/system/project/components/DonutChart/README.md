# DonutChart

A DonutChart shows the parts of one whole as a ring with a legend table beside it, for cap-table ownership and simple composition.

## When to use
- One whole split into at most 4 named parts plus "Other": ownership after a round, revenue by plan.
- **Prefer a stacked bar (CostBreakdown) when** there are more than 5 parts, parts are close in size and must be compared, the whole is compared across periods or scenarios (one 100% bar per period beats several rings), or the parts are costs with long names. A ring is read by angle, which people judge less accurately than length.
- Not for a single ratio against a limit (use Gauge) or for two parts (state the share as a number).

## Anatomy
1. `.fn-donutchart` card with `.fn-donutchart-head` (h3, `.fn-donutchart-meta`).
2. `.fn-donutchart-body`: the ring and the legend.
3. `svg.fn-donutchart-svg`: `.fn-donutchart-slice` arcs (`data-c`, `pathLength="1"`, 2px surface gaps), centre figure `.fn-donutchart-cv` and word `.fn-donutchart-cl`, and one transparent `.fn-donutchart-hit` sector per part.
4. `ul.fn-donutchart-legend`: `.fn-donutchart-key` swatch, name, share (`b`), detail such as shares (`em`); `.fn-donutchart-total` under it.
5. `.fn-donutchart-summary`, `.fn-donutchart-tip`.

## Variants and states
- `md` (184px ring) or `data-size="sm"` (112px ring, no detail column) beside a KPI row.
- Hover or focus a slice: the others and their legend rows dim, the tooltip shows share and shares.
- Motion: slices draw clockwise in order on mount (`ease-count`); the centre figure fades in.

## What the consumer provides
`title`, `parts` (label, value, detail), `centerValue`, `centerLabel`, `total`, `decimals`, `summary`. Parts are coloured c1–c4 in order, "Other" c5. Shares must add to 100 at the shown precision. See `DonutChartProps`.

## Do and don't
- Order parts the way the founder thinks of them (founders first), and keep that order and colour across screens.
- Put the lead part's share in the centre.
- Don't use more than 4 named parts; fold the rest into "Other".
- Don't compare two donuts side by side; use one 100% bar per stage (CapTableView's steps).
- Don't use Ember, blue or status colours for parts.

## Accessibility
- One tab stop per chart: arrow keys move between marks, Home and End jump, Escape hides the tooltip. Each mark's `aria-label` says what its tooltip says; the tooltip itself is `aria-hidden`.
- The SVG is `role="group"` named by the title and the visible summary.
- Tooltips enhance, never gate: every value is also in a direct label, the summary or the table.
- Focus ring: 2px `focus` stroke on the mark's hit area, which is larger than the mark.
- Reduced motion: marks and labels show at their final state at once.
- Parts differ by lightness (c1–c4 pass the ordinal checks against `surface` in both themes) and are always named in the legend.

## Tokens
`surface`, `fg`, `fig`, `fg-2`, `fg-3`, `sep`, `sep-strong`, `focus`, `c1`, `c2`, `c3`, `c4`, `c5`, `pop`, `pop-solid`, `font-sans`, `font-fig`, `space-4`, `space-8`, `space-10`, `space-14`, `space-16`, `space-18`, `space-24`, `radius-10`, `radius-14`, `shadow-sm`, `shadow-md`, `ease-count`, `duration-fade`.
