# Badge bump

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/badge-bump/) · [All interactions](../../README.md)


- **Category:** Reactions and status
- **Use for:** Unread counts on notifications, inbox, cart.
- **Avoid:** Counts that change every second, where the bump turns into noise.
- **Trigger:** The count goes up.
- **Feedback:** The bump catches the eye without a sound or a banner.
- **Timing:** `--dur-slow --ease-spring`
- **Accessibility:** Non-essential motion. Under reduced motion there is no bump, and the label reads 'Notifications, 3 unread'.

**Rules**

1. The badge grows briefly, then settles.
2. It bumps only when the count goes up.
3. Above 99, show 99+.

**Edge cases**

- When several items arrive at once, the badge bumps once.
- When the count reaches 0, the badge fades out.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="row">
<span class="bell" aria-label="Notifications">
<svg viewBox="0 0 24 24">
<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0"/>
</svg>
<span class="mi-badge num" id="d-badge">2</span>
</span>
<button class="b" id="d-badgeb">New notification</button>
</div>
```

## CSS

```css
.mi-badge {
  position: absolute;
  top: -4px;
  right: -6px;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 10px;
  background: var(--accent);
  color: #fff;
  font-size: 12px;
  line-height: 20px;
  text-align: center;
}
.mi-badge.is-bump {
  animation: mi-bump var(--dur-slow) var(--ease-spring);
}
@keyframes mi-bump {
  0% {
    transform: scale(1);
  }
  40% {
    transform: scale(1.35);
  }
  100% {
    transform: scale(1);
  }
}
```
