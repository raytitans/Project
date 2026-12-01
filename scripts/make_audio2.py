"""SFX halus + musik bed untuk gaya "Ledger Green" (design_2.md).
Output: public/sfx2/*.wav dan public/music2.wav. Sintesis lokal, bebas royalti.
Pakai: python3 scripts/make_audio2.py public
"""
import os
import sys
import wave

import numpy as np

SR = 44100
OUT = sys.argv[1] if len(sys.argv) > 1 else "public"
os.makedirs(os.path.join(OUT, "sfx2"), exist_ok=True)
rng = np.random.default_rng(11)


def save(name, x, peak=0.9):
    x = np.asarray(x, dtype=float)
    if x.ndim == 1:
        x = np.stack([x, x], 1)
    x = x / (np.abs(x).max() + 1e-9) * peak
    with wave.open(os.path.join(OUT, name), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())


def t(d):
    return np.arange(int(SR * d)) / SR


def lp(x, a):
    y = np.zeros_like(x)
    s = 0.0
    a = np.broadcast_to(a, x.shape)
    for i in range(len(x)):
        s += a[i] * (x[i] - s)
        y[i] = s
    return y


def hp(x, a):
    return x - lp(x, a)


# air: whoosh udara sangat halus 220 ms
n = int(SR * 0.22)
p = np.linspace(0, 1, n)
shape = np.sin(np.pi * p) ** 1.5
x = hp(lp(rng.standard_normal(n), 0.05 + 0.12 * shape), 0.01) * shape
save("sfx2/air.wav", x)

# key: tik keyboard lembut (3 variasi)
for k in range(3):
    d = 0.05
    tt = t(d)
    f = 1800 + 600 * k
    x = 0.6 * np.sin(2 * np.pi * f * tt) * np.exp(-tt * 260) + 0.5 * hp(rng.standard_normal(len(tt)), 0.3) * np.exp(-tt * 380)
    save(f"sfx2/key{k}.wav", x)

# stamp: thud kertas (low body + noise slap + sedikit gema meja)
d = 0.5
tt = t(d)
body = np.sin(2 * np.pi * np.cumsum(140 * np.exp(-tt * 18) + 60) / SR) * np.exp(-tt * 14)
slap = lp(rng.standard_normal(len(tt)), 0.25) * np.exp(-tt * 60)
x = body + 0.7 * slap
x[int(SR * 0.06):] += 0.15 * x[: len(x) - int(SR * 0.06)]
save("sfx2/stamp.wav", x)

# click: UI pop lembut untuk centang / chip / baris
d = 0.12
tt = t(d)
f = 700 * np.exp(-tt * 30) + 500
x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 40)
save("sfx2/click.wav", x)

# sweep: low-pass "riser terbalik" untuk flash putih
d = 0.7
tt = t(d)
p = tt / d
noise = rng.standard_normal(len(tt))
x = lp(noise, 0.6 * (1 - p) ** 2 + 0.01) * (1 - p) ** 1.2
x += 0.4 * np.sin(2 * np.pi * np.cumsum(2400 * (1 - p) ** 2 + 120) / SR) * (1 - p) ** 2
save("sfx2/sweep.wav", x)

# rustle: kertas/uang berdesir, loop 4 dtk
d = 4.0
n = int(SR * d)
x = np.zeros(n)
for _ in range(70):
    s = int(rng.uniform(0, n - SR * 0.2))
    L = int(SR * rng.uniform(0.04, 0.16))
    e = np.sin(np.linspace(0, np.pi, L)) ** 2
    x[s:s + L] += hp(rng.standard_normal(L), 0.2) * e * rng.uniform(0.3, 1)
fade = int(SR * 0.05)
x[:fade] *= np.linspace(0, 1, fade)
x[-fade:] *= np.linspace(1, 0, fade)
save("sfx2/rustle.wav", x, peak=0.6)

# music2: bed lembut 90 dtk, 84 BPM, Cmaj7 - Am7 - Fmaj7 - G6, tanpa kick keras
BPM = 84
beat = 60 / BPM
D = 92.0
N = int(SR * D)
L = np.zeros(N)
R = np.zeros(N)
chords = [
    [261.63, 329.63, 392.0, 493.88],
    [220.0, 261.63, 329.63, 392.0],
    [174.61, 220.0, 261.63, 329.63],
    [196.0, 246.94, 293.66, 329.63],
]
bar = beat * 4


def env(n, a, r):
    e = np.ones(n)
    A = min(int(SR * a), n // 2)
    Rr = min(int(SR * r), n // 2)
    if A:
        e[:A] = np.linspace(0, 1, A)
    if Rr:
        e[-Rr:] *= np.linspace(1, 0, Rr)
    return e


for b in range(int(D / bar) + 1):
    s = int(SR * b * bar)
    n = min(int(SR * bar), N - s)
    if n <= 0:
        break
    tt = t(bar)[:n]
    ch = chords[b % 4]
    pad = sum(np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(2 * np.pi * f * 2.002 * tt) for f in ch) * env(n, 0.8, 0.8) * 0.09
    bass = np.sin(2 * np.pi * ch[0] / 2 * tt) * env(n, 0.1, 0.6) * 0.16
    L[s:s + n] += pad + bass
    R[s:s + n] += pad * 0.92 + bass
# electric-piano style notes on beats 1 and 3 (+ off-beat), lembut
for i in range(int(D / (beat / 2))):
    if i % 4 == 3:
        continue
    s = int(SR * i * beat / 2)
    ch = chords[int(i * beat / 2 / bar) % 4]
    f = ch[(i * 2) % 4] * 2
    n = min(int(SR * 0.9), N - s)
    tt = t(0.9)[:n]
    note = (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * f * 3 * tt) * np.exp(-tt * 8)) * np.exp(-tt * 4) * 0.045
    (L if i % 2 else R)[s:s + n] += note
# shaker halus di 8th note
for i in range(int(D / (beat / 2))):
    s = int(SR * i * beat / 2)
    n = int(SR * 0.06)
    if s + n > N:
        break
    sh = hp(rng.standard_normal(n), 0.4) * np.exp(-t(0.06) * 70) * (0.018 if i % 2 else 0.01)
    L[s:s + n] += sh
    R[s:s + n] += sh * 0.8
save("music2.wav", np.stack([L, R], 1), peak=0.8)
print("ok")
