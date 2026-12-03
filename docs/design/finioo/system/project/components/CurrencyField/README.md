# CurrencyField

A CurrencyField is a NumberField for money: the ৳ or $ before the figure, lakh/crore or million grouping, and the short form at the end ("38.5 L", "420 Cr", "400K").

## When to use
- For every amount: cash, prices (ARPA), burn, capex, the raise.
- Not for rates (PercentField) or counts (NumberField).

## Anatomy
`.fn-numberfield.fn-currencyfield` → `.fn-currencyfield-symbol` (৳ in the Bangla face; `data-cur="USD"` for $) → `.fn-numberfield-input` → `.fn-currencyfield-short` (label style, `fg-2`; empty below one lakh).

## Variants and states
- Grouping follows the model's **lakh/crore | million** setting for taka. Dollars always use thousand/million.
- When the model shows a different currency, convert for display at the stated rate and show the rate nearby: "৳122.5 = $1 (21/10/2026)". Store the amount in its own currency.
- States as NumberField: hover, focus ring, error (risk ring + message), disabled.

## What the consumer provides
`value`, `onChange`, `currency`, `displayCurrency`, `rate` (`{ bdtPerUsd, date }`), `grouping`, `showShort`, `allowNegative`, `min`, `max`, `disabled`, `invalid`. See `CurrencyFieldProps`.

## Do and don't
- Do put the symbol before the figure with no space: ৳38,50,000, $400,000.
- Do read "38.5 lakh", "3.2K", "1.2 Cr" and "$400K" with `fnParse.parse`, then show the canonical figure.
- Don't mix groupings on one screen. Don't show USD without its rate and date.
- Don't accept a negative cash balance; point to Loans instead.

## Accessibility
- The symbol is text, so screen readers hear it; give the input a label that names the amount ("Cash in the bank").
- The short form is supplementary; wire it with `aria-describedby`.
- Contrast and targets as NumberField (32px desktop, 44px touch).

## Tokens
NumberField's tokens, plus `font-bn` for ৳ and `fg-2` for the short form.
