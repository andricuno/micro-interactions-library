# Skeleton loader

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/skeleton-loader/) · [All interactions](../../README.md)


- **Category:** Loading and progress
- **Use for:** Lists, cards and dashboards that take more than about 300ms to load.
- **Avoid:** Loads under 300ms, where it only flashes, and a single button waiting on an action (use the loading button).
- **Trigger:** The app starts loading data.
- **Feedback:** Gentle pulse says 'content is coming, and it will look like this'.
- **Timing:** `Pulse 1.35s loop, content fade --dur-base`
- **Accessibility:** Essential. aria-busy=true on the container while loading. The pulse stops under reduced motion.

**Rules**

1. Wait 300ms before showing the skeleton.
2. The skeleton matches the real layout, with the same rows and sizes.
3. The real content fades in over the skeleton.

**Edge cases**

- If loading fails, replace the skeleton with an error and a Retry button, and stop the pulse.
- If there is nothing to show, show the empty state.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col">
<div class="list" id="d-skel" aria-busy="false">
</div>
<button class="b" id="d-skelb">Reload</button>
</div>
```

## CSS

```css
.mi-skel {
  height: 12px;
  border-radius: 6px;
  background: var(--well);
  animation: mi-pulse calc(var(--dur-slower) * 3) ease-in-out infinite;
}
@keyframes mi-pulse {
  50% {
    opacity: .45;
  }
}
@media (prefers-reduced-motion:reduce) {
  .mi-skel {
    animation: none;
  }
}
.mi-fade-in {
  animation: mi-fade var(--dur-base) var(--ease-out);
}
@keyframes mi-fade {
  from {
    opacity: 0;
  }
}
```
