# Show and hide password

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/password-toggle/) · [All interactions](../../README.md)


- **Category:** Forms
- **Use for:** Password fields people type blind and want to check: sign up, login, changing a password.
- **Avoid:** OTP codes, which expire quickly and are shown openly anyway. Also drop the 'confirm password' field, because this toggle replaces it.
- **Trigger:** Tapping the eye button at the end of the field.
- **Feedback:** The dots turn into readable text and the slash across the eye erases.
- **Timing:** `Slash draws --dur-base --ease-move`
- **Accessibility:** Essential. The toggle is a button with aria-pressed and a fixed label; the field keeps its visible label and autocomplete=current-password. Under reduced motion the slash appears without drawing.

**Rules**

1. The password starts hidden. The button is labeled 'Show password' and shows as pressed while the password is visible.
2. Toggling keeps focus and the cursor where they were, so people can keep typing without tapping the field again.
3. The icon changes by erasing or drawing a slash across the eye.
4. Hide it again when the form is submitted or the page is left, so it is not visible when people come back.
5. Paste and password managers keep working.

**Edge cases**

- Showing the password must not clear it or move the cursor to the end.
- The button is type=button, so it never submits the form.
- Screen readers hear the button's pressed state; the password itself is never read out on toggle.
- Some browsers add their own reveal button (Edge). Hide it with ::-ms-reveal so there are not two.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col">
<label class="lab" for="d-pw">Password</label>
<div class="mi-pw">
<input class="in" id="d-pw" type="password" value="pinjam-aman-24" autocomplete="current-password" spellcheck="false">
<button type="button" id="d-pwb" aria-pressed="false" aria-label="Show password" aria-controls="d-pw">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/>
<circle cx="12" cy="12" r="3"/>
<path class="sl" d="M4 4l16 16"/>
</svg>
</button>
</div>
<p class="msg k">Put the cursor in the middle of the password, then tap the eye</p>
</div>
```

## CSS

```css
.mi-pw {
  position: relative;
  width: 100%;
}
.mi-pw input {
  padding-right: 48px;
}
.mi-pw input::-ms-reveal {
  display: none;
}
.mi-pw button {
  position: absolute;
  top: 0;
  right: 0;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: none;
  color: var(--muted);
  cursor: pointer;
}
@media (hover:hover) {
  .mi-pw button:hover {
    color: var(--ink);
  }
}
.mi-pw button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -4px;
}
.mi-pw svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.mi-pw .sl {
  stroke-dasharray: 23;
  stroke-dashoffset: 0;
  transition: stroke-dashoffset var(--dur-base) var(--ease-move);
}
.mi-pw button[aria-pressed=true] .sl {
  stroke-dashoffset: 23;
}
@media (prefers-reduced-motion:reduce) {
  .mi-pw .sl {
    transition: none;
  }
}
```
