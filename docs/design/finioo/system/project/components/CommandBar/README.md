# CommandBar

The ⌘K command bar is a Spotlight-style search that runs any command the chat can run: simulate, go to, explain, undo, or ask Finioo.

## When to use
- Open with ⌘K (Ctrl+K elsewhere) from anywhere, or the toolbar's search button. It is the power user's path; the chat stays the default.

## Anatomy
`.fn-commandbar-layer` (absolute over the panel or app) → `.fn-commandbar-scrim` (`scrim` at 0.55) + `.fn-commandbar.fn-glass[role=dialog]` (640px, `pop` material, 40px blur, radius 16, `shadow-lg`):
1. `.fn-commandbar-field`: search icon (20px), `.fn-commandbar-input` (500 20px display), an `esc` keycap.
2. `.fn-commandbar-list[role=listbox]`: `.fn-commandbar-group` labels (Simulate, Go to, Explain, Undo, Ask), then `.fn-commandbar-option` rows: 28px icon tile, title + one-line sub, keys (shown on the selected or hovered row).
3. `.fn-commandbar-footer`: the "same commands as chat, voice and MCP" note and ↑ ↓ move, ↵ run.

## Variants and states
- Open: `.fn-commandbar-layer--open` on the layer. The bar fades in, rises 8px and scales from 0.98 with `--spring`; the scrim fades over 0.25s.
- Selected row: `aria-selected="true"`, `fill` ground, icon tile on `surface` with `shadow-sm`.
- **Ask Finioo: "…"** fallback (`.fn-commandbar-option--ask`, `ember-soft` tile): appears whenever there is a query, always last; ⌘↵ runs it directly. With no match it is the only row.
- Empty: `.fn-commandbar-empty`.
- Position with `--fn-commandbar-top` (default 112px).

## What the consumer provides
`open`, `onClose`, `commands` (`id`, `group`, `title`, `subtitle`, `icon`, `keywords`, optional `keys`), `onRun(id)`, `onAsk(query)`, optional `placeholder`. Filtering: every typed word must appear in the title or keywords. See `CommandBarProps`.

## Do and don't
- Do keep titles as results: "Simulate: churn 2.0%", "Undo last change". Put the impact in the sub-line.
- Do run instantly and close; confirm with a Toast or a change card, never a dialog.
- Don't add a second text field or tabs inside the bar.
- Don't let Tab leave the bar while it is open.

## Accessibility
- The input is a `combobox` (`aria-expanded`, `aria-controls`, `aria-autocomplete="list"`, `aria-activedescendant`); the list is a `listbox` of `option`s inside labelled `group`s.
- ↑ ↓ move (wrapping), ↵ runs, ⌘↵ asks, esc closes and returns focus to the opener. Focus stays in the input; the caret is the focus indicator.
- `fg-3` group labels and footer sit on `pop` only, where they hold 4.5:1.

## Tokens
`surface`, `pop`, `pop-solid`, `scrim`, `fg`, `fg-2`, `fg-3`, `sep`, `fill`, `ember-soft`, `font-sans`, `font-display`, `space-4`, `space-6`, `space-8`, `space-10`, `space-12`, `space-14`, `space-16`, `space-18`, `radius-8`, `radius-10`, `radius-16`, `shadow-sm`, `shadow-lg`, `ease-spring`. Springs run on the base `--spring` curve, built from `ease-spring`. Composes KeyHint; see its token list.
