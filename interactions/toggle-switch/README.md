# Toggle switch

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/toggle-switch/) · [All interactions](../../README.md)


- **Category:** Selection
- **Use for:** Settings that take effect immediately: auto-invest, notifications, biometric login.
- **Avoid:** Choices that need a Save button. Use a checkbox there.
- **Trigger:** Tapping the switch or its label.
- **Feedback:** The knob position and track color show the state, and the label says it in words.
- **Timing:** `--dur-base, --ease-move`
- **Accessibility:** Essential. role=switch with aria-checked; color is never the only cue.

**Rules**

1. The knob slides and the track fills at the same time.
2. On pointer devices, hover shows a soft halo around the track.
3. While pressed, the knob stretches slightly toward where it will go.
4. The change applies at once, before the server confirms it (an optimistic update).
5. If the save fails, slide back and explain why.

**Edge cases**

- If people toggle quickly back and forth, send only the final state to the server.
- Toggles with legal effect (consent) need a separate confirmation step.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="row">
<button class="mi-switch" role="switch" aria-checked="false" id="d-sw" aria-labelledby="d-swl">
<span>
</span>
</button>
<span id="d-swl">Auto-invest off</span>
</div>
```

## CSS

```css
.mi-switch {
  position: relative;
  width: 48px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 14px;
  background: var(--track);
  cursor: pointer;
  transition: background-color var(--dur-base) var(--ease-out),box-shadow var(--dur-fast) var(--ease-out);
}
.mi-switch span {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 22px;
  height: 22px;
  border-radius: 11px;
  background: #fff;
  transition: transform var(--dur-base) var(--ease-move),width var(--dur-fast) var(--ease-out);
}
.mi-switch[aria-checked=true] {
  background: var(--accent);
}
.mi-switch[aria-checked=true] span {
  transform: translateX(20px);
}
@media (hover:hover) {
  .mi-switch:hover {
    box-shadow: 0 0 0 4px color-mix(in srgb,var(--track) 40%,transparent);
  }
  .mi-switch[aria-checked=true]:hover {
    box-shadow: 0 0 0 4px color-mix(in srgb,var(--accent) 22%,transparent);
  }
}
.mi-switch:active span {
  width: 27px;
}
.mi-switch[aria-checked=true]:active span {
  transform: translateX(15px);
}
.mi-switch:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 2px;
}
```
