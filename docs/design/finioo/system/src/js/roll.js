/* fnRoll · Finioo rolling digits and word cross-fade. Canonical source: system/src/js/roll.js.
   Previews cannot import, so each preview that rolls inlines a byte-identical copy of this file
   in its own script element; assemble.py fails if a copy drifts. Styles: .fn-roll and .fn-word in 00-base.css.

   Markup: the figure is plain text, so it reads correctly before (or without) the script.
     <span class="fn-roll" data-roll-count="140" data-roll-label="minus 5.4">(5.4)</span>
     <span class="fn-word">Jun</span>
   data-roll-count  count up from zeros on mount, after this many ms (right-most digit first, 70ms stagger).
   data-roll-label  what screen readers hear instead of the shown text (signs, brackets).

   API (no framework, no dependencies):
     fnRoll.mount(root?)          render every .fn-roll and .fn-word under root; count up the [data-roll-count]
                                  ones. Call it again to replay the count-up.
     fnRoll.roll(el, "7.2")       change a figure: digits roll up for an increase, down for a decrease
                                  (spring, duration-spring). An interrupted roll continues from where it is.
     fnRoll.countUp(el, delayMs)  count one figure up from zeros (duration-count, ease-count).
     fnRoll.word(el, "Apr", dir)  cross-fade a word; dir 1 moves up (default), -1 moves down.
     fnRoll.reduced()             true under prefers-reduced-motion.
   Latin (0-9) and Bangla (০-৯) digits both roll; each digit keeps its own script.
   Under prefers-reduced-motion every value and word is shown at once: nothing counts, rolls or slides. */
const fnRoll = (() => {
  "use strict";
  const LATIN = "0123456789", BANGLA = "০১২৩৪৫৬৭৮৯", STAGGER = 70;
  const digit = (c) => { let i = LATIN.indexOf(c); if (i > -1) return [i, LATIN]; i = BANGLA.indexOf(c); return i > -1 ? [i, BANGLA] : null; };
  const digitsOf = (s) => [...s].map(digit).filter(Boolean).map((d) => d[0]);
  const valueOf = (s) => { const n = parseFloat([...s].map((c) => { const d = digit(c); return d ? d[0] : c === "." ? "." : ""; }).join("")) || 0; return /[(−-]/.test(s) ? -n : n; };
  const reduced = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const span = (cls, text) => { const s = document.createElement("span"); if (cls) s.className = cls; if (text !== undefined) s.textContent = text; return s; };
  const msOf = (name, fallback) => { const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); const n = parseFloat(v); return isNaN(n) ? fallback : v.endsWith("ms") ? n : n * 1000; };
  const place = (slot, i, animate) => {
    const strip = slot.lastChild, y = `translateY(calc(${-i} * var(--fn-roll-h, 1.25em)))`;
    if (animate) { strip.style.transform = y; return; }
    strip.style.transition = "none"; strip.style.transform = y; void strip.offsetHeight; strip.style.transition = "";
  };

  function roll(el, text, opt = {}) {
    text = String(text);
    const prev = el._fnRoll; el._fnRoll = text;
    const chars = [...text], goal = digitsOf(text);
    const shape = chars.map((c) => (digit(c) ? "d" : c)).join("");
    if (el._fnShape !== shape) {
      el._fnShape = shape; el.textContent = "";
      const shown = span(); shown.setAttribute("aria-hidden", "true");
      chars.forEach((c) => {
        const d = digit(c);
        if (!d) { shown.append(span("", c)); return; }
        const slot = span("fn-roll-slot"), strip = span("fn-roll-strip");
        [...(d[1] + d[1])].forEach((x) => strip.append(span("", x)));
        slot.append(span("fn-roll-ph", c), strip); shown.append(slot);
      });
      el.append(span("fn-sr"), shown);
      const from = prev === undefined ? [] : digitsOf(prev);
      el.querySelectorAll(".fn-roll-slot").forEach((slot, i) => { const f = from[from.length - goal.length + i]; slot._fnAt = f === undefined ? goal[i] : f; place(slot, slot._fnAt, false); });
    }
    el.firstChild.textContent = opt.label || el.dataset.rollLabel || text;
    const slots = [...el.querySelectorAll(".fn-roll-slot")];
    if (opt.instant || prev === undefined || reduced()) { slots.forEach((slot, i) => { slot._fnAt = goal[i]; place(slot, goal[i], false); }); return; }
    const up = opt.up ?? valueOf(text) >= valueOf(prev);
    slots.forEach((slot, i) => {
      let at = slot._fnAt, to; const t = goal[i];
      if (up) { if (at > 9) { at -= 10; place(slot, at, false); } to = t >= at ? t : t + 10; }
      else { if (at < 10) { at += 10; place(slot, at, false); } to = t + 10 <= at ? t + 10 : t; }
      slot._fnAt = to; requestAnimationFrame(() => place(slot, to, true));
    });
  }

  function countUp(el, delay = 0) {
    const goal = el._fnRoll ?? el.textContent.trim();
    if (reduced()) { roll(el, goal, { instant: true }); return; }
    roll(el, [...goal].map((c) => { const d = digit(c); return d ? d[1][0] : c; }).join(""), { instant: true, label: el.dataset.rollLabel || goal });
    el.setAttribute("data-counting", "");
    const strips = [...el.querySelectorAll(".fn-roll-strip")], n = strips.length;
    strips.forEach((s, i) => { s.style.transitionDelay = delay + (n - 1 - i) * STAGGER + "ms"; });
    requestAnimationFrame(() => roll(el, goal, { up: true }));
    clearTimeout(el._fnTimer);
    el._fnTimer = setTimeout(() => { el.removeAttribute("data-counting"); strips.forEach((s) => { s.style.transitionDelay = ""; }); }, delay + n * STAGGER + msOf("--duration-count", 1000) + 150);
  }

  function word(el, text, dir = 1) {
    text = String(text);
    if (el._fnWord === text) return;
    const first = el._fnWord === undefined; el._fnWord = text;
    const old = el.querySelector("[data-current]"), next = span("", text);
    if (first || !old) { el.textContent = ""; next.setAttribute("data-current", ""); el.append(next); return; }
    el.append(next);
    if (reduced()) { old.remove(); next.setAttribute("data-current", ""); return; }
    next.style.transition = "none"; next.style.transform = `translateY(${dir * 90}%)`; next.style.opacity = "0"; void next.offsetHeight;
    next.style.transition = ""; next.setAttribute("data-current", ""); next.style.transform = ""; next.style.opacity = "";
    old.removeAttribute("data-current"); old.setAttribute("aria-hidden", "true");
    old.style.transform = `translateY(${-dir * 90}%)`; old.style.opacity = "0";
    setTimeout(() => old.remove(), msOf("--duration-spring", 600) + 100);
  }

  function mount(root = document) {
    root.querySelectorAll(".fn-word").forEach((el) => { if (el._fnWord === undefined) word(el, el.textContent.trim()); });
    root.querySelectorAll(".fn-roll").forEach((el) => {
      if (el._fnRoll === undefined) roll(el, el.textContent.trim());
      if (el.hasAttribute("data-roll-count")) countUp(el, Number(el.dataset.rollCount) || 0);
    });
  }

  return { mount, roll, countUp, word, reduced };
})();
if (typeof module === "object" && module.exports) module.exports = fnRoll;
