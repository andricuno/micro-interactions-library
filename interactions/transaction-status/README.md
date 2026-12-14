# Transaction status

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/transaction-status/) · [All interactions](../../README.md)


- **Category:** Reactions and status
- **Use for:** The screen after a money action, like withdraw, pay or disburse: pending, then success or failure.
- **Avoid:** Actions that finish at once or move no money. Use the loading button or a toast.
- **Trigger:** The person confirms a transaction.
- **Feedback:** The ring turns into a drawn check or a still warning icon. The title says what happened, and the reference number proves it.
- **Timing:** `Circle --dur-slow --ease-out, then check --dur-base, then details --dur-base; ring --dur-spin`
- **Accessibility:** Essential. Pending text sits in a polite live region and focus moves to the result title. Under reduced motion the icons appear without drawing and the ring turns slower.

**Rules**

1. Show success only after the server confirms. An honest pending state beats a fake progress bar.
2. Pending shows a calm spinning ring and plain text. After 8s the text says the transfer is still processing, that it is safe to leave, and links to history.
3. On success the circle draws, then the check, then the amount and reference fade up. No confetti or bounce.
4. Failure shows a still icon, a plain reason and Try again. Retrying reuses the same request key, so the money cannot move twice.
5. Focus moves to the result title when the result arrives. On mobile, pair it with a short haptic.

**Edge cases**

- If the app is closed while pending, show this status again when it reopens.
- Success arrives after the person left: send a push notification and show a toast on their next visit.
- Pending for hours, like over a bank holiday: say when the money will likely land.
- A timeout is not a failure: check the status before offering Try again.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col" id="d-txn">
<div class="mi-txn" data-st="idle">
<div class="mi-txn-i">
<div class="mi-txn-o" role="radiogroup" aria-label="Demo outcome">
<label class="opt">
<input type="radio" name="d-txno" value="ok" checked> Bank confirms</label>
<label class="opt">
<input type="radio" name="d-txno" value="fail"> Bank declines</label>
<label class="opt">
<input type="radio" name="d-txno" value="slow"> Bank is slow</label>
</div>
<button class="b pri" id="d-txnb">Withdraw Rp 5.000.000</button>
</div>
<div class="mi-txn-r">
<span class="mi-txn-ic">
<i class="mi-txn-ring">
</i>
<svg class="ok" viewBox="0 0 52 52" aria-hidden="true">
<circle class="c" cx="26" cy="26" r="23"/>
<path class="k" d="M15 27l7 7 15-16"/>
</svg>
<svg class="no" viewBox="0 0 52 52" aria-hidden="true">
<circle cx="26" cy="26" r="23"/>
<path d="M26 15v14M26 36v.01"/>
</svg>
</span>
<p class="mi-txn-t" id="d-txnt" tabindex="-1">
</p>
<p class="msg" id="d-txns" role="status">
</p>
<p class="msg mi-txn-f">The bank declined the transfer. Your money has not moved.</p>
<div class="mi-txn-d">
<b class="big num">Rp 5.000.000</b>
<span class="k num">To BCA •••• 7890</span>
<span class="k num">Ref. TRX-0518-0042</span>
</div>
<div class="row mi-txn-a" id="d-txna">
</div>
</div>
</div>
</div>
```

## CSS

```css
.mi-txn {
  width: 100%;
}
.mi-txn-i {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}
.mi-txn-o {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.mi-txn-r {
  display: none;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
}
.mi-txn:not([data-st=idle]) .mi-txn-i {
  display: none;
}
.mi-txn:not([data-st=idle]) .mi-txn-r {
  display: flex;
}
.mi-txn-ic {
  position: relative;
  width: 52px;
  height: 52px;
}
.mi-txn-ic>* {
  position: absolute;
  inset: 0;
  width: 52px;
  height: 52px;
  visibility: hidden;
}
.mi-txn-ring {
  border: 3px solid var(--well);
  border-top-color: var(--ink);
  border-radius: 50%;
}
.mi-txn[data-st=busy] .mi-txn-ring {
  visibility: visible;
  animation: mi-rot var(--dur-spin) linear infinite;
}
@keyframes mi-rot {
  to {
    transform: rotate(360deg);
  }
}
.mi-txn-ic svg {
  fill: none;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.mi-txn[data-st=ok] .mi-txn-ic .ok,.mi-txn[data-st=fail] .mi-txn-ic .no {
  visibility: visible;
}
.mi-txn-ic .ok {
  stroke: var(--ok);
}
.mi-txn-ic .no {
  stroke: var(--err);
}
.mi-txn-ic .c {
  stroke-dasharray: 145;
  stroke-dashoffset: 145;
  transform: rotate(-90deg);
  transform-box: fill-box;
  transform-origin: center;
}
.mi-txn-ic .k {
  stroke-dasharray: 32;
  stroke-dashoffset: 32;
}
.mi-txn[data-st=ok] .mi-txn-ic .c {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset var(--dur-slow) var(--ease-out);
}
.mi-txn[data-st=ok] .mi-txn-ic .k {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset var(--dur-base) var(--ease-out) var(--dur-slow);
}
.mi-txn-t {
  margin: 0;
  font-size: 17px;
  font-weight: 500;
  line-height: 1.3;
}
.mi-txn-t:focus {
  outline: none;
}
.mi-txn .msg:empty,.mi-txn-a:empty {
  display: none;
}
.mi-txn-f,.mi-txn-d {
  display: none;
}
.mi-txn[data-st=fail] .mi-txn-f {
  display: block;
}
.mi-txn[data-st=ok] .mi-txn-d {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  animation: mi-txn-up var(--dur-base) var(--ease-out) calc(var(--dur-slow) + var(--dur-fast)) backwards;
}
.mi-txn-d .big {
  line-height: 1.2;
}
.mi-txn-d .k {
  line-height: 1.4;
}
.mi-txn-a {
  justify-content: center;
}
@keyframes mi-txn-up {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
}
```
