/* Demo behaviour for each pattern. Each function wires up its own demo.
   MI.T(ms) scales timers (slow-mo), MI.off() is true when motion is off. */
if (typeof window !== "undefined") window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };

const DEMOS = {
"button-press"() {},
"hover-lift"() {},

"table-row"() {
  const t = document.querySelector("#d-rows"), m = document.querySelector("#d-rowmsg");
  const pick = r => {
    t.querySelectorAll(".mi-row").forEach(x => x.setAttribute("aria-selected", x === r));
    m.textContent = `Selected ${r.cells[0].textContent} · ${r.cells[1].textContent} for ${r.cells[2].textContent}`;
  };
  t.addEventListener("click", e => {
    const r = e.target.closest(".mi-row"); if (!r) return;
    if (String(window.getSelection()).length) return;
    pick(r);
  });
  t.addEventListener("keydown", e => {
    const r = e.target.closest(".mi-row"); if (!r) return;
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(r); }
  });
},

"filter-option"() {
  const box = document.querySelector("#d-opts"), m = document.querySelector("#d-optmsg");
  const opts = [...box.querySelectorAll(".mi-opt")], usable = opts.filter(o => o.getAttribute("aria-disabled") !== "true");
  let act = null;
  const light = o => { opts.forEach(x => x.classList.toggle("is-active", x === o)); act = o; if (o) { box.setAttribute("aria-activedescendant", o.id); o.scrollIntoView({ block: "nearest" }); } };
  const count = () => { const n = usable.filter(o => o.getAttribute("aria-selected") === "true").reduce((a, o) => a + +o.dataset.n, 0); m.textContent = n ? `Showing ${n} loans` : "No grade picked, so all 57 loans are shown"; };
  const toggle = o => { if (!o || o.getAttribute("aria-disabled") === "true") return; o.setAttribute("aria-selected", o.getAttribute("aria-selected") !== "true"); count(); };
  box.addEventListener("mousemove", e => { const o = e.target.closest(".mi-opt"); if (o && o !== act && usable.includes(o)) light(o); });
  box.addEventListener("mouseleave", () => { if (document.activeElement !== box) light(null); });
  box.addEventListener("click", e => { const o = e.target.closest(".mi-opt"); if (o) { box.focus(); toggle(o); } });
  box.addEventListener("keydown", e => {
    const i = usable.indexOf(act);
    if (e.key === "ArrowDown") { e.preventDefault(); light(usable[Math.min(usable.length - 1, i + 1)]); }
    else if (e.key === "ArrowUp") { e.preventDefault(); light(usable[Math.max(0, i - 1)]); }
    else if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(act); }
  });
  box.addEventListener("focus", () => { if (!act) light(usable[0]); });
  box.addEventListener("blur", () => light(null));
},

"focus-ring"() {},

"loading-button"() {
  const $ = s => document.querySelector(s);
  const L = $("#d-load"), M = $("#d-loadmsg");
  L.addEventListener("click", () => {
    if (L.dataset.state === "loading") return;
    if (L.dataset.state === "success") { L.dataset.state = "idle"; L.textContent = "Disburse Rp 50.000.000"; M.textContent = ""; return; }
    L.dataset.state = "loading"; L.innerHTML = '<span class="mi-spin"></span>Processing'; M.textContent = ""; M.style.color = "";
    setTimeout(() => {
      if ($("#d-fail").checked) { L.dataset.state = "idle"; L.textContent = "Try again"; M.style.color = "var(--err)"; M.textContent = "Transfer failed. Your money has not moved."; }
      else { L.dataset.state = "success"; L.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Disbursed'; M.textContent = "Tap again to reset the demo."; }
    }, MI.T(1500));
  });
},

"copy-to-clipboard"() {
  const B = document.querySelector("#d-copy"), tip = B.nextElementSibling; let t;
  B.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText("8808081234567890"); tip.textContent = "Copied"; } catch (_) { tip.textContent = "Copied (demo)"; }
    B.classList.add("is-done"); tip.classList.add("is-on"); clearTimeout(t);
    t = setTimeout(() => { B.classList.remove("is-done"); tip.classList.remove("is-on"); }, MI.T(1500));
  });
},

"balance-hide"() {
  const w = document.querySelector("#d-wal"), b = document.querySelector("#d-eye");
  const set = on => { w.classList.toggle("is-masked", on); b.setAttribute("aria-pressed", on); };
  let saved = "0"; try { saved = localStorage.getItem("mi-balance-hidden") || "0"; } catch (_) {}
  w.classList.add("no-tr"); set(saved === "1"); void w.offsetWidth; w.classList.remove("no-tr"); // restore without animation
  b.addEventListener("click", () => {
    const on = b.getAttribute("aria-pressed") !== "true"; set(on);
    try { localStorage.setItem("mi-balance-hidden", on ? "1" : "0"); } catch (_) {}
  });
},

"play-pause"() {
  const b = document.querySelector("#d-play"), bar = document.querySelector("#d-pbar"), tm = document.querySelector("#d-ptime");
  const LEN = 30, fmt = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  let t = 0, tick = 0;
  const draw = () => { bar.style.transform = `scaleX(${t / LEN})`; tm.textContent = `${fmt(t)} / ${fmt(LEN)}`; };
  const set = on => {
    b.classList.toggle("is-on", on); b.setAttribute("aria-label", on ? "Pause" : "Play");
    clearInterval(tick);
    if (!on) return;
    if (t >= LEN) { t = 0; draw(); }
    tick = setInterval(() => { t = Math.min(LEN, t + .25); draw(); if (t >= LEN) set(false); }, 250);
  };
  b.addEventListener("click", () => set(!b.classList.contains("is-on")));
},

"toggle-switch"() {
  const S = document.querySelector("#d-sw");
  S.addEventListener("click", () => {
    const on = S.getAttribute("aria-checked") !== "true";
    S.setAttribute("aria-checked", on);
    document.querySelector("#d-swl").textContent = on ? "Auto-invest on" : "Auto-invest off";
  });
},

"checkbox"() {},

"segmented-control"() {
  const seg = document.querySelector("#d-seg"), ind = seg.querySelector(".mi-seg-ind");
  const RET = { "1M": "1.04%", "3M": "3.18%", "6M": "6.41%", "1Y": "13.2%" };
  const pos = () => { const b = seg.querySelector("[aria-pressed=true]"); ind.style.width = b.offsetWidth + "px"; ind.style.transform = `translateX(${b.offsetLeft}px)`; };
  seg.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    seg.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); pos();
    document.querySelector("#d-segout").textContent = `Return over ${b.textContent}: ${RET[b.textContent]}`;
  });
  const ro = new ResizeObserver(pos); ro.observe(seg);
},

toast() {
  const toast = document.querySelector("#d-toast"), tb = document.querySelector("#d-toastb"); let t;
  const close = () => { clearTimeout(t); toast.classList.remove("is-open"); };
  const arm = () => { clearTimeout(t); if (!toast.matches(":focus-within")) t = setTimeout(close, MI.T(4000)); };
  tb.addEventListener("click", () => { toast.classList.add("is-open"); arm(); });
  toast.addEventListener("mouseenter", () => clearTimeout(t));
  toast.addEventListener("mouseleave", arm);
  toast.addEventListener("focusin", () => clearTimeout(t));
  toast.addEventListener("focusout", e => { if (toast.classList.contains("is-open") && !toast.contains(e.relatedTarget)) arm(); });
  document.querySelector("#d-undo").addEventListener("click", () => { const had = toast.contains(document.activeElement); close(); if (had) tb.focus(); });
},

"range-slider"() {
  const r = document.querySelector("#d-rng"), w = document.querySelector("#d-rngw"), o = document.querySelector("#d-rngo"), m = document.querySelector("#d-rngm");
  const draw = () => {
    const v = +r.value, p = (v - r.min) / (r.max - r.min);
    w.style.setProperty("--p", p.toFixed(4));
    o.textContent = `Rp ${v} jt`; r.setAttribute("aria-valuetext", `Rp ${v} juta`);
    m.textContent = `About Rp ${(Math.round(v * 1e6 * 1.12 / 12 / 1000) * 1000).toLocaleString("id-ID")} a month for 12 months`;
  };
  r.addEventListener("input", draw); draw();
},

"stepper"() {
  const box = document.querySelector("#d-stp"), f = document.querySelector("#d-stpv"), m = document.querySelector("#d-stpm");
  const MIN = 3, MAX = 24, STEP = 3, HINT = "3 to 24 months, in steps of 3. Hold + to repeat.";
  let v = 12, hold, rep;
  const btn = d => box.querySelector(`[data-d="${d}"]`);
  const stop = () => { clearTimeout(hold); clearTimeout(rep); };
  const show = dir => {
    f.value = v; f.setAttribute("aria-valuenow", v); f.setAttribute("aria-valuetext", v + " months");
    btn(-1).setAttribute("aria-disabled", v <= MIN); btn(1).setAttribute("aria-disabled", v >= MAX);
    if (dir) { f.classList.remove("is-up", "is-down"); void f.offsetWidth; f.classList.add(dir > 0 ? "is-up" : "is-down"); }
  };
  const step = d => {
    const n = v + d * STEP;
    if (n < MIN || n > MAX) {
      stop(); box.classList.remove("mi-shake"); void box.offsetWidth; box.classList.add("mi-shake");
      m.textContent = d > 0 ? `${MAX} months is the longest tenor` : `${MIN} months is the shortest tenor`;
      return false;
    }
    v = n; m.textContent = HINT; show(d); return true;
  };
  box.querySelectorAll("button").forEach(b => {
    const d = +b.dataset.d;
    b.addEventListener("pointerdown", e => {
      if (e.button) return; e.preventDefault(); b.focus();
      if (!step(d)) return;
      let n = 0;
      const again = () => { if (step(d)) rep = setTimeout(again, ++n > 4 ? 70 : 150); };
      hold = setTimeout(again, 400);
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach(t => b.addEventListener(t, stop));
    b.addEventListener("click", e => { if (e.detail === 0) step(d); }); // Enter and Space from the keyboard
  });
  f.addEventListener("keydown", e => { if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); step(e.key === "ArrowUp" ? 1 : -1); } });
  f.addEventListener("input", () => { f.value = f.value.replace(/\D/g, "").slice(0, 2); });
  f.addEventListener("blur", () => {
    const raw = +f.value || MIN, n = Math.min(MAX, Math.max(MIN, Math.round(raw / STEP) * STEP));
    m.textContent = n !== raw ? `Changed to ${n} months, the nearest tenor on offer` : HINT;
    v = n; show(0);
  });
  show(0);
},

"bottom-sheet"() {
  const sh = document.querySelector("#d-sheet"), sc = document.querySelector("#d-scrim"), tb = document.querySelector("#d-sheetb");
  const opts = [...sh.querySelectorAll("button")];
  const open = () => { sh.classList.add("is-open"); sc.classList.add("is-open"); opts[0].focus(); };
  const close = () => { if (!sh.classList.contains("is-open")) return; sh.classList.remove("is-open"); sc.classList.remove("is-open"); tb.focus(); };
  tb.addEventListener("click", open);
  sc.addEventListener("click", close);
  sh.addEventListener("click", e => { const b = e.target.closest("[data-bank]"); if (b) { document.querySelector("#d-bank").textContent = b.dataset.bank; close(); } });
  sh.addEventListener("keydown", e => {
    if (e.key !== "Tab") return;
    const i = opts.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); opts[opts.length - 1].focus(); }
    else if (!e.shiftKey && i === opts.length - 1) { e.preventDefault(); opts[0].focus(); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
},

"dropdown-menu"() {
  const mb = document.querySelector("#d-menub"), mn = document.querySelector("#d-menu");
  const set = on => { mn.classList.toggle("is-open", on); mb.setAttribute("aria-expanded", on); };
  mb.addEventListener("click", e => { e.stopPropagation(); set(!mn.classList.contains("is-open")); });
  mn.addEventListener("click", e => { const b = e.target.closest("button"); if (b) { document.querySelector("#d-sort").textContent = b.textContent; set(false); } });
  document.addEventListener("click", e => { if (!e.target.closest(".mi-menuwrap")) set(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
},

"add-menu"() {
  const w = document.querySelector("#d-add"), b = document.querySelector("#d-addb"), m = document.querySelector("#d-addmsg");
  const items = [...w.querySelectorAll("[role=menuitem]")];
  const isOpen = () => w.classList.contains("is-open");
  const set = (on, back) => {
    w.classList.toggle("is-open", on); b.setAttribute("aria-expanded", on);
    if (on) items[0].focus(); else if (back) b.focus();
  };
  b.addEventListener("click", e => set(!isOpen(), e.isTrusted));
  w.addEventListener("click", e => { const it = e.target.closest("[role=menuitem]"); if (it) { m.textContent = it.dataset.done; set(false, true); } });
  w.addEventListener("keydown", e => {
    if (!isOpen()) return;
    const i = items.indexOf(document.activeElement), go = n => { e.preventDefault(); items[(n + items.length) % items.length].focus(); };
    if (e.key === "ArrowDown") go(i + 1);
    else if (e.key === "ArrowUp") go(i < 0 ? -1 : i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(-1);
    else if (e.key === "Escape") { e.preventDefault(); set(false, true); }
    else if (e.key === "Tab") set(false, false);
  });
  document.addEventListener("click", e => { if (isOpen() && !w.contains(e.target)) set(false, false); });
},

"accordion"() {
  const h = document.querySelector("#d-acc");
  h.addEventListener("click", () => h.setAttribute("aria-expanded", h.getAttribute("aria-expanded") !== "true"));
},

"confirmation-dialog"() {
  const md = document.querySelector("#d-mod"), tb = document.querySelector("#d-modb"), bs = [...md.querySelectorAll("button")];
  const close = () => { if (!md.classList.contains("is-open")) return; md.classList.remove("is-open"); tb.focus(); };
  tb.addEventListener("click", () => { md.classList.add("is-open"); bs[0].focus(); });
  md.addEventListener("click", e => { if (e.target === md || e.target.closest("[data-close]")) close(); });
  md.addEventListener("keydown", e => {
    if (e.key !== "Tab") return;
    const i = bs.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); bs[bs.length - 1].focus(); }
    else if (!e.shiftKey && i === bs.length - 1) { e.preventDefault(); bs[0].focus(); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
},

"info-tooltip"() {
  const tips = [...document.querySelectorAll("#d-tip1,#d-tip2")].map(tip => ({ tip, w: tip.parentElement, btn: tip.parentElement.querySelector(".mi-info"), pinned: false, hover: false, focus: false, st: 0, ht: 0 }));
  const upd = t => {
    const on = t.pinned || t.hover || t.focus;
    if (on === t.tip.classList.contains("is-on")) return;
    if (on) {
      tips.forEach(o => { if (o !== t) { o.pinned = o.hover = o.focus = false; clearTimeout(o.st); clearTimeout(o.ht); o.tip.classList.remove("is-on"); } });
      t.tip.dataset.side = t.btn.getBoundingClientRect().top < t.tip.offsetHeight + 16 ? "bottom" : "top";
    }
    t.tip.classList.toggle("is-on", on);
  };
  const off = t => { t.pinned = t.hover = t.focus = false; clearTimeout(t.st); clearTimeout(t.ht); upd(t); };
  tips.forEach(t => {
    const enter = e => { if (e.pointerType !== "mouse") return; clearTimeout(t.ht); if (e.currentTarget === t.btn && !t.hover) { clearTimeout(t.st); t.st = setTimeout(() => { t.hover = true; upd(t); }, MI.T(300)); } };
    const leave = e => { if (e.pointerType !== "mouse") return; clearTimeout(t.st); clearTimeout(t.ht); t.ht = setTimeout(() => { t.hover = false; upd(t); }, MI.T(100)); };
    t.btn.addEventListener("pointerenter", enter); t.tip.addEventListener("pointerenter", enter);
    t.btn.addEventListener("pointerleave", leave); t.tip.addEventListener("pointerleave", leave);
    t.btn.addEventListener("focus", () => { if (t.btn.matches(":focus-visible")) { t.focus = true; upd(t); } });
    t.btn.addEventListener("blur", () => { t.focus = false; upd(t); });
    t.btn.addEventListener("click", () => { clearTimeout(t.st); if (t.pinned) off(t); else { t.pinned = true; upd(t); } });
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") tips.forEach(t => { if (t.tip.classList.contains("is-on")) off(t); }); });
  document.addEventListener("pointerdown", e => tips.forEach(t => { if (!t.w.contains(e.target)) off(t); }));
},

"tooltip-group"() {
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
},

"photo-zoom"() {
  const t = document.querySelector("#d-zmb"), z = document.querySelector("#d-zm"), x = document.querySelector("#d-zmx"), f = z.querySelector(".mi-zm-f");
  /* line the full photo up with the thumbnail, so it grows from there and returns there */
  const measure = () => {
    const a = t.getBoundingClientRect(), o = z.getBoundingClientRect();
    f.style.setProperty("--s", a.width / f.offsetWidth);
    f.style.setProperty("--x", a.left - o.left - f.offsetLeft + "px");
    f.style.setProperty("--y", a.top - o.top - f.offsetTop + "px");
  };
  const open = () => {
    if (getComputedStyle(z).visibility === "hidden") { f.style.transition = "none"; measure(); void f.offsetWidth; f.style.transition = ""; }
    z.classList.add("is-open"); t.classList.add("is-out"); x.focus({ preventScroll: true });
  };
  const close = () => {
    if (!z.classList.contains("is-open")) return;
    measure(); z.classList.remove("is-open"); t.classList.remove("is-out"); t.focus({ preventScroll: true });
  };
  t.addEventListener("click", open); x.addEventListener("click", close);
  z.addEventListener("click", e => { if (e.target === z) close(); });
  z.addEventListener("keydown", e => { if (e.key === "Tab") e.preventDefault(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
},

"page-slide"() {
  const $ = s => document.querySelector(s);
  const w = $("#d-pg"), list = w.querySelector(".mi-pg-l"), detail = w.querySelector(".mi-pg-d"), title = $("#d-pgn");
  let from = null;
  const set = on => { w.classList.toggle("is-detail", on); list.inert = on; detail.inert = !on; (on ? title : from).focus({ preventScroll: true }); };
  list.addEventListener("click", e => {
    const r = e.target.closest(".mi-pg-row"); if (!r) return;
    from = r;
    title.textContent = r.dataset.name; $("#d-pga").textContent = r.dataset.amt;
    $("#d-pgr").textContent = r.dataset.rate; $("#d-pgt").textContent = r.dataset.tenor; $("#d-pgg").textContent = r.dataset.grade;
    set(true);
  });
  $("#d-pgb").addEventListener("click", () => set(false));
},

"inline-validation"() {
  const nik = document.querySelector("#d-nik"), m = document.querySelector("#d-nikmsg");
  const bad = text => { nik.setAttribute("aria-invalid", "true"); m.style.color = "var(--err)"; m.textContent = text; };
  const check = submit => {
    const v = nik.value.replace(/\D/g, "");
    if (!nik.value) { if (!submit) return; bad("Enter your NIK"); }
    else if (v.length !== 16) bad(`NIK has 16 digits. You entered ${v.length}.`);
    else { nik.setAttribute("aria-invalid", "false"); m.style.color = "var(--ok)"; m.textContent = "Looks right"; }
    if (submit && nik.getAttribute("aria-invalid") === "true") { nik.classList.remove("mi-shake"); void nik.offsetWidth; nik.classList.add("mi-shake"); }
  };
  nik.addEventListener("blur", () => check(false));
  document.querySelector("#d-nikb").addEventListener("click", () => check(true));
  nik.addEventListener("input", () => { nik.removeAttribute("aria-invalid"); m.textContent = ""; });
},

"floating-label"() {},

"password-toggle"() {
  const f = document.querySelector("#d-pw"), b = document.querySelector("#d-pwb");
  let had = false;
  b.addEventListener("pointerdown", e => { had = document.activeElement === f; if (had) e.preventDefault(); });
  b.addEventListener("click", () => {
    const s = f.selectionStart, e = f.selectionEnd, show = f.type === "password";
    f.type = show ? "text" : "password"; b.setAttribute("aria-pressed", show);
    if (had) { f.focus(); f.setSelectionRange(s, e); }
    had = false;
  });
},

"char-counter"() {
  const f = document.querySelector("#d-cc"), n = document.querySelector("#d-ccn"), live = document.querySelector("#d-ccl"), MAX = 50;
  let band = "";
  const draw = () => {
    const len = f.value.length, left = MAX - len;
    const st = left < 0 ? "over" : len >= MAX * .8 ? "near" : "";
    n.dataset.st = st;
    n.textContent = st === "over" ? `${-left} over` : st === "near" ? `${left} left` : `${len} / ${MAX}`;
    st === "over" ? f.setAttribute("aria-invalid", "true") : f.removeAttribute("aria-invalid");
    const b = left < 0 ? "over" : left === 0 ? "zero" : left <= 10 ? "ten" : "";
    if (b === band) return;
    if (b === "over" || (b === "zero" && band !== "over")) { n.classList.remove("is-bump"); void n.offsetWidth; n.classList.add("is-bump"); }
    live.textContent = b === "over" ? "Over the 50 character limit" : b === "zero" ? "Limit reached" : b === "ten" ? `${left} characters left` : "";
    band = b;
  };
  f.addEventListener("input", draw); draw();
},

"pin-pad"() {
  const w = document.querySelector("#d-pin"), dots = document.querySelector("#d-pind"), m = document.querySelector("#d-pinm");
  const cells = [...dots.children], keys = [...w.querySelectorAll(".mi-keys button")], HINT = "Demo PIN: 123456";
  let pin = "", tries = 3, busy = false, locked = false, timer;
  const draw = () => {
    cells.forEach((c, i) => c.classList.toggle("is-fill", i < pin.length));
    dots.setAttribute("aria-label", `${pin.length} of 6 digits entered`);
  };
  const say = (t, c) => { m.style.color = c || ""; m.textContent = t; };
  const lock = on => { locked = on; keys.forEach(k => { if (k.dataset.k !== "forgot") k.disabled = on; }); };
  const lockout = () => {
    let s = 15; lock(true); clearInterval(timer);
    const tick = () => {
      if (s <= 0) { clearInterval(timer); lock(false); tries = 3; say(HINT); return; }
      say(`Too many wrong PINs. Try again in 0:${String(s).padStart(2, "0")}`, "var(--err)"); s--;
    };
    tick(); timer = setInterval(tick, 1000);
  };
  const submit = () => {
    busy = true; say("Checking");
    setTimeout(() => {
      if (pin === "123456") {
        dots.dataset.st = "ok"; say("PIN accepted", "var(--ok)");
        setTimeout(() => { pin = ""; dots.dataset.st = ""; busy = false; draw(); say(HINT); }, MI.T(2000));
        return;
      }
      tries--; dots.dataset.st = "err"; dots.classList.remove("mi-shake"); void dots.offsetWidth; dots.classList.add("mi-shake");
      if (tries > 0) say(`Wrong PIN. ${tries} ${tries > 1 ? "tries" : "try"} left.`, "var(--err)");
      setTimeout(() => { pin = ""; dots.dataset.st = ""; busy = false; draw(); if (tries <= 0) lockout(); }, MI.T(600));
    }, MI.T(500));
  };
  const press = k => {
    if (k === "forgot") { if (!locked) say("In the app, this opens PIN reset."); return; }
    if (busy || locked) return;
    if (k === "del") pin = pin.slice(0, -1);
    else if (pin.length < 6) pin += k;
    draw(); if (pin.length === 6) submit();
  };
  w.querySelector(".mi-keys").addEventListener("click", e => { const b = e.target.closest("button"); if (b) press(b.dataset.k); });
  w.addEventListener("keydown", e => {
    if (/^\d$/.test(e.key)) { e.preventDefault(); press(e.key); }
    else if (e.key === "Backspace") { e.preventDefault(); press("del"); }
  });
},

"skeleton-loader"() {
  const box = document.querySelector("#d-skel");
  const ROWS = [["Rina Hartono", "Repaid Rp 2.150.000", "On time"], ["CV Maju Jaya", "Funded Rp 25.000.000", "Active"], ["Budi Santoso", "Repaid Rp 980.000", "On time"]];
  const run = () => {
    box.setAttribute("aria-busy", "true");
    box.innerHTML = ROWS.map(() => '<div class="lr"><i class="av"></i><div class="t"><i class="mi-skel" style="width:70%"></i><i class="mi-skel" style="width:45%"></i></div><i class="mi-skel" style="width:52px"></i></div>').join("");
    setTimeout(() => {
      box.setAttribute("aria-busy", "false");
      box.innerHTML = ROWS.map(r => `<div class="lr mi-fade-in"><i class="av"></i><div class="t"><b>${r[0]}</b><span>${r[1]}</span></div><span class="k">${r[2]}</span></div>`).join("");
    }, MI.T(1600));
  };
  run(); document.querySelector("#d-skelb").addEventListener("click", run);
},

"progress-bar"() {
  const bar = document.querySelector("#d-bar"), pct = document.querySelector("#d-pct"); let t;
  document.querySelector("#d-progb").addEventListener("click", e => {
    clearInterval(t); let v = 0; const btn = e.currentTarget; bar.classList.remove("is-done"); btn.textContent = "Uploading";
    const set = n => { bar.firstElementChild.style.width = n + "%"; bar.setAttribute("aria-valuenow", n); pct.textContent = n + "%"; };
    set(0);
    t = setInterval(() => {
      v = Math.min(100, v + Math.round(8 + Math.random() * 18)); set(v);
      if (v >= 100) { clearInterval(t); bar.classList.add("is-done"); pct.textContent = "Uploaded"; btn.textContent = "Upload again"; }
    }, MI.T(380));
  });
},

"step-progress"() {
  const $ = s => document.querySelector(s);
  const lis = [...$("#d-steps").children], m = $("#d-stepm"), back = $("#d-stepb"), next = $("#d-stepn"), rej = $("#d-stepx");
  const NAMES = ["Your details", "ID photo", "Selfie", "Bank account"], N = NAMES.length;
  let st = ["done", "todo", "todo", "todo"], cur = 1;
  const render = () => {
    const had = document.activeElement;
    lis.forEach((li, i) => {
      const b = li.firstElementChild;
      li.dataset.st = i === cur && st[i] !== "err" ? "cur" : st[i];
      i === cur ? li.setAttribute("aria-current", "step") : li.removeAttribute("aria-current");
      b.disabled = !(st[i] === "done" && i !== cur);
      b.lastElementChild.textContent = st[i] === "done" ? ", completed" : st[i] === "err" ? ", needs attention" : "";
    });
    back.disabled = cur <= 0; rej.setAttribute("aria-disabled", st[1] !== "done"); // stays focusable so the keyboard order never changes
    next.textContent = cur < 0 ? "Start again" : "Continue";
    m.textContent = cur < 0 ? `All ${N} steps done. We are reviewing your application.` : `Step ${cur + 1} of ${N}: ${NAMES[cur]}` + (st[cur] === "err" ? " needs attention. The photo is blurry, so please take it again." : "");
    if (had && had.disabled) next.focus({ preventScroll: true }); // a control that just turned off must not drop focus to the page
  };
  next.addEventListener("click", () => {
    if (cur < 0) { st = ["done", "todo", "todo", "todo"]; cur = 1; }
    else { st[cur] = "done"; cur = st.findIndex(x => x !== "done"); }
    render();
  });
  back.addEventListener("click", () => { cur--; render(); });
  $("#d-steps").addEventListener("click", e => { const b = e.target.closest("button"); if (b && !b.disabled) { cur = lis.indexOf(b.parentElement); render(); } });
  rej.addEventListener("click", () => { if (rej.getAttribute("aria-disabled") === "true") return; st[1] = "err"; cur = 1; render(); });
  render();
},

"number-count-up"() {
  const fmt = n => "Rp " + Math.round(n).toLocaleString("id-ID");
  let bal = 125400000, shown = bal, raf;
  document.querySelector("#d-balb").addEventListener("click", () => {
    const add = 2350000, from = shown, to = (bal += add), el = document.querySelector("#d-bal"), d = document.querySelector("#d-delta");
    d.textContent = "+" + fmt(add); d.classList.remove("is-on"); void d.offsetWidth; d.classList.add("is-on");
    cancelAnimationFrame(raf);
    const dur = MI.off() ? 1 : 600 * MI.k(), t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - (1 - p) ** 3; shown = from + (to - from) * e; el.textContent = fmt(p < 1 ? shown : to); if (p < 1) raf = requestAnimationFrame(step); else shown = to; };
    raf = requestAnimationFrame(step);
  });
},

"inline-retry"() {
  const box = document.querySelector("#d-rtyb"), btn = document.querySelector("#d-rtyx"), msg = document.querySelector("#d-rtym"), list = box.querySelector(".mi-rty-list"), live = document.querySelector("#d-rtyl"), head = document.querySelector("#d-rtyh"), reset = document.querySelector("#d-rtyr");
  const ROWS = [["Rina Hartono", "Rp 2.150.000 · Today"], ["CV Maju Jaya", "Rp 4.375.000 · 2 Dec"], ["Toko Sinar Abadi", "Rp 1.020.000 · 28 Nov"]];
  let fails = 0;
  btn.addEventListener("click", () => {
    if (box.dataset.st === "busy") return;
    box.dataset.st = "busy"; btn.setAttribute("aria-disabled", "true"); live.textContent = "Loading repayments";
    const ok = document.querySelector('input[name="d-rtyo"]:checked').value === "ok";
    setTimeout(() => {
      btn.removeAttribute("aria-disabled");
      if (ok) {
        fails = 0; box.dataset.st = "ok"; reset.hidden = false;
        list.innerHTML = ROWS.map(r => `<div><span>${r[0]}</span><span class="num">${r[1]}</span></div>`).join("");
        live.textContent = "Repayments loaded"; head.focus({ preventScroll: true });
        return;
      }
      fails++; box.dataset.st = "err";
      msg.textContent = fails >= 3 ? "Still couldn't load. Check your connection, or contact support." : "Couldn't load repayments.";
      live.textContent = msg.textContent;
    }, MI.T(1200));
  });
  reset.addEventListener("click", () => { box.dataset.st = "err"; reset.hidden = true; fails = 0; msg.textContent = "Couldn't load repayments."; btn.focus(); });
},

"save-to-watchlist"() {
  const b = document.querySelector("#d-like"); let n = 38;
  b.addEventListener("click", () => {
    const on = !b.classList.contains("is-on"); b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on);
    n += on ? 1 : -1; document.querySelector("#d-likec").textContent = n + " lenders watching";
  });
},

"badge-bump"() {
  const bd = document.querySelector("#d-badge"); let n = 2;
  document.querySelector("#d-badgeb").addEventListener("click", () => {
    n++; bd.textContent = n > 99 ? "99+" : n; bd.classList.remove("is-bump"); void bd.offsetWidth; bd.classList.add("is-bump");
  });
},

"validate-on-pause"() {
  const f = document.querySelector("#d-acct"), m = document.querySelector("#d-acctm");
  let wait, req = 0, last = "";
  const set = (st, html) => { m.dataset.st = st; m.innerHTML = html; st === "err" ? f.setAttribute("aria-invalid", "true") : f.removeAttribute("aria-invalid"); };
  const check = final => {
    clearTimeout(wait);
    const v = f.value.replace(/[\s-]/g, "");
    if (!v) return set("", "");
    if (/\D/.test(v)) return set("err", "Numbers only. Remove letters or symbols.");
    if (v.length > 10) return set("err", `BCA account numbers have 10 digits. You entered ${v.length}.`);
    if (v.length < 10) return final ? set("err", `BCA account numbers have 10 digits. You entered ${v.length}.`) : set("hint", `${10 - v.length} more digit${v.length === 9 ? "" : "s"}`);
    if (v === last && m.dataset.st) return;
    last = v; const id = ++req;
    set("busy", '<span class="mi-spin"></span>Checking account');
    setTimeout(() => {
      if (id !== req) return; // a newer keystroke happened; ignore this old answer
      v === "0000000000" ? set("err", "No BCA account with this number. Check and try again.") : set("ok", "Account holder: RINA HARTONO");
    }, MI.T(900));
  };
  f.addEventListener("input", () => { req++; last = ""; if (m.dataset.st !== "hint") set("", ""); clearTimeout(wait); wait = setTimeout(() => check(false), MI.T(700)); });
  f.addEventListener("paste", () => setTimeout(() => check(false), 0));
  f.addEventListener("blur", () => check(true));
},

"otp-input"() {
  const input = document.querySelector("#d-otpi"), box = document.querySelector("#d-otp"), msg = document.querySelector("#d-otpm"), resend = document.querySelector("#d-otpr");
  const cells = [...box.querySelectorAll("span")], HINT = "Demo code: 123456";
  let tries = 3, timer, started = false;
  const draw = () => {
    const v = input.value;
    cells.forEach((c, i) => {
      const had = c.textContent; c.textContent = v[i] || "";
      c.classList.toggle("is-cur", document.activeElement === input && i === Math.min(v.length, 5));
      if (v[i] && !had) { c.classList.remove("is-fill"); void c.offsetWidth; c.classList.add("is-fill"); }
    });
  };
  const say = (t, color) => { msg.style.color = color || ""; msg.innerHTML = t; };
  const countdown = () => {
    let s = 30; clearInterval(timer);
    const tick = () => {
      if (s <= 0) { clearInterval(timer); resend.disabled = false; resend.textContent = "Resend code"; }
      else { resend.disabled = true; resend.textContent = `Resend code in 0:${String(s).padStart(2, "0")}`; s--; }
    };
    tick(); timer = setInterval(tick, 1000);
  };
  input.addEventListener("focus", () => { if (!started) { started = true; countdown(); } const n = input.value.length; input.setSelectionRange(n, n); draw(); });
  input.addEventListener("blur", draw);
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(0, 6);
    if (box.dataset.st === "err") { box.dataset.st = ""; say(HINT); }
    draw();
    if (input.value.length < 6) return;
    const v = input.value; box.dataset.st = "busy"; input.disabled = true; say('<span class="mi-spin"></span> Verifying');
    setTimeout(() => {
      if (v === "123456") {
        box.dataset.st = "ok"; say("Verified", "var(--ok)");
        setTimeout(() => { input.disabled = false; input.value = ""; box.dataset.st = ""; say(HINT); draw(); }, MI.T(2500));
        return;
      }
      tries--; box.dataset.st = "err"; box.classList.remove("mi-shake"); void box.offsetWidth; box.classList.add("mi-shake"); input.value = "";
      if (tries > 0) { input.disabled = false; say(`Wrong code. ${tries} ${tries > 1 ? "tries" : "try"} left.`, "var(--err)"); input.focus(); }
      else say("Too many wrong codes. Request a new one.", "var(--err)");
      draw();
    }, MI.T(800));
  });
  resend.addEventListener("click", () => { tries = 3; input.disabled = false; input.value = ""; box.dataset.st = ""; say("New code sent. " + HINT); draw(); countdown(); input.focus(); });
},

"amount-input"() {
  const f = document.querySelector("#d-amt"), m = document.querySelector("#d-amtm");
  const BAL = 125400000, DEF = "Min Rp 100.000 · Balance Rp 125.400.000", fmt = n => n.toLocaleString("id-ID");
  const check = final => {
    const n = +f.value.replace(/\D/g, "") || 0, over = n > BAL, low = final && n > 0 && n < 100000;
    over || low ? f.setAttribute("aria-invalid", "true") : f.removeAttribute("aria-invalid");
    m.style.color = over || low ? "var(--err)" : "";
    m.textContent = over ? "More than your balance of Rp 125.400.000" : low ? "Minimum is Rp 100.000" : n ? `You will fund Rp ${fmt(n)}` + (n < 100000 ? " · min Rp 100.000" : "") : DEF;
  };
  f.addEventListener("input", () => {
    const s = f.value.replace(/,\d{0,2}$/, "");                        // drop ",00" decimals from pasted amounts
    const before = s.slice(0, f.selectionStart).replace(/\D/g, "").length; // digits left of the caret
    const d = s.replace(/\D/g, "").replace(/^0+/, "").slice(0, 13);
    f.value = d ? fmt(+d) : "";
    let p = 0, c = 0; while (p < f.value.length && c < before) { if (/\d/.test(f.value[p])) c++; p++; }
    f.setSelectionRange(p, p); check(false);
  });
  f.addEventListener("blur", () => check(true));
  document.querySelectorAll("[data-amt]").forEach(b => b.addEventListener("click", () => { f.value = fmt(b.dataset.amt === "max" ? BAL : +b.dataset.amt); check(false); }));
},

"transaction-status"() {
  const $ = s => document.querySelector(s);
  const tx = $("#d-txn").firstElementChild, t = $("#d-txnt"), s = $("#d-txns"), a = $("#d-txna"); let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, MI.T(ms)));
  const done = (st, title, acts) => { tx.dataset.st = st; t.textContent = title; s.textContent = ""; a.innerHTML = acts; t.focus({ preventScroll: true }); };
  // Retry sends the same reference (the idempotency key), so the bank can never move the money twice.
  const run = retry => {
    if (tx.dataset.st === "busy") return;
    const mode = retry ? "ok" : $("input[name=d-txno]:checked").value;
    tx.dataset.st = "busy"; t.textContent = "Processing your withdrawal"; s.textContent = "This usually takes a few seconds."; a.innerHTML = "";
    if (mode === "slow") later(() => { s.innerHTML = 'Still processing. You can leave this page; we will notify you when it lands. <button class="lnk" data-act="hist">View history</button>'; a.innerHTML = '<button class="b" data-act="done">Back</button>'; }, 8000);
    else if (mode === "fail") later(() => done("fail", "Withdrawal failed", '<button class="b pri" data-act="retry">Try again</button><button class="b" data-act="done">Back</button>'), 1500);
    else later(() => done("ok", "Withdrawal successful", '<button class="b" data-act="done">Done</button>'), 1500);
  };
  $("#d-txnb").addEventListener("click", () => run(false));
  $("#d-txn").addEventListener("click", e => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    if (b.dataset.act === "retry") run(true);
    else if (b.dataset.act === "hist") s.firstChild.nodeValue = "History opens here in the app. ";
    else { timers.forEach(clearTimeout); timers = []; tx.dataset.st = "idle"; t.textContent = ""; s.textContent = ""; a.innerHTML = ""; $("#d-txnb").focus({ preventScroll: true }); }
  });
},

"status-chip"() {
  const chip = document.querySelector("#d-chip"), btn = document.querySelector("#d-chipb"), live = document.querySelector("#d-chipl"), t = chip.querySelector(".mi-chip-t");
  const ST = [["funding", "Funding"], ["funded", "Funded"], ["repaying", "Repaying"], ["late", "Late 3 days"], ["repaid", "Repaid"]];
  let i = 0, clean;
  btn.addEventListener("click", () => {
    i = (i + 1) % ST.length;
    const w0 = chip.offsetWidth;
    t.querySelectorAll(".is-out").forEach(s => s.remove());
    t.lastElementChild.className = "is-out";
    const nu = document.createElement("span"); nu.className = "is-in"; nu.textContent = ST[i][1]; t.appendChild(nu);
    chip.dataset.st = ST[i][0];
    const w1 = chip.offsetWidth;
    chip.style.width = w0 + "px"; void chip.offsetWidth; chip.style.width = w1 + "px";
    chip.classList.remove("is-pulse"); void chip.offsetWidth; chip.classList.add("is-pulse");
    live.textContent = `Loan LN-1042 is now ${ST[i][1]}`;
    clearTimeout(clean); clean = setTimeout(() => { chip.style.width = ""; t.querySelectorAll(".is-out").forEach(s => s.remove()); }, MI.T(320));
  });
},

"auto-save"() {
  const f = document.querySelector("#d-as"), s = document.querySelector("#d-ass"), t = document.querySelector("#d-ast"), x = document.querySelector("#d-asx"), live = document.querySelector("#d-asl");
  let wait, slow, settle, saving = false, again = false, dirty = false;
  const hhmm = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  let shown = "";
  const set = (st, html, say) => {
    if (say) live.textContent = say;
    if (s.dataset.st === st && shown === html) return;
    shown = html; s.dataset.st = st; t.innerHTML = html; t.classList.remove("is-in"); void t.offsetWidth; t.classList.add("is-in");
  };
  const save = () => {
    clearTimeout(wait); if (!dirty) return;
    if (saving) { again = true; return; }
    saving = true; dirty = false; clearTimeout(settle);
    slow = setTimeout(() => set("saving", "Saving…"), MI.T(300));
    setTimeout(() => {
      clearTimeout(slow); saving = false;
      if (x.checked) { dirty = true; again = false; set("err", 'Couldn’t save. <button class="lnk" type="button">Retry</button>', "Couldn't save. Your text is kept on this device."); return; }
      set("saved", "Saved", "Saved");
      settle = setTimeout(() => set("idle", "Saved at " + hhmm()), MI.T(2000));
      if (again) { again = false; dirty = true; save(); }
    }, MI.T(900));
  };
  f.addEventListener("input", () => {
    dirty = true; clearTimeout(wait);
    if (!saving && s.dataset.st !== "err") { clearTimeout(settle); set("idle", "Unsaved changes"); }
    wait = setTimeout(save, MI.T(1000));
  });
  f.addEventListener("blur", save);
  s.addEventListener("click", e => { if (e.target.closest("button")) save(); });
  x.addEventListener("change", () => { if (!x.checked && s.dataset.st === "err") save(); });
},

"pull-to-refresh"() {
  const frame = document.querySelector("#d-ptr"), list = document.querySelector("#d-ptrl"), ind = frame.querySelector(".mi-ptr-ind"), icon = ind.firstElementChild, status = document.querySelector("#d-ptrs");
  const row = r => `<div class="lr"><i class="av"></i><div class="t"><b>${r[0]}</b><span>${r[1]}</span></div><span class="k">${r[2]}</span></div>`;
  list.innerHTML = [["Rina Hartono", "Repaid Rp 2.150.000", "2m"], ["CV Maju Jaya", "Funded Rp 25.000.000", "1h"], ["Budi Santoso", "Repaid Rp 980.000", "3h"], ["Toko Sumber Rezeki", "Funded Rp 7.500.000", "5h"], ["Dewi Lestari", "Repaid Rp 1.200.000", "1d"]].map(row).join("");
  const NEW = [["PT Sinar Abadi", "Funded Rp 15.000.000", "now"], ["Agus Pratama", "Repaid Rp 640.000", "now"], ["Sari Wulandari", "Repaid Rp 3.400.000", "now"]];
  const THRESHOLD = 64, MAX = 96;
  let y0 = null, d = 0, busy = false, n = 0;
  const set = (dist, dragging) => {
    d = dist; frame.classList.toggle("is-drag", !!dragging);
    list.style.transform = dist ? `translateY(${dist}px)` : "";
    ind.style.transform = `translate(-50%,${dist - 44}px)`; ind.style.opacity = Math.min(1, dist / THRESHOLD);
    if (!busy) icon.style.transform = `rotate(${Math.min(1, dist / THRESHOLD) * 300}deg)`;
    ind.classList.toggle("is-ready", dist >= THRESHOLD);
  };
  const refresh = () => {
    if (busy) return; busy = true; frame.scrollTop = 0;
    ind.classList.add("is-busy"); set(THRESHOLD - 8); list.setAttribute("aria-busy", "true"); status.textContent = "Refreshing…";
    setTimeout(() => {
      list.insertAdjacentHTML("afterbegin", row(NEW[n++ % NEW.length])); list.firstElementChild.classList.add("mi-ptr-new");
      list.setAttribute("aria-busy", "false"); ind.classList.remove("is-busy"); busy = false; set(0);
      status.textContent = "Updated just now · 1 new";
    }, MI.T(1200));
  };
  const move = (y, e) => {
    if (y0 === null) return; const dy = y - y0;
    if (dy <= 0) { if (d) set(0, true); return; }
    if (e.cancelable) e.preventDefault();
    set(Math.min(MAX, dy * .5), true); // half speed = resistance
  };
  const end = () => { if (y0 === null) return; y0 = null; d >= THRESHOLD ? refresh() : set(0); };
  frame.addEventListener("touchstart", e => { if (!busy && frame.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
  frame.addEventListener("touchmove", e => move(e.touches[0].clientY, e), { passive: false });
  frame.addEventListener("touchend", end); frame.addEventListener("touchcancel", end);
  frame.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || busy || frame.scrollTop > 0) return; y0 = e.clientY; e.preventDefault(); });
  addEventListener("pointermove", e => { if (e.pointerType === "mouse") move(e.clientY, e); });
  addEventListener("pointerup", e => { if (e.pointerType === "mouse") end(); });
  document.querySelector("#d-ptrb").addEventListener("click", refresh);
},

"drag-to-reorder"() {
  const list = document.querySelector("#d-ro"), status = document.querySelector("#d-ros");
  const GRIP = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>';
  list.innerHTML = ["Verify KTP", "Check credit score", "Approve limit", "Send agreement"].map((t, i) => `<li data-n="${t}"><span class="k num">${i + 1}</span><span>${t}</span><button class="mi-grip" aria-label="Move ${t}. Use arrow keys.">${GRIP}</button></li>`).join("");
  const announce = it => { const a = [...list.children]; a.forEach((x, j) => x.firstElementChild.textContent = j + 1); status.textContent = `${it.dataset.n} moved to position ${a.indexOf(it) + 1} of ${a.length}`; };
  let drag = null;
  list.addEventListener("pointerdown", e => {
    const h = e.target.closest(".mi-grip"); if (!h || drag) return; e.preventDefault();
    const it = h.closest("li"), items = [...list.children], i = items.indexOf(it);
    drag = { it, items, i, to: i, y0: e.clientY, step: it.offsetHeight + 8 };
    h.setPointerCapture(e.pointerId); it.classList.add("is-lift");
  });
  list.addEventListener("pointermove", e => {
    if (!drag) return; const { it, items, i, step } = drag, dy = e.clientY - drag.y0;
    it.style.transform = `translateY(${dy}px) scale(1.02)`;
    const to = Math.max(0, Math.min(items.length - 1, i + Math.round(dy / step)));
    if (to === drag.to) return; drag.to = to;
    items.forEach((x, j) => { if (x !== it) x.style.transform = i < j && j <= to ? `translateY(${-step}px)` : to <= j && j < i ? `translateY(${step}px)` : ""; });
  });
  const drop = () => {
    if (!drag) return; const { it, items, i, to, step } = drag; drag = null;
    it.classList.add("is-settle"); it.style.transform = `translateY(${(to - i) * step}px)`;
    setTimeout(() => {
      list.classList.add("no-tr"); items.forEach(x => x.style.transform = ""); it.classList.remove("is-lift", "is-settle");
      if (to !== i) list.insertBefore(it, to > i ? items[to].nextSibling : items[to]);
      void list.offsetWidth; list.classList.remove("no-tr");
      if (to !== i) announce(it);
    }, MI.T(220));
  };
  list.addEventListener("pointerup", drop); list.addEventListener("pointercancel", drop);
  list.addEventListener("keydown", e => {
    const h = e.target.closest(".mi-grip"); if (!h || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return; e.preventDefault();
    const it = h.closest("li"), prev = it.previousElementSibling, next = it.nextElementSibling;
    if (e.key === "ArrowUp" && prev) list.insertBefore(it, prev); else if (e.key === "ArrowDown" && next) list.insertBefore(next, it); else return;
    h.focus(); announce(it);
  });
},

"swipe-actions"() {
  const list = document.querySelector("#d-swp"), status = document.querySelector("#d-swps"), W = 88;
  list.innerHTML = [["Repayment received", "Rp 2.150.000 from Rina Hartono"], ["New loan on marketplace", "CV Maju Jaya · 12.5% p.a."], ["Agreement signed", "Loan LN-1042"]].map(r => `<div class="mi-swipe"><div><button class="act">Archive</button><div class="fg"><b>${r[0]}</b><span>${r[1]}</span></div></div></div>`).join("");
  const set = (r, open) => { r.classList.toggle("is-open", open); const f = r.querySelector(".fg"); f.classList.remove("is-drag"); f.style.transform = open ? `translateX(${-W}px)` : ""; };
  list.querySelectorAll(".mi-swipe").forEach(r => {
    const f = r.querySelector(".fg"); let x0 = null, ox = 0, dx = 0;
    f.addEventListener("pointerdown", e => {
      x0 = e.clientX; ox = dx = r.classList.contains("is-open") ? -W : 0; f.setPointerCapture(e.pointerId);
      list.querySelectorAll(".mi-swipe.is-open").forEach(o => { if (o !== r) set(o, false); });
    });
    f.addEventListener("pointermove", e => {
      if (x0 === null) return; let x = ox + e.clientX - x0;
      if (x > 0) x = 0; if (x < -W) x = -W + (x + W) * .3; // resistance past the action
      dx = x; f.classList.add("is-drag"); f.style.transform = `translateX(${x}px)`;
    });
    const up = () => { if (x0 === null) return; x0 = null; set(r, Math.abs(dx - ox) < 4 ? false : dx < -W / 2); };
    f.addEventListener("pointerup", up); f.addEventListener("pointercancel", up);
    const act = r.querySelector(".act");
    act.addEventListener("focus", () => set(r, true));
    act.addEventListener("click", () => {
      const next = r.nextSibling; r.classList.add("is-gone");
      const t = setTimeout(() => { r.remove(); r.classList.remove("is-gone"); set(r, false); }, MI.T(240));
      status.innerHTML = 'Archived. <button class="lnk">Undo</button>';
      status.querySelector("button").onclick = () => { clearTimeout(t); if (!r.parentNode) list.insertBefore(r, next && next.parentNode === list ? next : null); r.classList.remove("is-gone"); set(r, false); status.textContent = "Restored"; };
    });
  });
}

};

if (typeof module !== "undefined") module.exports = { DEMOS };
