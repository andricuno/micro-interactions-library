# Focus ring

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/focus-ring/) · [All interactions](../../README.md)


- **Category:** Press, hover and focus
- **Use for:** Every element people can reach with Tab: buttons, links, fields, chips, cards.
- **Avoid:** Mouse clicks and taps on buttons. Use :focus-visible so the ring never flashes on a click.
- **Trigger:** Keyboard focus landing on an element: Tab, Shift+Tab, or arrow keys inside a group.
- **Feedback:** A ring closes in around the focused element and follows focus as people tab.
- **Timing:** `Enter --dur-fast --ease-out, exit instant`
- **Accessibility:** Essential: WCAG 2.4.7 needs a visible focus indicator, and 2.4.13 sets its size and contrast. Under reduced motion the ring appears in place without tightening.

**Rules**

1. Use :focus-visible, so the ring shows for keyboard users and stays away from mouse clicks.
2. The ring tightens in from 6px to 2px away from the element, so the eye catches where focus went.
3. It appears with a short ease-out and disappears at once, so it never trails behind the element that lost focus.
4. 2px solid, at least 3:1 contrast against both the element and the background. One ring style across the whole product.
5. Never remove the outline without putting a visible replacement in its place.

**Edge cases**

- Text fields show the ring on click too, because browsers treat focus for typing as keyboard focus. That is expected.
- A parent with overflow:hidden clips an outside ring. Use outline-offset:-2px (an inside ring) there.
- Sticky headers can cover the focused element. Add scroll-padding so it stays in view (WCAG 2.4.11).
- Windows high-contrast mode drops box-shadow rings but keeps outline, so draw the ring with outline.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- No JavaScript needed. CSS does all the work.
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col">
<span class="k">Press Tab to move through these, then click one with the mouse</span>
<div class="row">
<button class="b mi-focus" type="button">Fund</button>
<button class="b mi-focus" type="button">Details</button>
<a class="mi-focus mi-focus-l" href="#focus-ring">Loan terms</a>
</div>
<input class="in mi-focus" aria-label="Search loans" placeholder="Search loans">
</div>
```

## CSS

```css
.mi-focus {
  outline: 2px solid transparent;
  outline-offset: 6px;
}
.mi-focus:focus-visible {
  outline-color: var(--accent);
  outline-offset: 2px;
  transition: outline-offset var(--dur-fast) var(--ease-out),outline-color var(--dur-fast) var(--ease-out);
}
.mi-focus-l {
  padding: 2px 4px;
  border-radius: 4px;
  font-size: 15px;
}
@media (prefers-reduced-motion:reduce) {
  .mi-focus {
    outline-offset: 2px;
  }
}
```
