/* Scene 3: Fixed, variable & total costs, revenue and profit.
   Gelato kiosk Nov vs July economies of scale -> Cost classification (FC, VC, Semi-variable) ->
   Animated Cost-Behaviour Graph (FC flat, VC from origin, TC starting at £FC!) ->
   Revenue vs Profit formulas -> Worked Example (Candle Workshop) -> Monthly-vs-Annual time-period trap. */
scene('costs', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('chart');

  /* Beat 1: Gelato kiosk Nov vs July */
  const cmpGelato = busCompare(d.fg,
    { title: 'NOV · 1,000 SCOOPS', col: BUS.bad, body: 'Fixed Costs: **£2,400/mo**\nFixed/scoop: £2,400 ÷ 1,000 = **£2.40**\nVariable/scoop: **+£0.80**\nAvg Cost: **£3.20 / scoop**' },
    { title: 'JULY · 6,000 SCOOPS', col: BUS.good, body: 'Fixed Costs: still **£2,400/mo**!\nFixed/scoop: £2,400 ÷ 6,000 = **£0.40**\nVariable/scoop: **+£0.80**\nAvg Cost: **£1.20** (Economies of scale!)' },
    { w: 740 }
  );

  /* Beat 2: Three Cost Types */
  const stepsTypes = busSteps(d.fg, 'CLASSIFYING BUSINESS COSTS (4BS1)', [
    ['FIXED (FC)', 'Constant even at 0 output: **rent, salaries, insurance**'],
    ['VARIABLE (VC)', '**VC/unit × Output**: materials, packaging, piece-rate'],
    ['SEMI-VAR.', 'Fixed standing fee + usage: **electricity, phone**'],
  ], { w: 740, stroke: BUS.accent });

  /* Beat 3: Animated Cost-Behaviour Graph */
  const grG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: BUS.gold, 'stroke-width': 4 }, grG);
  T(grG, 0, -190, 'COST BEHAVIOUR GRAPH: FC, VC & TC = FC + VC', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes: origin (-255, 132), y-top (-145), x-right (275)
  E('line', { x1: -255, y1: -145, x2: -255, y2: 132, stroke: '#94A3B8', 'stroke-width': 3.5 }, grG);
  E('line', { x1: -255, y1: 132, x2: 275, y2: 132, stroke: '#94A3B8', 'stroke-width': 3.5 }, grG);
  T(grG, 10, 166, 'Output (Units Produced)', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(grG, -315, -6, 'Costs (£)', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(grG, -268, 138, '£0', { size: 18, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  T(grG, -268, 46, '£FC', { size: 18, weight: 800, anchor: 'end', fill: BUS.gold });

  // FC line: flat dashed at y = 40
  const lnFC = E('line', { x1: -255, y1: 40, x2: -255, y2: 40, stroke: BUS.gold, 'stroke-width': 5, 'stroke-dasharray': '10 6' }, grG);
  const lbFC = T(grG, 240, 30, 'FC (Flat)', { size: 20, weight: 800, anchor: 'end', fill: BUS.gold });

  // VC line: from (-255, 132) to (235, -28)
  const lnVC = E('line', { x1: -255, y1: 132, x2: -255, y2: 132, stroke: BUS.teal, 'stroke-width': 5 }, grG);
  const lbVC = T(grG, 245, -22, 'VC', { size: 20, weight: 800, fill: BUS.teal });

  // TC line: parallel from (-255, 40) to (235, -120)
  const lnTC = E('line', { x1: -255, y1: 40, x2: -255, y2: 40, stroke: '#FF6B6B', 'stroke-width': 6 }, grG);
  const lbTC = T(grG, 245, -114, 'TC = FC + VC', { size: 20, weight: 800, fill: '#FF6B6B' });

  const dotFC = E('circle', { cx: -255, cy: 40, r: 10, fill: '#FF6B6B', stroke: '#FFE45C', 'stroke-width': 3 }, grG);
  const ruleChip = chip(grG, 'AT OUTPUT = 0: TC STARTS AT £FC — NEVER AT £0!', { size: 19, fill: 'rgba(239,68,68,0.28)', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(ruleChip, 10, 202);

  /* Beat 4: Total Revenue, Average Cost & Profit */
  const revG = busSteps(d.fg, 'REVENUE, AVERAGE COST & PROFIT', [
    ['REVENUE (TR)', '**Selling Price × Quantity** (turnover — NEVER profit!)'],
    ['AVG COST', '**Total Costs ÷ Output** (falls as fixed costs spread)'],
    ['PROFIT / LOSS', '**Total Revenue − Total Costs** (surplus or deficit)'],
  ], { w: 740, stroke: BUS.sky });

  /* Beat 5: Worked Example — Candle Workshop */
  const candG = G(d.fg);
  E('rect', { x: -375, y: -226, width: 750, height: 452, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.emerald, 'stroke-width': 4 }, candG);
  const cTab = chip(candG, 'CANDLE WORKSHOP · 800 CANDLES (FC £3,600 · VC £4.50 · SP £12)', { size: 17, fill: '#047857', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(cTab, 0, -226);
  const cRows = [
    ['Total VC', '800 × £4.50  =  £3,600', BUS.teal],
    ['Total Costs', '£3,600 (FC) + £3,600 (VC)  =  £7,200', '#FF6B6B'],
    ['Average Cost', '£7,200 ÷ 800 candles  =  £9.00 / candle', BUS.gold],
    ['Total Revenue', '800 × £12.00  =  £9,600', BUS.sky],
    ['Monthly Profit', '£9,600 − £7,200  =  £2,400 PROFIT!', '#56D69B'],
  ];
  const cEls = cRows.map(([k, v, col], i) => {
    const rg = G(candG), y = -148 + i * 74;
    tr(rg, 0, y);
    E('rect', { x: -346, y: -26, width: 692, height: 58, rx: 12, fill: '#112233', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -328, 10, k, { size: 20, weight: 800, fill: col });
    T(rg, -138, 10, v, { size: 20, weight: 800, fill: '#FFFFFF', font: FB });
    return rg;
  });

  /* Beat 6: Time-Period Trap */
  const cPeriod = busCard(d.fg, '**CLASSIC 4BS1 TIME-PERIOD TRAP:**\n• Rent given **per month** (£2,000/mo), output given **per year**?\n• Multiply monthly Fixed Costs by **12** first: **£24,000/year**!', {
    w: 710, size: 27, tab: 'TIME UNITS CHECK', tabCol: '#B91C1C', stroke: '#FF6B6B', boldFill: '#FFE45C',
  });
  const stmpPer = busStamp(d.fg, 'MULTIPLY × 12!', '#EF4444');

  d.shot(0, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('types') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('graph') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('revprof') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('candle') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('period') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'annoyed' } } });

  d.pop(cmpGelato, at('gelato') + 0.06, end('gelato') + 0.2, 775, 385);
  d.pop(stepsTypes, at('types') + 0.06, end('types') + 0.2, 775, 385);
  d.pop(grG, at('graph') + 0.06, end('graph') + 0.2, 775, 395);
  d.pop(revG, at('revprof') + 0.06, end('revprof') + 0.2, 775, 385);
  d.pop(candG, at('candle') + 0.06, end('candle') + 0.2, 775, 398);
  d.pop(cPeriod, at('period') + 0.08, end('period') + 0.25, 770, 460);
  d.pop(stmpPer, at('period') + 0.14, end('period') + 0.25, 770, 210);
  d.shake(at('period') + 0.16, 7);

  return t => {
    d.upd(t);
    if (t >= at('types') && t < at('graph')) {
      const p = clamp((t - at('types')) / Math.max(0.1, end('types') - at('types')));
      stepsTypes.step(1 + p * 3.2);
    }
    if (t >= at('graph') && t < at('revprof')) {
      const pFC = P(t, at('graph') + 0.25, 0.7, easeOut);
      const pVC = P(t, mid('graph', 0.26), 0.7, easeOut);
      const pTC = P(t, mid('graph', 0.48), 0.8, easeOut);
      attr(lnFC, 'x2', lerp(-255, 235, pFC)); op(lbFC, pFC);
      attr(lnVC, 'x2', lerp(-255, 235, pVC)); attr(lnVC, 'y2', lerp(132, -28, pVC)); op(lbVC, pVC);
      attr(lnTC, 'x2', lerp(-255, 235, pTC)); attr(lnTC, 'y2', lerp(40, -120, pTC)); op(lbTC, pTC);
      const pDot = P(t, mid('graph', 0.54), 0.35, pop);
      op(dotFC, pDot); tr(dotFC, 0, 0, 1); attr(dotFC, 'r', 9 + 3 * wave(t, 0.8));
      op(ruleChip, pDot);
    }
    if (t >= at('revprof') && t < at('candle')) {
      const p = clamp((t - at('revprof')) / Math.max(0.1, end('revprof') - at('revprof')));
      revG.step(1 + p * 3.2);
    }
    if (t >= at('candle') && t < at('period')) {
      cEls.forEach((el, i) => op(el, P(t, at('candle') + 0.2 + i * 1.4, 0.35, pop)));
    }
    if (t >= at('period')) stmpPer.set(P(t, at('period') + 0.14, 0.35, linear));
  };
});
