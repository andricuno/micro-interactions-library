# Inline validation

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/inline-validation/) · [All interactions](../../README.md)


- **Category:** Forms
- **Use for:** Fields with a format rule: NIK, phone, email, account number.
- **Avoid:** Validating on every keystroke. For live checks while typing, use Validate when typing stops.
- **Trigger:** Leaving the field (blur) or tapping submit.
- **Feedback:** A red border and a message that says how to fix it. The shake only draws the eye there.
- **Timing:** `Shake --dur-slow --ease-move`
- **Accessibility:** Essential. The message stays and the shake goes under reduced motion. Use aria-invalid and aria-describedby on the input.

**Rules**

1. Check the value only when people leave the field or submit.
2. On an error, the border turns red and a message appears under the field. On submit, the field also shakes briefly.
3. Clear the error as soon as the person edits.
4. When the value is valid, show a quiet check.

**Edge cases**

- If a pasted value has spaces or dashes, remove them before checking.
- Server-side check (NIK already registered) shows the same way, after a short wait.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col">
<label class="lab" for="d-nik">NIK</label>
<input class="in mi-field" id="d-nik" inputmode="numeric" placeholder="16 digits from your KTP" aria-describedby="d-nikmsg">
<div class="row">
<button class="b pri" id="d-nikb">Continue</button>
<span class="msg" id="d-nikmsg">
</span>
</div>
</div>
```

## CSS

```css
.mi-field {
  transition: border-color var(--dur-fast) var(--ease-out);
}
.mi-field[aria-invalid=true] {
  border-color: var(--err);
}
.mi-shake {
  animation: mi-shake var(--dur-slow) var(--ease-move);
}
@keyframes mi-shake {
  20%,60% {
    transform: translateX(-6px);
  }
  40%,80% {
    transform: translateX(6px);
  }
}
```
