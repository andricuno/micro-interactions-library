# Inline retry

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/inline-retry/) · [All interactions](../../README.md)


- **Category:** Loading and progress
- **Use for:** One section of a page that failed to load while the rest worked: recent repayments, a portfolio chart, a list of documents.
- **Avoid:** Whole-page failures (use a full error state), and failed money actions (use Transaction status).
- **Trigger:** The request for one section fails or times out.
- **Feedback:** A quiet row with an icon, a message and Retry. Retry turns into a spinner, then the rows fade in.
- **Timing:** `Rows fade --dur-base --ease-out; spinner shown at least 400ms`
- **Accessibility:** Essential. The error and the result are announced through a polite live region. Retry keeps focus while loading; on success focus moves to the section heading, so keyboard users are not left on a button that is gone. Under reduced motion the rows appear without fading.

**Rules**

1. The error takes the place of the section that failed, at about its size, so the page does not jump.
2. Say what did not load and what to do in plain words, 'Couldn't load repayments' and Retry. No error codes up front.
3. Retry shows its spinner inside the same button, which keeps its width. Then the content fades in.
4. Retry once on its own, quietly, before showing the error at all. When the connection comes back, retry without being asked.
5. After the third failed try, add another way out: check the connection, or contact support.

**Edge cases**

- Cached data exists: show it with 'Last updated 10:42' and a small retry.
- Several sections fail at once: it is probably the connection. Show one banner for all of them.
- Very fast failures: keep the spinner for at least 400ms so people see that a retry happened.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col wide">
<div class="row" role="radiogroup" aria-label="Demo outcome">
<label class="opt">
<input type="radio" name="d-rtyo" value="ok" checked> Next try works</label>
<label class="opt">
<input type="radio" name="d-rtyo" value="fail"> Next try fails</label>
</div>
<div class="mi-rty-box">
<div class="mi-rty-hd">
<b class="mi-rty-h" tabindex="-1" id="d-rtyh">Recent repayments</b>
<button class="lnk k" id="d-rtyr" type="button" hidden>Simulate failure again</button>
</div>
<div class="mi-rty" id="d-rtyb" data-st="err">
<div class="mi-rty-err">
<svg viewBox="0 0 24 24" aria-hidden="true">
<circle cx="12" cy="12" r="9"/>
<path d="M12 7.5v5.5M12 16.2v.01"/>
</svg>
<span id="d-rtym">Couldn't load repayments.</span>
<button class="b mi-rty-btn" id="d-rtyx" type="button">
<span>Retry</span>
<i class="mi-spin" aria-hidden="true">
</i>
</button>
</div>
<div class="mi-rty-list">
</div>
</div>
</div>
<span class="mi-sr" id="d-rtyl" role="status">
</span>
</div>
```

## CSS

```css
.mi-rty-box {
  align-self: stretch;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--panel);
}
.mi-rty-hd {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--line);
  font-size: 14px;
}
.mi-rty-h {
  font-weight: 500;
  outline: 0;
}
.mi-rty {
  display: grid;
  min-height: 114px;
}
.mi-rty-err {
  display: flex;
  align-items: center;
  align-self: center;
  gap: 10px;
  padding: 14px;
  font-size: 14px;
  color: var(--muted);
}
.mi-rty-err svg {
  width: 20px;
  height: 20px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
}
.mi-rty-err span {
  flex: 1;
}
.mi-rty-btn {
  position: relative;
  flex: none;
  height: 36px;
  padding: 0 14px;
  font-size: 14px;
}
.mi-rty-btn .mi-spin {
  position: absolute;
  left: 50%;
  top: 50%;
  margin: -7px 0 0 -7px;
  opacity: 0;
}
.mi-rty[data-st=busy] .mi-rty-btn>span {
  opacity: 0;
}
.mi-rty[data-st=busy] .mi-rty-btn .mi-spin {
  opacity: 1;
}
.mi-rty[data-st=ok] .mi-rty-err {
  display: none;
}
.mi-rty-list {
  display: none;
}
.mi-rty[data-st=ok] .mi-rty-list {
  display: block;
}
.mi-rty-list div {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 14px;
  border-top: 1px solid var(--line);
  font-size: 14px;
  animation: mi-rty-in var(--dur-base) var(--ease-out) backwards;
}
.mi-rty-list div:first-child {
  border-top: 0;
}
.mi-rty-list div:nth-child(2) {
  animation-delay: 40ms;
}
.mi-rty-list div:nth-child(3) {
  animation-delay: 80ms;
}
@keyframes mi-rty-in {
  from {
    opacity: 0;
    transform: translateY(4px);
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
  .mi-rty-list div {
    animation: none;
  }
}
```
