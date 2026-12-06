/* Scene 3: Contracts, recruitment & selection.
   Bespoke SVGs: (1) Job Description vs Person Specification Split Dossier;
   (2) Animated 6-Stage Recruitment & Selection Pipeline with applicant dots;
   plus Flexible Contracts, Part-Time vs Zero-Hours, Internal vs External, and Apex Dental £7,500 saving. */
scene('recruit', S => {
  const { at, end } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* ---- Bespoke SVG 1: Job Description vs Person Specification Split Dossier ---- */
  function buildSplitDossier(parent) {
    const g = G(parent);
    E('rect', { x: -375, y: -205, width: 750, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, g);
    T(g, 0, -162, '#1 EXAM DOCUMENT TRAP: SPLIT DOSSIER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    // Left folder: Job Description
    E('path', { d: 'M-352,-124 L-230,-124 L-208,-102 L-16,-102 L-16,134 L-352,134 Z', fill: '#102A3C', stroke: BUS.sky, 'stroke-width': 3 }, g);
    T(g, -290, -108, 'JD = ROLE', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    T(g, -184, -68, 'JOB DESCRIPTION', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    ['\u2022 Job title & location', '\u2022 Main daily duties', '\u2022 Hours & salary band', '\u2022 Line manager reported to'].forEach((s, i) => {
      T(g, -332, -24 + i * 36, s, { size: 19, weight: 700, fill: '#F8FAFC', font: FB });
    });

    // Right folder: Person Specification
    E('path', { d: 'M16,-124 L152,-124 L174,-102 L352,-102 L352,134 L16,134 Z', fill: '#0F2E24', stroke: BUS.good, 'stroke-width': 3 }, g);
    T(g, 84, -108, 'PS = HUMAN', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(g, 184, -68, 'PERSON SPEC', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
    ['\u2022 Accounting degree?', '\u2022 3 years Excel experience?', '\u2022 Essential vs desirable skills', '\u2022 Personal traits'].forEach((s, i) => {
      T(g, 36, -24 + i * 36, s, { size: 19, weight: 700, fill: '#F8FAFC', font: FB });
    });

    // Animated scanner highlight over Person Spec
    const scan = E('rect', { x: 24, y: -44, width: 320, height: 68, rx: 10, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 2.5 }, g);
    T(g, 0, 174, 'Degree + 3 yrs Excel \u2192 Check the PERSON SPECIFICATION!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
    g.upd = t => { op(scan, 0.45 + 0.55 * wave(t, 1.4)); };
    return g;
  }

  /* ---- Bespoke SVG 2: Animated 6-Stage Recruitment & Selection Pipeline ---- */
  function buildPipeline(parent) {
    const g = G(parent);
    E('rect', { x: -375, y: -210, width: 750, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.accent, 'stroke-width': 4 }, g);
    T(g, 0, -168, '6-STAGE RECRUITMENT & SELECTION PIPELINE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    const stages = [
      { n: '1. Job Analysis', sub: 'Replace or redistribute?', w: 640, col: '#38BDF8' },
      { n: '2. JD + Person Spec', sub: 'Role duties & human skills', w: 560, col: '#22D3EE' },
      { n: '3. Advertise & Collect', sub: 'CVs, cover letters & forms', w: 480, col: '#A78BFA' },
      { n: '4. Shortlist', sub: 'Match strictly vs Person Spec', w: 400, col: '#F5B731' },
      { n: '5. Interviews & Tests', sub: 'Aptitude (Pret trial) + Psychometric', w: 325, col: '#FB923C' },
      { n: '6. References \u2192 Offer!', sub: 'Check past employers & hire', w: 255, col: '#56D69B' },
    ];
    // Animated candidate dots streaming along outer funnel rails (clear of stage text)
    const dotL = G(g);
    const r = rng(303), dots = [];
    for (let i = 0; i < 8; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      dots.push({ el: E('circle', { r: 5.5, fill: i === 0 ? '#56D69B' : '#FFE45C' }, dotL), ph: r(), side });
    }
    const tiers = stages.map((st, i) => {
      const tg = G(g);
      const y = -126 + i * 54;
      const wTop = st.w, wBot = Math.max(210, st.w - 44);
      E('polygon', {
        points: `${-wTop / 2},${y} ${wTop / 2},${y} ${wBot / 2},${y + 44} ${-wBot / 2},${y + 44}`,
        fill: 'rgba(30,41,59,0.92)', stroke: st.col, 'stroke-width': 2.5,
      }, tg);
      T(tg, 0, y + 20, st.n, { size: 17, weight: 800, anchor: 'middle', fill: st.col });
      T(tg, 0, y + 38, st.sub, { size: 14, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });
      return tg;
    });
    g.upd = (t, activeCount) => {
      tiers.forEach((tg, i) => op(tg, i < activeCount ? 1 : 0.22));
      dots.forEach(dt => {
        const p = ((t * 0.28 + dt.ph) % 1);
        const maxStage = Math.min(6, activeCount) / 6;
        const y = lerp(-120, -120 + 312 * maxStage, p);
        const railX = lerp(338, 148, p * maxStage);
        tr(dt.el, dt.side * railX, y);
        op(dt.el, Math.min(1, p * 6, (1 - p) * 5) * 0.9);
      });
    };
    return g;
  }

  const dossierSvg = buildSplitDossier(d.fg);
  const pipeSvg = buildPipeline(d.fg);

  const cCont1 = busSteps(d.fg, 'FLEXIBLE EMPLOYMENT CONTRACTS', [
    ['FULL-TIME', '35+ hrs/wk; loyalty, **high fixed cost**'],
    ['PART-TIME', '<30 hrs; **Job Share** (2\u00d720 = **1.0 FTE**)'],
    ['TEMPORARY', 'Seasonal peaks & **freelance** projects'],
  ], { w: 745, stroke: BUS.sky });

  const cCont2 = busCompare(d.fg,
    { title: 'PART-TIME CONTRACT', body: 'Guarantees **fixed contracted weekly hours** (e.g. 16 hrs every week).\nStable income for students & working parents.', col: BUS.good },
    { title: 'ZERO-HOURS CONTRACT', body: 'Guarantees **0 minimum hours**; shifts offered only on demand.\nMax boss flexibility, but **insecurity & high turnover**!', col: BUS.bad },
    { w: 740 }
  );

  const cIE = busCompare(d.fg,
    { title: 'INTERNAL RECRUITMENT', body: '**+ Cheaper, faster**, knows culture, motivates.\n**- No fresh ideas**, rivalry & creates a **knock-on vacancy**!', col: BUS.sky },
    { title: 'EXTERNAL RECRUITMENT', body: '**+ Wider pool**, fresh tech skills & outside ideas.\n**- Expensive** (**15%\u201325%** agency fee), slow induction, culture clash.', col: BUS.gold },
    { w: 745 }
  );

  const cApex = busCard(d.fg, '**APEX DENTAL LTD (\u00a340,000 Practice Manager):**\n\u2022 **External:** 18% agency (**\u00a37,200**) + **\u00a3900** ads + 5 days \u00d7 \u00a3160 (**\u00a3800**) = **\u00a38,900**\n\u2022 **Internal:** \u00a30 agency + **\u00a31,400** to backfill receptionist = **\u00a31,400**\n\u2022 Net saving = **\u00a37,500 cheaper**! (Yet if digital skills don\u2019t exist inside, External wins.)', {
    w: 750, size: 25, stroke: BUS.accent, tab: 'WORKED EXAMPLE', tabCol: '#047857', boldFill: '#56D69B',
  });

  d.shot(0, { set: 'room', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('cont2') - 0.05, { conf: 'stake', cast: { stake: { x: 255, y: 435, s: 1.02, mood: 'annoyed' } } })
    .shot(at('doc') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'smug' } } })
    .shot(at('pipe1') - 0.05, { set: 'stage', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('pipe2') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('ie') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'neutral' } } })
    .shot(at('apex1') - 0.05, { conf: 'margin', cast: { margin: { x: 255, y: 435, s: 1.02, mood: 'happy' } } })
    .shot(at('apex2') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'smug' } } });

  d.pop(cCont1, at('cont1') + 0.06, end('cont1') + 0.2, 770, 385);
  d.pop(cCont2, at('cont2') + 0.08, end('cont2') + 0.2, 780, 380);
  d.pop(dossierSvg, at('doc') + 0.06, end('doc') + 0.2, 765, 385);
  d.pop(pipeSvg, at('pipe1') + 0.06, end('pipe2') + 0.2, 765, 385);
  d.pop(cIE, at('ie') + 0.08, end('ie') + 0.2, 770, 380);
  d.pop(cApex, at('apex1') + 0.08, end('apex2') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('cont1') && t < at('cont2')) cCont1.step(1 + clamp((t - at('cont1')) / Math.max(0.1, end('cont1') - at('cont1'))) * 2.6);
    if (t >= at('doc') && t < at('pipe1')) dossierSvg.upd(t);
    if (t >= at('pipe1') && t < at('ie')) {
      const stagesOn = t < at('pipe2') ? 3 : 6;
      pipeSvg.upd(t, stagesOn);
    }
  };
});
