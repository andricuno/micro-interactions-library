// Traveling tooltip: demo behavior.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const g = document.querySelector("#d-tg"), tip = g.querySelector(".mi-tg-tip"), txt = tip.firstElementChild;
  let cur = null, st = 0, ht = 0, touch = false;
  const hide = () => { clearTimeout(st); clearTimeout(ht); cur = null; tip.classList.remove("is-on", "is-moving"); };
  const show = b => {
    clearTimeout(st); clearTimeout(ht); if (b === cur) return;
    const moving = cur !== null; cur = b;
    tip.classList.remove("is-moving"); void tip.offsetWidth;
    txt.textContent = b.getAttribute("aria-label");
    const w = Math.ceil(txt.getBoundingClientRect().width), gx = g.getBoundingClientRect().left + g.clientLeft;
    const x = Math.max(8, Math.min(document.documentElement.clientWidth - w - 8, gx + b.offsetLeft + b.offsetWidth / 2 - w / 2)) - gx;
    if (moving) tip.classList.add("is-moving");
    tip.classList.add("is-on");
    tip.style.width = w + "px"; tip.style.transform = `translateX(${x}px)`;
  };
  g.addEventListener("pointerover", e => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(ht);
    const b = e.target.closest("button"); if (!b) return;
    clearTimeout(st);
    if (cur) show(b); else st = setTimeout(() => show(b), MI.T(300));
  });
  g.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") { clearTimeout(st); ht = setTimeout(hide, MI.T(100)); } });
  g.addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) show(e.target); });
  g.addEventListener("focusout", e => { if (!g.contains(e.relatedTarget)) hide(); });
  /* read the type on pointerdown: older Safari leaves it off click events */
  g.addEventListener("pointerdown", e => { touch = e.pointerType === "touch"; });
  g.addEventListener("click", e => { const b = e.target.closest("button"); if (b && touch) { show(b); ht = setTimeout(hide, MI.T(1500)); } });
  document.addEventListener("keydown", e => { if (e.key === "Escape") hide(); });
}
