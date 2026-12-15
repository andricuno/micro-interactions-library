# Info tooltip

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/info-tooltip/) · [All interactions](../../README.md)


- **Category:** Enter and exit
- **Use for:** Short explanations next to terms and numbers: platform fee, effective rate, loan grade.
- **Avoid:** Anything people must read to decide, like the total fee. Put that on the page. Content with links or more than two lines needs a popover.
- **Trigger:** Hovering the info icon for 300ms, keyboard focus on it, or a tap.
- **Feedback:** A small dark label appears next to the term, attached to the icon that opened it.
- **Timing:** `Enter --dur-fast --ease-out after a 300ms hover delay, exit --dur-instant --ease-in`
- **Accessibility:** Essential. The button names the term ('About platform fee') and points to the tip with aria-describedby; the tip has role=tooltip. Under reduced motion it fades without sliding.

**Rules**

1. Hover shows the tip after 300ms and hides it 100ms after the pointer leaves, so passing over the icon does nothing.
2. Keyboard focus shows it at once. A tap toggles it, so touch screens never depend on hover.
3. The pointer can move onto the tip without it closing.
4. Esc, a tap outside or moving focus away closes it. Only one tip is open at a time.
5. It fades in and slides 4px away from the icon, and leaves faster than it came.

**Edge cases**

- Near the top of the screen the tip opens below the icon instead.
- Long words and translations wrap inside a 240px width.
- Required information, like the total fee, never lives only inside a tip.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col wide">
<div class="row sb mi-tiprow">
<span class="mi-tipw">Platform fee<button type="button" class="mi-info" aria-label="About platform fee" aria-describedby="d-tip1">
<svg viewBox="0 0 24 24" aria-hidden="true">
<circle cx="12" cy="12" r="9"/>
<path d="M12 11v5M12 7.8v.01"/>
</svg>
</button>
<span class="mi-tipb" role="tooltip" id="d-tip1" data-side="top">1% of each repayment you receive. No fee on principal you have not received yet.</span>
</span>
<b class="num">1%</b>
</div>
<div class="row sb mi-tiprow">
<span class="mi-tipw">Effective rate<button type="button" class="mi-info" aria-label="About effective rate" aria-describedby="d-tip2">
<svg viewBox="0 0 24 24" aria-hidden="true">
<circle cx="12" cy="12" r="9"/>
<path d="M12 11v5M12 7.8v.01"/>
</svg>
</button>
<span class="mi-tipb" role="tooltip" id="d-tip2" data-side="top">Your yearly return after fees, counting that repayments come back every month.</span>
</span>
<b class="num">13.2% p.a.</b>
</div>
</div>
```

## CSS

```css
.mi-tipw {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.mi-tiprow {
  margin-block: 5px;
}
.mi-tiprow:first-child {
  margin-top: 48px;
}
.mi-info {
  position: relative;
  display: inline-grid;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  color: var(--muted);
  cursor: pointer;
}
.mi-info::before {
  content: "";
  position: absolute;
  inset: -10px;
}
.mi-info svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
}
.mi-info:focus-visible {
  outline: 2px solid var(--ink);
}
@media (hover:hover) {
  .mi-info:hover {
    color: var(--ink);
  }
}
.mi-tipb {
  position: absolute;
  left: 0;
  bottom: calc(100% + 8px);
  z-index: 2;
  width: max-content;
  max-width: min(240px,80vw);
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--ink);
  color: var(--panel);
  font-size: 13px;
  line-height: 1.45;
  opacity: 0;
  visibility: hidden;
  transform: translateY(4px);
  transition: opacity var(--dur-instant) var(--ease-in),transform var(--dur-instant) var(--ease-in),visibility 0s linear var(--dur-instant);
}
.mi-tipb[data-side=bottom] {
  top: calc(100% + 8px);
  bottom: auto;
  transform: translateY(-4px);
}
.mi-tipb.is-on {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition: opacity var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out),visibility 0s;
}
@media (prefers-reduced-motion:reduce) {
  .mi-tipb,.mi-tipb[data-side=bottom] {
    transform: none;
  }
}
```
