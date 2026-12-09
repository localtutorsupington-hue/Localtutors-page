// Renders the two-people videos: node shoot-video.js [topic] [lang] [--test]
// Frames go to a temp folder as JPEG, then ffmpeg joins them with a pop sound on every line.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), os = require('os');
const { execFileSync } = require('child_process');
const SRC = __dirname, OUT = path.join(__dirname, '..', 'out');
const FPS = 24;
const args = process.argv.slice(2).filter(a => !a.startsWith('--'));
const TEST = process.argv.includes('--test');
const topics = args[0] ? [args[0]] : ['leak', 'solar', 'security'];
const langs = args[1] ? [args[1]] : ['af', 'en'];

// A soft "pop" for each line, a two-note chime at the start, and a ding on the end card
function audio(file, total, starts, talkEnd) {
  const sr = 44100, n = Math.ceil(total * sr), buf = new Float32Array(n);
  function tone(at, freq, len, vol, glide) {
    const s0 = Math.floor(at * sr), L = Math.floor(len * sr);
    let ph = 0;
    for (let i = 0; i < L && s0 + i < n; i++) {
      const k = i / L, f = freq * (1 + (glide || 0) * k);
      ph += 2 * Math.PI * f / sr;
      const env = Math.min(1, i / (0.004 * sr)) * Math.pow(1 - k, 3);
      buf[s0 + i] += Math.sin(ph) * env * vol;
    }
  }
  tone(0.05, 660, 0.25, 0.22); tone(0.22, 990, 0.35, 0.2);
  starts.forEach((s, i) => tone(s, i % 2 ? 720 : 620, 0.09, 0.32, 0.6));
  tone(talkEnd + 0.05, 880, 0.6, 0.25); tone(talkEnd + 0.2, 1320, 0.8, 0.18);
  const data = Buffer.alloc(44 + n * 2);
  data.write('RIFF', 0); data.writeUInt32LE(36 + n * 2, 4); data.write('WAVE', 8); data.write('fmt ', 12);
  data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20); data.writeUInt16LE(1, 22); data.writeUInt32LE(sr, 24);
  data.writeUInt32LE(sr * 2, 28); data.writeUInt16LE(2, 32); data.writeUInt16LE(16, 34); data.write('data', 36); data.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) data.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(buf[i] * 32767))), 44 + i * 2);
  fs.writeFileSync(file, data);
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  for (const t of topics) for (const l of langs) {
    await p.goto(`file://${SRC}/video.html?topic=${t}&lang=${l}`);
    await p.waitForSelector('body[data-ready="1"]', { timeout: 20000 });
    const TL = await p.evaluate(() => window.TIMELINE);
    if (TEST) {
      const times = [0.3, TL.starts[0] + 0.5, TL.starts[2] + 0.8, TL.starts[TL.starts.length - 1] + 0.6, TL.total - 1];
      for (const [i, s] of times.entries()) {
        await p.evaluate(s => window.render(s), s);
        await p.screenshot({ path: path.join(OUT, `..`, `test-${t}-${l}-${i}.jpg`), type: 'jpeg', quality: 80 });
      }
      console.log('test frames', t, l, 'length', TL.total.toFixed(1) + 's');
      continue;
    }
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'boureg-'));
    const frames = Math.ceil(TL.total * FPS);
    for (let f = 0; f < frames; f++) {
      await p.evaluate(s => window.render(s), f / FPS);
      await p.screenshot({ path: path.join(dir, `f${String(f).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 90 });
    }
    const wav = path.join(dir, 'a.wav');
    audio(wav, frames / FPS, TL.starts, TL.talkEnd);
    const out = path.join(OUT, `video-${t}-${l}.mp4`);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(dir, 'f%05d.jpg'), '-i', wav,
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k',
      '-shortest', '-movflags', '+faststart', out]);
    fs.rmSync(dir, { recursive: true, force: true });
    console.log('wrote', path.basename(out), frames, 'frames', (frames / FPS).toFixed(1) + 's', (fs.statSync(out).size / 1e6).toFixed(1) + 'MB');
  }
  if (errs.length) console.log('errors', errs);
  await b.close();
})();
