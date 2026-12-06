/* Scene 6: Save yourself some marks (4 memory hooks + 6 rapid confessional Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  const banner = busCard(d.fg, '**SAVE YOURSELF SOME MARKS**\n4 Memory Hooks + 6 Edexcel 4BS1 Examiner Traps', {
    w: 710, size: 31, stroke: BUS.gold, boldFill: '#FFE45C',
  });

  const hk1 = busCard(d.fg, '**SMART:** Specific · Measurable · Achievable · Relevant · Time-bound', { w: 740, size: 22, icon: 'tick', stroke: BUS.emerald, boldFill: '#56D69B' });
  const hk2 = busCard(d.fg, '**LADDER:** Sole Trader → Partnership → Private Ltd → Public PLC', { w: 740, size: 22, icon: 'tick', stroke: BUS.sky, boldFill: BUS.sky });
  const hk3 = busCard(d.fg, '**SECTORS:** Extract (Primary) → Make (Secondary) → Serve (Tertiary)', { w: 740, size: 22, icon: 'tick', stroke: BUS.gold, boldFill: '#FFE45C' });
  const hk4 = busCard(d.fg, '**AJIM (9m/12m):** Answer · Justify · It depends on · Most important', { w: 740, size: 22, icon: 'tick', stroke: BUS.violet, boldFill: '#DDD6FE' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Telling a Paper 1 firm (<50 staff) to float as a PLC\n✓  Recommend converting to a **Private Limited Company (Ltd)**!'],
    ['t2', 'TRAP 2', '✗  Calling a Public Limited Company (PLC) "public sector"\n✓  PLCs are **private sector**; state bodies are **public corporations**!'],
    ['t3', 'TRAP 3', '✗  Mixing up Franchisor and Franchisee\n✓  Circle **-OR** (Owner of brand) vs **-EE** (Entrepreneur paying fEE)!'],
    ['t4', 'TRAP 4', '✗  Saying limited liability erases the company\'s own debts\n✓  Corporate assets still liquidate; it shields **shareholders\' personal assets**!'],
    ['t5', 'TRAP 5', '✗  Confusing profit with cash OR using profit for business size\n✓  **Profit ≠ Cash** (insolvency!) · Measure size via staff, revenue, capital, share!'],
    ['t6', 'TRAP 6', '✗  Generic textbook sentences or one-sided essays\n✓  Weave **AO2 case-study context** everywhere + end with **AJIM**!'],
  ].map(([id, tab, text]) => [id, busCard(d.fg, text, { w: 700, size: 27, tab, tabCol: '#B91C1C', stroke: BUS.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 250, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'margin', cast: { margin: { x: 250, y: 425, s: 1.02, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'stake', cast: { stake: { x: 250, y: 425, s: 1.02, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'chart', cast: { chart: { x: 250, y: 425, s: 1.02, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'kai', cast: { kai: { x: 250, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('t6') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 250, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.04, end('hooks') + 0.25, 770, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 770, 300);
  d.pop(hk3, mid('hooks', 0.44), end('hooks') + 0.25, 770, 425);
  d.pop(hk4, mid('hooks', 0.64), end('hooks') + 0.25, 770, 550);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 780, 385));

  return t => { d.upd(t); };
});
