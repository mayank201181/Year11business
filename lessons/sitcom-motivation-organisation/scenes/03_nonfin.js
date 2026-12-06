/* Scene 3: Non-financial motivation & job redesign.
   Bespoke SVGs:
   (1) Animated 3-Column Job Redesign Visual (Switch · Stretch · Step-Up);
   (2) Animated Year 1 Job Enrichment ROI Bar (£18,000 turnover saved - £7,200 training = £10,800 net gain). */
scene('nonfin', S => {
  const { at, end } = S;
  const d = busDirector(S);

  d.add('stage', busStageBg(d.bg));
  d.add('room', busRoom(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake'); d.who('chart');

  /* ---- Bespoke SVG 1: Job Redesign Trio (Switch · Stretch · Step-Up) ---- */
  function buildRedesignTrio(parent) {
    const g = G(parent);
    E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, g);
    T(g, 0, -182, 'JOB REDESIGN: SWITCH \u00b7 STRETCH \u00b7 STEP-UP', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    // Col 1: Job Rotation (Switch)
    const c1 = G(g);
    E('rect', { x: -350, y: -148, width: 220, height: 300, rx: 14, fill: '#0F2537', stroke: BUS.sky, 'stroke-width': 3 }, c1);
    T(c1, -240, -114, '1. ROTATION', { size: 20, weight: 800, anchor: 'middle', fill: BUS.sky });
    T(c1, -240, -88, 'SWITCH stations', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
    const rotRing = G(c1); tr(rotRing, -240, -10);
    E('circle', { r: 44, fill: 'none', stroke: BUS.sky, 'stroke-width': 3.5, 'stroke-dasharray': '14 8' }, rotRing);
    E('circle', { cx: -32, cy: -18, r: 16, fill: '#0284C7', stroke: '#FFFFFF', 'stroke-width': 2 }, rotRing);
    E('circle', { cx: 32, cy: -18, r: 16, fill: '#0284C7', stroke: '#FFFFFF', 'stroke-width': 2 }, rotRing);
    E('circle', { cx: 0, cy: 36, r: 16, fill: '#0284C7', stroke: '#FFFFFF', 'stroke-width': 2 }, rotRing);
    T(c1, -240, 74, 'Same skill tier', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    T(c1, -240, 98, 'Reception / Breakfast', { size: 15, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(c1, -240, 128, '+ Multi-skilled cover', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

    // Col 2: Job Enlargement (Stretch)
    const c2 = G(g);
    E('rect', { x: -110, y: -148, width: 220, height: 300, rx: 14, fill: '#2B1F0F', stroke: '#F59E0B', 'stroke-width': 3 }, c2);
    T(c2, 0, -114, '2. ENLARGEMENT', { size: 19, weight: 800, anchor: 'middle', fill: '#FBBF24' });
    T(c2, 0, -88, 'STRETCH sideways', { size: 17, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
    const eBoxes = [-62, 0, 62].map((bx, i) => {
      const bg = G(c2);
      E('rect', { x: bx - 25, y: -32, width: 50, height: 42, rx: 8, fill: '#B45309', stroke: '#FDE68A', 'stroke-width': 2 }, bg);
      T(bg, bx, -6, ['Till 1', 'Till 2', 'Mop'][i], { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
      return bg;
    });
    T(c2, 0, 48, 'Horizontal expansion', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    T(c2, 0, 74, 'More same-level chores', { size: 15, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(c2, 0, 102, 'Trolleys / mini-bars', { size: 15, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(c2, 0, 128, '! Resented unpaid load', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

    // Col 3: Job Enrichment (Step-Up)
    const c3 = G(g);
    E('rect', { x: 130, y: -148, width: 220, height: 300, rx: 14, fill: '#0D2920', stroke: BUS.good, 'stroke-width': 3 }, c3);
    T(c3, 240, -114, '3. ENRICHMENT', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(c3, 240, -88, 'STEP-UP vertically', { size: 17, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
    const stepBars = [
      { y: 12, txt: 'Quality & Mentor' },
      { y: -24, txt: '\u00a320 Refund Authority' },
      { y: -60, txt: 'Solve & Decide \u2191' },
    ].map((sb, i) => {
      const sg = G(c3);
      E('rect', { x: 152, y: sb.y, width: 176, height: 28, rx: 7, fill: i === 2 ? '#15803D' : '#166534', stroke: '#56D69B', 'stroke-width': 2 }, sg);
      T(sg, 240, sb.y + 19, sb.txt, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
      return sg;
    });
    T(c3, 240, 74, 'Vertical autonomy', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    T(c3, 240, 98, 'Needs upfront training', { size: 15, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(c3, 240, 128, '+ True Herzberg boost', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

    const foot = chip(g, 'Rotation = Switch  \u2022  Enlargement = Stretch  \u2022  Enrichment = Step-Up', {
      size: 18, fill: '#1E293B', stroke: BUS.gold, sw: 2.5, color: '#FFE45C', h: 42,
    });
    tr(foot, 0, 186);

    g.setMode = (t, activeCol, prog) => {
      op(c1, activeCol === 1 ? 1 : 0.35);
      op(c2, activeCol === 2 ? 1 : 0.35);
      op(c3, activeCol === 3 ? 1 : 0.35);
      tr(rotRing, -240, -10, 1, activeCol === 1 ? (t * 48) % 360 : 0);
      eBoxes.forEach((b, i) => {
        const k = activeCol === 2 ? clamp(prog * 3 - i * 0.6) : 1;
        op(b, 0.25 + 0.75 * k);
      });
      stepBars.forEach((s, i) => {
        const k = activeCol === 3 ? clamp(prog * 3.2 - i * 0.65) : 1;
        op(s, 0.25 + 0.75 * k);
      });
    };
    return g;
  }

  /* ---- Bespoke SVG 2: Job Enrichment Year 1 ROI Chart ---- */
  function buildRoiChart(parent) {
    const g = G(parent);
    E('rect', { x: -370, y: -200, width: 740, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.good, 'stroke-width': 4 }, g);
    T(g, 0, -156, 'JOB ENRICHMENT ROI: SOFTWARE SUPPORT FIRM (YEAR 1)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    const rows = [
      { lbl: 'Turnover Saved (4 \u00d7 \u00a34,500)', val: 18000, txt: '+\u00a318,000', col: BUS.good },
      { lbl: 'Training Cost (12 \u00d7 \u00a3600)', val: 7200, txt: '\u2212\u00a37,200', col: BUS.bad },
      { lbl: 'Year 1 Net Financial Gain', val: 10800, txt: '+\u00a310,800 \u2713', col: BUS.gold },
    ];
    const bars = rows.map((r, i) => {
      const y = -82 + i * 82;
      T(g, -340, y - 14, r.lbl, { size: 20, weight: 700, fill: '#F8FAFC', font: FB });
      E('rect', { x: -340, y: y + 2, width: 520, height: 34, rx: 9, fill: '#1E293B' }, g);
      const fillR = E('rect', { x: -340, y: y + 2, width: 0, height: 34, rx: 9, fill: r.col }, g);
      const valT = T(g, 198, y + 27, r.txt, { size: 22, weight: 800, fill: r.col });
      return { fillR, valT, w: 520 * (r.val / 18000) };
    });

    T(g, 0, 166, 'Annual leavers cut from 5 \u2192 1  \u2022  \u00a318,000 \u2212 \u00a37,200 = \u00a310,800 net Year 1 gain', {
      size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB,
    });

    g.set = p => {
      bars.forEach((b, i) => {
        const k = clamp(p * 3.4 - i * 0.65);
        attr(b.fillR, 'width', b.w * easeOut(k));
        op(b.valT, clamp(k * 2));
      });
    };
    g.set(1);
    return g;
  }

  const cTill = busCard(d.fg, '**SUPERMARKET CHECKOUT TRAP:**\n\u201cTo **enrich** your jobs, besides scanning on Till 1, pack bags on Till 2 and **sweep trolleys outside!**\u201d\n\u2192 Result: **morale plunges immediately!**', {
    w: 735, size: 27, stroke: BUS.bad, tab: 'FALSE ENRICHMENT', tabCol: '#B91C1C', boldFill: '#FCA5A5',
  });

  const trioSvg = buildRedesignTrio(d.fg);

  const cEmp = busCard(d.fg, '**EMPOWERMENT (FRONTLINE AUTONOMY):**\n\u2022 **Ritz-Carlton** allows staff to spend up to **$2,000** rescuing a guest\u2019s stay without asking a manager!\n\u2022 Speeds service & boosts **Maslow esteem**\n\u2022 Risk: untrained staff can make costly errors', {
    w: 735, size: 26, stroke: BUS.sky, tab: 'EMPOWERMENT', tabCol: '#0284C7', boldFill: '#FFE45C',
  });

  const cTeam = busCard(d.fg, '**AUTONOMOUS TEAMWORKING & RECOGNITION:**\n\u2022 **Cell production** satisfies **Maslow\u2019s social need**\n\u2022 **Toyota lean cells:** rotate every 2 hrs, pull **Andon cord** for quality, drive **Kaizen** continuous improvement\n\u2022 Pair with **public praise** & internal promotion pathways', {
    w: 740, size: 26, stroke: BUS.accent, tab: 'TOYOTA CELLS', tabCol: '#047857', boldFill: '#56D69B',
  });

  const roiSvg = buildRoiChart(d.fg);

  const cCaveat = busCard(d.fg, '**GOLDEN 9-MARK EXAM CAVEAT:**\nNon-financial rewards **FAIL** if basic **hygiene factors** are broken first!\nAn underpaid worker struggling on rent resents **\u201cEmployee of the Month\u201d** badges until fair base pay is fixed.', {
    w: 730, size: 27, stroke: '#EF4444', tab: 'HYGIENE FIRST', tabCol: '#B91C1C', boldFill: '#FFE45C',
  });

  d.shot(0, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('trio') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('enlg') - 0.05, { set: 'stage', cast: { stake: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('enrh') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('emp') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('team') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('roi') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('caveat') - 0.05, { conf: 'ms_ng', cast: { ms_ng: { x: 245, y: 445, s: 1.04, mood: 'deadpan' } } });

  d.pop(cTill, at('till') + 0.06, end('till') + 0.2, 765, 385);
  d.pop(trioSvg, at('trio') + 0.06, end('enrh') + 0.2, 765, 385);
  d.pop(cEmp, at('emp') + 0.06, end('emp') + 0.2, 765, 385);
  d.pop(cTeam, at('team') + 0.06, end('team') + 0.2, 765, 385);
  d.pop(roiSvg, at('roi') + 0.06, end('roi') + 0.2, 765, 385);
  d.pop(cCaveat, at('caveat') + 0.06, end('caveat') + 0.3, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('trio') && t < at('emp')) {
      if (t < at('enlg')) {
        trioSvg.setMode(t, 1, clamp((t - at('trio')) / Math.max(0.1, end('trio') - at('trio'))));
      } else if (t < at('enrh')) {
        trioSvg.setMode(t, 2, clamp((t - at('enlg')) / Math.max(0.1, end('enlg') - at('enlg') - 0.5)));
      } else {
        trioSvg.setMode(t, 3, clamp((t - at('enrh')) / Math.max(0.1, end('enrh') - at('enrh') - 0.5)));
      }
    }
    if (t >= at('roi') && t < at('caveat')) {
      roiSvg.set(clamp((t - at('roi')) / Math.max(0.1, end('roi') - at('roi') - 0.8)));
    }
  };
});
