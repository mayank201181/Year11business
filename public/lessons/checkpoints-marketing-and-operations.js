/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Marketing", "Identifies, anticipates, and satisfies customer needs profitably."], ["Operations", "Turns inputs into quality goods and services at a competitive unit cost."], ["Paper 1 vs Paper 2", "Paper 1 tests SMEs under 50 staff; Paper 2 tests PLCs over 250."], ["Marketing–Operations alignment", "Marketing positioning must match the production method, quality, and unit cost."]],
      qs: [
        { q: "According to Ms Ng, what is the core role of Operations in a business?", o: ["Identifying customer wants and setting promotional campaigns", "Turning inputs into quality goods and services at a competitive unit cost", "Calculating total revenue after cutting product prices", "Surveying commuters to discover new product ideas"], a: 1, e: "Operations transforms inputs into quality goods and services at a competitive unit cost, while Marketing satisfies customer needs profitably." },
        { q: "Kai wants to launch a £900 luxury solar-heated umbrella using BOGOF bargain-bin flyers and a cheap mass-assembly line. Why does Ms Ng stop his plan?", o: ["Luxury products can only be sold by Paper 2 PLCs with over 250 staff", "Operations should always ignore unit cost when making premium goods", "A luxury product positioning clashes with cheap mass assembly and bargain-bin promotion", "Total cost always falls when a business switches to a mass-assembly line"], a: 2, e: "Marketing and Operations must align: cheap mass assembly and bargain-bin BOGOF flyers destroy a £900 luxury product image." }
      ]
    },
    research: {
      title: "Research, sampling & segmentation",
      words: [["Market vs Product orientation", "Market-orientated researches customer wants first; product-orientated invents first with higher flop risk."], ["Primary vs Secondary research", "Primary gathers new tailored field data; secondary uses cheaper existing desk data."], ["Quantitative vs Qualitative data", "Quantitative records numerical stats; qualitative gathers opinions and motivations explaining why."], ["Sampling bias", "An unrepresentative sample skews research findings by excluding key customer groups."], ["Mass vs Niche market", "Mass targets high volume with fierce rivalry; niche targets small segments at premium prices."], ["Market segmentation", "Dividing buyers by demographic, geographic, income, and behavioural or lifestyle bases."]],
      qs: [
        { q: "Which of the following is an example of Secondary (desk) market research?", o: ["Checking a rival company's published website and a Mintel industry report", "Interviewing 40 commuters outside Brighton station about umbrella faults", "Running a small focus group to ask why packaging feels plasticky", "Polling 250 dog owners directly about their kibble preferences"], a: 0, e: "Secondary (desk) research uses existing data collected by others — including Mintel reports, Met Office data, and rival websites." },
        { q: "A fitness app surveys 400 gym-goers. 55% use a smartwatch, and 30% of those smartwatch users would subscribe at £9.99/month. How many respondents would subscribe?", o: ["100 respondents", "120 respondents", "220 respondents", "66 respondents"], a: 3, e: "First find smartwatch users: 55% of 400 = 220; then 30% of 220 = 66 respondents." }
      ]
    },
    ped: {
      title: "Market share, dynamics & PED",
      words: [["Market share (%)", "(Firm's Sales ÷ Total Market Sales) × 100; measures a firm's market slice."], ["Dynamic market", "A market where consumer tastes, technology, and competition constantly change."], ["Price Elasticity of Demand (PED)", "% Change in Quantity Demanded ÷ % Change in Price."], ["Price inelastic demand", "|PED| < 1 with few substitutes; raising price increases Total Revenue."], ["Price elastic demand", "|PED| > 1 with many substitutes; cutting price increases Total Revenue."]],
      qs: [
        { q: "When demand for a product is price inelastic (|PED| < 1), what happens to Total Revenue if the firm raises its price?", o: ["Total Revenue falls sharply because buyers switch to close substitutes", "Total Revenue stays unchanged because quantity demanded never moves", "Total Revenue rises because the percentage drop in quantity is smaller than the price rise", "Total Revenue rises only if Total Variable Costs also increase"], a: 2, e: "With price inelastic demand (|PED| < 1), quantity falls by a smaller percentage than price rises, so Total Revenue moves IN-step with price and increases." },
        { q: "A bakery raises its sourdough loaf price by 20% and quantity demanded falls by 8%. What is the magnitude of PED (|PED|) and what type of demand is this?", o: ["|PED| = 2.5 — price elastic", "|PED| = 0.4 — price inelastic", "|PED| = 0.4 — price elastic", "|PED| = 12.0 — price inelastic"], a: 1, e: "|PED| = 8% ÷ 20% = 0.4; since 0.4 < 1, demand is price inelastic and the price rise increases Total Revenue." }
      ]
    },
    fourps: {
      title: "4Ps, Boston Matrix & life cycle",
      words: [["4Ps Marketing Mix", "Product, Price, Place, and Promotion, which must align with the target brand image."], ["Product Life Cycle & Extension", "Development, Introduction, Growth, Maturity, Decline; extension strategies launch at Maturity to prevent Decline."], ["Boston Matrix", "Classifies products by Market Share and Market Growth: Stars, Cash Cows, Question Marks, Dogs."], ["Skimming vs Penetration pricing", "Skimming launches high on unique tech; penetration launches low to win mass share."], ["Cost-Plus pricing", "Adding a fixed percentage markup onto total unit cost to set selling price."], ["ATL vs BTL promotion", "ATL uses paid mass media like TV; BTL uses targeted offers, PR, and influencers."]],
      qs: [
        { q: "In the Boston Matrix, which quadrant has high market share in a low-growth mature market and generates net cash to fund other products?", o: ["Star", "Question Mark", "Dog", "Cash Cow"], a: 3, e: "Cash Cows have high market share in low-growth mature markets, generating surplus net cash to fund Stars and Question Marks." },
        { q: "A desk lamp has a total unit cost of £16.00 and the business uses cost-plus pricing with a 35% markup. What is the selling price?", o: ["£21.60", "£19.50", "£5.60", "£22.40"], a: 0, e: "A 35% markup on £16.00 is £5.60 (0.35 × £16.00), giving a selling price of £16.00 + £5.60 = £21.60." }
      ]
    },
    operations: {
      title: "Job, batch, flow & lean JIT",
      words: [["Job, Batch & Flow production", "Job makes bespoke one-offs; Batch makes reset groups; Flow runs continuous low-cost lines."], ["Capital- vs Labour-intensive", "Capital-intensive relies on machinery for scale; labour-intensive relies on skilled human staff."], ["Labour productivity", "Total Output ÷ Number of Workers; higher productivity lowers labour cost per unit."], ["Lean production & Kaizen", "Eliminating waste of time, defects, and stock via daily shop-floor worker suggestions (Kaizen)."], ["Cell production", "Organising assembly into small multi-skilled teams responsible for complete sub-units."], ["Just-in-Time (JIT) vs Buffer stock", "JIT delivers parts right as needed, cutting storage costs; buffer stock cushions delays."]],
      qs: [
        { q: "What is a major drawback of relying on pure Just-in-Time (JIT) stock management?", o: ["It requires renting huge warehouses to hold emergency buffer stock", "A supplier or port delay halts production immediately, and small orders lose bulk discounts", "It prevents shop-floor workers from making Kaizen suggestions", "It forces a factory to switch from Flow production to Job production"], a: 1, e: "Pure JIT holds zero safety cushion, so a supply delay halts the line and frequent small deliveries sacrifice bulk-buying discounts." },
        { q: "A bicycle workshop employs 25 technicians who build 300 bicycles per month. What is its monthly labour productivity?", o: ["300 bicycles per worker", "15 bicycles per worker", "12 bicycles per worker", "7,500 bicycles per worker"], a: 2, e: "Labour Productivity = Total Output ÷ Number of Workers = 300 ÷ 25 = 12 bicycles per worker per month." }
      ]
    },
    scale: {
      title: "Scale economies & quality (TQM)",
      words: [["Average Unit Cost", "Total Cost ÷ Output; falls under economies of scale and rises under diseconomies."], ["Internal vs External economies", "Internal economies come from firm growth (6 types); external come from industry clusters."], ["Diseconomies of scale", "Average unit cost rises past optimal scale from communication, coordination, and alienation issues."], ["Quality Control (QC)", "Inspecting finished samples at the end of production, after faulty goods wasted materials."], ["Quality Assurance (QA) & TQM", "Self-checking at every stage and a whole-firm zero-defect culture requiring staff training."], ["AJIM & Outline rule", "Outline reserves 1 mark for AO2 context; AJIM structures 9- and 12-mark answers."]],
      qs: [
        { q: "What is the exact Grade-9 definition of diseconomies of scale?", o: ["Average cost per unit rises as output expands past optimal scale due to communication, coordination, and worker alienation issues", "Total cost rises whenever a business increases its weekly output", "A business fails to inspect finished products at the end of the production line", "Suppliers refuse to offer bulk-buying discounts to small Paper 1 sole traders"], a: 0, e: "Total costs always rise with output; diseconomies of scale specifically mean average cost per unit (Total Cost ÷ Output) rises due to the 3 C's." },
        { q: "A pottery studio has Fixed Costs of £9,000 and Variable Costs of £15,000 when producing 1,200 bowls. What is its Average Unit Cost per bowl?", o: ["£7.50", "£12.50", "£24,000", "£20.00"], a: 3, e: "Total Cost = £9,000 + £15,000 = £24,000, so Average Unit Cost = £24,000 ÷ 1,200 = £20.00 per bowl." }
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
