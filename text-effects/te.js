/* Text effects page: builds the cards, runs the JS effects on one clock, and handles language,
   filters, copy and the motion switch. Bahasa is the default; ?lang=en shows English. */
{
const $ = s => document.querySelector(s);
const root = document.documentElement;
const lang = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "id";
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const UI = {
  id: { all: "Semua", aka: "Nama lain", why: "Dipakai untuk", copy: "Salin prompt", copied: "Tersalin", blocked: "Tidak bisa menyalin. Pilih teksnya lalu salin.", code: "Lihat kode", count: "{n} efek", motion: "Gerak" },
  en: { all: "All", aka: "Also called", why: "Use it for", copy: "Copy prompt", copied: "Copied", blocked: "Couldn't copy. Select the text and copy it yourself.", code: "Show code", count: "{n} effects", motion: "Motion" }
}[lang];

/* static text: English in the HTML, Bahasa in data-id */
root.lang = lang;
if (lang === "en") document.title = root.dataset.titleEn;
else document.querySelectorAll("[data-id]").forEach(el => { el.innerHTML = el.dataset.id; });
document.querySelectorAll(".lang a").forEach(a => {
  a.href = "?lang=" + a.dataset.lang;
  if (a.dataset.lang === lang) a.setAttribute("aria-current", "true");
});
document.querySelectorAll("a[data-keep-lang]").forEach(a => { if (lang === "en") a.href += "?lang=en"; });

/* cut the sample text into pieces the CSS can stagger */
const build = (e, text) => {
  const s = e.split;
  if (s === "chars") {
    const cs = [...text], mid = (cs.length - 1) / 2;
    return cs.map((c, i) => `<span class="l" style="--i:${i};--o:${(i - mid).toFixed(1)}">${esc(c)}</span>`).join("");
  }
  if (s === "words" || s === "mask") {
    let i = 0;
    return text.split("\n").map(line => line.split(" ").map(w => s === "mask"
      ? `<span class="m"><span class="w" style="--i:${i++}">${esc(w)}</span></span>`
      : `<span class="w" style="--i:${i++}">${esc(w)}</span>`).join(" ")).join("<br>");
  }
  if (s === "mark") return esc(text).replace(/\[(.+?)\]/, "<mark>$1</mark>");
  if (s === "slot") {
    const [pre, ...w] = text.split("|");
    return `${esc(pre)}<span class="win"><span class="reel">${[...w, w[0]].map(x => `<span>${esc(x)}</span>`).join("")}</span></span>`;
  }
  if (s === "stack") return text.split("|").map((w, i) => `<span class="w" style="--i:${i}">${esc(w)}</span>`).join("");
  if (s === "svg") return `<svg viewBox="0 0 640 150" aria-hidden="true"><text x="320" y="118" text-anchor="middle">${esc(text)}</text></svg>`;
  if (s === "odo") {
    const num = (+text).toLocaleString(lang === "id" ? "id-ID" : "en-US"), reel = [...Array(20)].map((_, k) => `<span>${k % 10}</span>`).join("");
    let i = 0;
    return "Rp\u00a0" + [...num].map(c => /\d/.test(c) ? `<span class="dg"><span class="rl" style="--d:${c};--i:${i++}">${reel}</span></span>` : `<span>${esc(c)}</span>`).join("");
  }
  if (s === "strike") { const [pre, a, b] = text.split("|"); return `${esc(pre)}<s>${esc(a)}</s><ins>${esc(b)}</ins>`; }
  if (s === "under") return esc(text).replace(/\[(.+?)\]/, '<u>$1<svg viewBox="0 0 200 20" preserveAspectRatio="none"><path pathLength="1" d="M3 13C40 6 110 3 197 9"/></svg></u>');
  if (s === "marquee") { const run = `<span>${esc(text.repeat(2))}</span>`; return `<span class="tape">${run}${run}</span>`; }
  return esc(text);
};
const label = (e, text) => {
  const p = text.replace(/[\[\]]/g, "").replace(/\n/g, " ").split("|");
  if (e.split === "slot") return p[0] + p[1];
  if (e.split === "stack") return p.join(" ");
  if (e.split === "strike") return p[0] + p[2];
  if (e.split === "odo") return "Rp " + (+text).toLocaleString(lang === "id" ? "id-ID" : "en-US");
  if (e.draw && p.length > 1) return p.join(", ");
  return p[0].trim();
};
const codeOf = e => e.draw ? `${e.css}\n\n// JS: paint the frame at t ms into a ${e.cycle} ms loop\nconst draw = ${e.draw.toString().replace(/^draw/, "function")};\n// run it: const t0 = performance.now();\n// (function tick(now){ draw(el, text, (now - t0) % ${e.cycle}); requestAnimationFrame(tick); })(t0);` : e.css;

$("#fxcss").textContent = EFFECTS.map(e => e.css).join("\n");
$("#grid").innerHTML = EFFECTS.map((e, i) => {
  const L = e[lang.toUpperCase()];
  return `<article class="card" id="${e.id}" data-cat="${e.cat}" data-c="${e.cat}">
<div class="ch"><span class="lbl"><span class="n">${String(i + 1).padStart(2, "0")}</span> <span class="c">${esc(CATS[e.cat][lang])}</span></span><h3>${esc(e.name)}</h3></div>
<div class="stage"><div class="fx te-${e.id}" role="img" aria-label="${esc(label(e, L.text))}"${e.split === "glitch" ? ` data-text="${esc(L.text)}"` : ""}>${e.draw ? "" : build(e, L.text)}</div></div>
<div class="cb">
<p class="use">${esc(L.d)}</p>
<p class="why"><b>${UI.why}</b> ${esc(L.u)}</p>
<p class="aka">${UI.aka}: ${esc(e.aka)}</p>
<div class="pr"><span class="k">Prompt</span><p>${esc(e.prompt)}</p></div>
<div class="acts"><button class="cp pri" type="button" data-copy="${e.id}">${UI.copy}</button></div>
<details><summary>${UI.code}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><pre>${esc(codeOf(e))}</pre></details>
</div></article>`;
}).join("");

/* filters */
const cats = Object.keys(CATS);
$("#cats").innerHTML = [`<button class="chip" aria-pressed="true" data-f="all">${UI.all}</button>`, ...cats.map(c => `<button class="chip" aria-pressed="false" data-f="${c}">${esc(CATS[c][lang])}</button>`)].join("");
const count = () => { $("#cnt").textContent = UI.count.replace("{n}", document.querySelectorAll(".card:not([hidden])").length); };
$("#cats").addEventListener("click", ev => {
  const b = ev.target.closest(".chip"); if (!b) return;
  document.querySelectorAll("#cats .chip").forEach(c => c.setAttribute("aria-pressed", c === b));
  document.querySelectorAll(".card").forEach(c => { c.hidden = b.dataset.f !== "all" && c.dataset.cat !== b.dataset.f; });
  count();
});
count();

/* copy prompt */
$("#grid").addEventListener("click", async ev => {
  const b = ev.target.closest("[data-copy]"); if (!b) return;
  const e = EFFECTS.find(x => x.id === b.dataset.copy);
  let msg;
  try { await navigator.clipboard.writeText(e.prompt); msg = UI.copied; } catch (_) { msg = UI.blocked; }
  b.textContent = msg; clearTimeout(b._t); b._t = setTimeout(() => { b.textContent = UI.copy; }, 1600);
});

/* JS effects share one clock that only runs while motion is on */
const js = EFFECTS.filter(e => e.draw).map(e => {
  const el = $(`#${e.id} .fx`); e.setup(el, e[lang.toUpperCase()].text);
  return { e, el, card: el.closest(".card"), text: e[lang.toUpperCase()].text };
});
const mo = $("#motion");
const moving = () => !root.classList.contains("nomo");
const paintStill = () => js.forEach(j => j.e.draw(j.el, j.text, j.e.still));
const setMotion = on => { mo.setAttribute("aria-checked", on); root.classList.toggle("nomo", !on); if (!on) paintStill(); };
mo.addEventListener("click", () => setMotion(mo.getAttribute("aria-checked") !== "true"));
if (matchMedia("(prefers-reduced-motion: reduce)").matches) setMotion(false);

const io = new IntersectionObserver(es => es.forEach(x => x.target.classList.toggle("vis", x.isIntersecting)), { rootMargin: "80px" });
document.querySelectorAll(".card").forEach(c => io.observe(c));

let clock = 0, last = performance.now();
const tick = now => {
  const dt = Math.min(now - last, 100); last = now;
  if (moving()) {
    clock += dt;
    js.forEach(j => { if (j.card.classList.contains("vis") && !j.card.hidden) j.e.draw(j.el, j.text, clock % j.e.cycle); });
  }
  requestAnimationFrame(tick);
};
paintStill();
document.fonts.ready.then(() => requestAnimationFrame(tick));
}
