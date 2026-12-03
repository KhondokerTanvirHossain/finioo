# Finioo component backlog

Last updated 2026-10-21. Sources:
- the PoC inventory (`healthbuddy-calculator/`): 9 pie charts, 3 area charts, 4 line/bar charts, custom waterfall/cohort/sensitivity charts, 19 number fields, 11 sliders, 6 selects, 5 checkboxes;
- the founder-first parity checklist (`docs/v1-discovery/FINIO_V1_PRODUCT_UNDERSTANDING.md` §4.6);
- the founder's request on 2026-10-21 for "more charts, inputs, sliders, dropdowns, voice input".

Status values: ✅ built · 🔨 part 3 (building now) · 📋 later (built once the experience canvas shows exactly where it is used).

## Built (parts 1–3): 59 components
Part 3 added 17 inputs and 11 charts, listed below. The parts 1–2 components are:
Button, IconButton, SegmentedControl, Tabs, Toolbar, CommandBar, Sheet, Tag, Delta, Toast, KeyHint · KpiCard, HeroNumber, Gauge, StatementTable, ExplainPopover, LineChart, BarChart, Sparkline, ChecksStrip, CostBreakdown · Glasses, ChatMessage, Composer, ChangeCard, ProposedValueCard, RecommendationCard, ChatHeader, AppShell, EmptyState, VoiceOverlay.

## Part 3a: inputs ✅ (published 2026-10-21)
| Component | Why | Notes |
|---|---|---|
| FormField | Every input needs a label, help, error and a source line | Wraps all fields |
| NumberField | 19 number fields in the PoC | Parses "38.5 lakh", "৳38,50,000", "2.5%", "$400K", "১২ লাখ"; shows the canonical value; supports units, a stepper, min/max and Bangla digits |
| CurrencyField | Money inputs | NumberField with a ৳/$ prefix and lakh/crore or million grouping |
| PercentField | Rates (churn, growth, interest) | Per-month or per-year switch |
| Slider | 11 sliders in the PoC | Spring thumb, tick for the base value, keyboard steps |
| RangeSlider | Low/base/high scenarios, ranges | Two thumbs plus a base marker |
| AssumptionCard | Kept from the PoC (audit: "the assumption card") | Slider + NumberField + benchmark band + AI-proposed marker with source + live impact on runway |
| Select | 6 dropdowns in the PoC | Native-feeling popup menu, keyboard |
| Combobox | Long lists: industry, city, bank, chart of accounts | Type to filter, create new |
| Switch | Settings, toggling a revenue stream on or off | Apple style |
| Checkbox, RadioGroup | Forms and settings | |
| MonthPicker / DatePicker | Start dates, raise timing, commissioning | DD/MM/YYYY; aware of the Jul–Jun fiscal year |
| FileDrop | Deck, Excel or trial-balance import to prefill | Drop zone, progress, parsed-fields preview |
| VoiceField | Speak a single value into a field | Mic in the field, read-back before commit |
| TextArea | Notes and assumptions rationale | Auto-grow |
| GridEditor | Spreadsheet-style editing of a monthly series | Keyboard nav, fill-right, paste from Excel, an AI-proposed cell style |

## Part 3b: charts ✅ (published 2026-10-21; ComboChart uses two stacked bands rather than an overlaid second axis, following the dataviz rules)
| Component | Why | Notes |
|---|---|---|
| DonutChart | Cap-table ownership, composition (the PoC's 9 pies) | ≤5 slices + "Other"; direct labels; prefer stacked bar for cost composition |
| WaterfallChart | MRR movement (new / expansion / contraction / churn), cash bridge, profit bridge | Kept from the PoC's MRR waterfall |
| StackedAreaChart | Revenue mix over time | Kept from the PoC |
| ComboChart | Revenue bars + margin % line on two axes | Investor-standard |
| TornadoChart | Sensitivity: which input moves runway or IRR most | Kept from the PoC's sensitivity analysis |
| FanChart | Forecast with low/base/high bands | Principle 9 (honest about certainty) |
| HeatmapChart | Cohort retention | Kept from the PoC's cohort analysis |
| TimelineChart | Construction phases, raise timeline, hiring plan (Gantt) | Hospital and fundraising |
| FunnelChart | Signup → paying conversion | SaaS |
| CapTableView | Ownership table + dilution steps + SAFE conversion | Founder fundraising (V1-MUST) |
| ScenarioCompareChart | The same metric across scenarios | Scenarios tab |

## Later 📋 (when the experience canvas places them)
Dialog/Modal, Menu/ContextMenu, Tooltip, Skeleton, Banner/Alert, ErrorState, ProgressSteps (onboarding), ModelProgress ("40% complete"), SettingsList, ConnectClaudeCard (MCP connection and tokens), ShareLinkCard (the open log), NotificationCenter, ScenarioSwitcher, Avatar/PresenceStack, DataTable (generic sortable), Pagination, Breadcrumbs, PricingPlanCard, KeyboardShortcutsSheet, OnboardingTemplatePicker (SaaS / Hospital / Generic), ActualsImportReview, AuditTrailList (History), Comment thread, Scatter (unit economics by segment), Treemap (only if a canvas screen proves the need).
