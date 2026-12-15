# Loading to success button

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/loading-button/) · [All interactions](../../README.md)


- **Category:** Buttons and actions
- **Use for:** Any action that waits on a server: pay, disburse, submit, top up.
- **Avoid:** Instant local actions. Use plain press feedback instead.
- **Trigger:** Tapping the button.
- **Feedback:** The label changes to a spinner and 'Processing', then to a check and 'Disbursed', or to an error message.
- **Timing:** `--dur-base for color change, --dur-spin per rotation`
- **Accessibility:** Essential. Under reduced motion the spinner turns slower, and the result is announced in an aria-live region.

**Rules**

1. Lock the button the moment it is tapped, so a second tap can't send it twice.
2. Keep the button width fixed so the layout does not jump.
3. Show success only after the server confirms.
4. Success stays for 2s, then the button goes back to normal or moves to the next screen.
5. Failure unlocks the button, says what happened and offers retry.

**Edge cases**

- Slow network: after 8s change the label to 'Still working…'.
- If people leave the page mid-request, show the result when they come back.
- With money, a timeout is not a failure. Show 'Checking status' and confirm the result before allowing a retry.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col">
<button class="b pri mi-load" id="d-load" data-state="idle">Disburse Rp 50.000.000</button>
<label class="opt">
<input type="checkbox" id="d-fail"> Simulate failure</label>
<p class="msg" id="d-loadmsg" role="status">
</p>
</div>
```

## CSS

```css
.mi-load {
  min-width: 15em;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: background-color var(--dur-base) var(--ease-out),color var(--dur-base) var(--ease-out);
}
.mi-load[data-state=loading] {
  pointer-events: none;
  opacity: .85;
}
.mi-load[data-state=success] {
  background: var(--ok-bg);
  color: var(--ok);
  border-color: var(--ok);
}
.mi-spin {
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
