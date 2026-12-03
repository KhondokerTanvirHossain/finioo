# Sparkline

A Sparkline is a tiny inline-SVG trend used inside cards: a few bars (losses hang below zero) or a running line, with values and period labels.

## When to use
- Beside or under a figure to show its direction: net profit FY27–FY29 in the trend HeroNumber, cash to cash-zero in a KPI card.
- Not as a standalone chart; use LineChart or BarChart for that.

## Anatomy
- `svg.fn-sparkline[role=img][aria-label]` (max 208px wide).
- Bars: `.fn-sparkline-zl` zero line, `.fn-sparkline-bar` (hang from zero; `data-pos` for positives growing up; `data-last` for the latest in ink), `.fn-sparkline-v` values, `.fn-sparkline-x` period labels.
- Line: `.fn-sparkline-line` (`pathLength="1"`), `.fn-sparkline-end` points (`data-tone="risk"` for a cash-zero end), start and end labels.

## Variants and states
- `bars` or `line`.
- Motion: bars grow from zero (90ms stagger, 300ms delay); the line draws in.

## What the consumer provides
`kind`, `values`, `labels`, `format` (brackets for statement negatives), `endInRisk`, and an `ariaLabel` with every value in words. See `SparklineProps`.

## Do and don't
- Keep it to 3–12 points and one series.
- Label values in the same convention as the card (brackets in statements).
- Read the trend in one sentence next to it.
- Don't add axes, gridlines or a legend.
- Don't use it as the only place a number appears.

## Accessibility
- `role="img"` with an `aria-label` listing every value ("a loss of 45.5 in FY27, 42.4 in FY28 and 10.4 in FY29").
- Value labels `fig`; period labels `fg-3` on `surface` only.
- Reduced motion: shows final shapes at once.

## Tokens
`surface`, `fg`, `fig`, `fg-3`, `sep-strong`, `risk`, `chart-line`, `chart-bar`, `font-sans`, `font-fig`, `space-10`, `duration-draw`, `ease-count`, `ease-draw`.
