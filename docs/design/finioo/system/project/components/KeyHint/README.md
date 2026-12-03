# KeyHint

A key hint is the small keycap chip that shows a control's shortcut only while the control is hovered or keyboard-focused.

## When to use
- On any control with a shortcut: ⌘K on search, ⌘Z on Undo, "G then B" on tabs, "hold ⌥" on the mic, "esc" on Done.
- Use the inline keycap (`.fn-keyhint-cap`) where keys are the content: the ⌘K bar's rows and footer, menus, help.

## Anatomy
- Floating: `.fn-keyhint` inside its host (any `.fn-button`, `.fn-iconbutton`, `.fn-segmented-item`, `.fn-toast-action`, or an element with `.fn-keyhint-host`). 20px, radius 6, 600 11px, `fg` on `pop-solid`, `shadow-md`.
- Placement: default straddles the host's top-right corner; `.fn-keyhint--below` centres it 6px under the host (tabs).
- Inline: `.fn-keyhint-cap`, `fill` ground, `fg-2` text, static.

## Variants and states
- Hidden at rest. On `:hover` or `:focus-visible` of the host it fades in and scales from 0.85 with `--spring`, after 90ms.
- `.fn-keyhint--shown` forces it visible (when a script controls it, as in the prototype's single floating chip, or in documentation).
- Never on touch (`hover: none`).

## What the consumer provides
`keys` (the text: "⌘K", "G then B"; show Ctrl instead of ⌘ off macOS), `placement` (`corner` | `below`), `variant` (`floating` | `inline`). See `KeyHintProps`.

## Do and don't
- Do keep it to the keys; no sentences.
- Do make sure no ancestor clips it (`overflow: hidden`); if one must, render the chip in a portal positioned at the host's corner.
- Don't put shortcuts in button labels or show hints at rest. First-time users should see a calm screen.

## Accessibility
- The chip is `aria-hidden`; put the shortcut on the host with `aria-keyshortcuts` ("Meta+K", "G B").
- It appears on keyboard focus as well as hover, so keyboard users get the same hint.
- `fg` on `pop-solid` holds 4.5:1; 11px is the minimum functional size.

## Tokens
`pop-solid`, `fg`, `fg-2`, `fill`, `font-sans`, `space-4`, `space-6`, `radius-6`, `shadow-md`, `ease-spring`. Springs run on the base `--spring` curve, built from `ease-spring`.
