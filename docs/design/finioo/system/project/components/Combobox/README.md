# Combobox

A Combobox is a text field with a filtered list: type to narrow a long list (industry, bank, city, chart of accounts), pick with Enter, or create a new entry.

## When to use
- For lists longer than about 12 items, or when the founder knows what to type: banks (Dutch-Bangla Bank, BRAC Bank, City Bank, Eastern Bank…), cities, industries.
- Use a Select for short fixed lists.

## Anatomy
`.fn-combobox` → `.fn-combobox-box` (field box; optional search glyph; `.fn-combobox-input` with `role="combobox"`; `.fn-combobox-toggle` chevron) → `.fn-combobox-menu.fn-glass` with `.fn-combobox-option` rows (check, text with the match in `.fn-combobox-match` bold, meta), `.fn-combobox-sep`, `.fn-combobox-create` ("+ Create “bra”") or `.fn-combobox-empty`.

## Variants and states
- With create (`allowCreate`): a create row appears when nothing matches exactly.
- Open (`data-open`), active row (`data-active`), selected row (check), error (risk ring: "Pick a city from the list. Did you mean Dhaka?"), disabled.

## What the consumer provides
`value`, `onChange(value, created)`, `options` (`{ value, label, meta }`), `filter` (sync or async), `allowCreate`, `searchIcon`, `placeholder`, `emptyText`, `disabled`, `invalid`. See `ComboboxProps`.

## Do and don't
- Do match anywhere in the label and the meta (DBBL finds Dutch-Bangla Bank) and list starts-with matches first.
- Do offer the nearest match in the error message.
- Don't auto-pick on blur; an unmatched entry stays an error until picked or created.

## Accessibility
- The input keeps focus; `aria-expanded`, `aria-controls`, `aria-autocomplete="list"` and `aria-activedescendant` track the active row.
- Keys: ↓ opens or moves, ↑ moves, Enter picks, Esc closes (a second Esc clears), Tab closes.
- Rows 28px desktop, 44px touch. Contrast as Select.

## Tokens
Select's tokens.
