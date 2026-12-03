# CostBreakdown

A CostBreakdown is a stacked bar of the parts of a total with a two-column legend (name, amount, share) and the total, used for project cost.

## When to use
- Showing how a total splits into up to six parts: the hospital's ৳420 Cr project cost, use of funds.

## Anatomy
1. `.fn-costbreakdown` card with `.fn-costbreakdown-head` (h3 and unit).
2. `.fn-costbreakdown-stack[role=img]`: one `<i data-c="1…6">` per part, `flex: <value> 1 0`, 2px gaps, 14px tall.
3. `ul.fn-costbreakdown-legend`: swatch, name (`<abbr title>` for abbreviations such as IDC), amount (`fig`), share (`fg-3`).
4. `.fn-costbreakdown-total`: label and total.
5. Optional `.fn-costbreakdown-summary`: one sentence that says what the split means.

## Variants and states
- Two legend columns; one column below 720px.
- Motion: parts grow from the left on mount (70ms stagger, 200ms delay).

## What the consumer provides
`title`, `unit`, `parts` (label, title, value; up to six, coloured c1–c6 in order), `totalLabel`, `formatTotal`. Shares are rounded to whole percent and must add to 100. See `CostBreakdownProps`.

## Do and don't
- Order parts the way the founder thinks about them (land, building, equipment…).
- Show amounts in the card's unit, without repeating it on each row.
- Don't use more than six parts; group the rest as "Other".
- Don't use status colours or Ember for parts.

## Accessibility
- The stack is `role="img"` with an `aria-label` that points to the legend; the legend is the text equivalent.
- Parts differ by lightness (c1–c6) and are always named in the legend; `c6` gets a hairline so it holds against `surface`.
- Reduced motion: the bar shows at full width.

## Tokens
`surface`, `fg`, `fig`, `fg-2`, `fg-3`, `sep`, `sep-strong`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `font-sans`, `font-fig`, `font-bn`, `space-4`, `space-8`, `space-12`, `space-14`, `space-16`, `space-18`, `radius-14`, `shadow-sm`, `ease-count`.
