# Floating label

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/floating-label/) · [All interactions](../../README.md)


- **Category:** Forms
- **Use for:** Dense forms where space is tight but labels must stay visible.
- **Avoid:** Long labels that would not fit when shrunk.
- **Trigger:** The field gets focus, or already has a value.
- **Feedback:** The label moves aside to make room for typing, so people never lose track of what the field is for.
- **Timing:** `--dur-fast, --ease-out`
- **Accessibility:** Essential. The label stays a real label, linked to the input with for and id.

**Rules**

1. The label sits inside the field like a placeholder, then moves up and shrinks when the field gets focus.
2. It stays up while the field has a value.
3. Never use a placeholder alone as the label.

**Edge cases**

- When the browser autofills the field, style :autofill like a filled field, so the label moves up.
- An error turns the label red too.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- No JavaScript needed. CSS does all the work.
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="mi-float">
<input id="d-fl" placeholder=" " autocomplete="off">
<label for="d-fl">Full name as on KTP</label>
</div>
```

## CSS

```css
.mi-float {
  position: relative;
  width: min(280px,100%);
}
.mi-float input {
  width: 100%;
  height: 52px;
  padding: 20px 12px 6px;
  border: 1px solid var(--line);
  border-radius: 8px;
  font: inherit;
  background: var(--panel);
  color: var(--ink);
}
.mi-float label {
  position: absolute;
  left: 12px;
  top: 16px;
  color: var(--muted);
  transform-origin: left top;
  pointer-events: none;
  transition: transform var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out);
}
.mi-float input:focus+label,.mi-float input:not(:placeholder-shown)+label {
  transform: translateY(-9px) scale(.78);
  color: var(--ink);
}
```
