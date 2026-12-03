# Switch

A Switch turns one setting or model part on or off at once, Apple style, with a thumb that springs.

## When to use
- For on/off that applies immediately: a revenue stream in the model, sound, key hints, Bangla digits.
- Use a Checkbox when the choice is submitted with others or picks items from a list.

## Anatomy
`label.fn-switch` → `input.fn-switch-input[type=checkbox][role=switch]` (visually hidden) → `.fn-switch-track` (38×22, `fill-press` off, `fg` on) with `.fn-switch-thumb` (18px, `seg-thumb`, `shadow-thumb`) → `.fn-switch-text` (`.fn-switch-title` + optional `.fn-switch-sub`).

## Variants and states
- `.fn-switch--end`: text first, switch at the end (settings rows and revenue streams).
- `.fn-switch--sm`: 32×18 track for dense lists.
- Pressed: the thumb stretches; it springs across on change (`--spring`).
- Disabled: `fill-2` track (off) or `fg-3` track (on), text `fg-3`; the sub-line says why.

## What the consumer provides
`checked`, `onChange`, `label`, `description` (what on/off means, with its impact), `placement`, `size`, `disabled`. See `SwitchProps`.

## Do and don't
- Do say the effect in the sub-line: "Off · would add ৳0.42 L MRR from Jan 2027".
- Do apply at once; a model change ends in a change card with Undo.
- Don't use a switch for a choice that needs a Save step. Don't use Ember for the on track.

## Accessibility
- A native checkbox with `role="switch"`; Space toggles. The label is the whole row.
- Focus ring on the track. The on state is shown by position as well as tone.
- Rows are at least 28px tall on desktop; on touch, 44px.

## Tokens
`fg`, `fg-2`, `fg-3`, `fill-2`, `fill-press`, `seg-thumb`, `shadow-thumb`, `focus`, `font-sans`, `radius-pill`, `space-12`, `duration-spring`.
