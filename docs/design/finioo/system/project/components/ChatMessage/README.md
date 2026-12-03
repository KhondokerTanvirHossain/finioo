# ChatMessage

A ChatMessage is one turn in the chat: Finioo's message is plain text with no bubble, and the founder's message sits in a bubble on the right.

## When to use
- Every turn in the chat column, in English or Bangla.
- Put cards Finioo returns (ChangeCard, ProposedValueCard, RecommendationCard list) in the message's card slot, not as separate turns.

## Anatomy
- `.fn-chatmessage` with `--finioo` or `--founder`.
- Optional `.fn-chatmessage-meta`: a `<time>` or a short note ("Also in Bangla"). 11px, `fg-2`.
- `.fn-chatmessage-text`: the message.
- Optional `.fn-chatmessage-slot`: one card, 10px below the text.
- Optional `.fn-chatmessage-fig` around a figure in the text: figure face, `fig` ink.

## Variants and states
- **Finioo:** no bubble, 18px right padding, at most 68ch wide.
- **Founder:** `bubble` ground, `shadow-sm`, radius 18 18 6 18 (the tail corner is 6), up to 84% of the column, right-aligned.
- **Bangla:** set `lang="bn"` on the message. It switches to Hind Siliguri at 15px, line height 1.65. Write Bangla digits (৮.৪ মাস). Keep the meta in English with `lang="en"`, so it never drops below the 13px Bangla minimum.
- **With a card:** text first, then the card in the slot.

## What the consumer provides
- `from`: `finioo` or `founder`.
- `text` (plain text or inline runs; never raw HTML from a model).
- `lang`: `en` or `bn`.
- Optional `time` (ISO; shown as 10:42) or a `meta` note.
- Optional `card` in the slot.

## Do and don't
- Do lead with the number: "Runway 8.4 months: cash runs out in June 2027."
- Do keep messages short. One idea per message; put structured results in a card.
- Don't give Finioo a bubble or an avatar. The ChatHeader's glasses are its face.
- Don't show a timestamp on every turn. Show it on the first turn of a session and after a gap.
- No emoji, no exclamation marks.

## Accessibility
- Render the column as a list or a `role="log"` region with `aria-live="polite"` so new turns are read.
- Use a real `<time datetime>` for timestamps.
- Text holds 4.5:1: `fg` on `material` and `bubble`; meta uses `fg-2` (never `fg-3`, because the chat ground is not a surface).
- Bangla runs carry `lang="bn"` so screen readers switch voice.

## Tokens
`bubble`, `fg`, `fig`, `fg-2`, `font-sans`, `font-fig`, `font-bn`, `space-4`, `space-10`, `space-14`, `space-18`, `radius-6`, `radius-18`, `shadow-sm`.
