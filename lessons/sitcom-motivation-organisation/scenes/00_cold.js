/* Scene 0: Cold open (no card). Room B4: Kai's People overhaul blunder (trolley sweeping as enrichment,
   sole-trader shares, delegating blame) -> Ms Ng stamps SYLLABUS DISASTER -> Margin, Stakeholder &
   Break-Even stage an intervention -> Title card MARGIN CALLERS Episode 4: The Delegation Dodge. */
scene('cold', S => {
  const { at, end } = S;
  const d = busDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, {
      size: o.size || 26, fill: o.fill || 'rgba(15,23,42,0.94)',
      stroke: o.stroke || BUS.gold, sw: 3, color: o.color || '#FFFFFF',
    });
  };

  d.add('room', busRoom(d.bg));
  d.add('title', busTitle(d.bg, 'Episode 4: The Delegation Dodge'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  const cLoc = pill('Room B4 \u00b7 Singapore \u00b7 Edexcel 4BS1 Topics 2.4\u20132.5', { stroke: BUS.accent });
  const cKai1 = busCard(d.fg, '**KAI\u2019S "GENIUS" PEOPLE OVERHAUL:**\n\u2022 "Enriched" cashiers with **trolley sweeping**\n\u2022 Offered **employee shares** in a sole trader\n\u2022 Delegated stock orders so **empty shelves aren\u2019t my fault!**', {
    w: 720, size: 27, stroke: BUS.sky, tab: 'MOCK PLAN', tabCol: '#0284C7', boldFill: '#FFE45C',
  });
  const stmp = busStamp(d.fg, 'SYLLABUS DISASTER', '#EF4444');
  const cNg1 = busCard(d.fg, '**3 ERRORS IN 10 SECONDS:**\n\u2717  Trolley sweeping = **job enlargement**, not enrichment\n\u2717  Sole traders are unincorporated (**NO shares**)\n\u2717  **Delegation** NEVER passes away responsibility!', {
    w: 700, size: 26, stroke: '#EF4444', boldFill: '#FCA5A5',
  });
  const cKai2 = busCard(d.fg, '**+15% PAY + AIR-CON \u2192 STILL YAWNING?!**\nWhy didn\u2019t higher wages spark extra enthusiasm?', {
    w: 690, size: 29, stroke: BUS.gold, boldFill: '#FFE45C',
  });
  const cMar1 = busCard(d.fg, '**EDEXCEL 4BS1 TOPICS 2.4\u20132.5:**\nPeople psychology links directly to **labour productivity**, **turnover**, **unit costs**, and **profit margins**!', {
    w: 710, size: 28, stroke: BUS.accent, tab: 'MARGIN CHECK', tabCol: '#047857', boldFill: '#56D69B',
  });
  const cStk1 = busCard(d.fg, '**DUAL STAKEHOLDER BACKLASH:**\n\u2022 **Cashier:** "Sweeping trolleys? I quit!"\n\u2022 **Customer:** "Hello?! Nobody is left on Till 1!"', {
    w: 700, size: 28, stroke: BUS.violet, tab: 'CONFLICT', tabCol: '#6D28D9', boldFill: '#FFE45C',
  });
  const cCht1 = busCard(d.fg, '**PEOPLE INTERVENTION ROADMAP:**\nTaylor \u00b7 Maslow \u00b7 Herzberg \u00b7 Financial & Non-Financial Rewards \u00b7 Hierarchies \u00b7 **Delegation** \u00b7 Centralisation & Leadership', {
    w: 720, size: 27, stroke: BUS.gold, tab: '4BS1 ROADMAP', tabCol: '#B45309', boldFill: '#56D69B',
  });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('kai1') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'smug' } } })
    .shot(at('ng1') - 0.05, { set: 'room', cast: { ms_ng: { x: 200, y: 495, s: 0.96, mood: 'deadpan' }, kai: { x: 1030, y: 515, s: 0.82, mood: 'shock' } } })
    .shot(at('kai2') - 0.05, { conf: 'kai', cast: { kai: { x: 255, y: 445, s: 1.06, mood: 'shock' } } })
    .shot(at('mar1') - 0.05, { conf: 'margin', cast: { margin: { x: 255, y: 435, s: 1.02, mood: 'deadpan' } } })
    .shot(at('stk1') - 0.05, { conf: 'stake', cast: { stake: { x: 255, y: 435, s: 1.02, mood: 'annoyed' } } })
    .shot(at('cht1') - 0.05, { conf: 'chart', cast: { chart: { x: 255, y: 435, s: 1.02, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      kai: { x: 200, y: 630, s: 0.44, mood: 'happy' },
      ms_ng: { x: 400, y: 630, s: 0.44, mood: 'deadpan' },
      margin: { x: 600, y: 630, s: 0.42, mood: 'happy' },
      stake: { x: 800, y: 630, s: 0.42, mood: 'smug' },
      chart: { x: 1000, y: 630, s: 0.42, mood: 'happy' },
    } });

  d.lower('kai', at('kai1') + 0.1, 2.8);
  d.lower('ms_ng', at('ng1') + 0.1, 2.8);
  d.lower('margin', at('mar1') + 0.1, 2.8);
  d.lower('stake', at('stk1') + 0.1, 2.8);
  d.lower('chart', at('cht1') + 0.1, 2.8);
  d.shake(at('ng1') + 0.08, 8);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.3, 600, 560);
  d.pop(cKai1, at('kai1') + 0.08, end('kai1') + 0.2, 765, 365);
  d.pop(stmp, at('ng1') + 0.1, end('ng1') + 0.2, 620, 178);
  d.pop(cNg1, at('ng1') + 0.28, end('ng1') + 0.2, 620, 440);
  d.pop(cKai2, at('kai2') + 0.08, end('kai2') + 0.2, 775, 375);
  d.pop(cMar1, at('mar1') + 0.08, end('mar1') + 0.2, 775, 375);
  d.pop(cStk1, at('stk1') + 0.08, end('stk1') + 0.2, 775, 375);
  d.pop(cCht1, at('cht1') + 0.08, end('cht1') + 0.25, 775, 375);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('ng1') && t < at('kai2')) stmp.set(P(t, at('ng1') + 0.1, 0.35, linear));
  };
});
