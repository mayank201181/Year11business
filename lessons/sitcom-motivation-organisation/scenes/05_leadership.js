/* Scene 5: Centralised vs Decentralised, Leadership Styles & Edexcel 4BS1 AJIM Exam Craft.
   Bespoke SVG: Animated Leadership & Power Continuum (Autocratic / Centralised -> Democratic ->
   Laissez-faire / Decentralised) + BiteKing / McDonald's Hybrid + 20-Branch Café Bulk-Buying Maths. */
scene('leadership', S => {
  const { at, end } = S;
  const d = busDirector(S);

  d.add('stage', busStageBg(d.bg));
  d.add('room', busRoom(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* ---- Bespoke SVG: Leadership & Power Continuum ---- */
  function buildLeadershipContinuum(parent) {
    const g = G(parent);
    E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, g);
    T(g, 0, -184, 'LEADERSHIP CONTINUUM & LOCUS OF POWER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    // Power wedge bar
    E('polygon', { points: '-340,-152 340,-152 -340,-104', fill: 'rgba(239,68,68,0.28)' }, g);
    E('polygon', { points: '340,-152 340,-104 -340,-104', fill: 'rgba(34,197,94,0.28)' }, g);
    E('rect', { x: -340, y: -152, width: 680, height: 48, rx: 8, fill: 'none', stroke: '#64748B', 'stroke-width': 2 }, g);
    T(g, -326, -130, 'Leader Control & Centralised \u2191', { size: 15, weight: 800, fill: '#FCA5A5' });
    T(g, 326, -113, 'Team Autonomy & Decentralised \u2191', { size: 15, weight: 800, anchor: 'end', fill: '#56D69B' });

    // Sliding marker
    const slider = E('circle', { cx: -228, cy: -128, r: 10, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, g);

    // 3 Style Cards
    const cards = [
      {
        x: -234, title: 'AUTOCRATIC', col: BUS.bad, bg: '#26141A',
        lines: ['1-way downward orders', 'Best: urgent crises or', 'unskilled / high-risk', 'Risk: skilled turnover', 'Fits: Taylor & Tall'],
      },
      {
        x: 0, title: 'DEMOCRATIC', col: BUS.sky, bg: '#0F2537',
        lines: ['2-way consultation', 'Delegates fairly & taps', 'frontline team ideas', 'Risk: slower in crisis', 'Fits: Maslow Esteem'],
      },
      {
        x: 234, title: 'LAISSEZ-FAIRE', col: BUS.good, bg: '#0D2920',
        lines: ['"Let it be" hands-off', 'Valve & Supercell pods', '(5\u201310 expert staff)', 'Risk: drift / missed KPIs', 'Fits: Self-Actualisation'],
      },
    ].map(cd => {
      const cg = G(g);
      E('rect', { x: cd.x - 108, y: -82, width: 216, height: 244, rx: 14, fill: cd.bg, stroke: cd.col, 'stroke-width': 3 }, cg);
      T(cg, cd.x, -48, cd.title, { size: 19, weight: 800, anchor: 'middle', fill: cd.col });
      cd.lines.forEach((ln, k) => {
        const fill = k === 3 ? '#FCA5A5' : (k === 4 ? '#FFE45C' : '#F8FAFC');
        T(cg, cd.x, -10 + k * 36, ln, { size: 15.5, weight: k >= 3 ? 800 : 700, anchor: 'middle', fill, font: FB });
      });
      return cg;
    });

    const foot = chip(g, 'No style is always best \u2014 judge by urgency, skill & clarity!', {
      size: 18, fill: '#1E293B', stroke: BUS.gold, sw: 2.5, color: '#FFE45C', h: 40,
    });
    tr(foot, 0, 190);

    g.setPhase = (phase, prog) => {
      if (phase === 1) {
        // Autocratic -> Democratic
        const f = clamp(prog);
        op(cards[0], f < 0.55 ? 1 : 0.45);
        op(cards[1], f >= 0.45 ? 1 : 0.35);
        op(cards[2], 0.32);
        attr(slider, 'cx', lerp(-234, 0, ease(clamp((f - 0.35) * 2.2))));
      } else {
        // Laissez-faire
        op(cards[0], 0.38);
        op(cards[1], 0.42);
        op(cards[2], 1);
        attr(slider, 'cx', lerp(0, 234, easeOut(clamp(prog * 1.6))));
      }
    };
    return g;
  }

  const cBite = busCard(d.fg, '**BITEKING: STRICT CENTRALISATION FLOP**\n\u2022 London HQ dictates identical beef menus across **40 countries**\n\u2022 Sales soar in **UK & USA** \u2014 yet flop in **India & Japan**!\n\u2022 Why? Ignored local cultural & dietary tastes', {
    w: 735, size: 26, stroke: BUS.bad, tab: 'GLOBAL CASE', tabCol: '#B91C1C', boldFill: '#FCA5A5',
  });

  const cCent = busCard(d.fg, '**CENTRALISED HEAD-OFFICE CONTROL:**\n\u2713  Uniform **brand consistency** & rapid crisis direction\n\u2713  **Purchasing economies of scale** (bulk-buying discounts)\n\u2717  Misses local tastes & demotivates branch managers!', {
    w: 735, size: 26, stroke: BUS.violet, tab: 'CENTRALISED', tabCol: '#6D28D9', boldFill: '#FFE45C',
  });

  const cDecent = busCompare(d.fg,
    { title: 'DECENTRALISED', body: 'Delegates power to local branches for **rapid cultural fit** & manager empowerment.\nRisk: inconsistent quality or lost bulk discounts.', col: BUS.sky },
    { title: 'McDONALD\u2019S HYBRID', body: '**Centralise:** logo, hygiene & bulk potatoes.\n**Decentralise:** India\u2019s **McAloo Tikki** & Japan\u2019s **Teriyaki Burger**!', col: BUS.good },
    { w: 745 }
  );

  const sBulk = busSteps(d.fg, '20-BRANCH CAF\u00c9: PURCHASING ECONOMIES MATHS', [
    ['Local Spend', '20 \u00d7 150 kg \u00d7 \u00a314/kg = **\u00a342,000 / mo**'],
    ['15% Discount', 'Central bulk buying saves **\u00a36,300 / mo**'],
    ['Van Delivery', 'Central distribution costs **\u2212\u00a33,200 / mo**'],
    ['Net Saving', '\u00a36,300 \u2212 \u00a33,200 = **\u00a33,100 net / mo**'],
  ], { w: 745, stroke: BUS.gold });

  const leadSvg = buildLeadershipContinuum(d.fg);

  const cExam = busCard(d.fg, '**EDEXCEL 4BS1 COMMAND-WORD & AJIM CRAFT:**\n\u2022 **3-mark Explain:** Point \u2192 Because \u2192 Therefore (**NO context needed!**)\n\u2022 **6m Analyse / 9m Justify / 12m Evaluate:** weave **AO2 context** throughout\n\u2022 Close with **AJIM:** **A**nswer \u2192 **J**ustify both sides \u2192 **I**t depends on \u2192 **M**ost important factor', {
    w: 745, size: 25, stroke: BUS.accent, tab: 'GRADE 9 AJIM', tabCol: '#047857', boldFill: '#56D69B',
  });

  d.shot(0, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('cent') - 0.05, { conf: 'stake', cast: { stake: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('decent') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('bulk') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('lead1') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'neutral' } } })
    .shot(at('lead2') - 0.05, { set: 'stage', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('exam') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(cBite, at('bite') + 0.06, end('bite') + 0.2, 765, 385);
  d.pop(cCent, at('cent') + 0.06, end('cent') + 0.2, 775, 385);
  d.pop(cDecent, at('decent') + 0.06, end('decent') + 0.2, 765, 385);
  d.pop(sBulk, at('bulk') + 0.06, end('bulk') + 0.2, 765, 385);
  d.pop(leadSvg, at('lead1') + 0.06, end('lead2') + 0.2, 765, 385);
  d.pop(cExam, at('exam') + 0.06, end('exam') + 0.3, 765, 385);

  return t => {
    d.upd(t);
    if (t >= at('bulk') && t < at('lead1')) {
      sBulk.step(1 + 4 * clamp((t - at('bulk')) / Math.max(0.1, end('bulk') - at('bulk') - 0.8)));
    }
    if (t >= at('lead1') && t < at('exam')) {
      if (t < at('lead2')) {
        leadSvg.setPhase(1, (t - at('lead1')) / Math.max(0.1, end('lead1') - at('lead1')));
      } else {
        leadSvg.setPhase(2, (t - at('lead2')) / Math.max(0.1, end('lead2') - at('lead2') - 0.6));
      }
    }
  };
});
