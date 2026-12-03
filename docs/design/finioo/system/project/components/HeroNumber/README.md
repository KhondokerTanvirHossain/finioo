# HeroNumber

A HeroNumber is the one hero card per screen: a fig-hero figure (66–84px, condensed) inside a surface card, with its unit and context.

## When to use
- Once per screen, for the number the screen is about. It is the widest card in its row.
- Use KpiCard for every other figure.

## Anatomy
1. `.fn-heronumber` card (padding 14 / 18 / 16) with `.fn-heronumber-label` and the "?" affordance.
2. `.fn-heronumber-fig` (`font-fig`, stretch 78%, `fig` ink) with the figure in `.fn-roll` (base primitive, `src/js/roll.js`) and `.fn-heronumber-unit` (20px, `fg-2`).
3. `.fn-heronumber-sub` lines: context and Deltas.
4. Variant parts (below) and an optional `.fn-heronumber-hint`.

## Variants and states
- `data-variant="runway"`: figure left (300px), a bare Gauge right, aligned to the bottom.
- `data-variant="risk"`: the figure in `risk`, `.fn-heronumber-min` ("min 1.25" with a dashed swatch) and `.fn-heronumber-fail` ("Fails Y1–Y4" with a warning icon). Add `data-with-chart` to put `.fn-heronumber-riskcol` (216px) beside a BarChart.
- `data-variant="trend"`: label row with a Forecast tag, figure, unit line, `.fn-heronumber-trendlabel`, a Sparkline and `.fn-heronumber-trend` (one sentence reading the trend).
- Sizes: `data-size="66|70|84"` on the figure; default 76.
- Motion: count up on mount (`data-roll-count`); digits roll on change (Undo) via `fnRoll.roll`; the gauge springs.

## What the consumer provides
`variant`, `label`, `value`, `unit`, `size`, `context`, `deltas`, plus `gauge` (runway), `minimum` + `failText` + `chart` (risk), `trendLabel` + `sparkline` + `trendText` (trend), and `hint`. See `HeroNumberProps`.

## Do and don't
- Keep one per screen; size it 66–84px to fit the card.
- Name the failure in words beside a risk figure ("Fails Y1–Y4").
- Put the unit beside the figure at normal width.
- Don't use `risk` for a figure that is merely low; use it only for a real failure (cash-zero, DSCR below the minimum).
- Don't place two hero cards on one screen.
- Don't stack the hero inside another card.

## Accessibility
- The figure keeps its value in `.fn-sr`; add a short `.fn-sr` qualifier on risk figures (", below the bank minimum").
- Focusable cards use `role="group"`, `aria-label` and `aria-describedby` to the hint.
- Reduced motion: final values at once.
- `risk` is allowed on large figures on any ground; the fail tag uses `risk` on `risk-soft`.

## Tokens
`surface`, `pop`, `pop-solid`, `fg`, `fig`, `fg-2`, `fg-3`, `sep`, `sep-strong`, `risk`, `risk-soft`, `font-sans`, `font-fig`, `font-mono`, `space-4`, `space-6`, `space-8`, `space-10`, `space-14`, `space-16`, `space-18`, `space-24`, `space-32`, `radius-4`, `radius-14`, `shadow-sm`, `shadow-md`, `shadow-lg`, `duration-fade`, `duration-spring`, `duration-count`, `ease-spring`, `ease-count`. Springs run on the base `--spring` curve, built from `ease-spring`. Figures roll with the base `.fn-roll` primitive. Composes Delta, Tag, Gauge, BarChart and Sparkline; see their token lists.
