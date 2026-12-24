"""Đặc trưng phổ dùng chung cho huấn luyện. Bản JS tương ứng: js/audio/features.js"""

import numpy as np

WIN = 2048
NFFT = 4096
M0 = 26
PER = 3
NB = (111 - 26) * PER + 1


def fir(taps=63, fc=5500 / 48000):
    n = np.arange(taps) - (taps - 1) / 2
    h = 2 * fc * np.sinc(2 * fc * n) * np.blackman(taps)
    return h / h.sum()


FIR = fir()


def decimate(x, f=3):
    return np.convolve(x, FIR, "same")[::f].astype(np.float32)


def bank(sr):
    W = np.zeros((NB, NFFT // 2 + 1), np.float32)
    df = sr / NFFT
    for b in range(NB):
        f = 440 * 2 ** ((M0 + b / PER - 69) / 12)
        hw = max(df, f * (2 ** (1 / 36) - 1))
        c = f / df
        r = hw / df
        k = np.arange(max(0, int(np.ceil(c - r))), min(NFFT // 2, int(np.floor(c + r))) + 1)
        w = np.maximum(0, 1 - np.abs(k - c) / r)
        if w.sum() > 0:
            W[b, k] = w / w.sum()
    return W


HANN = np.hanning(WIN + 1)[:WIN].astype(np.float32)


def spec(frames, W):
    return np.abs(np.fft.rfft(frames * HANN, NFFT, axis=-1)).astype(np.float32) @ W.T


C = 100.0
LC = np.log(1 + C)


def norm(post, pre):
    new = np.maximum(0, post - pre)
    r = post.max(-1, keepdims=True) + 1e-9
    rn = new.max(-1, keepdims=True) + 1e-9
    return np.stack(
        [np.log1p(C * post / r) / LC, np.log1p(C * pre / r) / LC, np.log1p(C * new / rn) / LC], -2
    )
