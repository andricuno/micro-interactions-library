/* Text effects. One entry per effect.
   split: how the sample text is cut before the CSS runs ("chars", "words", "mask" or none).
   CSS effects loop on their own. JS effects export draw(el, text, t): it paints the frame at time t
   (ms into the loop), so the page can pause it, and you can drive it from any clock (Remotion's
   frame, a video timeline, requestAnimationFrame). still is the t shown when motion is off. */
const SPRING = "linear(0,0.085,0.287,0.536,0.777,0.974,1.111,1.185,1.205,1.186,1.144,1.093,1.044,1.004,0.976,0.962,0.958,0.962,0.971,0.981,0.992,1,1.005,1.008,1)";

const CATS = {
  enter: { en: "Enter", id: "Muncul" },
  swap: { en: "Swap", id: "Berganti" },
  stress: { en: "Emphasis", id: "Menyorot" },
  loop: { en: "Loop", id: "Terus bergerak" }
};

const EFFECTS = [
/* ---------- Enter ---------- */
{ id: "blur-in", name: "Blur in", cat: "enter", aka: "Focus in, defocus reveal", split: "words",
  EN: { d: "Words come into focus from a soft blur.", u: "Calm or emotional openings where the words should settle in slowly.", text: "Slowly coming into focus" },
  ID: { d: "Kata muncul dari buram sampai tajam.", u: "Pembuka yang tenang atau emosional saat kata perlu masuk pelan-pelan.", text: "Pelan-pelan jadi jelas" },
  prompt: "Blur-in text: each word fades in from a 14 px blur and 106% scale to sharp, staggered 120 ms per word, ease-out.",
  css: `.te-blur-in .w{display:inline-block;animation:te-blur 4.2s cubic-bezier(.2,.8,.2,1) infinite both;animation-delay:calc(var(--i) * 120ms)}
@keyframes te-blur{
  0%{opacity:0;filter:blur(14px);transform:scale(1.06)}
  24%,84%{opacity:1;filter:blur(0);transform:none}
  100%{opacity:0;filter:blur(8px)}
}` },

{ id: "mask-reveal", name: "Mask reveal", cat: "enter", aka: "Line reveal, slide up reveal", split: "mask",
  EN: { d: "Words slide up from behind an invisible line.", u: "Clean, premium-looking titles and section headings in brand or product videos.", text: "Rising from\nbehind the line" },
  ID: { d: "Kata naik dari balik garis yang tidak kelihatan.", u: "Judul dan pembatas bagian yang rapi dan terkesan mahal di video brand atau produk.", text: "Naik dari\nbalik garis" },
  prompt: "Mask reveal: each word slides up from behind a hidden baseline mask with a smooth ease-out, staggered 90 ms per word, then slides out upward.",
  css: `.te-mask-reveal .m{display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:.1em;margin-bottom:-.1em}
.te-mask-reveal .w{display:inline-block;animation:te-mask 4.2s infinite both;animation-delay:calc(var(--i) * 90ms)}
/* words stay hidden for the last 14%, so the last word is out before the first comes back */
@keyframes te-mask{
  0%{transform:translateY(110%);animation-timing-function:cubic-bezier(.16,1,.3,1)}
  26%{transform:none}
  76%{transform:none;animation-timing-function:cubic-bezier(.7,0,.84,0)}
  86%,100%{transform:translateY(-110%)}
}` },

{ id: "stagger-rise", name: "Stagger rise", cat: "enter", aka: "Split text, letter fade up, stagger in", split: "chars",
  EN: { d: "Letters rise and fade in one after another.", u: "Friendly titles and subtitles that should enter softly but still feel alive.", text: "One by one" },
  ID: { d: "Huruf naik dan muncul bergiliran dengan jeda kecil.", u: "Judul dan subjudul yang ramah saat teks perlu masuk lembut tapi tetap hidup.", text: "Satu per satu" },
  prompt: "Staggered letter rise: split the text into letters, each fades in while moving up 0.5 em, 40 ms apart, ease-out, then they float up and fade out.",
  css: `.te-stagger-rise .l{display:inline-block;white-space:pre;animation:te-rise 3.8s cubic-bezier(.2,.8,.2,1) infinite both;animation-delay:calc(var(--i) * 40ms)}
@keyframes te-rise{
  0%{opacity:0;transform:translateY(.5em)}
  20%,84%{opacity:1;transform:none}
  100%{opacity:0;transform:translateY(-.3em)}
}` },

{ id: "spring-pop", name: "Spring pop", cat: "enter", aka: "Bounce in, pop in, elastic", split: "chars",
  EN: { d: "Letters pop in small and bounce to full size.", u: "Fun reactions, wins and short exclamations that should feel playful.", text: "Nice one!" },
  ID: { d: "Huruf muncul kecil lalu memantul ke ukuran aslinya.", u: "Reaksi seru, momen menang dan seruan pendek yang perlu terasa main-main.", text: "Mantap!" },
  prompt: "Spring pop-in: each letter scales up from 30% with a bouncy spring overshoot (about 15%) and settles, staggered 55 ms per letter.",
  css: `.te-spring-pop .l{display:inline-block;white-space:pre;animation:te-pop 3.6s infinite both;animation-delay:calc(var(--i) * 55ms)}
@keyframes te-pop{
  0%{opacity:0;transform:translateY(.3em) scale(.3);animation-timing-function:${SPRING}}
  34%{opacity:1;transform:none}
  86%{opacity:1;transform:none;animation-timing-function:cubic-bezier(.4,0,1,1)}
  96%,100%{opacity:0;transform:scale(.6)}
}` },

{ id: "typewriter", name: "Typewriter", cat: "enter", aka: "Typing effect, type on", cycle: 4400, still: 2000,
  EN: { d: "Letters appear one by one as if someone is typing.", u: "Chat messages, search bars, notes and anything that should look typed live.", text: "Typing something…" },
  ID: { d: "Huruf muncul satu per satu seperti sedang diketik.", u: "Pesan chat, kolom pencarian, catatan dan apa pun yang harus terlihat sedang diketik.", text: "Lagi ngetik…" },
  prompt: "Typewriter effect: letters appear one at a time at about 70 ms each with a slightly uneven human rhythm and a blinking cursor, hold, then backspace quickly and loop.",
  css: `.te-typewriter{text-align:left}
.te-typewriter .rest{visibility:hidden}
.te-typewriter .cur{position:relative;animation:te-blink 1s steps(1) infinite}
.te-typewriter .cur::after{content:"";position:absolute;top:0;bottom:0;left:.04em;width:.08em;background:currentColor}
.te-typewriter .cur.on{animation:none}
@keyframes te-blink{50%{opacity:0}}`,
  setup(el, text) { el.innerHTML = '<span class="t"></span><span class="cur"></span><span class="rest"></span>'; el._k = -1; },
  draw(el, text, t) {
    // the untyped rest sits in the line, hidden, so the box size and line breaks never move
    // type 70 ms a letter with a small wobble, hold, then delete at 30 ms a letter
    const n = text.length, at = i => i * 70 + (i % 3) * 18;
    const typed = at(n), hold = typed + 1600, del = hold + n * 30;
    let k = t < typed ? [...Array(n)].findIndex((_, i) => at(i + 1) > t) : n;
    if (t > hold) k = Math.max(0, n - Math.ceil((t - hold) / 30));
    const on = t < typed || (t > hold && t < del);
    if (k === el._k && on === el._on) return;
    const [a, cur, rest] = el.children;
    if (k !== el._k) { a.textContent = text.slice(0, k); rest.textContent = text.slice(k); }
    if (on !== el._on) cur.classList.toggle("on", on);
    el._k = k; el._on = on;
  } },

{ id: "tracking", name: "Tracking expand", cat: "enter", aka: "Letter spacing, tracking out, cinematic title", split: "chars",
  EN: { d: "The space between letters slowly widens like a movie title.", u: "Movie-style titles, teasers and coming-soon cards that build anticipation.", text: "COMING SOON" },
  ID: { d: "Jarak antarhuruf melebar pelan seperti judul film.", u: "Judul ala film, teaser dan kartu segera tayang yang membangun rasa penasaran.", text: "SEGERA TAYANG" },
  prompt: "Tracking expand: an uppercase title fades in while its letter spacing slowly widens over 4 s at a steady pace, cinematic trailer style, then fades out.",
  css: `.te-tracking{white-space:nowrap;font-size:clamp(22px,2.8vw,34px)}
.te-tracking .l{display:inline-block;white-space:pre;transform:translateX(calc(var(--o) * .12em));animation:te-track 5s linear infinite both}
@keyframes te-track{
  0%{opacity:0;transform:translateX(calc(var(--o) * -.04em))}
  22%{opacity:1}
  80%{opacity:1;transform:translateX(calc(var(--o) * .12em))}
  100%{opacity:0;transform:translateX(calc(var(--o) * .15em))}
}` },

{ id: "word-pop", name: "Word by word", cat: "enter", aka: "Kinetic captions, one word at a time, word pop", split: "stack",
  EN: { d: "One word at a time pops onto the screen in the same spot.", u: "Voice-over captions on short videos so viewers follow each word as it is said.", text: "Don't|skip|this|video" },
  ID: { d: "Kata muncul satu per satu di titik yang sama.", u: "Teks suara di video pendek supaya penonton mengikuti setiap kata yang diucapkan.", text: "Jangan|skip|video|ini" },
  prompt: "Word-by-word kinetic captions: one big word at a time in the center, each pops in with a quick spring scale (60% to 100%) and is replaced by the next after 450 ms.",
  css: `.te-word-pop{display:inline-grid}
.te-word-pop .w:not(:last-child){opacity:0}
.te-word-pop .w{grid-area:1/1;animation:te-wpop 2.4s infinite both;animation-delay:calc(var(--i) * 450ms)}
.te-word-pop .w:nth-child(even){color:var(--laut,#1d6f9e)}
/* no motion: show the whole sentence on one line */
@media (prefers-reduced-motion:reduce){.te-word-pop{display:block}.te-word-pop .w:nth-child(n){display:inline-block;margin:0 .12em;opacity:1;animation:none}}
@keyframes te-wpop{
  0%{opacity:0;transform:scale(.6);animation-timing-function:${SPRING}}
  1%{opacity:1}
  10%{transform:none}
  18%{opacity:1}
  18.8%,100%{opacity:0}
}` },

{ id: "drop-bounce", name: "Drop bounce", cat: "enter", aka: "Gravity drop, bounce in from top, falling letters", split: "chars",
  EN: { d: "Letters fall from above and bounce twice before they settle.", u: "Playful titles for kids, games or casual content.", text: "Drop it" },
  ID: { d: "Huruf jatuh dari atas lalu memantul dua kali sebelum diam.", u: "Judul jenaka untuk konten anak, game atau konten santai.", text: "Jatuh!" },
  prompt: "Drop bounce: each letter falls from above the frame with gravity, hits the baseline and bounces twice (smaller each time), staggered 60 ms per letter.",
  css: `.te-drop-bounce .l{display:inline-block;white-space:pre;animation:te-drop 4.2s infinite both;animation-delay:calc(var(--i) * 60ms)}
/* letters are gone for the last 600 ms, so even the last one leaves before the first drops again */
@keyframes te-drop{
  0%{opacity:0;transform:translateY(-1.6em);animation-timing-function:cubic-bezier(.55,0,1,.45)}
  2%{opacity:1}
  11.4%{transform:none;animation-timing-function:cubic-bezier(0,.55,.45,1)}
  16.2%{transform:translateY(-.28em);animation-timing-function:cubic-bezier(.55,0,1,.45)}
  21%{transform:none;animation-timing-function:cubic-bezier(0,.55,.45,1)}
  23.8%{transform:translateY(-.07em);animation-timing-function:cubic-bezier(.55,0,1,.45)}
  26.7%,76%{opacity:1;transform:none}
  85.7%,100%{opacity:0;transform:translateY(.3em)}
}` },

{ id: "zoom-punch", name: "Zoom punch", cat: "enter", aka: "Impact text, slam in, scale down in", split: null,
  EN: { d: "Text slams in from huge to normal size with a small kick.", u: "Big announcements like a discount, a price or a reveal that must hit hard.", text: "50% OFF" },
  ID: { d: "Teks muncul sangat besar lalu menghantam ke ukuran normal.", u: "Pengumuman besar seperti diskon, harga atau kejutan yang harus terasa menghantam.", text: "DISKON 50%" },
  prompt: "Zoom punch: the title slams in from 260% scale and slightly blurred to 100% in 0.4 s with a small overshoot, then holds.",
  css: `.te-zoom-punch{animation:te-punch 3.4s infinite both}
@keyframes te-punch{
  0%{opacity:0;transform:scale(2.6);filter:blur(6px);animation-timing-function:cubic-bezier(.2,.9,.3,1.25)}
  12%{opacity:1;transform:none;filter:blur(0)}
  86%{opacity:1;transform:none;animation-timing-function:cubic-bezier(.4,0,1,1)}
  100%{opacity:0;transform:scale(.92)}
}` },

{ id: "flip-3d", name: "3D flip", cat: "enter", aka: "Flip in, rotate in, card flip letters", split: "chars",
  EN: { d: "Letters swing up from flat like cards turning over.", u: "Reveals and transitions where one idea turns over into the next.", text: "Flip it" },
  ID: { d: "Huruf yang rebah berayun berdiri seperti kartu yang dibalik.", u: "Momen membuka kejutan atau peralihan saat satu ide berbalik jadi ide berikutnya.", text: "Dibalik" },
  prompt: "3D flip-in: each letter rotates on the X axis from lying flat (-95°) to upright with perspective, staggered 50 ms, then flips away upward.",
  css: `.te-flip-3d{perspective:500px}
.te-flip-3d .l{display:inline-block;white-space:pre;transform-origin:50% 70%;backface-visibility:hidden;animation:te-flip 4s cubic-bezier(.2,.8,.2,1) infinite both;animation-delay:calc(var(--i) * 50ms)}
@keyframes te-flip{
  0%{opacity:0;transform:rotateX(-95deg)}
  22%,84%{opacity:1;transform:none}
  100%{opacity:0;transform:rotateX(90deg)}
}` },

{ id: "clip-wipe", name: "Clip wipe", cat: "enter", aka: "Wipe reveal, linear wipe, clip path reveal", split: null,
  EN: { d: "An invisible edge sweeps across and uncovers the text.", u: "Name tags at the bottom of the screen and labels that should appear neatly and fast.", text: "Wipe it on" },
  ID: { d: "Teks terbuka dari kiri ke kanan oleh tepi yang tidak kelihatan.", u: "Keterangan nama di bawah layar dan label yang perlu muncul rapi dan cepat.", text: "Sapu ke kanan" },
  prompt: "Clip wipe: the text is revealed by a hard vertical edge moving left to right in 0.75 s (clip-path), holds, then is wiped away to the right.",
  css: `.te-clip-wipe{animation:te-wipe 3.8s cubic-bezier(.65,0,.35,1) infinite both}
@keyframes te-wipe{
  0%{clip-path:inset(0 100% 0 0)}
  20%,82%{clip-path:inset(0 0 0 0)}
  100%{clip-path:inset(0 0 0 100%)}
}` },

{ id: "outline-draw", name: "Outline draw", cat: "enter", aka: "Stroke draw, line draw text, handwriting reveal", split: "svg",
  EN: { d: "The outline of each letter draws itself and then fills in.", u: "Handmade or creative-process content such as a logo being drawn.", text: "sketch" },
  ID: { d: "Garis tepi huruf tergambar sendiri lalu terisi warna.", u: "Konten bernuansa buatan tangan atau proses kreatif seperti logo yang sedang digambar.", text: "sketsa" },
  prompt: "Outline draw: the letter outlines are drawn as a stroke in 1.4 s (stroke-dashoffset), then the fill fades in, then everything fades out.",
  css: `.te-outline-draw{width:100%}
.te-outline-draw svg{display:block;width:100%;height:auto;overflow:visible}
.te-outline-draw text{font:800 120px "Bricolage Grotesque",sans-serif;fill:var(--ink);stroke:var(--ink);stroke-width:2;paint-order:stroke;stroke-dasharray:400;animation:te-draw 4.4s infinite both}
/* 400 is about the longest letter outline at this size, so the slowest letter finishes right at 32% */
@keyframes te-draw{
  0%{stroke-dashoffset:400;fill-opacity:0;opacity:1;animation-timing-function:cubic-bezier(.4,0,.2,1)}
  32%{stroke-dashoffset:0;fill-opacity:0}
  46%,86%{stroke-dashoffset:0;fill-opacity:1;opacity:1}
  100%{opacity:0}
}` },

/* ---------- Swap ---------- */
{ id: "scramble", name: "Scramble", cat: "swap", aka: "Decode, text shuffle, hacker text", cycle: 4400, still: 2000,
  EN: { d: "Letters flicker through random characters and lock in from left to right.", u: "Tech, hacking, secret codes or revealing something that was hidden.", text: "ACCESS GRANTED" },
  ID: { d: "Huruf berganti acak lalu berhenti satu per satu dari kiri.", u: "Konten teknologi, peretasan dan kode rahasia atau membuka sesuatu yang tadinya tersembunyi.", text: "AKSES DITERIMA" },
  prompt: "Scramble text reveal: each letter cycles through random characters, then locks into the final letter from left to right, about 50 ms apart. Use a monospace font so the width never jumps.",
  css: `.te-scramble{font-family:"Space Mono",ui-monospace,monospace;font-weight:700;letter-spacing:0}
.te-scramble .r{color:var(--laut,#1d6f9e)}`,
  setup(el) { el.innerHTML = ""; },
  draw(el, text, t) {
    // letter i shows at i*20 ms, flickers (new glyph every 60 ms) and locks at 300 + i*50 ms
    const G = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+<>/", n = text.length, out = 3000;
    const tick = Math.floor(t / 60);
    let h = "";
    for (let i = 0; i < n; i++) {
      const c = text[i], lockAt = 300 + i * 50, show = i * 20, gone = out + i * 30;
      if (c === " ") h += " ";
      else if (t < show || t > gone + 200) h += "\u00a0";
      else if (t >= lockAt && t <= gone) h += c;
      else h += '<span class="r">' + G[(i * 7 + tick * 13) % G.length] + "</span>";
    }
    if (h !== el._h) el.innerHTML = el._h = h; // only touch the DOM when a glyph or lock changed
  } },

{ id: "text-morph", name: "Text morph", cat: "swap", aka: "Morphing text, gooey text, liquid swap", cycle: 6900, still: 0,
  EN: { d: "One word melts into the next.", u: "Showing change such as before and after or one idea turning into another.", text: "fast|clear|alive" },
  ID: { d: "Kata meleleh pelan lalu berubah jadi kata berikutnya.", u: "Menunjukkan perubahan seperti sebelum dan sesudah atau satu ide yang berubah jadi ide lain.", text: "cepat|jelas|hidup" },
  prompt: "Morphing text: one word melts into the next with a gooey blur crossfade (alpha threshold filter), 0.8 s per change, holding each word for 1.5 s, looping through three words.",
  css: `.te-text-morph{position:relative;display:inline-grid;filter:url(#te-goo)}
.te-text-morph span{grid-area:1/1;text-align:center}
/* SVG on the page: <filter id="te-goo"><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"/></filter> */`,
  setup(el) { el.innerHTML = '<span></span><span></span>'; el._i = el._f = -1; },
  draw(el, text, t) {
    // each word holds 1.5 s, then melts into the next over 0.8 s
    const W = text.split("|"), step = 2300, morph = 800;
    const i = Math.floor(t / step) % W.length, f = Math.max(0, (t % step - (step - morph)) / morph);
    if (i === el._i && f === el._f) return;
    const [a, b] = el.children;
    if (i !== el._i) { a.textContent = W[i]; b.textContent = W[(i + 1) % W.length]; }
    const blur = x => x <= 0 ? 8 : Math.min(8 / x - 8, 8); // capped at 8 px so the merged shape stays thin and short
    a.style.filter = `blur(${blur(1 - f)}px)`; a.style.opacity = 1 - f;
    b.style.filter = `blur(${blur(f)}px)`; b.style.opacity = f;
    el.style.filter = f > 0 ? "url(#te-goo)" : "none";
    el._i = i; el._f = f;
  } },

{ id: "count-up", name: "Count up", cat: "swap", aka: "Counting number, number ticker, rolling counter", cycle: 4200, still: 2000,
  EN: { d: "A number races up and slows down as it reaches the final value.", u: "Stats, prices, followers and results where the size of the number is the point.", text: "2450000" },
  ID: { d: "Angka naik cepat lalu melambat saat mendekati nilai akhir.", u: "Statistik, harga, jumlah pengikut dan hasil yang intinya ada di besar angkanya.", text: "2450000" },
  prompt: "Count-up number animation from 0 to Rp 2,450,000 over 1.6 s with an ease-out curve, tabular figures so the digits don't jiggle, then hold.",
  css: `.te-count-up{font-variant-numeric:tabular-nums}`,
  setup(el) { el.textContent = ""; },
  draw(el, text, t) {
    // ease-out (expo) from 0 to the target in 1.6 s, hold, fade out in the last 0.4 s
    const to = +text, d = 1600, p = Math.min(t / d, 1), e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
    const loc = document.documentElement.lang === "id" ? "id-ID" : "en-US";
    const s = "Rp " + Math.round(to * e).toLocaleString(loc), o = Math.max(0, Math.min(1, t / 150, (4200 - t) / 400)).toFixed(3);
    if (s !== el._s) el.textContent = el._s = s;
    if (o !== el._o) el.style.opacity = el._o = o;
  } },

{ id: "slot-roll", name: "Slot roll", cat: "swap", aka: "Rotating words, word carousel, vertical text loop", split: "slot",
  EN: { d: "The last word rolls up and swaps like a slot machine.", u: "Listing what a product does or who it is for without changing the whole line.", text: "Make |videos|posts|ads|slides" },
  ID: { d: "Kata terakhir berputar ke atas lalu berganti seperti mesin slot.", u: "Menyebut beberapa kegunaan atau sasaran produk tanpa mengganti seluruh kalimat.", text: "Bikin |video|konten|iklan|slide" },
  prompt: "Slot roll text: the first word stays fixed while the last word rolls up vertically to the next word with a springy ease, holding each word for 1 s, looping through four words.",
  css: `.te-slot-roll .win{display:inline-block;height:1.2em;overflow:hidden;vertical-align:bottom;text-align:left}
.te-slot-roll .reel{display:flex;flex-direction:column;color:var(--laut,#1d6f9e);animation:te-slot 6s infinite}
.te-slot-roll .reel span{height:1.2em;line-height:1.2}
@keyframes te-slot{
  0%,18%{transform:translateY(0);animation-timing-function:${SPRING}}
  25%,43%{transform:translateY(-1.2em);animation-timing-function:${SPRING}}
  50%,68%{transform:translateY(-2.4em);animation-timing-function:${SPRING}}
  75%,93%{transform:translateY(-3.6em);animation-timing-function:${SPRING}}
  100%{transform:translateY(-4.8em)}
}` },

{ id: "odometer", name: "Odometer roll", cat: "swap", aka: "Rolling digits, number roller, slot digits", split: "odo",
  EN: { d: "Each digit rolls up like a car's odometer.", u: "Money, scores and counters that should feel like a real meter ticking over.", text: "1284900" },
  ID: { d: "Setiap digit berputar ke atas seperti odometer mobil.", u: "Uang, skor dan penghitung yang harus terasa seperti meteran sungguhan yang berputar.", text: "1284900" },
  prompt: "Odometer roll: each digit is a vertical reel that spins up through 0-9 and stops on its value, digits staggered 70 ms, ease-out, tabular figures.",
  css: `.te-odometer{display:inline-flex;font-variant-numeric:tabular-nums;animation:te-odofade 4.2s infinite both}
.te-odometer .dg{display:inline-block;height:1.15em;overflow:hidden}
.te-odometer .rl{display:flex;flex-direction:column;line-height:1.15;transform:translateY(calc((var(--d) + 10) * -1.15em));animation:te-odo 4.2s infinite both;animation-delay:calc(var(--i) * 70ms)}
/* reels wait at 0 for the first 12% so every digit (70 ms apart) has restarted before the number fades in */
@keyframes te-odo{
  0%,12%{transform:translateY(0);animation-timing-function:cubic-bezier(.16,1,.3,1)}
  50%,100%{transform:translateY(calc((var(--d) + 10) * -1.15em))}
}
@keyframes te-odofade{0%,12%{opacity:0}15%,86%{opacity:1}97%,100%{opacity:0}}` },

{ id: "split-flap", name: "Split-flap", cat: "swap", aka: "Flip board, airport departure board, Solari board", cycle: 4400, still: 2400,
  EN: { d: "Tiles flip through letters until each lands on the right one.", u: "Travel, schedules, arrivals and anything with an old train station feel.", text: "JKT 19:45" },
  ID: { d: "Keping huruf terus membalik sampai berhenti di huruf yang benar.", u: "Konten perjalanan, jadwal, kedatangan dan apa pun yang bernuansa stasiun zaman dulu.", text: "JKT 19:45" },
  prompt: "Split-flap board: each character sits on a dark tile that flips through the alphabet every 70 ms until it lands on its letter, tiles staggered 40 ms, like an airport departure board.",
  css: `.te-split-flap{display:inline-flex;gap:.08em;font:700 clamp(20px,2.4vw,30px)/1 "Space Mono",ui-monospace,monospace}
.te-split-flap b{display:inline-grid;place-items:center;width:1.05em;height:1.45em;border-radius:.14em;background:#1c1b19;color:#fff;font-weight:700;box-shadow:inset 0 -1px 0 rgba(255,255,255,.08)}
.te-split-flap b i{font-style:normal;display:block}
.te-split-flap b.sp{background:none}`,
  setup(el, text) { el.innerHTML = [...text].map(c => c === " " ? '<b class="sp"><i></i></b>' : "<b><i></i></b>").join(""); },
  draw(el, text, t) {
    // tile i starts blank at i*40 ms and flips every 70 ms through the alphabet until it reaches its letter;
    // at the end each tile flips on through 3 more glyphs to blank
    const G = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:", F = 70, out = 3600;
    [...text].forEach((c, i) => {
      const i_ = el.children[i].firstChild, flips = 6 + (i * 5) % 9, s = (t - i * 40) / F, e = (t - out - i * 30) / F;
      let ch = c, sq = 1;
      if (c !== " ") {
        if (s < 0 || e >= 3) ch = " ";
        else if (e >= 0) {
          const k = Math.floor(e);
          ch = G[(G.indexOf(c) + 1 + k) % G.length];
          sq = 1 - .7 * Math.sin(Math.PI * (e - k));
        } else if (s < flips) {
          const k = Math.floor(s);
          ch = G[(G.indexOf(c) - (flips - k) + G.length * 4) % G.length];
          sq = 1 - .7 * Math.sin(Math.PI * (s - k));
        }
      }
      const tr = `scaleY(${sq.toFixed(3)})`;
      if (i_._ch !== ch) { i_.textContent = ch; i_._ch = ch; }
      if (i_._tr !== tr) { i_.style.transform = tr; i_._tr = tr; }
    });
  } },

{ id: "strike-swap", name: "Strikethrough swap", cat: "swap", aka: "Price drop, crossed out text, correction", split: "strike",
  EN: { d: "A line crosses out the old word and the new one pops in next to it.", u: "Price drops, corrections and myth versus fact.", text: "Only |$99|$49" },
  ID: { d: "Garis mencoret kata lama lalu kata baru muncul di sebelahnya.", u: "Harga turun, ralat dan mitos lawan fakta.", text: "Cuma |Rp 99 rb|Rp 49 rb" },
  prompt: "Strikethrough swap: a line draws across the old price from left to right in 0.4 s, the old price fades to gray, then the new price pops in next to it with a small spring.",
  css: `.te-strike-swap s{position:relative;text-decoration:none;color:#a8a29e;white-space:nowrap;animation:te-old 4.4s infinite both}
.te-strike-swap s::after{content:"";position:absolute;left:-.06em;right:-.06em;top:52%;height:.09em;border-radius:.05em;background:var(--err,#c4281c);transform-origin:0 50%;animation:te-line 4.4s cubic-bezier(.65,0,.35,1) infinite both}
.te-strike-swap ins{display:inline-block;margin-left:.25em;text-decoration:none;white-space:nowrap;color:var(--laut,#1d6f9e);animation:te-new 4.4s infinite both}
@keyframes te-line{0%,14%{transform:scaleX(0)}23%,100%{transform:scaleX(1)}}
@keyframes te-old{0%,22%{color:var(--ink)}34%,100%{color:#a8a29e}}
@keyframes te-new{
  0%,30%{opacity:0;transform:translateY(.2em) scale(.7);animation-timing-function:${SPRING}}
  31%{opacity:1}
  52%,86%{opacity:1;transform:none}
  100%{opacity:0;transform:none}
}
.te-strike-swap{animation:te-fadeout 4.4s infinite both}
@keyframes te-fadeout{0%{opacity:0}4%,86%{opacity:1}97%,100%{opacity:0}}` },

/* ---------- Emphasis ---------- */
{ id: "highlighter", name: "Highlighter wipe", cat: "stress", aka: "Marker highlight, text highlight sweep", split: "mark",
  EN: { d: "A marker stroke sweeps behind the words you want to stress.", u: "Pulling the viewer's eye to the one phrase they must remember.", text: "This part [matters most]" },
  ID: { d: "Stabilo menyapu di belakang kata yang mau kamu tekankan.", u: "Menggeser perhatian penonton ke satu frasa yang harus mereka ingat.", text: "Bagian ini [paling penting]" },
  prompt: "Highlighter wipe: a yellow marker bar sweeps left to right behind the key phrase in 0.9 s, covering the lower 60% of the letters, then wipes away to the right.",
  css: `.te-highlighter mark{position:relative;z-index:0;background:none;color:inherit;white-space:nowrap}
.te-highlighter mark::before{content:"";position:absolute;z-index:-1;inset:.42em -.1em .02em;border-radius:.12em;background:#ffd84d;transform-origin:0 50%;animation:te-hl 4.4s cubic-bezier(.65,0,.35,1) infinite both}
@keyframes te-hl{
  0%,12%{transform:scaleX(0);transform-origin:0 50%}
  32%{transform:scaleX(1);transform-origin:0 50%}
  84%{transform:scaleX(1);transform-origin:100% 50%}
  100%{transform:scaleX(0);transform-origin:100% 50%}
}` },

{ id: "karaoke", name: "Karaoke captions", cat: "stress", aka: "Word-by-word captions, active word highlight, TikTok captions", split: "words",
  EN: { d: "Each word lights up as it's spoken, like captions on short videos.", u: "Talking-head and podcast clips so viewers can read along with the voice.", text: "Guess how much this costs" },
  ID: { d: "Kata menyala satu per satu mengikuti suara seperti teks di video pendek.", u: "Klip orang bicara atau podcast supaya penonton bisa membaca sambil mendengar.", text: "Coba tebak berapa harganya" },
  prompt: "Karaoke-style captions: the full sentence stays on screen in gray, and each word lights up with a colored pill and a slight scale-up in time with the voice (about 400 ms per word) and stays dark once spoken. At the end the whole sentence fades back to gray together.",
  css: `.te-karaoke{animation:te-karback 4.8s infinite}
.te-karaoke .w{display:inline-block;padding:0 .12em;margin:0 -.09em;border-radius:.2em;color:var(--ink);animation:te-kar 4.8s cubic-bezier(.2,.8,.2,1) infinite both;animation-delay:calc(var(--i) * 400ms)}
/* a lit word takes its colour from the sentence, so all words go back to grey together at the end */
@keyframes te-kar{
  0%{color:#a8a29e;background:transparent;transform:none}
  2%,7%{color:#fff;background:var(--laut,#1d6f9e);transform:scale(1.1)}
  11%,66%{color:inherit;background:transparent;transform:none}
  66.01%,100%{color:#a8a29e}
}
@keyframes te-karback{0%,58%{color:var(--ink)}64%,100%{color:#a8a29e}}` },

{ id: "gradient-sweep", name: "Gradient sweep", cat: "stress", aka: "Animated gradient text, color flow, shine", split: null,
  EN: { d: "A color gradient flows across the letters.", u: "Premium, launch or celebration moments where the text itself should look special.", text: "Limited edition" },
  ID: { d: "Gradasi warna mengalir melintasi huruf.", u: "Momen premium, peluncuran atau perayaan saat teksnya sendiri perlu terlihat istimewa.", text: "Edisi terbatas" },
  prompt: "Gradient sweep: the text fill is a blue to magenta to amber gradient that slides slowly from left to right, looping every 3 s with no visible seam.",
  css: `.te-gradient-sweep{background:linear-gradient(90deg,#1d6f9e,#c2185b,#e8a33d,#1d6f9e) 0 0/300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:te-sweep 3s linear infinite}
@keyframes te-sweep{to{background-position:-150% 0}}` },

{ id: "underline-draw", name: "Underline draw", cat: "stress", aka: "Hand-drawn underline, swoosh underline, scribble", split: "under",
  EN: { d: "A hand-drawn line swooshes under the words that matter.", u: "Stressing one claim in a casual way, like a note on a whiteboard.", text: "It's [actually free]" },
  ID: { d: "Garis seperti coretan tangan melintas di bawah kata yang penting.", u: "Menekankan satu pernyataan dengan gaya santai seperti coretan di papan tulis.", text: "Ini [beneran gratis]" },
  prompt: "Underline draw: a hand-drawn curved underline in the accent color draws itself under the key phrase from left to right in 0.6 s, holds, then fades.",
  css: `.te-underline-draw u{position:relative;text-decoration:none;white-space:nowrap}
.te-underline-draw u svg{position:absolute;left:-.05em;width:calc(100% + .1em);height:.32em;bottom:-.18em;overflow:visible;animation:te-under 4s infinite both}
/* the svg stretches to the phrase, so the stroke is non-scaling and a clip wipe draws it */
.te-underline-draw path{fill:none;stroke:var(--laut,#1d6f9e);stroke-width:.09em;stroke-linecap:round;vector-effect:non-scaling-stroke}
@keyframes te-under{
  0%,10%{clip-path:inset(-100% 100% -100% -10%);opacity:1;animation-timing-function:cubic-bezier(.65,0,.35,1)}
  25%,84%{clip-path:inset(-100% -10% -100% -10%);opacity:1}
  98%,100%{clip-path:inset(-100% -10% -100% -10%);opacity:0}
}` },

{ id: "shimmer", name: "Shimmer", cat: "stress", aka: "Glint, shine sweep, light sweep", split: null,
  EN: { d: "A band of light glides across the text now and then.", u: "Badges, premium plans and rewards that should feel valuable.", text: "Premium account" },
  ID: { d: "Sesekali seberkas cahaya lewat di atas teks.", u: "Lencana, paket premium dan hadiah yang perlu terasa berharga.", text: "Akun Premium" },
  prompt: "Shimmer: a soft band of light glides across the text from left to right in 1.2 s, then rests for 1.3 s before the next pass, looping.",
  css: `.te-shimmer{background:linear-gradient(110deg,var(--ink) 42%,#7cc0e8 50%,var(--ink) 58%) 0 0/250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:te-shim 2.5s infinite}
@keyframes te-shim{
  0%{background-position:100% 0;animation-timing-function:cubic-bezier(.4,0,.2,1)}
  48%,100%{background-position:0 0}
}` },

{ id: "shake", name: "Shake", cat: "stress", aka: "Error shake, wiggle, jitter", split: null,
  EN: { d: "Text shakes side to side briefly to say something went wrong.", u: "Errors, warnings, wrong answers and moments of shock or anger.", text: "Wrong PIN" },
  ID: { d: "Teks bergetar ke kiri dan kanan sebentar sebagai tanda ada yang salah.", u: "Error, peringatan, jawaban salah dan momen kaget atau marah.", text: "PIN salah" },
  prompt: "Shake: the text shakes horizontally for 0.4 s with decreasing strength (about 10 px, then smaller), in red, then rests for 2 s before shaking again.",
  css: `.te-shake{color:var(--err,#c4281c);animation:te-shake 2.4s ease-in-out infinite}
@keyframes te-shake{
  0%,60%{transform:none}
  63%{transform:translateX(-.25em) rotate(-1deg)}
  66%{transform:translateX(.19em) rotate(1deg)}
  69%{transform:translateX(-.13em)}
  72%{transform:translateX(.08em)}
  75%{transform:translateX(-.03em)}
  78%,100%{transform:none}
}` },

/* ---------- Loop ---------- */
{ id: "letter-wave", name: "Letter wave", cat: "loop", aka: "Wavy text, sine wave text, bouncing letters", split: "chars",
  EN: { d: "Letters rise and fall in turn like a wave.", u: "Relaxed, cheerful or musical moods like a song title or a beach clip.", text: "making waves" },
  ID: { d: "Huruf naik turun bergantian seperti ombak.", u: "Suasana santai, ceria atau musikal seperti judul lagu atau video di pantai.", text: "gelombang" },
  prompt: "Letter wave: letters bob up and down on a smooth sine wave, each letter offset by 90 ms so the wave travels left to right, looping forever.",
  css: `.te-letter-wave .l{display:inline-block;white-space:pre;animation:te-wave 1.6s ease-in-out infinite alternate;animation-delay:calc(var(--i) * -90ms - 1.6s)}
@keyframes te-wave{from{transform:translateY(.12em)}to{transform:translateY(-.12em)}}` },

{ id: "glitch", name: "Glitch", cat: "loop", aka: "RGB split, chromatic aberration, signal glitch", split: "glitch",
  EN: { d: "Text jolts and splits into colored copies like a bad signal.", u: "Tech, hacking, horror and system-failure moments that show something breaking.", text: "SIGNAL LOST" },
  ID: { d: "Teks tersentak dan warnanya pecah sesaat seperti sinyal rusak.", u: "Konten teknologi, peretasan, horor dan momen sistem rusak yang menunjukkan sesuatu sedang error.", text: "SINYAL HILANG" },
  prompt: "Glitch text: calm for about 2.3 s, then a 0.3 s burst of RGB split (cyan and magenta copies offset a few pixels) with horizontal slices jumping sideways, looping.",
  css: `.te-glitch{position:relative;display:inline-block}
.te-glitch::before,.te-glitch::after{content:attr(data-text);position:absolute;inset:0;opacity:0;mix-blend-mode:multiply}
.te-glitch::before{color:#00b3c7;animation:te-gl 2.6s steps(1) infinite}
.te-glitch::after{color:#e0218a;animation:te-gl2 2.6s steps(1) infinite}
.te-glitch{animation:te-jolt 2.6s steps(1) infinite}
@keyframes te-gl{
  0%,80%{opacity:0;transform:none;clip-path:inset(0)}
  82%{opacity:1;transform:translate(-4px,1px);clip-path:inset(10% 0 55% 0)}
  85%{opacity:1;transform:translate(5px,-1px);clip-path:inset(60% 0 8% 0)}
  88%{opacity:1;transform:translate(-3px,0);clip-path:inset(30% 0 35% 0)}
  91%{opacity:1;transform:translate(3px,1px);clip-path:inset(0 0 70% 0)}
  94%,100%{opacity:0;transform:none;clip-path:inset(0)}
}
@keyframes te-gl2{
  0%,80%{opacity:0;transform:none;clip-path:inset(0)}
  82%{opacity:1;transform:translate(4px,-1px);clip-path:inset(55% 0 10% 0)}
  85%{opacity:1;transform:translate(-5px,1px);clip-path:inset(8% 0 60% 0)}
  88%{opacity:1;transform:translate(3px,0);clip-path:inset(35% 0 30% 0)}
  91%{opacity:1;transform:translate(-3px,-1px);clip-path:inset(70% 0 0 0)}
  94%,100%{opacity:0;transform:none;clip-path:inset(0)}
}
@keyframes te-jolt{0%,81%{transform:none}83%{transform:translateX(3px) skewX(-6deg)}87%{transform:translateX(-2px)}90%{transform:skewX(4deg)}93%,100%{transform:none}}` },

{ id: "marquee", name: "Marquee", cat: "loop", aka: "News ticker, scrolling text, crawl", split: "marquee",
  EN: { d: "A line of text keeps scrolling sideways like a news ticker.", u: "Breaking news, promos and running announcements that loop in the background.", text: "PAYDAY SALE • FREE SHIPPING • " },
  ID: { d: "Sebaris teks terus bergeser ke samping seperti running text berita.", u: "Berita terkini, promo dan pengumuman berjalan yang terus berputar di latar.", text: "PROMO GAJIAN • GRATIS ONGKIR • " },
  prompt: "Marquee ticker: one line of uppercase text scrolls from right to left at a steady speed with no gap or jump, edges fading out, looping forever.",
  css: `.te-marquee{width:100%;overflow:hidden;white-space:nowrap;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.te-marquee .tape{display:inline-flex;animation:te-marq 12s linear infinite}
.te-marquee .tape span{white-space:pre}
@keyframes te-marq{to{transform:translateX(-50%)}}` }
];
