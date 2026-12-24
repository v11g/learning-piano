"""Bước 1: gom mọi tiếng đàn về 16 kHz thành bank16.pkl = {đàn: {midi: [(lực gõ, mẫu)]}}.
Chạy trong thư mục có bank/ (soundfont.mjs ghi), pianos48.pkl (decode.py ghi) và node_modules/ với các gói
@audio-samples/piano-velocity2, 6, 10, @audio-samples/piano-release, @minicut/music-samples-1 và -2."""

import numpy as np, json, glob, pickle, subprocess, re, os, sys
from feats import FIR
from scipy.signal import fftconvolve
from concurrent.futures import ThreadPoolExecutor


def dec16(x):
    return fftconvolve(x, FIR, "same")[::3].astype(np.float32)


def trim(x):
    k = 240
    e = np.abs(x[: len(x) // k * k]).reshape(-1, k).max(1)
    pk = e[:60].max()
    i = int(np.argmax(e > 0.08 * pk))
    return x[max(0, (i - 1) * k) :]


B = {}
for j in sorted(glob.glob("bank/*.json")):
    name = os.path.basename(j)[:-5]
    a = np.fromfile(j[:-5] + ".f32", np.float32)
    d = {}
    for n, v, o, L, R in json.load(open(j)):
        x = a[o : o + L]
        if np.abs(x).max() < 1e-4:
            continue
        d.setdefault(n, []).append((v, dec16(trim(x))))
    B[name] = d
    print(name, len(d))
P = pickle.load(open("pianos48.pkl", "rb"))
for k in ("vso", "FluidR3_GM", "MusyngKite"):
    B[k] = {n: [(80, dec16(x))] for n, x in P[k].items()}
NN = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def dec(f):
    p = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", f, "-t", "5", "-ac", "1", "-ar", "48000", "-f", "f32le", "-"],
        capture_output=True,
    )
    return trim(np.frombuffer(p.stdout, np.float32).copy())


S = {}


def velo(v, files):
    for f in files:
        m = re.match(r"([A-G])(#|s|b)?(-?\d)", os.path.basename(f))
        n = NN[m[1]] + {"#": 1, "s": 1, "b": -1, None: 0}[m[2]] + 12 * (int(m[3]) + 1)
        S.setdefault(n, []).append((v, dec16(dec(f))))


for v in (2, 6, 10):
    velo(v * 8, glob.glob(f"node_modules/@audio-samples/piano-velocity{v}/audio/*.ogg"))
for v in (4, 8, 12):
    for n, x in P[f"salamander{v}"].items():
        S.setdefault(n, []).append((v * 8, dec16(x)))
B["salamander"] = {n: sorted(l, key=lambda q: q[0]) for n, l in S.items()}
V = {}
fs = glob.glob("node_modules/@minicut/music-samples-*/VSCO-2-CE/Keys/Upright Piano/*.wav")
for f in fs:
    n = 21 + 2 * int(re.search(r"_(\d+)\.wav", f)[1])
    V[n] = [(80, dec16(dec(f)))]
B["vsco-player"] = V
B["_release"] = [
    dec16(dec(f)) for f in sorted(glob.glob("node_modules/@audio-samples/piano-release/audio/*.ogg"))
]
pickle.dump(B, open("bank16.pkl", "wb"))


# kiểm cao độ
def f0(x, n):
    y = x[1600 : 1600 + 8192]
    y = y * np.hanning(len(y))
    X = np.abs(np.fft.rfft(y, 65536))
    best = []
    for m in range(n - 14, n + 15):
        f = 440 * 2 ** ((m - 69) / 12)
        s = sum(
            X[max(0, int(h * f * 65536 / 16000) - 6) : int(h * f * 65536 / 16000) + 7].max() / h**0.5
            for h in range(1, 7)
            if h * f < 5000
        )
        best.append((s, m))
    return max(best)[1] - n


for k, d in B.items():
    if k != "_release":
        print(
            k,
            len(d),
            min(d),
            max(d),
            "lệch cao độ:",
            {n: f0(l[-1][1], n) for n, l in d.items() if 40 <= n <= 80 and f0(l[-1][1], n)},
        )
