/* Scene 6: Save yourself some marks (four memory hooks + six rapid confessional 4BS1 Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  const banner = busCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six Edexcel 4BS1 People examiner traps', {
    w: 720, size: 30, stroke: BUS.gold, boldFill: '#FFE45C',
  });
  const hk1 = busCard(d.fg, '**Maslow 5 Tiers:** Please Stay Safe, Every Star!', {
    w: 720, size: 27, icon: 'tick', stroke: BUS.sky, boldFill: BUS.sky,
  });
  const hk2 = busCard(d.fg, '**Job Redesign:** Switch \u00b7 Stretch \u00b7 Step-Up', {
    w: 720, size: 27, icon: 'tick', stroke: BUS.good, boldFill: BUS.good,
  });
  const hk3 = busCard(d.fg, '**Authority Down, Accountability Crowned**  \u00b7  **AJIM**', {
    w: 720, size: 25, icon: 'tick', stroke: BUS.gold, boldFill: '#FFE45C',
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '\u2717  Calling pay or break rooms \u201cHerzberg motivators\u201d\n\u2713  They are **hygiene factors** (stop gripes only) \u2014 motivation needs **motivators**!'],
    ['t2', 'TRAP 2', '\u2717  Calling extra low-skill chores \u201cjob enrichment\u201d\n\u2713  Sweeping trolleys = horizontal **job enlargement**; **enrichment** = vertical authority'],
    ['t3', 'TRAP 3', '\u2717  Advising employee shares for a sole trader or partnership\n\u2713  Unincorporated = **NO shares!** And always subtract the **commission threshold** first!'],
    ['t4', 'TRAP 4', '\u2717  Claiming delegation passes responsibility / blame away\n\u2713  **Authority passes down**; **ultimate responsibility** stays with the manager!'],
    ['t5', 'TRAP 5', '\u2717  Counting every worker below a CEO for span of control\n\u2713  Count **direct reports ONLY** \u2014 and weigh Year 1 **redundancy costs** in delayering'],
    ['t6', 'TRAP 6', '\u2717  Saying autocratic is always bad or sitting on the fence\n\u2713  Judge by **urgency, skill & cash** with a decisive **AJIM** verdict!'],
  ].map(([id, tab, text]) => [id, busCard(d.fg, text, { w: 720, size: 26, tab, tabCol: '#B91C1C', stroke: BUS.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 255, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'stake', cast: { stake: { x: 255, y: 435, s: 1.02, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'chart', cast: { chart: { x: 255, y: 435, s: 1.02, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'kai', cast: { kai: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'margin', cast: { margin: { x: 255, y: 435, s: 1.02, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 255, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 225);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 765, 370);
  d.pop(hk3, mid('hooks', 0.68), end('hooks') + 0.25, 765, 515);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 385));

  return t => { d.upd(t); };
});
