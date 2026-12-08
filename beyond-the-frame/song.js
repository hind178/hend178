// THE SONG — "Beyond the Frame": a gentle synthesized piano (happy -> sad -> peaceful) plus the room's sounds.
// Every note and every effect is placed from score.js, so the sound lands on the frame that shows it.
//   node song.js            (STEMS=1 also writes out/stem-*.wav, LUFS=-15 masters to a loudness)
const path = require('path');
const { SR, TAU, Bus, reverb, pingpong, Pink, SVF, OnePole, rng } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { DURATION, m, ev } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const piano = bus(), strings = bus(), shine = bus(), drone = bus(), amb = bus(), fx = bus(), purr = bus();
const verb = bus(), dly = bus();
const mtof = (n) => 440 * Math.pow(2, (n - 69) / 12);
const buf = (s) => new Float32Array(Math.ceil(s * SR));
const ss = (x, a, b) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

// keep every musical onset clear of the hits that verify measures
const CLEAR = [ev.curtainOpen, ...ev.shutters, ev.lightOff, ev.phoneFace];
const clearT = (t) => { for (const c of CLEAR) if (Math.abs(t - c) < 0.14) return c + 0.15; return t; };

// ================= the piano =================
// additive partials with string inharmonicity, two slightly detuned strings per note, a felt hammer thump.
const pianoCache = new Map();
function pianoNote(midi, dur, vel = 0.6, { soft = 0 } = {}) {
  const key = `${midi}|${dur.toFixed(2)}|${vel.toFixed(2)}|${soft}`;
  if (pianoCache.has(key)) return pianoCache.get(key);
  const f0 = mtof(midi);
  const hold = dur + 0.25; // the pedal lets it ring a little past its length
  const len = Math.min(hold + 1.6, 7);
  const out = buf(len);
  const B = 0.00035 * Math.pow(2, (midi - 60) / 24);
  const bright = 0.45 + vel * 0.7 - soft * 0.3;
  const reg = Math.max(0.5, Math.min(1.6, Math.pow(2, (60 - midi) / 24))); // low notes ring longer
  const nP = Math.max(3, Math.min(12, Math.floor(9000 / f0)));
  for (let n = 1; n <= nP; n++) {
    const fn = f0 * n * Math.sqrt(1 + B * n * n);
    if (fn > 16000) break;
    const amp = Math.pow(n, -(1.25 + (1 - bright) * 0.9)) * (n === 1 ? 1 : 0.9);
    const tau1 = 0.55 * reg / (1 + 0.35 * (n - 1)), tau2 = 3.2 * reg / (1 + 0.25 * (n - 1));
    for (const [det, pan] of [[-0.6, 0.5], [0.6, 0.5]]) {
      const w = TAU * (fn * (1 + det * 0.0006)) / SR;
      const ph = (n * 1.7 + det) % TAU;
      for (let i = 0; i < out.length; i++) {
        const t = i / SR;
        let env = 0.62 * Math.exp(-t / tau1) + 0.38 * Math.exp(-t / tau2);
        if (t > hold) env *= Math.exp(-(t - hold) / 0.18); // damper
        out[i] += Math.sin(w * i + ph) * env * amp * pan;
      }
    }
  }
  // hammer: a short low-passed thump, louder when played harder
  const w = rng(midi * 7 + 3), lp = new SVF();
  for (let i = 0; i < Math.min(out.length, SR * 0.03); i++) {
    const t = i / SR;
    out[i] += lp.lp(w(), Math.min(6000, f0 * 6), 0.8) * Math.exp(-t / 0.006) * 0.25 * vel;
  }
  // gentle attack (no click), then scale
  const atk = Math.floor(SR * 0.0025);
  for (let i = 0; i < atk; i++) out[i] *= i / atk;
  for (let i = 0; i < out.length; i++) out[i] *= 0.32 * vel;
  pianoCache.set(key, out);
  return out;
}
function playPiano(t, midi, dur, vel, pan = 0, wet = 0.35, opts) {
  t = clearT(t);
  const x = pianoNote(midi, dur, vel, opts);
  piano.addMono(x, t, 1, pan);
  verb.addMono(x, t, wet);
}

// ---- the theme ----
for (const n of sc.melody) playPiano(n.t, n.midi, n.dur, n.vel, 0.08, n.t > 22 && n.t < 47 ? 0.55 : 0.35);

// ---- the left hand: broken chords that change with her mood ----
for (const c of sc.chords) {
  const t0 = c.t, t1 = c.t + c.d;
  const notes = c.notes.map(m), bassN = m(c.bass);
  const sceneOf = (t) => (t < 10 ? 1 : t < 22 ? 2 : t < 37 ? 3 : t < 47 ? 4 : t < 63 ? 5 : 6);
  const s = sceneOf(t0);
  if (s === 3 && t0 >= 24 && t0 < ev.lightOff) continue; // the influencer's jingle owns this stretch
  if (s === 3 && t0 >= ev.lightOff) continue; // after the light goes off: only the drone
  if (s === 1 || s === 6 || (s === 5 && t0 >= 54.1)) {
    // warm: bass, then a rolling arpeggio up and back
    playPiano(t0, bassN + 12, c.d, 0.42, -0.25, 0.3);
    const arp = [...notes, notes[notes.length - 2]];
    const step = c.d / (arp.length + 1);
    arp.forEach((n, i) => { const t = t0 + step * (i + 0.6); if (t < t1) playPiano(t, n, step * 2.2, 0.26 + (i === 0 ? 0.05 : 0), -0.15 + i * 0.06, 0.35); });
  } else if (s === 2) {
    // colour leaving: the arpeggio thins to two notes, then single held chords
    const fade = (t0 - 10) / 12;
    playPiano(t0, bassN + 12, c.d, 0.36 - fade * 0.1, -0.25, 0.4);
    const pick = fade < 0.4 ? notes.slice(1) : notes.slice(1, 3);
    pick.forEach((n, i) => playPiano(t0 + 0.35 + i * (fade < 0.4 ? 0.38 : 0.06), n, c.d * 0.9, 0.22 - fade * 0.06, -0.1 + i * 0.08, 0.5));
  } else if (s === 3) {
    playPiano(t0, bassN + 12, c.d, 0.3, -0.2, 0.5); // the dive
  } else if (s === 4 || s === 5) {
    // slow, low and soft: a single chord a bar, felt rather than heard
    playPiano(t0, bassN + 12, c.d, 0.3, -0.25, 0.55, { soft: 1 });
    notes.slice(1).forEach((n, i) => playPiano(t0 + 0.04 * i, n, c.d * 0.95, 0.17, -0.1 + i * 0.07, 0.6, { soft: 1 }));
  }
}

// ---- the influencer's jingle: bright, quick, mechanical (music box + a hollow bell) ----
for (const n of sc.jingle) {
  if (CLEAR.some((c) => Math.abs(n.t - c) < 0.2)) continue; // leave the shutter clicks alone
  const t = n.t;
  const mb = I.musicBox(n.midi, { decay: 0.6 });
  shine.addMono(mb, t, 0.22, 0.25); dly.addMono(mb, t, 0.06);
  if (Math.abs(t - Math.round(t)) < 0.01) shine.addMono(I.bell(mtof(n.midi - 12), 0.25, 1.4, 2), t, 0.06, -0.2);
}
// bright, hollow block chords under it (on the bar)
for (const c of sc.chords) if (c.t >= 24 && c.t < ev.lightOff) for (const n of c.notes.map(m)) { const t = clearT(c.t); shine.addMono(I.pluck(n, { decay: 0.12, cutoff: 4200 }), t, 0.12); }

// ---- strings: swells where the feeling turns ----
function swell(t0, dur, names, gain, opts = {}) {
  for (const n of names) {
    const { L, R } = I.strings(m(n), dur, { attack: opts.attack ?? 1.2, release: opts.release ?? 1.4, bright: opts.bright ?? 0.6, seed: m(n) });
    strings.addStereo(L, R, t0, gain); verb.addStereo(L, R, t0, gain * 0.5);
  }
}
swell(0.2, 9.4, ['D3', 'A3', 'F#4'], 0.05);
swell(37.0, 9.6, ['D3', 'A3', 'F4'], 0.045, { bright: 0.4 });
swell(47.0, 7.0, ['D3', 'F3', 'A3'], 0.035, { bright: 0.35 });
swell(54.1, 8.8, ['D3', 'A3', 'F#4', 'A4'], 0.06, { attack: 1.6 });
swell(63.0, 11.5, ['D3', 'A3', 'F#4', 'D5'], 0.055, { attack: 2, release: 2.5 });

// ---- the drone after the ring light goes off: low, grey, alone ----
{
  const t0 = ev.lightOff + 0.05, dur = 37 + 0.6 - t0;
  for (const n of ['D2', 'A2', 'D3']) { const { L, R } = I.padNote(m(n), dur, { cutoff: 520, attack: 1.0, release: 1.2, seed: m(n) }); drone.addStereo(L, R, t0, 0.07); }
}

// ---- sun-burst shimmer when she finally looks up (54.1) ----
[m('D6'), m('F#6'), m('A6'), m('D7'), m('E7'), m('F#7')].forEach((n, i) => { const x = I.musicBox(n, { decay: 1.8 }); shine.addMono(x, ev.sunBurst + 0.06 * i, 0.09, -0.4 + i * 0.16); verb.addMono(x, ev.sunBurst + 0.06 * i, 0.12); });

// ================= the room: sound design =================
// a bird's song: a few fast, falling-and-rising whistled syllables
function chirp(seed, { syl = 4, f = 3400, len = 0.07 } = {}) {
  const r = rng(seed);
  const gap = 0.035 + Math.abs(r()) * 0.03;
  const total = syl * (len + gap) + 0.05;
  const out = buf(total);
  let ph = 0;
  for (let s = 0; s < syl; s++) {
    const t0 = s * (len + gap), fa = f * (1 + r() * 0.15), fb = fa * (0.65 + Math.abs(r()) * 0.6);
    for (let i = Math.floor(t0 * SR); i < Math.min(out.length, Math.floor((t0 + len) * SR)); i++) {
      const k = (i / SR - t0) / len;
      const fr = fa + (fb - fa) * k + Math.sin(k * 40) * 120;
      ph += fr / SR;
      out[i] += Math.sin(TAU * ph) * Math.max(0, Math.sin(Math.PI * k)) ** 1.5;
    }
  }
  return out;
}
function birds(t0, t1, density, gain, seed) {
  const r = rng(seed);
  let t = t0 + Math.abs(r()) * 0.4;
  while (t < t1) {
    const pan = r() * 0.8;
    const c = chirp(Math.floor(t * 1000) + seed, { syl: 2 + Math.floor(Math.abs(r()) * 4), f: 2800 + Math.abs(r()) * 1800 });
    if (!CLEAR.some((x) => Math.abs(t - x) < 0.25)) { amb.addMono(c, t, gain * (0.6 + Math.abs(r()) * 0.4), pan); verb.addMono(c, t, gain * 0.25); }
    t += (0.7 + Math.abs(r()) * 1.6) / density;
  }
}
birds(0.4, 3.4, 0.5, 0.05, 11);        // muffled behind the closed window
birds(3.7, 10.0, 1.1, 0.09, 12);       // the curtains open: birdsong
birds(10.0, 15.0, 0.6, 0.05, 13);      // still there, she stops hearing them
birds(54.6, 63.0, 1.2, 0.1, 14);       // she hears them again
birds(63.0, 71.0, 0.8, 0.07, 15);

// room tone, wind and leaves: filtered noise beds shaped over time
function bed(target, t0, t1, shape, { lp = 900, hp = 80, seed = 1, gain = 1 }) {
  const p = new Pink(seed), f1 = new SVF(), f2 = new OnePole();
  const i0 = Math.floor(t0 * SR), i1 = Math.min(N, Math.floor(t1 * SR));
  const L = target.L, R = target.R;
  for (let i = i0; i < i1; i++) {
    const t = i / SR, g = shape(t) * gain;
    const x = f2.hp(f1.lp(p.next(), typeof lp === 'function' ? lp(t) : lp, 0.7), hp) * g;
    L[i] += x; R[i] += x * 0.96;
  }
}
// quiet warm room
bed(amb, 0, 75, (t) => 0.5 * (1 - 0.6 * ss(t, 12, 16) + 0.6 * ss(t, 47, 52)) * (1 - ss(t, 70.5, 72)), { lp: 700, seed: 3, gain: 0.08 });
// the influencer's room: a cold electrical hum (lights on), then nothing
{
  const i0 = Math.floor(23 * SR), i1 = Math.floor(37 * SR);
  for (let i = i0; i < i1; i++) { const t = i / SR, g = 0.012 * ss(t, 23, 23.6) * (t < ev.lightOff ? 1 : Math.exp(-(t - ev.lightOff) / 0.05)); const x = (Math.sin(TAU * 100 * t) + 0.4 * Math.sin(TAU * 200 * t)) * g; fx.L[i] += x; fx.R[i] += x; }
}
// the breeze through the opened window, and in the town at the end
const breezeShape = (t) => ss(t, ev.breeze, ev.breeze + 1.2) * (0.75 + 0.25 * Math.sin(t * 0.9)) * (1 - 0.5 * ss(t, 63, 65)) + 0.6 * ss(t, 66.6, 68) * (1 - ss(t, 70.5, 71.8));
bed(amb, 58.3, 72, breezeShape, { lp: (t) => 500 + 400 * Math.sin(t * 0.7) ** 2, hp: 120, seed: 5, gain: 0.5 });
// leaves: rustling bursts (high-passed noise in little gusts)
{
  const w = rng(77), f = new SVF();
  const i0 = Math.floor(58.5 * SR), i1 = Math.floor(71.5 * SR);
  let gust = 0;
  for (let i = i0; i < i1; i++) {
    const t = i / SR;
    if (i % 2400 === 0) gust = Math.max(0, Math.sin(t * 2.3) * Math.sin(t * 0.83 + 1)) ** 2;
    const g = gust * breezeShape(t) * 0.05;
    const x = f.bp(w(), 4200, 0.9) * g * (0.5 + 0.5 * Math.abs(w()));
    amb.L[i] += x; amb.R[i] += x * 0.7;
  }
}

// one-shot effects
function swish(len, f0, f1, seed) { return I.noiseSweep(len, f0, f1, { q: 0.8, pink: true, seed }); }
function trickle(len, seed, { f = 1800, bubbles = 1, rise = 0 } = {}) {
  const out = buf(len + 0.2), w = rng(seed), f1 = new SVF(), r = rng(seed + 1);
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, k = Math.min(1, t / len);
    const env = Math.min(1, t / 0.06) * (t < len ? 1 : Math.exp(-(t - len) / 0.05));
    out[i] = f1.bp(w(), f * (1 + rise * k), 1.4) * env * 0.5;
  }
  // bubbles / droplets: tiny rising sine blips
  const nb = Math.floor(len * 26 * bubbles);
  for (let b = 0; b < nb; b++) {
    const t0 = Math.abs(r()) * len, fr = 900 + Math.abs(r()) * 1400 + rise * 600 * (t0 / len);
    const s0 = Math.floor(t0 * SR);
    for (let j = 0; j < SR * 0.03 && s0 + j < out.length; j++) { const t = j / SR; out[s0 + j] += Math.sin(TAU * fr * t * (1 + t * 30)) * Math.exp(-t / 0.008) * 0.25; }
  }
  return out;
}
function clink(seed, pitch = 1) { // porcelain on wood / porcelain
  const out = buf(0.5);
  const fr = [2950, 4120, 5730, 7800].map((x) => x * pitch);
  for (let i = 0; i < out.length; i++) { const t = i / SR; out[i] = fr.reduce((a, f, k) => a + Math.sin(TAU * f * t) * Math.exp(-t / (0.09 / (k + 1))) / (k + 1), 0) * 0.5; }
  const th = I.thud(160, 0.03, seed); for (let i = 0; i < th.length && i < out.length; i++) out[i] += th[i] * 0.5;
  return out;
}
function shutter(seed) { // two sharp mechanical clicks 28 ms apart
  const out = buf(0.2), w = rng(seed), hp = new SVF();
  for (const [o, g] of [[0, 1], [0.028, 0.6]]) {
    const s0 = Math.floor(o * SR);
    for (let j = 0; j < SR * 0.03; j++) { const t = j / SR; out[s0 + j] += hp.hp(w(), 1800, 0.8) * Math.exp(-t / 0.0045) * g + (j < 12 ? (1 - j / 12) * g * 0.8 : 0); }
  }
  return out;
}
function meow(seed) { // a short, slightly hurt "mi-aow": a saw through moving formants
  const len = 0.62, out = buf(len + 0.05), f1 = new SVF(), f2 = new SVF();
  let ph = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, k = Math.min(1, t / len);
    const f0 = 520 + 260 * Math.sin(Math.PI * Math.min(1, k * 1.3)) - 140 * k;
    ph += f0 / SR; if (ph > 1) ph -= 1;
    const x = (2 * ph - 1);
    const fA = 700 + 900 * Math.sin(Math.PI * Math.min(1, k * 1.15)), fB = fA * 2.3;
    const env = Math.min(1, t / 0.04) * Math.sin(Math.PI * Math.min(1, k)) ** 0.6;
    out[i] = (f1.bp(x, fA, 5) + 0.5 * f2.bp(x, fB, 6)) * env * 0.5;
  }
  return out;
}
function creak(len, seed) { // a wooden window frame
  const out = buf(len), w = rng(seed), f = new SVF();
  let ph = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, k = t / len;
    ph += (180 + 60 * Math.sin(k * 7) + w() * 40) / SR;
    const stick = (ph % 1) < 0.08 ? 1 : 0;
    out[i] = f.bp(stick - 0.08, 900 + 300 * k, 3) * Math.sin(Math.PI * k) * 0.6;
  }
  return out;
}
function purrBed(t0, t1, gain, shape) { // ~25 Hz pulses of low, breathy noise
  const p = new Pink(91), f = new SVF();
  for (let i = Math.floor(t0 * SR); i < Math.min(N, Math.floor(t1 * SR)); i++) {
    const t = i / SR;
    const breath = 0.55 + 0.45 * Math.sin(TAU * t / 2.4) ** 2; // in and out
    const am = Math.max(0, Math.sin(TAU * 25 * t)) ** 2;
    const x = f.lp(p.next(), 380, 1.2) * am * breath * gain * shape(t);
    purr.L[i] += x; purr.R[i] += x;
  }
}

// --- scene 1 ---
fx.addMono(I.tvClick().map((x) => x * 0.08), 0.65, 0.5); // she wakes (a tiny bed-creak/click)
fx.addMono(swish(0.5, 600, 1800, 3), ev.sitUp - 0.1, 0.12);  // blanket
fx.addMono(swish(0.7, 900, 3400, 4), ev.curtainOpen - 0.25, 0.22, -0.2); // curtains slide
fx.addMono(I.ting(m('E7'), { gap: 0.05 }), ev.curtainOpen, 0.35, 0.1); // the curtain rings on the rail: the hit
fx.addMono(trickle(ev.waterEnd - ev.waterStart, 7, { f: 2600, bubbles: 0.6 }), ev.waterStart, 0.22, -0.15);
fx.addMono(trickle(ev.pourEnd - ev.pourStart, 9, { f: 1100, bubbles: 1.2, rise: 0.8 }), ev.pourStart, 0.28, 0.1);
fx.addMono(clink(5), ev.cupDown, 0.32, 0.05);
purrBed(ev.strokeCat, 10.4, 1.4, (t) => ss(t, ev.strokeCat, ev.strokeCat + 0.4) * (1 - ss(t, 9.8, 10.4)));

// --- scene 2 ---
fx.addMono(swish(0.3, 1200, 2400, 21), ev.phoneUp - 0.1, 0.1);
for (const f of ev.flicks) { fx.addMono(I.woodTick(1.6).map((x) => x * 0.35), f, 1, 0.15); fx.addMono(swish(0.18, 2500, 5000, Math.round(f * 10)), f, 0.05, 0.15); }
for (let t = 15.6; t < 21; t += 1.3) fx.addMono(I.woodTick(1.6).map((x) => x * 0.2), t, 1, 0.15); // idle scrolling
fx.addMono(meow(4), ev.catBat2 - 0.25, 0.16, -0.3);
fx.addMono(I.thud(200, 0.03, 8), ev.catBat1, 0.12, -0.3);
fx.addMono(I.noiseSweep(ev.diveIn - ev.diveStart, 300, 6000, { q: 0.9, shape: (x) => x * x, pink: true, seed: 31 }), ev.diveStart, 0.25); // into the screen

// --- scene 3 ---
for (let i = 0; i < ev.shutters.length; i++) { fx.addMono(shutter(40 + i), ev.shutters[i], 0.5, 0.1); verb.addMono(shutter(40 + i), ev.shutters[i], 0.15); }
fx.addMono(I.pop(1800, 5), ev.editSlide, 0.08);
{ const d = I.bell(mtof(m('A6')), 0.35, 1.2, 2); fx.addMono(d, ev.publish, 0.2); verb.addMono(d, ev.publish, 0.2); const d2 = I.bell(mtof(m('E7')), 0.4, 1.2, 2); fx.addMono(d2, ev.publish + 0.09, 0.14); }
fx.addMono(I.tvClick(), ev.lightOff, 0.65); // the ring light goes off: the hit
for (const r of ev.refresh) { fx.addMono(swish(0.35, 1500, 600, Math.round(r * 10)), r, 0.08); fx.addMono(I.woodTick(1.3).map((x) => x * 0.3), r + 0.38, 1); }

// --- scene 4: the clock ---
for (let t = ev.clockStart; t < 47; t += 1) { fx.addMono(I.woodTick(0.62).map((x) => x * 0.4), t, 1, -0.15); fx.addMono(I.woodTick(0.58).map((x) => x * 0.15), t + 0.5, 1, 0.15); }
for (let t = 38.9; t < 46.5; t += 2.6) fx.addMono(I.woodTick(1.6).map((x) => x * 0.15), t, 1, -0.4); // both of them scrolling
for (let t = 39.5; t < 46.5; t += 2.9) fx.addMono(I.woodTick(1.7).map((x) => x * 0.15), t, 1, 0.4);

// --- scene 5 ---
fx.addMono(I.thud(320, 0.025, 12).map((x) => x * 0.5), ev.paw1, 0.3, -0.3); // tiny paw tap
fx.addMono(I.thud(300, 0.025, 13).map((x) => x * 0.5), ev.paw1 + 0.5, 0.25, -0.3);
purrBed(ev.purrStart, 75, 1.6, (t) => ss(t, ev.purrStart, ev.purrStart + 0.8) * (0.7 + 0.5 * ss(t, ev.hug, ev.hug + 0.5)) * (1 - 0.4 * ss(t, 66.6, 68)) * (1 - ss(t, 70.5, 71.6)));
fx.addMono(I.pop(2600, 9), ev.screenOff, 0.12); // screen off
fx.addMono(I.thud(140, 0.05, 15), ev.phoneFace, 0.55, 0.05); // the phone laid face down: the hit
fx.addMono(clink(16, 0.72).map((x) => x * 0.5), ev.phoneFace, 0.4, 0.05);
fx.addMono(I.woodTick(0.8).map((x) => x * 0.6), ev.windowOpen - 0.12, 1, -0.2); // the latch
fx.addMono(creak(0.6, 3), ev.windowOpen, 0.1, -0.2);
fx.addMono(swish(1.6, 300, 1400, 17), ev.breeze - 0.1, 0.18); // first breath of air

// --- scene 6 ---
fx.addMono(swish(0.25, 3000, 6000, 18), ev.sip, 0.05); // a sip
fx.addMono(clink(19, 1.05).map((x) => x * 0.6), ev.sip + 1.4, 0.25); // cup back on the saucer

// ================= mix =================
const stems = {
  piano, strings, shine, drone, amb, fx, purr,
  verb: reverb(verb, { room: 0.88, damp: 0.35, predelay: 0.02 }),
  dly: pingpong(dly, 0.375, 0.3, 3500),
};
const GAIN = { piano: 1.0, strings: 1.0, shine: 0.55, drone: 1.0, amb: 1.0, fx: 1.0, purr: 0.5, verb: 0.9, dly: 0.8 };
const out = path.join(__dirname, 'out');
const mix = MIX.mixdown(stems, GAIN, { stemDir: process.env.STEMS ? out : null });
MIX.highpass(mix, 28);
MIX.gate(mix, 71.6, 71.95); // black: true silence before the words
MIX.fadeOut(mix, DURATION - 1.2, DURATION);
const M = MIX.master(mix, parseFloat(process.env.DRIVE || '0.6'), undefined, { lufs: process.env.LUFS ? parseFloat(process.env.LUFS) : null });
MIX.writeWav(path.join(out, 'music.wav'), mix);
console.log(`wrote out/music.wav (${DURATION.toFixed(2)}s${M.lufs !== undefined ? `, ${M.lufs.toFixed(1)} LUFS at drive ${M.drive.toFixed(2)}` : ''})`);
