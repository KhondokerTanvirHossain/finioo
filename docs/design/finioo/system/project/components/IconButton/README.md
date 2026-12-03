# IconButton

An icon button runs an action whose meaning is clear from a single glyph: the composer's mic and send, the toolbar's search, a close button.

## When to use
- Use the **round fill** (default) inside the composer: mic and send.
- Use **plain** (`.fn-iconbutton--plain`) in toolbars and popover headers: search/⌘K, close.
- Use a Button when a word is needed to be clear.

## Anatomy
`.fn-iconbutton` → `.fn-ic` (16px; 14px at `--sm`) → optional `.fn-keyhint` ("⌘K", "hold ⌥", "esc").

## Variants and states
| | Class / attribute | Look |
|---|---|---|
| Round fill | default | 30px circle, `fill`, icon `fg-2`; hover `fill-press` + `fg` |
| Plain | `--plain` | 30px, radius 8, transparent; hover `fill` |
| Small | `--sm` | 24px |
| Primary (send ready) | `--primary` | Ember fill, `on-ember` icon |
| Pressed (toggle) | `aria-pressed="true"` | `fill-press`, `fg` |
| Listening (mic) | `--listen` + `aria-pressed="true"` | Ember fill, one Ember ring pulsing outward (1.4s) |
| Disabled | `disabled` / `aria-disabled="true"` | `fill-2` (plain: transparent), `fg-3` |

Press scales to 0.9 (plain 0.92).

## What the consumer provides
`icon`, `label` (required: becomes `aria-label`), `variant` (`fill` | `plain`), `size`, `tone` (`primary` for send), `pressed`, `listening`, `shortcut`, `disabled`, `onPress`. See `IconButtonProps`.

## Do and don't
- Do make send primary only when there is text to send; that is the composer's single Ember.
- Do hold-to-talk on the mic (pointer down to up, or hold ⌥) and set `aria-pressed` while listening.
- Don't use an Ember icon on a light ground without the fill: a lone Ember glyph fails 3:1.
- Don't invent glyphs; use the 24-unit line icons, 1.8 stroke.

## Accessibility
- Always give `aria-label` ("Search or ask", "Hold to speak", "Send", "Close"). Add `aria-keyshortcuts`.
- Space and Enter on the mic behave like holding it; release ends listening.
- Targets are 30px (≥28px in dense desktop toolbars); use 44px hit areas on touch layouts.
- Under reduced motion the listening ring holds still.

## Tokens
`fg`, `fg-2`, `fg-3`, `fill`, `fill-2`, `fill-press`, `ember`, `ember-press`, `on-ember`, `radius-6`, `radius-8`, `duration-press`, `duration-fade`.
