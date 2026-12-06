/* Scene 1: Business location decisions. Hairdresser vs steelworks vs rural Welsh footloose barn ->
   SHOWPIECE: Animated Location Factor Radar / Cost-vs-Market Map (7 drivers) ->
   Clustering & FDI grants -> Animated Loom & Thread Ltd Site City vs Site Retail Park profit chart ->
   AO2 Context & AJIM exam conclusion. */
scene('location', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* ---- Bespoke Visual 1: Location Factor Radar / Cost-vs-Market Map ---- */
  function buildLocationRadar(parent) {
    const g = G(parent);
    const w = 730, h = 470;
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.accent, 'stroke-width': 4 }, g);
    T(g, 0, -h / 2 + 40, 'LOCATION FACTOR RADAR · COST VS MARKET MAP', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });

    // Quadrant axes inside map area (centred at 0, 22)
    const cx = 0, cy = 26, rx = 250, ry = 148;
    E('ellipse', { cx, cy, rx: rx * 0.92, ry: ry * 0.92, fill: 'none', stroke: 'rgba(16,185,129,0.22)', 'stroke-width': 2, 'stroke-dasharray': '7 6' }, g);
    E('ellipse', { cx, cy, rx: rx * 0.54, ry: ry * 0.54, fill: 'none', stroke: 'rgba(56,189,248,0.22)', 'stroke-width': 2 }, g);
    E('line', { x1: -315, y1: cy, x2: 315, y2: cy, stroke: '#475569', 'stroke-width': 2.5 }, g);
    E('line', { x1: cx, y1: cy - 165, x2: cx, y2: cy + 165, stroke: '#475569', 'stroke-width': 2.5 }, g);

    // Axis endpoint labels
    T(g, -335, cy - 12, 'LOW RENT', { size: 17, weight: 800, anchor: 'start', fill: BUS.sky });
    T(g, 335, cy - 12, 'HIGH FOOTFALL', { size: 17, weight: 800, anchor: 'end', fill: BUS.gold });
    T(g, cx, cy - 172, 'HEAVY LOGISTICS & PORTS', { size: 17, weight: 800, anchor: 'middle', fill: '#F97316' });
    T(g, cx, cy + 186, 'FOOTLOOSE DIGITAL & BROADBAND', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

    // Sweep hand
    const sweep = E('line', { x1: cx, y1: cy, x2: cx, y2: cy - 140, stroke: BUS.accent, 'stroke-width': 3.5, opacity: 0.7 }, g);

    // 7 Factor nodes positioned cleanly around the Cost-vs-Market plane
    const factors = [
      ['1. Market', 195, -82, BUS.gold],
      ['2. Raw Materials', -195, -94, '#F97316'],
      ['3. Labour / Skills', 160, 122, BUS.sky],
      ['4. Land Rent', -215, 76, '#A78BFA'],
      ['5. Broadband / Ports', -30, 134, '#56D69B'],
      ['6. Competitors', 220, 56, BUS.rose],
      ['7. Govt Grants (FDI)', -95, -24, BUS.teal],
    ];
    const nodes = factors.map(([lbl, x, y, col]) => {
      const ng = G(g); tr(ng, x, cy + y);
      const ringEl = E('circle', { r: 16, fill: glow(col), opacity: 0.8 }, ng);
      E('circle', { r: 8, fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, ng);
      const bw = textWidth(lbl, 18, FB, 700) + 22;
      E('rect', { x: -bw / 2, y: -38, width: bw, height: 28, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2 }, ng);
      T(ng, 0, -19, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
      return { ng, ringEl };
    });

    g.upd = (t, prog) => {
      const a = (t * 0.9) % TAU;
      attr(sweep, 'x2', cx + Math.cos(a) * 195);
      attr(sweep, 'y2', cy + Math.sin(a) * 130);
      nodes.forEach((n, i) => {
        const show = clamp(prog * 7 - i);
        op(n.ng, show);
        tr(n.ringEl, 0, 0, 0.9 + 0.35 * wave(t, 1.4, i * 0.14));
      });
    };
    g.upd(0, 1);
    return g;
  }

  /* ---- Bespoke Visual 2: Loom & Thread Ltd Site Comparison Bars ---- */
  function buildLoomChart(parent) {
    const g = G(parent);
    const w = 730, h = 470;
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, g);
    T(g, 0, -h / 2 + 40, 'LOOM & THREAD LTD · SITE PROFITABILITY', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, -h / 2 + 70, 'Price £900 − Variable Cost £500 = £400 Contribution / Sofa', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

    // Left column: Site City
    const leftG = G(g); tr(leftG, -175, 10);
    E('rect', { x: -160, y: -152, width: 320, height: 310, rx: 16, fill: 'rgba(239,68,68,0.10)', stroke: BUS.bad, 'stroke-width': 3 }, leftG);
    T(leftG, 0, -120, 'SITE CITY (400 sofas)', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    const barC1 = E('rect', { x: -110, y: -88, width: 85, height: 0, rx: 8, fill: BUS.sky }, leftG);
    const barF1 = E('rect', { x: 25, y: -88, width: 85, height: 0, rx: 8, fill: BUS.bad }, leftG);
    T(leftG, -67, 68, 'Contrib\n£160k', { size: 18, weight: 800, anchor: 'middle', fill: BUS.sky, lh: 21 });
    T(leftG, 67, 68, 'Fixed\n£176k', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', lh: 21 });
    T(leftG, 0, 112, '£96k rent + £80k wages', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(leftG, 0, 142, 'OPERATING LOSS: −£16,000', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

    // Right column: Site Retail Park
    const rightG = G(g); tr(rightG, 175, 10);
    E('rect', { x: -160, y: -152, width: 320, height: 310, rx: 16, fill: 'rgba(16,185,129,0.12)', stroke: BUS.good, 'stroke-width': 3 }, rightG);
    T(rightG, 0, -120, 'RETAIL PARK (370 sofas)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
    const barC2 = E('rect', { x: -110, y: -88, width: 85, height: 0, rx: 8, fill: BUS.sky }, rightG);
    const barF2 = E('rect', { x: 25, y: -88, width: 85, height: 0, rx: 8, fill: '#F59E0B' }, rightG);
    T(rightG, -67, 68, 'Contrib\n£148k', { size: 18, weight: 800, anchor: 'middle', fill: BUS.sky, lh: 21 });
    T(rightG, 67, 68, 'Fixed\n£136k', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE68A', lh: 21 });
    T(rightG, 0, 112, '£42k rent + £14k vans + £80k', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(rightG, 0, 142, 'OPERATING PROFIT: +£12,000', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

    // Bottom delta pill
    const badge = chip(g, '+£28,000 BETTER DESPITE 30 FEWER SALES!', { size: 20, fill: '#15803D', stroke: '#FFFFFF', sw: 2.5, color: '#FFFFFF' });
    tr(badge, 0, 198);

    // Base line for bars is y = 42 inside leftG/rightG; max height 130px = £180k
    const setBar = (rect, val, p) => {
      const bh = (val / 180) * 130 * clamp(p);
      attr(rect, 'y', 42 - bh);
      attr(rect, 'height', bh);
    };
    g.set = (p1, p2) => {
      setBar(barC1, 160, p1); setBar(barF1, 176, p1);
      op(rightG, clamp(p2 * 2.5));
      setBar(barC2, 148, p2); setBar(barF2, 136, p2);
      op(badge, P(p2, 0.55, 0.45, linear));
    };
    g.set(1, 1);
    return g;
  }

  const cTri = busCompare(d.fg,
    { title: 'HIGH-STREET SERVICE', col: BUS.gold, body: '**Luxury Hairdresser**\nPays **£75,000** rent for walk-in **pedestrian footfall** close to customers.' },
    { title: 'BULK-REDUCING HEAVY', col: BUS.sky, body: '**Steelworks (40 mi out)**\nSits by a **deep-water port** — raw inputs are heavier than finished steel.' },
    { w: 720 });
  const cFoot = busCard(d.fg,
    '**FOOTLOOSE BUSINESS (Rural Welsh Design Barn):**\nNot tied to raw materials or passing shoppers — only needs **fast fibre broadband**, talent, and **low rent**!',
    { w: 710, size: 29, tab: 'FOOTLOOSE', tabCol: '#15803D', stroke: '#56D69B', boldFill: '#FFE45C' });
  const radar = buildLocationRadar(d.fg);
  const cCluster = busCard(d.fg,
    '**Clustering:** Luxury watch shops & cafés sit side by side because **comparison shopping** draws larger crowds.\n**Govt Regional Grants:** Cut upfront capital costs to lure **FDI** — always verify local worker skills!',
    { w: 710, size: 27, tab: 'CLUSTERING & FDI', tabCol: '#6D28D9', stroke: BUS.violet, boldFill: '#FFE45C' });
  const loom = buildLoomChart(d.fg);
  const cCtx = busCard(d.fg,
    '**Edexcel 4BS1 Context Rule:**\n• **Paper 1 SME café** → walk-in footfall.\n• **Paper 2 e-commerce warehouse** → motorway hub.\n• **9-Mark AJIM:** weigh **Fixed Costs vs Revenue** + **delivery/online**!',
    { w: 710, size: 27, tab: 'EXAM CONTEXT', tabCol: '#047857', stroke: BUS.accent, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { ms_ng: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('foot') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('radar') - 0.05, { set: 'stage', cast: { chart: { x: 200, y: 485, s: 0.92, mood: 'happy' } } })
    .shot(at('cluster') - 0.05, { conf: 'stake', cast: { stake: { x: 250, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('loom1') - 0.05, { set: 'stage', cast: { margin: { x: 200, y: 485, s: 0.92, mood: 'annoyed' } } })
    .shot(at('loom2') - 0.05, { set: 'stage', cast: { chart: { x: 200, y: 485, s: 0.92, mood: 'happy' } } })
    .shot(at('ctx') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 250, y: 445, s: 1.02, mood: 'happy' } } });

  d.pop(cTri, at('tri') + 0.08, end('tri') + 0.2, 765, 380);
  d.pop(cFoot, at('foot') + 0.08, end('foot') + 0.2, 765, 375);
  d.pop(radar, at('radar') + 0.06, end('radar') + 0.25, 765, 380);
  d.pop(cCluster, at('cluster') + 0.08, end('cluster') + 0.2, 775, 375);
  d.pop(loom, at('loom1') + 0.06, end('loom2') + 0.25, 765, 385);
  d.pop(cCtx, at('ctx') + 0.08, end('ctx') + 0.3, 775, 375);

  return t => {
    d.upd(t);
    if (t >= at('radar') - 0.05 && t < at('cluster')) {
      const p = clamp((t - at('radar')) / Math.max(0.1, (end('radar') - at('radar')) * 0.78));
      radar.upd(t, p);
    }
    if (t >= at('loom1') - 0.05 && t < at('ctx')) {
      const p1 = P(t, at('loom1') + 0.2, 1.4, easeOut);
      const p2 = t >= at('loom2') ? P(t, at('loom2') + 0.15, 1.4, easeOut) : 0;
      loom.set(p1, p2);
    }
  };
});
