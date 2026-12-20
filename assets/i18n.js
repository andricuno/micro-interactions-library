/* Language switch for the gallery. Bahasa Indonesia is the default; ?lang=en shows English.
   English lives in the HTML and patterns.js; Indonesian lives in id.js. The choice stays in the URL only. */
(function () {
  const q = new URLSearchParams(location.search).get("lang");
  const lang = q === "en" ? "en" : "id";
  const on = lang === "id" && typeof ID !== "undefined";
  const map = new Map();
  if (on) for (const src of [ID.ui, ID.cats, ID.demo]) for (const k in src) map.set(k.trim(), src[k].trim());

  /* translate one string; keeps the spaces around it, and returns it unchanged when there is no match */
  const tx = s => {
    if (!on || !s) return s;
    const t = s.trim(); if (!t) return s;
    let r = map.get(t);
    if (r === undefined) for (const [re, rep] of ID.re) if (re.test(t)) { r = t.replace(re, rep); break; }
    return r === undefined ? s : s.replace(t, () => r);
  };
  /* UI string with {placeholders}, for app.js */
  const t = (key, vars) => {
    let s = on && ID.ui[key] !== undefined ? ID.ui[key] : key;
    if (vars) for (const k in vars) s = s.split("{" + k + "}").join(vars[k]);
    return s;
  };

  if (on) {
    PATTERNS.forEach(p => Object.assign(p, ID.patterns[p.id] || {}));
    RULES.splice(0, RULES.length, ...ID.rules);
  }

  const SKIP = "pre,code,style,script";
  const ATTRS = ["aria-label", "title", "placeholder", "aria-valuetext"];
  const doText = n => { if (n.parentElement && !n.parentElement.closest(SKIP)) { const v = tx(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; } };
  const doAttrs = el => ATTRS.forEach(a => { const v = el.getAttribute(a); if (v) { const w = tx(v); if (w !== v) el.setAttribute(a, w); } });
  const walk = root => {
    if (!on) return;
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1 || root.closest(SKIP)) return;
    doAttrs(root); root.querySelectorAll("*").forEach(doAttrs);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) doText(n);
  };
  /* demo scripts keep writing English; translate it as it lands */
  const watch = root => {
    if (!on) return;
    new MutationObserver(ms => ms.forEach(m => {
      if (m.type === "characterData") doText(m.target);
      else if (m.type === "attributes") doAttrs(m.target);
      else m.addedNodes.forEach(walk);
    })).observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  };

  /* static page text */
  const page = () => {
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang a").forEach(a => {
      a.href = "?lang=" + a.dataset.lang + location.hash;
      a.dataset.lang === lang ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
    });
    // Links to the sister site carry English along; Bahasa is the default on both sites.
    document.querySelectorAll("a[data-keep-lang]").forEach(a => {
      const u = new URL(a.getAttribute("href"), location.href);
      if (lang === "en") u.searchParams.set("lang", "en");
      a.href = u.href;
    });
    // The static <title> is Bahasa; English comes from <html data-title-en>.
    if (lang === "en" && document.documentElement.dataset.titleEn) document.title = document.documentElement.dataset.titleEn;
    if (!on) return;
    document.title = tx(document.title);
    document.querySelectorAll("[data-i18n-html]").forEach(el => { const h = ID.html[el.dataset.i18nHtml]; if (h) el.innerHTML = h; });
    walk(document.body);
  };

  window.I18N = { lang, on, tx, t, walk, watch, page, spec: on ? ID.spec : null };
})();
