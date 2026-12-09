// Builds HyperFrames projects for the slideshow videos and the 5 second GIFs, then renders them.
//   node make-hyperframes.js <build-dir> <path-to-gsap.min.js> [slides|gif] [topic] [lang]
// The CDN copy of GSAP is blocked in some environments, so pass a local gsap.min.js (from `npm pack gsap`).
// Needs: npx hyperframes (render), ffmpeg (GIF), and the narration from make-slide-voices.py.
const fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
global.window = {};
for (const f of ['ads-data.js', 'more-data.js', 'art.js']) eval(fs.readFileSync(path.join(__dirname, f), 'utf8'));
const MORE = window.MORE, ART = window.ART;
const [BUILD, GSAP, onlyKind, onlyTopic, onlyLang] = process.argv.slice(2);
if (!BUILD || !GSAP) { console.log('usage: node make-hyperframes.js <build-dir> <gsap.min.js> [slides|gif] [topic] [lang]'); process.exit(1); }
const OUT = path.join(__dirname, '..', 'out');
const ASSETS = path.join(__dirname, '..', '..', 'assets');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const nb = s => esc(s).replace(/(\d) (\d{3})/g, '$1&nbsp;$2').replace(/ (\p{Extended_Pictographic})/gu, '&nbsp;$1');
// Fonts: Google Fonts may not load inside the render, so set HF_FONTS to a folder with fonts.css and the .woff2 files
// (download the Latin faces of Archivo 800/900, Public Sans 500-700 and Inter 400-700) to bundle them into each project.
const FONT_DIR = process.env.HF_FONTS;
const FONTS = FONT_DIR ? '<link href="fonts/fonts.css" rel="stylesheet">' : '<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@800;900&family=Public+Sans:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">';

function project(name, html, files) {
  const dir = path.join(BUILD, name);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(GSAP, path.join(dir, 'gsap.min.js'));
  for (const [to, from] of Object.entries(files || {})) { fs.mkdirSync(path.dirname(path.join(dir, to)), { recursive: true }); fs.copyFileSync(from, path.join(dir, to)); }
  if (FONT_DIR) {
    fs.mkdirSync(path.join(dir, 'fonts', 'fonts'), { recursive: true });
    for (const f of fs.readdirSync(FONT_DIR)) if (f.endsWith('.woff2')) fs.copyFileSync(path.join(FONT_DIR, f), path.join(dir, 'fonts', 'fonts', f));
    fs.copyFileSync(path.join(FONT_DIR, 'fonts.css'), path.join(dir, 'fonts', 'fonts.css'));
  }
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  fs.writeFileSync(path.join(dir, 'hyperframes.json'), JSON.stringify({ paths: { blocks: 'compositions', components: 'compositions/components', assets: 'assets' } }, null, 2));
  return dir;
}
function render(dir, out) {
  execFileSync('npx', ['-y', 'hyperframes', 'render', '-o', out, '--quiet'], { cwd: dir, stdio: ['ignore', 'pipe', 'inherit'], timeout: 900000 });
}

/* ---------- Slideshow: 1080 x 1920, one slide per fact, each slide read out ---------- */
function slideshow(topic, lang) {
  const S = MORE[topic][lang].slides;
  const vdir = path.join(OUT, 'voices', `slides-${topic}-${lang}`);
  const durs = JSON.parse(fs.readFileSync(path.join(vdir, 'timing.json'), 'utf8')).durs;
  let t = 0.3; const at = [];
  S.forEach((s, i) => { const d = durs[i] + (s.end ? 1.6 : 0.55); at.push([t, d]); t += d; });
  const total = +(t).toFixed(2);
  const files = { 'assets/logo.svg': path.join(ASSETS, 'boureg-logo-stacked.svg'), 'assets/mark.svg': path.join(ASSETS, 'boureg-mark.svg') };
  S.forEach((_, i) => { files[`assets/v${i}.wav`] = path.join(vdir, String(i).padStart(2, '0') + '.wav'); });
  const art = ART.noteArt(MORE[topic] ? window.ADS[topic].art : topic);
  const cta = lang === 'af' ? 'Gratis kwotasie op WhatsApp' : 'Free quote on WhatsApp';
  const slides = S.map((s, i) => {
    const [st, d] = at[i];
    const theme = s.end ? 'end' : i === 0 ? 'hook' : i % 2 ? 'sand' : 'bone';
    let inner;
    if (s.end) inner = `<img class="logo" src="assets/logo.svg" alt="BouReg"><p class="small">${nb(s.small)}</p><span class="cta">${esc(cta)}</span><p class="town">BLOEMFONTEIN</p>`;
    else if (i === 0) inner = `<img class="mark" src="assets/mark.svg" alt=""><h1 class="big">${nb(s.big)}</h1><div class="pic">${art}</div>`;
    else inner = `<h1 class="big">${nb(s.big)}</h1>${s.small ? `<p class="small">${nb(s.small)}</p>` : ''}<div class="pic corner">${art}</div><p class="tag">BOUREG · BLOEMFONTEIN</p>`;
    return `<section id="s${i}" class="clip slide ${theme}" data-start="${st.toFixed(2)}" data-duration="${d.toFixed(2)}" data-track-index="0">${inner}</section>`;
  }).join('\n');
  const audio = S.map((_, i) => `<audio id="a${i}" class="clip" src="assets/v${i}.wav" data-start="${(at[i][0] + 0.15).toFixed(2)}" data-duration="${durs[i].toFixed(2)}" data-track-index="${i % 2 + 1}" data-volume="1"></audio>`).join('\n');
  const bars = S.map((_, i) => `<i><b id="p${i}"></b></i>`).join('');
  const anim = S.map((s, i) => {
    const [st, d] = at[i];
    return `tl.fromTo("#p${i}", { scaleX: 0 }, { scaleX: 1, duration: ${d.toFixed(2)}, ease: "none" }, ${st.toFixed(2)});
  tl.fromTo("#s${i} .big, #s${i} .logo", { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" }, ${(st + 0.05).toFixed(2)});
  tl.fromTo("#s${i} .small, #s${i} .mark", { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, ${(st + 0.3).toFixed(2)});
  tl.fromTo("#s${i} .pic, #s${i} .cta", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.7)" }, ${(st + 0.45).toFixed(2)});`;
  }).join('\n  ');
  const html = `<!doctype html>
<html lang="${lang}" data-resolution="portrait">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=1080, height=1920">
${FONTS}
<script src="gsap.min.js"></script>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 1080px; height: 1920px; overflow: hidden; background: #FFFBF4; }
  #root { position: relative; width: 1080px; height: 1920px; font-family: "Public Sans", sans-serif; }
  .slide { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; padding: 0 96px; }
  .hook { background: #B4472A; color: #FFFBF4; }
  .bone { background: #FFFBF4; color: #1E2320; }
  .sand { background: #F3EADC; color: #1E2320; }
  .end { background: #FFFBF4; color: #1E2320; align-items: center; text-align: center; }
  .big { font-family: "Archivo", sans-serif; font-weight: 900; font-size: 150px; line-height: 1.0; letter-spacing: -0.03em; }
  .bone .big, .sand .big { color: #B4472A; }
  .hook .big { font-size: 118px; }
  .small { margin-top: 44px; font-size: 62px; line-height: 1.25; font-weight: 600; color: #5C5A52; }
  .end .small { font-size: 52px; max-width: 860px; }
  .mark { width: 120px; margin-bottom: 50px; filter: brightness(0) invert(1); }
  .pic { margin-top: 80px; width: 420px; height: 420px; border-radius: 50%; overflow: hidden; border: 10px solid #FFFBF4; }
  .pic svg { width: 100%; height: 100%; display: block; }
  .logo { width: 620px; }
  .pic.corner { position: absolute; right: 90px; bottom: 230px; width: 380px; height: 380px; margin: 0; border-color: #FFFFFF; box-shadow: 0 16px 40px rgba(30,35,32,.16); }
  .slide:not(.hook):not(.end) { justify-content: flex-start; padding-top: 330px; }
  .tag { position: absolute; left: 96px; bottom: 120px; font-size: 34px; font-weight: 700; letter-spacing: .06em; color: #8E3720; }
  .cta { margin-top: 70px; display: inline-block; padding: 36px 56px; border-radius: 90px; background: #B4472A; color: #FFFBF4; font-size: 50px; font-weight: 700; }
  .town { margin-top: 60px; font-size: 40px; font-weight: 700; color: #8E3720; letter-spacing: .06em; }
  .bars { position: absolute; top: 70px; left: 60px; right: 60px; display: flex; gap: 12px; z-index: 5; }
  .bars i { flex: 1; height: 8px; border-radius: 4px; background: rgba(30,35,32,.18); overflow: hidden; }
  .bars b { display: block; height: 100%; background: #E2A03F; transform-origin: 0 50%; transform: scaleX(0); }
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${total}" data-width="1080" data-height="1920">
<div class="bars">${bars}</div>
${slides}
${audio}
</div>
<script>
  const tl = gsap.timeline({ paused: true });
  ${anim}
  window.__timelines["main"] = tl;
  tl.seek(0);
</script>
</body>
</html>`;
  const dir = project(`slides-${topic}-${lang}`, html, files);
  const out = path.join(OUT, `slides-${topic}-${lang}.mp4`);
  render(dir, out);
  console.log('wrote', path.basename(out), total + 's');
}

/* ---------- 5 second GIF: messages popping in, Messenger style, 1080 x 1080 ---------- */
function gif(topic, lang) {
  const G = MORE[topic][lang].gif;
  const times = [0.35, 0.85, 1.35, 2.75];
  const rows = G.msgs.map((m, i) => `<div class="row ${m[0]}"><span class="bub" id="b${i}">${nb(m[1])}</span></div>`).join('\n');
  const html = `<!doctype html>
<html lang="${lang}" data-resolution="square">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=1080, height=1080">
${FONTS}
<script src="gsap.min.js"></script>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 1080px; height: 1080px; overflow: hidden; background: #0A0A0D; }
  #root { position: relative; width: 1080px; height: 1080px; font-family: "Inter", sans-serif; color: #F2F2F5; display: flex; flex-direction: column; }
  .top { display: flex; align-items: center; gap: 22px; padding: 44px 50px 28px; border-bottom: 1px solid #1C1C22; }
  .av { width: 84px; height: 84px; border-radius: 50%; background: linear-gradient(140deg, #6B5A4A, #2E2620); display: grid; place-items: center; font-size: 38px; font-weight: 700; }
  .top b { font-size: 40px; display: block; } .top span { font-size: 28px; color: #9A9AA5; }
  .wall { flex: 1; display: flex; flex-direction: column; justify-content: flex-end; gap: 14px; padding: 30px 50px; }
  .row { display: flex; } .row.me { justify-content: flex-end; }
  .bub { display: inline-block; max-width: 86%; padding: 24px 36px; border-radius: 50px; font-size: 56px; line-height: 1.25; }
  .me .bub { background: linear-gradient(180deg, #A033FF, #6F55FF); color: #fff; }
  .them .bub { background: #2A2A31; }
  .typing { position: absolute; left: 50px; bottom: 150px; background: #2A2A31; border-radius: 40px; padding: 26px 32px; display: flex; gap: 12px; opacity: 0; }
  .typing i { width: 18px; height: 18px; border-radius: 50%; background: #9A9AA5; }
  .brand { display: flex; align-items: center; justify-content: center; gap: 16px; padding: 22px 0 34px; color: #E2A03F; font-weight: 700; font-size: 30px; letter-spacing: .04em; }
  .brand img { height: 40px; }
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="5" data-width="1080" data-height="1080">
  <div class="top"><div class="av">${esc(G.name.charAt(0))}</div><div><b>${esc(G.name)}</b><span>${lang === 'af' ? 'Aktief nou' : 'Active now'}</span></div></div>
  <div class="wall">${rows}</div>
  <div class="typing" id="typing"><i></i><i></i><i></i></div>
  <div class="brand"><img src="assets/mark.svg" alt="">BOUREG · BLOEMFONTEIN</div>
</div>
<script>
  const tl = gsap.timeline({ paused: true });
  gsap.set(".bub", { opacity: 0, scale: 0.6 });
  ${times.map((t, i) => `tl.to("#b${i}", { opacity: 1, scale: 1, duration: 0.28, ease: "back.out(2)", transformOrigin: "${G.msgs[i][0] === 'me' ? '100% 100%' : '0% 100%'}" }, ${t});`).join('\n  ')}
  tl.to("#typing", { opacity: 1, duration: 0.15 }, 1.95);
  tl.fromTo("#typing i", { y: 0 }, { y: -10, duration: 0.18, yoyo: true, repeat: 3, stagger: 0.08, ease: "sine.inOut" }, 1.95);
  tl.to("#typing", { opacity: 0, duration: 0.1 }, 2.7);
  tl.to(".bub", { opacity: 0, duration: 0.3 }, 4.65);
  window.__timelines["main"] = tl;
  tl.seek(0);
</script>
</body>
</html>`;
  const dir = project(`gif-${topic}-${lang}`, html, { 'assets/mark.svg': path.join(ASSETS, 'boureg-mark.svg') });
  const mp4 = path.join(dir, 'gif.mp4');
  render(dir, mp4);
  const out = path.join(OUT, `gif-${topic}-${lang}.gif`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mp4, '-vf', 'fps=15,scale=600:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=96[p];[b][p]paletteuse=dither=bayer:bayer_scale=4', '-loop', '0', out]);
  console.log('wrote', path.basename(out), (fs.statSync(out).size / 1e6).toFixed(1) + 'MB');
}

for (const t of ['leak', 'solar', 'security']) for (const l of ['af', 'en']) {
  if (onlyTopic && t !== onlyTopic) continue;
  if (onlyLang && l !== onlyLang) continue;
  if (!onlyKind || onlyKind === 'gif') gif(t, l);
  if (!onlyKind || onlyKind === 'slides') slideshow(t, l);
}
