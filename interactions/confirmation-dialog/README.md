# Confirmation dialog

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/confirmation-dialog/) · [All interactions](../../README.md)


- **Category:** Enter and exit
- **Use for:** Destructive or costly actions: cancel funding, withdraw all, delete account.
- **Avoid:** Routine confirmations. Too many dialogs train people to click through.
- **Trigger:** Tapping a destructive action.
- **Feedback:** Page dims; dialog grows in its own place.
- **Timing:** `Enter --dur-base --ease-out, exit --dur-fast --ease-in`
- **Accessibility:** Essential. Use role=alertdialog, and keep focus inside the dialog until it closes.

**Rules**

1. The page dims, and the dialog fades in while growing from 96% to full size.
2. Buttons name the outcome ('Cancel funding'), not 'OK'.
3. Focus starts on the safe option.

**Edge cases**

- Pressing Esc or tapping the dimmed area counts as choosing the safe option.
- If the action fails after people confirm, keep the dialog open and show the error inside it.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<button class="b danger" id="d-modb">Cancel funding</button>
<div class="mi-modal" id="d-mod">
<div class="mi-dialog" role="alertdialog" aria-modal="true" aria-labelledby="d-modt">
<b id="d-modt">Cancel this funding?</b>
<p>Rp 10.000.000 goes back to your balance within 1 working day.</p>
<div class="row end">
<button class="b" data-close>Keep funding</button>
<button class="b danger" data-close>Cancel funding</button>
</div>
</div>
</div>
```

## CSS

```css
.mi-modal {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 12px;
  background: rgba(10,12,14,.45);
  opacity: 0;
  visibility: hidden;
  transition: opacity var(--dur-fast) var(--ease-in),visibility 0s linear var(--dur-fast);
}
.mi-dialog {
  max-width: 320px;
  padding: 16px;
  border-radius: 12px;
  background: var(--panel);
  transform: scale(.96);
  transition: transform var(--dur-fast) var(--ease-in);
}
.mi-modal.is-open {
  opacity: 1;
  visibility: visible;
  transition: opacity var(--dur-base) var(--ease-out),visibility 0s;
}
.mi-modal.is-open .mi-dialog {
  transform: none;
  transition: transform var(--dur-base) var(--ease-out);
}
```
