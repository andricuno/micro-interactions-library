# Character counter

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/char-counter/) · [All interactions](../../README.md)


- **Category:** Forms
- **Use for:** Fields with a length limit people are likely to hit: transfer notes, bank remarks, loan purpose, display names.
- **Avoid:** Limits far beyond normal use, like a 2,000-character message box. The counter is just noise there.
- **Trigger:** Typing or pasting in the field.
- **Feedback:** The counter changes from a count to characters left, then turns red with a small bump when the limit is crossed.
- **Timing:** `Color --dur-fast --ease-out; limit bump --dur-base --ease-spring`
- **Accessibility:** Essential. The counter is linked to the field with aria-describedby, and threshold messages go to a separate polite live region so they are not read on every key. Over the limit, the field gets aria-invalid. Under reduced motion the counter changes color without the bump.

**Rules**

1. Show the count quietly from the start ('34 / 50'), so the limit is no surprise.
2. From 80% of the limit, switch to what is left ('8 left') in the normal text color, so it reads as a warning without relying on color.
3. Let people type past the limit instead of cutting them off. The counter turns red with how far over they are, and submit says what to fix.
4. Never silently trim pasted text. Show all of it and let people choose what to cut.
5. Screen readers hear the count only at thresholds (10 left, limit reached, over).

**Edge cases**

- Emoji and some letters count as more than one character on the server, so count the way the server does.
- When the server limit is strict, like a bank transfer remark, block submit while over. Never cut the text after submit.
- Line breaks count as characters; say so if the field allows them.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col wide">
<label class="lab" for="d-cc">Transfer note</label>
<textarea class="in mi-cc-f" id="d-cc" rows="2" aria-describedby="d-ccn d-cch">Repayment for invoice INV-2026-118</textarea>
<div class="row sb">
<span class="k" id="d-cch">Shown on the borrower's bank statement</span>
<span class="mi-cc" id="d-ccn" data-st="">34 / 50</span>
</div>
<span class="mi-sr" id="d-ccl" role="status">
</span>
</div>
```

## CSS

```css
.mi-cc-f {
  height: auto;
  min-height: 68px;
  padding: 10px 12px;
  line-height: 1.4;
  resize: vertical;
  transition: border-color var(--dur-fast) var(--ease-out);
}
.mi-cc-f[aria-invalid=true] {
  border-color: var(--err);
}
.mi-cc {
  display: inline-block;
  flex: none;
  font-size: 13px;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
  transition: color var(--dur-fast) var(--ease-out);
}
.mi-cc[data-st=near] {
  color: var(--ink);
  font-weight: 500;
}
.mi-cc[data-st=over] {
  color: var(--err);
  font-weight: 500;
}
.mi-cc.is-bump {
  animation: mi-cc-bump var(--dur-base) var(--ease-spring);
}
@keyframes mi-cc-bump {
  40% {
    transform: scale(1.2);
  }
}
.mi-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
@media (prefers-reduced-motion:reduce) {
  .mi-cc.is-bump {
    animation: none;
  }
}
```
