# Range slider with value bubble

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/range-slider/) · [All interactions](../../README.md)


- **Category:** Selection
- **Use for:** Picking from a wide range where a rough value is fine: loan amount, tenor, auto-invest budget.
- **Avoid:** Exact amounts people already know, like a transfer, where an amount field works better. With fewer than about 5 options, use a segmented control.
- **Trigger:** Dragging the thumb, tapping the track, or pressing arrow keys on the focused slider.
- **Feedback:** The bubble value, the track fill and the repayment line all move with the thumb.
- **Timing:** `Bubble and thumb grow --dur-fast --ease-out; the value follows the pointer with no delay`
- **Accessibility:** Essential. A native range input, so arrows, Page Up/Down, Home and End work. aria-valuetext reads 'Rp 14 juta' instead of 14. The bubble is an output linked to the input. Under reduced motion the bubble does not grow.

**Rules**

1. The thumb snaps to fixed steps (Rp 1 jt here), so the bubble never shows an odd number like Rp 13.471.200.
2. A bubble above the thumb shows the formatted value and follows it. It grows slightly while dragging or focused, and settles on release.
3. The track fills from the minimum up to the thumb.
4. Numbers that depend on it, like the monthly repayment, update while dragging.
5. Pair it with a typed field or quick picks when people may need an exact amount.

**Edge cases**

- Near the ends, the bubble stays within the track.
- Tapping the track jumps the thumb there.
- A minimum that changes (by credit limit) moves the start label and clamps the current value, with a note saying why.
- Very wide ranges (Rp 1 jt to Rp 2 M) need bigger steps at the top, or a typed field.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col wide">
<label class="lab" for="d-rng">Loan amount</label>
<div class="mi-range" id="d-rngw" style="--p:.2">
<output class="mi-rng-b" for="d-rng" id="d-rngo">Rp 14 jt</output>
<input type="range" id="d-rng" min="5" max="50" step="1" value="14" aria-valuetext="Rp 14 juta" aria-describedby="d-rngm">
</div>
<div class="row sb k">
<span>Rp 5 jt</span>
<span>Rp 50 jt</span>
</div>
<p class="msg" id="d-rngm">About Rp 1.307.000 a month for 12 months</p>
</div>
```

## CSS

```css
.mi-range {
  position: relative;
  width: 100%;
  padding-top: 38px;
}
.mi-range input {
  -webkit-appearance: none;
  appearance: none;
  display: block;
  width: 100%;
  height: 28px;
  margin: 0;
  background: none;
  cursor: pointer;
}
.mi-range input:focus-visible {
  outline: 0;
}
.mi-range input::-webkit-slider-runnable-track {
  height: 6px;
  border-radius: 3px;
  background: linear-gradient(var(--ink) 0 0) 0/calc(12px + (100% - 24px) * var(--p)) 100% no-repeat,var(--well);
}
.mi-range input::-moz-range-track {
  height: 6px;
  border-radius: 3px;
  background: linear-gradient(var(--ink) 0 0) 0/calc(12px + (100% - 24px) * var(--p)) 100% no-repeat,var(--well);
}
.mi-range input::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 24px;
  height: 24px;
  margin-top: -9px;
  border: 2px solid var(--ink);
  border-radius: 50%;
  background: var(--panel);
  transition: transform var(--dur-fast) var(--ease-out);
}
.mi-range input::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border: 2px solid var(--ink);
  border-radius: 50%;
  background: var(--panel);
  transition: transform var(--dur-fast) var(--ease-out);
}
.mi-range input:active::-webkit-slider-thumb {
  transform: scale(1.15);
}
.mi-range input:active::-moz-range-thumb {
  transform: scale(1.15);
}
.mi-range input:focus-visible::-webkit-slider-thumb {
  box-shadow: 0 0 0 3px var(--panel),0 0 0 5px var(--accent);
}
.mi-range input:focus-visible::-moz-range-thumb {
  box-shadow: 0 0 0 3px var(--panel),0 0 0 5px var(--accent);
}
.mi-rng-b {
  position: absolute;
  top: 0;
  left: clamp(36px,calc(12px + (100% - 24px) * var(--p)),calc(100% - 36px));
  padding: 3px 9px;
  border-radius: 7px;
  background: var(--ink);
  color: var(--panel);
  font-size: 14px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  transform: translateX(-50%) scale(.92);
  transform-origin: 50% 100%;
  transition: transform var(--dur-fast) var(--ease-out);
}
.mi-range:has(input:active) .mi-rng-b,.mi-range:has(input:focus-visible) .mi-rng-b {
  transform: translateX(-50%) translateY(-2px);
}
@media (prefers-reduced-motion:reduce) {
  .mi-rng-b,.mi-range:has(input:active) .mi-rng-b,.mi-range:has(input:focus-visible) .mi-rng-b {
    transform: translateX(-50%);
  }
  .mi-range input:active::-webkit-slider-thumb,.mi-range input:active::-moz-range-thumb {
    transform: none;
  }
}
```
