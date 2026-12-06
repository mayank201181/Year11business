/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["People (HR)", "Often a firm's largest single operating expense and its greatest competitive edge."], ["Strand 2 (People in Business)", "Edexcel 4BS1 unit covering channels, barriers, contracts, recruitment, training, and employment law."], ["Stakeholder impact", "Internal HR and communication errors hurt employees, workplace safety, and external customer satisfaction."]],
      qs: [
        { q: "According to Margin, why are people so critical to a business's performance?", o: ["They are legally required to be paid more than suppliers", "They are often a firm's largest single operating expense and its greatest competitive edge", "They only affect multinational Paper 2 firms, not small Paper 1 businesses", "They eliminate the need for communication channels and employment contracts"], a: 1, e: "People are often a business's largest single operating expense and its greatest competitive edge." },
        { q: "A Paper 1 hotel manager sends a 2,400-word group email at 11:45 p.m. and cuts training to zero. Which set of consequences is most likely?", o: ["Higher check-in ratings because managers saved time sending one group message", "Lower operating costs with zero effect on staff morale or safety", "Operational safety mistakes, staff walkouts, and one-star customer reviews", "Faster promotion of breakfast chefs into senior reception roles"], a: 2, e: "Poor communication and HR choices trigger internal safety errors and walkouts plus external customer backlash." }
      ]
    },
    channels: {
      title: "Communication channels & feedback",
      words: [["Communication", "Sending a message from sender to receiver via a channel, confirmed by feedback."], ["Two-way feedback", "A reply from the receiver proving the message was understood accurately."], ["Internal vs external", "Internal stays inside the firm; external reaches customers, suppliers, banks, and tax authorities."], ["Downward, upward & horizontal", "Bosses to staff, staff to bosses, and across departments at the same level."], ["Formal vs the grapevine", "Official channels like board minutes versus informal corridor chatter that sparks fast rumours."], ["Communication medium", "Channel carrying a message (meetings, video, email, reports, noticeboards) matched to purpose."]],
      qs: [
        { q: "Which direction of internal communication involves staff sending safety hazards, grievances, or Kaizen ideas to managers?", o: ["Upward communication", "Downward communication", "Horizontal communication", "External communication"], a: 0, e: "Upward communication flows from frontline staff to bosses, carrying hazards, grievances, and Kaizen ideas." },
        { q: "A manager must hold sensitive redundancy talks with receptionists and share a shift rota with kitchen staff who have no desk computers. Which pair of channels fits best?", o: ["A midnight group email for both messages to create one written trail", "Social media for the kitchen rota and the informal grapevine for redundancies", "A formal board report for the rota and a public noticeboard for redundancies", "Private one-to-one face-to-face meetings for redundancies and a clear noticeboard for the kitchen rota"], a: 3, e: "Sensitive redundancies need empathetic private face-to-face meetings, while noticeboards reach deskless kitchen staff clearly." }
      ]
    },
    barriers: {
      title: "Barriers & how to break them",
      words: [["Barrier to communication", "Anything that blocks, delays, or distorts a message between sender and receiver."], ["Technical jargon", "Specialist terminology or acronyms non-specialists cannot decode; fixed using plain language."], ["Chain of command", "Line of authority orders pass down; long chains in tall hierarchies distort messages."], ["Delayering", "Removing middle management layers to shorten the chain of command and boost clarity."], ["Information overload", "Excessive daily messages hiding urgent alerts; fixed by dedicated channels and brief huddles."], ["Time-zone & language barriers", "Global gaps fixed via plain-English handbooks, recorded video handovers, and multilingual safety signs."]],
      qs: [
        { q: "What is delayering, and how does it improve communication in a tall hierarchy?", o: ["Adding extra management layers so every order is checked twice", "Removing middle management layers to shorten the chain of command and improve clarity", "Replacing written checklists with verbal briefings during noisy factory shifts", "Sending 120 daily emails so every employee receives full company updates"], a: 1, e: "Delayering cuts middle layers, shortening the chain of command so fewer handoffs distort the message." },
        { q: "An IT director emails 60 delivery drivers: 'Ensure OAuth2 MFA tokens are re-provisioned on MDM endpoints prior to 08:00 UTC rollover,' stranding 1,400 parcels. Which barrier and fix best diagnose this?", o: ["Time-zone distance; fixed by moving drivers into one time zone", "Excessively tall hierarchy; fixed by delayering the parcel depot", "Information overload; fixed by banning all backup SMS messages", "Technical jargon; fixed by plain-language instructions verified with two-way feedback"], a: 3, e: "Specialist IT acronyms caused a technical jargon barrier, solved by plain-language steps and feedback." }
      ]
    },
    recruit: {
      title: "Contracts, recruitment & selection",
      words: [["Zero-hours vs part-time", "Part-time guarantees fixed weekly hours; zero-hours guarantees zero minimum hours, risking turnover."], ["Job Description", "Document outlining the role: job title, duties, hours, pay, location, and line manager."], ["Person Specification", "Document listing essential and desirable candidate qualifications, experience, and skills used for shortlisting."], ["Aptitude vs psychometric tests", "Aptitude tests assess practical job skills; psychometric tests measure personality and attitude."], ["Internal recruitment", "Promoting existing staff: cheaper, faster, but no fresh ideas and a knock-on vacancy."], ["External recruitment", "Hiring outsiders: wider talent pool and fresh skills, but costly fees and culture clash."]],
      qs: [
        { q: "Which recruitment document states whether an applicant needs an accounting degree and 3 years of Excel experience, and is used for shortlisting?", o: ["Person Specification", "Job Description", "Zero-hours contract", "Reference check"], a: 0, e: "The Person Specification lists essential and desirable qualifications, experience, and skills, and guides shortlisting." },
        { q: "Apex Dental Ltd can hire a £40,000 Practice Manager externally (18% agency fee, £900 ads, and 5 settling-in days at £160/day) or promote internally (£1,400 to backfill the receptionist). How much does internal promotion save, and what drawback remains?", o: ["Saves £7,200, while bringing fresh outside skills from rival practices", "Saves £7,500, but brings no fresh outside ideas and creates a knock-on vacancy", "Saves £8,900, because internal promotions never involve backfill costs", "Saves £6,700, while eliminating all risk of resentment among rejected staff"], a: 1, e: "External costs £8,900 (£7,200 + £900 + £800) versus £1,400 internally (saving £7,500), yet adds no fresh ideas and leaves a knock-on vacancy." }
      ]
    },
    training: {
      title: "Induction, on & off-the-job training",
      words: [["Induction training", "Initial orientation for new starters (tour, safety rules, logins, introductions) cutting early turnover."], ["On-the-job training", "Workstation learning (shadowing, mentoring): cheap with output, but slows mentors and copies bad habits."], ["Off-the-job training", "External courses or simulators: specialist skills, but high fees, lost output, and poaching risk."], ["Poaching risk", "Risk that rival firms hire newly qualified staff after the employer funded external training."], ["Labour productivity", "Output per worker (Total Output divided by Workers); higher productivity lowers unit labour costs."]],
      qs: [
        { q: "Which pair correctly identifies two key drawbacks of on-the-job training?", o: ["High external tuition fees and zero workplace output during training days", "Poaching risk from external qualifications and travel costs for delegates", "Slowing the experienced mentor's output and passing on bad habits", "Only being suitable for Day-1 fire-safety orientation of brand-new starters"], a: 2, e: "On-the-job shadowing is cheap and produces output, but slows down the mentor and risks copying bad habits." },
        { q: "Garage owner Ben needs three existing mechanics to learn high-voltage EV diagnostics that nobody in his garage knows. Which training method fits best and why?", o: ["Off-the-job training, because high-voltage EV skills are unavailable in-house and safety risk is high", "Induction training, because induction teaches existing workers how to use new machines", "On-the-job shadowing, because existing mechanics can teach each other cheaply at the bench", "No training, because paying £4,500 guarantees rival garages will poach the mechanics"], a: 0, e: "Off-the-job training fits high-safety specialist skills unavailable in-house, whereas induction is only for brand-new starters." }
      ]
    },
    law: {
      title: "Employment law & HR calculations",
      words: [["Equal Opportunities Laws", "Ban discrimination (gender, race, disability, age, religion, sexual orientation), widening talent and avoiding tribunals."], ["Unfair Dismissal Laws", "Prevent employers sacking workers arbitrarily without fair disciplinary warnings or proper redundancy procedures."], ["Health & Safety Legislation", "Requires PPE, risk assessments, machine guards, and training, cutting injuries, sick pay, and fines."], ["National Minimum Wage", "Legal hourly pay floor; raises wage bills unless productivity rises, while boosting morale."], ["Labour Turnover (%)", "(Staff Leaving divided by Average Staff) times 100; measures the rate workers leave."], ["AJIM evaluation", "Answer, Justify in AO2 role context, It depends on, and Most important factor."]],
      qs: [
        { q: "What is the correct formula for calculating Labour Turnover (%)?", o: ["(Average Staff ÷ Staff Leaving) × 100", "(Staff Staying ÷ Staff Leaving) × 100", "(Total Output ÷ Average Staff) × 100", "(Staff Leaving ÷ Average Staff) × 100"], a: 3, e: "Labour Turnover (%) equals (Staff Leaving divided by Average Staff) multiplied by 100." },
        { q: "SunnySide Café Ltd employs 12 baristas working 20 hours/week for 50 weeks when the National Minimum Wage rises by £1.00/hr (£10.50 to £11.50). If £1,800 of training lifts weekly contribution by £340 across 50 weeks, what happens to annual profit?", o: ["Annual profit falls by £12,000", "Annual profit rises by £15,200", "Annual profit rises by £3,200", "Annual profit rises by £5,000"], a: 2, e: "Wages rise £12,000 (12 × 20 × 50 × £1), while net training gain is £15,200 (£17,000 − £1,800), lifting profit by £3,200." }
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
