# Play to pause icon morph

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/play-pause/) · [All interactions](../../README.md)


- **Category:** Buttons and actions
- **Use for:** Media and timers people start and stop: audio lessons, video, a recording, a countdown.
- **Avoid:** Actions that cannot be paused, like Submit or Send. Two-state icons only work when the second tap really undoes the first.
- **Trigger:** Tapping the button, or Space and Enter when it has focus.
- **Feedback:** The arrow reshapes into two bars and the progress bar starts moving.
- **Timing:** `Icon morph --dur-base --ease-move`
- **Accessibility:** Essential. The button's aria-label switches between Play and Pause; the icon is aria-hidden. Under reduced motion the icon swaps without reshaping.

**Rules**

1. The icon always shows what the next tap does, not what is happening now. While playing it shows pause.
2. The triangle splits down the middle and each half reshapes into one pause bar, so people see one button change its job.
3. The accessible name changes with it: 'Play' becomes 'Pause'.
4. When playback reaches the end on its own, the icon morphs back to play.

**Edge cases**

- Fast double taps toggle twice and end where they started. Never queue them.
- If the media fails to start, morph back to play and say why next to the player.
- Do not combine a changing label with aria-pressed; screen readers would hear 'Pause, pressed'.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="mi-player">
<button class="mi-play" id="d-play" aria-label="Play">
<i aria-hidden="true">
</i>
</button>
<div class="t">
<b>Reading your loan agreement</b>
<div class="mi-pbar">
<i id="d-pbar">
</i>
</div>
<span class="k num" id="d-ptime">0:00 / 0:30</span>
</div>
</div>
```

## CSS

```css
.mi-player {
  display: flex;
  align-items: center;
  gap: 14px;
  width: min(320px,100%);
  padding: 12px 14px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--panel);
}
.mi-player .t {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mi-player b {
  font-weight: 500;
  font-size: 15px;
  line-height: 1.3;
}
.mi-pbar {
  height: 4px;
  border-radius: 2px;
  background: var(--well);
  overflow: hidden;
}
.mi-pbar i {
  display: block;
  height: 100%;
  background: var(--ink);
  transform-origin: left;
  transform: scaleX(0);
}
.mi-play {
  flex: none;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--ink);
  color: var(--panel);
  cursor: pointer;
  touch-action: manipulation;
  transition: transform var(--dur-instant) var(--ease-out);
}
.mi-play:active {
  transform: scale(.94);
}
.mi-play:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}
.mi-play i {
  position: relative;
  width: 18px;
  height: 18px;
}
.mi-play i::before,.mi-play i::after {
  content: "";
  position: absolute;
  inset: 0;
  background: currentColor;
  transition: clip-path var(--dur-base) var(--ease-move);
}
.mi-play i::before {
  clip-path: polygon(15% 0,55% 25%,55% 75%,15% 100%);
}
.mi-play i::after {
  clip-path: polygon(55% 25%,95% 50%,95% 50%,55% 75%);
}
.mi-play.is-on i::before {
  clip-path: polygon(12% 0,40% 0,40% 100%,12% 100%);
}
.mi-play.is-on i::after {
  clip-path: polygon(60% 0,88% 0,88% 100%,60% 100%);
}
@media (prefers-reduced-motion:reduce) {
  .mi-play i::before,.mi-play i::after {
    transition: none;
  }
}
```
