# Status change chip

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/status-chip/) · [All interactions](../../README.md)


- **Category:** Reactions and status
- **Use for:** An item's status changing while people look at it: a loan going from Funding to Funded to Repaid, a KYC check, a payout.
- **Avoid:** Statuses on a list that just loaded; only animate changes that happen while the screen is open. The result of the person's own action belongs on the button or in a toast.
- **Trigger:** A new status arrives from the server or a live update.
- **Feedback:** The label rolls to the new status, the color shifts, and a single ring pulses around the chip.
- **Timing:** `Label roll, color and width --dur-base --ease-move; pulse --dur-slower --ease-out`
- **Accessibility:** Essential: the label carries the status. For the item people are looking at, a polite live region says 'Loan LN-1042 is now Funded'. Under reduced motion the label and color change in place, without the roll or the pulse.

**Rules**

1. The old label slides up and out while the new one slides in from below, so the change is noticed without a jump.
2. The chip's color and width change smoothly to fit the new label.
3. Every status has a label, a color and a dot, so it never depends on color alone.
4. One soft pulse around the chip marks a change that came from outside. No pulse when the list first loads.
5. If several updates arrive at once, show only the latest; don't play every step in a row.

**Edge cases**

- A status that goes backwards (Funded back to Funding after a cancelled investment) uses the same motion and explains why in the row.
- Rows off screen update without animation; nobody is there to see it.
- Late or failed statuses also show elsewhere, in a banner or notification, because one chip in a long list is easy to miss.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col wide">
<div class="mi-chiprow">
<div>
<b>LN-1042 · CV Maju Jaya</b>
<span class="k">Rp 50.000.000 · 12 months</span>
</div>
<span class="mi-chip" id="d-chip" data-st="funding">
<i>
</i>
<span class="mi-chip-t">
<span>Funding</span>
</span>
</span>
</div>
<button class="b" id="d-chipb" type="button">Simulate server update</button>
<span class="mi-sr" id="d-chipl" role="status">
</span>
</div>
```

## CSS

```css
.mi-chiprow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  align-self: stretch;
  padding: 12px 14px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--panel);
}
.mi-chiprow>div {
  display: flex;
  flex-direction: column;
  font-size: 14px;
}
.mi-chiprow b {
  font-weight: 500;
}
.mi-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  height: 28px;
  padding: 0 10px;
  border-radius: 14px;
  background: var(--well);
  color: var(--muted);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  transition: background-color var(--dur-base) var(--ease-move),color var(--dur-base) var(--ease-move),width var(--dur-base) var(--ease-move);
}
.mi-chip i {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: currentColor;
}
.mi-chip-t {
  position: relative;
  display: block;
  height: 28px;
  line-height: 28px;
  overflow: hidden;
}
.mi-chip-t span {
  display: block;
}
.mi-chip-t .is-out {
  position: absolute;
  left: 0;
  top: 0;
  animation: mi-chip-out var(--dur-base) var(--ease-move) forwards;
}
.mi-chip-t .is-in {
  animation: mi-chip-in var(--dur-base) var(--ease-move);
}
@keyframes mi-chip-out {
  to {
    transform: translateY(-100%);
    opacity: 0;
  }
}
@keyframes mi-chip-in {
  from {
    transform: translateY(100%);
    opacity: 0;
  }
}
.mi-chip[data-st=funded] {
  background: var(--ok-bg);
  color: var(--ok);
}
.mi-chip[data-st=repaying] {
  color: var(--ink);
}
.mi-chip[data-st=late] {
  background: var(--err-bg);
  color: var(--err);
}
.mi-chip[data-st=repaid] {
  background: var(--ink);
  color: var(--panel);
}
.mi-chip.is-pulse {
  animation: mi-chip-pulse var(--dur-slower) var(--ease-out);
}
@keyframes mi-chip-pulse {
  from {
    box-shadow: 0 0 0 0 color-mix(in srgb,currentColor 45%,transparent);
  }
  to {
    box-shadow: 0 0 0 8px transparent;
  }
}
@media (prefers-reduced-motion:reduce) {
  .mi-chip-t .is-out {
    display: none;
  }
  .mi-chip-t .is-in,.mi-chip.is-pulse {
    animation: none;
  }
}
```
