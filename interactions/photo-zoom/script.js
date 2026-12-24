// Photo zoom: demo behavior.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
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
}
