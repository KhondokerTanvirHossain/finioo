# Toast

A toast confirms a brief status in a frosted pill that springs up from the bottom of the panel: "Shared · link copied", "Preview: simulation coming".

## When to use
- For quiet confirmation of something that already happened elsewhere (a copy, an export, a preview notice).
- Model changes get a change card in the chat, not a toast. Use the toast's **Undo** only for actions that have no change card (a move from ⌘K, a revoke).

## Anatomy
`.fn-toast-region` (absolute, centred, 22px from the bottom; `--fn-toast-x` and `--fn-toast-bottom` to place it) → `.fn-toast.fn-glass[role=status]` (pill, `pop` material, `shadow-lg`, 13px) → leading `.fn-ic` (`fg-2`) → `.fn-toast-text` → optional `.fn-toast-action` (**Undo**, with a ⌘Z key hint; add `.fn-toast--action` to the toast).

## Variants and states
- Status (check icon), notice (info icon), with Undo.
- In a region, `.fn-toast--shown` shows it: opacity, rise of 20px and scale from 0.96 with `--spring` over `duration-spring`.
- One toast at a time; a new one replaces the text and restarts the timer.
- Timing: 2.4s plain; 6s with Undo. Pause while hovered or focused.

## What the consumer provides
`message`, `icon` (`check` | `info` | `undo`), optional `action` (`label` "Undo", `onAction`, `shortcut` "⌘Z"), `duration`. See `ToastProps`.

## Do and don't
- Do write it as the result, short: "Shared · link copied". No exclamation marks, no "successfully".
- Do prefix demo-only effects with "Preview:".
- Don't stack toasts or use them for errors that need a fix; name the fix in the chat instead.
- Don't use Ember or status colour in the toast.

## Accessibility
- `role="status"` + `aria-live="polite"` on one persistent element; change its text to announce.
- ⌘Z triggers the toast's Undo while it is visible. The action is a real button reachable by Tab; the toast stays while it has focus.
- Under reduced motion it appears in place.

## Tokens
`pop`, `pop-solid`, `fg`, `fg-2`, `fill`, `fill-press`, `font-sans`, `space-4`, `space-6`, `space-12`, `space-16`, `radius-pill`, `shadow-lg`, `duration-press`, `duration-fade`, `duration-spring`, `ease-spring`. Springs run on the base `--spring` curve, built from `ease-spring`.
