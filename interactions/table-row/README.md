# Table row hover and select

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/table-row/) · [All interactions](../../README.md)


- **Category:** Press, hover and focus
- **Use for:** Tables where clicking a row opens or selects it: loan lists, transactions, lender portfolios.
- **Avoid:** Read-only tables. A hover highlight on rows that do nothing promises an action that never comes.
- **Trigger:** Pointer enters a row (hover); click, tap or Enter on a row (select).
- **Feedback:** Row tint on hover, chevron on hover, stronger tint and check on select.
- **Timing:** `Hover --dur-instant, chevron and select --dur-fast, --ease-out`
- **Accessibility:** Essential. The tint and check show the state, and the row has aria-selected.

**Rules**

1. Hover tints the whole row and a chevron slides in at the end, so the row reads as one target.
2. Click selects the row: a stronger tint plus a check, and the detail area updates.
3. Hover and selected look different, so people can tell where they are pointing from what they picked.
4. Every row is focusable; Enter or Space selects, and the focus ring matches the hover tint.

**Edge cases**

- Text selection: a drag inside a row selects text and does not trigger the row.
- Links or buttons inside a row keep their own action and do not select the row.
- Touch screens have no hover: show the chevron on every row instead.
- Multi-select tables use a checkbox column, not row clicks alone.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col wide">
<table class="mi-table" id="d-rows">
<thead>
<tr>
<th>Loan</th>
<th>Rate</th>
<th>Tenor</th>
<th>
</th>
</tr>
</thead>
<tbody>
<tr class="mi-row" tabindex="0" aria-selected="false">
<td>LN-1042</td>
<td class="num">12.5%</td>
<td>6 mo</td>
<td class="go">
<svg viewBox="0 0 24 24">
<path d="M9 6l6 6-6 6"/>
</svg>
</td>
</tr>
<tr class="mi-row" tabindex="0" aria-selected="false">
<td>LN-1043</td>
<td class="num">14.0%</td>
<td>12 mo</td>
<td class="go">
<svg viewBox="0 0 24 24">
<path d="M9 6l6 6-6 6"/>
</svg>
</td>
</tr>
<tr class="mi-row" tabindex="0" aria-selected="false">
<td>LN-1047</td>
<td class="num">11.2%</td>
<td>3 mo</td>
<td class="go">
<svg viewBox="0 0 24 24">
<path d="M9 6l6 6-6 6"/>
</svg>
</td>
</tr>
</tbody>
</table>
<p class="msg" id="d-rowmsg" role="status">Hover a row, then click to select it.</p>
</div>
```

## CSS

```css
.mi-row {
  cursor: pointer;
  transition: background-color var(--dur-instant) var(--ease-out);
}
.mi-row .go svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  opacity: 0;
  transform: translateX(-4px);
  transition: opacity var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out);
}
@media (hover:hover) {
  .mi-row:hover {
    background: var(--well);
  }
  .mi-row:hover .go svg {
    opacity: 1;
    transform: none;
  }
}
@media (hover:none) {
  .mi-row .go svg {
    opacity: 1;
    transform: none;
  }
}
.mi-row[aria-selected=true] {
  background: color-mix(in srgb,var(--accent) 14%,transparent);
}
.mi-row[aria-selected=true] .go svg {
  opacity: 1;
  transform: none;
  color: var(--accent);
}
.mi-row:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: -2px;
}
```
