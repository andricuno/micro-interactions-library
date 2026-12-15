// Regenerates tokens.css and every interactions/<id>/ folder from assets/patterns.js and assets/demos.js.
// Run after editing a pattern:  node scripts/build.js
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const { TOKENS_CSS, PATTERNS, specMd, prettyCss } = require(path.join(ROOT, "assets/patterns.js"));
const { DEMOS } = require(path.join(ROOT, "assets/demos.js"));
const LIVE = "https://erlandsalim.github.io/micro-interactions-library/";
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

fs.writeFileSync(path.join(ROOT, "tokens.css"), "/* Motion tokens. Every pattern in this library reads these variables. */\n" + TOKENS_CSS + "\n");

const SHIM = `window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };`;

for (const p of PATTERNS) {
  const dir = path.join(ROOT, "interactions", p.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "style.css"), `/* ${p.name}. Needs the variables from tokens.css. */\n${prettyCss(p.css)}\n`);

  const fn = DEMOS[p.id];
  const body = fn ? fn.toString().replace(/^[^{]*\{/, "").replace(/\}\s*$/, "").trim() : "";
  const hasJs = body.length > 0;
  const jsPath = path.join(dir, "script.js");
  if (hasJs) fs.writeFileSync(jsPath, `// ${p.name}: demo behavior.\n// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.\n${SHIM}\n{\n  ${body}\n}\n`);
  else if (fs.existsSync(jsPath)) fs.unlinkSync(jsPath);

  const li = a => a.map(x => `<li>${esc(x)}</li>`).join("");
  fs.writeFileSync(path.join(dir, "index.html"), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.name)} · Micro-interaction library</title>
<meta name="description" content="${esc(p.name)} micro-interaction. ${esc(p.feedback)} Live demo, spec and copy-paste CSS.">
<link rel="canonical" href="https://erlandsalim.github.io/micro-interactions-library/interactions/${p.id}/">
<link rel="icon" type="image/png" sizes="32x32" href="../../assets/favicon-32.png">
<link rel="apple-touch-icon" href="../../assets/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Micro-interaction library">
<meta property="og:url" content="https://erlandsalim.github.io/micro-interactions-library/interactions/${p.id}/">
<meta property="og:title" content="${esc(p.name)} · Micro-interaction library">
<meta property="og:description" content="${esc(p.feedback)}">
<meta property="og:image" content="https://erlandsalim.github.io/micro-interactions-library/assets/og/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="../../assets/fonts.css">
<link rel="stylesheet" href="../../tokens.css">
<link rel="stylesheet" href="../../assets/base.css">
<link rel="stylesheet" href="style.css">
<style>
main{max-width:760px;margin:0 auto;padding:clamp(24px,5vw,48px) 16px}
.back{font-size:14px;color:var(--muted)}
h1{font-size:clamp(30px,5vw,40px);line-height:1.1;margin:12px 0 4px}
.cat{color:var(--muted);margin:0 0 20px}
.stage{border:1px solid var(--line);border-radius:14px;min-height:280px}
h2{font-size:20px;margin:28px 0 10px}
dl{display:grid;grid-template-columns:8em minmax(0,1fr);gap:8px 14px;margin:0}
dt{color:var(--muted)}dd{margin:0}dd ul{margin:0;padding-left:1.1em}
pre{overflow-x:auto;padding:14px;border-radius:10px;background:var(--stage);font-size:13px;line-height:1.5}
@media(max-width:600px){dl{grid-template-columns:minmax(0,1fr)}dt{margin-top:6px}}
</style>
</head>
<body>
<main>
<a class="back" href="../../#${p.id}">← All interactions</a>
<h1>${esc(p.name)}</h1>
<p class="cat">${esc(p.cat)}</p>
<div class="stage">${p.demo}</div>
<h2>Spec</h2>
<dl>
<dt>Use for</dt><dd>${esc(p.use)}</dd>
<dt>Avoid</dt><dd>${esc(p.avoid)}</dd>
<dt>Trigger</dt><dd>${esc(p.trigger)}</dd>
<dt>Rules</dt><dd><ul>${li(p.rules)}</ul></dd>
<dt>Feedback</dt><dd>${esc(p.feedback)}</dd>
<dt>Edge cases</dt><dd><ul>${li(p.edge)}</ul></dd>
<dt>Timing</dt><dd><code>${esc(p.timing)}</code></dd>
<dt>Accessibility</dt><dd>${esc(p.a11y)}</dd>
</dl>
<h2>CSS</h2>
<pre>${esc(prettyCss(p.css))}</pre>
<p class="back">Files for this pattern: <code>style.css</code>${hasJs ? ", <code>script.js</code>" : ""} and the markup above. Timing comes from <a href="../../tokens.css">tokens.css</a>.</p>
</main>
${hasJs ? '<script src="script.js"></script>\n' : ""}</body>
</html>
`);

  fs.writeFileSync(path.join(dir, "README.md"), `# ${p.name}

[Live demo](${LIVE}interactions/${p.id}/) · [All interactions](../../README.md)

${specMd(p).replace(/^### .*\n/, "")}

## Files

- \`style.css\`: the pattern's CSS. It reads timing and colors from [\`tokens.css\`](../../tokens.css).
${hasJs ? "- `script.js`: the demo behavior (plain JavaScript, no libraries).\n" : "- No JavaScript needed. CSS does all the work.\n"}- \`index.html\`: the standalone demo page with the markup.

## Markup

\`\`\`html
${p.demo.replace(/></g, ">\n<")}
\`\`\`

## CSS

\`\`\`css
${prettyCss(p.css)}
\`\`\`
`);
}
console.log(`Built ${PATTERNS.length} interactions`);

// Guardrail: warn when the hand-written README table or index.html count falls behind PATTERNS.
const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8"), home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
for (const p of PATTERNS) if (!readme.includes(`](interactions/${p.id}/)`)) console.warn(`Warning: README.md has no row for ${p.id}`);
if (!home.includes(`${PATTERNS.length} small moments`)) console.warn(`Warning: index.html does not say "${PATTERNS.length} small moments"`);
