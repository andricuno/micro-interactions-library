# Dropdown menu

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/dropdown-menu/) · [All interactions](../../README.md)


- **Category:** Enter and exit
- **Use for:** Sort, filter and 'more' (⋯) menus attached to a button.
- **Avoid:** Primary navigation on mobile. Use a sheet.
- **Trigger:** Tapping the menu button.
- **Feedback:** The menu appears attached to the button that opened it.
- **Timing:** `Enter --dur-fast --ease-out, exit --dur-instant --ease-in`
- **Accessibility:** Essential. aria-expanded on the button; arrow keys inside the menu.

**Rules**

1. It grows out of the button's corner, from 96% to full size, as it fades in.
2. It closes when people pick an option, tap outside or press Esc.
3. Closing is almost instant.

**Edge cases**

- Near the bottom of the screen, open upward and grow from the bottom instead.
- Opening a second menu closes the first without both animating.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="mi-menuwrap">
<button class="b" id="d-menub" aria-expanded="false" aria-haspopup="menu">Sort: <b id="d-sort">Newest</b>
</button>
<div class="mi-menu" id="d-menu" role="menu">
<button role="menuitem">Newest</button>
<button role="menuitem">Highest return</button>
<button role="menuitem">Shortest tenor</button>
</div>
</div>
```

## CSS

```css
.mi-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  min-width: 180px;
  padding: 4px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--panel);
  transform-origin: top left;
  opacity: 0;
  visibility: hidden;
  transform: scale(.96) translateY(-4px);
  transition: opacity var(--dur-instant) var(--ease-in),transform var(--dur-instant) var(--ease-in),visibility 0s linear var(--dur-instant);
}
.mi-menu.is-open {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition: opacity var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out),visibility 0s;
}
.mi-menuwrap {
  align-self: start;
}
```
