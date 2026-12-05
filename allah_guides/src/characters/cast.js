// The cast of "حين يسوقك الله إلى المكان الصحيح": Hind (approved V5 face) + extended family + villagers + goat owner.
const { make } = require('./people');
const hind = require('./hind');

const C = {
  // Hind's household
  father: make({ id: 'father', sex: 'm', skin: 'wheat', head: 'hair', hair: '#3b302b', hairStyle: 'short', beard: 'full', beardColor: '#4a3f39', h: 1.07, bw: 1.12,
    face: { iris: 'irisDark', irisR: 12.5, sx: 0.84, sy: 0.78, thick: 6, eyeGap: 46 }, top: { type: 'shirt', color: '#8ea4b5', collar: true, sleeves: 'rolled' }, bottom: { color: '#4a4f5a' }, shoe: '#3b2a20' }),
  mother: make({ id: 'mother', sex: 'f', skin: 'fair', head: 'hijab', hijab: '#6b3d5c', hijabPattern: 'floral', hijab2: '#d9a6c0', h: 0.97, bw: 1.1,
    face: { iris: 'irisHazel', irisR: 13, sx: 0.96, sy: 0.94, lashes: 4, eyeY: 301, arch: 3 }, top: { color: '#3f6475', long: true, pattern: 'floral', dot: '#a8c8d0' }, bottom: { type: 'dress', color: '#36586a', band: '#c9a45a' }, shoe: '#2e2622' }),
  brother: make({ id: 'brother', sex: 'm', skin: 'wheat', head: 'hair', hair: '#241812', hairStyle: 'curly', h: 1.03, bw: 0.96,
    face: { iris: 'irisBrown', irisR: 13.4, sx: 0.9, sy: 0.88, thick: 2, eyeGap: 43 }, top: { type: 'tshirt', color: '#d9774e', sleeves: 'short' }, bottom: { color: '#3c4f72' }, shoe: '#e8e4dc' }),
  sister: make({ id: 'sister', sex: 'f', skin: 'child', head: 'girl', hair: '#3a2416', hairStyle: 'braids', tie: '#e2557a', kid: 0.6, headK: 1.22,
    face: { iris: 'irisBrown', irisR: 14.5, sx: 1.05, sy: 1.08, lashes: 3, eyeY: 300 }, top: { color: '#f2c14e', long: true, sleeves: 'short' }, bottom: { type: 'dress', color: '#f2c14e', band: '#e2557a' }, shoe: '#c94f6a' }),
  // uncle 1 (Mam Ahmed) & family
  uncle1: make({ id: 'uncle1', sex: 'm', skin: 'tan', head: 'hair', hair: '#1d1715', hairStyle: 'short', beard: 'short', beardColor: '#231b17', glasses: true, h: 1.05, bw: 1.06,
    face: { iris: 'irisDark', irisR: 12, sx: 0.82, sy: 0.76, thick: 5, eyeGap: 45, mouthY: 382 }, top: { color: '#7d7160', sash: '#4f4337' }, bottom: { type: 'shalwar', color: '#7d7160' }, shoe: '#2a2420' }),
  aunt1: make({ id: 'aunt1', sex: 'f', skin: 'olive', head: 'hijab', hijab: '#2d6a6a', band: '#d8b45c', h: 0.96, bw: 1.02,
    face: { iris: 'irisDark', irisR: 12.8, sx: 0.98, sy: 0.9, lashes: 5, arch: 4, eyeGap: 45 }, top: { type: 'vest', color: '#7a4b8c', vest: '#3b2a4a', trim: '#e3c46a', long: true }, bottom: { type: 'dress', color: '#7a4b8c', band: '#e3c46a' }, shoe: '#3a2a2a' }),
  cousinA: make({ id: 'cousinA', sex: 'm', skin: 'tan', head: 'hair', hair: '#1d1715', hairStyle: 'short', kid: 0.62, headK: 1.2,
    face: { iris: 'irisDark', irisR: 14.5, sx: 1.0, sy: 1.0, lashes: 1 }, top: { type: 'tshirt', color: '#5c9a5a', stripe: '#f1efe6', sleeves: 'short' }, bottom: { color: '#3f4a5e', short: true }, shoe: '#2f6db0' }),
  cousinB: make({ id: 'cousinB', sex: 'f', skin: 'olive', head: 'girl', hair: '#2a1a12', hairStyle: 'pony', tie: '#f2b63c', kid: 0.56, headK: 1.24,
    face: { iris: 'irisHazel', irisR: 15, sx: 1.06, sy: 1.1, lashes: 3 }, top: { color: '#ee8fb0', long: true, sleeves: 'short' }, bottom: { type: 'dress', color: '#ee8fb0', band: '#ffffff' }, shoe: '#f2f2f2' }),
  // uncle 2 (Mam Karim) & family
  uncle2: make({ id: 'uncle2', sex: 'm', skin: 'olive', head: 'hair', hair: '#5a4d45', hairStyle: 'bald', beard: 'mustache', beardColor: '#3c322c', h: 1.0, bw: 1.2,
    face: { iris: 'irisBrown', irisR: 12, sx: 0.84, sy: 0.74, thick: 6, eyeGap: 47, mouthY: 384 }, top: { type: 'shirt', color: '#ecebe4', collar: true, sleeves: 'rolled' }, bottom: { color: '#8a7a5a' }, shoe: '#5a3a26' }),
  aunt2: make({ id: 'aunt2', sex: 'f', skin: 'wheat', head: 'hijab', hijab: '#b8434a', hijabPattern: 'dots', h: 0.94, bw: 1.06,
    face: { iris: 'irisBrown', irisR: 13.6, sx: 1.02, sy: 0.96, lashes: 6, eyeGap: 43, mouthY: 375 }, top: { color: '#2f3b63', long: true }, bottom: { type: 'dress', color: '#2f3b63', band: '#b8434a' }, shoe: '#272330' }),
  cousinC: make({ id: 'cousinC', sex: 'm', skin: 'wheat', head: 'hair', hair: '#3a2a20', hairStyle: 'curly', kid: 0.7, headK: 1.16,
    face: { iris: 'irisBrown', irisR: 14, sx: 0.98, sy: 0.98, lashes: 1, thick: 2 }, top: { type: 'tshirt', color: '#3d7fc4', sleeves: 'short' }, bottom: { color: '#5a5048' }, shoe: '#d9d4c8' }),
  // the goats' owner and villagers
  owner: make({ id: 'owner', sex: 'm', skin: 'weathered', head: 'jamadani', turban: '#1e1e22', beard: 'short', beardColor: '#cfc8bf', hair: '#b9b2a8', wrinkles: true, h: 1.0, bw: 1.04,
    browColor: '#bdb3a6', face: { iris: 'irisDark', irisR: 11.5, sx: 0.8, sy: 0.72, thick: 5, eyeGap: 46, mouthY: 384 }, top: { color: '#6b5a45', sash: '#3d3833' }, bottom: { type: 'shalwar', color: '#6b5a45' }, shoe: '#2a221c' }),
  villagerA: make({ id: 'villagerA', sex: 'm', skin: 'tan', head: 'hair', hair: '#2a2420', hairStyle: 'short', beard: 'mustache', h: 1.02, bw: 1.0,
    face: { iris: 'irisDark', irisR: 12, sx: 0.84, sy: 0.78, thick: 4 }, top: { color: '#4f6b4a', sash: '#2f2a26' }, bottom: { type: 'shalwar', color: '#4f6b4a' }, shoe: '#2a221c' }),
  villagerB: make({ id: 'villagerB', sex: 'f', skin: 'weathered', head: 'hijab', hijab: '#2c2a30', wrinkles: true, h: 0.93, bw: 1.08,
    face: { iris: 'irisDark', irisR: 12, sx: 0.92, sy: 0.84, lashes: 3 }, top: { color: '#8c3d3a', long: true, pattern: 'floral', dot: '#e8b860' }, bottom: { type: 'dress', color: '#5a2e2c', band: '#e8b860' }, shoe: '#221c1a' }),
};
C.hind = { draw: hind.draw, defs: () => '', id: 'hind' };
const castDefs = () => Object.values(C).map((c) => c.defs()).join('');
module.exports = { C, castDefs };
