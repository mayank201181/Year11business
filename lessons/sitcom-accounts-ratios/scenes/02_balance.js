/* Scene 2: Statement of Financial Position (Balance Sheet).
   Leila's Uncle's bakery discovery -> Bespoke Animated Balance Sheet Mirror proving Net Assets = Total Equity
   (£570k Assets = £320k Equity + £250k Liabilities) & Capital Employed bracket (£480k) ->
   12-Month Rule & Receivables/Payables -> Apex Packaging Ltd worked audit -> Double-entry Cash-to-Coats swap. */
scene('balance', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('chart');

  /* 1. Leila's Uncle Discovery + Solution Overlay */
  const uncleG = G(d.fg);
  E('rect', { x: -365, y: -215, width: 730, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.sky, 'stroke-width': 4 }, uncleG);
  const uTab = chip(uncleG, "LEILA'S UNCLE'S BAKERY SNAPSHOT", { size: 20, fill: '#0284C7', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(uTab, 0, -215);
  // 2x2 grid of items
  const uItems = [
    [-175, -110, 'NON-CURRENT ASSETS', 'Vans & ovens: £90,000', BUS.sky],
    [175,  -110, 'CURRENT ASSETS', 'Stock & cash: £30,000', '#38BDF8'],
    [-175, -18,  'CURRENT LIABILITIES', 'Suppliers next month: £20,000', BUS.bad],
    [175,  -18,  'NON-CURRENT LIABILITY', '5-year bank loan: £40,000', BUS.violet],
  ];
  uItems.forEach(([x, y, h, b, col]) => {
    const ug = G(uncleG); tr(ug, x, y);
    E('rect', { x: -162, y: -36, width: 324, height: 74, rx: 12, fill: '#112233', stroke: col, 'stroke-width': 2.5 }, ug);
    T(ug, 0, -8, h, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(ug, 0, 20, b, { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  });
  const uRes1 = G(uncleG); tr(uRes1, 0, 82);
  E('rect', { x: -338, y: -28, width: 676, height: 56, rx: 12, fill: 'rgba(16,185,129,0.2)', stroke: BUS.emerald, 'stroke-width': 3 }, uRes1);
  T(uRes1, 0, 8, 'Working Capital = £30k CA − £20k CL = **£10,000**', { size: 23, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  const uRes2 = G(uncleG); tr(uRes2, 0, 154);
  E('rect', { x: -338, y: -28, width: 676, height: 56, rx: 12, fill: 'rgba(245,183,49,0.2)', stroke: BUS.gold, 'stroke-width': 3 }, uRes2);
  T(uRes2, 0, 8, 'Net Assets = £120k − £60k = **£60,000 = Total Equity**', { size: 23, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* 2. SHOWPIECE SVG #2: Animated Balance Sheet Mirror (£570k) + Capital Employed Bracket */
  const mirG = G(d.fg);
  E('rect', { x: -375, y: -232, width: 750, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.emerald, 'stroke-width': 4 }, mirG);
  const mTab = chip(mirG, 'BALANCE SHEET MIRROR (£000) · ASSETS = EQUITY + LIABILITIES', { size: 18, fill: '#047857', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(mTab, 0, -232);

  // Left pillar: x = -330, w = 264; Total height 285px for £570k (0.5px per £1k), top = -175, bottom = +110
  const lX = -332, rX = 68, colW = 264, topY = -172;
  // Non-Current Assets £420k -> 210px; Current Assets £150k -> 75px
  const bNCA = G(mirG);
  E('rect', { x: lX, y: topY, width: colW, height: 204, rx: 10, fill: '#2563EB', stroke: '#93C5FD', 'stroke-width': 2.5 }, bNCA);
  T(bNCA, lX + colW / 2, topY + 92, 'Non-Current Assets', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bNCA, lX + colW / 2, topY + 122, '£420k (Property, Vans)', { size: 18, weight: 700, anchor: 'middle', fill: '#DBEAFE', font: FB });

  const bCA = G(mirG);
  E('rect', { x: lX, y: topY + 210, width: colW, height: 74, rx: 10, fill: '#0EA5E9', stroke: '#7DD3FC', 'stroke-width': 2.5 }, bCA);
  T(bCA, lX + colW / 2, topY + 240, 'Current Assets: £150k', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bCA, lX + colW / 2, topY + 266, 'Stock · Receivables · Cash', { size: 15, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });

  // Centre mirror equals sign
  const eqSign = G(mirG); tr(eqSign, 0, topY + 142);
  E('circle', { r: 34, fill: 'rgba(245,183,49,0.2)', stroke: BUS.gold, 'stroke-width': 3 }, eqSign);
  T(eqSign, 0, 14, '=', { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right pillar: Total Equity £320k (156px) + Non-Current Liabilities £160k (78px) + Current Liabilities £90k (44px) = 284px with 3px gaps
  const bEq = G(mirG);
  E('rect', { x: rX, y: topY, width: colW, height: 154, rx: 10, fill: '#16A34A', stroke: '#86EFAC', 'stroke-width': 2.5 }, bEq);
  T(bEq, rX + colW / 2, topY + 58, 'Total Equity: £320k', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bEq, rX + colW / 2, topY + 86, 'Share Capital £200k', { size: 17, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });
  T(bEq, rX + colW / 2, topY + 112, '+ Retained Profit £120k', { size: 17, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });

  const bNCL = G(mirG);
  E('rect', { x: rX, y: topY + 160, width: colW, height: 74, rx: 10, fill: '#7C3AED', stroke: '#DDD6FE', 'stroke-width': 2.5 }, bNCL);
  T(bNCL, rX + colW / 2, topY + 190, 'Non-Current Liab: £160k', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bNCL, rX + colW / 2, topY + 216, 'Bank Loans · Mortgages', { size: 15, weight: 700, anchor: 'middle', fill: '#EDE9FE', font: FB });

  const bCL = G(mirG);
  E('rect', { x: rX, y: topY + 240, width: colW, height: 44, rx: 8, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 2.5 }, bCL);
  T(bCL, rX + colW / 2, topY + 268, 'Current Liab: (£90k)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Bottom summaries
  T(mirG, lX + colW / 2, 144, 'Total Assets = £570k', { size: 20, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(mirG, rX + colW / 2, 144, 'Equity + Liab = £570k', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  const netPill = G(mirG); tr(netPill, 0, 192);
  E('rect', { x: -342, y: -25, width: 684, height: 50, rx: 12, fill: 'rgba(16,185,129,0.2)', stroke: BUS.emerald, 'stroke-width': 2.5 }, netPill);
  T(netPill, 0, 7, 'WC = £60k  ·  **Net Assets (£320k) = Total Equity (£320k)**', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  // Capital Employed highlight box & bottom banner for capemp beat
  const ceOutline = E('rect', { x: rX - 6, y: topY - 5, width: colW + 12, height: 242, rx: 13, fill: 'none', stroke: BUS.gold, 'stroke-width': 4.5, 'stroke-dasharray': '10 6' }, mirG);
  const cePill = G(mirG); tr(cePill, 0, 192);
  E('rect', { x: -350, y: -26, width: 700, height: 52, rx: 12, fill: 'rgba(245,183,49,0.24)', stroke: BUS.gold, 'stroke-width': 3 }, cePill);
  T(cePill, 0, 7, '**Capital Employed** = £320k + £160k = **£480k** (= £570k − £90k)', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* 3. 12-Month Rule Comparison */
  const cmp12 = busCompare(d.fg,
    { title: 'NON-CURRENT (> 1 YEAR)', col: BUS.violet, body: '**Assets kept > 12m:**\nProperty, machinery,\nvans, patents\n\n**Liabilities due > 12m:**\nBank loans, mortgages' },
    { title: 'CURRENT (< 1 YEAR)', col: BUS.sky, body: '**Assets (< 12m):**\nInventory (stock), Cash,\n**Trade Receivables** (owed TO us)\n\n**Liabilities (< 12m):**\n**Trade Payables**, Overdraft' },
    { w: 740 }
  );

  /* 4. Apex Packaging Ltd Worked Audit */
  const apexSteps = busSteps(d.fg, 'WORKED AUDIT · APEX PACKAGING LTD', [
    ['CURR ASSETS', '£45k stock + £35k rec + £20k cash = **£100k**'],
    ['CURR LIAB', '£40k payables + £15k overdraft = **£55k**'],
    ['WORKING CAP', '£100k − £55k = **£45,000**'],
    ['NET ASSETS', '£350k NCA + £45k WC − £125k loan = **£270k**'],
    ['CAP EMP', '£270k Equity + £125k loan = **£395,000**'],
  ], { w: 740, stroke: BUS.gold });

  /* 5. Double-Entry & Cash-to-Winter-Coats Swap */
  const swapCard = busCard(d.fg, '**DOUBLE-ENTRY BOOKKEEPING & THE CASH TRAP**\nSpend **£30,000 bank cash** to buy **£30,000 winter coats**:\n• Total Current Assets & **Working Capital stay UNCHANGED!**\n• Yet liquid cash to pay **tomorrow\'s wages** drops by £30,000!', {
    w: 720, size: 26, tab: 'THINK DEEPER', tabCol: '#B45309', stroke: BUS.gold, boldFill: '#FFE45C',
  });

  d.shot(0, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('uncle2') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('mirror') - 0.05, { set: 'stage', cast: { margin: { x: 200, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('rule12') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('capemp') - 0.05, { set: 'stage', cast: { chart: { x: 200, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('apex') - 0.05, { set: 'stage', cast: { margin: { x: 200, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('double') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'shock' } } });

  d.pop(uncleG, at('uncle') + 0.06, end('uncle2') + 0.2, 775, 395);
  op(mirG, 0);
  d.pop(cmp12, at('rule12') + 0.08, end('rule12') + 0.2, 775, 390);
  d.pop(apexSteps, at('apex') + 0.06, end('apex') + 0.2, 775, 400);
  d.pop(swapCard, at('double') + 0.08, end('double') + 0.3, 770, 385);

  return t => {
    d.upd(t);
    if (t >= at('uncle') && t < at('mirror')) {
      op(uRes1, P(t, at('uncle2') + 0.1, 0.35, pop));
      op(uRes2, P(t, mid('uncle2', 0.48), 0.35, pop));
    }
    const inMir = t >= at('mirror') && t < at('rule12') - 0.02;
    const inCE = t >= at('capemp') && t < at('apex') - 0.02;
    if (inMir) busOut(mirG, t, at('mirror') + 0.06, end('mirror') + 0.18, 775, 405);
    else if (inCE) busOut(mirG, t, at('capemp') + 0.06, end('capemp') + 0.18, 775, 405);
    else op(mirG, 0);
    if (inMir || inCE) {
      const pL = inCE ? 1 : P(t, at('mirror') + 0.1, 0.45, pop);
      const pR = inCE ? 1 : P(t, mid('mirror', 0.35), 0.45, pop);
      const pEq = inCE ? 1 : P(t, mid('mirror', 0.55), 0.4, pop);
      op(bNCA, pL); op(bCA, pL);
      op(bCL, pR); op(bNCL, pR); op(bEq, pR);
      op(eqSign, pEq);
      op(netPill, inMir ? P(t, mid('mirror', 0.65), 0.35, pop) : 0);
      op(ceOutline, inCE ? P(t, at('capemp') + 0.15, 0.35, linear) : 0);
      op(cePill, inCE ? P(t, at('capemp') + 0.2, 0.35, pop) : 0);
    }
    if (t >= at('apex') && t < at('double')) {
      const p = clamp((t - at('apex')) / Math.max(0.1, end('apex') - at('apex') - 0.5));
      apexSteps.step(1 + p * 4.6);
    }
  };
});
