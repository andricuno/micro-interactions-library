# Auto-save indicator

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/auto-save/) · [All interactions](../../README.md)


- **Category:** Reactions and status
- **Use for:** Drafts and settings that save without a button: loan application drafts, notes on a borrower, profile fields.
- **Avoid:** Anything that moves money or sends something to someone; those need an explicit button. Forms where a half-finished state would be wrong to keep.
- **Trigger:** People stop typing for about a second, or leave the field.
- **Feedback:** A small status line next to the field: a spinner and Saving…, a check and Saved, then a timestamp.
- **Timing:** `Status swap --dur-fast --ease-out; check draws --dur-base --ease-out; settles after 2s`
- **Accessibility:** Essential. Saved and errors go to a polite live region; Saving… does not, so screen readers are not chatty. Under reduced motion the check appears without drawing.

**Rules**

1. Save 1s after typing stops and when people leave the field.
2. The status goes Saving…, then Saved with a check, and after 2s settles into a quiet 'Saved at 14:02'.
3. Show Saving… only if the save takes longer than about 300ms, so fast saves don't flicker.
4. Typing is never blocked while a save runs. Changes made during a save trigger one more save after it.
5. A failed save says so in place, keeps the text on the device and offers Retry. It also retries on its own when the connection comes back.

**Edge cases**

- Leaving the page with unsaved changes asks first.
- Two tabs editing the same draft: the later save wins and the other tab says it is out of date.
- When offline, say 'Saved on this device', never 'Saved'.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col wide">
<div class="row sb">
<label class="lab" for="d-as">Loan purpose</label>
<span class="mi-save" id="d-ass" data-st="idle">
<span class="mi-save-ic">
<i class="mi-spin">
</i>
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M5 12.5l4.5 4.5L19 7.5"/>
</svg>
</span>
<span class="mi-save-t" id="d-ast">All changes saved</span>
</span>
</div>
<textarea class="in mi-as-f" id="d-as" rows="3">Working capital for 3 new delivery vans before Lebaran.</textarea>
<label class="opt">
<input type="checkbox" id="d-asx"> Simulate no connection</label>
<span class="mi-sr" id="d-asl" role="status">
</span>
</div>
```

## CSS

```css
.mi-as-f {
  height: auto;
  padding: 10px 12px;
  line-height: 1.45;
  resize: vertical;
}
.mi-save {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--muted);
  white-space: nowrap;
}
.mi-save[data-st=saved] {
  color: var(--ink);
}
.mi-save[data-st=err] {
  color: var(--err);
}
.mi-save-ic {
  display: inline-grid;
  place-items: center;
  width: 14px;
  height: 14px;
}
.mi-save-ic>* {
  grid-area: 1/1;
  opacity: 0;
  transition: opacity var(--dur-fast) var(--ease-out);
}
.mi-save .mi-spin {
  width: 12px;
  height: 12px;
  border-width: 1.5px;
}
.mi-save svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: var(--ok);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 22;
  stroke-dashoffset: 22;
}
.mi-save[data-st=saving] .mi-spin {
  opacity: 1;
}
.mi-save[data-st=saved] svg {
  opacity: 1;
  stroke-dashoffset: 0;
  transition: opacity var(--dur-fast) var(--ease-out),stroke-dashoffset var(--dur-base) var(--ease-out);
}
.mi-save-t {
  display: inline-block;
}
.mi-save-t.is-in {
  animation: mi-save-in var(--dur-fast) var(--ease-out);
}
@keyframes mi-save-in {
  from {
    opacity: 0;
    transform: translateY(3px);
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
@media (prefers-reduced-motion:reduce) {
  .mi-save svg {
    stroke-dashoffset: 0;
  }
  .mi-save-t.is-in {
    animation: none;
  }
}
```
