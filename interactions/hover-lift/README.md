# Hover lift

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/hover-lift/) · [All interactions](../../README.md)


- **Category:** Press, hover and focus
- **Use for:** Clickable cards and rows on desktop, so people know the whole block is a target.
- **Avoid:** Touch devices, and blocks that are not clickable.
- **Trigger:** Mouse pointer enters the element.
- **Feedback:** The card rises slightly and its border darkens.
- **Timing:** `--dur-fast, --ease-out`
- **Accessibility:** Non-essential. Under reduced motion the card stays still and only the border changes.

**Rules**

1. Lift the card 2px and darken its border.
2. Only on devices that can hover, using the (hover:hover) media query.
3. Never put essential information only on hover.

**Edge cases**

- Keyboard focus needs its own visible focus ring.
- In large grids, lift only the hovered card and never push the layout around.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- No JavaScript needed. CSS does all the work.
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="tile mi-lift" tabindex="0">
<b>Loan LN-1042</b>
<span>12.5% p.a. · 6 months · Grade B</span>
</div>
```

## CSS

```css
.mi-lift {
  transition: transform var(--dur-fast) var(--ease-out),border-color var(--dur-fast) var(--ease-out);
}
@media (hover:hover) {
  .mi-lift:hover {
    transform: translateY(-2px);
    border-color: var(--ink);
  }
}
```
