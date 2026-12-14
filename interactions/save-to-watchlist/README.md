# Save to watchlist

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/save-to-watchlist/) · [All interactions](../../README.md)


- **Category:** Reactions and status
- **Use for:** Bookmark, favorite, watchlist and like buttons.
- **Avoid:** Serious actions, because the bounce makes things feel playful.
- **Trigger:** Tapping the icon.
- **Feedback:** The pop, the fill and the burst of dots mark that the item is saved.
- **Timing:** `Pop --dur-slow --ease-spring, dots --dur-slower --ease-out`
- **Accessibility:** Non-essential motion. Under reduced motion there is no pop and no dots, and aria-pressed carries the state.

**Rules**

1. The icon fills and pops, overshooting slightly.
2. At the same moment 8 small dots in the same color burst out from behind the icon and fade, once.
3. The count updates at the same time.
4. Tapping again undoes it, with no pop and no dots on the way out.

**Edge cases**

- If the server fails, empty the icon again and show a toast.
- A double tap counts as one toggle.
- Items that are already saved load filled, with no burst. Only a new tap earns it.
- In lists where people save many items in a row, keep the dots this small and short, or drop them.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="row">
<button class="mi-like" id="d-like" aria-pressed="false" aria-label="Save to watchlist">
<i style="--a:0deg">
</i>
<i style="--a:50deg">
</i>
<i style="--a:95deg">
</i>
<i style="--a:140deg">
</i>
<i style="--a:185deg">
</i>
<i style="--a:230deg">
</i>
<i style="--a:275deg">
</i>
<i style="--a:320deg">
</i>
<svg viewBox="0 0 24 24">
<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>
</svg>
</button>
<span class="num" id="d-likec">38 lenders watching</span>
</div>
```

## CSS

```css
.mi-like {
  position: relative;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  color: var(--muted);
}
.mi-like svg {
  position: relative;
  width: 28px;
  height: 28px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linejoin: round;
}
.mi-like.is-on {
  color: var(--accent);
}
.mi-like.is-on svg {
  fill: currentColor;
  animation: mi-pop var(--dur-slow) var(--ease-spring);
}
@keyframes mi-pop {
  0% {
    transform: scale(.7);
  }
  100% {
    transform: scale(1);
  }
}
.mi-like i {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 6px;
  height: 6px;
  margin: -3px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0;
  pointer-events: none;
}
.mi-like i:nth-child(even) {
  width: 4px;
  height: 4px;
  margin: -2px;
  --d: -20px;
}
.mi-like.is-on i {
  animation: mi-burst var(--dur-slower) var(--ease-out);
}
@keyframes mi-burst {
  0% {
    opacity: 1;
    transform: rotate(var(--a)) translateY(-10px) scale(1);
  }
  55% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: rotate(var(--a)) translateY(var(--d,-27px)) scale(.4);
  }
}
@media (prefers-reduced-motion:reduce) {
  .mi-like i {
    display: none;
  }
}
```
