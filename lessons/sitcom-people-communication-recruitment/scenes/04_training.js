/* Scene 4: Induction, on-the-job & off-the-job training.
   Bespoke SVG: Animated 3-Column I-ON-OFF Training Matrix with live column spotlighting;
   plus Ben's £4,500 EV Garage discovery, Labour Productivity formula, and Skill & Safety AJIM rule. */
scene('training', S => {
  const { at, end } = S;
  const d = busDirector(S);

  d.add('stage', busStageBg(d.bg));
  d.add('room', busRoom(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('chart');

  /* ---- Bespoke SVG: Animated 3-Column Training Matrix (I - ON - OFF) ---- */
  function buildTrainingMatrix(parent) {
    const g = G(parent);
    E('rect', { x: -386, y: -215, width: 772, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.accent, 'stroke-width': 4 }, g);
    T(g, 0, -172, 'THREE TRAINING PILLARS:  I  \u2014  ON  \u2014  OFF', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    const cols = [
      {
        cx: -248, col: BUS.sky, title: '1. INDUCTION', sub: 'New starters ONLY',
        lines: ['\u2022 Premises tour & logins', '\u2022 Fire & H&S Day-1 rules', '\u2022 Team intros & culture'],
        pro: '+ Cuts early quitting', con: '\u2212 Low Day-1 output',
        note: 'NOT 6-mo machine retrain!',
      },
      {
        cx: 0, col: BUS.good, title: '2. ON-THE-JOB', sub: 'At real workstation',
        lines: ['\u2022 Shadowing & mentoring', '\u2022 Coaching / job rotation', '\u2022 McDonald\u2019s & Timpson'],
        pro: '+ Cheap & produces output', con: '\u2212 Slows mentor & bad habits',
        note: 'Copies existing shortcuts!',
      },
      {
        cx: 248, col: BUS.gold, title: '3. OFF-THE-JOB', sub: 'External / simulators',
        lines: ['\u2022 Colleges & courses', '\u2022 British Airways sims', '\u2022 300-passenger safety!'],
        pro: '+ Expert specialist skills', con: '\u2212 High fees + lost output',
        note: '\u26a0 Rivals may POACH staff!',
      },
    ];

    const colGs = cols.map(c => {
      const cg = G(g);
      const box = E('rect', { x: -116, y: -140, width: 232, height: 325, rx: 16, fill: '#111E2D', stroke: c.col, 'stroke-width': 3 }, cg);
      E('rect', { x: -116, y: -140, width: 232, height: 52, rx: 14, fill: 'rgba(255,255,255,0.06)' }, cg);
      T(cg, 0, -112, c.title, { size: 19, weight: 800, anchor: 'middle', fill: c.col });
      T(cg, 0, -93, c.sub, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
      c.lines.forEach((ln, i) => T(cg, -104, -58 + i * 32, ln, { size: 15, weight: 700, fill: '#F8FAFC', font: FB }));
      E('line', { x1: -100, y1: 30, x2: 100, y2: 30, stroke: '#334155', 'stroke-width': 2 }, cg);
      T(cg, -104, 60, c.pro, { size: 14.5, weight: 800, fill: '#56D69B', font: FB });
      T(cg, -104, 92, c.con, { size: 14.5, weight: 800, fill: '#FCA5A5', font: FB });
      E('rect', { x: -104, y: 118, width: 208, height: 48, rx: 10, fill: 'rgba(245,183,49,0.12)', stroke: c.col, 'stroke-width': 1.5 }, cg);
      T(cg, 0, 147, c.note, { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
      tr(cg, c.cx, 0);
      return { cg, box, cx: c.cx };
    });

    g.focus = activeIdx => {
      colGs.forEach((c, i) => {
        const on = i === activeIdx;
        op(c.cg, on ? 1 : 0.42);
        tr(c.cg, c.cx, on ? -6 : 4, on ? 1.04 : 0.96);
        attr(c.box, 'stroke-width', on ? 4.5 : 2.5);
      });
    };
    g.focus(0);
    return g;
  }

  const matrixSvg = buildTrainingMatrix(d.fg);

  const cBen = busCard(d.fg, '**BEN\u2019S GARAGE (3 mechanics \u00d7 \u00a31,500 = \u00a34,500 EV course):**\n\u2022 **Ben:** \u201cWhat if I pay \u00a34,500 to train them and they leave for a rival garage?\u201d\n\u2022 **Lead Mechanic:** \u201cWhat if you DON\u2019T train us \u2014 and we STAY while half our customers switch to EVs we can\u2019t fix?\u201d', {
    w: 750, size: 25, stroke: BUS.gold, tab: 'TRAINING DILEMMA', tabCol: '#B45309', boldFill: '#FFE45C',
  });

  const cProd = busCard(d.fg, '**WHY INVEST? LABOUR PRODUCTIVITY!**\n**Labour Productivity** = Total Output \u00f7 Workers\n\u2022 Output **per worker** (NOT merely total output!)\n\u2022 Cuts **unit labour costs**, reduces errors & boosts **Herzberg** motivation', {
    w: 730, size: 27, stroke: BUS.accent, tab: 'PRODUCTIVITY FORMULA', tabCol: '#047857', boldFill: '#56D69B',
  });

  const cAjim = busCompare(d.fg,
    { title: 'ON-THE-JOB WINS WHEN\u2026', body: 'Skills already exist in-house & safety risk is routine.\n**Example:** café **barista coffee pouring** & station checklists.', col: BUS.good },
    { title: 'OFF-THE-JOB WINS WHEN\u2026', body: 'Brand-new tech or high safety stakes exist.\n**Example:** **high-voltage EV diagnostics** or **airline pilot** simulators!', col: BUS.gold },
    { w: 745 }
  );

  d.shot(0, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('ind') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('on') - 0.05, { set: 'stage', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('off') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('prod') - 0.05, { conf: 'margin', cast: { margin: { x: 255, y: 435, s: 1.02, mood: 'happy' } } })
    .shot(at('ajim') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'smug' } } });

  d.pop(cBen, at('ben') + 0.08, end('ben') + 0.2, 770, 385);
  d.pop(matrixSvg, at('ind') + 0.06, end('off') + 0.2, 765, 385);
  d.pop(cProd, at('prod') + 0.08, end('prod') + 0.2, 780, 380);
  d.pop(cAjim, at('ajim') + 0.08, end('ajim') + 0.25, 770, 380);

  return t => {
    d.upd(t);
    if (t >= at('ind') && t < at('prod')) {
      const idx = t < at('on') ? 0 : (t < at('off') ? 1 : 2);
      matrixSvg.focus(idx);
    }
  };
});
