# KpiCard

A KpiCard is a surface card that leads with one key figure: label, figure and unit, sub-lines, a delta, a certainty tag and an explain hint.

## When to use
- Rows of 3–4 KPIs on Home, Results and Funding (gap `space-12`).
- Use HeroNumber instead for the one number the screen is about.

## Anatomy
1. `.fn-kpicard` (surface, `radius-14`, `shadow-sm`, padding 13 / 16 / 14; `shadow-md` on hover).
2. `.fn-kpicard-label` with the `.fn-kpicard-q` "?" affordance (hover and focus only).
3. `.fn-kpicard-value`: optional `.fn-kpicard-cur` (৳ in `bn`), the figure (`.fn-roll`, the base rolling-digits primitive), `.fn-kpicard-unit`.
4. `.fn-kpicard-sub` lines: context, a Delta (`fn-delta`), a Tag (`fn-tag fn-tag--sm`).
5. `.fn-kpicard-hint.fn-glass[role=tooltip]`: title, `-hint-f` formula, `-hint-s` note.

## Variants and states
- Size: default 35px; `data-size="md"` 27px for dates and secondary values.
- Certainty: AI-proposed, Forecast or Estimate tag in a sub-line. Plain actuals carry no tag.
- Hover / focus: shadow lifts, "?" appears, the hint opens after 150ms. `data-hint-open` forces it open (docs only).
- Hint alignment: `data-align="end"` on the hint for the last card in a row.
- Motion: count up from zero on mount (`data-roll-count="<delay ms>"`, right-most digit first, 70ms stagger); digits roll with the spring on every change, up for increases, down for decreases. Drive it with `fnRoll` from `src/js/roll.js` (`fnRoll.mount()`, then `fnRoll.roll(el, "7.2")`); month names cross-fade with `.fn-word` and `fnRoll.word`.

## What the consumer provides
`label`, `value` (formatted), `currency`, `unit`, `sub` lines, `delta` (direction, value, word, tone), `certainty`, `hint` (title, formula, note), `countUpDelay`, `onExplain`. See `KpiCardProps` in `src/types/data.d.ts`.

## Do and don't
- Lead with the figure; keep decimals honest (runway 1, ratios 2, % 1).
- Pair every delta with an arrow and words ("▼0.6 vs last visit").
- Tag every AI-proposed value and show its source and range in the hint.
- Don't colour the figure by status; status lives in the delta.
- Don't put a card inside the card or a coloured side stripe on it.
- Don't use Ember on the figure, the delta or the tag text.

## Accessibility
- The card is focusable (`tabindex="0"`, `role="group"`, `aria-label`) and points to its hint with `aria-describedby`.
- The rolling figure keeps the real value in an `.fn-sr` span; the slots are `aria-hidden`.
- `prefers-reduced-motion`: values appear at once; nothing counts or rolls.
- Contrast: figure `fig`, label and sub-lines `fg-2` on `surface`.

## Tokens
`surface`, `pop`, `pop-solid`, `fg`, `fig`, `fg-2`, `fg-3`, `sep-strong`, `font-sans`, `font-fig`, `font-bn`, `font-mono`, `space-4`, `space-8`, `space-14`, `space-16`, `radius-14`, `shadow-sm`, `shadow-md`, `shadow-lg`, `duration-fade`, `duration-spring`, `duration-count`, `ease-spring`, `ease-count`. Springs run on the base `--spring` curve, built from `ease-spring`. Figures roll with the base `.fn-roll` primitive. Composes Delta and Tag; see their token lists.
