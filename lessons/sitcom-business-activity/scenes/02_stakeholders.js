/* Scene 2: Stakeholders & conflicting objectives.
   Shareholder-inside-Stakeholder concentric diagram -> VeloPlc £40m automation flashpoint ->
   SHOWPIECE: Animated Stakeholder Tug-of-War Conflict Map (Internal hub vs External ring + pulsing trade-off bolts) ->
   Animated Harbour Hotel Ltd Wage-vs-Profit Calculation Board (£220k -> £140k, -36.4%) -> Short-run vs Long-run AJIM bridge. */
scene('stakeholders', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake');

  /* Concentric Shareholder inside Stakeholder diagram */
  const vennG = G(d.fg);
  E('rect', { x: -360, y: -210, width: 720, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.violet, 'stroke-width': 4 }, vennG);
  T(vennG, 0, -162, 'STAKEHOLDER  vs  SHAREHOLDER', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('ellipse', { cx: 0, cy: 14, rx: 300, ry: 142, fill: 'rgba(167,139,250,0.16)', stroke: BUS.violet, 'stroke-width': 3.5 }, vennG);
  T(vennG, 0, -90, 'ALL STAKEHOLDERS (affected by the business)', { size: 21, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(vennG, -195, 16, 'Employees\nCustomers\nSuppliers', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 30 });
  T(vennG, 195, 16, 'Banks\nCommunity\nGovernment', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 30 });
  const shCircle = G(vennG); tr(shCircle, 0, 32);
  E('ellipse', { cx: 0, cy: 0, rx: 108, ry: 74, fill: 'rgba(16,185,129,0.28)', stroke: BUS.emerald, 'stroke-width': 3.5 }, shCircle);
  T(shCircle, 0, -10, 'SHAREHOLDERS', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(shCircle, 0, 18, 'Own shares\n(Ltd / PLC)', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 23 });
  T(vennG, 0, 184, 'Every shareholder is a stakeholder — NOT vice versa!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* VeloPlc £40m automation flashpoint */
  const cmpVelo = busCompare(d.fg,
    { title: 'CHEERING AT VELOPLC', col: BUS.good, body: '£40m robotic arms cut unit costs **22%**:\n• **Shareholders** → higher long-run profit & dividends\n• **Customers** → lower prices & quality' },
    { title: 'PROTESTING OUTSIDE', col: BUS.bad, body: '**180 workers** replaced:\n• **Employees / Unions** → redundancy\n• **Local Community** → lost shop spending' },
    { w: 740 }
  );

  /* SHOWPIECE: Animated Stakeholder Tug-of-War Conflict Map */
  const mapG = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, mapG);
  T(mapG, 0, -195, 'STAKEHOLDER TUG-OF-WAR CONFLICT MAP', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Central Internal Hub
  E('rect', { x: -135, y: -88, width: 270, height: 176, rx: 18, fill: 'rgba(16,185,129,0.18)', stroke: BUS.emerald, 'stroke-width': 3.5 }, mapG);
  T(mapG, 0, -54, 'INTERNAL HUB', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mapG, 0, -22, 'Owners / Shareholders', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(mapG, 0, 8, 'Managers / Directors', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(mapG, 0, 38, 'Employees', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(mapG, 0, 70, '⚡ Wages vs Dividends', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 4 External Stakeholder Nodes
  const extNodes = [
    { x: -268, y: -110, title: 'CUSTOMERS', sub: 'Low price & quality', col: BUS.sky },
    { x: -268, y: 108, title: 'SUPPLIERS', sub: 'Fast pay & orders', col: BUS.gold },
    { x: 268, y: -110, title: 'COMMUNITY', sub: 'Jobs & clean air', col: BUS.violet },
    { x: 268, y: 108, title: 'GOVT & BANKS', sub: 'Tax, laws & loans', col: BUS.rose },
  ];
  const extEls = extNodes.map(n => {
    const ng = G(mapG); tr(ng, n.x, n.y);
    E('rect', { x: -94, y: -42, width: 188, height: 84, rx: 14, fill: '#112233', stroke: n.col, 'stroke-width': 3 }, ng);
    T(ng, 0, -10, n.title, { size: 19, weight: 800, anchor: 'middle', fill: n.col });
    T(ng, 0, 20, n.sub, { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return ng;
  });

  // Animated Tug-of-War Conflict Arrows & Tension Pills
  const clashLayer = G(mapG);
  const cLines = [
    [-174, -84, -135, -48],
    [-174, 84, -135, 48],
    [174, -84, 135, -48],
    [174, 84, 135, 48],
  ].map(([x1, y1, x2, y2]) => E('line', { x1, y1, x2, y2, stroke: '#FF6B6B', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, clashLayer));
  const pillStrip = G(clashLayer); tr(pillStrip, 0, 194);
  E('rect', { x: -350, y: -26, width: 700, height: 52, rx: 12, fill: 'rgba(239,68,68,0.2)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, pillStrip);
  T(pillStrip, 0, 7, '90d credit vs Suppliers  ·  Cheap inputs vs Quality  ·  Depot jobs vs Noise', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* Animated Harbour Hotel Ltd Wage-vs-Profit Calculation Board */
  const hotelG = G(d.fg);
  E('rect', { x: -365, y: -225, width: 730, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.emerald, 'stroke-width': 4 }, hotelG);
  const hTab = chip(hotelG, 'WORKED EXAMPLE · HARBOUR HOTEL LTD', { size: 20, fill: '#047857', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(hTab, 0, -225);
  T(hotelG, 0, -162, '40 staff × £25,000  =  £1,000,000 annual wage bill', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hotelG, 0, -120, '8% pay rise  =  +£80,000 extra cost  (+£2,000 per employee)', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Before vs After Operating Profit Bars
  T(hotelG, -320, -58, 'BEFORE PAY RISE', { size: 20, weight: 800, fill: '#94A3B8' });
  E('rect', { x: -320, y: -44, width: 500, height: 40, rx: 10, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2 }, hotelG);
  E('rect', { x: -320, y: -44, width: 480, height: 40, rx: 10, fill: BUS.emerald }, hotelG);
  T(hotelG, 198, -16, '£220,000', { size: 24, weight: 800, fill: '#56D69B' });

  T(hotelG, -320, 44, 'AFTER 8% PAY RISE (−£80,000)', { size: 20, weight: 800, fill: '#FCA5A5' });
  E('rect', { x: -320, y: 58, width: 500, height: 40, rx: 10, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2 }, hotelG);
  const hNewBar = E('rect', { x: -320, y: 58, width: 480, height: 40, rx: 10, fill: BUS.gold }, hotelG);
  const hCutBar = E('rect', { x: -320 + 305, y: 58, width: 175, height: 40, rx: 6, fill: 'rgba(239,68,68,0.45)', stroke: '#FF6B6B', 'stroke-width': 2 }, hotelG);
  const hNewVal = T(hotelG, 198, 86, '£140,000', { size: 24, weight: 800, fill: '#FFE45C' });
  const hDrop = chip(hotelG, 'OPERATING PROFIT DROPS 36.4%  (Employees +£2k vs Shareholders −£80k)', { size: 17, fill: 'rgba(239,68,68,0.22)', stroke: '#FF6B6B', sw: 2.5, color: '#FCA5A5' });
  tr(hDrop, 0, 165);

  /* Short-run vs Long-run AJIM Evaluation Bridge */
  const cLong = busCard(d.fg, '**GRADE-9 AJIM EVALUATION PIVOT:**\n• **Short run:** +8% pay cuts profit by £80k (conflict!).\n• **Long run:** Fair wages cut **staff turnover & hiring costs**, boost service, and grow **long-term shareholder value**!', {
    w: 720, size: 27, tab: 'TIME HORIZON PIVOT', tabCol: '#047857', stroke: BUS.emerald, boldFill: '#56D69B',
  });

  d.shot(0, { conf: 'stake', cast: { stake: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('velo') - 0.05, { set: 'stage', cast: { stake: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('velo2') - 0.05, { set: 'stage', cast: { stake: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('groups') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('clash') - 0.05, { set: 'stage', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'shock' } } })
    .shot(at('hotel') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'deadpan' } } })
    .shot(at('longrun') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'happy' } } });

  d.pop(vennG, at('def') + 0.06, end('def') + 0.2, 775, 390);
  d.pop(cmpVelo, at('velo') + 0.06, end('velo2') + 0.2, 775, 385);
  d.pop(mapG, at('groups') + 0.06, end('clash') + 0.2, 775, 395);
  d.pop(hotelG, at('hotel') + 0.06, end('hotel') + 0.2, 775, 395);
  d.pop(cLong, at('longrun') + 0.08, end('longrun') + 0.25, 770, 385);

  return t => {
    d.upd(t);
    if (t >= at('def') && t < at('velo')) {
      const p = P(t, mid('def', 0.35), 0.45, pop);
      op(shCircle, p); tr(shCircle, 0, 32, 0.7 + 0.3 * p);
    }
    if (t >= at('groups') && t < at('hotel')) {
      const pExt = P(t, mid('groups', 0.4), 0.5, pop);
      extEls.forEach(el => op(el, pExt));
      const pCl = P(t, at('clash') + 0.06, 0.45, pop);
      op(clashLayer, pCl);
      if (pCl > 0) {
        const pulse = 0.55 + 0.45 * wave(t, 0.9);
        cLines.forEach(ln => { ln.style.opacity = pulse.toFixed(3); });
      }
    }
    if (t >= at('hotel') && t < at('longrun')) {
      const pDrop = P(t, mid('hotel', 0.40), 1.0, easeOut);
      // 140/220 * 480 = 305.45px
      attr(hNewBar, 'width', lerp(480, 305, pDrop));
      op(hCutBar, pDrop);
      op(hNewVal, P(t, mid('hotel', 0.50), 0.35, linear));
      op(hDrop, P(t, mid('hotel', 0.62), 0.35, pop));
    }
  };
});
