"""Dựng âm thanh thử từ performances.json: python3 render.py perf.json pianos48.pkl TÊN_ĐÀN PHÒNG out_dir [sr]
PHÒNG: khô | phòng | ồn | laptop. pianos48.pkl do tools/training/decode.py tạo."""

import sys, json, pickle, numpy as np, os
from multiprocessing import Pool
from scipy import signal

perf, pk, piano, room, out = sys.argv[1:6]
SR = 48000
OUTSR = int(sys.argv[6]) if len(sys.argv) > 6 else SR
P = pickle.load(open(pk, "rb"))[piano]
G = 1 / np.median([np.abs(x).max() for x in P.values()])
R = {
    "khô": dict(rt=0, snr=60, hp=0, cents=0),
    "phòng": dict(rt=0.45, snr=35, hp=60, cents=8),
    "ồn": dict(rt=0.6, snr=18, hp=100, cents=-14),
    "laptop": dict(rt=0.4, snr=28, hp=220, cents=22),
}[room]


def one(a):
    k, p = a
    rng = np.random.default_rng(k * 31 + 5)
    L = int((max(n["t"] + n["dur"] for n in p["notes"]) + 1) * SR)
    x = np.zeros(L + SR, np.float32)
    last = {}
    for n in sorted(p["notes"], key=lambda n: n["t"]):
        m = min(P, key=lambda q: abs(q - n["midi"]))
        s = P[m]
        r = 2 ** ((n["midi"] - m) / 12 + R["cents"] / 1200)
        d = n["dur"]
        nxt = [q["t"] for q in p["notes"] if q["midi"] == n["midi"] and q["t"] > n["t"] + 0.02]
        if nxt:
            d = min(d, min(nxt) - n["t"])
        N = int((d + 0.25) * SR)
        i = np.arange(N) * r
        i = i[i < len(s) - 2]
        f = i - i.astype(int)
        y = s[i.astype(int)] * (1 - f) + s[i.astype(int) + 1] * f
        rel = int(d * SR)
        if rel < len(y):
            y[rel:] *= np.exp(-np.arange(len(y) - rel) / (0.05 * SR))
        o = int(n["t"] * SR)
        y = y[: len(x) - o]
        x[o : o + len(y)] += y * G * 0.2 * 10 ** (n["vel"] / 20)
    if R["rt"]:
        h = np.zeros(int(0.5 * SR))
        h[0] = 1
        t = np.arange(len(h)) / SR
        for _ in range(6):
            h[rng.integers(100, 2400)] += rng.normal(0, 0.3)
        h += rng.normal(size=len(h)) * np.exp(-6.9 * t / R["rt"]) * 10 ** (-32 / 20) * (t > 0.004)
        x = signal.oaconvolve(x, h.astype(np.float32))
    if R["hp"]:
        x = signal.sosfilt(signal.butter(2, R["hp"], "high", fs=SR, output="sos"), x)
    x = x[:L]
    lvl = np.sqrt(np.mean(x**2))
    nz = signal.lfilter([1], [1, -0.9], rng.normal(size=L))
    x = x + nz / nz.std() * lvl * 10 ** (-R["snr"] / 20)
    if room == "ồn":
        x += lvl * 0.08 * np.sin(2 * np.pi * 50 * np.arange(L) / SR)
    x *= 0.1 / np.abs(x).max() * rng.uniform(0.6, 3)
    if OUTSR != SR:
        i = np.arange(int(L * OUTSR / SR)) * SR / OUTSR
        x = np.interp(i, np.arange(L), x)
    x.astype("<f4").tofile(f'{out}/{p["id"]}.f32')


if __name__ == "__main__":
    os.makedirs(out, exist_ok=True)
    with Pool(4) as pool:
        pool.map(one, list(enumerate(json.load(open(perf)))), 2)
