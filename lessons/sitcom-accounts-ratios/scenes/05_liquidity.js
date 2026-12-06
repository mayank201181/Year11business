/* Scene 5: Liquidity Ratios (Current & Acid-Test) & Limitations of Published Accounts.
   Fashion-haus Boutique crisis -> Bespoke Animated Liquidity Current vs Acid-Test Thermometer
   (showing £150k Inventory melted out: 1.8 : 1 -> 0.3 : 1) -> Liquidity Zone Scale (5:1 idle capital warning) ->
   Kestrel Electronics Ltd worked example -> Tesco Plc vs Yacht Builder context -> 4 Liquidity Fixes ->
   4 Limitations of Published Accounts (AO4 AJIM). */
scene('liquidity', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake');

  /* 1. Fashion-haus Boutique Crisis Card */
  const boutCard = busCard(d.fg, '**FASHION-HAUS BOUTIQUE CRISIS**\n• Current Assets: **£180,000**  ·  Current Liabilities: **£100,000**\n• Current Ratio looks safe at **1.8 : 1** — yet bailiffs arrive over a £60k bill!\n• Why? **£150,000** is unsold last-season **winter coats (Inventory)**!', {
    w: 720, size: 25, tab: 'LIQUIDITY STRESS-TEST', tabCol: '#B91C1C', stroke: BUS.bad, boldFill: '#FFE45C',
  });

  /* 2. SHOWPIECE SVG #4: Animated Liquidity Current vs Acid-Test Thermometer */
  const thG = G(d.fg);
  E('rect', { x: -375, y: -232, width: 750, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.sky, 'stroke-width': 4 }, thG);
  const thTab = chip(thG, 'LIQUIDITY THERMOMETER · ACID MELTS AWAY THE STOCK!', { size: 19, fill: '#0284C7', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(thTab, 0, -232);

  // Left Panel: Current Ratio (1.8 : 1)
  const lPan = G(thG); tr(lPan, -195, -6);
  E('rect', { x: -158, y: -175, width: 316, height: 325, rx: 16, fill: '#064E3B', stroke: BUS.emerald, 'stroke-width': 3 }, lPan);
  T(lPan, 0, -142, 'CURRENT RATIO', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lPan, 0, -116, 'CA ÷ CL  =  £180k ÷ £100k', { size: 16, weight: 700, anchor: 'middle', fill: '#D1FAE5', font: FB });
  const thCur = thermometer(lPan, 142, '#22C55E'); tr(thCur, -92, 66);
  // Asset breakdown stack next to left thermometer
  E('rect', { x: -34, y: -76, width: 174, height: 100, rx: 8, fill: '#D97706', stroke: '#FDE68A', 'stroke-width': 2 }, lPan);
  T(lPan, 53, -32, 'Unsold Coats', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(lPan, 53, -8, '(Inventory) £150k', { size: 16, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  E('rect', { x: -34, y: 30, width: 174, height: 38, rx: 8, fill: '#0EA5E9' }, lPan);
  T(lPan, 53, 55, 'Cash + Rec £30k', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lPan, 0, 126, '1.8 : 1  (Looks safe!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right Panel: Acid-Test Ratio (0.3 : 1)
  const rPan = G(thG); tr(rPan, 195, -6);
  E('rect', { x: -158, y: -175, width: 316, height: 325, rx: 16, fill: '#450A0A', stroke: BUS.bad, 'stroke-width': 3 }, rPan);
  T(rPan, 0, -142, 'ACID-TEST (QUICK)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(rPan, 0, -116, '(CA − Inv) ÷ CL  =  £30k ÷ £100k', { size: 15, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  const thAcid = thermometer(rPan, 142, '#EF4444'); tr(thAcid, -92, 66);
  // Ghosted melted inventory box + cross
  const ghostInv = G(rPan);
  E('rect', { x: -34, y: -76, width: 174, height: 100, rx: 8, fill: 'rgba(217,119,6,0.16)', stroke: '#F59E0B', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, ghostInv);
  T(ghostInv, 53, -32, 'INVENTORY', { size: 17, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(ghostInv, 53, -8, 'STRIPPED OUT!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const xMelt = cross(ghostInv, 11, '#EF4444'); tr(xMelt, 118, -56);
  E('rect', { x: -34, y: 30, width: 174, height: 38, rx: 8, fill: '#0EA5E9' }, rPan);
  T(rPan, 53, 55, 'Liquid ONLY £30k', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rPan, 0, 126, '0.3 : 1  (30p / £1!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Centre melt arrow & badge (drawn AFTER lPan & rPan so it sits cleanly on top)
  const meltG = G(thG); tr(meltG, 0, -24);
  const meltArr = arrow(meltG, -32, 0, 32, 0, { color: '#F59E0B', width: 6 });
  const acidBadge = chip(meltG, '−£150k', { size: 17, fill: '#B45309', stroke: '#FFE45C', sw: 2, color: '#FFFFFF' });
  tr(acidBadge, 0, -34);

  // Bottom mnemonic strip
  const acidStrip = G(thG); tr(acidStrip, 0, 188);
  E('rect', { x: -350, y: -24, width: 700, height: 48, rx: 12, fill: 'rgba(245,183,49,0.2)', stroke: BUS.gold, 'stroke-width': 2.5 }, acidStrip);
  T(acidStrip, 0, 7, '**ACID melts away the STOCK (Inventory)** — stock cannot pay wages today!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* 3. Liquidity Benchmark Zones (including 5 : 1 Idle Capital Trap!) */
  const zG = G(d.fg);
  E('rect', { x: -368, y: -200, width: 736, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, zG);
  T(zG, 0, -152, 'LIQUIDITY BENCHMARK ZONES (NOT "HIGHER IS BETTER"!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const zCols = [
    { x: -232, col: '#EF4444', bg: '#450A0A', head: '< 1.0 : 1', sub: 'LIQUIDITY DANGER', body: 'Cannot cover bills\ndue within 12 months\nwithout emergency cash' },
    { x: 0,    col: '#22C55E', bg: '#064E3B', head: '1.5–2.0 : 1', sub: 'HEALTHY BUFFER', body: 'Current: 1.5–2 : 1\nAcid-Test: ~1 : 1\nSafe day-to-day cushion' },
    { x: 232,  col: '#F59E0B', bg: '#422006', head: '4.5–5.0 : 1', sub: 'IDLE CAPITAL TRAP!', body: 'Idle cash or bloated\nunsold stock failing\nto earn high ROCE!' },
  ].map(z => {
    const zg = G(zG); tr(zg, z.x, 12);
    E('rect', { x: -108, y: -120, width: 216, height: 244, rx: 14, fill: z.bg, stroke: z.col, 'stroke-width': 3 }, zg);
    T(zg, 0, -78, z.head, { size: 28, weight: 800, anchor: 'middle', fill: z.col });
    T(zg, 0, -44, z.sub, { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    z.body.split('\n').forEach((ln, k) => T(zg, 0, 2 + k * 32, ln, { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return zg;
  });

  /* 4. Kestrel Electronics Ltd Worked Example */
  const kesSteps = busSteps(d.fg, 'WORKED AUDIT · KESTREL ELECTRONICS LTD', [
    ['CURR ASSETS', '£90k Inv + £66k Rec + £24k Cash = **£180k**'],
    ['CURR RATIO', '£180k ÷ £120k CL = **1.5 : 1** (looks okay)'],
    ['ACID-TEST', '(£180k − £90k) ÷ £120k = **0.75 : 1** (risk!)'],
    ['EXAM TRAP!', 'Listed separately? Use **Rec + Cash** only!'],
  ], { w: 740, stroke: BUS.sky });

  /* 5. Context Rules: Tesco Plc vs Bespoke Yacht Builder */
  const cmpCtx = busCompare(d.fg,
    { title: 'TESCO PLC (SUPERMARKET)', col: BUS.emerald, body: 'Acid-Test **~0.6 : 1** · OPM **4%**\n• Instant cash / card checkouts\n• **60–90 days** supplier credit\nLow ratio is **100% sustainable**!' },
    { title: 'BESPOKE YACHT BUILDER', col: BUS.violet, body: 'Needs a **high liquidity buffer**\n• Stock sits in build for months\n• Lumpy customer payments\nNever apply **1 : 1** blindly!' },
    { w: 740 }
  );

  /* 6. Four Ways to Improve Liquidity */
  const fixSteps = busSteps(d.fg, 'FOUR WAYS TO IMPROVE LIQUIDITY', [
    ['SELL ASSETS', 'Sell surplus non-current assets for cash'],
    ['SWAP DEBT', 'Swap **overdraft** → **long-term loan** (↓ CL!)'],
    ['DEBTORS', 'Chase overdue Trade Receivables faster'],
    ['JIT STOCK', 'Use **Just-in-Time** to cut slow Inventory'],
  ], { w: 740, stroke: BUS.emerald });

  /* 7. Four Limitations of Published Accounts (AO4 AJIM) */
  const limSteps = busSteps(d.fg, 'FOUR LIMITATIONS OF ACCOUNTS (GRADE-9 AJIM)', [
    ['HISTORICAL', 'Backward-looking — misses new rivals'],
    ['YEAR-END', '**Window dressing:** delay bills / flash sales'],
    ['QUALITATIVE', 'Omits staff morale, brand loyalty & R&D'],
    ['POLICIES', 'Asset valuation & depreciation differ'],
  ], { w: 740, stroke: BUS.gold });

  d.shot(0, { set: 'stage', cast: { margin: { x: 200, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('thermo') - 0.05, { set: 'stage', cast: { margin: { x: 200, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('zones') - 0.05, { set: 'room', cast: { ms_ng: { x: 200, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('kestrel') - 0.05, { set: 'stage', cast: { margin: { x: 200, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('tesco') - 0.05, { set: 'stage', cast: { stake: { x: 200, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('fix') - 0.05, { set: 'room', cast: { kai: { x: 200, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('limits') - 0.05, { set: 'room', cast: { ms_ng: { x: 200, y: 485, s: 0.95, mood: 'smug' } } });

  d.pop(boutCard, at('boutique') + 0.08, end('boutique') + 0.2, 770, 385);
  d.pop(thG, at('thermo') + 0.06, end('thermo') + 0.2, 775, 405);
  d.pop(zG, at('zones') + 0.06, end('zones') + 0.2, 775, 395);
  d.pop(kesSteps, at('kestrel') + 0.06, end('kestrel') + 0.2, 775, 400);
  d.pop(cmpCtx, at('tesco') + 0.08, end('tesco') + 0.2, 775, 390);
  d.pop(fixSteps, at('fix') + 0.06, end('fix') + 0.2, 775, 400);
  d.pop(limSteps, at('limits') + 0.06, end('limits') + 0.3, 775, 400);

  return t => {
    d.upd(t);
    if (t >= at('thermo') && t < at('zones')) {
      const pL = P(t, mid('thermo', 0.16), 0.75, easeOut);
      thCur.set(0.84 * pL);
      const pMelt = P(t, mid('thermo', 0.44), 0.45, pop);
      op(meltG, pMelt); meltArr.set(pMelt);
      const pR = P(t, mid('thermo', 0.56), 0.5, pop);
      op(rPan, pR);
      thAcid.set(lerp(0.84, 0.14, P(t, mid('thermo', 0.62), 0.85, easeOut)));
      op(acidStrip, P(t, mid('thermo', 0.52), 0.35, pop));
    }
    if (t >= at('zones') && t < at('kestrel')) {
      op(zCols[1], P(t, at('zones') + 0.1, 0.35, pop));
      op(zCols[0], P(t, mid('zones', 0.36), 0.35, pop));
      op(zCols[2], P(t, mid('zones', 0.62), 0.35, pop));
    }
    if (t >= at('kestrel') && t < at('tesco')) {
      const p = clamp((t - at('kestrel')) / Math.max(0.1, end('kestrel') - at('kestrel') - 0.5));
      kesSteps.step(1 + p * 3.6);
    }
    if (t >= at('fix') && t < at('limits')) {
      const p = clamp((t - at('fix')) / Math.max(0.1, end('fix') - at('fix') - 0.5));
      fixSteps.step(1 + p * 3.6);
    }
    if (t >= at('limits')) {
      const p = clamp((t - at('limits')) / Math.max(0.1, end('limits') - at('limits') - 0.5));
      limSteps.step(1 + p * 3.6);
    }
  };
});
