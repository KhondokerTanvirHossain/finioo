# PercentField

A PercentField takes a rate and lets the founder switch its basis between per month and per year, showing the equivalent on the other basis.

## When to use
- Churn, growth, interest, discount and tax rates.
- Use a plain NumberField with unit "%" for shares that have no time basis (occupancy, ownership).

## Anatomy
`.fn-percentfield` → a NumberField with unit "%" → a small SegmentedControl (`.fn-segmented.fn-segmented--sm`: "/ month | / year") → `.fn-percentfield-equiv`: "= **26.2%** a year, compounded".

## Variants and states
- `compounding`: `decay` for churn (1−(1−m)^12), `growth` for growth ((1+m)^12−1), `simple` for bank interest (12m).
- Fixed basis: disable the switch (`fn-segmented--off`) when only one basis applies (VAT).
- States as NumberField: focus, error (0–100% for churn), disabled.

## What the consumer provides
`monthlyRate` (fraction), `onChange`, `basis`, `onBasisChange`, `compounding`, `fixedBasis`, `min`, `max`, `disabled`, `invalid`. See `PercentFieldProps`.

## Do and don't
- Do store the monthly rate; the basis only changes display and typing.
- Do say "compounded" or "simple" in the equivalent line.
- Don't show more than one decimal (two below 1%).
- Don't multiply churn by 12: 2.5% a month is 26.2% a year, not 30%.

## Accessibility
- The switch is a radiogroup with its own label ("Churn basis"); ← → move it.
- The equivalent line is `aria-live="polite"` and described by the input.
- Contrast and targets as NumberField; the segmented items are 24px tall inside a 28px track; on touch use the 44px layout.

## Tokens
NumberField's tokens, plus SegmentedControl's (`fill`, `seg-thumb`, `shadow-thumb`, `radius-9`).
