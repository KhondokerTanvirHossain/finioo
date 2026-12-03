# StackedAreaChart

A StackedAreaChart stacks a few revenue streams (or cost lines) over time, so the total and the mix read together, with labels at the right end.

## When to use
- Two to four streams over 6–24 periods where both the total and the share of each matter: subscriptions, setup fees and add-ons.
- Not for streams that cross zero or for comparing streams with each other precisely (use small multiples of LineChart).

## Anatomy
1. `.fn-stackedareachart` card with head and meta.
2. `svg.fn-stackedareachart-svg`: grid and axis from 0; `.fn-stackedareachart-areas` group of `.fn-stackedareachart-band` paths (`data-c`), separated by 2px `.fn-stackedareachart-gap` surface lines; `.fn-stackedareachart-ends` with `.fn-stackedareachart-lead` leader lines, `.fn-stackedareachart-swatch` keys and `.fn-stackedareachart-lbl` labels (name and last value) plus the total; crosshair `.fn-stackedareachart-cross` and `.fn-stackedareachart-dot` per period; `.fn-stackedareachart-hit` columns.
3. `.fn-stackedareachart-summary`, `.fn-stackedareachart-tip`.

## Variants and states
- Hover or focus a period: the crosshair snaps to it, dots mark each band edge and the tooltip lists every stream, top to bottom, and the total.
- Motion: the areas reveal left to right over `duration-draw`; end labels fade in after.

## What the consumer provides
`title`, `periods`, `series` (label, values; bottom to top, at most 4), `yMax`, `yTicks`, `formatY`, `decimals`, `showTotal`, `summary`. Default colours bottom to top: c4, c3, c2, so the large base stays quiet and thin streams stay visible. See `StackedAreaChartProps`.

## Do and don't
- Put the largest, steadiest stream at the bottom.
- Label every stream at the right end; spread labels with leader lines rather than stacking them on the bands.
- Don't stack more than 4 streams; fold the rest into "Other".
- Don't use a stacked area for a single series; use LineChart.

## Accessibility
- One tab stop per chart: arrow keys move between marks, Home and End jump, Escape hides the tooltip. Each mark's `aria-label` says what its tooltip says; the tooltip itself is `aria-hidden`.
- The SVG is `role="group"` named by the title and the visible summary.
- Tooltips enhance, never gate: every value is also in a direct label, the summary or the table.
- Focus ring: 2px `focus` stroke on the mark's hit area, which is larger than the mark.
- Reduced motion: marks and labels show at their final state at once.
- Streams differ by lightness and are always named at the end and in the tooltip.

## Tokens
`surface`, `fig`, `fg-2`, `fg-3`, `sep`, `sep-strong`, `focus`, `c2`, `c3`, `c4`, `pop`, `pop-solid`, `font-sans`, `font-fig`, `font-bn`, `space-8`, `space-14`, `space-16`, `space-18`, `radius-10`, `radius-14`, `shadow-sm`, `shadow-md`, `duration-draw`, `ease-draw`, `duration-fade`.
