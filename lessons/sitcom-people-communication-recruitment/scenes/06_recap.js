/* Scene 6: Save yourself some marks (four memory hooks + six rapid confessional 4BS1 HR Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  const banner = busCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six Edexcel 4BS1 HR examiner traps', {
    w: 720, size: 30, stroke: BUS.gold, boldFill: '#FFE45C',
  });
  const hk1 = busCard(d.fg, '**S \u2192 M \u2192 C \u2192 R \u2192 F:** Sender \u00b7 Message \u00b7 Channel \u00b7 Receiver \u00b7 Feedback', {
    w: 720, size: 26, icon: 'tick', stroke: BUS.sky, boldFill: BUS.sky,
  });
  const hk2 = busCard(d.fg, '**JD = Duties \u00b7 PS = Person\u2019s Skills** (Role vs Human)', {
    w: 720, size: 27, icon: 'tick', stroke: BUS.good, boldFill: BUS.good,
  });
  const hk3 = busCard(d.fg, '**I - ON - OFF** (Training)  \u00b7  **AJIM** (9/12-mark AO2 evaluation)', {
    w: 720, size: 27, icon: 'tick', stroke: BUS.gold, boldFill: '#FFE45C',
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '\u2717  Swapping Job Description & Person Specification\n\u2713  **JD = role duties, hours, pay**  |  **PS = degrees, experience, skills**'],
    ['t2', 'TRAP 2', '\u2717  Calling machine retraining \u201cInduction\u201d (new starters ONLY!)\n\u2713  Cite **bad habits / mentor slowdown** (On) & **poaching risk** (Off)'],
    ['t3', 'TRAP 3', '\u2717  Claiming Internal Recruitment ends hiring cleanly\n\u2713  Always evaluate the **knock-on vacancy** left one rung down!'],
    ['t4', 'TRAP 4', '\u2717  Treating part-time & zero-hours contracts as identical\n\u2713  **Part-time** = fixed weekly hours  |  **Zero-hours** = 0 guaranteed'],
    ['t5', 'TRAP 5', '\u2717  Writing vague \u201cbad communication\u201d or assuming email fits everyone\n\u2713  Name **jargon, tall chain, overload or time zones** + check non-desk staff'],
    ['t6', 'TRAP 6', '\u2717  Headhunters for a 5-staff café or confusing productivity with output\n\u2713  Anchor **AO2 scale/role** & **Labour Productivity** = Output \u00f7 Workers'],
  ].map(([id, tab, text]) => [id, busCard(d.fg, text, { w: 710, size: 27, tab, tabCol: '#B91C1C', stroke: BUS.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 255, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'chart', cast: { chart: { x: 255, y: 435, s: 1.02, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'margin', cast: { margin: { x: 255, y: 435, s: 1.02, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'stake', cast: { stake: { x: 255, y: 435, s: 1.02, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'kai', cast: { kai: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 255, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 225);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 765, 370);
  d.pop(hk3, mid('hooks', 0.68), end('hooks') + 0.25, 765, 515);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 385));

  return t => { d.upd(t); };
});
