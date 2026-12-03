# Tabs

The panel tabs switch the right panel between the model's sections: Home · Build · Results · Scenarios · Funding · Outputs · History.

## When to use
- Only in the panel Toolbar, once per panel. For view options inside a card, use SegmentedControl.

## Anatomy
A small SegmentedControl with tab semantics: `.fn-tabs.fn-segmented.fn-segmented--sm[role=tablist]` → thumb → `.fn-segmented-item.fn-tabs-tab[role=tab]` × 7, each holding a `.fn-keyhint.fn-keyhint--below` ("G then H").

## Variants and states
- Active: `aria-selected="true"`; the thumb springs to it.
- Hover: label dims to `fg-2`; the key hint fades in under the tab after 90ms.
- Keyboard focus: the focus ring plus the same key hint.
- The default key map is G then H, B, R, S, F, O, Y (Home, Build, Results, Scenarios, Funding, Outputs, History).

## What the consumer provides
`tabs` (`id`, `label`, `key`), `value`, `onChange`, `label` ("Model tabs"), and the id of the controlled panel. See `TabsProps`.

## Do and don't
- Do keep the seven labels and their order; sentence case, one word.
- Do let keyboard users press G then a letter from anywhere outside a text field.
- Don't show the key hints at rest, and never on touch.
- Don't scroll the tabs; if the toolbar is too narrow, truncate the model name first.

## Accessibility
- `role="tablist"` with `aria-label`; tabs have `role="tab"`, `aria-selected`, `aria-controls`, roving `tabindex`; the panel has `role="tabpanel"` and `aria-labelledby`.
- ← → move and select (automatic activation); Home / End jump. Expose the chord with `aria-keyshortcuts="G H"`.
- Item height is 24px inside a 28px track; on touch layouts use the phone navigation instead.

## Tokens
None of its own. Composes SegmentedControl and KeyHint; see their token lists.
