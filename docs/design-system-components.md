# Design System Components

_Synced from Notion `Design System Components` database (60 entries: 59 components + 1 Cover)._

## Cover (1)

| Component | Status | Folder | Description |
| --- | --- | --- | --- |
| `Cover` | Built | `docs/design/finioo/system/project/components/Cover` | Design-system cover page. |

## Inputs (17)

| Component | Status | Folder | Description |
| --- | --- | --- | --- |
| `AssumptionCard` | Built | `docs/design/finioo/system/project/components/AssumptionCard` | An AssumptionCard is the key-input card kept from the PoC: a NumberField and a Slider in sync, a benchmark band, the AI-proposed marker with its source and date, a certainty tag, and a live impact line that rolls ("Runway 8.4 → 9.1 mo"). |
| `Checkbox` | Built | `docs/design/finioo/system/project/components/Checkbox` | A Checkbox picks any number of items, with an ink box, a mixed state for parents, and a tile variant from the B10 comparison panel. |
| `Combobox` | Built | `docs/design/finioo/system/project/components/Combobox` | A Combobox is a text field with a filtered list: type to narrow a long list (industry, bank, city, chart of accounts), pick with Enter, or create a new entry. |
| `CurrencyField` | Built | `docs/design/finioo/system/project/components/CurrencyField` | A CurrencyField is a NumberField for money: the ৳ or \$ before the figure, lakh/crore or million grouping, and the short form at the end ("38.5 L", "420 Cr", "400K"). |
| `FileDrop` | Built | `docs/design/finioo/system/project/components/FileDrop` | A FileDrop takes a pitch deck, Excel model or trial balance, shows reading progress, then previews the values it found ("Found 7 values in pitch-deck.pdf") for the founder to use or review. |
| `FormField` | Built | `docs/design/finioo/system/project/components/FormField` | A FormField wraps one control with its label, help, an error or warning that names the fix, and the source line that says where the value came from. |
| `GridEditor` | Built | `docs/design/finioo/system/project/components/GridEditor` | A GridEditor edits a monthly series like a small spreadsheet: 12 months by 3–4 rows (Clinics, ARPA, Churn, and a computed MRR), with keyboard moves, fill-right, paste from Excel and one-tap Undo. |
| `MonthPicker` | Built | `docs/design/finioo/system/project/components/MonthPicker` | A MonthPicker picks a month from a year grid that knows the Jul–Jun fiscal year; its DatePicker variant picks a day and takes typed DD/MM/YYYY. |
| `NumberField` | Built | `docs/design/finioo/system/project/components/NumberField` | A NumberField takes a number the way a founder writes it ("38.5 lakh", "৳38,50,000", "2.5%", "\$400K", "১২ লাখ", "(45.5)"), shows what it reads, and commits the canonical figure. |
| `PercentField` | Built | `docs/design/finioo/system/project/components/PercentField` | A PercentField takes a rate and lets the founder switch its basis between per month and per year, showing the equivalent on the other basis. |
| `RadioGroup` | Built | `docs/design/finioo/system/project/components/RadioGroup` | A RadioGroup picks exactly one option from a few, each visible with its label and an optional description. |
| `RangeSlider` | Built | `docs/design/finioo/system/project/components/RangeSlider` | A RangeSlider sets a low and a high value on one rail, with a tick for the base, for scenario ranges and likely bands. |
| `Select` | Built | `docs/design/finioo/system/project/components/Select` | A Select is a popup button that opens an Apple-style menu on pop material to pick one option from a short list. |
| `Slider` | Built | `docs/design/finioo/system/project/components/Slider` | A Slider sets one value by dragging, with a tick for the base value, an optional benchmark band, and a ringed thumb that springs. |
| `Switch` | Built | `docs/design/finioo/system/project/components/Switch` | A Switch turns one setting or model part on or off at once, Apple style, with a thumb that springs. |
| `TextArea` | Built | `docs/design/finioo/system/project/components/TextArea` | A TextArea takes a note in sentences, such as the reason behind an assumption, and grows with its text from 2 to 8 lines. |
| `VoiceField` | Built | `docs/design/finioo/system/project/components/VoiceField` | A VoiceField lets the founder speak one value into a field: hold the mic, see the words, check the read-back ("৳38.5 lakh → ৳38,50,000"), then commit. |

## Actions (11)

| Component | Status | Folder | Description |
| --- | --- | --- | --- |
| `Button` | Built | `docs/design/finioo/system/project/components/Button` | A button names the result of an action ("Use 2.5%", "Apply", "Simulate", "Undo", "Share") and runs it at once. |
| `CommandBar` | Built | `docs/design/finioo/system/project/components/CommandBar` | The ⌘K command bar is a Spotlight-style search that runs any command the chat can run: simulate, go to, explain, undo, or ask Finioo. |
| `Delta` | Built | `docs/design/finioo/system/project/components/Delta` | A delta shows how a figure changed: an arrow and the change in status colour, then a word saying against what ("▼0.6 vs last visit"). |
| `IconButton` | Built | `docs/design/finioo/system/project/components/IconButton` | An icon button runs an action whose meaning is clear from a single glyph: the composer's mic and send, the toolbar's search, a close button. |
| `KeyHint` | Built | `docs/design/finioo/system/project/components/KeyHint` | A key hint is the small keycap chip that shows a control's shortcut only while the control is hovered or keyboard-focused. |
| `SegmentedControl` | Built | `docs/design/finioo/system/project/components/SegmentedControl` | A segmented control picks one of two to five mutually exclusive views, with a thumb that springs to the choice. |
| `Sheet` | Built | `docs/design/finioo/system/project/components/Sheet` | The Share sheet drops from the toolbar to share a read-only link, show who opened it, and export the PDF or Excel pack. |
| `Tabs` | Built | `docs/design/finioo/system/project/components/Tabs` | The panel tabs switch the right panel between the model's sections: Home · Build · Results · Scenarios · Funding · Outputs · History. |
| `Tag` | Built | `docs/design/finioo/system/project/components/Tag` | A tag labels how certain a figure is (Actual, Forecast, Estimate, AI-proposed) or what kind of model it is (Example model, Draft). |
| `Toast` | Built | `docs/design/finioo/system/project/components/Toast` | A toast confirms a brief status in a frosted pill that springs up from the bottom of the panel: "Shared · link copied", "Preview: simulation coming". |
| `Toolbar` | Built | `docs/design/finioo/system/project/components/Toolbar` | The panel toolbar names the model and holds the panel's navigation and global actions, in frosted toolbar material that the content scrolls under. |

## Charts (11)

| Component | Status | Folder | Description |
| --- | --- | --- | --- |
| `CapTableView` | Built | `docs/design/finioo/system/project/components/CapTableView` | A CapTableView shows who owns the company before and after a round: the dilution steps as 100% bars, the fully diluted table with shares and percentages, a SAFE converting, and the total check. |
| `ComboChart` | Built | `docs/design/finioo/system/project/components/ComboChart` | A ComboChart shows an amount as bars and a rate as a line on one shared x axis, each in its own band with its own scale: the investor-standard revenue and margin view. |
| `DonutChart` | Built | `docs/design/finioo/system/project/components/DonutChart` | A DonutChart shows the parts of one whole as a ring with a legend table beside it, for cap-table ownership and simple composition. |
| `FanChart` | Built | `docs/design/finioo/system/project/components/FanChart` | A FanChart is a forecast line with its low–high range as a shaded band, so the founder sees how certain the forecast is (principle 9). |
| `FunnelChart` | Built | `docs/design/finioo/system/project/components/FunnelChart` | A FunnelChart shows how many people reach each stage (visitors, sign-ups, trials, paying) and the conversion of each step. |
| `HeatmapChart` | Built | `docs/design/finioo/system/project/components/HeatmapChart` | A HeatmapChart is a grid of one measure binned into a one-hue ramp with the value printed in every cell, used for cohort retention. |
| `ScenarioCompareChart` | Built | `docs/design/finioo/system/project/components/ScenarioCompareChart` | A ScenarioCompareChart shows one metric across scenarios as bars on one scale, with the value, the change against base, and a switch between metrics. |
| `StackedAreaChart` | Built | `docs/design/finioo/system/project/components/StackedAreaChart` | A StackedAreaChart stacks a few revenue streams (or cost lines) over time, so the total and the mix read together, with labels at the right end. |
| `TimelineChart` | Built | `docs/design/finioo/system/project/components/TimelineChart` | A TimelineChart is a Gantt of phases and milestones on a calendar: hospital construction and commissioning, a fundraising timeline or a hiring plan. |
| `TornadoChart` | Built | `docs/design/finioo/system/project/components/TornadoChart` | A TornadoChart ranks inputs by how far each moves one output, such as runway or IRR, when the input moves the same amount both ways. |
| `WaterfallChart` | Built | `docs/design/finioo/system/project/components/WaterfallChart` | A WaterfallChart is a bridge of floating bars from a start total to an end total, for MRR movement, cash bridges and profit bridges. |

## Data (10)

| Component | Status | Folder | Description |
| --- | --- | --- | --- |
| `BarChart` | Built | `docs/design/finioo/system/project/components/BarChart` | A BarChart draws bars as inline SVG against a minimum line, with failing bars in risk, a worded risk band and a value on every bar. |
| `ChecksStrip` | Built | `docs/design/finioo/system/project/components/ChecksStrip` | A ChecksStrip is a one-line strip under statements that reports the model's integrity checks: the key checks by name, the count passed and, when one fails, what failed and how to see it. |
| `CostBreakdown` | Built | `docs/design/finioo/system/project/components/CostBreakdown` | A CostBreakdown is a stacked bar of the parts of a total with a two-column legend (name, amount, share) and the total, used for project cost. |
| `ExplainPopover` | Built | `docs/design/finioo/system/project/components/ExplainPopover` | The ExplainPopover answers "Explain this number": a frosted popover anchored to a figure that shows its formula, drivers and source tags, with a link to show it in Build. |
| `Gauge` | Built | `docs/design/finioo/system/project/components/Gauge` | A Gauge shows runway against the 9-month safe line: a filled bar with a knob, a dashed safe-line marker, a scale and the short or over amount in words. |
| `HeroNumber` | Built | `docs/design/finioo/system/project/components/HeroNumber` | A HeroNumber is the one hero card per screen: a fig-hero figure (66–84px, condensed) inside a surface card, with its unit and context. |
| `KpiCard` | Built | `docs/design/finioo/system/project/components/KpiCard` | A KpiCard is a surface card that leads with one key figure: label, figure and unit, sub-lines, a delta, a certainty tag and an explain hint. |
| `LineChart` | Built | `docs/design/finioo/system/project/components/LineChart` | A LineChart is a single-series line chart in a card, drawn as inline SVG: line with a soft area tint, direct labels, and the zero point marked in risk with words. |
| `Sparkline` | Built | `docs/design/finioo/system/project/components/Sparkline` | A Sparkline is a tiny inline-SVG trend used inside cards: a few bars (losses hang below zero) or a running line, with values and period labels. |
| `StatementTable` | Built | `docs/design/finioo/system/project/components/StatementTable` | A StatementTable shows a financial statement (income statement, balance sheet, cash flow) with tabular condensed figures, bracketed negatives, totals, certainty-tagged columns and a selectable cell that opens its explanation. |

## AI (10)

| Component | Status | Folder | Description |
| --- | --- | --- | --- |
| `AppShell` | Built | `docs/design/finioo/system/project/components/AppShell` | The AppShell is Finioo's whole-window layout: the chat column on the left (frosted material) and the panel on the right (canvas) with its toolbar, where the conversation decides what the panel shows. |
| `ChangeCard` | Built | `docs/design/finioo/system/project/components/ChangeCard` | A ChangeCard confirms a change the moment it applies: what changed, who changed it, the before → after values, and a one-tap Undo. |
| `ChatHeader` | Built | `docs/design/finioo/system/project/components/ChatHeader` | The ChatHeader tops the chat column: the glasses, the name "Finioo" and a live status line ("Looking at your numbers", "Thinking…", "Listening…"), on toolbar material. |
| `ChatMessage` | Built | `docs/design/finioo/system/project/components/ChatMessage` | A ChatMessage is one turn in the chat: Finioo's message is plain text with no bubble, and the founder's message sits in a bubble on the right. |
| `Composer` | Built | `docs/design/finioo/system/project/components/Composer` | The Composer is where the founder talks to Finioo: a frosted field reading "Ask Finioo… · hold ⌥ to speak", with a mic button and a send button. |
| `EmptyState` | Built | `docs/design/finioo/system/project/components/EmptyState` | An EmptyState fills a screen or card that has nothing in it yet, using the full fox, a title, one line and one action that gets the founder started. |
| `Glasses` | Built | `docs/design/finioo/system/project/components/Glasses` | The glasses are Finioo's presence in the working app: two rings with pupils and an Ember bridge, taken from the wordmark, that react to what Finioo is doing. |
| `ProposedValueCard` | Built | `docs/design/finioo/system/project/components/ProposedValueCard` | A ProposedValueCard offers a value Finioo researched, such as churn 2.5% a month, with its likely range, source and checked date, and lets the founder use it or change it. |
| `RecommendationCard` | Built | `docs/design/finioo/system/project/components/RecommendationCard` | A RecommendationCard is advice with its impact already worked out: a title that says what to do, the impact figure, a one-line reason, and one action. |
| `VoiceOverlay` | Built | `docs/design/finioo/system/project/components/VoiceOverlay` | The VoiceOverlay appears while the founder holds ⌥: the glasses become the orb with pulsing Ember rings, the live transcript fills in (English or Bangla), and on release Finioo reads any amount back, such as "৳38.5 lakh → ৳38,50,000", before applying it. |
