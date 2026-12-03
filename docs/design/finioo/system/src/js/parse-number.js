/* fnParse · Finioo number parsing and formatting. Canonical source: system/src/js/parse-number.js.
   Previews cannot import, so each preview that parses inlines a byte-identical copy of this file
   in its own script element; assemble.py fails if a copy drifts (run it with --sync-parse to rewrite them).
   No framework, no dependencies. Rules: project/numbers.md.

   fnParse.parse(text, options?) reads what a founder types, pastes or says, and returns
     { value, unit, currency, display, compact }, or null when the text holds no number.
       value     the number in base units (38.5 lakh -> 3850000). Percentages keep their written value: "2.5%" -> 2.5.
       unit      the scale or unit word that was written: "thousand" | "lakh" | "crore" | "million" | "billion"
                 | "%" | "mo" | "x" | null.
       currency  "BDT" (৳, Tk, BDT, taka, টাকা) | "USD" ($, US$, USD) | null.
       display   the canonical full figure: "৳38,50,000", "$400,000", "2.5%", "−45.5".
       compact   the short figure: "৳38.5 L", "$400K", "৳1.2 Cr", "2.5%".
   It accepts:
     Latin (0-9) and Bangla (০-৯) digits; any comma grouping (lakh 38,50,000 or million 3,850,000);
     a leading or trailing currency (৳ $ Tk BDT USD টাকা); a scale word or suffix, with or without a space
       (K thousand হাজার · L lakh lac লাখ লক্ষ · Cr crore কোটি · M mn million · B bn billion);
     a unit (% percent শতাংশ · mo month months মাস · x ×);
     negatives as -45.5, −45.5 or (45.5) in brackets.
   options (all optional; they change display and compact only, never value):
     grouping   "lakh" (1,00,000; the default for BDT and plain numbers) | "million" (100,000; the default for USD)
     currency   the currency to show when the text names none: "BDT" | "USD" | null (default null)
     digits     "latn" (default) | "beng" (Bangla digits, and লাখ / কোটি / হাজার in compact)
     decimals   the maximum decimals to show (default 2; trailing zeros are dropped)
     negative   "minus" (default, U+2212) | "bracket" (45.5) as in statements

   Unit examples (each line is checked by hand against this file):
     fnParse.parse("38.5 lakh")   -> { value: 3850000,  unit: "lakh",     currency: null,  display: "38,50,000",   compact: "38.5 L" }
     fnParse.parse("38.5L")       -> { value: 3850000,  unit: "lakh",     currency: null,  display: "38,50,000",   compact: "38.5 L" }
     fnParse.parse("৳38,50,000")  -> { value: 3850000,  unit: null,       currency: "BDT", display: "৳38,50,000",  compact: "৳38.5 L" }
     fnParse.parse("3,850,000")   -> { value: 3850000,  unit: null,       currency: null,  display: "38,50,000",   compact: "38.5 L" }
     fnParse.parse("3,850,000", { grouping: "million" })
                                  -> { value: 3850000,  unit: null,       currency: null,  display: "3,850,000",   compact: "3.85M" }
     fnParse.parse("2.5%")        -> { value: 2.5,      unit: "%",        currency: null,  display: "2.5%",        compact: "2.5%" }
     fnParse.parse("$400K")       -> { value: 400000,   unit: "thousand", currency: "USD", display: "$400,000",    compact: "$400K" }
     fnParse.parse("$400K", { grouping: "lakh" })
                                  -> { value: 400000,   unit: "thousand", currency: "USD", display: "$4,00,000",   compact: "$4 L" }
     fnParse.parse("1.2 Cr")      -> { value: 12000000, unit: "crore",    currency: null,  display: "1,20,00,000", compact: "1.2 Cr" }
     fnParse.parse("১২ লাখ")       -> { value: 1200000,  unit: "lakh",     currency: null,  display: "12,00,000",   compact: "12 L" }
     fnParse.parse("১২ লাখ", { digits: "beng" })
                                  -> { value: 1200000,  unit: "lakh",     currency: null,  display: "১২,০০,০০০",   compact: "১২ লাখ" }
     fnParse.parse("৩৮.৫ লাখ টাকা") -> { value: 3850000, unit: "lakh",     currency: "BDT", display: "৳38,50,000",  compact: "৳38.5 L" }
     fnParse.parse("(45.5)")      -> { value: -45.5,    unit: null,       currency: null,  display: "−45.5",       compact: "−45.5" }
     fnParse.parse("(45.5)", { negative: "bracket" })
                                  -> { value: -45.5,    unit: null,       currency: null,  display: "(45.5)",      compact: "(45.5)" }
     fnParse.parse("8.4 mo")      -> { value: 8.4,      unit: "mo",       currency: null,  display: "8.4 mo",      compact: "8.4 mo" }
     fnParse.parse("1.25x")       -> { value: 1.25,     unit: "x",        currency: null,  display: "1.25×",       compact: "1.25×" }
     fnParse.parse("about 52")    -> null   (words other than units are not guessed at; the field shows an error)
     fnParse.parse("")            -> null

   fnParse.format(value, options?) formats a number on its own, with the options above plus
     unit       "%" | "mo" | "x" | null (appended as in display)
     compact    true for the short form (৳38.5 L, $3.4M)
       fnParse.format(156000, { currency: "BDT", compact: true })          -> "৳1.56 L"
       fnParse.format(4200000000, { currency: "BDT" })                      -> "৳4,20,00,00,000"
       fnParse.format(4200000000, { currency: "BDT", compact: true })       -> "৳420 Cr"
       fnParse.format(3400000, { currency: "USD", grouping: "million", compact: true }) -> "$3.4M"
       fnParse.format(26.18, { unit: "%", decimals: 1 })                    -> "26.2%"
   fnParse.group(intDigits, grouping)  groups a string of digits: group("3850000", "lakh") -> "38,50,000".
   fnParse.toBangla(text) / fnParse.toLatin(text)  swap digits only: toBangla("8.4") -> "৮.৪". */
const fnParse = (() => {
  "use strict";
  const BANGLA = "০১২৩৪৫৬৭৮৯";
  const toLatin = (s) => String(s).replace(/[০-৯]/g, (c) => String(BANGLA.indexOf(c)));
  const toBangla = (s) => String(s).replace(/[0-9]/g, (c) => BANGLA[Number(c)]);
  // Scale words: longest first so "lakh" wins over "l" and "mn" over "m".
  const SCALES = [
    [/^(thousand|হাজার|k)$/i, "thousand", 1e3],
    [/^(lakhs?|lacs?|লাখ|লক্ষ|l)$/i, "lakh", 1e5],
    [/^(crores?|cr|কোটি)$/i, "crore", 1e7],
    [/^(million|mn|m)$/i, "million", 1e6],
    [/^(billion|bn|b)$/i, "billion", 1e9],
  ];
  const UNITS = [
    [/^(%|percent|pc|শতাংশ)$/i, "%"],
    [/^(mo|mos|months?|মাস)$/i, "mo"],
    [/^(x|×)$/i, "x"],
  ];
  const CURRENCIES = [
    [/^(৳|tk\.?|bdt|taka|টাকা)$/i, "BDT"],
    [/^(\$|us\$|usd|dollars?|ডলার)$/i, "USD"],
  ];
  const SYMBOL = { BDT: "৳", USD: "$" };
  const SHORT = {
    lakh: [[1e7, "Cr", "কোটি"], [1e5, "L", "লাখ"]],
    million: [[1e9, "B", "B"], [1e6, "M", "M"], [1e3, "K", "K"]],
  };

  function group(digits, grouping = "lakh") {
    if (digits.length <= 3) return digits;
    if (grouping === "million") return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    const head = digits.slice(0, -3), tail = digits.slice(-3);
    return head.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + tail;
  }

  function fixed(n, decimals) {
    const s = Math.abs(n).toFixed(decimals);
    return decimals > 0 ? s.replace(/\.?0+$/, "") : s;
  }

  function format(value, opt = {}) {
    const grouping = (opt.grouping || (opt.currency === "USD" ? "million" : "lakh")) === "million" ? "million" : "lakh";
    const decimals = opt.decimals ?? 2, cur = opt.currency ? SYMBOL[opt.currency] || "" : "";
    const neg = value < 0, abs = Math.abs(value);
    let body;
    if (opt.compact && !opt.unit) {
      const step = SHORT[grouping].find(([size]) => abs >= size);
      if (step) {
        const n = fixed(abs / step[0], decimals);
        const word = opt.digits === "beng" ? step[2] : step[1];
        body = grouping === "lakh" || opt.digits === "beng" ? `${n} ${word}` : n + word;
      }
    }
    if (body === undefined) {
      const [int, dec] = fixed(abs, decimals).split(".");
      body = group(int, grouping) + (dec ? "." + dec : "");
    }
    if (opt.unit === "%") body += "%";
    else if (opt.unit === "mo") body += " mo";
    else if (opt.unit === "x") body += "×";
    if (opt.digits === "beng") body = toBangla(body);
    body = cur + body;
    if (!neg || abs === 0) return body;
    return opt.negative === "bracket" ? `(${body})` : "−" + body;
  }

  function match(list, word) {
    for (const row of list) if (row[0].test(word)) return row;
    return null;
  }

  function parse(text, opt = {}) {
    if (text === null || text === undefined) return null;
    let s = toLatin(String(text)).trim().replace(/[   ]/g, " ");
    if (!s) return null;
    let neg = false;
    const br = s.match(/^\((.*)\)$/);
    if (br) { neg = true; s = br[1].trim(); }
    s = s.replace(/^[−–-]\s*/, () => { neg = !neg; return ""; });
    // Split into a number and the words around it: "৳ 38.5 lakh taka" -> ["৳", "38.5", "lakh", "taka"].
    const m = s.match(/^(.*?)(\d[\d,]*(?:\.\d+)?|\.\d+)(.*)$/);
    if (!m) return null;
    const before = m[1].trim(), after = m[3].trim();
    if (/\d/.test(after)) return null;
    let currency = null, unit = null, scale = 1;
    if (before) {
      const c = match(CURRENCIES, before.replace(/\s+/g, ""));
      if (!c) {
        const inner = before.replace(/[−–-]$/, "").trim();
        if (inner !== before && match(CURRENCIES, inner.replace(/\s+/g, ""))) { neg = !neg; currency = match(CURRENCIES, inner.replace(/\s+/g, ""))[1]; }
        else return null;
      } else currency = c[1];
    }
    const words = after.match(/[%×$৳]|[^\s%×$৳]+/g) || [];
    for (const w of words) {
      const sc = match(SCALES, w), un = match(UNITS, w), cu = match(CURRENCIES, w);
      if (sc && scale === 1 && !unit) { unit = sc[1]; scale = sc[2]; }
      else if (un && !unit) unit = un[1];
      else if (cu && !currency) currency = cu[1];
      else return null;
    }
    const raw = m[2].replace(/,/g, "");
    let value = parseFloat(raw) * scale;
    if (!isFinite(value)) return null;
    value = Math.round(value * 1e6) / 1e6;
    if (neg) value = -value;
    const shown = { ...opt, currency: currency || opt.currency || null };
    const tail = unit === "%" || unit === "mo" || unit === "x" ? unit : null;
    return {
      value, unit, currency,
      display: format(value, { ...shown, unit: tail }),
      compact: format(value, { ...shown, unit: tail, compact: true }),
    };
  }

  return { parse, format, group, toBangla, toLatin };
})();
if (typeof module === "object" && module.exports) module.exports = fnParse;
