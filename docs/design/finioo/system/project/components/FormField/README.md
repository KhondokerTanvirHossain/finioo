# FormField

A FormField wraps one control with its label, help, an error or warning that names the fix, and the source line that says where the value came from.

## When to use
- Around every NumberField, CurrencyField, PercentField, Select, Combobox, MonthPicker, VoiceField and TextArea in a form or settings sheet.
- Not around a Switch, Checkbox or RadioGroup: they carry their own label. Not inside an AssumptionCard: the card is its own field.

## Anatomy
`.fn-formfield` → `.fn-formfield-head` (`.fn-formfield-label` + optional `.fn-formfield-aside`, such as "Optional" or "per month") → the control → `.fn-formfield-help` → `.fn-formfield-error` or `.fn-formfield-warning` (icon + sentence) → `.fn-formfield-source` (a small certainty Tag + "Bank statement, 30/09/2026").

## Variants and states
| | Markup | Notes |
|---|---|---|
| Stacked | default | label above the control, gap 6px |
| Inline | `.fn-formfield--inline` | label in a 120–168px left column; help and messages under the control |
| Focused | the control's own ring | 2px `focus`, offset 2px, around the whole field box; `data-focused="true"` shows it statically in docs |
| Error | `aria-invalid="true"` on the input + `.fn-formfield-error` | risk ring 1.5px, risk text with the alert icon |
| Warning | `.fn-formfield-warning` | caution text with the warning icon; the value is kept |
| Disabled | `data-disabled="true"` + disabled control | label goes `fg-3`; help says why |

## What the consumer provides
`label`, the control as `children`, optional `aside`, `help`, `message` (`{ tone, text }`), `source` (`{ certainty, label, date }`), `layout`, `disabled`. See `FormFieldProps` in `src/types/inputs.d.ts`.

## Do and don't
- Do write messages that name a fix: "Enter 0–100%. Most clinic SaaS loses 1.5–4.0% a month."
- Do show the source line for every value that is not typed by hand (imported, AI-proposed). AI-proposed needs its source and date.
- Do say "Optional" on optional fields instead of marking required ones.
- Don't use the placeholder as the label. Don't show an error before the founder commits (Enter or blur).
- Don't stack an error and a warning; show the error.

## Accessibility
- `<label for>` on the control; wire help, message and source with `aria-describedby`. Errors set `aria-invalid="true"`.
- Status is never colour alone: errors and warnings carry an icon and words.
- Text: label `fg`, help `fg-2`, error `risk` and warning `caution` all hold 4.5:1 on `surface`.
- Targets: fields are 32px tall on desktop; on touch layouts make them 44px.

## Tokens
`fg`, `fg-2`, `fg-3`, `risk`, `caution`, `focus`, `font-sans`, `space-4`, `space-6`, `space-8`, `space-16`. Composes Tag (source line) and the field box of NumberField.
