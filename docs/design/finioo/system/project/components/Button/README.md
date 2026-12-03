# Button

A button names the result of an action ("Use 2.5%", "Apply", "Simulate", "Undo", "Share") and runs it at once.

## When to use
- Use **primary** for the ONE main action on a screen: the Ember fill with `on-ember` text. Never two on one screen.
- Use **secondary** (the default fill) for every other action in a card, sheet or change card.
- Use **ghost** in toolbars and inside dense rows (Share, Undo in a change card, Revoke).
- Use an IconButton instead when the action has no label.

## Anatomy
`.fn-button` → optional leading `.fn-ic` icon (or `.fn-button-spinner` while busy) → label → optional `.fn-keyhint` (shown on hover or keyboard focus only).

## Variants and states
| | Class | Notes |
|---|---|---|
| Primary | `.fn-button--primary` | Ember, `on-ember`, weight 600, `hi` inner highlight + `shadow-sm` |
| Secondary | default (or `.fn-button--secondary`) | `fill`, hover `fill-press` |
| Ghost | `.fn-button--ghost` | transparent, hover `fill` |
| Sizes | `.fn-button--sm` 24px · md 28px · `.fn-button--lg` 32px | radius 6 / 7 / 8; icons 13 / 16 / 16 |
| Pressed (toggle) | `aria-pressed="true"` | `fill-press` |
| Busy | `aria-busy="true"` + `.fn-button-spinner` | label names the work: "Exporting…" |
| Disabled | `disabled` or `aria-disabled="true"` | `fill-2`, `fg-3`, no shadow, default cursor; primary loses Ember |

Press scales to 0.96 over `duration-press`.

## What the consumer provides
`label` (sentence case, names the result, never "OK" or "Submit"), `variant`, `size`, optional `icon`, optional `shortcut` (the key hint text, such as "⌘Z"), `pressed` for toggles, `busy`, `disabled`, `onPress`. See `ButtonProps` in `src/types/actions.d.ts`.

## Do and don't
- Do keep one primary per screen. Do lead with the verb and the number: **Use 2.5%**.
- Do put the key in a hover hint, not in the label.
- Don't use Ember for a second action, as text, or as an outline.
- Don't block with a confirmation; every change ends in a change card with **Undo**.

## Accessibility
- Use a real `<button type="button">`. The key hint is `aria-hidden`; expose the shortcut with `aria-keyshortcuts`.
- Busy keeps focus and sets `aria-busy`; ignore presses while busy.
- Prefer `aria-disabled="true"` when the button should stay focusable and explain itself (tooltip "Example has yearly figures only").
- Focus ring: 2px `focus`, offset 2px (from `00-base.css`). `on-ember` on `ember` and `fg` on `fill` pass 4.5:1 in both themes.

## Tokens
`fg`, `fg-3`, `fill`, `fill-2`, `fill-press`, `hi`, `ember`, `ember-press`, `on-ember`, `font-sans`, `space-6`, `space-12`, `radius-6`, `radius-7`, `radius-8`, `shadow-sm`, `duration-press`, `duration-fade`.
