/* Scene 4: Franchises, social enterprises & public sector.
   Zara's Chicken Shop vs RoostKing -> Bespoke Animated Franchisor <-> Franchisee Two-Way Flow ->
   Franchisor vs Franchisee trade-offs (Domino's >90%) -> Dev's Gym Franchise stepped maths (£43,000) ->
   Joint Ventures & Lifestyle/Online -> Social Enterprise (Divine Chocolate) -> Public Sector vs Private PLC stamp. */
scene('models', S => {
  const { at, end, mid } = S;
  const d = busDirector(S);

  d.add('room', busRoom(d.bg));
  d.add('stage', busStageBg(d.bg));
  d.who('kai'); d.who('ms_ng'); d.who('margin'); d.who('stake');

  const cmpZara = busCompare(d.fg,
    { title: "ZARA'S OWN BRAND", col: BUS.sky, body: '£60,000 budget\n• Keeps **100%** of profit\n• Full menu & price freedom\n• **Higher Year 1 risk** (unknown brand)' },
    { title: 'ROOSTKING FRANCHISE', col: BUS.gold, body: '**£25,000** upfront fee + **8% revenue royalty**\n• Proven brand & national ads\n• At £500k sales = **£40k/yr royalty**!' },
    { w: 740 }
  );

  /* Bespoke Animated Franchisor <-> Franchisee Two-Way Flow Diagram */
  const flowG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: BUS.gold, 'stroke-width': 4 }, flowG);
  T(flowG, 0, -184, 'FRANCHISOR (-OR)  ↔  FRANCHISEE (-EE)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Franchisor
  E('rect', { x: -350, y: -140, width: 224, height: 220, rx: 16, fill: 'rgba(16,185,129,0.16)', stroke: BUS.emerald, 'stroke-width': 3.5 }, flowG);
  T(flowG, -238, -104, 'FRANCHISOR', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(flowG, -238, -76, '-OR = Owner /', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(flowG, -238, -54, 'Originator', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(flowG, -238, -10, 'Established brand\nowner (Paper 2)', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });
  T(flowG, -238, 52, 'e.g. Domino\'s, Subway', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Right: Franchisee
  E('rect', { x: 126, y: -140, width: 224, height: 220, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: BUS.gold, 'stroke-width': 3.5 }, flowG);
  T(flowG, 238, -104, 'FRANCHISEE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(flowG, 238, -76, '-EE = Entrepreneur', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(flowG, 238, -54, 'paying the fEE', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(flowG, 238, -10, 'Local branch buyer\n(Paper 1 SME)', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });
  T(flowG, 238, 52, 'e.g. Zara\'s local outlet', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Animated top arrow (Franchisor -> Franchisee)
  const arrTop = arrow(flowG, -120, -68, 118, -68, { color: BUS.emerald, width: 5 });
  T(flowG, 0, -104, 'Brand Licence + Ads', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(flowG, 0, -82, '+ Training & Suppliers', { size: 17, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // Animated bottom arrow (Franchisee -> Franchisor)
  const arrBot = arrow(flowG, 118, 22, -120, 22, { color: BUS.gold, width: 5 });
  T(flowG, 0, -2, 'Upfront Start-Up Fee', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(flowG, 0, 50, '+ % REVENUE Royalties', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Warning strip
  const royWarn = G(flowG); tr(royWarn, 0, 152);
  E('rect', { x: -348, y: -34, width: 696, height: 68, rx: 14, fill: 'rgba(239,68,68,0.22)', stroke: '#FF6B6B', 'stroke-width': 3 }, royWarn);
  T(royWarn, 0, -4, '⚠ TRAP: Royalties are % of REVENUE (not profit!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(royWarn, 0, 22, 'Still payable even in a loss-making month!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const cmpSides = busCompare(d.fg,
    { title: 'FRANCHISEE (-EE)', col: BUS.sky, body: '✓ Lower Year 1 failure risk & easier bank loans\n✗ **£40k/yr** royalty on £500k sales & **zero menu freedom**' },
    { title: 'FRANCHISOR (-OR)', col: BUS.emerald, body: '✓ Fast growth using franchisees\' capital (**Domino\'s >90%** UK/IE)\n✗ One rogue branch damages global brand reputation' },
    { w: 740 }
  );

  const devSteps = busSteps(d.fg, "DEV'S GYM FRANCHISE · WORKED MATHS", [
    ['REVENUE', 'Annual membership sales = **£320,000**'],
    ['FEES 10%', '8% royalty + 2% marketing = **£32,000**'],
    ['TOTAL COST', '£245,000 local + £32,000 = **£277,000**'],
    ['OP. PROFIT', '£320,000 − £277,000 = **£43,000**'],
  ], { w: 730, stroke: BUS.emerald });

  const cJv = busCard(d.fg, '**JOINT VENTURES & LIFESTYLE / ONLINE FIRMS**\n• **Joint Venture:** 2 independent firms form a shared entity to pool expertise, local knowledge & risk (cultures/splits can clash).\n• **Lifestyle / Online:** Low-cost e-commerce funding the owner\'s preferred life.', {
    w: 720, size: 26, tab: 'OTHER MODELS', tabCol: '#6D28D9', stroke: BUS.violet, boldFill: '#FFE45C',
  });

  const cSocial = busCard(d.fg, '**SOCIAL ENTERPRISE (e.g. DIVINE CHOCOLATE)**\n✗ NOT a pure charity surviving only on donations!\n✓ **Trades commercially** on supermarket shelves — reinvesting most surpluses into its **social or environmental mission**.', {
    w: 720, size: 26, tab: 'SOCIAL ENTERPRISE', tabCol: '#047857', stroke: BUS.emerald, boldFill: '#56D69B',
  });

  const cmpPub = busCompare(d.fg,
    { title: 'PUBLIC SECTOR (STATE)', col: BUS.sky, body: '**Public Corporations** (state rail, health services, BBC)\n• Government & taxpayer funded\n• Aim: **public service**, not profit\n• **Privatisation** adds investment, risks rural route cuts' },
    { title: 'PRIVATE SECTOR (PLC)', col: BUS.emerald, body: '**Public Limited Company (PLC)**\n• Owned by **private shareholders** on a Stock Exchange\n• Aim: profit, dividends & growth\n• **100% PRIVATE SECTOR!**' },
    { w: 740 }
  );
  const stmpPriv = busStamp(d.fg, 'PLC = PRIVATE SECTOR!', '#10B981');

  d.shot(0, { set: 'stage', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('flow') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'smug' } } })
    .shot(at('sides') - 0.05, { set: 'room', cast: { kai: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('devgym') - 0.05, { set: 'stage', cast: { margin: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('jv') - 0.05, { conf: 'stake', cast: { stake: { x: 245, y: 430, s: 1.0, mood: 'happy' } } })
    .shot(at('social') - 0.05, { conf: 'stake', cast: { stake: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('public') - 0.05, { set: 'stage', cast: { ms_ng: { x: 205, y: 485, s: 0.95, mood: 'deadpan' } } });

  d.pop(cmpZara, at('zara') + 0.06, end('zara') + 0.2, 775, 385);
  d.pop(flowG, at('flow') + 0.06, end('flow') + 0.2, 775, 395);
  d.pop(cmpSides, at('sides') + 0.06, end('sides') + 0.2, 775, 385);
  d.pop(devSteps, at('devgym') + 0.06, end('devgym') + 0.2, 770, 390);
  d.pop(cJv, at('jv') + 0.08, end('jv') + 0.2, 775, 380);
  d.pop(cSocial, at('social') + 0.08, end('social') + 0.2, 775, 380);
  d.pop(cmpPub, at('public') + 0.06, end('public') + 0.25, 775, 458);
  d.pop(stmpPriv, mid('public', 0.62), end('public') + 0.25, 775, 146, 0.86);

  return t => {
    d.upd(t);
    if (t >= at('flow') && t < at('sides')) {
      arrTop.set(P(t, at('flow') + 0.20, 0.7, easeOut));
      arrBot.set(P(t, mid('flow', 0.40), 0.7, easeOut));
      op(royWarn, P(t, mid('flow', 0.58), 0.35, pop));
    }
    if (t >= at('devgym') && t < at('jv')) {
      const p = clamp((t - at('devgym')) / Math.max(0.1, end('devgym') - at('devgym') - 0.5));
      devSteps.step(1 + p * 3.5);
    }
    if (t >= mid('public', 0.62)) stmpPriv.set(P(t, mid('public', 0.62), 0.35, linear));
  };
});
