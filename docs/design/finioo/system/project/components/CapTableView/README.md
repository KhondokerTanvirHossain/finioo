# CapTableView

A CapTableView shows who owns the company before and after a round: the dilution steps as 100% bars, the fully diluted table with shares and percentages, a SAFE converting, and the total check.

## When to use
- Founder fundraising: today → SAFE conversion → priced round, with or without a pool top-up.
- For a single ownership snapshot, a DonutChart is enough.

## Anatomy
1. `.fn-captableview` card with head and meta (round terms).
2. `.fn-captableview-lead`: label, `.fn-captableview-fig` (a `.fn-roll` that counts up) with `.fn-captableview-unit`, and a Delta.
3. `svg.fn-captableview-steps`: one 100% bar per stage, `.fn-captableview-seg` per holder (`data-c`, 2px gaps), percentage labels inside when they fit, `.fn-captableview-hit` per segment.
4. `.fn-captableview-scroll` > `table.fn-captableview-table`: holder with `.fn-captableview-key`, a cell per stage (`b` percentage, `span` shares, `.fn-captableview-none` before a holder exists), `.fn-captableview-chg`, and a `tfoot` total.
5. `.fn-captableview-check` (`role="status"`): the share-ledger check; `data-state="fail"` turns it risk and names the gap.
6. `.fn-captableview-summary`, `.fn-captableview-tip`.

## Variants and states
- Two to four stages; with or without a SAFE or a pool top-up.
- Check passing (pos tick) or failing (`data-state="fail"`: risk, "Shares do not add up: 12 short in After Series A").
- Motion: segments grow on mount; the lead figure counts up with `fnRoll` (`src/js/roll.js`).

## What the consumer provides
`title`, `meta`, `stages` (label, sub with money and price), `holders` (label, shares per stage), `totals` from the share ledger, `lead`, `decimals`, `summary`. The check compares the holder sum with the ledger total per stage (identity H-15). See `CapTableViewProps`.

## Do and don't
- Show shares and percentages; investors check both.
- State SAFE terms and prices in the column heads ("$500K at $0.45").
- Round percentages so each column adds to exactly 100.00%.
- Don't hide the unissued pool; it is part of fully diluted.
- Don't show the check only when it fails; a passing check builds trust.

## Accessibility
- The table is the text equivalent: `th scope` on rows and columns; it scrolls inside its own focusable region on narrow screens.
- The steps SVG is a group named "Ownership at each step, also in the table below"; its segments follow the shared chart keyboard pattern (one tab stop, arrows, tooltip words in `aria-label`).
- The check is `role="status"` and always worded; the tick is not the only cue.
- Reduced motion: the figure and bars show their final state at once.

## Tokens
`surface`, `surface-2`, `fg`, `fig`, `fg-2`, `fg-3`, `sep`, `sep-strong`, `fill-2`, `focus`, `c1`, `c2`, `c4`, `c5`, `pos`, `risk`, `risk-soft`, `pop`, `pop-solid`, `font-sans`, `font-fig`, `space-2`, `space-4`, `space-6`, `space-8`, `space-10`, `space-12`, `space-14`, `space-16`, `space-18`, `radius-10`, `radius-14`, `shadow-sm`, `shadow-md`, `ease-count`, `duration-count`. Figures roll with the base `.fn-roll` primitive.
