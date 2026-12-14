# Swipe to reveal actions

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/swipe-actions/) · [All interactions](../../README.md)


- **Category:** Gestures
- **Use for:** One quick action on mobile list rows: archive a notification, mark as read, remove from watchlist.
- **Avoid:** Using it as the only way to an action, for anything that moves money, or on desktop.
- **Trigger:** Swiping a row to the left.
- **Feedback:** The action appears behind the row as it slides, so people see what they are about to do.
- **Timing:** `No easing while dragging; snap --dur-base --ease-out; collapse --dur-base --ease-in`
- **Accessibility:** Every swipe action must also work without a swipe: a menu, long press or the detail screen. Focusing the action reveals it.

**Rules**

1. The row follows the finger sideways; vertical movement scrolls the list instead.
2. Released past half the action width, it snaps open; before that, it snaps closed.
3. One row open at a time; touching another row closes it.
4. Tapping the action collapses the row and offers Undo.

**Edge cases**

- Pulling past the action gets heavier, so the empty space behind the row never shows.
- If the action fails, the row slides back and a toast explains why.
- Right-to-left languages swipe the other way.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col">
<div class="list" id="d-swp">
</div>
<p class="msg" id="d-swps" role="status">Swipe a row left. With a mouse, drag it.</p>
</div>
```

## CSS

```css
.mi-swipe {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows var(--dur-base) var(--ease-in),opacity var(--dur-base) var(--ease-in);
}
.mi-swipe>div {
  position: relative;
  min-height: 0;
  overflow: hidden;
  border-radius: 10px;
}
.mi-swipe .act {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 88px;
  border: 0;
  background: var(--ink);
  color: var(--panel);
  font: inherit;
  font-size: 14px;
  cursor: pointer;
}
.mi-swipe .fg {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 14px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--panel);
  touch-action: pan-y;
  user-select: none;
  cursor: grab;
  transition: transform var(--dur-base) var(--ease-out);
}
.mi-swipe .fg.is-drag {
  transition: none;
}
.mi-swipe.is-gone {
  grid-template-rows: 0fr;
  opacity: 0;
}
```
