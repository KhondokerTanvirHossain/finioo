# ChatHeader

The ChatHeader tops the chat column: the glasses, the name "Finioo" and a live status line ("Looking at your numbers", "Thinking…", "Listening…"), on toolbar material.

## When to use
- Once, at the top of the chat column. Messages scroll under it.

## Anatomy
`header.fn-chatheader.fn-glass` › `svg.fn-glasses` (46px) › `.fn-chatheader-who` (`.fn-chatheader-name`, `.fn-chatheader-status`) › `button.fn-iconbutton.fn-iconbutton--plain` (New chat, an IconButton). Height 60, padding 0 12 0 16, gap 11, toolbar material with a 20px blur, 0.5px `sep` hairline below.

## Variants and states
The glasses state and the status text always change together:

| Glasses | Status line |
|---|---|
| `idle` | Ready |
| `glance` | Looking at your numbers |
| `thinking` | Thinking… |
| `listening` | Listening… (or "Listening · release ⌥ to send") |
| `alert` | Needs your attention |
| `done` | Done |

## What the consumer provides
- `state` (one of the six) and optional `status` text to override the default line.
- `onNewChat`.

## Do and don't
- Do keep the status short (≤ 30 characters) and in sentence case.
- Do return to the screen's base state once thinking or done is over.
- Don't put the model name, tabs or settings here; they belong to the panel toolbar.
- Don't show the full fox here.

## Accessibility
- The glasses are `aria-hidden`; the status line carries the state with `aria-live="polite"`.
- New chat is a 30px icon button with `aria-label="New chat"` and `aria-keyshortcuts="Meta+N"`; its hint appears on hover only.
- Status uses `fg-2` (reads on toolbar material in both themes). Falls back to `toolbar-solid` under reduced transparency.

## Tokens
`toolbar`, `toolbar-solid`, `fg`, `fg-2`, `sep`, `font-sans`, `space-12`, `space-16`, `duration-fade`. Composes Glasses and IconButton; see their token lists.
