/* Scene 0: Cold open (no card). Room B4 Enterprise Studio: Kai celebrates £18,000 paper profit and plans
   an overdraft for a £45,000 van + Stock Exchange flotation -> Ms Ng slams PROFIT ≠ CASH! stamp ->
   Margin reveals £0 in the till (60-day credit) -> Stakeholder flags finance conflicts ->
   Break-Even steps into the starring spotlight -> Title card: MARGIN CALLERS Episode 5: Profit Rich, Cash Broke. */
scene('cold', S => {
  const { at, end } = S;
  const d = busDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(15,23,42,0.94)', stroke: o.stroke || BUS.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', busRoom(d.bg));
  d.add('title', busTitle(d.bg, 'Episode 5: Profit Rich, Cash Broke'), (t, g) => g.set(clamp((t - at('title')) / 1.7)));

  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  const cLoc = pill('Room B4 · Singapore · Edexcel 4BS1 Finance', { stroke: BUS.accent });

  const cBoast = busCard(d.fg, "**KAI'S FRIDAY BOAST:**\nBooked **£18,000 paper profit** on catering!\nPlan: **£45,000 van on overdraft** + **float shares**!", {
    w: 700, size: 28, tab: "KAI'S PLAN", tabCol: '#0284C7', stroke: BUS.sky, boldFill: '#FFE45C',
  });
  const stmp = busStamp(d.fg, 'PROFIT ≠ CASH!', '#EF4444');
  const cTill = busCard(d.fg, '**BANK BALANCE: £0 IN THE TILL**\n• Client pays in **60 days** (trade credit)\n• **Liquidity** (cash ready for immediate bills) → **IN THE RED!**', {
    w: 700, size: 28, tab: 'LIQUIDITY ALERT', tabCol: '#B91C1C', stroke: '#FF6B6B', boldFill: '#FFE45C',
  });
  const cStake = busCard(d.fg, '**FINANCE STAKEHOLDER CLASH:**\n• Suppliers → **cash on time**\n• Banks → **collateral & interest**\n• Founders → **keep ownership control**', {
    w: 690, size: 28, tab: 'CONFLICT ORB', tabCol: '#6D28D9', stroke: BUS.violet, boldFill: '#FFE45C',
  });
  const cRoad = busCard(d.fg, "**BREAK-EVEN'S RESCUE PLAN:**\nFinance Sources · Cash-Flow Forecast · Costs · **Contribution** · **Break-Even Chart** · **Margin of Safety**", {
    w: 710, size: 28, tab: 'EPISODE 5 STAR', tabCol: '#B45309', stroke: BUS.gold, boldFill: '#56D69B',
  });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 310] })
    .shot(at('kai1') - 0.05, { set: 'room', cast: { kai: { x: 215, y: 480, s: 0.96, mood: 'smug' } } })
    .shot(at('ng1') - 0.05, { set: 'room', cast: { ms_ng: { x: 215, y: 475, s: 0.96, mood: 'deadpan' }, kai: { x: 1015, y: 495, s: 0.88, mood: 'shock' } } })
    .shot(at('margin1') - 0.05, { conf: 'margin', cast: { margin: { x: 255, y: 415, s: 1.04, mood: 'annoyed' } } })
    .shot(at('stake1') - 0.05, { conf: 'stake', cast: { stake: { x: 255, y: 415, s: 1.04, mood: 'smug' } } })
    .shot(at('chart1') - 0.05, { conf: 'chart', cast: { chart: { x: 255, y: 415, s: 1.04, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      kai: { x: 200, y: 625, s: 0.44, mood: 'happy' },
      ms_ng: { x: 400, y: 625, s: 0.44, mood: 'deadpan' },
      margin: { x: 600, y: 625, s: 0.42, mood: 'happy' },
      stake: { x: 800, y: 625, s: 0.42, mood: 'smug' },
      chart: { x: 1000, y: 625, s: 0.44, mood: 'happy' },
    } });

  d.lower('kai', at('kai1') + 0.1, 2.7);
  d.lower('ms_ng', at('ng1') + 0.1, 2.7);
  d.lower('margin', at('margin1') + 0.1, 2.7);
  d.lower('stake', at('stake1') + 0.1, 2.7);
  d.lower('chart', at('chart1') + 0.1, 2.7);
  d.shake(at('ng1') + 0.12, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(cBoast, at('kai1') + 0.08, end('kai1') + 0.2, 765, 355);
  d.pop(stmp, at('ng1') + 0.12, end('ng1') + 0.2, 625, 295);
  d.pop(cTill, at('margin1') + 0.08, end('margin1') + 0.2, 770, 360);
  d.pop(cStake, at('stake1') + 0.08, end('stake1') + 0.2, 770, 360);
  d.pop(cRoad, at('chart1') + 0.08, end('chart1') + 0.25, 770, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('ng1') && t < at('margin1')) stmp.set(P(t, at('ng1') + 0.12, 0.35, linear));
  };
});
