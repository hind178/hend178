// BEYOND THE FRAME — the director.
// Each character is ONE continuous performance (a pose timeline driven by the score); each shot is
// a camera on that performance. Characters move "on twos" (15 drawings/s) like cel animation;
// cameras, light, wind and particles move at the full 30 fps.
(function () {
  const SC = SCORE, ev = SC.ev, SH = SC.shots;
  const { clamp, lerp, ss, sss, lin, keys } = A;
  const W = G.W, H = G.H;
  const in_ = (t, r) => t >= r[0] && t < r[1];
  const kv = (t, ks) => { // keyframed [x, y]
    const xs = keys(t, ks.map(([tt, v]) => [tt, v[0]])), ys = keys(t, ks.map(([tt, v]) => [tt, v[1]]));
    return [xs, ys];
  };
  const pulseAt = (t, t0, d = 0.25) => (t >= t0 && t < t0 + d ? 1 - (t - t0) / d : 0);

  // ======================================================================
  //  MARIAM's performance (room world: hips at HIP, scale MS)
  // ======================================================================
  const HIP = [815, 1450], MS = 0.72;
  const B = (X, Y) => [(X - HIP[0]) / MS, (Y - HIP[1]) / MS]; // world -> body units
  const PHONE_N = B(705, 1222), PHONE_F = B(680, 1236); // hands holding the phone over the sill edge
  const PHONE_C = B(690, 1168); // phone centre
  const LAP = B(690, 1395), MOUTH = B(770, 1096), CUP_SILL = B(660, 1162), PHONE_SILL = B(714, 1160);

  // the phone: where it is and what it shows (shared by every shot that sees it)
  function phoneState(t) {
    if (t < ev.phoneUp) return { where: 'sill', on: 0 };
    if (t < 47) return { where: 'hand', on: clamp((t - ev.phoneUp - 0.15) / 0.3) };
    if (t < ev.screenOff) return { where: 'hand', on: 1 };
    if (t < ev.phoneFace - 0.35) return { where: 'hand', on: 0, turning: 0 };
    if (t < ev.phoneFace) return { where: 'turning', k: (t - (ev.phoneFace - 0.35)) / 0.35 };
    return { where: 'face', on: 0 };
  }

  function mariamPose(t) {
    const F = { open: 1, smile: 0.4, happy: 0.2, blush: 0.4, gx: -0.5, gy: 0.2, brow: 0, sad: 0, lid: 0 };
    const P = { F, headTurn: -0.4, headTilt: 0, lean: 0, handN: LAP, handF: B(660, 1400), bendN: -1, bendF: -1, handKindN: 'relax', handKindF: 'relax' };
    // blinking: scattered, faster when unsettled
    const blinkAt = [0, 1.9, 4.6, 8.9, 11.3, 13.9, 16.4, 18.8, 21.0, 38.4, 41.2, 43.7, 46.1, 49.0, 52.6, 55.4, 59.6, 63.4, 65.8];
    for (const b of blinkAt) if (t >= b && t < b + 0.16) F.open = Math.min(F.open, Math.abs((t - b) / 0.08 - 1));

    // ---- scene 1: seated with tea and the cat ----
    if (t < 10) {
      const sip = ss(t, 7.6, 7.95) * (1 - ss(t, 8.05, 8.35));
      P.handN = kv(t, [[7.6, B(760, 1180)], [7.95, MOUTH], [8.05, MOUTH], [8.35, CUP_SILL], [8.55, CUP_SILL], [8.9, LAP]]);
      P.handKindN = t < 8.45 ? 'hold' : 'relax';
      P.holdN = t < 8.4 ? cupInHand : null;
      const PET = B(612, 1080);
      P.handF = kv(t, [[7.9, B(660, 1400)], [8.5, B(660, 1400)], [8.85, PET]]);
      if (t > 8.85) { const k = (t - 8.85) * 1.5; P.handF = [PET[0] + Math.sin(k * Math.PI) * 28, PET[1] - Math.abs(Math.sin(k * Math.PI)) * 8]; }
      P.handKindF = t > 8.6 ? 'flat' : 'relax'; P.bendF = 1;
      P.lean = -0.08 - 0.12 * ss(t, 8.4, 8.8);
      P.headTilt = -0.06 * sip;
      F.gx = lerp(-0.2, -0.9, ss(t, 8.3, 8.7)); F.gy = lerp(0.1, 0.5, ss(t, 8.3, 8.7));
      P.headTurn = lerp(-0.35, -0.55, ss(t, 8.3, 8.8));
      F.smile = lerp(0.35, 0.9, ss(t, 8.8, 9.3)); F.happy = lerp(0.2, 0.9, ss(t, 8.9, 9.3)); F.blush = lerp(0.4, 0.9, ss(t, 8.9, 9.4));
      if (t > 9.15) { F.open = Math.min(F.open, 1 - ss(t, 9.15, 9.35)); F.closedUp = 1; }
      if (t > 9.85) F.open = Math.max(F.open, ss(t, 9.85, 10.05));
      return P;
    }
    // ---- scene 2: the phone ----
    if (t < 12.2) {
      // from stroking the cat to picking up the phone
      const k = ss(t, 10.0, 10.45), k2 = ss(t, 10.5, 11.1);
      const reach = kv(t, [[10.0, LAP], [10.45, PHONE_SILL], [10.55, PHONE_SILL], [11.1, PHONE_N]]);
      P.handN = reach; P.handKindN = t > 10.4 ? 'hold' : 'relax';
      P.handF = kv(t, [[10.0, B(612, 1080)], [10.6, B(660, 1300)], [11.15, PHONE_F]]); P.handKindF = 'relax'; P.handKindF = t > 11 ? 'hold' : 'relax';
      P.lean = lerp(-0.2, -0.12, k) - 0.02 * k2;
      P.holdN = t > 10.45 ? phoneInHand : null;
      P.headTurn = lerp(-0.55, -0.4, k); P.headTilt = 0.08 * k2;
      F.gx = lerp(-0.9, -0.3, k); F.gy = lerp(0.5, 0.9, k);
      F.smile = lerp(0.9, 0.55, k); F.happy = lerp(0.9, 0.3, k); F.blush = 0.6;
      F.open = Math.min(F.open, 0.15 + 0.85 * ss(t, 10.0, 10.15));
      F.screen = ss(t, 10.7, 11.2);
      return P;
    }
    if (t < 37 || (t >= 47 && t < 52.9)) {
      // the phone posture: forearms by the sill, head bowed to the screen
      Object.assign(P, phonePosture(t));
      const sc2 = t < 22;
      if (sc2) {
        // the smile fades as the feed scrolls
        const fade = ss(t, ev.smileFade, 17.0);
        F.smile = lerp(0.5, -0.25, fade); F.happy = lerp(0.3, 0, fade); F.blush = lerp(0.5, 0.15, fade);
        F.sad = lerp(0, 0.75, ss(t, 16.2, 17.2)); F.lid = lerp(0, 0.35, ss(t, 16.2, 17.4)); F.lidTilt = 0.4 * ss(t, 16.2, 17.4);
        F.screen = 1;
        // comparing: she lowers the phone, looks at her cup, then at her own plain sleeve
        if (t >= 17.2 && t < 19.5) {
          const lower = ss(t, 17.2, 17.6) * (1 - ss(t, 19.1, 19.5));
          P.handN = kv(t, [[17.2, PHONE_N], [17.6, B(660, 1170)], [18.3, B(660, 1170)], [18.6, B(700, 1140)], [19.1, B(700, 1140)], [19.5, PHONE_N]]);
          P.handF = kv(t, [[17.2, PHONE_F], [17.6, B(630, 1180)], [19.1, B(630, 1180)], [19.5, PHONE_F]]);
          P.phoneLow = lower;
          F.gx = lerp(-0.3, -0.8, ss(t, 17.4, 17.7)) + 0.9 * ss(t, 18.35, 18.6) * (1 - ss(t, 19.1, 19.4));
          F.gy = 0.9;
          P.headTurn = lerp(-0.4, -0.55, ss(t, 17.4, 17.7)) + 0.35 * ss(t, 18.35, 18.65) * (1 - ss(t, 19.1, 19.4));
          P.headTilt = 0.12 + 0.08 * ss(t, 18.4, 18.7);
          P.lean = -0.05 + 0.05 * ss(t, 18.7, 19.2); // a sigh: the shoulders sink
          P.headY = 10 * ss(t, 18.7, 19.1);
          F.screen = 1 - lower * 0.7;
        }
        if (t >= 19.5) { F.sad = 0.7; F.lid = 0.4; F.smile = -0.25; F.gx = -0.3; F.gy = 0.95; }
      } else if (t < 37) {
        F.smile = -0.2; F.sad = 0.6; F.lid = 0.4; F.lidTilt = 0.4; F.screen = 1; F.happy = 0; F.blush = 0.15;
      } else {
        // scene 5: the cat's paw (ignored), the nuzzle, and she looks up
        F.smile = -0.2; F.sad = 0.55; F.lid = 0.4; F.lidTilt = 0.35; F.screen = 1; F.blush = 0.2;
        const soften = ss(t, 51.0, 52.8);
        F.sad = lerp(0.55, 0.25, soften); F.lid = lerp(0.4, 0.2, soften);
      }
      return P;
    }
    if (t >= 37 && t < 47) {
      // the split screen: time passes, she does not move from the phone
      Object.assign(P, phonePosture(t));
      F.smile = -0.25; F.sad = 0.7; F.lid = lerp(0.4, 0.6, ss(t, 40, 46)); F.lidTilt = 0.4; F.screen = 1; F.happy = 0; F.blush = 0.1;
      P.lean = -0.04 + 0.04 * ss(t, 42, 46); P.headTilt = 0.12 + 0.06 * ss(t, 42, 46); P.headY = 14 * ss(t, 42, 46);
      return P;
    }
    // ---- scene 5: she looks up ----
    if (t < 56.4) {
      Object.assign(P, phonePosture(t));
      const look = ss(t, ev.lookAway, ev.lookAway + 0.45);
      P.headTurn = lerp(-0.4, -0.62, look); P.headTilt = lerp(0.12, -0.04, look);
      F.gx = lerp(-0.3, -1, look); F.gy = lerp(0.95, -0.1, look) + 0.3 * ss(t, 54.0, 54.4) * -1;
      F.brow = 0.6 * ss(t, 52.9, 53.3) * (1 - ss(t, 54.4, 55.2));
      F.sad = lerp(0.25, 0, look); F.lid = lerp(0.2, 0, look); F.lidTilt = 0;
      F.screen = 1 - look * 0.6;
      F.mouthOpen = 0.18 * ss(t, 53.0, 53.3) * (1 - ss(t, 54.6, 55.0));
      F.smile = lerp(-0.1, 0.55, ss(t, 54.6, 55.8)); F.happy = lerp(0, 0.5, ss(t, 54.8, 55.8)); F.blush = lerp(0.2, 0.7, ss(t, 54.6, 56));
      // noticing: her gaze travels to the window, the flowers, the birds
      if (t > 54.0) { const g = keys(t, [[54.0, -1], [54.6, -0.6], [55.2, -0.9], [55.9, -0.8]]); F.gx = g; P.headTurn = lerp(-0.62, -0.7, ss(t, 54.0, 54.5)); F.gy = keys(t, [[54.0, -0.3], [54.6, 0.4], [55.2, -0.6], [55.9, 0.2]]); P.headTilt = keys(t, [[54.0, -0.04], [55.2, -0.1], [55.9, -0.02]]); }
      return P;
    }
    if (t < 57.8) {
      // screen off, face down on the sill
      const st = phoneState(t);
      P.handN = kv(t, [[56.4, PHONE_N], [56.9, B(684, 1190)], [57.3, PHONE_SILL], [57.55, PHONE_SILL], [57.8, B(690, 1260)]]);
      P.handF = kv(t, [[56.4, PHONE_F], [56.8, B(640, 1260)], [57.8, B(670, 1330)]]);
      P.handKindN = t < 57.4 ? 'hold' : 'flat'; P.handKindF = 'relax';
      P.holdN = t < ev.phoneFace ? phoneInHand : null;
      P.headTurn = -0.5; P.headTilt = 0.1; F.gx = -0.5; F.gy = 0.8;
      F.smile = 0.5; F.happy = 0.4; F.blush = 0.6; P.lean = -0.1;
      return P;
    }
    if (t < 60.4) {
      // opening the window: she leans forward, pushes the pane, sits back into the breeze
      const reach = ss(t, 57.8, 58.3) * (1 - ss(t, 58.7, 59.2));
      P.lean = -0.42 * reach - 0.06;
      P.handN = kv(t, [[57.8, B(690, 1260)], [58.3, B(598, 1010)], [58.7, B(590, 1000)], [59.2, B(700, 1330)]]);
      P.handKindN = t > 58.0 && t < 58.8 ? 'flat' : 'relax';
      P.handF = B(670, 1330);
      P.headTurn = -0.6;
      const calm = ss(t, 59.0, 59.5);
      P.headTilt = lerp(-0.05, -0.16, calm);
      F.gx = -0.9; F.gy = -0.4;
      F.open = Math.min(F.open, 1 - calm); F.closedUp = 0;
      F.smile = lerp(0.45, 0.6, calm); F.happy = 0.3; F.blush = 0.6;
      F.wind = ss(t, ev.breeze, ev.breeze + 0.5);
      return P;
    }
    if (t < 63) {
      // the hug
      const k = ss(t, 60.4, 60.9);
      P.lean = lerp(-0.06, -0.14, k);
      P.handN = kv(t, [[60.4, B(700, 1330)], [60.9, B(650, 1230)]]);
      P.handF = kv(t, [[60.4, B(670, 1330)], [60.9, B(640, 1190)]]);
      P.handKindN = 'flat'; P.handKindF = 'flat'; P.bendN = -1;
      P.headTurn = -0.55; P.headTilt = lerp(-0.05, 0.22, ss(t, 60.7, 61.2)); P.headX = -14 * ss(t, 60.7, 61.2);
      F.open = Math.min(F.open, 1 - ss(t, 60.8, 61.0)); F.closedUp = 1;
      F.smile = lerp(0.6, 1, ss(t, 60.8, 61.3)); F.happy = 1; F.blush = 0.95;
      F.wind = 0.6;
      P.between = hugCat;
      return P;
    }
    // ---- scene 6: tea, the cat asleep on her lap ----
    {
      const sip = ss(t, 63.5, 63.95) * (1 - ss(t, 64.4, 64.9));
      P.handN = kv(t, [[63, B(735, 1250)], [63.5, B(735, 1250)], [63.95, MOUTH], [64.4, MOUTH], [64.9, B(735, 1250)]]);
      P.handF = kv(t, [[63, B(715, 1265)], [63.5, B(715, 1265)], [63.95, B(752, 1112)], [64.4, B(752, 1112)], [64.9, B(715, 1265)]]);
      P.handKindN = 'hold'; P.handKindF = 'hold';
      P.holdN = cupInHand;
      P.headTurn = -0.5; P.headTilt = -0.06 * sip + 0.04;
      F.gx = -0.9; F.gy = 0.1 - 0.3 * sip;
      F.open = Math.min(F.open, 1 - 0.55 * ss(t, 65.0, 65.6)); F.lid = 0;
      F.smile = 0.75; F.happy = 0.7; F.blush = 0.8; F.wind = 0.35;
      P.lapCat = true;
      return P;
    }
  }
  function phonePosture(t) {
    // thumb flicks: tiny wrist movements on each flick; idle scroll every ~1.3 s
    const flick = SC.ev.flicks.reduce((a, f) => a + pulseAt(t, f, 0.3), 0) + (t > 22 ? Math.max(0, Math.sin(t * 4.8)) ** 8 : 0);
    const nh = [PHONE_N[0] + flick * 4, PHONE_N[1] - flick * 6];
    return {
      handN: nh, handF: PHONE_F, handKindN: 'hold', handKindF: 'hold', holdN: phoneInHand, bendN: -1, bendF: -1,
      headTurn: -0.4, headTilt: 0.12, lean: -0.04,
    };
  }
  // props held in Mariam's hand (drawn in body units)
  function cupInHand(ctx, W, a) {
    ctx.save(); ctx.translate(W[0] - 34, W[1] + 22); A.teacup(ctx, 0, 0, 0.62 / MS * 0.72, { t: A.twos(G.t), steam: G.t > 63 ? 0.9 : 0.6, chip: true }); ctx.restore();
  }
  function phoneInHand(ctx, W, a) {
    const st = phoneState(G.t);
    const P = curMariamP;
    const low = (P && P.phoneLow) || 0;
    let cx = lerp(PHONE_C[0], B(660, 1130)[0], low), cy = lerp(PHONE_C[1], B(660, 1130)[1], low);
    if (st.where === 'turning' || G.t >= 56.4) { cx = W[0] - 18; cy = W[1] - 50; }
    const back = st.where === 'turning' ? st.k > 0.5 : false;
    const sx = st.where === 'turning' ? Math.abs(Math.cos(st.k * Math.PI)) : 1;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.12 - low * 0.5); ctx.scale(Math.max(0.05, sx), 1);
    A.phone(ctx, 0, 0, 92, 0, (c, sw, sh) => miniFeed(c, sw, sh, G.t), { on: st.on ?? 0, back, caseColor: '#E9B9A2' });
    ctx.restore();
    // the screen glow on her
    if ((st.on ?? 0) > 0 && !back) { A.radial(ctx, cx - 30, cy - 120, 260, [[0, `rgba(185,210,255,${0.22 * st.on})`], [1, 'rgba(185,210,255,0)']], 'screen'); }
  }
  let curMariamP = null;
  function miniFeed(c, sw, sh, t) { A.feed(c, sw, sh, feedScroll(t), t, { draw: { breakfast: photoPic } }); }
  function feedScroll(t) {
    let s = 0;
    for (const f of SC.ev.flicks) s += A.outQuad(clamp((t - f) / 0.45)) * 0.78;
    if (t > 22) s += (t - 22) * 0.25;
    return s;
  }
  // the influencer's perfect photograph (a real render of her world, frozen at the moment it was taken)
  function photoPic(ctx, w, h) {
    ctx.save();
    const P = A.PHOTO, z = Math.max(w / P.w, h / P.h);
    ctx.translate(w / 2, h / 2); ctx.scale(z, z); ctx.translate(-P.x, -P.y + 60);
    inflWorld(ctx, 22.0, { photo: true });
    ctx.restore();
  }
  function hugCat(ctx, R) {
    // the cat held against her chest (drawn between her body and her near arm)
    const k = ss(G.t, 60.4, 60.9);
    const cx = lerp((585 - HIP[0]) / MS, (720 - HIP[0]) / MS, k), cy = lerp((1178 - HIP[1]) / MS, (1330 - HIP[1]) / MS, k);
    A.cat(ctx, cx, cy, 0.62 / MS, { facing: 1, eyes: 'happy', ears: 0.15, tail: 0.5, purr: 1, headRot: -0.25 * k, nuzzle: 0.2 * k }, A.twos(G.t));
  }

  // ======================================================================
  //  the CAT's performance (room world)
  // ======================================================================
  function catPose(t) {
    const P = { x: 585, y: 1178, s: 0.62, facing: 1, eyes: 'open', ears: 0, look: 0.5, tail: 1, paw: 0, nuzzle: 0, purr: 0, headRot: 0 };
    const blinks = [1.2, 5.5, 9.8, 13.2, 17.8, 24, 39, 42.5, 45.2, 48.6, 53.6, 56.9];
    for (const b of blinks) if (t >= b && t < b + 0.18) P.eyes = 'half';
    if (t < 10) {
      // being stroked: eyes close, head pushes into her hand, purrs
      if (t > 8.75) { P.eyes = 'happy'; P.headRot = -0.15 + Math.sin(t * 5) * 0.04; P.purr = 1; P.ears = 0.1; }
      return P;
    }
    if (t < 22) {
      P.look = 0.8;
      if (t > 10.3 && t < 19.4) { P.headRot = 0.1 * Math.sin(t * 0.8); }
      // trying to play: two bats at her forearm, then a sulk
      const bat = (t0) => ss(t, t0 - 0.25, t0) * (1 - ss(t, t0 + 0.12, t0 + 0.45));
      P.paw = Math.max(bat(ev.catBat1), bat(ev.catBat2));
      P.pawTarget = [-190, -50];
      P.pupil = ss(t, 19.5, 19.8) * (1 - ss(t, 21.2, 21.6));
      P.headRot = t > 19.5 ? -0.08 : P.headRot;
      if (t > ev.catSulk) { P.ears = ss(t, ev.catSulk, ev.catSulk + 0.3) * 0.8; P.eyes = 'half'; P.tail = 0.3; P.headRot = 0.15; }
      P.meow = ss(t, 20.25, 20.35) * (1 - ss(t, 20.5, 20.7));
      return P;
    }
    if (t < 47) {
      // split screen: the cat watches a butterfly at the window, then curls up alone
      P.look = -0.6; P.facing = 1; P.headRot = -0.2 + Math.sin(t * 1.3) * 0.12;
      if (t > 43) { P.eyes = 'half'; P.ears = 0.2; }
      return P;
    }
    if (t < 60.4) {
      P.x = 590;
      // paw on her hand (ignored), then the head against her arm
      const k = ss(t, 47.3, ev.paw1) * (1 - ss(t, 48.9, 49.4));
      P.paw = k; P.pawTarget = [-150, 40]; P.look = 0.9;
      P.eyes = t > 47.75 && t < 49 ? 'open' : P.eyes;
      if (t > 49.6) {
        const nz = ss(t, 49.7, ev.nuzzle) * (1 - ss(t, 52.0, 52.4));
        P.nuzzle = nz; P.eyes = nz > 0.5 ? 'happy' : P.eyes; P.purr = ss(t, 50.2, 50.4) * (1 - ss(t, 52.8, 53.2)); P.headRot = -0.1 * nz;
      }
      if (t > 52.4) { P.look = 0.9; P.headRot = -0.18; P.pupil = 0.6 * ss(t, 52.9, 53.3); P.ears = 0; }
      if (t > 54) { P.eyes = t > 55.8 && t < 56.2 ? 'half' : 'open'; P.tail = 1.3; }
      if (t > 57.8) { P.look = -0.8; P.headRot = -0.3; } // looks to the window, into the breeze
      return P;
    }
    return null; // in her arms (hug) or on her lap: drawn by her
  }

  // ======================================================================
  //  the ROOM: outside, window, light, props, characters
  // ======================================================================
  function sky(ctx, x, y, w, h, t, tod = 0) {
    // tod: 0 morning, 0.5 afternoon, 1 golden/dusk
    const top = A.mix('#8FC1E2', '#E9A877', clamp(tod * 1.2 - 0.2)), mid = A.mix('#CFE4EF', '#F7CF9C', clamp(tod * 1.2 - 0.2)), low = A.mix('#F5EBD2', '#F8D6A8', tod);
    A.vgrad(ctx, x, y, w, h, [[0, top], [0.6, mid], [1, low]]);
    // drifting clouds
    for (let i = 0; i < 4; i++) {
      const cx = x + ((A.h(i, 3) * w + t * (6 + i * 2)) % (w + 300)) - 150, cy = y + 80 + A.h(i, 4) * h * 0.35;
      ctx.save(); ctx.globalAlpha = 0.75; ctx.fillStyle = A.mix('#FFFFFF', '#FBE0C0', tod);
      for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.ellipse(cx + k * 34 - 70, cy - Math.sin(k * 1.3) * 18, 50, 26, 0, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
  }
  // birds crossing (start time, y, speed, direction)
  const BIRDS = [[3.6, 620, 260, 1], [3.8, 560, 300, 1], [4.0, 700, 240, 1], [8.3, 540, 160, 1], [8.6, 600, 140, 1], [40.5, 560, 120, -1], [44, 620, 140, 1], [54.9, 640, 170, -1], [55.1, 590, 150, -1], [58.6, 520, 200, 1], [61, 600, 150, 1]];
  function birdsIn(ctx, t, x0, x1, ymul = 1, yoff = 0, s = 0.55) {
    for (const [bt, by, sp, dir] of BIRDS) {
      const u = t - bt; if (u < 0 || u > 8) continue;
      const bx = dir > 0 ? x0 - 60 + u * sp : x1 + 60 - u * sp;
      if (bx < x0 - 80 || bx > x1 + 80) continue;
      A.bird(ctx, bx, by * ymul + yoff + Math.sin(u * 2.4) * 10, s, u * 2.6 + bt, '#5A4840');
    }
  }
  function tree(ctx, t, wind, x = 560, y = 330, s = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 0.9) * 0.012 + wind * 0.03 * Math.sin(t * 2.7));
    A.stroke(ctx, [[120, -40], [40, 40], [-60, 80], [-160, 90]], '#6A5040', 14);
    A.stroke(ctx, [[0, 58], [-40, 140], [-60, 200]], '#6A5040', 8);
    const leaves = 46;
    for (let i = 0; i < leaves; i++) {
      const u = A.h(i, 7), along = [lerp(120, -160, u), lerp(-40, 90, u) + (A.h(i, 8) - 0.5) * 120];
      const sw = Math.sin(t * 2 + i) * (2 + wind * 8);
      A.ell(ctx, along[0] + sw, along[1] + sw * 0.5, 26, 14, ['#6E9A55', '#7FAA62', '#5E8A4A', '#8DB56C'][i % 4], null, 0, A.h(i, 9) * 3 + sw * 0.02);
    }
    ctx.restore();
  }
  // the two casement panes of the window; open 0..1 swings them outward
  function panes(ctx, open, t) {
    const x = 114, y = 334, w = 492, h = 782, pw = w / 2;
    for (const s of [-1, 1]) {
      const sw = s < 0 ? open * (0.85 + 0.1 * Math.sin(t * 1.7)) : open;
      const k = Math.cos(sw * 1.25);
      const hx = s < 0 ? x : x + w; // hinge side
      const wpx = pw * k;
      const x0 = s < 0 ? hx : hx - wpx;
      ctx.save();
      ctx.beginPath(); ctx.rect(x0, y, wpx, h);
      ctx.fillStyle = `rgba(210,232,245,${0.16 + 0.1 * sw})`; ctx.fill();
      // glass glint
      ctx.save(); ctx.clip(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(x0 + wpx * 0.1, y + h * 0.1); ctx.lineTo(x0 + wpx * 0.4, y + h * 0.1); ctx.lineTo(x0 + wpx * 0.1, y + h * 0.45); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.lineWidth = 14; ctx.strokeStyle = '#F4ECDD'; ctx.strokeRect(x0, y, wpx, h);
      ctx.beginPath(); ctx.moveTo(x0 + wpx / 2, y); ctx.lineTo(x0 + wpx / 2, y + h); ctx.moveTo(x0, y + h * 0.33); ctx.lineTo(x0 + wpx, y + h * 0.33); ctx.moveTo(x0, y + h * 0.66); ctx.lineTo(x0 + wpx, y + h * 0.66); ctx.lineWidth = 8; ctx.stroke();
      ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(90,58,44,0.6)'; ctx.strokeRect(x0 - 7, y - 7, wpx + 14, h + 14);
      // handle
      A.ell(ctx, s < 0 ? x0 + wpx - 16 : x0 + 16, y + h * 0.5, 6, 14, '#B89A6E', '#5A3A2C', 1.5);
      ctx.restore();
    }
  }
  // sunlight thrown on the wall and floor
  function sunPatch(ctx, t, amt, shift = 0, color = '255,214,150') {
    if (amt <= 0) return;
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    const dx = shift * 260;
    const g = ctx.createLinearGradient(640, 1000, 1080, 1700);
    g.addColorStop(0, `rgba(${color},${0.3 * amt})`); g.addColorStop(1, `rgba(${color},${0.08 * amt})`);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(700 + dx, 1640); ctx.lineTo(1080 + dx, 1640); ctx.lineTo(1080 + dx * 0.4, 1920); ctx.lineTo(560 + dx * 0.4, 1920); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(760 + dx, 700 + shift * 120); ctx.lineTo(1080, 690 + shift * 120); ctx.lineTo(1080, 1250 + shift * 120); ctx.lineTo(760 + dx, 1280 + shift * 120); ctx.closePath();
    ctx.globalAlpha = 0.32; ctx.fill();
    ctx.restore();
  }

  function roomWorld(ctx, t, o = {}) {
    const tq = A.twos(t);
    const wind = o.wind ?? 0.15;
    // 1. outside, through the glass
    ctx.save(); ctx.beginPath(); ctx.rect(114, 334, 492, 782); ctx.clip();
    sky(ctx, 100, 320, 520, 820, t, o.tod || 0);
    ctx.drawImage(A.SETS.outside, 0, 0, A.SETS.outside.width, A.SETS.outside.height, 60 + (o.par || 0) * 20, 330, 700, 900);
    birdsIn(ctx, t, 114, 606);
    tree(ctx, t, wind);
    if (o.sunOut) A.radial(ctx, 200, 420, 500, [[0, `rgba(255,248,220,${0.5 * o.sunOut})`], [1, 'rgba(255,240,200,0)']], 'screen');
    // birds perched on the branch (scene 5)
    if (o.perched) for (const [px, py, k] of [[470, 412, 0], [520, 398, 1]]) { const a = clamp((t - ev.birdsLand - k * 0.2) / 0.5); if (a > 0) perchBird(ctx, lerp(px + 140, px, A.outQuad(a)), lerp(py - 120, py, A.outQuad(a)), t, a, k); }
    ctx.restore();
    panes(ctx, o.pane || 0, t);
    // 2. the painted room
    A.drawSet(ctx, A.SETS.room);
    // 3. sunlight
    sunPatch(ctx, t, o.sun ?? 1, o.sunShift || 0, o.sunColor);
    // 4. the clock
    A.clock(ctx, 905, 455, 56, o.hours ?? 9.2);
    // 5. curtains (sheer), rod above the window
    const op = o.curtain ?? 1;
    A.curtain(ctx, 30, 340, 250, 960, op, -1, t, { wind: wind + (o.gust || 0), light: o.sun ?? 1 });
    A.curtain(ctx, 380, 700, 250, 960, op, 1, t + 1.3, { wind: wind + (o.gust || 0), light: o.sun ?? 1 });
    // 6. things on the sill
    const bloom = o.bloom ?? 1;
    A.plant(ctx, 110, 1180, 0.7, 'fern', tq, { wind: wind + (o.gust || 0), seed: 1 });
    A.plant(ctx, 222, 1182, 0.66, 'geranium', tq, { wind: wind + (o.gust || 0), seed: 2, bloom, wet: o.wet || 0 });
    A.plant(ctx, 300, 1176, 0.5, 'daisy', tq, { wind: wind + (o.gust || 0), seed: 3, bloom });
    if (o.butterfly) butterfly(ctx, t, o.butterfly);
    const mp = o.mariam ? mariamPose(t) : null;
    curMariamP = mp;
    // the cup on the sill when she is not holding it
    const cupOnSill = o.cupSill ?? (t > 8.4 && t < 63);
    if (cupOnSill) A.teacup(ctx, 662, 1172, 0.62, { t: tq, steam: o.steam ?? (t < 30 ? 0.8 : 0.3) });
    const ps = phoneState(t);
    if (ps.where === 'sill') phoneFlat(ctx, 716, 1170, false);
    if (ps.where === 'face') phoneFlat(ctx, 714, 1168, true, t);
    // 7. the cat
    const cp = o.cat === false ? null : catPose(t);
    if (cp) A.cat(ctx, cp.x, cp.y, cp.s, cp, tq);
    // 8. Mariam
    if (mp) {
      if (mp.lapCat) A.cat(ctx, 640, 1405, 0.56, { pose: 'curl', facing: 1 }, tq); // the cat asleep on her lap (drawn under her arms)
      A.mariam(ctx, HIP[0], HIP[1], MS, { ...mp, F: mp.F }, tq);
      if (mp.lapCat) { // the far paw and head peeking over her forearm
      }
    }
    // 9. foreground: the near arm of the chair
    A.drawSet(ctx, A.SETS.roomFg);
    // 10. light in the air
    if ((o.sun ?? 1) > 0.05) {
      A.shafts(ctx, 380, 520, 0.72, 1300, 0.5, 6, 0.05 * (o.sun ?? 1) * (o.shaft ?? 1), t);
      A.motes(ctx, 300, 600, 600, 900, t, 40, 0.45 * (o.sun ?? 1));
    }
    if (o.leaves) driftLeaves(ctx, t, o.leaves);
  }
  function phoneFlat(ctx, x, y, back, t) {
    ctx.save(); ctx.translate(x, y);
    A.poly(ctx, [[-44, -8], [40, -10], [52, 4], [-34, 6]]);
    ctx.fillStyle = back ? '#E9B9A2' : '#2B2B33'; ctx.fill(); ctx.lineWidth = 2.2; ctx.strokeStyle = '#5A3A2C'; ctx.stroke();
    if (back) A.ell(ctx, -20, -2, 6, 2.5, '#B98A76', null);
    ctx.restore();
  }
  function perchBird(ctx, x, y, t, a, k) {
    ctx.save(); ctx.translate(x, y);
    if (a < 1) { A.bird(ctx, 0, 0, 0.6, t * 3 + k, '#5A4840'); ctx.restore(); return; }
    const hop = Math.max(0, Math.sin(t * 3 + k * 2)) ** 6 * 6;
    ctx.translate(0, -hop);
    A.ell(ctx, 0, 0, 16, 12, k ? '#9A7A5A' : '#B5825A', '#3A2A22', 1.6);
    A.ell(ctx, k ? 10 : -10, -10, 9, 8, k ? '#9A7A5A' : '#B5825A', '#3A2A22', 1.6);
    A.ell(ctx, k ? 12 : -12, -11, 1.6, 1.6, '#1A1210', null);
    A.poly(ctx, k ? [[18, -10], [25, -8], [18, -6]] : [[-18, -10], [-25, -8], [-18, -6]]); ctx.fillStyle = '#E3A93A'; ctx.fill();
    A.stroke(ctx, [[k ? -14 : 14, 2], [k ? -26 : 26, 8]], '#5A4030', 4);
    ctx.restore();
  }
  function butterfly(ctx, t, amt) {
    const u = t * 0.6;
    const x = 210 + Math.sin(u * 1.3) * 60 + Math.sin(u * 3.1) * 20, y = 960 + Math.cos(u * 1.1) * 40;
    const f = Math.abs(Math.sin(t * 14));
    ctx.save(); ctx.globalAlpha = amt; ctx.translate(x, y);
    for (const s of [-1, 1]) { ctx.save(); ctx.scale(s * (0.3 + 0.7 * f), 1); A.blob(ctx, [[0, 0], [22, -20], [30, -4], [18, 10], [0, 4]], '#F2B84B', '#5A3A2C', 1.4); A.ell(ctx, 18, -8, 4, 4, '#C9663F', null); ctx.restore(); }
    A.stroke(ctx, [[0, -10], [0, 10]], '#3A2A22', 3);
    ctx.restore();
  }
  function driftLeaves(ctx, t, amt) {
    for (let i = 0; i < 9; i++) {
      const t0 = ev.breeze + i * 0.35; const u = t - t0; if (u < 0 || u > 4.5) continue;
      const x = 300 + u * (140 + A.h(i, 1) * 120) + Math.sin(u * 3 + i) * 40, y = 600 + A.h(i, 2) * 400 + u * 70 + Math.cos(u * 2.4 + i) * 30;
      ctx.save(); ctx.globalAlpha = amt * clamp(4.5 - u); ctx.translate(x, y); ctx.rotate(u * 3 + i);
      A.blob(ctx, [[-16, 0], [0, -8], [16, 0], [0, 8]], ['#8DB56C', '#C9A24A', '#7FAA62'][i % 3], '#4E6A38', 1.4); ctx.restore();
    }
  }

  // ======================================================================
  //  the INFLUENCER's world
  // ======================================================================
  const IHIP = [1080, 2060], IS = 0.74;
  const IB = (X, Y) => [(X - IHIP[0]) / IS, (Y - IHIP[1]) / IS];
  const CUP_I = IB(1205, 1955), LATTE_MOUTH = IB(1085, 1655);
  function inflPose(t) {
    const F = { open: 1, smile: 0.95, teeth: true, happy: 0.25, tense: 0.15, blush: 0.5, gx: 0, gy: 0, brow: 0.2 };
    const P = { F, headTurn: 0.08, headTilt: -0.09, lean: 0, slump: 0, handL: IB(950, 1990), handR: IB(1150, 1880), kindR: 'hold', kindL: 'relax', lightX: -0.6 };
    if (t <= 23.2) { P.holdR = latteHand; return P; } // the frozen photograph
    const blinks = [23.4, 25.3, 28.6, 32.1, 34.0, 35.9];
    for (const b of blinks) if (t >= b && t < b + 0.16) F.open = Math.abs((t - b) / 0.08 - 1);
    if (t < 27.0) {
      // between takes: the smile falls, she pushes it back up — twice
      P.holdR = t < 26.3 ? latteHand : null;
      const drop1 = ss(t, 23.6, 24.2) * (1 - ss(t, 24.3, 24.42));
      const drop2 = ss(t, 24.9, 25.6) * (1 - ss(t, 25.7, 25.82));
      const drop3 = ss(t, 26.2, 26.9);
      const d = Math.max(drop1, drop2, drop3);
      F.smile = lerp(0.95, -0.15, d); F.teeth = d < 0.45; F.happy = lerp(0.25, 0, d); F.lid = 0.45 * d; F.sad = 0.4 * d; F.tense = t > 24.3 && d < 0.3 ? 0.85 : 0.1;
      F.mouthOpen = d < 0.45 ? 0.08 : 0;
      F.brow = lerp(0.2, -0.1, d); F.gy = 0.5 * d;
      P.headTilt = lerp(-0.09, 0.05, d);
      P.handR = kv(t, [[26.0, IB(1150, 1880)], [26.3, CUP_I], [26.6, IB(1160, 2000)]]);
      P.kindR = t < 26.4 ? 'hold' : 'relax';
      return P;
    }
    if (t < 29.2) {
      // rearranging the peonies: lean in, move one stem, step back and judge
      const reach = ss(t, 27.1, 27.6) * (1 - ss(t, 28.4, 28.9));
      P.lean = -0.16 * reach;
      P.handL = kv(t, [[27.0, IB(950, 1990)], [27.55, IB(905, 1830)], [27.7, IB(905, 1830)], [28.3, IB(935, 1700)], [28.5, IB(935, 1700)], [28.9, IB(960, 1990)]]);
      P.kindL = t > 27.4 && t < 28.5 ? 'hold' : 'relax'; P.handR = IB(1160, 2000); P.kindR = 'relax';
      P.headTurn = -0.35 * reach; P.headTilt = 0.05;
      F.smile = 0; F.teeth = false; F.tense = 0.4; F.brow = -0.3; F.gx = -0.8 * reach; F.gy = 0.3; F.happy = 0; F.lid = 0.15; F.sad = 0;
      return P;
    }
    if (t < 31.4) {
      // taking photographs from above: phone held high, three shots
      P.handL = IB(1020, 1600); P.handR = IB(1140, 1590); P.kindL = 'hold'; P.kindR = 'hold'; P.holdR = inflPhoneUp;
      const settle = ss(t, 29.2, 29.6);
      P.handL = kv(t, [[29.2, IB(960, 1990)], [29.6, IB(1050, 1560)]]); P.handR = kv(t, [[29.2, IB(1160, 2000)], [29.6, IB(1110, 1560)]]); P.bendL = -1; P.bendR = 1;
      P.lean = -0.04; P.headTilt = 0.12; P.headY = 6;
      F.smile = 0; F.teeth = false; F.tense = 0.3; F.brow = -0.2; F.gy = -0.6 * settle; F.gx = 0.1; F.happy = 0; F.lid = 0.1; F.sad = 0;
      for (const s of SC.ev.shutters) if (t >= s && t < s + 0.12) F.open = 0.3; // flinch at the flash
      return P;
    }
    if (t < ev.lightOff) {
      // editing and publishing: a flicker of satisfaction
      P.handL = IB(1040, 1880); P.handR = IB(1110, 1870); P.kindL = 'hold'; P.kindR = 'hold'; P.holdR = inflPhoneLow;
      P.headTilt = 0.16; F.gy = 0.9; F.gx = 0.1; F.screen = 1;
      F.teeth = false; F.tense = 0.2; F.smile = lerp(0, 0.6, ss(t, ev.publish, ev.publish + 0.2)); F.happy = 0.2 * ss(t, ev.publish, ev.publish + 0.2); F.lid = 0.1; F.sad = 0; F.brow = 0;
      return P;
    }
    // alone: the smile is gone; refresh, refresh, refresh
    P.handL = IB(1040, 1905); P.handR = IB(1110, 1895); P.kindL = 'hold'; P.kindR = 'hold'; P.holdR = inflPhoneLow;
    const fall = ss(t, ev.lightOff, ev.lightOff + 0.18);
    P.slump = 0.9 * ss(t, ev.lightOff, ev.lightOff + 1.2); P.headTilt = 0.2; P.headY = 0;
    F.smile = lerp(0.6, -0.35, fall); F.teeth = false; F.tense = 0; F.happy = 0; F.lid = 0.55 * fall; F.lidTilt = 0.4; F.sad = 0.8 * fall; F.gy = 1; F.screen = 1; F.blush = 0.1; F.brow = 0;
    if (t >= 37) { // split screen: the evening goes by
      F.lid = lerp(0.55, 0.7, ss(t, 40, 46)); P.headTilt = 0.24; P.slump = 1;
    }
    return P;
  }
  function latteHand(ctx, W, a) {
    ctx.save(); ctx.translate(W[0] + 20, W[1] + 30); ctx.scale(0.9, 0.9);
    A.blob(ctx, [[-42, -60], [42, -60], [36, 0], [-36, 0]], '#FFFFFF', '#5A3A2C', 2.6, { tension: 0.2 });
    A.ell(ctx, 0, -60, 42, 9, '#C8915E', '#5A3A2C', 2.2); A.heart(ctx, 0, -60, 0.9, '#F2E1C8', null);
    ctx.restore();
  }
  function inflPhoneUp(ctx, W, a) { ctx.save(); ctx.translate(-40 / IS * 0.3, W[1] - 40); A.phone(ctx, -30, 0, 110, 1.45, null, { back: true, caseColor: '#E3C08A' }); ctx.restore(); flashAt(ctx, -30, W[1] - 40); }
  function flashAt(ctx, x, y) { for (const s of SC.ev.shutters) { const k = pulseAt(G.t, s, 0.22); if (k > 0) A.radial(ctx, x, y + 40, 600, [[0, `rgba(255,255,255,${k})`], [1, 'rgba(255,255,255,0)']], 'screen'); } }
  function inflPhoneLow(ctx, W, a) {
    ctx.save(); ctx.translate(-30, W[1] - 120); ctx.rotate(0.05);
    A.phone(ctx, 0, 0, 100, 0, (c, sw, sh) => { c.fillStyle = '#F7F5F2'; c.fillRect(0, 0, sw, sh); refreshUI(c, sw, sh, G.t); }, { caseColor: '#E3C08A' });
    ctx.restore();
    A.radial(ctx, -30, W[1] - 220, 280, [[0, 'rgba(185,210,255,0.25)'], [1, 'rgba(185,210,255,0)']], 'screen');
  }
  // the influencer's phone screen: an edit slider, a publish tap, then pull-to-refresh (icons only)
  function refreshUI(c, sw, sh, t) {
    if (t < ev.lightOff) {
      // editing: the photo, a slider, the publish arrow
      c.save(); c.beginPath(); c.rect(0, sh * 0.1, sw, sw * 1.3); c.clip(); c.translate(0, sh * 0.1); photoPic(c, sw, sw * 1.3); c.restore();
      const k = ss(t, ev.editSlide, ev.editSlide + 0.5);
      c.fillStyle = `rgba(255,220,170,${0.25 * k})`; c.fillRect(0, sh * 0.1, sw, sw * 1.3);
      c.fillStyle = '#D8D4CE'; c.fillRect(sw * 0.1, sh * 0.8, sw * 0.8, 6);
      A.ell(c, sw * (0.3 + 0.4 * k), sh * 0.8 + 3, 14, 14, '#FFFFFF', '#2B2B33', 3);
      const tap = pulseAt(t, ev.publish, 0.4);
      A.ell(c, sw * 0.5, sh * 0.9, 34 + tap * 8, 34 + tap * 8, t > ev.publish ? '#6FBF73' : '#4F8DF5', null);
      c.strokeStyle = '#FFFFFF'; c.lineWidth = 6; c.lineCap = 'round';
      if (t > ev.publish + 0.1) { c.beginPath(); c.moveTo(sw * 0.45, sh * 0.9); c.lineTo(sw * 0.49, sh * 0.92); c.lineTo(sw * 0.56, sh * 0.88); c.stroke(); }
      else { c.beginPath(); c.moveTo(sw * 0.5, sh * 0.92); c.lineTo(sw * 0.5, sh * 0.88); c.moveTo(sw * 0.47, sh * 0.895); c.lineTo(sw * 0.5, sh * 0.88); c.lineTo(sw * 0.53, sh * 0.895); c.stroke(); }
      return;
    }
    // her own post, a heart counter that barely moves, pull to refresh
    const pull = SC.ev.refresh.reduce((a, r) => a + Math.sin(clamp((t - r) / 0.6) * Math.PI) * (t > r && t < r + 0.6 ? 1 : 0), 0);
    c.save(); c.translate(0, pull * 70);
    c.save(); c.beginPath(); c.rect(0, sh * 0.12, sw, sw * 1.2); c.clip(); c.translate(0, sh * 0.12); photoPic(c, sw, sw * 1.2); c.restore();
    A.heart(c, sw * 0.12, sh * 0.12 + sw * 1.28, 1.6, null, '#2B2B33', 3);
    c.fillStyle = '#2B2B33'; c.globalAlpha = 0.6; A.rr(c, sw * 0.22, sh * 0.12 + sw * 1.26, sw * 0.12, 10, 4); c.fill(); c.globalAlpha = 1;
    c.restore();
    if (pull > 0.02) { c.save(); c.translate(sw / 2, sh * 0.07 + pull * 30); c.rotate(t * 8); c.strokeStyle = '#8A8A92'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 16, 0, Math.PI * 1.5); c.stroke(); c.restore(); }
  }
  function inflWorld(ctx, t, o = {}) {
    const tq = A.twos(t);
    const lights = o.photo ? 1 : (t < ev.lightOff ? 1 : 0);
    A.drawSet(ctx, A.SETS.infl);
    // the evening light through her window (split screen)
    if (o.dusk) { A.radial(ctx, 360, 900, 1400, [[0, `rgba(255,170,100,${0.45 * o.dusk})`], [1, 'rgba(255,170,100,0)']], 'screen'); }
    // a prop clock on the backdrop (the split screen)
    if (o.clock !== undefined) A.clock(ctx, 1300, 1300, 46, o.clock, { face: '#FFFFFF', rim: '#D9B56A' });
    // softbox + ring light + tripod
    A.softbox(ctx, 420, 1250, 0.9, lights);
    const flash = SC.ev.shutters.reduce((a, s) => a + pulseAt(t, s, 0.2), 0);
    A.ringLight(ctx, 1720, 1380, 1.0, o.photo ? 1 : (t < ev.lightOff ? 1 : 0) * (1 - 0) , t);
    A.tripod(ctx, 640, 2320, 0.9);
    // the influencer
    const p = inflPose(t);
    if (o.inflOverride) Object.assign(p, o.inflOverride);
    A.influencer(ctx, IHIP[0], IHIP[1], IS, p, tq);
    // the table, in front of her: marble, breakfast, peonies
    A.ell(ctx, 1080, 2040, 330, 64, '#F4F1EE', '#8A8288', 3);
    ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 4; i++) A.stroke(ctx, [[800 + i * 120, 2010], [900 + i * 110, 2060]], '#B9B3B8', 2); ctx.restore();
    A.blob(ctx, [[760, 2050], [1400, 2050], [1380, 2080], [780, 2080]], '#E2DDD8', '#8A8288', 2.4, { tension: 0.1 });
    A.stroke(ctx, [[1080, 2090], [1080, 2700]], '#C9B07A', 16);
    A.ell(ctx, 1080, 2710, 120, 22, '#C9B07A', '#5A3A2C', 2.4);
    // breakfast (never eaten)
    A.ell(ctx, 1000, 2010, 120, 26, '#FFFFFF', '#B8B0AA', 2.4);
    for (const [x, y] of [[960, 1996], [1040, 2004]]) A.blob(ctx, [[x - 44, y], [x, y - 30], [x + 44, y], [x, y + 12]], '#D99A4E', '#9A5E2A', 2.2);
    A.ell(ctx, 1240, 2012, 70, 20, '#FFFFFF', '#B8B0AA', 2.4);
    for (let i = 0; i < 10; i++) A.ell(ctx, 1210 + (i % 5) * 15, 2000 + Math.floor(i / 5) * 12, 8, 7, i % 2 ? '#B4283C' : '#3A3E7A', null);
    if (t > 26.3 || o.photo === false) { // the latte, put down
      A.blob(ctx, [[1170, 1955 - 50], [1240, 1955 - 50], [1234, 1955], [1176, 1955]], '#FFFFFF', '#5A3A2C', 2.4, { tension: 0.2 });
      A.ell(ctx, 1205, 1905, 35, 8, '#C8915E', '#5A3A2C', 2);
      if (t > 26.3 && !o.photo) A.steam(ctx, 1205, 1890, 0.7, t, clamp(1 - (t - 27) / 10) * 0.8);
    }
    const arrange = ss(t, 27.7, 28.3);
    A.vase(ctx, 880, 1990, 0.75, tq, { arrange: o.photo ? 1 : (t < 27 ? 0 : arrange), wilt: o.wilt || 0 });
    // light: the ring light makes the little photograph glow; the rest of the room is grey
    if (lights) {
      A.radial(ctx, 1080, 1750, 900, [[0, 'rgba(255,246,236,0.35)'], [0.6, 'rgba(255,246,236,0.1)'], [1, 'rgba(255,246,236,0)']], 'screen');
    }
    if (flash > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(255,255,255,${0.55 * Math.min(1, flash)})`; ctx.fillRect(0, 0, 2160, 3840); ctx.restore(); }
    // outside the photo frame: dimmer, colder
    if (!o.photo) {
      const P = A.PHOTO, dim = o.dim ?? 0.4;
      ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(120,125,140,${dim})`;
      ctx.beginPath(); ctx.rect(-200, -200, 2560, 4240); ctx.rect(P.x - P.w / 2, P.y - P.h / 2, P.w, P.h); ctx.fill('evenodd');
      if (!lights) { ctx.fillStyle = 'rgba(140,150,170,0.45)'; ctx.fillRect(-200, -200, 2560, 4240); }
      ctx.restore();
    }
  }

  // ======================================================================
  //  SHOTS
  // ======================================================================
  const shots = [];
  const shot = (t0, t1, draw, opts = {}) => shots.push({ t0, t1, draw, ...opts });
  function camRoom(ctx, t, cx, cy, z, drift = 3) {
    const d = A.drift(t, drift, 2);
    A.cam(ctx, { x: cx + d.x / z, y: cy + d.y / z, zoom: z, rot: d.r });
  }
  const gradeOf = (t) => A.gradeAt(t);

  // ---- Scene 01 ----
  // waking up
  shot(0, 2.75, (ctx, t) => {
    const z = lerp(1.55, 1.7, lin(t, 0, 2.75));
    camRoom(ctx, t, lerp(720, 700, lin(t, 0, 2.6)), lerp(1250, 1180, ss(t, 1, 2.4)), z, 2);
    A.drawSet(ctx, A.SETS.bedroom);
    const tq = A.twos(t);
    // Mariam lying, then sitting up and stretching
    const up = sss(t, ev.sitUp, ev.sitUp + 0.65);
    const stretch = ss(t, ev.stretch, ev.stretch + 0.35) * (1 - ss(t, 2.35, 2.75));
    const F = { open: ss(t, ev.eyesOpen, ev.eyesOpen + 0.25), smile: 0.3 + 0.3 * stretch, happy: 0.2, blush: 0.5, gx: -0.3, gy: lerp(-0.6, 0, up), lid: 0.35 * (1 - up), mouthOpen: 0.35 * stretch, closedUp: 0 };
    if (stretch > 0.3) { F.open = 0; F.closedUp = 1; }
    if (t > ev.eyesOpen + 0.5 && t < ev.eyesOpen + 0.66) F.open = 0.2;
    // the pillow
    A.blob(ctx, [[880, 1250], [900, 1200], [1050, 1195], [1070, 1250], [1050, 1300], [890, 1300]], '#FBF7EE', '#5A3A2C', 2.6);
    A.mariam(ctx, 600, 1330, 0.72, {
      F, rot: lerp(1.45, 0, up), headTurn: lerp(-0.1, -0.4, up), headTilt: lerp(-0.1, 0, up), legs: false, clothes: 'sleep', lean: 0,
      handN: up < 0.5 ? [-60, -260] : kv(t, [[ev.stretch, [-120, -260]], [ev.stretch + 0.35, [-60, -760]], [2.35, [-60, -760]], [2.75, [-150, -200]]]),
      handF: up < 0.5 ? [-40, -240] : kv(t, [[ev.stretch, [-80, -250]], [ev.stretch + 0.35, [-150, -740]], [2.35, [-150, -740]], [2.75, [-120, -200]]]),
      bendN: up > 0.5 ? -1 : 1, bendF: 1,
    }, tq);
    // the quilt, sliding down as she sits up
    const qTop = lerp(1170, 1300, up);
    A.blob(ctx, [[-50, qTop + 60], [200, qTop + 20], [480, qTop], [lerp(900, 640, up), lerp(1210, 1290, up)], [lerp(980, 720, up), lerp(1300, 1340, up)], [1000, 1460], [-50, 1480]], '#E9C6A4', '#5A3A2C', 3);
    ctx.save(); ctx.beginPath(); A.curve(ctx, [[-50, qTop + 60], [200, qTop + 20], [480, qTop], [lerp(900, 640, up), lerp(1210, 1290, up)], [lerp(980, 720, up), lerp(1300, 1340, up)], [1000, 1460], [-50, 1480]]); ctx.clip();
    for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { ctx.fillStyle = ['#D99A7A', '#F2DCC0', '#C9B48A', '#E7B8A0'][(i + j) % 4]; ctx.globalAlpha = 0.55; ctx.fillRect(-50 + i * 130, qTop + j * 110, 120, 100); }
    ctx.restore();
    // dawn light
    A.shafts(ctx, 380, 300, 1.2, 1500, 0.5, 5, 0.12 * (0.4 + 0.6 * ss(t, 0.3, 2)), t);
    A.motes(ctx, 200, 500, 800, 900, t, 26, 0.35);
  }, { trans: 0.45 });
  // opening the curtains (from behind her)
  shot(2.6, 5.05, (ctx, t) => {
    const z = lerp(1.0, 1.07, lin(t, 2.6, 5.0));
    camRoom(ctx, t, 540, lerp(1000, 980, lin(t, 2.6, 5)), z, 2);
    const tq = A.twos(t);
    const open = sss(t, ev.curtainGrab, ev.curtainOpen + 0.45);
    // outside, big
    ctx.save(); ctx.beginPath(); ctx.rect(140, 290, 800, 1060); ctx.clip();
    sky(ctx, 100, 260, 900, 1150, t, 0.05);
    ctx.drawImage(A.SETS.outsideBig, 0, 0, A.SETS.outsideBig.width, A.SETS.outsideBig.height, 0, 300, 1100, 1300);
    birdsIn(ctx, t, 140, 940, 1.2, -120, 0.8);
    tree(ctx, t, 0.3, 900, 300, 1.4);
    A.radial(ctx, 300, 450, 700, [[0, `rgba(255,246,214,${0.7 * open})`], [1, 'rgba(255,240,200,0)']], 'screen');
    ctx.restore();
    A.drawSet(ctx, A.SETS.windowWall);
    // curtains: closed, then pulled apart
    A.curtain(ctx, 60, 560, 200, 1220, open, -1, t, { wind: 0.25, light: 0.3 + 0.7 * open });
    A.curtain(ctx, 520, 1020, 200, 1220, open, 1, t + 1.3, { wind: 0.25, light: 0.3 + 0.7 * open });
    // the room before the light comes in is dim
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(110,110,140,${0.55 * (1 - open)})`; ctx.fillRect(-500, -500, 2100, 3000); ctx.restore();
    // Mariam from behind, her arms opening with the curtains
    A.mariamBack(ctx, 540, 2260, 0.92, { spread: open, raise: lerp(0.55, 0.45, open), wind: 0.2 + 0.4 * open, headTilt: -0.04 * open }, tq);
    // the flood of light around her silhouette
    A.shafts(ctx, 540, 700, Math.PI / 2, 1500, 1.4, 9, 0.18 * open, t);
    A.radial(ctx, 540, 800, 900, [[0, `rgba(255,236,190,${0.35 * open})`], [1, 'rgba(255,236,190,0)']], 'screen');
    A.motes(ctx, 100, 400, 900, 1300, t, 60, 0.7 * open);
  }, { trans: 0.3 });
  // watering the plants
  shot(5.0, 6.45, (ctx, t) => {
    camRoom(ctx, t, lerp(300, 290, lin(t, 5, 6.4)), 990, lerp(2.1, 2.2, lin(t, 5, 6.4)), 2);
    roomWorld(ctx, t, { sun: 1, cat: false, cupSill: false, wet: ss(t, 5.6, 6.2) });
    const tilt = ss(t, 5.2, ev.waterStart) * (1 - ss(t, ev.waterEnd, 6.4));
    const hx = lerp(440, 420, tilt), hy = lerp(880, 870, tilt);
    const cs = 0.62, rot = -0.55 * tilt, ox = hx + 10, oy = hy + 105;
    // her arm from the right, holding the can by its handle
    A.limb(ctx, [[640, 700], [560, 820], [hx + 14, hy - 4]], [56, 48, 38], A.STYLE.mariam.cardigan, A.STYLE.mariam.line, 3);
    A.wateringCan(ctx, ox, oy, cs, rot);
    A.hand(ctx, [hx + 14, hy - 4], Math.PI * 0.8, 0.9, A.STYLE.mariam, 'hold');
    const lx = -166, ly = -114, spout = [ox + (lx * Math.cos(rot) - ly * Math.sin(rot)) * cs, oy + (lx * Math.sin(rot) + ly * Math.cos(rot)) * cs];
    A.waterStream(ctx, spout[0], spout[1], 232, 1090, t, ss(t, ev.waterStart, ev.waterStart + 0.1) * (1 - ss(t, ev.waterEnd, ev.waterEnd + 0.1)));
  }, { trans: 0.25 });
  // pouring the tea
  shot(6.4, 7.95, (ctx, t) => {
    camRoom(ctx, t, 630, lerp(1060, 1070, lin(t, 6.4, 7.9)), lerp(2.6, 2.75, lin(t, 6.4, 7.9)), 2);
    roomWorld(ctx, t, { sun: 1, cat: false, cupSill: false });
    const fill = ss(t, ev.pourStart, ev.pourEnd);
    A.teacup(ctx, 655, 1172, 0.62, { tea: 0.1 + 0.9 * fill, t: A.twos(t), steam: fill });
    const tilt = ss(t, 6.5, ev.pourStart) * (1 - ss(t, ev.pourEnd, 7.9));
    const px = 745, py = lerp(960, 975, tilt);
    A.limb(ctx, [[960, 880], [870, 940], [px + 60, py - 20]], [56, 48, 38], A.STYLE.mariam.cardigan, A.STYLE.mariam.line, 3);
    A.teapot(ctx, px, py + 40, 0.55, -0.62 * tilt);
    A.hand(ctx, [px + 60, py - 20], Math.PI, 0.9, A.STYLE.mariam, 'hold', -1);
    const a = ss(t, ev.pourStart, ev.pourStart + 0.08) * (1 - ss(t, ev.pourEnd, ev.pourEnd + 0.08));
    if (a > 0) { const sx = px + Math.cos(-0.62 - 0.65) * 0.55 * 150, sy = py + 40 + Math.sin(-0.62 - 0.65) * 0.55 * 150; ctx.save(); ctx.globalAlpha = a; A.stroke(ctx, [[sx, sy], [sx - 20, sy + 40], [658, 1140]], '#B5733C', 6); ctx.restore(); }
    A.steam(ctx, 655, 1130, 0.7, t, fill);
  }, { trans: 0.3 });
  // sitting by the window with the cat; then the phone
  shot(7.9, 12.25, (ctx, t) => {
    const z = keys(t, [[7.9, 1.42], [10.2, 1.55], [12.2, 1.75]]);
    camRoom(ctx, t, keys(t, [[7.9, 620], [10.2, 660], [12.2, 700]]), keys(t, [[7.9, 1060], [12.2, 1090]]), z, 3);
    roomWorld(ctx, t, { mariam: true, sun: 1 });
  }, { trans: 0.35 });

  // ---- Scene 02 ----
  // the feed, over her shoulder
  function povPhone(ctx, t, screen, { zoom = 1, cx = 540, cy = 960, thumb = 0, rot = -0.04, bgBlur = true } = {}) {
    // the room behind, out of focus
    ctx.save();
    ctx.translate(W / 2, H / 2); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H / 2);
    ctx.save(); ctx.filter = 'blur(10px)'; A.cam(ctx, { x: 560, y: 1100, zoom: 1.7 }); roomWorld(ctx, t, { sun: 1, cat: true, mariam: false, cupSill: true }); ctx.restore();
    ctx.filter = 'none';
    // her lap below
    const st = A.STYLE.mariam;
    A.blob(ctx, [[-50, 1700], [300, 1560], [800, 1540], [1130, 1640], [1130, 1990], [-50, 1990]], st.skirt, st.line, 3);
    // the phone
    const pw = 560, ph = pw * 2.05;
    A.phone(ctx, cx, cy, pw, rot, screen, { caseColor: '#E9B9A2' });
    // hands: left grips the side, right thumb on the screen
    A.limb(ctx, [[-80, 1900], [60, 1650], [cx - pw / 2 - 10, cy + 260]], [130, 110, 90], st.cardigan, st.line, 3.5);
    A.hand(ctx, [cx - pw / 2 - 10, cy + 260], -0.6, 2.6, st, 'hold');
    const th = thumb;
    A.limb(ctx, [[1160, 1900], [1030, 1640], [cx + pw / 2 + 20, cy + 330 - th * 60]], [130, 110, 90], st.cardigan, st.line, 3.5);
    ctx.save(); ctx.translate(cx + pw / 2 + 20, cy + 330 - th * 60); ctx.rotate(Math.PI + 0.5 + th * 0.2); ctx.scale(2.6, 2.6);
    A.blob(ctx, [[-6, -16], [24, -18], [44, -10], [50, 4], [36, 16], [6, 16], [-6, 10]], st.skin, st.line, 2.4 / 2.6 * 2.6 / 2);
    ctx.restore();
    // thumb
    ctx.save(); ctx.translate(cx + pw / 2 - 30, cy + 250 - th * 120); ctx.rotate(-2.4 + th * 0.3); ctx.scale(2.6, 2.6);
    A.blob(ctx, [[0, -12], [40, -14], [56, -4], [50, 8], [0, 10]], st.skin, st.line, 1.1);
    A.blob(ctx, [[40, -10], [52, -8], [53, 2], [42, 3]], '#F9E6D8', null);
    ctx.restore();
    ctx.restore();
  }
  shot(12.2, 15.65, (ctx, t) => {
    const fl = SC.ev.flicks.reduce((a, f) => a + Math.sin(clamp((t - f + 0.15) / 0.4) * Math.PI) * (t > f - 0.15 && t < f + 0.25 ? 1 : 0), 0);
    povPhone(ctx, t, (c, sw, sh) => A.feed(c, sw, sh, feedScroll(t), t, { draw: { breakfast: photoPic } }), { zoom: lerp(1, 1.06, lin(t, 12.2, 15.6)), thumb: fl });
    A.phoneGlow(ctx, 540, 960, 900, 0.6);
  }, { trans: 0 });
  // close on her face: the smile fades
  shot(15.6, 17.25, (ctx, t) => {
    camRoom(ctx, t, 760, lerp(1030, 1036, lin(t, 15.6, 17.2)), lerp(3.0, 3.35, lin(t, 15.6, 17.2)), 1.5);
    roomWorld(ctx, t, { mariam: true, sun: 1 });
  }, { trans: 0 });
  // comparing: her cup, her sleeve
  shot(17.2, 18.35, (ctx, t) => {
    camRoom(ctx, t, lerp(640, 630, lin(t, 17.2, 18.3)), 1120, lerp(2.6, 2.75, lin(t, 17.2, 18.3)), 1.5);
    roomWorld(ctx, t, { mariam: true, sun: 1 });
  }, { trans: 0.2 });
  shot(18.3, 19.45, (ctx, t) => {
    camRoom(ctx, t, 740, lerp(1080, 1090, lin(t, 18.3, 19.4)), lerp(1.9, 1.98, lin(t, 18.3, 19.4)), 2);
    roomWorld(ctx, t, { mariam: true, sun: 1 });
  }, { trans: 0.2 });
  // the cat tries to play; ignored
  shot(19.4, 21.25, (ctx, t) => {
    camRoom(ctx, t, lerp(650, 670, lin(t, 19.4, 21.2)), lerp(1085, 1100, lin(t, 19.4, 21.2)), lerp(1.75, 1.95, lin(t, 19.4, 21.2)), 2);
    roomWorld(ctx, t, { mariam: true, sun: 1 });
  }, { trans: 0.2 });
  // ---- through the screen ----
  shot(21.2, 22.65, (ctx, t) => {
    const k = A.inOut(clamp((t - 21.4) / 1.25));
    const z = lerp(1.0, 2.15, k);
    povPhone(ctx, t, (c, sw, sh) => { c.fillStyle = '#000'; c.fillRect(0, 0, sw, sh); photoPic(c, sw, sh); }, { zoom: z, cy: lerp(960, 960, k), rot: lerp(-0.04, 0, k) });
  }, { trans: 0 });

  // ---- Scene 03: behind the photograph ----
  function camI(ctx, t, x, y, z, d = 2) { const dd = A.drift(t, d, 7); A.cam(ctx, { x: x + dd.x / z, y: y + dd.y / z, zoom: z, rot: dd.r }); }
  const PZ = 1080 / A.PHOTO.w;
  shot(22.4, 27.05, (ctx, t) => {
    // the photograph comes to life, then the camera pulls back out of it
    const k = A.inOut(clamp((t - SH.reveal[0]) / (SH.reveal[1] - SH.reveal[0] - 0.2)));
    const z = Math.exp(lerp(Math.log(PZ), Math.log(0.58), k));
    camI(ctx, t, 1080, lerp(1800 - 60, 2080, k), z, t < 23 ? 0 : 2);
    inflWorld(ctx, t, { dim: 0.45 * ss(t, 23.2, 25.5) });
    // the photograph's white border fades as we leave it
    const P = A.PHOTO, b = (1 - ss(t, 23.1, 24.2));
    if (b > 0) { ctx.save(); ctx.globalAlpha = b; ctx.lineWidth = 26; ctx.strokeStyle = '#FFFFFF'; ctx.strokeRect(P.x - P.w / 2 - 13, P.y - P.h / 2 - 13 + 60, P.w + 26, P.h + 26); ctx.restore(); }
  }, { trans: 0.35 });
  shot(27.0, 29.25, (ctx, t) => {
    camI(ctx, t, lerp(1000, 990, lin(t, 27, 29.2)), 1760, lerp(1.35, 1.42, lin(t, 27, 29.2)));
    inflWorld(ctx, t, { dim: 0.45 });
  }, { trans: 0.25 });
  shot(29.2, 31.45, (ctx, t) => {
    camI(ctx, t, 1150, lerp(1720, 1700, lin(t, 29.2, 31.4)), lerp(1.05, 1.1, lin(t, 29.2, 31.4)));
    inflWorld(ctx, t, { dim: 0.45 });
  }, { trans: 0.2 });
  shot(31.4, 33.25, (ctx, t) => {
    // close on her phone: edit, publish
    ctx.save(); ctx.filter = 'blur(9px)'; camI(ctx, t, 1080, 1850, 1.5, 0); inflWorld(ctx, t, { dim: 0.45 }); ctx.restore(); ctx.filter = 'none';
    ctx.save(); ctx.fillStyle = 'rgba(30,30,40,0.25)'; ctx.fillRect(0, 0, W, H); ctx.restore();
    const st = A.STYLE.infl, cx = 540, cy = 930, pw = 560;
    A.phone(ctx, cx, cy, pw, 0.02, (c, sw, sh) => { c.fillStyle = '#F7F5F2'; c.fillRect(0, 0, sw, sh); refreshUI(c, sw, sh, t); }, { caseColor: '#E3C08A' });
    // her hands, with nails done
    A.limb(ctx, [[-80, 1950], [80, 1680], [cx - pw / 2, cy + 330]], [110, 96, 80], st.top, st.line, 3.5);
    A.hand(ctx, [cx - pw / 2, cy + 330], -0.7, 2.4, st, 'hold');
    const slide = ss(t, ev.editSlide - 0.1, ev.editSlide + 0.5), tap = ss(t, ev.publish - 0.35, ev.publish) * (1 - ss(t, ev.publish + 0.1, ev.publish + 0.4));
    const tx = lerp(cx - pw * 0.4 * 0.88 / 2 + pw * 0.88 * (0.3 + 0.4 * slide) - pw * 0.44, cx, tap) ;
    const ty = lerp(cy - pw * 1.025 + pw * 2.05 * 0.8 * 0.97 + 30, cy - pw * 1.025 + pw * 2.05 * 0.9 * 0.97 + 20, ss(t, ev.publish - 0.5, ev.publish - 0.2));
    A.limb(ctx, [[1160, 1950], [1000, 1700], [tx + 140, ty + 160]], [110, 96, 80], st.top, st.line, 3.5);
    ctx.save(); ctx.translate(tx + 140, ty + 160); ctx.rotate(-2.3); ctx.scale(2.4, 2.4);
    A.blob(ctx, [[0, -12], [44, -14], [62, -4], [56, 8], [0, 12]], st.skin, st.line, 1.1);
    A.blob(ctx, [[46, -10], [58, -8], [59, 3], [48, 4]], '#C24D62', null);
    ctx.restore();
  }, { trans: 0 });
  shot(33.2, 37.05, (ctx, t) => {
    const k = A.inOut(lin(t, 33.4, 37));
    camI(ctx, t, 1080, lerp(2000, 1800, k), lerp(0.66, 0.98, k));
    inflWorld(ctx, t, { dim: 0.5 });
    // the click of the ring light: a beat of darkness
    const off = pulseAt(t, ev.lightOff, 0.35);
    if (off > 0) { ctx.save(); ctx.setTransform(G.scale, 0, 0, G.scale, 0, 0); ctx.fillStyle = `rgba(10,10,20,${0.35 * off})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  }, { trans: 0 });

  // ---- Scene 04: the silent contrast (split screen) ----
  shot(37, 47.05, (ctx, t) => {
    const u = lin(t, 37.3, 46.8);
    const hours = lerp(9.2, 18.4, A.inOut(u)) + (t > 37.3 ? 0 : 0);
    const reveal = ss(t, 37, 37.6);
    // left: Mariam
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2 * lerp(0.0, 1, reveal) + (1 - reveal) * W / 2, H); ctx.clip();
    ctx.save();
    ctx.translate(-W / 4, 0);
    camRoom(ctx, t, 705, 1110, 1.32, 1.5);
    roomWorld(ctx, t, { mariam: true, sun: lerp(1, 0.75, u), sunShift: u, hours, tod: u * 0.9, butterfly: ss(t, 39, 40) * (1 - ss(t, 44, 45)), sunColor: '255,' + Math.round(lerp(214, 170, u)) + ',' + Math.round(lerp(150, 110, u)) });
    ctx.restore();
    ctx.restore();
    // right: the influencer
    ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip();
    ctx.save();
    ctx.translate(W / 4, 0);
    camI(ctx, t, 1110, 1700, 1.22, 1.5);
    inflWorld(ctx, t, { dim: 0.45, clock: hours, dusk: u });
    ctx.restore();
    ctx.restore();
    // the dividing brushstroke
    const ln = ss(t, 37, 37.5);
    ctx.save(); ctx.fillStyle = '#F4EDE0';
    A.brush(ctx, [[W / 2 + 2, -20], [W / 2 - 3, H * 0.3 * ln], [W / 2 + 3, H * 0.7 * ln], [W / 2, (H + 40) * ln]], '#F4EDE0', 14, [0.05, 0.05]);
    ctx.restore();
  }, { trans: 0.5 });

  // ---- Scene 05: rediscovering happiness ----
  shot(47, 49.65, (ctx, t) => {
    camRoom(ctx, t, lerp(612, 606, lin(t, 47, 49.6)), 1110, lerp(2.5, 2.7, lin(t, 47, 49.6)), 1.5);
    roomWorld(ctx, t, { mariam: true, sun: 0.8 });
  }, { trans: 0.5 });
  shot(49.6, 52.25, (ctx, t) => {
    camRoom(ctx, t, lerp(660, 670, lin(t, 49.6, 52.2)), 1075, lerp(1.75, 1.85, lin(t, 49.6, 52.2)), 2);
    roomWorld(ctx, t, { mariam: true, sun: 0.8 });
  }, { trans: 0.25 });
  shot(52.2, 54.05, (ctx, t) => {
    camRoom(ctx, t, lerp(770, 760, lin(t, 52.2, 54)), 1030, lerp(3.0, 3.2, lin(t, 52.2, 54)), 1.5);
    roomWorld(ctx, t, { mariam: true, sun: 0.8 + 0.2 * ss(t, 53.2, 54) });
  }, { trans: 0.2 });
  shot(54.0, 56.45, (ctx, t) => {
    const k = A.inOut(lin(t, 54.0, 56.4));
    camRoom(ctx, t, lerp(380, 640, k), lerp(880, 1030, k), lerp(1.55, 1.5, k), 2);
    roomWorld(ctx, t, { mariam: true, sun: 1, sunOut: ss(t, ev.sunBurst, ev.sunBurst + 0.5), shaft: 1 + 1.5 * ss(t, ev.sunBurst, ev.sunBurst + 0.4) * (1 - ss(t, 55.5, 56.4) * 0.5), bloom: ss(t, ev.bloom, ev.bloom + 0.9), perched: true });
  }, { trans: 0.2 });
  shot(56.4, 57.85, (ctx, t) => {
    camRoom(ctx, t, 655, 1135, lerp(2.5, 2.6, lin(t, 56.4, 57.8)), 1.5);
    roomWorld(ctx, t, { mariam: true, sun: 1, perched: true });
  }, { trans: 0.2 });
  shot(57.8, 60.45, (ctx, t) => {
    const k = lin(t, 57.8, 60.4);
    camRoom(ctx, t, lerp(560, 640, k), lerp(980, 1030, k), lerp(1.28, 1.42, k), 2);
    const op = sss(t, ev.windowOpen - 0.15, ev.windowOpen + 0.55);
    roomWorld(ctx, t, { mariam: true, sun: 1, pane: op, wind: 0.15 + 0.85 * ss(t, ev.breeze, ev.breeze + 0.6), gust: 0.3 * ss(t, ev.breeze, ev.breeze + 0.6), perched: true, leaves: 1 });
  }, { trans: 0.25 });
  shot(60.4, 63.05, (ctx, t) => {
    camRoom(ctx, t, lerp(745, 735, lin(t, 60.4, 63)), lerp(1110, 1090, lin(t, 60.4, 63)), lerp(1.85, 2.05, lin(t, 60.4, 63)), 2);
    roomWorld(ctx, t, { mariam: true, sun: 1, pane: 1, wind: 0.6, perched: true, cat: false });
  }, { trans: 0.25 });

  // ---- Scene 06: home ----
  A.townInside = (ctx, x, y, w, h, t) => {
    // a tiny view into her room from outside: the curtain, Mariam with tea, the cat asleep
    ctx.save(); ctx.translate(x, y); const k = w / 560;
    ctx.fillStyle = '#EAD8BA'; ctx.fillRect(0, 0, w, h);
    ctx.scale(k, k);
    ctx.translate(-260, -760);
    ctx.save(); ctx.fillStyle = '#8FA585'; ctx.beginPath(); A.curve(ctx, [[640, 1450], [660, 1120], [720, 1020], [860, 990], [1000, 1010], [1070, 1080], [1090, 1480], [880, 1520]]); ctx.fill(); ctx.restore();
    const mp = mariamPose(64.0 + (t - 66.6) * 0.1 + 1.2);
    A.cat(ctx, 640, 1405, 0.56, { pose: 'curl', facing: 1 }, A.twos(t));
    A.mariam(ctx, HIP[0], HIP[1], MS, mp, A.twos(t));
    A.teacup(ctx, 612, 1172, 0.62, { t, steam: 0 });
    ctx.restore();
  };
  shot(63, 66.65, (ctx, t) => {
    const k = A.inOut(lin(t, 63, 66.6));
    camRoom(ctx, t, lerp(660, 640, k), lerp(1110, 1060, k), lerp(1.65, 1.35, k), 2);
    roomWorld(ctx, t, { mariam: true, sun: 1, pane: 1, wind: 0.35, perched: true, cat: false, tod: 0.7, sunColor: '255,196,130' });
  }, { trans: 0.45 });
  shot(66.6, 72.2, (ctx, t) => {
    const k = A.inOut(clamp((t - 66.6) / 4.3));
    const T = A.TOWN;
    const z = Math.exp(lerp(Math.log(3.2), Math.log(0.62), k));
    const d = A.drift(t, 2, 4);
    A.cam(ctx, { x: lerp(T.winX, 1080, k) + d.x / z, y: lerp(T.winY + 40, 2080, k) + d.y / z, zoom: z, rot: d.r });
    ctx.drawImage(A.SETS.town, 0, 0, A.SETS.town.width, A.SETS.town.height, 0, 0, 2160, 3840);
    // birds over the town
    for (let i = 0; i < 6; i++) { const u = t - 66.6 + i * 0.6; A.bird(ctx, 300 + u * (90 + i * 10) + i * 140, 1150 + i * 30 + Math.sin(u * 1.5 + i) * 30, 1.1, u * 2.2 + i, '#6A4A40'); }
    A.building(ctx, t, 1);
    // a little tree and a lamp in the street, closest to camera
    A.shafts(ctx, 420, 1540, 0.1, 2600, 0.6, 6, 0.08, t, 9, '255,220,160');
  }, { trans: 0.6 });

  // ======================================================================
  //  the frame
  // ======================================================================
  function drawShot(ctx, s, t) { ctx.save(); s.draw(ctx, t); ctx.restore(); }
  let buf = null, bctx = null;
  function blendShots(ctx, t) {
    // the active shot(s): the newest shot that started; a dissolve while the previous one overlaps
    let cur = null, prev = null;
    for (const s of shots) if (t >= s.t0 && t < s.t1) { if (!cur || s.t0 > cur.t0) { prev = cur; cur = s; } else if (!prev || s.t0 > prev.t0) prev = s; }
    if (!cur) return;
    const tr = cur.trans || 0;
    const k = tr > 0 ? clamp((t - cur.t0) / tr) : 1;
    if (prev && k < 1) {
      drawShot(ctx, prev, t);
      if (!buf || buf.width !== ctx.canvas.width) { buf = A.canvas(ctx.canvas.width, ctx.canvas.height); bctx = buf.getContext('2d'); }
      bctx.setTransform(1, 0, 0, 1, 0, 0); bctx.clearRect(0, 0, buf.width, buf.height);
      bctx.setTransform(G.scale, 0, 0, G.scale, 0, 0);
      drawShot(bctx, cur, t);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = A.smooth(k); ctx.drawImage(buf, 0, 0); ctx.restore();
    } else drawShot(ctx, cur, t);
  }

  // a gentle S-curve: deeper darks, livelier colour (one filtered copy of the frame)
  let fin = null;
  function finish(ctx) {
    const c = ctx.canvas;
    if (!fin || fin.width !== c.width) fin = A.canvas(c.width, c.height);
    const f = fin.getContext('2d');
    f.setTransform(1, 0, 0, 1, 0, 0); f.globalCompositeOperation = 'copy'; f.drawImage(c, 0, 0);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'copy';
    ctx.filter = 'contrast(1.14) saturate(1.12) brightness(0.99)'; ctx.drawImage(fin, 0, 0); ctx.restore();
  }
  // the message
  function message(ctx, t) {
    const a = ss(t, ev.text, ev.text + 1.1);
    ctx.save(); ctx.setTransform(G.scale, 0, 0, G.scale, 0, 0);
    ctx.fillStyle = '#060608'; ctx.fillRect(0, 0, W, H);
    // a faint warm glow behind the words
    A.radial(ctx, W / 2, H * 0.47, 620, [[0, `rgba(120,80,40,${0.22 * a})`], [1, 'rgba(120,80,40,0)']]);
    ctx.globalAlpha = a;
    ctx.direction = 'rtl'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#F4E9D6';
    ctx.font = '700 70px "Noto Naskh Arabic"';
    const lift = (1 - A.outQuad(a)) * 18;
    ctx.fillText('«لا تجعل المتصنّعين للمثالية', W / 2, H * 0.445 + lift);
    ctx.fillText('يُفسدون سعادتك بما تملك.»', W / 2, H * 0.445 + 128 + lift);
    // a small hand-drawn flourish: a leaf
    ctx.globalAlpha = a * 0.8;
    A.stroke(ctx, [[W / 2 - 70, H * 0.58], [W / 2, H * 0.575], [W / 2 + 70, H * 0.58]], '#C9A46A', 2.4);
    A.blob(ctx, [[W / 2 - 4, H * 0.578], [W / 2 + 16, H * 0.566], [W / 2 + 30, H * 0.576], [W / 2 + 12, H * 0.584]], '#C9A46A', null);
    ctx.restore();
  }

  Studio.film({
    post: { paper: 0.22, grain: 0.025, vignette: 0.28 },
    fadeOut: 0,
    init() { A.buildSets(); },
    draw(ctx, t) {
      if (t >= ev.text) { message(ctx, t); return; }
      blendShots(ctx, t);
      // colour: the world's warmth is her state of mind
      const g = gradeOf(t);
      let warm = g.warm, cold = g.cold;
      if (t >= 22 && t < 37) { warm = 0; cold = t < 23.2 ? lerp(0.85, 0, ss(t, 22.3, 22.9)) : 0.25 + 0.2 * ss(t, ev.lightOff, ev.lightOff + 1); } // her world: cool, clinical
      if (t >= 37 && t < 47) { warm = 0.05; cold = 0.55; }
      if (t >= 47) { const k = ss(t, 52.9, 60.5); warm = lerp(0, 1, k); cold = lerp(0.6, 0, ss(t, 52.9, 58)); if (t >= 63) { warm = 1.05; cold = 0; } }
      if (t >= 66.6) warm = 0.8;
      A.grade(ctx, { warm, cold });
      finish(ctx);
      // fade to black
      const fb = ss(t, ev.toBlack, ev.toBlack + 0.95);
      if (fb > 0) { ctx.save(); ctx.setTransform(G.scale, 0, 0, G.scale, 0, 0); ctx.fillStyle = `rgba(6,6,8,${fb})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    },
  });
})();
