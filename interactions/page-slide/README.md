# Blurred page slide

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/page-slide/) · [All interactions](../../README.md)


- **Category:** Enter and exit
- **Use for:** Going one level deeper and back: a loan list to a loan, a transaction to its receipt, settings to one setting.
- **Avoid:** Switching between tabs or filters, where no page is deeper than another. Use a segmented control there.
- **Trigger:** Tapping a row in the list, and Back on the detail page.
- **Feedback:** The direction tells people where they are: right goes deeper, left goes back.
- **Timing:** `Forward --dur-slow --ease-out, leaving page --dur-base --ease-in, back --dur-base --ease-out`
- **Accessibility:** Essential. Focus moves to the detail title and returns to the tapped row on Back. The hidden page is inert, so Tab and screen readers skip it. Under reduced motion the pages swap without sliding or blurring.

**Rules**

1. The list moves 24px left, blurs and fades while the detail page comes in from the right and sharpens.
2. Back plays the same movement in reverse, and faster.
3. The blur covers the moment when both pages overlap, so people never see two layers of readable text.
4. The list keeps its scroll position, so people return to the row they tapped.
5. Tapping Back halfway through turns the movement around from where it is.

**Edge cases**

- The detail is still loading: slide in at once with the name and amount the list already has, and show a skeleton for the rest.
- The browser's Back button and the phone's back gesture do the same as Back on the page. If the phone already animates its own gesture, skip this one.
- Blur is heavy on older phones. Keep it at 8px or less, and if the movement stutters, drop the blur first.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="mi-pg" id="d-pg">
<div class="mi-pg-l">
<button type="button" class="mi-pg-row" data-id="LN-1042" data-name="CV Maju Jaya" data-amt="Rp 50.000.000" data-rate="12.5%" data-tenor="6 mo" data-grade="B">
<span>
<b>CV Maju Jaya</b>
<span class="k">LN-1042</span>
</span>
<b class="num">Rp 50.000.000</b>
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M9 6l6 6-6 6"/>
</svg>
</button>
<button type="button" class="mi-pg-row" data-id="LN-1043" data-name="Toko Sinar" data-amt="Rp 25.000.000" data-rate="14.0%" data-tenor="12 mo" data-grade="C">
<span>
<b>Toko Sinar</b>
<span class="k">LN-1043</span>
</span>
<b class="num">Rp 25.000.000</b>
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M9 6l6 6-6 6"/>
</svg>
</button>
<button type="button" class="mi-pg-row" data-id="LN-1044" data-name="PT Karya Tani" data-amt="Rp 80.000.000" data-rate="11.2%" data-tenor="3 mo" data-grade="A">
<span>
<b>PT Karya Tani</b>
<span class="k">LN-1044</span>
</span>
<b class="num">Rp 80.000.000</b>
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M9 6l6 6-6 6"/>
</svg>
</button>
</div>
<div class="mi-pg-d" inert>
<div class="mi-pg-h">
<button type="button" class="mi-pg-b" id="d-pgb" aria-label="Back to the list">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M15 6l-6 6 6 6"/>
</svg>
</button>
<b id="d-pgn" tabindex="-1">CV Maju Jaya</b>
</div>
<b class="big num" id="d-pga">Rp 50.000.000</b>
<dl class="mi-pg-f">
<div>
<dt>Rate</dt>
<dd id="d-pgr">12.5%</dd>
</div>
<div>
<dt>Tenor</dt>
<dd id="d-pgt">6 mo</dd>
</div>
<div>
<dt>Grade</dt>
<dd id="d-pgg">B</dd>
</div>
</dl>
</div>
</div>
```

## CSS

```css
.mi-pg {
  display: grid;
  width: min(340px,100%);
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--panel);
}
.mi-pg-l,.mi-pg-d {
  grid-area: 1/1;
  transition: opacity var(--dur-base) var(--ease-out),transform var(--dur-base) var(--ease-out),filter var(--dur-base) var(--ease-out),visibility 0s;
}
.mi-pg-d {
  padding: 6px 16px 16px;
  opacity: 0;
  visibility: hidden;
  transform: translateX(24px);
  filter: blur(8px);
  transition: opacity var(--dur-fast) var(--ease-in),transform var(--dur-fast) var(--ease-in),filter var(--dur-fast) var(--ease-in),visibility 0s linear var(--dur-fast);
}
.mi-pg.is-detail .mi-pg-l {
  opacity: 0;
  visibility: hidden;
  transform: translateX(-24px);
  filter: blur(8px);
  transition: opacity var(--dur-base) var(--ease-in),transform var(--dur-base) var(--ease-in),filter var(--dur-base) var(--ease-in),visibility 0s linear var(--dur-base);
}
.mi-pg.is-detail .mi-pg-d {
  opacity: 1;
  visibility: visible;
  transform: none;
  filter: none;
  transition: opacity var(--dur-slow) var(--ease-out),transform var(--dur-slow) var(--ease-out),filter var(--dur-slow) var(--ease-out),visibility 0s;
}
.mi-pg-row {
  display: grid;
  grid-template-columns: minmax(0,1fr) auto 18px;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 60px;
  padding: 8px 12px 8px 16px;
  border: 0;
  border-bottom: 1px solid var(--line);
  background: none;
  color: var(--ink);
  font: inherit;
  font-size: 15px;
  text-align: left;
  cursor: pointer;
}
.mi-pg-row:last-child {
  border-bottom: 0;
}
.mi-pg-row b {
  font-weight: 500;
}
.mi-pg-row span,.mi-pg-row span b {
  display: block;
}
.mi-pg svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: var(--muted);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
@media (hover:hover) {
  .mi-pg-row:hover,.mi-pg-b:hover {
    background: var(--well);
  }
}
.mi-pg-row:focus-visible,.mi-pg-b:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}
.mi-pg-h {
  display: flex;
  align-items: center;
  gap: 4px;
  margin: 0 0 6px -12px;
}
.mi-pg-h b {
  font-weight: 500;
  outline: 0;
}
.mi-pg-b {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  cursor: pointer;
}
.mi-pg-f {
  display: grid;
  grid-template-columns: repeat(3,auto);
  justify-content: space-between;
  gap: 8px;
  margin: 12px 0 0;
  font-size: 15px;
}
.mi-pg-f dt {
  margin: 0;
  color: var(--muted);
  font-size: 13px;
}
.mi-pg-f dd {
  margin: 0;
}
@media (prefers-reduced-motion:reduce) {
  .mi-pg-l,.mi-pg-d,.mi-pg.is-detail .mi-pg-l,.mi-pg.is-detail .mi-pg-d {
    transform: none;
    filter: none;
    transition: none;
  }
}
```
