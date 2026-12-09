// Prints every spoken line of the two-people videos as JSON (used by make-voices.py)
const fs = require('fs'), path = require('path');
global.window = {};
eval(fs.readFileSync(path.join(__dirname, 'ads-data.js'), 'utf8'));
const out = {};
for (const t of Object.keys(window.ADS)) for (const l of ['af', 'en']) out[t + '-' + l] = window.ADS[t][l].talk.lines;
process.stdout.write(JSON.stringify(out));
