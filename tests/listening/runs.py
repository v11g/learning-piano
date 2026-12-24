"""Dựng các lượt tập trọn bài như người mới: tay không đều, giữ phím chồng nhau, khựng, gõ nhầm có chủ ý.
Rồi cho qua loa của đàn, phòng, micro, tạp âm, bộ khử ồn và tự chỉnh âm lượng của máy.
  WORK=thư_mục N=30 LESSONS=1-16 python3 runs.py out_dir SEED "cơ:đàn,đàn" "điện:đàn" "ep:đàn" "nhỏ:đàn"
Cần bank16.pkl (tools/training/bank.py) và scores.json (scores.mjs) trong WORK."""

import numpy as np, pickle, json, sys, os
from multiprocessing import Pool
from scipy.signal import oaconvolve, butter, sosfilt

SR = 16000
WORK = os.environ.get("WORK", ".")
B = pickle.load(open(os.path.join(WORK, "bank16.pkl"), "rb"))
REL = B.pop("_release")
G = {}
for k, d in B.items():
    G[k] = 1 / np.median([np.abs(x).max() for l in d.values() for v, x in l if v >= 60])
LO, HI = [int(q) for q in os.environ.get("LESSONS", "1-16").split("-")]
SC = json.load(open(os.path.join(WORK, "scores.json")))


def sample(inst, n, vel, cents, L, rng):
    d = B[inst]
    k = min(d, key=lambda m: abs(m - n))
    l = d[k]
    j = min(range(len(l)), key=lambda i: abs(l[i][0] - vel))
    v, x = l[j]
    r = 2 ** ((n - k) / 12 + cents / 1200)
    idx = np.arange(L) * r
    idx = idx[idx < len(x) - 2]
    i = idx.astype(int)
    f = (idx - i).astype(np.float32)
    y = x[i] * (1 - f) + x[i + 1] * f
    return y * G[inst] * 10 ** ((vel - v) / 127 * 30 / 20)


def thump(rng, L=1600):
    # tiếng cơ của phím: cục trầm + lách cách
    t = np.arange(L) / SR
    a = np.exp(-t / rng.uniform(0.006, 0.02)) * np.sin(
        2 * np.pi * rng.uniform(70, 220) * t + rng.uniform(0, 6)
    )
    b = rng.normal(size=L) * np.exp(-t / rng.uniform(0.002, 0.008))
    return a + rng.uniform(0.1, 0.8) * b


def rir(rt, wet, rng, dur=None):
    n = int(min(1.6, rt * 1.1) * SR)
    t = np.arange(n) / SR
    h = rng.normal(size=n) * np.exp(-6.9 * t / rt)
    h *= t > rng.uniform(0.003, 0.015)
    X = np.fft.rfft(h)
    f = np.fft.rfftfreq(n, 1 / SR)
    X /= (1 + (f / rng.uniform(2000, 6000)) ** 2) ** 0.5
    h = np.fft.irfft(X, n)
    h *= wet / np.sqrt((h**2).sum() + 1e-12)
    h[0] += 1
    for _ in range(rng.integers(2, 7)):
        h[rng.integers(15, 500)] += rng.normal(0, 0.25)
    return h.astype(np.float32)


def eq(x, rng, hp, lp, tilt, bumps):
    n = len(x)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, 1 / SR) + 1
    H = 1 / np.sqrt(1 + (hp / f) ** 4) / np.sqrt(1 + (f / lp) ** 4) * (f / 1000) ** tilt
    for _ in range(4):
        H = H * 10 ** (
            rng.normal(0, bumps) / 20 * np.exp(-((np.log2(f / rng.uniform(100, 5000)) / 0.4) ** 2))
        )
    return np.fft.irfft(X * H, n)


def ns(x, rng, floor):
    """Khử ồn kiểu cuộc gọi: ước lượng nền theo phân vị trong ~1 giây rồi trừ (Wiener)."""
    W = 512
    H = 128
    w = np.hanning(W + 1)[:W]
    n = (len(x) - W) // H
    F = np.lib.stride_tricks.sliding_window_view(x, W)[::H][:n] * w
    X = np.fft.rfft(F, axis=1)
    P = np.abs(X)
    logq = np.log(P[:20].mean(0) + 1e-7)
    G = np.ones(X.shape[1])
    out = np.zeros(len(x) + W)
    wsum = np.zeros(len(x) + W)
    q = 0.3
    step = rng.uniform(0.015, 0.05)
    for i in range(n):
        lp = np.log(P[i] + 1e-7)
        logq += np.where(lp > logq, step * q / 0.5 * 2, -step * (1 - q) / 0.5 * 2)
        N = np.exp(logq) * 1.3
        g = np.maximum(floor, 1 - (N / (P[i] + 1e-9)) ** 1.2)
        G = 0.55 * G + 0.45 * g if False else np.where(g > G, 0.3 * G + 0.7 * g, 0.7 * G + 0.3 * g)
        y = np.fft.irfft(X[i] * G, W) * w
        out[i * H : i * H + W] += y
        wsum[i * H : i * H + W] += w * w
    return (out / np.maximum(wsum, 0.3))[: len(x)]


def agc(x, rng):
    H = 160
    n = len(x) // H
    e = np.abs(x[: n * H]).reshape(n, H).max(1)
    g = 1.0
    env = 1e-4
    tgt = 0.25
    gs = np.zeros(n)
    for i in range(n):
        env = max(e[i], env * 0.996)
        want = min(tgt / (env + 1e-6), 60)
        g = g + (want - g) * (0.25 if want < g else 0.006)
        gs[i] = g
    y = x[: n * H] * np.repeat(gs, H)
    y = np.clip(y, -0.9, 0.9)
    return np.concatenate([y, np.zeros(len(x) - n * H)])


def perform(steps, sec, rng, style, wrongp):
    notes = []
    truth = []
    t = 0.7
    prev = None
    lv = rng.uniform(48, 92)
    for i, s in enumerate(steps):
        nx = steps[i + 1]["start"] if i + 1 < len(steps) else s["start"] + max(n["ticks"] for n in s["notes"])
        gap = max(0.16, (nx - s["start"]) * sec * np.exp(rng.normal(0, 0.07 + 0.05 * style["uneven"])))
        if rng.random() < 0.06 * style["uneven"]:
            gap += rng.uniform(0.3, 1.2)
        ms = [n["midi"] for n in s["notes"]]
        if rng.random() < wrongp:
            w = int(rng.choice(ms) + rng.choice([-2, -1, 1, 2]))
            if w not in ms:
                notes.append([t, w, rng.uniform(0.2, 0.5), lv + rng.normal(0, 6)])
                truth.append(dict(t=t, step=i, midis=[w], wrong=True))
                t += rng.uniform(0.5, 1.1)
        truth.append(dict(t=t, step=i, midis=ms, wrong=False))
        roll = rng.uniform(0, 0.03) if len(ms) > 1 else 0
        for n in s["notes"]:
            full = (
                n["ticks"] * sec * (gap / max(1e-6, (nx - s["start"]) * sec)) if len(s["notes"]) > 1 else gap
            )
            hold = max(0.1, full * rng.uniform(0.75, 0.98))
            if rng.random() < style["legato"]:
                hold = full + rng.uniform(0, 0.12)
            if rng.random() < style["hang"]:
                hold = full + rng.uniform(0.1, 0.9)
            if style.get("pedal") and s.get("ring"):  # pedal giữ mọi nốt tới lúc đổi
                hold = max(hold, (s["ring"] - s["start"]) * sec * rng.uniform(0.9, 1.05))
            notes.append(
                [
                    t + (rng.uniform(0, roll) if n is not s["notes"][0] else 0),
                    n["midi"],
                    hold,
                    np.clip(lv + rng.normal(0, 7) - (4 if n["hand"] == "L" else 0), 25, 115),
                ]
            )
        t += gap
    return notes, truth, t


_material = None


def render(a):
    out, k, group, inst, seed, wrongp, pid = a
    rng = np.random.default_rng(seed)
    cand = (
        []
        if _material
        else [
            s
            for s in SC
            if (s["id"] == pid if pid else LO <= s["lesson"] <= HI and s["id"] != "nam-not-phai")
        ]
    )
    if _material:
        steps, sec = _material
        s = dict(id="-")
    else:
        s = cand[rng.integers(len(cand))]
        steps = s["steps"]
        if len(steps) > 40:  # bài dài: lấy một đoạn 40 lần gõ ở chỗ bất kỳ
            at = rng.integers(len(steps) - 39)
            steps = steps[at : at + 40]
        sec = 60 / (s["tempo"] * rng.uniform(0.55, 1.05)) / s["beat"]
    style = dict(
        uneven=rng.random() ** 2 * 2,
        legato=rng.choice([0.1, 0.5, 0.9]),
        hang=rng.choice([0, 0.08, 0.3], p=[0.5, 0.3, 0.2]),
        pedal=rng.random() < 0.75,
    )
    notes, truth, end = perform(steps, sec, rng, style, wrongp)
    L = int((end + 1.5) * SR)
    x = np.zeros(L)
    th = np.zeros(L)
    cents = rng.normal(0, 10) if group != "cơ" else rng.normal(-5, 14)
    thl = 10 ** (rng.uniform(-40, -16) / 20) * (1 if rng.random() < 0.7 else 0.2)
    for t, m, h, v in notes:
        o = int(t * SR)
        nxt = [q[0] for q in notes if q[1] == m and q[0] > t + 0.03]
        if nxt:
            h = min(h, min(nxt) - t - rng.uniform(0.0, 0.05))
            h = max(h, 0.04)
        n = int((h + 0.45) * SR)
        y = sample(inst, m, v, cents, n, rng).copy()
        r = int(h * SR)
        if r < len(y):
            y[r:] *= np.exp(-np.arange(len(y) - r) / (rng.uniform(0.03, 0.09) * SR))
        y = y[: L - o]
        x[o : o + len(y)] += y
        b = thump(rng) * thl * rng.uniform(0.4, 1)
        e = min(L, o + len(b))
        th[o:e] += b[: e - o]
        q = o + r
        if q < L:
            b = (
                REL[rng.integers(len(REL))][:3000].copy()
                if group == "cơ" and rng.random() < 0.6
                else thump(rng)
            )
            b = b / (np.abs(b).max() + 1e-9) * thl * rng.uniform(0.2, 0.9)
            e = min(L, q + len(b))
            th[q:e] += b[: e - q]
    if group != "cơ":  # vang có sẵn trong đàn rồi qua loa của đàn
        if rng.random() < 0.7:
            x = oaconvolve(x, rir(rng.uniform(0.8, 2.2), rng.uniform(0.08, 0.35), rng))[:L]
        small = group == "nhỏ"
        x = eq(
            x,
            rng,
            rng.uniform(150, 320) if small else rng.uniform(60, 160),
            rng.uniform(4000, 9000),
            rng.uniform(-0.2, 0.2),
            4 if small else 2.5,
        )
        if small:
            g = np.abs(x).max() * rng.uniform(0.5, 1.2)
            x = np.tanh(x / g) * g
    x = x + th
    x = oaconvolve(x, rir(rng.uniform(0.2, 0.8), 10 ** (rng.uniform(-14, 0) / 20), rng))[:L]
    mic = rng.choice(["laptop", "phone", "tablet"])
    x = eq(
        x,
        rng,
        {"laptop": rng.uniform(120, 260), "phone": rng.uniform(80, 200), "tablet": rng.uniform(80, 160)}[mic],
        7500,
        rng.uniform(-0.3, 0.3),
        3,
    )
    snr = rng.choice([45, 32, 22, 14], p=[0.3, 0.35, 0.25, 0.1])
    e = rng.uniform(0.3, 1.6)
    X = np.fft.rfft(rng.normal(size=L))
    X /= (np.arange(len(X)) + 30) ** (e / 2)
    nz = np.fft.irfft(X, L)
    pk = np.percentile(np.abs(x), 99.5)
    x = x + nz / nz.std() * pk * 0.3 * 10 ** (-snr / 20)
    lev = 10 ** (rng.uniform(-42, -8) / 20)
    x = x / np.abs(x).max() * lev + rng.normal(size=L) * 2e-5
    proc = str(
        rng.choice(
            ["thường", "khử ồn", "tự chỉnh âm lượng", "cả hai", "tai nghe BT"], p=[0.4, 0.2, 0.1, 0.15, 0.15]
        )
    )
    if proc in ("khử ồn", "cả hai"):
        x = ns(x, rng, 10 ** (-rng.uniform(8, 20) / 20))
    if proc in ("tự chỉnh âm lượng", "cả hai"):
        x = agc(x, rng)
    if proc == "tai nghe BT":
        x = sosfilt(butter(4, rng.choice([3500, 7000]), "low", fs=SR, output="sos"), x)
        x = np.round(x * 3000) / 3000 if np.abs(x).max() > 0.05 else x
    x.astype("<f4").tofile(f"{out}/{k}.f32")
    return dict(
        k=k,
        notes=[[float(q[0]), int(q[1]), float(q[2]), float(q[3])] for q in notes],
        proc=proc,
        group=group,
        inst=inst,
        piece=s["id"],
        mic=str(mic),
        snr=int(snr),
        lev=float(20 * np.log10(lev)),
        legato=float(style["legato"]),
        hang=float(style["hang"]),
        thump=float(20 * np.log10(thl)),
        steps=[[n["midi"] for n in q["notes"]] for q in steps],
        main=[q.get("main") for q in steps] if "main" in steps[0] else None,
        truth=[
            dict(t=float(q["t"]), step=q["step"], midis=[int(m) for m in q["midis"]], wrong=q["wrong"])
            for q in truth
        ],
    )


if __name__ == "__main__":
    out, seed = sys.argv[1], int(sys.argv[2])
    os.makedirs(out, exist_ok=True)
    N = int(os.environ.get("N", 12))
    jobs = []
    for a in sys.argv[3:]:
        g, l = a.split(":")
        for inst in l.split(","):
            for i in range(N):
                jobs.append(
                    (
                        out,
                        len(jobs),
                        g,
                        inst,
                        seed * 100000 + len(jobs),
                        0.0 if i % 3 else 0.12,
                        None if i % 3 == 2 or HI != 16 else "nam-not-phai",
                    )
                )
    with Pool(4) as p:
        R = p.map(render, jobs, 2)
    json.dump(R, open(out + "/runs.json", "w"))
    print(len(R), "lượt", sum(len(r["truth"]) for r in R), "lần gõ")
