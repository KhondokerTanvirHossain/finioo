#!/usr/bin/env python3
"""Finioo design system: the single source for tokens.

Writes project/tokens.json (the shape the claude.ai Design System page reads) and
project/tokens.css (laid out as that page compiles it), and checks the contrast of
every text/mark pair named in the usage notes, in both themes.

Values come from the locked reference page ../05-direction-b-plus.html (decision B10).

    python3 build_tokens.py          # write files, print the contrast report
    python3 build_tokens.py --check  # exit 1 if any required pair fails
"""
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE / "project"

L, D = "light", "dark"

# name: (light, dark or None for same, usage)
COLORS = [
    # ---- Grounds
    ("page", "#f5f5f3", "#0f1010", "App background behind the shell and the chat column's tint."),
    ("canvas", "#f3f3f1", "#141415", "Ground of the right panel (the artifact area). Cards sit on it."),
    ("surface", "#ffffff", "#1f1f21", "Cards, KPI cards, statement tables, chat cards, sheets."),
    ("surface-2", "#fafaf9", "#242426", "Quiet areas inside a surface: table headers, insets."),
    ("material", "rgba(248,248,246,0.66)", "rgba(30,30,32,0.62)", "Translucent chat column. Always with backdrop blur 40px and saturate 1.8; falls back to material-solid under prefers-reduced-transparency."),
    ("material-solid", "#f1f1ef", "#1c1c1e", "Solid fallback for material."),
    ("toolbar", "rgba(252,252,251,0.74)", "rgba(24,24,26,0.72)", "Translucent toolbars and the chat header (blur 20px). Content scrolls under it."),
    ("toolbar-solid", "#fbfbfa", "#19191b", "Solid fallback for toolbar."),
    ("pop", "rgba(255,255,255,0.82)", "rgba(44,44,46,0.82)", "Popovers, the composer, the ⌘K bar, menus (blur 24px)."),
    ("pop-solid", "#ffffff", "#2c2c2e", "Solid fallback for pop."),
    ("bubble", "#ffffff", "#2c2c2e", "The founder's own chat bubble. Finioo's messages have no bubble."),
    ("scrim", "rgba(20,20,22,0.18)", "rgba(0,0,0,0.42)", "Behind sheets and the ⌘K bar."),
    # ---- Ink
    ("fg", "#1d1d1f", "#f5f5f7", "Primary text on page, canvas, surface, surface-2, pop and bubble."),
    ("fig", "#0b0b0c", "#ffffff", "Key figures only: KPI values, hero numbers, statement figures, change-card values. One step stronger than fg (decision B10, focused numbers)."),
    ("fg-2", "#6b6b70", "#a1a1a6", "Secondary text: labels, captions, units, chat meta. Reads on every ground."),
    ("fg-3", "#737378", "#98989d", "Tertiary text: placeholders, timestamps, disabled. Light theme: on surface, surface-2 and pop only (on canvas or page use fg-2). Dark value lightened from the reference #8e8e93 so it holds 4.5:1 on popovers."),
    # ---- Lines and fills
    ("sep", "rgba(60,60,67,0.14)", "rgba(235,235,245,0.11)", "Hairlines (0.5px) between rows and around chrome. Decorative only, never the only boundary of a control."),
    ("sep-strong", "rgba(60,60,67,0.26)", "rgba(235,235,245,0.2)", "Table header rule, emphasis hairlines."),
    ("line-control", "#8a8a8f", "#727277", "Boundary of text fields, selects and drop zones (1px inset ring). Holds 3:1 on surface, surface-2 and canvas in both themes, as WCAG requires of control boundaries."),
    ("fill", "rgba(118,118,128,0.12)", "rgba(118,118,128,0.26)", "Neutral control fill: secondary buttons, segmented track, icon buttons."),
    ("fill-2", "rgba(118,118,128,0.07)", "rgba(118,118,128,0.14)", "Row hover, inset lists inside cards."),
    ("fill-press", "rgba(118,118,128,0.2)", "rgba(118,118,128,0.36)", "Pressed and hovered neutral controls."),
    ("seg-thumb", "#ffffff", "#5b5b5f", "The moving thumb of a segmented control."),
    ("hi", "rgba(255,255,255,0.4)", "rgba(255,255,255,0.28)", "Top inner highlight on primary buttons (inset 0 0.5px)."),
    ("focus", "#1d1d1f", "#f5f5f7", "Focus ring: 2px solid, offset 2px. Never ember, never blue."),
    # ---- Action (Ember)
    ("ember", "#f08223", None, "Fox orange (decision B4, locked). The ONE main action per screen, the glasses' bridge, the listening rings. Always a filled shape carrying on-ember text or brand artwork. Never text, never a thin line or lone icon: on light grounds it is 2.4–2.7:1, below the 3:1 a lone mark needs (kept exact as the locked brand colour)."),
    ("ember-press", "#e3741a", "#f7943d", "Hover and pressed ember."),
    ("ember-soft", "rgba(240,130,35,0.14)", "rgba(240,130,35,0.2)", "Ember tint behind the AI-proposed tag and selected recommendation."),
    ("on-ember", "#1c1107", None, "Text and icons on ember fills, in both themes (white on ember fails contrast)."),
    # ---- Status
    ("risk", "#d0342b", "#ff6a5e", "Real risk only: cash-zero, DSCR below the bank minimum, failed checks. Text on surface; large figures anywhere."),
    ("risk-soft", "rgba(208,52,43,0.08)", "rgba(255,106,94,0.1)", "Risk tint behind a failing row or bar."),
    ("caution", "#bf4517", "#ff8d66", "Warning, not failure: churn above plan, runway under the safe line. Text on surface."),
    ("pos", "#2b7a4b", "#4fc487", "Good change: a check passed, a KPI moved the right way. Always with an arrow or word, never colour alone."),
    # ---- Charts
    ("chart-line", "#1d1d1f", "#f5f5f7", "Primary series line and area tint base (area at 6–10% opacity)."),
    ("chart-bar", "#3a3a3c", "#c7c7cc", "Bars that pass (DSCR at or above the minimum, cost parts)."),
    ("c1", "#2c2c2e", "#f2f2f7", "Categorical series 1 (neutral ramp; series differ by lightness, then by label)."),
    ("c2", "#545458", "#c7c7cc", "Categorical series 2."),
    ("c3", "#7c7c80", "#98989d", "Categorical series 3."),
    ("c4", "#a3a3a8", "#6e6e73", "Categorical series 4."),
    ("c5", "#c7c7cc", "#4a4a4e", "Categorical series 5."),
    ("c6", "#e0e0e4", "#38383b", "Categorical series 6 and chart gridlines' strongest step."),
    # ---- Brand palette (logo, mascot, marketing; not interface chrome)
    ("brand-forest", "#1f4d3a", None, "Wordmark and glasses ink on light brand grounds; app icon ground. Marketing, not interface chrome."),
    ("brand-ember", "{ember}", None, "Alias of ember for brand artwork: fox fur, ears, bridge."),
    ("brand-sage", "#a7c4a0", None, "Soft brand accent in illustrations and marketing."),
    ("brand-cream", "#fffaf2", None, "Brand ground behind the logo and mascot; the fox's face."),
    ("brand-sand", "#f1e9da", None, "Secondary brand ground."),
    ("brand-night", "#0f1714", None, "Dark brand ground for the night logo and app icon."),
]

SHADOWS = [
    ("shadow-sm", "0 0 0 0.5px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.05), 0 3px 10px rgba(0,0,0,0.03)",
     "0 0 0 0.5px rgba(255,255,255,0.07), 0 1px 2px rgba(0,0,0,0.4)", "Resting cards, KPI cards, chat cards, your bubble."),
    ("shadow-md", "0 0 0 0.5px rgba(0,0,0,0.06), 0 2px 6px rgba(0,0,0,0.06), 0 12px 30px rgba(0,0,0,0.07)",
     "0 0 0 0.5px rgba(255,255,255,0.08), 0 4px 12px rgba(0,0,0,0.4), 0 14px 34px rgba(0,0,0,0.3)", "Hovered cards, the composer, popovers."),
    ("shadow-lg", "0 0 0 0.5px rgba(0,0,0,0.08), 0 10px 24px rgba(0,0,0,0.10), 0 30px 70px rgba(0,0,0,0.16)",
     "0 0 0 0.5px rgba(255,255,255,0.1), 0 12px 28px rgba(0,0,0,0.5), 0 34px 80px rgba(0,0,0,0.5)", "Sheets, the ⌘K bar, dialogs."),
    ("shadow-thumb", "0 0 0 0.5px rgba(0,0,0,0.06), 0 2px 6px rgba(0,0,0,0.10)",
     "0 0 0 0.5px rgba(255,255,255,0.08), 0 2px 6px rgba(0,0,0,0.35)", "Segmented-control thumb, switch knob."),
]

SPACING = [  # px, usage
    ("space-2", 2, "Hairline gaps: segmented track inset, stacked labels."),
    ("space-4", 4, "Icon-to-text in small chips; label-to-value."),
    ("space-6", 6, "Gap between buttons in a tight row; composer icon gap."),
    ("space-8", 8, "Default gap between related controls and chips."),
    ("space-10", 10, "Gap inside list rows; small card padding."),
    ("space-12", 12, "Gap between KPI cards; composer inset from the chat edges."),
    ("space-14", 14, "Card padding (chat cards); vertical gap between cards."),
    ("space-16", 16, "KPI card horizontal padding; chat column side padding."),
    ("space-18", 18, "Panel card horizontal padding; chat message side padding."),
    ("space-24", 24, "Gap between panel sections; hero card internal columns."),
    ("space-32", 32, "Panel top padding below the toolbar."),
    ("space-48", 48, "Large section breaks on marketing and onboarding pages."),
]

RADII = [
    ("radius-2", 2, "Chart bars, tiny status chips."),
    ("radius-4", 4, "Inline tags (AI-proposed, Estimate, Forecast)."),
    ("radius-6", 6, "Small buttons (btn.sm), small segmented controls."),
    ("radius-7", 7, "Buttons and the segmented thumb (default control radius)."),
    ("radius-8", 8, "Large buttons."),
    ("radius-9", 9, "Segmented track."),
    ("radius-10", 10, "Inset lists inside cards (change list, drivers)."),
    ("radius-14", 14, "Cards: KPI, panel cards, chat cards, statement container."),
    ("radius-16", 16, "The composer and the ⌘K bar."),
    ("radius-18", 18, "The founder's chat bubble (18 18 6 18: the tail corner is 6)."),
    ("radius-pill", 999, "Pills, avatar dots, icon buttons."),
]

DURATION = [
    ("duration-press", "0.12s", "Press feedback (scale 0.96 on buttons)."),
    ("duration-fade", "0.2s", "Hovers, colour changes, hint fades."),
    ("duration-theme", "0.35s", "Theme cross-fade."),
    ("duration-spring", "0.6s", "Spring moves: segmented thumb, Undo digit rolls, popovers in."),
    ("duration-count", "1s", "Count-up of figures when a screen opens (decision B10)."),
    ("duration-draw", "1.5s", "Chart lines drawing along their path when a screen opens."),
]

EASING = [
    ("ease-spring", "cubic-bezier(0.34, 1.32, 0.64, 1)", "Spring (damping 0.72) fallback; the full linear() curve is in the Motion section. Digits, popovers, thumbs."),
    ("ease-spring-soft", "cubic-bezier(0.25, 1.08, 0.5, 1)", "Soft spring (damping 0.88) fallback for surfaces and sheets."),
    ("ease-count", "cubic-bezier(.22, .9, .24, 1)", "Count-ups and bar growth (from Direction C)."),
    ("ease-draw", "cubic-bezier(.35, .1, .2, 1)", "Line draw-in."),
]

FAMILIES = {
    "sans": '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Figtree", "Helvetica Neue", system-ui, "Segoe UI", sans-serif',
    "display": '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Figtree", "Helvetica Neue", system-ui, "Segoe UI", sans-serif',
    "fig": '"Instrument Sans", -apple-system, BlinkMacSystemFont, "Figtree", system-ui, "Segoe UI", sans-serif',
    "bn": '"Hind Siliguri", "Noto Sans Bengali", "Bangla Sangam MN", sans-serif',
    "mono": 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
}

TYPE_GROUPS = [
    {"name": "Text", "family": "sans", "styles": [
        {"name": "title-1", "family": "display", "fontSize": "28px", "lineHeight": 1.1, "fontWeight": 700, "letterSpacing": "-0.025em", "sample": "Your model is taking shape", "usage": "Panel page titles."},
        {"name": "title-2", "family": "display", "fontSize": "20px", "lineHeight": 1.25, "fontWeight": 600, "letterSpacing": "-0.015em", "sample": "Cash in the bank", "usage": "Card and sheet titles."},
        {"name": "headline", "fontSize": "15px", "lineHeight": 1.25, "fontWeight": 600, "sample": "Start your raise by December", "usage": "Recommendation and card headlines, table year headers."},
        {"name": "body", "fontSize": "14px", "lineHeight": 1.5, "fontWeight": 400, "sample": "Got it. What's your monthly churn? If you're not sure, I can propose one.", "usage": "Chat messages and running text."},
        {"name": "callout", "fontSize": "13.5px", "lineHeight": 1.45, "fontWeight": 400, "sample": "Runway is under the 9-month safe line.", "usage": "Statement rows, list rows, recommendation detail."},
        {"name": "control", "fontSize": "13px", "lineHeight": 1, "fontWeight": 500, "sample": "Use 2.5%", "usage": "Buttons, tabs, segmented controls."},
        {"name": "label", "fontSize": "12.5px", "lineHeight": 1.4, "fontWeight": 500, "sample": "Runway", "usage": "KPI labels and sub-lines, captions."},
        {"name": "meta", "fontSize": "12px", "lineHeight": 1.3, "fontWeight": 400, "sample": "Looking at your numbers", "usage": "Chat header status, timestamps, notes. Minimum size for any functional text is 11px."},
    ]},
    {"name": "Figures", "family": "fig", "styles": [
        {"name": "fig-hero", "fontSize": "76px", "lineHeight": 1, "fontWeight": 450, "letterSpacing": "-0.035em", "sample": "8.4", "usage": "One hero number per screen, inside a card (decision B10). font-stretch 78%; 66–84px by screen."},
        {"name": "fig-kpi", "fontSize": "35px", "lineHeight": 1.1, "fontWeight": 500, "letterSpacing": "-0.02em", "sample": "৳1.56", "usage": "KPI card values. font-stretch 82%. Unit in label style beside it."},
        {"name": "fig-kpi-md", "fontSize": "27px", "lineHeight": 1.1, "fontWeight": 500, "letterSpacing": "-0.02em", "sample": "Jun 2027", "usage": "Secondary KPI values and dates."},
        {"name": "fig-proposed", "fontSize": "38px", "lineHeight": 1.1, "fontWeight": 500, "sample": "2.5", "usage": "The value in an AI-proposed card. font-stretch 80%."},
        {"name": "fig-table", "fontSize": "14.5px", "lineHeight": 1.2, "fontWeight": 500, "sample": "(45.5)", "usage": "Statement and table figures. font-stretch 86%; totals 600."},
        {"name": "fig-chart", "fontSize": "13px", "lineHeight": 1.2, "fontWeight": 500, "sample": "1.25", "usage": "Chart value labels. font-stretch 84%."},
    ]},
    {"name": "Bangla", "family": "bn", "styles": [
        {"name": "bn-body", "fontSize": "15px", "lineHeight": 1.65, "fontWeight": 400, "sample": "আপনার রানওয়ে এখন ৮.৪ মাস। ক্যাশ শেষ হবে জুন ২০২৭-এ।", "usage": "Bangla chat and body text: one step larger than Latin body, taller line height so conjuncts and matras never collide."},
        {"name": "bn-label", "fontSize": "13.5px", "lineHeight": 1.5, "fontWeight": 500, "sample": "রানওয়ে", "usage": "Bangla labels. Never below 13px."},
        {"name": "bn-figure", "fontSize": "35px", "lineHeight": 1.2, "fontWeight": 600, "sample": "৳১.৫৬ লাখ", "usage": "Bangla digits and the taka sign (Instrument Sans has neither, so figures in Bangla use this face)."},
    ]},
]

# Pairs to check: (text or mark token, ground token, minimum ratio)
# Known, documented exception (not checked): ember as a lone mark on light grounds (see its usage note).
PAIRS = [
    ("fg", "page", 4.5), ("fg", "canvas", 4.5), ("fg", "surface", 4.5), ("fg", "surface-2", 4.5), ("fg", "pop-solid", 4.5),
    ("fig", "surface", 4.5), ("fig", "canvas", 4.5),
    ("fg-2", "page", 4.5), ("fg-2", "canvas", 4.5), ("fg-2", "surface", 4.5), ("fg-2", "surface-2", 4.5), ("fg-2", "material-solid", 4.5),
    ("fg-3", "surface", 4.5), ("fg-3", "surface-2", 4.5), ("fg-3", "pop-solid", 4.5),
    ("on-ember", "ember", 4.5), ("on-ember", "ember-press", 4.5),
    ("risk", "surface", 4.5), ("risk", "canvas", 3.0), ("caution", "surface", 4.5), ("pos", "surface", 4.5),
    ("focus", "surface", 3.0), ("focus", "canvas", 3.0), ("focus", "page", 3.0),
    ("chart-line", "surface", 3.0), ("chart-bar", "surface", 3.0),
    ("line-control", "surface", 3.0), ("line-control", "surface-2", 3.0), ("line-control", "canvas", 3.0),
    ("brand-forest", "brand-cream", 4.5),
]


def rgb(v):
    v = v.strip()
    if v.startswith("#"):
        h = v[1:]
        if len(h) == 3:
            h = "".join(c * 2 for c in h)
        return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)), 1.0
    m = re.match(r"rgba?\(([^)]*)\)", v)
    parts = [float(x) for x in m.group(1).split(",")]
    return tuple(parts[:3]), (parts[3] if len(parts) > 3 else 1.0)


def lum(c):
    def ch(x):
        x /= 255
        return x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4
    r, g, b = c
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)


def ratio(a, b):
    la, lb = lum(a), lum(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def value(name, theme):
    for n, lv, dv, _ in COLORS:
        if n == name:
            v = lv if theme == L or dv is None else dv
            if v.startswith("{"):
                return value(v[1:-1], theme)
            return v
    raise KeyError(name)


def contrast_report():
    rows, failures = [], 0
    for fg, bg, need in PAIRS:
        for theme in (L, D):
            c1, a1 = rgb(value(fg, theme))
            c2, _ = rgb(value(bg, theme))
            r = ratio(c1, c2)
            ok = r >= need
            failures += not ok
            rows.append((fg, bg, theme, round(r, 2), need, ok))
    return rows, failures


def tokens_json():
    def cval(lv, dv):
        return lv if dv is None else {L: lv, D: dv}
    return {
        "name": "Finioo",
        "version": 1,
        "meta": {"source": "docs/design/finioo/05-direction-b-plus.html (decision B10), brand kit 03-brand-kit.html",
                 "generator": "docs/design/finioo/system/build_tokens.py"},
        "color": {
            "themes": [{"id": L, "name": "Light"}, {"id": D, "name": "Dark"}],
            "tokens": [{"name": n, "value": cval(lv, dv), "usage": u} for n, lv, dv, u in COLORS],
        },
        "type": {
            "fonts": [],
            "families": FAMILIES,
            "groups": TYPE_GROUPS,
        },
        "spacing": {"tokens": [{"name": n, "value": f"{v}px", "usage": u} for n, v, u in SPACING]},
        "radius": {"tokens": [{"name": n, "value": f"{v}px", "usage": u} for n, v, u in RADII]},
        "shadow": {"tokens": [{"name": n, "value": {L: lv, D: dv}, "usage": u} for n, lv, dv, u in SHADOWS]},
        "duration": {"note": "Motion timings. Respect prefers-reduced-motion: final values at once, no count-ups or draw-ins.",
                     "tokens": [{"name": n, "value": v, "usage": u} for n, v, u in DURATION]},
        "easing": {"note": "Cubic-bezier fallbacks; the full spring curves (CSS linear()) are in the Motion section.",
                   "tokens": [{"name": n, "value": v, "usage": u} for n, v, u in EASING]},
    }


def tokens_css(tj):
    title = "Finioo"
    out = [f"/* {title} — generated from tokens.json */"]
    light = [f"  --{t['name']}: {css_color(t['value'], L)};" for t in tj["color"]["tokens"]]
    light += [f"  --{t['name']}: {t['value'][L]};" for t in tj["shadow"]["tokens"]]
    out.append(':root, [data-theme="light"] {\n' + "\n".join(light) + "\n}")
    dark = []
    for t in tj["color"]["tokens"]:
        v = t["value"]
        if isinstance(v, dict) and D in v:
            dark.append(f"  --{t['name']}: {css_color(v, D)};")
        elif isinstance(v, str) and v.startswith("{"):
            dark.append(f"  --{t['name']}: {css_color(v, D)};")
    dark += [f"  --{t['name']}: {t['value'][D]};" for t in tj["shadow"]["tokens"]]
    out.append('[data-theme="dark"] {\n' + "\n".join(dark) + "\n}")
    other = [f"  --{t['name']}: {t['value']};" for fam in ("spacing", "radius", "duration", "easing") for t in tj[fam]["tokens"]]
    other += [f"  --font-{k}: {v};" for k, v in tj["type"]["families"].items()]
    out.append(":root {\n" + "\n".join(other) + "\n}")
    for g in tj["type"]["groups"]:
        for s in g["styles"]:
            fam = s.get("family", g["family"])
            decl = [f"font-family: var(--font-{fam})", f"font-size: {s['fontSize']}", f"line-height: {s['lineHeight']}", f"font-weight: {s['fontWeight']}"]
            if "letterSpacing" in s:
                decl.append(f"letter-spacing: {s['letterSpacing']}")
            out.append(f".{s['name']} {{ " + "; ".join(decl) + "; }")
    return "\n".join(out) + "\n"


def css_color(v, theme):
    if isinstance(v, dict):
        v = v.get(theme, v[L])
    if v.startswith("{"):
        return f"var(--{v[1:-1]})"
    return v


def main():
    tj = tokens_json()
    names = [t["name"] for fam in ("color", "spacing", "radius", "shadow", "duration", "easing") for t in tj[fam]["tokens"]]
    dupes = {n for n in names if names.count(n) > 1}
    if dupes:
        raise SystemExit(f"duplicate token names: {sorted(dupes)}")
    rows, failures = contrast_report()
    if "--check" not in sys.argv:
        OUT.mkdir(exist_ok=True)
        (OUT / "tokens.json").write_text(json.dumps(tj, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        (OUT / "tokens.css").write_text(tokens_css(tj), encoding="utf-8")
        print(f"wrote project/tokens.json ({len(names)} tokens) and project/tokens.css")
    for fg, bg, theme, r, need, ok in rows:
        if not ok:
            print(f"FAIL {fg} on {bg} [{theme}] {r}:1 (need {need})")
    print(f"contrast: {len(rows) - failures}/{len(rows)} pairs pass")
    sys.exit(1 if failures and "--check" in sys.argv else 0)


if __name__ == "__main__":
    main()
