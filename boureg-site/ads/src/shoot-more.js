// Renders the round-2 stills from formats.html:
//   messenger, notify (2 slides), life for every topic and language, and recruit for every niche
//   node shoot-more.js [kind]
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const SRC = __dirname, OUT = path.join(__dirname, '..', 'out');
const only = process.argv[2];
const jobs = [];
for (const t of ['leak', 'solar', 'security']) for (const l of ['af', 'en']) {
  jobs.push(['messenger', `kind=messenger&topic=${t}&lang=${l}`, `messenger-${t}-${l}.png`]);
  jobs.push(['notify', `kind=notify1&topic=${t}&lang=${l}`, `notify-${t}-${l}-1.png`]);
  jobs.push(['notify', `kind=notify2&topic=${t}&lang=${l}`, `notify-${t}-${l}-2.png`]);
  jobs.push(['life', `kind=life&topic=${t}&lang=${l}`, `life-${t}-${l}.png`]);
}
for (const n of ['plumbing', 'building', 'electrical', 'outdoor', 'roofing']) for (const l of ['af', 'en'])
  jobs.push(['recruit', `kind=recruit&topic=recruit&niche=${n}&lang=${l}`, `recruit-${n}-${l}.png`]);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  fs.mkdirSync(path.join(OUT, 'more'), { recursive: true });
  for (const [k, q, file] of jobs) {
    if (only && k !== only) continue;
    await p.goto(`file://${SRC}/formats.html?${q}`);
    await p.waitForSelector('body[data-ready="1"]', { timeout: 20000 });
    await p.waitForTimeout(100);
    await p.locator('#ad').screenshot({ path: path.join(OUT, 'more', file) });
    const font = await p.evaluate(() => window.FONT || '');
    console.log('wrote', file, font ? 'font ' + font : '');
  }
  if (errs.length) console.log('errors', errs);
  await b.close();
})();
