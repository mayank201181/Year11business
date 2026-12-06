/* Scene 1: Motivation Theories — Taylor, Maslow & Herzberg.
   Bespoke SVGs:
   (1) 5-Tier Maslow Pyramid with animated tier-by-tier bottom-to-top climb + mnemonic badge;
   (2) Herzberg Two-Factor Balance separating Hygiene Floor (stops dissatisfaction at 0) from
       Motivator Boosters (creates satisfaction & discretionary effort). */
scene('theories', S => {
  const { at, end } = S;
  const d = busDirector(S);

  d.add('stage', busStageBg(d.bg));
  d.add('room', busRoom(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* ---- Bespoke SVG 1: Animated 5-Tier Maslow Pyramid ---- */
  function buildMaslowPyramid(parent) {
    const g = G(parent);
    E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, g);
    T(g, 0, -192, 'MASLOW\u2019S 5-TIER HIERARCHY OF NEEDS (1943)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    // Bottom (index 0) to top (index 4)
    const tiers = [
      { pts: '-295,126 295,126 244,64 -244,64', y: 103, col: '#C2410C', lbl: '1. PHYSIOLOGICAL', sub: 'Living wage, breaks, water' },
      { pts: '-239,58 239,58 188,-4 -188,-4', y: 35, col: '#D97706', lbl: '2. SAFETY', sub: 'Contracts, PPE, pension' },
      { pts: '-183,-10 183,-10 132,-72 -132,-72', y: -33, col: '#0D9488', lbl: '3. SOCIAL', sub: 'Teamwork, belonging' },
      { pts: '-127,-78 127,-78 76,-140 -76,-140', y: -102, col: '#0284C7', lbl: '4. ESTEEM', sub: 'Praise, status' },
      { pts: '-71,-146 71,-146 0,-182', y: -152, col: '#7C3AED', lbl: '5. SELF-ACT.', sub: '' },
    ];

    const els = tiers.map((trd, i) => {
      const tg = G(g);
      const poly = E('polygon', { points: trd.pts, fill: trd.col, stroke: '#F8FAFC', 'stroke-width': 2.5 }, tg);
      if (i < 4) {
        T(tg, 0, trd.y - 8, trd.lbl, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
        T(tg, 0, trd.y + 13, trd.sub, { size: 15, weight: 600, anchor: 'middle', fill: '#FEF3C7', font: FB });
      } else {
        T(tg, 0, -154, '5.', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
      }
      return { tg, poly };
    });

    // Top callout badge for Self-Actualisation (positioned cleanly right of apex with pointer line)
    const topLine = E('line', { x1: 42, y1: -162, x2: 88, y2: -162, stroke: '#C084FC', 'stroke-width': 2.5 }, g);
    const topNote = chip(g, '5. Self-Actualisation (Full Potential)', { size: 16, fill: '#3B0764', stroke: '#C084FC', sw: 2, color: '#F3E8FF', h: 34 });
    tr(topNote, 224, -162);

    // Climbing marker arrow on left
    const climbG = G(g);
    E('line', { x1: -328, y1: 118, x2: -328, y2: -156, stroke: '#475569', 'stroke-width': 5, 'stroke-linecap': 'round' }, climbG);
    const climbFill = E('line', { x1: -328, y1: 118, x2: -328, y2: 118, stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linecap': 'round' }, climbG);
    const dot = E('circle', { cx: -328, cy: 118, r: 10, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, climbG);

    // Mnemonic + satisfied rule footer
    const mnem = chip(g, 'Please Stay Safe, Every Star!  \u2022  Satisfied tier stops motivating', {
      size: 18, fill: '#1E293B', stroke: BUS.gold, sw: 2.5, color: '#FFE45C', h: 42,
    });
    tr(mnem, 0, 186);

    g.set = p => {
      p = clamp(p);
      const level = p * 5;
      els.forEach(({ tg, poly }, i) => {
        const k = clamp(level - i);
        op(tg, 0.22 + 0.78 * k);
        attr(poly, 'stroke', k > 0.85 ? '#FFE45C' : '#94A3B8');
        attr(poly, 'stroke-width', k > 0.85 ? 3.5 : 2);
      });
      op(topNote, clamp((level - 4) * 2));
      op(topLine, clamp((level - 4) * 2));
      const cy = lerp(118, -156, easeOut(p));
      attr(climbFill, 'y2', cy);
      attr(dot, 'cy', cy);
    };
    g.set(1);
    return g;
  }

  /* ---- Bespoke SVG 2: Herzberg Two-Factor Balance (Hygiene Floor vs Motivator Boosters) ---- */
  function buildHerzbergBalance(parent) {
    const g = G(parent);
    E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.accent, 'stroke-width': 4 }, g);
    T(g, 0, -188, 'HERZBERG\u2019S TWO-FACTOR THEORY (1959)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    // Left column: HYGIENE FLOOR
    E('rect', { x: -350, y: -154, width: 328, height: 300, rx: 16, fill: '#1F141A', stroke: BUS.bad, 'stroke-width': 3 }, g);
    T(g, -186, -122, 'HYGIENE FACTORS', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    T(g, -186, -96, 'Prevent dissatisfaction ONLY', { size: 17, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

    const hygItems = ['\u2022 Base pay / salary', '\u2022 Working conditions', '\u2022 Company policy & rules', '\u2022 Supervision quality', '\u2022 Job security'];
    hygItems.forEach((txt, i) => {
      T(g, -330, -56 + i * 32, txt, { size: 18, weight: 700, fill: '#F8FAFC', font: FB });
    });

    // Hygiene meter: rises from Dissatisfied (-) to NEUTRAL 0 ceiling!
    E('rect', { x: -330, y: 102, width: 288, height: 26, rx: 8, fill: '#3B1219', stroke: '#EF4444', 'stroke-width': 1.5 }, g);
    const hygBar = E('rect', { x: -330, y: 102, width: 0, height: 26, rx: 8, fill: '#F59E0B' }, g);
    T(g, -186, 120, 'CEILING: 0 (NEUTRAL ONLY)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

    // Right column: MOTIVATOR BOOSTERS
    E('rect', { x: 22, y: -154, width: 328, height: 300, rx: 16, fill: '#0F2721', stroke: BUS.good, 'stroke-width': 3 }, g);
    T(g, 186, -122, 'MOTIVATOR BOOSTERS', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(g, 186, -96, 'Create true satisfaction & effort', { size: 17, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

    const motItems = ['\u2022 Achievement & mastery', '\u2022 Recognition & praise', '\u2022 Interesting / varied work', '\u2022 Delegated responsibility', '\u2022 Advancement & promotion'];
    motItems.forEach((txt, i) => {
      T(g, 42, -56 + i * 32, txt, { size: 18, weight: 700, fill: '#F8FAFC', font: FB });
    });

    // Motivator meter: surges from 0 to +100% SATISFACTION!
    E('rect', { x: 42, y: 102, width: 288, height: 26, rx: 8, fill: '#064E3B', stroke: '#56D69B', 'stroke-width': 1.5 }, g);
    const motBar = E('rect', { x: 42, y: 102, width: 0, height: 26, rx: 8, fill: '#22C55E' }, g);
    T(g, 186, 121, 'SURGE: + TRUE JOB SATISFACTION \u2191', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

    // Footer balance bar
    const foot = chip(g, 'Pay fixes gripes (0)  \u2022  Job enrichment drives extra effort (+)', {
      size: 18, fill: '#1E293B', stroke: BUS.gold, sw: 2.5, color: '#FFE45C', h: 42,
    });
    tr(foot, 0, 186);

    g.set = p => {
      const p1 = clamp(p * 2.2);
      const p2 = clamp((p - 0.35) * 1.9);
      attr(hygBar, 'width', 148 * easeOut(p1));
      attr(motBar, 'width', 288 * easeOut(p2));
    };
    g.set(1);
    return g;
  }

  const sKpi = busSteps(d.fg, '4 MEASURABLE MOTIVATION KPIs', [
    ['Productivity', 'Total Output \u00f7 Workers \u2192 lowers unit cost'],
    ['Turnover %', '(Leavers \u00f7 Avg Staff) \u00d7 100 \u2192 cuts hiring'],
    ['Absenteeism', '(Days Lost \u00f7 Possible Days) \u00d7 100'],
    ['Quality', 'Fewer defects \u2192 repeat customer loyalty'],
  ], { w: 745, stroke: BUS.accent });

  const cHarb = busCard(d.fg, '**HARBOUR FRESH LTD (WORKED EXAMPLE):**\n\u2022 **10** of **40** warehouse pickers resign in a year\n\u2022 Turnover = (10 \u00f7 40) \u00d7 100 = **25%**\n\u2022 Replacement cost = 10 \u00d7 \u00a31,800 = **\u00a318,000 wasted!**', {
    w: 730, size: 27, stroke: BUS.gold, tab: 'TURNOVER MATHS', tabCol: '#047857', boldFill: '#FFE45C',
  });

  const cTay = busCard(d.fg, '**F.W. TAYLOR \u2014 SCIENTIFIC MANAGEMENT (1911):**\n\u2022 Workers motivated solely by **money** ("economic man")\n\u2022 **Time-and-motion studies** break work into simple steps\n\u2022 **Differential piece-rate**: paid per unit produced', {
    w: 735, size: 27, stroke: BUS.sky, tab: 'THEORIST 1', tabCol: '#0284C7', boldFill: '#FFE45C',
  });

  const cStitch = busCard(d.fg, '**STITCHCO \u2014 PIECE-RATE & QUALITY FLAW:**\n\u2022 \u00a32.40 per shirt (\u00a30 base) \u00d7 **175 shirts** = **\u00a3420/wk**\n\u2022 Rushing spikes defects from **2% \u2192 9%**!\n\u2022 Fails in **nursing, teaching, or R&D** (no countable unit)', {
    w: 735, size: 26, stroke: BUS.bad, tab: 'TAYLOR FLAW', tabCol: '#B91C1C', boldFill: '#FCA5A5',
  });

  const maslowSvg = buildMaslowPyramid(d.fg);

  const cHerz1 = busCard(d.fg, '**CALL-CENTRE PUZZLE:**\n\u2022 Hourly pay raised **+15%** + air-conditioned break rooms\n\u2022 6 weeks later: **complaints cut in half**\n\u2022 Yet **productivity & enthusiasm stay completely flat** \u2014 WHY?', {
    w: 735, size: 27, stroke: BUS.gold, tab: 'CASE PUZZLE', tabCol: '#B45309', boldFill: '#FFE45C',
  });

  const herzSvg = buildHerzbergBalance(d.fg);

  const cScale = busCompare(d.fg,
    { title: 'PAPER 1 (< 50 STAFF)', body: '**Boutique caf\u00e9:** tight cash budget.\nUse **personal praise** (esteem) & let baristas design **seasonal menus** (enrichment).', col: BUS.sky },
    { title: 'PAPER 2 (> 250 STAFF)', body: '**Global bank:** fierce rival poaching.\nPair **competitive salaries** (hygiene) with structured **promotion tracks** (motivators).', col: BUS.good },
    { w: 745 }
  );

  d.shot(0, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('harb') - 0.05, { set: 'room', cast: { margin: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('tay') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('stitch') - 0.05, { set: 'room', cast: { margin: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('mas1') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('herz1') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('herz2') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('scale') - 0.05, { conf: 'stake', cast: { stake: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(sKpi, at('kpi') + 0.06, end('kpi') + 0.2, 765, 385);
  d.pop(cHarb, at('harb') + 0.06, end('harb') + 0.2, 765, 385);
  d.pop(cTay, at('tay') + 0.06, end('tay') + 0.2, 765, 385);
  d.pop(cStitch, at('stitch') + 0.06, end('stitch') + 0.2, 765, 385);
  d.pop(maslowSvg, at('mas1') + 0.06, end('mas1') + 0.2, 765, 385);
  d.pop(cHerz1, at('herz1') + 0.06, end('herz1') + 0.2, 765, 385);
  d.pop(herzSvg, at('herz2') + 0.06, end('herz2') + 0.2, 765, 385);
  d.pop(cScale, at('scale') + 0.06, end('scale') + 0.3, 770, 385);

  return t => {
    d.upd(t);
    if (t >= at('kpi') && t < at('harb')) {
      sKpi.step(1 + 4 * clamp((t - at('kpi')) / Math.max(0.1, end('kpi') - at('kpi') - 0.6)));
    }
    if (t >= at('mas1') && t < at('herz1')) {
      maslowSvg.set(clamp((t - at('mas1')) / Math.max(0.1, end('mas1') - at('mas1') - 1.2)));
    }
    if (t >= at('herz2') && t < at('scale')) {
      herzSvg.set(clamp((t - at('herz2')) / Math.max(0.1, end('herz2') - at('herz2') - 0.9)));
    }
  };
});
