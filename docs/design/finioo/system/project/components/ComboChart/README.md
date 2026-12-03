# ComboChart

A ComboChart shows an amount as bars and a rate as a line on one shared x axis, each in its own band with its own scale: the investor-standard revenue and margin view.

## When to use
- Revenue (৳ lakh) with gross margin (%) by fiscal year; bookings with conversion rate; headcount with revenue per head.
- Not for two amounts in the same unit (use one BarChart with two series).

## Anatomy
1. `.fn-combochart` card with head and meta.
2. `svg.fn-combochart-svg`: the upper band (`.fn-combochart-band` title, grid and axis from 0, `.fn-combochart-bar`), the lower band (title, 0–100% grid and axis, `.fn-combochart-line` with `.fn-combochart-pt` points), shared period labels, `.fn-combochart-vals` direct labels, `.fn-combochart-hit` columns spanning both bands.
3. `.fn-combochart-summary`, `.fn-combochart-tip`.

## Variants and states
- Hover or focus a period: the tooltip lists the amount, the rate and any extra rows (gross profit).
- Motion: bars grow on mount (70ms stagger), the line draws after, values fade in.

## What the consumer provides
`title`, `periods` (label, span), `bars` (label, unit, values, yMax, yTicks), `line` (label, values, domain), `extraRows`, `summary`. See `ComboChartProps`.

## Do and don't
- Keep the two scales in two bands. Finioo never overlays a second y axis on the same plot: the alignment of two scales is arbitrary and invents a correlation.
- Keep 0 in the rate band's scale; a steady margin should look steady.
- Label every bar and every point.
- Don't use more than one bar series and one line.

## Accessibility
- One tab stop per chart: arrow keys move between marks, Home and End jump, Escape hides the tooltip. Each mark's `aria-label` says what its tooltip says; the tooltip itself is `aria-hidden`.
- The SVG is `role="group"` named by the title and the visible summary.
- Tooltips enhance, never gate: every value is also in a direct label, the summary or the table.
- Focus ring: 2px `focus` stroke on the mark's hit area, which is larger than the mark.
- Reduced motion: marks and labels show at their final state at once.

## Tokens
`surface`, `fig`, `fg-2`, `fg-3`, `sep`, `focus`, `chart-bar`, `chart-line`, `pop`, `pop-solid`, `font-sans`, `font-fig`, `font-bn`, `space-8`, `space-14`, `space-16`, `space-18`, `radius-10`, `radius-14`, `shadow-sm`, `shadow-md`, `duration-draw`, `ease-draw`, `ease-count`, `duration-fade`.
