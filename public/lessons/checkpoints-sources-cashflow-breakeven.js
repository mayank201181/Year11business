/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Liquidity", "Cash readily available in the bank or till to pay immediate bills."], ["Cash vs profit", "Profit is booked when orders are invoiced; cash is money received now."], ["Collateral", "Asset security demanded by a bank to back a business loan."], ["Dilution of control", "Loss of ownership share and decision-making power when selling business shares."]],
      qs: [
        { q: "In the cold open, what does liquidity mean for Kai's business?", o: ["The total accounting profit booked on a catering order", "Cash readily available in the bank or till to pay immediate bills", "The asset security a bank demands before approving a loan", "The reduction in ownership control caused by issuing shares"], a: 1, e: "Liquidity is liquid cash ready right now to pay immediate bills such as wages and suppliers." },
        { q: "A caterer books £18,000 profit on an order with 60-day payment terms, yet has £0 in the till when Friday wages are due. What is its immediate financial problem?", o: ["Zero profit, because credit sales do not count toward profit until cash arrives", "Dilution of control, because unpaid suppliers automatically receive shares in the business", "A liquidity shortage, because booked profit is not cash ready to pay today's bills", "A collateral surplus, because the bank converts unpaid invoices into loan security"], a: 2, e: "Booked profit on 60-day credit orders does not provide immediate cash, leaving liquidity too low to pay wages." }
      ]
    },
    finance: {
      title: "Internal & external sources of finance",
      words: [["Capital vs revenue expenditure", "Capital buys fixed assets lasting over one year; revenue covers short-term running costs."], ["Internal sources (PROS)", "Retained profit, sale of surplus assets, and owner's personal savings; zero interest."], ["Bank overdraft", "Short-term negative bank limit with high variable interest, repayable on demand."], ["Debt factoring", "Selling unpaid customer invoices for 85–90% immediate cash; the factor charges a fee."], ["Share capital (equity)", "Permanent finance; sole traders issue none, Ltds sell privately, only PLCs float publicly."], ["Hire purchase vs leasing", "Hire purchase transfers ownership after final payment; leasing rents assets with maintenance included."]],
      qs: [
        { q: "Which type of business is legally allowed to float shares publicly on a Stock Exchange?", o: ["Only a Public Limited Company (PLC)", "Both Private Limited Companies (Ltd) and Public Limited Companies (PLC)", "Any profitable business, including sole traders and partnerships", "Only sole traders funding long-term capital expenditure"], a: 0, e: "Sole traders cannot issue shares and Ltds only sell shares privately; only PLCs can float shares publicly." },
        { q: "A café buys an £8,000 espresso machine on Hire Purchase with a 20% deposit plus 24 monthly instalments of £310. What is the total Hire Purchase cost?", o: ["£7,440", "£8,000", "£9,600", "£9,040"], a: 3, e: "The 20% deposit (£1,600) plus 24 monthly instalments (£7,440) gives a total Hire Purchase cost of £9,040." }
      ]
    },
    cashflow: {
      title: "Cash vs profit & cash-flow forecasts",
      words: [["Insolvency", "Being unable to pay debts and immediate bills when they fall due."], ["Net cash flow", "Total cash inflows minus total cash outflows for a given period."], ["Closing balance", "Opening balance plus net cash flow; becomes the next month's opening balance."], ["Bracketed figures ( )", "Negative cash-flow figures or overdrawn balances; for example, (1,800) means minus £1,800."], ["Overtrading", "Expanding sales too quickly without enough liquid cash to fund working capital."]],
      qs: [
        { q: "In an Edexcel cash-flow forecast, what do brackets around a figure such as (1,800) mean?", o: ["A positive cash surplus of £1,800 carried into reserves", "An estimated figure that should be excluded from the closing balance", "A negative figure of −£1,800, showing a cash deficit or overdrawn balance", "A credit sale of £1,800 that has already been paid into the bank"], a: 2, e: "In Edexcel cash-flow tables, brackets always indicate a negative figure, so (1,800) equals −£1,800." },
        { q: "A florist has a February Opening Balance of (£900), Cash Inflows of £7,400, and Cash Outflows of £5,800. What is February's Closing Balance?", o: ["£2,500", "£700", "£1,600", "(£700)"], a: 1, e: "Net Cash Flow is £7,400 − £5,800 = +£1,600, so Closing Balance is −£900 + £1,600 = £700." }
      ]
    },
    costs: {
      title: "Fixed, variable, total costs & revenue",
      words: [["Fixed costs (FC)", "Overheads that stay constant with output in the short run, e.g. rent."], ["Variable costs (VC)", "Costs varying directly with output: variable cost per unit multiplied by output."], ["Semi-variable costs", "Costs combining a fixed standing charge with a variable usage rate, like electricity."], ["Total costs (TC)", "Fixed costs plus total variable costs; starts at £FC at zero output."], ["Average unit cost", "Total costs divided by output; falls as higher output spreads fixed costs."], ["Total revenue (TR)", "Selling price multiplied by quantity sold (turnover), before deducting any business costs."]],
      qs: [
        { q: "On a cost graph, where does the Total Cost (TC) line start when output is zero?", o: ["At £0 on the origin, alongside the Variable Cost line", "At the level of Total Revenue for the first unit sold", "At the level of Variable Cost per unit on the vertical axis", "At the level of Fixed Costs (£FC) on the vertical axis"], a: 3, e: "At zero output, Variable Costs are £0 but Fixed Costs must still be paid, so TC starts at £FC." },
        { q: "A skateboard maker has monthly Fixed Costs of £4,200, Variable Cost of £18 per board, and sells 500 boards at £35 each. What is its monthly profit?", o: ["£4,300", "£8,500", "£13,200", "£17,500"], a: 0, e: "Total Revenue is £17,500 (500 × £35) and Total Costs are £13,200 (£4,200 + £9,000), leaving £4,300 profit." }
      ]
    },
    breakeven: {
      title: "Contribution & break-even output",
      words: [["Contribution per unit", "Selling price minus variable cost per unit; pays fixed costs, then becomes profit."], ["Break-even point", "Output level where total revenue equals total costs, giving £0 profit."], ["Break-even output", "Fixed costs divided by contribution per unit; round fractional units up."], ["Break-even revenue", "Break-even output multiplied by selling price, giving total sales at break-even."], ["Target-profit output", "Fixed costs plus target profit, all divided by contribution per unit."]],
      qs: [
        { q: "What is the correct formula for calculating Break-Even Output in units?", o: ["Fixed Costs ÷ Selling Price", "Fixed Costs ÷ (Selling Price − Variable Cost per unit)", "(Fixed Costs + Variable Cost per unit) ÷ Selling Price", "Total Revenue ÷ Fixed Costs"], a: 1, e: "Break-Even Output equals Fixed Costs divided by Contribution per unit (Selling Price minus Variable Cost per unit)." },
        { q: "A tote-bag studio has monthly Fixed Costs of £4,800, Variable Cost of £4 per bag, and a Selling Price of £12. What is its break-even output?", o: ["400 bags", "300 bags", "1,200 bags", "600 bags"], a: 3, e: "Contribution per bag is £12 − £4 = £8, so Break-Even Output is £4,800 ÷ £8 = 600 bags." }
      ]
    },
    charts: {
      title: "Break-even charts & margin of safety",
      words: [["Margin of safety", "Actual or forecast output minus break-even output; buffer before losses begin."], ["Break-even chart", "Graph where Total Revenue and Total Cost intersect at the break-even point."], ["Profit & loss wedges", "Region left of break-even shows loss; region right of break-even shows profit."], ["Chart line shifts", "Higher price lowers break-even; higher fixed or variable costs raise break-even."], ["Break-even limitations (AO4)", "Assumes all output is sold, linear costs and prices, single product, and static forecasts."]],
      qs: [
        { q: "On a break-even chart, what happens to the Total Cost (TC) line and Break-Even Point if Fixed Costs rise?", o: ["TC shifts parallel upwards and the Break-Even Point rises", "TC pivots downwards from the origin and the Break-Even Point falls", "TC stays unchanged while the Total Revenue line shifts downwards", "TC pivots steeper from the same intercept and the Break-Even Point falls"], a: 0, e: "Higher Fixed Costs shift both FC and TC parallel upwards, pushing the Break-Even Point right (higher)." },
        { q: "A ceramic planter maker has monthly Fixed Costs of £5,400, Variable Cost of £6 per planter, a Selling Price of £15, and sells 780 planters in May. What is its Margin of Safety?", o: ["600 planters", "420 planters", "180 planters", "360 planters"], a: 2, e: "Contribution is £9 (£15 − £6), giving a 600-planter break-even and a Margin of Safety of 780 − 600 = 180 planters." }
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
