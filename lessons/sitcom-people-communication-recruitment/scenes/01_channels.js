/* Scene 1: Communication channels & feedback.
   Bespoke SVGs: (1) Animated Sender -> Message -> Channel -> Receiver -> Two-Way Feedback Loop;
   (2) Animated Internal (Downward, Upward, Horizontal) & External Directions Map;
   plus Hotel discovery, Formal vs Grapevine compare, Media selector, and FreshBite £18,200 hit. */
scene('channels', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* ---- Bespoke SVG 1: Animated Sender -> Channel -> Receiver -> Two-Way Feedback Loop ---- */
  function buildCommLoop(parent) {
    const g = G(parent);
    E('rect', { x: -370, y: -195, width: 740, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.accent, 'stroke-width': 4 }, g);
    T(g, 0, -148, 'TWO-WAY COMMUNICATION LOOP (S \u2192 M \u2192 C \u2192 R \u2192 F)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    // Top forward path: Sender -> Channel -> Receiver
    const box = (cx, cy, w, h, title, sub, stroke, fill) => {
      E('rect', { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: 14, fill: fill || '#132B3A', stroke, 'stroke-width': 3 }, g);
      T(g, cx, cy - 4, title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
      T(g, cx, cy + 22, sub, { size: 17, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
    };
    box(-245, -35, 170, 86, 'SENDER', 'Encodes idea', BUS.sky, '#102A3C');
    box(0, -35, 190, 86, 'CHANNEL', 'Medium chosen', BUS.gold, '#2A2210');
    box(245, -35, 170, 86, 'RECEIVER', 'Decodes msg', BUS.emerald, '#102C22');

    // Forward arrows
    arrow(g, -155, -35, -100, -35, { color: BUS.sky, width: 5, head: 15 });
    arrow(g, 100, -35, 155, -35, { color: BUS.gold, width: 5, head: 15 });

    // Bottom Feedback loop curve
    E('path', { d: 'M245,14 L245,98 Q245,126 215,126 L-215,126 Q-245,126 -245,98 L-245,16', fill: 'none', stroke: BUS.good, 'stroke-width': 5, 'stroke-dasharray': '10 6' }, g);
    E('polygon', { points: '-245,12 -255,30 -235,30', fill: BUS.good }, g);
    const fbChip = chip(g, 'TWO-WAY FEEDBACK: Confirms Understanding', { size: 20, fill: '#0F3326', stroke: BUS.good, sw: 2.5, color: '#56D69B', h: 40 });
    tr(fbChip, 0, 126);

    // Animated message packet + feedback pulse
    const pktF = E('circle', { r: 11, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    const pktB = E('circle', { r: 10, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    g.upd = t => {
      const f = (t * 0.55) % 1;
      if (f < 0.5) {
        const p = f * 2;
        tr(pktF, lerp(-245, 245, p), -35);
        op(pktF, 1); op(pktB, 0);
      } else {
        const p = (f - 0.5) * 2;
        tr(pktB, lerp(245, -245, p), 126);
        op(pktF, 0); op(pktB, 1);
      }
    };
    return g;
  }

  /* ---- Bespoke SVG 2: Internal (Downward / Upward / Horizontal) & External Map ---- */
  function buildDirections(parent) {
    const g = G(parent);
    E('rect', { x: -375, y: -205, width: 750, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.sky, 'stroke-width': 4 }, g);
    T(g, 0, -162, 'INTERNAL & EXTERNAL COMMUNICATION DIRECTIONS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    // Internal dashed frame
    E('rect', { x: -350, y: -135, width: 455, height: 315, rx: 16, fill: 'rgba(16,185,129,0.06)', stroke: BUS.accent, 'stroke-width': 2.5, 'stroke-dasharray': '8 6' }, g);
    T(g, -122, -108, 'INTERNAL (Inside the Business)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

    // Senior Managers box
    E('rect', { x: -232, y: -90, width: 220, height: 56, rx: 12, fill: '#122E40', stroke: BUS.sky, 'stroke-width': 3 }, g);
    T(g, -122, -55, 'Senior Managers', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

    // Marketing & Operations boxes
    E('rect', { x: -332, y: 66, width: 175, height: 74, rx: 12, fill: '#182436', stroke: BUS.gold, 'stroke-width': 2.5 }, g);
    T(g, -245, 98, 'Marketing', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, -245, 122, 'Promotions', { size: 16, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

    E('rect', { x: -86, y: 66, width: 175, height: 74, rx: 12, fill: '#182436', stroke: BUS.gold, 'stroke-width': 2.5 }, g);
    T(g, 2, 98, 'Operations', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 2, 122, 'Stock & Shifts', { size: 16, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

    // Downward arrow
    arrow(g, -172, -30, -238, 60, { color: BUS.sky, width: 4.5, head: 14 });
    T(g, -292, 12, 'Downward', { size: 17, weight: 800, anchor: 'middle', fill: BUS.sky });
    T(g, -292, 32, 'Targets', { size: 15, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

    // Upward arrow
    arrow(g, -10, 60, -72, -30, { color: BUS.good, width: 4.5, head: 14 });
    T(g, 46, 12, 'Upward', { size: 17, weight: 800, anchor: 'middle', fill: BUS.good });
    T(g, 46, 32, 'Kaizen / Risks', { size: 15, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

    // Horizontal double arrow
    arrow(g, -152, 103, -91, 103, { color: BUS.gold, width: 4, head: 12 });
    arrow(g, -91, 103, -152, 103, { color: BUS.gold, width: 4, head: 12 });
    T(g, -122, 166, '\u2194 Horizontal (Same Level)', { size: 17, weight: 800, anchor: 'middle', fill: BUS.gold });

    // External Stakeholders card
    E('rect', { x: 128, y: -135, width: 222, height: 315, rx: 16, fill: '#221830', stroke: BUS.violet, 'stroke-width': 3 }, g);
    T(g, 239, -98, 'EXTERNAL', { size: 22, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
    ['\u2022 Customers', '\u2022 Suppliers', '\u2022 Banks', '\u2022 Tax authorities', '\u2022 Local community'].forEach((lbl, i) => {
      T(g, 148, -48 + i * 44, lbl, { size: 19, weight: 700, fill: '#F8FAFC', font: FB });
    });

    // Animated pulse dot on Horizontal link
    const dot = E('circle', { r: 7, fill: '#FFE45C' }, g);
    g.upd = t => {
      const p = wave(t, 1.6);
      tr(dot, lerp(-148, -94, p), 103);
    };
    return g;
  }

  const loopSvg = buildCommLoop(d.fg);
  const dirSvg = buildDirections(d.fg);

  const cHotel = busCompare(d.fg,
    { title: '\u2717 11:45 p.m. GROUP EMAIL', body: '2,400 words mixing **6 a.m. fire-exit** change & **3 redundancies** \u2192 blocked exit + walkout!', col: BUS.bad },
    { title: '\u2713 MATCHED CHANNELS', body: '**Safety:** clear signage + brief **face-to-face** handover.\n**Redundancy:** private **1-to-1** with empathy!', col: BUS.good },
    { w: 740 }
  );
  const cForm = busCompare(d.fg,
    { title: 'FORMAL CHANNELS', body: 'Official systems: **board minutes**, appraisals, company email.\nClear audit trail & accuracy.', col: BUS.sky },
    { title: 'INFORMAL "GRAPEVINE"', body: 'Corridor chat spreads fast when top-down memos are scarce \u2192 **rumours & inaccuracy**!', col: BUS.gold },
    { w: 730 }
  );
  const cMed1 = busSteps(d.fg, 'CHOOSING THE RIGHT MEDIUM (PART 1)', [
    ['1-TO-1 F2F', 'Sensitive HR; **body-language feedback**'],
    ['VIDEO CALL', 'Paper 2 global; **+ written summaries**'],
    ['REPORTS', 'Contracts & accounts; **legally binding**'],
  ], { w: 745, stroke: BUS.sky });
  const cMed2 = busSteps(d.fg, 'CHOOSING THE RIGHT MEDIUM (PART 2)', [
    ['EMAIL / IM', 'Searchable trail; risks **overload**'],
    ['INTRANET', 'Shift rotas & safety for **non-desk staff**'],
    ['SOCIAL', 'External promos; **complaints go viral**!'],
  ], { w: 745, stroke: BUS.gold });
  const cFresh = busCard(d.fg, '**FRESHBITE FOODS LTD (Failed Horizontal Comm):**\n\u2022 Marketing ran sandwich promo without telling Operations\n\u2022 **8,000** stocked-out packs \u00d7 **\u00a31.75** = **\u00a314,000** lost contribution\n\u2022 Next week\u2019s over-ordered spoiled stock = **\u00a34,200**\n\u2022 Total operating-profit hit = **\u00a318,200**!', {
    w: 735, size: 26, stroke: BUS.bad, tab: 'WORKED EXAMPLE', tabCol: '#B91C1C', boldFill: '#FFE45C',
  });

  d.shot(0, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('hotel') - 0.05, { set: 'room', cast: { stake: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('dir') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'neutral' } } })
    .shot(at('form') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'neutral' } } })
    .shot(at('grape') - 0.05, { conf: 'stake', cast: { stake: { x: 255, y: 435, s: 1.02, mood: 'smug' } } })
    .shot(at('med1') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('med2') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('fresh') - 0.05, { conf: 'margin', cast: { margin: { x: 255, y: 435, s: 1.02, mood: 'shock' } } });

  d.pop(loopSvg, at('def') + 0.06, end('def') + 0.2, 765, 385);
  d.pop(cHotel, at('hotel') + 0.08, end('hotel') + 0.2, 770, 380);
  d.pop(dirSvg, at('dir') + 0.06, end('dir') + 0.2, 765, 385);
  d.pop(cForm, at('form') + 0.08, end('grape') + 0.2, 775, 380);
  d.pop(cMed1, at('med1') + 0.06, end('med1') + 0.2, 770, 385);
  d.pop(cMed2, at('med2') + 0.06, end('med2') + 0.2, 770, 385);
  d.pop(cFresh, at('fresh') + 0.08, end('fresh') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('def') && t < at('hotel')) loopSvg.upd(t);
    if (t >= at('dir') && t < at('form')) dirSvg.upd(t);
    if (t >= at('med1') && t < at('med2')) cMed1.step(1 + clamp((t - at('med1')) / Math.max(0.1, end('med1') - at('med1'))) * 2.6);
    if (t >= at('med2') && t < at('fresh')) cMed2.step(1 + clamp((t - at('med2')) / Math.max(0.1, end('med2') - at('med2'))) * 2.6);
  };
});
