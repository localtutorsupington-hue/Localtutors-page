// Renders the note and chat stills: node shoot-stills.js [kind] [topic] [lang]
const { chromium } = require('playwright');
const path = require('path');
const SRC = __dirname, OUT = path.join(__dirname, '..', 'out');
const kinds = process.argv[2] ? [process.argv[2]] : ['note', 'chat'];
const topics = process.argv[3] ? [process.argv[3]] : ['leak', 'solar', 'security'];
const langs = process.argv[4] ? [process.argv[4]] : ['af', 'en'];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  for (const k of kinds) for (const t of topics) for (const l of langs) {
    await p.goto(`file://${SRC}/${k}.html?topic=${t}&lang=${l}`);
    await p.waitForSelector('body[data-ready="1"]', { timeout: 20000 });
    await p.waitForTimeout(150);
    const file = path.join(OUT, `${k}-${t}-${l}.png`);
    await p.locator('#ad').screenshot({ path: file });
    const over = await p.evaluate(() => window.OVERFLOW || 0);
    const font = await p.evaluate(() => window.FONT || '');
    console.log('wrote', path.basename(file), font ? 'font ' + font : '', over ? 'OVERFLOW ' + over : '');
  }
  if (errs.length) console.log('errors', errs);
  await b.close();
})();
