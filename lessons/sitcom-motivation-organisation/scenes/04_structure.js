/* Scene 4: Tall vs Flat Hierarchies, Span of Control & Delegation.
   Bespoke SVGs:
   (1) Tall vs Flat Org-Chart Comparison showing Chain of Command & Direct Span of Control with
       animated communication pulses racing faster down the Flat structure;
   (2) Delegation Authority-vs-Responsibility Shield ("Authority Goes Down, Accountability Stays Crowned"). */
scene('structure', S => {
  const { at, end } = S;
  const d = busDirector(S);

  d.add('stage', busStageBg(d.bg));
  d.add('room', busRoom(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* ---- Bespoke SVG 1: Tall vs Flat Org-Chart Comparison ---- */
  function buildTallFlatChart(parent) {
    const g = G(parent);
    E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, g);
    T(g, 0, -190, 'TALL vs FLAT HIERARCHIES (INVERSE SPAN OF CONTROL)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    // Divider line
    E('line', { x1: 0, y1: -162, x2: 0, y2: 196, stroke: '#334155', 'stroke-width': 2.5, 'stroke-dasharray': '7 6' }, g);

    // LEFT: TALL HIERARCHY (4 layers, Span = 2)
    const leftG = G(g);
    E('rect', { x: -355, y: -162, width: 338, height: 364, rx: 14, fill: 'rgba(194,65,12,0.12)', stroke: BUS.bad, 'stroke-width': 2.5 }, leftG);
    T(leftG, -186, -132, 'TALL (4 Layers \u00b7 Span = 2)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

    // CEO
    E('rect', { x: -222, y: -112, width: 72, height: 28, rx: 6, fill: '#C2410C' }, leftG);
    T(leftG, -186, -93, 'CEO', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    // Layer 2: 2 Directors
    [-256, -116].forEach((dx, i) => {
      E('line', { x1: -186, y1: -84, x2: dx, y2: -54, stroke: '#94A3B8', 'stroke-width': 2 }, leftG);
      E('rect', { x: dx - 40, y: -54, width: 80, height: 26, rx: 5, fill: '#D97706' }, leftG);
      T(leftG, dx, -36, 'Dir ' + (i + 1), { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    });
    // Layer 3: 4 Supervisors
    const sups = [-294, -218, -154, -78];
    sups.forEach((sx, i) => {
      const px = i < 2 ? -256 : -116;
      E('line', { x1: px, y1: -28, x2: sx, y2: 4, stroke: '#94A3B8', 'stroke-width': 1.8 }, leftG);
      E('rect', { x: sx - 28, y: 4, width: 56, height: 24, rx: 5, fill: '#1E293B', stroke: '#F59E0B', 'stroke-width': 1.8 }, leftG);
      T(leftG, sx, 20, 'Sup ' + (i + 1), { size: 12, weight: 700, anchor: 'middle', fill: '#FDE68A' });
      // Layer 4: 2 staff each
      [-14, 14].forEach(off => {
        E('line', { x1: sx, y1: 28, x2: sx + off, y2: 56, stroke: '#64748B', 'stroke-width': 1.5 }, leftG);
        E('circle', { cx: sx + off, cy: 66, r: 9.5, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5 }, leftG);
      });
    });
    const tallDot = E('circle', { r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, leftG);
    T(leftG, -186, 108, '\u2022 Long chain: slow, distorted comms', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    T(leftG, -186, 134, '\u2022 Close control + promotion rungs', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(leftG, -186, 162, '\u2212 Heavy middle-manager salaries', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

    // RIGHT: FLAT HIERARCHY (2 layers, Span = 7)
    const rightG = G(g);
    E('rect', { x: 17, y: -162, width: 338, height: 364, rx: 14, fill: 'rgba(21,128,61,0.14)', stroke: BUS.good, 'stroke-width': 2.5 }, rightG);
    T(rightG, 186, -132, 'FLAT (2 Layers \u00b7 Span = 7)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

    // Founder / MD
    E('rect', { x: 128, y: -96, width: 116, height: 34, rx: 7, fill: '#15803D' }, rightG);
    T(rightG, 186, -74, 'Founder / MD', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

    // 7 Direct Reports
    const flatXs = [54, 98, 142, 186, 230, 274, 318];
    flatXs.forEach(fx => {
      E('line', { x1: 186, y1: -62, x2: fx, y2: 24, stroke: '#94A3B8', 'stroke-width': 1.8 }, rightG);
      E('circle', { cx: fx, cy: 36, r: 14, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2 }, rightG);
    });
    const flatDot = E('circle', { r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, rightG);
    T(rightG, 186, 108, '\u2022 Short chain: fast agile comms', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    T(rightG, 186, 134, '\u2022 Lean overheads + high delegation', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
    T(rightG, 186, 162, '! Risk: wide-span manager burnout', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

    g.setMode = (t, side) => {
      op(leftG, side === 'tall' ? 1 : 0.42);
      op(rightG, side === 'flat' ? 1 : 0.42);
      // Tall pulse takes 3 slow hops (period 3.6s)
      const pt = (t / 3.6) % 1;
      let tx, ty;
      if (pt < 0.33) { const f = pt / 0.33; tx = lerp(-186, -256, f); ty = lerp(-84, -42, f); }
      else if (pt < 0.66) { const f = (pt - 0.33) / 0.33; tx = lerp(-256, -294, f); ty = lerp(-28, 16, f); }
      else { const f = (pt - 0.66) / 0.34; tx = lerp(-294, -308, f); ty = lerp(28, 66, f); }
      tr(tallDot, tx, ty);
      // Flat pulse takes 1 fast hop (period 1.3s)
      const pf = (t / 1.3) % 1;
      tr(flatDot, lerp(186, 186, pf), lerp(-62, 36, pf));
    };
    return g;
  }

  /* ---- Bespoke SVG 2: Delegation Authority-vs-Responsibility Shield ---- */
  function buildDelegationShield(parent) {
    const g = G(parent);
    E('rect', { x: -370, y: -225, width: 740, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.accent, 'stroke-width': 4 }, g);
    T(g, 0, -182, 'THE GOLDEN DELEGATION RULE (EDEXCEL 4BS1)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    // Top Manager Box + Pinned Responsibility Crown
    E('rect', { x: -292, y: -146, width: 584, height: 96, rx: 16, fill: '#1E293B', stroke: BUS.gold, 'stroke-width': 3.5 }, g);
    T(g, -266, -104, 'MANAGER', { size: 24, weight: 800, fill: '#FFFFFF' });
    T(g, -266, -74, 'Retains ultimate accountability', { size: 17, weight: 600, fill: '#CBD5E1', font: FB });

    // Glowing Responsibility Shield + Crown pinned on Manager
    const crownG = G(g); tr(crownG, 168, -98);
    E('rect', { x: -106, y: -34, width: 212, height: 68, rx: 12, fill: '#451A03', stroke: '#F5B731', 'stroke-width': 3 }, crownG);
    E('polygon', { points: '-84,8 -90,-14 -74,-2 -66,-18 -58,-2 -42,-14 -48,8', fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 1.8 }, crownG);
    T(crownG, 24, -4, 'RESPONSIBILITY', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(crownG, 24, 18, 'STAYS CROWNED \u2191', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

    // Downward Arrow Track
    E('line', { x1: -115, y1: -44, x2: -115, y2: 56, stroke: BUS.good, 'stroke-width': 6, 'stroke-dasharray': '10 6' }, g);
    E('polygon', { points: '-115,68 -128,46 -102,46', fill: BUS.good }, g);

    // Animated Descending Authority Badge
    const authBadge = chip(g, 'AUTHORITY PASSES DOWN \u2193', { size: 18, fill: '#065F46', stroke: '#56D69B', sw: 3, color: '#FFFFFF', h: 42 });
    tr(authBadge, 86, 10);

    // Bottom Subordinate Box
    E('rect', { x: -292, y: 74, width: 584, height: 78, rx: 16, fill: '#0F2E28', stroke: BUS.good, 'stroke-width': 3 }, g);
    T(g, 0, 106, 'SUBORDINATE (TEAM LEADER / STAFF)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(g, 0, 134, 'Gains decision authority & Herzberg empowerment', { size: 17, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });

    // Mnemonic footer
    const mnem = chip(g, 'Authority Goes Down, Accountability Stays Crowned', {
      size: 20, fill: '#1E293B', stroke: BUS.gold, sw: 2.5, color: '#FFE45C', h: 44,
    });
    tr(mnem, 0, 186);

    g.set = (p, t) => {
      const y = lerp(-42, 16, easeOut(clamp(p)));
      tr(authBadge, 86, y);
      const pulse = 1 + 0.04 * Math.sin(t * 5);
      tr(crownG, 168, -98, pulse);
    };
    return g;
  }

  const cCeo = busCard(d.fg, '**SUPERMARKET DELAYERING BLUNDER:**\n\u2022 6 layers \u2192 cuts 2 tiers to save **\u00a3900,000**\n\u2022 Store manager span of control leaps **4 \u2192 14** overnight!\n\u2022 CEO error: \u201cDelegate stock orders so you aren\u2019t accountable!\u201d', {
    w: 735, size: 26, stroke: BUS.bad, tab: '2 FATAL FLAWS', tabCol: '#B91C1C', boldFill: '#FCA5A5',
  });

  const sVocab = busSteps(d.fg, 'CORE ORGANISATIONAL CHART VOCABULARY', [
    ['4 Functions', 'HR, Finance, Marketing & Operations'],
    ['Hierarchy', 'Number of management layers (CEO \u2192 staff)'],
    ['Chain of Cmd', 'Vertical line instructions & feedback travel'],
  ], { w: 745, stroke: BUS.sky });

  const cSpan = busCard(d.fg, '**SPAN OF CONTROL & DELAYERING:**\n\u2022 **Span of control:** subordinates reporting **directly** to one manager \u2014 trace **ONLY immediate vertical links** below!\n\u2022 **Delayering:** removing whole middle-management layers to flatten the hierarchy & shorten the chain', {
    w: 735, size: 26, stroke: BUS.gold, tab: 'GOLDEN RULE', tabCol: '#B45309', boldFill: '#FFE45C',
  });

  const tallFlatSvg = buildTallFlatChart(d.fg);
  const delegSvg = buildDelegationShield(d.fg);

  const sEng = busSteps(d.fg, 'ENGINEERING FIRM: SPAN vs TOTAL WORKFORCE', [
    ['Layer 1', '1 Managing Director  \u2192  **MD Span = 4 ONLY!**'],
    ['Layer 2', '4 Functional Directors (direct MD reports)'],
    ['Layer 3', '4 \u00d7 5 = **20 Team Leaders**'],
    ['Layer 4', '20 \u00d7 6 = **120 Operatives**  (Total = **145**)'],
  ], { w: 745, stroke: BUS.gold });

  const sDelay = busSteps(d.fg, 'DELAYERING PAYBACK (ASDA & PAPER 2 INSURER)', [
    ['Salaries Cut', '15 managers \u00d7 \u00a348,000 = **\u00a3720,000 / yr**'],
    ['Redundancy', '15 \u00d7 \u00a318,000 one-off = **\u2212\u00a3270,000 (Yr 1)**'],
    ['Year 1 Net', '\u00a3720,000 \u2212 \u00a3270,000 = **\u00a3450,000 saved**'],
    ['Year 2+', 'Full recurring **\u00a3720,000 / yr** (wider spans!)'],
  ], { w: 745, stroke: BUS.good });

  d.shot(0, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('vocab') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('span') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('tall') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'neutral' } } })
    .shot(at('flat') - 0.05, { set: 'stage', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('deleg') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('eng') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('delay') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(cCeo, at('ceo') + 0.06, end('ceo') + 0.2, 765, 385);
  d.pop(sVocab, at('vocab') + 0.06, end('vocab') + 0.2, 765, 385);
  d.pop(cSpan, at('span') + 0.06, end('span') + 0.2, 765, 385);
  d.pop(tallFlatSvg, at('tall') + 0.06, end('flat') + 0.2, 765, 385);
  d.pop(delegSvg, at('deleg') + 0.06, end('deleg') + 0.2, 765, 385);
  d.pop(sEng, at('eng') + 0.06, end('eng') + 0.2, 765, 385);
  d.pop(sDelay, at('delay') + 0.06, end('delay') + 0.3, 765, 385);

  return t => {
    d.upd(t);
    if (t >= at('vocab') && t < at('span')) {
      sVocab.step(1 + 3 * clamp((t - at('vocab')) / Math.max(0.1, end('vocab') - at('vocab') - 0.8)));
    }
    if (t >= at('tall') && t < at('deleg')) {
      tallFlatSvg.setMode(t, t < at('flat') ? 'tall' : 'flat');
    }
    if (t >= at('deleg') && t < at('eng')) {
      delegSvg.set((t - at('deleg')) / Math.max(0.1, end('deleg') - at('deleg') - 1.2), t);
    }
    if (t >= at('eng') && t < at('delay')) {
      sEng.step(1 + 4 * clamp((t - at('eng')) / Math.max(0.1, end('eng') - at('eng') - 0.8)));
    }
    if (t >= at('delay')) {
      sDelay.step(1 + 4 * clamp((t - at('delay')) / Math.max(0.1, end('delay') - at('delay') - 0.8)));
    }
  };
});
