"""Musik pad ambient untuk gaya "Paper Mono" (design_3.md): sub-bass konstan,
nada sustain ~700-1000 Hz, tanpa drum, ~80 BPM. Output: public/music3.wav (72 dtk).
Pakai: python3 scripts/make_audio3.py public
"""
import os, sys, wave
import numpy as np

SR = 44100
OUT = sys.argv[1] if len(sys.argv) > 1 else "public"
D = 72.0
N = int(SR * D)
t = np.arange(N) / SR
rng = np.random.default_rng(3)

# akor lambat (D minor 9 -> Bb maj7 -> F add9 -> C sus), 6 dtk per akor
chords = [[146.83, 220.0, 261.63, 329.63], [116.54, 174.61, 220.0, 293.66],
          [174.61, 220.0, 261.63, 392.0], [130.81, 196.0, 261.63, 293.66]]
L = np.zeros(N); R = np.zeros(N)
seg = 6.0
xf = 1.5  # crossfade antar akor
for k in range(int(D / seg) + 1):
    s0 = k * seg - xf / 2
    a, b = max(0, int(SR * s0)), min(N, int(SR * (s0 + seg + xf)))
    if a >= b:
        continue
    tt = t[a:b] - s0
    n = b - a
    env = np.ones(n)
    fi = min(int(SR * xf), n // 2)
    env[:fi] = np.sin(np.linspace(0, np.pi / 2, fi)) ** 2
    env[n - fi:] *= np.cos(np.linspace(0, np.pi / 2, fi)) ** 2
    ch = chords[k % 4]
    pad = sum(np.sin(2 * np.pi * f * tt + 0.4 * np.sin(2 * np.pi * 0.13 * tt)) for f in ch[1:]) * 0.07
    shimmer = sum(np.sin(2 * np.pi * f * 3 * tt) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.21 * tt + i)) for i, f in enumerate(ch[2:])) * 0.012
    sub = np.sin(2 * np.pi * ch[0] / 2 * tt) * 0.16
    L[a:b] += (pad + shimmer + sub) * env
    R[a:b] += (pad * 0.95 + shimmer * 1.1 + sub) * env
# nada sustain halus ~880 Hz yang muncul-tenggelam
lead = np.sin(2 * np.pi * 880 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * t / 12 - 1.2)) ** 3 * 0.02
L += lead; R += lead * 0.8
# udara (noise sangat pelan, low-passed)
air = np.convolve(rng.standard_normal(N), np.ones(200) / 200, mode="same") * 0.05
L += air; R += np.roll(air, 3000)
x = np.stack([L, R], 1)
x = x / np.abs(x).max() * 0.8
with wave.open(os.path.join(OUT, "music3.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype(np.int16).tobytes())
print("ok")
