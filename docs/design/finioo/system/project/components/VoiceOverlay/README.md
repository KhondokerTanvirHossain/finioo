# VoiceOverlay

The VoiceOverlay appears while the founder holds ⌥: the glasses become the orb with pulsing Ember rings, the live transcript fills in (English or Bangla), and on release Finioo reads any amount back, such as "৳38.5 lakh → ৳38,50,000", before applying it.

## When to use
- Hold ⌥ anywhere in the app (or hold the composer's mic with a long press) to speak a command or an answer.
- Show the read-back step whenever the speech contains an amount, a date or a percentage that will change the model.

## Anatomy
`.fn-voiceoverlay` (scrim) › `.fn-voiceoverlay-panel.fn-glass` (pop material, radius 16, `shadow-lg`) ›
- `.fn-voiceoverlay-orb` (136px surface circle, two Ember rings) holding `Glasses` (`--orb`, state `listening`);
- `.fn-voiceoverlay-status` ("Listening · release ⌥ to send");
- `.fn-voiceoverlay-body`: the transcript `p.fn-voiceoverlay-transcript` (final words `fg`, interim words `.fn-voiceoverlay-interim` in `fg-2`, a caret), or the read-back block;
- `.fn-voiceoverlay-hint` with inline KeyHint keycaps (`fn-keyhint-cap`: ⌥ release to send · esc cancel). Read-back actions are Buttons (`fn-button fn-button--primary fn-button--lg` for **Use**, `fn-button fn-button--lg` for **Say again**).

## Variants and states
- **Listening** (`data-state="listening"`): rings pulse (1.6s, staggered), transcript grows word by word.
- **Bangla:** set `lang="bn"` on the transcript. It switches to Hind Siliguri at 19px; Bangla digits stay as spoken (৩৮.৫ লাখ).
- **Read-back** (`data-state="readback"`): the orb shrinks to 84px and the glasses go to `glance`. `.fn-voiceoverlay-readback` shows the field ("I heard · Cash today"), what was said ("৳38.5 lakh"), an arrow, the parsed figure ("৳38,50,000", figure face, `fig`), and the Bangla line ("৩৮.৫ লাখ টাকা = ৳৩৮,৫০,০০০"). Actions: **Use ৳38,50,000** (primary) and **Say again**. Hints: ↵ use it · esc cancel.

## What the consumer provides
- `state`: `listening` | `readback`.
- `lang`: `en` | `bn`; `finalText`, `interimText`.
- For read-back: `field`, `heard` (as said), `parsed` (formatted with lakh/crore grouping), `parsedBn`, `onUse`, `onRetry`.
- `onCancel` (Esc, click on the scrim).

## Do and don't
- Do always read amounts back before applying. Lakh, crore, million and "point five" are easy to mishear.
- Do format the parsed value with the model's scale (৳38,50,000 in lakh/crore; ৳3.85M in million).
- Do release ⌥ to send; never send on silence alone.
- Don't apply anything from the listening state. Don't show a second Ember action in the overlay.
- Don't hide the transcript; the founder must see what was heard.

## Accessibility
- The panel is `role="dialog"` with `aria-modal="true"`, labelled by the status line. Focus moves into it on read-back (to **Use**) and returns to where it was on close.
- The transcript and read-back are `aria-live="polite"`.
- Esc cancels; Enter uses the read-back value; a long press on the mic is the pointer equivalent of ⌥.
- Reduced motion: the rings stop (one still ring remains) and the transcript appears as whole phrases.
- Hint text `fg-3` and interim text `fg-2` sit on `pop`; the read-back figure is `fig`.

## Tokens
`surface`, `pop`, `pop-solid`, `scrim`, `fg`, `fig`, `fg-2`, `fg-3`, `fill-2`, `ember`, `font-sans`, `font-fig`, `font-bn`, `space-4`, `space-6`, `space-8`, `space-10`, `space-12`, `space-14`, `space-16`, `space-24`, `radius-10`, `radius-16`, `radius-pill`, `shadow-md`, `shadow-lg`, `duration-spring`, `ease-spring`, `ease-spring-soft`. Springs run on the base `--spring` and `--spring-soft` curves, built from `ease-spring` and `ease-spring-soft`. Composes Glasses, Button and KeyHint; see their token lists.
