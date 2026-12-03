# FunnelChart

A FunnelChart shows how many people reach each stage (visitors, sign-ups, trials, paying) and the conversion of each step.

## When to use
- A SaaS acquisition funnel for one period, or a hospital referral funnel.
- Not for stages that are not a sequence (use a bar chart).

## Anatomy
1. `.fn-funnelchart` card with head and meta.
2. `svg.fn-funnelchart-svg`: `.fn-funnelchart-name` per stage, `.fn-funnelchart-bar` on one linear scale from a shared baseline, coloured with the ordinal ramp c1 → c4, `.fn-funnelchart-vals` counts at the bar ends, `.fn-funnelchart-rate` and `.fn-funnelchart-of` step conversion on the right (caution when below plan), `.fn-funnelchart-hit` rows.
3. `.fn-funnelchart-summary`, `.fn-funnelchart-tip`.

## Variants and states
- A step below plan: rate and words in caution with "▼ below 25% plan".
- Hover or focus a stage: the tooltip gives the count, the step rate and the share of the first stage.
- Motion: bars grow from the left (70ms stagger).

## What the consumer provides
`title`, `stages` (label, count), `plan` (step rates by index), `decimals`, `summary`. See `FunnelChartProps`.

## Do and don't
- Keep one linear scale; small stages become slivers, which is honest. Their counts and rates carry the detail.
- Lead the summary with the step that needs work.
- Don't draw a trapezoid funnel; its widths are not to scale.
- Don't use a log scale.

## Accessibility
- One tab stop per chart: arrow keys move between marks, Home and End jump, Escape hides the tooltip. Each mark's `aria-label` says what its tooltip says; the tooltip itself is `aria-hidden`.
- The SVG is `role="group"` named by the title and the visible summary.
- Tooltips enhance, never gate: every value is also in a direct label, the summary or the table.
- Focus ring: 2px `focus` stroke on the mark's hit area, which is larger than the mark.
- Reduced motion: marks and labels show at their final state at once.
- The ramp c1–c4 passes the ordinal checks (monotone lightness, light end at least 2:1) in both themes.

## Tokens
`surface`, `fg`, `fig`, `fg-2`, `sep`, `focus`, `c1`, `c2`, `c3`, `c4`, `caution`, `pop`, `pop-solid`, `font-sans`, `font-fig`, `space-8`, `space-14`, `space-16`, `space-18`, `radius-10`, `radius-14`, `shadow-sm`, `shadow-md`, `ease-count`, `duration-fade`.
