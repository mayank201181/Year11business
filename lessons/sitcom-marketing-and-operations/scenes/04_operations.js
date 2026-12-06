/* Scene 4: Job, batch & flow production, productivity & Lean/JIT.
   SHOWPIECE 4: Animated Job-Batch-Flow Factory Conveyor Comparison -> Capital vs Labour-Intensive ->
   Shoe Factory Productivity Trap Duel (50 vs 80/worker) -> Solar-Panel Productivity Bars (35 -> 45, +28.57%) ->
   Lean Production Triad (Toyota Kaizen & Cell) -> SHOWPIECE 5: Animated Buffer Stock Sawtooth vs JIT + 48h Port Strike Alert. */
scene('operations', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* SHOWPIECE 4: Animated Job-Batch-Flow Factory Conveyor Comparison */
  const jbfG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, jbfG);
  T(jbfG, 0, -190, 'JOB  ·  BATCH  ·  FLOW PRODUCTION FACTORY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Lane 1: JOB PRODUCTION (y = -114)
  const laneJob = G(jbfG); tr(laneJob, 0, -112);
  E('rect', { x: -352, y: -50, width: 704, height: 100, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: BUS.gold, 'stroke-width': 3 }, laneJob);
  T(laneJob, -334, -14, '1. JOB PRODUCTION', { size: 20, weight: 800, fill: BUS.gold });
  T(laneJob, -334, 14, 'Bespoke 1-offs (cake, Morgan car)', { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
  T(laneJob, -334, 36, 'Premium price · Highest unit cost', { size: 15, weight: 700, fill: '#FCA5A5', font: FB });
  // Craft bench + single glowing bespoke cake/item
  E('rect', { x: 85, y: 16, width: 240, height: 16, rx: 4, fill: '#475569' }, laneJob);
  const jobItem = G(laneJob); tr(jobItem, 205, -8);
  E('rect', { x: -32, y: -2, width: 64, height: 24, rx: 5, fill: '#FDE68A', stroke: BUS.gold, 'stroke-width': 2.5 }, jobItem);
  E('rect', { x: -20, y: -20, width: 40, height: 18, rx: 4, fill: '#F9A8D4', stroke: '#F472B6', 'stroke-width': 2 }, jobItem);
  T(laneJob, 205, 44, '1 UNIQUE CUSTOM ITEM', { size: 13, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Lane 2: BATCH PRODUCTION (y = 8)
  const laneBatch = G(jbfG); tr(laneBatch, 0, 8);
  E('rect', { x: -352, y: -50, width: 704, height: 100, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: BUS.sky, 'stroke-width': 3 }, laneBatch);
  T(laneBatch, -334, -14, '2. BATCH PRODUCTION', { size: 20, weight: 800, fill: BUS.sky });
  T(laneBatch, -334, 14, 'Grouped runs (80 croissants → buns)', { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
  T(laneBatch, -334, 36, 'Flexible variety · Reset downtime', { size: 15, weight: 700, fill: '#FDE68A', font: FB });
  // Batch tray with 4 identical items that swap colour/shape between batches
  E('rect', { x: 85, y: 16, width: 240, height: 16, rx: 4, fill: '#475569' }, laneBatch);
  const bTrayA = G(laneBatch), bTrayB = G(laneBatch);
  for (let i = 0; i < 4; i++) {
    E('ellipse', { cx: 118 + i * 56, cy: 2, rx: 18, ry: 12, fill: '#F59E0B', stroke: '#FFE45C', 'stroke-width': 2 }, bTrayA);
    E('rect', { x: 102 + i * 56, y: -12, width: 32, height: 26, rx: 8, fill: '#A78BFA', stroke: '#DDD6FE', 'stroke-width': 2 }, bTrayB);
  }
  const bLbl = T(laneBatch, 205, 44, 'BATCH A: 80 CROISSANTS (RESET →)', { size: 13, weight: 800, anchor: 'middle', fill: BUS.sky, font: FB });

  // Lane 3: FLOW (MASS) PRODUCTION (y = 128)
  const laneFlow = G(jbfG); tr(laneFlow, 0, 128);
  E('rect', { x: -352, y: -50, width: 704, height: 100, rx: 14, fill: 'rgba(16,185,129,0.12)', stroke: BUS.emerald, 'stroke-width': 3 }, laneFlow);
  T(laneFlow, -334, -14, '3. FLOW (MASS) PRODUCTION', { size: 20, weight: 800, fill: '#56D69B' });
  T(laneFlow, -334, 14, '24/7 automated (Coca-Cola, Tesla)', { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
  T(laneFlow, -334, 36, 'Lowest unit cost · Rigid · High capex', { size: 15, weight: 700, fill: '#A7F3D0', font: FB });
  // Animated Conveyor Belt + Moving Cans
  E('rect', { x: 85, y: 14, width: 240, height: 18, rx: 9, fill: '#334155', stroke: '#64748B', 'stroke-width': 2 }, laneFlow);
  [105, 165, 225, 285].forEach(rx => E('circle', { cx: rx, cy: 23, r: 5, fill: '#94A3B8' }, laneFlow));
  const beltClip = E('clipPath', { id: 'flowBeltClip' }, defs());
  E('rect', { x: 86, y: -32, width: 238, height: 48 }, beltClip);
  const flowCansG = G(laneFlow, { 'clip-path': 'url(#flowBeltClip)' });
  const flowCans = [];
  for (let i = 0; i < 6; i++) {
    const can = G(flowCansG);
    E('rect', { x: -12, y: -22, width: 24, height: 34, rx: 4, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 2 }, can);
    E('line', { x1: -10, y1: -8, x2: 10, y2: -8, stroke: '#FFFFFF', 'stroke-width': 2.5 }, can);
    flowCans.push(can);
  }
  T(laneFlow, 205, 44, 'CONTINUOUS 24/7 CONVEYOR', { size: 13, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const cmpCap = busCompare(d.fg,
    { title: 'CAPITAL-INTENSIVE', col: BUS.sky, body: '• Automated **robotics / flow**\n• High fixed start-up cost\n• Consistent output\n• **Low unit cost at scale**' },
    { title: 'LABOUR-INTENSIVE', col: BUS.gold, body: '• Skilled **human craft**\n• Tailors, hairdressers\n• Personal bespoke touch\n• **No Flow for 8-staff SME!**' },
    { w: 740 }
  );

  /* Bespoke Productivity Trap Duel (Factory A vs Factory B) */
  const prodG = G(d.fg);
  E('rect', { x: -370, y: -225, width: 740, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.emerald, 'stroke-width': 4 }, prodG);
  T(prodG, 0, -182, 'LABOUR PRODUCTIVITY = TOTAL OUTPUT ÷ WORKERS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(prodG, 0, -148, '(NEVER confuse Total Output with Labour Productivity!)', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Factory A
  E('rect', { x: -346, y: -116, width: 326, height: 242, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: BUS.bad, 'stroke-width': 3 }, prodG);
  T(prodG, -183, -78, 'FACTORY A', { size: 23, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(prodG, -183, -40, 'Total Output: 10,000 shoes', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(prodG, -183, -8, 'Workforce: 200 workers', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(prodG, -183, 44, '10,000 ÷ 200', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(prodG, -183, 92, '= 50 / worker', { size: 32, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Factory B
  const facB = G(prodG);
  E('rect', { x: 20, y: -116, width: 326, height: 242, rx: 16, fill: 'rgba(16,185,129,0.16)', stroke: '#56D69B', 'stroke-width': 3.5 }, facB);
  T(facB, 183, -78, 'FACTORY B ✓ WINNER', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(facB, 183, -40, 'Total Output: 8,000 shoes', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(facB, 183, -8, 'Workforce: 100 workers', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(facB, 183, 44, '8,000 ÷ 100', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(facB, 183, 92, '= 80 / worker', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(prodG, 0, 174, 'Higher productivity spreads wages across more units → LOWER labour cost per unit!', { size: 17, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });

  /* Bespoke Solar-Panel Productivity Bar Chart */
  const solG = G(d.fg);
  E('rect', { x: -370, y: -225, width: 740, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, solG);
  const solTab = chip(solG, 'WORKED EXAMPLE · SOLAR-PANEL PLANT PRODUCTIVITY', { size: 19, fill: '#047857', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(solTab, 0, -225);
  const sbx0 = -260, sbw = 520;
  T(solG, sbx0, -142, 'BEFORE TRAINING:  1,400 panels ÷ 40 workers', { size: 19, weight: 800, fill: '#CBD5E1', font: FB });
  E('rect', { x: sbx0, y: -128, width: sbw, height: 48, rx: 12, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2 }, solG);
  const solB1 = E('rect', { x: sbx0, y: -128, width: 0, height: 48, rx: 12, fill: '#38BDF8' }, solG);
  T(solG, sbx0 + 18, -96, '35 panels / worker', { size: 22, weight: 800, fill: '#0F172A' });

  T(solG, sbx0, -34, 'AFTER KAIZEN CELLS:  1,575 panels ÷ 35 workers', { size: 19, weight: 800, fill: '#56D69B', font: FB });
  E('rect', { x: sbx0, y: -20, width: sbw, height: 48, rx: 12, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2 }, solG);
  const solB2 = E('rect', { x: sbx0, y: -20, width: 0, height: 48, rx: 12, fill: linGrad('#10B981', '#56D69B', false) }, solG);
  T(solG, sbx0 + 18, 12, '45 panels / worker', { size: 22, weight: 800, fill: '#0F172A' });

  T(solG, 0, 82, 'Percentage rise = ((45 − 35) ÷ 35) × 100 = (10 ÷ 35) × 100', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const solRes = chip(solG, '✓ PRODUCTIVITY JUMP: +28.57% PER WORKER!', { size: 23, fill: 'rgba(16,185,129,0.24)', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(solRes, 0, 152);

  /* Bespoke Lean Production Triad Card */
  const leanG = G(d.fg);
  E('rect', { x: -370, y: -225, width: 740, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.accent, 'stroke-width': 4 }, leanG);
  T(leanG, 0, -182, 'LEAN PRODUCTION (TOYOTA PRODUCTION SYSTEM)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(leanG, 0, -148, 'Eliminates all waste: time · defects · excess motion · unsold stock', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const lCards = [
    { x: -234, col: BUS.emerald, h: 'KAIZEN', b: 'Daily small\nimprovements\nby shop-floor\nworkers' },
    { x: 0, col: BUS.sky, h: 'CELL\nPRODUCTION', b: 'Multi-skilled\nteams owning\ncomplete\nsub-units' },
    { x: 234, col: BUS.gold, h: 'CULTURE\nCHECK', b: 'Needs\ndemocratic\ntrust — killed\nby autocrats!' },
  ];
  lCards.forEach(c => {
    const cg = G(leanG); tr(cg, c.x, 24);
    E('rect', { x: -108, y: -124, width: 216, height: 248, rx: 16, fill: '#112233', stroke: c.col, 'stroke-width': 3 }, cg);
    T(cg, 0, -82, c.h, { size: 20, weight: 800, anchor: 'middle', fill: c.col, lh: 24 });
    T(cg, 0, -12, c.b, { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 26 });
  });

  /* SHOWPIECE 5: Animated Buffer Stock Sawtooth vs Flat JIT Inventory Graph + Port Strike Alert */
  const jitG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.sky, 'stroke-width': 4 }, jitG);
  T(jitG, 0, -190, 'BUFFER STOCK (SAWTOOTH)  vs  JUST-IN-TIME (JIT)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes: x from -310 to +330, y from +130 (0 stock) to -145 (high stock)
  E('line', { x1: -310, y1: 130, x2: 330, y2: 130, stroke: '#94A3B8', 'stroke-width': 3 }, jitG);
  E('line', { x1: -310, y1: -145, x2: -310, y2: 130, stroke: '#94A3B8', 'stroke-width': 3 }, jitG);
  T(jitG, -334, -10, 'Stock', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(jitG, 300, 158, 'Time →', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Sawtooth Buffer Stock curve
  const sawP = E('path', {
    d: 'M-305,-118 L-120,42 L-120,-118 L65,42 L65,-118 L250,42 L250,-118 L325,-52',
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, jitG);
  E('line', { x1: -310, y1: 42, x2: 330, y2: 42, stroke: BUS.gold, 'stroke-width': 2.5, 'stroke-dasharray': '8 6' }, jitG);
  T(jitG, 326, 66, 'BUFFER SAFETY STOCK (warehouse rent & tied-up cash)', { size: 15, weight: 800, anchor: 'end', fill: BUS.gold, font: FB });
  // Flat JIT green line near zero
  const jitLine = E('path', {
    d: 'M-305,118 L325,118',
    fill: 'none', stroke: '#56D69B', 'stroke-width': 6, pathLength: 1, 'stroke-dasharray': '1 1',
  }, jitG);
  T(jitG, 10, 104, 'JUST-IN-TIME (NEAR-ZERO STOCK · FREES WORKING CAPITAL)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  // Port Strike Overlay (pops during jittrap!)
  const strikeBox = G(jitG); tr(strikeBox, 0, -28);
  E('rect', { x: -295, y: -74, width: 590, height: 148, rx: 16, fill: 'rgba(15,23,42,0.95)', stroke: '#FF6B6B', 'stroke-width': 4 }, strikeBox);
  T(strikeBox, 0, -34, '⚠ 48-HOUR PORT STRIKE → LINE HALTS INSTANTLY!', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(strikeBox, 0, 4, '• Zero safety cushion if can lorry or microchip ship is delayed', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(strikeBox, 0, 34, '• Frequent small deliveries LOSE bulk-buying discounts!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('caplab') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('prod') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('solar') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('lean') - 0.05, { set: 'stage', cast: { stake: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('jit') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('jittrap') - 0.05, { set: 'stage', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'shock' } } });

  d.pop(jbfG, at('jbf') + 0.06, end('jbf') + 0.2, 775, 395);
  d.pop(cmpCap, at('caplab') + 0.06, end('caplab') + 0.2, 775, 385);
  d.pop(prodG, at('prod') + 0.06, end('prod') + 0.2, 775, 395);
  d.pop(solG, at('solar') + 0.06, end('solar') + 0.2, 775, 395);
  d.pop(leanG, at('lean') + 0.06, end('lean') + 0.2, 775, 395);
  d.pop(jitG, at('jit') + 0.06, end('jittrap') + 0.3, 775, 395);
  d.shake(at('jittrap') + 0.14, 8);

  return t => {
    d.upd(t);
    if (t >= at('jbf') && t < at('caplab')) {
      op(laneJob, P(t, at('jbf') + 0.12, 0.35, pop));
      op(laneBatch, P(t, mid('jbf', 0.30), 0.35, pop));
      op(laneFlow, P(t, mid('jbf', 0.60), 0.35, pop));
      const isB = Math.floor(t * 0.7) % 2 === 1;
      op(bTrayA, isB ? 0 : 1); op(bTrayB, isB ? 1 : 0);
      setText(bLbl, isB ? 'BATCH B: 80 CINNAMON BUNS' : 'BATCH A: 80 CROISSANTS (RESET →)');
      flowCans.forEach((can, i) => {
        const cx = 86 + (((t * (S.reduce ? 20 : 65) + i * 44) % 264) - 14);
        tr(can, cx, 0);
      });
    }
    if (t >= at('prod') && t < at('solar')) {
      op(facB, P(t, mid('prod', 0.45), 0.35, pop));
    }
    if (t >= at('solar') && t < at('lean')) {
      attr(solB1, 'width', sbw * (35 / 50) * P(t, at('solar') + 0.2, 0.9, easeOut));
      attr(solB2, 'width', sbw * (45 / 50) * P(t, mid('solar', 0.44), 1.0, easeOut));
      op(solRes, P(t, mid('solar', 0.60), 0.35, pop));
    }
    if (t >= at('jit')) {
      attr(sawP, 'stroke-dashoffset', (1 - P(t, at('jit') + 0.1, 1.2, easeOut)).toFixed(4));
      attr(jitLine, 'stroke-dashoffset', (1 - P(t, mid('jit', 0.42), 0.9, easeOut)).toFixed(4));
      const pStr = P(t, at('jittrap') + 0.12, 0.35, pop);
      op(strikeBox, pStr);
    }
  };
});
