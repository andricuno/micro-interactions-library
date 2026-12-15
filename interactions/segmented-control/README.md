# Segmented control

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/segmented-control/) · [All interactions](../../README.md)


- **Category:** Selection
- **Use for:** Switching views of the same data: 1M / 3M / 1Y, Active / Repaid, list / grid.
- **Avoid:** More than 5 options, or options that go to different pages.
- **Trigger:** Tapping an option.
- **Feedback:** The sliding highlight shows where you came from and where you are now.
- **Timing:** `--dur-base, --ease-move`
- **Accessibility:** Essential. aria-pressed on each option; arrow keys move between them.

**Rules**

1. The highlight slides from the old option to the new one.
2. Content below updates at the same time, without a page jump.
3. Only one option is selected at a time.

**Edge cases**

- When labels have different widths, the highlight resizes as it moves.
- While the data is still loading, keep the highlight on the new option and show a skeleton below.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col">
<div class="mi-seg" id="d-seg">
<i class="mi-seg-ind">
</i>
<button aria-pressed="true">1M</button>
<button aria-pressed="false">3M</button>
<button aria-pressed="false">6M</button>
<button aria-pressed="false">1Y</button>
</div>
<p class="msg" id="d-segout">Return this month: 1.04%</p>
</div>
```

## CSS

```css
.mi-seg {
  position: relative;
  display: inline-flex;
  padding: 3px;
  border-radius: 10px;
  background: var(--well);
}
.mi-seg button {
  position: relative;
  z-index: 1;
  min-width: 52px;
  padding: 8px 12px;
  border: 0;
  background: none;
  font: inherit;
  cursor: pointer;
}
.mi-seg-ind {
  position: absolute;
  top: 3px;
  bottom: 3px;
  left: 0;
  border-radius: 8px;
  background: var(--panel);
  transition: transform var(--dur-base) var(--ease-move),width var(--dur-base) var(--ease-move);
}
```
