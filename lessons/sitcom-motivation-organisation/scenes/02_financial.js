/* Scene 2: Financial rewards & pay maths.
   Bespoke SVG: Animated Financial Rewards Spectrum (Income Security vs Output Push -> Hybrid Sweet Spot)
   + Estate Agency vs 100% Commission Jeweller, all 8 remuneration methods, Sole Trader No-Shares Stamp,
   Priya's Commission Maths (£2,600) and Bakery Overtime Maths (£564). */
scene('financial', S => {
  const { at, end } = S;
  const d = busDirector(S);

  d.add('stage', busStageBg(d.bg));
  d.add('room', busRoom(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* ---- Bespoke SVG: Financial Rewards Spectrum ---- */
  function buildPaySpectrum(parent) {
    const g = G(parent);
    E('rect', { x: -375, y: -215, width: 750, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, g);
    T(g, 0, -172, 'FINANCIAL REWARDS: SECURITY vs DIRECT OUTPUT PUSH', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    // Hybrid sweet spot banner
    const sweet = G(g);
    E('rect', { x: -245, y: -146, width: 490, height: 64, rx: 12, fill: '#0F3326', stroke: BUS.good, 'stroke-width': 3 }, sweet);
    T(sweet, 0, -118, 'GRADE-9 HYBRID SWEET SPOT', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(sweet, 0, -94, 'Base Salary (Maslow Safety) + Commission / Bonus (Drive)', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

    // Spectrum bar
    E('rect', { x: -320, y: -42, width: 640, height: 14, rx: 7, fill: linGrad('#38BDF8', '#22C55E', false) }, g);
    T(g, -320, -54, '\u2190 High Income Security', { size: 16, weight: 800, fill: '#38BDF8' });
    T(g, 320, -54, 'High Output Push \u2192', { size: 16, weight: 800, anchor: 'end', fill: '#56D69B' });

    // Animated pointer sliding to hybrid centre
    const ptr = G(g);
    E('polygon', { points: '0,-24 -13,-4 13,-4', fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, ptr);
    tr(ptr, 0, -24);

    // 4 cards along bottom
    const cols = [
      { x: -255, title: 'Salary + Perks', l1: 'Fixed monthly', l2: 'Risk: coasting', col: '#38BDF8' },
      { x: -85, title: 'Time-Rate', l1: '\u00a3 per hour', l2: 'Protects quality', col: '#14B8A6' },
      { x: 85, title: 'PRP / Profit', l1: 'KPIs & profit %', l2: 'Aligns teams', col: '#F59E0B' },
      { x: 255, title: 'Comm. / Piece', l1: '% sales / unit', l2: 'Variable cost', col: '#22C55E' },
    ];
    cols.forEach(c => {
      E('rect', { x: c.x - 76, y: 12, width: 152, height: 140, rx: 12, fill: '#1E293B', stroke: c.col, 'stroke-width': 2.5 }, g);
      T(g, c.x, 44, c.title, { size: 17, weight: 800, anchor: 'middle', fill: c.col });
      T(g, c.x, 82, c.l1, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
      T(g, c.x, 114, c.l2, { size: 15, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
    });

    T(g, 0, 186, 'Pure 100% commission destroys Maslow safety & triggers rival infighting!', {
      size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB,
    });

    g.set = p => {
      p = clamp(p);
      const px = lerp(290, 0, easeOut(p));
      tr(ptr, px, 0);
      op(sweet, 0.3 + 0.7 * easeOut(clamp((p - 0.25) * 1.6)));
    };
    g.set(1);
    return g;
  }

  const cJewel = busCompare(d.fg,
    { title: 'ESTATE AGENCY', body: '**\u00a320,000 basic** + **2% commission**.\nIncome security + sales motivation working together.', col: BUS.good },
    { title: 'LUXURY JEWELLER', body: '**100% commission** (\u00a30 basic).\nStaff fight over walk-ins; **3 senior jewellers quit!**', col: BUS.bad },
    { w: 740 }
  );

  const specSvg = buildPaySpectrum(d.fg);

  const sBase = busSteps(d.fg, 'CORE PAY METHODS (1\u20133 OF 8)', [
    ['Time-Rate', '\u00a3/hour: protects quality, needs supervision'],
    ['Piece-Rate', '\u00a3/unit: fast speed, risks defects & wear'],
    ['Annual Salary', '12 equal monthly payments: secure, fixed'],
  ], { w: 745, stroke: BUS.sky });

  const cInc = busCompare(d.fg,
    { title: 'COMMISSION', body: '**% of sales revenue**.\nDrives hungry growth, yet risks pushy **misselling** & lost loyalty.', col: BUS.gold },
    { title: 'PRP / BONUS', body: 'Lump sum for hitting **KPI targets**.\nFocuses effort, yet subjective appraisals breed resentment.', col: BUS.violet },
    { w: 740 }
  );

  const sCorp = busSteps(d.fg, 'PROFIT, SHARES & PERKS (6\u20138 OF 8)', [
    ['Profit Share', '% of annual profit (John Lewis Partnership)'],
    ['Share Options', 'Discounted shares: loyalty (Ltd / PLC ONLY)'],
    ['Fringe Perks', 'Non-cash value: healthcare, cars, discounts'],
  ], { w: 745, stroke: BUS.accent });

  const stmpNo = busStamp(d.fg, 'NO SHARES!', '#EF4444');
  const cTrap = busCard(d.fg, '**PAPER 1 LEGAL TRAP & BREAK-EVEN LINK:**\n\u2022 **Sole traders & partnerships** are unincorporated \u2014 **NO shares!**\n\u2022 Only **Ltds & PLCs** can offer employee share ownership\n\u2022 Shifting fixed pay \u2192 **commission (variable cost)** lowers **break-even output**!', {
    w: 735, size: 25, stroke: '#EF4444', boldFill: '#FFE45C',
  });

  const sPriya = busSteps(d.fg, 'PRIYA: SALARY + THRESHOLD COMMISSION', [
    ['Step 1', '\u00a335,000 sales \u2212 \u00a310,000 threshold = **\u00a325,000**'],
    ['Step 2', '4% commission \u00d7 \u00a325,000 = **\u00a31,000**'],
    ['Step 3', '\u00a31,600 basic + \u00a31,000 = **\u00a32,600 gross pay**'],
  ], { w: 745, stroke: BUS.gold });

  const sOt = busSteps(d.fg, 'BAKERY ASSISTANT: TIME-RATE + 1.5\u00d7 OVERTIME', [
    ['Standard', '35 contracted hrs \u00d7 \u00a312 = **\u00a3420**'],
    ['Overtime', '8 hrs (43\u221235) \u00d7 \u00a318 (1.5\u00d7 \u00a312) = **\u00a3144**'],
    ['Total Wage', '\u00a3420 + \u00a3144 = **\u00a3564 gross weekly wage**'],
  ], { w: 745, stroke: BUS.good });

  d.shot(0, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('sec') - 0.05, { set: 'stage', cast: { stake: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('base') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'neutral' } } })
    .shot(at('inc') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'smug' } } })
    .shot(at('corp') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('trap') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('priya') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ot') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.shake(at('trap') + 0.08, 7);

  d.pop(cJewel, at('jewel') + 0.06, end('jewel') + 0.2, 765, 385);
  d.pop(specSvg, at('sec') + 0.06, end('sec') + 0.2, 765, 385);
  d.pop(sBase, at('base') + 0.06, end('base') + 0.2, 765, 385);
  d.pop(cInc, at('inc') + 0.06, end('inc') + 0.2, 765, 385);
  d.pop(sCorp, at('corp') + 0.06, end('corp') + 0.2, 765, 385);
  d.pop(stmpNo, at('trap') + 0.08, end('trap') + 0.2, 765, 195);
  d.pop(cTrap, at('trap') + 0.2, end('trap') + 0.2, 765, 430);
  d.pop(sPriya, at('priya') + 0.06, end('priya') + 0.2, 765, 385);
  d.pop(sOt, at('ot') + 0.06, end('ot') + 0.3, 765, 385);

  return t => {
    d.upd(t);
    if (t >= at('sec') && t < at('base')) {
      specSvg.set(clamp((t - at('sec')) / Math.max(0.1, end('sec') - at('sec') - 0.7)));
    }
    if (t >= at('base') && t < at('inc')) {
      sBase.step(1 + 3 * clamp((t - at('base')) / Math.max(0.1, end('base') - at('base') - 0.8)));
    }
    if (t >= at('corp') && t < at('trap')) {
      sCorp.step(1 + 3 * clamp((t - at('corp')) / Math.max(0.1, end('corp') - at('corp') - 0.8)));
    }
    if (t >= at('trap') && t < at('priya')) {
      stmpNo.set(P(t, at('trap') + 0.08, 0.35, linear));
    }
    if (t >= at('priya') && t < at('ot')) {
      sPriya.step(1 + 3 * clamp((t - at('priya')) / Math.max(0.1, end('priya') - at('priya') - 0.8)));
    }
    if (t >= at('ot')) {
      sOt.step(1 + 3 * clamp((t - at('ot')) / Math.max(0.1, end('ot') - at('ot') - 0.8)));
    }
  };
});
