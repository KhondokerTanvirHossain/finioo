# TextArea

A TextArea takes a note in sentences, such as the reason behind an assumption, and grows with its text from 2 to 8 lines.

## When to use
- Rationale for an assumption ("Why 2.5% churn?"), notes for the bank or investors, Bangla notes.
- Use the Composer to ask Finioo something; use a NumberField for numbers.

## Anatomy
`.fn-textarea` (field box, auto height) → `.fn-textarea-input` (13.5px, line 1.45; `field-sizing: content` with a script fallback) → optional `.fn-textarea-foot` (a footnote and `.fn-textarea-count`).

## Variants and states
- Bangla: `lang="bn"` on the textarea: Hind Siliguri 15px, line 1.65.
- Limit: the count reads "107 / 500"; past the limit it reads "20 over the 120 limit" in risk (`data-over`), the field gets the risk ring and a message names the limit's reason.
- Focus ring around the box; disabled `fg-3`.

## What the consumer provides
`value`, `onChange`, `minRows`, `maxRows`, `limit`, `footnote`, `placeholder`, `lang`, `disabled`, `invalid`. See `TextAreaProps`.

## Do and don't
- Do say where the note appears ("Shown on the assumption and in the investor pack").
- Do make the limit soft: warn and block the output, not the typing.
- Don't use it for single-line values.

## Accessibility
- Label with a FormField; wire the count with `aria-describedby` and `aria-live="polite"`.
- The over-limit state has words, not only colour.
- `fg` on `fill-2` over `surface` passes 4.5:1; placeholders use `fg-3` on `surface` only.

## Tokens
`fill-2`, `fill`, `sep-strong`, `fg`, `fg-2`, `fg-3`, `risk`, `focus`, `font-sans`, `font-bn`, `radius-7`, `space-4`, `space-6`, `space-8`, `space-10`.
