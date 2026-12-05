# Procedural sound design (no music, no third-party audio) for both episodes.
# Usage: python3 src/audio/sfx.py ep1|ep2   -> build/<ep>/sfx.wav  and  build/<ep>/mix.wav
# The narration samples are never altered: the mix is narration + (ducked) effects bed.
import sys, os, subprocess, wave
import numpy as np
from scipy.signal import butter, sosfilt

SR = 44100
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
rng = np.random.default_rng(11)


def bp(x, lo, hi, order=2):
    lo = max(lo, 10); hi = min(hi, SR / 2 - 100)
    return sosfilt(butter(order, [lo, hi], btype='band', fs=SR, output='sos'), x)
def lp(x, fc, order=2): return sosfilt(butter(order, fc, btype='low', fs=SR, output='sos'), x)
def hp(x, fc, order=2): return sosfilt(butter(order, fc, btype='high', fs=SR, output='sos'), x)
def noise(n): return rng.standard_normal(n)
def pink(n):
    X = np.fft.rfft(noise(n)); fr = np.fft.rfftfreq(n, 1 / SR); fr[0] = 1
    y = np.fft.irfft(X / np.sqrt(fr), n=n); return y / (np.std(y) + 1e-9)
def smooth_env(n, rate, depth, base=1.0):
    """slow random modulation"""
    k = max(2, int(n / SR * rate) + 2)
    pts = rng.random(k)
    return base - depth + depth * np.interp(np.arange(n), np.linspace(0, n, k), pts) * 2
def adsr(n, a=0.01, r=0.2):
    e = np.ones(n); na = max(1, int(a * SR)); nr = max(1, min(n - na, int(r * SR)))
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr) ** 1.5; return e


class Track:
    def __init__(self, dur):
        self.dur = dur; self.n = int(np.ceil(dur * SR)); self.t = np.arange(self.n) / SR
        self.L = np.zeros(self.n); self.R = np.zeros(self.n)
    def env(self, keys):
        ks = sorted(keys); return np.interp(self.t, [k[0] for k in ks], [k[1] for k in ks])
    def bed(self, sig, keys, pan=0.0):
        g = self.env(keys); s = sig[:self.n] * g
        self.L += s * np.sqrt((1 - pan) / 2) * 1.41; self.R += s * np.sqrt((1 + pan) / 2) * 1.41
    def add(self, sig, at, gain=1.0, pan=0.0):
        i = int(at * SR)
        if i >= self.n or i + len(sig) <= 0: return
        if i < 0: sig = sig[-i:]; i = 0
        m = min(len(sig), self.n - i); s = sig[:m] * gain
        self.L[i:i + m] += s * np.sqrt((1 - pan) / 2) * 1.41; self.R[i:i + m] += s * np.sqrt((1 + pan) / 2) * 1.41


# ------------------------------------------------------------------ sources
def wind(n): return lp(pink(n), 700) * smooth_env(n, 0.3, 0.35)
def stream(n, murky=False):
    x = bp(noise(n), 300 if murky else 500, 2500 if murky else 5000)
    am = smooth_env(n, 9, 0.45) * smooth_env(n, 1.1, 0.25)
    gl = np.zeros(n)  # little bubbly plinks
    for _ in range(int(n / SR * (6 if murky else 14))):
        d = int(SR * 0.04); i = rng.integers(0, n - d); tt = np.arange(d) / SR; f0 = rng.uniform(500, 1400)
        gl[i:i + d] += np.sin(2 * np.pi * f0 * tt * (1 + tt * 18)) * np.exp(-tt * 70) * 0.5
    return x * am / 3 + gl * 0.35
def birds(n, density=1.0):
    x = np.zeros(n)
    t = 0.2
    while t < n / SR - 1:
        t += rng.exponential(1.1 / density)
        kind = rng.integers(0, 3); i = int(t * SR)
        for k in range(rng.integers(2, 6)):
            d = rng.uniform(0.05, 0.14); m = int(d * SR); tt = np.arange(m) / SR
            f0 = rng.uniform(2600, 4800); sweep = rng.uniform(-1, 1) * 1800
            fr = f0 + sweep * tt / d + 260 * np.sin(2 * np.pi * rng.uniform(25, 60) * tt) * (kind == 1)
            ph = 2 * np.pi * np.cumsum(fr) / SR
            c = np.sin(ph) * np.sin(np.pi * tt / d) ** 2
            j = i + int(k * rng.uniform(0.08, 0.17) * SR)
            if j + m < n: x[j:j + m] += c * rng.uniform(0.3, 0.8)
    return x * 0.5
def crickets(n):
    tt = np.arange(n) / SR; car = np.sin(2 * np.pi * 4300 * tt)
    pulse = (np.sin(2 * np.pi * 28 * tt) > 0.3).astype(float) * (np.sin(2 * np.pi * 1.6 * tt) > -0.2)
    return lp(car * pulse, 6000) * 0.25 * smooth_env(n, 0.5, 0.3)
def buzz(n, f0=210, swirl=0.6):
    tt = np.arange(n) / SR
    fr = f0 * (1 + 0.05 * np.sin(2 * np.pi * 3.1 * tt) + 0.03 * np.sin(2 * np.pi * 7.3 * tt))
    ph = 2 * np.pi * np.cumsum(fr) / SR
    saw = sum(np.sin(h * ph) / h for h in range(1, 9))
    am = 0.55 + 0.45 * np.sin(2 * np.pi * rng.uniform(0.2, 0.5) * tt + rng.uniform(0, 6)) ** 2
    return bp(saw, 150, 3500) * am * 0.3
def flies(n, k=4):
    return sum(buzz(n, rng.uniform(170, 260)) * smooth_env(n, 0.8, 0.5) for _ in range(k)) / k
def engine(n, rpm_env, rough=0.3):
    """rpm_env: array of fundamental Hz (~30-70)"""
    ph = 2 * np.pi * np.cumsum(rpm_env) / SR
    x = np.sin(ph) + 0.6 * np.sin(2 * ph + 0.4) + 0.35 * np.sin(3 * ph) + 0.2 * np.sin(4 * ph + 1)
    x = x * (1 + rough * lp(noise(n), 60))
    return lp(x, 400) * 0.35 + lp(bp(noise(n), 80, 900), 600) * 0.15
def road(n): return lp(bp(pink(n), 60, 1200), 900) * 0.4 * smooth_env(n, 2, 0.15)
def crowd(n, voices=14):
    x = np.zeros(n); tt = np.arange(n) / SR
    for _ in range(voices):
        f = rng.uniform(250, 900)
        syl = np.clip(np.sin(2 * np.pi * rng.uniform(3, 5.5) * tt + rng.uniform(0, 6)), 0, 1) * smooth_env(n, 0.7, 0.5)
        x += bp(noise(n), f, f * 2.4) * syl
    laughs = np.zeros(n)
    return lp(x / voices, 3000) * 1.4
def kids(n):
    tt = np.arange(n) / SR; x = np.zeros(n)
    for _ in range(int(n / SR * 0.8)):
        d = rng.uniform(0.2, 0.5); m = int(d * SR); i = rng.integers(0, max(1, n - m)); u = np.arange(m) / SR
        f0 = rng.uniform(450, 750) * (1 + 0.25 * np.sin(np.pi * u / d))
        ph = 2 * np.pi * np.cumsum(f0) / SR
        x[i:i + m] += (np.sin(ph) + 0.4 * np.sin(2 * ph) + 0.2 * np.sin(3 * ph)) * np.sin(np.pi * u / d) * 0.25
    return bp(x, 300, 3500)


# ------------------------------------------------------------------ one-shots
def step(surface='grass'):
    d = 0.12; m = int(d * SR); tt = np.arange(m) / SR
    x = noise(m) * np.exp(-tt * (45 if surface == 'grass' else 30))
    x = bp(x, 150, 2600 if surface == 'grass' else 1200) + (lp(noise(m), 120) * np.exp(-tt * 40) * 2 if surface != 'grass' else 0)
    return x * 0.5
def steps(dur, rate=1.9, surface='grass', jitter=0.04):
    out = np.zeros(int(dur * SR) + SR)
    k = 0.0
    while k < dur:
        s = step(surface) * rng.uniform(0.6, 1); i = int(k * SR); out[i:i + len(s)] += s
        k += 1 / rate + rng.uniform(-jitter, jitter)
    return out
def squelch(size=1.0):
    d = 0.35 * size; m = int(d * SR); tt = np.arange(m) / SR
    fr = 260 * np.exp(-tt * 9) + 70
    ph = 2 * np.pi * np.cumsum(fr) / SR
    body = np.sin(ph) * np.exp(-tt * 10) * 0.6
    suck = bp(noise(m), 200, 1400) * np.exp(-((tt - d * 0.45) / (d * 0.18)) ** 2) * 0.6
    return lp(body + suck, 1800) * adsr(m, 0.004, 0.08)
def bubble():
    d = 0.08; m = int(d * SR); tt = np.arange(m) / SR; f0 = rng.uniform(180, 420)
    return np.sin(2 * np.pi * f0 * tt * (1 + tt * 25)) * np.exp(-tt * 45) * 0.5
def bleat(f0=520, dur=0.8, young=False):
    m = int(dur * SR); tt = np.arange(m) / SR
    trem = 1 + 0.5 * np.sin(2 * np.pi * (24 if not young else 30) * tt)   # the goat "ma-a-a" quiver
    fr = f0 * (1 + 0.06 * np.sin(np.pi * tt / dur)) * (1 + 0.02 * np.sin(2 * np.pi * 24 * tt))
    ph = 2 * np.pi * np.cumsum(fr) / SR
    harm = [1, 0.8, 0.9, 0.5, 0.35, 0.25, 0.15, 0.1]
    x = sum(a * np.sin((h + 1) * ph) for h, a in enumerate(harm))
    x = bp(x, 400, 3600) + 0.25 * bp(noise(m), 1500, 4000) * trem
    e = np.minimum(1, tt / 0.05) * np.clip((dur - tt) / 0.25, 0, 1) ** 1.3
    return x * trem * e * 0.25
def door(slam=True):
    d = 0.5; m = int(d * SR); tt = np.arange(m) / SR
    thump = np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 22) * 1.2 + lp(noise(m), 300) * np.exp(-tt * 30)
    click = hp(noise(m), 2000) * np.exp(-tt * 120) * 0.5
    return (thump + click) * (1 if slam else 0.5) * 0.6
def rustle(dur=0.8):
    m = int(dur * SR); tt = np.arange(m) / SR
    am = np.clip(smooth_env(m, 18, 0.5), 0, 2) * np.sin(np.pi * tt / dur)
    return hp(bp(noise(m), 1500, 8000), 1200) * am * 0.25
def thud(): m = int(0.25 * SR); tt = np.arange(m) / SR; return (np.sin(2 * np.pi * 90 * tt) * np.exp(-tt * 25) + lp(noise(m), 400) * np.exp(-tt * 35)) * 0.4
def splash(size=1.0):
    d = 0.5 * size; m = int(d * SR); tt = np.arange(m) / SR
    return bp(noise(m), 300, 3000) * np.exp(-tt * 9 / size) * 0.5 + squelch(size * 0.8)[:m] * 0.5 if True else 0
def brake():
    d = 1.2; m = int(d * SR); tt = np.arange(m) / SR
    return bp(noise(m), 200, 1800) * np.exp(-tt * 2.5) * 0.3 + lp(noise(m), 200) * (tt < 0.9) * 0.2
def shake():  # wet goat shaking off
    d = 0.9; m = int(d * SR); tt = np.arange(m) / SR
    am = (0.5 + 0.5 * np.sin(2 * np.pi * 9 * tt)) * np.sin(np.pi * tt / d)
    return bp(noise(m), 600, 6000) * am * 0.3
def hooves(dur, rate=4.5):
    out = np.zeros(int(dur * SR) + SR); k = 0.0
    while k < dur:
        m = int(0.05 * SR); tt = np.arange(m) / SR; s = bp(noise(m), 800, 3000) * np.exp(-tt * 90) * 0.4
        i = int(k * SR); out[i:i + m] += s; k += 1 / rate + rng.uniform(-0.03, 0.03)
    return out


def rpm_env(T, keys):
    return T.env(keys)


# ------------------------------------------------------------------ EPISODE CUES
def ep1(T):
    n = T.n
    # --- beds: (signal, envelope keys)
    T.bed(wind(n), [(0, 0.10), (2.9, 0.06), (24, 0.05), (38, 0.05), (64, 0.08), (80, 0.07), (82.6, 0.0), (84.2, 0.0)])
    T.bed(birds(n, 1.2), [(0, 0), (2.9, 0), (3.4, 0.22), (18.8, 0.18), (24.9, 0.05), (34.9, 0.12), (38.4, 0.05), (52.8, 0.10), (58, 0.03), (64, 0.08), (80, 0.06), (82.5, 0)], pan=0.2)
    T.bed(stream(n, murky=True), [(0, 0), (34.9, 0), (35.6, 0.16), (44.5, 0.20), (46.9, 0.26), (47.2, 0.12), (52.8, 0.08), (53.5, 0)], pan=-0.3)
    T.bed(flies(n, 5), [(0, 0), (37.8, 0), (38.8, 0.10), (43.0, 0.24), (46.9, 0.20), (50.6, 0.10), (52.8, 0)], pan=0.1)
    T.bed(crickets(n), [(0, 0), (36, 0), (38.4, 0.05), (47, 0.05), (48, 0), (64, 0), (65, 0.03), (82, 0.03), (83, 0)])
    T.bed(crowd(n), [(0, 0), (30.2, 0), (30.8, 0.20), (34.6, 0.20), (35.2, 0)])
    T.bed(kids(n), [(0, 0), (30.4, 0), (31, 0.10), (34.6, 0.10), (35, 0)], pan=-0.2)
    # mud bed: slow bubbling/squelch ambience at the mud scenes
    mud = np.zeros(n)
    for k in np.arange(0, T.dur, 0.37):
        b = bubble() * rng.uniform(0.3, 1); i = int((k + rng.uniform(0, 0.3)) * SR)
        if i + len(b) < n: mud[i:i + len(b)] += b
    T.bed(lp(mud, 1500), [(0, 0.35), (2.9, 0.1), (3.1, 0), (63.5, 0), (64.4, 0.18), (80, 0.18), (82.6, 0)])
    # --- engines / road (convoy 21.6 – 34.86 and 52.78 – 64.4)
    rpm = rpm_env(T, [(0, 0), (21.4, 0), (21.6, 34), (23, 44), (24.98, 50), (34.0, 46), (34.86, 30), (35.2, 0), (52.5, 0), (52.78, 34), (55, 50), (61.5, 46), (63.2, 30), (64.3, 0)])
    eng = engine(n, np.maximum(rpm, 1))
    T.bed(eng, [(0, 0), (21.5, 0), (21.7, 0.22), (24.98, 0.18), (27.4, 0.26), (30.44, 0.12), (34.86, 0.08), (35.2, 0), (52.6, 0), (52.9, 0.20), (58.0, 0.26), (61.86, 0.18), (64.3, 0)])
    T.bed(road(n), [(0, 0), (22, 0), (23, 0.14), (27.4, 0.22), (30.44, 0.10), (34.6, 0.05), (35, 0), (53, 0), (54, 0.14), (58, 0.22), (61.9, 0.14), (63.5, 0)])
    # --- one-shots
    for k, at in enumerate([0.25, 0.9, 1.55, 2.2]): T.add(squelch(1.1), at, 0.5, -0.1 + 0.1 * k)
    T.add(bleat(460, 0.8), 1.1, 0.22, 0.1)
    T.add(steps(2.5, 2.0, 'yard'), 12.2, 0.18, -0.2)
    for at in (14.6, 15.4, 16.8): T.add(rustle(0.6), at, 0.3, 0.2)
    T.add(thud(), 17.3, 0.3)
    for at, p in ((19.2, -0.4), (19.9, 0.3), (20.6, -0.1), (21.1, 0.4)): T.add(door(), at, 0.35, p)
    T.add(brake(), 34.4, 0.25)
    for at, p in ((35.3, -0.3), (35.9, 0.2), (36.4, 0.4)): T.add(door(), at, 0.3, p)
    T.add(steps(3.5, 1.8, 'grass'), 36.6, 0.2)
    for at in (39.5, 41.8, 43.6): T.add(rustle(0.4), at, 0.25)  # swatting
    for at in (47.2, 48.0, 48.9, 49.8, 50.8): T.add(rustle(0.7), at, 0.32, rng.uniform(-0.5, 0.5))
    T.add(steps(3.0, 1.9, 'grass'), 50.6, 0.2)
    for at, p in ((52.0, -0.3), (52.5, 0.3)): T.add(door(), at, 0.32, p)
    T.add(brake(), 63.4, 0.25)
    for k, at in enumerate([64.6, 65.4, 66.3, 67.2, 68.4, 69.4, 70.2, 74.6, 76.1, 78.0, 79.4]): T.add(squelch(rng.uniform(0.8, 1.2)), at, 0.32, rng.uniform(-0.4, 0.4))
    for at, f0, p in ((65.2, 520, -0.2), (67.6, 470, 0.25), (69.6, 540, -0.2), (75.6, 500, 0.2), (78.8, 455, -0.1)): T.add(bleat(f0, rng.uniform(0.7, 1.0)), at, 0.20, p)
    for at, p in ((71.1, -0.4), (71.5, 0.2), (71.8, 0.45), (72.2, -0.1)): T.add(door(), at, 0.38, p)
    T.add(steps(2.4, 3.2, 'grass'), 72.2, 0.26)


def ep2(T):
    n = T.n
    T.bed(wind(n), [(0, 0.06), (36, 0.05), (50, 0.06), (90, 0.06), (99.97, 0.03)])
    T.bed(birds(n, 1.0), [(0, 0.06), (12, 0.12), (17, 0.08), (20.7, 0.16), (36.4, 0.05), (40.8, 0.04), (59.9, 0.10), (90, 0.14), (99.97, 0.06)], pan=0.2)
    mud = np.zeros(n)
    for k in np.arange(0, T.dur, 0.35):
        b = bubble() * rng.uniform(0.3, 1); i = int((k + rng.uniform(0, 0.3)) * SR)
        if i + len(b) < n: mud[i:i + len(b)] += b
    T.bed(lp(mud, 1500), [(0, 0.2), (12, 0.12), (15, 0.06), (17, 0), (99.97, 0)])
    T.bed(crickets(n), [(0, 0.02), (99.97, 0.02)])
    rpm = rpm_env(T, [(0, 0), (17.0, 0), (17.6, 36), (19, 46), (25, 44), (25.3, 0), (35.0, 0), (35.4, 36), (37, 48), (59, 48), (73, 46), (90, 44), (99.97, 40)])
    T.bed(engine(n, np.maximum(rpm, 1)), [(0, 0), (17.2, 0), (17.6, 0.18), (20.7, 0.12), (24.9, 0.10), (25.3, 0), (35.1, 0), (35.5, 0.2), (36.5, 0.26), (40.8, 0.12), (59.9, 0.10), (73, 0.14), (90, 0.10), (99.97, 0.04)])
    T.bed(road(n), [(0, 0), (17.5, 0), (18.5, 0.12), (25, 0.08), (25.3, 0), (35.3, 0), (36.4, 0.2), (40.8, 0.10), (73, 0.12), (99.97, 0.05)])
    # rescue
    for at in (0.4, 1.3, 2.4, 3.3, 5.0, 5.8, 6.7, 7.5, 8.2, 9.0, 9.6, 10.3):
        T.add(squelch(rng.uniform(0.8, 1.3)), at, 0.32, rng.uniform(-0.4, 0.4))
    for at, f0, p in ((1.0, 520, -0.2), (3.8, 470, 0.2), (6.2, 540, -0.1), (10.6, 500, 0.3), (13.2, 470, -0.2)):
        T.add(bleat(f0, 0.8), at, 0.20, p)
    T.add(steps(3.5, 2.2, 'grass'), 4.6, 0.18)
    T.add(shake(), 11.0, 0.35, -0.2); T.add(shake(), 12.0, 0.3, 0.25)
    T.add(hooves(1.8, 5), 11.4, 0.25)
    T.add(thud(), 17.4, 0.3); T.add(thud(), 17.8, 0.3)
    T.add(door(), 18.6, 0.35, -0.2); T.add(door(), 19.1, 0.3, 0.3)
    for at in (21.2, 23.6): T.add(bleat(500, 0.7), at, 0.12, 0.3)
    T.add(steps(2.0, 1.8, 'yard'), 25.1, 0.18)
    T.add(bleat(510, 0.9), 26.2, 0.2, -0.2); T.add(bleat(470, 0.9), 27.3, 0.18, 0.2)
    T.add(hooves(1.5, 5), 27.0, 0.2)
    for at, p in ((34.2, -0.3), (34.7, 0.3)): T.add(door(), at, 0.32, p)
    # flashback accents (soft): flies, murky water, crowd
    T.add(crowd(int(2.2 * SR)) * np.sin(np.linspace(0, np.pi, int(2.2 * SR))), 40.8, 0.1)
    T.add(stream(int(1.8 * SR), True) * np.sin(np.linspace(0, np.pi, int(1.8 * SR))), 43.1, 0.14)
    T.add(flies(int(2.0 * SR), 4) * np.sin(np.linspace(0, np.pi, int(2.0 * SR))), 44.9, 0.18)
    T.add(squelch(1.0), 50.9, 0.2); T.add(bleat(490, 0.8), 51.6, 0.12)


EPS = {'ep1': ('voice_B.mp3', 84.114, ep1), 'ep2': ('voice_A.mp3', 99.970, ep2)}


def load_voice(fn):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(ROOT, 'assets/audio', fn), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)


def write_wav(path, L, R):
    st = np.stack([L, R], 1); st = np.clip(st, -1, 1)
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())


if __name__ == '__main__':
    ep = sys.argv[1]
    fn, dur, cues = EPS[ep]
    v = load_voice(fn)
    T = Track(dur)
    cues(T)
    # gentle limiting of the effects bed and ducking under the narration
    vv = np.zeros(T.n); vv[:min(T.n, len(v))] = v[:T.n]
    env = np.sqrt(lp(vv ** 2, 4) .clip(0)); env = env / (env.max() + 1e-9)
    duck = 1 - 0.45 * np.clip(env * 3, 0, 1)
    duck = lp(duck, 3)
    pk = max(np.abs(T.L).max(), np.abs(T.R).max())
    target = 0.25  # effects peak well below narration
    g = target / pk if pk > target else 1.0
    L = T.L * g * duck; R = T.R * g * duck
    out = os.path.join(ROOT, 'build', ep); os.makedirs(out, exist_ok=True)
    write_wav(os.path.join(out, 'sfx.wav'), L, R)
    write_wav(os.path.join(out, 'mix.wav'), vv + L, vv + R)
    print(ep, 'dur', dur, 'voice peak', float(np.abs(v).max()), 'sfx gain', round(g, 3), 'mix peak', float(max(np.abs(vv + L).max(), np.abs(vv + R).max())))
