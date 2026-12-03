#!/usr/bin/env python3
"""Finioo Design System: assemble the component library.

Builds:
  project/components/bundle.css   <- src/css/*.css in name order, with a header comment
  project/components/index.d.ts   <- src/types/*.d.ts in name order, with a header comment

Fails (exit 1) when:
  - a source contains "</style" or "</script" (the bundle is inlined into pages);
  - a class used in a component preview (class="...", className, classList) is missing
    from bundle.css; preview scaffolding classes (pv-*) are ignored;
  - an inlined copy of the roll helper (<script data-fn-roll>) differs from src/js/roll.js;
  - an inlined copy of the number parser (<script data-fn-parse>) differs from src/js/parse-number.js,
    or a preview uses fnParse without the inlined parser;
  - a component preview's line 1 is not <!-- @dsCard group="<Group>" height=<N> --> with a known group;
  - a CSS source uses a literal colour (hex, rgb(), hsl() or a named colour) instead of a token.
Warns about bundle classes that no preview uses, apart from the deliberate ones listed in UNUSED_OK.

Usage: python3 assemble.py            build and check
       python3 assemble.py --sync-roll  first rewrite every <script data-fn-roll> copy from src/js/roll.js
       python3 assemble.py --sync-parse first rewrite every <script data-fn-parse> copy from src/js/parse-number.js
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC_CSS = ROOT / "src" / "css"
SRC_TYPES = ROOT / "src" / "types"
ROLL_JS = ROOT / "src" / "js" / "roll.js"
PARSE_JS = ROOT / "src" / "js" / "parse-number.js"
COMPONENTS = ROOT / "project" / "components"
BUNDLE = COMPONENTS / "bundle.css"
INDEX = COMPONENTS / "index.d.ts"

GROUPS = {"Actions", "Navigation", "Figures", "Charts", "AI", "Conversation", "Shell", "Inputs", "Forms"}
# Cards that are not components: the system's cover card (part 1) styles itself.
NOT_COMPONENTS = {"Cover"}
# Bundle classes no preview needs to show, on purpose (variants a consumer picks).
UNUSED_OK = {
    "fn-button--secondary": "explicit alias of the default button look",
    "fn-glasses--lg": "size modifier (88px) for onboarding",
    "fn-segmented--off": "disabled-group modifier",
    "fn-keyhint-host": "opt-in host for a key hint on a non-button element",
    "fn-barchart-cur": "৳ inside bar labels when a bar chart shows money",
    "fn-assumptioncard-help": "optional one-line help under an assumption's label",
    "fn-combobox-group": "group headings in a long combobox list (as in Select)",
    "fn-numberfield--end": "right-aligned figure for dense forms and tables",
}
ROLL_TAG = "<script data-fn-roll>\n"
PARSE_TAG = "<script data-fn-parse>\n"
CSS_CLASS = re.compile(r"\.(-?[A-Za-z_][\w-]*)")
NAMED_COLOURS = re.compile(r"(?<![\w-])(white|black|red|green|blue|gray|grey|orange|yellow|purple|pink|brown|silver|navy|teal)(?![\w-])", re.I)


def fail(errors, msg):
    errors.append(msg)


def strip_comments(css):
    return re.sub(r"/\*.*?\*/", "", css, flags=re.S)


def css_classes(css):
    return set(CSS_CLASS.findall(strip_comments(css)))


def preview_classes(html):
    names = set()
    for attr in re.findall(r'class="([^"]*)"', html):
        if "${" in attr:
            continue
        names.update(attr.split())
    for attr in re.findall(r'className\s*=\s*"([^"]*)"', html):
        names.update(attr.split())
    for attr in re.findall(r'classList\.(?:add|remove|toggle|contains)\("([^"]+)"', html):
        names.add(attr)
    return {n for n in names if n != "pv" and not n.startswith("pv-")}


def sync_roll(roll_src, tag=ROLL_TAG):
    pattern = re.compile(re.escape(tag) + r".*?</script>", re.S)
    for preview in sorted(COMPONENTS.glob("*/preview.html")):
        html = preview.read_text(encoding="utf-8")
        new = pattern.sub(lambda _: tag + roll_src + "</script>", html)
        if new != html:
            preview.write_text(new, encoding="utf-8")


def check_copies(html, tag, src, comp, label, errors):
    """Every inlined copy that starts with `tag` must equal `src` byte for byte."""
    start = 0
    while True:
        i = html.find(tag, start)
        if i < 0:
            return
        j = html.find("</script>", i)
        if html[i + len(tag):j] != src:
            fail(errors, f"{comp}: inlined {label} differs from its source")
        start = j


def main():
    errors, warnings = [], []
    roll_src = ROLL_JS.read_text(encoding="utf-8")
    parse_src = PARSE_JS.read_text(encoding="utf-8")
    if "--sync-roll" in sys.argv:
        sync_roll(roll_src)
    if "--sync-parse" in sys.argv:
        sync_roll(parse_src, PARSE_TAG)

    # 1. Sources: no closing tags, no literal colours.
    css_files = sorted(SRC_CSS.glob("*.css"))
    type_files = sorted(SRC_TYPES.glob("*.d.ts"))
    for path in css_files + type_files + [ROLL_JS, PARSE_JS]:
        text = path.read_text(encoding="utf-8")
        for bad in ("</style", "</script"):
            if bad in text.lower():
                fail(errors, f"{path.relative_to(ROOT)} contains {bad}")
    for path in css_files:
        for n, line in enumerate(strip_comments(path.read_text(encoding="utf-8")).splitlines(), 1):
            if re.search(r"#[0-9a-fA-F]{3,8}\b|\b(rgba?|hsla?)\(", line) or NAMED_COLOURS.search(line):
                fail(errors, f"{path.relative_to(ROOT)}: literal colour in: {line.strip()[:100]}")

    # 2. Build.
    names = ", ".join(p.name for p in css_files)
    header = (
        "/* Finioo Design System · components bundle.\n"
        "   GENERATED by system/assemble.py from src/css/*.css; do not edit by hand.\n"
        f"   Sources, in order: {names}.\n"
        "   Load after tokens.css. Every class is prefixed fn-. */\n"
    )
    bundle = header + "".join(f"\n/* ---- {p.name} ---- */\n" + p.read_text(encoding="utf-8").rstrip("\n") + "\n" for p in css_files)
    BUNDLE.write_text(bundle, encoding="utf-8")
    tnames = ", ".join(p.name for p in type_files)
    theader = (
        "/**\n * Finioo Design System · component props (the contract for the future React implementation).\n"
        " * GENERATED by system/assemble.py from src/types/*.d.ts; do not edit by hand.\n"
        f" * Sources, in order: {tnames}. Documentation only; not compiled.\n */\n"
    )
    imports, parts = [], []
    for p in type_files:
        body = []
        for line in p.read_text(encoding="utf-8").rstrip("\n").split("\n"):
            if line.startswith("import "):
                if '"./' not in line and line not in imports:
                    imports.append(line)
            else:
                body.append(line)
        parts.append(f"\n// ---- {p.name} ----\n" + "\n".join(body) + "\n")
    index = theader + "\n" + "\n".join(imports) + "\n" + "".join(parts)
    names_seen = {}
    for p in type_files:
        for name in re.findall(r"export (?:interface|type) (\w+)", p.read_text(encoding="utf-8")):
            if name in names_seen:
                fail(errors, f"type {name} is exported by both {names_seen[name]} and {p.name}")
            names_seen[name] = p.name
    INDEX.write_text(index, encoding="utf-8")

    # 3. Previews.
    defined = css_classes(bundle)
    used_anywhere = set()
    previews = sorted(p for p in COMPONENTS.glob("*/preview.html") if p.parent.name not in NOT_COMPONENTS)
    for preview in previews:
        comp = preview.parent.name
        html = preview.read_text(encoding="utf-8")
        first = html.split("\n", 1)[0]
        m = re.fullmatch(r'<!-- @dsCard group="([^"]+)" height=(\d+) -->', first)
        if not m:
            fail(errors, f"{comp}: line 1 is not a valid @dsCard comment: {first[:80]}")
        elif m.group(1) not in GROUPS:
            fail(errors, f"{comp}: unknown group {m.group(1)!r}")
        missing = sorted(preview_classes(html) - defined)
        for name in missing:
            fail(errors, f"{comp}: class {name!r} is used in the preview but missing from bundle.css")
        start = 0
        while True:
            i = html.find(ROLL_TAG, start)
            if i < 0:
                break
            j = html.find("</script>", i)
            if html[i + len(ROLL_TAG):j] != roll_src:
                fail(errors, f"{comp}: inlined roll helper differs from src/js/roll.js (run with --sync-roll)")
            start = j
        if "fnRoll" in html and ROLL_TAG not in html:
            fail(errors, f"{comp}: uses fnRoll without the inlined helper")
        check_copies(html, PARSE_TAG, parse_src, comp, "number parser (src/js/parse-number.js; run with --sync-parse)", errors)
        if "fnParse" in html and PARSE_TAG not in html:
            fail(errors, f"{comp}: uses fnParse without the inlined parser")
        used_anywhere |= set(re.findall(r"[\w-]+", html))
    used_anywhere |= set(re.findall(r"[\w-]+", roll_src))
    used_anywhere |= set(re.findall(r"[\w-]+", parse_src))
    unused = sorted(c for c in defined if c not in used_anywhere and c not in UNUSED_OK)

    # 4. Report.
    print(f"bundle.css  {len(bundle.encode()):>7} bytes  {len(defined)} classes  from {names}")
    print(f"index.d.ts  {len(index.encode()):>7} bytes  from {tnames}")
    print(f"previews    {len(previews)} checked; roll helper copies: {sum(p.read_text(encoding='utf-8').count(ROLL_TAG) for p in previews)}; "
          f"parser copies: {sum(p.read_text(encoding='utf-8').count(PARSE_TAG) for p in previews)}")
    if unused:
        print(f"warning: {len(unused)} bundle classes no preview uses: {', '.join(unused)}")
    for w in warnings:
        print("warning:", w)
    if errors:
        print(f"FAILED with {len(errors)} error(s):")
        for e in errors:
            print("  -", e)
        return 1
    print("OK")
    return 0


if __name__ == "__main__":
    sys.exit(main())
