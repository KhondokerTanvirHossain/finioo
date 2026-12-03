# Design & Brand

## The Look

Modern, minimal, Apple-like (**B Plus**, locked as `B10`): light-first native-Mac feel, cards that separate content, frosted chrome, spring motion, and figures that are always the strongest thing on screen. Completely separate from Medioo (`B1`).

---

## Brand

- **Concept (`B3`):** a fox with round glasses — clever and good with numbers. In the wordmark "Finioo", the final **"oo" are the fox's eyes** behind glasses, joined by an orange bridge.
- **Designer:** the founder's wife (graphic designer) owns the artwork; Claude systematizes it (SVG, light/dark, motion, UI usage).
- **In product (`B6`, proposed):** only the **glasses** appear while working (idle, glance, thinking, listening, alert, done). The full fox is for welcome, onboarding, empty states, milestones and marketing.

---

## Palette

| Name | Hex | Use |
| --- | --- | --- |
| **Ember** (locked, `B4`) | `#F08223` | Fox orange: brand moments and the main action; shapes only, never small text |
| **Forest** | `#1F4D3A` | Brand green, app icon background |
| **Sage** | `#A7C4A0` | Supporting green |
| **Cream** | `#FFFAF2` | Warm light surface |
| **Sand** | `#F1E9DA` | Secondary warm surface |
| **Night** (proposed) | `#0F1714` | Dark mode base |

---

## The 12 Design Principles (Approved 2026-10-21)

When two conflict, the lower number wins.

1. **Numbers are the hero** — large, tabular digits that roll when values change.
2. **Every number can explain itself** — formula, inputs and sources; AI-proposed values are labelled with source, range and date.
3. **Talk or touch, both first-class** — chat, voice, direct edit and MCP run the same command.
4. **The AI does what you ask, instantly; undo is one tap.**
5. **Calm by default, loud only when it matters** — red only for real risk.
6. **The conversation decides the canvas** — the right panel shows what is being discussed.
7. **Advice, not just answers** — top recommendations with computed impact and Apply.
8. **Fast for power users, simple for first-timers** — `⌘K`, hold `⌥` to speak.
9. **Honest about certainty** — Actual, Forecast, Estimate, AI-proposed; ranges; no fake precision.
10. **Bangla and English, Bangladesh-native and global.**
11. **The fox is a companion, not a cartoon.**
12. **Investor- and bank-ready by default.**

---

## Live Artifact Pages (`claude.ai`, private)

| Page | Link | Status |
| --- | --- | --- |
| Finioo Design System (source of truth for building) | <https://claude.ai/artifact/YFAEKfrCXd5Wg2Tr9EtfZh> | Foundations + 59 components |
| Brand kit v0.4 | <https://claude.ai/artifact/WwdvP9wnMWJceAwkMH1ScD> | Current |
| Direction B Plus | <https://claude.ai/artifact/M5fL5tQJAm7n69t1EP6Ept> | Locked (`B10`) |
| Direction A: Pro tool | <https://claude.ai/artifact/HSq5ugWpxCqjEDpKSb7hge> | Not chosen |
| Direction B: Apple calm | <https://claude.ai/artifact/Y7U2KuDYMKtgLr4qZDuAFN> | Chosen (`B9`) |
| Direction C: Numbers on stage | <https://claude.ai/artifact/MsW4oQdEiV16ocHJmd77w8> | Not chosen |
| Brand round 2: first fox system | <https://claude.ai/artifact/HtUhmRGyGSdDaQtbq2uQnW> | Superseded |
| Brand round 1: four "oo" ideas | <https://claude.ai/artifact/3aYVJ2hgCbBG9559jic3kD> | Superseded |
| Experience map (draft) | <https://claude.ai/artifact/YWxpF14DEdPVQBFhrxHQMD> | Draft |

---

## The 8-Step Design Process

- [x] 1. Brand basics (personality, logo, icon, mascot, palette) — mostly done
- [x] 2. Design principles — approved 2026-10-21
- [x] 3. Three directions on the same real screens — B chosen (`B9`), B Plus locked (`B10`)
- [x] 4. Design system — tokens, type, numbers, motion and sound, 59 components
- [ ] 5. Experience canvas — IA and every screen and state, desktop and phone (**next**; draft experience map exists)
- [ ] 6. Clickable prototypes
- [ ] 7. Spec with three independent reviews, then a lean v2
- [ ] 8. Tokens and design tests in the repo, then development

---

## Upstream Repo Files

- `docs/design/finioo/README.md` — the design index (start here)
- `docs/design/finioo/brand/*.svg` — wordmarks, fox head, app icons, favicon (rebuild with `python3 docs/design/finioo/brand/build.py`)
- `docs/design/finioo/source/` — the designer's originals (the reference)
- `docs/design/finioo/system/project/` — design-system source; tokens via `system/build_tokens.py` (`--check` gates contrast), stylesheet via `system/assemble.py`

See [Design System Components](./design-system-components.md) for all 59 components.
