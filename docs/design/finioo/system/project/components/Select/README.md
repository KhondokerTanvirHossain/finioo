# Select

A Select is a popup button that opens an Apple-style menu on pop material to pick one option from a short list.

## When to use
- For 2–12 fixed options: model template, fiscal year convention, currency, business stage.
- Use a SegmentedControl for 2–4 options that should all stay visible, a Combobox for long or searchable lists, a RadioGroup when each option needs a description.

## Anatomy
`.fn-select` → `.fn-select-button` (field box, value in `.fn-select-value`, up-down chevrons) → `.fn-select-menu.fn-glass` (`pop`, blur 24, radius 10, `shadow-lg`, padding 5) holding `.fn-select-group` headings, `.fn-select-option` rows (16px check column, text, optional `.fn-select-option-meta`) and `.fn-select-sep` separators.

## Variants and states
- Open: `data-open` on `.fn-select`; the menu springs in from 0.98 (`--spring`). `data-up` on the menu opens it upward near the bottom of the screen.
- Active row (keyboard or hover): `data-active`, `fill-press`. Selected row: the check (`aria-selected="true"`).
- Placeholder: `data-placeholder` on the value, `fg-3`. Error: `aria-invalid` risk ring. Disabled: `aria-disabled="true"` on the button; a disabled option is `fg-3`.

## What the consumer provides
`value`, `onChange`, `options` (`{ value, label, meta, selectedLabel, disabled, group, lang }`), `placeholder`, `disabled`, `invalid`. See `SelectProps`.

## Do and don't
- Do keep labels short and put context in the meta column ("Bangladesh · FY27").
- Do pick on Enter or click and close at once; the change applies with Undo.
- Don't put actions in the menu. Don't nest menus.

## Accessibility
- The button has `aria-haspopup="listbox"` and `aria-expanded`; focus moves to the listbox, which tracks the active row with `aria-activedescendant`.
- Keys: Enter, Space, ↑ or ↓ open; ↑ ↓ Home End move; typing jumps to the next option starting with those letters; Enter or Space picks; Esc closes and returns focus; Tab closes.
- Rows are 28px tall on desktop; on touch use 44px rows. `fg` on `pop-solid` and `fg-3` on `pop` pass 4.5:1.

## Tokens
`pop`, `pop-solid`, `fill`, `fill-2`, `fill-press`, `sep-strong`, `fg`, `fg-2`, `fg-3`, `risk`, `focus`, `shadow-lg`, `font-sans`, `radius-6`, `radius-7`, `radius-10`, `space-4`, `space-6`, `space-8`, `space-10`, `duration-fade`. Spring via `--spring`.
