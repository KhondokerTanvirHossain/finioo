# Composer

The Composer is where the founder talks to Finioo: a frosted field reading "Ask Finioo… · hold ⌥ to speak", with a mic button and a send button.

## When to use
- Once, pinned to the bottom of the chat column (12px from the edges).
- Anything typed here can also be said (hold ⌥), run from ⌘K, or asked over MCP; they run the same commands.

## Anatomy
`form.fn-composer.fn-glass` › `input.fn-composer-input` › `.fn-composer-wave` (five `.fn-composer-bar` + `.fn-composer-wave-label`) › the mic, `button.fn-iconbutton.fn-iconbutton--listen` › send, `button.fn-iconbutton`. Both are IconButtons. Pop material (blur 24px), radius 16, `shadow-md`, padding 7 7 7 14, 30px round buttons.

## Variants and states
| State | How | Look |
|---|---|---|
| idle | `data-state="idle"` | Placeholder in `fg-3`, both buttons neutral |
| focus | `:focus-within` (or `data-focused="true"` for static docs) | 2px `focus` ring around the whole field, no ring on the input |
| typing | `data-state="typing"` and `fn-iconbutton--primary` on send | Send turns Ember with `on-ember` arrow |
| listening | `data-state="listening"` and `aria-pressed="true"` on the mic | Input hides, waveform and "Listening…" show, mic turns Ember with a pulsing halo |

## What the consumer provides
- `value` and `onChange`; `onSubmit` (Enter or send).
- `onListenStart` / `onListenEnd` for hold-to-speak (pointer down/up on the mic, Space/Enter held on the mic, or ⌥ held anywhere).
- Optional `placeholder` (keep the default wording).
- Optional `disabled` while the session is offline.

## Do and don't
- Do keep the placeholder exactly "Ask Finioo… · hold ⌥ to speak".
- Do send only on Enter or the send button; Shift+Enter adds a line.
- Do clear the field and return send to neutral after sending.
- Don't make send Ember when the field is empty. Ember means "this will do something now".
- Don't add attachment, emoji or formatting buttons.

## Accessibility
- The input has `aria-label="Message Finioo"`. The mic has `aria-label="Hold to speak (⌥)"` and `aria-pressed="true"` while listening ("Release to send").
- Hold-to-speak works by keyboard: hold Space or Enter on the mic, or hold ⌥.
- Announce "Listening…" through the ChatHeader status (`aria-live`).
- Placeholder `fg-3` is allowed on `pop`. Buttons are 30px; the focus ring is `--focus`, 2px.
- Reduced motion: the waveform and halo stop; the word "Listening…" and the Ember mic remain.

## Tokens
`pop`, `pop-solid`, `fg`, `fg-2`, `fg-3`, `focus`, `font-sans`, `space-6`, `space-8`, `space-12`, `space-14`, `radius-2`, `radius-16`, `shadow-md`, `duration-fade`. Composes IconButton; see its token list.
