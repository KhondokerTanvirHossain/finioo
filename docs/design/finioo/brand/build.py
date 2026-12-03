#!/usr/bin/env python3
"""Export Finioo brand SVG files from the symbols in ../03-brand-kit.html.

The brand-kit page is the single source of the artwork. This script copies its <defs>
into standalone SVG files and replaces each CSS variable with a palette colour, so the
files work anywhere (Figma, Illustrator, browsers, app stores) without the page's CSS.

Usage:  python3 build.py [--orange "#F08223"]
"""
import argparse
import pathlib
import re
import xml.dom.minidom

HERE = pathlib.Path(__file__).resolve().parent
SOURCE = HERE.parent / "03-brand-kit.html"

PALETTE = {
    "forest": "#1F4D3A",
    "cream": "#FFFAF2",
    "sand": "#F1E9DA",
    "night": "#0F1714",
    "lens": "#FFF8EE",
}


def mix(a: str, b: str, weight_a: float) -> str:
    """Same maths as CSS color-mix(in srgb, a weight_a, b)."""
    pa = [int(a[i:i + 2], 16) for i in (1, 3, 5)]
    pb = [int(b[i:i + 2], 16) for i in (1, 3, 5)]
    return "#" + "".join(f"{round(x * weight_a + y * (1 - weight_a)):02X}" for x, y in zip(pa, pb))


def colours(orange: str, ground: str, ink: str, icon_ground: str) -> dict:
    return {
        "--fox-orange": orange,
        "--fox-shade": mix(orange, "#8A3500", 0.80),
        "--fox-peach": mix(orange, "#FFF4E6", 0.42),
        "--forest": PALETTE["forest"],
        "--cream": PALETTE["cream"],
        "--lens": PALETTE["lens"],
        "--wm-ink": ink,
        "--wm-pupil": ink,
        "--wm-ground": ground,
        "--icon-ground": icon_ground,
    }


# name: (symbol id, viewBox width, height, ground, ink, icon ground, background rect?)
TARGETS = {
    "finioo-wordmark": ("wordmark", 1000, 336, "cream", "forest", "forest", False),
    "finioo-wordmark-night": ("wordmark", 1000, 336, "night", "cream", "night", True),
    "finioo-wordmark-compact": ("wordmark-compact", 1000, 268, "cream", "forest", "forest", False),
    "finioo-wordmark-compact-night": ("wordmark-compact", 1000, 268, "night", "cream", "night", True),
    "finioo-fox-head": ("fox-head", 826, 696, "cream", "forest", "forest", False),
    "finioo-app-icon": ("app-icon", 1024, 1024, "cream", "forest", "forest", False),
    "finioo-app-icon-night": ("app-icon", 1024, 1024, "night", "cream", "night", False),
    "finioo-favicon": ("favicon", 64, 64, "cream", "forest", "forest", False),
}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--orange", default="#F08223", help="fox orange (default: Ember, locked 2026-10-21)")
    args = ap.parse_args()

    html = SOURCE.read_text(encoding="utf-8")
    defs = re.search(r"<defs>(.*?)</defs>", html, re.S)
    if not defs:
        raise SystemExit("no <defs> block found in 03-brand-kit.html")
    # Strip comments: XML forbids "--" inside a comment, which the HTML source may contain.
    defs_body = re.sub(r"<!--.*?-->", "", defs.group(1), flags=re.S)

    for name, (sym, w, h, ground, ink, icon_ground, with_bg) in TARGETS.items():
        cmap = colours(args.orange.upper(), PALETTE[ground], PALETTE[ink], PALETTE[icon_ground])
        body = re.sub(r"var\((--[a-z-]+)\)", lambda m: cmap.get(m.group(1), m.group(0)), defs_body)
        unresolved = re.findall(r"var\(--[a-z-]+\)", body)
        if unresolved:
            raise SystemExit(f"{name}: unresolved variables {sorted(set(unresolved))}")
        bg = f'<rect width="{w}" height="{h}" fill="{PALETTE[ground]}"/>' if with_bg else ""
        svg = (
            f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" '
            f'viewBox="0 0 {w} {h}" width="{w}" height="{h}">\n'
            f"<title>Finioo {name.replace('finioo-', '').replace('-', ' ')}</title>\n"
            f"<defs>{body}</defs>\n{bg}<use href=\"#{sym}\" width=\"{w}\" height=\"{h}\"/>\n</svg>\n"
        )
        try:
            xml.dom.minidom.parseString(svg.encode("utf-8"))
        except Exception as exc:  # fail loudly: an unparseable SVG breaks design tools and uploads
            raise SystemExit(f"{name}: generated SVG is not well-formed XML: {exc}")
        (HERE / f"{name}.svg").write_text(svg, encoding="utf-8")
        print(f"wrote brand/{name}.svg")


if __name__ == "__main__":
    main()
