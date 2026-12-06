/* Scene 5: Economic sectors, business size, business failure & Edexcel 4BS1 Chain-of-Analysis / AJIM Builder.
   Primary->Secondary->Tertiary Interdependence Chain -> Animated Sector Share Stacked Bar Chart + Country X (70%) ->
   4 Valid Business Size Metrics vs PROFIT != SIZE -> OakCraft Ltd Cash-Flow Insolvency (PROFIT != CASH) ->
   Failure causes (Kodak & Blockbuster) -> Command Words -> SHOWPIECE: Chain-of-Analysis & AJIM Exam Context Builder. */
scene('sectors', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('chart');

  /* Primary -> Secondary -> Tertiary Interdependence Chain */
  const pstG = G(d.fg);
  E('rect', { x: -370, y: -205, width: 740, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.accent, 'stroke-width': 4 }, pstG);
  T(pstG, 0, -162, 'THE THREE ECONOMIC SECTORS (CHAIN OF PRODUCTION)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const secBoxes = [
    { x: -242, col: BUS.emerald, head: 'PRIMARY', verb: 'EXTRACT', ex: 'Farming, mining,\nfishing, forestry' },
    { x: 0, col: BUS.gold, head: 'SECONDARY', verb: 'MAKE', ex: 'Roasting beans,\nfactories, building' },
    { x: 242, col: BUS.sky, head: 'TERTIARY', verb: 'SERVE', ex: 'Cafés, retail,\nbanking, IT, health' },
  ].map(b => {
    const bg = G(pstG); tr(bg, b.x, -6);
    E('rect', { x: -102, y: -96, width: 204, height: 196, rx: 16, fill: '#112233', stroke: b.col, 'stroke-width': 3.5 }, bg);
    T(bg, 0, -60, b.head, { size: 21, weight: 800, anchor: 'middle', fill: b.col });
    const vc = chip(bg, b.verb, { size: 17, fill: 'rgba(255,255,255,0.1)', stroke: b.col, sw: 2, color: '#FFFFFF' });
    tr(vc, 0, -24);
    T(bg, 0, 26, b.ex, { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 26 });
    return bg;
  });
  const pArr1 = arrow(pstG, -136, -6, -106, -6, { color: BUS.gold, width: 5, head: 14 });
  const pArr2 = arrow(pstG, 106, -6, 136, -6, { color: BUS.sky, width: 5, head: 14 });
  const interChip = chip(pstG, 'INTERDEPENDENCE: If one link breaks, all three sectors feel it!', { size: 19, fill: 'rgba(16,185,129,0.2)', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(interChip, 0, 150);

  /* SHOWPIECE 1: Animated Sector Share Stacked Bar Chart + Country X (70% Tertiary) */
  const barG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.sky, 'stroke-width': 4 }, barG);
  T(barG, 0, -188, 'INDUSTRIALISATION → DE-INDUSTRIALISATION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Legend
  T(barG, -295, -150, '■ Primary', { size: 17, weight: 800, fill: BUS.emerald, font: FB });
  T(barG, -150, -150, '■ Secondary', { size: 17, weight: 800, fill: BUS.gold, font: FB });
  T(barG, 18, -150, '■ Tertiary (75%+ developed)', { size: 17, weight: 800, fill: BUS.sky, font: FB });

  // 3 Stacked columns (max height = 210px, baseline y = 88)
  const colDefs = [
    { x: -240, label: 'Developing', p: 0.56, s: 0.24, t: 0.20 },
    { x: -70, label: 'Emerging', p: 0.24, s: 0.44, t: 0.32 },
    { x: 100, label: 'Developed', p: 0.06, s: 0.19, t: 0.75 },
  ];
  const barRects = colDefs.map(c => {
    const HMAX = 200, baseY = 82, bw = 82;
    T(barG, c.x, 114, c.label, { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
    const rT = E('rect', { x: c.x - bw / 2, y: baseY, width: bw, height: 0, fill: BUS.sky }, barG);
    const rS = E('rect', { x: c.x - bw / 2, y: baseY, width: bw, height: 0, fill: BUS.gold }, barG);
    const rP = E('rect', { x: c.x - bw / 2, y: baseY, width: bw, height: 0, fill: BUS.emerald }, barG);
    return { c, HMAX, baseY, rP, rS, rT };
  });

  // Country X Worked Example Box on right side of chart
  const cxBox = G(barG); tr(cxBox, 265, -18);
  E('rect', { x: -94, y: -102, width: 188, height: 224, rx: 14, fill: '#112233', stroke: '#FFE45C', 'stroke-width': 3 }, cxBox);
  T(cxBox, 0, -70, 'COUNTRY X', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cxBox, 0, -40, 'Total: $400bn', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cxBox, 0, -12, 'Primary: $24bn', { size: 17, weight: 700, anchor: 'middle', fill: BUS.emerald, font: FB });
  T(cxBox, 0, 14, 'Secondary: $96bn', { size: 17, weight: 700, anchor: 'middle', fill: BUS.gold, font: FB });
  E('line', { x1: -72, y1: 30, x2: 72, y2: 30, stroke: '#475569', 'stroke-width': 2 }, cxBox);
  T(cxBox, 0, 58, 'Tertiary: $280bn', { size: 18, weight: 800, anchor: 'middle', fill: BUS.sky, font: FB });
  T(cxBox, 0, 96, '= 70% GDP!', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });

  T(barG, 0, 184, 'Developed economies shift into tertiary services (de-industrialisation)', { size: 19, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  /* Business Size Metrics + PROFIT != SIZE */
  const sizeSteps = busSteps(d.fg, '4 VALID MEASURES OF BUSINESS SIZE', [
    ['STAFF', 'Number of employees (P1 < 50 · P2 > 250)'],
    ['REVENUE', 'Total annual sales / turnover'],
    ['CAPITAL', 'Total long-term capital employed'],
    ['SHARE %', 'Firm sales ÷ total market sales'],
  ], { w: 720, stroke: BUS.emerald });
  const badSize = G(d.fg);
  E('rect', { x: -340, y: -38, width: 680, height: 76, rx: 16, fill: 'rgba(185,28,28,0.92)', stroke: '#FCA5A5', 'stroke-width': 3.5 }, badSize);
  T(badSize, 0, -6, '✗  NEVER USE PROFIT TO MEASURE BUSINESS SIZE!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(badSize, 0, 22, 'Giant airline: −£200m loss  ·  10-person hedge fund: +£20m profit', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* OakCraft Ltd Cash-Flow Insolvency */
  const cmpOak = busCompare(d.fg,
    { title: 'PAPER PROFIT (LOOKS RICH)', col: BUS.good, body: '**OakCraft Ltd** furniture\n• **£400,000** hotel orders\n• Hotels pay on **90-day trade credit**' },
    { title: 'CASH FLOW (INSOLVENT!)', col: BUS.bad, body: '• Timber & wages due **NOW**\n• Bank balance hits **£0**\n• Bailiffs padlock workshop Friday!' },
    { w: 740 }
  );
  const stmpCash = busStamp(d.fg, 'PROFIT ≠ CASH!', '#EF4444');

  const cmpFail = busCompare(d.fg,
    { title: 'INTERNAL FAILURE KILLERS', col: BUS.gold, body: '• **Cash-flow insolvency**\n• **Under-capitalisation**\n• Poor market research & cost control\n• **No innovation** (Kodak, Blockbuster)' },
    { title: 'EXTERNAL SHOCKS', col: BUS.bad, body: '• **Recession** (falling demand)\n• Rising **interest rates**\n• Aggressive price-cutting rivals\n• Exchange-rate & legal shocks' },
    { w: 740 }
  );

  const cmdSteps = busSteps(d.fg, 'EDEXCEL 4BS1 COMMAND WORDS', [
    ['2 MARKS', '**Outline:** 1 point + 1 AO2 context link'],
    ['3 MARKS', '**Explain:** 1 point + 2 linked AO3 steps'],
    ['6 MARKS', '**Analyse:** 2 developed AO2 chains'],
    ['9 / 12m', '**Justify / Evaluate:** Balanced **AJIM**'],
  ], { w: 720, stroke: BUS.gold });

  /* SHOWPIECE 2: Bespoke Animated Chain-of-Analysis & AJIM Exam Context Builder */
  const chainG = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, chainG);
  T(chainG, 0, -195, 'CHAIN-OF-ANALYSIS & AJIM EXAM CONTEXT BUILDER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Generic Band 1 bar with animated red strike-through
  const badRow = G(chainG); tr(badRow, 0, -135);
  E('rect', { x: -342, y: -30, width: 684, height: 60, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, badRow);
  T(badRow, -320, 7, '✗  BAND 1 (GENERIC): "This raises sales and profit for the business."', { size: 19, weight: 700, fill: '#FCA5A5', font: FB });
  const badStrike = strike(badRow, -324, 0, 324, '#EF4444');

  // 3 Chain Blocks: AO1 -> AO2 -> AO3
  const cBlocks = [
    { x: -232, col: BUS.sky, tag: 'AO1 POINT', txt: 'Convert 14-staff\nbakery to Ltd' },
    { x: 0, col: BUS.gold, tag: 'AO2 CONTEXT', txt: 'Artisan sourdough\n& oven expansion' },
    { x: 232, col: BUS.emerald, tag: 'AO3 BLT CHAIN', txt: 'Because → Leads to\n→ Therefore!' },
  ].map(b => {
    const bg = G(chainG); tr(bg, b.x, -18);
    E('rect', { x: -102, y: -56, width: 204, height: 112, rx: 14, fill: '#112233', stroke: b.col, 'stroke-width': 3 }, bg);
    T(bg, 0, -24, b.tag, { size: 18, weight: 800, anchor: 'middle', fill: b.col });
    T(bg, 0, 10, b.txt, { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });
    return bg;
  });
  const cArr1 = arrow(chainG, -126, -18, -105, -18, { color: BUS.gold, width: 4, head: 12 });
  const cArr2 = arrow(chainG, 105, -18, 126, -18, { color: BUS.emerald, width: 4, head: 12 });

  // AJIM Bottom Panel (4 badges)
  const ajimBox = G(chainG); tr(ajimBox, 0, 138);
  E('rect', { x: -346, y: -74, width: 692, height: 148, rx: 16, fill: 'rgba(16,185,129,0.14)', stroke: BUS.emerald, 'stroke-width': 3 }, ajimBox);
  T(ajimBox, 0, -44, 'AJIM EVALUATION (9-MARK JUSTIFY & 12-MARK EVALUATE)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const ajItems = [
    ['A', 'Answer\ndirectly'],
    ['J', 'Justify both\nsides in context'],
    ['I', 'It depends on\n(time / cash)'],
    ['M', 'Most important\nfactor'],
  ].map(([ltr, desc], i) => {
    const ix = -250 + i * 167;
    const ig = G(ajimBox); tr(ig, ix, 18);
    E('circle', { cx: 0, cy: -24, r: 20, fill: BUS.gold }, ig);
    T(ig, 0, -16, ltr, { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(ig, 0, 14, desc, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 20 });
    return ig;
  });

  d.shot(0, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('shift') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('size') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'deadpan' } } })
    .shot(at('oak') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('fail') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'shock' } } })
    .shot(at('cmd') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('chain') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(pstG, at('pst') + 0.06, end('pst') + 0.2, 775, 390);
  d.pop(barG, at('shift') + 0.06, end('shift') + 0.2, 775, 395);
  d.pop(sizeSteps, at('size') + 0.06, end('size') + 0.2, 770, 325);
  d.pop(badSize, mid('size', 0.48), end('size') + 0.2, 770, 590);
  d.pop(cmpOak, at('oak') + 0.06, end('oak') + 0.2, 775, 435);
  d.pop(stmpCash, mid('oak', 0.65), end('oak') + 0.2, 775, 175);
  d.shake(mid('oak', 0.65), 8);
  d.pop(cmpFail, at('fail') + 0.06, end('fail') + 0.2, 775, 385);
  d.pop(cmdSteps, at('cmd') + 0.06, end('cmd') + 0.2, 770, 390);
  d.pop(chainG, at('chain') + 0.06, end('chain') + 0.3, 775, 395);

  return t => {
    d.upd(t);
    if (t >= at('pst') && t < at('shift')) {
      const p1 = P(t, at('pst') + 0.1, 0.35, pop);
      const p2 = P(t, mid('pst', 0.32), 0.35, pop);
      const p3 = P(t, mid('pst', 0.58), 0.35, pop);
      op(secBoxes[0], p1); op(secBoxes[1], p2); op(secBoxes[2], p3);
      pArr1.set(p2); pArr2.set(p3);
      op(interChip, P(t, mid('pst', 0.62), 0.35, pop));
    }
    if (t >= at('shift') && t < at('size')) {
      const pRise = P(t, at('shift') + 0.15, 1.1, easeOut);
      barRects.forEach(({ c, HMAX, baseY, rP, rS, rT }) => {
        const hT = HMAX * c.t * pRise, hS = HMAX * c.s * pRise, hP = HMAX * c.p * pRise;
        attr(rT, 'y', baseY - hT); attr(rT, 'height', hT);
        attr(rS, 'y', baseY - hT - hS); attr(rS, 'height', hS);
        attr(rP, 'y', baseY - hT - hS - hP); attr(rP, 'height', hP);
      });
      op(cxBox, P(t, mid('shift', 0.45), 0.45, pop));
    }
    if (t >= at('size') && t < at('oak')) {
      const p = clamp((t - at('size')) / Math.max(0.1, mid('size', 0.48) - at('size')));
      sizeSteps.step(1 + p * 3.5);
    }
    if (t >= mid('oak', 0.65) && t < at('fail')) stmpCash.set(P(t, mid('oak', 0.65), 0.35, linear));
    if (t >= at('cmd') && t < at('chain')) {
      const p = clamp((t - at('cmd')) / Math.max(0.1, end('cmd') - at('cmd') - 0.5));
      cmdSteps.step(1 + p * 3.5);
    }
    if (t >= at('chain')) {
      badStrike.set(P(t, at('chain') + 0.2, 0.45, easeOut));
      const pA1 = P(t, mid('chain', 0.18), 0.35, pop);
      const pA2 = P(t, mid('chain', 0.30), 0.35, pop);
      const pA3 = P(t, mid('chain', 0.42), 0.35, pop);
      op(cBlocks[0], pA1); op(cBlocks[1], pA2); op(cBlocks[2], pA3);
      cArr1.set(pA2); cArr2.set(pA3);
      const pAj = P(t, mid('chain', 0.54), 0.35, pop);
      op(ajimBox, pAj);
      ajItems.forEach((el, idx) => op(el, P(t, mid('chain', 0.58) + idx * 0.28, 0.3, pop)));
    }
  };
});
