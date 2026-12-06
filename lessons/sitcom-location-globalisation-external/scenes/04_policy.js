/* Scene 4: Government spending, taxation & interest rates.
   4 Macro goals + Fiscal vs Monetary -> Direct vs Indirect taxes -> Govt Spending & Subsidies ->
   SHOWPIECE: Animated Interest-Rate Ripple Chain (2% -> 5.5%: Firm Finance, SUVs -22%, SPICED & Aldi +14%) ->
   Crestline Homes Ltd £46,750 profit squeeze calculator -> Gearing & fixed vs variable loan evaluation. */
scene('policy', S => {
  const { at, end } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* ---- Bespoke Visual 1: Animated Interest-Rate Ripple Chain ---- */
  function buildRateRipple(parent) {
    const g = G(parent);
    const w = 736, h = 474;
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.bad, 'stroke-width': 4 }, g);
    T(g, 0, -h / 2 + 38, 'INTEREST-RATE RIPPLE CHAIN · MONETARY POLICY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    // Concentric animated pulse rings behind top node
    const pulses = [0, 1, 2].map(() => E('ellipse', { cx: 0, cy: -124, rx: 140, ry: 34, fill: 'none', stroke: BUS.bad, 'stroke-width': 3 }, g));

    // Top trigger badge
    E('rect', { x: -165, y: -156, width: 330, height: 64, rx: 14, fill: '#DC2626', stroke: '#FFE45C', 'stroke-width': 3 }, g);
    T(g, 0, -126, 'CENTRAL BANK BASE RATE', { size: 17, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
    T(g, 0, -101, '2%  →  5.5%  ↑', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

    // Branch arrows
    const a1 = arrow(g, -90, -90, -230, -24, { color: '#F97316', width: 5, head: 15 });
    const a2 = arrow(g, 0, -90, 0, -24, { color: BUS.bad, width: 5, head: 15 });
    const a3 = arrow(g, 90, -90, 230, -24, { color: BUS.good, width: 5, head: 15 });

    const makeBox = (cx, title, col, l1, l2, stat, statCol) => {
      const bg = G(g); tr(bg, cx, 94);
      E('rect', { x: -108, y: -112, width: 216, height: 228, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: col, 'stroke-width': 3 }, bg);
      T(bg, 0, -76, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
      T(bg, 0, -34, l1, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 22 });
      T(bg, 0, 22, l2, { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 22 });
      E('rect', { x: -94, y: 66, width: 188, height: 36, rx: 10, fill: 'rgba(15,23,42,0.9)', stroke: statCol, 'stroke-width': 2 }, bg);
      T(bg, 0, 90, stat, { size: 17, weight: 800, anchor: 'middle', fill: statCol });
      return bg;
    };

    const b1 = makeBox(-232, '1. FIRM COSTS ↑', '#F97316', 'Overdrafts & variable\nloans cost more', 'Factory CapEx paused\nvs expected ROCE', 'FINANCE COSTS ↑', '#FDBA74');
    const b2 = makeBox(0, '2. DEMAND ↓', BUS.bad, 'Variable mortgages &\ncar credit get dearer', 'Big-ticket luxuries\n(£35k SUVs) hit hard', 'SUV SALES −22%', '#FF6B6B');
    const b3 = makeBox(232, '3. FX & VALUE', BUS.good, 'Hot money → SPICED\n(hurts exporters!)', 'Shoppers trade down\nto Aldi & Lidl!', 'BUDGET PASTA +14%', '#56D69B');

    g.upd = (t, p1, p2, p3) => {
      pulses.forEach((pl, i) => {
        const ph = (t * 0.75 + i / 3) % 1;
        attr(pl, 'rx', 145 + ph * 80);
        attr(pl, 'ry', 34 + ph * 22);
        op(pl, (1 - ph) * 0.65);
      });
      a1.set(p1); op(b1, clamp(p1 * 2));
      a2.set(p2); op(b2, clamp(p2 * 2));
      a3.set(p3); op(b3, clamp(p3 * 2));
    };
    g.upd(0, 1, 1, 1);
    return g;
  }

  /* ---- Bespoke Visual 2: Crestline Homes Ltd Profit Squeeze ---- */
  function buildCrestlineCalc(parent) {
    const g = G(parent);
    const w = 736, h = 470;
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, g);
    T(g, 0, -h / 2 + 38, 'CRESTLINE HOMES LTD · DOUBLE POLICY SQUEEZE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, -h / 2 + 68, '£1,500,000 Variable Loan · £320,000 Operating Profit', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

    const drawYear = (cx, title, col, rows) => {
      const yg = G(g); tr(yg, cx, 10);
      E('rect', { x: -162, y: -135, width: 324, height: 274, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: col, 'stroke-width': 3 }, yg);
      T(yg, 0, -100, title, { size: 21, weight: 800, anchor: 'middle', fill: col });
      rows.forEach(([k, v, vc], i) => {
        const yy = -54 + i * 48;
        T(yg, -142, yy, k, { size: 18, weight: 700, fill: '#CBD5E1', font: FB });
        T(yg, 142, yy, v, { size: 21, weight: 800, anchor: 'end', fill: vc || '#FFFFFF' });
      });
      return yg;
    };

    const y1 = drawYear(-174, 'LAST YEAR (4% · 20% TAX)', BUS.sky, [
      ['Operating Profit', '£320,000', '#FFFFFF'],
      ['Loan Interest (4%)', '−£60,000', '#FDE68A'],
      ['Profit Before Tax', '£260,000', '#FFFFFF'],
      ['After 20% Tax', '£208,000', '#56D69B'],
    ]);
    const y2 = drawYear(174, 'THIS YEAR (7% · 25% TAX)', BUS.bad, [
      ['Operating Profit', '£320,000', '#FFFFFF'],
      ['Loan Interest (7%)', '−£105,000', '#FCA5A5'],
      ['Profit Before Tax', '£215,000', '#FFFFFF'],
      ['After 25% Tax', '£161,250', '#FF6B6B'],
    ]);
    const delta = chip(g, 'AFTER-TAX PROFIT FALLS BY £46,750!', { size: 22, fill: '#B91C1C', stroke: '#FFE45C', sw: 2.5, color: '#FFFFFF' });
    tr(delta, 0, 196);

    g.set = p => {
      op(y1, clamp(p * 3));
      op(y2, P(p, 0.35, 0.3, linear));
      op(delta, P(p, 0.72, 0.28, pop));
    };
    g.set(1);
    return g;
  }

  const cMacro = busCard(d.fg,
    '**FOUR MACROECONOMIC GOALS:**\nGrowth · Low Unemployment · Low Stable Inflation · Healthy Balance of Payments\n• **Fiscal Policy:** Government taxation & public spending\n• **Monetary Policy:** Central-bank **interest rates** (borrowing cost / saving reward)',
    { w: 720, size: 26, tab: 'POLICY TOOLKIT', tabCol: '#047857', stroke: BUS.accent, boldFill: '#FFE45C' });
  const cFiscal = busCompare(d.fg,
    { title: 'DIRECT TAXES', col: BUS.sky, body: 'Levied on **incomes & profits**:\n• **Income Tax** → cuts household **disposable income** (curbs luxuries)\n• **Corporation Tax** → cuts company **retained profit** (NOT indirect!)' },
    { title: 'INDIRECT TAXES', col: BUS.gold, body: 'Added to **spending on goods**:\n• **VAT / GST & Excise Duties** (fuel, sugar, alcohol)\n• Raises checkout prices — hits **price-elastic** goods hardest!' },
    { w: 730 });
  const cSpend = busCard(d.fg,
    '**Government Spending & Subsidies:**\nRoads · Rail · Schools · Green Grants · R&D Tax Credits\n→ Wins contracts for private suppliers, speeds logistics & upskills workers!',
    { w: 710, size: 28, tab: 'FISCAL BOOST', tabCol: '#15803D', stroke: '#56D69B', boldFill: '#FFE45C' });
  const ripple = buildRateRipple(d.fg);
  const crest = buildCrestlineCalc(d.fg);
  const cGear = busCard(d.fg,
    '**Grade-9 Evaluation — Not Every Firm Hurts Equally!**\n• **Gearing (Debt Reliance):** A debt-free firm funded by retained profit pays **£0** loan interest!\n• **Fixed vs Variable Loans:** Locked fixed-rate loans delay repayment spikes.\n• **Product Type:** Budget discounters gain when credit-funded luxuries drop!',
    { w: 720, size: 26, tab: 'AJIM EVALUATION', tabCol: '#6D28D9', stroke: BUS.violet, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { ms_ng: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('fiscal') - 0.05, { set: 'stage', cast: { margin: { x: 195, y: 485, s: 0.92, mood: 'happy' } } })
    .shot(at('spend') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ripple') - 0.05, { set: 'stage', cast: { chart: { x: 195, y: 485, s: 0.92, mood: 'annoyed' } } })
    .shot(at('ripple2') - 0.05, { set: 'stage', cast: { stake: { x: 195, y: 485, s: 0.92, mood: 'smug' } } })
    .shot(at('crest') - 0.05, { set: 'stage', cast: { margin: { x: 195, y: 485, s: 0.92, mood: 'shock' } } })
    .shot(at('gear') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 250, y: 445, s: 1.02, mood: 'happy' } } });

  d.pop(cMacro, at('macro') + 0.08, end('macro') + 0.2, 765, 375);
  d.pop(cFiscal, at('fiscal') + 0.08, end('fiscal') + 0.2, 765, 380);
  d.pop(cSpend, at('spend') + 0.08, end('spend') + 0.2, 765, 375);
  d.pop(ripple, at('ripple') + 0.06, end('ripple2') + 0.25, 765, 385);
  d.pop(crest, at('crest') + 0.06, end('crest') + 0.25, 765, 385);
  d.pop(cGear, at('gear') + 0.08, end('gear') + 0.3, 775, 375);

  return t => {
    d.upd(t);
    if (t >= at('ripple') - 0.05 && t < at('crest')) {
      const p1 = P(t, at('ripple') + 0.3, 0.9, easeOut);
      const p2 = P(t, at('ripple') + (end('ripple') - at('ripple')) * 0.55, 0.9, easeOut);
      const p3 = t >= at('ripple2') ? P(t, at('ripple2') + 0.15, 0.9, easeOut) : 0;
      ripple.upd(t, p1, p2, p3);
    }
    if (t >= at('crest') - 0.05 && t < at('gear')) {
      const p = clamp((t - at('crest')) / Math.max(0.1, (end('crest') - at('crest')) * 0.85));
      crest.set(p);
    }
  };
});
