/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Job enlargement", "Adding extra same-level tasks like sweeping rather than enriching a job."], ["Sole trader", "An unincorporated business with no shares to issue to staff."], ["Delegation", "Passing tasks to staff without passing away the manager's responsibility."], ["People choices", "Staffing decisions driving labour productivity, turnover, unit costs, and profit margins."]],
      qs: [
        { q: "What key rule about delegation does Ms Ng state in the cold open?", o: ["Delegation shifts ultimate blame for mistakes onto the subordinate.", "Delegation never passes away the manager's responsibility.", "Delegation only applies to limited companies with shareholders.", "Delegation requires raising staff pay by at least 15%."], a: 1, e: "Delegation passes a task down, but ultimate responsibility always remains with the manager." },
        { q: "A sole-trader shop tells cashiers to sweep trolleys as 'enrichment' and offers them employee shares. Which two errors has the owner made?", o: ["Sweeping is job enrichment, and sole traders must only offer profit sharing.", "Sweeping lowers unit costs, and cashiers cannot accept tasks from managers.", "Sweeping is job enlargement rather than enrichment, and sole traders have no shares.", "Sweeping raises labour productivity, and sole traders must pay 15% extra wages."], a: 2, e: "Adding same-level chores like sweeping is job enlargement, and unincorporated sole traders have no shares to issue." }
      ]
    },
    theories: {
      title: "Taylor, Maslow & Herzberg",
      words: [["Labour productivity", "Output per worker; higher motivation lifts output and lowers unit labour costs."], ["Labour turnover", "Percentage of staff leaving yearly; high turnover inflates recruitment and training costs."], ["F.W. Taylor (1911)", "Money alone motivates; uses time-and-motion studies and differential piece-rate pay."], ["Maslow's Hierarchy (1943)", "Five-tier pyramid from Physiological to Self-actualisation; satisfied tiers stop motivating."], ["Hygiene factors", "Pay, conditions, policy, supervision, and security that only prevent dissatisfaction (Herzberg)."], ["Motivators", "Achievement, recognition, interesting work, responsibility, and promotion creating true satisfaction (Herzberg)."]],
      qs: [
        { q: "In Herzberg's Two-Factor Theory (1959), what happens when a firm improves hygiene factors like pay and working conditions?", o: ["They prevent job dissatisfaction but do not create genuine job satisfaction.", "They act as motivators that permanently drive extra discretionary effort.", "They move workers straight to Maslow's self-actualisation tier.", "They remove the need for recognition, responsibility, and promotion."], a: 0, e: "Herzberg's hygiene factors (pay, conditions, policy, supervision, security) only prevent dissatisfaction; motivators create true satisfaction." },
        { q: "Under F.W. Taylor's piece-rate system, a packer earns £1.50 per crate and packs 240 crates in a week. What is their weekly pay and key risk?", o: ["£160; workers slow down because hourly wages are fixed.", "£360; workers receive guaranteed pay even if machines break down.", "£390; workers focus too heavily on teamwork rather than speed.", "£360; workers may rush output and increase defects."], a: 3, e: "Piece-rate pay is 240 × £1.50 = £360, and rushing for more units risks higher defects as seen at StitchCo." }
      ]
    },
    financial: {
      title: "Financial rewards & pay maths",
      words: [["Time-rate wage", "Pay per hour worked; protects quality, often with overtime, but needs supervision."], ["Commission", "Percentage of sales revenue; drives sales and cuts fixed costs, risking misselling."], ["Performance-Related Pay (PRP)", "Bonuses paid for hitting agreed KPI targets, though unfair appraisals cause resentment."], ["Profit sharing", "Giving employees a percentage of company profits, as at John Lewis Partnership."], ["Share ownership", "Discounted company shares for staff loyalty; possible only for Ltds and PLCs."], ["Fringe benefits", "Non-cash perks like healthcare, company cars, or staff discounts alongside pay."]],
      qs: [
        { q: "Why must you never recommend employee share ownership for a Paper 1 sole trader or partnership?", o: ["Share ownership is a non-cash fringe benefit rather than financial remuneration.", "Sole traders are legally required to pay 100% sales commission instead.", "Unincorporated sole traders and partnerships have no shares to issue.", "Only businesses with more than 250 employees are allowed to issue shares."], a: 2, e: "Only incorporated Ltds and PLCs have shares; sole traders and partnerships have no shares to offer staff." },
        { q: "A warehouse operative works 38 standard hours at £10/hr plus 6 overtime hours at 1.5× the standard rate. What is his total weekly wage?", o: ["£440", "£470", "£500", "£660"], a: 1, e: "Standard pay is 38 × £10 = £380, and 6 overtime hours at £15/hr (1.5×) earn £90, totalling £470." }
      ]
    },
    nonfin: {
      title: "Non-financial motivation & redesign",
      words: [["Job rotation", "Switching between same-level tasks to cut boredom and build multi-skilled cover."], ["Job enlargement", "Adding horizontal tasks at the same skill tier; risks resentment over workload."], ["Job enrichment", "Adding vertical skill, autonomy, and authority (Herzberg), though upfront training is needed."], ["Empowerment", "Giving frontline staff autonomy to solve problems, like Ritz-Carlton's $2,000 guest rule."], ["Autonomous teamworking", "Self-managing teams or cell production, like Toyota cells, meeting Maslow's social need."]],
      qs: [
        { q: "How does true job enrichment differ from job enlargement?", o: ["Job enrichment adds vertical skill, autonomy, and authority, whereas enlargement adds same-level horizontal tasks.", "Job enrichment switches staff between stations every two hours, whereas enlargement raises basic pay.", "Job enrichment eliminates all training costs, whereas enlargement requires expensive qualifications.", "Job enrichment puts workers into Toyota cells, whereas enlargement gives managers $2,000 budgets."], a: 0, e: "Job enrichment (Step-Up) adds vertical responsibility and autonomy (Herzberg), while job enlargement (Stretch) adds same-level horizontal chores." },
        { q: "A dental clinic spends £400 each training 8 receptionists for job enrichment. Turnover falls by 3 staff, saving £2,500 per leaver in recruitment fees. What is the Year 1 net saving?", o: ["£3,200", "£7,500", "£10,700", "£4,300"], a: 3, e: "Training costs 8 × £400 = £3,200, while 3 fewer leavers save 3 × £2,500 = £7,500, leaving a £4,300 net saving." }
      ]
    },
    structure: {
      title: "Hierarchies, span & delegation",
      words: [["Chain of command", "Vertical line orders travel down; long chains slow decisions and distort messages."], ["Span of control", "Number of subordinates reporting directly to one manager, counting immediate links only."], ["Delayering", "Removing middle-management layers to flatten a hierarchy, cut salaries, and speed comms."], ["Tall structure", "Many hierarchy layers with a narrow span; close supervision but costly, slow comms."], ["Flat structure", "Few layers with a wide span; lean overheads and fast comms, risking burnout."], ["Delegation", "Passing task authority down to a subordinate while keeping ultimate responsibility."]],
      qs: [
        { q: "Which combination accurately describes a flat organisational structure?", o: ["Many layers of hierarchy, narrow span of control, and long chain of command.", "Few layers of hierarchy, wide span of control, and short chain of command.", "Few layers of hierarchy, narrow span of control, and high middle-management salaries.", "Many layers of hierarchy, wide span of control, and slow downward communication."], a: 1, e: "Layers and span move inversely: a flat structure has few layers, a wide span of control, and a short chain of command." },
        { q: "A retail chain has 1 CEO directly managing 3 Regional Directors, each directly managing 6 Store Managers, who each supervise 8 Sales Assistants. What is one Regional Director's span of control?", o: ["6", "3", "48", "54"], a: 0, e: "Span of control counts only direct subordinates immediately below a manager, so one Regional Director's span is 6 Store Managers." }
      ]
    },
    leadership: {
      title: "Centralisation, leadership & AJIM",
      words: [["Centralisation", "Keeping decisions at head office for brand consistency and purchasing economies of scale."], ["Decentralisation", "Delegating decisions to local branches for fast adaptation and manager empowerment."], ["Autocratic leadership", "One-way downward orders; effective in crises or unskilled teams, risking higher turnover."], ["Democratic leadership", "Two-way consultation and delegation; boosts esteem and decisions, though slower when urgent."], ["Laissez-faire leadership", "Setting goals and stepping back for skilled experts; drifts if KPIs are unclear."], ["AJIM evaluation", "Exam structure for 9/12 marks: Answer, Justify both sides, It depends, Most important."]],
      qs: [
        { q: "Which leadership style uses one-way downward orders and works best in urgent crises or with unskilled teams?", o: ["Democratic leadership", "Laissez-faire leadership", "Autocratic leadership", "Decentralised leadership"], a: 2, e: "Autocratic leaders give one-way downward orders, suiting emergencies or unskilled workers needing close control, though risking higher turnover." },
        { q: "A 10-store florist chain spends £2,000 per store monthly buying ribbons locally. Centralised bulk buying cuts the bill by 20%, but adds £1,100 monthly in courier fees. What is the net monthly saving?", o: ["£900", "£4,000", "£5,100", "£2,900"], a: 3, e: "Current spend is 10 × £2,000 = £20,000; a 20% discount saves £4,000, minus £1,100 courier fees equals £2,900." }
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
