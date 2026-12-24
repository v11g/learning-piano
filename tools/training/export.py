"""Bước 4: python3 export.py ra.pt ../../assets/note-model.json"""

import torch, json, base64, sys, numpy as np
from train import *

s = torch.load(sys.argv[1], weights_only=True)
n = Net(s["l1.weight"].shape[0], s["l2.weight"].shape[0])
n.load_state_dict(s)
s = n.state_dict()
w = np.concatenate(
    [
        s[k].numpy().astype("<f4").ravel()
        for k in ("l1.weight", "l1.bias", "l2.weight", "l2.bias", "l3.weight", "l3.bias")
    ]
)
json.dump(
    dict(
        lowest=LO,
        count=NP,
        firstBand=(LO - M0) * PER,
        offsets=OFF,
        context=CTX,
        hidden=[s["l1.weight"].shape[0], s["l2.weight"].shape[0]],
        weights=base64.b64encode(w.tobytes()).decode(),
    ),
    open(sys.argv[2], "w"),
)
