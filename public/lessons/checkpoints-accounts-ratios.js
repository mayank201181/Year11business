/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Statement of Comprehensive Income", "Statutory account acting like a 12-month video tracking a firm's trading performance."], ["Statement of Financial Position", "Statutory account acting like a single-date photograph of assets, liabilities, and equity."], ["Financial ratios", "Relative measures comparing profit to business scale, because raw pound figures mislead."], ["Stakeholders", "Users like banks and investors who examine statutory accounts to judge financial health."]],
      qs: [
        { q: "How does the Statement of Financial Position differ in time frame from the Statement of Comprehensive Income?", o: ["It is a single-date photograph, whereas the Statement of Comprehensive Income covers a 12-month period.", "It tracks 12 months of trading, whereas the Statement of Comprehensive Income is a single-date snapshot.", "Both statements are single-date snapshots taken only on 31 December each year.", "It records only monthly bank loans, whereas the Statement of Comprehensive Income covers five years."], a: 0, e: "The Statement of Financial Position is a freeze-frame photograph on one date, while the Statement of Comprehensive Income is a 12-month video of trading." },
        { q: "A corner bakery and a national supermarket chain both report £100,000 in profit. Why should an investor compute financial ratios before comparing them?", o: ["Because raw profit figures are only published by small Paper 1 cafés with under 50 staff.", "Because FTSE 100 supermarkets do not publish a Statement of Comprehensive Income for investors.", "Because raw pound figures ignore business scale, such as employing £250,000 versus £20 million of capital.", "Because identical pound profits always mean two businesses have identical financial efficiency."], a: 2, e: "Raw pound totals mislead without context; £100,000 is strong for a bakery employing £250,000 of capital but weak for a supermarket using £20 million." }
      ]
    },
    income: {
      title: "Statement of Comprehensive Income",
      words: [["Cost of Sales", "Direct costs varying with trading volume, such as raw materials, stock, or packaging."], ["Gross Profit", "Revenue minus Cost of Sales, measuring profit from core buying or making and selling."], ["Expenses (Overheads)", "Running costs not tied to each unit, like rent, admin salaries, advertising, and depreciation."], ["Operating Profit", "Gross Profit minus Expenses, showing day-to-day profit before finance costs and taxation."], ["Profit for the Year", "Operating Profit minus interest and tax, split between shareholder dividends and retained profit."], ["Accruals basis", "Recording profit when a sale is invoiced rather than paid; profit is not cash."]],
      qs: [
        { q: "Which of the following is classified as Cost of Sales rather than an overhead Expense on a Statement of Comprehensive Income?", o: ["Head-office rent", "Wholesale stock bought for resale", "Administrative staff salaries", "Advertising campaigns and insurance"], a: 1, e: "Cost of Sales covers direct costs that vary with trading volume, such as raw materials or wholesale stock, whereas rent, admin salaries, advertising, and insurance are overhead expenses." },
        { q: "A bakery reports Revenue of £240,000, Overhead Expenses of £85,000, and Operating Profit of £55,000. Working backwards up the Statement of Comprehensive Income, what is its Cost of Sales?", o: ["£140,000", "£155,000", "£185,000", "£100,000"], a: 3, e: "Add Operating Profit (£55,000) and Expenses (£85,000) to find Gross Profit (£140,000), then subtract £140,000 from Revenue (£240,000) to get Cost of Sales of £100,000." }
      ]
    },
    balance: {
      title: "Statement of Financial Position",
      words: [["Non-Current Assets", "Long-term items kept over 12 months, such as property, machinery, vans, and ovens."], ["Trade Receivables", "Current Asset representing money that credit customers owe to the business within one year."], ["Trade Payables", "Current Liability representing short-term debts the business owes to suppliers within one year."], ["Working Capital", "Current Assets minus Current Liabilities, funding the everyday short-term cash cycle."], ["Net Assets", "Total Assets minus Total Liabilities, which always balances Total Equity exactly."], ["Capital Employed", "Long-term funds invested in a business: Total Equity plus Non-Current Liabilities."]],
      qs: [
        { q: "Under the 12-month rule on a Statement of Financial Position, how are Trade Receivables classified?", o: ["As a Current Liability, because they are short-term debts owed to suppliers within one year.", "As a Non-Current Asset, because they represent long-term items kept over one year.", "As a Current Asset, because they are money credit customers owe to the business within one year.", "As Equity, because they represent original share capital invested by owners."], a: 2, e: "Trade Receivables are a Current Asset because customers are expected to pay what they owe within 12 months, whereas Trade Payables are a Current Liability." },
        { q: "Breeze Logistics Ltd has Non-Current Assets of £500,000, Current Assets of £140,000, Current Liabilities of £80,000, and Non-Current Liabilities of £190,000. What are its Net Assets?", o: ["£60,000", "£370,000", "£450,000", "£560,000"], a: 1, e: "Total Assets (£500,000 + £140,000 = £640,000) minus Total Liabilities (£80,000 + £190,000 = £270,000) equals £370,000 Net Assets." }
      ]
    },
    profitability: {
      title: "GPM, OPM & Markup ratios",
      words: [["Gross Profit Margin (GPM)", "Gross Profit divided by Revenue, times 100; percentage of revenue kept after direct costs."], ["Markup", "Gross Profit divided by Cost of Sales, times 100; percentage added onto direct cost."], ["Operating Profit Margin (OPM)", "Operating Profit divided by Revenue, times 100; percentage of revenue converted into operating profit."], ["Price inelastic demand", "Demand that barely falls when prices rise, letting higher prices lift profit margins."], ["Overhead control", "Cutting running expenses like rent or advertising, which boosts OPM without changing GPM."]],
      qs: [
        { q: "What is the exact formula difference between Gross Profit Margin (GPM) and Markup?", o: ["GPM divides Gross Profit by Cost of Sales, whereas Markup divides Gross Profit by Revenue.", "GPM divides Operating Profit by Revenue, whereas Markup divides Gross Profit by Overheads.", "GPM and Markup both divide Gross Profit by Revenue, but only GPM multiplies by 100.", "GPM divides Gross Profit by Revenue, whereas Markup divides Gross Profit by Cost of Sales."], a: 3, e: "Remember 'Mar-GIN = Reve-NUE' (GP ÷ Revenue × 100), while Markup divides Gross Profit by the Cost of Sales that was marked up (GP ÷ Cost of Sales × 100)." },
        { q: "A furniture maker earns Revenue of £400,000 with Cost of Sales of £250,000. What is its Markup percentage?", o: ["60%", "37.5%", "62.5%", "160%"], a: 0, e: "Gross Profit is £400,000 − £250,000 = £150,000, so Markup = (£150,000 ÷ £250,000) × 100 = 60% (37.5% is the GPM)." }
      ]
    },
    roce: {
      title: "Return on Capital Employed (ROCE)",
      words: [["Return on Capital Employed (ROCE)", "Operating Profit divided by Capital Employed, times 100; primary efficiency ratio uniting both statements."], ["Bank rate hurdle", "Safe bank interest rate that ROCE must beat to reward commercial risk."], ["ROCE benchmarks", "Judging ROCE against bank interest rates, past trends, and same-industry rivals."], ["ROCE levers", "Lift ROCE by raising Operating Profit or cutting Capital Employed (selling idle assets)."]],
      qs: [
        { q: "Which exact formula calculates Return on Capital Employed (ROCE) across the two financial statements?", o: ["(Operating Profit ÷ Revenue) × 100", "(Operating Profit ÷ Capital Employed) × 100, where Capital Employed = Equity + Non-Current Liabilities", "(Gross Profit ÷ Total Assets) × 100, including all short-term Current Liabilities", "(Profit for the Year ÷ Current Assets) × 100"], a: 1, e: "ROCE divides Operating Profit from the Income Statement by Capital Employed (Total Equity + Non-Current Liabilities) from the Balance Sheet, multiplied by 100." },
        { q: "Orchard Foods Ltd earns Operating Profit of £96,000, with Total Equity of £460,000 and Non-Current Liabilities of £180,000. What is its ROCE?", o: ["20.87%", "34.29%", "15%", "53.33%"], a: 2, e: "Capital Employed is £460,000 + £180,000 = £640,000, giving ROCE = (£96,000 ÷ £640,000) × 100 = 15%." }
      ]
    },
    liquidity: {
      title: "Liquidity ratios & limitations",
      words: [["Liquidity", "A firm's ability to pay its short-term debts within 12 months as due."], ["Current Ratio", "Current Assets divided by Current Liabilities; healthy range is typically 1.5:1 to 2:1."], ["Acid-Test (Quick) Ratio", "Current Assets minus Inventory, divided by Current Liabilities; excludes illiquid stock, benchmark near 1:1."], ["Window dressing", "Legally flattering year-end accounts, such as delaying bills or holding flash sales."], ["Just-in-Time (JIT)", "Lean stock control reducing excess inventory so cash is not trapped in unsold stock."], ["Limitations of accounts", "Historical data, window dressing, differing accounting policies, and missing qualitative factors like morale."]],
      qs: [
        { q: "What is meant by 'window dressing' as a limitation of published financial accounts?", o: ["Legally presenting year-end accounts favourably, such as delaying supplier bills or holding flash sales before 31 December.", "Illegally refusing to publish a Statement of Financial Position for Paper 2 shareholders.", "Using Just-in-Time stock control to hold zero inventory throughout the entire financial year.", "Excluding Inventory from Current Assets when computing the Acid-Test Ratio for a retailer."], a: 0, e: "Window dressing is legally manipulating year-end snapshots, such as delaying supplier payments or holding clearance sales right before 31 December to inflate year-end cash." },
        { q: "A garden centre has Current Assets of £154,000 (including Inventory of £66,000) and Current Liabilities of £80,000. What is its Acid-Test Ratio?", o: ["1.93 : 1", "0.83 : 1", "0.28 : 1", "1.1 : 1"], a: 3, e: "Subtract Inventory from Current Assets (£154,000 − £66,000 = £88,000), then divide by Current Liabilities (£80,000) to get an Acid-Test Ratio of 1.1 : 1." }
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
