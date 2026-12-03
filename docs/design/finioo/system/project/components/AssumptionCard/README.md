# AssumptionCard

An AssumptionCard is the key-input card kept from the PoC: a NumberField and a Slider in sync, a benchmark band, the AI-proposed marker with its source and date, a certainty tag, and a live impact line that rolls ("Runway 8.4 → 9.1 mo").

## When to use
- For the few inputs that move the model most (churn, price, growth, occupancy), on Build and in the chat's canvas.
- Use a FormField with a NumberField for ordinary inputs. Use a ProposedValueCard when the AI offers a value the founder has not set yet.

## Anatomy
`.fn-assumptioncard` (surface, radius 14, `shadow-sm`, `shadow-md` on hover or focus) →
1. `.fn-assumptioncard-head`: `.fn-assumptioncard-label` and the certainty Tag (Actual, Estimate or AI-proposed).
2. `.fn-assumptioncard-body`: a large NumberField (`fn-numberfield--lg`, 132px) and a Slider. Inside the rail, `.fn-assumptioncard-ai` puts the glasses glyph on a stem at the proposed value (`--fn-assumptioncard-ai`).
3. `.fn-assumptioncard-bench`: "SMB SaaS: **1.5–4.0%** a month" + `.fn-assumptioncard-status` ("· In range", "· Above range" in caution, "· Below range" in pos when lower is better).
4. `.fn-assumptioncard-source`: the glyph and "Proposed **2.5%** · SMB SaaS benchmark (example source), 21/10/2026", with a small **Use 2.5%** button once the value moves off the proposal.
5. `.fn-assumptioncard-impact` (inset, `fill-2`): "Runway 8.4 → **9.1** mo" (the new figure is an `.fn-roll`) and a Delta ("▲0.7 mo longer").

## Variants and states
- AI-proposed → founder's value: when the value leaves the proposal, the tag becomes **Estimate** and the source says "Your estimate. Proposed 2.5% …".
- Actual → Estimate: an imported actual that the founder overrides becomes an Estimate; the source keeps the actual.
- Locked (`aria-disabled="true"`): field and slider disabled; the source line says why ("Locked in the Base scenario").
- Error: a typed value outside min–max sets the field's risk ring and is announced; nothing changes.

## What the consumer provides
`label`, `help`, `value`, `onChange`, `unit`, `prefix`, `min`, `max`, `step`, `format`, `certainty`, `benchmark`, `lowerIsBetter`, `proposal` (`{ value, source, date }`), `source`, `base`, `impact` (computed by the engine), `disabled`. See `AssumptionCardProps`.

## Do and don't
- Do commit on drag end, Enter or blur; the change card with Undo follows. The impact line updates live while dragging.
- Do roll the new impact figure (fnRoll, up for increases, down for decreases); under reduced motion it changes at once.
- Do keep the proposal's source and date visible after the founder moves away from it.
- Don't make the card a second primary action: **Use 2.5%** is a secondary small button.
- Don't show an impact the engine did not compute.

## Accessibility
- The card is a `section` labelled by its label; the field and the thumb are both labelled by it.
- Keys: in the field ↑ ↓ step (⇧ ×10) and Enter commits; on the thumb as Slider. Tab order: field, thumb, Use.
- The impact change is announced in an `aria-live="polite"` line ("Runway 9.1 months, up 0.7.").
- Status words beside the band; the tag is word plus style. Targets as NumberField and Slider (44px on touch).

## Tokens
`surface`, `fill-2`, `fg`, `fg-2`, `fig`, `caution`, `pos`, `shadow-sm`, `shadow-md`, `font-fig`, `font-sans`, `radius-10`, `radius-14`, `space-6`, `space-8`, `space-10`, `space-14`, `space-16`. Composes NumberField, Slider, Tag, Delta, Button, and the base `.fn-roll`.
