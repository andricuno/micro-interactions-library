# PIN pad

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/pin-pad/) · [All interactions](../../README.md)


- **Category:** Forms
- **Use for:** PINs people chose themselves to approve money actions: e-wallet payments, withdrawals, unlocking the app.
- **Avoid:** One-time codes from SMS (use the OTP input, so autofill works), and passwords.
- **Trigger:** A screen asks for the PIN before a sensitive action.
- **Feedback:** Filled dots show progress without showing the digits. Color, shake and the message give the result.
- **Timing:** `Dot pop --dur-fast --ease-spring; shake --dur-slow --ease-move`
- **Accessibility:** Essential. Keys are real buttons with labels, the dots have a text alternative ('3 of 6 digits entered'), and the result goes to a polite live region. Under reduced motion the dots fill without popping and do not shake; red and the message carry the error.

**Rules**

1. Six dots fill as digits are entered, each with a light pop. Digits are never shown, not even for a moment.
2. The sixth digit submits on its own. The delete key removes the last digit.
3. On a wrong PIN, the dots turn red, shake and clear, and the message says how many tries are left.
4. After 3 wrong tries, entry locks with a visible countdown. Each lockout lasts longer, and then the account asks for a PIN reset.
5. Physical keyboards work too: digits and Backspace.

**Edge cases**

- The lockout is stored on the server, so closing and reopening the app does not reset it.
- 'Forgot PIN' stays visible and usable during the lockout.
- Keys keep the same layout every time. A shuffled keypad slows everyone down; use one only if a security review asks for it.
- A double tap enters the digit twice. That is expected, so keys have no debounce.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col mi-pin-w" id="d-pin">
<span class="k">Enter your PIN to withdraw Rp 5.000.000</span>
<div class="mi-pin" id="d-pind" role="img" aria-label="0 of 6 digits entered">
<i>
</i>
<i>
</i>
<i>
</i>
<i>
</i>
<i>
</i>
<i>
</i>
</div>
<p class="msg" id="d-pinm" role="status">Demo PIN: 123456</p>
<div class="mi-keys">
<button type="button" data-k="1">1</button>
<button type="button" data-k="2">2</button>
<button type="button" data-k="3">3</button>
<button type="button" data-k="4">4</button>
<button type="button" data-k="5">5</button>
<button type="button" data-k="6">6</button>
<button type="button" data-k="7">7</button>
<button type="button" data-k="8">8</button>
<button type="button" data-k="9">9</button>
<button type="button" class="mi-key-l" data-k="forgot">Forgot?</button>
<button type="button" data-k="0">0</button>
<button type="button" data-k="del" aria-label="Delete last digit">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M9 5h11v14H9l-6-7z"/>
<path d="M12.5 9.5l5 5M17.5 9.5l-5 5"/>
</svg>
</button>
</div>
</div>
```

## CSS

```css
.mi-pin-w {
  align-items: center;
  gap: 8px;
}
.mi-pin {
  display: flex;
  gap: 14px;
  padding: 6px 0;
}
.mi-pin i {
  width: 14px;
  height: 14px;
  border: 1.5px solid var(--track);
  border-radius: 50%;
  transition: background-color var(--dur-fast) var(--ease-out),border-color var(--dur-fast) var(--ease-out);
}
.mi-pin i.is-fill {
  background: var(--ink);
  border-color: var(--ink);
  animation: mi-pin-pop var(--dur-fast) var(--ease-spring);
}
@keyframes mi-pin-pop {
  from {
    transform: scale(.5);
  }
}
.mi-pin[data-st=err] i {
  border-color: var(--err);
  background: var(--err);
}
.mi-pin[data-st=ok] i {
  border-color: var(--ok);
  background: var(--ok);
}
.mi-pin.mi-shake {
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
.mi-keys {
  display: grid;
  grid-template-columns: repeat(3,64px);
  gap: 6px;
}
.mi-keys button {
  display: grid;
  place-items: center;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: var(--panel);
  color: var(--ink);
  font: inherit;
  font-size: 20px;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  touch-action: manipulation;
  transition: transform var(--dur-instant) var(--ease-out),background-color var(--dur-instant) var(--ease-out);
}
.mi-keys button:active {
  transform: scale(.94);
  background: var(--well);
}
.mi-keys button:disabled {
  color: var(--track);
  cursor: default;
}
.mi-keys button:disabled:active {
  transform: none;
  background: var(--panel);
}
.mi-keys button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.mi-keys .mi-key-l {
  font-size: 13px;
  color: var(--muted);
}
.mi-keys svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}
@media (prefers-reduced-motion:reduce) {
  .mi-pin i.is-fill,.mi-pin.mi-shake {
    animation: none;
  }
}
```
