# ChangeCard

A ChangeCard confirms a change the moment it applies: what changed, who changed it, the before → after values, and a one-tap Undo.

## When to use
- After every change to the model, in the chat where it was asked for. There are no approval dialogs; the card is the confirmation.
- Changes made by the founder by hand, by Finioo on the founder's say-so, or by the founder's own Claude over MCP all end in a ChangeCard.

## Anatomy
- **Head:** check in a 22px circle (`pos` on `fill`), title ("2 changes applied"), time ("just now").
- **Attribution line:** icon + "By you · in this chat", "By Claude via MCP · from your own Claude", or the glasses glyph (`fn-tag-glyph`, from Tag) + "By Finioo · you tapped Use 2.5%".
- **Rows:** an inset list (radius 10, `fill-2`) of label + value "7.2 → 8.4 mo" in the figure face, `fig` ink.
- **Foot:** a note ("Nothing else was touched.") and the Undo Button (`fn-button`, neutral). Its KeyHint (`fn-keyhint`, ⌘Z, then ⇧⌘Z) appears at its corner on hover or keyboard focus.

## Variants and states
- **Applied** (default): green check, rows at full strength.
- **Undone** (`data-undone="true"`): rows fade to 0.5 with a line-through in `fg-3`, the check turns `fg-3`, the title becomes "2 changes undone", the button becomes **Redo** (⇧⌘Z), the note says what came back ("Hires are back in February.").
- Title, button label and month names cross-fade (`.fn-word`); figures elsewhere on screen roll their digits (`.fn-roll`), down for decreases and up for increases. Both are the base primitive: call `fnRoll.word` and `fnRoll.roll` from `src/js/roll.js`.

## What the consumer provides
- `title` for both states, `time`.
- `by`: `you` | `claude-mcp` | `finioo`, plus an optional `source` line.
- `rows`: `{ label, before, after, unit? }[]`, in the order they matter.
- `note` for applied and undone.
- `undone`, `onUndo`, `onRedo`. Undo must also roll the linked figures on the canvas and in chat.

## Do and don't
- Do show the result in numbers: "Runway 7.2 → 8.4 mo", not "Runway improved".
- Do keep Undo available until the next change; ⌘Z always undoes the latest card.
- Do say what was not touched when it reassures ("Nothing else was touched.").
- Don't remove the card on undo. It stays, struck through, and offers Redo.
- Don't make Undo Ember; it is a neutral button. Don't add a confirm step.

## Accessibility
- The card is `role="group"` labelled by its title. Announce undo and redo through a polite live region ("Undone. Runway 7.2 months, cash-zero April 2027.").
- Undo is a real `<button>`; expose the shortcut with `aria-keyshortcuts="Meta+Z"`.
- Status is never colour alone: the check, the words "applied/undone" and the line-through carry it.
- Values use `fig` on `fill-2` over `surface`; the time and note use `fg-3`, allowed on `surface`.
- Reduced motion: digits and words switch at once.

## Tokens
`surface`, `fg`, `fig`, `fg-2`, `fg-3`, `sep`, `fill`, `fill-2`, `pos`, `font-sans`, `font-fig`, `space-8`, `space-10`, `space-12`, `space-14`, `radius-10`, `radius-14`, `radius-pill`, `shadow-sm`, `duration-fade`, `duration-spring`, `duration-count`, `ease-spring`, `ease-count`. Springs run on the base `--spring` curve, built from `ease-spring`. Figures roll with the base `.fn-roll` primitive. Composes Button, KeyHint and Tag; see their token lists.
