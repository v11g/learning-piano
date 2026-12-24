"""Bước 2: chơi ngẫu nhiên trên các đàn dùng để học, lấy đúng những chỗ bộ nghe JS cho là có tiếng gõ, gắn nhãn nốt vừa gõ.
WORK=thư_mục python3 scenes.py SỐ SEED SỐ_LƯỢT "cơ:đàn,đàn" "điện:đàn" ...  → WORK/train/sSỐ.npz"""

import os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "../../tests/listening"))
import runs as R, numpy as np, json, os, subprocess, shutil
from multiprocessing import Pool

SR = 16000
LO, HI = 28, 100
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
    (0, 4, 7, 10),
    (0, 3, 6),
]


def music(rng):
    """→ steps, giây/tick, kiểu"""
    kind = rng.choice(["line", "leap", "chord", "two", "broken", "rand"], p=[0.36, 0.1, 0.16, 0.2, 0.1, 0.08])
    n = int(rng.integers(14, 26))
    steps = []
    t = 0
    maj = [0, 2, 4, 5, 7, 9, 11]
    key = int(rng.integers(12))
    sc = [m for m in range(LO, HI + 1) if (m - key) % 12 in maj]
    c = int(rng.normal(64, 9))
    i = int(np.clip(min(range(len(sc)), key=lambda j: abs(sc[j] - c)), 3, len(sc) - 4))
    b = int(rng.integers(38, 56))
    for k in range(n):
        d = float(rng.choice([0.5, 1, 1, 1, 1.5, 2])) if kind != "broken" else 0.5
        if kind in ("line", "two"):
            i = int(np.clip(i + rng.choice([-2, -1, -1, 0, 0, 1, 1, 2]), 2, len(sc) - 3))
            ns = [sc[i]]
        elif kind == "leap":
            i = int(np.clip(i + rng.integers(-8, 9), 2, len(sc) - 3))
            ns = [sc[i]]
        elif kind == "chord":
            r = int(rng.integers(44, 78))
            ns = [r + q for q in TRI[rng.integers(len(TRI))]]
        elif kind == "broken":
            r = b + TRI[rng.integers(4)][k % 3] + 12 * int(rng.random() < 0.3)
            ns = [r] + ([sc[i]] if rng.random() < 0.25 else [])
        else:
            ns = list(rng.integers(40, 88, rng.integers(1, 5)))
        if kind == "two" and k % 2 == 0:
            ns = ns + [b + q for q in TRI[rng.integers(len(TRI))][: int(rng.integers(1, 4))]]
        if kind == "chord" and rng.random() < 0.5:
            ns.append(int(ns[0] - rng.choice([5, 7, 12, 12, 19, 24])))
        ns = sorted({int(np.clip(m, LO + 2, HI - 2)) for m in ns})
        steps.append(
            dict(
                start=t,
                notes=[
                    dict(midi=m, ticks=d * (1 if kind != "two" or m > 58 else 2), hand="R" if m > 57 else "L")
                    for m in ns
                ],
            )
        )
        t += d
    return steps, rng.uniform(0.22, 1.0) if kind != "broken" else rng.uniform(0.3, 0.8), kind


def one(a):
    out, k, group, inst, seed = a
    rng = np.random.default_rng(seed)
    steps, sec, kind = music(rng)
    R._material = (steps, sec)
    m = R.render((out, k, group, inst, seed + 7, 0.0, None))
    x = np.fromfile(f"{out}/{k}.f32", "<f4").copy()
    if rng.random() < 0.45:  # hụt tiếng, tiếng gõ, tiếng động lạ
        t = 0
        kk = rng.integers(3)
        rate = rng.uniform(0.4, 2.5)
        sh = []
        while True:
            t += rng.exponential(rate)
            i = int(t * SR)
            n = int(rng.uniform(0.002, 0.035) * SR)
            if i + n + 3000 >= len(x):
                break
            if kk == 0:
                x[i : i + n] = 0
            elif kk == 1:
                x[i:-n] = x[i + n :].copy()
                sh.append((t, n / SR))
            else:
                b = R.thump(rng, 3000) * np.abs(x[max(0, i - 4000) : i + 4000]).max() * rng.uniform(0.03, 1)
                x[i : i + 3000] += (
                    b
                    / (np.abs(b).max() + 1e-12)
                    * np.abs(x[max(0, i - 4000) : i + 4000]).max()
                    * rng.uniform(0.03, 0.9)
                )
        for q in m["notes"]:
            q[0] -= sum(d for tt, d in sh if tt < q[0])
    x.astype("<f4").tofile(f"{out}/{k}.f32")
    return m


if __name__ == "__main__":
    idx, seed, n = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3])
    inst = [(a.split(":")[0], i) for a in sys.argv[4:] for i in a.split(":")[1].split(",")]
    out = f"{R.WORK}/train/tmp{idx}"
    os.makedirs(out, exist_ok=True)
    rng = np.random.default_rng(seed)
    jobs = [(out, k, *inst[rng.integers(len(inst))], seed * 1000003 + k * 13) for k in range(n)]
    with Pool(4) as p:
        M = p.map(one, jobs, 4)
    json.dump(M, open(out + "/runs.json", "w"))
    subprocess.run(["node", os.path.join(HERE, "extract.mjs"), out], check=True)
    X = []
    Y = []
    K = []
    for w in range(4):
        meta = json.load(open(f"{out}/x{w}.json"))
        F = np.fromfile(f"{out}/x{w}.f32", "<f4").reshape(len(meta), 3, -1)
        for (k, t), f in zip(meta, F):
            y = np.zeros(HI - LO + 1, np.uint8)
            amb = False
            for q in M[k]["notes"]:
                d = q[0] - t
                if -0.045 <= d <= 0.055:
                    y[q[1] - LO] = 1
                elif -0.075 < d < -0.045 or 0.055 < d < 0.085:
                    amb = True
                    y[q[1] - LO] = 2  # mập mờ, không tính lỗi
            X.append(f.astype(np.float16))
            Y.append(y)
            K.append((y == 1).sum())
    np.savez(f"{R.WORK}/train/s{idx}.npz", X=np.array(X), Y=np.array(Y), K=np.array(K, np.uint8))
    shutil.rmtree(out)
    print(idx, len(X), "đỉnh, không nốt:", np.mean(np.array(K) == 0), flush=True)
