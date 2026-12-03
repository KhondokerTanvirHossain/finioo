# Tag

A tag labels how certain a figure is (Actual, Forecast, Estimate, AI-proposed) or what kind of model it is (Example model, Draft).

## When to use
- On every figure that is not a plain actual: next to a KPI label, under a statement's year, beside an AI value.
- Neutral tags label the model itself: "Example model", "Example data", "Draft".

## Anatomy
`.fn-tag` (20px, radius 4, 600 11px) → optional `.fn-tag-glyph` (the glasses, AI-proposed only) → the word.

## Variants and states
The words follow numbers.md exactly.

| Tag | Class | Style |
|---|---|---|
| **Actual** | `--actual` | solid 1px outline, `fg-2` |
| **Forecast** | `--forecast` | dotted 1px outline, `fg-2` |
| **Estimate** | `--estimate` | dashed 1px outline, `fg-2` |
| **AI-proposed** | `--ai` | `ember-soft` ground, `fg` text, glasses glyph (rings in ink, bridge in Ember) |
| Model label | `--neutral` | `fill` ground, `fg-2` |

Size `--sm` (18px) for inline use in KPI sub-lines and card headers.

## What the consumer provides
`kind` (`actual` | `forecast` | `estimate` | `ai` | `neutral`), `label` (fixed words for certainty kinds; free text only for `neutral`), `size`. An AI-proposed tag should open its source, range and date (wrap it in the explain affordance). See `TagProps`.

## Do and don't
- Do use the words exactly as written: Actual, Forecast, Estimate, AI-proposed.
- Do label tax lines Estimate until a chartered accountant has reviewed them.
- Don't colour tags by status; status belongs to Delta.
- Don't use the AI glyph for anything but AI-proposed values.

## Accessibility
- The word carries the meaning; the outline style and the glyph repeat it. The glyph is `aria-hidden`.
- `fg-2` text and its outline hold 4.5:1 and 3:1 on every ground; `fg` on `ember-soft` holds 4.5:1.

## Tokens
`fg`, `fg-2`, `fill`, `ember`, `ember-soft`, `font-sans`, `space-6`, `radius-4`.
