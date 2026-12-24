"""Bước 3b: huấn luyện trên dữ liệu của scenes.py, WORK/train/s90.npz dùng để thử:
WORK=thư_mục python3 finetune.py ra.pt SỐ_PHÚT 32 32 [tiếp_từ.pt]"""

import os, sys

WORK = os.environ.get("WORK", ".")
import numpy as np, torch, time, glob
import torch.nn.functional as F
from train import Net, OFF, CTX

out, mins, c1, c2 = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
init = sys.argv[5] if len(sys.argv) > 5 else None
torch.set_num_threads(4)
torch.manual_seed(0)


def load(fs):
    X = []
    Y = []
    for f in fs:
        d = np.load(f)
        ok = np.isfinite(d["X"]).all((1, 2))
        X.append(d["X"][ok])
        Y.append(d["Y"][ok])
    return torch.from_numpy(np.concatenate(X)), torch.from_numpy(np.concatenate(Y))


X, Y = load([f for f in sorted(glob.glob(WORK + "/train/s*.npz")) if "s90" not in f])
XT, YT = load([WORK + "/train/s90.npz"])
net = Net(c1, c2)
if init:
    net.load_state_dict(torch.load(init))
print(sum(p.numel() for p in net.parameters()), len(X), flush=True)


def ev():
    with torch.no_grad():
        p = torch.cat([torch.sigmoid(net(XT[i : i + 1000].float())) for i in range(0, len(XT), 1000)])
    pos = YT == 1
    neg = YT == 0
    k = pos.sum(1)
    r = []
    for name, m in (("không", k == 0), ("đơn", k == 1), ("2+", k >= 2)):
        q = p[m]
        a = pos[m]
        b = neg[m]
        r.append(
            f"{name}: "
            + " ".join(
                f"{th}:{(q[a]>th).float().mean() if a.any() else 0:.4f}/{((q>th)&b).sum()/m.sum():.4f}"
                for th in (0.3, 0.5, 0.8, 0.95)
            )
        )
    return " | ".join(r)


print("đầu", ev(), flush=True)
opt = torch.optim.AdamW(net.parameters(), 2e-3, weight_decay=1e-4)
t = time.time()
step = 0
W = torch.tensor([1.0, 2.0, 0.0])
while (el := (time.time() - t) / 60) < mins:
    for g in opt.param_groups:
        g["lr"] = (1.2e-3 if init else 2.5e-3) * (1 - el / mins) + 2e-5
    i = torch.randint(0, len(X), (192,))
    x = X[i].float()
    y = Y[i].long()
    if step % 2:
        x = x + torch.randn_like(x) * 0.01
    # nghiêng phổ, che ngẫu nhiên vài vạch
    if step % 3 == 0:
        x = x * (1 + 0.12 * torch.randn(len(x), 1, 1))
    l = net(x)
    loss = (F.binary_cross_entropy_with_logits(l, (y == 1).float(), reduction="none") * W[y]).mean()
    opt.zero_grad()
    loss.backward()
    opt.step()
    step += 1
    if step % 3000 == 0:
        print(step, round(loss.item(), 5), ev(), flush=True)
        torch.save(net.state_dict(), out)
torch.save(net.state_dict(), out)
print("xong", step, ev())
