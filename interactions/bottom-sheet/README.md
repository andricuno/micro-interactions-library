# Bottom sheet

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/bottom-sheet/) · [All interactions](../../README.md)


- **Category:** Enter and exit
- **Use for:** Picking from a short list on mobile: bank, tenor, payment method.
- **Avoid:** Long forms or flows with several steps. Use a full screen.
- **Trigger:** Tapping a field or button that opens a list of choices.
- **Feedback:** Sheet rises from the edge it belongs to; the page dims behind it.
- **Timing:** `Enter --dur-slow --ease-out, exit --dur-base --ease-in`
- **Accessibility:** Essential. Under reduced motion it simply fades in.

**Rules**

1. The page behind dims while the sheet slides up from the bottom.
2. Tapping the dimmed area, swiping down or pressing Esc closes it.
3. Choosing an option closes it and fills the field.

**Edge cases**

- If the content is taller than 80% of the screen, the sheet scrolls inside and the page stays still.
- Focus moves into the sheet and returns to the trigger on close.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col">
<button class="b" id="d-sheetb">Bank: <b id="d-bank">Choose</b>
</button>
</div>
<div class="mi-scrim" id="d-scrim">
</div>
<div class="mi-sheet" id="d-sheet" role="dialog" aria-modal="true" aria-label="Choose bank">
<i class="grab">
</i>
<button data-bank="BCA">BCA</button>
<button data-bank="BNI">BNI</button>
<button data-bank="Mandiri">Mandiri</button>
</div>
```

## CSS

```css
.mi-scrim {
  position: absolute;
  inset: 0;
  background: rgba(10,12,14,.45);
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--dur-base) var(--ease-in);
}
.mi-sheet {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 8px 12px 12px;
  border-radius: 16px 16px 0 0;
  background: var(--panel);
  visibility: hidden;
  transform: translateY(100%);
  transition: transform var(--dur-base) var(--ease-in),visibility 0s linear var(--dur-base);
}
.mi-scrim.is-open {
  opacity: 1;
  pointer-events: auto;
  transition: opacity var(--dur-slow) var(--ease-out);
}
.mi-sheet.is-open {
  visibility: visible;
  transform: none;
  transition: transform var(--dur-slow) var(--ease-out),visibility 0s;
}
```
