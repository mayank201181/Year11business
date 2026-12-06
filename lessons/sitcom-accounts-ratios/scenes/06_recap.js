/* Scene 6: Save yourself some marks (4 Memory Hooks + 6 rapid confessional Edexcel 4BS1 Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  const banner = busCard(d.fg, '**SAVE YOURSELF SOME MARKS**\n4 Memory Hooks + 6 Edexcel 4BS1 Finance Traps', {
    w: 710, size: 31, stroke: BUS.gold, boldFill: '#FFE45C',
  });

  const hk1 = busCard(d.fg, '**R-C-G-E-O-I-P:** "Real Chefs Grill Every Onion In Pans"', { w: 730, size: 23, icon: 'tick', stroke: BUS.emerald, boldFill: '#56D69B' });
  const hk2 = busCard(d.fg, '**Mar-GIN = Reve-NUE  ·  Mark-UP = Cost Built UP**', { w: 730, size: 23, icon: 'tick', stroke: BUS.sky, boldFill: BUS.sky });
  const hk3 = busCard(d.fg, '**ACID melts STOCK:** (Current Assets − Inventory) ÷ CL', { w: 730, size: 23, icon: 'tick', stroke: BUS.gold, boldFill: '#FFE45C' });
  const hk4 = busCard(d.fg, '**AJIM (9/12m):** Answer · Justify · It Depends · Most Important', { w: 730, size: 22, icon: 'tick', stroke: BUS.violet, boldFill: '#DDD6FE' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Swapping GPM (÷ Revenue) and Markup (÷ Cost of Sales)\n✓  Keep denominators straight, round to **2 d.p.**, state **%** vs **: 1**!'],
    ['t2', 'TRAP 2', '✗  Forgetting to strip Inventory — OR subtracting it twice!\n✓  Total CA? Subtract Inv. Listed separately? Use **Rec + Cash** directly!'],
    ['t3', 'TRAP 3', '✗  Dividing Operating Profit by Revenue for ROCE (that is OPM!)\n✓  **ROCE** divides by **Capital Employed** (Equity + Non-Current Liab ONLY)!'],
    ['t4', 'TRAP 4', '✗  Praising a 5 : 1 Current Ratio or calling 0.6 : 1 bankrupt\n✓  **5 : 1** = idle cash hurting ROCE · Supermarkets like Tesco thrive at **0.6 : 1**!'],
    ['t5', 'TRAP 5', '✗  Treating Gross Profit as Net Profit, or ignoring brackets (45)\n✓  Brackets mean **subtract**, overheads come after GP, and **Profit ≠ Cash**!'],
    ['t6', 'TRAP 6', '✗  Quoting raw £ in essays without computing ratios\n✓  Calculate **2+ ratios**, then weigh **PED**, **window dressing** & **qualitative** limits!'],
  ].map(([id, tab, text]) => [id, busCard(d.fg, text, { w: 700, size: 25, tab, tabCol: '#B91C1C', stroke: BUS.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { margin: { x: 205, y: 470, s: 0.98, mood: 'smug' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'margin', cast: { margin: { x: 250, y: 425, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'chart', cast: { chart: { x: 250, y: 425, s: 1.02, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 250, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'stake', cast: { stake: { x: 250, y: 425, s: 1.02, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'kai', cast: { kai: { x: 250, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('t6') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 250, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 770, 174);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 770, 302);
  d.pop(hk3, mid('hooks', 0.44), end('hooks') + 0.25, 770, 430);
  d.pop(hk4, mid('hooks', 0.64), end('hooks') + 0.25, 770, 558);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 780, 385));

  return t => { d.upd(t); };
});
