# WaterfallChart

A WaterfallChart is a bridge of floating bars from a start total to an end total, for MRR movement, cash bridges and profit bridges.

## When to use
- Explaining how one total became another: MRR start → new, expansion, contraction, churn → today; opening cash → collections and outflows → closing.
- Not for a trend over many periods (LineChart) or for parts of one total (CostBreakdown).

## Anatomy
1. `.fn-waterfallchart` card with head, meta (Tag and unit).
2. `svg.fn-waterfallchart-svg`: grid and axis from 0, `.fn-waterfallchart-bar` per step (`data-kind="total|inc|dec"`, `data-tone`), `.fn-waterfallchart-link` connectors at the running level, `.fn-waterfallchart-vals` (signed values above each bar, names and `.fn-waterfallchart-sub` under the axis), `.fn-waterfallchart-hit` columns.
3. `.fn-waterfallchart-summary`, `.fn-waterfallchart-tip`.

## Variants and states
- **Movement tone** (default): totals `chart-bar`, increases `pos`, decreases `caution`. Use it when up is good and down is bad for the founder (MRR, profit).
- **Neutral tone** (`data-tone="neutral"` on steps): steps `c3`, totals `chart-bar`. Use it for a cash bridge, where outflows are expected and colour would shout.
- Bars thinner than 2px are drawn at 2px; the label and tooltip carry the exact value.
- Motion: bars grow on mount from where they start (increases from below, decreases from above), 70ms stagger; connectors and values fade in.

## What the consumer provides
`title`, `steps` (kind, label, sub, value, tip words), `tone`, `yMax`, `yTicks`, `formatY`, `decimals`, `unit`, `summary`. The component checks that the end total equals start + increases − decreases and refuses to draw a bridge that does not add up. See `WaterfallChartProps`.

## Do and don't
- Start the scale at 0. Small movements then look small, which is the truth; their signed labels carry the detail.
- Sign every step (+0.18, −0.08) so direction never relies on colour.
- Name the period on both totals ("1 Oct", "21 Oct").
- Don't use `risk` for an ordinary decrease; it is for failures only.
- Don't break the axis to enlarge the movements.

## Accessibility
- One tab stop per chart: arrow keys move between marks, Home and End jump, Escape hides the tooltip. Each mark's `aria-label` says what its tooltip says; the tooltip itself is `aria-hidden`.
- The SVG is `role="group"` named by the title and the visible summary.
- Tooltips enhance, never gate: every value is also in a direct label, the summary or the table.
- Focus ring: 2px `focus` stroke on the mark's hit area, which is larger than the mark.
- Reduced motion: marks and labels show at their final state at once.
- Value labels are `fig` with a `surface` halo; colour is never the only cue (sign, position and connector all show direction).

## Tokens
`surface`, `fig`, `fg-2`, `fg-3`, `sep`, `sep-strong`, `focus`, `chart-bar`, `c3`, `pos`, `caution`, `pop`, `pop-solid`, `font-sans`, `font-fig`, `font-bn`, `space-8`, `space-14`, `space-16`, `space-18`, `radius-10`, `radius-14`, `shadow-sm`, `shadow-md`, `ease-count`, `duration-fade`.
