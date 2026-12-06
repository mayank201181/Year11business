/* Scene 2: Globalisation & multinationals (MNCs). Definition & Cornwall Cider exporter myth ->
   4 Drivers of globalisation -> Why become an MNC (Nissan, Toyota, Apple/Foxconn) ->
   SHOWPIECE: Animated MNC Host-Country Balance Scale (Vietnam shoe plant gains vs risks) ->
   GlobalAuto Plc $24.48m profit repatriation waterfall -> Paper 2 AJIM bargaining conditions. */
scene('global', S => {
  const { at, end } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* ---- Bespoke Visual 1: Animated MNC Host-Country Balance Scale ---- */
  function buildMncScale(parent) {
    const g = G(parent);
    const w = 736, h = 470;
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.violet, 'stroke-width': 4 }, g);
    T(g, 0, -h / 2 + 38, 'MNC HOST-COUNTRY BALANCE · VIETNAM SHOE PLANT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, -h / 2 + 66, '3,500 Workers · +18% Local Wage · FDI Gains vs Risks', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

    // Fulcrum stand
    E('polygon', { points: '-36,204 36,204 0,132', fill: '#475569', stroke: BUS.gold, 'stroke-width': 3 }, g);
    E('rect', { x: -85, y: 202, width: 170, height: 14, rx: 7, fill: BUS.gold }, g);

    // Tilting beam
    const beam = G(g); tr(beam, 0, 134);
    E('line', { x1: -230, y1: 0, x2: 230, y2: 0, stroke: BUS.gold, 'stroke-width': 8, 'stroke-linecap': 'round' }, beam);
    E('circle', { cx: 0, cy: 0, r: 12, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, beam);

    // Left pan: Gains (+)
    const leftPan = G(g);
    E('rect', { x: -158, y: -102, width: 316, height: 204, rx: 16, fill: 'rgba(16,185,129,0.14)', stroke: BUS.good, 'stroke-width': 3 }, leftPan);
    T(leftPan, 0, -70, 'HOST GAINS (+)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
    ['• 3,500 jobs + local multiplier', '• Skills & tech transfer', '• Host taxes & road upgrades', '• Export earnings (BoP)'].forEach((ln, i) => {
      T(leftPan, -140, -32 + i * 34, ln, { size: 19, weight: 700, fill: '#F8FAFC', font: FB });
    });

    // Right pan: Risks (-)
    const rightPan = G(g);
    E('rect', { x: -158, y: -102, width: 316, height: 204, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: BUS.bad, 'stroke-width': 3 }, rightPan);
    T(rightPan, 0, -70, 'HOST RISKS (−)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    ['• Profit repatriation to HQ', '• Squeezes local SMEs (scale)', '• Transfer pricing / exit risk', '• Pollution & labour abuse'].forEach((ln, i) => {
      T(rightPan, -140, -32 + i * 34, ln, { size: 19, weight: 700, fill: '#F8FAFC', font: FB });
    });

    g.setTilt = (deg, showRight) => {
      tr(beam, 0, 134, 1, deg);
      const rad = deg * Math.PI / 180;
      const dyL = -Math.sin(rad) * 160, dyR = Math.sin(rad) * 160;
      tr(leftPan, -182, -22 + dyL);
      tr(rightPan, 182, -22 + dyR);
      op(rightPan, clamp(showRight));
    };
    g.setTilt(-6, 1);
    return g;
  }

  /* ---- Bespoke Visual 2: GlobalAuto Plc Profit Repatriation Waterfall ---- */
  function buildAutoWaterfall(parent) {
    const g = G(parent);
    const w = 736, h = 470;
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.accent, 'stroke-width': 4 }, g);
    T(g, 0, -h / 2 + 40, 'GLOBALAUTO PLC · COUNTRY H REPATRIATION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    const rows = [
      ['Export Revenue', '$120m', 1.0, BUS.sky, '100% export inflows'],
      ['Total Costs', '−$84m', 0.70, '#94A3B8', '$38m wages + $26m parts + $20m steel'],
      ['Operating Profit', '$36m', 0.30, BUS.gold, '$120m − $84m'],
      ['15% Host Tax', '−$5.4m', 0.045, '#A78BFA', 'After-tax profit = $30.6m'],
      ['80% Repatriated', '$24.48m', 0.204, BUS.bad, 'Sent to HQ ($6.12m kept locally!)'],
    ];
    const bars = rows.map(([lbl, val, frac, col, note], i) => {
      const rg = G(g); tr(rg, 0, -142 + i * 74);
      T(rg, -338, -2, lbl, { size: 20, weight: 800, fill: '#FFFFFF' });
      T(rg, -338, 22, note, { size: 16, weight: 600, fill: '#94A3B8', font: FB });
      E('rect', { x: -18, y: -18, width: 250, height: 30, rx: 10, fill: 'rgba(255,255,255,0.08)' }, rg);
      const fillR = E('rect', { x: -18, y: -18, width: 0, height: 30, rx: 10, fill: col }, rg);
      T(rg, 248, 4, val, { size: 23, weight: 800, fill: col });
      return { rg, fillR, frac };
    });

    g.set = prog => {
      bars.forEach((b, i) => {
        const p = clamp(prog * 5.2 - i);
        op(b.rg, clamp(p * 2.5));
        attr(b.fillR, 'width', Math.max(14, 250 * b.frac) * easeOut(p));
      });
    };
    g.set(1);
    return g;
  }

  const cDef = busCard(d.fg,
    '**Globalisation:** Growing integration of world economies via trade, capital, tech & migration.\n**MNC:** Operates facilities in **more than one country**.\n✗  Cornwall Cider Ltd (1 UK orchard) = **exporter**, NOT an MNC!',
    { w: 715, size: 27, tab: 'EXACT DEFINITION', tabCol: '#DC2626', stroke: BUS.gold, boldFill: '#FFE45C' });
  const sDrivers = busSteps(d.fg, 'FOUR DRIVERS OF GLOBALISATION', [
    ['TRANSPORT', 'Containerisation & wide-body air freight slash costs'],
    ['DIGITAL', 'E-commerce, cloud tech & real-time supply chains'],
    ['BLOCS', 'WTO tariff cuts & EU, ASEAN, USMCA trade blocs'],
    ['MARKETS', 'Rising middle-class buyers in Asia & Latin America'],
  ], { w: 730, stroke: BUS.sky });
  const cWhy = busCard(d.fg,
    '**Why Become an MNC?**\nLower wages/land · Fast-growing markets · Spread risk · **Bypass import tariffs!**\n• **Nissan Sunderland & Toyota Burnaston** (produce inside Europe)\n• **Apple & Foxconn** diversifying across **Vietnam & India**',
    { w: 715, size: 27, tab: 'REAL-WORLD MNCS', tabCol: '#047857', stroke: BUS.accent, boldFill: '#56D69B' });
  const scale = buildMncScale(d.fg);
  const auto = buildAutoWaterfall(d.fg);
  const cBargain = busCard(d.fg,
    '**Paper 2 · 12-Mark AJIM Evaluation:**\nHost governments should attach **bargaining conditions** before offering tax holidays:\n• Local component sourcing · Worker training quotas · Strict emissions rules!',
    { w: 715, size: 27, tab: 'AJIM CONCLUSION', tabCol: '#15803D', stroke: '#56D69B', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_ng: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('drivers') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('why') - 0.05, { set: 'stage', cast: { chart: { x: 200, y: 485, s: 0.92, mood: 'happy' } } })
    .shot(at('scale') - 0.05, { set: 'stage', cast: { stake: { x: 195, y: 485, s: 0.92, mood: 'happy' } } })
    .shot(at('risks') - 0.05, { set: 'stage', cast: { stake: { x: 195, y: 485, s: 0.92, mood: 'annoyed' } } })
    .shot(at('auto') - 0.05, { set: 'stage', cast: { margin: { x: 195, y: 485, s: 0.92, mood: 'smug' } } })
    .shot(at('bargain') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 250, y: 445, s: 1.02, mood: 'happy' } } });

  d.pop(cDef, at('def') + 0.08, end('def') + 0.2, 765, 375);
  d.pop(sDrivers, at('drivers') + 0.06, end('drivers') + 0.2, 765, 380);
  d.pop(cWhy, at('why') + 0.08, end('why') + 0.2, 765, 375);
  d.pop(scale, at('scale') + 0.06, end('risks') + 0.25, 765, 385);
  d.pop(auto, at('auto') + 0.06, end('auto') + 0.25, 765, 385);
  d.pop(cBargain, at('bargain') + 0.08, end('bargain') + 0.3, 775, 375);

  return t => {
    d.upd(t);
    if (t >= at('drivers') - 0.05 && t < at('why')) {
      const p = clamp((t - at('drivers')) / Math.max(0.1, (end('drivers') - at('drivers')) * 0.8));
      sDrivers.step(1 + p * 3.5);
    }
    if (t >= at('scale') - 0.05 && t < at('auto')) {
      const pR = t >= at('risks') ? P(t, at('risks'), 0.8, ease) : 0;
      const tilt = lerp(-8, 7, pR) + Math.sin(t * 2.1) * 1.2;
      scale.setTilt(tilt, pR);
    }
    if (t >= at('auto') - 0.05 && t < at('bargain')) {
      const p = clamp((t - at('auto')) / Math.max(0.1, (end('auto') - at('auto')) * 0.82));
      auto.set(p);
    }
  };
});
