/* Scene 3: The 4Ps Marketing Mix, Boston Matrix & Product Life Cycle.
   SHOWPIECE 1: Animated 4Ps Alignment Wheel (Rolex pound-shop clash + Design Mix) ->
   SHOWPIECE 2: Animated Product Life Cycle Wave with dashed Extension Strategy lift (Lucozade) ->
   SHOWPIECE 3: Animated Boston Matrix 2x2 Grid with Cash-Cow funding arrows (Apple) ->
   6 Pricing Strategies (2 steps) -> Backpack Cost-Plus Price Stack (£34.80) -> Place Channels -> ATL vs BTL. */
scene('fourps', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* SHOWPIECE 1: Animated 4Ps Alignment Wheel */
  const whG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, whG);
  T(whG, 0, -190, 'THE 4Ps ALIGNMENT WHEEL: WHY MISMATCHES COLLAPSE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Wheel at (-150, 12), radius 155
  const wheelC = G(whG); tr(wheelC, -155, 16);
  const wR = 154;
  const sectors = [
    { a0: -Math.PI, a1: -Math.PI / 2, col: '#10B981', lbl: 'PRODUCT', sub: 'Diamond Rolex', lx: -64, ly: -50, bad: false },
    { a0: -Math.PI / 2, a1: 0, col: '#38BDF8', lbl: 'PRICE', sub: '£9,000 Luxury', lx: 64, ly: -50, bad: false },
    { a0: 0, a1: Math.PI / 2, col: '#EF4444', lbl: 'PLACE', sub: 'Pound-Shop Bin', lx: 64, ly: 52, bad: true },
    { a0: Math.PI / 2, a1: Math.PI, col: '#EF4444', lbl: 'PROMOTION', sub: 'Bus-Stop BOGOF', lx: -64, ly: 52, bad: true },
  ];
  const clashEls = [];
  sectors.forEach(s => {
    const x1 = Math.cos(s.a0) * wR, y1 = Math.sin(s.a0) * wR;
    const x2 = Math.cos(s.a1) * wR, y2 = Math.sin(s.a1) * wR;
    const pth = E('path', { d: `M0,0 L${x1.toFixed(1)},${y1.toFixed(1)} A${wR},${wR} 0 0 1 ${x2.toFixed(1)},${y2.toFixed(1)} Z`, fill: s.bad ? 'rgba(239,68,68,0.28)' : 'rgba(16,185,129,0.24)', stroke: s.col, 'stroke-width': 3.5 }, wheelC);
    T(wheelC, s.lx, s.ly - 8, s.lbl, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(wheelC, s.lx, s.ly + 12, s.sub, { size: 12, weight: 700, anchor: 'middle', fill: s.bad ? '#FCA5A5' : '#A7F3D0', font: FB });
    if (s.bad) clashEls.push(pth);
  });
  E('circle', { r: 34, fill: '#0F172A', stroke: BUS.gold, 'stroke-width': 3.5 }, wheelC);
  T(wheelC, 0, 7, '4Ps', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right info boxes: Clash warning + Design Mix
  E('rect', { x: 22, y: -135, width: 326, height: 142, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 3 }, whG);
  T(whG, 185, -100, '✗ BRAND CLASH!', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(whG, 185, -66, 'Pound-shop Place & BOGOF', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(whG, 185, -40, 'destroy a £9,000 luxury USP.', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(whG, 185, -10, 'Every P must reinforce the others!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const dmBox = G(whG); tr(dmBox, 185, 100);
  E('rect', { x: -163, y: -74, width: 326, height: 148, rx: 14, fill: '#112233', stroke: BUS.emerald, 'stroke-width': 3 }, dmBox);
  T(dmBox, 0, -40, 'PRODUCT DESIGN MIX', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(dmBox, 0, -6, '1. Function (reliability)', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(dmBox, 0, 22, '2. Aesthetics (look & feel)', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(dmBox, 0, 50, '3. Cost (economic build)', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  /* SHOWPIECE 2: Animated Product Life Cycle Wave with Dashed Extension Strategy Lift */
  const plcG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.sky, 'stroke-width': 4 }, plcG);
  T(plcG, 0, -190, 'PRODUCT LIFE CYCLE & EXTENSION STRATEGY LIFT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes: x from -310 to +335, y from +135 (baseline) to -145 (top)
  E('line', { x1: -310, y1: 135, x2: 335, y2: 135, stroke: '#94A3B8', 'stroke-width': 3 }, plcG);
  E('line', { x1: -310, y1: -145, x2: -310, y2: 135, stroke: '#94A3B8', 'stroke-width': 3 }, plcG);
  T(plcG, -342, -16, 'Sales\n(£)', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 20 });
  // Stage dividers
  [-210, -105, 45, 200].forEach(vx => E('line', { x1: vx, y1: -140, x2: vx, y2: 135, stroke: '#334155', 'stroke-width': 2, 'stroke-dasharray': '6 6' }, plcG));
  const plcLabs = [
    [-260, 'Dev'], [-158, 'Intro'], [-30, 'Growth'], [122, 'Maturity'], [268, 'Decline'],
  ];
  plcLabs.forEach(([lx, txt]) => T(plcG, lx, 165, txt, { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB }));
  // Main PLC Wave
  const plcWave = E('path', {
    d: 'M-305,135 C-255,135 -235,135 -210,130 C-170,122 -140,95 -105,55 C-55,-15 -10,-96 75,-100 C150,-102 180,-75 215,-22 C248,30 282,82 325,112',
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, plcG);
  // Dashed Extension Strategy Lift starting at Maturity (145, -94)
  const extWave = E('path', {
    d: 'M145,-92 C195,-124 265,-138 332,-104',
    fill: 'none', stroke: '#56D69B', 'stroke-width': 5.5, 'stroke-dasharray': '12 8', 'stroke-linecap': 'round',
  }, plcG);
  const extTag = G(plcG); tr(extTag, 226, -148);
  E('rect', { x: -124, y: -22, width: 248, height: 42, rx: 10, fill: 'rgba(16,185,129,0.26)', stroke: '#56D69B', 'stroke-width': 2.5 }, extTag);
  T(extTag, 0, 7, 'EXTENSION STRATEGY!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const lucChip = chip(plcG, 'Lucozade: sickroom tonic → isotonic sports drink (rebrand & new use)', { size: 17, fill: 'rgba(245,183,49,0.20)', stroke: BUS.gold, sw: 2, color: '#FFE45C' });
  tr(lucChip, 0, 200);

  /* SHOWPIECE 3: Animated Boston Matrix 2x2 Grid */
  const bmG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.emerald, 'stroke-width': 4 }, bmG);
  T(bmG, 0, -190, 'BOSTON MATRIX: MARKET SHARE vs MARKET GROWTH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bmG, -155, -154, 'HIGH MARKET SHARE', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(bmG, 165, -154, 'LOW MARKET SHARE', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(bmG, -346, -65, 'HIGH\nGRW', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 18 });
  T(bmG, -346, 90, 'LOW\nGRW', { size: 14, weight: 800, anchor: 'middle', fill: '#94A3B8', lh: 18 });
  const quads = [
    { x: -155, y: -68, col: BUS.gold, h: 'STAR', b: 'High Share · High Growth\nHigh revenue, HEAVY cash spend\n(Apple Services / Wearables)' },
    { x: 165, y: -68, col: BUS.violet, h: 'QUESTION MARK', b: 'Low Share · High Growth\nRisky cash user — invest or drop\n(Spatial Computing / AI)' },
    { x: -155, y: 88, col: BUS.emerald, h: 'CASH COW', b: 'High Share · Low Growth\nBIGGEST NET CASH SURPLUS!\n(Mature iPhone upgrades)' },
    { x: 165, y: 88, col: BUS.bad, h: 'DOG', b: 'Low Share · Low Growth\nStagnant — phase out / divest\n(unless loyal profitable niche)' },
  ];
  const qEls = quads.map(q => {
    const qg = G(bmG); tr(qg, q.x, q.y);
    E('rect', { x: -150, y: -68, width: 300, height: 136, rx: 14, fill: '#112233', stroke: q.col, 'stroke-width': 3 }, qg);
    T(qg, 0, -34, q.h, { size: 21, weight: 800, anchor: 'middle', fill: q.col });
    T(qg, 0, -4, q.b, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });
    return qg;
  });
  const cashArr1 = arrow(bmG, -155, 22, -155, 2, { color: '#56D69B', width: 5, head: 11 });
  const cashArr2 = arrow(bmG, -10, 26, 20, -4, { color: '#56D69B', width: 5, head: 11 });
  T(bmG, 0, 194, 'Internal capital engine: milk Cash Cows to fund Stars & Question Marks!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const pr1 = busSteps(d.fg, 'PRICING STRATEGIES (1–3)', [
    ['COST-PLUS', 'Unit cost + % markup (ignores rivals / PED)'],
    ['SKIMMING', 'High launch price on patented tech (early adopters)'],
    ['PENETRATION', 'Low launch price to grab mass share (low early GPM)'],
  ], { w: 740, stroke: BUS.sky });

  const pr2 = busSteps(d.fg, 'PRICING STRATEGIES (4–6)', [
    ['COMPETITIVE', 'Match rivals on similar goods; compete on USP'],
    ['PROMOTIONAL', 'Temporary markdowns / flash sales clearing stock'],
    ['PREDATORY', 'Below cost to kill rivals — ILLEGAL! (≠ Skimming)'],
  ], { w: 740, stroke: BUS.bad });

  /* Bespoke Backpack Cost-Plus Stacked Price Bar */
  const cpG = G(d.fg);
  E('rect', { x: -370, y: -220, width: 740, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, cpG);
  const cpTab = chip(cpG, 'WORKED EXAMPLE · COST-PLUS PRICING (BACKPACK)', { size: 19, fill: '#B45309', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(cpTab, 0, -220);
  T(cpG, 0, -152, 'Selling Price = Total Unit Cost × (1 + Markup % ÷ 100)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Stacked bar across 620px (-310 to +310): total £34.80
  const sx0 = -310, sw = 620;
  const wMat = sw * (18 / 34.8), wOv = sw * (6 / 34.8), wMk = sw * (10.8 / 34.8);
  const segMat = G(cpG);
  E('rect', { x: sx0, y: -62, width: wMat, height: 74, rx: 10, fill: '#0284C7', stroke: '#FFFFFF', 'stroke-width': 2 }, segMat);
  T(segMat, sx0 + wMat / 2, -28, 'Materials + Labour', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(segMat, sx0 + wMat / 2, -2, '£18.00', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const segOv = G(cpG);
  E('rect', { x: sx0 + wMat + 4, y: -62, width: wOv - 4, height: 74, rx: 10, fill: '#6D28D9', stroke: '#FFFFFF', 'stroke-width': 2 }, segOv);
  T(segOv, sx0 + wMat + wOv / 2 + 2, -28, 'O/head', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(segOv, sx0 + wMat + wOv / 2 + 2, -2, '£6.00', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const segMk = G(cpG);
  E('rect', { x: sx0 + wMat + wOv + 4, y: -62, width: wMk - 4, height: 74, rx: 10, fill: '#047857', stroke: '#56D69B', 'stroke-width': 3 }, segMk);
  T(segMk, sx0 + wMat + wOv + wMk / 2 + 2, -28, '+45% Markup', { size: 16, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(segMk, sx0 + wMat + wOv + wMk / 2 + 2, -2, '£10.80', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cpG, -128, 54, 'Total Unit Cost = £18 + £6 = £24.00', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(cpG, 202, 54, '0.45 × £24 = £10.80', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const cpRes = chip(cpG, 'SELLING PRICE  =  £24.00 + £10.80  =  £34.80', { size: 24, fill: 'rgba(245,183,49,0.24)', stroke: BUS.gold, sw: 3, color: '#FFE45C' });
  tr(cpRes, 0, 146);

  /* Bespoke Place Distribution Channel Flow */
  const plG = G(d.fg);
  E('rect', { x: -370, y: -220, width: 740, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.violet, 'stroke-width': 4 }, plG);
  T(plG, 0, -176, 'PLACE: TRADITIONAL CHANNEL  vs  DIRECT E-COMMERCE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Row 1: Producer -> Wholesaler -> Retailer -> Consumer
  T(plG, -340, -118, '1. INDIRECT (breaks bulk, wide shelves, middlemen take cuts):', { size: 17, weight: 800, fill: '#FCA5A5', font: FB });
  ['PRODUCER', 'WHOLESALER', 'RETAILER', 'CONSUMER'].forEach((lbl, i) => {
    const nx = -265 + i * 176;
    E('rect', { x: nx - 66, y: -96, width: 132, height: 54, rx: 10, fill: '#112233', stroke: i === 1 || i === 2 ? BUS.gold : BUS.sky, 'stroke-width': 2.5 }, plG);
    T(plG, nx, -63, lbl, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    if (i < 3) arrow(plG, nx + 68, -69, nx + 106, -69, { color: BUS.gold, width: 4, head: 10 });
  });
  // Row 2: Direct E-Commerce (Gymshark)
  T(plG, -340, 22, '2. DIRECT E-COMMERCE (e.g. Gymshark — keeps 100% margin & data):', { size: 17, weight: 800, fill: '#56D69B', font: FB });
  E('rect', { x: -331, y: 46, width: 170, height: 60, rx: 12, fill: 'rgba(16,185,129,0.22)', stroke: '#56D69B', 'stroke-width': 3 }, plG);
  T(plG, -246, 83, 'PRODUCER', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const dirArr = arrow(plG, -155, 76, 155, 76, { color: '#56D69B', width: 6, head: 15 });
  T(plG, 0, 62, 'DIRECT ONLINE 24/7 (100% MARGIN)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  E('rect', { x: 161, y: 46, width: 170, height: 60, rx: 12, fill: 'rgba(16,185,129,0.22)', stroke: '#56D69B', 'stroke-width': 3 }, plG);
  T(plG, 246, 83, 'CONSUMER', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(plG, 0, 168, 'Trade-off: Direct keeps retail margin, but firm pays parcel logistics & returns!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const cmpPromo = busCompare(d.fg,
    { title: 'ABOVE-THE-LINE (ATL)', col: BUS.gold, body: '• Paid **mass media**\n• TV, radio, billboards, cinema\n• Huge national reach\n• **Too costly for Paper 1 SME!**' },
    { title: 'BELOW-THE-LINE (BTL)', col: BUS.good, body: '• **Targeted** firm-controlled offers\n• BOGOF, vouchers, loyalty cards\n• PR, sponsorship, **influencers**\n• Ideal for Paper 1 & Gymshark!' },
    { w: 740 }
  );

  d.shot(0, { set: 'stage', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'annoyed' } } })
    .shot(at('plc') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('boston') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('price1') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('price2') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'deadpan' } } })
    .shot(at('cplus') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('place') - 0.05, { set: 'stage', cast: { stake: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('promo') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'smug' } } });

  d.pop(whG, at('wheel') + 0.06, end('wheel') + 0.2, 775, 395);
  d.pop(plcG, at('plc') + 0.06, end('plc') + 0.2, 775, 395);
  d.pop(bmG, at('boston') + 0.06, end('boston') + 0.2, 775, 395);
  d.pop(pr1, at('price1') + 0.06, end('price1') + 0.2, 775, 390);
  d.pop(pr2, at('price2') + 0.06, end('price2') + 0.2, 775, 390);
  d.pop(cpG, at('cplus') + 0.06, end('cplus') + 0.2, 775, 395);
  d.pop(plG, at('place') + 0.06, end('place') + 0.2, 775, 395);
  d.pop(cmpPromo, at('promo') + 0.06, end('promo') + 0.3, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('wheel') && t < at('plc')) {
      const pulse = 0.22 + 0.22 * wave(t, 0.8);
      clashEls.forEach(el => attr(el, 'fill', `rgba(239,68,68,${pulse.toFixed(2)})`));
      op(dmBox, P(t, mid('wheel', 0.62), 0.35, pop));
    }
    if (t >= at('plc') && t < at('boston')) {
      const pW = P(t, at('plc') + 0.15, 2.2, easeOut);
      attr(plcWave, 'stroke-dashoffset', (1 - pW).toFixed(4));
      const pE = P(t, mid('plc', 0.48), 0.6, pop);
      op(extWave, pE); op(extTag, pE);
      op(lucChip, P(t, mid('plc', 0.68), 0.35, pop));
    }
    if (t >= at('boston') && t < at('price1')) {
      op(qEls[2], P(t, mid('boston', 0.14), 0.35, pop));
      const pS = P(t, mid('boston', 0.34), 0.35, pop);
      op(qEls[0], pS); cashArr1.set(pS);
      const pQ = P(t, mid('boston', 0.54), 0.35, pop);
      op(qEls[1], pQ); cashArr2.set(pQ);
      op(qEls[3], P(t, mid('boston', 0.60), 0.35, pop));
    }
    if (t >= at('price1') && t < at('price2')) pr1.step(1 + clamp((t - at('price1')) / Math.max(0.1, end('price1') - at('price1') - 0.5)) * 2.6);
    if (t >= at('price2') && t < at('cplus')) pr2.step(1 + clamp((t - at('price2')) / Math.max(0.1, end('price2') - at('price2') - 0.5)) * 2.6);
    if (t >= at('cplus') && t < at('place')) {
      op(segMat, P(t, at('cplus') + 0.15, 0.35, pop));
      op(segOv, P(t, mid('cplus', 0.28), 0.35, pop));
      op(segMk, P(t, mid('cplus', 0.46), 0.38, pop));
      op(cpRes, P(t, mid('cplus', 0.60), 0.35, pop));
    }
    if (t >= at('place') && t < at('promo')) dirArr.set(P(t, mid('place', 0.45), 0.7, easeOut));
  };
});
