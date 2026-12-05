// Extra <defs> for this production: Hind summer outfit, cast palettes, watercolor/paper filters, nature gradients.
const { castDefs } = require('../characters/cast');
const lin = (id, stops, x2 = 1, y2 = 0) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
const radi = (id, stops, cx = 0.5, cy = 0.5, r = 0.6) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
function defs2() {
  return `
  ${radi('hijCreamGrad', [[0, '#fffaf0'], [0.45, '#f1e6cf'], [1, '#d9c6a3']], 0.38, 0.22, 0.85)}
  ${lin('hijCreamTail', [[0, '#d9c6a3'], [0.4, '#f1e6cf'], [1, '#c4ad86']])}
  ${lin('tunicGrad', [[0, '#9fb996'], [0.3, '#d3e2c9'], [0.62, '#b9cfae'], [1, '#8aa681']])}
  ${lin('tunicSleeve', [[0, '#9fb996'], [0.35, '#d6e4cc'], [0.75, '#b9cfae'], [1, '#86a27d']])}
  ${lin('trouserGrad', [[0, '#2f4f92'], [0.35, '#5579c0'], [0.65, '#4467ae'], [1, '#2a4886']])}
  ${radi('sneakerGrad', [[0, '#ffffff'], [0.6, '#f1ede4'], [1, '#cfc7b8']], 0.4, 0.35, 0.75)}
  ${lin('lipMale', [[0, '#b0675c'], [1, '#c98276']], 0, 1)}
  <pattern id="pLinen" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0,2 L8,2 M0,6 L8,6" stroke="#ffffff" stroke-width="0.8" opacity="0.5"/><path d="M2,0 L2,8 M6,0 L6,8" stroke="#6f8c68" stroke-width="0.6" opacity="0.3"/></pattern>
  ${castDefs()}`;
}
module.exports = { defs2 };
