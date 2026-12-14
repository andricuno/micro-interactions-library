# Show and hide balance

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/balance-hide/) · [All interactions](../../README.md)


- **Category:** Buttons and actions
- **Use for:** Amounts people may not want others to see over their shoulder: wallet balance, total funded, outstanding loan.
- **Avoid:** Amounts people must check before they act, like the total on a payment screen. Hiding those causes mistakes.
- **Trigger:** Tapping the eye button next to the balance.
- **Feedback:** The eye icon and the dots both show the current state, and the button stays in place so a second tap undoes the first.
- **Timing:** `--dur-fast, --ease-move`
- **Accessibility:** Essential. A button with aria-pressed and a fixed label ('Hide balances'). Under reduced motion the swap is instant.

**Rules**

1. One button hides or shows every amount on the screen at once.
2. The digits fade into six dots. It is always six, so the dots don't give away how long the number is.
3. The amount keeps its width while it swaps, so nothing around it moves.
4. The eye icon swaps on the same beat as the digits.
5. The choice is remembered on this device and applied before the screen first shows, without animation.
6. Showing a hidden balance never triggers a count-up. The number did not change; it was only hidden.

**Edge cases**

- A hidden balance stays hidden in screenshots and in the app switcher preview.
- Signing in on a new device uses the product default, because this choice is stored per device.
- Screen readers must not read a hidden value: hide it with visibility, not opacity alone, and give the mask a text label such as 'Balance hidden'.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="mi-wallet" id="d-wal">
<div class="row sb">
<span class="k">Available balance</span>
<button type="button" class="mi-eye" id="d-eye" aria-pressed="false" aria-label="Hide balances">
<svg class="i1" viewBox="0 0 24 24" aria-hidden="true">
<path d="M2.5 12c2.2-4.2 5.6-6.5 9.5-6.5s7.3 2.3 9.5 6.5c-2.2 4.2-5.6 6.5-9.5 6.5S4.7 16.2 2.5 12z"/>
<circle cx="12" cy="12" r="3"/>
</svg>
<svg class="i2" viewBox="0 0 24 24" aria-hidden="true">
<path d="M2.5 12c.77-1.47 1.69-2.71 2.72-3.69M9.73 5.77c.73-.18 1.49-.27 2.27-.27 3.9 0 7.3 2.3 9.5 6.5M21.5 12c-.77 1.47-1.69 2.71-2.72 3.69M14.27 18.23c-.73.18-1.49.27-2.27.27-3.9 0-7.3-2.3-9.5-6.5M12.52 14.95A3 3 0 0 1 9.05 11.48M11.48 9.05A3 3 0 0 1 14.95 12.52M4 4l16 16"/>
</svg>
</button>
</div>
<b class="mi-amt big num">
<span class="v">Rp 125.400.000</span>
<span class="m">
<span aria-hidden="true">Rp ••••••</span>
<span class="sr">Balance hidden</span>
</span>
</b>
<div class="row sb">
<span class="k">Outstanding funding</span>
<b class="mi-amt num">
<span class="v">Rp 48.250.000</span>
<span class="m">
<span aria-hidden="true">Rp ••••••</span>
<span class="sr">Balance hidden</span>
</span>
</b>
</div>
</div>
```

## CSS

```css
.mi-wallet {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: min(300px,100%);
  padding: 14px 16px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--panel);
}
.mi-wallet.no-tr * {
  transition: none;
}
.mi-eye {
  position: relative;
  width: 44px;
  height: 44px;
  margin: -10px -10px -10px 0;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: none;
  color: var(--muted);
  cursor: pointer;
}
.mi-eye svg {
  position: absolute;
  left: 10px;
  top: 10px;
  width: 24px;
  height: 24px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity var(--dur-fast) var(--ease-move),transform var(--dur-fast) var(--ease-move);
}
.mi-eye .i2,.mi-wallet.is-masked .mi-eye .i1 {
  opacity: 0;
  transform: scale(.8);
}
.mi-wallet.is-masked .mi-eye .i2 {
  opacity: 1;
  transform: none;
}
.mi-eye:focus-visible {
  outline: 2px solid var(--ink);
}
@media (hover:hover) {
  .mi-eye:hover {
    color: var(--ink);
  }
}
.mi-amt {
  position: relative;
  display: inline-grid;
}
.mi-amt>span {
  grid-area: 1/1;
}
.mi-amt .v {
  transition: opacity var(--dur-fast) var(--ease-move),visibility 0s;
}
.mi-amt .m {
  opacity: 0;
  visibility: hidden;
  transition: opacity var(--dur-fast) var(--ease-move),visibility 0s linear var(--dur-fast);
}
.mi-wallet.is-masked .v {
  opacity: 0;
  visibility: hidden;
  transition: opacity var(--dur-fast) var(--ease-move),visibility 0s linear var(--dur-fast);
}
.mi-wallet.is-masked .m {
  opacity: 1;
  visibility: visible;
  transition: opacity var(--dur-fast) var(--ease-move),visibility 0s;
}
.mi-amt .sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
```
