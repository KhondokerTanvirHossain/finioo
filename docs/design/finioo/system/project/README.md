Finioo is an AI co-pilot for founders' business models: a Bangladeshi or global SaaS founder, or a hospital promoter, builds and runs their model by talking to Finioo, by touching the numbers directly, or through their own Claude over MCP. The interface is **Apple calm with focused numbers**: light-first, native-Mac feel, cards that separate content, frosted chrome, spring motion, and figures that are always the strongest thing on screen. Build every surface from the tokens and rules below. Their source is the reference prototype, decision B10.

## Principles (apply in this order when they conflict)

1. **Numbers are the hero.** Every screen leads with the founder's numbers. Set them in `fig` ink, in the Figures styles, with tabular digits, and roll them when they change.
2. **Every number explains itself.** Any figure opens its lineage: the formula, the inputs and the sources. A value the AI proposed always carries the **AI-proposed** tag, with its source, range and date.
3. **Talk or touch.** Anything the founder can say, they can also do by hand, and the reverse. Chat, voice (hold ⌥), ⌘K, direct edit and MCP run the same commands.
4. **Instant, with one-tap undo.** There are no approval dialogs. Every change ends in a change card with **Undo**. The AI never changes anything unasked; its suggestions stay suggestions until the founder taps **Apply**.
5. **Calm by default, loud only when it matters.** Keep the UI neutral. Use `risk` only for real risk and `caution` only for warnings. Ember appears once per screen.
6. **The conversation decides the canvas.** The chat sits on the left. The right panel shows whatever is being discussed, like an artifact.
7. **Advice, not just answers.** Every screen ends with what to do next: recommendations with their impact already computed.
8. **Fast for power users, simple for first-timers.** ⌘K and keyboard hints appear on hover only. The first run is a single question: "Tell me about your business."
9. **Honest about certainty.** Always label figures as Actual, Forecast, Estimate or AI-proposed. Show ranges where they matter. Never add false precision.
10. **Bangla and English, Bangladesh-native.** Support BDT and USD, lakh/crore and million, and DD/MM/YYYY. Never treat any of these as an afterthought.
11. **The fox is a companion, not a cartoon.** Only the glasses appear while the founder works. The full fox appears at welcome, on empty screens and at milestones.
12. **Investor- and bank-ready by default.** Any screen can become a clean output without a redesign.

## Content fundamentals

**Voice.** Finioo talks like a sharp, calm finance friend: short sentences, plain words, active voice, specific numbers. It says "you" to the founder and "I" for itself. It never says "we" for the product.

| Do | Don't |
|---|---|
| "Your runway fell from 9.0 to 7.2 months, mostly because churn rose to 3.5%." | "Uh-oh! Looks like some metrics need attention 😬" |
| "Done. 2 changes. Runway 7.2 → 8.4 mo." | "Your changes have been successfully applied!" |
| "Not yet. DSCR is below the bank's 1.25 minimum in years 1–4. Three ways to fix it:" | "Unfortunately the model may potentially not meet requirements." |
| "Start your raise by December." | "You might want to consider fundraising soon." |

- **Casing.** Use sentence case everywhere: buttons, titles, tabs. Abbreviations stay upper case: MRR, ARR, DSCR, CAC, IDC, EBITDA.
- **Buttons** name the result: **Use 2.5%**, **Apply**, **Simulate**, **Undo**, **See plan**, **Share**. Never "OK" or "Submit".
- **Lead with the number.** Put the figure before the explanation: "Runway 8.4 months: cash runs out in June 2027."
- **Name the fix.** Every problem message names at least one fix, and gives its impact when the engine can compute it.
- **No emoji, no exclamation marks, no reassurance filler.** Avoid phrases like "Don't worry!" and "Great question!"
- **Labels for certainty.** Use the words *Actual*, *Forecast*, *Estimate* and *AI-proposed*, exactly as written. The word comes with the tag's style, never colour alone.
- **Bangla.** Write natural Bangla, not translated English. Use Bangla digits in Bangla text (৮.৪ মাস) and keep figures copied from documents as printed. For the full rules, see the Numbers section.
- **Disclaimers on outputs:** "Prepared by [founder]. Finioo checks internal consistency, not the reasonableness of assumptions. Not audited." Tax lines are always labelled *Estimate* until a chartered accountant has reviewed them.

## Visual foundations

### Colour
- **Grounds.** `page` sits behind the app. The right panel uses `canvas`. Content lives on `surface` cards. Use `surface-2` for quiet insets inside a card.
- **Translucent chrome.** The chat column uses `material` with a 40px blur. Toolbars and the chat header use `toolbar` with a 20px blur. Popovers and the composer use `pop` with a 24px blur; the ⌘K bar uses `pop` with a 40px blur. Always pair each with its `-solid` fallback under `prefers-reduced-transparency`.
- **Text.**
  - `fg` for primary text.
  - `fg-2` for labels and secondary text, on every ground.
  - `fg-3` only on `surface`, `surface-2` and `pop` (in light mode, use `fg-2` on `canvas` and `page`).
  - `fig` for key figures only.
- **Ember (`ember`, fox orange) is the action colour.**
  - Use it for the ONE main action per screen, as a filled button with `on-ember` text.
  - It also colours the glasses' bridge and the listening rings.
  - Never use it as text, as a thin line, as a lone icon, or as a large area. On light grounds it is below 3:1 as a mark.
  - Use `ember-soft` for the AI-proposed tag ground.
- **Status.**
  - `risk` is for real failure only: cash-zero, DSCR below the minimum, a failed check.
  - `caution` is for warnings: churn above plan, runway under the safe line.
  - `pos` is for a good change.
  - Always pair status colour with an arrow, a word or a tag. Never rely on hue alone.
- **Never use blue.** Selection, focus and links use ink (`focus`, `fg`) with an underline, not a blue accent.
- **Brand palette** (`brand-forest`, `brand-ember`, `brand-sage`, `brand-cream`, `brand-sand`, `brand-night`). Use it for the logo, the app icon, the mascot, onboarding illustrations and marketing. It is not interface chrome.

### Type
- **Text** uses the `sans` family: the system face (SF Pro) first, then Figtree from Google Fonts. Titles use `display`.
  - Use **title-1** for panel titles and **title-2** for card titles.
  - Use **headline** for recommendation titles.
  - Use **body** (14px) for chat.
  - Use **callout** for rows.
  - Use **control** for buttons and tabs.
  - Use **label** for KPI labels and **meta** for timestamps.
  - Functional text is never below 11px.
- **Figures** use the `fig` family: Instrument Sans, condensed with `font-stretch` 78–86%, tabular and lining.
  - Use **fig-hero** for the single hero number per screen, at 66–84px inside a card.
  - Use **fig-kpi** for KPI values, **fig-table** for statements, **fig-chart** for chart labels and **fig-proposed** for AI-proposed values.
  - Units (mo, L, %) sit beside a figure in the `label` style, in `fg-2` and at normal width.
- **Bangla** uses the `bn` family (Hind Siliguri). It is one step larger than Latin, with line height 1.5–1.65, and never below 13px.
  - Instrument Sans has no Bangla digits and no ৳ sign, so figures written in Bangla, and the ৳ sign itself, are set in `bn` at the same weight.
  - Set `lang="bn"` on Bangla runs so the family switches automatically.
- Give headings `text-wrap: balance`. Keep chat text to 60–70 characters per line.

### Layout
- **The shell.** The chat column (360–400px, `material`) sits on the left. The panel (`canvas`) on the right has a toolbar holding the model name, the tabs (Home · Build · Results · Scenarios · Funding · Outputs · History), search/⌘K and Share. The panel shows whatever the conversation is about.
- **Panel content** is a stack of `surface` cards: `radius-14`, `shadow-sm`, padding 14–18px, with `space-14` between them. KPI cards sit in rows of 3–4 with `space-12` gaps.
- **One hero card per screen.** It is the widest card in its row and holds the `fig-hero` number. Everything else is an ordinary KPI or panel card.
- **Spacing** uses the space tokens only. Values are exact, not snapped: 14px stays 14px.
- **Desktop-first,** designed at 1280×800 and better. The phone layout is designed separately (step 5), not scaled down.

### Radii, borders, depth
- **Radii:**
  - Controls use `radius-7`: large buttons `radius-8`, small buttons `radius-6`.
  - The segmented track uses `radius-9`, inset lists `radius-10`, and cards `radius-14`.
  - The composer and the ⌘K bar use `radius-16`. The founder's bubble uses `radius-18`, with a 6px tail corner.
  - Tags use `radius-4`; chart bars use `radius-2`.
- **Separation comes from tone and shadow, not borders.** Cards use `shadow-sm` at rest and `shadow-md` on hover. Sheets and ⌘K use `shadow-lg`.
- **Hairlines.** `sep` at 0.5px is for rows and chrome. `sep-strong` is for table header rules. Text fields, selects and drop zones are outlined with `line-control` (a 1px inset ring that holds 3:1), never with `sep`.
- **Do not** put a coloured stripe on one side of a card, put a card inside a card inside a card, or add gradients.

### States
- **Hover:** the background becomes `fill-press`, or a card's shadow goes from `shadow-sm` to `shadow-md`.
- **Press:** scale 0.96 for `duration-press`.
- **Focus:** a 2px solid `focus` outline at offset 2px, on every interactive element. The composer shows the focus ring around the whole field.
- **Disabled:** text in `fg-3`, no shadow, `cursor: default`.
- **Undone:** a change card's values go to opacity 0.5 with a line-through in `fg-3`. The check icon turns `fg-3`.

### Motion
- **Springs for things the founder moves:** segmented thumbs, Undo digit rolls, popovers in. These use `ease-spring` over `duration-spring`.
- **When a screen opens:** figures count up from zero (`duration-count`, `ease-count`, right-most digit first, 70ms stagger), lines draw along their path (`duration-draw`, `ease-draw`), and bars grow.
- **Digits roll** on every value change: up for increases, down for decreases. Words swap with a short cross-fade (Apr ↔ Jun).
- **`prefers-reduced-motion`** shows final values at once. Nothing counts, draws or bounces.
- For the full curves and the glasses' states, see the Motion and sound section.

### Accessibility
- Text holds 4.5:1 on its named grounds in both themes. Marks, focus rings and control boundaries hold 3:1. `build_tokens.py --check` enforces this. The one exception is Ember as a lone mark, which is why it is never used that way.
- Status never relies on colour alone. Targets are at least 28px in dense desktop toolbars and at least 44px on touch layouts.
- Every chart has a text equivalent, using direct labels and a summary line.

## Iconography

- **Interface icons** are line icons on a 16px box, in toolbars too. They use a 1.8px stroke with round caps and joins, `stroke: currentColor`, and no fill. This is SF Symbols in spirit, drawn inline as SVG.
  - Icons inherit their colour from text (`fg-2` by default, `fg` when active).
  - Never use emoji as icons.
- **The glasses** are Finioo's presence in the interface. They are two rings with pupils and an `ember` bridge, taken from the wordmark, and they appear beside the chat header and inside the voice orb. Their six states are idle, glance, thinking, listening, alert and done (see Motion and sound). In the product they appear without ears.
- **The full fox** appears only at welcome, onboarding, empty states and milestones.
- **Logos** are in the Logos group: wordmark, compact wordmark, the night versions, the fox head, the app icons and the favicon. Use the compact wordmark in the app toolbar. Never recolour, stretch or redraw a logo. Use the night version on dark grounds.
