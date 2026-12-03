# SegmentedControl

A segmented control picks one of two to five mutually exclusive views, with a thumb that springs to the choice.

## When to use
- Period (Monthly | Quarterly | Yearly), currency (৳ | $), number format (lakh/crore | million), theme.
- Use Tabs (same look, tab semantics) to switch the panel's sections; use a menu for more than five options.

## Anatomy
`.fn-segmented` (track: `fill`, radius 9, 2px padding) → `.fn-segmented-thumb` (added by script: `seg-thumb`, `shadow-thumb`) → `.fn-segmented-item` × n.

## Variants and states
- Sizes: default 28px items (13px text), `.fn-segmented--sm` 24px items (12px text).
- Selected: `aria-checked="true"` (also honours `aria-selected` / `aria-pressed`). The thumb moves with `--spring` over `duration-spring`; width springs too.
- Hover on an unselected item dims its label to `fg-2`. Press scales 0.96.
- Disabled item: `aria-disabled="true"`, `fg-3`, not selectable; give the reason in a tooltip ("Example has yearly figures only").
- `.fn-segmented--off`: the whole control is unavailable (opacity 0.45).
- Without script, the selected item draws its own thumb, so server-rendered markup looks right.

## What the consumer provides
`options` (`value`, `label`, optional `disabled` + `disabledReason`, optional `lang`), `value`, `onChange`, `size`, `label` (the group's accessible name). See `SegmentedControlProps`.

## Behaviour
Measure the selected item (`offsetLeft`, `offsetWidth`) and set the thumb's `width` and `translateX`. Place it without animation on mount, after `document.fonts.ready` and on resize (add `.fn-segmented-thumb--instant`); animate only on a change.

## Do and don't
- Do set the ৳ sign in `lang="bn"`. Do state the exchange rate and its date whenever $ is chosen.
- Don't use it for actions; every segment is a state.
- Don't mix sizes in one row.

## Accessibility
- `role="radiogroup"` + `aria-label`; items `role="radio"`, `aria-checked`, roving `tabindex`. Arrow keys move and select, skipping disabled items.
- Selected vs unselected is carried by the thumb's fill and shadow, and by `aria-checked`.

## Tokens
`fg`, `fg-2`, `fg-3`, `fill`, `seg-thumb`, `font-sans`, `radius-6`, `radius-7`, `radius-9`, `shadow-thumb`, `duration-press`, `duration-fade`, `duration-spring`, `ease-spring`. Springs run on the base `--spring` curve, built from `ease-spring`.
