# RangeSlider

A RangeSlider sets a low and a high value on one rail, with a tick for the base, for scenario ranges and likely bands.

## When to use
- Low/base/high for a scenario (churn 1.5–4.0%, base 2.5%), occupancy ranges, commissioning windows.
- Use a Slider when there is one value.

## Anatomy
`.fn-rangeslider` (a `role="group"`) → `.fn-rangeslider-head` (label + "1.5–4.0%") → `.fn-rangeslider-rail` with `.fn-rangeslider-track`, `.fn-rangeslider-fill` (ink, between the thumbs), `.fn-rangeslider-tick` (base) and two `.fn-rangeslider-thumb` (`data-thumb="lo"` / `"hi"`, each `role="slider"`) → `.fn-rangeslider-scale` → `.fn-rangeslider-legend`: Low **1.5%** · Base **2.5%** · High **4.0%**.

Positions: `--fn-rangeslider-lo`, `--fn-rangeslider-hi`, `--fn-rangeslider-base`.

## Variants and states
- The thumbs never cross; a press on the rail moves the nearer thumb.
- Dragging, spring and disabled behave as Slider.

## What the consumer provides
`label`, `value: [low, high]`, `onInput`, `onChange`, `min`, `max`, `step`, `format`, `speak(value, thumb)`, `thumbLabels`, `base`, `legend`, `disabled`. See `RangeSliderProps`.

## Do and don't
- Do label the thumbs "Low" and "High" (or "Shortest" and "Longest").
- Do keep the base inside the range; warn if it falls outside.
- Don't use colour to tell the thumbs apart; position and the legend do.

## Accessibility
- Each thumb is its own slider in the tab order; `aria-valuemax` of low is the high value and `aria-valuemin` of high is the low value.
- Keys as Slider. The legend is `aria-live="polite"`.
- Contrast and targets as Slider (28px desktop, 44px touch).

## Tokens
Slider's tokens.
