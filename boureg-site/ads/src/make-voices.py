"""Makes a voice for every line of the two-people videos with HyperFrames' local
Kokoro-82M voice model (downloaded by `npx hyperframes tts`). Afrikaans uses the
same voices with Afrikaans pronunciation. Writes out/voices/<topic>-<lang>/NN.wav
plus timing.json (length and a mouth-movement level per video frame for each line).
Run: HYPERFRAMES_PYTHON=/path/to/venv/python  ->  $HYPERFRAMES_PYTHON make-voices.py"""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "out", "voices")
CACHE = os.path.expanduser("~/.cache/hyperframes/tts")
FPS = 24
# her voice, his voice (British English voices sound closest to South African English)
CAST = {"leak": ("bf_emma", "bm_george"), "solar": ("bf_isabella", "bm_lewis"), "security": ("bf_alice", "bm_daniel")}
# How numbers and the brand name should be read aloud
SAY = {
    "af": [("BouReg", "Bou Reg"), ("R1 500 tot R3 000", "vyftienhonderd tot drieduisend rand"), ("13 000", "dertienduisend")],
    "en": [("BouReg", "Bow Reg"), ("R1 500 to R3 000", "fifteen hundred to three thousand rand"), ("13 000", "thirteen thousand")],
}
SPEED = {"a": 1.1, "b": 0.97}   # she is panicking, he is calm

k = Kokoro(os.path.join(CACHE, "models", "kokoro-v1.0.onnx"), os.path.join(CACHE, "voices", "voices-v1.0.bin"))
lines = json.loads(subprocess.check_output(["node", os.path.join(HERE, "dump-lines.js")]))
only = sys.argv[1:]
for key, ls in lines.items():
    if only and key not in only: continue
    topic, lang = key.split("-")
    d = os.path.join(OUT, key); os.makedirs(d, exist_ok=True)
    timing = []
    for i, ln in enumerate(ls):
        who, text = ln[0], ln[1]
        voice = CAST[topic][0 if who == "a" else 1]
        say = text
        for a, b in SAY[lang]: say = say.replace(a, b)
        samples, sr = k.create(say, voice=voice, speed=SPEED[who], lang="af" if lang == "af" else "en-gb")
        # trim silence at the ends
        a = np.abs(samples); idx = np.where(a > 0.01)[0]
        if len(idx): samples = samples[max(0, idx[0] - int(0.03 * sr)): idx[-1] + int(0.08 * sr)]
        sf.write(os.path.join(d, f"{i:02d}.wav"), samples, sr)
        hop = sr // FPS
        rms = [float(np.sqrt(np.mean(samples[j:j + hop] ** 2))) for j in range(0, len(samples), hop)]
        peak = max(rms) or 1
        timing.append({"dur": len(samples) / sr, "level": [round(r / peak, 2) for r in rms]})
    json.dump({"sr": sr, "lines": timing}, open(os.path.join(d, "timing.json"), "w"))
    print(key, " ".join(f"{t['dur']:.1f}" for t in timing))
