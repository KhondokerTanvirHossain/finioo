# LineChart

A LineChart is a single-series line chart in a card, drawn as inline SVG: line with a soft area tint, direct labels, and the zero point marked in risk with words.

## When to use
- One quantity over time where the end point matters: cash in the bank to cash-zero, MRR growth.
- For several series, label each line directly; never rely on a legend colour alone.

## Anatomy
1. `.fn-linechart` card with `.fn-linechart-head` (h3, `.fn-linechart-meta` with a Tag and the unit).
2. `svg.fn-linechart-svg[role=img]` with `-grid`, `-ax` labels, `-area` (gradient of `chart-line` from 10% to 0 via `.fn-linechart-stop`), `-line` (`pathLength="1"`), and `.fn-linechart-marks` (`-pt` start point, `-zero` risk ring, `-lbl` direct labels; `data-tone="risk"` on the zero label).
3. `.fn-linechart-summary`: the one-sentence text equivalent, referenced by the SVG's `aria-labelledby`.

## Variants and states
- With or without a zero marker.
- Motion: the line draws in on mount (`duration-draw`, `ease-draw`); the area fades in at 600ms and the labels at 900ms.

## What the consumer provides
`title`, `meta`, `certainty`, `points`, `xLabels`, `yTicks`, `formatY`, `startLabel`, `zero` (x and label), `summary`. Scales start at 0; the y axis tops out at the first round tick above the maximum. Give the gradient a unique id per chart. See `LineChartProps`.

## Do and don't
- Start the y axis at 0 for amounts.
- Label the start and the end directly ("৳38.5 L today", "Cash-zero · Jun 2027").
- Show the year on the first month and on January.
- Don't add a legend for one series.
- Don't use Ember or blue for the line.
- Don't mark the zero point with colour alone; it always carries words.

## Accessibility
- `role="img"` with `aria-labelledby` pointing at the visible summary.
- Labels have a `surface` halo (`paint-order: stroke`) so they read over the line.
- Reduced motion: the line and labels show at once (animations only run "from", final state is static).
- Axis text `fg-3` on `surface` only.

## Tokens
`surface`, `fg`, `fig`, `fg-2`, `fg-3`, `sep`, `risk`, `chart-line`, `font-sans`, `font-fig`, `font-bn`, `space-8`, `space-12`, `space-14`, `space-16`, `space-18`, `radius-14`, `shadow-sm`, `duration-draw`, `ease-draw`.
