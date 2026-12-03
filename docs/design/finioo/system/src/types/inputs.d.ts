/**
 * Finioo Design System · Inputs & forms (groups: Inputs, Forms).
 * Contract for the future React implementation. Documentation only; not compiled.
 * CSS: src/css/40-inputs.css (classes prefixed fn-<component>). Number reading and formatting: src/js/parse-number.js
 * (fnParse). Buttons, tags, deltas, segmented controls and key caps come from the Actions group (actions.d.ts);
 * the glasses from the AI group (ai.d.ts); rolling figures use src/js/roll.js.
 */

import type { ReactNode } from "react";
import type { Certainty } from "./data";

// ---------------------------------------------------------------------------
// Shared
// ---------------------------------------------------------------------------
/** Digit grouping (numbers.md): lakh/crore 38,50,000 · million 3,850,000. Chosen per model; USD always uses million. */
export type NumberGrouping = "lakh" | "million";

/** Model currency. BDT shows ৳ in the Bangla face; USD always carries a stated rate and date elsewhere on screen. */
export type CurrencyCode = "BDT" | "USD";

/** What fnParse.parse returns for the text a founder types, pastes or says. `null` when there is no number. */
export interface ParsedNumber {
  /** Value in base units: "38.5 lakh" → 3850000. Percentages keep their written value: "2.5%" → 2.5. Negatives: "(45.5)" → -45.5. */
  value: number;
  /** Scale or unit that was written: "thousand" | "lakh" | "crore" | "million" | "billion" | "%" | "mo" | "x", or null. */
  unit: "thousand" | "lakh" | "crore" | "million" | "billion" | "%" | "mo" | "x" | null;
  /** Currency that was written (৳, Tk, BDT, টাকা → BDT; $, USD → USD), or null. */
  currency: CurrencyCode | null;
  /** Canonical full figure: "৳38,50,000", "$400,000", "2.5%". */
  display: string;
  /** Short figure: "৳38.5 L", "$400K", "৳1.2 Cr". */
  compact: string;
}

/** A message under a field. `error` blocks the value; `warning` allows it but says why it is unusual. Always names the fix. */
export interface FieldMessage {
  tone: "error" | "warning";
  /** Sentence that names a fix: "Enter 0–100%. Most clinic SaaS loses 1.5–4.0% a month." */
  text: string;
}

/** Where a value came from, shown as FormField's source line with the certainty Tag. */
export interface ValueSource {
  /** Certainty tag (numbers.md). AI-proposed values must set "ai". */
  certainty: Certainty;
  /** "Bank statement", "SMB SaaS benchmark (example source)", "pitch-deck.pdf, p. 4". */
  label: string;
  /** DD/MM/YYYY the value was read or checked. Required for "ai". */
  date?: string;
}

/** Common props of every field. */
interface FieldBase {
  /** Stable id; the label, help and messages are wired to it with aria-describedby. */
  id?: string;
  /** Disabled look (fill-2, fg-3). Pair it with `help` that says why ("Comes from the cap table."). */
  disabled?: boolean;
  /** Shows the risk ring and sets aria-invalid. The message itself goes in FormField. */
  invalid?: boolean;
  /** Text direction of the run. "bn" switches to Hind Siliguri and Bangla digits. */
  lang?: "en" | "bn";
}

// ---------------------------------------------------------------------------
// FormField
// ---------------------------------------------------------------------------
export interface FormFieldProps {
  /** Visible label in sentence case: "Cash in the bank". Never only a placeholder. */
  label: ReactNode;
  /** The control: NumberField, CurrencyField, Select, Combobox, TextArea… */
  children: ReactNode;
  /** Short note at the end of the label row: "Optional", "per month". */
  aside?: ReactNode;
  /** Help under the control: how to type it, where it is used. */
  help?: ReactNode;
  /** Error or warning under the control. An error also marks the control invalid. */
  message?: FieldMessage;
  /** Source line with the certainty tag: "Actual · Bank statement, 30/09/2026". */
  source?: ValueSource;
  /** `stacked` (default) or `inline` (label in a 120–168px left column for settings and dense forms). */
  layout?: "stacked" | "inline";
  /** Greys the label too. */
  disabled?: boolean;
}

// ---------------------------------------------------------------------------
// NumberField
// ---------------------------------------------------------------------------
export interface NumberFieldProps extends FieldBase {
  /** Current value in base units, or null when empty. */
  value: number | null;
  /** Called on commit (Enter, blur, a step) with the parsed value. Typing alone never changes the model. */
  onChange: (value: number | null, parsed: ParsedNumber | null) => void;
  /** Unit text after the figure in the label style: "mo", "clinics", "% / month". */
  unit?: string;
  /** Text before the figure (a currency sign). CurrencyField sets this for you. */
  prefix?: string;
  /** Lower and upper bounds. Out of range is an error with a message, never a silent clamp. */
  min?: number;
  max?: number;
  /** Step for ↑ ↓ and the − + buttons; ⇧ multiplies by 10. Default 1. */
  step?: number;
  /** Shows the − + stepper (28px each). */
  stepper?: boolean;
  /** Decimals shown after commit (runway 1, ratios 2, percentages 1). Default: as typed, at most 2. */
  decimals?: number;
  /** Grouping of the committed figure. Default from the model. */
  grouping?: NumberGrouping;
  /** Show Bangla digits (০-৯). Either script is always accepted. */
  banglaDigits?: boolean;
  /** Shows the live read-back line under the field: "Reads as ৳38,50,000 · 38.5 L". */
  readout?: boolean;
  /** `md` 32px (default) or `lg` 38px with a 19px figure (AssumptionCard). */
  size?: "md" | "lg";
  /** Right-align the figure (tables, dense forms). */
  alignEnd?: boolean;
  placeholder?: string;
}

// ---------------------------------------------------------------------------
// CurrencyField
// ---------------------------------------------------------------------------
export interface CurrencyFieldProps extends Omit<NumberFieldProps, "prefix" | "unit"> {
  /** Currency of this amount. BDT shows ৳ (Bangla face); USD shows $. */
  currency: CurrencyCode;
  /** Currency the model shows amounts in; when it differs, the field converts at `rate` for display only. */
  displayCurrency?: CurrencyCode;
  /** Taka per dollar and its date: { bdtPerUsd: 122.5, date: "21/10/2026" }. Required when currencies differ. */
  rate?: { bdtPerUsd: number; date: string };
  /** Show the short form at the end of the field ("38.5 L", "420 Cr", "400K"). Default true. */
  showShort?: boolean;
  /** Allow negative amounts (default false: cash, prices and capex are positive). */
  allowNegative?: boolean;
}

// ---------------------------------------------------------------------------
// PercentField
// ---------------------------------------------------------------------------
export interface PercentFieldProps extends Omit<NumberFieldProps, "unit" | "value" | "onChange"> {
  /** Rate per month as a fraction (0.025 = 2.5% a month). The basis only changes how it is shown and typed. */
  monthlyRate: number | null;
  onChange: (monthlyRate: number | null) => void;
  /** Basis the founder sees and types in. */
  basis: "month" | "year";
  onBasisChange?: (basis: "month" | "year") => void;
  /** How a month converts to a year: `decay` 1−(1−m)^12 (churn), `growth` (1+m)^12−1, `simple` 12m (bank interest). */
  compounding: "decay" | "growth" | "simple";
  /** Hide the basis switch when only one basis makes sense (VAT). */
  fixedBasis?: boolean;
}

// ---------------------------------------------------------------------------
// Slider
// ---------------------------------------------------------------------------
export interface SliderProps {
  /** Visible label, also the slider's accessible name. */
  label: ReactNode;
  value: number;
  /** Called while dragging or stepping (live). */
  onInput?: (value: number) => void;
  /** Called when the drag ends or after a key step: commit the value here (one change card per drag, not per frame). */
  onChange: (value: number) => void;
  min: number;
  max: number;
  /** ← → ↑ ↓ step; ⇧ ×10; PageUp/PageDown a tenth of the range; Home/End the ends. */
  step: number;
  /** Formats the value for the head and the scale ("2.5%", "৳3,000"). */
  format: (value: number) => string;
  /** What screen readers hear (aria-valuetext): "2.5% a month". Defaults to `format`. */
  speak?: (value: number) => string;
  /** The committed or scenario base: a tick on the rail, labelled "Base 2.5%" under it. */
  base?: number;
  /** A benchmark band behind the track. Always named in words nearby (`note`). */
  band?: { low: number; high: number };
  /** Line under the scale: "Dhaka clinic SaaS: ৳2,500–৳3,500 a month · In range". */
  note?: ReactNode;
  /** Hide the value in the head (AssumptionCard shows it in its NumberField). */
  hideValue?: boolean;
  /** Disabled: thumb and fill in fg-3. Keep it focusable and say why in `note`. */
  disabled?: boolean;
}

// ---------------------------------------------------------------------------
// RangeSlider
// ---------------------------------------------------------------------------
export interface RangeSliderProps extends Omit<SliderProps, "value" | "onInput" | "onChange" | "band" | "speak"> {
  /** Low and high, low ≤ high. The thumbs never cross. */
  value: [number, number];
  onInput?: (value: [number, number]) => void;
  onChange: (value: [number, number]) => void;
  /** Accessible names of the two thumbs. Default "Low …" and "High …". */
  thumbLabels?: [string, string];
  /** What screen readers hear for each thumb: (value, 0 | 1) → "Low 1.5% a month". */
  speak?: (value: number, thumb: 0 | 1) => string;
  /** Show the Low · Base · High legend under the scale. Default true. */
  legend?: boolean;
}

// ---------------------------------------------------------------------------
// AssumptionCard
// ---------------------------------------------------------------------------
export interface AssumptionCardProps {
  /** The input's name: "Monthly churn". */
  label: string;
  /** One line under the label when the input needs it. */
  help?: ReactNode;
  /** Current value; the NumberField and the Slider show it and stay in sync. */
  value: number;
  /** Commit: a drag end, a key step, Enter or blur in the field, or "Use 2.5%". One change card per commit, with Undo. */
  onChange: (value: number) => void;
  /** Field unit: "% / mo", "/ mo". */
  unit: string;
  /** "৳" or "$" before the figure for money. */
  prefix?: string;
  min: number;
  max: number;
  step: number;
  /** Formats the figure ("2.5", "3,000"). */
  format: (value: number) => string;
  /** Certainty of the current value. When the founder changes an AI-proposed or Actual value it becomes "estimate". */
  certainty: Certainty;
  /** Benchmark band on the slider and its words: { low: 1.5, high: 4.0, label: "SMB SaaS" }. */
  benchmark?: { low: number; high: number; label: string };
  /** When a value below the band is good news (churn), out-of-band reads "Below range" in pos; otherwise caution. */
  lowerIsBetter?: boolean;
  /** The AI's proposal: a glasses marker on the rail, the source line, and "Use 2.5%" once the value moves off it. */
  proposal?: { value: number; source: string; date: string };
  /** Plain source when there is no proposal: "From billing: 52 clinics, September 2026". */
  source?: ReactNode;
  /** The value the card opened with: the base tick and the "before" side of the impact line. Defaults to `value` at mount. */
  base?: number;
  /**
   * Live impact on one output, computed by the engine for the current value. The new figure rolls (fnRoll):
   * "Runway 8.4 → 9.1 mo ▲0.7 mo longer". `better` decides pos or caution for the Delta.
   */
  impact?: { label: string; before: string; after: string; unit?: string; delta?: string; better?: boolean; prefix?: string };
  /** Locked (scenario, read-only model): the whole card is disabled; say why in `source`. */
  disabled?: boolean;
}

// ---------------------------------------------------------------------------
// Select
// ---------------------------------------------------------------------------
export interface SelectOption<V extends string = string> {
  value: V;
  /** Text in the menu and, unless `selectedLabel` is given, in the button. Type-ahead matches its start. */
  label: string;
  /** Right-aligned meta in fg-2: "Bangladesh · FY27". */
  meta?: string;
  /** Text shown in the button when picked: "Jul–Jun · Bangladesh". */
  selectedLabel?: string;
  disabled?: boolean;
  /** Group heading this option sits under ("Most used"). A separator goes between groups. */
  group?: string;
  lang?: "en" | "bn";
}
export interface SelectProps<V extends string = string> extends FieldBase {
  value: V | null;
  onChange: (value: V) => void;
  options: SelectOption<V>[];
  /** Shown in fg-3 while nothing is picked: "Choose a currency". */
  placeholder?: string;
  /** Accessible name when no FormField label is wired (aria-labelledby is preferred). */
  ariaLabel?: string;
}

// ---------------------------------------------------------------------------
// Combobox
// ---------------------------------------------------------------------------
export interface ComboboxOption {
  value: string;
  label: string;
  /** Short meta: "DBBL", "State-owned", "Mobile wallet". Also searched. */
  meta?: string;
}
export interface ComboboxProps extends FieldBase {
  /** Picked value, or null. The text in the box may differ while typing. */
  value: string | null;
  onChange: (value: string, created: boolean) => void;
  /** The full list: industries, banks (Dutch-Bangla Bank, BRAC Bank, City Bank, Eastern Bank…), cities, accounts. */
  options: ComboboxOption[];
  /** Filter; default: case-insensitive contains, starts-with first. Return a promise for server lists. */
  filter?: (query: string, options: ComboboxOption[]) => ComboboxOption[] | Promise<ComboboxOption[]>;
  /** Offers "Create “query”" when nothing matches exactly. */
  allowCreate?: boolean;
  /** Leading search glyph in the box. */
  searchIcon?: boolean;
  placeholder?: string;
  /** Text when nothing matches and create is off: "No match for “x”." */
  emptyText?: (query: string) => string;
}

// ---------------------------------------------------------------------------
// Switch
// ---------------------------------------------------------------------------
export interface SwitchProps {
  checked: boolean;
  /** Applies at once (no confirm). If it changes the model, a change card with Undo follows. */
  onChange: (checked: boolean) => void;
  /** "Telemedicine fees". */
  label: ReactNode;
  /** What on/off means, with its impact: "Off · would add ৳0.42 L MRR from Jan 2027". */
  description?: ReactNode;
  /** `start` (switch first) or `end` (settings rows: text first, switch at the end). Default start. */
  placement?: "start" | "end";
  /** 38×22 (md, default) or 32×18 (sm). The row stays ≥ 28px tall. */
  size?: "md" | "sm";
  disabled?: boolean;
}

// ---------------------------------------------------------------------------
// Checkbox
// ---------------------------------------------------------------------------
export interface CheckboxProps {
  checked: boolean;
  /** Mixed state for a parent of several children; shown as a dash, read as "mixed". */
  indeterminate?: boolean;
  onChange: (checked: boolean) => void;
  label: ReactNode;
  description?: ReactNode;
  /** The tile look from the B10 comparison panel (fill-2 ground, 10px radius). */
  card?: boolean;
  /** Required and unticked: risk ring; put the message under it. */
  invalid?: boolean;
  disabled?: boolean;
}

// ---------------------------------------------------------------------------
// RadioGroup
// ---------------------------------------------------------------------------
export interface RadioOption<V extends string = string> {
  value: V;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}
export interface RadioGroupProps<V extends string = string> {
  /** The question, rendered as the fieldset legend: "Fiscal year". */
  legend: ReactNode;
  /** Hide the legend visually (it stays for screen readers) when a heading already says it. */
  hideLegend?: boolean;
  value: V | null;
  onChange: (value: V) => void;
  options: RadioOption<V>[];
  /** `column` (default), `row` for two or three short options, `cards` for a first-run choice (SaaS / Hospital / Generic). */
  layout?: "column" | "row" | "cards";
  /** Shown under the group when nothing is picked and a choice is required. */
  error?: string;
  name?: string;
}

// ---------------------------------------------------------------------------
// MonthPicker and DatePicker (one folder: MonthPicker; DatePicker is the --date variant)
// ---------------------------------------------------------------------------
/** A month as { year, month } with month 1–12. */
export interface MonthValue { year: number; month: number }
export interface MonthPickerProps extends FieldBase {
  value: MonthValue | null;
  onChange: (value: MonthValue) => void;
  /** Months before `min` or after `max` are disabled (before the model starts, after the horizon). */
  min?: MonthValue;
  max?: MonthValue;
  /** First month of the fiscal year. Default 7 (Jul–Jun, Bangladesh); 1 for Jan–Dec. The button shows "FY27"; the grid draws a rule where the FY changes. */
  fiscalYearStart?: number;
  /** Today, for the ring on the current month. Default the system date. */
  today?: MonthValue;
  /** "bn" shows Bangla month names (জুন) and Bangla digits (২০২৭); "অর্থবছর ২৭" for the FY tag. */
  lang?: "en" | "bn";
}
export interface DatePickerProps extends FieldBase {
  /** ISO date "2029-10-21"; shown and typed as DD/MM/YYYY. */
  value: string | null;
  onChange: (isoDate: string) => void;
  min?: string;
  max?: string;
  /** First weekday column. Default 0 (Sunday, the Bangladesh work-week start). */
  weekStartsOn?: 0 | 1 | 6;
  /** Weekend days shaded in fg-2. Default [5, 6] (Friday, Saturday). */
  weekend?: number[];
  /** As MonthPicker; the footer shows the picked date's FY. */
  fiscalYearStart?: number;
  today?: string;
  placeholder?: string;
}

// ---------------------------------------------------------------------------
// FileDrop
// ---------------------------------------------------------------------------
/** One value found in a file, shown in the parsed-fields preview. */
export interface ParsedField {
  /** Model input it maps to. */
  key: string;
  /** "MRR", "Clinics", "Cash in the bank". */
  label: string;
  /** Display figure: "৳1.56 L", "52", "$400K". */
  display: string;
  /** Where it was found: "p. 4", "Sheet1!C12". */
  where: string;
  /** Included by default; the founder can untick it. */
  include?: boolean;
}
export interface FileDropProps {
  /** `idle` drop zone · `over` dragging over · `busy` reading · `done` parsed preview · `error` named failure. */
  state: "idle" | "over" | "busy" | "done" | "error";
  /** Called with the dropped or chosen file. */
  onFile: (file: File) => void;
  /** Accepted types for the picker: ".pdf,.xlsx,.xls,.csv". */
  accept?: string;
  /** "PDF, XLSX or CSV · up to 20 MB". */
  typesLabel?: string;
  /** Title in idle: "Drop your deck, Excel model or trial balance". */
  title?: string;
  /** While busy: file name, size label, percent 0–100, and the step ("Reading page 4 of 12"). */
  progress?: { name: string; size: string; percent: number; step: string };
  onCancel?: () => void;
  /** When done: the file name and what was found. */
  result?: { name: string; fields: ParsedField[]; note?: ReactNode };
  /** "Use these 7": applies the ticked fields at once; a change card with Undo follows. */
  onUse: (fields: ParsedField[]) => void;
  /** "Review": opens each value beside its page. */
  onReview?: () => void;
  /** When error: what failed and the fix ("Export it as XLSX or CSV, then drop it again."). */
  error?: { title: string; fix: string };
}

// ---------------------------------------------------------------------------
// VoiceField
// ---------------------------------------------------------------------------
export interface VoiceFieldProps extends FieldBase {
  /** Field name used in the read-back: "Cash today". */
  label: string;
  value: number | null;
  /** Commit after "Use ৳38,50,000" or typing. Voice never commits without the read-back. */
  onChange: (value: number, via: "voice" | "keyboard") => void;
  /** Kind of value, so the read-back formats it. */
  kind: "money" | "percent" | "count";
  currency?: CurrencyCode;
  /** `idle` · `listening` (mic held: glasses + waveform + words so far) · `readback` (popover). */
  state: "idle" | "listening" | "readback";
  /** Live transcript while listening; the last words in fg-2 (`interim`). */
  transcript?: { final: string; interim?: string; lang?: "en" | "bn" };
  /** What was heard and what it means, from fnParse; null when it is not a number ("Say it like “38.5 lakh”"). */
  heard?: { said: string; parsed: ParsedNumber | null };
  /** Hold to talk: pointer down / Space / Enter on the mic, or ⌥ in the field. */
  onListenStart: () => void;
  onListenEnd: () => void;
  onSayAgain?: () => void;
  onCancel?: () => void;
  /** No microphone permission: the mic is disabled; say how to allow it in `help`. */
  micDisabled?: boolean;
}

// ---------------------------------------------------------------------------
// TextArea
// ---------------------------------------------------------------------------
export interface TextAreaProps extends FieldBase {
  value: string;
  onChange: (value: string) => void;
  /** Grows from `minRows` to `maxRows`, then scrolls. Defaults 2 and 8. */
  minRows?: number;
  maxRows?: number;
  /** Soft limit: a live "107 / 500" count that turns into "20 over the 120 limit" (an error, not a hard stop). */
  limit?: number;
  /** Left side of the footer: where the note is shown. */
  footnote?: ReactNode;
  placeholder?: string;
}

// ---------------------------------------------------------------------------
// GridEditor
// ---------------------------------------------------------------------------
/** Certainty of one cell. `computed` cells are read-only (a formula of other rows). */
export type GridCellKind = "actual" | "forecast" | "ai" | "computed";
export interface GridRow {
  id: string;
  /** "Clinics", "ARPA", "Churn". */
  label: string;
  /** Unit after the label in fg-2: "৳ / mo", "% / mo". */
  unit?: ReactNode;
  /** One value per column. */
  values: number[];
  /** Kind per column. Editing an `ai` cell makes it `forecast` (the founder's value). */
  kinds: GridCellKind[];
  /** Cell text: "3,000", "2.5", "1.56". Tabular figures. */
  format: (value: number) => string;
  /** Validation; return the hint for the error ("a whole number of clinics"), or null when fine. */
  validate?: (value: number) => string | null;
  /** True for formula rows (MRR = Clinics × ARPA). Their figures roll when inputs change. */
  computed?: boolean;
}
export interface GridEditorProps {
  /** "Clinic plan". */
  title: string;
  /** "FY27 (Jul 2026–Jun 2027) · monthly". */
  meta?: string;
  /** Column headings, e.g. Jul 26 … Jun 27 (12 months). */
  columns: string[];
  /** Index of the first forecast column; earlier columns are actuals. A rule and the group headings mark the edge. */
  firstForecast: number;
  /** 3–4 rows. The first column (labels) is frozen when the grid scrolls. */
  rows: GridRow[];
  /**
   * Every edit, fill or paste arrives as one batch, so one Undo reverts it.
   * Keyboard: arrows move (⌘ to the edge) · Enter or F2 edits, Enter commits and moves down · Tab / ⇧Tab move across ·
   * typing replaces the cell · Esc cancels · ⌘R fills the cell's value to the end of the row · ⌘V pastes tab-separated
   * values from the selected cell · ⌘Z undoes.
   */
  onChange: (changes: { row: string; col: number; value: number }[], kind: "edit" | "fill" | "paste") => void;
  onUndo?: () => void;
  /** Status line text after the last action ("Pasted 6 values into Clinics, Oct–Mar. MRR updated."). */
  status?: ReactNode;
}
