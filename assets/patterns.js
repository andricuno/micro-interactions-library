const TOKENS_CSS = `:root{
  /* Durations */
  --dur-instant:100ms;  /* press, color change on hover */
  --dur-fast:150ms;     /* hover, small menus, label moves */
  --dur-base:220ms;     /* toggles, checkboxes, tabs, exits */
  --dur-slow:300ms;     /* toasts, sheets, modals entering */
  --dur-slower:450ms;   /* large panels, page-level moves */
  --dur-spin:700ms;     /* one spinner rotation */
  --dur-count:600ms;    /* number count-up */

  /* Easing */
  --ease-out:cubic-bezier(.2,.8,.2,1);      /* things entering */
  --ease-in:cubic-bezier(.4,0,1,1);         /* things leaving */
  --ease-move:cubic-bezier(.4,0,.2,1);      /* things moving on screen */
  --ease-spring:cubic-bezier(.34,1.56,.64,1); /* reactions only */

  /* Colors: map these to your design system */
  color-scheme:light dark;
  --ink:light-dark(#141517,#eceef0);   --muted:light-dark(#5c6168,#a3a8ae);
  --panel:light-dark(#ffffff,#24272b); --well:light-dark(#e3e6e9,#30343a);
  --line:light-dark(#d5d8dc,#33373c);  --track:light-dark(#b9bec4,#4d5259);
  --accent:light-dark(#1d6f9e,#5aa9d6);
  --ok:light-dark(#1b7f4b,#4cc489);    --ok-bg:light-dark(#e3f4ea,#173a28);
  --err:light-dark(#c4281c,#ff7b6e);   --err-bg:light-dark(#fdeceb,#3d1a17);
}
@media (prefers-reduced-motion:reduce){
  :root{--dur-fast:1ms;--dur-base:1ms;--dur-slow:1ms;--dur-slower:1ms;--dur-count:1ms;--dur-spin:1400ms}
  .mi-shake,.mi-like.is-on svg,.mi-badge.is-bump,.mi-otp span.is-fill,.mi-ptr-new{animation:none}
}`;

const RULES = [
  ["Every animation answers a question", "Good motion tells people what just happened, where something went, or that the app is still working. If you could remove an animation and lose nothing, remove it."],
  ["Exit faster than enter", "People are waiting for what comes in, but they've already moved on from what goes out. So entering uses ease-out (fast at the start, slowing at the end) at the full duration, while leaving uses ease-in (slow at the start, fast at the end) at about 70% of it."],
  ["Distance sets duration", "The further something travels, the longer it takes. A button press lasts 0.1 seconds (100ms), quicker than a blink, while a sheet (the panel that rises from the bottom of the screen) takes 0.3 seconds to cross it. Nothing goes past half a second, except the spinner loop (the spinning loading icon) and the number count-up."],
  ["Frequency shortens it", "Something people see 50 times a day gets the shortest, quietest version, because what feels delightful the first time gets tiring by the tenth."],
  ["Never block input", "People should be able to keep tapping while things move. Only lock a button when a second tap would send the same thing twice, like a payment."],
  ["Respect reduced motion", "Some people turn off motion on their phone because it makes them dizzy or distracts them. For them, keep the feedback (color, text and icons) but drop the movement, bounce and shake. In each spec, Essential means the feedback must stay when motion is off."],
  ["Truth before delight", "Never show success until the server confirms it, especially with money. A success that later turns into a failure hurts trust far more than a short wait."],
  ["Gestures always have a fallback", "Pull, drag and swipe are shortcuts that not everyone can use or even knows about. So each one needs a button, key or menu that does the same thing."]
];

const PATTERNS = [
{
  id:"button-press", cat:"Press, hover and focus", name:"Button press",
  use:"Any tappable element: buttons, cards, list rows, icon buttons.",
  avoid:"Disabled elements, and text links inside paragraphs.",
  trigger:"A finger, mouse button or key pressing down on the element.",
  rules:["Shrink to 96% while held, and return to full size on release.","Dragging off the element cancels the action, and it returns to full size.","Space and Enter show the same pressed state as a tap."],
  feedback:"The element shrinks slightly, with an optional light vibration on mobile.",
  edge:["Quick taps under 100ms must still count as a tap.","Do not combine with a color flash; one signal is enough."],
  timing:"--dur-instant, --ease-out",
  a11y:"Essential. Keep it under reduced motion, because the movement is tiny.",
  demo:`<button class="b pri mi-press">Fund loan</button>`,
  css:`.mi-press{transition:transform var(--dur-instant) var(--ease-out)}
.mi-press:active{transform:scale(.96)}`
},
{
  id:"hover-lift", cat:"Press, hover and focus", name:"Hover lift",
  use:"Clickable cards and rows on desktop, so people know the whole block is a target.",
  avoid:"Touch devices, and blocks that are not clickable.",
  trigger:"Mouse pointer enters the element.",
  rules:["Lift the card 2px and darken its border.","Only on devices that can hover, using the (hover:hover) media query.","Never put essential information only on hover."],
  feedback:"The card rises slightly and its border darkens.",
  edge:["Keyboard focus needs its own visible focus ring.","In large grids, lift only the hovered card and never push the layout around."],
  timing:"--dur-fast, --ease-out",
  a11y:"Non-essential. Under reduced motion the card stays still and only the border changes.",
  demo:`<div class="tile mi-lift" tabindex="0"><b>Loan LN-1042</b><span>12.5% p.a. · 6 months · Grade B</span></div>`,
  css:`.mi-lift{transition:transform var(--dur-fast) var(--ease-out),border-color var(--dur-fast) var(--ease-out)}
@media (hover:hover){.mi-lift:hover{transform:translateY(-2px);border-color:var(--ink)}}`
},
{
  id:"table-row", cat:"Press, hover and focus", name:"Table row hover and select",
  use:"Tables where clicking a row opens or selects it: loan lists, transactions, lender portfolios.",
  avoid:"Read-only tables. A hover highlight on rows that do nothing promises an action that never comes.",
  trigger:"Pointer enters a row (hover); click, tap or Enter on a row (select).",
  rules:["Hover tints the whole row and a chevron slides in at the end, so the row reads as one target.","Click selects the row: a stronger tint plus a check, and the detail area updates.","Hover and selected look different, so people can tell where they are pointing from what they picked.","Every row is focusable; Enter or Space selects, and the focus ring matches the hover tint."],
  feedback:"Row tint on hover, chevron on hover, stronger tint and check on select.",
  edge:["Text selection: a drag inside a row selects text and does not trigger the row.","Links or buttons inside a row keep their own action and do not select the row.","Touch screens have no hover: show the chevron on every row instead.","Multi-select tables use a checkbox column, not row clicks alone."],
  timing:"Hover --dur-instant, chevron and select --dur-fast, --ease-out",
  a11y:"Essential. The tint and check show the state, and the row has aria-selected.",
  demo:`<div class="col wide"><table class="mi-table" id="d-rows"><thead><tr><th>Loan</th><th>Rate</th><th>Tenor</th><th></th></tr></thead><tbody><tr class="mi-row" tabindex="0" aria-selected="false"><td>LN-1042</td><td class="num">12.5%</td><td>6 mo</td><td class="go"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></td></tr><tr class="mi-row" tabindex="0" aria-selected="false"><td>LN-1043</td><td class="num">14.0%</td><td>12 mo</td><td class="go"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></td></tr><tr class="mi-row" tabindex="0" aria-selected="false"><td>LN-1047</td><td class="num">11.2%</td><td>3 mo</td><td class="go"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></td></tr></tbody></table><p class="msg" id="d-rowmsg" role="status">Hover a row, then click to select it.</p></div>`,
  css:`.mi-row{cursor:pointer;transition:background-color var(--dur-instant) var(--ease-out)}
.mi-row .go svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;opacity:0;transform:translateX(-4px);transition:opacity var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out)}
@media (hover:hover){.mi-row:hover{background:var(--well)}.mi-row:hover .go svg{opacity:1;transform:none}}
@media (hover:none){.mi-row .go svg{opacity:1;transform:none}}
.mi-row[aria-selected=true]{background:color-mix(in srgb,var(--accent) 14%,transparent)}
.mi-row[aria-selected=true] .go svg{opacity:1;transform:none;color:var(--accent)}
.mi-row:focus-visible{outline:2px solid var(--ink);outline-offset:-2px}`
},
{
  id:"filter-option", cat:"Press, hover and focus", name:"Filter option highlight",
  use:"Picking filter values from a fixed list: loan grade, tenor, status, bank.",
  avoid:"Free-text search. Use a search field with suggestions instead.",
  trigger:"Moving the pointer over an option, or using the arrow keys in the list.",
  rules:["The option under the pointer is highlighted; only one option is highlighted at a time.","Arrow keys move the same highlight, so mouse and keyboard users see one cursor.","Highlighting is not selecting. A highlight is a background tint, while a selected option has a filled checkbox.","Click, Space or Enter toggles the highlighted option and the result count updates right away.","Each option shows how many items it will match."],
  feedback:"Instant background tint on the option being pointed at; checkbox fills on select; result count changes.",
  edge:["Options with 0 matches are dimmed, skip the highlight and cannot be selected.","Long lists: the highlighted option scrolls into view when moved by keyboard.","When the pointer leaves the list, the last highlight stays, so focus is never lost."],
  timing:"Highlight --dur-instant, checkbox --dur-fast, --ease-out",
  a11y:"Essential. role=listbox with aria-multiselectable and aria-activedescendant for the highlight.",
  demo:`<div class="col wide"><span class="k">Loan grade</span><ul class="mi-opts" id="d-opts" role="listbox" aria-multiselectable="true" aria-label="Loan grade" tabindex="0"><li class="mi-opt" role="option" id="d-o1" aria-selected="false" data-n="12"><i class="ck"></i>Grade A<span class="n">12</span></li><li class="mi-opt" role="option" id="d-o2" aria-selected="true" data-n="27"><i class="ck"></i>Grade B<span class="n">27</span></li><li class="mi-opt" role="option" id="d-o3" aria-selected="false" data-n="18"><i class="ck"></i>Grade C<span class="n">18</span></li><li class="mi-opt" role="option" id="d-o4" aria-selected="false" aria-disabled="true" data-n="0"><i class="ck"></i>Grade D<span class="n">0</span></li></ul><p class="msg" id="d-optmsg" role="status">Showing 27 loans</p></div>`,
  css:`.mi-opts{margin:0;padding:4px;list-style:none;border:1px solid var(--line);border-radius:10px;background:var(--panel)}
.mi-opt{display:flex;align-items:center;gap:10px;min-height:40px;padding:0 10px;border-radius:7px;cursor:pointer;transition:background-color var(--dur-instant) var(--ease-out)}
.mi-opt.is-active{background:var(--well)}
.mi-opt .n{margin-left:auto;font-size:13px;color:var(--muted);font-variant-numeric:tabular-nums}
.mi-opt .ck{width:18px;height:18px;flex:none;border:1.5px solid var(--track);border-radius:5px;transition:background-color var(--dur-fast) var(--ease-out),border-color var(--dur-fast) var(--ease-out),box-shadow var(--dur-fast) var(--ease-out)}
.mi-opt[aria-selected=true] .ck{background:var(--accent);border-color:var(--accent);box-shadow:inset 0 0 0 3px var(--panel)}
.mi-opt[aria-disabled=true]{opacity:.45;cursor:default}
.mi-opts:focus-visible{outline:2px solid var(--ink);outline-offset:2px}`
},
{
  id:"focus-ring", cat:"Press, hover and focus", name:"Focus ring",
  use:"Every element people can reach with Tab: buttons, links, fields, chips, cards.",
  avoid:"Mouse clicks and taps on buttons. Use :focus-visible so the ring never flashes on a click.",
  trigger:"Keyboard focus landing on an element: Tab, Shift+Tab, or arrow keys inside a group.",
  rules:["Use :focus-visible, so the ring shows for keyboard users and stays away from mouse clicks.","The ring tightens in from 6px to 2px away from the element, so the eye catches where focus went.","It appears with a short ease-out and disappears at once, so it never trails behind the element that lost focus.","2px solid, at least 3:1 contrast against both the element and the background. One ring style across the whole product.","Never remove the outline without putting a visible replacement in its place."],
  feedback:"A ring closes in around the focused element and follows focus as people tab.",
  edge:["Text fields show the ring on click too, because browsers treat focus for typing as keyboard focus. That is expected.","A parent with overflow:hidden clips an outside ring. Use outline-offset:-2px (an inside ring) there.","Sticky headers can cover the focused element. Add scroll-padding so it stays in view (WCAG 2.4.11).","Windows high-contrast mode drops box-shadow rings but keeps outline, so draw the ring with outline."],
  timing:"Enter --dur-fast --ease-out, exit instant",
  a11y:"Essential: WCAG 2.4.7 needs a visible focus indicator, and 2.4.13 sets its size and contrast. Under reduced motion the ring appears in place without tightening.",
  demo:`<div class="col"><span class="k">Press Tab to move through these, then click one with the mouse</span><div class="row"><button class="b mi-focus" type="button">Fund</button><button class="b mi-focus" type="button">Details</button><a class="mi-focus mi-focus-l" href="#focus-ring">Loan terms</a></div><input class="in mi-focus" aria-label="Search loans" placeholder="Search loans"></div>`,
  css:`.mi-focus{outline:2px solid transparent;outline-offset:6px}
.mi-focus:focus-visible{outline-color:var(--accent);outline-offset:2px;transition:outline-offset var(--dur-fast) var(--ease-out),outline-color var(--dur-fast) var(--ease-out)}
.mi-focus-l{padding:2px 4px;border-radius:4px;font-size:15px}
@media (prefers-reduced-motion:reduce){.mi-focus{outline-offset:2px}}`
},
{
  id:"loading-button", cat:"Buttons and actions", name:"Loading to success button",
  use:"Any action that waits on a server: pay, disburse, submit, top up.",
  avoid:"Instant local actions. Use plain press feedback instead.",
  trigger:"Tapping the button.",
  rules:["Lock the button the moment it is tapped, so a second tap can't send it twice.","Keep the button width fixed so the layout does not jump.","Show success only after the server confirms.","Success stays for 2s, then the button goes back to normal or moves to the next screen.","Failure unlocks the button, says what happened and offers retry."],
  feedback:"The label changes to a spinner and 'Processing', then to a check and 'Disbursed', or to an error message.",
  edge:["Slow network: after 8s change the label to 'Still working…'.","If people leave the page mid-request, show the result when they come back.","With money, a timeout is not a failure. Show 'Checking status' and confirm the result before allowing a retry."],
  timing:"--dur-base for color change, --dur-spin per rotation",
  a11y:"Essential. Under reduced motion the spinner turns slower, and the result is announced in an aria-live region.",
  demo:`<div class="col"><button class="b pri mi-load" id="d-load" data-state="idle">Disburse Rp 50.000.000</button><label class="opt"><input type="checkbox" id="d-fail"> Simulate failure</label><p class="msg" id="d-loadmsg" role="status"></p></div>`,
  css:`.mi-load{min-width:15em;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:background-color var(--dur-base) var(--ease-out),color var(--dur-base) var(--ease-out)}
.mi-load[data-state=loading]{pointer-events:none;opacity:.85}
.mi-load[data-state=success]{background:var(--ok-bg);color:var(--ok);border-color:var(--ok)}
.mi-spin{width:14px;height:14px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:mi-rot var(--dur-spin) linear infinite}
@keyframes mi-rot{to{transform:rotate(360deg)}}`
},
{
  id:"copy-to-clipboard", cat:"Buttons and actions", name:"Copy to clipboard",
  use:"Virtual account numbers, referral codes, transaction IDs, API keys.",
  avoid:"Long text people would rather select themselves.",
  trigger:"Tapping the copy icon.",
  rules:["The icon changes to a check, and a small 'Copied' label appears.","Both go back to normal after 1.5s.","Copy the raw value without spaces or formatting."],
  feedback:"The icon changes shape and a small label appears next to the button.",
  edge:["If the browser blocks copying, show 'Select and copy' and highlight the text.","Repeated taps only restart the 1.5s timer, so just one label shows."],
  timing:"--dur-fast for swap, 1.5s hold",
  a11y:"Essential. Tip uses role=status so screen readers hear 'Copied'.",
  demo:`<div class="mi-copy"><span class="k">BCA virtual account</span><b>8808 0812 3456 7890</b><button class="mi-copyb" id="d-copy" aria-label="Copy virtual account number"><svg class="i1" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg><svg class="i2" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button><span class="mi-tip" role="status"></span></div>`,
  css:`.mi-copyb{position:relative;width:36px;height:36px}
.mi-copyb svg{position:absolute;inset:8px;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;transition:opacity var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out)}
.mi-copyb .i2{opacity:0;transform:scale(.5);stroke:var(--ok)}
.mi-copyb.is-done .i1{opacity:0;transform:scale(.5)}
.mi-copyb.is-done .i2{opacity:1;transform:none}
.mi-tip{opacity:0;transform:translateY(4px);transition:opacity var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out)}
.mi-tip.is-on{opacity:1;transform:none}`
},
{
  id:"balance-hide", cat:"Buttons and actions", name:"Show and hide balance",
  use:"Amounts people may not want others to see over their shoulder: wallet balance, total funded, outstanding loan.",
  avoid:"Amounts people must check before they act, like the total on a payment screen. Hiding those causes mistakes.",
  trigger:"Tapping the eye button next to the balance.",
  rules:["One button hides or shows every amount on the screen at once.","The digits fade into six dots. It is always six, so the dots don't give away how long the number is.","The amount keeps its width while it swaps, so nothing around it moves.","The eye icon swaps on the same beat as the digits.","The choice is remembered on this device and applied before the screen first shows, without animation.","Showing a hidden balance never triggers a count-up. The number did not change; it was only hidden."],
  feedback:"The eye icon and the dots both show the current state, and the button stays in place so a second tap undoes the first.",
  edge:["A hidden balance stays hidden in screenshots and in the app switcher preview.","Signing in on a new device uses the product default, because this choice is stored per device.","Screen readers must not read a hidden value: hide it with visibility, not opacity alone, and give the mask a text label such as 'Balance hidden'."],
  timing:"--dur-fast, --ease-move",
  a11y:"Essential. A button with aria-pressed and a fixed label ('Hide balances'). Under reduced motion the swap is instant.",
  demo:`<div class="mi-wallet" id="d-wal"><div class="row sb"><span class="k">Available balance</span><button type="button" class="mi-eye" id="d-eye" aria-pressed="false" aria-label="Hide balances"><svg class="i1" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12c2.2-4.2 5.6-6.5 9.5-6.5s7.3 2.3 9.5 6.5c-2.2 4.2-5.6 6.5-9.5 6.5S4.7 16.2 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg><svg class="i2" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12c.77-1.47 1.69-2.71 2.72-3.69M9.73 5.77c.73-.18 1.49-.27 2.27-.27 3.9 0 7.3 2.3 9.5 6.5M21.5 12c-.77 1.47-1.69 2.71-2.72 3.69M14.27 18.23c-.73.18-1.49.27-2.27.27-3.9 0-7.3-2.3-9.5-6.5M12.52 14.95A3 3 0 0 1 9.05 11.48M11.48 9.05A3 3 0 0 1 14.95 12.52M4 4l16 16"/></svg></button></div><b class="mi-amt big num"><span class="v">Rp 125.400.000</span><span class="m"><span aria-hidden="true">Rp ••••••</span><span class="sr">Balance hidden</span></span></b><div class="row sb"><span class="k">Outstanding funding</span><b class="mi-amt num"><span class="v">Rp 48.250.000</span><span class="m"><span aria-hidden="true">Rp ••••••</span><span class="sr">Balance hidden</span></span></b></div></div>`,
  css:`.mi-wallet{display:flex;flex-direction:column;gap:6px;width:min(300px,100%);padding:14px 16px;border:1px solid var(--line);border-radius:10px;background:var(--panel)}
.mi-wallet.no-tr *{transition:none}
.mi-eye{position:relative;width:44px;height:44px;margin:-10px -10px -10px 0;padding:0;border:0;border-radius:8px;background:none;color:var(--muted);cursor:pointer}
.mi-eye svg{position:absolute;left:10px;top:10px;width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;transition:opacity var(--dur-fast) var(--ease-move),transform var(--dur-fast) var(--ease-move)}
.mi-eye .i2,.mi-wallet.is-masked .mi-eye .i1{opacity:0;transform:scale(.8)}
.mi-wallet.is-masked .mi-eye .i2{opacity:1;transform:none}
.mi-eye:focus-visible{outline:2px solid var(--ink)}
@media (hover:hover){.mi-eye:hover{color:var(--ink)}}
.mi-amt{position:relative;display:inline-grid}
.mi-amt>span{grid-area:1/1}
.mi-amt .v{transition:opacity var(--dur-fast) var(--ease-move),visibility 0s}
.mi-amt .m{opacity:0;visibility:hidden;transition:opacity var(--dur-fast) var(--ease-move),visibility 0s linear var(--dur-fast)}
.mi-wallet.is-masked .v{opacity:0;visibility:hidden;transition:opacity var(--dur-fast) var(--ease-move),visibility 0s linear var(--dur-fast)}
.mi-wallet.is-masked .m{opacity:1;visibility:visible;transition:opacity var(--dur-fast) var(--ease-move),visibility 0s}
.mi-amt .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}`
},
{
  id:"play-pause", cat:"Buttons and actions", name:"Play to pause icon morph",
  use:"Media and timers people start and stop: audio lessons, video, a recording, a countdown.",
  avoid:"Actions that cannot be paused, like Submit or Send. Two-state icons only work when the second tap really undoes the first.",
  trigger:"Tapping the button, or Space and Enter when it has focus.",
  rules:["The icon always shows what the next tap does, not what is happening now. While playing it shows pause.","The triangle splits down the middle and each half reshapes into one pause bar, so people see one button change its job.","The accessible name changes with it: 'Play' becomes 'Pause'.","When playback reaches the end on its own, the icon morphs back to play."],
  feedback:"The arrow reshapes into two bars and the progress bar starts moving.",
  edge:["Fast double taps toggle twice and end where they started. Never queue them.","If the media fails to start, morph back to play and say why next to the player.","Do not combine a changing label with aria-pressed; screen readers would hear 'Pause, pressed'."],
  timing:"Icon morph --dur-base --ease-move",
  a11y:"Essential. The button's aria-label switches between Play and Pause; the icon is aria-hidden. Under reduced motion the icon swaps without reshaping.",
  demo:`<div class="mi-player"><button class="mi-play" id="d-play" aria-label="Play"><i aria-hidden="true"></i></button><div class="t"><b>Reading your loan agreement</b><div class="mi-pbar"><i id="d-pbar"></i></div><span class="k num" id="d-ptime">0:00 / 0:30</span></div></div>`,
  css:`.mi-player{display:flex;align-items:center;gap:14px;width:min(320px,100%);padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:var(--panel)}
.mi-player .t{flex:1;display:flex;flex-direction:column;gap:6px}
.mi-player b{font-weight:500;font-size:15px;line-height:1.3}
.mi-pbar{height:4px;border-radius:2px;background:var(--well);overflow:hidden}
.mi-pbar i{display:block;height:100%;background:var(--ink);transform-origin:left;transform:scaleX(0)}
.mi-play{flex:none;display:grid;place-items:center;width:48px;height:48px;padding:0;border:0;border-radius:50%;background:var(--ink);color:var(--panel);cursor:pointer;touch-action:manipulation;transition:transform var(--dur-instant) var(--ease-out)}
.mi-play:active{transform:scale(.94)}
.mi-play:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.mi-play i{position:relative;width:18px;height:18px}
.mi-play i::before,.mi-play i::after{content:"";position:absolute;inset:0;background:currentColor;transition:clip-path var(--dur-base) var(--ease-move)}
.mi-play i::before{clip-path:polygon(15% 0,55% 25%,55% 75%,15% 100%)}
.mi-play i::after{clip-path:polygon(55% 25%,95% 50%,95% 50%,55% 75%)}
.mi-play.is-on i::before{clip-path:polygon(12% 0,40% 0,40% 100%,12% 100%)}
.mi-play.is-on i::after{clip-path:polygon(60% 0,88% 0,88% 100%,60% 100%)}
@media (prefers-reduced-motion:reduce){.mi-play i::before,.mi-play i::after{transition:none}}`
},
{
  id:"toggle-switch", cat:"Selection", name:"Toggle switch",
  use:"Settings that take effect immediately: auto-invest, notifications, biometric login.",
  avoid:"Choices that need a Save button. Use a checkbox there.",
  trigger:"Tapping the switch or its label.",
  rules:["The knob slides and the track fills at the same time.","On pointer devices, hover shows a soft halo around the track.","While pressed, the knob stretches slightly toward where it will go.","The change applies at once, before the server confirms it (an optimistic update).","If the save fails, slide back and explain why."],
  feedback:"The knob position and track color show the state, and the label says it in words.",
  edge:["If people toggle quickly back and forth, send only the final state to the server.","Toggles with legal effect (consent) need a separate confirmation step."],
  timing:"--dur-base, --ease-move",
  a11y:"Essential. role=switch with aria-checked; color is never the only cue.",
  demo:`<div class="row"><button class="mi-switch" role="switch" aria-checked="false" id="d-sw" aria-labelledby="d-swl"><span></span></button><span id="d-swl">Auto-invest off</span></div>`,
  css:`.mi-switch{position:relative;width:48px;height:28px;padding:0;border:0;border-radius:14px;background:var(--track);cursor:pointer;transition:background-color var(--dur-base) var(--ease-out),box-shadow var(--dur-fast) var(--ease-out)}
.mi-switch span{position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:11px;background:#fff;transition:transform var(--dur-base) var(--ease-move),width var(--dur-fast) var(--ease-out)}
.mi-switch[aria-checked=true]{background:var(--accent)}
.mi-switch[aria-checked=true] span{transform:translateX(20px)}
@media (hover:hover){.mi-switch:hover{box-shadow:0 0 0 4px color-mix(in srgb,var(--track) 40%,transparent)}.mi-switch[aria-checked=true]:hover{box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 22%,transparent)}}
.mi-switch:active span{width:27px}
.mi-switch[aria-checked=true]:active span{transform:translateX(15px)}
.mi-switch:focus-visible{outline:2px solid var(--ink);outline-offset:2px}`
},
{
  id:"checkbox", cat:"Selection", name:"Checkbox draw",
  use:"Consent, agreeing to terms, and lists where people pick several items.",
  avoid:"Single on/off settings that apply instantly. Use a switch.",
  trigger:"Tapping the box or its label.",
  rules:["The box fills, then the check draws from left to right.","Unchecking plays it backwards, faster.","Tapping the label works too."],
  feedback:"The box fills and a check draws in.",
  edge:["Indeterminate state (some children selected) shows a horizontal dash.","Consent boxes start unchecked. A pre-ticked box is not clear consent under most data-protection laws, including Indonesia's PDP Law (Law No. 27 of 2022)."],
  timing:"--dur-base, --ease-out",
  a11y:"Essential. Keep the real checkbox input in the page, so keyboards and screen readers still work.",
  demo:`<label class="mi-check"><input type="checkbox"><span class="box"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg></span>I agree to the loan agreement</label>`,
  css:`.mi-check{display:inline-flex;align-items:center;gap:10px;cursor:pointer}
.mi-check input{position:absolute;opacity:0;width:1px;height:1px}
.mi-check .box{width:20px;height:20px;border:1.5px solid var(--track);border-radius:5px;display:grid;place-items:center;transition:background-color var(--dur-fast) var(--ease-out),border-color var(--dur-fast) var(--ease-out)}
.mi-check svg{width:14px;height:14px;fill:none;stroke:#fff;stroke-width:2.2;stroke-dasharray:16;stroke-dashoffset:16;transition:stroke-dashoffset var(--dur-base) var(--ease-out)}
.mi-check input:checked+.box{background:var(--accent);border-color:var(--accent)}
.mi-check input:checked+.box svg{stroke-dashoffset:0}
.mi-check input:focus-visible+.box{outline:2px solid var(--ink);outline-offset:2px}`
},
{
  id:"segmented-control", cat:"Selection", name:"Segmented control",
  use:"Switching views of the same data: 1M / 3M / 1Y, Active / Repaid, list / grid.",
  avoid:"More than 5 options, or options that go to different pages.",
  trigger:"Tapping an option.",
  rules:["The highlight slides from the old option to the new one.","Content below updates at the same time, without a page jump.","Only one option is selected at a time."],
  feedback:"The sliding highlight shows where you came from and where you are now.",
  edge:["When labels have different widths, the highlight resizes as it moves.","While the data is still loading, keep the highlight on the new option and show a skeleton below."],
  timing:"--dur-base, --ease-move",
  a11y:"Essential. aria-pressed on each option; arrow keys move between them.",
  demo:`<div class="col"><div class="mi-seg" id="d-seg"><i class="mi-seg-ind"></i><button aria-pressed="true">1M</button><button aria-pressed="false">3M</button><button aria-pressed="false">6M</button><button aria-pressed="false">1Y</button></div><p class="msg" id="d-segout">Return this month: 1.04%</p></div>`,
  css:`.mi-seg{position:relative;display:inline-flex;padding:3px;border-radius:10px;background:var(--well)}
.mi-seg button{position:relative;z-index:1;min-width:52px;padding:8px 12px;border:0;background:none;font:inherit;cursor:pointer}
.mi-seg-ind{position:absolute;top:3px;bottom:3px;left:0;border-radius:8px;background:var(--panel);transition:transform var(--dur-base) var(--ease-move),width var(--dur-base) var(--ease-move)}`
},
{
  id:"range-slider", cat:"Selection", name:"Range slider with value bubble",
  use:"Picking from a wide range where a rough value is fine: loan amount, tenor, auto-invest budget.",
  avoid:"Exact amounts people already know, like a transfer, where an amount field works better. With fewer than about 5 options, use a segmented control.",
  trigger:"Dragging the thumb, tapping the track, or pressing arrow keys on the focused slider.",
  rules:["The thumb snaps to fixed steps (Rp 1 jt here), so the bubble never shows an odd number like Rp 13.471.200.","A bubble above the thumb shows the formatted value and follows it. It grows slightly while dragging or focused, and settles on release.","The track fills from the minimum up to the thumb.","Numbers that depend on it, like the monthly repayment, update while dragging.","Pair it with a typed field or quick picks when people may need an exact amount."],
  feedback:"The bubble value, the track fill and the repayment line all move with the thumb.",
  edge:["Near the ends, the bubble stays within the track.","Tapping the track jumps the thumb there.","A minimum that changes (by credit limit) moves the start label and clamps the current value, with a note saying why.","Very wide ranges (Rp 1 jt to Rp 2 M) need bigger steps at the top, or a typed field."],
  timing:"Bubble and thumb grow --dur-fast --ease-out; the value follows the pointer with no delay",
  a11y:"Essential. A native range input, so arrows, Page Up/Down, Home and End work. aria-valuetext reads 'Rp 14 juta' instead of 14. The bubble is an output linked to the input. Under reduced motion the bubble does not grow.",
  demo:`<div class="col wide"><label class="lab" for="d-rng">Loan amount</label><div class="mi-range" id="d-rngw" style="--p:.2"><output class="mi-rng-b" for="d-rng" id="d-rngo">Rp 14 jt</output><input type="range" id="d-rng" min="5" max="50" step="1" value="14" aria-valuetext="Rp 14 juta" aria-describedby="d-rngm"></div><div class="row sb k"><span>Rp 5 jt</span><span>Rp 50 jt</span></div><p class="msg" id="d-rngm">About Rp 1.307.000 a month for 12 months</p></div>`,
  css:`.mi-range{position:relative;width:100%;padding-top:38px}
.mi-range input{-webkit-appearance:none;appearance:none;display:block;width:100%;height:28px;margin:0;background:none;cursor:pointer}
.mi-range input:focus-visible{outline:0}
.mi-range input::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:linear-gradient(var(--ink) 0 0) 0/calc(12px + (100% - 24px) * var(--p)) 100% no-repeat,var(--well)}
.mi-range input::-moz-range-track{height:6px;border-radius:3px;background:linear-gradient(var(--ink) 0 0) 0/calc(12px + (100% - 24px) * var(--p)) 100% no-repeat,var(--well)}
.mi-range input::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;margin-top:-9px;border:2px solid var(--ink);border-radius:50%;background:var(--panel);transition:transform var(--dur-fast) var(--ease-out)}
.mi-range input::-moz-range-thumb{width:20px;height:20px;border:2px solid var(--ink);border-radius:50%;background:var(--panel);transition:transform var(--dur-fast) var(--ease-out)}
.mi-range input:active::-webkit-slider-thumb{transform:scale(1.15)}
.mi-range input:active::-moz-range-thumb{transform:scale(1.15)}
.mi-range input:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 3px var(--panel),0 0 0 5px var(--accent)}
.mi-range input:focus-visible::-moz-range-thumb{box-shadow:0 0 0 3px var(--panel),0 0 0 5px var(--accent)}
.mi-rng-b{position:absolute;top:0;left:clamp(36px,calc(12px + (100% - 24px) * var(--p)),calc(100% - 36px));padding:3px 9px;border-radius:7px;background:var(--ink);color:var(--panel);font-size:14px;font-weight:500;font-variant-numeric:tabular-nums;white-space:nowrap;transform:translateX(-50%) scale(.92);transform-origin:50% 100%;transition:transform var(--dur-fast) var(--ease-out)}
.mi-range:has(input:active) .mi-rng-b,.mi-range:has(input:focus-visible) .mi-rng-b{transform:translateX(-50%) translateY(-2px)}
@media (prefers-reduced-motion:reduce){.mi-rng-b,.mi-range:has(input:active) .mi-rng-b,.mi-range:has(input:focus-visible) .mi-rng-b{transform:translateX(-50%)}.mi-range input:active::-webkit-slider-thumb,.mi-range input:active::-moz-range-thumb{transform:none}}`
},
{
  id:"stepper", cat:"Selection", name:"Stepper with hold to repeat",
  use:"Small whole numbers people nudge up or down: tenor in months, number of loan units, auto-invest count.",
  avoid:"Large or precise numbers (use a field), and ranges wider than about 20 steps (use a slider).",
  trigger:"Tapping or holding − or +, arrow keys in the field, or typing a number.",
  rules:["One tap moves one step. Holding repeats after 400ms, then speeds up, so long trips don't need 20 taps.","The number slides in from the direction it moved: up for +, down for −.","At the limit the button looks disabled but stays focusable. Pressing it gives a small shake and a message that names the limit.","Typing works too. When people leave the field, the value moves to the nearest allowed step, with a note if it changed.","Up and Down arrows step the value when the field is focused."],
  feedback:"The number changes with a short slide, and the hint line names the limits.",
  edge:["Holding into the limit stops the repeat at once, and it shakes once.","Releasing or sliding the pointer off the button stops the repeat.","A typed value off the step grid (13 with steps of 3) rounds to the nearest valid step and says so.","Dependent numbers (repayment, total) update on each step while the button is held."],
  timing:"Value slide --dur-fast --ease-out; limit shake --dur-slow --ease-move; hold delay 400ms, then every 150ms, then every 70ms",
  a11y:"Essential. The field has role=spinbutton with aria-valuemin, aria-valuemax, aria-valuenow and aria-valuetext; − and + have labels like 'Fewer months'. The limit message sits in a polite live region. Under reduced motion the number changes without sliding or shaking.",
  demo:`<div class="col"><span class="lab" id="d-stpl">Tenor</span><div class="row"><div class="mi-step" id="d-stp"><button type="button" data-d="-1" aria-label="Fewer months"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg></button><span class="mi-step-v"><input id="d-stpv" value="12" inputmode="numeric" autocomplete="off" role="spinbutton" aria-labelledby="d-stpl" aria-valuemin="3" aria-valuemax="24" aria-valuenow="12" aria-valuetext="12 months"></span><button type="button" data-d="1" aria-label="More months"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12M12 6v12"/></svg></button></div><span>months</span></div><p class="msg" id="d-stpm" role="status">3 to 24 months, in steps of 3. Hold + to repeat.</p></div>`,
  css:`.mi-step{display:inline-flex;align-items:center;height:48px;border:1px solid var(--line);border-radius:10px;background:var(--panel)}
.mi-step button{display:grid;place-items:center;width:48px;height:100%;padding:0;border:0;border-radius:10px;background:none;color:var(--ink);cursor:pointer;touch-action:manipulation;-webkit-user-select:none;user-select:none;transition:transform var(--dur-instant) var(--ease-out),color var(--dur-fast) var(--ease-out)}
.mi-step button:active{transform:scale(.88)}
.mi-step button[aria-disabled=true]{color:var(--track);cursor:default}
.mi-step button[aria-disabled=true]:active{transform:none}
.mi-step button:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.mi-step svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
.mi-step-v{display:block;width:52px;overflow:hidden;border-inline:1px solid var(--line)}
.mi-step input{display:block;width:100%;height:46px;border:0;background:none;color:var(--ink);font:inherit;font-size:20px;font-weight:500;font-variant-numeric:tabular-nums;text-align:center;outline:0}
.mi-step input:focus-visible{box-shadow:inset 0 0 0 2px var(--accent)}
.mi-step input.is-up{animation:mi-step-up var(--dur-fast) var(--ease-out)}
.mi-step input.is-down{animation:mi-step-down var(--dur-fast) var(--ease-out)}
@keyframes mi-step-up{from{transform:translateY(40%);opacity:.3}}
@keyframes mi-step-down{from{transform:translateY(-40%);opacity:.3}}
.mi-step.mi-shake{animation:mi-shake var(--dur-slow) var(--ease-move)}
@keyframes mi-shake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
@media (prefers-reduced-motion:reduce){.mi-step input.is-up,.mi-step input.is-down,.mi-step.mi-shake{animation:none}}`
},
{
  id:"toast", cat:"Enter and exit", name:"Toast slide-in",
  use:"Confirming a low-risk action that just happened: saved, copied, sent.",
  avoid:"Errors that need action, and anything about money failing. Use inline messages or a dialog.",
  trigger:"An action has just succeeded.",
  rules:["It slides up from the bottom edge and fades in.","It closes on its own after 4s, and hovering over it or focusing it pauses the timer.","Only one toast shows at a time, and a new one replaces the old one.","Offer Undo when the action is reversible."],
  feedback:"The bar comes in from its edge and leaves the same way, only faster.",
  edge:["When the mobile keyboard is open, place the toast above it.","Screen reader users must hear it: role=status, aria-live=polite."],
  timing:"Enter --dur-slow --ease-out, exit --dur-base --ease-in",
  a11y:"Essential, but under reduced motion it can simply fade in.",
  demo:`<button class="b" id="d-toastb">Save draft</button><div class="mi-toast" id="d-toast" role="status" aria-live="polite"><span>Draft saved</span><button class="lnk" id="d-undo">Undo</button></div>`,
  css:`.mi-toast{position:absolute;left:12px;right:12px;bottom:12px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;border-radius:10px;background:var(--ink);color:var(--panel);opacity:0;visibility:hidden;transform:translateY(calc(100% + 12px));transition:opacity var(--dur-base) var(--ease-in),transform var(--dur-base) var(--ease-in),visibility 0s linear var(--dur-base)}
.mi-toast.is-open{opacity:1;visibility:visible;transform:none;transition:opacity var(--dur-slow) var(--ease-out),transform var(--dur-slow) var(--ease-out),visibility 0s}`
},
{
  id:"bottom-sheet", cat:"Enter and exit", name:"Bottom sheet",
  use:"Picking from a short list on mobile: bank, tenor, payment method.",
  avoid:"Long forms or flows with several steps. Use a full screen.",
  trigger:"Tapping a field or button that opens a list of choices.",
  rules:["The page behind dims while the sheet slides up from the bottom.","Tapping the dimmed area, swiping down or pressing Esc closes it.","Choosing an option closes it and fills the field."],
  feedback:"Sheet rises from the edge it belongs to; the page dims behind it.",
  edge:["If the content is taller than 80% of the screen, the sheet scrolls inside and the page stays still.","Focus moves into the sheet and returns to the trigger on close."],
  timing:"Enter --dur-slow --ease-out, exit --dur-base --ease-in",
  a11y:"Essential. Under reduced motion it simply fades in.",
  demo:`<div class="col"><button class="b" id="d-sheetb">Bank: <b id="d-bank">Choose</b></button></div><div class="mi-scrim" id="d-scrim"></div><div class="mi-sheet" id="d-sheet" role="dialog" aria-modal="true" aria-label="Choose bank"><i class="grab"></i><button data-bank="BCA">BCA</button><button data-bank="BNI">BNI</button><button data-bank="Mandiri">Mandiri</button></div>`,
  css:`.mi-scrim{position:absolute;inset:0;background:rgba(10,12,14,.45);opacity:0;pointer-events:none;transition:opacity var(--dur-base) var(--ease-in)}
.mi-sheet{position:absolute;left:0;right:0;bottom:0;padding:8px 12px 12px;border-radius:16px 16px 0 0;background:var(--panel);visibility:hidden;transform:translateY(100%);transition:transform var(--dur-base) var(--ease-in),visibility 0s linear var(--dur-base)}
.mi-scrim.is-open{opacity:1;pointer-events:auto;transition:opacity var(--dur-slow) var(--ease-out)}
.mi-sheet.is-open{visibility:visible;transform:none;transition:transform var(--dur-slow) var(--ease-out),visibility 0s}`
},
{
  id:"dropdown-menu", cat:"Enter and exit", name:"Dropdown menu",
  use:"Sort, filter and 'more' (⋯) menus attached to a button.",
  avoid:"Primary navigation on mobile. Use a sheet.",
  trigger:"Tapping the menu button.",
  rules:["It grows out of the button's corner, from 96% to full size, as it fades in.","It closes when people pick an option, tap outside or press Esc.","Closing is almost instant."],
  feedback:"The menu appears attached to the button that opened it.",
  edge:["Near the bottom of the screen, open upward and grow from the bottom instead.","Opening a second menu closes the first without both animating."],
  timing:"Enter --dur-fast --ease-out, exit --dur-instant --ease-in",
  a11y:"Essential. aria-expanded on the button; arrow keys inside the menu.",
  demo:`<div class="mi-menuwrap"><button class="b" id="d-menub" aria-expanded="false" aria-haspopup="menu">Sort: <b id="d-sort">Newest</b></button><div class="mi-menu" id="d-menu" role="menu"><button role="menuitem">Newest</button><button role="menuitem">Highest return</button><button role="menuitem">Shortest tenor</button></div></div>`,
  css:`.mi-menu{position:absolute;top:calc(100% + 6px);left:0;min-width:180px;padding:4px;border:1px solid var(--line);border-radius:10px;background:var(--panel);transform-origin:top left;opacity:0;visibility:hidden;transform:scale(.96) translateY(-4px);transition:opacity var(--dur-instant) var(--ease-in),transform var(--dur-instant) var(--ease-in),visibility 0s linear var(--dur-instant)}
.mi-menu.is-open{opacity:1;visibility:visible;transform:none;transition:opacity var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out),visibility 0s}
.mi-menuwrap{align-self:start}`
},
{
  id:"add-menu", cat:"Enter and exit", name:"Add button that morphs into a menu",
  use:"A + button that offers a few kinds of new item: a page, a file, a link.",
  avoid:"A single kind of item (the + should just create it), and more than about 5 options, which need a sheet or a full picker.",
  trigger:"Tapping the + button.",
  rules:["The button itself grows into the menu: it widens, gets taller, its corners soften and its fill turns from dark to the panel color. Nothing new appears from elsewhere.","The + turns 45 degrees into an ×, so the same spot now closes the menu.","Items fade in just after the shape settles, so text never appears in a box that is still growing.","Picking an item, tapping outside or pressing Esc shrinks it back into the button, faster than it opened."],
  feedback:"The button turns into the menu, and the + becomes an × that closes it.",
  edge:["Near the bottom or right edge, grow up or left from the opposite corner so the menu stays on screen.","Focus moves to the first item on open and back to the + on close.","If an option needs a form, like a link URL, open that form next. Do not grow the menu further."],
  timing:"Open --dur-base --ease-out, items --dur-fast after --dur-instant, close --dur-fast --ease-in",
  a11y:"Essential. The + is a menu button with aria-label='Add', aria-haspopup and aria-expanded; items are role=menuitem with arrow key, Home and End movement. Under reduced motion the menu appears without growing.",
  demo:`<div class="row mi-addd"><div class="mi-add" id="d-add"><div class="mi-addp"><button class="mi-addb" id="d-addb" aria-label="Add" aria-haspopup="menu" aria-expanded="false" aria-controls="d-addm"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span aria-hidden="true">Add</span></button><div class="mi-addm" id="d-addm" role="menu" aria-label="Add"><button role="menuitem" tabindex="-1" data-done="Added a new page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg>New page</button><button role="menuitem" tabindex="-1" data-done="Added a file"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 15v5h14v-5"/></svg>File</button><button role="menuitem" tabindex="-1" data-done="Added a link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>Link</button></div></div></div><p class="msg k" id="d-addmsg">Nothing added yet</p></div>`,
  css:`.mi-addd{align-self:start;justify-self:start;gap:14px}
.mi-add{position:relative;flex:none;width:44px;height:44px}
.mi-addp{position:absolute;top:0;left:0;z-index:2;display:grid;grid-template-rows:42px 0fr;width:44px;overflow:clip;border:1px solid var(--ink);border-radius:22px;background:var(--ink);color:var(--panel);transition:width var(--dur-fast) var(--ease-in),grid-template-rows var(--dur-fast) var(--ease-in),border-radius var(--dur-fast) var(--ease-in),background-color var(--dur-fast) var(--ease-in),border-color var(--dur-fast) var(--ease-in),color var(--dur-fast) var(--ease-in)}
.mi-add.is-open .mi-addp{width:208px;grid-template-rows:42px 1fr;border-radius:12px;border-color:var(--line);background:var(--panel);color:var(--ink);transition-duration:var(--dur-base);transition-timing-function:var(--ease-out)}
.mi-add:has(.mi-addb:focus-visible) .mi-addp{outline:2px solid var(--accent);outline-offset:2px}
.mi-addb{display:flex;align-items:center;gap:10px;width:100%;height:42px;padding:0 10px;border:0;background:none;color:inherit;font:inherit;font-size:15px;font-weight:500;white-space:nowrap;text-align:left;outline:0;cursor:pointer}
.mi-addb svg{flex:none;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;transition:transform var(--dur-base) var(--ease-move)}
.mi-add.is-open .mi-addb svg{transform:rotate(45deg)}
.mi-addm{display:flex;flex-direction:column;min-height:0;padding:0 4px;border-top:1px solid var(--line);opacity:0;visibility:hidden;transition:opacity var(--dur-instant) var(--ease-in),visibility 0s linear var(--dur-fast)}
.mi-add.is-open .mi-addm{padding:4px;opacity:1;visibility:visible;transition:opacity var(--dur-fast) var(--ease-out) var(--dur-instant),visibility 0s}
.mi-addm button{display:flex;align-items:center;gap:10px;flex:none;height:40px;padding:0 10px;border:0;border-radius:7px;background:none;color:var(--ink);font:inherit;font-size:15px;white-space:nowrap;text-align:left;cursor:pointer}
@media (hover:hover){.mi-addm button:hover{background:var(--well)}}
.mi-addm button:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.mi-addm svg{flex:none;width:18px;height:18px;fill:none;stroke:var(--muted);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
@media (prefers-reduced-motion:reduce){.mi-addp,.mi-addb svg{transition:none}}`
},
{
  id:"accordion", cat:"Enter and exit", name:"Accordion expand",
  use:"FAQs, fee breakdowns, optional detail under a summary.",
  avoid:"Content most people need. Show it open.",
  trigger:"Tapping the header row.",
  rules:["The panel grows to fit its content, and the arrow turns 180°.","Content below slides down smoothly.","Several sections can be open at once, unless the design allows only one."],
  feedback:"Panel unfolds from the header; chevron shows open or closed.",
  edge:["For very long content, cap the animation so it never takes longer than --dur-slow.","A link straight to one answer opens that section on load, without animating."],
  timing:"--dur-base, --ease-move",
  a11y:"Essential. aria-expanded on the header button.",
  demo:`<div class="mi-acc"><button class="mi-acc-h" aria-expanded="false" id="d-acc">How is the platform fee calculated?<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button><div class="mi-acc-b"><div><p>1% of each repayment you receive, taken before it reaches your account. No fee on principal you have not yet received.</p></div></div></div>`,
  css:`.mi-acc-h svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;transition:transform var(--dur-base) var(--ease-move)}
.mi-acc-h[aria-expanded=true] svg{transform:rotate(180deg)}
.mi-acc-b{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--dur-base) var(--ease-move)}
.mi-acc-b>div{overflow:hidden}
.mi-acc-h[aria-expanded=true]+.mi-acc-b{grid-template-rows:1fr}`
},
{
  id:"confirmation-dialog", cat:"Enter and exit", name:"Confirmation dialog",
  use:"Destructive or costly actions: cancel funding, withdraw all, delete account.",
  avoid:"Routine confirmations. Too many dialogs train people to click through.",
  trigger:"Tapping a destructive action.",
  rules:["The page dims, and the dialog fades in while growing from 96% to full size.","Buttons name the outcome ('Cancel funding'), not 'OK'.","Focus starts on the safe option."],
  feedback:"Page dims; dialog grows in its own place.",
  edge:["Pressing Esc or tapping the dimmed area counts as choosing the safe option.","If the action fails after people confirm, keep the dialog open and show the error inside it."],
  timing:"Enter --dur-base --ease-out, exit --dur-fast --ease-in",
  a11y:"Essential. Use role=alertdialog, and keep focus inside the dialog until it closes.",
  demo:`<button class="b danger" id="d-modb">Cancel funding</button><div class="mi-modal" id="d-mod"><div class="mi-dialog" role="alertdialog" aria-modal="true" aria-labelledby="d-modt"><b id="d-modt">Cancel this funding?</b><p>Rp 10.000.000 goes back to your balance within 1 working day.</p><div class="row end"><button class="b" data-close>Keep funding</button><button class="b danger" data-close>Cancel funding</button></div></div></div>`,
  css:`.mi-modal{position:absolute;inset:0;display:grid;place-items:center;padding:12px;background:rgba(10,12,14,.45);opacity:0;visibility:hidden;transition:opacity var(--dur-fast) var(--ease-in),visibility 0s linear var(--dur-fast)}
.mi-dialog{max-width:320px;padding:16px;border-radius:12px;background:var(--panel);transform:scale(.96);transition:transform var(--dur-fast) var(--ease-in)}
.mi-modal.is-open{opacity:1;visibility:visible;transition:opacity var(--dur-base) var(--ease-out),visibility 0s}
.mi-modal.is-open .mi-dialog{transform:none;transition:transform var(--dur-base) var(--ease-out)}`
},
{
  id:"info-tooltip", cat:"Enter and exit", name:"Info tooltip",
  use:"Short explanations next to terms and numbers: platform fee, effective rate, loan grade.",
  avoid:"Anything people must read to decide, like the total fee. Put that on the page. Content with links or more than two lines needs a popover.",
  trigger:"Hovering the info icon for 300ms, keyboard focus on it, or a tap.",
  rules:["Hover shows the tip after 300ms and hides it 100ms after the pointer leaves, so passing over the icon does nothing.","Keyboard focus shows it at once. A tap toggles it, so touch screens never depend on hover.","The pointer can move onto the tip without it closing.","Esc, a tap outside or moving focus away closes it. Only one tip is open at a time.","It fades in and slides 4px away from the icon, and leaves faster than it came."],
  feedback:"A small dark label appears next to the term, attached to the icon that opened it.",
  edge:["Near the top of the screen the tip opens below the icon instead.","Long words and translations wrap inside a 240px width.","Required information, like the total fee, never lives only inside a tip."],
  timing:"Enter --dur-fast --ease-out after a 300ms hover delay, exit --dur-instant --ease-in",
  a11y:"Essential. The button names the term ('About platform fee') and points to the tip with aria-describedby; the tip has role=tooltip. Under reduced motion it fades without sliding.",
  demo:`<div class="col wide"><div class="row sb mi-tiprow"><span class="mi-tipw">Platform fee<button type="button" class="mi-info" aria-label="About platform fee" aria-describedby="d-tip1"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.01"/></svg></button><span class="mi-tipb" role="tooltip" id="d-tip1" data-side="top">1% of each repayment you receive. No fee on principal you have not received yet.</span></span><b class="num">1%</b></div><div class="row sb mi-tiprow"><span class="mi-tipw">Effective rate<button type="button" class="mi-info" aria-label="About effective rate" aria-describedby="d-tip2"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.01"/></svg></button><span class="mi-tipb" role="tooltip" id="d-tip2" data-side="top">Your yearly return after fees, counting that repayments come back every month.</span></span><b class="num">13.2% p.a.</b></div></div>`,
  css:`.mi-tipw{position:relative;display:inline-flex;align-items:center;gap:4px}
.mi-tiprow{margin-block:5px}
.mi-tiprow:first-child{margin-top:48px}
.mi-info{position:relative;display:inline-grid;place-items:center;width:24px;height:24px;padding:0;border:0;border-radius:50%;background:none;color:var(--muted);cursor:pointer}
.mi-info::before{content:"";position:absolute;inset:-10px}
.mi-info svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}
.mi-info:focus-visible{outline:2px solid var(--ink)}
@media (hover:hover){.mi-info:hover{color:var(--ink)}}
.mi-tipb{position:absolute;left:0;bottom:calc(100% + 8px);z-index:2;width:max-content;max-width:min(240px,80vw);padding:6px 10px;border-radius:8px;background:var(--ink);color:var(--panel);font-size:13px;line-height:1.45;opacity:0;visibility:hidden;transform:translateY(4px);transition:opacity var(--dur-instant) var(--ease-in),transform var(--dur-instant) var(--ease-in),visibility 0s linear var(--dur-instant)}
.mi-tipb[data-side=bottom]{top:calc(100% + 8px);bottom:auto;transform:translateY(-4px)}
.mi-tipb.is-on{opacity:1;visibility:visible;transform:none;transition:opacity var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out),visibility 0s}
@media (prefers-reduced-motion:reduce){.mi-tipb,.mi-tipb[data-side=bottom]{transform:none}}`
},
{
  id:"tooltip-group", cat:"Enter and exit", name:"Traveling tooltip",
  use:"A row of icon buttons on desktop where people compare several names in a row: a toolbar, table actions, a text editor.",
  avoid:"Buttons that already show a text label, because the tip only repeats it. For explaining a single term, use the Info tooltip.",
  trigger:"Hovering an icon button for 300ms, or reaching it with Tab.",
  rules:["The first tip waits 300ms. While it is showing, moving to the next button slides it there with no new wait.","One tip serves the whole group. It slides sideways, and its width changes to fit the new name.","The new name fades in during the slide.","The tip hides 100ms after the pointer leaves the group, and Esc hides it at once. The next visit starts fresh above the button, with no slide from the old spot.","On touch, a tap runs the action and shows the button's name for 1.5 seconds."],
  feedback:"A small dark label names the button, then follows the pointer along the row.",
  edge:["Near the side of the screen the tip shifts inward, so the full name stays visible.","Touch screens have no hover. Icons people cannot guess need a visible label there.","A disabled button still shows its name, so use aria-disabled and keep it focusable."],
  timing:"Slide --dur-base --ease-move, enter --dur-fast --ease-out after a 300ms hover delay, exit --dur-instant --ease-in",
  a11y:"Essential. Each button has its own aria-label with the same words, and the tip is aria-hidden so screen readers do not read the name twice. Under reduced motion the tip appears above the next button without sliding.",
  demo:`<div class="mi-tg" id="d-tg" role="group" aria-label="Loan actions"><button type="button" aria-label="Copy link"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4V6a2 2 0 0 1 2-2h9v1"/></svg></button><button type="button" aria-label="Share with your team"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 13v7h14v-7"/></svg></button><button type="button" aria-label="Download agreement"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 20h14"/></svg></button><button type="button" aria-label="More options"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3"/></svg></button><span class="mi-tg-tip" aria-hidden="true"><span></span></span></div>`,
  css:`.mi-tg{position:relative;display:inline-flex;gap:4px;padding:4px;border:1px solid var(--line);border-radius:12px;background:var(--panel)}
.mi-tg button{display:inline-grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:8px;background:none;color:var(--ink);cursor:pointer}
.mi-tg button svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
@media (hover:hover){.mi-tg button:hover{background:var(--well)}}
.mi-tg button:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.mi-tg-tip{position:absolute;left:0;bottom:calc(100% + 8px);z-index:2;overflow:hidden;border-radius:8px;background:var(--ink);color:var(--panel);font-size:13px;line-height:1.45;white-space:nowrap;opacity:0;visibility:hidden;translate:0 4px;transition:opacity var(--dur-instant) var(--ease-in),translate var(--dur-instant) var(--ease-in),visibility 0s linear var(--dur-instant)}
.mi-tg-tip span{display:inline-block;padding:6px 10px;vertical-align:top}
.mi-tg-tip.is-on{opacity:1;visibility:visible;translate:0 0;transition:opacity var(--dur-fast) var(--ease-out),translate var(--dur-fast) var(--ease-out),visibility 0s}
.mi-tg-tip.is-on.is-moving{transition:transform var(--dur-base) var(--ease-move),width var(--dur-base) var(--ease-move),opacity var(--dur-fast) var(--ease-out),translate var(--dur-fast) var(--ease-out)}
.mi-tg-tip.is-moving span{animation:mi-tg-in var(--dur-base) var(--ease-out)}
@keyframes mi-tg-in{from{opacity:0}}
@media (prefers-reduced-motion:reduce){.mi-tg-tip{translate:0 0}.mi-tg-tip.is-on.is-moving{transition:none}.mi-tg-tip.is-moving span{animation:none}}`
},
{
  id:"photo-zoom", cat:"Enter and exit", name:"Photo zoom",
  use:"Small photos people need to check up close: a transfer proof, a KTP photo, a picture of the goods.",
  avoid:"Decorative images, and galleries where people browse many photos. Those need a viewer with next and previous.",
  trigger:"Tapping the thumbnail.",
  rules:["The thumbnail itself grows from its place to the full view while the page behind dims.","The photo keeps its proportions and stays flat the whole way, so text on a document is never bent or stretched.","The spot it came from stays empty while the photo is open.","The × button, a tap on the dimmed area or Esc shrinks it back to the same spot, faster than it opened."],
  feedback:"The photo grows out of the thumbnail people tapped and returns there when they close it.",
  edge:["The full-size file is still loading: enlarge the thumbnail first, then swap in the sharp version when it arrives.","The thumbnail is cropped: open the crop to the full photo as it grows, and never squeeze the photo to fit.","The page scrolled or the phone rotated while the photo was open: measure the thumbnail again before closing. If it is off screen, fade out instead.","Small print needs more zoom: allow pinch, with + and − buttons that do the same."],
  timing:"Open --dur-slow --ease-out, close --dur-base --ease-move",
  a11y:"Essential. The thumbnail is a button that names the photo, and the full view is a dialog with a visible close button. Focus moves to × and returns to the thumbnail. Under reduced motion the full photo appears without growing.",
  demo:`<div class="mi-zm-row"><button type="button" class="mi-zm-t" id="d-zmb" aria-label="View transfer proof" aria-haspopup="dialog"><svg viewBox="0 0 320 200" aria-hidden="true"><use href="#d-zmart"/></svg></button><div><b>Transfer proof</b><span class="k">Tap the photo to check it</span></div></div><div class="mi-zm" id="d-zm" role="dialog" aria-modal="true" aria-label="Transfer proof"><div class="mi-zm-f"><svg viewBox="0 0 320 200" role="img" aria-label="Transfer of Rp 5.000.000 to CV Maju Jaya, successful"><g id="d-zmart"><path d="M0 0h320v200H0z" fill="#fff"/><path d="M0 0h320v52H0z" fill="#1d6f9e"/><circle cx="30" cy="26" r="11" fill="#fff"/><path d="M25 26l4 4 7-8" fill="none" stroke="#1d6f9e" stroke-width="2.4"/><g font-size="14" fill="#5c6168"><text x="50" y="31" fill="#fff" font-size="15" font-weight="600">Transfer successful</text><text x="20" y="80">Amount</text><text x="20" y="106" fill="#141517" font-size="23" font-weight="600">Rp 5.000.000</text><path d="M20 122h280" stroke="#d5d8dc"/><text x="20" y="147">Recipient</text><text x="300" y="147" text-anchor="end" fill="#141517">CV Maju Jaya</text><text x="20" y="175">Reference</text><text x="300" y="175" text-anchor="end" fill="#141517">TRF-88421907</text></g></g></svg></div><button type="button" class="mi-zm-x" id="d-zmx" aria-label="Close photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`,
  css:`.mi-zm-row{display:flex;align-items:center;gap:14px}
.mi-zm-row b,.mi-zm-row .k{display:block}
.mi-zm-row b{font-weight:500}
.mi-zm-t{flex:none;width:96px;height:60px;padding:0;overflow:hidden;border:0;border-radius:8px;background:var(--well);box-shadow:0 0 0 1px var(--line);cursor:zoom-in}
.mi-zm-t:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.mi-zm-t svg,.mi-zm-f svg{display:block;width:100%;height:100%}
.mi-zm{position:absolute;inset:0;z-index:3;display:grid;place-items:center;padding:48px 16px 12px;background:rgba(10,12,14,0);visibility:hidden;cursor:zoom-out;transition:background-color var(--dur-base) var(--ease-in),visibility 0s linear var(--dur-base)}
.mi-zm-f{width:min(320px,100%);aspect-ratio:8/5;overflow:hidden;border-radius:calc(8px / var(--s,1));transform:translate(var(--x,0),var(--y,0)) scale(var(--s,1));transform-origin:0 0;cursor:default;transition:transform var(--dur-base) var(--ease-move),border-radius var(--dur-base) var(--ease-move)}
.mi-zm-x{position:absolute;top:2px;right:2px;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:none;color:#fff;opacity:0;cursor:pointer;transition:opacity var(--dur-instant) var(--ease-in)}
.mi-zm-x svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
.mi-zm-x:focus-visible{outline:2px solid #fff;outline-offset:-6px}
.mi-zm.is-open{background:rgba(10,12,14,.72);visibility:visible;transition:background-color var(--dur-slow) var(--ease-out),visibility 0s}
.mi-zm.is-open .mi-zm-f{transform:none;border-radius:10px;transition-duration:var(--dur-slow);transition-timing-function:var(--ease-out)}
.mi-zm.is-open .mi-zm-x{opacity:1;transition:opacity var(--dur-fast) var(--ease-out) var(--dur-fast)}
.mi-zm-t{transition:opacity 0s linear var(--dur-base)}
.mi-zm-t.is-out{opacity:0;transition:none}
@media (prefers-reduced-motion:reduce){.mi-zm,.mi-zm-f,.mi-zm-t{transition:none}}`
},
{
  id:"page-slide", cat:"Enter and exit", name:"Blurred page slide",
  use:"Going one level deeper and back: a loan list to a loan, a transaction to its receipt, settings to one setting.",
  avoid:"Switching between tabs or filters, where no page is deeper than another. Use a segmented control there.",
  trigger:"Tapping a row in the list, and Back on the detail page.",
  rules:["The list moves 24px left, blurs and fades while the detail page comes in from the right and sharpens.","Back plays the same movement in reverse, and faster.","The blur covers the moment when both pages overlap, so people never see two layers of readable text.","The list keeps its scroll position, so people return to the row they tapped.","Tapping Back halfway through turns the movement around from where it is."],
  feedback:"The direction tells people where they are: right goes deeper, left goes back.",
  edge:["The detail is still loading: slide in at once with the name and amount the list already has, and show a skeleton for the rest.","The browser's Back button and the phone's back gesture do the same as Back on the page. If the phone already animates its own gesture, skip this one.","Blur is heavy on older phones. Keep it at 8px or less, and if the movement stutters, drop the blur first."],
  timing:"Forward --dur-slow --ease-out, leaving page --dur-base --ease-in, back --dur-base --ease-out",
  a11y:"Essential. Focus moves to the detail title and returns to the tapped row on Back. The hidden page is inert, so Tab and screen readers skip it. Under reduced motion the pages swap without sliding or blurring.",
  demo:`<div class="mi-pg" id="d-pg"><div class="mi-pg-l"><button type="button" class="mi-pg-row" data-id="LN-1042" data-name="CV Maju Jaya" data-amt="Rp 50.000.000" data-rate="12.5%" data-tenor="6 mo" data-grade="B"><span><b>CV Maju Jaya</b><span class="k">LN-1042</span></span><b class="num">Rp 50.000.000</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button><button type="button" class="mi-pg-row" data-id="LN-1043" data-name="Toko Sinar" data-amt="Rp 25.000.000" data-rate="14.0%" data-tenor="12 mo" data-grade="C"><span><b>Toko Sinar</b><span class="k">LN-1043</span></span><b class="num">Rp 25.000.000</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button><button type="button" class="mi-pg-row" data-id="LN-1044" data-name="PT Karya Tani" data-amt="Rp 80.000.000" data-rate="11.2%" data-tenor="3 mo" data-grade="A"><span><b>PT Karya Tani</b><span class="k">LN-1044</span></span><b class="num">Rp 80.000.000</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div><div class="mi-pg-d" inert><div class="mi-pg-h"><button type="button" class="mi-pg-b" id="d-pgb" aria-label="Back to the list"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button><b id="d-pgn" tabindex="-1">CV Maju Jaya</b></div><b class="big num" id="d-pga">Rp 50.000.000</b><dl class="mi-pg-f"><div><dt>Rate</dt><dd id="d-pgr">12.5%</dd></div><div><dt>Tenor</dt><dd id="d-pgt">6 mo</dd></div><div><dt>Grade</dt><dd id="d-pgg">B</dd></div></dl></div></div>`,
  css:`.mi-pg{display:grid;width:min(340px,100%);overflow:hidden;border:1px solid var(--line);border-radius:14px;background:var(--panel)}
.mi-pg-l,.mi-pg-d{grid-area:1/1;transition:opacity var(--dur-base) var(--ease-out),transform var(--dur-base) var(--ease-out),filter var(--dur-base) var(--ease-out),visibility 0s}
.mi-pg-d{padding:6px 16px 16px;opacity:0;visibility:hidden;transform:translateX(24px);filter:blur(8px);transition:opacity var(--dur-fast) var(--ease-in),transform var(--dur-fast) var(--ease-in),filter var(--dur-fast) var(--ease-in),visibility 0s linear var(--dur-fast)}
.mi-pg.is-detail .mi-pg-l{opacity:0;visibility:hidden;transform:translateX(-24px);filter:blur(8px);transition:opacity var(--dur-base) var(--ease-in),transform var(--dur-base) var(--ease-in),filter var(--dur-base) var(--ease-in),visibility 0s linear var(--dur-base)}
.mi-pg.is-detail .mi-pg-d{opacity:1;visibility:visible;transform:none;filter:none;transition:opacity var(--dur-slow) var(--ease-out),transform var(--dur-slow) var(--ease-out),filter var(--dur-slow) var(--ease-out),visibility 0s}
.mi-pg-row{display:grid;grid-template-columns:minmax(0,1fr) auto 18px;align-items:center;gap:8px;width:100%;min-height:60px;padding:8px 12px 8px 16px;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit;font-size:15px;text-align:left;cursor:pointer}
.mi-pg-row:last-child{border-bottom:0}
.mi-pg-row b{font-weight:500}
.mi-pg-row span,.mi-pg-row span b{display:block}
.mi-pg svg{width:18px;height:18px;fill:none;stroke:var(--muted);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
@media (hover:hover){.mi-pg-row:hover,.mi-pg-b:hover{background:var(--well)}}
.mi-pg-row:focus-visible,.mi-pg-b:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.mi-pg-h{display:flex;align-items:center;gap:4px;margin:0 0 6px -12px}
.mi-pg-h b{font-weight:500;outline:0}
.mi-pg-b{display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:none;cursor:pointer}
.mi-pg-f{display:grid;grid-template-columns:repeat(3,auto);justify-content:space-between;gap:8px;margin:12px 0 0;font-size:15px}
.mi-pg-f dt{margin:0;color:var(--muted);font-size:13px}
.mi-pg-f dd{margin:0}
@media (prefers-reduced-motion:reduce){.mi-pg-l,.mi-pg-d,.mi-pg.is-detail .mi-pg-l,.mi-pg.is-detail .mi-pg-d{transform:none;filter:none;transition:none}}`
},
{
  id:"inline-validation", cat:"Forms", name:"Inline validation",
  use:"Fields with a format rule: NIK, phone, email, account number.",
  avoid:"Validating on every keystroke. For live checks while typing, use Validate when typing stops.",
  trigger:"Leaving the field (blur) or tapping submit.",
  rules:["Check the value only when people leave the field or submit.","On an error, the border turns red and a message appears under the field. On submit, the field also shakes briefly.","Clear the error as soon as the person edits.","When the value is valid, show a quiet check."],
  feedback:"A red border and a message that says how to fix it. The shake only draws the eye there.",
  edge:["If a pasted value has spaces or dashes, remove them before checking.","Server-side check (NIK already registered) shows the same way, after a short wait."],
  timing:"Shake --dur-slow --ease-move",
  a11y:"Essential. The message stays and the shake goes under reduced motion. Use aria-invalid and aria-describedby on the input.",
  demo:`<div class="col"><label class="lab" for="d-nik">NIK</label><input class="in mi-field" id="d-nik" inputmode="numeric" placeholder="16 digits from your KTP" aria-describedby="d-nikmsg"><div class="row"><button class="b pri" id="d-nikb">Continue</button><span class="msg" id="d-nikmsg"></span></div></div>`,
  css:`.mi-field{transition:border-color var(--dur-fast) var(--ease-out)}
.mi-field[aria-invalid=true]{border-color:var(--err)}
.mi-shake{animation:mi-shake var(--dur-slow) var(--ease-move)}
@keyframes mi-shake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}`
},
{
  id:"floating-label", cat:"Forms", name:"Floating label",
  use:"Dense forms where space is tight but labels must stay visible.",
  avoid:"Long labels that would not fit when shrunk.",
  trigger:"The field gets focus, or already has a value.",
  rules:["The label sits inside the field like a placeholder, then moves up and shrinks when the field gets focus.","It stays up while the field has a value.","Never use a placeholder alone as the label."],
  feedback:"The label moves aside to make room for typing, so people never lose track of what the field is for.",
  edge:["When the browser autofills the field, style :autofill like a filled field, so the label moves up.","An error turns the label red too."],
  timing:"--dur-fast, --ease-out",
  a11y:"Essential. The label stays a real label, linked to the input with for and id.",
  demo:`<div class="mi-float"><input id="d-fl" placeholder=" " autocomplete="off"><label for="d-fl">Full name as on KTP</label></div>`,
  css:`.mi-float{position:relative;width:min(280px,100%)}
.mi-float input{width:100%;height:52px;padding:20px 12px 6px;border:1px solid var(--line);border-radius:8px;font:inherit;background:var(--panel);color:var(--ink)}
.mi-float label{position:absolute;left:12px;top:16px;color:var(--muted);transform-origin:left top;pointer-events:none;transition:transform var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out)}
.mi-float input:focus+label,.mi-float input:not(:placeholder-shown)+label{transform:translateY(-9px) scale(.78);color:var(--ink)}`
},
{
  id:"validate-on-pause", cat:"Forms", name:"Validate when typing stops",
  use:"Checks people want before moving on: bank account name lookup, referral code, NIK already registered.",
  avoid:"Simple format rules, which can wait until people leave the field. Also avoid paid lookups that fire on every pause without a rate limit.",
  trigger:"A 700ms pause in typing, a paste, or leaving the field.",
  rules:["Reward early, punish late: confirm the moment the value is valid, but show an error only when more typing can't fix it or when people leave the field.","While the value is still too short, show a neutral hint ('3 more digits'), not a red error.","Any new keystroke clears the error and cancels the check in flight.","Checks that go to the server show 'Checking account' under the field and never block typing."],
  feedback:"The line under the field moves from hint to checking to result. The border turns red only for real errors.",
  edge:["An older response arriving after a newer one is ignored (track a request id).","Pasting a full value checks it at once, without the pause.","If the lookup service is down, say so, let people continue, and check again on submit."],
  timing:"Debounce 700ms; message change --dur-fast",
  a11y:"Essential. Message in an aria-live=polite region; aria-invalid only while an error shows.",
  demo:`<div class="col"><label class="lab" for="d-acct">BCA account number</label><input class="in mi-field" id="d-acct" inputmode="numeric" autocomplete="off" placeholder="10 digits" aria-describedby="d-acctm"><p class="mi-vmsg" id="d-acctm" role="status" data-st=""></p><span class="note">Type 0000000000 to see a not-found result.</span></div>`,
  css:`.mi-vmsg{display:flex;align-items:center;gap:6px;min-height:1.5em;margin:0;font-size:14px;color:var(--muted);transition:color var(--dur-fast) var(--ease-out)}
.mi-vmsg[data-st=err]{color:var(--err)}
.mi-vmsg[data-st=ok]{color:var(--ok)}
.mi-field{transition:border-color var(--dur-fast) var(--ease-out)}
.mi-field[aria-invalid=true]{border-color:var(--err)}
.mi-spin{display:inline-block;width:14px;height:14px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:mi-rot var(--dur-spin) linear infinite}
@keyframes mi-rot{to{transform:rotate(360deg)}}`
},
{
  id:"otp-input", cat:"Forms", name:"OTP code input",
  use:"One-time codes from SMS, WhatsApp or email: login, transaction approval, changing a bank account.",
  avoid:"PINs people chose themselves (use a masked PIN pad), and codes longer than 8 characters.",
  trigger:"The screen opens with focus on the code field.",
  rules:["One real input with autocomplete=one-time-code, drawn as 6 boxes, so SMS autofill and paste just work.","The box for the next digit is highlighted; each digit pops in lightly.","The 6th digit submits the code on its own, with no button.","On a wrong code, the boxes turn red, shake and clear, and the message says how many tries are left.","Resend stays disabled behind a 30s countdown, then becomes a link."],
  feedback:"Highlight shows where the next digit goes. Color and message give the result.",
  edge:["If people paste '123 456' or '123-456', keep only the digits.","When people run out of tries, lock the field and point to Resend.","Expired code says 'Code expired', not 'Wrong code'.","Leaving the app to read the SMS keeps typed digits when people return."],
  timing:"Digit pop --dur-fast --ease-spring; shake --dur-slow",
  a11y:"One input and one label, so screen readers hear one field, not six. Pop and shake off under reduced motion.",
  demo:`<div class="col"><span class="k">Code sent to WhatsApp +62 812-••••-7890</span><div class="mi-otp" id="d-otp" data-st=""><input id="d-otpi" inputmode="numeric" autocomplete="one-time-code" maxlength="6" aria-label="6-digit code" aria-describedby="d-otpm"><span></span><span></span><span></span><span></span><span></span><span></span></div><p class="msg" id="d-otpm" role="status">Demo code: 123456</p><button class="lnk" id="d-otpr">Resend code</button></div>`,
  css:`.mi-otp{position:relative;display:grid;grid-template-columns:repeat(6,minmax(0,44px));gap:8px;width:min(304px,100%)}
.mi-otp input{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:16px;cursor:text}
.mi-otp span{height:52px;display:grid;place-items:center;border:1px solid var(--line);border-radius:8px;background:var(--panel);font-size:22px;font-weight:500;transition:border-color var(--dur-fast) var(--ease-out),background-color var(--dur-fast) var(--ease-out)}
.mi-otp span.is-cur{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.mi-otp span.is-fill{animation:mi-in var(--dur-fast) var(--ease-spring)}
@keyframes mi-in{from{transform:scale(.8)}}
.mi-otp[data-st=err] span{border-color:var(--err)}
.mi-otp[data-st=ok] span{border-color:var(--ok);background:var(--ok-bg)}
.mi-otp.mi-shake{animation:mi-shake var(--dur-slow) var(--ease-move)}
@keyframes mi-shake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
.mi-spin{display:inline-block;width:14px;height:14px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:mi-rot var(--dur-spin) linear infinite}
@keyframes mi-rot{to{transform:rotate(360deg)}}`
},
{
  id:"amount-input", cat:"Forms", name:"Amount input formatting",
  use:"Any Rupiah amount people type: top up, funding, withdrawal, loan amount.",
  avoid:"Account numbers, phone numbers and IDs. Separators there cause copy mistakes.",
  trigger:"Every keystroke, and tapping a quick-pick chip.",
  rules:["Group thousands with dots as people type, and keep the cursor where it was.","Store the raw number; dots are for display only.","Use large type, a fixed Rp in front, and the number keypad on mobile.","Hard limits, like going over the balance, show at once, because more typing can't fix them. A minimum waits until people leave the field.","Offer quick-pick chips for common amounts and for Max."],
  feedback:"1000000 reads as 1.000.000 while typing, and the helper line repeats the full amount.",
  edge:["Leading zeros are dropped.","Pasted 'Rp 1.500.000,00' keeps the digits before the comma.","Max is the balance after any fee."],
  timing:"Formatting is instant; border color --dur-fast",
  a11y:"Essential. Visible label, inputmode=numeric, errors linked with aria-describedby.",
  demo:`<div class="col"><label class="lab" for="d-amt">Funding amount</label><div class="mi-money"><span>Rp</span><input id="d-amt" inputmode="numeric" autocomplete="off" placeholder="0" aria-describedby="d-amtm"></div><div class="row"><button class="b" data-amt="1000000">1 jt</button><button class="b" data-amt="5000000">5 jt</button><button class="b" data-amt="max">Max</button></div><p class="msg" id="d-amtm" role="status">Min Rp 100.000 · Balance Rp 125.400.000</p></div>`,
  css:`.mi-money{display:flex;align-items:center;gap:8px;width:100%;height:56px;padding:0 14px;border:1px solid var(--line);border-radius:8px;background:var(--panel);transition:border-color var(--dur-fast) var(--ease-out)}
.mi-money:focus-within{border-color:var(--ink)}
.mi-money:has(input[aria-invalid=true]){border-color:var(--err)}
.mi-money span{color:var(--muted);font-size:20px}
.mi-money input{flex:1;width:100%;border:0;outline:0;background:none;color:var(--ink);font:inherit;font-size:26px;font-weight:500;font-variant-numeric:tabular-nums}`
},
{
  id:"password-toggle", cat:"Forms", name:"Show and hide password",
  use:"Password fields people type blind and want to check: sign up, login, changing a password.",
  avoid:"OTP codes, which expire quickly and are shown openly anyway. Also drop the 'confirm password' field, because this toggle replaces it.",
  trigger:"Tapping the eye button at the end of the field.",
  rules:["The password starts hidden. The button is labeled 'Show password' and shows as pressed while the password is visible.","Toggling keeps focus and the cursor where they were, so people can keep typing without tapping the field again.","The icon changes by erasing or drawing a slash across the eye.","Hide it again when the form is submitted or the page is left, so it is not visible when people come back.","Paste and password managers keep working."],
  feedback:"The dots turn into readable text and the slash across the eye erases.",
  edge:["Showing the password must not clear it or move the cursor to the end.","The button is type=button, so it never submits the form.","Screen readers hear the button's pressed state; the password itself is never read out on toggle.","Some browsers add their own reveal button (Edge). Hide it with ::-ms-reveal so there are not two."],
  timing:"Slash draws --dur-base --ease-move",
  a11y:"Essential. The toggle is a button with aria-pressed and a fixed label; the field keeps its visible label and autocomplete=current-password. Under reduced motion the slash appears without drawing.",
  demo:`<div class="col"><label class="lab" for="d-pw">Password</label><div class="mi-pw"><input class="in" id="d-pw" type="password" value="pinjam-aman-24" autocomplete="current-password" spellcheck="false"><button type="button" id="d-pwb" aria-pressed="false" aria-label="Show password" aria-controls="d-pw"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/><path class="sl" d="M4 4l16 16"/></svg></button></div><p class="msg k">Put the cursor in the middle of the password, then tap the eye</p></div>`,
  css:`.mi-pw{position:relative;width:100%}
.mi-pw input{padding-right:48px}
.mi-pw input::-ms-reveal{display:none}
.mi-pw button{position:absolute;top:0;right:0;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:8px;background:none;color:var(--muted);cursor:pointer}
@media (hover:hover){.mi-pw button:hover{color:var(--ink)}}
.mi-pw button:focus-visible{outline:2px solid var(--accent);outline-offset:-4px}
.mi-pw svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.mi-pw .sl{stroke-dasharray:23;stroke-dashoffset:0;transition:stroke-dashoffset var(--dur-base) var(--ease-move)}
.mi-pw button[aria-pressed=true] .sl{stroke-dashoffset:23}
@media (prefers-reduced-motion:reduce){.mi-pw .sl{transition:none}}`
},
{
  id:"char-counter", cat:"Forms", name:"Character counter",
  use:"Fields with a length limit people are likely to hit: transfer notes, bank remarks, loan purpose, display names.",
  avoid:"Limits far beyond normal use, like a 2,000-character message box. The counter is just noise there.",
  trigger:"Typing or pasting in the field.",
  rules:["Show the count quietly from the start ('34 / 50'), so the limit is no surprise.","From 80% of the limit, switch to what is left ('8 left') in the normal text color, so it reads as a warning without relying on color.","Let people type past the limit instead of cutting them off. The counter turns red with how far over they are, and submit says what to fix.","Never silently trim pasted text. Show all of it and let people choose what to cut.","Screen readers hear the count only at thresholds (10 left, limit reached, over)."],
  feedback:"The counter changes from a count to characters left, then turns red with a small bump when the limit is crossed.",
  edge:["Emoji and some letters count as more than one character on the server, so count the way the server does.","When the server limit is strict, like a bank transfer remark, block submit while over. Never cut the text after submit.","Line breaks count as characters; say so if the field allows them."],
  timing:"Color --dur-fast --ease-out; limit bump --dur-base --ease-spring",
  a11y:"Essential. The counter is linked to the field with aria-describedby, and threshold messages go to a separate polite live region so they are not read on every key. Over the limit, the field gets aria-invalid. Under reduced motion the counter changes color without the bump.",
  demo:`<div class="col wide"><label class="lab" for="d-cc">Transfer note</label><textarea class="in mi-cc-f" id="d-cc" rows="2" aria-describedby="d-ccn d-cch">Repayment for invoice INV-2026-118</textarea><div class="row sb"><span class="k" id="d-cch">Shown on the borrower's bank statement</span><span class="mi-cc" id="d-ccn" data-st="">34 / 50</span></div><span class="mi-sr" id="d-ccl" role="status"></span></div>`,
  css:`.mi-cc-f{height:auto;min-height:68px;padding:10px 12px;line-height:1.4;resize:vertical;transition:border-color var(--dur-fast) var(--ease-out)}
.mi-cc-f[aria-invalid=true]{border-color:var(--err)}
.mi-cc{display:inline-block;flex:none;font-size:13px;color:var(--muted);font-variant-numeric:tabular-nums;transition:color var(--dur-fast) var(--ease-out)}
.mi-cc[data-st=near]{color:var(--ink);font-weight:500}
.mi-cc[data-st=over]{color:var(--err);font-weight:500}
.mi-cc.is-bump{animation:mi-cc-bump var(--dur-base) var(--ease-spring)}
@keyframes mi-cc-bump{40%{transform:scale(1.2)}}
.mi-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.mi-cc.is-bump{animation:none}}`
},
{
  id:"pin-pad", cat:"Forms", name:"PIN pad",
  use:"PINs people chose themselves to approve money actions: e-wallet payments, withdrawals, unlocking the app.",
  avoid:"One-time codes from SMS (use the OTP input, so autofill works), and passwords.",
  trigger:"A screen asks for the PIN before a sensitive action.",
  rules:["Six dots fill as digits are entered, each with a light pop. Digits are never shown, not even for a moment.","The sixth digit submits on its own. The delete key removes the last digit.","On a wrong PIN, the dots turn red, shake and clear, and the message says how many tries are left.","After 3 wrong tries, entry locks with a visible countdown. Each lockout lasts longer, and then the account asks for a PIN reset.","Physical keyboards work too: digits and Backspace."],
  feedback:"Filled dots show progress without showing the digits. Color, shake and the message give the result.",
  edge:["The lockout is stored on the server, so closing and reopening the app does not reset it.","'Forgot PIN' stays visible and usable during the lockout.","Keys keep the same layout every time. A shuffled keypad slows everyone down; use one only if a security review asks for it.","A double tap enters the digit twice. That is expected, so keys have no debounce."],
  timing:"Dot pop --dur-fast --ease-spring; shake --dur-slow --ease-move",
  a11y:"Essential. Keys are real buttons with labels, the dots have a text alternative ('3 of 6 digits entered'), and the result goes to a polite live region. Under reduced motion the dots fill without popping and do not shake; red and the message carry the error.",
  demo:`<div class="col mi-pin-w" id="d-pin"><span class="k">Enter your PIN to withdraw Rp 5.000.000</span><div class="mi-pin" id="d-pind" role="img" aria-label="0 of 6 digits entered"><i></i><i></i><i></i><i></i><i></i><i></i></div><p class="msg" id="d-pinm" role="status">Demo PIN: 123456</p><div class="mi-keys"><button type="button" data-k="1">1</button><button type="button" data-k="2">2</button><button type="button" data-k="3">3</button><button type="button" data-k="4">4</button><button type="button" data-k="5">5</button><button type="button" data-k="6">6</button><button type="button" data-k="7">7</button><button type="button" data-k="8">8</button><button type="button" data-k="9">9</button><button type="button" class="mi-key-l" data-k="forgot">Forgot?</button><button type="button" data-k="0">0</button><button type="button" data-k="del" aria-label="Delete last digit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5h11v14H9l-6-7z"/><path d="M12.5 9.5l5 5M17.5 9.5l-5 5"/></svg></button></div></div>`,
  css:`.mi-pin-w{align-items:center;gap:8px}
.mi-pin{display:flex;gap:14px;padding:6px 0}
.mi-pin i{width:14px;height:14px;border:1.5px solid var(--track);border-radius:50%;transition:background-color var(--dur-fast) var(--ease-out),border-color var(--dur-fast) var(--ease-out)}
.mi-pin i.is-fill{background:var(--ink);border-color:var(--ink);animation:mi-pin-pop var(--dur-fast) var(--ease-spring)}
@keyframes mi-pin-pop{from{transform:scale(.5)}}
.mi-pin[data-st=err] i{border-color:var(--err);background:var(--err)}
.mi-pin[data-st=ok] i{border-color:var(--ok);background:var(--ok)}
.mi-pin.mi-shake{animation:mi-shake var(--dur-slow) var(--ease-move)}
@keyframes mi-shake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
.mi-keys{display:grid;grid-template-columns:repeat(3,64px);gap:6px}
.mi-keys button{display:grid;place-items:center;height:44px;padding:0;border:0;border-radius:10px;background:var(--panel);color:var(--ink);font:inherit;font-size:20px;font-variant-numeric:tabular-nums;cursor:pointer;touch-action:manipulation;transition:transform var(--dur-instant) var(--ease-out),background-color var(--dur-instant) var(--ease-out)}
.mi-keys button:active{transform:scale(.94);background:var(--well)}
.mi-keys button:disabled{color:var(--track);cursor:default}
.mi-keys button:disabled:active{transform:none;background:var(--panel)}
.mi-keys button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.mi-keys .mi-key-l{font-size:13px;color:var(--muted)}
.mi-keys svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
@media (prefers-reduced-motion:reduce){.mi-pin i.is-fill,.mi-pin.mi-shake{animation:none}}`
},
{
  id:"skeleton-loader", cat:"Loading and progress", name:"Skeleton loader",
  use:"Lists, cards and dashboards that take more than about 300ms to load.",
  avoid:"Loads under 300ms, where it only flashes, and a single button waiting on an action (use the loading button).",
  trigger:"The app starts loading data.",
  rules:["Wait 300ms before showing the skeleton.","The skeleton matches the real layout, with the same rows and sizes.","The real content fades in over the skeleton."],
  feedback:"Gentle pulse says 'content is coming, and it will look like this'.",
  edge:["If loading fails, replace the skeleton with an error and a Retry button, and stop the pulse.","If there is nothing to show, show the empty state."],
  timing:"Pulse 1.35s loop, content fade --dur-base",
  a11y:"Essential. aria-busy=true on the container while loading. The pulse stops under reduced motion.",
  demo:`<div class="col"><div class="list" id="d-skel" aria-busy="false"></div><button class="b" id="d-skelb">Reload</button></div>`,
  css:`.mi-skel{height:12px;border-radius:6px;background:var(--well);animation:mi-pulse calc(var(--dur-slower) * 3) ease-in-out infinite}
@keyframes mi-pulse{50%{opacity:.45}}
@media (prefers-reduced-motion:reduce){.mi-skel{animation:none}}
.mi-fade-in{animation:mi-fade var(--dur-base) var(--ease-out)}
@keyframes mi-fade{from{opacity:0}}`
},
{
  id:"progress-bar", cat:"Loading and progress", name:"Progress bar",
  use:"Uploads, processes with several steps, and anything with a known percentage.",
  avoid:"Tasks with no known end. Use a looping bar or a spinner instead.",
  trigger:"A task is running.",
  rules:["The bar follows real progress and moves smoothly between updates.","It never goes backward.","At 100%, show the result, then hide the bar."],
  feedback:"The bar fills and shows a percentage, then ends in a clear done state.",
  edge:["If it is stuck on one value for 10s, add 'This is taking longer than usual'.","On failure, the bar turns red and offers Retry."],
  timing:"--dur-slow --ease-move per update",
  a11y:"Essential. role=progressbar with aria-valuenow.",
  demo:`<div class="col"><div class="row sb"><span>KTP photo.jpg</span><span class="num" id="d-pct">0%</span></div><div class="mi-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="d-bar"><i></i></div><button class="b" id="d-progb">Upload</button></div>`,
  css:`.mi-bar{height:6px;border-radius:3px;background:var(--well);overflow:hidden}
.mi-bar i{display:block;height:100%;width:0;background:var(--accent);transition:width var(--dur-slow) var(--ease-move)}
.mi-bar.is-done i{background:var(--ok)}
.mi-bar.is-indet i{width:40%;animation:mi-indet 1.2s var(--ease-move) infinite}
@keyframes mi-indet{from{transform:translateX(-100%)}to{transform:translateX(250%)}}`
},
{
  id:"step-progress", cat:"Loading and progress", name:"Step progress",
  use:"Flows with three or more named steps: KYC, loan application, adding a bank account.",
  avoid:"Two-step flows, and progress without named steps. Use the progress bar for a plain percentage.",
  trigger:"Finishing a step with Continue, or tapping a completed step to go back.",
  rules:["Each step shows one of four states: done (check), current, not started, or needs attention.","On Continue the check draws in the finished step, the line to the next step fills, and the next step lights up when the line arrives.","A step is validated before people can move on. A step that becomes invalid later is marked as needing attention.","Completed steps can be tapped to go back. Steps not reached yet cannot be tapped.","A line under the steps names where people are, such as 'Step 2 of 4: ID photo'. On narrow screens the step labels hide and this line carries the name."],
  feedback:"The filling line shows forward movement, and the check confirms the finished step is saved.",
  edge:["Resuming a saved application opens on the first step that is not done.","A step rejected after it was done, like a blurry ID photo, goes back to needs attention and becomes the current step. Later steps keep their state.","Going back to an earlier step does not undo the steps after it."],
  timing:"Line fill --dur-base --ease-move, then the next step --dur-fast; check --dur-fast",
  a11y:"Essential. aria-current=step on the current step, and its name in a polite live region. States are also written as text. Under reduced motion the line does not fill; states change at once.",
  demo:`<div class="col wide mi-stepw"><ol class="mi-steps" id="d-steps" aria-label="Application steps"><li data-st="done"><button type="button"><i class="nd" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg><span class="n">1</span></i><span class="lb">Your details</span><span class="sr">, completed</span></button></li><li data-st="cur" aria-current="step"><button type="button" disabled><i class="nd" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg><span class="n">2</span></i><span class="lb">ID photo</span><span class="sr"></span></button></li><li data-st="todo"><button type="button" disabled><i class="nd" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg><span class="n">3</span></i><span class="lb">Selfie</span><span class="sr"></span></button></li><li data-st="todo"><button type="button" disabled><i class="nd" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg><span class="n">4</span></i><span class="lb">Bank account</span><span class="sr"></span></button></li></ol><p class="msg" id="d-stepm" role="status">Step 2 of 4: ID photo</p><div class="row"><button class="b" id="d-stepb">Back</button><button class="b pri" id="d-stepn">Continue</button></div><button class="lnk" id="d-stepx" aria-disabled="true">Simulate rejected ID photo</button></div>`,
  css:`.mi-stepw{container-type:inline-size}
.mi-steps{display:flex;align-self:stretch;margin:0;padding:0;list-style:none}
.mi-steps li{position:relative;flex:1;text-align:center}
.mi-steps button{display:flex;flex-direction:column;align-items:center;gap:6px;width:100%;min-height:44px;padding:0;border:0;background:none;font:inherit;color:inherit;cursor:pointer}
.mi-steps button:disabled{cursor:default}
.mi-steps button:focus-visible{outline:2px solid var(--ink)}
.mi-steps li+li::before,.mi-steps li+li::after{content:"";position:absolute;top:11px;left:calc(-50% + 16px);right:calc(50% + 16px);height:2px}
.mi-steps li+li::before{background:var(--track)}
.mi-steps li+li::after{background:var(--accent);transform:scaleX(0);transform-origin:left;transition:transform var(--dur-base) var(--ease-move)}
.mi-steps li:not([data-st=todo])::after{transform:scaleX(1)}
.mi-steps .nd{display:grid;place-items:center;width:24px;height:24px;border:1.5px solid var(--track);border-radius:50%;background:var(--panel);color:var(--muted);font-size:12px;font-weight:500;font-style:normal;transition:border-color var(--dur-fast) var(--ease-out),background-color var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out)}
.mi-steps .nd>*{grid-area:1/1}
.mi-steps .nd svg{width:14px;height:14px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:16;stroke-dashoffset:16;transition:stroke-dashoffset var(--dur-fast) var(--ease-out)}
.mi-steps [data-st=cur] .nd{border:2px solid var(--accent);color:var(--ink);transition-delay:var(--dur-base)}
.mi-steps [data-st=done] .nd{border-color:var(--accent);background:var(--accent)}
.mi-steps [data-st=done] .n,.mi-steps [data-st=err] .n{visibility:hidden}
.mi-steps [data-st=done] .nd svg{stroke-dashoffset:0}
.mi-steps [data-st=err] .nd{border-color:var(--err);background:var(--err-bg);color:var(--err)}
.mi-steps [data-st=err] .nd::after{content:"!";grid-area:1/1}
.mi-steps .lb{font-size:13px;color:var(--muted)}
.mi-steps [data-st=cur] .lb,.mi-steps [data-st=err] .lb{color:var(--ink);font-weight:500}
.mi-stepw .lnk[aria-disabled=true]{color:var(--muted);text-decoration:none;cursor:default}
.mi-steps .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@container (max-width:340px){.mi-steps .lb{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}}`
},
{
  id:"number-count-up", cat:"Loading and progress", name:"Number count-up",
  use:"A balance or total changing because of something that just happened: repayment received, top-up done.",
  avoid:"First page load (it looks like a slot machine), and numbers people must read exactly while they change.",
  trigger:"The value changes while it is on screen.",
  rules:["Count from the old value to the new one with ease-out.","A small chip with the change (+Rp 2.350.000) appears, then fades.","The final number is exact."],
  feedback:"The movement draws the eye to what changed and by how much.",
  edge:["If the value changes again mid-count, continue from the number on screen.","If the browser tab is in the background, jump straight to the final value."],
  timing:"--dur-count, ease-out",
  a11y:"Essential. Under reduced motion, show the final value straight away. Screen readers hear only the final value.",
  demo:`<div class="col"><span class="k">Available balance</span><b class="big num" id="d-bal" aria-live="polite">Rp 125.400.000</b><div class="row"><button class="b" id="d-balb">Receive repayment</button><span class="mi-delta num" id="d-delta"></span></div></div>`,
  css:`.mi-delta{color:var(--ok);opacity:0}
.mi-delta.is-on{animation:mi-rise calc(var(--dur-slower) * 3) var(--ease-out)}
@keyframes mi-rise{0%{opacity:0;transform:translateY(6px)}20%,70%{opacity:1;transform:none}100%{opacity:0}}`
},
{
  id:"inline-retry", cat:"Loading and progress", name:"Inline retry",
  use:"One section of a page that failed to load while the rest worked: recent repayments, a portfolio chart, a list of documents.",
  avoid:"Whole-page failures (use a full error state), and failed money actions (use Transaction status).",
  trigger:"The request for one section fails or times out.",
  rules:["The error takes the place of the section that failed, at about its size, so the page does not jump.","Say what did not load and what to do in plain words, 'Couldn't load repayments' and Retry. No error codes up front.","Retry shows its spinner inside the same button, which keeps its width. Then the content fades in.","Retry once on its own, quietly, before showing the error at all. When the connection comes back, retry without being asked.","After the third failed try, add another way out: check the connection, or contact support."],
  feedback:"A quiet row with an icon, a message and Retry. Retry turns into a spinner, then the rows fade in.",
  edge:["Cached data exists: show it with 'Last updated 10:42' and a small retry.","Several sections fail at once: it is probably the connection. Show one banner for all of them.","Very fast failures: keep the spinner for at least 400ms so people see that a retry happened."],
  timing:"Rows fade --dur-base --ease-out; spinner shown at least 400ms",
  a11y:"Essential. The error and the result are announced through a polite live region. Retry keeps focus while loading; on success focus moves to the section heading, so keyboard users are not left on a button that is gone. Under reduced motion the rows appear without fading.",
  demo:`<div class="col wide"><div class="row" role="radiogroup" aria-label="Demo outcome"><label class="opt"><input type="radio" name="d-rtyo" value="ok" checked> Next try works</label><label class="opt"><input type="radio" name="d-rtyo" value="fail"> Next try fails</label></div><div class="mi-rty-box"><div class="mi-rty-hd"><b class="mi-rty-h" tabindex="-1" id="d-rtyh">Recent repayments</b><button class="lnk k" id="d-rtyr" type="button" hidden>Simulate failure again</button></div><div class="mi-rty" id="d-rtyb" data-st="err"><div class="mi-rty-err"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.2v.01"/></svg><span id="d-rtym">Couldn't load repayments.</span><button class="b mi-rty-btn" id="d-rtyx" type="button"><span>Retry</span><i class="mi-spin" aria-hidden="true"></i></button></div><div class="mi-rty-list"></div></div></div><span class="mi-sr" id="d-rtyl" role="status"></span></div>`,
  css:`.mi-rty-box{align-self:stretch;border:1px solid var(--line);border-radius:10px;background:var(--panel)}
.mi-rty-hd{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid var(--line);font-size:14px}
.mi-rty-h{font-weight:500;outline:0}
.mi-rty{display:grid;min-height:114px}
.mi-rty-err{display:flex;align-items:center;align-self:center;gap:10px;padding:14px;font-size:14px;color:var(--muted)}
.mi-rty-err svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}
.mi-rty-err span{flex:1}
.mi-rty-btn{position:relative;flex:none;height:36px;padding:0 14px;font-size:14px}
.mi-rty-btn .mi-spin{position:absolute;left:50%;top:50%;margin:-7px 0 0 -7px;opacity:0}
.mi-rty[data-st=busy] .mi-rty-btn>span{opacity:0}
.mi-rty[data-st=busy] .mi-rty-btn .mi-spin{opacity:1}
.mi-rty[data-st=ok] .mi-rty-err{display:none}
.mi-rty-list{display:none}
.mi-rty[data-st=ok] .mi-rty-list{display:block}
.mi-rty-list div{display:flex;justify-content:space-between;gap:10px;padding:9px 14px;border-top:1px solid var(--line);font-size:14px;animation:mi-rty-in var(--dur-base) var(--ease-out) backwards}
.mi-rty-list div:first-child{border-top:0}
.mi-rty-list div:nth-child(2){animation-delay:40ms}
.mi-rty-list div:nth-child(3){animation-delay:80ms}
@keyframes mi-rty-in{from{opacity:0;transform:translateY(4px)}}
.mi-spin{display:inline-block;width:14px;height:14px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:mi-rot var(--dur-spin) linear infinite}
@keyframes mi-rot{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.mi-rty-list div{animation:none}}`
},
{
  id:"save-to-watchlist", cat:"Reactions and status", name:"Save to watchlist",
  use:"Bookmark, favorite, watchlist and like buttons.",
  avoid:"Serious actions, because the bounce makes things feel playful.",
  trigger:"Tapping the icon.",
  rules:["The icon fills and pops, overshooting slightly.","At the same moment 8 small dots in the same color burst out from behind the icon and fade, once.","The count updates at the same time.","Tapping again undoes it, with no pop and no dots on the way out."],
  feedback:"The pop, the fill and the burst of dots mark that the item is saved.",
  edge:["If the server fails, empty the icon again and show a toast.","A double tap counts as one toggle.","Items that are already saved load filled, with no burst. Only a new tap earns it.","In lists where people save many items in a row, keep the dots this small and short, or drop them."],
  timing:"Pop --dur-slow --ease-spring, dots --dur-slower --ease-out",
  a11y:"Non-essential motion. Under reduced motion there is no pop and no dots, and aria-pressed carries the state.",
  demo:`<div class="row"><button class="mi-like" id="d-like" aria-pressed="false" aria-label="Save to watchlist"><i style="--a:0deg"></i><i style="--a:50deg"></i><i style="--a:95deg"></i><i style="--a:140deg"></i><i style="--a:185deg"></i><i style="--a:230deg"></i><i style="--a:275deg"></i><i style="--a:320deg"></i><svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg></button><span class="num" id="d-likec">38 lenders watching</span></div>`,
  css:`.mi-like{position:relative;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;background:none;cursor:pointer;color:var(--muted)}
.mi-like svg{position:relative;width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round}
.mi-like.is-on{color:var(--accent)}
.mi-like.is-on svg{fill:currentColor;animation:mi-pop var(--dur-slow) var(--ease-spring)}
@keyframes mi-pop{0%{transform:scale(.7)}100%{transform:scale(1)}}
.mi-like i{position:absolute;top:50%;left:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:currentColor;opacity:0;pointer-events:none}
.mi-like i:nth-child(even){width:4px;height:4px;margin:-2px;--d:-20px}
.mi-like.is-on i{animation:mi-burst var(--dur-slower) var(--ease-out)}
@keyframes mi-burst{0%{opacity:1;transform:rotate(var(--a)) translateY(-10px) scale(1)}55%{opacity:1}100%{opacity:0;transform:rotate(var(--a)) translateY(var(--d,-27px)) scale(.4)}}
@media (prefers-reduced-motion:reduce){.mi-like i{display:none}}`
},
{
  id:"badge-bump", cat:"Reactions and status", name:"Badge bump",
  use:"Unread counts on notifications, inbox, cart.",
  avoid:"Counts that change every second, where the bump turns into noise.",
  trigger:"The count goes up.",
  rules:["The badge grows briefly, then settles.","It bumps only when the count goes up.","Above 99, show 99+."],
  feedback:"The bump catches the eye without a sound or a banner.",
  edge:["When several items arrive at once, the badge bumps once.","When the count reaches 0, the badge fades out."],
  timing:"--dur-slow --ease-spring",
  a11y:"Non-essential motion. Under reduced motion there is no bump, and the label reads 'Notifications, 3 unread'.",
  demo:`<div class="row"><span class="bell" aria-label="Notifications"><svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0"/></svg><span class="mi-badge num" id="d-badge">2</span></span><button class="b" id="d-badgeb">New notification</button></div>`,
  css:`.mi-badge{position:absolute;top:-4px;right:-6px;min-width:20px;height:20px;padding:0 6px;border-radius:10px;background:var(--accent);color:#fff;font-size:12px;line-height:20px;text-align:center}
.mi-badge.is-bump{animation:mi-bump var(--dur-slow) var(--ease-spring)}
@keyframes mi-bump{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}`
},
{
  id:"transaction-status", cat:"Reactions and status", name:"Transaction status",
  use:"The screen after a money action, like withdraw, pay or disburse: pending, then success or failure.",
  avoid:"Actions that finish at once or move no money. Use the loading button or a toast.",
  trigger:"The person confirms a transaction.",
  rules:["Show success only after the server confirms. An honest pending state beats a fake progress bar.","Pending shows a calm spinning ring and plain text. After 8s the text says the transfer is still processing, that it is safe to leave, and links to history.","On success the circle draws, then the check, then the amount and reference fade up. No confetti or bounce.","Failure shows a still icon, a plain reason and Try again. Retrying reuses the same request key, so the money cannot move twice.","Focus moves to the result title when the result arrives. On mobile, pair it with a short haptic."],
  feedback:"The ring turns into a drawn check or a still warning icon. The title says what happened, and the reference number proves it.",
  edge:["If the app is closed while pending, show this status again when it reopens.","Success arrives after the person left: send a push notification and show a toast on their next visit.","Pending for hours, like over a bank holiday: say when the money will likely land.","A timeout is not a failure: check the status before offering Try again."],
  timing:"Circle --dur-slow --ease-out, then check --dur-base, then details --dur-base; ring --dur-spin",
  a11y:"Essential. Pending text sits in a polite live region and focus moves to the result title. Under reduced motion the icons appear without drawing and the ring turns slower.",
  demo:`<div class="col" id="d-txn"><div class="mi-txn" data-st="idle"><div class="mi-txn-i"><div class="mi-txn-o" role="radiogroup" aria-label="Demo outcome"><label class="opt"><input type="radio" name="d-txno" value="ok" checked> Bank confirms</label><label class="opt"><input type="radio" name="d-txno" value="fail"> Bank declines</label><label class="opt"><input type="radio" name="d-txno" value="slow"> Bank is slow</label></div><button class="b pri" id="d-txnb">Withdraw Rp 5.000.000</button></div><div class="mi-txn-r"><span class="mi-txn-ic"><i class="mi-txn-ring"></i><svg class="ok" viewBox="0 0 52 52" aria-hidden="true"><circle class="c" cx="26" cy="26" r="23"/><path class="k" d="M15 27l7 7 15-16"/></svg><svg class="no" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23"/><path d="M26 15v14M26 36v.01"/></svg></span><p class="mi-txn-t" id="d-txnt" tabindex="-1"></p><p class="msg" id="d-txns" role="status"></p><p class="msg mi-txn-f">The bank declined the transfer. Your money has not moved.</p><div class="mi-txn-d"><b class="big num">Rp 5.000.000</b><span class="k num">To BCA •••• 7890</span><span class="k num">Ref. TRX-0518-0042</span></div><div class="row mi-txn-a" id="d-txna"></div></div></div></div>`,
  css:`.mi-txn{width:100%}
.mi-txn-i{display:flex;flex-direction:column;align-items:flex-start;gap:10px}
.mi-txn-o{display:flex;flex-direction:column;gap:2px}
.mi-txn-r{display:none;flex-direction:column;align-items:center;gap:8px;text-align:center}
.mi-txn:not([data-st=idle]) .mi-txn-i{display:none}
.mi-txn:not([data-st=idle]) .mi-txn-r{display:flex}
.mi-txn-ic{position:relative;width:52px;height:52px}
.mi-txn-ic>*{position:absolute;inset:0;width:52px;height:52px;visibility:hidden}
.mi-txn-ring{border:3px solid var(--well);border-top-color:var(--ink);border-radius:50%}
.mi-txn[data-st=busy] .mi-txn-ring{visibility:visible;animation:mi-rot var(--dur-spin) linear infinite}
@keyframes mi-rot{to{transform:rotate(360deg)}}
.mi-txn-ic svg{fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.mi-txn[data-st=ok] .mi-txn-ic .ok,.mi-txn[data-st=fail] .mi-txn-ic .no{visibility:visible}
.mi-txn-ic .ok{stroke:var(--ok)}
.mi-txn-ic .no{stroke:var(--err)}
.mi-txn-ic .c{stroke-dasharray:145;stroke-dashoffset:145;transform:rotate(-90deg);transform-box:fill-box;transform-origin:center}
.mi-txn-ic .k{stroke-dasharray:32;stroke-dashoffset:32}
.mi-txn[data-st=ok] .mi-txn-ic .c{stroke-dashoffset:0;transition:stroke-dashoffset var(--dur-slow) var(--ease-out)}
.mi-txn[data-st=ok] .mi-txn-ic .k{stroke-dashoffset:0;transition:stroke-dashoffset var(--dur-base) var(--ease-out) var(--dur-slow)}
.mi-txn-t{margin:0;font-size:17px;font-weight:500;line-height:1.3}
.mi-txn-t:focus{outline:none}
.mi-txn .msg:empty,.mi-txn-a:empty{display:none}
.mi-txn-f,.mi-txn-d{display:none}
.mi-txn[data-st=fail] .mi-txn-f{display:block}
.mi-txn[data-st=ok] .mi-txn-d{display:flex;flex-direction:column;align-items:center;gap:2px;animation:mi-txn-up var(--dur-base) var(--ease-out) calc(var(--dur-slow) + var(--dur-fast)) backwards}
.mi-txn-d .big{line-height:1.2}
.mi-txn-d .k{line-height:1.4}
.mi-txn-a{justify-content:center}
@keyframes mi-txn-up{from{opacity:0;transform:translateY(4px)}}`
},
{
  id:"status-chip", cat:"Reactions and status", name:"Status change chip",
  use:"An item's status changing while people look at it: a loan going from Funding to Funded to Repaid, a KYC check, a payout.",
  avoid:"Statuses on a list that just loaded; only animate changes that happen while the screen is open. The result of the person's own action belongs on the button or in a toast.",
  trigger:"A new status arrives from the server or a live update.",
  rules:["The old label slides up and out while the new one slides in from below, so the change is noticed without a jump.","The chip's color and width change smoothly to fit the new label.","Every status has a label, a color and a dot, so it never depends on color alone.","One soft pulse around the chip marks a change that came from outside. No pulse when the list first loads.","If several updates arrive at once, show only the latest; don't play every step in a row."],
  feedback:"The label rolls to the new status, the color shifts, and a single ring pulses around the chip.",
  edge:["A status that goes backwards (Funded back to Funding after a cancelled investment) uses the same motion and explains why in the row.","Rows off screen update without animation; nobody is there to see it.","Late or failed statuses also show elsewhere, in a banner or notification, because one chip in a long list is easy to miss."],
  timing:"Label roll, color and width --dur-base --ease-move; pulse --dur-slower --ease-out",
  a11y:"Essential: the label carries the status. For the item people are looking at, a polite live region says 'Loan LN-1042 is now Funded'. Under reduced motion the label and color change in place, without the roll or the pulse.",
  demo:`<div class="col wide"><div class="mi-chiprow"><div><b>LN-1042 · CV Maju Jaya</b><span class="k">Rp 50.000.000 · 12 months</span></div><span class="mi-chip" id="d-chip" data-st="funding"><i></i><span class="mi-chip-t"><span>Funding</span></span></span></div><button class="b" id="d-chipb" type="button">Simulate server update</button><span class="mi-sr" id="d-chipl" role="status"></span></div>`,
  css:`.mi-chiprow{display:flex;align-items:center;justify-content:space-between;gap:12px;align-self:stretch;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--panel)}
.mi-chiprow>div{display:flex;flex-direction:column;font-size:14px}
.mi-chiprow b{font-weight:500}
.mi-chip{display:inline-flex;align-items:center;gap:6px;flex:none;height:28px;padding:0 10px;border-radius:14px;background:var(--well);color:var(--muted);font-size:13px;font-weight:500;white-space:nowrap;overflow:hidden;transition:background-color var(--dur-base) var(--ease-move),color var(--dur-base) var(--ease-move),width var(--dur-base) var(--ease-move)}
.mi-chip i{width:6px;height:6px;flex:none;border-radius:50%;background:currentColor}
.mi-chip-t{position:relative;display:block;height:28px;line-height:28px;overflow:hidden}
.mi-chip-t span{display:block}
.mi-chip-t .is-out{position:absolute;left:0;top:0;animation:mi-chip-out var(--dur-base) var(--ease-move) forwards}
.mi-chip-t .is-in{animation:mi-chip-in var(--dur-base) var(--ease-move)}
@keyframes mi-chip-out{to{transform:translateY(-100%);opacity:0}}
@keyframes mi-chip-in{from{transform:translateY(100%);opacity:0}}
.mi-chip[data-st=funded]{background:var(--ok-bg);color:var(--ok)}
.mi-chip[data-st=repaying]{color:var(--ink)}
.mi-chip[data-st=late]{background:var(--err-bg);color:var(--err)}
.mi-chip[data-st=repaid]{background:var(--ink);color:var(--panel)}
.mi-chip.is-pulse{animation:mi-chip-pulse var(--dur-slower) var(--ease-out)}
@keyframes mi-chip-pulse{from{box-shadow:0 0 0 0 color-mix(in srgb,currentColor 45%,transparent)}to{box-shadow:0 0 0 8px transparent}}
@media (prefers-reduced-motion:reduce){.mi-chip-t .is-out{display:none}.mi-chip-t .is-in,.mi-chip.is-pulse{animation:none}}`
},
{
  id:"auto-save", cat:"Reactions and status", name:"Auto-save indicator",
  use:"Drafts and settings that save without a button: loan application drafts, notes on a borrower, profile fields.",
  avoid:"Anything that moves money or sends something to someone; those need an explicit button. Forms where a half-finished state would be wrong to keep.",
  trigger:"People stop typing for about a second, or leave the field.",
  rules:["Save 1s after typing stops and when people leave the field.","The status goes Saving…, then Saved with a check, and after 2s settles into a quiet 'Saved at 14:02'.","Show Saving… only if the save takes longer than about 300ms, so fast saves don't flicker.","Typing is never blocked while a save runs. Changes made during a save trigger one more save after it.","A failed save says so in place, keeps the text on the device and offers Retry. It also retries on its own when the connection comes back."],
  feedback:"A small status line next to the field: a spinner and Saving…, a check and Saved, then a timestamp.",
  edge:["Leaving the page with unsaved changes asks first.","Two tabs editing the same draft: the later save wins and the other tab says it is out of date.","When offline, say 'Saved on this device', never 'Saved'."],
  timing:"Status swap --dur-fast --ease-out; check draws --dur-base --ease-out; settles after 2s",
  a11y:"Essential. Saved and errors go to a polite live region; Saving… does not, so screen readers are not chatty. Under reduced motion the check appears without drawing.",
  demo:`<div class="col wide"><div class="row sb"><label class="lab" for="d-as">Loan purpose</label><span class="mi-save" id="d-ass" data-st="idle"><span class="mi-save-ic"><i class="mi-spin"></i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><span class="mi-save-t" id="d-ast">All changes saved</span></span></div><textarea class="in mi-as-f" id="d-as" rows="3">Working capital for 3 new delivery vans before Lebaran.</textarea><label class="opt"><input type="checkbox" id="d-asx"> Simulate no connection</label><span class="mi-sr" id="d-asl" role="status"></span></div>`,
  css:`.mi-as-f{height:auto;padding:10px 12px;line-height:1.45;resize:vertical}
.mi-save{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--muted);white-space:nowrap}
.mi-save[data-st=saved]{color:var(--ink)}
.mi-save[data-st=err]{color:var(--err)}
.mi-save-ic{display:inline-grid;place-items:center;width:14px;height:14px}
.mi-save-ic>*{grid-area:1/1;opacity:0;transition:opacity var(--dur-fast) var(--ease-out)}
.mi-save .mi-spin{width:12px;height:12px;border-width:1.5px}
.mi-save svg{width:14px;height:14px;fill:none;stroke:var(--ok);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:22;stroke-dashoffset:22}
.mi-save[data-st=saving] .mi-spin{opacity:1}
.mi-save[data-st=saved] svg{opacity:1;stroke-dashoffset:0;transition:opacity var(--dur-fast) var(--ease-out),stroke-dashoffset var(--dur-base) var(--ease-out)}
.mi-save-t{display:inline-block}
.mi-save-t.is-in{animation:mi-save-in var(--dur-fast) var(--ease-out)}
@keyframes mi-save-in{from{opacity:0;transform:translateY(3px)}}
.mi-spin{display:inline-block;width:14px;height:14px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:mi-rot var(--dur-spin) linear infinite}
@keyframes mi-rot{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.mi-save svg{stroke-dashoffset:0}.mi-save-t.is-in{animation:none}}`
},
{
  id:"pull-to-refresh", cat:"Gestures", name:"Pull to refresh",
  use:"Mobile feeds and lists where new items arrive: transactions, notifications, loan marketplace. Apps have no browser refresh button.",
  avoid:"Desktop web, screens without a list at the top, and data that already updates live. Never the only way to refresh.",
  trigger:"Dragging down while the list is scrolled to the very top.",
  rules:["It starts only when the list is at the very top. Anywhere else it is a normal scroll.","Content follows the finger at half speed and stops at 96px.","The arrow turns with the pull and switches to the accent color at the 64px threshold.","Released past the threshold, the indicator stays and spins until data returns. Released before it, everything springs back.","New items fade in at the top and the status reads 'Updated just now'."],
  feedback:"Pull distance, arrow rotation and the color change tell people how far is enough before they let go.",
  edge:["If the refresh fails, spring back, keep the old data, and say 'Couldn't refresh. Pull to try again.'","Pulling again while refreshing does nothing.","Mobile browsers have their own pull to refresh: set overscroll-behavior-y:contain on the list.","Fast responses still show the spinner for at least 400ms so the gesture feels answered."],
  timing:"No easing while pulling; spring back --dur-slow --ease-out; spinner --dur-spin",
  a11y:"A gesture alone is not accessible: keep a Refresh button or auto-refresh. aria-busy on the list while loading.",
  demo:`<div class="col"><div class="mi-ptr phone" id="d-ptr"><div class="mi-ptr-ind" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/></svg></div><div class="mi-ptr-list list" id="d-ptrl" aria-busy="false"></div></div><div class="row sb"><span class="msg" id="d-ptrs" role="status">Pull down · updated 5 min ago</span><button class="lnk" id="d-ptrb">Refresh</button></div></div>`,
  css:`.mi-ptr{position:relative;overflow-y:auto;overscroll-behavior-y:contain}
.mi-ptr-list{transition:transform var(--dur-slow) var(--ease-out)}
.mi-ptr-ind{position:absolute;top:0;left:50%;width:36px;height:36px;display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;background:var(--panel);opacity:0;transform:translate(-50%,-44px);transition:transform var(--dur-slow) var(--ease-out),opacity var(--dur-slow) var(--ease-out)}
.mi-ptr-ind svg{width:18px;height:18px;fill:none;stroke:var(--muted);stroke-width:2;stroke-linecap:round}
.mi-ptr-ind.is-ready svg,.mi-ptr-ind.is-busy svg{stroke:var(--accent)}
.mi-ptr-ind.is-busy svg{animation:mi-rot var(--dur-spin) linear infinite}
.mi-ptr.is-drag .mi-ptr-list,.mi-ptr.is-drag .mi-ptr-ind{transition:none}
.mi-ptr-new{animation:mi-fade var(--dur-base) var(--ease-out)}
@keyframes mi-fade{from{opacity:0}}
@keyframes mi-rot{to{transform:rotate(360deg)}}`
},
{
  id:"drag-to-reorder", cat:"Gestures", name:"Drag to reorder",
  use:"Lists people order themselves: task queues, watchlists, saved bank accounts, dashboard widgets.",
  avoid:"Lists ordered by data, like date, amount or risk, where a sort menu works better. Also avoid it in long lists without search.",
  trigger:"Pressing and dragging the grip handle.",
  rules:["On touch only the grip starts a drag, so the rest of the row still scrolls the list.","The held row lifts (scale 1.02 and a shadow) and follows the pointer with no easing.","Other rows slide aside to open the gap where it will land.","On release the row settles into the gap and the new order saves.","Keyboard: focus the grip and use the arrow keys to move one place."],
  feedback:"The lift says 'you are holding it'; the moving gap says 'it will land here'.",
  edge:["Dragging near the top or bottom of a scrolling list auto-scrolls it.","If saving fails, the row slides back to its old place with a message.","If the row is dropped outside the list, cancel and return it to where it started.","When rows have different heights, shift each one by its own height."],
  timing:"Lift --dur-fast; neighbors --dur-base --ease-move; settle --dur-base --ease-out",
  a11y:"Dragging needs a non-drag alternative (WCAG 2.5.7): arrow keys or Move up/Move down in a menu. Announce the new position.",
  demo:`<div class="col"><ol class="mi-sort" id="d-ro"></ol><p class="msg" id="d-ros" role="status">Drag a row by its grip, or focus the grip and press the arrow keys.</p></div>`,
  css:`.mi-sort{display:flex;flex-direction:column;gap:8px;width:min(320px,100%);margin:0;padding:0;list-style:none}
.mi-sort li{display:grid;grid-template-columns:20px minmax(0,1fr) 36px;align-items:center;gap:8px;height:48px;padding:0 4px 0 12px;border:1px solid var(--line);border-radius:10px;background:var(--panel);transition:transform var(--dur-base) var(--ease-move)}
.mi-sort li.is-lift{position:relative;z-index:2;box-shadow:0 8px 24px rgba(10,12,14,.18);transition:box-shadow var(--dur-fast) var(--ease-out)}
.mi-sort li.is-settle{box-shadow:none;transition:transform var(--dur-base) var(--ease-out),box-shadow var(--dur-base) var(--ease-out)}
.mi-sort.no-tr li{transition:none}
.mi-grip{width:36px;height:40px;display:grid;place-items:center;border:0;border-radius:6px;background:none;color:var(--muted);cursor:grab;touch-action:none}
.mi-grip:focus-visible{outline:2px solid var(--accent)}`
},
{
  id:"swipe-actions", cat:"Gestures", name:"Swipe to reveal actions",
  use:"One quick action on mobile list rows: archive a notification, mark as read, remove from watchlist.",
  avoid:"Using it as the only way to an action, for anything that moves money, or on desktop.",
  trigger:"Swiping a row to the left.",
  rules:["The row follows the finger sideways; vertical movement scrolls the list instead.","Released past half the action width, it snaps open; before that, it snaps closed.","One row open at a time; touching another row closes it.","Tapping the action collapses the row and offers Undo."],
  feedback:"The action appears behind the row as it slides, so people see what they are about to do.",
  edge:["Pulling past the action gets heavier, so the empty space behind the row never shows.","If the action fails, the row slides back and a toast explains why.","Right-to-left languages swipe the other way."],
  timing:"No easing while dragging; snap --dur-base --ease-out; collapse --dur-base --ease-in",
  a11y:"Every swipe action must also work without a swipe: a menu, long press or the detail screen. Focusing the action reveals it.",
  demo:`<div class="col"><div class="list" id="d-swp"></div><p class="msg" id="d-swps" role="status">Swipe a row left. With a mouse, drag it.</p></div>`,
  css:`.mi-swipe{display:grid;grid-template-rows:1fr;transition:grid-template-rows var(--dur-base) var(--ease-in),opacity var(--dur-base) var(--ease-in)}
.mi-swipe>div{position:relative;min-height:0;overflow:hidden;border-radius:10px}
.mi-swipe .act{position:absolute;top:0;right:0;bottom:0;width:88px;border:0;background:var(--ink);color:var(--panel);font:inherit;font-size:14px;cursor:pointer}
.mi-swipe .fg{position:relative;display:flex;flex-direction:column;gap:2px;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--panel);touch-action:pan-y;user-select:none;cursor:grab;transition:transform var(--dur-base) var(--ease-out)}
.mi-swipe .fg.is-drag{transition:none}
.mi-swipe.is-gone{grid-template-rows:0fr;opacity:0}`
}
];

/* L: optional labels in another language, and tc translates the category name. */
function specMd(p, L, tc){
  L = L || { cat: "Category", use: "Use for", avoid: "Avoid", trigger: "Trigger", feedback: "Feedback", timing: "Timing", a11y: "Accessibility", rules: "Rules", edge: "Edge cases" };
  return `### ${p.name}

- **${L.cat}:** ${tc ? tc(p.cat) : p.cat}
- **${L.use}:** ${p.use}
- **${L.avoid}:** ${p.avoid}
- **${L.trigger}:** ${p.trigger}
- **${L.feedback}:** ${p.feedback}
- **${L.timing}:** \`${p.timing}\`
- **${L.a11y}:** ${p.a11y}

**${L.rules}**

${p.rules.map((r,i)=>(i+1)+". "+r).join("\n")}

**${L.edge}**

${p.edge.map(r=>"- "+r).join("\n")}`;
}

/* Expands the compact one-line CSS in each pattern for display and copying. */
function prettyCss(css) {
  let out = "", depth = 0, buf = "";
  const pad = () => "  ".repeat(depth), flush = () => { const t = buf.trim(); buf = ""; return t; };
  const decl = t => t.replace(/^([-\w]+):\s*/, "$1: ");
  for (const ch of css) {
    if (ch === "{") { out += pad() + flush() + " {\n"; depth++; }
    else if (ch === ";") out += pad() + decl(flush()) + ";\n";
    else if (ch === "}") { const t = flush(); if (t) out += pad() + decl(t) + ";\n"; depth = Math.max(0, depth - 1); out += pad() + "}\n"; }
    else if (ch === "\n" && depth === 0) flush();
    else buf += ch;
  }
  return (out + flush()).trim();
}

if (typeof module !== "undefined") module.exports = { TOKENS_CSS, RULES, PATTERNS, specMd, prettyCss };
