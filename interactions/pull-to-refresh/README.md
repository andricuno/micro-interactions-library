# Pull to refresh

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/pull-to-refresh/) · [All interactions](../../README.md)


- **Category:** Gestures
- **Use for:** Mobile feeds and lists where new items arrive: transactions, notifications, loan marketplace. Apps have no browser refresh button.
- **Avoid:** Desktop web, screens without a list at the top, and data that already updates live. Never the only way to refresh.
- **Trigger:** Dragging down while the list is scrolled to the very top.
- **Feedback:** Pull distance, arrow rotation and the color change tell people how far is enough before they let go.
- **Timing:** `No easing while pulling; spring back --dur-slow --ease-out; spinner --dur-spin`
- **Accessibility:** A gesture alone is not accessible: keep a Refresh button or auto-refresh. aria-busy on the list while loading.

**Rules**

1. It starts only when the list is at the very top. Anywhere else it is a normal scroll.
2. Content follows the finger at half speed and stops at 96px.
3. The arrow turns with the pull and switches to the accent color at the 64px threshold.
4. Released past the threshold, the indicator stays and spins until data returns. Released before it, everything springs back.
5. New items fade in at the top and the status reads 'Updated just now'.

**Edge cases**

- If the refresh fails, spring back, keep the old data, and say 'Couldn't refresh. Pull to try again.'
- Pulling again while refreshing does nothing.
- Mobile browsers have their own pull to refresh: set overscroll-behavior-y:contain on the list.
- Fast responses still show the spinner for at least 400ms so the gesture feels answered.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col">
<div class="mi-ptr phone" id="d-ptr">
<div class="mi-ptr-ind" aria-hidden="true">
<svg viewBox="0 0 24 24">
<path d="M20 12a8 8 0 1 1-2.3-5.7"/>
<path d="M20 4v5h-5"/>
</svg>
</div>
<div class="mi-ptr-list list" id="d-ptrl" aria-busy="false">
</div>
</div>
<div class="row sb">
<span class="msg" id="d-ptrs" role="status">Pull down · updated 5 min ago</span>
<button class="lnk" id="d-ptrb">Refresh</button>
</div>
</div>
```

## CSS

```css
.mi-ptr {
  position: relative;
  overflow-y: auto;
  overscroll-behavior-y: contain;
}
.mi-ptr-list {
  transition: transform var(--dur-slow) var(--ease-out);
}
.mi-ptr-ind {
  position: absolute;
  top: 0;
  left: 50%;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--panel);
  opacity: 0;
  transform: translate(-50%,-44px);
  transition: transform var(--dur-slow) var(--ease-out),opacity var(--dur-slow) var(--ease-out);
}
.mi-ptr-ind svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: var(--muted);
  stroke-width: 2;
  stroke-linecap: round;
}
.mi-ptr-ind.is-ready svg,.mi-ptr-ind.is-busy svg {
  stroke: var(--accent);
}
.mi-ptr-ind.is-busy svg {
  animation: mi-rot var(--dur-spin) linear infinite;
}
.mi-ptr.is-drag .mi-ptr-list,.mi-ptr.is-drag .mi-ptr-ind {
  transition: none;
}
.mi-ptr-new {
  animation: mi-fade var(--dur-base) var(--ease-out);
}
@keyframes mi-fade {
  from {
    opacity: 0;
  }
}
@keyframes mi-rot {
  to {
    transform: rotate(360deg);
  }
}
```
