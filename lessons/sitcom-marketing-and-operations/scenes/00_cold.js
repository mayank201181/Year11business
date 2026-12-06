/* Scene 0: Cold open (no card). Room B4 Enterprise Studio: Kai pitches his £900 solar-heated umbrella sold via
   BOGOF bargain bins off a zero-stock JIT mass line -> Ms Ng slams MIX CLASH! stamp -> twin Marketing & Operations
   engine + Paper 1/2 check -> Margin, Stakeholder & Break-Even jump in -> Title card: Episode 7. */
scene('cold', S => {
  const { at, end } = S;
  const d = busDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(15,23,42,0.94)', stroke: o.stroke || BUS.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', busRoom(d.bg));
  d.add('title', busTitle(d.bg, 'Episode 7: Just in Time for Trouble'), (t, g) => g.set(clamp((t - at('title')) / 1.7)));

  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  const cLoc = pill('Room B4 · Singapore · Edexcel 4BS1 Enterprise', { stroke: BUS.accent });

  const cPitch = busCard(d.fg, "**KAI'S LAUNCH PITCH:**\n£900 solar-heated umbrella · **0 customer surveys**\n• Promotion/Place: **BOGOF flyers in bargain bins**\n• Operations: **Zero-stock JIT 24/7 mass line!**", {
    w: 700, size: 27, tab: "KAI'S PLAN", tabCol: '#0284C7', stroke: BUS.sky, boldFill: '#FFE45C',
  });
  const stmp = busStamp(d.fg, 'MIX CLASH!', '#EF4444');
  const cEngine = busCard(d.fg, '**TWO HALVES OF THE ENGINE (4BS1):**\n• **Marketing (4.1–4.3):** satisfy needs profitably\n• **Operations (5.1–5.4):** quality at competitive **unit cost**', {
    w: 580, size: 24, tab: 'HARMONY RULE', tabCol: '#047857', stroke: BUS.accent, boldFill: '#56D69B',
  });
  const cPapers = busCard(d.fg, '**ALIGN TO BUSINESS SIZE:**\n• **Paper 1 SME (< 50 staff):** niche craft, BTL & Batch/Job\n• **Paper 2 PLC (> 250 staff):** mass Flow, JIT & scale\nLuxury marketing collapses on cheap mass assembly!', {
    w: 710, size: 26, tab: 'PAPER 1 vs PAPER 2', tabCol: '#047857', stroke: BUS.accent, boldFill: '#FFE45C',
  });
  const cMargin = busCard(d.fg, '**REVENUE & COST ALERTS:**\n• Check **Price Elasticity (PED)** before cutting price\n• Economies of Scale cut **average unit cost** — never total cost!', {
    w: 700, size: 27, tab: 'BALANCE SHEET', tabCol: '#047857', stroke: BUS.emerald, boldFill: '#FFE45C',
  });
  const cStake = busCard(d.fg, '**OPERATIONS TUG-OF-WAR:**\n• Shoppers → **consistent quality**\n• Workers → **hate boring flow lines**\n• Suppliers → **one port strike halts zero-stock JIT!**', {
    w: 700, size: 27, tab: 'CONFLICT ORB', tabCol: '#6D28D9', stroke: BUS.violet, boldFill: '#FFE45C',
  });
  const cRoad = busCard(d.fg, '**EPISODE 7 RESCUE PLAN:**\nResearch & Sampling · PED · 4Ps · Boston Matrix · Product Life Cycle · Job/Batch/Flow · JIT · Scale Curves · **TQM**', {
    w: 710, size: 27, tab: 'EPISODE 7', tabCol: '#B45309', stroke: BUS.gold, boldFill: '#56D69B',
  });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 310] })
    .shot(at('kai1') - 0.05, { set: 'room', cast: { kai: { x: 215, y: 480, s: 0.96, mood: 'smug' } } })
    .shot(at('ng1') - 0.05, { set: 'room', cast: { ms_ng: { x: 200, y: 475, s: 0.94, mood: 'deadpan' }, kai: { x: 1065, y: 500, s: 0.80, mood: 'shock' } } })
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
  d.pop(cPitch, at('kai1') + 0.08, end('kai1') + 0.2, 770, 355);
  d.pop(stmp, at('ng1') + 0.12, end('ng1') + 0.2, 635, 195, 0.90);
  d.pop(cEngine, at('ng1') + 0.15, end('ng1') + 0.2, 635, 445);
  d.pop(cPapers, at('ng2') + 0.08, end('ng2') + 0.2, 770, 360);
  d.pop(cMargin, at('margin1') + 0.08, end('margin1') + 0.2, 775, 360);
  d.pop(cStake, at('stake1') + 0.08, end('stake1') + 0.2, 775, 360);
  d.pop(cRoad, at('chart1') + 0.08, end('chart1') + 0.25, 775, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('ng1') && t < at('ng2')) stmp.set(P(t, at('ng1') + 0.12, 0.35, linear));
  };
});
