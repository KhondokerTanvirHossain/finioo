/**
 * Finioo Design System · charts (group: Charts; CapTableView in Figures).
 * Contract for the future React implementation. Documentation only, not compiled.
 * Classes live in src/css/50-charts.css. Certainty comes from data.d.ts; Tag, Delta and SegmentedControl from actions.d.ts.
 *
 * Shared rules for every chart here:
 * - Inline SVG with linear scales that start at 0 for amounts drawn as bars or areas.
 * - Series take the neutral ramp c1–c4 in a fixed order (never cycled); pos/caution/risk only where a mark means
 *   better, worse or failing, always with a sign or a word. Ember is never a series colour.
 * - Direct labels first; a legend only where labels cannot sit on the marks.
 * - Every chart has a visible one-sentence summary (also its accessible name), a hover and focus tooltip that
 *   repeats words already reachable elsewhere, and one tab stop with arrow-key movement between marks.
 * - Marks draw in or grow on mount; nothing moves under prefers-reduced-motion.
 */

import type { Certainty } from "./data";

/** Which marks the shared colour mapping understands ([data-c]). c5 and c6 are only for the light end of a sequential scale or an "Other" part with a direct label. */
export type ChartColour = "1" | "2" | "3" | "4" | "5" | "6" | "bar" | "line" | "pos" | "caution" | "risk";

/** One row of a chart tooltip: the value leads, the label follows. */
export interface ChartTipRow {
  /** Colour of the short line key; omit for a row without a key (running total, cohort size). */
  colour?: ChartColour;
  /** Formatted value, e.g. "+0.18 L", "92%", "10.8 mo". */
  value: string;
  /** What the value is, e.g. "new MRR", "runway". Inserted as text, never as HTML. */
  label: string;
}

/** Props every chart card shares. */
export interface ChartCardBase {
  /** Card title in sentence case ("Revenue mix"). */
  title: string;
  /** Meta line beside the title ("Monthly · ৳ lakh"). */
  meta?: string;
  /** Certainty tag in the header. Forecasts must say Forecast. */
  certainty?: Certainty;
  /** One-sentence text equivalent; shown under the chart and used as its accessible name. Required. */
  summary: string;
  /** Draw in or grow on mount. Default true. */
  animateOnMount?: boolean;
}

// ---------------------------------------------------------------------------
// Charts
// ---------------------------------------------------------------------------

/** Ring chart of the parts of one whole, with a legend table beside it. */
export interface DonutChartProps extends ChartCardBase {
  /** At most 4 named parts plus an optional "Other"; coloured c1–c4 in this order, "Other" c5. Values in any unit; shares are computed. */
  parts: Array<{ label: string; value: number; /** Secondary figure in the legend, e.g. "9,000,000" shares. */ detail?: string }>;
  /** Figure in the centre, usually the lead part's share ("72.0%"). */
  centerValue: string;
  /** Word under the centre figure ("founders"). */
  centerLabel: string;
  /** Total line under the legend ("Fully diluted shares", "12,500,000"). */
  total?: { label: string; value: string };
  /** Decimals for shares. Default 1. Shares must add to 100 at that precision. */
  decimals?: number;
  /** "sm" for a 112px ring beside a KPI row. Default "md" (184px). */
  size?: "md" | "sm";
}

/** Floating-bar bridge from a start total to an end total. */
export interface WaterfallChartProps extends ChartCardBase {
  /** In order. The first and last are totals; the end total must equal start + increases − decreases (checked). */
  steps: Array<{
    kind: "total" | "increase" | "decrease";
    /** Name under the bar ("New", "Churn"). */
    label: string;
    /** Second line under the name ("6 clinics", "1 Oct"). */
    sub?: string;
    /** Magnitude, positive for every kind. */
    value: number;
    /** Tooltip title and words. */
    tipTitle?: string;
    tipLabel?: string;
  }>;
  /** "movement": increases pos, decreases caution (MRR, profit). "neutral": steps c3 (a cash bridge, where outflows are expected). Default "movement". */
  tone?: "movement" | "neutral";
  /** Y scale top and ticks; the scale always starts at 0. */
  yMax: number;
  yTicks: number[];
  formatY?: (v: number) => string;
  /** Decimals on value labels. */
  decimals: number;
  /** Unit in tooltips ("L"). */
  unit: string;
}

/** Stacked areas of a few streams over time, labelled at the right end. */
export interface StackedAreaChartProps extends ChartCardBase {
  /** X labels, one per period. Year on the first month and on January. */
  periods: string[];
  /** Bottom to top; at most 4. Colours c4, c3, c2, c1 in this order unless set. */
  series: Array<{ label: string; values: number[]; colour?: ChartColour }>;
  yMax: number;
  yTicks: number[];
  formatY?: (v: number) => string;
  /** Decimals on labels and tooltips. Default 2. */
  decimals?: number;
  /** Show the total above the end labels. Default true. */
  showTotal?: boolean;
}

/**
 * Bars for an amount and a line for a rate, on one x axis, each in its own band with its own scale.
 * Finioo never overlays two y scales on one plot (dual axes invent correlations); the rate gets the lower band.
 */
export interface ComboChartProps extends ChartCardBase {
  /** One per period ("FY27"), with an optional span for the tooltip ("Jul 2026 – Jun 2027"). */
  periods: Array<{ label: string; span?: string }>;
  bars: { label: string; unit: string; values: number[]; yMax: number; yTicks: number[]; decimals?: number };
  /** The rate band. Its scale runs 0–100% unless a different domain is given; keep 0 in view to avoid exaggerating small moves. */
  line: { label: string; values: number[]; domain?: [number, number]; ticks?: number[]; decimals?: number };
  /** Extra tooltip rows per period, e.g. gross profit. */
  extraRows?: ChartTipRow[][];
}

/** Sensitivity of one output to each input, sorted by swing. */
export interface TornadoChartProps extends ChartCardBase {
  /** The output at base inputs (8.4). Bars grow out from this line. */
  base: number;
  /** Optional reference line, e.g. the 9-month safe line. */
  reference?: { value: number; label: string };
  /** Sorted by swing (high − low), largest first; the component sorts if not. */
  inputs: Array<{
    label: string;
    /** Output when the input moves the bad way, and words for that case ("Churn +20% (3.0%)"). */
    low: { value: number; case: string };
    /** Output when the input moves the good way. */
    high: { value: number; case: string };
  }>;
  /** Scale domain in the output's unit. */
  domain: [number, number];
  /** Unit word ("mo"). */
  unit: string;
  /** Words at the two ends of the scale ("Shorter runway", "Longer runway"). */
  directions: [string, string];
}

/** A forecast line with its low–high range. */
export interface FanChartProps extends ChartCardBase {
  periods: string[];
  base: number[];
  low: number[];
  high: number[];
  /** Mark where each line crosses zero, with the month in words. The base crossing is drawn in risk. Default true. */
  markZero?: boolean;
  /** Words on the shaded area below zero ("Below zero · cash you would need to raise"). Omit when the range stays above 0. */
  belowZeroText?: string;
  yDomain: [number, number];
  yTicks: number[];
  formatY?: (v: number) => string;
  /** Direct label on the first point ("৳38.5 L today"). */
  startLabel?: string;
}

/** A grid of one measure, e.g. cohort retention, binned into a one-hue ramp with the value in every cell. */
export interface HeatmapChartProps extends ChartCardBase {
  /** Row heading ("Cohort · clinics"). */
  rowHeading: string;
  /** Column labels ("Month 1"…). */
  columns: string[];
  /** Rows; a shorter values array leaves later cells empty (not yet observed). */
  rows: Array<{ label: string; count?: number; values: number[] }>;
  /** Bin edges, low to high, for 5 bins coloured c6, c5, c4, c2, c1 (c3 is skipped: no text ink clears 4.5:1 on it). */
  bins: [number, number, number, number];
  /** Format a cell value ("92%"). */
  format: (v: number) => string;
  /** Words for the scale and the tooltip ("Revenue kept", "of first-month MRR kept"). */
  measureLabel: string;
}

/** Phases on a calendar (Gantt): construction and commissioning, a raise, a hiring plan. */
export interface TimelineChartProps extends ChartCardBase {
  /** Axis: the first month and the number of months. Labels follow the fiscal convention given. */
  start: { month: number; year: number };
  months: number;
  /** "fy" labels each year band FY27…, "month" labels each month. */
  axis: "fy" | "month";
  rows: Array<{
    label: string;
    items: Array<
      | { kind: "task"; from: number; to: number; label?: string; tipTitle: string; tip: ChartTipRow[] }
      | { kind: "running"; from: number; to: number; label?: string; tipTitle: string; tip: ChartTipRow[] }
      | { kind: "milestone"; at: number; label?: string; labelSide?: "left" | "right"; tipTitle: string; tip: ChartTipRow[] }
    >;
  }>;
  /** Vertical markers: today (ink) and limits such as cash-zero (risk, always worded). */
  markers?: Array<{ at: number; label: string; tone?: "today" | "risk" }>;
}

/** Stage counts with step conversion. */
export interface FunnelChartProps extends ChartCardBase {
  /** In order; coloured with the ordinal ramp c1 → c4. */
  stages: Array<{ label: string; count: number }>;
  /** Planned step conversion (%) by stage index; a step below plan is set in caution with "▼ below n% plan". */
  plan?: Record<number, number>;
  /** Decimals on rates. Default 1. */
  decimals?: number;
}

/** One metric across scenarios, with a metric switch. */
export interface ScenarioCompareChartProps {
  title: string;
  /** Scenarios in reading order (Downside, Base, Upside). The base is drawn in ink, the others in c4. */
  scenarios: Array<{ id: string; label: string; description?: string; isBase?: boolean }>;
  /** The metrics the segmented control switches between. Bars spring and figures roll on a switch. */
  metrics: Array<{
    id: string;
    /** Segment label ("Runway", "MRR, Sep 2027"). */
    label: string;
    /** One value per scenario, in the order above. */
    values: number[];
    max: number;
    ticks: Array<{ value: number; label: string }>;
    decimals: number;
    unit: string;
    currency?: "৳" | "$";
    /** Reference line (9-month safe line). */
    reference?: { value: number; label: string };
    /** Whether higher is better; sets the Delta tone (pos or caution). Default true. */
    higherIsBetter?: boolean;
    summary: string;
    /** Tooltip rows per scenario. */
    tips?: ChartTipRow[][];
  }>;
  /** Selected metric id. */
  metric: string;
  onMetricChange?: (id: string) => void;
}

// ---------------------------------------------------------------------------
// Figures
// ---------------------------------------------------------------------------

/** Ownership before and after a round: dilution steps, the table and the total check. */
export interface CapTableViewProps {
  title: string;
  meta?: string;
  certainty?: Certainty;
  /** Columns in order ("Today", "SAFE converts", "After Series A") with a sub-line ("$500K at $0.45"). */
  stages: Array<{ label: string; sub?: string }>;
  /** Holders; shares per stage (null = not yet a holder). Colours c1, c5, c4, c2 by default so neighbours stay apart. */
  holders: Array<{ label: string; shares: Array<number | null>; colour?: ChartColour }>;
  /** Totals per stage from the share ledger. The check compares them with the sum of holders (H-15). */
  totals: number[];
  /** Lead figure above the table, e.g. founders after the round ("67.50", "%"), with a Delta. Counts up with fnRoll. */
  lead?: { label: string; value: string; unit: string; change?: string; changeWords?: string };
  /** Decimals on percentages. Default 2. Each column must add to 100.00 at that precision. */
  decimals?: number;
  /** One sentence that says what the round does to ownership. */
  summary: string;
}
