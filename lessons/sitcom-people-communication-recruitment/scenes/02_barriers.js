/* Scene 2: Barriers to communication & how to break them.
   Bespoke SVGs: (1) Sender-Channel-Receiver Loop with Animated Noise/Barrier Gates (blocking red -> lifting green);
   (2) Tall-Hierarchy Accuracy Decay Chart (100% -> 85% -> 72.3% -> 61.4% -> 52.2% vs Delayered 72.3%);
   plus IT Jargon verbatim fix, Overload/Timing, and GitLab Global Time Zones. */
scene('barriers', S => {
  const { at, end } = S;
  const d = busDirector(S);

  d.add('stage', busStageBg(d.bg));
  d.add('room', busRoom(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* ---- Bespoke SVG 1: Communication Loop with Animated Noise / Barrier Gates ---- */
  function buildBarrierGates(parent) {
    const g = G(parent);
    const frame = E('rect', { x: -375, y: -205, width: 750, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.bad, 'stroke-width': 4 }, g);
    const titleT = T(g, 0, -166, 'BARRIERS TO COMMUNICATION (NOISE GATES)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

    // Sender & Receiver nodes
    E('rect', { x: -350, y: -38, width: 112, height: 88, rx: 14, fill: '#102A3C', stroke: BUS.sky, 'stroke-width': 3 }, g);
    T(g, -294, 4, 'SENDER', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, -294, 28, 'Message', { size: 15, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

    E('rect', { x: 238, y: -38, width: 112, height: 88, rx: 14, fill: '#102C22', stroke: BUS.good, 'stroke-width': 3 }, g);
    T(g, 294, 4, 'RECEIVER', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 294, 28, 'Action', { size: 15, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

    // Channel track
    E('line', { x1: -232, y1: 6, x2: 232, y2: 6, stroke: '#475569', 'stroke-width': 6, 'stroke-dasharray': '10 6' }, g);

    // 4 Barrier Gates
    const gateLabels = ['JARGON', 'TALL\nCHAIN', 'OVER-\nLOAD', 'TIME\nZONES'];
    const gates = gateLabels.map((lbl, i) => {
      const gx = -153 + i * 102;
      const gg = G(g);
      const bar = E('rect', { x: -40, y: -48, width: 80, height: 108, rx: 10, fill: 'rgba(239,68,68,0.28)', stroke: '#EF4444', 'stroke-width': 3 }, gg);
      const isMulti = lbl.includes('\n');
      const txt = T(gg, 0, isMulti ? -2 : 10, lbl, { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', lh: 18 });
      tr(gg, gx, 0);
      return { gg, bar, txt, gx };
    });

    // Bottom Feedback bar
    E('path', { d: 'M294,54 L294,124 Q294,150 264,150 L-264,150 Q-294,150 -294,124 L-294,58', fill: 'none', stroke: BUS.good, 'stroke-width': 4.5, 'stroke-dasharray': '9 6' }, g);
    E('polygon', { points: '-294,54 -303,70 -285,70', fill: BUS.good }, g);
    const statusChip = chip(g, 'BLOCKED & DISTORTED BY NOISE GATES', { size: 18, fill: '#3B1219', stroke: '#EF4444', sw: 2.5, color: '#FCA5A5', h: 40, w: 500 });
    tr(statusChip, 0, 150);

    // Animated signal packet
    const pkt = E('circle', { r: 11, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    g.setMode = (t, openFrac) => {
      openFrac = clamp(openFrac);
      gates.forEach(({ gg, bar, txt, gx }) => {
        tr(gg, gx, -openFrac * 82);
        attr(bar, 'stroke', openFrac > 0.5 ? '#56D69B' : '#EF4444');
        attr(bar, 'fill', openFrac > 0.5 ? 'rgba(86,214,155,0.22)' : 'rgba(239,68,68,0.28)');
        attr(txt, 'fill', openFrac > 0.5 ? '#56D69B' : '#FCA5A5');
      });
      if (openFrac < 0.5) {
        attr(frame, 'stroke', BUS.bad);
        setText(titleT, 'BARRIERS TO COMMUNICATION (NOISE GATES)');
        attr(titleT, 'fill', '#FCA5A5');
        setText(statusChip.label, 'BLOCKED & DISTORTED BY NOISE GATES');
        attr(statusChip.box, 'stroke', '#EF4444'); attr(statusChip.box, 'fill', '#3B1219'); attr(statusChip.label, 'fill', '#FCA5A5');
        const p = (t * 0.9) % 1;
        const x = p < 0.65 ? lerp(-230, -195, p / 0.65) : lerp(-195, -230, (p - 0.65) / 0.35);
        tr(pkt, x, 6); attr(pkt, 'fill', '#FF6B6B');
      } else {
        attr(frame, 'stroke', BUS.good);
        setText(titleT, 'BARRIERS CLEARED + TWO-WAY FEEDBACK VERIFIED');
        attr(titleT, 'fill', '#56D69B');
        setText(statusChip.label, 'EXACT BARRIER + MATCHING FIX + FEEDBACK');
        attr(statusChip.box, 'stroke', '#56D69B'); attr(statusChip.box, 'fill', '#0F3326'); attr(statusChip.label, 'fill', '#56D69B');
        const f = (t * 0.55) % 1;
        if (f < 0.5) tr(pkt, lerp(-230, 230, f * 2), 6);
        else tr(pkt, lerp(230, -230, (f - 0.5) * 2), 150);
        attr(pkt, 'fill', '#56D69B');
      }
    };
    return g;
  }

  /* ---- Bespoke SVG 2: Tall Chain-of-Command Accuracy Decay Chart ---- */
  function buildDecayChart(parent) {
    const g = G(parent);
    E('rect', { x: -375, y: -205, width: 750, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, g);
    T(g, 0, -160, 'TALL CHAIN DECAY (85% PER HANDOFF) vs DELAYERING', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    const rows = [
      { lbl: 'Start (CEO)', pct: 100, txt: '100%', col: BUS.sky },
      { lbl: '1 Handoff', pct: 85.0, txt: '85.0%', col: '#38BDF8' },
      { lbl: '2 Handoffs (Delayered)', pct: 72.3, txt: '72.3%  \u2713', col: BUS.good },
      { lbl: '3 Handoffs', pct: 61.4, txt: '61.4%', col: '#F59E0B' },
      { lbl: '4 Handoffs (Tall Firm)', pct: 52.2, txt: '52.2%  \u2717', col: BUS.bad },
    ];
    const bars = rows.map((r, i) => {
      const y = -102 + i * 56;
      T(g, -346, y + 6, r.lbl, { size: 19, weight: 700, fill: '#F8FAFC', font: FB });
      E('rect', { x: -115, y: y - 16, width: 350, height: 30, rx: 8, fill: '#1E293B' }, g);
      const fillR = E('rect', { x: -115, y: y - 16, width: 0, height: 30, rx: 8, fill: r.col }, g);
      const valT = T(g, 250, y + 7, r.txt, { size: 20, weight: 800, fill: r.col });
      return { fillR, valT, w: 350 * (r.pct / 100) };
    });
    T(g, 0, 174, '0.85\u2074 = 52.2% clarity   \u2022   Delayering to 2 handoffs (0.85\u00b2) = 72.3% (+ checklist \u2248 100%)', {
      size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB,
    });
    g.set = p => {
      bars.forEach((b, i) => {
        const k = clamp((p * 5 - i * 0.65));
        attr(b.fillR, 'width', b.w * easeOut(k));
        op(b.valT, clamp(k * 2));
      });
    };
    g.set(1);
    return g;
  }

  const gatesSvg = buildBarrierGates(d.fg);
  const decaySvg = buildDecayChart(d.fg);

  const cJarg = busCard(d.fg, '**IT DIRECTOR EMAIL TO 60 DRIVERS:**\n\u201cEnsure **OAuth2 MFA tokens** are re-provisioned on **MDM endpoints** prior to **08:00 UTC rollover**.\u201d\n\u2192 8:05 a.m.: **0 drivers** logged in, **1,400 parcels** stranded!', {
    w: 740, size: 26, stroke: BUS.bad, tab: 'TECHNICAL JARGON', tabCol: '#B91C1C', boldFill: '#FCA5A5',
  });
  const cPlain = busCard(d.fg, '**12-WORD PLAIN-LANGUAGE FIX + FEEDBACK:**\n\u201cOpen your van scanner before **8 a.m.** and enter your **SMS code** \u2014 **tap Confirm**.\u201d\n\u2713 Zero acronyms   \u2713 Clear action   \u2713 Built-in confirmation', {
    w: 740, size: 27, stroke: BUS.good, tab: 'PLAIN ENGLISH', tabCol: '#15803D', boldFill: '#56D69B',
  });
  const cOver = busCompare(d.fg,
    { title: 'INFORMATION OVERLOAD', body: '120+ daily emails hide urgent alerts.\n**Fix:** urgent channels, **5-min huddles**, curb Reply All.', col: BUS.gold },
    { title: 'TECH / NOISY TIMING', body: 'Server crashes, loud machines, midnight texts.\n**Fix:** backup **SMS / SOPs**, quiet shift handovers.', col: BUS.sky },
    { w: 740 }
  );
  const cGlob = busCard(d.fg, '**PAPER 2 GLOBAL BARRIERS (TIME ZONES & LANGUAGE):**\n\u2022 **GitLab** (60+ countries, 24 time zones): plain-English handbooks & **recorded asynchronous video handovers**\n\u2022 **Cultural / language gaps:** multilingual safety signs, cross-cultural training & clear written confirmations', {
    w: 745, size: 26, stroke: BUS.violet, tab: 'PAPER 2 MNC', tabCol: '#6D28D9', boldFill: '#FFE45C',
  });

  d.shot(0, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'deadpan' } } })
    .shot(at('jarg') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('plain') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('tall') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('over') - 0.05, { set: 'room', cast: { chart: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('glob') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('rule') - 0.05, { set: 'stage', cast: { stake: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(gatesSvg, at('def') + 0.06, end('def') + 0.2, 765, 385);
  d.pop(cJarg, at('jarg') + 0.08, end('jarg') + 0.2, 770, 380);
  d.pop(cPlain, at('plain') + 0.08, end('plain') + 0.2, 770, 380);
  d.pop(decaySvg, at('tall') + 0.06, end('tall') + 0.2, 765, 385);
  d.pop(cOver, at('over') + 0.08, end('over') + 0.2, 770, 380);
  d.pop(cGlob, at('glob') + 0.08, end('glob') + 0.2, 770, 380);

  return t => {
    d.upd(t);
    if (t >= at('def') && t < at('jarg')) {
      gatesSvg.setMode(t, 0);
    } else if (t >= at('rule') - 0.05) {
      busPop(gatesSvg, t, at('rule'), 765, 385);
      gatesSvg.setMode(t, P(t, at('rule') + 0.25, 0.9, ease));
    }
    if (t >= at('tall') && t < at('over')) {
      decaySvg.set(clamp((t - at('tall')) / Math.max(0.1, end('tall') - at('tall') - 0.8)));
    }
  };
});
