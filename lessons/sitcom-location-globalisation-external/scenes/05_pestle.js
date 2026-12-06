/* Scene 5: PESTLE, legislation, ethics & pressure groups.
   SHOWPIECE: Animated 6-Spoke PESTLE Radar -> Consumer & Competition law ->
   ChocLux Plc 72-hour drone boycott shock (-18% shares) -> 3 Pressure-group levers + Greenwashing stamp ->
   BeanPure Ltd +£35,000/month Fairtrade profit lift & Tony's Chocolonely -> Evaluation (Consumer brand vs B2B). */
scene('pestle', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* ---- Bespoke Visual 1: Animated 6-Spoke PESTLE Radar ---- */
  function buildPestleRadar(parent) {
    const g = G(parent);
    const w = 736, h = 474;
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.accent, 'stroke-width': 4 }, g);
    T(g, 0, -h / 2 + 38, 'PESTLE EXTERNAL ENVIRONMENT RADAR', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    const cy = 22, R = 122;
    [0.5, 1].forEach(k => {
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const a = -Math.PI / 2 + i * Math.PI / 3;
        pts.push(`${(Math.cos(a) * R * k).toFixed(1)},${(cy + Math.sin(a) * R * k).toFixed(1)}`);
      }
      E('polygon', { points: pts.join(' '), fill: k === 1 ? 'rgba(16,185,129,0.08)' : 'none', stroke: 'rgba(148,163,184,0.35)', 'stroke-width': 2 }, g);
    });
    const sweep = E('line', { x1: 0, y1: cy, x2: 0, y2: cy - R, stroke: BUS.accent, 'stroke-width': 4 }, g);
    E('circle', { cx: 0, cy, r: 10, fill: '#FFE45C' }, g);

    // 6 clean non-overlapping callout boxes at the 6 clock positions
    const specs = [
      ['P', 'Political', 'Trade deals, subsidies', 0, -148, BUS.sky],
      ['E', 'Economic', 'Rates, taxes, inflation', 218, -74, BUS.gold],
      ['S', 'Social', 'Ageing, vegan trends', 218, 74, BUS.rose],
      ['T', 'Technological', 'AI, e-comm, EPOS', 0, 152, BUS.violet],
      ['L', 'Legal', 'Consumer & cartel law', -218, 74, '#F97316'],
      ['E', 'Environmental', 'Net-zero, plastic tax', -218, -74, BUS.good],
    ];
    const items = specs.map(([ltr, name, desc, x, y, col], i) => {
      const ig = G(g); tr(ig, x, cy + y);
      const bw = 242, bh = 58;
      E('rect', { x: -bw / 2, y: -bh / 2, width: bw, height: bh, rx: 14, fill: 'rgba(30,41,59,0.96)', stroke: col, 'stroke-width': 2.8 }, ig);
      E('circle', { cx: -bw / 2 + 24, cy: 0, r: 16, fill: col }, ig);
      T(ig, -bw / 2 + 24, 7, ltr, { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
      T(ig, -bw / 2 + 48, -4, name, { size: 18, weight: 800, fill: '#FFFFFF' });
      T(ig, -bw / 2 + 48, 17, desc, { size: 15, weight: 600, fill: '#CBD5E1', font: FB });
      return { ig, a: -Math.PI / 2 + i * Math.PI / 3 };
    });

    g.upd = (t, prog) => {
      const a = -Math.PI / 2 + (t * 0.95) % TAU;
      attr(sweep, 'x2', Math.cos(a) * R);
      attr(sweep, 'y2', cy + Math.sin(a) * R);
      items.forEach((it, i) => {
        const show = clamp(prog * 6.5 - i);
        op(it.ig, show);
      });
    };
    g.upd(0, 1);
    return g;
  }

  /* ---- Bespoke Visual 2: ChocLux Plc Pressure-Group Shock ---- */
  function buildChocLux(parent) {
    const g = G(parent);
    const w = 736, h = 468;
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.bad, 'stroke-width': 4 }, g);
    T(g, 0, -h / 2 + 38, 'CHOCLUX PLC · LEGAL FLOOR VS ETHICAL SHOCK', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, -h / 2 + 68, '0 Laws Broken — Yet Viral Ethics Backlash Hits Within 72 Hours!', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

    // 3 Chain steps across top
    const mk = (cx, num, lbl, sub, col) => {
      const bg = G(g); tr(bg, cx, -50);
      E('rect', { x: -102, y: -62, width: 204, height: 124, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: col, 'stroke-width': 2.8 }, bg);
      T(bg, 0, -30, num, { size: 17, weight: 800, anchor: 'middle', fill: col });
      T(bg, 0, 2, lbl, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
      T(bg, 0, 34, sub, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
      return bg;
    };
    const s1 = mk(-228, 'STEP 1', 'Drone Video', 'Rainforest clearing', BUS.gold);
    const s2 = mk(0, 'STEP 2 (72 HRS)', '3 Chains Delist', 'Supermarkets pull bars', '#F97316');
    const s3 = mk(228, 'STEP 3', 'Shares −18%', 'Brand value plunges', BUS.bad);
    arrow(g, -124, -50, -106, -50, { color: BUS.gold, width: 4, head: 12 });
    arrow(g, 106, -50, 124, -50, { color: BUS.bad, width: 4, head: 12 });

    // Falling share-price sparkline panel at bottom
    E('rect', { x: -328, y: 42, width: 656, height: 158, rx: 14, fill: 'rgba(239,68,68,0.10)', stroke: 'rgba(239,68,68,0.45)', 'stroke-width': 2 }, g);
    T(g, -306, 72, 'CHOCLUX PLC SHARE PRICE (72-HOUR IMPACT)', { size: 17, weight: 800, fill: '#FCA5A5' });
    const dropPath = E('path', { d: 'M-295,100 L-120,104 L-10,108 L95,148 L220,178 L295,180', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, g);
    const dropLbl = T(g, 295, 134, '−18%!', { size: 42, weight: 800, anchor: 'end', fill: '#FF6B6B' });

    g.set = p => {
      op(s1, clamp(p * 3.5));
      op(s2, P(p, 0.25, 0.25, linear));
      op(s3, P(p, 0.50, 0.25, linear));
      attr(dropPath, 'stroke-dashoffset', (1 - easeOut(clamp((p - 0.3) / 0.65))).toFixed(4));
      op(dropLbl, P(p, 0.72, 0.25, pop));
    };
    g.set(1);
    return g;
  }

  /* ---- Bespoke Visual 3: BeanPure Ltd Fairtrade Contribution Lift ---- */
  function buildBeanPure(parent) {
    const g = G(parent);
    const w = 736, h = 468;
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.good, 'stroke-width': 4 }, g);
    T(g, 0, -h / 2 + 38, 'BEANPURE LTD · ETHICS CAN LIFT PROFIT!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

    const drawCol = (cx, title, col, lines) => {
      const cg = G(g); tr(cg, cx, -10);
      E('rect', { x: -162, y: -135, width: 324, height: 256, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 3 }, cg);
      T(cg, 0, -100, title, { size: 20, weight: 800, anchor: 'middle', fill: col });
      lines.forEach(([txt, c2], i) => T(cg, 0, -52 + i * 44, txt, { size: i === 3 ? 25 : 19, weight: 800, anchor: 'middle', fill: c2 || '#FFFFFF', font: i === 3 ? FD : FB }));
      return cg;
    };
    const c1 = drawCol(-174, 'BEFORE FAIRTRADE', BUS.sky, [
      ['Price £8.00 − VC £3.20', '#CBD5E1'],
      ['Contribution = £4.80 / bag', '#FFE45C'],
      ['Volume = 50,000 bags / mo', '#CBD5E1'],
      ['£240,000 / month', BUS.sky],
    ]);
    const c2 = drawCol(174, 'AFTER FAIRTRADE USP', BUS.good, [
      ['Price £9.00 − VC £4.00 (+80p)', '#CBD5E1'],
      ['Contribution = £5.00 / bag', '#FFE45C'],
      ['Volume +10% = 55,000 bags', '#56D69B'],
      ['£275,000 / month', '#56D69B'],
    ]);
    const badge = chip(g, '+£35,000 / MONTH HIGHER CONTRIBUTION · LIKE TONY\'S CHOCOLONELY!', { size: 19, fill: '#15803D', stroke: '#FFE45C', sw: 2.5, color: '#FFFFFF' });
    tr(badge, 0, 178);

    g.set = p => {
      op(c1, clamp(p * 3));
      op(c2, P(p, 0.35, 0.3, linear));
      op(badge, P(p, 0.7, 0.3, pop));
    };
    g.set(1);
    return g;
  }

  const radar = buildPestleRadar(d.fg);
  const cLaw = busCompare(d.fg,
    { title: 'CONSUMER PROTECTION', col: BUS.sky, body: 'Safe goods, accurate descriptions & **refund rights**.\nRaises short-run testing costs, builds **trust** & cuts recall lawsuits.' },
    { title: 'COMPETITION LAW', col: BUS.gold, body: 'Bans price-fixing **cartels** (illegal rival collusion) & predatory **monopoly abuse**.\nProtects smaller SMEs & shopper choice.' },
    { w: 730 });
  const choc = buildChocLux(d.fg);
  const sTact = busSteps(d.fg, 'PRESSURE-GROUP LEVERS (GREENPEACE / FAIRTRADE)', [
    ['BOYCOTTS', 'Consumer boycotts & viral social-media shaming'],
    ['PROTESTS', 'Direct-action protests at stores or AGMs'],
    ['LOBBYING', 'Lobbying governments for stricter green/labour laws'],
  ], { w: 735, stroke: BUS.rose });
  const stmpGreen = busStamp(d.fg, 'NO GREENWASHING!', '#EF4444');
  const bean = buildBeanPure(d.fg);
  const cEval = busCard(d.fg,
    '**Grade-9 Evaluation — When Do Boycotts Succeed?**\n• **HIGH Impact:** Visible branded consumer firms with **close substitutes** (coffee chains, fashion, supermarkets).\n• **LOWER Impact:** Obscure **B2B** industrial monopolies with few rivals!',
    { w: 720, size: 27, tab: 'PRESSURE-GROUP AJIM', tabCol: '#6D28D9', stroke: BUS.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { kai: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('law') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('choclux') - 0.05, { set: 'stage', cast: { stake: { x: 195, y: 485, s: 0.92, mood: 'shock' } } })
    .shot(at('tactics') - 0.05, { set: 'stage', cast: { stake: { x: 195, y: 485, s: 0.92, mood: 'annoyed' } } })
    .shot(at('bean') - 0.05, { set: 'stage', cast: { margin: { x: 195, y: 485, s: 0.92, mood: 'happy' } } })
    .shot(at('eval') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 250, y: 445, s: 1.02, mood: 'happy' } } });

  d.pop(radar, at('radar') + 0.06, end('radar') + 0.25, 765, 385);
  d.pop(cLaw, at('law') + 0.08, end('law') + 0.2, 765, 380);
  d.pop(choc, at('choclux') + 0.06, end('choclux') + 0.25, 765, 385);
  d.pop(sTact, at('tactics') + 0.06, end('tactics') + 0.25, 765, 340);
  d.pop(stmpGreen, mid('tactics', 0.62), end('tactics') + 0.25, 765, 560);
  d.pop(bean, at('bean') + 0.06, end('bean') + 0.25, 765, 385);
  d.pop(cEval, at('eval') + 0.08, end('eval') + 0.3, 775, 375);

  return t => {
    d.upd(t);
    if (t >= at('radar') - 0.05 && t < at('law')) {
      const p = clamp((t - at('radar')) / Math.max(0.1, (end('radar') - at('radar')) * 0.82));
      radar.upd(t, p);
    }
    if (t >= at('choclux') - 0.05 && t < at('tactics')) {
      const p = clamp((t - at('choclux')) / Math.max(0.1, (end('choclux') - at('choclux')) * 0.85));
      choc.set(p);
    }
    if (t >= at('tactics') - 0.05 && t < at('bean')) {
      const p = clamp((t - at('tactics')) / Math.max(0.1, (end('tactics') - at('tactics')) * 0.6));
      sTact.step(1 + p * 2.5);
      if (t >= mid('tactics', 0.62) && t < end('tactics') + 0.25) stmpGreen.set(P(t, mid('tactics', 0.62), 0.35, linear));
    }
    if (t >= at('bean') - 0.05 && t < at('eval')) {
      const p = clamp((t - at('bean')) / Math.max(0.1, (end('bean') - at('bean')) * 0.82));
      bean.set(p);
    }
  };
});
