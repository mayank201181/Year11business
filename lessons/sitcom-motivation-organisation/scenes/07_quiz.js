/* Scene 7: Quick-fire quiz + stinger (Kai passes the People audit, tries to delegate his homework to Margin,
   realises ultimate responsibility stays with him, and concedes to write the AJIM essay himself). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: BUS.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -110, 'ROOM B4 PEOPLE AUDIT: PASSED', { size: 28, weight: 800, anchor: 'middle', fill: BUS.gold, ls: 2 });
  const badge = T(panel, 0, 8, 'AUTHORITY \u2193 \u00b7 CROWN \u2191', { size: 50, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const sub = T(panel, 0, 102, '\u201cFine, I\u2019ll write the AJIM essay myself!\u201d \u2014 Kai', { size: 26, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = busQuizScene(S, {
    accent: BUS.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      busPop(panel, t, at('sting1'), 760, 395);
      op(badge, 0.35 + 0.65 * P(t, at('sting1') + 0.3, 0.35, pop));
      op(sub, P(t, mid('sting2', 0.35), 0.35, linear));
    },
  });
  return base;
});
