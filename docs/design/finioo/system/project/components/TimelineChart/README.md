# TimelineChart

A TimelineChart is a Gantt of phases and milestones on a calendar: hospital construction and commissioning, a fundraising timeline or a hiring plan.

## When to use
- When the order and overlap of phases matter and dates drive the model: land, construction, equipment, phase openings; prep, raise, close, cash in.
- Not for amounts over time (LineChart).

## Anatomy
1. `.fn-timelinechart` card with head and meta (calendar convention).
2. `svg.fn-timelinechart-svg`: year (FY27…) or month labels with grid lines, `.fn-timelinechart-name` per row, `.fn-timelinechart-bar` tasks (`chart-bar`) and `data-kind="run"` running periods (`c4`), `.fn-timelinechart-ms` diamond milestones, `.fn-timelinechart-today` and `.fn-timelinechart-limit` (risk) markers behind the bars, `.fn-timelinechart-vals` labels, `.fn-timelinechart-hit` per item.
3. `.fn-timelinechart-summary`, `.fn-timelinechart-tip`.

## Variants and states
- **Fiscal years** (hospital, 72 months) or **months** (a raise, 10 months).
- Labels sit inside a bar when they fit (surface ink on `chart-bar`, fg on `c4`), otherwise beside it in `fg-2`.
- A limit marker (cash-zero) is risk and always worded.
- Motion: bars grow from their start (90ms stagger by row); milestones pop in with the spring.

## What the consumer provides
`title`, `start`, `months`, `axis`, `rows` (tasks, running periods, milestones, each with tooltip words), `markers`, `summary`. Phase months follow the model (construction months 1–24, phase 1 at month 25, phase 2 at month 49). See `TimelineChartProps`.

## Do and don't
- Show what a date means in words ("Cash in · 2.4 months before cash-zero").
- Mark today.
- Don't add more than about 8 rows; group sub-tasks.
- Don't colour phases by type; position and labels carry the meaning.

## Accessibility
- One tab stop per chart: arrow keys move between marks, Home and End jump, Escape hides the tooltip. Each mark's `aria-label` says what its tooltip says; the tooltip itself is `aria-hidden`.
- The SVG is `role="group"` named by the title and the visible summary.
- Tooltips enhance, never gate: every value is also in a direct label, the summary or the table.
- Focus ring: 2px `focus` stroke on the mark's hit area, which is larger than the mark.
- Reduced motion: marks and labels show at their final state at once.

## Tokens
`surface`, `fg`, `fig`, `fg-2`, `fg-3`, `sep`, `focus`, `chart-bar`, `c4`, `risk`, `pop`, `pop-solid`, `font-sans`, `font-fig`, `space-8`, `space-14`, `space-16`, `space-18`, `radius-10`, `radius-14`, `shadow-sm`, `shadow-md`, `ease-count`, `duration-fade`. Springs run on the base `--spring` curve.
