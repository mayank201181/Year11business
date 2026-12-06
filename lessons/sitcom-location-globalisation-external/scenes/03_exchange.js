/* Scene 3: International trade, protectionism & exchange rates.
   SHOWPIECE 1: Protectionism Tariff Wall vs Quota Gate ->
   Currency conversion multiply vs divide ->
   SHOWPIECE 2: Animated SPICED vs WPIDEC Exchange-Rate See-Saw ->
   Cotswold Wool Ltd -> BritAudio Ltd worked conversion + 10% tariff -> Two-way trade & PED nuance. */
scene('exchange', S => {
  const { at, end } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* ---- Bespoke Visual 1: Protectionism Tariff Wall vs Quota Gate ---- */
  function buildBarrierProp(parent) {
    const g = G(parent);
    const w = 736, h = 470;
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, g);
    T(g, 0, -h / 2 + 38, 'PROTECTIONISM · TARIFF WALL VS QUOTA GATE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, -h / 2 + 66, 'Exports = money IN · Imports = money OUT', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

    // Left: Tariff Wall
    const L = G(g); tr(L, -176, 30);
    E('rect', { x: -165, y: -158, width: 330, height: 330, rx: 16, fill: 'rgba(245,183,49,0.10)', stroke: BUS.gold, 'stroke-width': 3 }, L);
    T(L, 0, -124, 'TARIFF WALL (20% TAX)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    // Brick tariff wall in middle
    E('rect', { x: -16, y: -88, width: 32, height: 118, rx: 4, fill: '#B45309', stroke: '#FFE45C', 'stroke-width': 2.5 }, L);
    // Incoming crate £10,000 -> Outgoing crate £12,000
    E('rect', { x: -144, y: -58, width: 112, height: 60, rx: 10, fill: '#1E293B', stroke: BUS.sky, 'stroke-width': 2.5 }, L);
    T(L, -88, -32, 'Import', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    T(L, -88, -10, '£10,000', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    E('rect', { x: 32, y: -58, width: 116, height: 60, rx: 10, fill: '#1E293B', stroke: BUS.gold, 'stroke-width': 2.5 }, L);
    T(L, 90, -32, '+20% Tax', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
    T(L, 90, -10, '£12,000', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    // Falling tax coins into Treasury
    const coin = E('circle', { cx: 0, cy: 48, r: 13, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 3 }, L);
    E('rect', { x: -132, y: 76, width: 264, height: 68, rx: 12, fill: 'rgba(16,185,129,0.20)', stroke: BUS.good, 'stroke-width': 2.5 }, L);
    T(L, 0, 104, 'GOVT TAX TREASURY', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(L, 0, 130, '+£2,000 Tax Revenue ✓', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

    // Right: Quota Gate
    const R = G(g); tr(R, 176, 30);
    E('rect', { x: -165, y: -158, width: 330, height: 330, rx: 16, fill: 'rgba(239,68,68,0.10)', stroke: BUS.bad, 'stroke-width': 3 }, R);
    T(R, 0, -124, 'QUOTA GATE (CAP)', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    // Steel gate bar that drops down
    const gate = E('rect', { x: -12, y: -88, width: 24, height: 118, rx: 4, fill: '#DC2626', stroke: '#FFFFFF', 'stroke-width': 2 }, R);
    E('rect', { x: -140, y: -56, width: 106, height: 56, rx: 10, fill: '#1E293B', stroke: BUS.good, 'stroke-width': 2 }, R);
    T(R, -87, -23, 'Allowed', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
    E('rect', { x: 30, y: -56, width: 114, height: 56, rx: 10, fill: '#1E293B', stroke: BUS.bad, 'stroke-width': 2.5 }, R);
    T(R, 87, -23, 'BLOCKED', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
    E('rect', { x: -132, y: 76, width: 264, height: 68, rx: 12, fill: 'rgba(239,68,68,0.20)', stroke: BUS.bad, 'stroke-width': 2.5 }, R);
    T(R, 0, 104, 'PHYSICAL VOLUME CAP', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    T(R, 0, 130, '£0 Govt Tax Revenue ✗', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

    g.upd = (t, pQuota) => {
      const cy = 28 + ((t * 48) % 44);
      attr(coin, 'cy', cy);
      op(R, clamp(pQuota * 2.5));
      attr(gate, 'height', 118 * easeOut(clamp(pQuota)));
    };
    g.upd(0, 1);
    return g;
  }

  /* ---- Bespoke Visual 2: SPICED vs WPIDEC Exchange-Rate See-Saw ---- */
  function buildSpicedSeesaw(parent) {
    const g = G(parent);
    const w = 736, h = 470;
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.sky, 'stroke-width': 4 }, g);
    const modeT = T(g, 0, -h / 2 + 42, 'SPICED · STRONG POUND (APPRECIATION)', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    const subT = T(g, 0, -h / 2 + 72, 'Strong Pound → Imports Cheaper · Exports Dearer', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

    // Pivot fulcrum
    E('polygon', { points: '-38,158 38,158 0,88', fill: '#334155', stroke: BUS.gold, 'stroke-width': 3 }, g);
    const beam = G(g); tr(beam, 0, 92);
    E('rect', { x: -275, y: -8, width: 550, height: 16, rx: 8, fill: BUS.gold }, beam);
    E('circle', { cx: 0, cy: 0, r: 12, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 3 }, beam);

    // Left box: IMPORTS
    const impG = G(g);
    const impBox = E('rect', { x: -148, y: -68, width: 296, height: 136, rx: 16, fill: 'rgba(16,185,129,0.18)', stroke: BUS.good, 'stroke-width': 3.5 }, impG);
    T(impG, 0, -30, 'IMPORTS (£ COST)', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
    const impVal = T(impG, 0, 16, 'CHEAPER ↓ ✓', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
    const impNote = T(impG, 0, 48, 'Lower Cost of Sales', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

    // Right box: EXPORTS
    const expG = G(g);
    const expBox = E('rect', { x: -148, y: -68, width: 296, height: 136, rx: 16, fill: 'rgba(239,68,68,0.18)', stroke: BUS.bad, 'stroke-width': 3.5 }, expG);
    T(expG, 0, -30, 'EXPORTS (FOREIGN PRICE)', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
    const expVal = T(expG, 0, 16, 'DEARER ↑ ✗', { size: 32, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
    const expNote = T(expG, 0, 48, 'Harder to sell abroad', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

    // Bottom mnemonic strip
    const foot = T(g, 0, 200, 'SPICED: S·P·I·C·E·D   |   WPIDEC: W·P·I·D·E·C (Edinburgh hotels ↑)', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

    g.setMode = pW => {
      const deg = lerp(-9, 9, ease(clamp(pW)));
      tr(beam, 0, 92, 1, deg);
      const rad = deg * Math.PI / 180;
      tr(impG, -195, -36 - Math.sin(rad) * 185);
      tr(expG, 195, -36 + Math.sin(rad) * 185);
      const isW = pW > 0.5;
      setText(modeT, isW ? 'WPIDEC · WEAK POUND (DEPRECIATION)' : 'SPICED · STRONG POUND (APPRECIATION)');
      attr(modeT, 'fill', isW ? '#F59E0B' : '#38BDF8');
      setText(subT, isW ? 'Weak Pound → Imports Dearer · Exports Cheaper' : 'Strong Pound → Imports Cheaper · Exports Dearer');
      attr(impBox, 'stroke', isW ? BUS.bad : BUS.good);
      attr(impBox, 'fill', isW ? 'rgba(239,68,68,0.18)' : 'rgba(16,185,129,0.18)');
      setText(impVal, isW ? 'DEARER ↑ ✗' : 'CHEAPER ↓ ✓');
      attr(impVal, 'fill', isW ? '#FF6B6B' : '#56D69B');
      setText(impNote, isW ? 'Higher £ component bills' : 'Lower Cost of Sales');

      attr(expBox, 'stroke', isW ? BUS.good : BUS.bad);
      attr(expBox, 'fill', isW ? 'rgba(16,185,129,0.18)' : 'rgba(239,68,68,0.18)');
      setText(expVal, isW ? 'CHEAPER ↓ ✓' : 'DEARER ↑ ✗');
      attr(expVal, 'fill', isW ? '#56D69B' : '#FF6B6B');
      setText(expNote, isW ? 'Exports & tourism surge!' : 'Harder to sell abroad');
      op(foot, 1);
    };
    g.setMode(0);
    return g;
  }

  const barrier = buildBarrierProp(d.fg);
  const cConv = busCard(d.fg,
    '**CURRENCY CONVERSION RULE (£1 = $1.25):**\n• **Home (£) → Foreign ($): MULTIPLY** (£200 × 1.25 = **$250**)\n• **Foreign ($) → Home (£): DIVIDE** ($250 ÷ 1.25 = **£200**)\n• **Sanity check:** $300 at £1 = $1.20 → 300 ÷ 1.20 = **£250**!',
    { w: 715, size: 27, tab: 'NEVER FLIP × / ÷', tabCol: '#0284C7', stroke: BUS.sky, boldFill: '#FFE45C' });
  const seesaw = buildSpicedSeesaw(d.fg);
  const cWool = busCompare(d.fg,
    { title: 'CHICAGO ZIPS ($15)', col: BUS.good, body: '**£1: $1.20 → $1.50 (SPICED)**\nOld: $15 ÷ 1.20 = **£12.50**\nNew: $15 ÷ 1.50 = **£10.00**\nSaves **£2.50** (Imports Cheaper!)' },
    { title: 'NY JUMPER (£80)', col: BUS.bad, body: '**£1: $1.20 → $1.50 (SPICED)**\nOld: £80 × 1.20 = **$96**\nNew: £80 × 1.50 = **$120**\n**$24 dearer** (Exports Dearer!)' },
    { w: 730 });
  const cBrit = busCard(d.fg,
    '**BRITAUDIO LTD (Appreciation + 10% Tariff):**\n• **(a) $60 US Cones + 10% tariff** (£1: $1.20 → $1.50):\n  £50 × 1.10 = **£55**  →  £40 × 1.10 = **£44** (**£11 saved/set!**)\n• **(b) £400 German Amps** (£1: €1.15 → €1.30):\n  **€460** → **€520** (**€60 dearer** for German buyers!)',
    { w: 725, size: 26, tab: 'WORKED CALCULATION', tabCol: '#047857', stroke: BUS.accent, boldFill: '#FFE45C' });
  const cPed = busCard(d.fg,
    '**Grade-9 Evaluation Insights:**\n• **Two-Way Trade:** Firms that import inputs AND export goods see lower costs partially offset dearer exports.\n• **PED (Price Elasticity of Demand):** Patented luxury/medical goods are **price inelastic** — foreign buyers still pay!',
    { w: 715, size: 27, tab: 'GRADE-9 NUANCE', tabCol: '#6D28D9', stroke: BUS.violet, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { ms_ng: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('conv') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('seesaw') - 0.05, { set: 'stage', cast: { chart: { x: 195, y: 485, s: 0.92, mood: 'happy' } } })
    .shot(at('wool') - 0.05, { conf: 'stake', cast: { stake: { x: 245, y: 440, s: 0.98, mood: 'smug' } } })
    .shot(at('brit') - 0.05, { set: 'stage', cast: { margin: { x: 195, y: 485, s: 0.92, mood: 'happy' } } })
    .shot(at('ped') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 250, y: 445, s: 1.02, mood: 'happy' } } });

  d.pop(barrier, at('trade') + 0.06, end('trade') + 0.25, 765, 385);
  d.pop(cConv, at('conv') + 0.08, end('conv') + 0.2, 765, 375);
  d.pop(seesaw, at('seesaw') + 0.06, end('seesaw') + 0.25, 765, 385);
  d.pop(cWool, at('wool') + 0.08, end('wool') + 0.2, 770, 375);
  d.pop(cBrit, at('brit') + 0.08, end('brit') + 0.2, 765, 375);
  d.pop(cPed, at('ped') + 0.08, end('ped') + 0.3, 775, 375);

  return t => {
    d.upd(t);
    if (t >= at('trade') - 0.05 && t < at('conv')) {
      const pQ = P(t, at('trade') + (end('trade') - at('trade')) * 0.56, 0.7, easeOut);
      barrier.upd(t, pQ);
    }
    if (t >= at('seesaw') - 0.05 && t < at('wool')) {
      const midT = at('seesaw') + (end('seesaw') - at('seesaw')) * 0.52;
      const pW = P(t, midT, 0.9, ease);
      seesaw.setMode(pW);
    }
  };
});
