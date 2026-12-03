# GridEditor

A GridEditor edits a monthly series like a small spreadsheet: 12 months by 3–4 rows (Clinics, ARPA, Churn, and a computed MRR), with keyboard moves, fill-right, paste from Excel and one-tap Undo.

## When to use
- Build, when a series varies by month: clinics added, price changes, a churn path, hires.
- Use an AssumptionCard for one value applied to every month, and a StatementTable to read results.

## Anatomy
`.fn-grideditor` (surface card) →
- `.fn-grideditor-bar`: `.fn-grideditor-title`, `.fn-grideditor-meta` ("FY27 (Jul 2026–Jun 2027) · monthly"), `.fn-grideditor-legend` (Actual, Forecast and AI-proposed Tags, **Fill right** with a ⌘R key hint).
- `.fn-grideditor-scroll` → `table.fn-grideditor-table[role=grid]`: a group row (Actual | Forecast), the month row, then rows with a frozen `.fn-grideditor-rowhead` (label + `.fn-grideditor-unit`) and `.fn-grideditor-cell` figures (fig face, tabular).
- `.fn-grideditor-status`: `.fn-grideditor-said` (what changed), **Undo**, `.fn-grideditor-keys`.

## Variants and states
| Cell | Markup | Look |
|---|---|---|
| Actual | `data-kind="actual"` | `fill-2` ground, left of the forecast rule |
| Forecast | `data-kind="forecast"` | plain |
| AI-proposed | `data-kind="ai"` | `ember-soft` ground and a corner mark; becomes Forecast once edited |
| Computed | `data-kind="computed"` | `fg-2`, read-only; figures roll (`.fn-roll`) when inputs change |
| Selected | `aria-selected="true"` | 2px inner ring, `focus` while the grid has focus, `fg-3` otherwise |
| Editing | `.fn-grideditor-edit` input in the cell | `surface` with the focus ring |
| Invalid | `aria-invalid="true"` | risk figure; the status line names the fix |
| Changed | `data-flash` | a brief `fill-press` flash |
The first column is sticky; `data-scrolled` on the scroller adds its edge shadow. `data-edge` draws the actual/forecast rule.

## What the consumer provides
`title`, `meta`, `columns`, `firstForecast`, `rows` (`{ id, label, unit, values, kinds, format, validate, computed }`), `onChange(changes, kind)`, `onUndo`, `status`. See `GridEditorProps`.

## Do and don't
- Do read every typed or pasted cell with `fnParse.parse`, so "3.2K", "৳3,400" and "2.5%" all work.
- Do treat each edit, fill or paste as one batch with one Undo, and say what changed ("Pasted 6 values into Clinics, Oct–Mar. MRR updated.").
- Don't let formula rows be typed into; say what they are made of.
- Don't put more than 4 rows or 12 columns here; larger tables belong elsewhere.

## Accessibility
- One tab stop: the grid (`role="grid"`, `aria-activedescendant`). Cells are labelled by their row and month.
- Keys: arrows move (⌘ to the edge), Home/End, Tab and ⇧Tab move across, Enter or F2 edits and Enter commits and moves down (⇧Enter up), typing replaces the cell, Backspace clears into edit, Esc cancels, ⌘R fills right, ⌘V pastes tab-separated rows, ⌘Z undoes. Double-click edits.
- AI-proposed cells also carry `aria-description="AI-proposed"`; the legend names every cell style in words.
- Cells are 32px tall and at least 60px wide; on touch prefer the AssumptionCard per month.

## Tokens
`surface`, `fill-2`, `fill-press`, `ember-soft`, `fg`, `fg-2`, `fg-3`, `fig`, `risk`, `focus`, `scrim`, `sep`, `sep-strong`, `shadow-sm`, `font-fig`, `font-sans`, `font-bn`, `radius-8`, `radius-14`, `space-4`…`space-12`. Composes Tag, Button, KeyHint and the base `.fn-roll`.
