# Gauge

A Gauge shows runway against the 9-month safe line: a filled bar with a knob, a dashed safe-line marker, a scale and the short or over amount in words.

## When to use
- Runway (or any months value) against a target line. Inside the runway HeroNumber, or as its own card.

## Anatomy
1. `.fn-gauge` (card) with `--fn-gauge-p` = value ÷ max and `--fn-gauge-safe` = safe ÷ max (default 0.75).
2. `.fn-gauge-top`: title, cash-zero month (`.fn-word`), and `.fn-gauge-amount` ("0.6 mo short").
3. `.fn-gauge-track[role=meter]` with `.fn-gauge-fill`, `.fn-gauge-safe`, `.fn-gauge-knob`.
4. `.fn-gauge-scale` (aria-hidden) with `.fn-gauge-safel` on the safe tick.

## Variants and states
- `data-status="short"` (default): amount in `caution`.
- `data-status="over"`: amount in `pos` with ▲.
- Bare inside HeroNumber's runway variant (no card, no padding).
- Motion: the fill grows from zero on mount (`duration-count`, `ease-count`, 250ms delay); on change the fill and knob spring (0.8s). The amount rolls (`.fn-roll`) and the month cross-fades (`.fn-word`), both driven by `fnRoll` from `src/js/roll.js`.

## What the consumer provides
`value`, `safe`, `max`, `ticks`, `title`, `cashZero`, `amountSuffix`, `bare`. Update `--fn-gauge-p`, `aria-valuenow` and `aria-valuetext` together. See `GaugeProps`.

## Do and don't
- Always say "short" or "over" next to the amount.
- Keep the safe line the founder set; label it on the scale ("9 · safe").
- Don't use `risk` for being under the safe line; that is a warning (`caution`).
- Don't drop the scale; the bar alone does not say how far.

## Accessibility
- The track is `role="meter"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and a full `aria-valuetext` ("8.4 months, 0.6 months short of the 9-month safe line").
- Reduced motion: the bar sits at its value; nothing grows or springs.
- Fill `fg` on `fill` holds 3:1; scale text `fg-3` only on `surface`.

## Tokens
`surface`, `fg`, `fg-2`, `fg-3`, `fill`, `caution`, `pos`, `font-sans`, `font-fig`, `space-6`, `space-12`, `space-14`, `space-18`, `radius-14`, `shadow-sm`, `duration-fade`, `duration-spring`, `duration-count`, `ease-spring`, `ease-count`. Springs run on the base `--spring` curve, built from `ease-spring`. Figures roll with the base `.fn-roll` primitive.
