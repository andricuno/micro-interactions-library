# Amount input formatting

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/amount-input/) · [All interactions](../../README.md)


- **Category:** Forms
- **Use for:** Any Rupiah amount people type: top up, funding, withdrawal, loan amount.
- **Avoid:** Account numbers, phone numbers and IDs. Separators there cause copy mistakes.
- **Trigger:** Every keystroke, and tapping a quick-pick chip.
- **Feedback:** 1000000 reads as 1.000.000 while typing, and the helper line repeats the full amount.
- **Timing:** `Formatting is instant; border color --dur-fast`
- **Accessibility:** Essential. Visible label, inputmode=numeric, errors linked with aria-describedby.

**Rules**

1. Group thousands with dots as people type, and keep the cursor where it was.
2. Store the raw number; dots are for display only.
3. Use large type, a fixed Rp in front, and the number keypad on mobile.
4. Hard limits, like going over the balance, show at once, because more typing can't fix them. A minimum waits until people leave the field.
5. Offer quick-pick chips for common amounts and for Max.

**Edge cases**

- Leading zeros are dropped.
- Pasted 'Rp 1.500.000,00' keeps the digits before the comma.
- Max is the balance after any fee.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col">
<label class="lab" for="d-amt">Funding amount</label>
<div class="mi-money">
<span>Rp</span>
<input id="d-amt" inputmode="numeric" autocomplete="off" placeholder="0" aria-describedby="d-amtm">
</div>
<div class="row">
<button class="b" data-amt="1000000">1 jt</button>
<button class="b" data-amt="5000000">5 jt</button>
<button class="b" data-amt="max">Max</button>
</div>
<p class="msg" id="d-amtm" role="status">Min Rp 100.000 · Balance Rp 125.400.000</p>
</div>
```

## CSS

```css
.mi-money {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 56px;
  padding: 0 14px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--panel);
  transition: border-color var(--dur-fast) var(--ease-out);
}
.mi-money:focus-within {
  border-color: var(--ink);
}
.mi-money:has(input[aria-invalid=true]) {
  border-color: var(--err);
}
.mi-money span {
  color: var(--muted);
  font-size: 20px;
}
.mi-money input {
  flex: 1;
  width: 100%;
  border: 0;
  outline: 0;
  background: none;
  color: var(--ink);
  font: inherit;
  font-size: 26px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
```
