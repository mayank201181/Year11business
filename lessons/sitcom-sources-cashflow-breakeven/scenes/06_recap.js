/* Scene 6: Save yourself some marks (4 Finance memory hooks + 6 rapid confessional Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  const banner = busCard(d.fg, '**SAVE YOURSELF SOME MARKS**\n4 Memory Hooks + 6 Edexcel 4BS1 Finance Traps', {
    w: 710, size: 31, stroke: BUS.gold, boldFill: '#FFE45C',
  });

  const hk1 = busCard(d.fg, '**PROS INSIDE:** Profit Retained · Old Assets · Savings', { w: 720, size: 23, icon: 'tick', stroke: BUS.emerald, boldFill: '#56D69B' });
  const hk2 = busCard(d.fg, '**CASH CHAIN:** I − O = N, then O + N = C (C → next O)', { w: 720, size: 23, icon: 'tick', stroke: BUS.sky, boldFill: BUS.sky });
  const hk3 = busCard(d.fg, '**COVER VARIABLE FIRST:** Break-Even = FC ÷ (SP − VC)', { w: 720, size: 23, icon: 'tick', stroke: BUS.gold, boldFill: '#FFE45C' });
  const hk4 = busCard(d.fg, '**HP vs LEASE:** HP = Home Permanently · Lease = Loaned', { w: 720, size: 23, icon: 'tick', stroke: BUS.violet, boldFill: '#DDD6FE' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Claiming paper profit means cash sits in the bank\n✓  **Profit ≠ Cash** — 60-day credit sales can still cause **insolvency**!'],
    ['t2', 'TRAP 2', '✗  Dividing Fixed Costs by Selling Price for break-even\n✓  Divide by **Contribution (SP − VC)** — and round decimal units **UP**!'],
    ['t3', 'TRAP 3', '✗  Treating bracketed cash-flow cells like (1,800) as positive\n✓  Rewrite **(1,800)** as **−£1,800** BEFORE adding Opening + Net!'],
    ['t4', 'TRAP 4', '✗  Floating a sole trader, retained profit for startups, or overdraft for machines\n✓  Match **ownership** & **term** (capital exp. → long-term finance)!'],
    ['t5', 'TRAP 5', '✗  Starting TC at £0, calling Revenue profit, or ignoring time units\n✓  **TC starts at £FC** · **TR ≠ Profit** · multiply monthly FC **× 12**!'],
    ['t6', 'TRAP 6', '✗  Writing one-sided finance advice without trade-offs\n✓  Weigh **opp. cost**, **control dilution**, **gearing/rates** & **PED**!'],
  ].map(([id, tab, text]) => [id, busCard(d.fg, text, { w: 710, size: 26, tab, tabCol: '#B91C1C', stroke: BUS.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 250, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'chart', cast: { chart: { x: 250, y: 425, s: 1.02, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'margin', cast: { margin: { x: 250, y: 425, s: 1.02, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'stake', cast: { stake: { x: 250, y: 425, s: 1.02, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'kai', cast: { kai: { x: 250, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('t6') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 250, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 770, 185);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 770, 315);
  d.pop(hk3, mid('hooks', 0.42), end('hooks') + 0.25, 770, 445);
  d.pop(hk4, mid('hooks', 0.60), end('hooks') + 0.25, 770, 575);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 780, 385));

  return t => { d.upd(t); };
});
