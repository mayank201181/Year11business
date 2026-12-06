/* Scene 0: Cold open (no card). Room B4 mock finance audit: Kai boasts he can buy a £78k van with Gross Profit
   and calls £2 on £8 a 25% GPM -> Margin bursts in for HIS starring episode with a MARGIN OF ERROR stamp ->
   Ms Ng introduces Income Statement vs Balance Sheet and why raw pounds mislead -> Stakeholder & Break-Even ->
   Title card: MARGIN CALLERS Episode 6: Margin of Error. */
scene('cold', S => {
  const { at, end } = S;
  const d = busDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(15,23,42,0.94)', stroke: o.stroke || BUS.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', busRoom(d.bg));
  d.add('title', busTitle(d.bg, 'Episode 6: Margin of Error'), (t, g) => g.set(clamp((t - at('title')) / 1.7)));

  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  const cLoc = pill('Room B4 · Singapore · Edexcel 4BS1 Finance Audit', { stroke: BUS.accent });

  const cKai = busCard(d.fg, "**KAI'S MOCK LEDGER:**\n• Gelato till: **£120k** − milk & cones **£42k** = **£78k van?!**\n• Artisan candle: **£2 profit** on **£8 cost** = **25% GPM?!**", {
    w: 700, size: 28, tab: "KAI'S MATHS", tabCol: '#0284C7', stroke: BUS.sky, boldFill: '#FFE45C',
  });

  const stmp = busStamp(d.fg, 'MARGIN OF ERROR!', '#EF4444');
  const cMargin = busCard(d.fg, '**MARGIN TAKES OVER ROOM B4!**\n• £78,000 is **Gross Profit** — before rent, wages & tax!\n• £2 ÷ £8 = **25% Markup**, NOT Gross Profit Margin!', {
    w: 690, size: 27, tab: 'EMERGENCY AUDIT', tabCol: '#047857', stroke: BUS.emerald, boldFill: '#56D69B',
  });

  const cmpDocs = busCompare(d.fg,
    { title: 'INCOME STATEMENT', col: BUS.sky, body: '**12-month video** of trading\nTracks **Revenue** minus\ncosts down to **Profit**\nfor the Year (Net Profit)' },
    { title: 'BALANCE SHEET', col: BUS.emerald, body: '**Single-date photograph**\nBalances **Assets** owned\nagainst **Liabilities** owed\nand owners\' **Equity**' },
    { w: 740 }
  );

  const cmpRaw = busCompare(d.fg,
    { title: 'CORNER BAKERY', col: BUS.good, body: 'Operating Profit: **£100k**\nCapital Employed: **£250k**\nReturn: **40% ROCE**\nSpectacular efficiency!' },
    { title: 'SUPERMARKET CHAIN', col: BUS.bad, body: 'Operating Profit: **£100k**\nCapital Employed: **£20m**\nReturn: **0.5% ROCE**\nRaw pounds mislead!' },
    { w: 740 }
  );

  const cStake = busCard(d.fg, '**WHO READS PUBLISHED ACCOUNTS?**\n• **Paper 1 (<50 staff):** SME café owner applying for a bank loan\n• **Paper 2 (>250 staff):** Institutional investor analysing a **FTSE 100** retailer', {
    w: 710, size: 26, tab: 'STAKEHOLDERS', tabCol: '#6D28D9', stroke: BUS.violet, boldFill: '#FFE45C',
  });

  const cRoad = busCard(d.fg, "**TONIGHT'S AUDIT ROADMAP:**\nIncome Waterfall · Balance Sheet Mirror · **GPM, OPM, Markup & ROCE** · Current & Acid-Test · **AJIM** Limitations", {
    w: 710, size: 27, tab: 'EPISODE 6', tabCol: '#B45309', stroke: BUS.gold, boldFill: '#56D69B',
  });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 310] })
    .shot(at('kai1') - 0.05, { set: 'room', cast: { kai: { x: 210, y: 480, s: 0.96, mood: 'smug' } } })
    .shot(at('margin1') - 0.05, { conf: 'margin', cast: { margin: { x: 255, y: 415, s: 1.06, mood: 'annoyed' } } })
    .shot(at('ng1') - 0.05, { set: 'room', cast: { ms_ng: { x: 210, y: 480, s: 0.96, mood: 'neutral' } } })
    .shot(at('ng2') - 0.05, { set: 'room', cast: { ms_ng: { x: 210, y: 480, s: 0.96, mood: 'smug' } } })
    .shot(at('stake1') - 0.05, { conf: 'stake', cast: { stake: { x: 255, y: 415, s: 1.04, mood: 'happy' } } })
    .shot(at('chart1') - 0.05, { conf: 'chart', cast: { chart: { x: 255, y: 415, s: 1.04, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      kai: { x: 200, y: 625, s: 0.44, mood: 'shock' },
      ms_ng: { x: 400, y: 625, s: 0.44, mood: 'deadpan' },
      margin: { x: 600, y: 620, s: 0.48, mood: 'smug' },
      stake: { x: 800, y: 625, s: 0.42, mood: 'happy' },
      chart: { x: 1000, y: 625, s: 0.42, mood: 'happy' },
    } });

  d.lower('kai', at('kai1') + 0.1, 2.7);
  d.lower('margin', at('margin1') + 0.1, 2.7);
  d.lower('ms_ng', at('ng1') + 0.1, 2.7);
  d.lower('stake', at('stake1') + 0.1, 2.7);
  d.lower('chart', at('chart1') + 0.1, 2.7);
  d.shake(at('margin1') + 0.08, 11);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(cKai, at('kai1') + 0.08, end('kai1') + 0.2, 770, 355);
  d.pop(cMargin, at('margin1') + 0.12, end('margin1') + 0.2, 775, 435);
  d.pop(stmp, at('margin1') + 0.12, end('margin1') + 0.2, 775, 220);
  d.pop(cmpDocs, at('ng1') + 0.08, end('ng1') + 0.2, 775, 385);
  d.pop(cmpRaw, at('ng2') + 0.08, end('ng2') + 0.2, 775, 385);
  d.pop(cStake, at('stake1') + 0.08, end('stake1') + 0.2, 775, 365);
  d.pop(cRoad, at('chart1') + 0.08, end('chart1') + 0.25, 775, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('margin1') && t < at('ng1')) stmp.set(P(t, at('margin1') + 0.12, 0.35, linear));
  };
});
