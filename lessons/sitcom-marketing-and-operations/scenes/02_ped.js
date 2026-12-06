/* Scene 2: Market share, dynamic markets & Price Elasticity of Demand (PED).
   Animated Oatly 32.5% Market Share Ring -> Dynamic Markets & Share Trap -> Cinema A vs Smoothie Stall B ->
   SHOWPIECE: Animated Dual PED Demand Curves (Steep Inelastic vs Shallow Elastic) ->
   PED Revenue Memory Hook -> Animated Streaming Revenue Bar (£1.00m -> £1.125m) -> Grade-9 Variable Cost Stamp. */
scene('ped', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('chart');

  /* Bespoke Animated Oatly 32.5% Market Share Ring */
  const shareG = G(d.fg);
  E('rect', { x: -370, y: -225, width: 740, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.emerald, 'stroke-width': 4 }, shareG);
  const sTab = chip(shareG, 'WORKED EXAMPLE · OATLY UK MARKET SHARE', { size: 20, fill: '#047857', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(sTab, 0, -225);
  T(shareG, 0, -158, 'Market Share (%) = (Firm Sales ÷ Total Market) × 100', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left circular gauge
  const ringG = G(shareG); tr(ringG, -175, 22);
  E('circle', { r: 112, fill: 'none', stroke: '#1E293B', 'stroke-width': 28 }, ringG);
  const shareArc = E('circle', { r: 112, fill: 'none', stroke: BUS.emerald, 'stroke-width': 28, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1, transform: 'rotate(-90)' }, ringG);
  const sharePct = T(ringG, 0, 12, '32.5%', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ringG, 0, 44, 'OATLY SHARE', { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  // Right calculation card
  E('rect', { x: -10, y: -112, width: 345, height: 270, rx: 16, fill: '#112233', stroke: '#334155', 'stroke-width': 2.5 }, shareG);
  T(shareG, 162, -72, 'UK Oat-Milk Market: £240m', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(shareG, 162, -36, "Oatly's UK Sales: £78m", { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(shareG, 162, 12, '(£78m ÷ £240m) × 100', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(shareG, 162, 52, '= 0.325 × 100  =  32.5%', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(shareG, 162, 100, 'Market-leader perks:\nShelf bargaining · Bulk discounts', { size: 17, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB, lh: 23 });

  /* Dynamic Markets & Growing-Market Share Trap */
  const dynG = G(d.fg);
  E('rect', { x: -370, y: -220, width: 740, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, dynG);
  T(dynG, 0, -176, 'DYNAMIC MARKETS & THE GROWTH TRAP', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -340, y: -140, width: 680, height: 126, rx: 14, fill: '#112233', stroke: BUS.sky, 'stroke-width': 2.5 }, dynG);
  T(dynG, 0, -102, 'Tastes, e-commerce & new entrants shift constantly:', { size: 20, weight: 800, anchor: 'middle', fill: BUS.sky, font: FB });
  T(dynG, 0, -64, '• Kodak ignored digital cameras  ·  Blockbuster ignored streaming', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dynG, 0, -32, 'Fail to adapt → rapid collapse in market share!', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const trapBox = G(dynG); tr(trapBox, 0, 96);
  E('rect', { x: -340, y: -84, width: 680, height: 168, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 3 }, trapBox);
  T(trapBox, 0, -46, '⚠ EXAM TRAP: GROWING SALES ≠ GROWING SHARE!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trapBox, 0, -4, 'Your Sales: +5%    vs    Total Market Growth: +20%', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(trapBox, 0, 44, 'Because the market grew faster → YOUR MARKET SHARE FALLS!', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });

  const cmpCin = busCompare(d.fg,
    { title: 'CINEMA A (CAPTIVE POPCORN)', col: BUS.good, body: 'Outside snacks banned!\nPrice **+10%** → Volume **−2%**\nFew substitutes (**Inelastic**)\n**Total Revenue JUMPS UP!**' },
    { title: 'STALL B (STREET SMOOTHIE)', col: BUS.bad, body: '4 rival juice bars next door!\nPrice **+10%** → Volume **−25%**\nMany substitutes (**Elastic**)\n**Total Revenue COLLAPSES!**' },
    { w: 740 }
  );

  /* SHOWPIECE: Animated Dual PED Demand Curves */
  const pedG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, pedG);
  T(pedG, 0, -190, 'PRICE ELASTICITY OF DEMAND:  PED = %ΔQ ÷ %ΔP', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: Price Inelastic (Steep Curve)
  E('rect', { x: -355, y: -162, width: 342, height: 368, rx: 16, fill: 'rgba(16,185,129,0.10)', stroke: BUS.emerald, 'stroke-width': 3 }, pedG);
  T(pedG, -184, -128, 'PRICE INELASTIC (|PED| < 1)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Axes inside left box: origin (-310, 62) to (-65, 62) and (-310, -96)
  E('line', { x1: -310, y1: 62, x2: -55, y2: 62, stroke: '#94A3B8', 'stroke-width': 2.5 }, pedG);
  E('line', { x1: -310, y1: -98, x2: -310, y2: 62, stroke: '#94A3B8', 'stroke-width': 2.5 }, pedG);
  T(pedG, -326, -86, 'P', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(pedG, -52, 82, 'Q', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const inelBox = E('rect', { x: -310, y: -58, width: 112, height: 120, fill: '#10B981', opacity: 0.25 }, pedG);
  const inelCurve = E('path', { d: 'M-228,-90 L-168,54', fill: 'none', stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, pedG);
  T(pedG, -120, -48, 'Steep D', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pedG, -120, -20, 'P ↑ → tiny Q ↓', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(pedG, -184, 108, 'Few substitutes · Strong USP', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const inelChip = chip(pedG, 'RAISE PRICE → REVENUE ↑', { size: 16, fill: 'rgba(16,185,129,0.28)', stroke: '#56D69B', sw: 2, color: '#56D69B' });
  tr(inelChip, -184, 166);

  // Right box: Price Elastic (Shallow Curve)
  E('rect', { x: 13, y: -162, width: 342, height: 368, rx: 16, fill: 'rgba(239,68,68,0.10)', stroke: BUS.bad, 'stroke-width': 3 }, pedG);
  T(pedG, 184, -128, 'PRICE ELASTIC (|PED| > 1)', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('line', { x1: 58, y1: 62, x2: 313, y2: 62, stroke: '#94A3B8', 'stroke-width': 2.5 }, pedG);
  E('line', { x1: 58, y1: -98, x2: 58, y2: 62, stroke: '#94A3B8', 'stroke-width': 2.5 }, pedG);
  T(pedG, 42, -86, 'P', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(pedG, 316, 82, 'Q', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const elBox = E('rect', { x: 58, y: -10, width: 196, height: 72, fill: '#38BDF8', opacity: 0.24 }, pedG);
  const elCurve = E('path', { d: 'M72,-48 L296,18', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, pedG);
  T(pedG, 232, -62, 'Shallow D', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(pedG, 232, -36, 'P ↓ → huge Q ↑', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(pedG, 184, 108, 'Many substitutes · Price-sensitive', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const elChip = chip(pedG, 'CUT PRICE → REVENUE ↑', { size: 16, fill: 'rgba(56,189,248,0.25)', stroke: BUS.sky, sw: 2, color: BUS.sky });
  tr(elChip, 184, 166);

  const cHook = busCard(d.fg, '**PED REVENUE MEMORY HOOK:**\n• **Inelastic = IN-step** with Price  (Price ↑ → Revenue ↑)\n• **Elastic = Opposite** to Price  (Price ↓ → Revenue ↑)\n**Branding & USP** → more inelastic demand → **wider GPM!**', {
    w: 720, size: 26, tab: 'MEMORY HOOK', tabCol: '#047857', stroke: BUS.accent, boldFill: '#FFE45C',
  });

  /* Bespoke Animated Streaming App PED & Revenue Bar Chart */
  const strG = G(d.fg);
  E('rect', { x: -370, y: -225, width: 740, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.sky, 'stroke-width': 4 }, strG);
  const stTab = chip(strG, 'WORKED EXAMPLE · STREAMING APP PED & REVENUE', { size: 19, fill: '#0284C7', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(stTab, 0, -225);
  T(strG, 0, -158, 'Price −10% (£10 → £9)   ·   Subscribers +25% (100k → 125k)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(strG, 0, -118, 'PED = +25% ÷ (−10%) = −2.5   (|PED| = 2.5 > 1 → PRICE ELASTIC)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Two horizontal revenue bars (max £1.25m = 520px)
  const bx0 = -255, bw = 520;
  T(strG, bx0, -76, 'OLD REVENUE:  £10 × 100,000 subscribers', { size: 19, weight: 800, fill: '#CBD5E1', font: FB });
  E('rect', { x: bx0, y: -64, width: bw, height: 46, rx: 10, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2 }, strG);
  const barOld = E('rect', { x: bx0, y: -64, width: 0, height: 46, rx: 10, fill: '#38BDF8' }, strG);
  T(strG, bx0 + 18, -33, '£1,000,000', { size: 22, weight: 800, fill: '#0F172A' });

  T(strG, bx0, 20, 'NEW REVENUE:  £9 × 125,000 subscribers', { size: 19, weight: 800, fill: '#56D69B', font: FB });
  E('rect', { x: bx0, y: 32, width: bw, height: 46, rx: 10, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2 }, strG);
  const barNew = E('rect', { x: bx0, y: 32, width: 0, height: 46, rx: 10, fill: linGrad('#10B981', '#56D69B', false) }, strG);
  T(strG, bx0 + 18, 63, '£1,125,000', { size: 22, weight: 800, fill: '#0F172A' });

  const strRes = chip(strG, '✓ MONTHLY REVENUE RISES BY +£125,000!', { size: 22, fill: 'rgba(16,185,129,0.24)', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(strRes, 0, 146);

  const cTrap = busCard(d.fg, '**GRADE-9 PROFIT WARNING:**\n• Cutting price on **inelastic** goods **shrinks** Total Revenue!\n• Even on **elastic** goods, 25,000 extra buyers increase **Total Variable Costs** — check **unit margin**, never assume profit rises!', {
    w: 720, size: 25, tab: 'EXAMINER ALERT', tabCol: '#B91C1C', stroke: '#FF6B6B', boldFill: '#FFE45C',
  });
  const stmpM = busStamp(d.fg, 'CHECK UNIT MARGIN!', '#EF4444');

  d.shot(0, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('dyn') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'shock' } } })
    .shot(at('cinema') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'neutral' } } })
    .shot(at('peddef') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('hook') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('stream') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('trap') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } });

  d.pop(shareG, at('share') + 0.06, end('share') + 0.2, 775, 395);
  d.pop(dynG, at('dyn') + 0.06, end('dyn') + 0.2, 775, 395);
  d.pop(cmpCin, at('cinema') + 0.06, end('cinema') + 0.2, 775, 385);
  d.pop(pedG, at('peddef') + 0.06, end('peddef') + 0.2, 775, 395);
  d.pop(cHook, at('hook') + 0.08, end('hook') + 0.2, 770, 380);
  d.pop(strG, at('stream') + 0.06, end('stream') + 0.2, 775, 395);
  d.pop(cTrap, at('trap') + 0.08, end('trap') + 0.25, 770, 470);
  d.pop(stmpM, at('trap') + 0.12, end('trap') + 0.25, 770, 165, 0.88);
  d.shake(at('trap') + 0.14, 7);

  return t => {
    d.upd(t);
    if (t >= at('share') && t < at('dyn')) {
      const p = P(t, mid('share', 0.25), 1.3, easeOut);
      attr(shareArc, 'stroke-dashoffset', (1 - 0.325 * p).toFixed(4));
      op(sharePct, clamp(p * 2));
    }
    if (t >= at('dyn') && t < at('cinema')) op(trapBox, P(t, mid('dyn', 0.45), 0.4, pop));
    if (t >= at('peddef') && t < at('hook')) {
      const p1 = P(t, mid('peddef', 0.28), 0.7, easeOut);
      const p2 = P(t, mid('peddef', 0.62), 0.7, easeOut);
      attr(inelCurve, 'stroke-dashoffset', (1 - p1).toFixed(4));
      op(inelBox, p1 * 0.26); op(inelChip, p1);
      attr(elCurve, 'stroke-dashoffset', (1 - p2).toFixed(4));
      op(elBox, p2 * 0.26); op(elChip, p2);
    }
    if (t >= at('stream') && t < at('trap')) {
      const pOld = P(t, mid('stream', 0.30), 0.8, easeOut);
      const pNew = P(t, mid('stream', 0.52), 0.9, easeOut);
      attr(barOld, 'width', bw * (1.0 / 1.25) * pOld);
      attr(barNew, 'width', bw * (1.125 / 1.25) * pNew);
      op(strRes, P(t, mid('stream', 0.60), 0.35, pop));
    }
    if (t >= at('trap')) stmpM.set(P(t, at('trap') + 0.12, 0.35, linear));
  };
});
