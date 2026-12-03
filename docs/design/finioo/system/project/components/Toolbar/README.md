# Toolbar

The panel toolbar names the model and holds the panel's navigation and global actions, in frosted toolbar material that the content scrolls under.

## When to use
- Once, at the top of the right panel. The chat column has its own header.

## Anatomy
`.fn-toolbar.fn-glass` (56px, `toolbar` material, 20px blur, 0.5px `sep` bottom hairline)
1. `.fn-toolbar-title`: `.fn-toolbar-name` (600 13.5px, truncates) + a neutral Tag ("Example model", "Draft").
2. Tabs.
3. `.fn-toolbar-actions`: search IconButton (plain, ⌘K hint) and a ghost **Share** Button.

## Variants and states
- Example model: neutral Tag "Example model". Draft: neutral Tag "Draft". Real, saved models: no tag.
- Under `prefers-reduced-transparency`, the material falls back to `toolbar-solid` (from `.fn-glass`).
- Position it yourself: `position: sticky; top: 0` or absolute over a scrolling panel.

## What the consumer provides
`modelName`, `status` (`example` | `draft` | none), `tabs` + `activeTab` + `onTabChange`, `onSearch` (opens the CommandBar), `onShare` (opens the Sheet). See `ToolbarProps`.

## Do and don't
- Do let the model name truncate before anything else; keep the full name in `title`.
- Do keep Share a ghost button: the screen's one Ember belongs to the content.
- Don't add more actions; route them through ⌘K.
- Don't put a border on the sides or a shadow; the hairline and the blur separate it.

## Accessibility
- Use `<header>`; tabs and buttons follow their own rules. Tab order: name (if interactive), tabs, search, Share.
- Contrast holds on `toolbar-solid`: `fg` for the name, `fg-2` for the tag.

## Tokens
`toolbar`, `toolbar-solid`, `fg`, `sep`, `font-sans`, `space-4`, `space-8`, `space-12`, `space-14`. Composes Tabs, IconButton, Button, Tag and KeyHint; see their token lists.
