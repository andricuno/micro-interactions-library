# Add button that morphs into a menu

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/add-menu/) · [All interactions](../../README.md)


- **Category:** Enter and exit
- **Use for:** A + button that offers a few kinds of new item: a page, a file, a link.
- **Avoid:** A single kind of item (the + should just create it), and more than about 5 options, which need a sheet or a full picker.
- **Trigger:** Tapping the + button.
- **Feedback:** The button turns into the menu, and the + becomes an × that closes it.
- **Timing:** `Open --dur-base --ease-out, items --dur-fast after --dur-instant, close --dur-fast --ease-in`
- **Accessibility:** Essential. The + is a menu button with aria-label='Add', aria-haspopup and aria-expanded; items are role=menuitem with arrow key, Home and End movement. Under reduced motion the menu appears without growing.

**Rules**

1. The button itself grows into the menu: it widens, gets taller, its corners soften and its fill turns from dark to the panel color. Nothing new appears from elsewhere.
2. The + turns 45 degrees into an ×, so the same spot now closes the menu.
3. Items fade in just after the shape settles, so text never appears in a box that is still growing.
4. Picking an item, tapping outside or pressing Esc shrinks it back into the button, faster than it opened.

**Edge cases**

- Near the bottom or right edge, grow up or left from the opposite corner so the menu stays on screen.
- Focus moves to the first item on open and back to the + on close.
- If an option needs a form, like a link URL, open that form next. Do not grow the menu further.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="row mi-addd">
<div class="mi-add" id="d-add">
<div class="mi-addp">
<button class="mi-addb" id="d-addb" aria-label="Add" aria-haspopup="menu" aria-expanded="false" aria-controls="d-addm">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M12 5v14M5 12h14"/>
</svg>
<span aria-hidden="true">Add</span>
</button>
<div class="mi-addm" id="d-addm" role="menu" aria-label="Add">
<button role="menuitem" tabindex="-1" data-done="Added a new page">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M6 3h8l4 4v14H6z"/>
<path d="M14 3v4h4"/>
</svg>New page</button>
<button role="menuitem" tabindex="-1" data-done="Added a file">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 15v5h14v-5"/>
</svg>File</button>
<button role="menuitem" tabindex="-1" data-done="Added a link">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/>
<path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>
</svg>Link</button>
</div>
</div>
</div>
<p class="msg k" id="d-addmsg">Nothing added yet</p>
</div>
```

## CSS

```css
.mi-addd {
  align-self: start;
  justify-self: start;
  gap: 14px;
}
.mi-add {
  position: relative;
  flex: none;
  width: 44px;
  height: 44px;
}
.mi-addp {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  display: grid;
  grid-template-rows: 42px 0fr;
  width: 44px;
  overflow: clip;
  border: 1px solid var(--ink);
  border-radius: 22px;
  background: var(--ink);
  color: var(--panel);
  transition: width var(--dur-fast) var(--ease-in),grid-template-rows var(--dur-fast) var(--ease-in),border-radius var(--dur-fast) var(--ease-in),background-color var(--dur-fast) var(--ease-in),border-color var(--dur-fast) var(--ease-in),color var(--dur-fast) var(--ease-in);
}
.mi-add.is-open .mi-addp {
  width: 208px;
  grid-template-rows: 42px 1fr;
  border-radius: 12px;
  border-color: var(--line);
  background: var(--panel);
  color: var(--ink);
  transition-duration: var(--dur-base);
  transition-timing-function: var(--ease-out);
}
.mi-add:has(.mi-addb:focus-visible) .mi-addp {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.mi-addb {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  height: 42px;
  padding: 0 10px;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
  text-align: left;
  outline: 0;
  cursor: pointer;
}
.mi-addb svg {
  flex: none;
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  transition: transform var(--dur-base) var(--ease-move);
}
.mi-add.is-open .mi-addb svg {
  transform: rotate(45deg);
}
.mi-addm {
  display: flex;
  flex-direction: column;
  min-height: 0;
  padding: 0 4px;
  border-top: 1px solid var(--line);
  opacity: 0;
  visibility: hidden;
  transition: opacity var(--dur-instant) var(--ease-in),visibility 0s linear var(--dur-fast);
}
.mi-add.is-open .mi-addm {
  padding: 4px;
  opacity: 1;
  visibility: visible;
  transition: opacity var(--dur-fast) var(--ease-out) var(--dur-instant),visibility 0s;
}
.mi-addm button {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: none;
  height: 40px;
  padding: 0 10px;
  border: 0;
  border-radius: 7px;
  background: none;
  color: var(--ink);
  font: inherit;
  font-size: 15px;
  white-space: nowrap;
  text-align: left;
  cursor: pointer;
}
@media (hover:hover) {
  .mi-addm button:hover {
    background: var(--well);
  }
}
.mi-addm button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}
.mi-addm svg {
  flex: none;
  width: 18px;
  height: 18px;
  fill: none;
  stroke: var(--muted);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
@media (prefers-reduced-motion:reduce) {
  .mi-addp,.mi-addb svg {
    transition: none;
  }
}
```
