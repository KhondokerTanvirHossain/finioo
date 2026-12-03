# Slider

A Slider sets one value by dragging, with a tick for the base value, an optional benchmark band, and a ringed thumb that springs.

## When to use
- When the founder explores a value within a known range and wants to feel its effect: churn, price, hires.
- Pair it with a NumberField for exact entry (AssumptionCard does this). Don't use a slider alone for amounts that need precision.

## Anatomy
`.fn-slider` → `.fn-slider-head` (label + `.fn-slider-value`) → `.fn-slider-rail` (28px hit area) holding `.fn-slider-band`, `.fn-slider-track` (4px), `.fn-slider-fill` (ink), `.fn-slider-tick` (base) and `.fn-slider-thumb` (18px, `surface` with a 4px ink ring, `role="slider"`) → `.fn-slider-scale` (ends, and `[data-at]` for "Base 2.5%") → optional `.fn-slider-note`.

Positions are percentages set by the component: `--fn-slider-at`, `--fn-slider-base`, `--fn-slider-lo`, `--fn-slider-hi`.

## Variants and states
- Band: a soft capsule behind the track, always named in words ("Dhaka clinic SaaS: ৳2,500–৳3,500 · In range").
- Dragging (`data-dragging`): the thumb follows the pointer without a spring and grows to 1.14×. A click on the rail, a key or an outside change springs the thumb (`duration-spring`, `--spring`).
- Disabled (`aria-disabled="true"`): fill and ring in `fg-3`; the note says why.

## What the consumer provides
`label`, `value`, `onInput` (live), `onChange` (commit at drag end or after a key), `min`, `max`, `step`, `format`, `speak`, `base`, `band`, `note`, `hideValue`, `disabled`. See `SliderProps`.

## Do and don't
- Do commit once per drag, not per frame: one change card with Undo.
- Do show the base tick so the founder can find the way back.
- Don't rely on the band's shade: name the band and say "In range" or "Above range".
- Don't use Ember for the fill; selection is ink.

## Accessibility
- ← → ↑ ↓ step, ⇧ ×10, PageUp/PageDown a tenth, Home/End the ends. The thumb is focusable with the 2px `focus` ring.
- `aria-valuemin/max/now` and `aria-valuetext` in words ("2.5% a month").
- Ink fill and ring pass 3:1 on `surface`. The rail is 28px tall and the thumb's hit area 28px; on touch make the rail 44px.

## Tokens
`fg`, `fg-2`, `fg-3`, `fig`, `fill`, `fill-press`, `surface`, `shadow-sm`, `focus`, `font-fig`, `font-sans`, `radius-2`, `radius-pill`, `space-2`, `space-8`, `duration-spring`, `duration-press`, `ease-spring` (via `--spring`).
