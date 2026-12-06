/* Scene 6: Save yourself some marks — 4 memory hooks (SPICED, WPIDEC, PESTLE, AJIM)
   + 6 rapid confessional Edexcel 4BS1 Examiner Traps. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  const banner = busCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IGCSE memory hooks + six Edexcel 4BS1 examiner traps',
    { w: 720, size: 31, stroke: BUS.gold, boldFill: '#FFE45C' });

  const hk1 = busCard(d.fg, '**SPICED:** Strong Pound → Imports Cheaper, Exports Dearer', { w: 745, size: 22, icon: 'tick', stroke: BUS.sky, boldFill: BUS.sky });
  const hk2 = busCard(d.fg, '**WPIDEC:** Weak Pound → Imports Dearer, Exports Cheaper', { w: 745, size: 22, icon: 'tick', stroke: BUS.gold, boldFill: BUS.gold });
  const hk3 = busCard(d.fg, '**PESTLE:** Political · Economic · Social · Tech · Legal · Env', { w: 745, size: 22, icon: 'tick', stroke: BUS.accent, boldFill: '#56D69B' });
  const hk4 = busCard(d.fg, '**AJIM:** Answer · Justify (AO2) · It depends · Most important', { w: 745, size: 22, icon: 'tick', stroke: BUS.violet, boldFill: BUS.violet });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Multiplying on Foreign ($) → Home (£) conversions\n✓  **Divide** going right-to-left: **$300 ÷ 1.20 = £250**!'],
    ['t2', 'TRAP 2', '✗  Reversing SPICED / WPIDEC or missing two-way trade\n✓  Write **SPICED** first + check if firm **both imports & exports**!'],
    ['t3', 'TRAP 3', '✗  Calling an exporter an MNC or saying quotas raise tax\n✓  MNC = **2+ countries**; only a **tariff** raises tax revenue!'],
    ['t4', 'TRAP 4', '✗  Confusing Income Tax with Corporation Tax (or VAT)\n✓  **Income tax** cuts disposable income; **Corp tax** is **direct** on profit!'],
    ['t5', 'TRAP 5', '✗  Claiming higher interest rates hurt every firm equally\n✓  Check **gearing**, **fixed vs variable loans** & **discounters**!'],
    ['t6', 'TRAP 6', '✗  Generic location checklists or guaranteed boycott impact\n✓  Tie location to **AO2 context**; weigh **brand visibility & substitutes**!'],
  ].map(([id, tab, text]) => [id, busCard(d.fg, text, { w: 700, size: 28, tab, tabCol: '#C62828', stroke: BUS.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_ng: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'margin', cast: { margin: { x: 250, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'chart', cast: { chart: { x: 250, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 250, y: 445, s: 1.02, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'margin', cast: { margin: { x: 250, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'chart', cast: { chart: { x: 250, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'stake', cast: { stake: { x: 250, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 360);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 205);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 765, 310);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 765, 415);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 765, 520);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 775, 375));

  return t => { d.upd(t); };
});
