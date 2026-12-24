"""Bước 3: huấn luyện mạng nhỏ. Kiến trúc phải khớp js/audio/note-model.js.
python3 train.py tap1.npz,tap2.npz thu.npz ra.pt SỐ_PHÚT [SỐ_LUỒNG] [tiếp_từ.pt]
"""

import numpy as np, torch, sys, time, json
import torch.nn as nn, torch.nn.functional as F
from feats import NB, M0, PER

LO, HI = 28, 100
NP = HI - LO + 1
H = [round(36 * np.log2(h)) for h in range(1, 13)] + [-36, -57, -21, 21, 48]
OFF = [h + d for h in H for d in (-2, -1, 0, 1, 2)]
CTX = [0, -1, 1, -2, 2, -5, 5, -7, 7, -12, 12, -19, 19, -24, 24]


class Net(nn.Module):
    def __init__(s, c1=32, c2=32):
        super().__init__()
        s.pad = 80
        s.register_buffer(
            "idx", torch.tensor([[(p - M0) * PER + o + s.pad for o in OFF] for p in range(LO, HI + 1)])
        )
        s.l1 = nn.Linear(len(OFF) * 3, c1)
        s.l2 = nn.Linear(c1 * len(CTX), c2)
        s.l3 = nn.Linear(c2, 1)

    def forward(s, x):
        x = F.pad(x, (s.pad, 140))
        z = x[:, :, s.idx].permute(0, 2, 1, 3).flatten(2)  # B,P,3*O
        z = F.leaky_relu(s.l1(z), 0.1)
        z = F.pad(z, (0, 0, 24, 24))
        z = torch.cat([z[:, 24 + c : 24 + c + NP] for c in CTX], -1)
        return s.l3(F.leaky_relu(s.l2(z), 0.1))[..., 0]


def ev(net, X, Y):
    net.eval()
    with torch.no_grad():
        p = torch.cat([torch.sigmoid(net(X[i : i + 1000].float())) for i in range(0, len(X), 1000)]).numpy()
    net.train()
    return p


if __name__ == "__main__":
    tr, te, out, mins = sys.argv[1].split(","), sys.argv[2], sys.argv[3], float(sys.argv[4])
    torch.set_num_threads(int(sys.argv[5]) if len(sys.argv) > 5 else 4)
    torch.manual_seed(0)
    D = [np.load(t) for t in tr]
    X = torch.from_numpy(np.concatenate([d["X"] for d in D]))
    Y = torch.from_numpy(np.concatenate([d["Y"] for d in D])).float()
    T = np.load(te)
    XT = torch.from_numpy(T["X"])
    YT = T["Y"] > 0
    net = Net()
    if len(sys.argv) > 6:
        net.load_state_dict(torch.load(sys.argv[6]))
    print(sum(p.numel() for p in net.parameters()), len(X))
    opt = torch.optim.AdamW(net.parameters(), 2e-3, weight_decay=1e-4)
    t = time.time()
    step = 0
    B = 128
    while (el := (time.time() - t) / 60) < mins:
        for g in opt.param_groups:
            g["lr"] = 2e-3 * (1 - el / mins) + 2e-5
        i = torch.randint(0, len(X), (B,))
        x = X[i].float()
        if step % 2:
            x = x + torch.randn_like(x) * 0.01
        l = net(x)
        loss = F.binary_cross_entropy_with_logits(l, Y[i], pos_weight=torch.tensor(2.0))
        opt.zero_grad()
        loss.backward()
        opt.step()
        step += 1
    p = ev(net, XT, YT)
    print("steps", step, "loss", loss.item())
    k = T["K"]
    for name, m in (("đơn", k == 1), ("2+", k >= 2)):
        q, y = p[m], YT[m]
        for th in (0.2, 0.3, 0.5, 0.7, 0.8):
            print(
                name,
                th,
                "recall %.4f  báo nhầm/lần %.4f" % ((q[y] > th).mean(), ((q > th) & ~y).sum() / m.sum()),
            )
    q = p[k == 0]
    print("không có nốt: báo nhầm/lần", (q > 0.5).sum(1).mean(), (q > 0.8).sum(1).mean())
    torch.save(net.state_dict(), out)
