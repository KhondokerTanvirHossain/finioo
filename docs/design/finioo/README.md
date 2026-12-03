# Finioo design: reference index

This file is the starting point for everything about how Finioo looks and feels. It lists the decisions so far, the live pages, the files, and where we are in the design process.

- **Last updated:** 2026-10-21
- **Product context:** [`docs/v1-discovery/FINIO_V1_PRODUCT_UNDERSTANDING.md`](../../v1-discovery/FINIO_V1_PRODUCT_UNDERSTANDING.md), with its decisions in [`docs/v1-discovery/DECISIONS.md`](../../v1-discovery/DECISIONS.md)
- **Designer:** the founder's wife, a graphic designer, owns the brand artwork. Claude's job is to turn her work into a system: vector files, dark versions, motion, and how it is used in the UI.

## Design decisions

| # | Decision | Status | Date |
|---|---|---|---|
| B1 | Finioo has its **own look, completely separate from Medioo**. Medioo is for everyone, so it is warm and colourful. Finioo is for smart, tech-savvy founders who are comfortable with numbers, so it wins on aesthetics rather than colourful visibility. | Decided | 2026-10-21 |
| B2 | **Product feel:** modern, minimal, Apple-like. Specifically: <br>• Mostly neutral, with one accent. <br>• Numbers are the heroes: tabular figures, with digits that roll when a value changes. <br>• Dark mode is first-class. <br>• Power-user controls: shortcuts, ⌘K, hold ⌥ to speak. <br>• Subtle sounds and purposeful spring motion. <br>• Voice-driven. | Decided | 2026-10-21 |
| B3 | **Brand concept (designer):** a fox wearing round glasses: clever, and good with numbers. In the wordmark "Finioo", the final **"oo" are the fox's eyes behind glasses**, joined by an orange bridge and topped with fox ears. | Decided | 2026-10-21 |
| B4 | **Fox orange = Ember `#F08223`**. The designer's board orange `#F7931E` was nearly identical to Bitcoin's `#F7931A`. | **Locked** | 2026-10-21 |
| B5 | **Palette** (from the designer's board): <br>• Forest green `#1F4D3A` <br>• Ember `#F08223` <br>• Sage `#A7C4A0` <br>• Cream `#FFFAF2` <br>• Sand `#F1E9DA` <br>• Night `#0F1714` (added by Claude for dark mode) | Decided; Night proposed | 2026-10-21 |
| B6 | **How the brand appears:** <br>• Inside the product, the fox shows up only as **the glasses**, animated beside the chat, with six states: idle, glance, thinking, listening, alert, done. <br>• The **full illustrated fox** is reserved for welcome, onboarding, empty states, milestones and marketing. <br>• Orange is used for shapes only, never for small text. | Proposed; founder to confirm | 2026-10-21 |
| B7 | **App icon:** the designer's fox head on forest green. There is a night version for dark mode, and a simplified favicon for 16–48 px. | Proposed (follows the designer's board) | 2026-10-21 |
| B8 | **Tagline.** The board says "Smart finance for a brighter you", which reads like a consumer budgeting app. Alternatives are on the brand-kit page. | **Open** | — |
| B9 | **Design direction: B, "Apple calm"** (light-first, native-Mac feel; cards separate content; spring motion). **Why, in the founder's words:** B is the most usable. The full Apple aesthetic and the cards separate everything nicely, so it is more readable and user-friendly; it is less contrasty but more readable and easier on the eye. C is the most striking (fonts, animations) but hard to use and possibly impractical. A is balanced and elegant, and its high-contrast, focused numbers are good. | Decided | 2026-10-21 |
| B10 | **Final direction: "B Plus"**, which is B (Apple calm) with all five borrowed ideas:
  1. Focused high-contrast key figures (from A).
  2. One hero number per screen, inside a card (from C).
  3. A condensed figure font for numbers only: Instrument Sans at 78–86% width, with the Bangla digits and ৳ falling back to the next font (from C).
  4. Count-up and draw-in motion when a screen opens, with B's spring for Undo (from C).
  5. A ⌘K Spotlight-style command bar, with key hints shown on hover only (from A).

  The reference page is [`05-direction-b-plus.html`](05-direction-b-plus.html). | **Locked** | 2026-10-21 |

## Live pages (claude.ai artifacts)

| Page | Link | Source in repo | Status |
|---|---|---|---|
| **Brand kit, v0.4** (the current reference) | https://claude.ai/artifact/WwdvP9wnMWJceAwkMH1ScD | [`03-brand-kit.html`](03-brand-kit.html) | **Current** |
| **Finioo Design System** (step 4: the source of truth for building) | https://claude.ai/artifact/YFAEKfrCXd5Wg2Tr9EtfZh | [`system/project/`](system/project/), with tokens from [`system/build_tokens.py`](system/build_tokens.py) | Part 1 (foundations) and part 2 (31 components) published |
| **Direction B Plus**: B with five borrowed ideas, each switchable | https://claude.ai/artifact/M5fL5tQJAm7n69t1EP6Ept | [`05-direction-b-plus.html`](05-direction-b-plus.html) | **Locked: the reference for the design system** (B10) |
| Direction A: Pro tool (step 3) | https://claude.ai/artifact/HSq5ugWpxCqjEDpKSb7hge | [`04-direction-a-pro-tool.html`](04-direction-a-pro-tool.html) | Not chosen; ideas may be grafted |
| Direction B: Apple calm (step 3) | https://claude.ai/artifact/Y7U2KuDYMKtgLr4qZDuAFN | [`04-direction-b-apple-calm.html`](04-direction-b-apple-calm.html) | **Chosen** (B9) |
| Direction C: Numbers on stage (step 3) | https://claude.ai/artifact/MsW4oQdEiV16ocHJmd77w8 | [`04-direction-c-numbers-on-stage.html`](04-direction-c-numbers-on-stage.html) | Not chosen; ideas may be grafted |
| Brand round 2: Claude's first fox system | https://claude.ai/artifact/HtUhmRGyGSdDaQtbq2uQnW | [`02-brand-fox.html`](02-brand-fox.html) | Superseded by 03 |
| Brand round 1: four "oo" ideas | https://claude.ai/artifact/3aYVJ2hgCbBG9559jic3kD | [`01-logo-concepts.html`](01-logo-concepts.html) | Superseded; idea C (eyes) evolved into the fox |
| Medioo Desktop (sibling product, for reference only) | https://claude.ai/artifact/58dhF1LYuiTsNmeXoH5hpS | `~/Documents/projects/github/elioo-health` | Reference |
| Medioo Prototype, iPhone (reference only) | https://claude.ai/artifact/JEj9jQdaBeREJz3sX7DpbY | same | Reference |

The artifacts are private. To show them to someone, share them from each page's Share menu.

## Files

| Path | What it is |
|---|---|
| [`source/`](source/) | The designer's original files from 2026-10-21: sheets, brand board, wordmark, full-body mascot, app icon, fox head. **These are the reference.** |
| [`brand/finioo-wordmark.svg`](brand/finioo-wordmark.svg), [`-night`](brand/finioo-wordmark-night.svg) | Primary wordmark, on light and on dark |
| [`brand/finioo-wordmark-compact.svg`](brand/finioo-wordmark-compact.svg), [`-night`](brand/finioo-wordmark-compact-night.svg) | Wordmark without ears, for tight spaces |
| [`brand/finioo-fox-head.svg`](brand/finioo-fox-head.svg) | Standalone fox head |
| [`brand/finioo-app-icon.svg`](brand/finioo-app-icon.svg), [`-night`](brand/finioo-app-icon-night.svg) | App icon |
| [`brand/finioo-favicon.svg`](brand/finioo-favicon.svg) | Simplified icon for 16–48 px |
| [`brand/mascot-full-body.jpg`](brand/mascot-full-body.jpg) | Web copy of the designer's full-body fox |
| [`brand/build.py`](brand/build.py) | Re-exports every SVG from the symbols in `03-brand-kit.html`: `python3 brand/build.py` |

**One source of truth.** The artwork lives as `<symbol>`s in `03-brand-kit.html`. To change the logo, edit the symbols there, republish the page, then run `build.py`.

**Caveat.** The SVGs are Claude's vector redraw of the designer's images, traced by eye. The designer should compare them with her originals, including ear angles, cheek points, lens size, pupil position and letter weights, before the files are treated as final.

## Waiting on the designer

1. Review the vector redraw against her originals and mark anything that drifted.
2. Choose the tagline (B8).
3. Deliver the full-body poses as SVG, one file per pose:
   - waving hello
   - thinking, paw on chin
   - pointing at a chart
   - celebrating
   - listening with headphones
   - the existing pose: adjusting glasses, holding a tablet

## Design process and where we are

The process is adapted from IntelliDrugs and Medioo; see [`docs/v1-discovery/research/design-process-lessons.md`](../../v1-discovery/research/design-process-lessons.md). Each step is approved before the next one starts.

1. **Brand basics** (personality, logo, icon, mascot, palette). ✅ Mostly done; open items above.
2. **Design principles.** ✅ Approved on 2026-10-21; see [`PRINCIPLES.md`](PRINCIPLES.md).
3. **Three directions** drawn on the same real screens with real founder numbers:
   - first-run chat with the model building beside it
   - the return-visit home
   - a hospital DSCR view
   - a financial-statement table

   Pick one and record why. ✅ Direction B chosen on 2026-10-21 (B9).
4. **Design system:** ✅ Published as the [Finioo Design System](https://claude.ai/artifact/YFAEKfrCXd5Wg2Tr9EtfZh): foundations plus 31 components, each with a live preview, guidelines and types. Rebuild the stylesheet with `system/assemble.py`.
   - tokens for light and dark
   - Bangla and English type with tabular numbers and lakh/crore formatting
   - density for data tables
   - chart palette
   - every component in every state, including the AI components: change card with Undo, proposed value with its source, recommendation card, voice overlay
   - motion and sound
5. **Experience canvas:** ⏭ Next. the information architecture and every screen and state, for both personas, on desktop and phone.
6. **Clickable prototypes** for desktop and phone.
7. **Spec:** three independent reviews, then a lean v2 with a decision table.
8. **Tokens and design tests in the repo,** then development.

UI decisions already agreed in the brainstorm:
- Layout like Claude's: **chat on the left; on the right, a panel that opens whatever the conversation is about**, with tabs for direct access.
- The **first screen is a chat** asking "Tell me about your business", with the model building itself live on the right.
- The **return-visit home** shows what changed, the key numbers with arrows showing which way each moved, and the top 3 recommendations, each with an Apply button.
