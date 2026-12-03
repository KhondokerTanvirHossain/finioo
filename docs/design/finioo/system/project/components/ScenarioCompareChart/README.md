# ScenarioCompareChart

A ScenarioCompareChart shows one metric across scenarios as bars on one scale, with the value, the change against base, and a switch between metrics.

## When to use
- The Scenarios tab: runway, MRR at a date or cash at a date for Downside, Base and Upside.
- Not for a range around one forecast (FanChart) or for one input's effect (TornadoChart).

## Anatomy
1. `.fn-scenariocomparechart` card with `.fn-scenariocomparechart-head` (h3 and a small SegmentedControl).
2. `ul.fn-scenariocomparechart-rows` of `.fn-scenariocomparechart-row` (the focusable hit): `.fn-scenariocomparechart-name` with a description, `svg.fn-scenariocomparechart-track` (`.fn-scenariocomparechart-rail`, `.fn-scenariocomparechart-bar` scaled by `--p`, `.fn-scenariocomparechart-safe` reference), `.fn-scenariocomparechart-val` (`.fn-roll` figure, `.fn-scenariocomparechart-cur`, unit), and a Delta against base.
3. `.fn-scenariocomparechart-scale` with `.fn-scenariocomparechart-safel` on the reference tick.
4. `.fn-scenariocomparechart-summary` (`aria-live="polite"`), `.fn-scenariocomparechart-tip`.

## Variants and states
- Emphasis: the base scenario in `chart-bar`, the others in `c4`.
- Switching the metric: bars spring to their new length, figures roll (`fnRoll.roll`), the scale and summary change, and the reference line fades out when the metric has none.
- Motion on mount: bars grow and figures count up.
- Below 720px the bar takes its own line under the name.

## What the consumer provides
`title`, `scenarios` (label, description, isBase), `metrics` (label, values, max, ticks, decimals, unit, currency, reference, higherIsBetter, summary, tips), `metric`, `onMetricChange`. See `ScenarioCompareChartProps`.

## Do and don't
- Keep the scenario order fixed (Downside, Base, Upside) and the base in ink.
- Show the change against base in words with an arrow (Delta).
- Start every bar at 0.
- Don't colour scenarios with status colours; the Delta carries good and bad.

## Accessibility
- The rows are one tab stop; arrow keys move between them, and each row's `aria-label` gives the scenario and its values.
- The metric switch is a radiogroup (SegmentedControl); the summary is a polite live region, so a switch is announced once.
- Figures are `aria-hidden` inside the row; the row label carries them.
- Reduced motion: bars and figures change at once.

## Tokens
`surface`, `fg`, `fig`, `fg-2`, `fg-3`, `fill-2`, `focus`, `chart-bar`, `c4`, `pos`, `caution`, `pop`, `pop-solid`, `font-sans`, `font-fig`, `font-bn`, `space-2`, `space-6`, `space-8`, `space-14`, `space-16`, `space-18`, `radius-8`, `radius-10`, `radius-14`, `shadow-sm`, `shadow-md`, `ease-count`, `duration-spring`, `duration-fade`. Springs run on the base `--spring` curve. Figures roll with the base `.fn-roll` primitive.
