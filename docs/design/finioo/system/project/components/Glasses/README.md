# Glasses

The glasses are Finioo's presence in the working app: two rings with pupils and an Ember bridge, taken from the wordmark, that react to what Finioo is doing.

## When to use
- Beside "Finioo" in the chat header, and as the orb of the voice overlay.
- Use the full fox (EmptyState, onboarding, milestones) instead when nothing is being worked on.
- Never add the ears in the product. Never use the glasses as decoration or a loading spinner on their own.

## Anatomy
`svg.fn-glasses` (viewBox `20 26 200 108`) › `g.fn-glasses-frame` › four `.fn-glasses-pulse` rings (two `--late`), two `.fn-glasses-ring`, `g.fn-glasses-pupils` with two `.fn-glasses-pupil`, two `.fn-glasses-smile`, `rect.fn-glasses-bridge`. Copy the geometry exactly; it is the brand kit's `MM` markup without the ears and knock-out rings.

## Variants and states
- **Sizes:** `fn-glasses--sm` 28px (inline), default 46px (chat header), `fn-glasses--lg` 88px, `fn-glasses--orb` 104px (voice overlay). Any other size: set `--fn-glasses-size`.
- **States** (`data-state`, one at a time):

| State | When | Motion |
|---|---|---|
| `idle` | Nothing is happening | Blink about every 4.4s |
| `glance` | Finioo is talking about a number | Pupils shift toward the panel |
| `thinking` | Calculating or researching | Pupils squint (scaleY 0.42) and drift |
| `listening` | ⌥ held or mic pressed | Ember rings pulse outward, 1.6s, staggered |
| `alert` | A check fails; runway or DSCR crosses its line | Pupils widen 1.45×, one hop |
| `done` | A change has applied | Eyes become smiles, two hops |

- To replay a hop, set `idle`, then the new state two animation frames later.

## What the consumer provides
- `state` and `size`. Nothing else: the colours come from `currentColor` (rings, pupils) and `--ember` (bridge, pulses).
- A label when the glasses stand alone (see Accessibility).

## Do and don't
- Do pair every state with a status word nearby (ChatHeader status line, overlay status).
- Do return to the screen's base state after a short `thinking` or `done`.
- Don't recolour the rings or the bridge. Don't show two glasses that disagree on one screen.
- Don't loop `alert` or `done`; they hop once and hold.

## Accessibility
- Next to a status line: `aria-hidden="true"`; the status text carries the meaning (with `aria-live="polite"`).
- Alone: `role="img"` and `aria-label="Finioo: Thinking…"`, updated with the state.
- `prefers-reduced-motion`: nothing blinks, drifts, hops or pulses; `listening` keeps one still Ember ring so the state stays visible.
- Rings use `fg` (≥ 7:1 on every ground). Ember appears only as brand artwork (bridge, rings), never as a lone status mark.

## Tokens
`fg`, `ember`, `ease-spring`.
