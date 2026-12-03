/**
 * Finioo Design System · data & charts (groups: Figures, Charts).
 * Contract for the future React implementation. Documentation only, not compiled.
 * Classes live in src/css/20-data.css. Tag and Delta come from the Actions group (actions.d.ts).
 */

import type { ReactNode } from "react";
import type { DeltaProps } from "./actions";

/** Certainty of a figure (numbers.md). Rendered with the Tag component. */
export type Certainty = "actual" | "forecast" | "estimate" | "ai";

/* Changes under a figure use DeltaProps (actions.d.ts), rendered with the Delta component. */

/** The "how this number is made" content shown on hover (KpiCard, HeroNumber) or in ExplainPopover. */
export interface ExplainHint {
  /** One-line meaning, e.g. "Months until cash runs out". */
  title: string;
  /** Formula in plain words, set in mono, e.g. "cash today ÷ monthly net burn". */
  formula: string;
  /** One or two short sentences of context. */
  note?: string;
  /** Which edge the hint aligns to; use "end" for the last card in a row. Default "start". */
  align?: "start" | "end";
}

/** A figure that can roll and count up. */
export interface FigureValue {
  /** The formatted figure exactly as shown ("8.4", "1.56", "(45.5)"). Digits roll; other characters stay put. */
  value: string;
  /** Currency sign before the figure, set in the `bn` family ("৳" or "$"). */
  currency?: "৳" | "$";
  /** Unit after the figure in label style and fg-2 ("mo", "L", "Cr", "%", "months"). */
  unit?: string;
  /** Screen-reader text when the visible figure is ambiguous, e.g. "minus 45.5" for "(45.5)". Rendered as data-roll-label. */
  srText?: string;
  /** Count up from zero on mount after this many ms (data-roll-count). Rolls use the base .fn-roll and src/js/roll.js. */
  countUpDelay?: number;
}

// ---------------------------------------------------------------------------
// Figures
// ---------------------------------------------------------------------------

/** KPI card: label, figure, unit, sub-lines, delta, certainty tag and an explain hint. */
export interface KpiCardProps extends FigureValue {
  /** KPI label in sentence case ("Runway", "MRR", "Churn"). */
  label: string;
  /** "md" (27px) for secondary values and dates ("Jun 2027"). Default "default" (35px fig-kpi). */
  size?: "default" | "md";
  /** Sub-lines under the figure, in order ("Cash-zero Jun 2027"). Keep each to one line. */
  sub?: ReactNode[];
  /** A change shown as its own sub-line. */
  delta?: DeltaProps;
  /** Certainty tag shown in the sub-line. Omit for plain actuals. AI-proposed values must set "ai". */
  certainty?: Exclude<Certainty, "actual">;
  /** Hover and focus explanation. Strongly recommended: every number explains itself. */
  hint?: ExplainHint;
  /** Count the figure up from zero on mount, starting after this delay in ms. Omit to skip. */
  countUpDelay?: number;
  /** Called when the card is activated (Enter / click) to open the full ExplainPopover. */
  onExplain?: () => void;
}

/** The one hero card per screen. */
export interface HeroNumberProps extends FigureValue {
  /** Layout variant. */
  variant: "runway" | "risk" | "trend";
  /** Label above the figure ("Runway", "DSCR · operating year 1", "FY29 revenue"). */
  label: string;
  /** Figure size in px within the fig-hero range. Default 76. */
  size?: 66 | 70 | 76 | 84;
  /** Certainty tag at the end of the label row (trend variant uses "forecast"). */
  certainty?: Certainty;
  /** Context lines under the figure ("৳ lakh · 5.3× FY27"). */
  context?: ReactNode[];
  /** Deltas under the figure (runway variant). */
  deltas?: DeltaProps[];
  /** runway: the gauge drawn beside the figure. */
  gauge?: GaugeProps;
  /** risk: the threshold the figure fails ("1.25"), shown as "min 1.25" with a dashed swatch. */
  minimum?: string;
  /** risk: the failing period, shown in a risk tag with a warning icon ("Fails Y1–Y4"). Required for risk. */
  failText?: string;
  /** risk: a chart drawn beside the figure (usually a BarChart without its card). */
  chart?: ReactNode;
  /** trend: label of the small trend ("Net profit · FY27–FY29"). */
  trendLabel?: string;
  /** trend: the sparkline. */
  sparkline?: SparklineProps;
  /** trend: one sentence reading the trend ("Net loss narrows from (45.5) to (10.4) by FY29."). */
  trendText?: ReactNode;
  /** Hover and focus explanation. */
  hint?: ExplainHint;
  /** Count up from zero on mount after this delay in ms. Omit to skip. */
  countUpDelay?: number;
}

/** One row of a statement. */
export interface StatementRow {
  /** Row label ("Revenue", "Net profit"). */
  label: string;
  /** One value per column. Numbers are formatted to `decimals`; negatives in brackets. Strings show as given ("78.0%"). */
  values: Array<number | string>;
  /**
   * Row kinds, combinable:
   * total = weight 600 label and figures; rule = stronger rule under the row;
   * margin = indented, secondary percentage row; net = the bottom line at 15.5px.
   */
  kind?: Array<"total" | "rule" | "margin" | "net">;
  /** Certainty tag after the label, e.g. "estimate" on tax lines until a chartered accountant reviews them. */
  certainty?: Exclude<Certainty, "actual">;
}

/** A statement column (one fiscal year or period). */
export interface StatementColumn {
  /** Header figure ("FY27"). */
  label: string;
  /** Certainty of the column. "actual" shows "Actual + forecast" when `mixed` is set. */
  certainty: Exclude<Certainty, "ai">;
  /** The column mixes actual months and forecast (shows "Actual + forecast"). */
  mixed?: boolean;
}

/** Income statement, balance sheet or cash flow table. */
export interface StatementTableProps {
  /** Statement title ("Income statement"). */
  title: string;
  /** Unit and fiscal convention, always stated ("৳ lakh · fiscal year Jul–Jun"). */
  convention: string;
  /** Short unit for the header's first cell ("৳ lakh"). */
  unit: string;
  columns: StatementColumn[];
  rows: StatementRow[];
  /** Decimals for amounts. Lakh/crore: 1. Default 1. */
  decimals?: number;
  /** The selected cell as [rowIndex, columnIndex]; renders as a button that opens the explanation. */
  selected?: [number, number];
  /** Explanation for the selected cell. The popover opens below it. */
  explain?: ExplainPopoverProps;
  /** Tighter cell padding when the table sits beside a hero card. */
  compact?: boolean;
  /** Count rows up on mount, staggered top to bottom. Default true. */
  countUp?: boolean;
  /** Called with [row, column] when the founder activates a figure. */
  onSelect?: (cell: [number, number]) => void;
}

/** A driver line inside ExplainPopover. */
export interface ExplainDriver {
  /** Driver name ("Clinics", "ARPA"). */
  label: string;
  /** Value or change ("52 → 140", "৳3,000 → ৳3,450"). */
  value: string;
  /** Tag the driver ("ai" for an AI-proposed input). */
  certainty?: Certainty;
}

/** A source tag inside ExplainPopover. */
export interface ExplainSource {
  /** Tag kind. */
  certainty: Certainty;
  /** Tag text ("Actual · Jul–Oct 2026", "AI-proposed: churn"). */
  label: string;
}

/** "Explain this number": formula, drivers and sources, anchored to a figure. */
export interface ExplainPopoverProps {
  /** Whether the popover is open. The trigger sets aria-expanded to match. */
  open: boolean;
  /** Title: what and its value ("FY28 revenue · ৳58.0 L"). */
  title: ReactNode;
  /** Formula in plain words ("Σ monthly MRR × 12 months"). */
  formula: string;
  drivers: ExplainDriver[];
  sources: ExplainSource[];
  /** For an AI-proposed value: source name, range and the date it was checked, in one line. */
  sourceNote?: string;
  /** Alignment to the anchor. "center" under a table cell; "start"/"end" near an edge. Default "center". */
  align?: "start" | "center" | "end";
  /** "Show in Build" link: opens the drivers in the Build tab. */
  onShowInBuild?: () => void;
  /** Close request (Esc, the close button, a click outside). Return focus to the trigger. */
  onClose: () => void;
}

/** Model integrity checks summary. */
export interface ChecksStripProps {
  /** Checks to name, in order. Usually the two that matter most. */
  checks: Array<{ label: ReactNode; passed: boolean }>;
  /** How many checks passed. */
  passed: number;
  /** Total checks. When `passed < total` the count reads "18 of 19 checks passed". */
  total: number;
  /** Label of the fix action, shown when a check fails ("Show where"). */
  actionLabel?: string;
  /** Opens the failing check. */
  onAction?: () => void;
}

// ---------------------------------------------------------------------------
// Charts
// ---------------------------------------------------------------------------

/** Runway (or any months value) against a safe line. */
export interface GaugeProps {
  /** Current value in months (8.4). */
  value: number;
  /** Safe line in months (9). */
  safe: number;
  /** Scale end in months. Default 12. */
  max?: number;
  /** Ticks under the bar. Default [0, 3, 6, safe, max]. */
  ticks?: number[];
  /** Title text before the date ("Against your 9-month safe line"). */
  title: string;
  /** The date the value implies ("Jun 2027"); the month cross-fades on change. */
  cashZero?: string;
  /** Amount phrasing. Default "short" below the line, "over" above it; the word is always shown. */
  amountSuffix?: string;
  /** Draw without its own card, e.g. inside HeroNumber's runway variant. */
  bare?: boolean;
  /** Fill from zero on mount. Default true. */
  animateOnMount?: boolean;
}

/** One point of a line series. */
export interface LinePoint {
  /** Position on the x axis in periods from the start (months: 0 = first month). */
  x: number;
  /** Value in the chart's unit. */
  y: number;
}

/** Single-series line with area tint, direct labels and an optional zero marker. */
export interface LineChartProps {
  /** Card title ("Cash in the bank"). */
  title: string;
  /** Meta line ("Monthly · ৳ lakh"). */
  meta?: string;
  /** Certainty tag in the header. */
  certainty?: Certainty;
  points: LinePoint[];
  /** X-axis labels, one per whole period ("Oct 2026", "Nov", …). Year shown on the first month and on January. */
  xLabels: string[];
  /** Y-axis ticks, in the unit, from 0 ("0", "৳10 L"…). */
  yTicks: number[];
  /** Formats y tick labels. */
  formatY?: (v: number) => string;
  /** Direct label on the first point ("৳38.5 L today"). */
  startLabel?: string;
  /** Where the series reaches zero; drawn as a risk ring with a worded label ("Cash-zero · Jun 2027"). */
  zero?: { x: number; label: string };
  /** One-sentence text equivalent; shown under the chart and used as the SVG's accessible name. Required. */
  summary: string;
  /** Draw in on mount. Default true. */
  animateOnMount?: boolean;
}

/** Bars against a minimum line; failing bars in risk with their values. */
export interface BarChartProps {
  /** Card title ("Debt service coverage ratio (DSCR)"). Omit to draw without a card. */
  title?: string;
  /** Meta line ("Cash available ÷ debt due"). */
  meta?: string;
  certainty?: Certainty;
  /** One bar per period. */
  bars: Array<{ label: string; value: number }>;
  /** Minimum line (1.25). Bars below it are failing. */
  minimum: number;
  /** Label beside the minimum line ("Bank minimum"). */
  minimumLabel: string;
  /** Top of the y scale. Default 2. */
  yMax?: number;
  /** Text on the risk band behind failing bars ("Below the bank's minimum · Y1–Y4"). Required when any bar fails. */
  failBandText?: string;
  /** Decimals for value labels. Default 2. */
  decimals?: number;
  /** One-sentence text equivalent; shown under the chart and used as the SVG's accessible name. Required. */
  summary: string;
  /** Grow bars on mount. Default true. */
  animateOnMount?: boolean;
}

/** Tiny trend used inside cards. */
export interface SparklineProps {
  /** "bars" for a few periods (losses hang below zero); "line" for a running series. */
  kind: "bars" | "line";
  /** Values in order. */
  values: number[];
  /** Period labels under bars ("FY27"…), or [start, end] labels for a line. */
  labels: string[];
  /** Formats bar value labels; statements use brackets for negatives ("(45.5)"). */
  format?: (v: number) => string;
  /** Mark the last point as the risk point (e.g. cash-zero). */
  endInRisk?: boolean;
  /** Accessible name: every value in words. Required. */
  ariaLabel: string;
}

/** One part of a stacked total. */
export interface CostPart {
  /** Line name ("Land"). Long names may be abbreviated with a title ("IDC"). */
  label: string;
  /** Full name when `label` is an abbreviation ("Interest during construction"). */
  title?: string;
  /** Amount in the card's unit (95). */
  value: number;
}

/** Project-cost stacked bar with legend and total. */
export interface CostBreakdownProps {
  /** Card title ("Project cost"). */
  title: string;
  /** Unit ("৳ Cr"). */
  unit: string;
  /** Up to six parts, coloured c1–c6 in order. Order by importance, not size. */
  parts: CostPart[];
  /** Total label ("Total project cost"). The total is computed from the parts. */
  totalLabel: string;
  /** Formats the total ("৳420 Cr"). */
  formatTotal?: (sum: number) => string;
  /** Grow parts on mount. Default true. */
  animateOnMount?: boolean;
}
