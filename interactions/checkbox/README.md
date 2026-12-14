# Checkbox draw

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/checkbox/) · [All interactions](../../README.md)


- **Category:** Selection
- **Use for:** Consent, agreeing to terms, and lists where people pick several items.
- **Avoid:** Single on/off settings that apply instantly. Use a switch.
- **Trigger:** Tapping the box or its label.
- **Feedback:** The box fills and a check draws in.
- **Timing:** `--dur-base, --ease-out`
- **Accessibility:** Essential. Keep the real checkbox input in the page, so keyboards and screen readers still work.

**Rules**

1. The box fills, then the check draws from left to right.
2. Unchecking plays it backwards, faster.
3. Tapping the label works too.

**Edge cases**

- Indeterminate state (some children selected) shows a horizontal dash.
- Consent boxes start unchecked. A pre-ticked box is not clear consent under most data-protection laws, including Indonesia's PDP Law (Law No. 27 of 2022).

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- No JavaScript needed. CSS does all the work.
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<label class="mi-check">
<input type="checkbox">
<span class="box">
<svg viewBox="0 0 16 16">
<path d="M3.5 8.5l3 3 6-7"/>
</svg>
</span>I agree to the loan agreement</label>
```

## CSS

```css
.mi-check {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.mi-check input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
.mi-check .box {
  width: 20px;
  height: 20px;
  border: 1.5px solid var(--track);
  border-radius: 5px;
  display: grid;
  place-items: center;
  transition: background-color var(--dur-fast) var(--ease-out),border-color var(--dur-fast) var(--ease-out);
}
.mi-check svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: #fff;
  stroke-width: 2.2;
  stroke-dasharray: 16;
  stroke-dashoffset: 16;
  transition: stroke-dashoffset var(--dur-base) var(--ease-out);
}
.mi-check input:checked+.box {
  background: var(--accent);
  border-color: var(--accent);
}
.mi-check input:checked+.box svg {
  stroke-dashoffset: 0;
}
.mi-check input:focus-visible+.box {
  outline: 2px solid var(--ink);
  outline-offset: 2px;
}
```
