/* Scene 4: Contribution & break-even output calculations (starring Break-Even!).
   Smoothie stall £1,800/£5 trap (-£720 loss!) -> Animated Contribution Brick Stack (£5 - £2 = £3 brick -> 600 smoothies + popcorn) ->
   Core Formulas + Round-UP Rule (416.2 -> 417 cakes!) -> Worked Example 1 (Phone-Case Printer + Target Profit) ->
   Worked Example 2 (Artisan Jam Maker working backwards to Selling Price). */
scene('breakeven', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('chart');

  /* Beat 1: Kai's Smoothie Stall Trap */
  const cSmoothie = busCard(d.fg, "**KAI'S SMOOTHIE SHORTCUT (TRAP!):**\n• Monthly Fixed Costs = **£1,800** · Price = **£5** · Fruit VC = **£2**\n• Kai calculates: **£1,800 ÷ £5 = 360 smoothies**!\n• Wait… who pays for the **360 × £2 = £720** of fruit?!", {
    w: 710, size: 26, tab: 'SMOOTHIE TRAP', tabCol: '#B91C1C', stroke: '#FF6B6B', boldFill: '#FFE45C',
  });
  const stmpLoss = busStamp(d.fg, '−£720 LOSS!', '#EF4444');

  /* Beat 2: Animated Contribution Brick Stack */
  const brG = G(d.fg);
  E('rect', { x: -380, y: -234, width: 760, height: 468, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: BUS.gold, 'stroke-width': 4 }, brG);
  T(brG, 0, -194, 'CONTRIBUTION BRICKS: COVER YOUR OWN VARIABLE COST FIRST!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: 1 Smoothie Split Box
  E('rect', { x: -355, y: -158, width: 210, height: 286, rx: 14, fill: '#112233', stroke: BUS.sky, 'stroke-width': 3 }, brG);
  T(brG, -250, -126, '1 SMOOTHIE (SP £5)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const cBlock = G(brG);
  E('rect', { x: -335, y: -102, width: 170, height: 118, rx: 10, fill: 'rgba(16,185,129,0.28)', stroke: '#56D69B', 'stroke-width': 3 }, cBlock);
  T(cBlock, -250, -52, 'CONTRIBUTION', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cBlock, -250, -22, '£3.00', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cBlock, -250, 4, '(Pays Fixed Costs)', { size: 14, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  E('rect', { x: -335, y: 28, width: 170, height: 82, rx: 10, fill: 'rgba(239,68,68,0.26)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, brG);
  T(brG, -250, 62, 'Variable Cost', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(brG, -250, 92, '£2.00 (Fruit)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const brArr = arrow(brG, -138, -22, -74, -22, { color: '#56D69B', width: 6 });

  // Right: Stacking 6 bricks (each = 100 smoothies × £3 = £300) to reach £1,800 FC!
  E('rect', { x: -64, y: -158, width: 418, height: 286, rx: 14, fill: '#112233', stroke: '#56D69B', 'stroke-width': 3 }, brG);
  T(brG, 145, -126, '£1,800 ÷ £3 = 600 SMOOTHIES', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const bricks = [];
  for (let i = 0; i < 6; i++) {
    const col = i % 3, row = Math.floor(i / 3);
    const bx = -44 + col * 128, by = 52 - row * 68;
    const bg = G(brG);
    E('rect', { x: bx, y: by, width: 118, height: 54, rx: 9, fill: 'rgba(16,185,129,0.32)', stroke: '#56D69B', 'stroke-width': 2.5 }, bg);
    T(bg, bx + 59, by + 23, '100 × £3', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(bg, bx + 59, by + 44, '= £300', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    bricks.push(bg);
  }
  T(brG, 145, -86, '600 × £3 = £1,800 FC covered · Unit 601+ = PROFIT!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Bottom Popcorn Real-World Bar
  const popChip = chip(brG, 'Cinema Popcorn: £5.50 SP − £0.50 VC = £5.00 Contribution Brick!', { size: 18, fill: 'rgba(245,183,49,0.2)', stroke: BUS.gold, sw: 2.5, color: '#FFE45C' });
  tr(popChip, 0, 178);

  /* Beat 3: Formulas + Round-UP Rule */
  const fmG = G(d.fg);
  E('rect', { x: -375, y: -228, width: 750, height: 456, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.accent, 'stroke-width': 4 }, fmG);
  T(fmG, 0, -186, 'BREAK-EVEN FORMULAS & THE ROUND-UP RULE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fmRows = [
    ['BREAK-EVEN', 'TR = TC   (£0 Profit, £0 Loss)', BUS.sky],
    ['BE OUTPUT', 'Fixed Costs  ÷  (Selling Price − VC per unit)', '#56D69B'],
    ['BE REVENUE', 'Break-Even Output  ×  Selling Price', BUS.gold],
    ['PROFIT CHECK', 'Total Contribution  −  Fixed Costs  =  Profit', BUS.violet],
  ];
  const fmEls = fmRows.map(([k, v, col], i) => {
    const rg = G(fmG), y = -128 + i * 68;
    tr(rg, 0, y);
    E('rect', { x: -348, y: -24, width: 696, height: 54, rx: 12, fill: '#112233', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -330, 10, k, { size: 18, weight: 800, fill: col });
    T(rg, -138, 10, v, { size: 19, weight: 800, fill: '#FFFFFF', font: FB });
    return rg;
  });
  const rndBox = G(fmG); tr(rndBox, 0, 162);
  E('rect', { x: -348, y: -38, width: 696, height: 76, rx: 14, fill: 'rgba(245,183,49,0.22)', stroke: BUS.gold, 'stroke-width': 3 }, rndBox);
  T(rndBox, 0, -6, 'DECIMAL ROUND-UP RULE (NEVER ROUND DOWN!):', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rndBox, 0, 24, '416.2 cakes  →  ROUND UP TO 417 CAKES  (avoids a tiny loss!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  /* Beat 4: Worked Example 1 — Phone-Case Printer + Target Profit */
  const csG = G(d.fg);
  E('rect', { x: -375, y: -222, width: 750, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.sky, 'stroke-width': 4 }, csG);
  const csTab = chip(csG, 'WORKED EXAMPLE · PHONE-CASE PRINTER (FC £6,300 · VC £3 · SP £10)', { size: 17, fill: '#0284C7', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(csTab, 0, -222);
  const csRows = [
    ['1. Contribution', '£10 − £3  =  £7.00 per case', BUS.gold],
    ['2. Break-Even', '£6,300 ÷ £7  =  900 cases', '#56D69B'],
    ['3. Target Profit', 'Want £2,800 profit → add to Fixed Costs hurdle!', BUS.violet],
    ['   Target Output', '(£6,300 + £2,800) ÷ £7  =  £9,100 ÷ £7  =  1,300 cases!', BUS.sky],
  ];
  const csEls = csRows.map(([k, v, col], i) => {
    const rg = G(csG), y = -126 + i * 86;
    tr(rg, 0, y);
    E('rect', { x: -346, y: -28, width: 692, height: 66, rx: 12, fill: '#112233', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -328, 12, k, { size: 19, weight: 800, fill: col });
    T(rg, -138, 12, v, { size: 19, weight: 800, fill: '#FFFFFF', font: FB });
    return rg;
  });

  /* Beat 5: Worked Example 2 — Jam Maker Backwards */
  const jamG = busCard(d.fg, '**WORKING BACKWARDS · ARTISAN JAM MAKER**\n• Annual Fixed Costs = **£18,000** · Variable Cost = **£1.50 / jar**\n• Goal: break even at **6,000 jars** — find Selling Price!\n• Step 1: Required Contribution = £18,000 ÷ 6,000 = **£3.00 / jar**\n• Step 2: Selling Price = £3.00 + £1.50 = **£4.50 / jar ✓**', {
    w: 720, size: 25, tab: 'FIND SELLING PRICE', tabCol: '#B45309', stroke: BUS.gold, boldFill: '#56D69B',
  });

  d.shot(0, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'smug' } } })
    .shot(at('bricks') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 1.0, mood: 'annoyed' } } })
    .shot(at('formulas') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 1.0, mood: 'happy' } } })
    .shot(at('cases') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('jam') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'neutral' } } });

  d.pop(cSmoothie, at('smoothie') + 0.06, end('smoothie') + 0.2, 770, 445);
  d.pop(stmpLoss, mid('smoothie', 0.65), end('smoothie') + 0.2, 770, 195);
  d.shake(mid('smoothie', 0.67), 8);
  d.pop(brG, at('bricks') + 0.06, end('bricks') + 0.2, 775, 398);
  d.pop(fmG, at('formulas') + 0.06, end('formulas') + 0.2, 775, 398);
  d.pop(csG, at('cases') + 0.06, end('cases') + 0.2, 775, 395);
  d.pop(jamG, at('jam') + 0.06, end('jam') + 0.25, 770, 385);

  return t => {
    d.upd(t);
    if (t >= at('smoothie') && t < at('bricks')) {
      stmpLoss.set(P(t, mid('smoothie', 0.65), 0.35, linear));
    }
    if (t >= at('bricks') && t < at('formulas')) {
      const pC = P(t, mid('bricks', 0.32), 0.4, pop);
      op(cBlock, 0.35 + 0.65 * pC);
      brArr.set(P(t, mid('bricks', 0.40), 0.6, easeOut));
      bricks.forEach((b, i) => op(b, P(t, mid('bricks', 0.44) + i * 0.22, 0.32, pop)));
      op(popChip, P(t, mid('bricks', 0.64), 0.35, pop));
    }
    if (t >= at('formulas') && t < at('cases')) {
      fmEls.forEach((el, i) => op(el, P(t, at('formulas') + 0.15 + i * 1.4, 0.35, pop)));
      op(rndBox, P(t, mid('formulas', 0.42), 0.35, pop));
    }
    if (t >= at('cases') && t < at('jam')) {
      csEls.forEach((el, i) => op(el, P(t, at('cases') + 0.2 + i * 1.5, 0.35, pop)));
    }
  };
});
