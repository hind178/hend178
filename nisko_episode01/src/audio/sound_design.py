# Original score + ambience + SFX for «نيسكو الصغير — أمنية الأم» (procedurally synthesised, no third-party audio).
# The ElevenLabs narration is used untouched (only delayed by OFF seconds); the bed is ducked under it.
# Output: build/mix.wav (final), build/bed.wav (music+sfx only), build/narration_aligned.wav
import json, subprocess, numpy as np, wave, os
SR = 44100
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TIM = json.load(open(os.path.join(ROOT, 'build', 'timing.json')))
OFF = TIM['OFF']
DUR = 109.5
N = int(DUR * SR)
t = np.arange(N) / SR
rng = np.random.default_rng(11)
note = lambda m: 440 * 2 ** ((m - 69) / 12)

def movavg(x, k):
    k = max(1, int(k)); c = np.cumsum(np.concatenate([[0.0], x])); y = (c[k:] - c[:-k]) / k
    pad = k // 2; return np.concatenate([np.full(pad, y[0]), y, np.full(len(x) - len(y) - pad, y[-1])])
def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    m = movavg(((f >= lo) & (f <= hi)).astype(float), 32); return np.fft.irfft(X * m, n=len(x))
def noise(n, lo=20, hi=20000): return band(rng.standard_normal(n), lo, hi)
def norm(x): return x / (np.max(np.abs(x)) + 1e-9)
def env_lin(keys):
    ks = sorted(keys); return np.interp(t, [k[0] for k in ks], [k[1] for k in ks])
def place(buf, sig, at, g=1.0):
    i = int(at * SR)
    if i < 0: sig = sig[-i:]; i = 0
    j = min(len(buf), i + len(sig))
    if i < len(buf): buf[i:j] += sig[: j - i] * g

# ------------------------------------------------------------------ instruments
def oud(freq, dur=1.6, vel=0.5):
    """plucked, slightly nasal fretless lute: bright decaying harmonics + pluck noise + tiny pitch drop"""
    n = int(dur * SR); tt = np.arange(n) / SR
    bend = 1 + 0.004 * np.exp(-tt * 30)
    x = np.zeros(n)
    for h in range(1, 12):
        a = (1 / h ** 0.9) * (1.0 if h % 2 else 0.75) * (1.3 if h in (3, 4) else 1)
        x += a * np.sin(2 * np.pi * freq * h * tt * bend) * np.exp(-tt * (2.2 + h * 0.85))
    pl = noise(int(0.02 * SR), 1500, 7000) * np.hanning(int(0.02 * SR)) * 0.25
    x[: len(pl)] += pl
    return x * np.minimum(1, tt / 0.003) * vel
def ney(freq, dur=2.0, vel=0.3):
    """breathy end-blown reed flute: soft fundamental + weak harmonics + vibrato + breath noise"""
    n = int(dur * SR); tt = np.arange(n) / SR
    vib = 1 + 0.006 * np.sin(2 * np.pi * 5.2 * tt) * np.minimum(1, tt / 0.6)
    ph = 2 * np.pi * np.cumsum(freq * vib) / SR
    x = np.sin(ph) + 0.22 * np.sin(2 * ph) + 0.08 * np.sin(3 * ph)
    br = band(rng.standard_normal(n), freq * 0.8, freq * 4) * 0.35
    a = np.minimum(1, tt / 0.18) * np.minimum(1, (dur - tt) / 0.35)
    return (x + br) * a * vel
def piano(freq, dur=2.5, vel=0.4):
    n = int(dur * SR); tt = np.arange(n) / SR; x = np.zeros(n)
    for h, a in [(1, 1), (2, .45), (3, .22), (4, .12), (5, .06)]:
        x += a * np.sin(2 * np.pi * freq * h * tt * (1 + .0004 * h * h)) * np.exp(-tt * (1.2 + h * .9))
    return x * np.minimum(1, tt / .005) * vel
def strings(freqs, dur, vel=0.25, att=1.5, trem=0.0):
    n = int(dur * SR); tt = np.arange(n) / SR; x = np.zeros(n)
    for fq in freqs:
        for d in (-0.6, 0, 0.7):
            ph = 2 * np.pi * (fq + d) * tt + rng.random() * 6
            saw = sum(np.sin(k * ph) / k for k in range(1, 7))
            x += saw
    x = x / (3 * len(freqs))
    a = np.minimum(1, tt / att) * np.minimum(1, (dur - tt) / 1.2)
    if trem: a = a * (0.65 + 0.35 * np.sin(2 * np.pi * trem * tt))
    return x * a * vel
def bell(freq, dur=3.0, vel=0.2):
    n = int(dur * SR); tt = np.arange(n) / SR
    x = sum(a * np.sin(2 * np.pi * freq * r * tt) * np.exp(-tt * d) for r, a, d in [(1, 1, 1.4), (2.76, .5, 2.4), (5.4, .3, 3.6), (8.93, .16, 5), (0.5, .25, 1)])
    return x * np.minimum(1, tt / 0.002) * vel
def chime_glissando(at, buf, base=84, n=9, step=0.06, vel=0.12):
    scale = [0, 2, 3, 5, 7, 9, 10, 12, 14, 15, 17]
    for k in range(n): place(buf, bell(note(base + scale[k % len(scale)]), 1.8, vel * (1 - k / (n * 1.5))), at + k * step)

# D Bayati-flavoured (no quarter-tones): D E F G A Bb C ; Hijaz for tension: D Eb F# G A Bb C
D = 62
BAY = [0, 2, 3, 5, 7, 8, 10, 12, 14, 15, 17]
HIJ = [0, 1, 4, 5, 7, 8, 10, 12, 13, 16, 17]
music = np.zeros(N)

# ---- intro (0–5.2): bells, oud arpeggio, shimmer as the book opens
for i, d in enumerate([0, 7, 12, 15, 12, 7]): place(music, oud(note(D - 12 + d), 1.6, 0.4), 0.35 + i * 0.22)
place(music, bell(note(D + 12), 3.5, 0.18), 0.4); place(music, bell(note(D + 19), 3.5, 0.12), 1.5)
chime_glissando(1.7, music, 86, 11, 0.07, 0.1)
place(music, strings([note(D - 12), note(D - 5), note(D + 3)], 5.0, 0.18, 1.0), 0.3)
place(music, ney(note(D + 7), 2.2, 0.22), 2.5)

# ---- warm village/kitchen theme (5.2–30.4): oud ostinato + ney melody + soft strings
beat = 60 / 84
mel_phr = [(7, 1), (8, .5), (7, .5), (5, 1), (3, 1), (5, 1.5), (3, .5), (2, 1), (0, 2)]
def oud_bar(at, root, pattern=(0, 7, 12, 7), vel=0.32):
    for k, d in enumerate(pattern): place(music, oud(note(root + d), 1.3, vel * (1.0 if k == 0 else 0.75)), at + k * beat)
tc = 5.3; chords = [D - 12, D - 12 - 2, D - 12 - 4, D - 12 - 5]
bi = 0
while tc < 30.0:
    oud_bar(tc, chords[bi % 4], vel=0.3 if tc < 19.6 else 0.27)
    place(music, strings([note(chords[bi % 4] + 12), note(chords[bi % 4] + 19)], beat * 4 + 1, 0.07, 1.2), tc)
    tc += beat * 4; bi += 1
def ney_phrase(at, phrase, root=D + 12, vel=0.22, ln=1.0):
    tt = at
    for d, l in phrase:
        place(music, ney(note(root + d), l * beat * ln + 0.25, vel), tt); tt += l * beat * ln
ney_phrase(6.2, mel_phr, D, 0.24)
ney_phrase(14.2, [(10, 1), (8, 1), (7, 2), (5, 1), (3, 1), (2, 2)], D, 0.22)
# lonely beat (her empty hands) 17.4–19.6: piano only
for i, d in enumerate([3, 2, 0]): place(music, piano(note(D + d), 2.4, 0.28), 17.6 + i * 0.7)
# bread-making: lighter, playful oud melody on top
for i, d in enumerate([0, 3, 5, 7, 8, 7, 5, 3, 5, 7, 10, 12, 10, 7]): place(music, oud(note(D + d), 1.0, 0.22), 20.0 + i * beat * 0.75)
for i, d in enumerate([12, 10, 8, 7, 5, 7, 8, 10, 12]): place(music, oud(note(D + d), 1.0, 0.2), 26.6 + i * beat * 0.5)
place(music, bell(note(D + 24), 2.5, 0.08), 28.7)

# ---- the wish (30.4–41): piano + ney, strings swell, sunlight bell
for i, (d, l) in enumerate([(0, 2), (3, 2), (7, 2), (5, 2)]): place(music, piano(note(D - 12 + d), 3.5, 0.26), 30.5 + i * 1.4)
place(music, strings([note(D - 12), note(D - 9), note(D - 5)], 6.0, 0.12, 2.0), 30.4)
chime_glissando(33.4, music, 81, 8, 0.12, 0.07)              # dream
place(music, strings([note(D - 7), note(D - 3), note(D)], 5.0, 0.12, 1.0), 33.3)
place(music, bell(note(D + 12), 3.0, 0.12), 35.9)          # fingertip touch
ney_phrase(37.4, [(7, 1.5), (8, 1), (7, 1), (5, 1.5), (3, 3)], D, 0.2, 1.1)
place(music, strings([note(D - 12), note(D - 9), note(D - 5), note(D + 3)], 5.0, 0.18, 2.5), 37.3)
# ---- mother leaves (41–52.4): gentle oud
tc = 41.2
for k in range(6): oud_bar(tc, [D - 12, D - 10, D - 12, D - 14, D - 12, D - 9][k], (0, 7, 12), 0.24); tc += beat * 3 * 0.9
# ---- miracle (52.4–66.9): shimmer, magical swells, rising chimes at each transformation
place(music, strings([note(D), note(D + 7), note(D + 12)], 6.0, 0.1, 2.0, 0), 52.4)
chime_glissando(52.95, music, 88, 7, 0.09, 0.08)
chime_glissando(54.8, music, 84, 11, 0.07, 0.1)
place(music, bell(note(D + 24), 3.0, 0.22), 55.6)
for k, tm in enumerate(np.linspace(56.7, 58.2, 11)): place(music, bell(note(D + 12 + BAY[k % 8]), 1.6, 0.09), tm)
place(music, strings([note(D - 5), note(D + 2), note(D + 7)], 4.0, 0.14, 0.6), 56.6)
place(music, bell(note(D + 19), 2.6, 0.16), 58.45)            # Nisko opens his eyes
place(music, ney(note(D + 19), 1.2, 0.14), 58.5)
# children's wants: light pizzicato-like plucks under the kid shots, turning sad at «يمّه»
for k in range(8): place(music, oud(note(D + 12 + [0, 3, 7, 3][k % 4]), 0.6, 0.14), 59.4 + k * 0.6)
for k in range(6): place(music, oud(note(D + 10 + [0, 2, 5, 2][k % 4]), 0.6, 0.13), 61.7 + k * 0.6)
place(music, strings([note(D - 12), note(D - 9), note(D - 4)], 3.4, 0.13, 1.0), 64.1)

# ---- panic (66.9–81.9): Hijaz tremolo strings, low drone, rising tension
place(music, strings([note(D - 24), note(D - 12)], 15.5, 0.18, 1.0), 66.9)
place(music, strings([note(D + HIJ[1]), note(D + HIJ[2]), note(D + 7)], 9.5, 0.12, 0.8, 7.0), 67.0)
for k in range(8): place(music, piano(note(D - 24 + [0, 1][k % 2]), 1.2, 0.3), 68.6 + k * 0.9)
place(music, strings([note(D + 12 + 1), note(D + 12 + 4)], 5.5, 0.1, 2.5, 9.0), 74.0)
place(music, strings([note(D - 24 + 1)], 6.0, 0.16, 0.5), 76.4)
# ---- Nisko's survival (81.9–91.9): thin high strings, sting on the jump, then hush
place(music, strings([note(D + 24), note(D + 25)], 6.0, 0.05, 2.0), 81.9)
place(music, ney(note(D + 13), 3.0, 0.12), 82.4); place(music, ney(note(D + 12), 2.5, 0.1), 85.4)
place(music, strings([note(D - 12), note(D - 11), note(D - 5)], 2.0, 0.22, 0.05), 87.7)  # sting
place(music, strings([note(D - 24)], 3.0, 0.14, 0.4), 89.9)
# ---- mother returns (91.9–99.2): theme comes back, then breaks on the empty table
for k, d in enumerate([0, 7, 12, 7, 0, 7]): place(music, oud(note(D - 12 + d), 1.3, 0.24), 92.4 + k * beat)
place(music, piano(note(D - 11), 3.0, 0.35), 95.1); place(music, piano(note(D - 7), 3.0, 0.25), 95.1)
place(music, strings([note(D - 12), note(D - 11), note(D - 8)], 4.5, 0.12, 1.0, 5.0), 95.2)
# ---- the hand rises (99.2–102): one hopeful ney note + bell
place(music, strings([note(D - 12), note(D - 5), note(D + 3)], 3.5, 0.1, 1.5), 99.2)
place(music, ney(note(D + 7), 2.2, 0.18), 100.0); place(music, bell(note(D + 19), 3.0, 0.14), 100.9)
# ---- end cards (102–109.5): the theme on oud, bells, final suspended chord
for k, d in enumerate([0, 3, 7, 12, 10, 7, 8, 7]): place(music, oud(note(D + d), 1.5, 0.28), 102.2 + k * 0.5)
place(music, strings([note(D - 12), note(D - 5), note(D + 3)], 7.0, 0.13, 1.5), 102.0)
chime_glissando(104.0, music, 86, 8, 0.08, 0.08)
ney_phrase(104.6, [(7, 1), (8, 1), (7, 1), (5, 1), (3, 2)], D, 0.2)
place(music, bell(note(D + 12), 3.5, 0.2), 106.6); place(music, bell(note(D + 19), 3.0, 0.12), 106.7)
place(music, oud(note(D - 12), 2.5, 0.35) + oud(note(D - 5), 2.5, 0.25), 106.6)

def reverb(x, mix=0.3):
    y = x.copy()
    for d, g in [(0.029, .5), (0.043, .45), (0.067, .4), (0.101, .33), (0.163, .27), (0.229, .2), (0.331, .15), (0.47, .1)]:
        k = int(d * SR); y[k:] += x[:-k] * g
    return x * (1 - mix) + norm(y) * np.max(np.abs(x)) * mix
music = reverb(music, 0.35)
music *= env_lin([(0, 0), (0.25, 1), (108.2, 1), (109.5, 0)])

# ------------------------------------------------------------------ ambience
def pinkn(n):
    X = np.fft.rfft(rng.standard_normal(n)); f = np.fft.rfftfreq(n, 1 / SR); f[0] = 1
    return np.fft.irfft(X / np.sqrt(f), n=n)
wind = norm(band(pinkn(N), 120, 800)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.11 * t))
room = norm(band(pinkn(N), 50, 600))
def birds(t0, t1, dens=1.4, seed=3):
    b = np.zeros(N); r = np.random.default_rng(seed); at = t0
    while at < t1:
        n = int(0.08 * SR); tt = np.arange(n) / SR; f0 = 2500 + r.random() * 1800
        ch = np.sin(2 * np.pi * (f0 * tt + 8000 * tt * tt * (1 if r.random() > .5 else -1))) * np.hanning(n)
        for rep in range(1 + int(r.random() * 3)): place(b, ch * 0.5, at + rep * 0.11)
        at += dens * (0.4 + r.random())
    return b
amb = wind * env_lin([(0, 0), (5.2, 0), (5.6, .05), (17.2, .05), (17.6, 0), (109.5, 0)]) * 1.0
amb += room * env_lin([(0, .02), (5.2, .02), (17.4, .015), (19.6, .03), (66.9, .03), (67.5, .05), (91.9, .05), (92.5, .03), (102, .03), (102.5, 0), (109.5, 0)])
amb += birds(5.3, 17.2, 0.9, 3) * 0.06 + birds(19.6, 52.4, 3.0, 4) * 0.025   # distant birds through the window
# tannour crackle (muffled), stronger during the shadow scene
crk = np.zeros(N); r = np.random.default_rng(5)
for at in np.arange(0, DUR, 0.05):
    if r.random() < 0.35: place(crk, noise(int(0.012 * SR), 800, 5000) * np.hanning(int(0.012 * SR)) * r.random(), at)
amb += crk * env_lin([(0, 0), (19.6, 0), (20, .01), (78, .01), (78.4, .04), (81.9, .04), (82.3, .006), (91.9, .006), (92.3, .01), (102, .01), (102.2, 0), (109.5, 0)])

# ------------------------------------------------------------------ SFX
sfx = np.zeros(N)
def thump(vel=.3, lo=60, hi=500, d=0.12):
    n = int(d * SR); tt = np.arange(n) / SR
    return band(np.pad(rng.standard_normal(n) * np.exp(-tt * 40), (0, 2048)), lo, hi)[:n] * vel
def swish(dur=0.45, vel=.3, lo=500, hi=6000):
    n = int(dur * SR); tt = np.arange(n) / SR
    return noise(n, lo, hi) * np.sin(np.pi * tt / dur) ** 3 * vel
def creak(dur=0.9, vel=.12, f0=180):
    n = int(dur * SR); tt = np.arange(n) / SR
    fr = f0 * (1 + 0.25 * np.sin(2 * np.pi * 1.3 * tt) + 0.1 * rng.standard_normal(n).cumsum() / np.sqrt(n))
    ph = 2 * np.pi * np.cumsum(fr) / SR
    pulses = (np.sin(ph) > 0.92).astype(float)
    x = band(pulses, 300, 3500) * np.sin(np.pi * tt / dur) * vel
    return x
def step(vel=.06): return thump(vel, 100, 1800, 0.07)
# book page + cover (intro)
place(sfx, swish(0.6, 0.12, 800, 6000), 0.7); place(sfx, thump(0.15, 80, 400), 1.95)
place(sfx, swish(1.0, 0.12, 300, 3000), 4.4)                      # whoosh into the page
# village: children's running steps + ball bounces
for k in np.arange(5.5, 11, 0.16): place(sfx, step(0.03 * (0.5 + rng.random())), k)
for k in np.arange(5.6, 11, 0.95): place(sfx, thump(0.08, 120, 900, 0.08), k)
# street: passerby footsteps, kids running
for k in np.arange(11.2, 16.8, 0.6): place(sfx, step(0.05), k)
for k in np.arange(11.1, 17.0, 0.2): place(sfx, step(0.025), k)
# flour pour, water pour
place(sfx, noise(int(1.8 * SR), 1500, 9000) * np.sin(np.pi * np.arange(int(1.8 * SR)) / (1.8 * SR)) * 0.025, 20.0)
w = noise(int(1.3 * SR), 300, 2500); w *= (0.6 + 0.4 * np.sin(2 * np.pi * 13 * np.arange(len(w)) / SR)) * np.sin(np.pi * np.arange(len(w)) / len(w)) * 0.05
place(sfx, w, 21.9)
# kneading thuds
for k in np.arange(23.1, 26.4, 0.48): place(sfx, thump(0.2, 50, 350, 0.15), k + rng.random() * 0.04)
# rolling balls (soft pats)
for k in np.arange(26.5, 28.5, 0.17): place(sfx, thump(0.07, 200, 1500, 0.05), k)
# sigh-wind, wipe hands
for k in np.arange(42.3, 44.4, 0.35): place(sfx, swish(0.3, 0.025, 1500, 6000), k)
# footsteps to the door, creak, door closes
for k in np.arange(49.7, 51.5, 0.42): place(sfx, step(0.07), k)
place(sfx, creak(0.7, 0.10, 170), 50.85); place(sfx, creak(0.5, 0.08, 150), 51.85); place(sfx, thump(0.35, 50, 300, 0.25), 52.3)
# magic: sparkle ticks
for k in np.arange(52.9, 58.4, 0.09):
    if rng.random() < 0.5: place(sfx, bell(note(96 + int(rng.random() * 8)), 0.3, 0.02), k)
place(sfx, swish(0.8, 0.06, 2000, 9000), 55.2)
# neighbour gasp-breath, steps back
place(sfx, swish(0.35, 0.05, 600, 3000), 68.9); place(sfx, step(0.07), 69.4); place(sfx, step(0.06), 69.8)
# heartbeat (tension) 74–77, 81.9–91.9
def heart(at, vel=.35):
    place(sfx, thump(vel, 30, 140, 0.16), at); place(sfx, thump(vel * .7, 30, 140, 0.14), at + 0.24)
for k in np.arange(74.2, 77.0, 0.85): heart(k, 0.25)
for k in np.arange(82.0, 92.0, 0.7): heart(k, 0.3 if k < 87.5 or k > 89.8 else 0.18)
# broom grab + sweeps (shadow scene) + jump
place(sfx, thump(0.15, 200, 2000, 0.06), 76.9)
for k in [78.15, 78.9, 79.6, 80.2]: place(sfx, swish(0.5, 0.18, 400, 5000), k)
for k in np.arange(86.6, 87.6, 0.25): place(sfx, swish(0.2, 0.05, 1500, 8000), k)   # straws approaching
place(sfx, swish(0.9, 0.3, 200, 4000), 87.7); place(sfx, swish(1.0, 0.25, 150, 3000), 88.9)
place(sfx, thump(0.2, 60, 400, 0.2), 89.85)                          # broom back against the wall
# mother returns: door, footsteps
place(sfx, creak(0.7, 0.1, 175), 91.95); for_steps = np.arange(92.5, 94.3, 0.42)
for k in for_steps: place(sfx, step(0.07), k)
place(sfx, thump(0.3, 50, 300, 0.25), 93.95)
# tiny hand raise: soft shimmer
place(sfx, bell(note(98), 1.2, 0.03), 100.4)

# ------------------------------------------------------------------ mix
def read_narration():
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(ROOT, 'assets/audio/narration.mp3'), '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.int16).astype(np.float64) / 32768
    out = np.zeros(N); i = int(OFF * SR); out[i:i + len(x)] = x[:N - i]; return out
voice = read_narration()
vrms = np.sqrt(np.maximum(movavg(voice ** 2, 0.05 * SR), 0))
duck = movavg(1 - 0.6 * np.clip(vrms / 0.04, 0, 1), 0.3 * SR)
vpk = np.max(np.abs(voice))
bed = (norm(music) * 0.2 + amb + sfx * 0.9) * duck
mix = voice + bed
if np.max(np.abs(mix)) > 0.97:
    bed *= (0.97 - vpk) / max(1e-6, np.max(np.abs(bed))) if vpk < 0.9 else 0.5
    mix = voice + bed
def write(path, x):
    st = np.stack([x, x], axis=1)
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(st, -1, 1) * 32767).astype(np.int16).tobytes())
B = os.path.join(ROOT, 'build')
write(os.path.join(B, 'mix.wav'), mix); write(os.path.join(B, 'bed.wav'), bed); write(os.path.join(B, 'narration_aligned.wav'), voice)
rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
sp = vrms > 0.02
print(f'mix peak {np.max(np.abs(mix)):.3f}; voice RMS during speech {rms(voice[sp]):.1f} dBFS; bed RMS during speech {rms(bed[sp]):.1f} dBFS; bed RMS in gaps {rms(bed[~sp]):.1f} dBFS')
