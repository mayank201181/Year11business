/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["AO2 context", "Case-study application linking business arguments directly to the specific firm."], ["External forces", "Outside influences like exchange rates, interest rates, and taxes affecting profit."], ["Stakeholder conflict", "Different groups (shoppers, local owners, activists) reacting oppositely to external changes."], ["Fixed costs", "Lease and overhead expenses that must be covered to reach break-even output."]],
      qs: [
        { q: "In the cold open, what does Ms Ng explain 'AO2 context' means in Edexcel 4BS1 Business?", o: ["Calculating fixed costs and break-even output accurately", "Applying business points directly to the specific case study", "Listing exchange rates, interest rates, and taxes in general", "Describing how shoppers and activists react to foreign firms"], a: 1, e: "Ms Ng states that zero AO2 context means zero case-study application, so answers must tie directly to the case-study firm." },
        { q: "Global trade brings cheap imported goods and giant foreign factories into a region. Based on the cold open, how does this create stakeholder conflict?", o: ["Local owners welcome giant foreign plants, while shoppers lose out from cheap imports", "Shoppers boycott cheap imports, while activists praise giant foreign factories", "Shoppers gain from cheap imports, while local owners risk being crushed by giant foreign plants", "All stakeholders benefit identically because businesses operate inside a bubble"], a: 2, e: "Stakeholder conflict arises because shoppers gain from cheap imports while local business owners fear giant foreign plants and activists may call for boycotts." }
      ]
    },
    location: {
      title: "Business location decisions",
      words: [["Bulk-reducing industry", "Manufacturing with heavier raw inputs than finished goods, locating near ports or materials."], ["Footloose business", "Firm untied to raw materials or footfall, needing mainly broadband and low rent."], ["Footfall", "Passing pedestrian shoppers on a high street who generate walk-in sales."], ["Clustering", "Rival businesses locating side by side so comparison shopping draws larger crowds."], ["Foreign Direct Investment (FDI)", "Foreign companies building or operating local plants, often lured by regional grants."], ["Cost-revenue trade-off", "Weighing prime-site sales revenue against lower out-of-town fixed rent costs."]],
      qs: [
        { q: "Which type of business is described as 'footloose' when making location decisions?", o: ["A bulk-reducing steelworks located beside a deep-water port near raw materials", "A firm untied to raw materials or walk-in footfall, needing mainly broadband and low rent", "A luxury watch boutique clustering next to rivals to attract comparison shoppers", "A city-centre hairdresser paying high rent to capture passing pedestrian footfall"], a: 1, e: "Footloose businesses, like a rural Welsh graphic-design barn, are untied to raw materials or passing shoppers and locate where broadband and rent suit." },
        { q: "A bakery compares Town Centre (£130,000 annual contribution; £54,000 rent) with Edge-of-Town (£108,000 contribution; £22,000 rent). Other fixed wages are £60,000 at both sites. Which site earns higher annual operating profit, and by how much?", o: ["Town Centre by £22,000", "Edge-of-Town by £32,000", "Town Centre by £10,000", "Edge-of-Town by £10,000"], a: 3, e: "Town Centre profit is £16,000 (£130k − £54k − £60k) versus £26,000 at Edge-of-Town (£108k − £22k − £60k), so Edge-of-Town is £10,000 higher." }
      ]
    },
    global: {
      title: "Globalisation & multinationals",
      words: [["Globalisation", "Growing integration of world economies through trade, capital flows, technology, and migration."], ["Multinational Corporation (MNC)", "Business producing or operating facilities in more than one country, not merely exporting."], ["Skills transfer", "MNCs training local workers, engineers, and suppliers in modern production and quality methods."], ["Economies of scale", "Lower unit costs from large-scale production that can squeeze smaller domestic workshops out."], ["Transfer pricing", "Shifting MNC profits to low-tax havens to avoid paying host-country tax."], ["Profit repatriation", "Sending an MNC subsidiary's after-tax profits back to headquarters in its home country."]],
      qs: [
        { q: "Why is Cornwall Cider Ltd NOT classified as a Multinational Corporation (MNC)?", o: ["It exports from a single UK orchard instead of operating facilities in more than one country", "It ships cider inside a free-trade bloc without paying customs import tariffs", "It employs fewer than 3,500 factory workers and pays standard local wages", "It retains all after-tax profits domestically instead of repatriating 80% abroad"], a: 0, e: "An MNC must produce or operate facilities in more than one country; selling overseas from one UK orchard makes Cornwall Cider an exporter." },
        { q: "An MNC subsidiary earns $50 million operating profit in a host country, pays 20% local corporation tax, and repatriates 75% of the remaining after-tax profit to headquarters. How much profit is repatriated?", o: ["$10 million", "$37.5 million", "$30 million", "$40 million"], a: 2, e: "After 20% host tax ($10m), after-tax profit is $40m, and 75% repatriated equals $30 million ($40m × 0.75)." }
      ]
    },
    exchange: {
      title: "Trade, protectionism & exchange rates",
      words: [["Tariff", "A customs tax on imported goods that raises prices and government tax revenue."], ["Quota", "A physical limit on maximum import volume allowed, raising zero government tax revenue."], ["Exchange rate", "The price of one currency expressed in terms of another currency."], ["SPICED (Appreciation)", "Strong Pound, Imports Cheaper, Exports Dearer when the home currency strengthens."], ["WPIDEC (Depreciation)", "Weak Pound, Imports Dearer, Exports Cheaper when the home currency weakens."], ["Price Elasticity of Demand (PED)", "Price-inelastic exports with few substitutes resist SPICED rises without losing many sales."]],
      qs: [
        { q: "What does the mnemonic SPICED stand for when a currency appreciates?", o: ["Strong Pound, Imports Costlier, Exports Discounted", "Weak Pound, Imports Dearer, Exports Cheaper", "Stable Pound, Imports Capped, Exports Duty-free", "Strong Pound, Imports Cheaper, Exports Dearer"], a: 3, e: "Currency appreciation follows SPICED (Strong Pound, Imports Cheaper, Exports Dearer), whereas currency depreciation follows WPIDEC." },
        { q: "A UK café imports espresso machines from Italy priced at €1,800 each. If £1 = €1.20 and there is a 10% import tariff, what is the total landed cost of one machine in £?", o: ["£1,650", "£1,500", "£2,376", "£1,980"], a: 0, e: "Convert € to £ by dividing (€1,800 ÷ 1.20 = £1,500), then add the 10% import tariff (£150) to get £1,650." }
      ]
    },
    policy: {
      title: "Government policy & interest rates",
      words: [["Fiscal policy", "Government use of taxation and public spending to influence businesses and the economy."], ["Monetary policy", "Central-bank control of interest rates, altering borrowing costs and saving rewards."], ["Direct taxes", "Taxes levied on incomes and profits, including income tax and corporation tax."], ["Indirect taxes", "Taxes added to spending on goods and services, like VAT, GST, and excise."], ["Disposable income", "Household pay left after income tax, squeezed further by higher variable mortgage costs."], ["Gearing", "A business's reliance on debt finance; debt-free firms pay zero loan interest."]],
      qs: [
        { q: "Which statement accurately distinguishes direct taxes from indirect taxes?", o: ["Income tax and corporation tax are direct taxes on incomes and profits, while VAT and GST are indirect spending taxes", "Corporation tax and VAT are indirect checkout taxes, while income tax is the only direct tax", "Direct taxes are set by central banks via interest rates, while indirect taxes fund public subsidies", "Income tax reduces retained company profit, while corporation tax directly reduces household disposable income"], a: 0, e: "Direct taxes (income tax, corporation tax) fall on incomes and profits, whereas indirect taxes (VAT, GST, excise) are added to spending on goods and services." },
        { q: "A small engineering firm has an £800,000 variable-rate bank loan. If the annual interest rate rises from 5% to 8.5%, by how much does its annual interest expense increase?", o: ["£40,000", "£68,000", "£28,000", "£24,000"], a: 2, e: "Annual interest rises from £40,000 (£800,000 × 5%) to £68,000 (£800,000 × 8.5%), an increase of £28,000." }
      ]
    },
    pestle: {
      title: "PESTLE, ethics & pressure groups",
      words: [["PESTLE", "External scan of Political, Economic, Social, Technological, Legal, and Environmental influences."], ["Consumer protection laws", "Rules requiring safe goods, accurate claims, and refund rights, building customer trust."], ["Competition law", "Legislation banning price-fixing cartels (rival collusion) and abuse of monopoly power."], ["Business ethics", "Voluntarily acting morally beyond minimum legal rules toward workers, communities, and nature."], ["Pressure group", "Activist non-profit influencing firms via consumer boycotts, direct-action protests, and government lobbying."], ["Greenwashing", "Making deceptive or exaggerated environmental claims without genuine supply-chain reform."]],
      qs: [
        { q: "What is meant by 'greenwashing' in business marketing?", o: ["Paying Fairtrade premiums and charging shoppers a higher ethical selling price", "Making faked or exaggerated eco-claims without genuine environmental supply-chain reform", "Lobbying governments to pass carbon-net-zero targets and plastic packaging taxes", "Installing EPOS inventory systems to cut stock waste and shorten product life cycles"], a: 1, e: "Greenwashing means faking or exaggerating environmental claims without genuine supply-chain reform, risking fines and fierce consumer backlash." },
        { q: "An environmental pressure group launches a viral consumer boycott. Which business is MOST vulnerable to losing sales?", o: ["An obscure B2B mining monopoly with no close substitutes", "A low-profile B2B component maker unknown to everyday shoppers", "A patented B2B industrial supplier whose clients lack alternatives", "A high-profile high-street coffee chain with rival cafés 20 metres away"], a: 3, e: "Pressure-group boycotts hit visible consumer brands with close substitutes (like coffee chains) far harder than obscure B2B monopolies." }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
