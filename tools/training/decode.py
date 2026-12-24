"""Bước 1: gom tiếng piano mẫu thành pianos48.pkl.
Cần ffmpeg, và trong thư mục này:
  npm install @audio-samples/piano-velocity4 @audio-samples/piano-velocity8 @audio-samples/piano-velocity12 tonejs-instrument-piano-mp3
  soundfonts/FluidR3_GM.js và soundfonts/MusyngKite.js: tệp acoustic_grand_piano-mp3.js của gleitz/midi-js-soundfonts
"""

import subprocess, re, base64, numpy as np, glob, os, pickle
from concurrent.futures import ThreadPoolExecutor

N = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def midi(s):
    m = re.match(r"([A-G])(#|s|b)?(-?\d)", s)
    return N[m[1]] + {"#": 1, "s": 1, "b": -1, None: 0}[m[2]] + 12 * (int(m[3]) + 1)


def dec(src, data=None):
    p = subprocess.run(
        [
            "ffmpeg",
            "-v",
            "error",
            "-i",
            "pipe:0" if data else src,
            "-t",
            "6",
            "-ac",
            "1",
            "-ar",
            "48000",
            "-f",
            "f32le",
            "-",
        ],
        input=data,
        capture_output=True,
    )
    x = np.frombuffer(p.stdout, np.float32).copy()
    e = np.abs(x)
    k = 240
    env = e[: len(e) // k * k].reshape(-1, k).max(1)
    pk = env[:40].max() if len(env) > 40 else env.max()
    i = int(np.argmax(env > 0.08 * pk))
    return x[max(0, (i - 1) * k) :]


jobs = {}
R = "node_modules/"
for v in (4, 8, 12):
    for f in glob.glob(R + f"@audio-samples/piano-velocity{v}/audio/*.ogg"):
        jobs[(f"salamander{v}", midi(os.path.basename(f)))] = (f, None)
for f in glob.glob(R + "tonejs-instrument-piano-mp3/*.mp3"):
    jobs[("vso", midi(os.path.basename(f)))] = (f, None)
for s in ("FluidR3_GM", "MusyngKite"):
    for m in re.finditer(
        r'"([A-G]b?\d)": "data:audio/mp3;base64,([^"]+)"', open(f"soundfonts/{s}.js").read()
    ):
        jobs[(s, midi(m[1]))] = ("", base64.b64decode(m[2]))
with ThreadPoolExecutor(8) as ex:
    res = list(ex.map(lambda k: (k, dec(*jobs[k])), jobs))
P = {}
for (s, n), x in res:
    if len(x) > 4800:
        P.setdefault(s, {})[n] = x
for s in P:
    print(
        s,
        len(P[s]),
        min(P[s]),
        max(P[s]),
        np.median([len(x) / 48000 for x in P[s].values()]),
        np.median([np.abs(x).max() for x in P[s].values()]),
    )
pickle.dump(P, open("pianos48.pkl", "wb"))
