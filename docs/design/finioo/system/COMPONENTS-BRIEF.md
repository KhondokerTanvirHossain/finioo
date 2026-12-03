# Design-system part 2: the components brief (for the builders)

You build part of the component library of the **Finioo Design System**. It is a claude.ai artifact of the "Design System" type, kept as files under `docs/design/finioo/system/project/`.

## Read first
- `project/README.md` (the brand book), `project/numbers.md`, `project/motion-and-sound.md`.
- `project/tokens.json` and `project/tokens.css`: use **only these tokens**. Never use literal colours, except `transparent`/`currentColor` inside your CSS rules.
- `src/css/00-base.css`: base rules (`.fn` root, `.fn-num` figures, `.fn-ic` icons, `.fn-glass` material, `--spring` curves).
- **Your visual source of truth: `../05-direction-b-plus.html`** (the locked direction, decision B10), with all five grafts on. Recreate its components faithfully: the exact paddings, radii, sizes, shadows and motion. Do not invent a new look. Tokens are named differently in the system (for example `--font` → `--font-sans`, `--font-fig` keeps its role, `--forest` → `--brand-forest`), so map them.
- The glasses mascot geometry and states are in `../03-brand-kit.html` (the `MM` markup). They appear without ears in the product.

## What you write

For each component `<Comp>`, a PascalCase ASCII identifier:
1. **`project/components/<Comp>/preview.html`**
   - Line 1 is exactly `<!-- @dsCard group="<Group>" height=<px> -->`.
   - Then a small complete HTML document. The frame preloads `tokens.css` and `bundle.css` and sets `<html data-theme="light">`. The viewer may switch it to dark.
   - Render ONE component in a few labelled states, inside `<div class="fn" ...>`.
   - Link Google Fonts in the head with exactly `https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Hind+Siliguri:wght@400;500;600&family=Instrument+Sans:wdth,wght@75..100,400..700&display=swap`.
   - Small inline `<script>` for interactions is fine: Undo rolling digits, the glasses state switching, ⌘K filtering, segmented thumb movement. Use no other external resources, no iframes, no `alert`. Use real Finioo example content from the brief (Clinic SaaS: runway 8.4 mo, MRR ৳1.56 L, churn 2.5% AI-proposed, DSCR 0.62…1.69, the income statement).
   - The preview must look right in light AND dark. Do not set `data-theme` yourself.
2. **`project/components/<Comp>/README.md`**: the guidelines.
   - The first sentence is the summary.
   - Then: when to use it, anatomy, variants and states, **what the consumer provides** (props and data), do and don't, accessibility (keyboard, ARIA, contrast), and the tokens it uses.
   - Keep it short and imperative.
3. **Your CSS** goes into ONE file `src/css/<NN>-<group>.css` (your group's file only). Every class is prefixed `fn-<comp>`. Use token variables only, and both themes must work through the tokens. It is concatenated into `project/components/bundle.css` later, so do NOT put component CSS inside the previews, apart from layout scaffolding for the preview itself (labels, grid of states) using `.pv-*` classes.
4. **Your types** go into ONE file `src/types/<group>.d.ts`: an exported `interface <Comp>Props` per component, with JSDoc on each prop. This is the contract for the future React implementation. It is documentation, not compiled.

## Rules
- Functional text ≥ 11px. Text contrast follows the token usage notes (`fg-3` only on surface/surface-2/pop). Ember is only a filled shape carrying `on-ember` text, or brand artwork.
- The focus ring is `--focus` (2px, offset 2px). Status always has a word or arrow, never colour alone.
- Respect `prefers-reduced-motion`.
- Do not touch any file outside your list. Do not publish. Do not edit `tokens.*`, `README.md`, `design-system.json`, the other groups' files, or `00-base.css`. If you need a base change, say so in your return.
- Test in a real browser if you can: start a local http server rooted at `docs/design/finioo/system/project/`, and write a temporary page that loads `tokens.css` plus your CSS and then your preview. Check light and dark (`data-theme="dark"`). Delete any temporary files, stop the server, and delete screenshots saved in the repo.

## Return
The list of files you wrote, plus a one-line summary per component, plus any base or token change you needed.
