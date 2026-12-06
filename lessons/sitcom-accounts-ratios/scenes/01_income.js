/* Scene 1: Statement of Comprehensive Income (Profit & Loss).
   Leila's Gelato Parlour correction -> Bespoke Animated Income Statement Waterfall (£500k down to £90k) +
   R-C-G-E-O-I-P mnemonic banner -> Cost of Sales vs Expenses sorting -> Dividends vs Retained Profit split ->
   NorthStar Bikes Ltd worked ladder -> Florist climb-backwards -> Profit ≠ Cash (Carillion Plc 2018). */
scene('income', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* 1. Leila's Gelato Parlour step-down */
  const gelatoSteps = busSteps(d.fg, "LEILA'S ARTISAN GELATO PARLOUR", [
    ['REVENUE', '£120,000  (Selling Price × Quantity)'],
    ['DIRECT COST', '− £42,000  →  **£78,000 Gross Profit**'],
    ['− EXPENSES', '− £50,000  →  **£28,000 Operating Profit**'],
    ['− INT & TAX', '− £8,000   →  **£20,000 Profit for Year**'],
  ], { w: 740, stroke: BUS.sky });

  /* 2. SHOWPIECE SVG #1: Animated Income Statement Waterfall (£000) */
  const wfG = G(d.fg);
  E('rect', { x: -375, y: -232, width: 750, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.emerald, 'stroke-width': 4 }, wfG);
  const wfChip = chip(wfG, 'INCOME STATEMENT WATERFALL (£000) · (200) = SUBTRACT', { size: 19, fill: '#047857', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(wfChip, 0, -232);

  // Baseline y = 96; max height = 230px for £500k (0.46px per £1k)
  const baseY = 96, scaleY = 0.46;
  E('line', { x1: -340, y1: baseY, x2: 340, y2: baseY, stroke: '#475569', 'stroke-width': 2.5 }, wfG);

  const wfCols = [
    { x: -294, top: 500, bot: 0,   val: '£500k', lbl: 'Revenue',   ltr: 'R', col: '#3B82F6', valCol: '#93C5FD' },
    { x: -196, top: 500, bot: 300, val: '(£200k)', lbl: 'Cost Sales', ltr: 'C', col: '#EF4444', valCol: '#FCA5A5' },
    { x: -98,  top: 300, bot: 0,   val: '£300k', lbl: 'Gross Prf', ltr: 'G', col: '#0EA5E9', valCol: '#7DD3FC' },
    { x: 0,    top: 300, bot: 120, val: '(£180k)', lbl: 'Expenses',  ltr: 'E', col: '#F97316', valCol: '#FDBA74' },
    { x: 98,   top: 120, bot: 0,   val: '£120k', lbl: 'Operating', ltr: 'O', col: '#8B5CF6', valCol: '#DDD6FE' },
    { x: 196,  top: 120, bot: 90,  val: '(£30k)',  lbl: 'Int & Tax', ltr: 'I', col: '#EAB308', valCol: '#FDE047' },
    { x: 294,  top: 90,  bot: 0,   val: '£90k',  lbl: 'Net Profit', ltr: 'P', col: '#22C55E', valCol: '#86EFAC' },
  ];

  const wfBars = wfCols.map((c, i) => {
    const cg = G(wfG);
    const yTop = baseY - c.top * scaleY;
    const h = Math.max(18, (c.top - c.bot) * scaleY);
    const bar = E('rect', { x: c.x - 36, y: yTop, width: 72, height: h, rx: 7, fill: c.col }, cg);
    const vTxt = T(cg, c.x, yTop - 10, c.val, { size: 19, weight: 800, anchor: 'middle', fill: c.valCol });
    T(cg, c.x, baseY + 24, c.lbl, { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    // Dotted connector to next bar
    if (i < wfCols.length - 1) {
      const connY = baseY - (i % 2 === 0 ? c.top : c.bot) * scaleY;
      E('line', { x1: c.x + 36, y1: connY, x2: wfCols[i + 1].x - 36, y2: connY, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, cg);
    }
    // Mnemonic letter badge for 'ladder' beat
    const badge = G(cg); tr(badge, c.x, baseY + 54);
    E('circle', { r: 16, fill: BUS.gold, stroke: '#0F172A', 'stroke-width': 2.5 }, badge);
    T(badge, 0, 6, c.ltr, { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return { cg, bar, vTxt, badge, yTop, h };
  });

  const mnemBar = G(wfG); tr(mnemBar, 0, 198);
  E('rect', { x: -348, y: -21, width: 696, height: 42, rx: 10, fill: 'rgba(245,183,49,0.2)', stroke: BUS.gold, 'stroke-width': 2.5 }, mnemBar);
  T(mnemBar, 0, 6, 'R-C-G-E-O-I-P :  "Real Chefs Grill Every Onion In Pans"', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 3. Cost of Sales vs Expenses */
  const cmpSort = busCompare(d.fg,
    { title: 'COST OF SALES (DIRECT)', col: BUS.bad, body: 'Varies directly with\ntrading volume:\n• Bakery flour & cream\n• Wholesale trainers\n• Parcel packaging' },
    { title: 'EXPENSES (OVERHEADS)', col: BUS.gold, body: 'Running costs NOT tied\nto each single unit:\n• Shop & office rent\n• Admin salaries & ads\n• Utilities & depreciation' },
    { w: 740 }
  );

  /* 4. Appropriation split visual (Dividends vs Retained Profit) */
  const appG = G(d.fg);
  E('rect', { x: -360, y: -200, width: 720, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.violet, 'stroke-width': 4 }, appG);
  T(appG, 0, -154, 'WHERE DOES PROFIT FOR THE YEAR GO? (LTD / PLC)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const topBox = chip(appG, 'PROFIT FOR THE YEAR (NET PROFIT)', { size: 24, fill: '#047857', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(topBox, 0, -86);
  const arrDiv = arrow(appG, -60, -52, -175, 22, { color: BUS.violet, width: 5 });
  const arrRet = arrow(appG, 60, -52, 175, 22, { color: BUS.emerald, width: 5 });
  const divBox = G(appG); tr(divBox, -175, 98);
  E('rect', { x: -155, y: -68, width: 310, height: 136, rx: 16, fill: '#1E1B4B', stroke: BUS.violet, 'stroke-width': 3 }, divBox);
  T(divBox, 0, -32, 'DIVIDENDS', { size: 25, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(divBox, 0, 6, 'Cash reward paid out', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(divBox, 0, 36, 'to shareholders', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const retBox = G(appG); tr(retBox, 175, 98);
  E('rect', { x: -155, y: -68, width: 310, height: 136, rx: 16, fill: '#064E3B', stroke: BUS.emerald, 'stroke-width': 3 }, retBox);
  T(retBox, 0, -32, 'RETAINED PROFIT', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(retBox, 0, 6, '0% interest internal', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(retBox, 0, 36, 'finance kept in Equity', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 5. NorthStar Bikes Ltd worked steps */
  const bikesSteps = busSteps(d.fg, 'WORKED EXAMPLE · NORTHSTAR BIKES LTD', [
    ['REVENUE', '1,200 bikes × £800 = **£960,000**'],
    ['GROSS PRF', '£960,000 − £480,000 CoS = **£480,000**'],
    ['OPERATING', '£480,000 − £290,000 Exp = **£190,000**'],
    ['NET PROFIT', '£190k − £25k int − £33k tax = **£132,000**'],
    ['RETAINED', '£132,000 − £52,000 div = **£80,000**'],
  ], { w: 740, stroke: BUS.emerald });

  /* 6. Climb backwards florist card */
  const backSteps = busSteps(d.fg, 'EXAM SKILL · CLIMB BACKWARDS (FLORIST)', [
    ['GIVEN DATA', 'Rev **£185k** · Operating **£38k** · Exp **£67k**'],
    ['STEP 1 (GP)', '£38,000 + £67,000 = **£105,000 Gross Profit**'],
    ['STEP 2', '£185,000 − £105,000 = **£80,000 Cost of Sales**'],
  ], { w: 740, stroke: BUS.gold });

  /* 7. Profit ≠ Cash (Carillion Plc) */
  const cashCard = busCard(d.fg, '**ACCRUALS BASIS: PROFIT IS NOT CASH!**\n• Sales count as Revenue when **invoiced**, not when cash lands.\n• **Carillion Plc (2018)** reported profits and paid dividends shortly before collapsing with **£7 billion** in liabilities!', {
    w: 720, size: 26, tab: 'EXAM ALERT', tabCol: '#B91C1C', stroke: BUS.bad, boldFill: '#FFE45C',
  });

  d.shot(0, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.98, mood: 'annoyed' } } })
    .shot(at('water') - 0.05, { set: 'stage', cast: { margin: { x: 200, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('ladder') - 0.05, { set: 'stage', cast: { kai: { x: 200, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('sort') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('approp') - 0.05, { set: 'stage', cast: { stake: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('bikes') - 0.05, { set: 'stage', cast: { margin: { x: 200, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('back') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('cash') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'deadpan' } } });

  d.pop(gelatoSteps, at('gelato') + 0.06, end('gelato') + 0.2, 775, 390);
  d.pop(wfG, at('water') + 0.06, end('ladder') + 0.25, 775, 405);
  d.pop(cmpSort, at('sort') + 0.08, end('sort') + 0.2, 775, 385);
  d.pop(appG, at('approp') + 0.06, end('approp') + 0.2, 775, 390);
  d.pop(bikesSteps, at('bikes') + 0.06, end('bikes') + 0.2, 775, 400);
  d.pop(backSteps, at('back') + 0.06, end('back') + 0.2, 775, 390);
  d.pop(cashCard, at('cash') + 0.08, end('cash') + 0.3, 770, 380);

  return t => {
    d.upd(t);
    if (t >= at('gelato') && t < at('water')) {
      const p = clamp((t - at('gelato')) / Math.max(0.1, end('gelato') - at('gelato') - 0.5));
      gelatoSteps.step(1 + p * 3.6);
    }
    if (t >= at('water') && t < at('sort')) {
      const dur = Math.max(0.5, end('water') - at('water') - 0.6);
      wfBars.forEach((b, i) => {
        const p = P(t, at('water') + 0.1 + i * (dur / 7.5), 0.45, easeOut);
        op(b.cg, clamp(p * 3));
        attr(b.bar, 'height', Math.max(2, b.h * p));
        attr(b.bar, 'y', b.yTop + b.h * (1 - p));
        op(b.vTxt, clamp((p - 0.4) * 2));
        const pLtr = P(t, at('ladder') + 0.15 + i * 0.22, 0.3, pop);
        op(b.badge, pLtr);
      });
      op(mnemBar, P(t, at('ladder') + 0.08, 0.38, pop));
    }
    if (t >= at('approp') && t < at('bikes')) {
      const p1 = P(t, mid('approp', 0.22), 0.45, easeOut);
      const p2 = P(t, mid('approp', 0.52), 0.45, easeOut);
      arrDiv.set(p1); op(divBox, p1);
      arrRet.set(p2); op(retBox, p2);
    }
    if (t >= at('bikes') && t < at('back')) {
      const p = clamp((t - at('bikes')) / Math.max(0.1, end('bikes') - at('bikes') - 0.5));
      bikesSteps.step(1 + p * 4.5);
    }
    if (t >= at('back') && t < at('cash')) {
      const p = clamp((t - at('back')) / Math.max(0.1, end('back') - at('back') - 0.5));
      backSteps.step(1 + p * 2.6);
    }
  };
});
