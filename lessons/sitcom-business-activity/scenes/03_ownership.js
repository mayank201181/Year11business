/* Scene 3: Business ownership & limited liability.
   Amir's Catering vs Priya (Bento Box Ltd) -> SHOWPIECE 1: Animated Unlimited vs Limited Liability Firewall Shield ->
   SHOWPIECE 2: Animated Ownership Ladder (Sole Trader -> Partnership -> Ltd -> PLC) ->
   Elena & Tariq Deed of Partnership 3:2 Ratio Bar -> Ltd real-world (Brompton, Gymshark) -> PLC flotation & takeover ->
   Misconception kill + NO PLC ON PAPER 1 stamp. */
scene('ownership', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('chart');

  const cmpAmir = busCompare(d.fg,
    { title: "AMIR'S CATERING (SOLE)", col: BUS.bad, body: 'Invested **£15,000**\nOwes **£95,000**; vans fetch £20k\nPersonal shortfall: **£75,000**\nMust pay from home / savings!' },
    { title: 'PRIYA (BENTO BOX LTD)', col: BUS.good, body: 'Bought **£15,000** shares\nOwes £95,000 above assets\nExtra payable: **£0**\nMax loss = original £15k shares' },
    { w: 740 }
  );

  /* SHOWPIECE 1: Bespoke Animated Unlimited vs Limited Liability Firewall Shield */
  const fwG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, fwG);
  T(fwG, 0, -188, 'THE LEGAL FIREWALL: UNLIMITED vs LIMITED LIABILITY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Unincorporated (NO SHIELD)
  E('rect', { x: -355, y: -158, width: 342, height: 356, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: BUS.bad, 'stroke-width': 3 }, fwG);
  T(fwG, -184, -124, 'UNINCORPORATED', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(fwG, -184, -100, 'Sole Trader · Partnership', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Debt box -> Personal Home box
  E('rect', { x: -338, y: -74, width: 122, height: 92, rx: 12, fill: '#1E293B', stroke: '#FF6B6B', 'stroke-width': 2.5 }, fwG);
  T(fwG, -277, -36, 'Unpaid\nDebt', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 22 });
  T(fwG, -277, 6, '£75,000', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('rect', { x: -154, y: -74, width: 126, height: 92, rx: 12, fill: '#1E293B', stroke: '#FF6B6B', 'stroke-width': 2.5 }, fwG);
  T(fwG, -91, -36, 'Personal\nHome', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 22 });
  const atRiskLbl = T(fwG, -91, 6, 'AT RISK!', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const redArr = arrow(fwG, -214, -28, -158, -28, { color: '#FF6B6B', width: 6 });
  T(fwG, -184, 62, 'No separate legal identity', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fwG, -184, 92, 'Creditors seize house, car', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(fwG, -184, 114, '& personal savings', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const uChip = chip(fwG, 'UNLIMITED LIABILITY', { size: 17, fill: 'rgba(239,68,68,0.28)', stroke: '#FF6B6B', sw: 2, color: '#FCA5A5' });
  tr(uChip, -184, 162);

  // Right half: Incorporated (EMERALD SHIELD)
  E('rect', { x: 13, y: -158, width: 342, height: 356, rx: 16, fill: 'rgba(16,185,129,0.12)', stroke: BUS.emerald, 'stroke-width': 3 }, fwG);
  T(fwG, 184, -124, 'INCORPORATED', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fwG, 184, -100, 'Private Ltd · Public PLC', { size: 16, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  E('rect', { x: 28, y: -74, width: 112, height: 92, rx: 12, fill: '#1E293B', stroke: '#FF6B6B', 'stroke-width': 2.5 }, fwG);
  T(fwG, 84, -36, 'Company\nDebt', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 22 });
  T(fwG, 84, 6, '£75,000', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const shieldG = G(fwG); tr(shieldG, 182, -28);
  E('path', { d: 'M0,-58 L30,-42 L26,24 L0,56 L-26,24 L-30,-42 Z', fill: linGrad('#10B981', '#047857', true), stroke: '#FFE45C', 'stroke-width': 3.5 }, shieldG);
  T(shieldG, 0, -4, 'LEGAL', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(shieldG, 0, 14, 'SHIELD', { size: 13, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 222, y: -74, width: 118, height: 92, rx: 12, fill: '#1E293B', stroke: '#56D69B', 'stroke-width': 2.5 }, fwG);
  T(fwG, 281, -36, 'Personal\nHome', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 22 });
  T(fwG, 281, 6, 'SAFE!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const blockArr = arrow(fwG, 142, -28, 154, -28, { color: '#FF6B6B', width: 5, head: 12 });
  T(fwG, 184, 62, 'Separate corporate identity', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fwG, 184, 92, 'Max loss = share capital', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(fwG, 184, 114, 'invested (£15k; £0 extra!)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const lChip = chip(fwG, 'LIMITED LIABILITY', { size: 17, fill: 'rgba(16,185,129,0.28)', stroke: '#56D69B', sw: 2, color: '#56D69B' });
  tr(lChip, 184, 162);

  /* SHOWPIECE 2: Bespoke Animated Ownership Ladder (Sole Trader -> Partnership -> Ltd -> PLC) */
  const ladG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.accent, 'stroke-width': 4 }, ladG);
  T(ladG, 0, -188, 'THE OWNERSHIP LADDER  (PAPER 1 SME → PAPER 2 PLC)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rungs = [
    { x: -272, y: 74, col: '#FF6B6B', name: '1. SOLE\nTRADER', tag: 'P1 · UNLIMITED', pts: ['1 owner', 'Private', 'No continuity'] },
    { x: -91, y: 26, col: '#F59E0B', name: '2. PARTNER-\nSHIP', tag: 'P1 · UNLIMITED', pts: ['2–20+ partners', 'Shared skills', 'Needs Deed'] },
    { x: 91, y: -22, col: '#38BDF8', name: '3. PRIVATE\nLTD', tag: 'P1 · LIMITED', pts: ['Private shares', 'Continuity', 'Keep ≥51%'] },
    { x: 272, y: -70, col: '#56D69B', name: '4. PUBLIC\nPLC', tag: 'P2 · LIMITED', pts: ['Stock market', '£50k+ UK cap', 'Takeover >50%'] },
  ];
  const rungEls = rungs.map(r => {
    const rg = G(ladG); tr(rg, r.x, r.y);
    E('rect', { x: -82, y: -76, width: 164, height: 174, rx: 14, fill: '#112233', stroke: r.col, 'stroke-width': 3 }, rg);
    T(rg, 0, -48, r.name, { size: 19, weight: 800, anchor: 'middle', fill: r.col, lh: 21 });
    E('rect', { x: -72, y: -12, width: 144, height: 24, rx: 6, fill: 'rgba(255,255,255,0.08)' }, rg);
    T(rg, 0, 5, r.tag, { size: 13, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    r.pts.forEach((p, k) => T(rg, -70, 34 + k * 23, '• ' + p, { size: 15, weight: 700, fill: '#F8FAFC', font: FB }));
    return rg;
  });
  // Unincorporated vs Incorporated Divider bracket at bottom
  T(ladG, -181, 206, '← UNINCORPORATED (Unlimited) →', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(ladG, 181, 206, '← INCORPORATED (Limited) →', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* Elena & Tariq Deed of Partnership Ratio Bar */
  const deedG = G(d.fg);
  E('rect', { x: -365, y: -215, width: 730, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, deedG);
  const dTab = chip(deedG, 'DEED OF PARTNERSHIP · WORKED EXAMPLE', { size: 20, fill: '#B45309', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
  tr(dTab, 0, -215);
  T(deedG, 0, -152, 'Binding contract: capital, duties, exits & profit ratio', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(deedG, 0, -118, '(Without a Deed, profits & losses split 50 / 50 equally!)', { size: 20, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(deedG, 0, -68, 'Elena : Tariq  =  3 : 2  of £85,000 profit  (5 parts × £17,000)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // 5 ratio boxes across 600px (-300 to +300)
  const ratioBoxes = [];
  for (let i = 0; i < 5; i++) {
    const isE = i < 3;
    const bx = -300 + i * 122;
    const bg = G(deedG);
    E('rect', { x: bx, y: -42, width: 112, height: 64, rx: 10, fill: isE ? 'rgba(56,189,248,0.28)' : 'rgba(245,183,49,0.28)', stroke: isE ? BUS.sky : BUS.gold, 'stroke-width': 3 }, bg);
    T(bg, bx + 56, -4, '£17k', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    ratioBoxes.push(bg);
  }
  T(deedG, -120, 58, 'Elena (3 parts) = £51,000', { size: 24, weight: 800, anchor: 'middle', fill: BUS.sky });
  T(deedG, 182, 58, 'Tariq (2 parts) = £34,000', { size: 24, weight: 800, anchor: 'middle', fill: BUS.gold });
  const physChip = chip(deedG, 'If PhysioCare Ltd collapses owing £90k: Elena loses max £18k shares!', { size: 19, fill: 'rgba(16,185,129,0.22)', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(physChip, 0, 140);

  const cLtd = busCard(d.fg, '**PRIVATE LIMITED COMPANY (Ltd) — PAPER 1 UPGRADE**\n• Shares sold **privately** only with existing shareholders\' approval\n• **Brompton Bicycle Ltd:** stays Ltd for long-term R&D\n• **Gymshark Ltd:** sold 21% stake while keeping **> 50% voting control**', {
    w: 720, size: 26, tab: 'REAL-WORLD LTD', tabCol: '#0284C7', stroke: BUS.sky, boldFill: '#FFE45C',
  });

  const cPlc = busCard(d.fg, '**PUBLIC LIMITED COMPANY (PLC) — PAPER 2 GIANT**\n• **Flotation (IPO):** sells shares on Stock Exchange (**£50,000+** UK cap)\n• **Divorce between ownership & control:** shareholders vs salaried directors\n• **Hostile takeover risk** if a rival buys **> 50%** of shares!', {
    w: 720, size: 26, tab: 'STOCK EXCHANGE PLC', tabCol: '#047857', stroke: BUS.emerald, boldFill: '#FFE45C',
  });

  const cTrap = busCard(d.fg, '**EXAMINER TRAPS KILLED:**\n✓ Paper 1 small sole trader → upgrade to **Private Ltd** (never PLC!)\n✓ **Limited liability** shields **shareholders\' personal assets** — the company still owes its debts and liquidates corporate assets.', {
    w: 710, size: 26, tab: 'EXAM RULE', tabCol: '#B91C1C', stroke: '#FF6B6B', boldFill: '#56D69B',
  });
  const stmpPlc = busStamp(d.fg, 'NO PLC ON PAPER 1!', '#EF4444');

  d.shot(0, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'neutral' } } })
    .shot(at('firewall') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ladder') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('deed') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('ltd') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('plc') - 0.05, { set: 'room', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'deadpan' } } })
    .shot(at('trap') - 0.05, { set: 'stage', cast: { chart: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } });

  d.pop(cmpAmir, at('amir') + 0.06, end('amir') + 0.2, 775, 385);
  d.pop(fwG, at('firewall') + 0.06, end('firewall') + 0.2, 775, 395);
  d.pop(ladG, at('ladder') + 0.06, end('ladder') + 0.2, 775, 395);
  d.pop(deedG, at('deed') + 0.06, end('deed') + 0.2, 775, 395);
  d.pop(cLtd, at('ltd') + 0.08, end('ltd') + 0.2, 770, 380);
  d.pop(cPlc, at('plc') + 0.08, end('plc') + 0.2, 770, 380);
  d.pop(cTrap, at('trap') + 0.08, end('trap') + 0.25, 770, 465);
  d.pop(stmpPlc, at('trap') + 0.12, end('trap') + 0.25, 770, 162, 0.88);
  d.shake(at('trap') + 0.15, 7);

  return t => {
    d.upd(t);
    if (t >= at('firewall') && t < at('ladder')) {
      redArr.set(P(t, at('firewall') + 0.25, 0.7, easeOut));
      const pSh = P(t, mid('firewall', 0.45), 0.55, pop);
      op(shieldG, pSh);
      tr(shieldG, 182, -28, 0.7 + 0.3 * pSh + 0.04 * wave(t, 1.3));
      blockArr.set(pSh);
      atRiskLbl.style.opacity = (0.55 + 0.45 * wave(t, 0.7)).toFixed(3);
    }
    if (t >= at('ladder') && t < at('deed')) {
      const dur = Math.max(0.1, end('ladder') - at('ladder'));
      rungEls.forEach((el, idx) => {
        const p = P(t, at('ladder') + idx * dur * 0.21, 0.4, pop);
        op(el, p);
      });
    }
    if (t >= at('deed') && t < at('ltd')) {
      ratioBoxes.forEach((el, idx) => op(el, P(t, mid('deed', 0.32) + idx * 0.12, 0.28, pop)));
      op(physChip, P(t, mid('deed', 0.72), 0.35, pop));
    }
    if (t >= at('trap')) stmpPlc.set(P(t, at('trap') + 0.12, 0.35, linear));
  };
});
