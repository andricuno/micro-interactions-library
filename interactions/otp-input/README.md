# OTP code input

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/otp-input/) · [All interactions](../../README.md)


- **Category:** Forms
- **Use for:** One-time codes from SMS, WhatsApp or email: login, transaction approval, changing a bank account.
- **Avoid:** PINs people chose themselves (use a masked PIN pad), and codes longer than 8 characters.
- **Trigger:** The screen opens with focus on the code field.
- **Feedback:** Highlight shows where the next digit goes. Color and message give the result.
- **Timing:** `Digit pop --dur-fast --ease-spring; shake --dur-slow`
- **Accessibility:** One input and one label, so screen readers hear one field, not six. Pop and shake off under reduced motion.

**Rules**

1. One real input with autocomplete=one-time-code, drawn as 6 boxes, so SMS autofill and paste just work.
2. The box for the next digit is highlighted; each digit pops in lightly.
3. The 6th digit submits the code on its own, with no button.
4. On a wrong code, the boxes turn red, shake and clear, and the message says how many tries are left.
5. Resend stays disabled behind a 30s countdown, then becomes a link.

**Edge cases**

- If people paste '123 456' or '123-456', keep only the digits.
- When people run out of tries, lock the field and point to Resend.
- Expired code says 'Code expired', not 'Wrong code'.
- Leaving the app to read the SMS keeps typed digits when people return.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col">
<span class="k">Code sent to WhatsApp +62 812-••••-7890</span>
<div class="mi-otp" id="d-otp" data-st="">
<input id="d-otpi" inputmode="numeric" autocomplete="one-time-code" maxlength="6" aria-label="6-digit code" aria-describedby="d-otpm">
<span>
</span>
<span>
</span>
<span>
</span>
<span>
</span>
<span>
</span>
<span>
</span>
</div>
<p class="msg" id="d-otpm" role="status">Demo code: 123456</p>
<button class="lnk" id="d-otpr">Resend code</button>
</div>
```

## CSS

```css
.mi-otp {
  position: relative;
  display: grid;
  grid-template-columns: repeat(6,minmax(0,44px));
  gap: 8px;
  width: min(304px,100%);
}
.mi-otp input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  font-size: 16px;
  cursor: text;
}
.mi-otp span {
  height: 52px;
  display: grid;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--panel);
  font-size: 22px;
  font-weight: 500;
  transition: border-color var(--dur-fast) var(--ease-out),background-color var(--dur-fast) var(--ease-out);
}
.mi-otp span.is-cur {
  border-color: var(--ink);
  box-shadow: inset 0 0 0 1px var(--ink);
}
.mi-otp span.is-fill {
  animation: mi-in var(--dur-fast) var(--ease-spring);
}
@keyframes mi-in {
  from {
    transform: scale(.8);
  }
}
.mi-otp[data-st=err] span {
  border-color: var(--err);
}
.mi-otp[data-st=ok] span {
  border-color: var(--ok);
  background: var(--ok-bg);
}
.mi-otp.mi-shake {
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
.mi-spin {
  display: inline-block;
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: mi-rot var(--dur-spin) linear infinite;
}
@keyframes mi-rot {
  to {
    transform: rotate(360deg);
  }
}
```
