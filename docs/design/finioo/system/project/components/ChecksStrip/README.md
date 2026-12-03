# ChecksStrip

A ChecksStrip is a one-line strip under statements that reports the model's integrity checks: the key checks by name, the count passed and, when one fails, what failed and how to see it.

## When to use
- Under statements and on outputs, so the founder (and a bank) sees the model ties out.

## Anatomy
1. `.fn-checksstrip[role=status]` (surface, radius 12, padding 11 / 16, `shadow-sm`).
2. `.fn-checksstrip-item`: an icon (`.fn-ic`, check in `pos`) and the label in a `<span>`.
3. `.fn-checksstrip-count`: "**19** checks passed", or "**18** of 19 checks passed" and a `.fn-checksstrip-action` button.

## Variants and states
- All pass: two named checks and the count.
- A check fails: the failing item first with `data-state="fail"` (warning icon, `risk`, weight 600, starts with "Fails:"), the count as "x of y", and the action ("Show where").

## What the consumer provides
`checks` (label, passed), `passed`, `total`, `actionLabel`, `onAction`. See `ChecksStripProps`.

## Do and don't
- Name what failed and where ("balance sheet is off by ৳0.4 L in FY28").
- Always offer the way to the fix.
- Don't show a green success banner; the strip stays calm.
- Don't hide a failure behind the count alone.

## Accessibility
- `role="status"` so a change after recalculation is announced politely.
- Pass/fail is carried by the icon shape and the word "Fails:", not by colour alone.
- The action is a real `<button>` with a visible underline and the standard focus ring.

## Tokens
`surface`, `fg`, `fg-2`, `sep-strong`, `risk`, `pos`, `font-sans`, `space-8`, `space-12`, `space-16`, `space-18`, `shadow-sm`.
