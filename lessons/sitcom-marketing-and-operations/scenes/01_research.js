/* Scene 1: Market research, sampling & market segmentation.
   Leila's Dad vs Leila orientation -> Primary (Field) vs Secondary (Desk) + website trap ->
   Quantitative vs Qualitative -> Brighton 8:30 am Sampling Bias Spotlight -> Mass vs Niche ->
   4 Segmentation Bases 2x2 Grid -> SHOWPIECE: Animated 250 -> 170 -> 68 Pet-Food Target Funnel. */
scene('research', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  const cmpOrient = busCompare(d.fg,
    { title: "DAD: PRODUCT-ORIENTATED", col: BUS.bad, body: 'Spends **£18,000** inventing first\nR&D focus (e.g. Dyson vacuum)\n0 shoppers asked pre-launch\n**High flop risk!**' },
    { title: 'LEILA: MARKET-ORIENTATED', col: BUS.good, body: 'Researches buyer needs **first**\nStation survey + Met Office\nAdapts product to real demand\n**Lower launch failure risk!**' },
    { w: 740 }
  );

  /* Bespoke Primary vs Secondary Architecture Panel */
  const psG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.sky, 'stroke-width': 4 }, psG);
  T(psG, 0, -184, 'PRIMARY (FIELD)  vs  SECONDARY (DESK) RESEARCH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -355, y: -156, width: 342, height: 280, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: BUS.sky, 'stroke-width': 3 }, psG);
  T(psG, -184, -120, 'PRIMARY (FIELD)', { size: 22, weight: 800, anchor: 'middle', fill: BUS.sky });
  ['Brand-new first-hand data', '• Surveys & focus groups', '• Observation & test market', '+ Tailored & confidential', '− Costly, slow, sample bias'].forEach((s, i) =>
    T(psG, -335, -82 + i * 38, s, { size: 19, weight: 700, fill: i === 3 ? '#56D69B' : (i === 4 ? '#FCA5A5' : '#F8FAFC'), font: FB })
  );
  E('rect', { x: 13, y: -156, width: 342, height: 280, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: BUS.violet, 'stroke-width': 3 }, psG);
  T(psG, 184, -120, 'SECONDARY (DESK)', { size: 22, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  ['Existing data from others', '• ONS census & Met Office', '• Mintel & rival PLC reports', '+ Fast, cheap / free scale', '− Outdated & open to rivals'].forEach((s, i) =>
    T(psG, 33, -82 + i * 38, s, { size: 19, weight: 700, fill: i === 3 ? '#56D69B' : (i === 4 ? '#FCA5A5' : '#F8FAFC'), font: FB })
  );
  const psTrap = chip(psG, 'TRAP: READING A RIVAL WEBSITE FIRST IS STILL SECONDARY!', { size: 18, fill: 'rgba(239,68,68,0.28)', stroke: '#FF6B6B', sw: 2.5, color: '#FCA5A5' });
  tr(psTrap, 0, 174);

  const cmpQuant = busCompare(d.fg,
    { title: 'QUANTITATIVE (NUMBERS)', col: BUS.sky, body: '• Answers **how many / %**\n• "74% pay £3.50"\n• Easy to graph & compare\n• Lacks the deeper **why**' },
    { title: 'QUALITATIVE (OPINIONS)', col: BUS.emerald, body: '• Focus-group feelings & **why**\n• "Packaging feels plasticky"\n• Explains buyer motives\n• Small SME: ONS + IG polls' },
    { w: 740 }
  );

  /* Bespoke Brighton 8:30 am Sampling Bias Diagram */
  const biasG = G(d.fg);
  E('rect', { x: -370, y: -220, width: 740, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.bad, 'stroke-width': 4 }, biasG);
  const bChip = chip(biasG, 'SAMPLING BIAS · BRIGHTON STATION 8:30 AM', { size: 20, fill: '#B91C1C', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(bChip, 0, -220);
  T(biasG, 0, -154, 'Samples (random, quota, stratified) save cost — IF representative!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Left circle: Surveyed (40 rail commuters)
  const survG = G(biasG); tr(survG, -175, 10);
  E('circle', { r: 108, fill: 'rgba(56,189,248,0.20)', stroke: BUS.sky, 'stroke-width': 4 }, survG);
  T(survG, 0, -24, '40 RAIL', { size: 24, weight: 800, anchor: 'middle', fill: BUS.sky });
  T(survG, 0, 8, 'COMMUTERS', { size: 24, weight: 800, anchor: 'middle', fill: BUS.sky });
  T(survG, 0, 44, '8:30 am Tuesday', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Right excluded boxes
  const excl = [
    { y: -76, lbl: '✗  RETIREES (not commuting)' },
    { y: 10, lbl: '✗  SCHOOL-RUN PARENTS' },
    { y: 96, lbl: '✗  CAR DRIVERS' },
  ];
  const exEls = excl.map(e => {
    const eg = G(biasG); tr(eg, 155, e.y);
    E('rect', { x: -175, y: -30, width: 350, height: 60, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, eg);
    T(eg, 0, 8, e.lbl, { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
    return eg;
  });
  T(biasG, 0, 184, 'Biased sample → distorted findings → costly marketing mistakes!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const cmpNiche = busCompare(d.fg,
    { title: 'MASS MARKET (COLGATE)', col: BUS.gold, body: '• **High volume**, standardised\n• Huge **economies of scale**\n• Lower profit margins\n• **Fierce competition**' },
    { title: 'NICHE (VEGAN SHOES)', col: BUS.good, body: '• Small specialised segment\n• **Weaker direct rivalry**\n• **Premium prices** & margins\n• Risk: giant rival enters' },
    { w: 740 }
  );

  /* Bespoke 4 Segmentation Bases 2x2 Grid */
  const segG = G(d.fg);
  E('rect', { x: -370, y: -225, width: 740, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.emerald, 'stroke-width': 4 }, segG);
  T(segG, 0, -182, '4 MARKET SEGMENTATION BASES (STOP WASTED ADS)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const segs = [
    { x: -178, y: -64, col: BUS.sky, h: '1. DEMOGRAPHIC', b: 'Age · Gender · Family size' },
    { x: 178, y: -64, col: BUS.emerald, h: '2. GEOGRAPHIC', b: 'Region · Climate · Urban/rural' },
    { x: -178, y: 78, col: BUS.gold, h: '3. INCOME / SOCIO', b: 'Luxury vs budget spending' },
    { x: 178, y: 78, col: BUS.violet, h: '4. BEHAVIOURAL', b: 'Loyalty · Hobbies · Eco values' },
  ];
  const segEls = segs.map(s => {
    const sg = G(segG); tr(sg, s.x, s.y);
    E('rect', { x: -164, y: -56, width: 328, height: 112, rx: 14, fill: '#112233', stroke: s.col, 'stroke-width': 3 }, sg);
    T(sg, 0, -14, s.h, { size: 21, weight: 800, anchor: 'middle', fill: s.col });
    T(sg, 0, 24, s.b, { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return sg;
  });
  T(segG, 0, 186, 'Tailors product, price & promotion directly to buyers most willing to pay', { size: 18, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  /* SHOWPIECE: Animated 250 -> 170 -> 68 Pet-Food Survey Target Funnel */
  const petG = G(d.fg);
  E('rect', { x: -370, y: -225, width: 740, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, petG);
  const pTab = chip(petG, 'WORKED EXAMPLE · QUANTITATIVE SURVEY FUNNEL', { size: 20, fill: '#047857', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(pTab, 0, -225);
  const fTiers = [
    { y: -120, w: 620, col: BUS.sky, lbl: 'PRIMARY SAMPLE SURVEYED', val: '250 dog owners (100%)' },
    { y: -14, w: 460, col: BUS.gold, lbl: '68% PREFER GRAIN-FREE KIBBLE', val: '0.68 × 250  =  170 owners' },
    { y: 92, w: 320, col: BUS.emerald, lbl: '40% WILL PAY OVER £35/BAG', val: '0.40 × 170  =  68 owners' },
  ];
  const fEls = fTiers.map(f => {
    const fg_ = G(petG); tr(fg_, 0, f.y);
    E('rect', { x: -f.w / 2, y: -40, width: f.w, height: 80, rx: 14, fill: '#112233', stroke: f.col, 'stroke-width': 3.5 }, fg_);
    T(fg_, 0, -8, f.lbl, { size: 17, weight: 800, anchor: 'middle', fill: f.col, font: FB });
    T(fg_, 0, 22, f.val, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return fg_;
  });
  const fa1 = arrow(petG, 0, -78, 0, -56, { color: BUS.gold, width: 5, head: 13 });
  const fa2 = arrow(petG, 0, 28, 0, 50, { color: BUS.emerald, width: 5, head: 13 });
  const petRes = chip(petG, '✓ HIGH-INCOME TARGET SEGMENT: 68 OWNERS (27.2% OF SAMPLE)', { size: 17, fill: 'rgba(16,185,129,0.24)', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(petRes, 0, 178);

  d.shot(0, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'smug' } } })
    .shot(at('prisec') - 0.05, { set: 'stage', cast: { stake: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('quant') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('bias') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'shock' } } })
    .shot(at('niche') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('seg') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('pet') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(cmpOrient, at('orient') + 0.06, end('orient') + 0.2, 775, 385);
  d.pop(psG, at('prisec') + 0.06, end('prisec') + 0.2, 775, 395);
  d.pop(cmpQuant, at('quant') + 0.06, end('quant') + 0.2, 775, 385);
  d.pop(biasG, at('bias') + 0.06, end('bias') + 0.2, 775, 395);
  d.pop(cmpNiche, at('niche') + 0.06, end('niche') + 0.2, 775, 385);
  d.pop(segG, at('seg') + 0.06, end('seg') + 0.2, 775, 395);
  d.pop(petG, at('pet') + 0.06, end('pet') + 0.3, 775, 395);

  return t => {
    d.upd(t);
    if (t >= at('prisec') && t < at('quant')) op(psTrap, P(t, mid('prisec', 0.65), 0.35, pop));
    if (t >= at('bias') && t < at('niche')) {
      exEls.forEach((el, i) => op(el, P(t, mid('bias', 0.32) + i * 0.28, 0.3, pop)));
    }
    if (t >= at('seg') && t < at('pet')) {
      segEls.forEach((el, i) => op(el, P(t, at('seg') + 0.25 + i * 0.65, 0.35, pop)));
    }
    if (t >= at('pet')) {
      op(fEls[0], P(t, at('pet') + 0.1, 0.35, pop));
      const p2 = P(t, mid('pet', 0.28), 0.38, pop);
      op(fEls[1], p2); fa1.set(p2);
      const p3 = P(t, mid('pet', 0.56), 0.38, pop);
      op(fEls[2], p3); fa2.set(p3);
      op(petRes, P(t, mid('pet', 0.60), 0.35, pop));
    }
  };
});
