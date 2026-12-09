"""Narration for the slideshow videos, with HyperFrames' local Kokoro voice model.
Writes out/voices/slides-<topic>-<lang>/NN.wav and timing.json. Same setup as make-voices.py."""
import json, os, subprocess
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "out", "voices")
CACHE = os.path.expanduser("~/.cache/hyperframes/tts")
k = Kokoro(os.path.join(CACHE, "models", "kokoro-v1.0.onnx"), os.path.join(CACHE, "voices", "voices-v1.0.bin"))
js = "global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));const o={};for(const t in window.MORE)for(const l of ['af','en'])o[t+'-'+l]=window.MORE[t][l].slides.map(s=>s.say);console.log(JSON.stringify(o))"
data = json.loads(subprocess.check_output(["node", "-e", js, os.path.join(HERE, "more-data.js")]))
for key, says in data.items():
    lang = key.split("-")[1]
    d = os.path.join(OUT, "slides-" + key); os.makedirs(d, exist_ok=True)
    durs = []
    for i, say in enumerate(says):
        s, sr = k.create(say, voice="bf_emma", speed=1.0, lang="af" if lang == "af" else "en-gb")
        a = np.abs(s); idx = np.where(a > 0.01)[0]
        if len(idx): s = s[max(0, idx[0] - int(0.03 * sr)): idx[-1] + int(0.1 * sr)]
        sf.write(os.path.join(d, f"{i:02d}.wav"), s, sr); durs.append(round(len(s) / sr, 3))
    json.dump({"durs": durs}, open(os.path.join(d, "timing.json"), "w"))
    print(key, durs)
