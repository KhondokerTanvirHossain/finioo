/**
 * Finioo Design System · Actions & navigation.
 * Contract for the future React implementation. Documentation, not compiled.
 * Styles: src/css/10-actions.css (classes prefixed fn-<comp>).
 */

import type { ReactNode } from "react";

/** A line icon from the Finioo set (24-unit grid, 1.8 stroke, currentColor). */
export type IconName =
  | "undo" | "share" | "search" | "mic" | "up" | "x" | "check" | "info" | "flask" | "arrow"
  | "chat" | "link" | "eye" | "doc" | "grid" | "range" | (string & {});

/** Shortcut text as shown to the founder, e.g. "⌘K", "⌘Z", "G then B", "hold ⌥", "esc". Use Ctrl instead of ⌘ off macOS. */
export type ShortcutLabel = string;

// ---------------------------------------------------------------------------
// Button
// ---------------------------------------------------------------------------
export interface ButtonProps {
  /** Visible label in sentence case. Names the result: "Use 2.5%", "Apply", "Simulate", "Undo", "Share". Never "OK" or "Submit". */
  children: ReactNode;
  /** `primary` is the ONE main action per screen (Ember fill, on-ember text). `secondary` is the default fill. `ghost` for toolbars and dense rows. */
  variant?: "primary" | "secondary" | "ghost";
  /** Height 24 / 28 / 32px. Default `md`. */
  size?: "sm" | "md" | "lg";
  /** Leading line icon. Replaced by the spinner while `busy`. */
  icon?: IconName;
  /** Shortcut shown in a KeyHint on hover or keyboard focus only, also set as `aria-keyshortcuts`. */
  shortcut?: ShortcutLabel;
  /** Machine form of the shortcut for `aria-keyshortcuts`, e.g. "Meta+Z". Defaults to a conversion of `shortcut`. */
  ariaKeyShortcuts?: string;
  /** Makes the button a toggle and sets `aria-pressed`. */
  pressed?: boolean;
  /** Work in progress: shows the spinner, sets `aria-busy`, ignores presses. Change the label to the work ("Exporting…"). */
  busy?: boolean;
  /** Disabled look (fill-2, fg-3, no shadow). Rendered as `aria-disabled` so it stays focusable and can explain itself. */
  disabled?: boolean;
  /** Why the button is disabled, shown as a tooltip ("Example has yearly figures only"). */
  disabledReason?: string;
  /** Called on click, Enter or Space. Not called while busy or disabled. */
  onPress?: () => void;
  /** Native button type. Default "button". */
  type?: "button" | "submit";
}

// ---------------------------------------------------------------------------
// IconButton
// ---------------------------------------------------------------------------
export interface IconButtonProps {
  /** The glyph. */
  icon: IconName;
  /** Accessible name, required: "Search or ask", "Hold to speak", "Send", "Close". */
  label: string;
  /** `fill` is the round composer button (default); `plain` is the transparent toolbar button. */
  variant?: "fill" | "plain";
  /** 30px (`md`, default) or 24px (`sm`). */
  size?: "sm" | "md";
  /** `primary` turns the button Ember (send, once there is text). Counts as the screen's one Ember in its region. */
  tone?: "neutral" | "primary";
  /** Toggle state, sets `aria-pressed`. */
  pressed?: boolean;
  /** Mic only: Ember fill and a pulsing Ember ring while the founder holds the button or ⌥. Implies `pressed`. */
  listening?: boolean;
  /** Shortcut shown in a KeyHint on hover or keyboard focus ("⌘K", "hold ⌥"). */
  shortcut?: ShortcutLabel;
  /** Disabled look; rendered as `aria-disabled`. */
  disabled?: boolean;
  /** Click, Enter or Space. */
  onPress?: () => void;
  /** Mic: pointer down, Space/Enter down, or ⌥ down. */
  onHoldStart?: () => void;
  /** Mic: pointer up/leave/cancel, key up, or window blur. */
  onHoldEnd?: () => void;
}

// ---------------------------------------------------------------------------
// SegmentedControl
// ---------------------------------------------------------------------------
export interface SegmentedOption<V extends string = string> {
  /** Value reported to `onChange`. */
  value: V;
  /** Visible label ("Monthly", "lakh/crore", "৳"). */
  label: ReactNode;
  /** Accessible name when the label is a symbol ("Taka" for ৳, "US dollar" for $). */
  ariaLabel?: string;
  /** Language of the label; use "bn" for ৳ and Bangla words so the Bangla face is used. */
  lang?: string;
  /** Cannot be chosen; skipped by the arrow keys. */
  disabled?: boolean;
  /** Tooltip explaining why the option is disabled. */
  disabledReason?: string;
}

export interface SegmentedControlProps<V extends string = string> {
  /** Two to five mutually exclusive options. */
  options: SegmentedOption<V>[];
  /** Selected value. The thumb springs to it on change and is placed without animation on mount and resize. */
  value: V;
  /** Called with the new value on click or arrow key. */
  onChange: (value: V) => void;
  /** Accessible name of the group ("Period", "Currency", "Number format"). */
  label: string;
  /** Item height 28px (`md`, default) or 24px (`sm`). */
  size?: "sm" | "md";
  /** Whole control unavailable (opacity 0.45). */
  disabled?: boolean;
}

// ---------------------------------------------------------------------------
// Tabs
// ---------------------------------------------------------------------------
export type PanelTabId = "home" | "build" | "results" | "scenarios" | "funding" | "outputs" | "history";

export interface TabItem<T extends string = PanelTabId> {
  /** Stable id; also used for the tab's element id. */
  id: T;
  /** One word, sentence case. */
  label: string;
  /** Second key of the "G then …" chord: H, B, R, S, F, O, Y by default. */
  key: string;
}

export interface TabsProps<T extends string = PanelTabId> {
  /** The panel tabs in order: Home · Build · Results · Scenarios · Funding · Outputs · History. */
  tabs: TabItem<T>[];
  /** Active tab. */
  value: T;
  /** Called on click, ← →, Home, End, or the G-then-key chord. */
  onChange: (id: T) => void;
  /** Accessible name of the tablist. Default "Model tabs". */
  label?: string;
  /** id of the tabpanel the tabs control (`aria-controls`). */
  panelId: string;
  /** Listen for G then a key anywhere outside text fields. Default true. */
  chordShortcuts?: boolean;
}

// ---------------------------------------------------------------------------
// Toolbar
// ---------------------------------------------------------------------------
export interface ToolbarProps {
  /** Model name; truncates first when space runs out. Full name goes in `title`. */
  modelName: string;
  /** Neutral tag after the name. `example` → "Example model", `draft` → "Draft". Omit for a saved real model. */
  status?: "example" | "draft";
  /** Panel tabs (see TabsProps). */
  tabs: TabItem[];
  /** Active tab. */
  activeTab: PanelTabId;
  /** Tab change. */
  onTabChange: (id: PanelTabId) => void;
  /** id of the panel the tabs control. */
  panelId: string;
  /** Opens the CommandBar (search button and ⌘K). */
  onSearch: () => void;
  /** Opens the Share Sheet. */
  onShare: () => void;
  /** Whether the Share sheet is open (sets `aria-expanded` on Share). */
  shareOpen?: boolean;
}

// ---------------------------------------------------------------------------
// CommandBar (⌘K)
// ---------------------------------------------------------------------------
export type CommandGroup = "Simulate" | "Go to" | "Explain" | "Undo" | "Do" | "View" | (string & {});

export interface Command {
  /** Stable id passed to `onRun`. */
  id: string;
  /** Group heading; groups render in the order they first appear. */
  group: CommandGroup;
  /** Result-first title: "Simulate: churn 2.0%", "Go to Funding", "Undo last change". */
  title: string;
  /** One line of impact or context: "Moves the 2 hires back to February". */
  subtitle?: string;
  /** Icon in the 28px tile. */
  icon: IconName;
  /** Extra search words; every typed word must match the title or these. */
  keywords?: string;
  /** Keys shown on the selected row, e.g. ["⌘", "Z"] or ["G", "F"]. Defaults to ["↵"]. */
  keys?: string[];
}

export interface CommandBarProps {
  /** Open state; opening focuses the input and clears the query. */
  open: boolean;
  /** Close on esc, a scrim click, or after a run. Return focus to the opener. */
  onClose: () => void;
  /** All commands; the bar filters them. */
  commands: Command[];
  /** Run a command by id (↵ or click). Close first, then confirm with a Toast or change card. */
  onRun: (id: string) => void;
  /** The "Ask Finioo: …" fallback row (last row whenever there is a query; ⌘↵ runs it directly). Sends the text to the chat. */
  onAsk: (query: string) => void;
  /** Input placeholder. Default "Search, run a command, or ask Finioo". */
  placeholder?: string;
  /** Distance from the top of the layer. Default 112px. */
  top?: number;
}

// ---------------------------------------------------------------------------
// Sheet (Share)
// ---------------------------------------------------------------------------
export interface ShareOpenEntry {
  /** Who opened it: "Tahmid Hasan · Padma Angels". */
  who: string;
  /** What they did: "Opened twice · read Results and Funding". */
  detail: string;
  /** When, DD/MM/YYYY HH:MM in the founder's time zone. */
  at: string;
}

export interface ShareExport {
  /** Stable id passed to `onExport`. */
  id: string;
  /** "Investor update", "Bank pack". */
  title: string;
  /** Format and contents: "PDF · KPIs, runway, what changed". */
  detail: string;
  /** File format, also used for the icon and the button label ("Export PDF"). */
  format: "pdf" | "excel";
  /** Export in progress: the button shows the spinner and "Exporting…". */
  busy?: boolean;
}

export interface SheetProps {
  /** Open state. Focus moves to Copy link; Tab is trapped; esc and the scrim close it. */
  open: boolean;
  /** Close and return focus to the Share button. */
  onClose: () => void;
  /** Title: "Share {modelName}". */
  modelName: string;
  /** Lead line, e.g. "A read-only link to snapshot v12 of 21/10/2026. Example models are watermarked." */
  lead?: string;
  /** The read-only link. */
  link: { url: string; /** DD/MM/YYYY */ expiresOn?: string };
  /** Open log, newest first. */
  openLog: ShareOpenEntry[];
  /** Export rows. */
  exports: ShareExport[];
  /** Founder's name for the disclaimer: "Prepared by {preparedBy}. Finioo checks internal consistency, not the reasonableness of assumptions. Not audited." */
  preparedBy: string;
  /** Primary action. Follow with the Toast "Shared · link copied". */
  onCopyLink: () => void;
  /** Revoke the link. */
  onRevoke?: () => void;
  /** Start an export. */
  onExport: (id: string) => void;
}

// ---------------------------------------------------------------------------
// Tag
// ---------------------------------------------------------------------------
export interface TagProps {
  /**
   * Certainty (numbers.md): `actual` solid outline · `forecast` dotted outline · `estimate` dashed outline ·
   * `ai` ember-soft ground with the glasses glyph. `neutral` labels the model: "Example model", "Draft".
   */
  kind: "actual" | "forecast" | "estimate" | "ai" | "neutral";
  /** Text. Fixed for certainty kinds (Actual, Forecast, Estimate, AI-proposed); free for `neutral`. */
  label?: string;
  /** 20px (`md`, default) or 18px (`sm`, inline in KPI lines). */
  size?: "sm" | "md";
}

// ---------------------------------------------------------------------------
// Delta
// ---------------------------------------------------------------------------
export interface DeltaProps {
  /** Direction of the number: ▲ up, ▼ down, — flat. Independent of whether it is good. */
  direction: "up" | "down" | "flat";
  /** The change, already formatted to the right precision: "0.6", "8%", "1.5 pts", "0.63". Ignored when flat. */
  value?: string;
  /** Meaning: `pos` good, `caution` warning, `risk` real failure only, `flat` no change. Always paired with the arrow and the word. */
  tone: "pos" | "caution" | "risk" | "flat";
  /** What it is compared with: "vs last visit", "vs plan 2.0%", "below the bank's 1.25 minimum". Required. */
  comparison: string;
  /** 12.5px (`sm`, default, KPI sub-lines) or 13.5px (`md`). */
  size?: "sm" | "md";
  /** Roll the digits when `value` changes (spring; off under reduced motion). Default true. */
  roll?: boolean;
}

// ---------------------------------------------------------------------------
// Toast
// ---------------------------------------------------------------------------
export interface ToastProps {
  /** Short result text: "Shared · link copied", "Preview: simulation coming". No exclamation marks. */
  message: string;
  /** Leading icon in fg-2. Default "check". */
  icon?: "check" | "info" | "undo";
  /** Optional single action, normally Undo. Shown as a pill button inside the toast. */
  action?: {
    /** "Undo". */
    label: string;
    /** Runs the action; the toast then confirms ("Undone · hires back in February"). */
    onAction: () => void;
    /** Shortcut, "⌘Z"; works while the toast is visible. */
    shortcut?: ShortcutLabel;
  };
  /** Visible time in ms. Default 2400, or 6000 with an action. Paused while hovered or focused. */
  duration?: number;
  /** Visible state; one toast at a time per region. */
  open: boolean;
  /** Called when the timer ends. */
  onDismiss: () => void;
}

// ---------------------------------------------------------------------------
// KeyHint
// ---------------------------------------------------------------------------
export interface KeyHintProps {
  /** The keys: "⌘K", "⌘Z", "G then B", "hold ⌥", "esc". */
  keys: ShortcutLabel;
  /** `floating` (default) appears only while its host is hovered or keyboard-focused; `inline` is a static keycap. */
  variant?: "floating" | "inline";
  /** Floating only: `corner` straddles the host's top-right corner (default); `below` centres it under the host (tabs). */
  placement?: "corner" | "below";
  /** Floating only: force visible (script-controlled hosts, documentation). */
  shown?: boolean;
}
