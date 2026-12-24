"""Làm hụt tiếng ở những chỗ ngẫu nhiên, như khi máy bận: python3 glitch.py bộ_gốc bộ_mới"""

import numpy as np, json, os, sys

src, dst = sys.argv[1:3]
os.makedirs(dst, exist_ok=True)
R = json.load(open(src + "/runs.json"))
for r in R:
    x = np.fromfile(f"{src}/{r['k']}.f32", "<f4")
    rng = np.random.default_rng(r["k"])
    t = 0
    kind = ["zero", "cut"][r["k"] % 2]
    r["proc"] = kind
    cut = []
    while True:
        t += rng.exponential(1.2)
        i = int(t * 16000)
        n = int(rng.uniform(0.003, 0.03) * 16000)
        if i + n >= len(x):
            break
        if kind == "zero":
            x[i : i + n] = 0
        else:
            x[i:-n] = x[i + n :]
            cut.append((t, n / 16000))
    if cut:
        for q in r["truth"]:
            q["t"] -= 0  # lệch dồn được bù bên dưới
        acc = 0
        ev = sorted(cut)
        for q in r["truth"]:
            s = sum(d for tt, d in ev if tt < q["t"])
            q["t"] -= s
    x.tofile(f"{dst}/{r['k']}.f32")
json.dump(R, open(dst + "/runs.json", "w"))
