# EmptyState

An EmptyState fills a screen or card that has nothing in it yet, using the full fox, a title, one line and one action that gets the founder started.

## When to use
- No model yet, no scenarios yet, no actuals yet, no outputs yet.
- Not for errors, loading or "no search results". Use plain text for those; the fox is for beginnings.

## Anatomy
`.fn-emptystate` › `.fn-emptystate-art` (the Mascot asset `mascot-full-body.jpg` in a `brand-cream` circle, 152px) › `.fn-emptystate-title` (title-2) › `.fn-emptystate-line` (one sentence, `fg-2`) › `.fn-emptystate-actions` (one Button: `fn-button fn-button--primary fn-button--lg`, or a neutral `fn-button`).

## Variants and states
- **Default:** for a panel or a whole tab. Title 20px, art 152px, a large primary button.
- **Compact** (`fn-emptystate--compact`): inside a card. Title 15px, art 96px. Use a neutral button when the screen already has its Ember action.

## What the consumer provides
- `title`: "No scenarios yet".
- `line`: one sentence that says what will appear and how ("Ask a what-if and I'll build it beside your base case, with the difference worked out.").
- `action: { label, onClick, primary }`: name the result, or quote a prompt the founder can send ("Try “What if churn drops to 2%?”").
- `variant`: `default` | `compact`.
- The art is fixed: the Mascot asset (`/_blob/ad7c7a361f43658e7ec19aeda7f6e482`). Don't pass another image.

## Do and don't
- Do offer exactly one action. Prefer an action that sends a real prompt to the chat.
- Do write the line in Finioo's voice: short, specific, "I" for Finioo.
- Don't stretch, crop tighter, recolour or redraw the fox. Keep it on its cream circle.
- Don't use the glasses here, and don't use the fox on working screens that have data.
- No "Oops", no exclamation marks, no emoji.

## Accessibility
- The fox is decorative: `alt=""`. The title is a real heading at the right level.
- The action is a `<button>` (or a link if it navigates).
- Title `fg`, line `fg-2` on `canvas` or `surface`. The cream circle is brand ground, not a control.

## Tokens
`fg`, `fg-2`, `brand-cream`, `font-sans`, `font-display`, `space-4`, `space-6`, `space-8`, `space-10`, `space-12`, `space-18`, `space-24`, `space-32`, `radius-pill`. Composes Button; see its token list.
