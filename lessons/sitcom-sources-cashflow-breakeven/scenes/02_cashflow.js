/* Scene 2: Cash vs profit & 6-month cash-flow forecasts.
   Apex Catering £40k banquet discovery -> 3 reasons Cash != Profit + Carillion PLC ->
   3 Golden Cash-Flow Equations + Brackets Rule ->
   SHOWPIECE 2: Animated 3-Month Cash-Flow Forecast Table (Mar -> Apr -> May) with Closing->Opening Carry-Over Arrows ->
   Worked Example 1 (Surf Shop negative opening) -> Worked Example 2 (Glamping reverse outflows) ->
   Deficit cures + Overtrading & forecast limitations. */
scene('cashflow', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* Beat 1: Apex Catering discovery */
  const cmpApex = busCompare(d.fg,
    { title: 'MARCH PROFIT (+£18K)', col: BUS.good, body: 'Banquet invoiced: **£40,000**\nCash costs paid: **−£22,000**\nMarch Profit: **+£18,000**!\n(Booked on delivery, 28 Mar)' },
    { title: 'MARCH CASH (−£22K)', col: BUS.bad, body: '60-day credit → **£0 Cash In**\nLobster, wages, fuel: **−£22,000**\nNet Cash Flow: **−£22,000**!\nRisk: **INSOLVENCY** before May!' },
    { w: 740 }
  );

  /* Beat 2: Why Cash != Profit + Carillion PLC */
  const rsG = G(d.fg);
  E('rect', { x: -375, y: -222, width: 750, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.accent, 'stroke-width': 4 }, rsG);
  const rsTab = chip(rsG, '3 REASONS CASH ≠ PROFIT (TIMING GAPS)', { size: 20, fill: '#047857', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(rsTab, 0, -222);
  const rsRows = [
    ['1. CREDIT SALES', 'Revenue booked today (+Profit), cash arrives 30–90 days later!', BUS.gold],
    ['2. CAP. EXPENDITURE', 'Buying a £30k van cash drains bank today; only depreciation hits profit.', BUS.sky],
    ['3. SEASONAL STOCK', 'Paying upfront in Sept for Dec inventory creates an autumn cash dip.', BUS.violet],
  ];
  const rsEls = rsRows.map(([k, v, col], i) => {
    const rg = G(rsG), y = -134 + i * 82;
    tr(rg, 0, y);
    E('rect', { x: -348, y: -30, width: 696, height: 68, rx: 12, fill: '#112233', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -330, 10, k, { size: 18, weight: 800, fill: col });
    T(rg, -126, 9, v, { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
    return rg;
  });
  const carBox = G(rsG); tr(carBox, 0, 148);
  E('rect', { x: -348, y: -44, width: 696, height: 88, rx: 14, fill: 'rgba(239,68,68,0.22)', stroke: '#FF6B6B', 'stroke-width': 3 }, carBox);
  T(carBox, 0, -10, 'REAL WORLD: CARILLION PLC (2018 COLLAPSE)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(carBox, 0, 22, 'Reported accounting profits — yet collapsed with £29m cash vs £7bn liabilities!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* Beat 3: Three Golden Equations + Brackets Rule */
  const eqG = G(d.fg);
  E('rect', { x: -375, y: -222, width: 750, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, eqG);
  T(eqG, 0, -178, 'THREE GOLDEN CASH-FLOW EQUATIONS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const eqList = [
    ['1. NET CASH FLOW', 'Total Cash Inflows  −  Total Cash Outflows', BUS.sky],
    ['2. CLOSING BALANCE', 'Opening Balance  +  Net Cash Flow', BUS.emerald],
    ['3. CHAIN RULE', "Next Month's Opening  =  This Month's Closing", BUS.gold],
  ];
  const eqEls = eqList.map(([k, v, col], i) => {
    const rg = G(eqG), y = -112 + i * 82;
    tr(rg, 0, y);
    E('rect', { x: -348, y: -28, width: 696, height: 64, rx: 12, fill: '#112233', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -330, 11, k, { size: 18, weight: 800, fill: col });
    T(rg, -108, 11, v, { size: 20, weight: 800, fill: '#FFFFFF', font: FB });
    return rg;
  });
  const brkBox = G(eqG); tr(brkBox, 0, 152);
  E('rect', { x: -348, y: -42, width: 696, height: 84, rx: 14, fill: 'rgba(239,68,68,0.26)', stroke: '#FF6B6B', 'stroke-width': 3.5 }, brkBox);
  T(brkBox, 0, -8, 'EDEXCEL BRACKETS RULE:', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brkBox, 0, 24, '(1,800)  ALWAYS MEANS  −£1,800  (NEGATIVE / OVERDRAWN!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  /* SHOWPIECE 2: Animated 3-Month Cash-Flow Forecast Table (Mar -> Apr -> May) */
  const tblG = G(d.fg);
  E('rect', { x: -380, y: -236, width: 760, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: BUS.accent, 'stroke-width': 4 }, tblG);
  T(tblG, 0, -196, '3-MONTH CASH-FLOW FORECAST (£) · CLOSING → OPENING CHAIN', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Column x centers: Labels (-232), Mar (-20), Apr (136), May (292)
  const colX = [-20, 136, 292];
  const months = ['MAR', 'APR', 'MAY'];
  const rowLabels = ['Opening Balance', 'Cash Inflows', 'Cash Outflows', 'Net Cash Flow', 'Closing Balance'];
  const rowY = [-98, -40, 18, 76, 138];

  // Header strip
  E('rect', { x: -362, y: -172, width: 724, height: 40, rx: 8, fill: '#1E293B' }, tblG);
  T(tblG, -346, -145, 'Line Item (£)', { size: 18, weight: 800, fill: '#94A3B8', font: FB });
  months.forEach((m, c) => T(tblG, colX[c], -145, m, { size: 20, weight: 800, anchor: 'middle', fill: c === 2 ? '#56D69B' : '#FFE45C' }));

  // Row backgrounds & labels
  rowLabels.forEach((lbl, r) => {
    const isHL = r === 0 || r === 4;
    E('rect', { x: -362, y: rowY[r] - 24, width: 724, height: 48, rx: 8, fill: isHL ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.02)', stroke: r === 4 ? 'rgba(245,183,49,0.45)' : 'none', 'stroke-width': 1.5 }, tblG);
    T(tblG, -346, rowY[r] + 7, lbl, { size: 18, weight: isHL ? 800 : 700, fill: isHL ? '#FFFFFF' : '#CBD5E1', font: FB });
  });

  // Table cell data: [text, fill, boxStroke]
  const data = [
    // Mar
    [['1,400', '#F8FAFC', null], ['6,800', '#A7F3D0', null], ['10,000', '#FCA5A5', null], ['(3,200)', '#FF6B6B', null], ['(1,800)', '#FF6B6B', '#FF6B6B']],
    // Apr
    [['(1,800)', '#FF6B6B', '#FF6B6B'], ['10,500', '#A7F3D0', null], ['9,000', '#FCA5A5', null], ['+1,500', '#56D69B', null], ['(300)', '#FF6B6B', '#FF6B6B']],
    // May
    [['(300)', '#FF6B6B', '#FF6B6B'], ['13,200', '#A7F3D0', null], ['9,000', '#FCA5A5', null], ['+4,200', '#56D69B', null], ['3,900', '#56D69B', '#56D69B']],
  ];
  const monthCols = data.map((colData, c) => {
    const cg = G(tblG);
    colData.forEach(([txt, fill, boxStroke], r) => {
      if (boxStroke) {
        E('rect', { x: colX[c] - 58, y: rowY[r] - 20, width: 116, height: 40, rx: 8, fill: boxStroke === '#FF6B6B' ? 'rgba(239,68,68,0.22)' : 'rgba(16,185,129,0.22)', stroke: boxStroke, 'stroke-width': 2.5 }, cg);
      }
      T(cg, colX[c], rowY[r] + 7, txt, { size: 20, weight: 800, anchor: 'middle', fill, font: FB });
    });
    return cg;
  });

  // Animated Closing -> Opening diagonal carry-over arrows
  const arrMarApr = arrow(tblG, colX[0] + 54, rowY[4] - 10, colX[1] - 54, rowY[0] + 10, { color: BUS.gold, width: 5, bend: -22 });
  const arrAprMay = arrow(tblG, colX[1] + 54, rowY[4] - 10, colX[2] - 54, rowY[0] + 10, { color: BUS.gold, width: 5, bend: -22 });
  const tblNote = chip(tblG, 'April Net is +£1,500, yet Closing stays (−£300) because Opening was (−£1,800)!', { size: 17, fill: 'rgba(239,68,68,0.24)', stroke: '#FF6B6B', sw: 2, color: '#FFE45C' });
  tr(tblNote, 0, 200);

  /* Beat 5: Worked Example 1 — Surf Shop Negative Opening */
  const surfG = busCard(d.fg, '**WORKED EXAMPLE · SURF SHOP (OCTOBER)**\n• Opening Balance: **(£1,200)** → rewrite as **−£1,200**\n• Net Cash Flow = £8,500 − £6,900 = **+£1,600**\n• Oct Closing = −£1,200 + £1,600 = **£400**\n• **November Opening Balance = £400**!', {
    w: 720, size: 26, tab: 'BRACKET CHECK', tabCol: '#0284C7', stroke: BUS.sky, boldFill: '#56D69B',
  });

  /* Beat 6: Worked Example 2 — Glamping Site Reverse Outflows */
  const glampG = busCard(d.fg, '**WORKING BACKWARDS · GLAMPING SITE (AUGUST)**\n• Given: Opening **£3,400** · Inflows **£11,000** · Closing **£5,100**\n• Step 1 (NCF): £5,100 − £3,400 = **+£1,700**\n• Step 2 (Outflows): £11,000 − £1,700 = **£9,300**\n• Check: £3,400 + (£11,000 − £9,300) = **£5,100 ✓**', {
    w: 720, size: 26, tab: 'REVERSE SOLVE', tabCol: '#B45309', stroke: BUS.gold, boldFill: '#FFE45C',
  });

  /* Beat 7: Cures + Overtrading & Limitations */
  const cmpCures = busCompare(d.fg,
    { title: '4 DEFICIT CURES', col: BUS.good, body: '• Arrange **bank overdraft** early\n• Shorten customer credit / **debt factoring**\n• Extend **supplier trade credit**\n• **Lease** equipment vs buying' },
    { title: 'RISKS & LIMITS', col: BUS.bad, body: '• **Overtrading:** growing too fast without cash reserves!\n• Forecasts are **estimates** only — vulnerable to inflation, rivals & late-paying debtors' },
    { w: 740 }
  );

  d.shot(0, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'deadpan' } } })
    .shot(at('reasons') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('eqs') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('table') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('surf') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('glamp') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('cures') - 0.05, { set: 'stage', cast: { stake: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(cmpApex, at('apex') + 0.06, end('apex') + 0.2, 775, 385);
  d.pop(rsG, at('reasons') + 0.06, end('reasons') + 0.2, 775, 395);
  d.pop(eqG, at('eqs') + 0.06, end('eqs') + 0.2, 775, 395);
  d.pop(tblG, at('table') + 0.06, end('table') + 0.2, 775, 398);
  d.pop(surfG, at('surf') + 0.06, end('surf') + 0.2, 770, 385);
  d.pop(glampG, at('glamp') + 0.06, end('glamp') + 0.2, 770, 385);
  d.pop(cmpCures, at('cures') + 0.06, end('cures') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('reasons') && t < at('eqs')) {
      rsEls.forEach((el, i) => op(el, P(t, at('reasons') + 0.2 + i * 1.3, 0.35, pop)));
      op(carBox, P(t, mid('reasons', 0.52), 0.4, pop));
    }
    if (t >= at('eqs') && t < at('table')) {
      eqEls.forEach((el, i) => op(el, P(t, at('eqs') + 0.15 + i * 1.4, 0.35, pop)));
      op(brkBox, P(t, mid('eqs', 0.65), 0.35, pop));
    }
    if (t >= at('table') && t < at('surf')) {
      op(monthCols[0], P(t, at('table') + 0.15, 0.4, easeOut));
      arrMarApr.set(P(t, mid('table', 0.26), 0.65, easeOut));
      op(monthCols[1], P(t, mid('table', 0.32), 0.4, easeOut));
      op(tblNote, P(t, mid('table', 0.44), 0.35, pop));
      arrAprMay.set(P(t, mid('table', 0.56), 0.65, easeOut));
      op(monthCols[2], P(t, mid('table', 0.62), 0.4, easeOut));
    }
  };
});
