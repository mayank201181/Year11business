/* Scene 1: Financial, non-financial & SMART objectives.
   Maya vs Supermarket PLC paradox -> Financial vs Non-Financial split -> Animated SMART checklist ->
   Bespoke Kopi Craft Ltd Market Share Gauge (13.2% beats 12% target) -> Animated Objectives Evolution Ladder & shocks. */
scene('objectives', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('chart');

  const cmpParadox = busCompare(d.fg,
    { title: 'MAYA (4-STAFF BAKERY)', col: BUS.good, body: 'Quit £48k banking job\nYear 1 profit: **£19,000**\nVerdict: **TRIUMPH!**\n(Survival + independence)' },
    { title: 'SUPERMARKET PLC (14k)', col: BUS.bad, body: 'Annual profit: **£85m**\nSMART target: **£140m**\nVerdict: **CEO SACKED!**\n(Missed investor goal)' },
    { w: 740 }
  );

  const cWhy = busCard(d.fg, '**BUSINESS OBJECTIVES** = stated, measurable targets a firm works towards.\nMatch every goal to the firm\'s **life-cycle stage, size and ownership** — never claim every business only wants maximum profit!', {
    w: 720, size: 28, tab: 'KEY DEFINITION', tabCol: '#B45309', stroke: BUS.gold, boldFill: '#FFE45C',
  });

  const cmpFin = busCompare(d.fg,
    { title: 'FINANCIAL OBJECTIVES', col: BUS.emerald, body: '• **Survival** (Year 1)\n• **Profit** (TR − TC)\n• **Sales growth**\n• **Market share**\n• **Financial security**' },
    { title: 'NON-FINANCIAL GOALS', col: BUS.sky, body: '• **Social & ethical** impact\n• **Personal satisfaction**\n• **Challenge** & passion\n• **Independence & control**\n  (refuse outside dilution)' },
    { w: 740 }
  );

  const cNonFin = busCard(d.fg, '**WHY FOUNDERS VALUE INDEPENDENCE:**\nLifestyle entrepreneurs and family **Ltd** owners often turn down venture capital or PLC flotation so **nobody can outvote them**.', {
    w: 710, size: 28, tab: 'NON-FINANCIAL', tabCol: '#0284C7', stroke: BUS.sky, boldFill: '#FFE45C',
  });

  const smartBoard = busSteps(d.fg, 'SETTING SMART OBJECTIVES', [
    ['SPECIFIC', 'Clear product, metric & region'],
    ['MEASURABLE', 'Quantified number, % or currency'],
    ['ACHIEVABLE', 'Stretching yet realistic capacity'],
    ['RELEVANT', 'Aligned with strategy & market'],
    ['TIME-BOUND', 'Anchored to a clear deadline'],
  ], { w: 730, stroke: BUS.gold });

  /* Bespoke Animated Kopi Craft Ltd Market Share Gauge */
  const kopiG = G(d.fg);
  E('rect', { x: -365, y: -215, width: 730, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.emerald, 'stroke-width': 4 }, kopiG);
  const kChip = chip(kopiG, 'WORKED EXAMPLE · KOPI CRAFT LTD (32 STAFF)', { size: 20, fill: '#047857', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(kChip, 0, -215);
  T(kopiG, 0, -150, 'Market Share (%) = (Firm Sales ÷ Total Market) × 100', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kopiG, 0, -106, '(£660,000 ÷ £5,000,000) × 100  =  0.132 × 100', { size: 25, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Gauge track (0% to 16% scale across 600px: x = -300 to +300)
  const gx0 = -300, gw = 600, gy = -30;
  E('rect', { x: gx0, y: gy, width: gw, height: 46, rx: 23, fill: '#0F172A', stroke: '#334155', 'stroke-width': 3 }, kopiG);
  const kBar = E('rect', { x: gx0, y: gy, width: 0, height: 46, rx: 23, fill: linGrad('#10B981', '#56D69B', false) }, kopiG);
  // 12% target dashed line: 12/16 = 0.75 -> x = -300 + 450 = +150
  const tx12 = gx0 + gw * (12 / 16);
  E('line', { x1: tx12, y1: gy - 18, x2: tx12, y2: gy + 64, stroke: BUS.gold, 'stroke-width': 4, 'stroke-dasharray': '7 5' }, kopiG);
  T(kopiG, tx12, gy - 26, 'SMART TARGET: 12%', { size: 19, weight: 800, anchor: 'middle', fill: BUS.gold });
  // Scale ticks
  [0, 4, 8, 12, 16].forEach(pct => {
    const px = gx0 + gw * (pct / 16);
    T(kopiG, px, gy + 84, pct + '%', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  });
  const kRes = T(kopiG, 0, 130, '13.2% MARKET SHARE', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const kBeat = chip(kopiG, '✓ BEAT SMART TARGET BY +1.2 PERCENTAGE POINTS', { size: 20, fill: 'rgba(16,185,129,0.22)', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(kBeat, 0, 178);

  /* Bespoke Objectives Evolution Ladder + Shock Overlay */
  const evoG = G(d.fg);
  E('rect', { x: -370, y: -225, width: 740, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, evoG);
  T(evoG, 0, -182, 'HOW OBJECTIVES EVOLVE (PAPER 1 SME → PAPER 2 PLC)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stages = [
    { x: -235, y: 55, col: BUS.sky, head: '1. START-UP', sub: '< 10 staff · Sole Trader', pts: ['• Survival first', '• Independence', '• Cover cash bills'] },
    { x: 0, y: -5, col: BUS.gold, head: '2. GROWING SME', sub: '< 50 staff · Private Ltd', pts: ['• Profit growth', '• Sales expansion', '• Reinvest surplus'] },
    { x: 235, y: -65, col: BUS.emerald, head: '3. LARGE PLC', sub: '> 250 staff · Stock Market', pts: ['• Market share', '• Dividends', '• Global brand'] },
  ];
  const stEls = stages.map(s => {
    const sg = G(evoG); tr(sg, s.x, s.y);
    E('rect', { x: -106, y: -74, width: 212, height: 158, rx: 14, fill: '#112233', stroke: s.col, 'stroke-width': 3 }, sg);
    T(sg, 0, -45, s.head, { size: 20, weight: 800, anchor: 'middle', fill: s.col });
    T(sg, 0, -20, s.sub, { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    s.pts.forEach((p, idx) => T(sg, -90, 14 + idx * 28, p, { size: 18, weight: 700, fill: '#F8FAFC', font: FB }));
    return sg;
  });
  const eArr1 = arrow(evoG, -126, 40, -108, 12, { color: BUS.gold, width: 4 });
  const eArr2 = arrow(evoG, 108, -20, 126, -48, { color: BUS.emerald, width: 4 });
  const shockBanner = G(evoG); tr(shockBanner, 0, 178);
  E('rect', { x: -345, y: -32, width: 690, height: 64, rx: 12, fill: 'rgba(239,68,68,0.22)', stroke: '#FF6B6B', 'stroke-width': 3 }, shockBanner);
  T(shockBanner, 0, -4, '⚡ SHOCKS (rates, inflation, multinational rival) → REVERT TO SURVIVAL', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(shockBanner, 0, 20, '⚡ OWNERSHIP SHIFT (Ltd → PLC) → SHORT-TERM DIVIDEND PRESSURE', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'smug' } } })
    .shot(at('why') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('fin') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('nonfin') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('smart') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('kopi') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('evolve') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('shock') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'deadpan' } } });

  d.pop(cmpParadox, at('paradox') + 0.08, end('paradox') + 0.2, 775, 385);
  d.pop(cWhy, at('why') + 0.08, end('why') + 0.2, 770, 375);
  d.pop(cmpFin, at('fin') + 0.08, end('fin') + 0.2, 775, 385);
  d.pop(cNonFin, at('nonfin') + 0.08, end('nonfin') + 0.2, 770, 375);
  d.pop(smartBoard, at('smart') + 0.06, end('smart') + 0.2, 770, 390);
  d.pop(kopiG, at('kopi') + 0.06, end('kopi') + 0.2, 775, 395);
  d.pop(evoG, at('evolve') + 0.06, end('shock') + 0.3, 775, 395);

  return t => {
    d.upd(t);
    if (t >= at('smart') && t < at('kopi')) {
      const p = clamp((t - at('smart')) / Math.max(0.1, end('smart') - at('smart') - 0.6));
      smartBoard.step(1 + p * 4.5);
    }
    if (t >= at('kopi') && t < at('evolve')) {
      const pBar = P(t, mid('kopi', 0.30), 1.3, easeOut);
      attr(kBar, 'width', gw * (13.2 / 16) * pBar);
      op(kRes, P(t, mid('kopi', 0.48), 0.35, linear));
      op(kBeat, P(t, mid('kopi', 0.60), 0.35, pop));
    }
    if (t >= at('evolve')) {
      const p1 = P(t, at('evolve') + 0.1, 0.4, pop);
      const p2 = P(t, mid('evolve', 0.32), 0.4, pop);
      const p3 = P(t, mid('evolve', 0.62), 0.4, pop);
      op(stEls[0], p1); op(stEls[1], p2); op(stEls[2], p3);
      eArr1.set(p2); eArr2.set(p3);
      op(shockBanner, P(t, at('shock') + 0.08, 0.4, pop));
    }
  };
});
