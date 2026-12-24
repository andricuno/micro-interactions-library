// Blurred page slide: demo behavior.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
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
}
