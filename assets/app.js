/* Gallery page: renders every pattern from patterns.js and wires the controls. */
{
const REPO = "https://github.com/andricuno/micro-interactions-library/tree/main/interactions/";
const $ = s => document.querySelector(s);
const root = document.documentElement;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const T = I18N.t, tx = I18N.tx, SL = I18N.spec || { avoid: "Avoid", trigger: "Trigger", rules: "Rules", feedback: "Feedback", edge: "Edge cases", timing: "Timing", a11y: "Accessibility" };
let K = 1;
const off = () => root.classList.contains("nomo");
window.MI = { T: ms => ms * K, off, k: () => K };

$("#pcss").textContent = PATTERNS.map(p => p.css).join("\n");
$("#tokpre").innerHTML = esc(TOKENS_CSS).replace(/(\/\*[^*]*\*\/)/g, '<span class="c">$1</span>').replace(/(--[a-z-]+)(?=:)/g, '<span class="p">$1</span>');
const DURS = [...TOKENS_CSS.split("@media")[0].matchAll(/--dur-([a-z]+):(\d+)ms/g)].map(m => [m[1], +m[2]]).sort((a, b) => a[1] - b[1]);
const DMAX = Math.max(...DURS.map(d => d[1]));
$("#durs").innerHTML = DURS.map(d => `<div class="dr"><span class="mono">--dur-${d[0]}</span><i style="width:${d[1] / DMAX * 100}%"></i><span>${d[1]}ms</span></div>`).join("");
$("#rules").innerHTML = RULES.map(r => `<li><b>${esc(r[0])}</b><span>${esc(r[1])}</span></li>`).join("");

/* timing scale and easing lanes */
const TOK = [["instant", 100, T("press, hover color")], ["fast", 150, T("hover, menus, labels")], ["base", 220, T("toggles, tabs, exits")], ["slow", 300, T("toasts, sheets, dialogs")], ["slower", 450, T("large panels")]];
const EASE = [["ease-out", ".2,.8,.2,1", T("things entering")], ["ease-in", ".4,0,1,1", T("things leaving")], ["ease-move", ".4,0,.2,1", T("things moving on screen")], ["linear", "0,0,1,1", T("spinners only")]];
let cur = 2;
$("#toks").innerHTML = TOK.map((t, i) => `<button class="chip" aria-pressed="${i === cur}" data-i="${i}">${t[0]} ${t[1]}ms</button>`).join("");
$("#lanes").innerHTML = EASE.map(e => {
  const c = e[1].split(",").map(Number);
  return `<div class="lane"><span class="n">${e[0]}<small>${e[2]}</small></span><svg viewBox="-2 -2 52 36" aria-hidden="true"><path d="M0 32 C${c[0] * 48} ${32 - c[1] * 32} ${c[2] * 48} ${32 - c[3] * 32} 48 0"/></svg><div class="trk"><i class="dot" data-e="cubic-bezier(${e[1]})"></i></div></div>`;
}).join("");

const svg = $("#ruler");
const drawRuler = () => {
  const W = svg.clientWidth, H = svg.clientHeight, x = v => v / 500 * W, base = H - 26, sm = W < 520;
  let s = `<rect x="0" y="${base - 40}" width="${x(100)}" height="40" fill="var(--track)" opacity=".35"/>`;
  s += `<text x="4" y="${base - 46}" font-size="13" fill="var(--muted)">${sm ? T("too fast") : T("under 100ms: barely noticed")}</text>`;
  s += `<line x1="0" y1="${base}" x2="${W}" y2="${base}" stroke="var(--ink)"/>`;
  for (let v = 0; v <= 500; v += 50) {
    const big = v % 100 === 0;
    s += `<line x1="${x(v)}" y1="${base}" x2="${x(v)}" y2="${base + (big ? 8 : 4)}" stroke="var(--ink)"/>`;
    if (big && (!sm || v % 200 === 0 || v === 500)) s += `<text x="${x(v)}" y="${base + 22}" font-size="13" fill="var(--muted)" text-anchor="${v === 0 ? "start" : v === 500 ? "end" : "middle"}">${v}${v === 500 ? "ms" : ""}</text>`;
  }
  TOK.forEach((t, i) => {
    const on = i === cur, X = x(t[1]), ly = i % 2 ? base - 58 : base - 80;
    s += `<line x1="${X}" y1="${on ? ly + 6 : base - 30}" x2="${X}" y2="${base}" stroke="${on ? "var(--accent)" : "var(--ink)"}" stroke-width="${on ? 2.5 : 1}"/>`;
    if (on) s += `<circle cx="${X}" cy="${base}" r="5" fill="var(--accent)"/><text x="${X}" y="${ly}" font-size="13" font-weight="500" fill="var(--ink)" text-anchor="middle">${t[0]}</text>`;
  });
  if (!sm) s += `<text x="${W}" y="${base - 46}" font-size="13" fill="var(--muted)" text-anchor="end">${T("past 500ms feels slow")}</text>`;
  svg.innerHTML = s;
};
const rulerObs = new ResizeObserver(drawRuler); rulerObs.observe(svg);

const play = () => {
  const d = TOK[cur][1] * K * (off() ? 0.001 : 1);
  document.querySelectorAll(".dot").forEach(el => {
    el.style.transition = "none"; el.style.transform = "none"; void el.offsetWidth;
    el.style.transition = `transform ${d}ms ${el.dataset.e}`;
    el.style.transform = `translateX(${el.parentElement.clientWidth - 14}px)`;
  });
};
const setTok = i => {
  cur = i;
  document.querySelectorAll("#toks .chip").forEach((c, j) => c.setAttribute("aria-pressed", j === i));
  $("#ro").textContent = TOK[i][1] + "ms";
  $("#rol").textContent = "--dur-" + TOK[i][0] + " · " + TOK[i][2];
  drawRuler(); play();
};
$("#toks").addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) setTok(+b.dataset.i); });
$("#play").addEventListener("click", play);
/* the speed panel stays folded until asked for, and plays once when opened */
const sb = $("#speedb"), sp = $("#speed");
sb.addEventListener("click", () => {
  const on = sb.getAttribute("aria-expanded") !== "true";
  sb.setAttribute("aria-expanded", on); sp.hidden = !on;
  if (on) { drawRuler(); setTimeout(() => { if (!off()) play(); }, 250); }
});

/* pattern cards */
const cats = ["All", ...new Set(PATTERNS.map(p => p.cat))]; // English keys; labels are translated
$("#cats").innerHTML = cats.map((c, i) => `<button class="chip" aria-pressed="${i === 0}" data-c="${esc(c)}">${esc(tx(c))}</button>`).join("");
const MS = { instant: 100, fast: 150, base: 220, slow: 300, slower: 450, spin: 700, count: 600 };
const tlabel = t => {
  const d = /--dur-([a-z]+)/.exec(t), e = /--ease-([a-z]+)/.exec(t);
  return d && MS[d[1]] ? `<span class="st-t mono" aria-hidden="true">${MS[d[1]]}ms${e ? " · ease-" + e[1] : ""}</span>` : "";
};
/* Autoplay: [selector to click, ms to hold before clicking it again (0 = no undo)] */
const AUTO = {
  "toggle-switch": ["#d-sw", 1400], "checkbox": [".mi-check input", 1400], "segmented-control": ["#d-seg button:nth-of-type(3)", 0],
  "accordion": ["#d-acc", 1800], "save-to-watchlist": ["#d-like", 1600], "toast": ["#d-toastb", 0],
  "loading-button": ["#d-load", 0], "skeleton-loader": ["#d-skelb", 0], "progress-bar": ["#d-progb", 0],
  "number-count-up": ["#d-balb", 0], "badge-bump": ["#d-badgeb", 0],
  "play-pause": ["#d-play", 1800], "password-toggle": ["#d-pwb", 1600], "status-chip": ["#d-chipb", 0]
};
const runAuto = id => {
  const a = AUTO[id], el = a && document.querySelector(a[0]); if (!el) return;
  el.click();
  if (id === "segmented-control") setTimeout(() => document.querySelector("#d-seg button").click(), MI.T(1600));
  else if (a[1]) setTimeout(() => el.click(), MI.T(a[1]));
};
const li = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
$("#grid").innerHTML = PATTERNS.map((p, i) => `<article class="card" id="${p.id}" data-c="${esc(p.cat)}">
<div class="ch"><span class="lbl"><span class="n">${String(i + 1).padStart(2, "0")}</span> <span class="c">${esc(tx(p.cat))}</span></span><h3><a href="interactions/${p.id}/">${esc(p.name)}</a></h3></div>
<div class="stage">${p.demo}${tlabel(p.timing)}${AUTO[p.id] ? `<button class="st-r" data-replay="${p.id}" aria-label="${esc(T("Replay {name} demo", { name: p.name }))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/></svg></button>` : ""}</div>
<div class="cb"><p class="use">${esc(p.use)}</p>
<div class="acts"><button class="cp pri" data-css="${p.id}">${T("Copy CSS")}</button><button class="mi-acc-h more" aria-expanded="false" aria-controls="sp-${p.id}">${T("Spec")}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><span class="sp"></span><button class="cp ic" data-spec="${p.id}" aria-label="${T("Copy spec as Markdown")}" title="${T("Copy spec")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6v3H9zM9 5.5H6.5A1.5 1.5 0 0 0 5 7v12.5A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V7a1.5 1.5 0 0 0-1.5-1.5H15M9 12h6M9 16h4"/></svg></button><a class="cp ic" href="interactions/${p.id}/" aria-label="${esc(T("Open {name} on its own page", { name: p.name }))}" title="${T("Open on its own")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/></svg></a><a class="cp ic" href="${REPO}${p.id}" aria-label="${esc(T("{name} source on GitHub", { name: p.name }))}" title="${T("Source")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/></svg></a></div>
<div class="mi-acc-b" id="sp-${p.id}"><div><div class="spec"><p class="avoid">${SL.avoid}: ${esc(p.avoid)}</p>
<dl><dt>${SL.trigger}</dt><dd>${esc(p.trigger)}</dd><dt>${SL.rules}</dt><dd>${li(p.rules)}</dd><dt>${SL.feedback}</dt><dd>${esc(p.feedback)}</dd><dt>${SL.edge}</dt><dd>${li(p.edge)}</dd><dt>${SL.timing}</dt><dd><code>${esc(p.timing)}</code></dd><dt>${SL.a11y}</dt><dd>${esc(p.a11y)}</dd></dl>
<pre>${esc(prettyCss(p.css))}</pre></div></div></div></div></article>`).join("");

const count = () => { $("#cnt").textContent = T("Showing {n} of {t}", { n: document.querySelectorAll(".card:not([hidden])").length, t: PATTERNS.length }); };
count();
$("#cats").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  document.querySelectorAll("#cats .chip").forEach(c => c.setAttribute("aria-pressed", c === b));
  document.querySelectorAll(".card").forEach(c => {
    c.hidden = !(b.dataset.c === "All" || c.dataset.c === b.dataset.c);
    c.classList.remove("mi-fade-in"); if (!c.hidden) { void c.offsetWidth; c.classList.add("mi-fade-in"); }
  });
  count();
});

const copy = async (btn, text) => {
  const ic = btn.classList.contains("ic"), old = ic ? btn.title : btn.textContent;
  let msg;
  try { await navigator.clipboard.writeText(text); msg = T("Copied"); } catch (_) { msg = ic ? T("Copy blocked") : T("Copying is blocked. Open the spec and select the text."); }
  if (ic) { btn.title = msg; btn.classList.add("is-done"); } else btn.textContent = msg;
  setTimeout(() => { if (ic) { btn.title = old; btn.classList.remove("is-done"); } else btn.textContent = old; }, 1500);
};
document.addEventListener("click", e => {
  const b = e.target.closest("[data-spec],[data-css]"); if (!b) return;
  const p = PATTERNS.find(q => q.id === (b.dataset.spec || b.dataset.css));
  copy(b, b.dataset.spec ? specMd(p, I18N.spec, tx) : prettyCss(p.css));
});
$("#cptok").addEventListener("click", e => copy(e.currentTarget, TOKENS_CSS));

/* motion and slow-mo switches */
const mo = $("#motion"), sl = $("#slow");
const setMotion = on => { mo.setAttribute("aria-checked", on); root.classList.toggle("nomo", !on); };
if (matchMedia("(prefers-reduced-motion: reduce)").matches) setMotion(false);
mo.addEventListener("click", () => setMotion(mo.getAttribute("aria-checked") !== "true"));
sl.addEventListener("click", () => {
  const on = sl.getAttribute("aria-checked") !== "true";
  sl.setAttribute("aria-checked", on); K = on ? 3 : 1; root.style.setProperty("--mi-s", K);
});

/* collapsibles: spec panels */
const setOpen = (btn, on) => {
  btn.setAttribute("aria-expanded", on);
  const panel = document.getElementById(btn.getAttribute("aria-controls"));
  panel.inert = !on; panel.classList.toggle("is-open", on);
};
document.querySelectorAll(".more").forEach(b => setOpen(b, false));
document.addEventListener("click", e => {
  const b = e.target.closest(".more"); if (!b) return;
  const on = b.getAttribute("aria-expanded") !== "true";
  setOpen(b, on);
});
const ex = $("#expall");
ex.addEventListener("click", () => {
  const on = ex.getAttribute("aria-pressed") !== "true";
  ex.setAttribute("aria-pressed", on); ex.textContent = on ? T("Collapse all specs") : T("Expand all specs");
  document.querySelectorAll(".more").forEach(b => setOpen(b, on));
});

I18N.page(); I18N.watch($("#grid"));
Object.values(DEMOS).forEach(fn => fn());

/* sticky bar height feeds scroll-padding, and a #card link lands below the bar even after fonts load */
const bar = $(".bar"), setBar = () => root.style.setProperty("--bar-h", bar.offsetHeight + "px");
setBar(); new ResizeObserver(setBar).observe(bar);
let hc = null; try { hc = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (_) {}
if (hc && hc.classList.contains("card")) {
  let moved = false;
  ["wheel", "touchmove", "keydown", "pointerdown"].forEach(t => addEventListener(t, () => { moved = true; }, { once: true, passive: true }));
  hc.scrollIntoView();
  document.fonts.ready.then(() => { if (!moved) hc.scrollIntoView(); });
}

/* play each demo once as it scrolls into view, unless motion is off */
document.addEventListener("click", e => { const b = e.target.closest("[data-replay]"); if (b) runAuto(b.dataset.replay); });
const seen = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  seen.unobserve(en.target);
  if (!off()) setTimeout(() => runAuto(en.target.id), 300);
}), { threshold: 0.6 });
Object.keys(AUTO).forEach(id => { const c = document.getElementById(id); if (c) seen.observe(c); });

/* mobile: settings live behind the View button */
const vb = $("#viewb"), vw = $("#vw");
const setVw = on => { vb.setAttribute("aria-expanded", on); vw.classList.toggle("is-open", on); };
vb.addEventListener("click", () => setVw(vb.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", e => { if (e.key === "Escape" && vw.classList.contains("is-open")) { setVw(false); vb.focus(); } });
document.addEventListener("pointerdown", e => { if (vw.classList.contains("is-open") && !e.target.closest("#vw,#viewb")) setVw(false); });
$("#cats").addEventListener("click", e => { if (e.target.closest(".chip")) setVw(false); });
}
