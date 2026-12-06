/* Scene 3: Profitability Ratios — GPM, OPM (NPM) & Markup.
   Candle Denominator Clash (£8 cost / £10 price -> 20% GPM vs 25% Markup) + Mar-GIN/Mark-UP hook ->
   Bespoke Animated Profitability Ratio Gauges for Velvet Bean Café Ltd (GPM 60%, Markup 150%, OPM 22% + 2 d.p. rule) ->
   GPM vs OPM Divergence Diagnostic -> AO4 "It Depends" Improvement Levers -> LVMH vs Aldi models. */
scene('profitability', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* 1. Candle GPM vs Markup Clash + Hook Banner */
  const cndG = G(d.fg);
  E('rect', { x: -372, y: -225, width: 744, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, cndG);
  T(cndG, 0, -180, 'NEVER CONFUSE MARGIN WITH MARKUP! (£8 COST + £2 GP = £10)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left card: GPM
  const gBox = G(cndG); tr(gBox, -182, -16);
  E('rect', { x: -166, y: -130, width: 332, height: 244, rx: 16, fill: '#0C243D', stroke: BUS.sky, 'stroke-width': 3 }, gBox);
  T(gBox, 0, -94, 'GROSS PROFIT MARGIN', { size: 21, weight: 800, anchor: 'middle', fill: BUS.sky });
  T(gBox, 0, -64, 'Denominator = Revenue (£10)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Segmented bar: £8 (80%) + £2 (20%) across 280px
  E('rect', { x: -140, y: -38, width: 224, height: 38, rx: 6, fill: '#475569' }, gBox);
  T(gBox, -28, -13, 'Cost £8 (80%)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 84, y: -38, width: 56, height: 38, rx: 6, fill: BUS.sky }, gBox);
  T(gBox, 112, -13, '£2', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(gBox, 0, 42, '(£2 ÷ £10) × 100 = 20%', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gBox, 0, 80, '20p of every £1 sales is GP', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Right card: Markup
  const mBox = G(cndG); tr(mBox, 182, -16);
  E('rect', { x: -166, y: -130, width: 332, height: 244, rx: 16, fill: '#2B1F0B', stroke: BUS.gold, 'stroke-width': 3 }, mBox);
  T(mBox, 0, -94, 'MARKUP PERCENTAGE', { size: 21, weight: 800, anchor: 'middle', fill: BUS.gold });
  T(mBox, 0, -64, 'Denominator = Cost of Sales (£8)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Base £8 (100% = 216px) + £2 (+25% = 54px)
  E('rect', { x: -138, y: -38, width: 212, height: 38, rx: 6, fill: '#D97706' }, mBox);
  T(mBox, -32, -13, 'Cost Base £8 (100%)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 78, y: -38, width: 58, height: 38, rx: 6, fill: '#22C55E' }, mBox);
  T(mBox, 107, -13, '+£2', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(mBox, 0, 42, '(£2 ÷ £8) × 100 = 25%', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mBox, 0, 80, '25% built UP on top of £8 cost', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Hook banner on hook beat
  const hkBar = G(cndG); tr(hkBar, 0, 162);
  E('rect', { x: -348, y: -42, width: 696, height: 84, rx: 14, fill: 'rgba(16,185,129,0.2)', stroke: BUS.emerald, 'stroke-width': 3 }, hkBar);
  T(hkBar, 0, -8, 'Mar-GIN = Reve-NUE   ·   Mark-UP = Cost Built UP', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hkBar, 0, 24, 'Sanity Check (when GP > 0):  Markup %  >  GPM %  >  OPM %', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 2. SHOWPIECE SVG #3A: Animated Profitability Ratio Gauges (Velvet Bean Café Ltd) */
  const gauG = G(d.fg);
  E('rect', { x: -375, y: -232, width: 750, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.emerald, 'stroke-width': 4 }, gauG);
  const vTab = chip(gauG, 'PROFITABILITY RATIO GAUGES · VELVET BEAN CAFÉ LTD', { size: 19, fill: '#047857', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(vTab, 0, -232);
  T(gauG, 0, -172, 'Rev £250k  −  CoS £100k  =  £150k GP   |   − £95k Exp  =  £55k Operating', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3 horizontal gauge tracks (scale 0% to 160% so 150% Markup fits cleanly!)
  const gX = -215, gW = 460;
  const makeGauge = (y, tag, formula, pctVal, pctStr, col) => {
    const gg = G(gauG); tr(gg, 0, y);
    E('rect', { x: -345, y: -38, width: 690, height: 84, rx: 14, fill: '#112233', stroke: col, 'stroke-width': 2.5 }, gg);
    T(gg, -326, -8, tag, { size: 22, weight: 800, fill: col });
    T(gg, -326, 22, formula, { size: 16, weight: 700, fill: '#94A3B8', font: FB });
    // Track on right half: x = -50 to +240 (width 290)
    const tx = -42, tw = 270;
    E('rect', { x: tx, y: -16, width: tw, height: 32, rx: 16, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2 }, gg);
    const fillBar = E('rect', { x: tx, y: -16, width: 0, height: 32, rx: 16, fill: col }, gg);
    const valLbl = T(gg, 326, 10, pctStr, { size: 28, weight: 800, anchor: 'end', fill: col });
    return { gg, fillBar, valLbl, targetW: tw * (pctVal / 160) };
  };

  const gGPM = makeGauge(-104, 'GPM', '(£150k ÷ £250k) × 100', 60, '60%', BUS.sky);
  const gMKP = makeGauge(-4,   'MARKUP', '(£150k ÷ £100k) × 100', 150, '150%', BUS.gold);
  const gOPM = makeGauge(96,   'OPM (NPM)', '(£55k ÷ £250k) × 100', 22, '22%', BUS.emerald);

  const dpChip = chip(gauG, 'EDEXCEL 4BS1 RULE: ROUND NON-INTEGERS TO 2 D.P. (e.g. 33.33%)', { size: 17, fill: 'rgba(245,183,49,0.2)', stroke: BUS.gold, sw: 2.5, color: '#FFE45C' });
  tr(dpChip, 0, 188);

  /* 3. GPM vs OPM Divergence Diagnostic */
  const gapG = G(d.fg);
  E('rect', { x: -365, y: -210, width: 730, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, gapG);
  T(gapG, 0, -162, 'DIAGNOSING THE GPM vs OPM DIVERGENCE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left green up box
  const upB = G(gapG); tr(upB, -172, -32);
  E('rect', { x: -155, y: -82, width: 310, height: 164, rx: 16, fill: '#064E3B', stroke: BUS.emerald, 'stroke-width': 3 }, upB);
  T(upB, 0, -38, 'GPM RISES ↑', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(upB, 0, 12, '42%  →  45%', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(upB, 0, 54, 'Core trading improved!', { size: 19, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  // Right red down box
  const dnB = G(gapG); tr(dnB, 172, -32);
  E('rect', { x: -155, y: -82, width: 310, height: 164, rx: 16, fill: '#450A0A', stroke: BUS.bad, 'stroke-width': 3 }, dnB);
  T(dnB, 0, -38, 'OPM PLUNGES ↓', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(dnB, 0, 12, '14%  →  8%', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(dnB, 0, 54, 'Overheads outpaced sales!', { size: 19, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  // Culprit bar
  const culp = G(gapG); tr(culp, 0, 128);
  E('rect', { x: -334, y: -44, width: 668, height: 88, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: BUS.gold, 'stroke-width': 3 }, culp);
  T(culp, 0, -8, 'CULPRIT: SPIRALLING OVERHEAD EXPENSES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(culp, 0, 24, 'e.g. pricey flagship store lease, head-office salaries, or heavy TV ads', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  /* 4. Improvement Levers + AO4 "It Depends" */
  const levSteps = busSteps(d.fg, 'IMPROVING MARGINS · AO4 "IT DEPENDS"', [
    ['HIGHER P', 'Lifts GPM & OPM — **if demand is inelastic**'],
    ['LOWER CoS', 'Cheaper inputs — **risks returns & brand**'],
    ['CUT EXP', 'Lower rent / admin — **boosts OPM ONLY!**'],
  ], { w: 740, stroke: BUS.accent });

  /* 5. Real-World Sector Models: LVMH vs Aldi */
  const cmpReal = busCompare(d.fg,
    { title: 'LVMH (LUXURY)', col: BUS.violet, body: '**GPM > 68%**\nBrand heritage &\n**price-inelastic** demand\nHigh margin, lower volume' },
    { title: 'ALDI (DISCOUNT)', col: BUS.emerald, body: '**Razor-thin margins**\nEveryday low prices\nMultiplied across huge\nvolume & **fast turnover**' },
    { w: 740 }
  );

  d.shot(0, { set: 'stage', cast: { margin: { x: 200, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('hook') - 0.05, { set: 'stage', cast: { ms_ng: { x: 200, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('velvet') - 0.05, { set: 'stage', cast: { margin: { x: 200, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('opm') - 0.05, { set: 'stage', cast: { margin: { x: 200, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('gap') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('levers') - 0.05, { set: 'room', cast: { ms_ng: { x: 200, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('real') - 0.05, { set: 'stage', cast: { stake: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(cndG, at('candle') + 0.06, end('hook') + 0.2, 775, 400);
  d.pop(gauG, at('velvet') + 0.06, end('opm') + 0.2, 775, 405);
  d.pop(gapG, at('gap') + 0.06, end('gap') + 0.2, 775, 395);
  d.pop(levSteps, at('levers') + 0.06, end('levers') + 0.2, 775, 395);
  d.pop(cmpReal, at('real') + 0.08, end('real') + 0.3, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('candle') && t < at('velvet')) {
      op(gBox, P(t, mid('candle', 0.22), 0.4, pop));
      op(mBox, P(t, mid('candle', 0.62), 0.4, pop));
      op(hkBar, P(t, at('hook') + 0.1, 0.4, pop));
    }
    if (t >= at('velvet') && t < at('gap')) {
      const p1 = P(t, mid('velvet', 0.45), 0.85, easeOut);
      const p2 = P(t, mid('velvet', 0.72), 0.85, easeOut);
      const p3 = P(t, at('opm') + 0.15, 0.85, easeOut);
      attr(gGPM.fillBar, 'width', gGPM.targetW * p1); op(gGPM.valLbl, clamp(p1 * 2));
      attr(gMKP.fillBar, 'width', gMKP.targetW * p2); op(gMKP.valLbl, clamp(p2 * 2));
      op(gOPM.gg, P(t, at('opm') + 0.02, 0.35, pop));
      attr(gOPM.fillBar, 'width', gOPM.targetW * p3); op(gOPM.valLbl, clamp(p3 * 2));
      op(dpChip, P(t, mid('opm', 0.62), 0.35, pop));
    }
    if (t >= at('gap') && t < at('levers')) {
      op(upB, P(t, at('gap') + 0.1, 0.35, pop));
      op(dnB, P(t, mid('gap', 0.35), 0.35, pop));
      op(culp, P(t, mid('gap', 0.62), 0.35, pop));
    }
    if (t >= at('levers') && t < at('real')) {
      const p = clamp((t - at('levers')) / Math.max(0.1, end('levers') - at('levers') - 0.5));
      levSteps.step(1 + p * 2.6);
    }
  };
});
