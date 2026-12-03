# Design-process lessons from IntelliDrugs and Medioo (input for Finioo)

Written 2026-10-21 from a read-only study of two sibling projects:
- IntelliDrugs: `~/Documents/000_office/umr/gitlab/ddinter2`
- Medioo: `~/Documents/projects/github/elioo-health`. This is the current copy; the copy under `000_office/umr/github/` is stale.

Live prototypes: [Medioo Desktop](https://claude.ai/artifact/58dhF1LYuiTsNmeXoH5hpS) and [Medioo Prototype (iPhone)](https://claude.ai/artifact/JEj9jQdaBeREJz3sX7DpbY).

## What each project did

### IntelliDrugs (12–20 Oct 2026)
1. **Three named directions**, all drawn on the same screens: A Clinical Calm, B Material Precision, C Focused Review. A was chosen, but **no reason was written down**.
2. **Design system 1.0 board**, which grafted the best ideas from B and C onto A:
   - tokens
   - computed contrast tables for 126 text-on-surface pairs
   - a state vocabulary: one mark, one meaning
   - 20 components in every state
   - do/don't examples
3. **Per-surface prototypes**, then a UX spec of 3.7k lines with board-errata and new-copy tables and decisions D1–D73.
4. **Phased build plans.** These came to about 4 MB, which was too heavy.
5. **Enforcement:**
   - `tokens.test.ts` checks the hash of the tokens file, the contrast matrix, and that the dark-mode blocks are identical.
   - stylelint bans colour literals.
   - A test bans inline styles.
   - A test checks that each mark is used for only one meaning.
   - axe runs in light, dark and forced colours, and Lighthouse budgets are checked.

### Medioo (18 Sep – 21 Oct 2026, still in progress)
1. **The palette was redone twice in one day**, before the brand assets existed. It ended up derived from the Mio mascot.
2. **A user-test shock** ("looks basic") led to a seven-track deep dive.
3. **A first spec**, then **three independent reviews** (safety, UX/accessibility/Bangladesh, feasibility), then **a second spec** with a decision table D1–D40, approved by the PO.
4. **Two claude.ai artifacts:**
   - an Experience canvas: 22 screens and 40 boards;
   - a Design System: brand book, tokens v3 in light and dark, 25 components.
   - The tokens JSON was copied into the repo.
5. **Interactive high-fidelity prototypes**: the desktop and iPhone pages above, built in Apple HIG / Messages style with real Bangla copy, sounds, voice, the mascot, and light/dark.
6. **Build:**
   - move-only refactors first, splitting CSS and copy into parts;
   - then tokens and tests;
   - then one screen per PR, each with a "try it on the phone" step.
7. **Enforcement:** tests read what the server actually serves and what pages actually render.
   - Contrast: 4.5:1 for text and 3:1 for focus rings and outlines, in both themes.
   - Bangla text at least 14 px, with line height at least 1.5.
   - Tap targets at least 48 px.
   - Font coverage of every code point in the copy.
   - A first-load size budget.
   - A content security policy with no inline code.
   - The same keys in Bangla and English.
   - A banned-words list that can only shrink.

## Lessons for Finioo

1. Get the brand assets (logo, wordmark) as **vector/SVG before choosing colours**. Medioo's bitmap wordmark failed dark-mode contrast.
2. **Write down why** each direction, colour and font was chosen.
3. Build boards and prototypes on **real data**. IntelliDrugs' boards broke real rules and needed 17 corrections.
4. **Independent reviews before the PO sees the spec.**
5. Put the **phone-width, tap-target, contrast and font-shipping checks in the first foundation step**. In both projects these fixes leaked into later phases.
6. **Split CSS, copy and components into parts from day one.** Single files blocked parallel work.
7. **Keep design sources in the repo.** Medioo's canvas, kit and logos still live outside it.
8. Keep specs lean. Rewrite them rather than piling on amendments.
9. **Finioo is desktop-first.** It is chat plus a large artifact/model panel. It needs density, wide-layout and data-table tokens (numbers, grids, charts) that neither project has.

## Directly reusable
- The process template: directions → design-system board → interactive prototypes → spec with a decision table → tokens in the repo → phased build.
- The token architecture: role names, dark mode written twice with an equality test, theme in a cookie, state-layer opacities.
- The enforcement test suites from both projects.
- The Noto Sans + Noto Sans Bengali font stack, built reproducibly with a `unicode-range` split by script.
- Patterns:
  - the Undo toast with a countdown, which fits AI-applied changes;
  - source labels ("From …"), which become "AI-proposed · source";
  - copy in parts with a named copy owner;
  - Bangla/English parity tests.
