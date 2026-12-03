# BarChart

A BarChart draws bars as inline SVG against a minimum line, with failing bars in risk, a worded risk band and a value on every bar.

## When to use
- Ratios or amounts by period against a threshold: DSCR Y1–Y10 against the bank's 1.25 minimum, occupancy against break-even.

## Anatomy
1. `.fn-barchart` card with `.fn-barchart-head` (h3 and `.fn-barchart-meta`). Omit the card inside HeroNumber's risk variant.
2. `svg.fn-barchart-svg[role=img]`: `.fn-barchart-band` (risk-soft behind failing years) + `.fn-barchart-bandl` (its words), grid and axis, `.fn-barchart-bar` (radius-2 top corners; `data-fail` for risk), `.fn-barchart-min` dashed line, and `.fn-barchart-vals` labels (`data-in` inside failing bars, above passing ones), plus "Bank minimum" and its value.
3. `.fn-barchart-summary`: the text equivalent, referenced by `aria-labelledby`.

## Variants and states
- Wide (816 viewBox, bar width 50% of the band) or narrow beside a hero (576, 62%).
- Motion: bars grow from the baseline on mount (`ease-count`, 70ms stagger); the minimum line draws across; values fade in.

## What the consumer provides
`title`, `meta`, `certainty`, `bars` (label, value), `minimum`, `minimumLabel`, `yMax`, `failBandText`, `decimals`, `summary`. Set `--i` on each bar for the stagger. See `BarChartProps`.

## Do and don't
- Start bars at 0 and keep a linear scale.
- Write the failing years in the band ("Below the bank's minimum · Y1–Y4").
- Label every bar with its value.
- Don't colour a bar risk unless it actually fails the threshold.
- Don't hide the minimum's value; show it beside the line.

## Accessibility
- `role="img"` with `aria-labelledby` on a summary that lists the failing values and when it passes.
- Value labels inside risk bars use `surface` text (4.5:1 or better in both themes).
- Reduced motion: bars and lines show at their final size.

## Tokens
`surface`, `fg`, `fig`, `fg-2`, `fg-3`, `sep`, `risk`, `risk-soft`, `chart-bar`, `font-sans`, `font-fig`, `font-bn`, `space-8`, `space-12`, `space-14`, `space-16`, `space-18`, `radius-14`, `shadow-sm`, `ease-count`, `ease-draw`.
