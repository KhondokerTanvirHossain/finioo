# NumberField

A NumberField takes a number the way a founder writes it ("38.5 lakh", "৳38,50,000", "2.5%", "$400K", "১২ লাখ", "(45.5)"), shows what it reads, and commits the canonical figure.

## When to use
- For any count, amount, rate or duration typed by hand: clinics, runway target, team size.
- Use CurrencyField for money, PercentField for rates with a month/year basis, AssumptionCard for a key input with a slider and impact.

## Anatomy
Field box `.fn-numberfield` (32px, `fill-2`, a 1px `sep-strong` ring, radius 7) → optional `.fn-numberfield-prefix` → `.fn-numberfield-input` (fig face, tabular) → `.fn-numberfield-unit` (label style, `fg-2`) → optional `.fn-numberfield-steps` with two 28px `.fn-numberfield-step` buttons. Under it, optional `.fn-numberfield-readout`: "Reads as **৳38,50,000** · 38.5 L · lakh".

## Variants and states
- Sizes: md 32px · `.fn-numberfield--lg` 38px with a 19px figure. `.fn-numberfield--end` right-aligns the figure.
- Bangla: `lang="bn"` on the box switches to Hind Siliguri; show Bangla digits with `fnParse.toBangla`.
- Hover `fill`; focus ring around the box; error risk ring (`aria-invalid`); disabled `fill-2` with `fg-3` text and disabled steps.

## Parsing (one shared parser)
Read text with `fnParse.parse(text, options)` from `src/js/parse-number.js`. It returns `{ value, unit, currency, display, compact }` or `null`. It accepts Latin and Bangla digits, lakh and million commas, ৳ Tk BDT টাকা $ USD, K/L/Cr/M/B and their words (লাখ, কোটি, হাজার), % mo x, and negatives as −45.5 or (45.5). Format with `fnParse.format`. Previews inline a byte-identical copy in `<script data-fn-parse>`; `assemble.py` checks it.

## What the consumer provides
`value`, `onChange(value, parsed)` (called on commit only), `unit`, `prefix`, `min`, `max`, `step`, `stepper`, `decimals`, `grouping`, `banglaDigits`, `readout`, `size`, `alignEnd`, `disabled`, `invalid`. See `NumberFieldProps`.

## Do and don't
- Do accept every way of writing a number and echo the reading before commit.
- Do keep only meaningful decimals (runway 1, ratios 2, percentages 1).
- Don't clamp silently: out of range is an error that names the range.
- Don't use `<input type="number">`: it rejects "38.5 lakh" and Bangla digits. Use `type="text" inputmode="decimal"`.

## Accessibility
- ↑ ↓ step (⇧ ×10); Enter commits. The − + buttons are `tabindex="-1"` (the keys do the same) and labelled "Decrease"/"Increase".
- Wire the read-back with `aria-describedby` and `aria-live="polite"`.
- Figures in `fig`, units in `fg-2`; both pass on `surface`. Steps are 28×32px; on touch make the field 44px.

## Tokens
`fill`, `fill-2`, `fill-press`, `sep-strong`, `sep`, `fig`, `fg`, `fg-2`, `fg-3`, `risk`, `focus`, `font-fig`, `font-bn`, `font-sans`, `radius-7`, `space-2`, `space-4`, `space-6`, `space-10`, `duration-fade`, `duration-press`.
