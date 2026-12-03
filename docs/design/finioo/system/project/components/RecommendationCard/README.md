# RecommendationCard

A RecommendationCard is advice with its impact already worked out: a title that says what to do, the impact figure, a one-line reason, and one action.

## When to use
- At the end of every screen and every answer that finds a problem: "what to do next".
- As a single card in the panel, or as a compact numbered list of up to three inside one card (the panel's "Top recommendations", or a chat answer like "Three ways to fix it").

## Anatomy
- **Card:** `.fn-recommendationcard` › `.fn-recommendationcard-title` (headline) › `.fn-recommendationcard-impact` (figure + unit + optional Delta, `fn-delta`) › `.fn-recommendationcard-reason` › `.fn-recommendationcard-actions` (one Button, `fn-button`, plus the hidden applied note).
- **Compact list:** `ul.fn-recommendationcard-list` › `li.fn-recommendationcard-item`: number circle, title + reason (impact inline as `.fn-recommendationcard-inline`), action on the right.

## Variants and states
- **Action:** **Apply** (changes the model, ends in a ChangeCard), **Simulate** (opens a scenario beside the base case), **See plan** (opens the relevant tab).
- **Single primary:** only the best recommendation on the screen gets the Ember button (`fn-button--primary`). All others are neutral, even in a list of three.
- **Selected:** `aria-current="true"` on a list item gives it the `ember-soft` ground.
- **Applied:** `data-state="applied"` hides the button and shows "Applied · Undo is in the chat".
- **Hover:** the card lifts from `shadow-sm` to `shadow-md`.

## What the consumer provides
- `title` (an imperative sentence: "Start your raise by December.").
- `impact: { value, unit, delta?: { text, tone: 'pos' | 'caution' | 'risk' } }`, computed by the engine; the delta renders as a Delta.
- `reason` (one line).
- `action: 'apply' | 'simulate' | 'see-plan'`, `primary` (true for one item per screen), `onAction`.
- For the list: `items` (max 3) in priority order and an optional `selectedIndex`.

## Do and don't
- Do lead with the impact figure, then the reason.
- Do name the result on the button. Never "OK", "Learn more" or "Submit".
- Do order by impact; number the list 1–3.
- Don't show more than three. Don't make two buttons Ember on one screen.
- Don't recommend without a computed impact; if the engine can't compute it, say so in the reason.

## Accessibility
- Cards are `<article>` labelled by their title; the list is a `<ul>` with an `aria-label`.
- Every delta pairs colour with an arrow and a word ("▲1.0 mo runway", "▼ under the 9-month safe line").
- The applied note is `role="status"`.
- Text: titles `fg`, reasons `fg-2` on `surface` or `ember-soft`; figures `fig`.

## Tokens
`surface`, `fg`, `fig`, `fg-2`, `sep`, `fill`, `ember-soft`, `pos`, `font-sans`, `font-fig`, `font-bn`, `space-4`, `space-6`, `space-8`, `space-10`, `space-12`, `space-14`, `space-16`, `radius-14`, `radius-pill`, `shadow-sm`, `shadow-md`. Composes Button and Delta; see their token lists.
