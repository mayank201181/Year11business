/* Scene 5: Break-even charts, margin of safety & AO4 evaluation (starring Break-Even!).
   Café Alpha vs Café Beta roadworks discovery ->
   SHOWPIECE 3: Full Animated Break-Even Chart (FC £4k, TC, TR, BEP 400u/£8k, Loss/Profit wedges,
   700u Forecast, Margin of Safety = 300u horizontal bracket, £3k Profit check!) ->
   Worked Example (Kayak Rental Hub) -> What-If Line Shifts (SP, FC, VC + PED caveat) ->
   4 Grade-9 AO4 Limitations of Break-Even. */
scene('charts', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('chart');

  /* Beat 1: Café Alpha vs Café Beta */
  const cmpCafes = busCompare(d.fg,
    { title: 'CAFÉ ALPHA (BE 950)', col: BUS.bad, body: 'Forecast: **1,000/day** (MoS = **50**)\nRoadworks −20% → **800/day**\nResult: **150 BELOW BE = LOSS!**\nTiny buffer left it fragile!' },
    { title: 'CAFÉ BETA (BE 550)', col: BUS.good, body: 'Forecast: **1,000/day** (MoS = **450**)\nRoadworks −20% → **800/day**\nResult: **250 ABOVE BE = PROFIT!**\nWide **Margin of Safety** buffer!' },
    { w: 740 }
  );

  /* SHOWPIECE 3: Full Animated Break-Even Chart (persists across chartbuild + mos!)
     Exact scale: Origin (0u, £0) at (-270, 136); x: 0..800u = 520px (0.65 px/u); y: £0..£16k = 272px (0.017 px/£).
     FC = £4,000 -> y = 136 - 68 = +68
     BEP (400u, £8,000) -> x = -270 + 260 = -10, y = 136 - 136 = 0
     Forecast (700u): TR = £14,000 -> y = 136 - 238 = -102; TC = £11,000 -> y = 136 - 187 = -51
     800u endpoint: TR = £16,000 -> y = -136; TC = £12,000 -> y = -68. */
  const beG = G(d.fg);
  E('rect', { x: -380, y: -238, width: 760, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: BUS.gold, 'stroke-width': 4 }, beG);
  T(beG, 0, -200, 'BREAK-EVEN CHART · FC £4k · VC £10/u · SP £20/u', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Shaded Loss & Profit Wedges
  const lossWedge = E('polygon', { points: '-270,68 -10,0 -270,136', fill: '#EF4444', opacity: 0 }, beG);
  const profWedge = E('polygon', { points: '-10,0 185,-102 185,-51', fill: '#22C55E', opacity: 0 }, beG);

  // Axes
  E('line', { x1: -270, y1: -152, x2: -270, y2: 136, stroke: '#94A3B8', 'stroke-width': 3.5 }, beG);
  E('line', { x1: -270, y1: 136, x2: 278, y2: 136, stroke: '#94A3B8', 'stroke-width': 3.5 }, beG);
  T(beG, -326, -8, '£', { size: 22, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(beG, -280, 142, '£0', { size: 16, weight: 800, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(beG, -280, 74, '£4k', { size: 16, weight: 800, anchor: 'end', fill: BUS.gold, font: FB });
  T(beG, -280, 6, '£8k', { size: 16, weight: 800, anchor: 'end', fill: BUS.sky, font: FB });
  T(beG, -280, -96, '£14k', { size: 16, weight: 800, anchor: 'end', fill: '#56D69B', font: FB });
  T(beG, -270, 162, '0', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Animated lines
  const lnFC = E('line', { x1: -270, y1: 68, x2: -270, y2: 68, stroke: BUS.gold, 'stroke-width': 4.5, 'stroke-dasharray': '9 6' }, beG);
  const lbFC = T(beG, 260, 74, 'FC (£4k)', { size: 18, weight: 800, fill: BUS.gold });

  const lnTC = E('line', { x1: -270, y1: 68, x2: -270, y2: 68, stroke: '#FF6B6B', 'stroke-width': 5.5 }, beG);
  const lbTC = T(beG, 260, -62, 'TC', { size: 20, weight: 800, fill: '#FF6B6B' });

  const lnTR = E('line', { x1: -270, y1: 136, x2: -270, y2: 136, stroke: '#56D69B', 'stroke-width': 5.5 }, beG);
  const lbTR = T(beG, 260, -130, 'TR', { size: 20, weight: 800, fill: '#56D69B' });

  // BEP Drop-lines, Dot & Label
  const bepG = G(beG);
  E('line', { x1: -10, y1: 0, x2: -10, y2: 136, stroke: BUS.sky, 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, bepG);
  E('line', { x1: -270, y1: 0, x2: -10, y2: 0, stroke: BUS.sky, 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, bepG);
  const bepDot = E('circle', { cx: -10, cy: 0, r: 10, fill: BUS.gold, stroke: '#FFFFFF', 'stroke-width': 3 }, bepG);
  E('rect', { x: -166, y: -56, width: 174, height: 34, rx: 8, fill: 'rgba(15,23,42,0.92)', stroke: BUS.sky, 'stroke-width': 2 }, bepG);
  T(bepG, -79, -33, 'BEP (400u, £8k)', { size: 16, weight: 800, anchor: 'middle', fill: BUS.sky, font: FB });
  T(bepG, -10, 162, '400', { size: 18, weight: 800, anchor: 'middle', fill: BUS.sky });

  // Wedge labels
  const lbLoss = T(beG, -214, 94, 'LOSS', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const lbProf = T(beG, 134, -56, 'PROFIT', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Margin of Safety Overlay (appears during mos!)
  const mosG = G(beG);
  E('line', { x1: 185, y1: -102, x2: 185, y2: 136, stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, mosG);
  T(mosG, 185, 162, '700', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Horizontal MoS bracket from x=-10 to x=185 at y=184
  E('line', { x1: -10, y1: 176, x2: -10, y2: 192, stroke: '#56D69B', 'stroke-width': 4 }, mosG);
  E('line', { x1: 185, y1: 176, x2: 185, y2: 192, stroke: '#56D69B', 'stroke-width': 4 }, mosG);
  const mosBar = E('line', { x1: -10, y1: 184, x2: -10, y2: 184, stroke: '#56D69B', 'stroke-width': 6 }, mosG);
  T(mosG, 88, 220, 'Margin of Safety = 700 − 400 = 300 units', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Profit Shortcut Badge (clean top-left empty quadrant)
  const profBadge = G(mosG); tr(profBadge, -110, -124);
  E('rect', { x: -146, y: -32, width: 292, height: 64, rx: 12, fill: 'rgba(16,185,129,0.26)', stroke: '#56D69B', 'stroke-width': 3 }, profBadge);
  T(profBadge, 0, -4, 'PROFIT CHECK AT 700u:', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(profBadge, 0, 20, '300u × £10 contrib. = £3,000!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  /* Beat 4: Worked Example — Kayak Rental Hub */
  const kayG = G(d.fg);
  E('rect', { x: -375, y: -222, width: 750, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.sky, 'stroke-width': 4 }, kayG);
  const kTab = chip(kayG, 'KAYAK RENTAL HUB · FC £12k · VC £8 · SP £28 · 850 BOOKINGS', { size: 17, fill: '#0284C7', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(kTab, 0, -222);
  const kRows = [
    ['1. Contribution', '£28 − £8  =  £20 per booking', BUS.gold],
    ['2. Break-Even', '£12,000 ÷ £20  =  600 bookings', BUS.sky],
    ['3. Margin of Safety', '850 − 600  =  250 bookings', '#56D69B'],
    ['4. Dual Profit Check', '250 × £20 = £5,000  (= £23,800 − £18,800 ✓)', BUS.emerald],
  ];
  const kEls = kRows.map(([k, v, col], i) => {
    const rg = G(kayG), y = -126 + i * 86;
    tr(rg, 0, y);
    E('rect', { x: -346, y: -28, width: 692, height: 66, rx: 12, fill: '#112233', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -328, 12, k, { size: 18, weight: 800, fill: col });
    T(rg, -124, 12, v, { size: 17, weight: 800, fill: '#FFFFFF', font: FB });
    return rg;
  });

  /* Beat 5: What-If Line Shifts */
  const shG = G(d.fg);
  E('rect', { x: -375, y: -222, width: 750, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, shG);
  T(shG, 0, -180, 'HOW PRICE & COST SHOCKS SHIFT THE BREAK-EVEN CHART', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const shRows = [
    { tag: 'PRICE ↑', col: '#56D69B', l1: 'TR pivots STEEPER → BEP falls (left) → MoS widens', l2: 'Caveat: price-elastic demand can cause actual sales to drop!' },
    { tag: 'FIXED ↑', col: '#FF6B6B', l1: 'FC & TC shift parallel UP → BEP rises (right) → MoS shrinks', l2: 'E.g. rent hike or higher loan interest rates' },
    { tag: 'VAR. COST ↑', col: BUS.gold, l1: 'TC pivots STEEPER from (0, FC) → BEP rises → MoS shrinks', l2: 'E.g. raw material inflation shrinking Contribution per unit' },
  ];
  const shEls = shRows.map((r, i) => {
    const rg = G(shG), y = -98 + i * 114;
    tr(rg, 0, y);
    E('rect', { x: -348, y: -44, width: 696, height: 96, rx: 14, fill: '#112233', stroke: r.col, 'stroke-width': 2.5 }, rg);
    E('rect', { x: -334, y: -28, width: 122, height: 64, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: r.col, 'stroke-width': 2 }, rg);
    T(rg, -273, 12, r.tag, { size: 18, weight: 800, anchor: 'middle', fill: r.col });
    T(rg, -196, -8, r.l1, { size: 17, weight: 800, fill: '#FFFFFF', font: FB });
    T(rg, -196, 24, r.l2, { size: 15, weight: 700, fill: '#CBD5E1', font: FB });
    return rg;
  });

  /* Beat 6: Grade-9 AO4 Limitations of Break-Even */
  const limG = busSteps(d.fg, '4 GRADE-9 AO4 LIMITATIONS OF BREAK-EVEN', [
    ['1. ALL SOLD?', 'Assumes **Output = Sales** (zero unsold stock/wastage)'],
    ['2. LINEAR?', 'Ignores **bulk discounts** (TC) & **price cuts** (TR)'],
    ['3. 1 PRODUCT', 'Awkward for **multi-product** stores with varied margins'],
    ['4. STATIC', 'Built on **forecasts** — garbage-in, garbage-out!'],
  ], { w: 750, stroke: '#FF6B6B' });

  d.shot(0, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 1.0, mood: 'happy' } } })
    .shot(at('chartbuild') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 1.0, mood: 'happy' } } })
    .shot(at('mos') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('kayak') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('shifts') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 1.0, mood: 'neutral' } } })
    .shot(at('limits') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'deadpan' } } });

  d.pop(cmpCafes, at('cafes') + 0.06, end('cafes') + 0.2, 775, 385);
  d.pop(beG, at('chartbuild') + 0.06, end('mos') + 0.2, 775, 398);
  d.pop(kayG, at('kayak') + 0.06, end('kayak') + 0.2, 775, 395);
  d.pop(shG, at('shifts') + 0.06, end('shifts') + 0.2, 775, 395);
  d.pop(limG, at('limits') + 0.06, end('limits') + 0.25, 775, 395);

  return t => {
    d.upd(t);
    if (t >= at('chartbuild') && t < at('kayak')) {
      const pFC = P(t, at('chartbuild') + 0.2, 0.7, easeOut);
      const pTC = P(t, mid('chartbuild', 0.28), 0.75, easeOut);
      const pTR = P(t, mid('chartbuild', 0.44), 0.75, easeOut);
      const pBep = P(t, mid('chartbuild', 0.64), 0.45, pop);
      const pWdg = P(t, mid('chartbuild', 0.76), 0.5, easeOut);

      attr(lnFC, 'x2', lerp(-270, 250, pFC)); op(lbFC, pFC);
      attr(lnTC, 'x2', lerp(-270, 250, pTC)); attr(lnTC, 'y2', lerp(68, -68, pTC)); op(lbTC, pTC);
      attr(lnTR, 'x2', lerp(-270, 250, pTR)); attr(lnTR, 'y2', lerp(136, -136, pTR)); op(lbTR, pTR);

      op(bepG, pBep);
      attr(bepDot, 'r', 9 + 3 * wave(t, 0.9));
      op(lossWedge, 0.28 * pWdg); op(lbLoss, pWdg);
      op(profWedge, 0.28 * pWdg); op(lbProf, pWdg);

      const pMos = P(t, at('mos') + 0.15, 0.5, easeOut);
      op(mosG, pMos);
      attr(mosBar, 'x2', lerp(-10, 185, P(t, mid('mos', 0.22), 0.7, easeOut)));
      op(profBadge, P(t, mid('mos', 0.56), 0.4, pop));
    }
    if (t >= at('kayak') && t < at('shifts')) {
      kEls.forEach((el, i) => op(el, P(t, at('kayak') + 0.2 + i * 1.6, 0.35, pop)));
    }
    if (t >= at('shifts') && t < at('limits')) {
      shEls.forEach((el, i) => op(el, P(t, at('shifts') + 0.15 + i * 2.4, 0.4, pop)));
    }
    if (t >= at('limits')) {
      const p = clamp((t - at('limits')) / Math.max(0.1, end('limits') - at('limits')));
      limG.step(1 + p * 4.2);
    }
  };
});
