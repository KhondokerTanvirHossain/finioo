# FileDrop

A FileDrop takes a pitch deck, Excel model or trial balance, shows reading progress, then previews the values it found ("Found 7 values in pitch-deck.pdf") for the founder to use or review.

## When to use
- Onboarding and Build, to prefill a model from what the founder already has.
- Importing actuals (trial balance, bank statement export).

## Anatomy
`.fn-filedrop` (`data-state`) with four panes:
- `.fn-filedrop-idle`: `.fn-filedrop-icon`, `.fn-filedrop-title`, `.fn-filedrop-sub`, **Choose file** (Button), `.fn-filedrop-types`. A 1.5px dashed `fg-3` border on `fill-2`.
- `.fn-filedrop-busy`: `.fn-filedrop-file` (icon, `.fn-filedrop-name`, `.fn-filedrop-size`), `.fn-filedrop-progress` with `.fn-filedrop-bar` (`--fn-filedrop-p`), `.fn-filedrop-status` (thinking glasses + "Reading page 4 of 12" + percent), **Cancel**.
- `.fn-filedrop-done`: `.fn-filedrop-head` (done glasses + "Found 7 values in pitch-deck.pdf"), `.fn-filedrop-list` of `.fn-filedrop-row` (Checkbox, `.fn-filedrop-label`, `.fn-filedrop-value`, `.fn-filedrop-where` "p. 4"), `.fn-filedrop-note`, **Use these 7** (primary) and **Review**.
- `.fn-filedrop-error`: what failed and the fix, with **Choose another file**. Risk ring on `surface`.

## Variants and states
`idle` → `over` (drag over: `fill`, ink border, a 1.01 spring lift) → `busy` → `done` (solid `surface` card) or `error`. An unticked row (`data-off`) goes `fg-3` with a line-through.

## What the consumer provides
`state`, `onFile`, `accept`, `typesLabel`, `title`, `progress` (`{ name, size, percent, step }`), `onCancel`, `result` (`{ name, fields, note }`), `onUse(fields)`, `onReview`, `error` (`{ title, fix }`). See `FileDropProps`.

## Do and don't
- Do say that nothing changes until the founder chooses. **Use these N** applies at once and ends in a change card with Undo.
- Do keep each value's page or cell as its source.
- Do name the fix on failure ("Export it from Numbers as XLSX or CSV").
- Don't auto-apply parsed values. Don't show a second Ember button on the screen.

## Accessibility
- The zone is a focusable group; Enter or Space opens the file picker, so dragging is never required.
- The progress bar is `role="progressbar"` with `aria-valuenow`; status lines are `aria-live="polite"`; the error is `role="alert"`.
- Each row's checkbox is labelled "Use MRR". Rows are 34px; buttons 32px; on touch use 44px targets.

## Tokens
`fill`, `fill-2`, `fill-press`, `surface`, `fg`, `fg-2`, `fg-3`, `fig`, `risk`, `sep`, `sep-strong`, `focus`, `shadow-sm`, `font-sans`, `font-fig`, `font-bn`, `radius-2`, `radius-10`, `radius-14`, `radius-pill`, `space-4`…`space-18`, `ease-count`. Composes Button, Checkbox and Glasses.
