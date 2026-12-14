# Copy to clipboard

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/copy-to-clipboard/) · [All interactions](../../README.md)


- **Category:** Buttons and actions
- **Use for:** Virtual account numbers, referral codes, transaction IDs, API keys.
- **Avoid:** Long text people would rather select themselves.
- **Trigger:** Tapping the copy icon.
- **Feedback:** The icon changes shape and a small label appears next to the button.
- **Timing:** `--dur-fast for swap, 1.5s hold`
- **Accessibility:** Essential. Tip uses role=status so screen readers hear 'Copied'.

**Rules**

1. The icon changes to a check, and a small 'Copied' label appears.
2. Both go back to normal after 1.5s.
3. Copy the raw value without spaces or formatting.

**Edge cases**

- If the browser blocks copying, show 'Select and copy' and highlight the text.
- Repeated taps only restart the 1.5s timer, so just one label shows.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="mi-copy">
<span class="k">BCA virtual account</span>
<b>8808 0812 3456 7890</b>
<button class="mi-copyb" id="d-copy" aria-label="Copy virtual account number">
<svg class="i1" viewBox="0 0 24 24">
<rect x="8" y="8" width="12" height="12" rx="2"/>
<path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>
</svg>
<svg class="i2" viewBox="0 0 24 24">
<path d="M5 12.5l4.5 4.5L19 7.5"/>
</svg>
</button>
<span class="mi-tip" role="status">
</span>
</div>
```

## CSS

```css
.mi-copyb {
  position: relative;
  width: 36px;
  height: 36px;
}
.mi-copyb svg {
  position: absolute;
  inset: 8px;
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  transition: opacity var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out);
}
.mi-copyb .i2 {
  opacity: 0;
  transform: scale(.5);
  stroke: var(--ok);
}
.mi-copyb.is-done .i1 {
  opacity: 0;
  transform: scale(.5);
}
.mi-copyb.is-done .i2 {
  opacity: 1;
  transform: none;
}
.mi-tip {
  opacity: 0;
  transform: translateY(4px);
  transition: opacity var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out);
}
.mi-tip.is-on {
  opacity: 1;
  transform: none;
}
```
