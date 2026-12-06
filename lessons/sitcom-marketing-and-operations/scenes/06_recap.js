/* Scene 6: Save yourself some marks (4 memory hooks + 6 rapid confessional Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  const banner = busCard(d.fg, '**SAVE YOURSELF SOME MARKS**\n4 Memory Hooks + 6 Edexcel 4BS1 Examiner Traps', {
    w: 710, size: 31, stroke: BUS.gold, boldFill: '#FFE45C',
  });

  const hk1 = busCard(d.fg, '**PED REVENUE:** Inelastic = IN-step with Price · Elastic = Opposite', { w: 740, size: 22, icon: 'tick', stroke: BUS.emerald, boldFill: '#56D69B' });
  const hk2 = busCard(d.fg, '**6 INTERNAL ECONOMIES:** Really Fun Monkeys Play Tennis Monthly', { w: 740, size: 22, icon: 'tick', stroke: BUS.sky, boldFill: BUS.sky });
  const hk3 = busCard(d.fg, "**3 DISECONOMIES:** 3 C's — Communication · Coordination · Cog", { w: 740, size: 22, icon: 'tick', stroke: BUS.gold, boldFill: '#FFE45C' });
  const hk4 = busCard(d.fg, '**QC vs QA:** Control = Catch at the End · Assurance = All Along!', { w: 740, size: 22, icon: 'tick', stroke: BUS.violet, boldFill: '#DDD6FE' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Writing "total costs fall" on Economies of Scale\n✓  Total costs always rise — ALWAYS write **average cost per unit**!'],
    ['t2', 'TRAP 2', '✗  Saying QC and QA both inspect finished goods at the end\n✓  **QC** catches scrap at the **end**; **QA / TQM** prevents defects at **every stage**!'],
    ['t3', 'TRAP 3', '✗  Claiming cutting prices always boosts revenue and profit\n✓  Only raises revenue if **price elastic** (|PED| > 1) — & extra units raise **TVC**!'],
    ['t4', 'TRAP 4', '✗  Calling a Star the top net cash generator (or rival website Primary)\n✓  **Cash Cows** generate net cash; existing websites are **Secondary (desk)**!'],
    ['t5', 'TRAP 5', '✗  Confusing Total Output with Productivity — or saying JIT bulk-buys\n✓  **Productivity = Output ÷ Workers** · **JIT** uses small frequent deliveries!'],
    ['t6', 'TRAP 6', '✗  Flow lines or £5m ATL TV for an 8-staff shop · clashing 4Ps · no context\n✓  Match **4Ps** & **Paper 1 SME scale** + weave **AO2 context** & **AJIM**!'],
  ].map(([id, tab, text]) => [id, busCard(d.fg, text, { w: 710, size: 25, tab, tabCol: '#B91C1C', stroke: BUS.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'margin', cast: { margin: { x: 250, y: 425, s: 1.02, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'chart', cast: { chart: { x: 250, y: 425, s: 1.02, mood: 'happy' } } })
    .shot(at('t3') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 250, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'stake', cast: { stake: { x: 250, y: 425, s: 1.02, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'kai', cast: { kai: { x: 250, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('t6') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 250, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.04, end('hooks') + 0.25, 770, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 770, 300);
  d.pop(hk3, mid('hooks', 0.46), end('hooks') + 0.25, 770, 425);
  d.pop(hk4, mid('hooks', 0.68), end('hooks') + 0.25, 770, 550);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 780, 385));

  return t => { d.upd(t); };
});
