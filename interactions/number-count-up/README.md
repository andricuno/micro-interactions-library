# Number count-up

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/number-count-up/) · [All interactions](../../README.md)


- **Category:** Loading and progress
- **Use for:** A balance or total changing because of something that just happened: repayment received, top-up done.
- **Avoid:** First page load (it looks like a slot machine), and numbers people must read exactly while they change.
- **Trigger:** The value changes while it is on screen.
- **Feedback:** The movement draws the eye to what changed and by how much.
- **Timing:** `--dur-count, ease-out`
- **Accessibility:** Essential. Under reduced motion, show the final value straight away. Screen readers hear only the final value.

**Rules**

1. Count from the old value to the new one with ease-out.
2. A small chip with the change (+Rp 2.350.000) appears, then fades.
3. The final number is exact.

**Edge cases**

- If the value changes again mid-count, continue from the number on screen.
- If the browser tab is in the background, jump straight to the final value.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col">
<span class="k">Available balance</span>
<b class="big num" id="d-bal" aria-live="polite">Rp 125.400.000</b>
<div class="row">
<button class="b" id="d-balb">Receive repayment</button>
<span class="mi-delta num" id="d-delta">
</span>
</div>
</div>
```

## CSS

```css
.mi-delta {
  color: var(--ok);
  opacity: 0;
}
.mi-delta.is-on {
  animation: mi-rise calc(var(--dur-slower) * 3) var(--ease-out);
}
@keyframes mi-rise {
  0% {
    opacity: 0;
    transform: translateY(6px);
  }
  20%,70% {
    opacity: 1;
    transform: none;
  }
  100% {
    opacity: 0;
  }
}
```
