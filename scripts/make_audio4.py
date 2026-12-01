"""Audio untuk gaya "Midnight Gold" (design_4.md), sintesis lokal tanpa aset eksternal.

Output:
  public/music4.wav        60,5 dtk, dua suasana: tegang (0-31,7 dtk) -> hangat setelah rantai patah
  public/sfx4/paper.wav    kartu berita meluncur masuk
  public/sfx4/marker.wav   stabilo menyapu angka
  public/sfx4/chain.wav    rantai patah
  public/sfx4/brush.wav    sapuan kuas
  public/sfx4/rumble.wav   dentum rendah yang membesar
  public/sfx4/lock.wav     dua kartu polis mengunci

Pakai: python3 scripts/make_audio4.py public
"""
import os
import sys
import wave

import numpy as np

SR = 44100
OUT = sys.argv[1] if len(sys.argv) > 1 else "public"
os.makedirs(os.path.join(OUT, "sfx4"), exist_ok=True)
rng = np.random.default_rng(42)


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


def band(x, lo, hi):
    """Filter band-pass lewat FFT (tanpa scipy)."""
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X[(f < lo) | (f > hi)] = 0
    return np.fft.irfft(X, len(x))


def fade(n, a, r):
    e = np.ones(n)
    A, R = int(SR * a), int(SR * r)
    if A:
        e[:A] = np.linspace(0, 1, A)
    if R:
        e[-R:] *= np.linspace(1, 0, R) ** 2
    return e


# ---------------------------------------------------------------- SFX
# paper: gesekan kertas (noise band-pass yang naik-turun) + ketukan kecil saat mendarat
d = 0.45
n = int(SR * d)
tt = t(d)
shape = np.sin(np.pi * np.clip(tt / 0.38, 0, 1)) ** 1.5
x = band(rng.standard_normal(n), 1500, 7000) * shape * 0.6
thump = np.sin(2 * np.pi * 140 * tt) * np.exp(-np.maximum(tt - 0.33, 0) * 40) * (tt > 0.33)
save("sfx4/paper.wav", x + thump * 0.5, 0.8)

# marker: spidol menggores (noise band-pass dengan getaran ~32 Hz)
d = 0.5
tt = t(d)
am = 0.6 + 0.4 * np.sin(2 * np.pi * 32 * tt)
x = band(rng.standard_normal(len(tt)), 2200, 5200) * am * fade(len(tt), 0.03, 0.12)
save("sfx4/marker.wav", x, 0.7)

# chain: logam berdenting (parsial inharmonik) + retakan
d = 1.4
tt = t(d)
clank = sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt * k)
            for f, a, k in [(620, 1, 5), (1711, 0.7, 7), (3350, 0.5, 10), (4870, 0.3, 14), (920, 0.6, 6)])
crack = band(rng.standard_normal(len(tt)), 800, 9000) * np.exp(-tt * 60)
# denting kedua (pecahan jatuh)
s2 = int(SR * 0.28)
clank2 = np.zeros(len(tt))
t2 = tt[: len(tt) - s2]
clank2[s2:] = sum(a * np.sin(2 * np.pi * f * t2) * np.exp(-t2 * k) for f, a, k in [(780, 1, 9), (2140, 0.6, 12)]) * 0.5
save("sfx4/chain.wav", clank * 0.5 + crack * 0.9 + clank2, 0.9)

# brush: sapuan kuas (noise dengan tekstur bulu kuas, bergerak kiri -> kanan)
d = 0.8
n = int(SR * d)
tt = np.linspace(0, 1, n)
shape = np.sin(np.pi * tt) ** 2
bristle = 0.55 + 0.45 * np.abs(np.convolve(rng.standard_normal(n), np.ones(300) / 300, mode="same")) * 6
x = band(rng.standard_normal(n), 300, 6000) * shape * np.clip(bristle, 0, 1.4)
pan = np.linspace(-0.9, 0.9, n)
save("sfx4/brush.wav", np.stack([x * (1 - pan) / 2, x * (1 + pan) / 2], 1), 0.8)

# rumble: dentum rendah yang membesar 2,5 dtk
d = 2.5
tt = t(d)
x = (np.sin(2 * np.pi * 42 * tt) + 0.5 * np.sin(2 * np.pi * 63 * tt)) * (tt / d) ** 1.5
x += band(rng.standard_normal(len(tt)), 30, 160) * (tt / d) ** 2 * 1.5
x *= fade(len(tt), 0, 0.15)
save("sfx4/rumble.wav", x, 0.85)

# lock: dua klik mekanis
d = 0.35
x = np.zeros(int(SR * d))
for s0, f in [(0.0, 2600), (0.12, 1800)]:
    s = int(SR * s0)
    tt = t(0.06)
    c = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 120) + band(rng.standard_normal(len(tt)), 2000, 8000) * np.exp(-tt * 200)
    x[s:s + len(c)] += c
save("sfx4/lock.wav", x, 0.8)

# ---------------------------------------------------------------- MUSIK
D = 60.5
N = int(SR * D)
T = np.arange(N) / SR
L = np.zeros(N)
R = np.zeros(N)
TURN = 31.7  # detik titik balik (rantai patah), sinkron dengan VO "putuskan"
BPM = 100
beat = 60 / BPM


def add(buf, start, sig, gain=1.0):
    s = int(SR * start)
    if s >= N:
        return
    e = min(N, s + len(sig))
    buf[s:e] += sig[: e - s] * gain


# --- Bagian 1 (0-29 dtk): tegang. Drone A minor, denyut bass 8-an, detak jam, intensitas naik
p1 = T < TURN
grow = np.clip(T / TURN, 0, 1)
drone = (np.sin(2 * np.pi * 55 * T) * 0.18 + np.sin(2 * np.pi * 110 * T + 0.3 * np.sin(2 * np.pi * 0.2 * T)) * 0.08
         + np.sin(2 * np.pi * 164.81 * T) * 0.03 + np.sin(2 * np.pi * 130.81 * T) * 0.035)
drone *= (0.5 + 0.5 * grow) * p1
L += drone
R += drone
# denyut bass (8-an) mulai dtk 5
for i in range(int(TURN / (beat / 2))):
    tb = i * beat / 2
    if tb < 5.0 or tb > TURN - 0.6:
        continue
    tt = t(0.22)
    f = [55, 55, 55, 65.41][(i // 8) % 4]
    k = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 14) * (0.16 + 0.12 * tb / TURN)
    add(L, tb, k)
    add(R, tb, k)
# detak jam (seperempat), makin terasa menjelang titik balik
for i in range(int(TURN / beat)):
    tb = i * beat
    if tb < 1.0 or tb > TURN - 0.6:
        continue
    tt = t(0.03)
    c = np.sin(2 * np.pi * 3200 * tt) * np.exp(-tt * 250) * (0.02 + 0.04 * tb / TURN)
    add(L if i % 2 else R, tb, c)
# riser menjelang titik balik
d = 3.0
tt = t(d)
pp = tt / d
rs = band(rng.standard_normal(len(tt)), 400, 6000) * pp ** 3 * 0.12 + np.sin(2 * np.pi * np.cumsum(220 + 660 * pp ** 2) / SR) * pp ** 3 * 0.05
add(L, TURN - d, rs)
add(R, TURN - d, rs)


# --- Bagian 2 (29 dtk ke atas): hangat. Piano + pad, C - G/B - Am - F, kick lembut dari dtk 34
def piano(f, d=2.4):
    tt = t(d)
    x = sum(a * np.sin(2 * np.pi * f * h * tt + 0.002 * h) * np.exp(-tt * (1.6 + h * 0.9))
            for h, a in [(1, 1), (2, 0.45), (3, 0.22), (4, 0.12), (5, 0.06)])
    return x * fade(len(tt), 0.004, 0.3)


chords2 = [
    [130.81, 196.0, 261.63, 329.63],   # C
    [123.47, 196.0, 246.94, 293.66],   # G/B
    [110.0, 220.0, 261.63, 329.63],    # Am
    [87.31, 174.61, 220.0, 261.63],    # F
]
bar = beat * 4
start2 = TURN + 0.6
nb = int((D - start2) / bar) + 1
for b in range(nb):
    t0 = start2 + b * bar
    ch = chords2[b % 4]
    # pad
    n = int(SR * (bar + 0.8))
    tt = t(bar + 0.8)
    pad = sum(np.sin(2 * np.pi * f * 2 * tt + 0.25 * np.sin(2 * np.pi * 0.4 * tt)) for f in ch[1:]) * 0.035
    pad *= fade(n, 0.5, 0.8)
    bass = np.sin(2 * np.pi * ch[0] / 2 * tt) * 0.14 * fade(n, 0.05, 0.8)
    add(L, t0, pad + bass)
    add(R, t0, pad * 0.9 + bass)
    # arpeggio piano (8-an)
    notes = [ch[1] * 2, ch[2] * 2, ch[3] * 2, ch[2] * 2, ch[1] * 2, ch[2] * 2, ch[3] * 2, ch[3] * 4 / 2]
    for k, f in enumerate(notes):
        pz = piano(f) * (0.07 if k else 0.1)
        add(L if k % 2 else R, t0 + k * beat / 2, pz)
        add(R if k % 2 else L, t0 + k * beat / 2, pz * 0.6)
# kick + hat lembut dari dtk 34
for i in range(int((D - 34) / beat)):
    tb = 34 + i * beat
    if tb > D - 2.5:
        break
    if i % 2 == 0:
        tt = t(0.3)
        f = 110 * np.exp(-tt * 30) + 48
        k = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 10) * 0.22
        add(L, tb, k)
        add(R, tb, k)
    for h in (0, beat / 2):
        tt = t(0.05)
        hh = np.diff(rng.standard_normal(len(tt) + 1)) * np.exp(-tt * 90) * 0.018
        add(L, tb + h, hh)
        add(R, tb + h, hh * 0.8)

# fade in/out dan sedikit jeda tepat di titik balik (supaya "patah"-nya terasa)
env = np.ones(N)
env[: int(SR * 1.0)] = np.linspace(0, 1, int(SR * 1.0))
fo = int(SR * 2.5)
env[-fo:] = np.linspace(1, 0, fo) ** 1.5
gap = (T > TURN - 0.05) & (T < TURN + 0.6)
env[gap] *= 0.15
save("music4.wav", np.stack([L * env, R * env], 1), 0.85)
print("ok")
