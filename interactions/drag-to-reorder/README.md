# Drag to reorder

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/drag-to-reorder/) · [All interactions](../../README.md)


- **Category:** Gestures
- **Use for:** Lists people order themselves: task queues, watchlists, saved bank accounts, dashboard widgets.
- **Avoid:** Lists ordered by data, like date, amount or risk, where a sort menu works better. Also avoid it in long lists without search.
- **Trigger:** Pressing and dragging the grip handle.
- **Feedback:** The lift says 'you are holding it'; the moving gap says 'it will land here'.
- **Timing:** `Lift --dur-fast; neighbors --dur-base --ease-move; settle --dur-base --ease-out`
- **Accessibility:** Dragging needs a non-drag alternative (WCAG 2.5.7): arrow keys or Move up/Move down in a menu. Announce the new position.

**Rules**

1. On touch only the grip starts a drag, so the rest of the row still scrolls the list.
2. The held row lifts (scale 1.02 and a shadow) and follows the pointer with no easing.
3. Other rows slide aside to open the gap where it will land.
4. On release the row settles into the gap and the new order saves.
5. Keyboard: focus the grip and use the arrow keys to move one place.

**Edge cases**

- Dragging near the top or bottom of a scrolling list auto-scrolls it.
- If saving fails, the row slides back to its old place with a message.
- If the row is dropped outside the list, cancel and return it to where it started.
- When rows have different heights, shift each one by its own height.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col">
<ol class="mi-sort" id="d-ro">
</ol>
<p class="msg" id="d-ros" role="status">Drag a row by its grip, or focus the grip and press the arrow keys.</p>
</div>
```

## CSS

```css
.mi-sort {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: min(320px,100%);
  margin: 0;
  padding: 0;
  list-style: none;
}
.mi-sort li {
  display: grid;
  grid-template-columns: 20px minmax(0,1fr) 36px;
  align-items: center;
  gap: 8px;
  height: 48px;
  padding: 0 4px 0 12px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--panel);
  transition: transform var(--dur-base) var(--ease-move);
}
.mi-sort li.is-lift {
  position: relative;
  z-index: 2;
  box-shadow: 0 8px 24px rgba(10,12,14,.18);
  transition: box-shadow var(--dur-fast) var(--ease-out);
}
.mi-sort li.is-settle {
  box-shadow: none;
  transition: transform var(--dur-base) var(--ease-out),box-shadow var(--dur-base) var(--ease-out);
}
.mi-sort.no-tr li {
  transition: none;
}
.mi-grip {
  width: 36px;
  height: 40px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--muted);
  cursor: grab;
  touch-action: none;
}
.mi-grip:focus-visible {
  outline: 2px solid var(--accent);
}
```
