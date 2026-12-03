# Delta

A delta shows how a figure changed: an arrow and the change in status colour, then a word saying against what ("▼0.6 vs last visit").

## When to use
- In KPI sub-lines, "What changed" rows and the hero card: any figure compared with a previous value, a plan or a limit.

## Anatomy
`.fn-delta` → `.fn-delta-value` (arrow `.fn-delta-arrow` ▲/▼ + the change, in the figure font, 600, tabular) → `.fn-delta-word` (`fg-2`).

## Variants and states
| Tone | Class | Use |
|---|---|---|
| Good | `--pos` | the figure moved the right way (MRR ▲8%) |
| Warning | `--caution` | the wrong way, not a failure (runway ▼0.6, churn ▲1.5 pts) |
| Failure | `--risk` | below a hard line (DSCR 0.62 vs the bank's 1.25 minimum) |
| Flat | `--flat` | "— no change" |

Size: default 12.5px; `--md` 13.5px.

The arrow follows the number's direction; the colour follows whether that is good. Runway going down is ▼ in caution; churn going up is ▲ in caution.

## What the consumer provides
`direction` (`up` | `down` | `flat`), `value` (already formatted: "0.6", "8%", "1.5 pts"), `tone` (`pos` | `caution` | `risk` | `flat`), `comparison` ("vs last visit", "vs plan 2.0%"). See `DeltaProps`.

## Do and don't
- Do always include the comparison word. Never show a bare coloured number.
- Do keep the precision rules: runway 1 decimal, ratios 2, percentages 1.
- Don't use `risk` for a warning; it is for real failure only.
- Roll the value's digits when it changes (see Motion).

## Accessibility
- Hide the arrow glyph (`aria-hidden`) and add a `.fn-sr` word ("down ", "up ") so it reads "down 0.6 vs last visit".
- `pos`, `caution` and `risk` hold 4.5:1 as text on `surface` in both themes; place deltas on surfaces (cards), not on `canvas`.

## Tokens
`fg-2`, `risk`, `caution`, `pos`, `font-sans`, `font-fig`, `space-4`.
