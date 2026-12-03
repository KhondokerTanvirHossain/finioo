/**
 * Finioo Design System · AI & conversation group.
 * Contract for the future React implementation. Documentation only; not compiled.
 * CSS: src/css/30-ai.css (classes prefixed fn-<component>). Buttons, tags, deltas, key hints, the toolbar and tabs
 * come from the Actions group (actions.d.ts); rolling figures use src/js/roll.js.
 */

import type { ReactNode } from "react";
import type { DeltaProps } from "./actions";

/** The six states of the in-app glasses, one at a time. */
export type GlassesState = "idle" | "glance" | "thinking" | "listening" | "alert" | "done";

/** Who made a change: the founder by hand or in chat, the founder's own Claude over MCP, or Finioo on the founder's say-so. */
export type ChangeAuthor = "you" | "claude-mcp" | "finioo";

/** Language of a run of text. Bangla runs get lang="bn", Hind Siliguri and Bangla digits. */
export type MessageLang = "en" | "bn";

export interface GlassesProps {
  /** Current state. Pair it with a status word nearby (ChatHeader status, overlay status). Default "idle". */
  state?: GlassesState;
  /** Rendered width: "sm" 28px, "md" 46px (chat header, default), "lg" 88px, "orb" 104px (voice overlay), or a pixel number. */
  size?: "sm" | "md" | "lg" | "orb" | number;
  /** Accessible label when the glasses stand alone (e.g. "Finioo: Thinking…"). Omit when a status line is next to them; they are then aria-hidden. */
  label?: string;
  /** Replays the one-shot hop of "alert" and "done" when this key changes. */
  replayKey?: string | number;
}

export interface ChatMessageProps {
  /** Who speaks. "finioo" renders plain text with no bubble; "founder" renders the right-aligned bubble (radius 18 18 6 18). */
  from: "finioo" | "founder";
  /** The message as plain text or inline runs. Never raw HTML from a model. */
  children: ReactNode;
  /** Language of the message. "bn" switches to Hind Siliguri 15px/1.65; write Bangla digits in the text. Default "en". */
  lang?: MessageLang;
  /** ISO timestamp, shown as 10:42 in the meta line. Show on the first turn of a session and after a gap, not on every turn. */
  time?: string;
  /** A short meta note instead of or before the time (e.g. "Also in Bangla"). Always rendered in English at 11px. */
  meta?: string;
  /** One card in the slot under the text: ChangeCard, ProposedValueCard or a RecommendationCard list. */
  card?: ReactNode;
}

export interface ComposerProps {
  /** Current text. */
  value: string;
  /** Called on every edit. */
  onChange: (value: string) => void;
  /** Called on Enter or the send button with the trimmed text. Shift+Enter adds a line. */
  onSubmit: (value: string) => void;
  /** True while voice is being captured; shows the waveform and the Ember mic with its halo. */
  listening?: boolean;
  /** Pointer down or Space/Enter held on the mic, or ⌥ held anywhere. */
  onListenStart?: () => void;
  /** Release of the mic or ⌥. Sends the transcript for read-back. */
  onListenEnd?: () => void;
  /** Placeholder. Keep the default: "Ask Finioo… · hold ⌥ to speak". */
  placeholder?: string;
  /** Disables input and send (e.g. offline). */
  disabled?: boolean;
  /** Static docs only: draw the focus ring without real focus. */
  forceFocusRing?: boolean;
}

/** One before → after row of a change card. */
export interface ChangeRow {
  /** What changed, e.g. "Runway", "Cash-zero", "2 hires". */
  label: string;
  /** Value before the change, formatted, e.g. "7.2", "Apr". */
  before: string;
  /** Value after the change, formatted, e.g. "8.4", "Jun 2027". */
  after: string;
  /** Unit after the values, e.g. "mo". */
  unit?: string;
}

export interface ChangeCardProps {
  /** Title per state, e.g. { applied: "2 changes applied", undone: "2 changes undone" }. Cross-fades on toggle. */
  title: { applied: string; undone: string };
  /** Relative or DD/MM/YYYY time, e.g. "just now", "02/10/2026". */
  time: string;
  /** Who made the change; picks the icon and the "By …" wording. */
  by: ChangeAuthor;
  /** Where it came from, after the author, e.g. "in this chat", "from your own Claude", "you tapped Use 2.5%". */
  source?: string;
  /** The changed values in the order they matter. */
  rows: ChangeRow[];
  /** Foot note per state, e.g. { applied: "Nothing else was touched.", undone: "Hires are back in February." }. */
  note?: { applied: string; undone: string };
  /** True after Undo: rows fade to 0.5 and strike through, the button reads Redo. */
  undone?: boolean;
  /** Reverts the change and rolls every linked figure back. Bound to ⌘Z while this is the latest card. */
  onUndo?: () => void;
  /** Re-applies the change. Bound to ⇧⌘Z. */
  onRedo?: () => void;
}

export interface ProposedValueRange {
  /** Low end of the likely range, in the value's unit. */
  low: number;
  /** High end of the likely range. */
  high: number;
  /** Left end of the drawn scale (so the band sits inside the track). */
  scaleMin: number;
  /** Right end of the drawn scale. */
  scaleMax: number;
}

export interface ProposedValueCardProps {
  /** The input being proposed, e.g. "Monthly churn". */
  label: string;
  /** The proposed value as a number; shown in fig-proposed. */
  value: number;
  /** Formatted value if it needs more than toString (e.g. "2.5"). */
  valueText?: string;
  /** Unit beside the figure, e.g. "% / month". */
  unit: string;
  /** Likely range and the drawn scale; the card computes the band and dot positions. */
  range: ProposedValueRange;
  /** Where the value comes from, e.g. "SMB SaaS benchmark (example source)". Required: no source, no proposal. */
  source: string;
  /** Date the source was checked, DD/MM/YYYY. */
  checkedOn: string;
  /** "proposed" shows Use and Change; "accepted" shows "Using 2.5%…" with Undo. The AI-proposed tag stays in both. */
  state?: "proposed" | "accepted";
  /** Applies the value (ends in a ChangeCard). Button reads "Use {valueText}{unit symbol}". */
  onUse: () => void;
  /** Lets the founder give their own value (opens the composer with "My churn is about …"). */
  onChange: () => void;
  /** Reverts an accepted value. */
  onUndo?: () => void;
}

export interface RecommendationImpact {
  /** The computed figure, formatted, e.g. "4.8", "0.6", "58". */
  value: string;
  /** Currency sign set in the Bangla face, e.g. "৳". */
  currency?: string;
  /** Unit and what the figure means, e.g. "L cash brought forward", "mo short". */
  unit: string;
  /** Optional change, rendered with the Delta component, e.g. { direction: "up", value: "1.0 mo", tone: "pos", comparison: "runway" }. */
  delta?: DeltaProps;
}

export interface RecommendationCardProps {
  /** What to do, as an imperative sentence: "Start your raise by December." */
  title: string;
  /** Impact computed by the engine. Lead with it. */
  impact: RecommendationImpact;
  /** One line of why. */
  reason: string;
  /** The single action; also names the button: Apply, Simulate or See plan. */
  action: "apply" | "simulate" | "see-plan";
  /** True for the one best recommendation on the screen (Ember). Every other card is neutral. */
  primary?: boolean;
  /** "applied" hides the button and shows "Applied · Undo is in the chat". */
  state?: "default" | "applied";
  /** Runs the action. */
  onAction: () => void;
}

export interface RecommendationListItem {
  /** Imperative title. */
  title: string;
  /** One-line reason; may contain the impact inline (rendered in the figure face). */
  reason: ReactNode;
  /** Action and button label. */
  action: "apply" | "simulate" | "see-plan";
  /** Runs the action. */
  onAction: () => void;
  /** Applied state for this item. */
  applied?: boolean;
}

export interface RecommendationCardListProps {
  /** Up to three items, in priority order; numbered 1–3. */
  items: [RecommendationListItem, RecommendationListItem?, RecommendationListItem?];
  /** Index of the one item whose button is Ember. Default: the first "apply" item, else none. */
  primaryIndex?: number;
  /** Index of the selected item (ember-soft ground, aria-current). */
  selectedIndex?: number;
  /** Accessible name of the list, e.g. "Top recommendations". */
  label: string;
}

export interface ChatHeaderProps {
  /** Glasses state; also picks the default status line. */
  state: GlassesState;
  /** Overrides the default status ("Ready", "Looking at your numbers", "Thinking…", "Listening…", "Needs your attention", "Done"). ≤ 30 characters. */
  status?: string;
  /** Starts a new chat (⌘N). */
  onNewChat?: () => void;
}

export interface AppShellTab {
  /** Stable id, e.g. "home", "results". */
  id: string;
  /** Visible label: Home, Build, Results, Scenarios, Funding, Outputs, History. */
  label: string;
}

export interface AppShellProps {
  /** The chat column content: ChatHeader, messages and Composer. */
  chat: { header: ReactNode; messages: ReactNode; composer: ReactNode };
  /** Model name in the toolbar, e.g. "Clinic SaaS". */
  projectName: string;
  /** Optional tag beside the name, e.g. "Example model". */
  projectTag?: ReactNode;
  /** Panel tabs in order. */
  tabs: AppShellTab[];
  /** The selected tab; set by the conversation or by hand. */
  activeTab: string;
  /** Called when the founder picks a tab. */
  onTabChange: (id: string) => void;
  /** Toolbar tools on the right (search/⌘K, Share). */
  tools?: ReactNode;
  /** The panel content for the current topic. */
  view: ReactNode;
  /** Changes when the conversation moves to a new topic; re-mounts the view so it enters with the soft spring. */
  viewKey: string;
  /** Chat column width in px, 360–400. Default 372. */
  chatWidth?: number;
}

export interface EmptyStateProps {
  /** "No scenarios yet". */
  title: string;
  /** One sentence in Finioo's voice saying what will appear and how. */
  line: string;
  /** The one action. Name the result or quote a prompt: "Try “What if churn drops to 2%?”". */
  action: { label: string; onClick: () => void; primary?: boolean };
  /** "default" for a panel or tab (152px fox, title-2), "compact" inside a card (96px fox, headline). */
  variant?: "default" | "compact";
  /** Heading level for the title. Default 2. */
  headingLevel?: 2 | 3 | 4;
}

export interface VoiceReadback {
  /** The model field the amount goes into, e.g. "Cash today". */
  field: string;
  /** The amount as heard, e.g. "৳38.5 lakh". */
  heard: string;
  /** The parsed amount in the model's scale, e.g. "38,50,000" (lakh/crore) or "3.85M" (million). */
  parsed: string;
  /** Currency sign set in the Bangla face. Default "৳". */
  currency?: string;
  /** Bangla read-back line, e.g. "৩৮.৫ লাখ টাকা = ৳৩৮,৫০,০০০". */
  parsedBn?: string;
  /** Applies the parsed value (ends in a ChangeCard). Button reads "Use ৳38,50,000". */
  onUse: () => void;
  /** Starts listening again. Button reads "Say again". */
  onRetry: () => void;
}

export interface VoiceOverlayProps {
  /** True while the overlay is shown (⌥ held, or a long press on the mic, until read-back is resolved). */
  open: boolean;
  /** "listening" while ⌥ is held; "readback" after release when the speech contains an amount, date or percentage. */
  state: "listening" | "readback";
  /** Language of the transcript. "bn" renders Hind Siliguri at 19px with Bangla digits as spoken. */
  lang?: MessageLang;
  /** Words already recognised (fg). */
  finalText: string;
  /** Words still being recognised (fg-2). */
  interimText?: string;
  /** Read-back data; required when state is "readback". */
  readback?: VoiceReadback;
  /** Esc or a click on the scrim. Nothing is applied. */
  onCancel: () => void;
}
