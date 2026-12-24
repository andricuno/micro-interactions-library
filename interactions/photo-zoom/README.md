# Photo zoom

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/photo-zoom/) · [All interactions](../../README.md)


- **Category:** Enter and exit
- **Use for:** Small photos people need to check up close: a transfer proof, a KTP photo, a picture of the goods.
- **Avoid:** Decorative images, and galleries where people browse many photos. Those need a viewer with next and previous.
- **Trigger:** Tapping the thumbnail.
- **Feedback:** The photo grows out of the thumbnail people tapped and returns there when they close it.
- **Timing:** `Open --dur-slow --ease-out, close --dur-base --ease-move`
- **Accessibility:** Essential. The thumbnail is a button that names the photo, and the full view is a dialog with a visible close button. Focus moves to × and returns to the thumbnail. Under reduced motion the full photo appears without growing.

**Rules**

1. The thumbnail itself grows from its place to the full view while the page behind dims.
2. The photo keeps its proportions and stays flat the whole way, so text on a document is never bent or stretched.
3. The spot it came from stays empty while the photo is open.
4. The × button, a tap on the dimmed area or Esc shrinks it back to the same spot, faster than it opened.

**Edge cases**

- The full-size file is still loading: enlarge the thumbnail first, then swap in the sharp version when it arrives.
- The thumbnail is cropped: open the crop to the full photo as it grows, and never squeeze the photo to fit.
- The page scrolled or the phone rotated while the photo was open: measure the thumbnail again before closing. If it is off screen, fade out instead.
- Small print needs more zoom: allow pinch, with + and − buttons that do the same.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="mi-zm-row">
<button type="button" class="mi-zm-t" id="d-zmb" aria-label="View transfer proof" aria-haspopup="dialog">
<svg viewBox="0 0 320 200" aria-hidden="true">
<use href="#d-zmart"/>
</svg>
</button>
<div>
<b>Transfer proof</b>
<span class="k">Tap the photo to check it</span>
</div>
</div>
<div class="mi-zm" id="d-zm" role="dialog" aria-modal="true" aria-label="Transfer proof">
<div class="mi-zm-f">
<svg viewBox="0 0 320 200" role="img" aria-label="Transfer of Rp 5.000.000 to CV Maju Jaya, successful">
<g id="d-zmart">
<path d="M0 0h320v200H0z" fill="#fff"/>
<path d="M0 0h320v52H0z" fill="#1d6f9e"/>
<circle cx="30" cy="26" r="11" fill="#fff"/>
<path d="M25 26l4 4 7-8" fill="none" stroke="#1d6f9e" stroke-width="2.4"/>
<g font-size="14" fill="#5c6168">
<text x="50" y="31" fill="#fff" font-size="15" font-weight="600">Transfer successful</text>
<text x="20" y="80">Amount</text>
<text x="20" y="106" fill="#141517" font-size="23" font-weight="600">Rp 5.000.000</text>
<path d="M20 122h280" stroke="#d5d8dc"/>
<text x="20" y="147">Recipient</text>
<text x="300" y="147" text-anchor="end" fill="#141517">CV Maju Jaya</text>
<text x="20" y="175">Reference</text>
<text x="300" y="175" text-anchor="end" fill="#141517">TRF-88421907</text>
</g>
</g>
</svg>
</div>
<button type="button" class="mi-zm-x" id="d-zmx" aria-label="Close photo">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M6 6l12 12M18 6L6 18"/>
</svg>
</button>
</div>
```

## CSS

```css
.mi-zm-row {
  display: flex;
  align-items: center;
  gap: 14px;
}
.mi-zm-row b,.mi-zm-row .k {
  display: block;
}
.mi-zm-row b {
  font-weight: 500;
}
.mi-zm-t {
  flex: none;
  width: 96px;
  height: 60px;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: 8px;
  background: var(--well);
  box-shadow: 0 0 0 1px var(--line);
  cursor: zoom-in;
}
.mi-zm-t:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}
.mi-zm-t svg,.mi-zm-f svg {
  display: block;
  width: 100%;
  height: 100%;
}
.mi-zm {
  position: absolute;
  inset: 0;
  z-index: 3;
  display: grid;
  place-items: center;
  padding: 48px 16px 12px;
  background: rgba(10,12,14,0);
  visibility: hidden;
  cursor: zoom-out;
  transition: background-color var(--dur-base) var(--ease-in),visibility 0s linear var(--dur-base);
}
.mi-zm-f {
  width: min(320px,100%);
  aspect-ratio: 8/5;
  overflow: hidden;
  border-radius: calc(8px / var(--s,1));
  transform: translate(var(--x,0),var(--y,0)) scale(var(--s,1));
  transform-origin: 0 0;
  cursor: default;
  transition: transform var(--dur-base) var(--ease-move),border-radius var(--dur-base) var(--ease-move);
}
.mi-zm-x {
  position: absolute;
  top: 2px;
  right: 2px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  color: #fff;
  opacity: 0;
  cursor: pointer;
  transition: opacity var(--dur-instant) var(--ease-in);
}
.mi-zm-x svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
}
.mi-zm-x:focus-visible {
  outline: 2px solid #fff;
  outline-offset: -6px;
}
.mi-zm.is-open {
  background: rgba(10,12,14,.72);
  visibility: visible;
  transition: background-color var(--dur-slow) var(--ease-out),visibility 0s;
}
.mi-zm.is-open .mi-zm-f {
  transform: none;
  border-radius: 10px;
  transition-duration: var(--dur-slow);
  transition-timing-function: var(--ease-out);
}
.mi-zm.is-open .mi-zm-x {
  opacity: 1;
  transition: opacity var(--dur-fast) var(--ease-out) var(--dur-fast);
}
.mi-zm-t {
  transition: opacity 0s linear var(--dur-base);
}
.mi-zm-t.is-out {
  opacity: 0;
  transition: none;
}
@media (prefers-reduced-motion:reduce) {
  .mi-zm,.mi-zm-f,.mi-zm-t {
    transition: none;
  }
}
```
