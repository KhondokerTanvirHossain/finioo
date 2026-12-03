# ProposedValueCard

A ProposedValueCard offers a value Finioo researched, such as churn 2.5% a month, with its likely range, source and checked date, and lets the founder use it or change it.

## When to use
- When the founder does not know an input ("Not sure") and Finioo proposes one.
- When Finioo suggests replacing an assumption with a better-sourced value.
- Never for a value Finioo would apply on its own: the AI changes nothing unasked.

## Anatomy
- **Top:** the **AI-proposed** Tag (`fn-tag fn-tag--ai`: glasses glyph, `ember-soft` ground, `fg` text) and the input's label.
- **Value:** the figure ("2.5", fig-proposed: 38px, 80% width) and its unit ("% / month", `fg-2`).
- **Range track:** a 4px track, the likely range as a darker band, a ringed dot at the proposed value, and the range ends labelled below.
- **Source line:** "Range 1.5–4.0%. Source: …, checked 21/10/2026."
- **Actions:** **Use 2.5%** (`fn-button fn-button--primary fn-button--lg`) and **Change** (`fn-button fn-button--lg`).
- **Accepted row** (replaces the actions): check, "Using 2.5%. You can change it any time.", small ghost **Undo** (`fn-button fn-button--sm fn-button--ghost`).

## Variants and states
- `data-state="proposed"`: actions visible.
- `data-state="accepted"`: accepted row visible. The tag stays: the value keeps its source after it is used.
- Range positions come from the consumer as `--fn-proposedvaluecard-lo`, `-hi` and `-at` percentages on `.fn-proposedvaluecard-range`.

## What the consumer provides
- `label`, `value`, `unit`, `range: { low, high, scaleMin, scaleMax }` (the card turns these into the three position percentages), `source`, `checkedOn` (DD/MM/YYYY).
- `state`, `onUse`, `onChange` (opens the composer with "My churn is about …"), `onUndo`.

## Do and don't
- Do name the button after the result: **Use 2.5%**, never "Accept" or "OK".
- Do always show the source and the date it was checked. If there is no source, do not propose.
- Do keep precision honest: percentages to one decimal.
- Don't hide the range; it shows how sure the proposal is.
- Don't show a second Ember button on the same screen.

## Accessibility
- The card is `role="group"` labelled by the input name. The range is `role="img"` with a label: "Likely range 1.5% to 4.0% a month; proposed 2.5%."
- After **Use**, move focus to **Undo**; after **Undo**, back to **Use**.
- The AI-proposed tag is a word plus glyph, never colour alone. The tag text is `fg` on `ember-soft`.
- Range labels use `fg-3` on `surface`; the band uses `fg-3` (≥ 3:1 as a mark).

## Tokens
`surface`, `fg`, `fig`, `fg-2`, `fg-3`, `fill`, `pos`, `font-sans`, `font-fig`, `space-6`, `space-8`, `space-10`, `space-12`, `space-14`, `radius-2`, `radius-14`, `radius-pill`, `shadow-sm`, `duration-spring`, `ease-spring`. Springs run on the base `--spring` curve, built from `ease-spring`. Composes Button and Tag; see their token lists.
