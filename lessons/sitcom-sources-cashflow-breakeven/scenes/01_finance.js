/* Scene 1: Internal & external sources of finance (short vs long term).
   Street-food van discovery errors -> Capital vs Revenue Expenditure -> PROS Inside Internal Sources ->
   SHOWPIECE 1: Animated 3-Column Internal / Short-Term / Long-Term Finance Decision Grid ->
   Long-Term Equity & Ownership Check -> Worked Example 1 (Print Shop Loan vs Leasing) ->
   Worked Example 2 (Courier Van Hire Purchase) + 4-Check AJIM strip. */
scene('finance', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* Beat 1: Street-food van two fatal errors */
  const cmpVan = busCompare(d.fg,
    { title: 'FATAL ERROR 1 (TERM)', col: BUS.bad, body: '**£800** weekend ingredients\nFriend says: **7-yr mortgage!**\n✗ Wrong! Short-term running cost needs **short-term finance**' },
    { title: 'FATAL ERROR 2 (SHARES)', col: BUS.bad, body: '**£45,000** 6-yr electric van\nFriend says: **float shares!**\n✗ Sole trader CANNOT issue shares (only **PLCs** float!)' },
    { w: 740 }
  );

  /* Beat 2: Revenue vs Capital Expenditure */
  const cmpCapRev = busCompare(d.fg,
    { title: 'REVENUE EXP. (< 1 YR)', col: BUS.gold, body: 'Day-to-day running costs:\n• Ingredients, stock, wages, rent\n• Consumed within 12 months\n→ Match to **short-term finance**' },
    { title: 'CAPITAL EXP. (> 1 YR)', col: BUS.sky, body: 'Non-current (fixed) assets:\n• Vans, machinery, property\n• Last more than 1 year\n→ Match to **long-term finance**' },
    { w: 740 }
  );

  /* Beat 3: PROS Inside Internal Sources */
  const intG = G(d.fg);
  E('rect', { x: -375, y: -220, width: 750, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.emerald, 'stroke-width': 4 }, intG);
  const intTab = chip(intG, 'INTERNAL SOURCES · PROS INSIDE (0% INTEREST)', { size: 20, fill: '#047857', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(intTab, 0, -220);
  const intRows = [
    { tag: 'P · R', col: '#56D69B', title: 'Retained Profit', desc: 'Kept after tax & dividends · 0% interest, keep 100% control', note: 'Drawback: opportunity cost (lower dividends) · NOT for startups!' },
    { tag: 'O', col: '#F5B731', title: 'Old Surplus Assets', desc: 'Sell idle vans/machinery — or sale-and-leaseback of premises', note: 'Drawback: one-off cash; leaseback adds permanent rent outflows' },
    { tag: 'S', col: '#38BDF8', title: "Owner's Savings", desc: 'Personal cash injected by Paper 1 sole traders / partnerships', note: 'Drawback: limited amount · risks personal nest-egg!' },
  ];
  const intEls = intRows.map((r, i) => {
    const rg = G(intG), y = -112 + i * 124;
    tr(rg, 0, y);
    E('rect', { x: -348, y: -50, width: 696, height: 106, rx: 14, fill: '#112233', stroke: r.col, 'stroke-width': 2.5 }, rg);
    E('rect', { x: -334, y: -34, width: 84, height: 74, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: r.col, 'stroke-width': 2 }, rg);
    T(rg, -292, 12, r.tag, { size: 26, weight: 800, anchor: 'middle', fill: r.col });
    T(rg, -234, -18, r.title, { size: 23, weight: 800, fill: '#FFFFFF' });
    T(rg, -234, 12, r.desc, { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
    T(rg, -234, 38, r.note, { size: 16, weight: 700, fill: '#FCA5A5', font: FB });
    return rg;
  });

  /* SHOWPIECE 1: Bespoke 3-Column Animated Finance Decision Grid */
  const gridG = G(d.fg);
  E('rect', { x: -380, y: -238, width: 760, height: 476, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, gridG);
  T(gridG, 0, -196, 'FINANCE DECISION GRID: PURPOSE · HORIZON · OWNERSHIP', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cols = [
    { x: -244, col: BUS.emerald, head: 'INTERNAL', sub: 'Inside Firm · 0% Int.', foot: 'Keep 100% Control',
      items: [['Retained Profit', 'Established firms only'], ["Owner's Savings", 'Paper 1 startups'], ['Surplus Assets', 'One-off / leaseback']] },
    { x: 0, col: BUS.gold, head: 'SHORT-TERM (<1y)', sub: 'External · Cash Gaps', foot: 'Revenue Expenditure',
      items: [['Bank Overdraft', 'High APR · on demand!'], ['Trade Credit', '30–90d · lose discount'], ['Debt Factoring', '85–90% cash − fee']] },
    { x: 244, col: BUS.sky, head: 'LONG-TERM (>1y)', sub: 'External · Expansion', foot: 'Capital Expenditure',
      items: [['Bank Loan / Mortg.', 'Fixed pay + collateral'], ['HP vs Leasing', 'Own vs rent & repair'], ['Shares / VC / Crowd', 'Ltd/PLC ONLY!']] },
  ];
  const colEls = cols.map(c => {
    const cg = G(gridG); tr(cg, c.x, 10);
    E('rect', { x: -116, y: -178, width: 232, height: 394, rx: 14, fill: '#112233', stroke: c.col, 'stroke-width': 3 }, cg);
    T(cg, 0, -144, c.head, { size: 20, weight: 800, anchor: 'middle', fill: c.col });
    T(cg, 0, -120, c.sub, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    c.items.forEach(([nm, ds], k) => {
      const iy = -88 + k * 84;
      E('rect', { x: -104, y: iy, width: 208, height: 70, rx: 10, fill: 'rgba(255,255,255,0.06)' }, cg);
      T(cg, -94, iy + 28, '• ' + nm, { size: 17, weight: 800, fill: '#FFFFFF' });
      T(cg, -94, iy + 52, ds, { size: 15, weight: 700, fill: '#CBD5E1', font: FB });
    });
    E('rect', { x: -104, y: 164, width: 208, height: 38, rx: 8, fill: 'rgba(255,255,255,0.1)' }, cg);
    T(cg, 0, 189, c.foot, { size: 16, weight: 800, anchor: 'middle', fill: c.col, font: FB });
    return cg;
  });

  /* Beat 5: Long-Term Equity & Startup Finance */
  const eqG = G(d.fg);
  E('rect', { x: -375, y: -222, width: 750, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.violet, 'stroke-width': 4 }, eqG);
  const eqTab = chip(eqG, 'OWNERSHIP CHECK · EQUITY, VC, CROWD & GRANTS', { size: 20, fill: '#6D28D9', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(eqTab, 0, -222);
  const ownBoxes = [
    { x: -234, col: BUS.bad, t1: 'SOLE TRADER', t2: '✗ NO SHARES', t3: 'Unincorporated' },
    { x: 0, col: BUS.sky, t1: 'PRIVATE LTD', t2: '✓ PRIVATE SHARES', t3: 'Invited investors only' },
    { x: 234, col: BUS.emerald, t1: 'PUBLIC PLC ONLY', t2: '✓ STOCK EXCHANGE', t3: 'IPO · dilution risk!' },
  ];
  ownBoxes.forEach(b => {
    E('rect', { x: b.x - 110, y: -168, width: 220, height: 122, rx: 14, fill: '#112233', stroke: b.col, 'stroke-width': 3 }, eqG);
    T(eqG, b.x, -132, b.t1, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(eqG, b.x, -98, b.t2, { size: 17, weight: 800, anchor: 'middle', fill: b.col });
    T(eqG, b.x, -68, b.t3, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  const extRows = [
    ['VENTURE CAPITAL', 'Equity + expertise for risky SMEs (20–40% stake!)', BUS.violet],
    ['CROWDFUNDING', 'Online backers (e.g. BrewDog) — funds + viral PR!', BUS.gold],
    ['GOV. GRANTS', 'No repayment — strict green or regional criteria', BUS.emerald],
  ];
  const extEls = extRows.map(([k, v, col], idx) => {
    const rg = G(eqG), y = -12 + idx * 76;
    tr(rg, 0, y);
    E('rect', { x: -346, y: -26, width: 692, height: 62, rx: 12, fill: '#112233', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -330, 12, k, { size: 18, weight: 800, fill: col });
    T(rg, -138, 11, v, { size: 17, weight: 700, fill: '#F8FAFC', font: FB });
    return rg;
  });

  /* Beat 6: Worked Example 1 — Print Shop £30,000 Press: Bank Loan vs Leasing */
  const pressG = G(d.fg);
  E('rect', { x: -375, y: -222, width: 750, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.accent, 'stroke-width': 4 }, pressG);
  const prTab = chip(pressG, 'WORKED EXAMPLE · £30,000 DIGITAL PRESS (48 MONTHS)', { size: 19, fill: '#047857', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(prTab, 0, -222);
  // Option A bar
  T(pressG, -340, -138, 'OPTION A · BANK LOAN  (48 × £740 = £35,520)', { size: 22, weight: 800, fill: BUS.sky });
  E('rect', { x: -340, y: -120, width: 680, height: 50, rx: 10, fill: '#0B1926', stroke: '#334155', 'stroke-width': 2 }, pressG);
  const barLoanP = E('rect', { x: -340, y: -120, width: 0, height: 50, rx: 10, fill: '#0284C7' }, pressG);
  const barLoanI = E('rect', { x: 180, y: -120, width: 0, height: 50, rx: 6, fill: BUS.gold }, pressG);
  T(pressG, -80, -88, 'Principal £30,000', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pressG, 232, -88, '+£5,520 int.', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(pressG, -340, -44, '• Own the press · Predictable budgeting · Often needs collateral (security)', { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
  // Option B bar
  T(pressG, -340, 26, 'OPTION B · LEASING  (48 × £790 = £37,920)', { size: 22, weight: 800, fill: BUS.gold });
  E('rect', { x: -340, y: 44, width: 680, height: 50, rx: 10, fill: '#0B1926', stroke: '#334155', 'stroke-width': 2 }, pressG);
  const barLease = E('rect', { x: -340, y: 44, width: 0, height: 50, rx: 10, fill: '#D97706' }, pressG);
  T(pressG, 0, 76, 'Total Lease Payments £37,920  (+£2,400 more cash out)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pressG, -340, 120, '• Never own the press · Returned at end · Free maintenance included!', { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
  const prVerdict = chip(pressG, 'Loan Interest = £5,520  |  Leasing costs £2,400 extra (+ repairs covered)', { size: 18, fill: 'rgba(16,185,129,0.22)', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(prVerdict, 0, 174);

  /* Beat 7: Worked Example 2 — Courier £22,000 Van Hire Purchase + 4 AJIM checks */
  const hpG = G(d.fg);
  E('rect', { x: -375, y: -228, width: 750, height: 456, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, hpG);
  const hpTab = chip(hpG, 'HIRE PURCHASE · £22,000 COURIER VAN (OWN AT END!)', { size: 19, fill: '#B45309', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(hpTab, 0, -228);
  const hpSteps = [
    ['15% Deposit', '0.15 × £22,000  =  £3,300 upfront', BUS.sky],
    ['36 Payments', '36 × £610/mo  =  £21,960', BUS.gold],
    ['Total HP Cost', '£3,300 + £21,960  =  £25,260  (£3,260 charge)', '#56D69B'],
  ];
  const hpEls = hpSteps.map(([tag, eq, col], i) => {
    const rg = G(hpG), y = -142 + i * 74;
    tr(rg, 0, y);
    E('rect', { x: -346, y: -26, width: 692, height: 58, rx: 12, fill: '#112233', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -328, 10, tag, { size: 20, weight: 800, fill: col });
    T(rg, -158, 10, eq, { size: 19, weight: 800, fill: '#FFFFFF', font: FB });
    return rg;
  });
  T(hpG, 0, 88, '9 / 12-MARK AJIM FINANCE CHECKLIST (+ 15–30 YR MORTGAGE FOR PROPERTY):', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const ajimTags = ['1. Legal Structure', '2. Startup vs Profit', '3. Gearing & Rates', '4. Owner Control'];
  ajimTags.forEach((lbl, i) => {
    const cx = -264 + i * 176;
    E('rect', { x: cx - 82, y: 112, width: 164, height: 56, rx: 12, fill: 'rgba(16,185,129,0.2)', stroke: BUS.emerald, 'stroke-width': 2.5 }, hpG);
    T(hpG, cx, 146, lbl, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  d.shot(0, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'annoyed' } } })
    .shot(at('caprev') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('internal') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('grid') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('equity') - 0.05, { set: 'stage', cast: { stake: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('press') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('hp') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'happy' } } });

  d.pop(cmpVan, at('van') + 0.06, end('van') + 0.2, 775, 385);
  d.pop(cmpCapRev, at('caprev') + 0.06, end('caprev') + 0.2, 775, 385);
  d.pop(intG, at('internal') + 0.06, end('internal') + 0.2, 775, 395);
  d.pop(gridG, at('grid') + 0.06, end('grid') + 0.2, 775, 398);
  d.pop(eqG, at('equity') + 0.06, end('equity') + 0.2, 775, 395);
  d.pop(pressG, at('press') + 0.06, end('press') + 0.2, 775, 395);
  d.pop(hpG, at('hp') + 0.06, end('hp') + 0.25, 775, 398);

  return t => {
    d.upd(t);
    if (t >= at('internal') && t < at('grid')) {
      intEls.forEach((el, i) => op(el, P(t, at('internal') + 0.2 + i * 2.4, 0.4, pop)));
    }
    if (t >= at('grid') && t < at('equity')) {
      colEls.forEach((el, i) => op(el, P(t, at('grid') + 0.1 + i * 0.45, 0.4, pop)));
    }
    if (t >= at('equity') && t < at('press')) {
      extEls.forEach((el, i) => op(el, P(t, mid('equity', 0.42) + i * 1.4, 0.4, pop)));
    }
    if (t >= at('press') && t < at('hp')) {
      const pA = P(t, mid('press', 0.16), 0.7, easeOut);
      const pI = P(t, mid('press', 0.36), 0.5, easeOut);
      const pB = P(t, mid('press', 0.58), 0.7, easeOut);
      attr(barLoanP, 'width', 520 * pA);
      attr(barLoanI, 'width', 96 * pI);
      attr(barLease, 'width', 658 * pB);
      op(prVerdict, P(t, mid('press', 0.78), 0.35, pop));
    }
    if (t >= at('hp')) {
      hpEls.forEach((el, i) => op(el, P(t, at('hp') + 0.25 + i * 1.6, 0.4, pop)));
    }
  };
});
