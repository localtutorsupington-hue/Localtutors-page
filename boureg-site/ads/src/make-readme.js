// Builds README.md: the hand-written top part plus copy, scripts and prompts made from ads-data.js
const fs = require('fs'), path = require('path');
global.window = {};
eval(fs.readFileSync(path.join(__dirname, 'ads-data.js'), 'utf8'));
const ADS = window.ADS;
const NAMES = { leak: 'What a leak actually costs you', solar: 'How much people with solar actually save', security: 'Security system vs. a break-in' };
const LANG = { af: 'Afrikaans', en: 'English' };
// Scene directions for AI video tools and for filming
const SCENE = {
  leak: {
    her: 'a South African woman in her 30s, shoulder-length brown hair, rust-red T-shirt, standing in a bright, modest suburban kitchen in Bloemfontein, holding a printed municipal water bill, worried and exasperated',
    him: 'her husband in his 30s, wet hair with a white towel over his head and shoulders, in a tiled bathroom with steam and a running shower behind him, calm and amused',
    beat: 'She is upset about the doubled water bill. He is calm, then points out the toilet that keeps running. Ends with her relieved and smiling.'
  },
  solar: {
    her: 'a South African woman in her 30s, dark hair, olive-green top, in a kitchen during a power cut at dusk, the room dark, stressed, the freezer door open behind her',
    him: 'her husband in his 30s with a short beard and a yellow cap, standing on a red tin roof next to solar panels in bright afternoon sun, relaxed and proud',
    beat: 'Halfway through, the kitchen lights switch on behind her while the street outside stays dark. Ends with her laughing, impressed.'
  },
  security: {
    her: 'a South African woman in her 30s, blonde hair, navy jersey, in a dim lounge at night lit by one lamp, a dark window behind her, frightened, whispering',
    him: 'her husband in his 30s, short brown hair, collared shirt and tie, in a hotel room or office during a work trip, calm and reassuring',
    beat: 'She shows a security camera clip on her phone: it is the neighbour\'s cat on the wall. Ends with her relieved, laughing at herself.'
  }
};
let md = fs.readFileSync(path.join(__dirname, '..', 'README-top.md'), 'utf8');
md += '## Ad copy (ready to paste into Meta Ads Manager)\n\n';
for (const t of Object.keys(ADS)) for (const l of ['af', 'en']) {
  const c = ADS[t][l].copy;
  md += `### ${NAMES[t]}: ${LANG[l]}\n\n**Primary text**\n\n${c.primary.split('\n').map(x => x ? '> ' + x : '>').join('\n')}\n\n**Headline:** ${c.headline}\n\n**Organic post caption:** ${c.caption}\n\n`;
}
md += '---\n\n## Voiceover scripts (for the two-people videos)\n\nUse these to record real voices over the existing videos (the timing follows the captions), or to brief two voice actors. A = the woman, B = the man.\n\n';
for (const t of Object.keys(ADS)) for (const l of ['af', 'en']) {
  const k = ADS[t][l].talk, e = ADS[t][l].end;
  md += `### ${NAMES[t]}: ${LANG[l]}\n\nOn screen: "${k.hook}"\n\n`;
  k.lines.forEach(x => { md += `- **${x[0] === 'a' ? k.a : k.b}:** ${x[1]}\n`; });
  md += `- **End card:** ${e.big} ${e.small} ${e.cta}\n\n`;
}
md += '---\n\n## AI video prompts (for a version with real-looking people and voices)\n\nWritten for video tools that generate speech, such as Google Veo 3 or similar. Generate each person as a separate 8 second clip in portrait (9:16), then stack them in a video call layout in CapCut. Keep each clip to two or three lines; split longer scripts over more clips. Check the Afrikaans pronunciation before you use it: AI voices often get Afrikaans wrong, so the English version is safer for AI, and the Afrikaans version is better with real people.\n\n';
for (const t of Object.keys(ADS)) {
  const s = SCENE[t];
  for (const l of ['af', 'en']) {
    const k = ADS[t][l].talk;
    const aLines = k.lines.filter(x => x[0] === 'a').map(x => `"${x[1]}"`).join(' ... ');
    const bLines = k.lines.filter(x => x[0] === 'b').map(x => `"${x[1]}"`).join(' ... ');
    const accent = l === 'af' ? 'speaking Afrikaans with a natural Free State accent' : 'speaking English with a natural white South African accent';
    md += `### ${NAMES[t]}: ${LANG[l]}\n\n**Clip A (${k.a})**\n\n\`\`\`text\nVertical 9:16 selfie video call footage, front phone camera, handheld, slight natural shake, soft daylight, realistic skin, no text on screen. ${s.her}, ${accent}, looking into the phone camera and talking to her husband. She says: ${aLines}. Natural pauses between lines, real emotion, no music.\n\`\`\`\n\n**Clip B (${k.b})**\n\n\`\`\`text\nVertical 9:16 selfie video call footage, front phone camera, handheld. ${s.him}, ${accent}, looking into the phone camera and answering his wife. He says: ${bLines}. Relaxed, a small grin, natural pauses, no music, no text on screen.\n\`\`\`\n\n`;
  }
  md += `**Story beat:** ${s.beat}\n\n`;
}
md += '---\n\n## Filming script (with two real people)\n\nThis is the version most likely to perform best: real faces, real voices, real Bloemfontein houses.\n\n1. Two people (a couple, friends or staff) each film themselves with the front camera, phone held upright, at arm\'s length, in the locations described above.\n2. Record each person\'s lines separately, with a two second pause between lines. Do every line three times: once calm, once bigger, once very big.\n3. In CapCut: put her clip on top and his clip at the bottom (the same layout as the cartoon videos), cut the pauses, and add the hook text at the top for the first three seconds.\n4. Add auto-captions (CapCut can caption Afrikaans and English) and check the spelling.\n5. End on the BouReg end card from the cartoon video (take a screenshot of its last frame) for 3 seconds.\n6. Keep it under 30 seconds. The first 2 seconds must show her panicking: that is the hook.\n\n## What to test first\n\n- Run the **chat stills** and the **videos** against each other in the same ad set: the chat meme is the strongest hook, the video tells the same joke for people who scroll Reels.\n- Run the **note ads** to colder audiences who need the numbers.\n- Afrikaans first for Bloemfontein, then try the English versions against the same audience.\n';
fs.writeFileSync(path.join(__dirname, '..', 'README.md'), md);
console.log('README.md', md.length, 'chars');
