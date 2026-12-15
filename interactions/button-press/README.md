# Button press

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/button-press/) · [All interactions](../../README.md)


- **Category:** Press, hover and focus
- **Use for:** Any tappable element: buttons, cards, list rows, icon buttons.
- **Avoid:** Disabled elements, and text links inside paragraphs.
- **Trigger:** A finger, mouse button or key pressing down on the element.
- **Feedback:** The element shrinks slightly, with an optional light vibration on mobile.
- **Timing:** `--dur-instant, --ease-out`
- **Accessibility:** Essential. Keep it under reduced motion, because the movement is tiny.

**Rules**

1. Shrink to 96% while held, and return to full size on release.
2. Dragging off the element cancels the action, and it returns to full size.
3. Space and Enter show the same pressed state as a tap.

**Edge cases**

- Quick taps under 100ms must still count as a tap.
- Do not combine with a color flash; one signal is enough.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- No JavaScript needed. CSS does all the work.
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<button class="b pri mi-press">Fund loan</button>
```

## CSS

```css
.mi-press {
  transition: transform var(--dur-instant) var(--ease-out);
}
.mi-press:active {
  transform: scale(.96);
}
```
