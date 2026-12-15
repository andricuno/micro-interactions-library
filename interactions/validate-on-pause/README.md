# Validate when typing stops

[Live demo](https://andricuno.github.io/micro-interactions-library/interactions/validate-on-pause/) · [All interactions](../../README.md)


- **Category:** Forms
- **Use for:** Checks people want before moving on: bank account name lookup, referral code, NIK already registered.
- **Avoid:** Simple format rules, which can wait until people leave the field. Also avoid paid lookups that fire on every pause without a rate limit.
- **Trigger:** A 700ms pause in typing, a paste, or leaving the field.
- **Feedback:** The line under the field moves from hint to checking to result. The border turns red only for real errors.
- **Timing:** `Debounce 700ms; message change --dur-fast`
- **Accessibility:** Essential. Message in an aria-live=polite region; aria-invalid only while an error shows.

**Rules**

1. Reward early, punish late: confirm the moment the value is valid, but show an error only when more typing can't fix it or when people leave the field.
2. While the value is still too short, show a neutral hint ('3 more digits'), not a red error.
3. Any new keystroke clears the error and cancels the check in flight.
4. Checks that go to the server show 'Checking account' under the field and never block typing.

**Edge cases**

- An older response arriving after a newer one is ignored (track a request id).
- Pasting a full value checks it at once, without the pause.
- If the lookup service is down, say so, let people continue, and check again on submit.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col">
<label class="lab" for="d-acct">BCA account number</label>
<input class="in mi-field" id="d-acct" inputmode="numeric" autocomplete="off" placeholder="10 digits" aria-describedby="d-acctm">
<p class="mi-vmsg" id="d-acctm" role="status" data-st="">
</p>
<span class="note">Type 0000000000 to see a not-found result.</span>
</div>
```

## CSS

```css
.mi-vmsg {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 1.5em;
  margin: 0;
  font-size: 14px;
  color: var(--muted);
  transition: color var(--dur-fast) var(--ease-out);
}
.mi-vmsg[data-st=err] {
  color: var(--err);
}
.mi-vmsg[data-st=ok] {
  color: var(--ok);
}
.mi-field {
  transition: border-color var(--dur-fast) var(--ease-out);
}
.mi-field[aria-invalid=true] {
  border-color: var(--err);
}
.mi-spin {
  display: inline-block;
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: mi-rot var(--dur-spin) linear infinite;
}
@keyframes mi-rot {
  to {
    transform: rotate(360deg);
  }
}
```
