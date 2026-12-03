# RadioGroup

A RadioGroup picks exactly one option from a few, each visible with its label and an optional description.

## When to use
- 2–5 options that need words to choose between: fiscal year convention, number format, the first-run template (SaaS / Hospital / Generic).
- Use a SegmentedControl for short labels in a toolbar, a Select for a compact form row.

## Anatomy
`fieldset.fn-radiogroup` → `legend.fn-radiogroup-legend` → `.fn-radiogroup-options` → `label.fn-radiogroup-option` (hidden `input.fn-radiogroup-input` + `.fn-radiogroup-dot` + `.fn-radiogroup-text` with `.fn-radiogroup-title` and `.fn-radiogroup-sub`). Optional `.fn-radiogroup-error`.

## Variants and states
- Column (default), `.fn-radiogroup--row`, `.fn-radiogroup--cards` (tiles; the checked tile turns `surface` with an ink ring).
- Checked: the dot becomes a ringed ink dot, like the slider thumb. Error: `aria-invalid` on the inputs gives a risk ring plus the message. Disabled option: `fg-3`.
- Hide the legend visually with `.fn-sr` when a heading already names the group.

## What the consumer provides
`legend`, `hideLegend`, `value`, `onChange`, `options` (`{ value, label, description, disabled }`), `layout`, `error`, `name`. See `RadioGroupProps`.

## Do and don't
- Do pre-select the safe default (Jul–Jun for a Bangladeshi model).
- Do keep options parallel in wording.
- Don't use a radio group for on/off; use a Switch.

## Accessibility
- Native radios in a fieldset with a legend: Tab enters the group, ← → ↑ ↓ move and select.
- Focus ring on the dot; the `fg-3` ring holds 3:1; the error has words and an icon.
- Rows ≥ 28px on desktop; 44px on touch.

## Tokens
`fg`, `fg-2`, `fg-3`, `surface`, `fill`, `fill-2`, `sep-strong`, `risk`, `focus`, `shadow-sm`, `font-sans`, `radius-10`, `space-4`, `space-8`, `space-10`, `space-12`, `space-18`.
