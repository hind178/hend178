// BEYOND THE FRAME — the score: the single source of truth for music AND picture.
// Every shot, gesture, sound effect and piano phrase is timed here. song.js renders the sound of these
// events; film.js draws the picture from them. Change a time here and both sides move together.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = W / H > 1.2;
  const STYLE = 'watercolor';
  // 60 BPM: one beat = one second, so every scene boundary of the brief sits on a beat.
  const clock = makeClock({ bpm: 60, offset: 0 });
  const { T, BEAT } = clock;
  const DURATION = 75;

  // ---------- the six scenes of the brief ----------
  const S = {
    happiness: [0, 10],
    comparison: [10, 22],
    behind: [22, 37],
    contrast: [37, 47],
    rediscover: [47, 63],
    ending: [63, DURATION],
  };

  // ---------- shots (picture) ----------
  // Scene 01
  const shots = {
    bed: [0, 2.6], // wakes up in bed
    curtains: [2.6, 5.0], // opens the curtains (back view, light floods in)
    water: [5.0, 6.4], // waters the plants on the sill
    tea: [6.4, 7.9], // pours tea
    seatA: [7.9, 10], // sits by the window with the cat, sincere smile
    // Scene 02
    pickup: [10, 12.2], // picks up the phone, still smiling
    feed: [12.2, 15.6], // the feed scrolls: breakfast, dress, flowers, apartment
    faceFade: [15.6, 17.2], // close on her face: the smile fades
    compare: [17.2, 19.4], // her simple cup beside the luxurious photo; her plain sleeve
    ignoreCat: [19.4, 22], // the cat bats at her arm; she ignores it
    // Scene 03
    dive: [21.2, 23.0], // through the phone screen (overlaps the end of scene 2)
    reveal: [23.0, 27.0], // the camera pulls back out of the photograph
    flowers: [27.0, 29.2], // she rearranges the flowers
    shoot: [29.2, 31.4], // she takes several photographs
    edit: [31.4, 33.2], // she edits one and publishes it
    alone: [33.2, 37], // smile gone, alone, refreshing; breakfast untouched
    // Scene 04
    split: [37, 47],
    // Scene 05
    paw1: [47, 49.6], // paw on her hand, ignored
    nuzzle: [49.6, 52.2], // the cat rests its head against her arm
    lookUp: [52.2, 54.0], // she finally looks away from the phone
    notice: [54.0, 56.4], // sunlight, blooming flowers, birds, the cat
    phoneDown: [56.4, 57.8], // screen off, face down
    window: [57.8, 60.4], // opens the window, eyes closed in the breeze
    hug: [60.4, 63], // hugs the cat and smiles
    // Scene 06
    teaEnd: [63, 66.6], // tea by the window, cat asleep on her lap
    pullOut: [66.6, 71.0], // the camera pulls away into the golden-hour neighbourhood
    black: [71.0, 72.0], // fade to black
    message: [72.0, DURATION], // the Arabic sentence
  };

  // ---------- events (both sides read these) ----------
  const ev = {
    eyesOpen: 0.7,
    sitUp: 1.15,
    stretch: 1.75,
    curtainGrab: 3.05,
    curtainOpen: 3.4, // light floods in
    birdsFly: 3.55,
    waterStart: 5.35, waterEnd: 6.25,
    pourStart: 6.75, pourEnd: 7.7,
    cupDown: 8.35, // sets the cup on the sill
    strokeCat: 8.7,
    smile: 9.1,
    phoneUp: 10.45,
    flicks: [12.55, 13.45, 14.35, 15.1], // each flick of the thumb
    smileFade: 15.9,
    catBat1: 19.95, catBat2: 20.75, catSulk: 21.35,
    diveStart: 21.2, diveIn: 22.6,
    unfreeze: 23.2,
    forceSmile: [24.3, 25.7], // the smile drops and she pushes it back up
    flowerTouch: 27.7,
    shutters: [29.85, 30.35, 30.85], // three photographs
    editSlide: 31.75,
    publish: 32.75, // she taps publish
    lightOff: 33.25, // the ring light clicks off; the smile vanishes
    refresh: [34.3, 35.5, 36.4],
    clockStart: 37.6,
    paw1: 47.75,
    nuzzle: 50.2,
    purrStart: 50.3,
    lookAway: 52.9,
    sunBurst: 54.1,
    bloom: 54.6,
    birdsLand: 55.2,
    screenOff: 56.75,
    phoneFace: 57.3, // the phone lands face down
    windowOpen: 58.35,
    breeze: 58.5,
    hug: 60.9,
    sip: 64.0,
    pullOut: 66.6,
    toBlack: 71.0,
    text: 72.0,
  };

  // ---------- grade curve: warmth 1 = golden, 0 = neutral; cold 1 = blue, desaturated ----------
  // (the room never changes; only the colour of the world does)
  const grade = [
    [0, { warm: 0.15, cold: 0.25 }], // dawn in the bedroom
    [3.3, { warm: 0.2, cold: 0.1 }],
    [3.6, { warm: 1, cold: 0 }],
    [10, { warm: 1, cold: 0 }],
    [12.5, { warm: 0.75, cold: 0.1 }],
    [16, { warm: 0.35, cold: 0.45 }],
    [22, { warm: 0.0, cold: 0.85 }],
  ];

  // ---------- music: a piano in D, written per scene in beats (1 beat = 1 s) ----------
  // chord tables: [start beat (absolute seconds), length, name]
  const CH = {
    Dmaj9: { notes: ['D3', 'A3', 'C#4', 'E4', 'F#4'], bass: 'D2' },
    Gmaj7: { notes: ['G2', 'D3', 'F#3', 'B3'], bass: 'G1' },
    Bm7: { notes: ['B2', 'F#3', 'A3', 'D4'], bass: 'B1' },
    A: { notes: ['A2', 'E3', 'A3', 'C#4'], bass: 'A1' },
    Asus: { notes: ['A2', 'E3', 'A3', 'D4'], bass: 'A1' },
    Dmaj7: { notes: ['D3', 'A3', 'C#4', 'F#4'], bass: 'D2' },
    FSm7: { notes: ['F#2', 'C#3', 'E3', 'A3'], bass: 'F#1' },
    Gm6: { notes: ['G2', 'D3', 'E3', 'Bb3'], bass: 'G1' },
    Dm: { notes: ['D3', 'A3', 'D4', 'F4'], bass: 'D2' },
    Dm9: { notes: ['D3', 'A3', 'C4', 'E4', 'F4'], bass: 'D2' },
    Bbmaj7: { notes: ['Bb2', 'F3', 'A3', 'D4'], bass: 'Bb1' },
    Gm7: { notes: ['G2', 'D3', 'F3', 'Bb3'], bass: 'G1' },
    A7: { notes: ['A2', 'E3', 'G3', 'C#4'], bass: 'A1' },
    Em7: { notes: ['E2', 'B2', 'D3', 'G3'], bass: 'E1' },
    Dhi: { notes: ['D4', 'F#4', 'A4', 'D5'], bass: 'D3' }, // the influencer's bright, hollow motif
    Ghi: { notes: ['D4', 'G4', 'B4', 'D5'], bass: 'G2' },
    Dsus2: { notes: ['D3', 'A3', 'D4', 'E4'], bass: 'D2' },
  };
  const chords = [
    // scene 1: warm and open
    [0, 3.3, 'Dmaj9'], [3.3, 2.2, 'Gmaj7'], [5.5, 2.2, 'Bm7'], [7.7, 2.3, 'Asus'],
    // scene 2: the same song, losing its colour
    [10, 2, 'Dmaj7'], [12, 2, 'FSm7'], [14, 2, 'Gmaj7'], [16, 2, 'Gm6'], [18, 2, 'Dm'], [20, 2, 'Bbmaj7'],
    // scene 3: the bright, hollow jingle of the photograph, then nothing but a low drone
    [22, 2, 'Asus'], [24, 2, 'Dhi'], [26, 2, 'Ghi'], [28, 2, 'Dhi'], [30, 2.75, 'Ghi'],
    [33.25, 3.75, 'Dm9'],
    // scene 4: two lives, one clock
    [37, 2, 'Dm'], [39, 2, 'Bbmaj7'], [41, 2, 'Gm7'], [43, 2, 'A7'], [45, 2, 'Dm'],
    // scene 5: from silence back to warmth
    [47, 3, 'Dm9'], [50, 2.9, 'Bbmaj7'], [52.9, 1.2, 'Gm7'], [54.1, 2, 'Dmaj9'], [56.1, 2.2, 'Gmaj7'], [58.3, 2.6, 'Bm7'], [60.9, 2.1, 'A'],
    // scene 6: home
    [63, 2.5, 'Dmaj9'], [65.5, 2.5, 'Gmaj7'], [68, 2, 'Em7'], [70, 2, 'A'], [72, 3, 'Dmaj9'],
  ].map(([t, d, n]) => ({ t, d, name: n, ...CH[n] }));
  const chordAt = (t) => { for (let i = chords.length - 1; i >= 0; i--) if (t >= chords[i].t) return chords[i]; return chords[0]; };

  // the theme (Mariam's tune): [beat offset, note, length in beats]
  const THEME = [[0, 'F#5', 1], [1, 'E5', 0.5], [1.5, 'D5', 0.5], [2, 'A4', 1.3], [3.3, 'B4', 0.5], [3.8, 'D5', 0.5], [4.3, 'E5', 1.2], [5.5, 'F#5', 0.6], [6.1, 'A5', 0.5], [6.6, 'G5', 0.5], [7.1, 'F#5', 0.6], [7.7, 'E5', 2.0]];
  const mel = (at, notes, tr = 0, vel = 0.7, cut = Infinity) => notes.filter((n) => at + n[0] < cut).map(([b, n, d]) => ({ t: at + b, midi: m(n) + tr, dur: d, vel }));
  const melody = [
    ...mel(0.3, THEME, 0, 0.62),
    // scene 2: the theme starts again and falls apart
    ...mel(10, THEME.slice(0, 5), 0, 0.55),
    { t: 14.3, midi: m('E5'), dur: 1.3, vel: 0.45 }, { t: 16.2, midi: m('D5'), dur: 1.4, vel: 0.4 }, { t: 17.7, midi: m('Bb4'), dur: 1.6, vel: 0.38 },
    { t: 19.6, midi: m('A4'), dur: 2.2, vel: 0.32 },
    // scene 4: the theme in D minor, slow, one note per second
    ...[['F5', 0], ['E5', 1], ['D5', 2], ['A4', 3.2], ['Bb4', 4.4], ['A4', 5.4], ['G4', 6.3], ['E4', 7.2], ['F4', 8.2]].map(([n, b]) => ({ t: 37.4 + b, midi: m(n), dur: 1.1, vel: 0.36 })),
    // scene 5: it comes back as she looks up
    { t: 54.1, midi: m('F#5'), dur: 1, vel: 0.55 }, { t: 55.1, midi: m('E5'), dur: 0.5, vel: 0.5 }, { t: 55.6, midi: m('D5'), dur: 0.5, vel: 0.5 }, { t: 56.1, midi: m('A4'), dur: 2.0, vel: 0.5 },
    { t: 58.35, midi: m('B4'), dur: 0.5, vel: 0.55 }, { t: 58.85, midi: m('D5'), dur: 0.5, vel: 0.55 }, { t: 59.35, midi: m('E5'), dur: 1.5, vel: 0.58 },
    { t: 60.9, midi: m('F#5'), dur: 0.6, vel: 0.62 }, { t: 61.5, midi: m('A5'), dur: 0.5, vel: 0.6 }, { t: 62.0, midi: m('G5'), dur: 0.5, vel: 0.58 }, { t: 62.5, midi: m('F#5'), dur: 0.6, vel: 0.56 },
    // scene 6: the whole theme, unhurried, ending on the tonic
    ...mel(63.2, THEME, 0, 0.55, 71),
    { t: 72.0, midi: m('D5'), dur: 3, vel: 0.5 }, { t: 72.0, midi: m('A4'), dur: 3, vel: 0.35 },
  ];
  // the influencer's jingle: bright, quick, mechanical, repeated
  const JINGLE = [[0, 'D6'], [0.25, 'A5'], [0.5, 'F#5'], [0.75, 'A5'], [1, 'D6'], [1.5, 'E6'], [1.75, 'D6']];
  const jingle = [];
  for (let k = 0; k < 4; k++) for (const [b, n] of JINGLE) { const t = 24 + k * 2 + b; if (t < ev.publish) jingle.push({ t, midi: m(n) + (k === 1 || k === 3 ? -2 : 0) * 0, dur: 0.22, vel: 0.33 }); }

  // ---------- named moments (render.js stills @name; verify measures the sync ones) ----------
  const markers = {
    curtains: { t: ev.curtainOpen, sync: 'a' },
    pickup: shots.pickup[0],
    feed: shots.feed[0],
    dive: ev.diveIn,
    reveal: shots.reveal[0],
    shutter1: { t: ev.shutters[0], sync: 'av' },
    shutter2: { t: ev.shutters[1], sync: 'av' },
    shutter3: { t: ev.shutters[2], sync: 'av' },
    lightOff: { t: ev.lightOff, sync: 'av' },
    split: S.contrast[0],
    paw: ev.paw1,
    lookAway: ev.lookAway,
    phoneFace: { t: ev.phoneFace, sync: 'a' },
    window: ev.windowOpen,
    hug: ev.hug,
    pullOut: ev.pullOut,
    text: ev.text,
  };

  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, STYLE, DURATION, clock, T, BEAT, S, shots, ev, grade, chords, chordAt, melody, jingle, m, markers };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
