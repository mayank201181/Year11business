/* Scene 5: Employment law & HR calculations.
   Bespoke SVGs: (1) 4-Pillar Employment Legislation Shield highlighting each pillar dynamically;
   (2) SunnySide Café Ltd Profit Bridge Chart (-£12,000 wage hike vs +£15,200 net training gain = +£3,200);
   plus Labour Turnover (%) formula and AJIM AO2 role-context evaluation. */
scene('law', S => {
  const { at, end } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* ---- Bespoke SVG 1: 4-Pillar Employment Legislation Shield ---- */
  function buildLawShield(parent) {
    const g = G(parent);
    E('rect', { x: -375, y: -210, width: 750, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.sky, 'stroke-width': 4 }, g);
    T(g, 0, -168, 'FOUR PILLARS OF EMPLOYMENT LEGISLATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    const pillars = [
      {
        x: -350, y: -140, w: 336, h: 152, col: BUS.violet, title: '1. EQUAL OPPORTUNITIES',
        lines: ['No bias: gender, race, disability,', 'age, religion, sexual orientation.', '+ Merit talent pool, zero tribunals'],
      },
      {
        x: 14, y: -140, w: 336, h: 152, col: BUS.gold, title: '2. NATIONAL MINIMUM WAGE',
        lines: ['Legal hourly pay floor.', '\u2212 Raises Paper 1 café wage bills', '+ Lifts morale & local spending'],
      },
      {
        x: -350, y: 28, w: 336, h: 152, col: BUS.good, title: '3. HEALTH & SAFETY (PPE)',
        lines: ['PPE, risk checks, machine guards,', 'safe temperatures & training.', '+ Cuts injuries, sick pay & fines'],
      },
      {
        x: 14, y: 28, w: 336, h: 152, col: BUS.sky, title: '4. UNFAIR DISMISSAL',
        lines: ['Bans arbitrary sacking without', 'fair disciplinary warnings or', 'proper redundancy procedures.'],
      },
    ];

    const pGs = pillars.map(p => {
      const pg = G(g);
      const rect = E('rect', { x: p.x, y: p.y, width: p.w, height: p.h, rx: 14, fill: '#111E2D', stroke: p.col, 'stroke-width': 3 }, pg);
      T(pg, p.x + 18, p.y + 34, p.title, { size: 18, weight: 800, fill: p.col });
      p.lines.forEach((ln, i) => T(pg, p.x + 18, p.y + 68 + i * 28, ln, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB }));
      return { pg, rect };
    });

    g.highlight = mask => {
      pGs.forEach((p, i) => {
        const on = mask[i];
        op(p.pg, on ? 1 : 0.34);
        attr(p.rect, 'stroke-width', on ? 4.5 : 2);
      });
    };
    g.highlight([1, 1, 1, 1]);
    return g;
  }

  /* ---- Bespoke SVG 2: SunnySide Café Ltd Profit Bridge Chart ---- */
  function buildProfitBridge(parent) {
    const g = G(parent);
    E('rect', { x: -375, y: -210, width: 750, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.accent, 'stroke-width': 4 }, g);
    T(g, 0, -168, 'SUNNYSIDE CAF\u00c9 LTD: WAGE HIKE vs TRAINING GAIN', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, -142, '12 baristas \u00d7 20 hrs \u00d7 50 wks = 12,000 hrs/yr', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

    // Baseline axis at y = 62
    E('line', { x1: -330, y1: 62, x2: 330, y2: 62, stroke: '#64748B', 'stroke-width': 3 }, g);

    // Bar 1: -£12,000 wage rise
    const b1 = E('rect', { x: -295, y: 62, width: 150, height: 0, rx: 10, fill: BUS.bad }, g);
    T(g, -220, 92, 'Min Wage +\u00a31/hr', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    T(g, -220, 114, '(\u00a310.50 \u2192 \u00a311.50)', { size: 14, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
    const l1 = T(g, -220, -76, '\u2212\u00a312,000', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

    // Bar 2: +£15,200 net training gain (£17,000 - £1,800)
    const b2 = E('rect', { x: -75, y: 62, width: 150, height: 0, rx: 10, fill: BUS.good }, g);
    T(g, 0, 92, 'Net Training Gain', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(g, 0, 114, '\u00a317,000 \u2212 \u00a31,800 fee', { size: 14, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
    const l2 = T(g, 0, -114, '+\u00a315,200', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });

    // Bar 3: +£3,200 net annual profit rise
    const b3 = E('rect', { x: 145, y: 62, width: 150, height: 0, rx: 10, fill: BUS.gold }, g);
    T(g, 220, 92, 'Net Profit Change', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 220, 114, '+\u00a315,200 \u2212 \u00a312,000', { size: 14, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
    const l3 = T(g, 220, 4, '+\u00a33,200', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    const foot = chip(g, 'HIGHER PRODUCTIVITY BEATS THE WAGE HIKE BY +\u00a33,200!', { size: 18, fill: '#0F3326', stroke: BUS.good, sw: 2.5, color: '#56D69B', h: 38 });
    tr(foot, 0, 166);

    g.set = p => {
      const k1 = easeOut(clamp(p * 3));
      const k2 = easeOut(clamp(p * 3 - 0.8));
      const k3 = easeOut(clamp(p * 3 - 1.6));
      const h1 = 128 * k1, h2 = 162 * k2, h3 = 48 * k3;
      attr(b1, 'y', 62 - h1); attr(b1, 'height', h1); op(l1, k1);
      attr(b2, 'y', 62 - h2); attr(b2, 'height', h2); op(l2, k2);
      attr(b3, 'y', 62 - h3); attr(b3, 'height', h3); op(l3, k3);
      op(foot, k3);
    };
    g.set(1);
    return g;
  }

  const shieldSvg = buildLawShield(d.fg);
  const bridgeSvg = buildProfitBridge(d.fg);

  const cTurn = busCard(d.fg, '**LABOUR TURNOVER (%) & GRADE-9 AJIM:**\n\u2022 **Labour Turnover (%)** = (Staff Leaving \u00f7 Average Staff) \u00d7 100\n\u2022 **A**nswer \u00b7 **J**ustify both sides in **AO2 role context** \u00b7 **I**t depends on \u00b7 **M**ost important factor\n\u2022 Anchor in the exact role: a **forklift driver** differs totally from a **barista**!', {
    w: 745, size: 26, stroke: BUS.gold, tab: 'FORMULAS & AJIM', tabCol: '#B45309', boldFill: '#FFE45C',
  });

  d.shot(0, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('disc') - 0.05, { set: 'stage', cast: { stake: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hs') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('nmw') - 0.05, { set: 'stage', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'neutral' } } })
    .shot(at('sunny1') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('turn') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'smug' } } });

  d.pop(shieldSvg, at('intro') + 0.06, end('nmw') + 0.2, 765, 385);
  d.pop(bridgeSvg, at('sunny1') + 0.06, end('sunny2') + 0.2, 765, 385);
  d.pop(cTurn, at('turn') + 0.08, end('turn') + 0.25, 770, 380);

  return t => {
    d.upd(t);
    if (t >= at('intro') && t < at('sunny1')) {
      if (t < at('disc')) shieldSvg.highlight([1, 1, 1, 1]);
      else if (t < at('hs')) shieldSvg.highlight([1, 0, 0, 1]);
      else if (t < at('nmw')) shieldSvg.highlight([0, 0, 1, 0]);
      else shieldSvg.highlight([0, 1, 0, 0]);
    }
    if (t >= at('sunny1') && t < at('turn')) {
      const p = t < at('sunny2')
        ? 0.34 * clamp((t - at('sunny1')) / Math.max(0.1, end('sunny1') - at('sunny1') - 0.8))
        : 0.34 + 0.66 * clamp((t - at('sunny2')) / Math.max(0.1, end('sunny2') - at('sunny2') - 1.0));
      bridgeSvg.set(p);
    }
  };
});
