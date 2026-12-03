# ExplainPopover

The ExplainPopover answers "Explain this number": a frosted popover anchored to a figure that shows its formula, drivers and source tags, with a link to show it in Build.

## When to use
- When the founder clicks or presses Enter on a figure (a statement cell, a KPI). Every figure should be able to open one.
- For the quick hover version on cards, use the KpiCard / HeroNumber hint instead.

## Anatomy
1. `.fn-explainpopover.fn-glass[role=dialog]` (336px, `radius-14`, `shadow-lg`, `pop` with blur) with an arrow.
2. `.fn-explainpopover-h`: eyebrow "Explain this number", `.fn-explainpopover-title` with `.fn-explainpopover-v`, and `.fn-explainpopover-close`.
3. Sections (`.fn-explainpopover-sec` + `-lbl`): Formula (`code`), Drivers (`.fn-explainpopover-drivers`), Sources (`.fn-explainpopover-tags`, optional `-src` line).
4. `.fn-explainpopover-f`: `.fn-explainpopover-link` "Show in Build" and "Esc to close".

## Variants and states
- Alignment: centred under the anchor (default); `data-align="start"` or `"end"` near an edge.
- Closed: the `hidden` attribute (kept in the DOM, fades and scales out).
- Opening: springs in from 0.92 (0.55s).

## What the consumer provides
`open`, `title`, `formula`, `drivers` (label, value, certainty), `sources` (certainty, label), `sourceNote` (for AI-proposed: source, range, date), `align`, `onShowInBuild`, `onClose`. Place it inside a `position: relative` anchor. See `ExplainPopoverProps`.

## Do and don't
- Write the formula in plain words.
- Tag AI-proposed drivers and give the source, the range and the date checked.
- Return focus to the anchor when it closes.
- Don't use it as a modal or put form fields in it; changes happen in Build or chat.
- Don't open more than one at a time.

## Accessibility
- `role="dialog"` with `aria-labelledby` on the title; the trigger has `aria-expanded`, `aria-controls`, `aria-haspopup="dialog"`.
- Esc, the close button (`aria-label="Close"`, 28px target) or a click outside closes it.
- Non-modal: focus stays on the trigger; Tab moves into the popover.
- Text `fg`, labels `fg-2`, eyebrow and footer `fg-3` on `pop` (allowed). Falls back to `pop-solid` under reduced transparency.
- Reduced motion: it fades only.

## Tokens
`pop`, `pop-solid`, `fg`, `fig`, `fg-2`, `fg-3`, `sep`, `sep-strong`, `fill`, `fill-2`, `font-sans`, `font-display`, `font-fig`, `font-mono`, `space-4`, `space-6`, `space-8`, `space-10`, `space-14`, `space-16`, `radius-6`, `radius-8`, `radius-14`, `shadow-lg`, `duration-press`, `ease-spring`. Springs run on the base `--spring` curve, built from `ease-spring`. Composes Tag; see its token list.
