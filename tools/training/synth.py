"""Bước 2: dựng các "lần gõ phím" ngẫu nhiên kèm đáp án.
python3 synth.py ra.npz SEED SỐ_MẪU đàn1,đàn2
Mỗi mẫu có nốt cũ còn ngân, nốt mới (đơn, hợp âm, hai tay, hoặc không có gì), tiếng vang phòng,
micro cắt trầm, tạp âm, tiếng gõ, lệch dây. Nhãn là các nốt VỪA được gõ.
"""

import numpy as np, pickle, sys
from multiprocessing import Pool
from feats import *

SR = 16000
LO, HI = 28, 100
P48 = pickle.load(open("pianos48.pkl", "rb"))
P = {}
for s, d in P48.items():
    P[s] = {n: decimate(x) for n, x in d.items() if 21 <= n <= 108}
    # cân mức các nốt trong một cây đàn, giữ tương quan
    g = 1 / np.median([np.abs(x).max() for x in P[s].values()])
    P[s] = {n: x * g for n, x in P[s].items()}
del P48
W16 = bank(SR)


def note(piano, n, off, L, cents):
    d = P[piano]
    k = min(d, key=lambda m: abs(m - n))
    x = d[k]
    r = 2 ** ((n - k) / 12 + cents / 1200)
    idx = (off + np.arange(L)) * r
    i = idx.astype(int)
    ok = i < len(x) - 1
    i = np.minimum(i, len(x) - 2)
    f = idx - i
    return (x[i] * (1 - f) + x[i + 1] * f) * ok


PK = [0.28, 0.36, 0.14, 0.14, 0.08]
TRI = [
    (0, 4, 7),
    (0, 3, 7),
    (0, 3, 8),
    (0, 5, 9),
    (0, 5, 8),
    (0, 4, 9),
    (0, 4, 7, 12),
    (0, 7),
    (0, 4),
    (0, 3),
    (0, 5),
    (0, 9),
    (0, 8),
    (0, 12),
]


def newset(rng, kind):
    if kind == "one":
        return [int(np.clip(rng.normal(62, 11), 33, 96))]
    if kind == "tri":
        b = int(rng.integers(40, 80))
        s = [b + i for i in TRI[rng.integers(len(TRI))]]
        if rng.random() < 0.35:
            s.append(int(np.clip(b + rng.integers(10, 28), 33, 96)))
        elif rng.random() < 0.7:
            s.append(int(np.clip(b - rng.choice([5, 7, 8, 9, 12, 12, 12, 15, 16, 17, 19, 24, 24]), 33, 96)))
        return sorted(set(s))
    if kind == "two":
        a = int(rng.integers(36, 60))
        return [a, a + int(rng.choice([12, 24, 7, 16, 19, 28, 9, 15, 10, 14, 17, 21]))]
    if kind == "rand":
        c = int(rng.integers(45, 80))
        return sorted(set(int(np.clip(x, 33, 96)) for x in rng.integers(c - 14, c + 15, rng.integers(2, 6))))
    return []


def colored(rng, L):
    e = rng.uniform(0, 2)
    X = np.fft.rfft(rng.normal(size=L))
    f = np.arange(len(X)) + 3
    y = np.fft.irfft(X / f ** (e / 2), L)
    return y / (y.std() + 1e-9)


def scene(rng, pianos):
    L = int(0.62 * SR)
    t0 = int(0.30 * SR)
    piano = pianos[rng.integers(len(pianos))]
    tune = rng.normal(0, 12)
    x = np.zeros(L)
    lab = np.zeros(HI - LO + 1, np.float32)
    kind = rng.choice(["one", "tri", "two", "rand", "none"], p=PK)
    S = newset(rng, kind)
    amp = 10 ** (rng.uniform(-22, 0) / 20)
    old = []
    if rng.random() < 0.8:
        for _ in range(rng.integers(1, 3)):
            age = rng.uniform(0.16, 2.2)
            O = newset(rng, rng.choice(["one", "tri", "two", "rand"]))
            if rng.random() < 0.35 and S:
                O = list(S) if rng.random() < 0.5 else [S[rng.integers(len(S))]] + O[:2]
            old.append((age, O))
    for age, O in old:
        rel = None if rng.random() < 0.45 else rng.uniform(max(0.0, 0.3 - age), 0.42)
        for n in set(O):
            n = int(np.clip(n, LO, HI))
            st = t0 / SR - age
            o = int(round(-st * SR))
            a = amp * 10 ** (rng.uniform(-9, 6) / 20)
            y = np.zeros(L)
            if o >= 0:
                y = note(piano, n, o, L, tune)
            else:
                y[-o:] = note(piano, n, 0, L + o, tune)
            if n in S and age < 3:  # đánh lại: tiếng cũ tắt khi nốt mới vang
                rr = t0 - int(rng.uniform(0.0, 0.06) * SR)
                y[rr:] *= np.exp(-np.arange(L - rr) / (0.03 * SR))
            elif rel is not None:
                r0 = int(rel * SR)
                y[r0:] *= np.exp(-np.arange(L - r0) / (rng.uniform(0.03, 0.12) * SR))
            x += a * y
    spread = rng.choice([0, 0.012, 0.035], p=[0.3, 0.4, 0.3])
    js = [0] + [rng.uniform(0, spread) for _ in S[1:]]
    rng.shuffle(js)
    for n, j in zip(S, js):
        if n < LO or n > HI:
            continue
        o = t0 + int(j * SR)
        a = amp * 10 ** (rng.uniform(-8, 4) / 20)
        x[o:] += a * note(piano, n, 0, L - o, tune + rng.normal(0, 3))
        lab[n - LO] = 1
    if rng.random() < 0.35:  # nốt kế tiếp rơi vào cuối cửa sổ, không gán nhãn
        o = t0 + int(rng.uniform(0.12, 0.2) * SR)
        for n in newset(rng, "one"):
            x[o:] += amp * note(piano, n, 0, L - o, tune) * 0.8
    # phòng
    if rng.random() < 0.8:
        rt = rng.uniform(0.12, 0.7)
        R = int(0.35 * SR)
        h = np.zeros(R)
        h[0] = 1
        tt = np.arange(R) / SR
        for _ in range(rng.integers(3, 9)):
            h[rng.integers(20, 800)] += rng.normal(0, 0.35)
        h += rng.normal(size=R) * np.exp(-6.9 * tt / rt) * 10 ** (rng.uniform(-38, -20) / 20) * (tt > 0.004)
        n = 2 * 8192 * 2
        x = np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(h, n), n)[:L]
    # micro: cắt trầm, nghiêng phổ, gồ ghề
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(L, 1 / SR) + 1
    hp = rng.choice([20, 80, 170, 280], p=[0.25, 0.2, 0.25, 0.3])
    H = 1 / np.sqrt(1 + (hp / f) ** 4) * (f / 1000) ** rng.uniform(-0.4, 0.4)
    for _ in range(4):
        H = H * 10 ** (rng.normal(0, 4) / 20 * np.exp(-((np.log2(f / rng.uniform(100, 5000)) / 0.5) ** 2)))
    x = np.fft.irfft(X * H, L)
    lvl = np.abs(x[t0 : t0 + 3000]).max() + 1e-4 if (S or old) else 0.05
    x += colored(rng, L) * lvl * 10 ** (-rng.uniform(14, 55) / 20)
    if rng.random() < 0.2:
        x += (
            lvl
            * 10 ** (-rng.uniform(15, 40) / 20)
            * np.sin(2 * np.pi * 50 * np.arange(L) / SR + rng.uniform(0, 6))
        )
    if kind == "none" or rng.random() < 0.06:  # tiếng gõ, nhấc phím, tiếng click
        o = t0 + int(rng.normal(0, 0.004) * SR)
        d = rng.uniform(0.002, 0.03) * SR
        b = rng.normal(size=L - o) * np.exp(-np.arange(L - o) / d)
        if rng.random() < 0.5:
            b *= np.sin(2 * np.pi * rng.uniform(80, 3000) * np.arange(L - o) / SR) * 1.4
        x[o:] += b * lvl * 10 ** (rng.uniform(-18, 6) / 20) * (1 if kind == "none" else 0.3)
    p0 = t0 + int(np.clip(rng.normal(0.004, 0.008), -0.012, 0.024) * SR)
    a = p0 + 64
    b = p0 - 96 - WIN
    return x[a : a + WIN], x[b : b + WIN], lab, len(S)


def work(a):
    seed, n, pianos = a
    rng = np.random.default_rng(seed)
    po = []
    pr = []
    la = []
    k = []
    for _ in range(n):
        q = scene(rng, pianos)
        po.append(q[0])
        pr.append(q[1])
        la.append(q[2])
        k.append(q[3])
    X = norm(spec(np.array(po, np.float32), W16), spec(np.array(pr, np.float32), W16)).astype(np.float16)
    return X, np.array(la, np.uint8), np.array(k, np.uint8)


if __name__ == "__main__":
    out, seed, n, pianos = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4].split(",")
    with Pool(4) as p:
        R = p.map(work, [(seed + i, 500, pianos) for i in range(n // 500)], 1)
    np.savez(
        out,
        X=np.concatenate([r[0] for r in R]),
        Y=np.concatenate([r[1] for r in R]),
        K=np.concatenate([r[2] for r in R]),
    )
