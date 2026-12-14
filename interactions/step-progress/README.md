# Step progress

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/step-progress/) · [All interactions](../../README.md)


- **Category:** Loading and progress
- **Use for:** Flows with three or more named steps: KYC, loan application, adding a bank account.
- **Avoid:** Two-step flows, and progress without named steps. Use the progress bar for a plain percentage.
- **Trigger:** Finishing a step with Continue, or tapping a completed step to go back.
- **Feedback:** The filling line shows forward movement, and the check confirms the finished step is saved.
- **Timing:** `Line fill --dur-base --ease-move, then the next step --dur-fast; check --dur-fast`
- **Accessibility:** Essential. aria-current=step on the current step, and its name in a polite live region. States are also written as text. Under reduced motion the line does not fill; states change at once.

**Rules**

1. Each step shows one of four states: done (check), current, not started, or needs attention.
2. On Continue the check draws in the finished step, the line to the next step fills, and the next step lights up when the line arrives.
3. A step is validated before people can move on. A step that becomes invalid later is marked as needing attention.
4. Completed steps can be tapped to go back. Steps not reached yet cannot be tapped.
5. A line under the steps names where people are, such as 'Step 2 of 4: ID photo'. On narrow screens the step labels hide and this line carries the name.

**Edge cases**

- Resuming a saved application opens on the first step that is not done.
- A step rejected after it was done, like a blurry ID photo, goes back to needs attention and becomes the current step. Later steps keep their state.
- Going back to an earlier step does not undo the steps after it.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col wide mi-stepw">
<ol class="mi-steps" id="d-steps" aria-label="Application steps">
<li data-st="done">
<button type="button">
<i class="nd" aria-hidden="true">
<svg viewBox="0 0 16 16">
<path d="M3.5 8.5l3 3 6-7"/>
</svg>
<span class="n">1</span>
</i>
<span class="lb">Your details</span>
<span class="sr">, completed</span>
</button>
</li>
<li data-st="cur" aria-current="step">
<button type="button" disabled>
<i class="nd" aria-hidden="true">
<svg viewBox="0 0 16 16">
<path d="M3.5 8.5l3 3 6-7"/>
</svg>
<span class="n">2</span>
</i>
<span class="lb">ID photo</span>
<span class="sr">
</span>
</button>
</li>
<li data-st="todo">
<button type="button" disabled>
<i class="nd" aria-hidden="true">
<svg viewBox="0 0 16 16">
<path d="M3.5 8.5l3 3 6-7"/>
</svg>
<span class="n">3</span>
</i>
<span class="lb">Selfie</span>
<span class="sr">
</span>
</button>
</li>
<li data-st="todo">
<button type="button" disabled>
<i class="nd" aria-hidden="true">
<svg viewBox="0 0 16 16">
<path d="M3.5 8.5l3 3 6-7"/>
</svg>
<span class="n">4</span>
</i>
<span class="lb">Bank account</span>
<span class="sr">
</span>
</button>
</li>
</ol>
<p class="msg" id="d-stepm" role="status">Step 2 of 4: ID photo</p>
<div class="row">
<button class="b" id="d-stepb">Back</button>
<button class="b pri" id="d-stepn">Continue</button>
</div>
<button class="lnk" id="d-stepx" aria-disabled="true">Simulate rejected ID photo</button>
</div>
```

## CSS

```css
.mi-stepw {
  container-type: inline-size;
}
.mi-steps {
  display: flex;
  align-self: stretch;
  margin: 0;
  padding: 0;
  list-style: none;
}
.mi-steps li {
  position: relative;
  flex: 1;
  text-align: center;
}
.mi-steps button {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  width: 100%;
  min-height: 44px;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
}
.mi-steps button:disabled {
  cursor: default;
}
.mi-steps button:focus-visible {
  outline: 2px solid var(--ink);
}
.mi-steps li+li::before,.mi-steps li+li::after {
  content: "";
  position: absolute;
  top: 11px;
  left: calc(-50% + 16px);
  right: calc(50% + 16px);
  height: 2px;
}
.mi-steps li+li::before {
  background: var(--track);
}
.mi-steps li+li::after {
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--dur-base) var(--ease-move);
}
.mi-steps li:not([data-st=todo])::after {
  transform: scaleX(1);
}
.mi-steps .nd {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border: 1.5px solid var(--track);
  border-radius: 50%;
  background: var(--panel);
  color: var(--muted);
  font-size: 12px;
  font-weight: 500;
  font-style: normal;
  transition: border-color var(--dur-fast) var(--ease-out),background-color var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out);
}
.mi-steps .nd>* {
  grid-area: 1/1;
}
.mi-steps .nd svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: #fff;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 16;
  stroke-dashoffset: 16;
  transition: stroke-dashoffset var(--dur-fast) var(--ease-out);
}
.mi-steps [data-st=cur] .nd {
  border: 2px solid var(--accent);
  color: var(--ink);
  transition-delay: var(--dur-base);
}
.mi-steps [data-st=done] .nd {
  border-color: var(--accent);
  background: var(--accent);
}
.mi-steps [data-st=done] .n,.mi-steps [data-st=err] .n {
  visibility: hidden;
}
.mi-steps [data-st=done] .nd svg {
  stroke-dashoffset: 0;
}
.mi-steps [data-st=err] .nd {
  border-color: var(--err);
  background: var(--err-bg);
  color: var(--err);
}
.mi-steps [data-st=err] .nd::after {
  content: "!";
  grid-area: 1/1;
}
.mi-steps .lb {
  font-size: 13px;
  color: var(--muted);
}
.mi-steps [data-st=cur] .lb,.mi-steps [data-st=err] .lb {
  color: var(--ink);
  font-weight: 500;
}
.mi-stepw .lnk[aria-disabled=true] {
  color: var(--muted);
  text-decoration: none;
  cursor: default;
}
.mi-steps .sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
@container (max-width:340px) {
  .mi-steps .lb {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}
```
