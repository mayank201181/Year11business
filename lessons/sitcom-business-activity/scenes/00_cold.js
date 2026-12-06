/* Scene 0: Cold open (no card). Room B4 Enterprise Studio: Kai pitches floating his 4-staff matcha stall as a PLC ->
   Ms Ng stamps Paper 1 (<50 staff) and circles the two 4BS1 clues -> Margin, Stakeholder & Break-Even jump in ->
   Title card: MARGIN CALLERS Episode 1: Unlimited Trouble. */
scene('cold', S => {
  const { at, end } = S;
  const d = busDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(15,23,42,0.94)', stroke: o.stroke || BUS.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', busRoom(d.bg));
  d.add('title', busTitle(d.bg, 'Episode 1: Unlimited Trouble'), (t, g) => g.set(clamp((t - at('title')) / 1.7)));

  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  const cLoc = pill('Room B4 · Singapore · Edexcel 4BS1 Enterprise', { stroke: BUS.accent });

  const cPitch = busCard(d.fg, "**KAI'S PITCH DECK:**\n4 staff · 1 iced-matcha stall · 0 sales yet\nPlan: **Float on the Stock Exchange as a PLC Tuesday!**", {
    w: 690, size: 29, tab: "KAI'S PLAN", tabCol: '#0284C7', stroke: BUS.sky, boldFill: '#FFE45C',
  });
  const stmp = busStamp(d.fg, 'PAPER 1 (<50 STAFF)!', '#EF4444');
  const cClues = busCard(d.fg, '**CIRCLE 2 CLUES IN 10 SECONDS (4BS1):**\n• **Size:** Paper 1 = **< 50 staff** · Paper 2 = **> 250 staff**\n• **Ownership:** Sole Trader · Partnership · Ltd · PLC · Franchise', {
    w: 710, size: 28, tab: 'EXAM DIAGNOSTIC', tabCol: '#047857', stroke: BUS.accent, boldFill: '#56D69B',
  });
  const cMargin = busCard(d.fg, '**UNLIMITED LIABILITY + CASH FLOW ALERT**\nChase paper profit without liquid cash — and unpaid bills put **personal savings** on the line!', {
    w: 690, size: 28, tab: 'BALANCE SHEET', tabCol: '#047857', stroke: BUS.emerald, boldFill: '#FFE45C',
  });
  const cStake = busCard(d.fg, '**MULTI-STAKEHOLDER TUG-OF-WAR**\n• Customers → **cheaper drinks**\n• Workers → **higher pay**\n• Shareholders → **bigger dividends**', {
    w: 690, size: 28, tab: 'CONFLICT ORB', tabCol: '#6D28D9', stroke: BUS.violet, boldFill: '#FFE45C',
  });
  const cRoad = busCard(d.fg, '**EMERGENCY RESCUE PLAN:**\nSMART Goals · Stakeholders · Ownership Ladder · Franchises · Sectors · **AJIM** Chains', {
    w: 700, size: 29, tab: 'EPISODE 1', tabCol: '#B45309', stroke: BUS.gold, boldFill: '#56D69B',
  });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 310] })
    .shot(at('kai1') - 0.05, { set: 'room', cast: { kai: { x: 215, y: 480, s: 0.96, mood: 'smug' } } })
    .shot(at('ng1') - 0.05, { set: 'room', cast: { ms_ng: { x: 215, y: 475, s: 0.96, mood: 'deadpan' }, kai: { x: 1015, y: 495, s: 0.88, mood: 'shock' } } })
    .shot(at('ng2') - 0.05, { set: 'room', cast: { ms_ng: { x: 215, y: 475, s: 0.96, mood: 'neutral' } } })
    .shot(at('margin1') - 0.05, { conf: 'margin', cast: { margin: { x: 255, y: 410, s: 1.04, mood: 'annoyed' } } })
    .shot(at('stake1') - 0.05, { conf: 'stake', cast: { stake: { x: 255, y: 415, s: 1.04, mood: 'smug' } } })
    .shot(at('chart1') - 0.05, { conf: 'chart', cast: { chart: { x: 255, y: 415, s: 1.04, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      kai: { x: 200, y: 625, s: 0.44, mood: 'happy' },
      ms_ng: { x: 400, y: 625, s: 0.44, mood: 'deadpan' },
      margin: { x: 600, y: 625, s: 0.42, mood: 'happy' },
      stake: { x: 800, y: 625, s: 0.42, mood: 'smug' },
      chart: { x: 1000, y: 625, s: 0.42, mood: 'happy' },
    } });

  d.lower('kai', at('kai1') + 0.1, 2.7);
  d.lower('ms_ng', at('ng1') + 0.1, 2.7);
  d.lower('margin', at('margin1') + 0.1, 2.7);
  d.lower('stake', at('stake1') + 0.1, 2.7);
  d.lower('chart', at('chart1') + 0.1, 2.7);
  d.shake(at('ng1') + 0.12, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(cPitch, at('kai1') + 0.08, end('kai1') + 0.2, 765, 345);
  d.pop(stmp, at('ng1') + 0.12, end('ng1') + 0.2, 625, 295);
  d.pop(cClues, at('ng2') + 0.08, end('ng2') + 0.2, 765, 355);
  d.pop(cMargin, at('margin1') + 0.08, end('margin1') + 0.2, 770, 355);
  d.pop(cStake, at('stake1') + 0.08, end('stake1') + 0.2, 770, 355);
  d.pop(cRoad, at('chart1') + 0.08, end('chart1') + 0.25, 770, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('ng1') && t < at('ng2')) stmp.set(P(t, at('ng1') + 0.12, 0.35, linear));
  };
});
