# Micro-interaction library

Small UI moments, like a button reacting when tapped or a bar sliding in instead of popping up, each with a live demo, a written spec and copy-paste CSS.

I built this as my own reference as a product manager, but feel free to browse and use anything here :) I've worked in fintech for years, so you'll see a lot of money examples, like loans, top-ups and bank transfers.

**[Open the live demo](https://andricuno.github.io/micro-interactions-library/)**

The live demo opens in Bahasa Indonesia. Tap EN at the top, or add `?lang=en` to the link, to read it in English.

Most micro-interaction collections give you the animation. This one also gives you the rules behind it: when to use it, when not to, what triggers it, what happens on a slow network or a double tap, and how it behaves for people who turn motion off. That makes it useful for product managers and designers writing specs, not only for engineers writing CSS.

## What's inside

| Interaction | Category | What it is for |
| --- | --- | --- |
| [Button press](interactions/button-press/) | Press, hover and focus | Any tappable element: buttons, cards, list rows, icon buttons. |
| [Hover lift](interactions/hover-lift/) | Press, hover and focus | Clickable cards and rows on desktop, so people know the whole block is a target. |
| [Table row hover and select](interactions/table-row/) | Press, hover and focus | Tables where clicking a row opens or selects it: loan lists, transactions, lender portfolios. |
| [Filter option highlight](interactions/filter-option/) | Press, hover and focus | Picking filter values from a fixed list: loan grade, tenor, status, bank. |
| [Focus ring](interactions/focus-ring/) | Press, hover and focus | Every element people can reach with Tab: buttons, links, fields, chips, cards. |
| [Loading to success button](interactions/loading-button/) | Buttons and actions | Any action that waits on a server: pay, disburse, submit, top up. |
| [Copy to clipboard](interactions/copy-to-clipboard/) | Buttons and actions | Virtual account numbers, referral codes, transaction IDs, API keys. |
| [Show and hide balance](interactions/balance-hide/) | Buttons and actions | Amounts people may not want others to see over their shoulder: wallet balance, total funded, outstanding loan. |
| [Play to pause icon morph](interactions/play-pause/) | Buttons and actions | Media and timers people start and stop: audio lessons, video, a recording, a countdown. |
| [Toggle switch](interactions/toggle-switch/) | Selection | Settings that take effect immediately: auto-invest, notifications, biometric login. |
| [Checkbox draw](interactions/checkbox/) | Selection | Consent, agreeing to terms, and lists where people pick several items. |
| [Segmented control](interactions/segmented-control/) | Selection | Switching views of the same data: 1M / 3M / 1Y, Active / Repaid, list / grid. |
| [Range slider with value bubble](interactions/range-slider/) | Selection | Loan amount, tenor or auto-invest budget, where the feel matters more than the exact number. |
| [Stepper with hold to repeat](interactions/stepper/) | Selection | Small whole numbers people nudge up or down: tenor in months, loan units. |
| [Toast slide-in](interactions/toast/) | Enter and exit | Confirming a low-risk action that just happened: saved, copied, sent. |
| [Bottom sheet](interactions/bottom-sheet/) | Enter and exit | Picking from a short list on mobile: bank, tenor, payment method. |
| [Dropdown menu](interactions/dropdown-menu/) | Enter and exit | Sort, filter and 'more' (⋯) menus attached to a button. |
| [Add button that morphs into a menu](interactions/add-menu/) | Enter and exit | A + button that offers a few kinds of new item: a page, a file, a link. |
| [Accordion expand](interactions/accordion/) | Enter and exit | FAQs, fee breakdowns, optional detail under a summary. |
| [Confirmation dialog](interactions/confirmation-dialog/) | Enter and exit | Destructive or costly actions: cancel funding, withdraw all, delete account. |
| [Info tooltip](interactions/info-tooltip/) | Enter and exit | Short explanations next to terms and numbers: platform fee, effective rate, loan grade. |
| [Traveling tooltip](interactions/tooltip-group/) | Enter and exit | A row of icon buttons on desktop where people compare several names in a row: a toolbar, table actions, a text editor. |
| [Photo zoom](interactions/photo-zoom/) | Enter and exit | Small photos people need to check up close: a transfer proof, a KTP photo, a picture of the goods. |
| [Blurred page slide](interactions/page-slide/) | Enter and exit | Going one level deeper and back: a loan list to a loan, a transaction to its receipt, settings to one setting. |
| [Inline validation](interactions/inline-validation/) | Forms | Fields with a format rule: NIK, phone, email, account number. |
| [Floating label](interactions/floating-label/) | Forms | Dense forms where space is tight but labels must stay visible. |
| [Validate when typing stops](interactions/validate-on-pause/) | Forms | Checks people want before moving on: bank account name lookup, referral code, NIK already registered. |
| [OTP code input](interactions/otp-input/) | Forms | One-time codes from SMS, WhatsApp or email: login, transaction approval, changing a bank account. |
| [Amount input formatting](interactions/amount-input/) | Forms | Any Rupiah amount people type: top up, funding, withdrawal, loan amount. |
| [Show and hide password](interactions/password-toggle/) | Forms | Password fields people type blind and want to check: sign up, login, changing a password. |
| [Character counter](interactions/char-counter/) | Forms | Fields with a length limit people are likely to hit: transfer notes, bank remarks, loan purpose. |
| [PIN pad](interactions/pin-pad/) | Forms | PINs people chose themselves to approve money actions: payments, withdrawals, unlocking the app. |
| [Skeleton loader](interactions/skeleton-loader/) | Loading and progress | Lists, cards and dashboards that take more than about 300ms to load. |
| [Progress bar](interactions/progress-bar/) | Loading and progress | Uploads, processes with several steps, and anything with a known percentage. |
| [Step progress](interactions/step-progress/) | Loading and progress | Flows with three or more named steps: KYC, loan application, adding a bank account. |
| [Number count-up](interactions/number-count-up/) | Loading and progress | A balance or total changing because of something that just happened: repayment received, top-up done. |
| [Inline retry](interactions/inline-retry/) | Loading and progress | One section that failed to load while the rest of the page worked: recent repayments, a chart, documents. |
| [Save to watchlist](interactions/save-to-watchlist/) | Reactions and status | Bookmark, favorite, watchlist and like buttons. |
| [Badge bump](interactions/badge-bump/) | Reactions and status | Unread counts on notifications, inbox, cart. |
| [Transaction status](interactions/transaction-status/) | Reactions and status | The screen after a money action, like withdraw, pay or disburse: pending, then success or failure. |
| [Status change chip](interactions/status-chip/) | Reactions and status | A loan, KYC check or payout changing status while people look at it. |
| [Auto-save indicator](interactions/auto-save/) | Reactions and status | Drafts and settings that save without a button: application drafts, notes, profile fields. |
| [Pull to refresh](interactions/pull-to-refresh/) | Gestures | Mobile feeds and lists where new items arrive: transactions, notifications, loan marketplace. Apps have no browser refresh button. |
| [Drag to reorder](interactions/drag-to-reorder/) | Gestures | Lists people order themselves: task queues, watchlists, saved bank accounts, dashboard widgets. |
| [Swipe to reveal actions](interactions/swipe-actions/) | Gestures | One quick action on mobile list rows: archive a notification, mark as read, remove from watchlist. |

## Text effects

[`text-effects/`](https://andricuno.github.io/micro-interactions-library/text-effects/) is a second page with 28 text animations you see in videos: scramble, typewriter, blur in, karaoke captions, split-flap, glitch and more. Each one loops on its own. With it you get its name, the other names people search for, an English prompt to paste into an AI or video tool, and its CSS or JS. The JS effects export `draw(el, text, t)`, which paints the frame at time `t`, so you can drive them from any clock, including a Remotion frame. Effects live in `text-effects/effects.js`.

## How to use it

1. **Add the tokens.** Link [`tokens.css`](tokens.css) once in your project. It holds every duration and easing curve, plus color variables you should map to your own design system.
2. **Pick a pattern.** Open its folder in [`interactions/`](interactions/). Each folder has:
   - `style.css`: the pattern's CSS, reading only from the tokens
   - `script.js`: the behavior, if the pattern needs any (plain JavaScript)
   - `index.html`: a standalone demo with the markup
   - `README.md`: the full spec
3. **Copy the spec into your PRD.** On the live demo, every card has a *Copy spec* button that gives you the spec as markdown.

You don't need a framework, a build step or any other dependency to use it.

## Motion tokens

| Token | Value | Used for |
| --- | --- | --- |
| `--dur-instant` | 100ms | Press feedback, hover color |
| `--dur-fast` | 150ms | Hover, small menus, label moves |
| `--dur-base` | 220ms | Toggles, checkboxes, tabs, exits |
| `--dur-slow` | 300ms | Toasts, sheets, dialogs entering |
| `--dur-slower` | 450ms | Large panels, page-level moves |
| `--dur-spin` | 700ms | One spinner rotation |
| `--dur-count` | 600ms | Number count-up |
| `--ease-out` | `cubic-bezier(.2,.8,.2,1)` | Things entering |
| `--ease-in` | `cubic-bezier(.4,0,1,1)` | Things leaving |
| `--ease-move` | `cubic-bezier(.4,0,.2,1)` | Things moving on screen |
| `--ease-spring` | `cubic-bezier(.34,1.56,.64,1)` | Playful reactions only |

## The eight rules

1. **Every animation answers a question.** Good motion tells people what just happened, where something went, or that the app is still working. If you could remove an animation and lose nothing, remove it.
2. **Exit faster than enter.** People are waiting for what comes in, but they've already moved on from what goes out. So entering uses ease-out at the full duration, while leaving uses ease-in at about 70% of it.
3. **Distance sets duration.** The further something travels, the longer it takes. A button press lasts 0.1 seconds (100ms), quicker than a blink, while a sheet crossing the screen takes 0.3 seconds. Nothing goes past half a second, except the spinner loop and the number count-up.
4. **Frequency shortens it.** Something people see 50 times a day gets the shortest, quietest version, because what feels delightful the first time gets tiring by the tenth.
5. **Never block input.** People should be able to keep tapping while things move. Only lock a button when a second tap would send the same thing twice, like a payment.
6. **Respect reduced motion.** Some people turn off motion on their phone because it makes them dizzy or distracts them. For them, keep the feedback (color, text and icons) but drop the movement, bounce and shake. In each spec, Essential means the feedback must stay when motion is off.
7. **Truth before delight.** Never show success until the server confirms it, especially with money. A success that later turns into a failure hurts trust far more than a short wait.
8. **Gestures always have a fallback.** Pull, drag and swipe are shortcuts that not everyone can use or even knows about. So each one needs a button, key or menu that does the same thing.

## Project structure

```
index.html            gallery page (the live demo)
tokens.css            motion and color tokens
assets/
  patterns.js         every pattern: spec, markup and CSS (the source of truth)
  demos.js            demo behavior for each pattern
  base.css, site.css  page styles
  app.js              gallery logic
  id.js               Bahasa Indonesia text for the gallery
  i18n.js             language switch (Bahasa by default, ?lang=en for English)
interactions/<name>/  one self-contained folder per pattern (generated)
text-effects/         text effects page (effects.js holds every effect)
scripts/build.js      regenerates interactions/ and tokens.css
```

## Editing or adding a pattern

Edit `assets/patterns.js` (and `assets/demos.js` if it needs JavaScript), then run:

```bash
node scripts/build.js
```

That rewrites `tokens.css` and every folder in `interactions/`. The gallery page reads `patterns.js` directly, so it updates without a build.

Suggestions and pull requests are welcome. A new pattern needs all the spec fields, not only the animation.

## Sources and credits

- Dan Saffer, *Microinteractions* (O'Reilly), for the trigger, rules and feedback structure that every spec follows
- Nielsen Norman Group articles on animation duration and purpose in UX
- WCAG 2.2 success criteria 2.5.1 Pointer Gestures and 2.5.7 Dragging Movements, for the gesture fallbacks
- Text effect names follow the terms used in [Adobe After Effects](https://helpx.adobe.com/after-effects/using/animating-text.html), [Remotion](https://www.remotion.dev/docs/text-highlights) and [Motion](https://motion.dev/docs/text-animation)
- Inspired by [silvvrodriguez/micro-interactions-library](https://github.com/silvvrodriguez/micro-interactions-library)

Names, amounts and account numbers in the demos are sample data.

## License

[MIT](LICENSE) © 2026 Andricuno
