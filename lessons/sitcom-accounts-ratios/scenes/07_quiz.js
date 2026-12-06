/* Scene 7: Quick-fire quiz (5 IGCSE Finance questions with 4s pause) + stinger
   (Ms Ng approves Kai's corrected gelato accounts; Kai pitches delaying his milk bill to Jan 1 —
   triggering Margin's flashing red WINDOW DRESSING ALERT!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, "KAI'S CORRECTED LEDGER", { size: 26, weight: 800, anchor: 'middle', fill: BUS.gold, ls: 2 });
  const badge = T(panel, 0, -40, 'AUDIT APPROVED ✓', { size: 50, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const meta = T(panel, 0, 18, '£20,000 Net Profit  ·  20% Candle GPM  ·  0 Window Dressing', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const alertBox = G(panel); tr(alertBox, 0, 108);
  E('rect', { x: -305, y: -42, width: 610, height: 84, rx: 14, fill: 'rgba(239,68,68,0.28)', stroke: '#FF6B6B', 'stroke-width': 3.5 }, alertBox);
  T(alertBox, 0, -6, '⚠ MARGIN ALERT: DELAYING BILLS TO JAN 1', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(alertBox, 0, 26, 'TEXTBOOK WINDOW DRESSING, KAI!', { size: 25, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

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
      const pAlert = P(t, mid('sting2', 0.36), 0.3, pop);
      op(alertBox, pAlert);
      if (pAlert > 0) tr(alertBox, 0, 108, 0.92 + 0.08 * pAlert + 0.03 * wave(t, 0.6));
    },
  });
  return base;
});
