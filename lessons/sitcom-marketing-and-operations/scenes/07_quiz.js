/* Scene 7: Quick-fire quiz (5 IGCSE questions with 4s pause) + outro (hidden cleanly before stinger) + stinger
   (Ms Ng approves Kai's revised niche rain-sleeve pitch; Kai promptly shuts the storeroom for monsoon JIT & £2 BOGOF!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, "KAI'S REVISED PITCH", { size: 26, weight: 800, anchor: 'middle', fill: BUS.gold, ls: 2 });
  const badge = T(panel, 0, -40, "KAI'S RAIN-SLEEVE LTD ✓", { size: 46, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const meta = T(panel, 0, 18, 'Market-orientated · Batch · Quality Assurance · Direct E-Commerce', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const alertBox = G(panel); tr(alertBox, 0, 108);
  E('rect', { x: -305, y: -42, width: 610, height: 84, rx: 14, fill: 'rgba(239,68,68,0.28)', stroke: '#FF6B6B', 'stroke-width': 3.5 }, alertBox);
  T(alertBox, 0, -6, '⚠ ALERT: MONSOON PURE-JIT + £2 POUND-SHOP BOGOF', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(alertBox, 0, 26, 'MS NG IS GRABBING THE RED STAMP!', { size: 24, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  const base = busQuizScene(S, {
    accent: BUS.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      busPop(panel, t, at('sting1'), 760, 395);
      op(badge, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(meta, P(t, mid('sting1', 0.45), 0.35, linear));
      const pAlert = P(t, mid('sting2', 0.34), 0.3, pop);
      op(alertBox, pAlert);
      if (pAlert > 0) tr(alertBox, 0, 108, 0.92 + 0.08 * pAlert + 0.03 * wave(t, 0.6));
    },
  });
  return base;
});
