# VoiceField

A VoiceField lets the founder speak one value into a field: hold the mic, see the words, check the read-back ("৳38.5 lakh → ৳38,50,000"), then commit.

## When to use
- For single values that are easier to say than type, especially amounts in lakh and crore, in English or Bangla.
- Use the Composer and VoiceOverlay for whole requests ("Cut marketing by 20%").

## Anatomy
`.fn-voicefield-wrap` (`data-state`: idle, listening, readback) →
- `.fn-voicefield` (field box): `.fn-voicefield-cur`, `.fn-voicefield-input`, `.fn-voicefield-live` (shown while listening: listening glasses, `.fn-voicefield-wave` of five `.fn-voicefield-bar`, `.fn-voicefield-heard-live` with the last words in `.fn-voicefield-interim`) and the mic, an `fn-iconbutton fn-iconbutton--listen` (Ember with a halo while held).
- `.fn-voicefield-readback.fn-glass` (pop, under the field): `.fn-voicefield-heard` ("I heard · **Cash today**", glancing glasses), `.fn-voicefield-line` (`.fn-voicefield-said`, arrow, `.fn-voicefield-fig`), `.fn-voicefield-bn` (Bangla line), `.fn-voicefield-actions` (**Use ৳38,50,000**, **Say again**, `.fn-voicefield-keys`).
- `.fn-voicefield-note`: "Set by voice: “38.5 lakh”." with **Undo**.

## Variants and states
- Unclear speech: the read-back says it is not an amount yet ("Say it like “38.5 lakh”"), the glasses go to alert, and only **Say again** shows.
- Disabled mic (no permission): help text says how to allow it; typing still works.

## What the consumer provides
`label`, `value`, `onChange(value, via)`, `kind`, `currency`, `state`, `transcript`, `heard` (`{ said, parsed }` from `fnParse.parse`), `onListenStart`, `onListenEnd`, `onSayAgain`, `onCancel`, `micDisabled`. See `VoiceFieldProps`.

## Do and don't
- Do always read back before committing; voice never changes the model on its own.
- Do show both what was said and the canonical figure, and the Bangla line for Bangla speech.
- Don't keep listening after release. Don't play sound unless the founder turned sound on.

## Accessibility
- Hold to talk with the pointer, or hold Space/Enter on the mic, or hold ⌥ in the field (`aria-keyshortcuts="Alt"`). The mic's label changes to "Release to stop".
- In the read-back, Enter uses the value and Esc cancels; focus returns to the field.
- Listening is shown by the Ember mic, the pulsing glasses and words, not colour alone. Under reduced motion the waveform and pulses hold still.
- The mic is 30px inside a 32px field; on touch make the field 44px.

## Tokens
`pop`, `pop-solid`, `fg`, `fg-2`, `fg-3`, `fig`, `pos`, `shadow-lg`, `font-fig`, `font-bn`, `font-sans`, `radius-2`, `radius-14`, `space-2`…`space-14`. Composes IconButton (`--listen`), Button, KeyHint caps, Glasses and the field box.
