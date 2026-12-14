# Accordion expand

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/accordion/) · [All interactions](../../README.md)


- **Category:** Enter and exit
- **Use for:** FAQs, fee breakdowns, optional detail under a summary.
- **Avoid:** Content most people need. Show it open.
- **Trigger:** Tapping the header row.
- **Feedback:** Panel unfolds from the header; chevron shows open or closed.
- **Timing:** `--dur-base, --ease-move`
- **Accessibility:** Essential. aria-expanded on the header button.

**Rules**

1. The panel grows to fit its content, and the arrow turns 180°.
2. Content below slides down smoothly.
3. Several sections can be open at once, unless the design allows only one.

**Edge cases**

- For very long content, cap the animation so it never takes longer than --dur-slow.
- A link straight to one answer opens that section on load, without animating.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="mi-acc">
<button class="mi-acc-h" aria-expanded="false" id="d-acc">How is the platform fee calculated?<svg viewBox="0 0 24 24">
<path d="M6 9l6 6 6-6"/>
</svg>
</button>
<div class="mi-acc-b">
<div>
<p>1% of each repayment you receive, taken before it reaches your account. No fee on principal you have not yet received.</p>
</div>
</div>
</div>
```

## CSS

```css
.mi-acc-h svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  transition: transform var(--dur-base) var(--ease-move);
}
.mi-acc-h[aria-expanded=true] svg {
  transform: rotate(180deg);
}
.mi-acc-b {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--dur-base) var(--ease-move);
}
.mi-acc-b>div {
  overflow: hidden;
}
.mi-acc-h[aria-expanded=true]+.mi-acc-b {
  grid-template-rows: 1fr;
}
```
