# Filter option highlight

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/filter-option/) · [All interactions](../../README.md)


- **Category:** Press, hover and focus
- **Use for:** Picking filter values from a fixed list: loan grade, tenor, status, bank.
- **Avoid:** Free-text search. Use a search field with suggestions instead.
- **Trigger:** Moving the pointer over an option, or using the arrow keys in the list.
- **Feedback:** Instant background tint on the option being pointed at; checkbox fills on select; result count changes.
- **Timing:** `Highlight --dur-instant, checkbox --dur-fast, --ease-out`
- **Accessibility:** Essential. role=listbox with aria-multiselectable and aria-activedescendant for the highlight.

**Rules**

1. The option under the pointer is highlighted; only one option is highlighted at a time.
2. Arrow keys move the same highlight, so mouse and keyboard users see one cursor.
3. Highlighting is not selecting. A highlight is a background tint, while a selected option has a filled checkbox.
4. Click, Space or Enter toggles the highlighted option and the result count updates right away.
5. Each option shows how many items it will match.

**Edge cases**

- Options with 0 matches are dimmed, skip the highlight and cannot be selected.
- Long lists: the highlighted option scrolls into view when moved by keyboard.
- When the pointer leaves the list, the last highlight stays, so focus is never lost.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col wide">
<span class="k">Loan grade</span>
<ul class="mi-opts" id="d-opts" role="listbox" aria-multiselectable="true" aria-label="Loan grade" tabindex="0">
<li class="mi-opt" role="option" id="d-o1" aria-selected="false" data-n="12">
<i class="ck">
</i>Grade A<span class="n">12</span>
</li>
<li class="mi-opt" role="option" id="d-o2" aria-selected="true" data-n="27">
<i class="ck">
</i>Grade B<span class="n">27</span>
</li>
<li class="mi-opt" role="option" id="d-o3" aria-selected="false" data-n="18">
<i class="ck">
</i>Grade C<span class="n">18</span>
</li>
<li class="mi-opt" role="option" id="d-o4" aria-selected="false" aria-disabled="true" data-n="0">
<i class="ck">
</i>Grade D<span class="n">0</span>
</li>
</ul>
<p class="msg" id="d-optmsg" role="status">Showing 27 loans</p>
</div>
```

## CSS

```css
.mi-opts {
  margin: 0;
  padding: 4px;
  list-style: none;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--panel);
}
.mi-opt {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  padding: 0 10px;
  border-radius: 7px;
  cursor: pointer;
  transition: background-color var(--dur-instant) var(--ease-out);
}
.mi-opt.is-active {
  background: var(--well);
}
.mi-opt .n {
  margin-left: auto;
  font-size: 13px;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}
.mi-opt .ck {
  width: 18px;
  height: 18px;
  flex: none;
  border: 1.5px solid var(--track);
  border-radius: 5px;
  transition: background-color var(--dur-fast) var(--ease-out),border-color var(--dur-fast) var(--ease-out),box-shadow var(--dur-fast) var(--ease-out);
}
.mi-opt[aria-selected=true] .ck {
  background: var(--accent);
  border-color: var(--accent);
  box-shadow: inset 0 0 0 3px var(--panel);
}
.mi-opt[aria-disabled=true] {
  opacity: .45;
  cursor: default;
}
.mi-opts:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 2px;
}
```
