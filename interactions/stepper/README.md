# Stepper with hold to repeat

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/stepper/) · [All interactions](../../README.md)


- **Category:** Selection
- **Use for:** Small whole numbers people nudge up or down: tenor in months, number of loan units, auto-invest count.
- **Avoid:** Large or precise numbers (use a field), and ranges wider than about 20 steps (use a slider).
- **Trigger:** Tapping or holding − or +, arrow keys in the field, or typing a number.
- **Feedback:** The number changes with a short slide, and the hint line names the limits.
- **Timing:** `Value slide --dur-fast --ease-out; limit shake --dur-slow --ease-move; hold delay 400ms, then every 150ms, then every 70ms`
- **Accessibility:** Essential. The field has role=spinbutton with aria-valuemin, aria-valuemax, aria-valuenow and aria-valuetext; − and + have labels like 'Fewer months'. The limit message sits in a polite live region. Under reduced motion the number changes without sliding or shaking.

**Rules**

1. One tap moves one step. Holding repeats after 400ms, then speeds up, so long trips don't need 20 taps.
2. The number slides in from the direction it moved: up for +, down for −.
3. At the limit the button looks disabled but stays focusable. Pressing it gives a small shake and a message that names the limit.
4. Typing works too. When people leave the field, the value moves to the nearest allowed step, with a note if it changed.
5. Up and Down arrows step the value when the field is focused.

**Edge cases**

- Holding into the limit stops the repeat at once, and it shakes once.
- Releasing or sliding the pointer off the button stops the repeat.
- A typed value off the step grid (13 with steps of 3) rounds to the nearest valid step and says so.
- Dependent numbers (repayment, total) update on each step while the button is held.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col">
<span class="lab" id="d-stpl">Tenor</span>
<div class="row">
<div class="mi-step" id="d-stp">
<button type="button" data-d="-1" aria-label="Fewer months">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M6 12h12"/>
</svg>
</button>
<span class="mi-step-v">
<input id="d-stpv" value="12" inputmode="numeric" autocomplete="off" role="spinbutton" aria-labelledby="d-stpl" aria-valuemin="3" aria-valuemax="24" aria-valuenow="12" aria-valuetext="12 months">
</span>
<button type="button" data-d="1" aria-label="More months">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M6 12h12M12 6v12"/>
</svg>
</button>
</div>
<span>months</span>
</div>
<p class="msg" id="d-stpm" role="status">3 to 24 months, in steps of 3. Hold + to repeat.</p>
</div>
```

## CSS

```css
.mi-step {
  display: inline-flex;
  align-items: center;
  height: 48px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--panel);
}
.mi-step button {
  display: grid;
  place-items: center;
  width: 48px;
  height: 100%;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: none;
  color: var(--ink);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-user-select: none;
  user-select: none;
  transition: transform var(--dur-instant) var(--ease-out),color var(--dur-fast) var(--ease-out);
}
.mi-step button:active {
  transform: scale(.88);
}
.mi-step button[aria-disabled=true] {
  color: var(--track);
  cursor: default;
}
.mi-step button[aria-disabled=true]:active {
  transform: none;
}
.mi-step button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}
.mi-step svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
}
.mi-step-v {
  display: block;
  width: 52px;
  overflow: hidden;
  border-inline: 1px solid var(--line);
}
.mi-step input {
  display: block;
  width: 100%;
  height: 46px;
  border: 0;
  background: none;
  color: var(--ink);
  font: inherit;
  font-size: 20px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  text-align: center;
  outline: 0;
}
.mi-step input:focus-visible {
  box-shadow: inset 0 0 0 2px var(--accent);
}
.mi-step input.is-up {
  animation: mi-step-up var(--dur-fast) var(--ease-out);
}
.mi-step input.is-down {
  animation: mi-step-down var(--dur-fast) var(--ease-out);
}
@keyframes mi-step-up {
  from {
    transform: translateY(40%);
    opacity: .3;
  }
}
@keyframes mi-step-down {
  from {
    transform: translateY(-40%);
    opacity: .3;
  }
}
.mi-step.mi-shake {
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
@media (prefers-reduced-motion:reduce) {
  .mi-step input.is-up,.mi-step input.is-down,.mi-step.mi-shake {
    animation: none;
  }
}
```
