/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Paper 1 vs Paper 2", "Paper 1 covers firms under 50 staff; Paper 2 covers firms over 250."], ["4BS1 diagnostic clues", "Circle business size and legal ownership first; they govern every exam answer."], ["Unlimited liability", "Unpaid business debts can be recovered from the owner's personal savings and assets."], ["Cash flow", "Available cash to pay bills; ignoring it while chasing profit risks closure."]],
      qs: [
        { q: "In Edexcel IGCSE Business 4BS1, what employee size boundary separates Paper 1 from Paper 2 case studies?", o: ["Paper 1 is under 10 staff; Paper 2 is over 100 staff", "Paper 1 is under 50 staff; Paper 2 is over 250 staff", "Paper 1 is under 25 staff; Paper 2 is over 50 staff", "Paper 1 is under 250 staff; Paper 2 is over 1,000 staff"], a: 1, e: "Ms Ng highlights the 4BS1 size clue: Paper 1 examines small firms with fewer than 50 staff, while Paper 2 examines large firms with more than 250 staff." },
        { q: "A 4-person iced-matcha stall operates with unlimited liability and cannot pay its unpaid debts. What is the direct consequence for the owner?", o: ["The owner's personal savings can be used to pay the unpaid business debts", "The stall automatically floats as a PLC to raise money for the bills", "Customers must pay higher drink prices to cover the stall's unpaid debts", "The owner loses nothing personally because Paper 1 firms have fewer than 50 staff"], a: 0, e: "As Ms Ng warns Kai, unlimited liability means unpaid business debts put the owner's personal savings at risk." }
      ]
    },
    objectives: {
      title: "Objectives & SMART targets",
      words: [["Business objectives", "Stated, measurable targets a business works towards and measures success against."], ["Financial objectives", "Money targets: survival, profit maximisation, sales growth, market share and financial security."], ["Non-financial objectives", "Social and ethical aims, personal satisfaction and challenge, plus independence and control."], ["SMART targets", "Objectives that are Specific, Measurable, Achievable, Relevant and Time-bound."], ["Market share", "A firm's sales as a percentage of total market sales."], ["Dividends", "Share of company profits paid out to shareholders."]],
      qs: [
        { q: "Which of the following is a non-financial business objective?", o: ["Profit maximisation", "Financial security", "Increased market share", "Independence and control"], a: 3, e: "Non-financial objectives include independence and control, personal satisfaction and challenge, and social and ethical aims, while profit maximisation, financial security and market share are financial objectives." },
        { q: "A local cycling retailer records annual sales of £360,000 in a regional bicycle market worth £2,400,000. What is its market share?", o: ["1.5%", "6.7%", "15%", "24%"], a: 2, e: "Market share equals (firm sales ÷ total market sales) × 100, so (£360,000 ÷ £2,400,000) × 100 = 15%." }
      ]
    },
    stakeholders: {
      title: "Stakeholders & conflicts",
      words: [["Stakeholder", "Anyone with a direct interest in and affected by a business's decisions."], ["Shareholder", "An owner of company shares; every shareholder is a stakeholder, not vice versa."], ["Internal stakeholders", "Groups inside the business: owners, managers and employees."], ["External stakeholders", "Groups outside the business: customers, suppliers, banks, local community and government."], ["Stakeholder conflict", "Short-run clash where one business decision benefits some stakeholders while harming others."], ["Long-run alignment", "When short-run trade-offs, like fair pay, later boost service and shareholder profit."]],
      qs: [
        { q: "Which list contains ONLY internal stakeholders of a business?", o: ["Owners, managers and employees", "Owners, managers and customers", "Employees, suppliers and banks", "Shareholders, government and local community"], a: 0, e: "Internal stakeholders sit inside the business—owners, managers and employees—while customers, suppliers, banks, local community and government are external stakeholders." },
        { q: "A 20-worker engineering firm has a £600,000 annual wage bill and £150,000 operating profit. If staff receive a 5% pay rise with revenue unchanged, what is the new short-run operating profit?", o: ["£142,500", "£120,000", "£180,000", "£90,000"], a: 1, e: "A 5% rise on the £600,000 wage bill adds £30,000 in costs, cutting short-run operating profit from £150,000 to £120,000." }
      ]
    },
    ownership: {
      title: "Ownership & limited liability",
      words: [["Limited liability", "Shareholders lose at most their share investment; personal assets cannot pay corporate debts."], ["Incorporated business", "Company with a separate legal identity from owners, giving limited liability and continuity."], ["Deed of Partnership", "Legal agreement fixing partner capital, duties, exits and profit-sharing ratios."], ["Private Limited Company (Ltd)", "Incorporated firm whose shares sell privately with board approval, preserving owner control."], ["Public Limited Company (PLC)", "Incorporated firm trading shares publicly on a stock exchange; faces takeover risk."], ["Divorce between ownership and control", "In a PLC, shareholders own the firm while salaried directors control daily strategy."]],
      qs: [
        { q: "What does limited liability mean for shareholders in an incorporated company such as an Ltd or PLC?", o: ["The company does not have to repay its debts if it makes a loss", "Shareholders can sell shares publicly on a stock exchange without board approval", "Shareholders can lose at most the amount invested in shares, protecting their personal assets", "Shareholders automatically split all company profits equally regardless of shares held"], a: 2, e: "An incorporated company still owes its corporate debts, while limited liability caps each shareholder's personal loss at the capital they invested in shares." },
        { q: "Two partners share profits in the ratio 3 : 1 under a Deed of Partnership. If annual profit is £96,000, how much does the senior partner (3 parts) receive?", o: ["£24,000", "£32,000", "£48,000", "£72,000"], a: 3, e: "Total ratio parts = 3 + 1 = 4, so one part is £96,000 ÷ 4 = £24,000, giving the senior partner 3 × £24,000 = £72,000." }
      ]
    },
    models: {
      title: "Franchises, social & public",
      words: [["Franchisor", "Established brand owner granting a franchise licence in return for fees and royalties."], ["Franchisee", "Entrepreneur paying upfront fees and revenue royalties to run a branded outlet."], ["Joint venture", "Two independent firms forming a shared entity to pool expertise, capital and risk."], ["Social enterprise", "Commercial trading business reinvesting most surpluses into a social or environmental mission."], ["Public corporation", "Government-owned organisation in the public sector focused on universal public service."], ["Privatisation", "Selling state-owned public corporations to private buyers for investment, risking rural service cuts."]],
      qs: [
        { q: "Which statement accurately describes a social enterprise such as Divine Chocolate?", o: ["It is a non-trading charity funded solely by public donations and volunteers", "It is a government-owned public corporation funded by taxpayers for public service", "It trades commercially and reinvests most surpluses into a social or environmental mission", "It is a Public Limited Company (PLC) required to maximise short-term shareholder dividends"], a: 2, e: "Unlike a charity living on donations, a social enterprise like Divine Chocolate trades commercially and reinvests most surpluses into a social or environmental mission." },
        { q: "A bakery franchisee earns £250,000 in annual revenue, pays a 6% revenue royalty to the franchisor, and has £195,000 in other operating costs. What is her annual operating profit?", o: ["£40,000", "£43,300", "£51,700", "£55,000"], a: 0, e: "Royalties are charged on revenue rather than profit, so 6% of £250,000 is £15,000; £250,000 minus £195,000 local costs and £15,000 royalty leaves £40,000." }
      ]
    },
    sectors: {
      title: "Sectors, size, failure & AJIM",
      words: [["Primary, secondary & tertiary", "Primary extracts raw materials; secondary manufactures goods; tertiary provides services."], ["De-industrialisation", "Decline in manufacturing share as tertiary services reach 75%+ of developed economies."], ["Business size measures", "Valid: employees, revenue, capital employed and market share; never profit alone."], ["Cash-flow insolvency", "Running out of liquid cash to pay due bills despite holding profitable orders."], ["Under-capitalisation", "Starting with too little finance to survive slow early months or shocks."], ["AJIM structure", "Answer, Justify both sides in context, It depends on, Most important factor."]],
      qs: [
        { q: "Which metric is NOT a valid way to measure business size in Edexcel 4BS1?", o: ["Number of employees", "Capital employed", "Market share", "Profit"], a: 3, e: "Valid size measures are employees, revenue, capital employed and market share; profit reflects efficiency or market conditions rather than business scale." },
        { q: "An island economy employs 500,000 workers: 45,000 in primary industries, 80,000 in secondary manufacturing, and the rest in tertiary services. What percentage of the workforce is in the tertiary sector?", o: ["25%", "75%", "84%", "91%"], a: 1, e: "Tertiary workers equal 500,000 − 45,000 − 80,000 = 375,000, and (375,000 ÷ 500,000) × 100 = 75%." }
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
