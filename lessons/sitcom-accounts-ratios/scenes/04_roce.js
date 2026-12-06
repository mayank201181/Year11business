/* Scene 4: Return on Capital Employed (ROCE).
   Firm X vs Firm Y paradox -> Bespoke Animated ROCE Benchmark Hurdle Chart (20% vs 12% Sector vs 5.5% Bank vs 5% Firm Y) ->
   Two-Statement Formula Unification -> Solaris Tech Plc worked example (15%) -> Three ROCE Benchmarks ->
   Two Levers to lift ROCE (Next Plc). */
scene('roce', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* 1. Firm X vs Firm Y Investment Clash */
  const cmpVS = busCompare(d.fg,
    { title: 'FIRM X', col: BUS.good, body: 'Operating Profit: **£30k**\nCapital Employed: **£150k**\nBank savings rate: **5.5%**\nSmaller £ — smarter return?' },
    { title: 'FIRM Y', col: BUS.bad, body: 'Operating Profit: **£45k**\nCapital Employed: **£900k**\nBank savings rate: **5.5%**\n6× more capital tied up!' },
    { w: 740 }
  );

  /* 2. SHOWPIECE SVG #3B: Animated ROCE Benchmark Hurdle Chart */
  const roceG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.emerald, 'stroke-width': 4 }, roceG);
  const rTab = chip(roceG, 'ROCE BENCHMARK HURDLE · BEATING RISK-FREE BANK RATES', { size: 18, fill: '#047857', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(rTab, 0, -230);

  // Baseline y = 118, max 22% = 242px (11px per 1%)
  const bY = 118, pxPct = 11.0;
  E('line', { x1: -325, y1: bY, x2: 325, y2: bY, stroke: '#64748B', 'stroke-width': 3 }, roceG);

  // Bars: Firm X (20.0%), Sector Avg (12.0%), Firm Y (5.0%)
  const bars = [
    { x: -200, pct: 20.0, col: '#22C55E', txtCol: '#86EFAC', name: 'Firm X',     sub: '£30k ÷ £150k' },
    { x: 0,    pct: 12.0, col: '#3B82F6', txtCol: '#93C5FD', name: 'Sector Avg', sub: 'Industry rival' },
    { x: 200,  pct: 5.0,  col: '#EF4444', txtCol: '#FCA5A5', name: 'Firm Y',     sub: '£45k ÷ £900k' },
  ].map(b => {
    const bg = G(roceG);
    const maxH = b.pct * pxPct;
    const rect = E('rect', { x: b.x - 58, y: bY, width: 116, height: 0, rx: 10, fill: b.col }, bg);
    const valT = T(bg, b.x, bY - maxH - 12, b.pct.toFixed(1) + '%', { size: 28, weight: 800, anchor: 'middle', fill: b.txtCol });
    T(bg, b.x, bY + 26, b.name, { size: 21, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
    T(bg, b.x, bY + 50, b.sub, { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    return { bg, rect, valT, maxH };
  });

  // Dashed red Bank Savings Benchmark line at 5.5% -> y = bY - 5.5 * 11.0 = 57.5
  const bankY = bY - 5.5 * pxPct;
  const bankLine = G(roceG);
  E('line', { x1: -325, y1: bankY, x2: 325, y2: bankY, stroke: '#FF6B6B', 'stroke-width': 3.5, 'stroke-dasharray': '10 7' }, bankLine);
  E('line', { x1: 300, y1: -18, x2: 300, y2: bankY, stroke: '#FCA5A5', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, bankLine);
  const bankPill = chip(bankLine, 'RISK-FREE BANK HURDLE: 5.5%', { size: 16, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 2, color: '#FFE45C' });
  tr(bankPill, 212, -34);

  const belowBadge = chip(roceG, '⚠ FIRM Y (5.0%) EARNS LESS THAN A SAFE BANK!', { size: 18, fill: 'rgba(239,68,68,0.24)', stroke: '#FF6B6B', sw: 2.5, color: '#FCA5A5' });
  tr(belowBadge, 0, 198);

  /* 3. Two-Statement Formula Unification */
  const formG = G(d.fg);
  E('rect', { x: -370, y: -215, width: 740, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, formG);
  T(formG, 0, -168, 'ROCE UNITES BOTH FINANCIAL STATEMENTS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top formula box
  E('rect', { x: -336, y: -136, width: 672, height: 68, rx: 14, fill: '#064E3B', stroke: BUS.emerald, 'stroke-width': 3 }, formG);
  T(formG, 0, -93, 'ROCE  =  (Operating Profit  ÷  Capital Employed)  ×  100', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Two source cards
  const srcL = G(formG); tr(srcL, -172, 18);
  E('rect', { x: -158, y: -64, width: 316, height: 128, rx: 14, fill: '#0C243D', stroke: BUS.sky, 'stroke-width': 3 }, srcL);
  T(srcL, 0, -28, 'INCOME STATEMENT', { size: 19, weight: 800, anchor: 'middle', fill: BUS.sky });
  T(srcL, 0, 8, 'Numerator: **Operating Profit**', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(srcL, 0, 40, '(Gross Profit − Expenses)', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const srcR = G(formG); tr(srcR, 172, 18);
  E('rect', { x: -158, y: -64, width: 316, height: 128, rx: 14, fill: '#1E1B4B', stroke: BUS.violet, 'stroke-width': 3 }, srcR);
  T(srcR, 0, -28, 'BALANCE SHEET', { size: 19, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(srcR, 0, 8, 'Denominator: **Capital Employed**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(srcR, 0, 40, 'Total Equity + Non-Current Liab', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  // Red warning strip
  const warnStrip = G(formG); tr(warnStrip, 0, 146);
  E('rect', { x: -336, y: -34, width: 672, height: 68, rx: 12, fill: 'rgba(239,68,68,0.22)', stroke: '#FF6B6B', 'stroke-width': 3 }, warnStrip);
  T(warnStrip, 0, -4, '✗ NEVER divide by Revenue (that is OPM!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(warnStrip, 0, 22, '✗ NEVER include Current Liabilities inside Capital Employed!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 4. Solaris Tech Plc Worked Example */
  const solSteps = busSteps(d.fg, 'WORKED EXAMPLE · SOLARIS TECH PLC', [
    ['OPERATING', '£420k GP − £240k Overheads = **£180,000**'],
    ['CAP EMP', '£850k Equity + £350k NCL = **£1,200,000**'],
    ['ROCE (%)', '(£180,000 ÷ £1,200,000) × 100 = **15%**'],
  ], { w: 740, stroke: BUS.emerald });

  /* 5. Three Essential ROCE Benchmarks */
  const benchSteps = busSteps(d.fg, 'THREE BENCHMARKS FOR GRADE-9 ROCE', [
    ['BANK RATES', 'BoE jump **0.1% → >5%** raised risk hurdle!'],
    ['TRENDS', 'New factory loan raises CE → **Day-1 dip**'],
    ['RIVALS', 'Capital-heavy airlines vs asset-light tech'],
  ], { w: 740, stroke: BUS.violet });

  /* 6. Two Levers to Raise ROCE (Next Plc) */
  const cmpLev = busCompare(d.fg,
    { title: '↑ LIFT NUMERATOR', col: BUS.emerald, body: '**Grow Operating Profit**\nwithout adding capital:\n• Sweat existing plant\n  on a second shift\n• Trim overhead costs' },
    { title: '↓ CUT DENOMINATOR', col: BUS.gold, body: '**Shrink Capital Employed:**\n• Sell idle machinery\n• Repay long-term debt\n• **Next Plc:** close weak\n  leases & scale online!' },
    { w: 740 }
  );

  d.shot(0, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'smug' } } })
    .shot(at('chart') - 0.05, { set: 'stage', cast: { margin: { x: 200, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('formula') - 0.05, { set: 'room', cast: { ms_ng: { x: 200, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('solaris') - 0.05, { set: 'stage', cast: { margin: { x: 200, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('bench') - 0.05, { set: 'stage', cast: { stake: { x: 200, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('levers') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(cmpVS, at('vs') + 0.08, end('vs') + 0.2, 775, 385);
  d.pop(roceG, at('chart') + 0.06, end('chart') + 0.2, 775, 405);
  d.pop(formG, at('formula') + 0.06, end('formula') + 0.2, 775, 400);
  d.pop(solSteps, at('solaris') + 0.06, end('solaris') + 0.2, 775, 395);
  d.pop(benchSteps, at('bench') + 0.06, end('bench') + 0.2, 775, 395);
  d.pop(cmpLev, at('levers') + 0.08, end('levers') + 0.3, 775, 390);

  return t => {
    d.upd(t);
    if (t >= at('chart') && t < at('formula')) {
      const p0 = P(t, mid('chart', 0.20), 0.75, easeOut);
      const p1 = P(t, mid('chart', 0.40), 0.75, easeOut);
      const p2 = P(t, mid('chart', 0.62), 0.75, easeOut);
      [p0, p1, p2].forEach((p, idx) => {
        const b = bars[idx], h = b.maxH * p;
        attr(b.rect, 'height', Math.max(2, h));
        attr(b.rect, 'y', bY - h);
        op(b.valT, clamp((p - 0.35) * 2));
      });
      op(bankLine, P(t, mid('chart', 0.42), 0.4, linear));
      op(belowBadge, P(t, mid('chart', 0.65), 0.35, pop));
    }
    if (t >= at('formula') && t < at('solaris')) {
      op(srcL, P(t, mid('formula', 0.25), 0.35, pop));
      op(srcR, P(t, mid('formula', 0.48), 0.35, pop));
      op(warnStrip, P(t, mid('formula', 0.72), 0.35, pop));
    }
    if (t >= at('solaris') && t < at('bench')) {
      const p = clamp((t - at('solaris')) / Math.max(0.1, end('solaris') - at('solaris') - 0.5));
      solSteps.step(1 + p * 2.6);
    }
    if (t >= at('bench') && t < at('levers')) {
      const p = clamp((t - at('bench')) / Math.max(0.1, end('bench') - at('bench') - 0.5));
      benchSteps.step(1 + p * 2.6);
    }
  };
});
