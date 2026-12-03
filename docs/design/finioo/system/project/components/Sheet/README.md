# Sheet

The Share sheet drops from the toolbar to share a read-only link, show who opened it, and export the PDF or Excel pack.

## When to use
- For a short, focused task launched from the toolbar (Share). Use a popover for explanations and the CommandBar for commands.

## Anatomy
`.fn-sheet-scrim` + `.fn-sheet[role=dialog]` (460px, `surface`, square top, radius 14 at the bottom, `shadow-lg`, top at `--fn-sheet-top`, default 56px under the toolbar):
1. `.fn-sheet-title` + `.fn-sheet-lead`.
2. `.fn-sheet-section` × n, each with a `.fn-sheet-label` (and a `small` meta) and a `.fn-sheet-list` inset (`fill-2`, radius 10) of `.fn-sheet-row`s: 28px icon tile, title + sub, then a meta (`.fn-sheet-row-meta`) or a small button.
3. Link: `.fn-sheet-link` (mono URL), expiry, **Revoke**. Open log: who, what they opened, when (DD/MM/YYYY HH:MM). Export: Investor update (PDF), Bank pack (Excel), each with its own secondary button that goes busy while exporting.
4. `.fn-sheet-note`: "Prepared by [founder]. Finioo checks internal consistency, not the reasonableness of assumptions. Not audited."
5. `.fn-sheet-actions`: **Done** (secondary) and **Copy link** (primary).

## Variants and states
- Open: `.fn-sheet--open` on the sheet and `.fn-sheet-scrim--open` on the scrim. Drops 24px with `--spring` over `duration-spring`; closes with a 0.35s ease.
- Example models: say "Example models are watermarked" in the lead.

## What the consumer provides
`open`, `onClose`, `modelName`, `link` (`url`, `expiresOn`), `openLog` (`who`, `detail`, `at`), `exports` (`id`, `title`, `detail`, `format`, `busy`), `preparedBy`, `onCopyLink`, `onRevoke`, `onExport(id)`. See `SheetProps`.

## Do and don't
- Do end with a Toast: "Shared · link copied".
- Do always show the "Not audited" note on anything that leaves Finioo.
- Don't nest a second sheet or put a card inside the inset list.
- Don't hide the open log; founders need to see who read the pack.

## Accessibility
- `role="dialog"`, `aria-modal="true"`, `aria-labelledby` the title. Move focus to **Copy link** on open, trap Tab inside, close on esc or a scrim click, and return focus to Share.
- Row text uses `fg` and `fg-2` on `fill-2` over `surface`.

## Tokens
`surface`, `scrim`, `fg`, `fg-2`, `sep`, `fill`, `fill-2`, `font-sans`, `font-display`, `font-mono`, `space-4`, `space-6`, `space-8`, `space-10`, `space-12`, `space-14`, `space-16`, `radius-7`, `radius-10`, `radius-14`, `shadow-lg`, `duration-spring`, `ease-spring`. Springs run on the base `--spring` curve, built from `ease-spring`. Composes Button; see its token list.
