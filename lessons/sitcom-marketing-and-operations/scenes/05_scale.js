/* Scene 5: Economies & diseconomies of scale and Quality Management (QC vs QA/TQM).
   SHOWPIECE 6: Animated Average Unit Cost U-Curve (Economies vs Diseconomies + Y-axis warning) ->
   Kayak Factory Dual-Metric Proof (£54 -> £43 while Total Cost rises £216k -> £516k!) ->
   6 Internal Economies (Really Fun Monkeys Play Tennis Monthly) + External Clusters ->
   3 C's Diseconomies + Paper 1 Sole Trader Counter -> SHOWPIECE 7: Animated QC End-Gate vs QA Multi-Stage Conveyor ->
   TQM Zero-Defect Culture & JIT Link -> 4BS1 Outline & AJIM Checklist. */
scene('scale', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* SHOWPIECE 6: Animated Average Unit Cost U-Curve */
  const uG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, uG);
  T(uG, 0, -190, 'ECONOMIES & DISECONOMIES OF SCALE (U-CURVE)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes: x from -285 to +330, y from +135 (bottom) to -140 (top)
  E('line', { x1: -285, y1: 135, x2: 330, y2: 135, stroke: '#94A3B8', 'stroke-width': 3 }, uG);
  E('line', { x1: -285, y1: -140, x2: -285, y2: 135, stroke: '#94A3B8', 'stroke-width': 3 }, uG);
  const yLbl = T(uG, -330, -2, 'Avg Unit\nCost (£)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 21 });
  T(uG, 25, 165, 'Scale of Output (Units per Year) →', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Smooth U-curve: starts high left (-265, -112), trough at (22, 69), rises right (315, -92)
  const uCurve = E('path', {
    d: 'M-265,-112 Q20,235 315,-92',
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, uG);
  // Minimum Efficient Scale dot at quadratic Bezier midpoint t=0.5: x=22.5, y=66.5
  const mesG = G(uG);
  E('line', { x1: 22, y1: 67, x2: 22, y2: 135, stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, mesG);
  E('circle', { cx: 22, cy: 67, r: 9, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, mesG);
  T(mesG, 22, 16, 'Minimum Efficient Scale (£0.65)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  E('line', { x1: 22, y1: 24, x2: 22, y2: 54, stroke: '#56D69B', 'stroke-width': 2, opacity: 0.7 }, mesG);
  // Left & right zone labels safely inside the open U bowl
  const econLbl = G(uG);
  T(econLbl, -84, -114, 'ECONOMIES OF SCALE', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(econLbl, -84, -90, '£1.40 → £0.65 / loaf ↓', { size: 15, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  const disLbl = G(uG);
  T(disLbl, 128, -114, 'DISECONOMIES OF SCALE', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(disLbl, 128, -90, '£0.65 → £0.92 / loaf ↑', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const axisWarn = chip(uG, '⚠ ALWAYS WRITE "AVERAGE COST PER UNIT" — NEVER "TOTAL COST"!', { size: 17, fill: 'rgba(239,68,68,0.28)', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(axisWarn, 0, 200);

  /* Bespoke Kayak Factory Dual-Metric Proof */
  const kayG = G(d.fg);
  E('rect', { x: -370, y: -225, width: 740, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.emerald, 'stroke-width': 4 }, kayG);
  const kTab = chip(kayG, 'WORKED EXAMPLE · KAYAK FACTORY SCALE PROOF', { size: 19, fill: '#047857', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(kTab, 0, -225);
  // Left box: 4,000 units
  E('rect', { x: -346, y: -158, width: 326, height: 274, rx: 16, fill: '#112233', stroke: BUS.sky, 'stroke-width': 3 }, kayG);
  T(kayG, -183, -122, 'BEFORE: 4,000 KAYAKS', { size: 20, weight: 800, anchor: 'middle', fill: BUS.sky });
  T(kayG, -183, -84, 'Fixed Costs: £36,000', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(kayG, -183, -54, 'Variable: £45 × 4,000 = £180k', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(kayG, -183, -12, 'Total Cost = £216,000', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(kayG, -183, 30, '£216,000 ÷ 4,000 =', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(kayG, -183, 82, '£54.00 / kayak', { size: 32, weight: 800, anchor: 'middle', fill: BUS.sky });
  // Right box: 12,000 units
  const kayR = G(kayG);
  E('rect', { x: 20, y: -158, width: 326, height: 274, rx: 16, fill: 'rgba(16,185,129,0.14)', stroke: '#56D69B', 'stroke-width': 3.5 }, kayR);
  T(kayR, 183, -122, 'AFTER: 12,000 KAYAKS', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(kayR, 183, -84, 'Fixed Costs: £60,000', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(kayR, 183, -54, 'Variable: £38 × 12,000 = £456k', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(kayR, 183, -12, 'Total Cost = £516,000 ↑', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(kayR, 183, 30, '£516,000 ÷ 12,000 =', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(kayR, 183, 82, '£43.00 / kayak ↓', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const kayRes = chip(kayG, 'TOTAL COST ROSE (+£300k), YET UNIT COST FELL BY £11.00!', { size: 19, fill: 'rgba(245,183,49,0.22)', stroke: BUS.gold, sw: 2.5, color: '#FFE45C' });
  tr(kayRes, 0, 170);

  /* Bespoke 6 Internal Economies + External Clusters */
  const ieG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.sky, 'stroke-width': 4 }, ieG);
  T(ieG, 0, -190, '6 INTERNAL ECONOMIES: "REALLY FUN MONKEYS PLAY TENNIS MONTHLY"', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ecos = [
    ['R', 'Risk-Bearing', 'Diversify goods & markets'],
    ['F', 'Financial', 'Lower bank loan interest'],
    ['M', 'Managerial', 'Hire specialist directors'],
    ['P', 'Purchasing', 'Bulk-buying discounts'],
    ['T', 'Technical', 'Flow robotics & shared R&D'],
    ['M', 'Marketing', '£2m ad: £2 vs £20/unit'],
  ];
  const ecoEls = ecos.map(([l, h, b], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const cx = -236 + col * 236, cy = -94 + row * 124;
    const eg = G(ieG); tr(eg, cx, cy);
    E('rect', { x: -110, y: -52, width: 220, height: 104, rx: 12, fill: '#112233', stroke: BUS.emerald, 'stroke-width': 2.5 }, eg);
    T(eg, 0, -14, `${l} · ${h}`, { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(eg, 0, 22, b, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return eg;
  });
  const extBar = G(ieG); tr(extBar, 0, 168);
  E('rect', { x: -346, y: -38, width: 692, height: 76, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: BUS.sky, 'stroke-width': 2.5 }, extBar);
  T(extBar, 0, -8, 'EXTERNAL ECONOMIES (WHOLE INDUSTRY CLUSTER GROWS)', { size: 18, weight: 800, anchor: 'middle', fill: BUS.sky });
  T(extBar, 0, 20, 'Local suppliers · Uni courses · Transport (Silicon Valley · Motorsport Valley)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* Bespoke 3 C's Diseconomies + Paper 1 Sole Trader Strategy */
  const disG = G(d.fg);
  E('rect', { x: -370, y: -225, width: 740, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.bad, 'stroke-width': 4 }, disG);
  T(disG, 0, -182, "DISECONOMIES OF SCALE: THE 3 C's", { size: 24, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const c3 = [
    { x: -234, h: '1. COMMUNICATION', b: 'Tall hierarchies\ndistort messages\nacross sites' },
    { x: 0, h: '2. COORDINATION', b: 'Sprawling teams\nduplicate tasks &\nclash on goals' },
    { x: 234, h: '3. COG-IN-MACHINE', b: 'Worker alienation\nlifts absence &\nerror rates' },
  ];
  c3.forEach(c => {
    const cg = G(disG); tr(cg, c.x, -42);
    E('rect', { x: -108, y: -96, width: 216, height: 192, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, cg);
    T(cg, 0, -56, c.h, { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(cg, 0, -12, c.b, { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 26 });
  });
  const smBar = G(disG); tr(smBar, 0, 146);
  E('rect', { x: -342, y: -50, width: 684, height: 100, rx: 14, fill: 'rgba(16,185,129,0.18)', stroke: '#56D69B', 'stroke-width': 3 }, smBar);
  T(smBar, 0, -12, 'HOW SMALL PAPER 1 FIRMS BEAT GIANT SUPERMARKETS:', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(smBar, 0, 22, 'Niche specialisation  ·  Personal bespoke service  ·  Artisan quality!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* SHOWPIECE 7: Animated Quality Control (End-Gate) vs Quality Assurance (Every-Stage Gates) Conveyor */
  const qG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.accent, 'stroke-width': 4 }, qG);
  T(qG, 0, -190, 'QUALITY CONTROL (END)  vs  QUALITY ASSURANCE (EVERY STAGE)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top lane: QUALITY CONTROL (End-of-line inspector)
  E('rect', { x: -352, y: -158, width: 704, height: 158, rx: 14, fill: 'rgba(239,68,68,0.10)', stroke: BUS.bad, 'stroke-width': 3 }, qG);
  T(qG, -334, -124, 'QUALITY CONTROL (QC) — "Catch at the End"', { size: 19, weight: 800, fill: '#FF6B6B' });
  E('rect', { x: -332, y: -56, width: 520, height: 18, rx: 9, fill: '#334155' }, qG);
  // Moving items along QC belt (red faulty item reaches the end before caught!)
  const qcItems = [];
  for (let i = 0; i < 4; i++) {
    const it = G(qG);
    const bad = i % 2 === 1;
    E('rect', { x: -16, y: -28, width: 32, height: 28, rx: 6, fill: bad ? '#EF4444' : '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, it);
    T(it, 0, -9, bad ? '✗' : '✓', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    qcItems.push(it);
  }
  // End-of-line Inspector Gate + Scrap Bin
  E('rect', { x: 194, y: -116, width: 144, height: 84, rx: 12, fill: 'rgba(239,68,68,0.28)', stroke: '#FF6B6B', 'stroke-width': 3 }, qG);
  T(qG, 266, -80, 'END INSPECTOR', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(qG, 266, -54, 'Scrap wasted!', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(qG, -334, -12, 'Faults travel whole line → scrap wasted · "Inspector\'s job"', { size: 15, weight: 700, fill: '#FCA5A5', font: FB });

  // Bottom lane: QUALITY ASSURANCE (Multi-stage gates)
  E('rect', { x: -352, y: 20, width: 704, height: 178, rx: 14, fill: 'rgba(16,185,129,0.12)', stroke: '#56D69B', 'stroke-width': 3 }, qG);
  T(qG, -334, 54, 'QUALITY ASSURANCE (QA) — "All Along the Line"', { size: 19, weight: 800, fill: '#56D69B' });
  E('rect', { x: -332, y: 126, width: 664, height: 18, rx: 9, fill: '#334155' }, qG);
  // 3 glowing green stage inspection gates with scan beams above the belt
  [-210, 0, 210].forEach((gx, idx) => {
    E('rect', { x: gx - 58, y: 66, width: 116, height: 34, rx: 8, fill: 'rgba(16,185,129,0.28)', stroke: '#56D69B', 'stroke-width': 2.5 }, qG);
    T(qG, gx, 89, `STAGE ${idx + 1} ✓`, { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
    E('line', { x1: gx, y1: 100, x2: gx, y2: 126, stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '4 3', opacity: 0.75 }, qG);
  });
  const qaItems = [];
  for (let i = 0; i < 4; i++) {
    const it = G(qG);
    E('rect', { x: -14, y: -24, width: 28, height: 24, rx: 6, fill: '#10B981', stroke: '#A7F3D0', 'stroke-width': 2 }, it);
    T(it, 0, -7, '✓', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    qaItems.push(it);
  }
  T(qG, -334, 176, 'Workers self-check at EVERY stage → prevents defects at source · zero rework!', { size: 16, weight: 700, fill: '#A7F3D0', font: FB });

  const cTqm = busCard(d.fg, '**TOTAL QUALITY MANAGEMENT (TQM) — ZERO-DEFECT CULTURE:**\n• Every worker treats the next stage as an **internal customer** (Toyota **Jidoka** Andon cord)\n• **Defect Rate (%) = (Defective Units ÷ Total Units) × 100 → 0%**\n• **Exam Link:** **JIT needs TQM** (zero spares!) + **staff training & buy-in**!', {
    w: 730, size: 24, tab: 'TQM & JIT LINK', tabCol: '#047857', stroke: BUS.emerald, boldFill: '#FFE45C',
  });

  const ajimBoard = busSteps(d.fg, 'EDEXCEL 4BS1 EXAM FRAMEWORK', [
    ['OUTLINE (2m)', '1 valid point + 1 AO2 case-study context mark!'],
    ['A · ANSWER', 'Clear recommendation upfront (9m / 12m)'],
    ['J · JUSTIFY', 'Two contextual chains weighing pros & cons'],
    ['I · DEPENDS', 'PED · rivals · supplier reliability · staff · budget'],
    ['M · MOST IMP', 'Decisive single factor settling the verdict'],
  ], { w: 740, stroke: BUS.gold });

  d.shot(0, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('kayak') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('intext') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('disecon') - 0.05, { set: 'stage', cast: { stake: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('qcqa') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('tqm') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('ajim') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'happy' } } });

  d.pop(uG, at('curve') + 0.06, end('curve') + 0.2, 775, 395);
  d.pop(kayG, at('kayak') + 0.06, end('kayak') + 0.2, 775, 395);
  d.pop(ieG, at('intext') + 0.06, end('intext') + 0.2, 775, 395);
  d.pop(disG, at('disecon') + 0.06, end('disecon') + 0.2, 775, 395);
  d.pop(qG, at('qcqa') + 0.06, end('qcqa') + 0.2, 775, 395);
  d.pop(cTqm, at('tqm') + 0.08, end('tqm') + 0.2, 770, 385);
  d.pop(ajimBoard, at('ajim') + 0.06, end('ajim') + 0.3, 775, 395);

  return t => {
    d.upd(t);
    if (t >= at('curve') && t < at('kayak')) {
      const pU = P(t, at('curve') + 0.15, 2.0, easeOut);
      attr(uCurve, 'stroke-dashoffset', (1 - pU).toFixed(4));
      op(econLbl, P(t, mid('curve', 0.18), 0.35, pop));
      op(mesG, P(t, mid('curve', 0.35), 0.35, pop));
      op(disLbl, P(t, mid('curve', 0.55), 0.35, pop));
      op(axisWarn, P(t, mid('curve', 0.60), 0.35, pop));
      yLbl.style.opacity = (0.72 + 0.28 * wave(t, 0.9)).toFixed(3);
    }
    if (t >= at('kayak') && t < at('intext')) {
      op(kayR, P(t, mid('kayak', 0.40), 0.38, pop));
      op(kayRes, P(t, mid('kayak', 0.60), 0.35, pop));
    }
    if (t >= at('intext') && t < at('disecon')) {
      ecoEls.forEach((el, i) => op(el, P(t, at('intext') + 0.2 + i * 0.45, 0.32, pop)));
      op(extBar, P(t, mid('intext', 0.60), 0.35, pop));
    }
    if (t >= at('disecon') && t < at('qcqa')) {
      op(smBar, P(t, mid('disecon', 0.60), 0.35, pop));
    }
    if (t >= at('qcqa') && t < at('tqm')) {
      const sp = S.reduce ? 25 : 85;
      qcItems.forEach((it, i) => {
        const x = -316 + ((t * sp + i * 125) % 490);
        tr(it, x, -56);
      });
      qaItems.forEach((it, i) => {
        const x = -316 + ((t * sp + i * 160) % 630);
        tr(it, x, 126);
      });
    }
    if (t >= at('ajim')) ajimBoard.step(1 + clamp((t - at('ajim')) / Math.max(0.1, end('ajim') - at('ajim') - 0.5)) * 4.5);
  };
});
