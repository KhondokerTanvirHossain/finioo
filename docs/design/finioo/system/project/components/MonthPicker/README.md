# MonthPicker

A MonthPicker picks a month from a year grid that knows the Jul–Jun fiscal year; its DatePicker variant picks a day and takes typed DD/MM/YYYY.

## When to use
- MonthPicker: start dates, raise timing, hiring months, the model start. Most planning is monthly.
- DatePicker (`.fn-monthpicker--date`): exact dates such as commissioning, a loan's first repayment, a contract signature.

## Anatomy
- MonthPicker: `.fn-monthpicker` → `.fn-monthpicker-button` (field box: calendar icon, `.fn-monthpicker-value` "Dec 2026", a neutral Tag "FY27", chevron) → `.fn-monthpicker-pop.fn-glass` (`pop`, radius 14, `shadow-lg`, 276px) with `.fn-monthpicker-head` (`.fn-monthpicker-title` year in a `.fn-word` that cross-fades, ‹ › plain IconButtons), `.fn-monthpicker-grid` of 3×4 `.fn-monthpicker-month` buttons, `.fn-monthpicker-fy` rules ("FY27 · Jul 2026 – Jun 2027") between Jun and Jul, and `.fn-monthpicker-foot` ("FY Jul–Jun · Bangladesh", **This month**).
- DatePicker: `.fn-monthpicker-field` (typed `.fn-monthpicker-input` DD/MM/YYYY + a calendar IconButton) and a pop with `.fn-monthpicker-dow` weekday heads, `.fn-monthpicker-blank` leading cells and `.fn-monthpicker-day` buttons; the foot shows the date and its FY. `.fn-monthpicker-error` under the field.

## Variants and states
- Selected: ink fill (`aria-pressed="true"` or `aria-selected`). Today/this month: a `fg-3` inner ring (`data-today`). Out of range: `aria-disabled`, `fg-3`.
- Weekend (Fri, Sat): `data-weekend`, `fg-2`. Weeks start on Sunday.
- Bangla (`lang="bn"`): জানুয়ারি…ডিসেম্বর, Bangla digits, "অর্থবছর ২৭".
- Error: typed dates are checked ("February 2027 has 28 days. Try 28/02/2027."). Disabled: `aria-disabled` on the button.

## What the consumer provides
MonthPicker: `value` (`{ year, month }`), `onChange`, `min`, `max`, `fiscalYearStart` (default 7), `today`, `lang`, `disabled`. DatePicker: `value` (ISO), `onChange`, `min`, `max`, `weekStartsOn`, `weekend`, `fiscalYearStart`, `today`, `placeholder`. See `MonthPickerProps` and `DatePickerProps`.

## Do and don't
- Do write dates DD/MM/YYYY and months "Jun 2027"; always show the FY tag where fiscal years matter.
- Do render the popover's content only while it is open; a hidden popover must not stretch its container.
- Don't use a DatePicker where a month is enough.

## Accessibility
- The button has `aria-haspopup="dialog"` and `aria-expanded`; the pop is a labelled dialog. Opening moves focus to the selected month or day; Esc closes and returns focus.
- Keys: ← → by one, ↑ ↓ by a row (3 months or 7 days), PageUp/PageDown by a year (MonthPicker) or a month (DatePicker), Enter picks. Alt+↓ opens from the typed field.
- Each cell has a full `aria-label` ("Tuesday 21 October 2029, today"). Cells are 32px tall; on touch use 44px.

## Tokens
`pop`, `pop-solid`, `fg`, `fg-2`, `fg-3`, `fig`, `surface`, `fill`, `fill-2`, `sep`, `sep-strong`, `risk`, `focus`, `shadow-lg`, `font-sans`, `font-fig`, `font-bn`, `radius-7`, `radius-14`, `space-4`, `space-6`, `space-8`, `space-10`, `duration-press`. Composes IconButton, Button, Tag and the base `.fn-word`.
