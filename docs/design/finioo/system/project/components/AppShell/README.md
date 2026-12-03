# AppShell

The AppShell is Finioo's whole-window layout: the chat column on the left (frosted material) and the panel on the right (canvas) with its toolbar, where the conversation decides what the panel shows.

## When to use
- Every signed-in, desktop screen. Design at 1280×800 and up. The phone layout is designed separately, not scaled.

## Anatomy
- `.fn-appshell`: a two-column grid, chat column `--fn-appshell-chat` (default 372px; 360–400px) + panel.
- `.fn-appshell-chat.fn-glass` (material, 40px blur): `ChatHeader` (absolute, top), `.fn-appshell-msgs` (scrolls under the header and composer; padding 76 18 112), `Composer` (absolute, 12px from the edges).
- `.fn-appshell-panel` (canvas): a Toolbar (`header.fn-toolbar.fn-glass`, pinned to the top) holding the model name and a neutral Tag, the Tabs (`.fn-tabs.fn-segmented.fn-segmented--sm`: Home · Build · Results · Scenarios · Funding · Outputs · History) and the actions (plain IconButton for search with its ⌘K KeyHint, ghost **Share** Button); then `.fn-appshell-content` (padding 76 28 28) holding one `.fn-appshell-view`.

## Variants and states
- **The conversation decides the canvas:** when a turn is about a number, a scenario or a statement, swap the panel view and select the matching tab. Wrap the new content in a fresh `.fn-appshell-view` so it enters with the soft spring.
- While Finioo works on a turn, the ChatHeader shows `thinking`; when the view lands it returns to `glance`.
- Tabs still work by hand: picking a tab changes the panel, and the chat may follow.

## What the consumer provides
- `chat`: the ChatHeader, messages and Composer.
- `project` (model name, optional tag), `tabs` with the `activeTab`, `onTabChange`, `tools`.
- `view`: the panel content for the current topic (cards from the Data group), plus a `key` that changes when the topic changes.
- Optional `chatWidth`.

## Do and don't
- Do keep one hero number and one Ember action on each panel view.
- Do keep the panel's content in sync with the last answer; never leave a stale view beside a new answer.
- Don't put chrome inside the content area; titles and controls of a view are part of the view.
- Don't collapse the chat on desktop to make room. Narrow the panel content instead.

## Accessibility
- Landmarks: the chat is an `<aside aria-label="Chat with Finioo">`, the panel is `<main>`.
- Tabs follow the tabs pattern: `role="tablist"`, `role="tab"` with `aria-selected`, roving `tabindex`, ←/→ to move; the content is the `tabpanel`.
- When the conversation changes the view, do not move focus; announce the change through the chat's live region.
- Under reduced transparency the material and toolbars use their `-solid` fallbacks; under reduced motion views switch without the spring.

## Tokens
`page`, `canvas`, `material`, `material-solid`, `fg`, `sep`, `fill-press`, `space-12`, `space-18`, `duration-spring`, `ease-spring-soft`. Springs run on the base `--spring-soft` curve, built from `ease-spring-soft`. Composes ChatHeader, ChatMessage, Composer, Toolbar, Tabs, IconButton, Button, Tag and KeyHint; see their token lists.
