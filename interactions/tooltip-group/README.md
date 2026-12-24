# Traveling tooltip

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/tooltip-group/) · [All interactions](../../README.md)


- **Category:** Enter and exit
- **Use for:** A row of icon buttons on desktop where people compare several names in a row: a toolbar, table actions, a text editor.
- **Avoid:** Buttons that already show a text label, because the tip only repeats it. For explaining a single term, use the Info tooltip.
- **Trigger:** Hovering an icon button for 300ms, or reaching it with Tab.
- **Feedback:** A small dark label names the button, then follows the pointer along the row.
- **Timing:** `Slide --dur-base --ease-move, enter --dur-fast --ease-out after a 300ms hover delay, exit --dur-instant --ease-in`
- **Accessibility:** Essential. Each button has its own aria-label with the same words, and the tip is aria-hidden so screen readers do not read the name twice. Under reduced motion the tip appears above the next button without sliding.

**Rules**

1. The first tip waits 300ms. While it is showing, moving to the next button slides it there with no new wait.
2. One tip serves the whole group. It slides sideways, and its width changes to fit the new name.
3. The new name fades in during the slide.
4. The tip hides 100ms after the pointer leaves the group, and Esc hides it at once. The next visit starts fresh above the button, with no slide from the old spot.
5. On touch, a tap runs the action and shows the button's name for 1.5 seconds.

**Edge cases**

- Near the side of the screen the tip shifts inward, so the full name stays visible.
- Touch screens have no hover. Icons people cannot guess need a visible label there.
- A disabled button still shows its name, so use aria-disabled and keep it focusable.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="mi-tg" id="d-tg" role="group" aria-label="Loan actions">
<button type="button" aria-label="Copy link">
<svg viewBox="0 0 24 24" aria-hidden="true">
<rect x="9" y="9" width="11" height="11" rx="2"/>
<path d="M5 15H4V6a2 2 0 0 1 2-2h9v1"/>
</svg>
</button>
<button type="button" aria-label="Share with your team">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 13v7h14v-7"/>
</svg>
</button>
<button type="button" aria-label="Download agreement">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 20h14"/>
</svg>
</button>
<button type="button" aria-label="More options">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3"/>
</svg>
</button>
<span class="mi-tg-tip" aria-hidden="true">
<span>
</span>
</span>
</div>
```

## CSS

```css
.mi-tg {
  position: relative;
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--panel);
}
.mi-tg button {
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: none;
  color: var(--ink);
  cursor: pointer;
}
.mi-tg button svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
@media (hover:hover) {
  .mi-tg button:hover {
    background: var(--well);
  }
}
.mi-tg button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}
.mi-tg-tip {
  position: absolute;
  left: 0;
  bottom: calc(100% + 8px);
  z-index: 2;
  overflow: hidden;
  border-radius: 8px;
  background: var(--ink);
  color: var(--panel);
  font-size: 13px;
  line-height: 1.45;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  translate: 0 4px;
  transition: opacity var(--dur-instant) var(--ease-in),translate var(--dur-instant) var(--ease-in),visibility 0s linear var(--dur-instant);
}
.mi-tg-tip span {
  display: inline-block;
  padding: 6px 10px;
  vertical-align: top;
}
.mi-tg-tip.is-on {
  opacity: 1;
  visibility: visible;
  translate: 0 0;
  transition: opacity var(--dur-fast) var(--ease-out),translate var(--dur-fast) var(--ease-out),visibility 0s;
}
.mi-tg-tip.is-on.is-moving {
  transition: transform var(--dur-base) var(--ease-move),width var(--dur-base) var(--ease-move),opacity var(--dur-fast) var(--ease-out),translate var(--dur-fast) var(--ease-out);
}
.mi-tg-tip.is-moving span {
  animation: mi-tg-in var(--dur-base) var(--ease-out);
}
@keyframes mi-tg-in {
  from {
    opacity: 0;
  }
}
@media (prefers-reduced-motion:reduce) {
  .mi-tg-tip {
    translate: 0 0;
  }
  .mi-tg-tip.is-on.is-moving {
    transition: none;
  }
  .mi-tg-tip.is-moving span {
    animation: none;
  }
}
```
