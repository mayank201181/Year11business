/* Scene 7: Quick-fire quiz (5 rapid IGCSE Finance questions with 4s pause) + stinger
   (Kai nails his revised finance plan AND separates cash from profit — making Margin glow happy emerald!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -350, y: -190, width: 700, height: 380, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: BUS.emerald, 'stroke-width': 4 }, panel);
  T(panel, 0, -130, "KAI'S REVISED FINANCE PLAN", { size: 25, weight: 800, anchor: 'middle', fill: BUS.gold, ls: 2 });
  const badge = T(panel, 0, -48, 'CASH ≠ PROFIT MASTERED ✓', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const meta = T(panel, 0, 10, 'Trade credit (stock) · 5-yr loan (van) · BE = 600 cups', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const glowBox = G(panel); tr(glowBox, 0, 106);
  E('rect', { x: -302, y: -44, width: 604, height: 88, rx: 14, fill: 'rgba(16,185,129,0.26)', stroke: '#56D69B', 'stroke-width': 3.5 }, glowBox);
  T(glowBox, 0, -8, 'MARGIN STATUS: GLOWING HAPPY EMERALD!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(glowBox, 0, 26, '60-day invoice = PROFIT, NOT CASH IN THE TILL ✓', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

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
      const pGlow = P(t, mid('sting2', 0.32), 0.35, pop);
      op(glowBox, pGlow);
      if (pGlow > 0) tr(glowBox, 0, 106, 0.92 + 0.08 * pGlow + 0.03 * wave(t, 0.7));
    },
  });
  return base;
});
