/* Scene 0: Cold open (no card). Room B4: Kai fires three textbook misconceptions in one breath ->
   Ms Ng stamps 0/9 AO2 Context -> Margin, Stakeholder & Break-Even confessional intros ->
   Title card MARGIN CALLERS Episode 2: Too SPICED to Handle. */
scene('cold', S => {
  const { at, end } = S;
  const d = busDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 27, fill: 'rgba(15,23,42,0.94)', stroke: o.stroke || BUS.gold, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', busRoom(d.bg));
  d.add('title', busTitle(d.bg, 'Episode 2: Too SPICED to Handle'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  const cLoc = pill('Room B4 · Singapore · Edexcel 4BS1 Business', { stroke: BUS.accent });
  const cKai = busCard(d.fg,
    '**Kai\'s Mock Pitch (3 Instant Blunders):**\n1. "Cornwall Cider ships to France = **MNC**!"\n2. "Strong pound = **exports cheaper**!"\n3. "Import quotas = **extra tax revenue**!"',
    { w: 700, size: 28, tab: 'MOCK DRAFT', tabCol: '#B45309', stroke: BUS.gold, boldFill: '#FCA5A5' });
  const stmp = busStamp(d.fg, '3 MISCONCEPTIONS!', '#EF4444');
  const cNg = busCard(d.fg,
    '**0 / 9 — ZERO AO2 CONTEXT**\nNever drop generic or reversed definitions — apply every point to the **named case-study firm**!',
    { w: 600, size: 27, tab: 'MS NG RULE', tabCol: '#DC2626', stroke: BUS.bad, boldFill: '#FFE45C' });
  const cMargin = busCard(d.fg,
    '**External Shocks Hit Margins Overnight:**\nExchange rates, central-bank interest rates & corporation tax can **double** or **wipe out** profit!',
    { w: 690, size: 29, tab: 'PROFIT WATCH', tabCol: '#047857', stroke: BUS.accent, boldFill: '#56D69B' });
  const cStake = busCard(d.fg,
    '**One Policy, Conflicting Stakeholders:**\nShopper cheers cheap imports · Local SME protests foreign MNC · Activist launches a **boycott**!',
    { w: 690, size: 29, tab: 'STAKEHOLDER SHIFT', tabCol: '#6D28D9', stroke: BUS.violet, boldFill: '#FFE45C' });
  const cChart = busCard(d.fg,
    '**Location Locks In Fixed Costs:**\nSigning a **£96,000** city-centre lease drags up your monthly fixed floor and **break-even output**!',
    { w: 690, size: 29, tab: 'BREAK-EVEN SHIELD', tabCol: '#B45309', stroke: BUS.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 310] })
    .shot(at('kai1') - 0.05, { set: 'room', cast: { kai: { x: 210, y: 495, s: 0.96, mood: 'smug' } } })
    .shot(at('ng1') - 0.05, { set: 'room', cast: { ms_ng: { x: 210, y: 490, s: 0.96, mood: 'deadpan' }, kai: { x: 1015, y: 505, s: 0.85, mood: 'shock' } } })
    .shot(at('margin1') - 0.05, { conf: 'margin', cast: { margin: { x: 260, y: 435, s: 1.02, mood: 'annoyed' } } })
    .shot(at('stake1') - 0.05, { conf: 'stake', cast: { stake: { x: 260, y: 435, s: 1.02, mood: 'happy' } } })
    .shot(at('chart1') - 0.05, { conf: 'chart', cast: { chart: { x: 260, y: 435, s: 1.02, mood: 'smug' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      kai: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      ms_ng: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      margin: { x: 600, y: 635, s: 0.42, mood: 'happy' },
      stake: { x: 800, y: 635, s: 0.42, mood: 'smug' },
      chart: { x: 1000, y: 635, s: 0.42, mood: 'happy' },
    } });

  d.lower('kai', at('kai1') + 0.1, 2.8);
  d.lower('ms_ng', at('ng1') + 0.1, 2.8);
  d.lower('margin', at('margin1') + 0.1, 2.8);
  d.lower('stake', at('stake1') + 0.1, 2.8);
  d.lower('chart', at('chart1') + 0.1, 2.8);
  d.shake(at('ng1') + 0.08, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.3, 600, 560);
  d.pop(cKai, at('kai1') + 0.08, end('kai1') + 0.2, 765, 355);
  d.pop(stmp, at('ng1') + 0.12, end('ng1') + 0.2, 610, 158);
  d.pop(cNg, at('ng1') + 0.25, end('ng1') + 0.2, 610, 425);
  d.pop(cMargin, at('margin1') + 0.08, end('margin1') + 0.2, 775, 355);
  d.pop(cStake, at('stake1') + 0.08, end('stake1') + 0.2, 775, 355);
  d.pop(cChart, at('chart1') + 0.08, end('chart1') + 0.25, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('ng1') + 0.12 && t < end('ng1') + 0.18) stmp.set(P(t, at('ng1') + 0.12, 0.35, linear));
  };
});
