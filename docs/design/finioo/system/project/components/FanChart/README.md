# FanChart

A FanChart is a forecast line with its low–high range as a shaded band, so the founder sees how certain the forecast is (principle 9).

## When to use
- Cash, MRR or occupancy forecasts where the range matters: when cash runs out on the low, base and high cases.
- Not for actuals (no range) or for discrete scenarios (ScenarioCompareChart).

## Anatomy
1. `.fn-fanchart` card with head and meta (Tag, unit, how the range is made).
2. `svg.fn-fanchart-svg`: `.fn-fanchart-below` risk-soft area under zero with `.fn-fanchart-belowl` words, grid, `.fn-fanchart-zero` line, `.fn-fanchart-range` (`.fn-fanchart-band` wash at 10% and two `.fn-fanchart-edge` lines), `.fn-fanchart-line` base, `.fn-fanchart-marks` (start point and label, `.fn-fanchart-ring` zero crossings with month labels, base in risk; right-end labels), crosshair `.fn-fanchart-cross` and `.fn-fanchart-dot`, `.fn-fanchart-hit` columns.
3. `.fn-fanchart-summary`, `.fn-fanchart-tip`.

## Variants and states
- With or without the below-zero area (omit it when the range stays above zero).
- Hover or focus a month: the crosshair snaps and the tooltip lists high, base and low.
- Motion: the base line draws (`duration-draw`), the range reveals with it, marks fade in.

## What the consumer provides
`title`, `periods`, `base`, `low`, `high`, `markZero`, `belowZeroText`, `yDomain`, `yTicks`, `formatY`, `startLabel`, `summary`. Say in the meta how the range was made ("burn ±0.9 L a month"). See `FanChartProps`.

## Do and don't
- Mark every zero crossing with its month in words; the base crossing is the risk one.
- Keep the band a quiet wash; the base line stays the strongest mark.
- Don't draw a range the engine did not compute.
- Don't hide below-zero values; label the area as the money needed.

## Accessibility
- One tab stop per chart: arrow keys move between marks, Home and End jump, Escape hides the tooltip. Each mark's `aria-label` says what its tooltip says; the tooltip itself is `aria-hidden`.
- The SVG is `role="group"` named by the title and the visible summary.
- Tooltips enhance, never gate: every value is also in a direct label, the summary or the table.
- Focus ring: 2px `focus` stroke on the mark's hit area, which is larger than the mark.
- Reduced motion: marks and labels show at their final state at once.

## Tokens
`surface`, `fig`, `fg-2`, `fg-3`, `sep`, `sep-strong`, `focus`, `chart-line`, `c3`, `risk`, `risk-soft`, `pop`, `pop-solid`, `font-sans`, `font-fig`, `font-bn`, `space-8`, `space-14`, `space-16`, `space-18`, `radius-10`, `radius-14`, `shadow-sm`, `shadow-md`, `duration-draw`, `ease-draw`, `duration-fade`.
