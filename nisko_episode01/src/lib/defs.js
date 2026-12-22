// Global <defs> for «حكايات جدتي — نيسكو الصغير»: palette, gradients, filters.
// Series palette: cream #F5E5CA, terracotta #B87048, forest #48664A, gold #D9B66B,
// burgundy #8F3A48, brown #79543A, midnight #25364E.

const P = {
  cream: '#F5E5CA', terracotta: '#B87048', forest: '#48664A', gold: '#D9B66B', burgundy: '#8F3A48', brown: '#79543A', midnight: '#25364E',
  // skins
  mother: { skin: '#efc6a6', skinLight: '#f9dec8', skinShade: '#dba685', skinDeep: '#c78a68', skinLine: '#a66a4b', blush: '#e8958a' },
  neighbor: { skin: '#e4b693', skinLight: '#f2cfb1', skinShade: '#cf9874', skinDeep: '#b87c5a', skinLine: '#975c3e', blush: '#dc8a78' },
  kid: { skin: '#f0c9a8', skinLight: '#fbe2cd', skinShade: '#dcab88', skinDeep: '#c58f6c', skinLine: '#a46b4c', blush: '#f09a8c' },
  grand: { skin: '#dcae8c', skinLight: '#ecc6a8', skinShade: '#c29170', skinDeep: '#a77656', skinLine: '#85573b', blush: '#d38a78' },
  // mother: cream scarf, burgundy dress, gold embroidery, cream apron
  mScarf: '#efe2c8', mScarfLight: '#fdf6e8', mScarfShade: '#d6c19c', mScarfDeep: '#b49a72', mScarfLine: '#8d7550',
  mDress: '#8F3A48', mDressLight: '#b15869', mDressShade: '#6d2735', mDressDeep: '#4e1824', mDressLine: '#3a1019',
  mApron: '#f3e6cc', mApronShade: '#dccaa6', mApronLine: '#a89470',
  // neighbor: muted brown scarf, forest dress, beige apron
  nScarf: '#8a6a4f', nScarfLight: '#a9886b', nScarfShade: '#6c5039', nScarfDeep: '#4d3826', nScarfLine: '#38281a',
  nDress: '#48664A', nDressLight: '#64835f', nDressShade: '#344c36', nDressDeep: '#233525', nDressLine: '#17251a',
  nApron: '#d6c3a0', nApronShade: '#bba682', nApronLine: '#8c7a58',
  goldLight: '#f6e2a6', goldDeep: '#a8803a',
  hair: '#3b2418', hairLight: '#6d4630',
  wood: '#8a5a36', woodLight: '#b07a4c', woodDeep: '#5a3820', woodLine: '#3e2513',
  dough: '#f1dfbd', doughLight: '#fff6e4', doughShade: '#d9bf92',
};

function defs() {
  const lin = (id, stops, x2 = 1, y2 = 0, extra = '') =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}" ${extra}>${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
  const radi = (id, stops, cx = 0.5, cy = 0.5, r = 0.6) =>
    `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
  const skinSet = (k) => {
    const s = P[k];
    return radi(`${k}Face`, [[0, s.skinLight], [0.55, s.skin], [1, s.skinShade]], 0.45, 0.42, 0.62)
      + lin(`${k}Limb`, [[0, s.skinShade], [0.45, s.skin], [1, s.skinLight]])
      + lin(`${k}LimbV`, [[0, s.skinShade], [0.5, s.skin], [1, s.skinShade]]);
  };
  const fabric = (id, base, light, shade, deep) =>
    radi(`${id}Grad`, [[0, light], [0.45, base], [1, shade]], 0.38, 0.22, 0.85)
    + lin(`${id}Tail`, [[0, shade], [0.4, base], [1, deep]])
    + lin(`${id}Body`, [[0, deep], [0.18, shade], [0.45, light], [0.7, base], [1, deep]])
    + lin(`${id}Sleeve`, [[0, shade], [0.35, light], [0.75, base], [1, deep]]);
  return `
  <filter id="blur1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.2"/></filter>
  <filter id="blur2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>
  <filter id="blur4" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
  <filter id="blur8" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="8"/></filter>
  <filter id="blur14" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="blur30" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30"/></filter>
  <filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="glowBig" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="18" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  ${skinSet('mother')}${skinSet('neighbor')}${skinSet('kid')}${skinSet('grand')}
  ${radi('irisBrown', [[0, '#d9a066'], [0.35, '#b9834d'], [0.8, '#5a3017'], [1, '#2e160a']], 0.5, 0.62, 0.6)}
  ${radi('irisWarm', [[0, '#e2a868'], [0.35, '#a8703c'], [0.8, '#54301a'], [1, '#2a150a']], 0.5, 0.62, 0.6)}
  ${radi('irisDark', [[0, '#a8713f'], [0.35, '#6b3d1f'], [0.8, '#2e170b'], [1, '#160903']], 0.5, 0.62, 0.6)}
  ${lin('sclera', [[0, '#e9dcd6'], [0.45, '#fbf7f4'], [1, '#f3ebe7']], 0, 1)}
  ${lin('lipMother', [[0, '#b8625c'], [1, '#d4847a']], 0, 1)}
  ${lin('lipNeighbor', [[0, '#a85a50'], [1, '#c87a6c']], 0, 1)}
  ${fabric('mScarf', P.mScarf, P.mScarfLight, P.mScarfShade, P.mScarfDeep)}
  ${fabric('nScarf', P.nScarf, P.nScarfLight, P.nScarfShade, P.nScarfDeep)}
  ${fabric('mDress', P.mDress, P.mDressLight, P.mDressShade, P.mDressDeep)}
  ${fabric('nDress', P.nDress, P.nDressLight, P.nDressShade, P.nDressDeep)}
  ${fabric('pDress', '#B87048', '#cf8a60', '#8a4e2e', '#6a3a20')}
  ${lin('mApronGrad', [[0, P.mApronShade], [0.35, '#fffaf0'], [0.7, P.mApron], [1, P.mApronShade]])}
  ${lin('nApronGrad', [[0, P.nApronShade], [0.35, '#e9dabb'], [0.7, P.nApron], [1, P.nApronShade]])}
  ${lin('goldGrad', [[0, P.goldLight], [0.5, P.gold], [1, P.goldDeep]], 1, 1)}
  ${lin('dressSide', [[0, '#1a0806', 0.5], [0.2, '#1a0806', 0.06], [0.42, '#ffffff', 0.08], [0.75, '#1a0806', 0.12], [1, '#1a0806', 0.55]])}
  ${lin('foldShadow', [[0, '#1a0806', 0], [0.5, '#1a0806', 0.4], [1, '#1a0806', 0]])}
  ${radi('doughGrad', [[0, P.doughLight], [0.55, P.dough], [1, P.doughShade]], 0.38, 0.32, 0.75)}
  ${radi('magic', [[0, '#fff8d8', 1], [0.25, '#ffe08a', 0.85], [0.6, '#e9b24e', 0.35], [1, '#d9a040', 0]])}
  ${radi('fireGlow', [[0, '#ffd27a', 0.95], [0.4, '#f08a3a', 0.6], [1, '#c0451a', 0]])}
  ${radi('vig', [[0.55, '#000', 0], [1, '#1a0d05', 0.92]], 0.5, 0.5, 0.75)}
  ${lin('leak', [[0, '#ffcf8a', 0.8], [0.45, '#ffcf8a', 0]], 0, 1, 'x1="1" y1="0"')}
  ${radi('dreamMask', [[0.55, '#fff', 1], [1, '#fff', 0]])}
  ${radi('lanternGlow', [[0, '#ffe2a0', 0.9], [0.35, '#f0a24a', 0.4], [1, '#a0501a', 0]])}
  `;
}
module.exports = { P, defs };
