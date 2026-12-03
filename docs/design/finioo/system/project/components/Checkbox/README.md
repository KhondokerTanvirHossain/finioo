# Checkbox

A Checkbox picks any number of items, with an ink box, a mixed state for parents, and a tile variant from the B10 comparison panel.

## When to use
- Choosing several items: statements in a bank pack, values to import from a file.
- A required confirmation ("These figures are mine to share").
- Use a Switch for a setting that applies at once.

## Anatomy
`label.fn-checkbox` → `input.fn-checkbox-input` (visually hidden) → `.fn-checkbox-box` (18px, radius 5, `surface` with a 1.5px `fg-3` ring; `fg` fill when checked) holding `.fn-checkbox-mark` (check, `page` stroke) and `.fn-checkbox-dash` (mixed) → `.fn-checkbox-text` (`.fn-checkbox-title` + `.fn-checkbox-sub`).

## Variants and states
- Checked (the mark springs in), indeterminate (`input.indeterminate = true`: dash), error (`aria-invalid="true"`: risk ring + a message under it), disabled (`fill-2`, `fg-3`).
- `.fn-checkbox--card`: the tile, `fill-2` ground, radius 10, `fill` on hover.

## What the consumer provides
`checked`, `indeterminate`, `onChange`, `label`, `description`, `card`, `invalid`, `disabled`. See `CheckboxProps`.

## Do and don't
- Do give a parent the mixed state when only some children are checked, and a count in its sub-line ("2 of 3 statements").
- Do phrase labels positively ("Include in the bank pack").
- Don't use a checkbox to trigger an action.

## Accessibility
- Native checkbox; Space toggles; the whole row is the label. A parent sets `aria-controls` to its children.
- Focus ring on the box. The `fg-3` ring holds 3:1 on `surface`.
- Rows ≥ 28px on desktop; 44px on touch.

## Tokens
`fg`, `fg-2`, `fg-3`, `page`, `surface`, `fill`, `fill-2`, `sep-strong`, `risk`, `focus`, `font-sans`, `radius-10`, `space-10`, `space-12`. Spring via `--spring`.
