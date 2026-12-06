/* Grade simulator for /teaching/grades/. Why this script exists is recorded in
   CLAUDE.md under "The grade simulator".

   The schemes come from _data/grade_schemes/, written into the page as JSON by
   _includes/grade-simulator.html. The math follows the MIS 200-322 Grade
   Calculation workbook: each category averages its entered scores after
   dropping the lowest `drop_lowest` (only when more scores than that are
   entered), item bonuses are added to that item first, and the grade so far is
   the weighted average over categories that have at least one score.

   Nothing is stored: no cookies, no localStorage, no network requests. */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var f2 = function (n) { return (Math.round(n * 100) / 100).toFixed(2); };
  var slug = function (s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };

  var courses = [];
  var C = null;          // the selected scheme
  var key = '';          // the selected semester-course-section, also the URL hash
  var S = { real: {}, whatif: {} };
  var wiMode = false;

  var ckey = function (c, sec) { return slug(c.semester + '-' + c.course + '-' + sec); };

  /* "90", "90%", or points as "54/60". null for empty, NaN for nonsense. */
  function parseScore(t) {
    t = String(t).trim().replace('%', '');
    if (t === '') return null;
    var m = t.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
    var v = m ? (+m[2] > 0 ? +m[1] / +m[2] * 100 : NaN) : Number(t);
    return isFinite(v) && v >= 0 && v <= 200 ? v : NaN;
  }

  function eff(k) { return k in S.whatif ? S.whatif[k] : S.real[k]; }
  function bonusOf(b) {
    var v = eff('bonus:' + b.id);
    return isFinite(v) ? Math.min(Math.max(v, 0), b.max) : 0;
  }
  function bonusSum(apply, target) {
    var s = 0;
    (C.bonuses || []).forEach(function (b) {
      if (b.apply === apply && (apply !== 'item' || b.target === target)) s += bonusOf(b);
    });
    return s;
  }

  function catPct(cat, get) {
    var vals = [], keys = [];
    cat.items.forEach(function (n) {
      var v = get(n);
      if (v != null && isFinite(v)) { vals.push(v + bonusSum('item', n)); keys.push(n); }
    });
    if (!vals.length) return { pct: null, dropped: [] };
    var k = cat.drop_lowest || 0;
    var order = vals.map(function (v, i) { return i; }).sort(function (a, b) { return vals[a] - vals[b]; });
    var drop = vals.length > k ? order.slice(0, k) : [];
    var kept = vals.filter(function (v, i) { return drop.indexOf(i) < 0; });
    return {
      pct: kept.reduce(function (a, b) { return a + b; }, 0) / kept.length,
      dropped: drop.map(function (i) { return keys[i]; })
    };
  }

  function overall(get) {
    var w = 0, s = 0;
    var parts = C.categories.map(function (c) {
      var r = catPct(c, get);
      if (r.pct != null) { w += c.weight; s += c.weight * r.pct; }
      return { c: c, pct: r.pct, dropped: r.dropped };
    });
    return { grade: w ? s / w + bonusSum('overall') : null, graded: w, parts: parts };
  }

  function letter(p) {
    for (var i = 0; i < C.scale.length; i++) if (p >= C.scale[i].min) return C.scale[i].letter;
    return C.scale[C.scale.length - 1].letter;
  }
  function allItems() { return [].concat.apply([], C.categories.map(function (c) { return c.items; })); }
  function ladderScale() { return C.scale.filter(function (s) { return s.min >= 1; }); }

  function itemHTML(k, label, help) {
    var id = 'gs-s-' + slug(k);
    return '<div class="gs-it" data-k="' + esc(k) + '"><label for="' + id + '">' + esc(label) + '</label>' +
      '<input id="' + id + '" inputmode="decimal" autocomplete="off" placeholder="-" data-k="' + esc(k) + '">' +
      (help ? '<small>' + esc(help) + '</small>' : '') + '</div>';
  }

  function load() {
    var sem = $('gs-sem').value, crs = $('gs-crs').value, sec = $('gs-sec').value;
    C = courses.filter(function (c) { return c.semester === sem && c.course === crs && c.sections.indexOf(sec) >= 0; })[0];
    if (!C) return;
    key = ckey(C, sec);
    S = { real: {}, whatif: {} };
    if (location.hash.slice(1) !== key) history.replaceState(null, '', '#' + key);

    var tw = C.categories.reduce(function (a, c) { return a + c.weight; }, 0);
    var h = tw !== 100 ? '<p class="gs-rule">Weights in this scheme add up to ' + esc(tw) + '%, not 100%.</p>' : '';
    h += C.categories.map(function (c) {
      var rule = c.items.length + ' item' + (c.items.length > 1 ? 's' : '') +
        (c.drop_lowest ? ', lowest ' + (c.drop_lowest > 1 ? esc(c.drop_lowest) + ' ' : '') + 'dropped' : ', none dropped');
      return '<div class="gs-card gs-cat"><h2><span>' + esc(c.name) + ' <span class="gs-rule">' + esc(c.weight) + '%</span></span>' +
        '<b data-cp="' + esc(c.id) + '">-</b></h2><p class="gs-rule">' + rule + '</p>' +
        '<div class="gs-items">' + c.items.map(function (n) { return itemHTML(n, n); }).join('') + '</div></div>';
    }).join('');
    if ((C.bonuses || []).length) {
      h += '<div class="gs-card gs-cat"><h2><span>bonus points</span></h2><div class="gs-items">' +
        C.bonuses.map(function (b) { return itemHTML('bonus:' + b.id, b.name, '0 to ' + b.max + ' points. ' + (b.help || '')); }).join('') +
        '</div></div>';
    }
    $('gs-cats').innerHTML = h;
    $('gs-notes').innerHTML = (C.notes || []).map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') +
      (C.source ? '<li>Rules from: ' + esc(C.source) + '</li>' : '');
    $('gs-scaleNote').textContent = C.scale_note || '';
    $('gs-tips').innerHTML = (C.tips || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('.gs-it input'), function (i) { i.addEventListener('input', onInput); });
    fillTargets(false);
    render();
  }

  function onInput(e) {
    var k = e.target.dataset.k, v = parseScore(e.target.value), tgt = wiMode ? S.whatif : S.real;
    e.target.classList.toggle('is-bad', v !== v);
    if (v !== v) return;
    if (v == null) { delete tgt[k]; if (!wiMode) delete S.whatif[k]; } else tgt[k] = v;
    fillTargets(true);
    render(e.target);
  }

  function render(skip) {
    Array.prototype.forEach.call(document.querySelectorAll('.gs-it input'), function (i) {
      var k = i.dataset.k, v = eff(k);
      i.classList.toggle('is-whatif', k in S.whatif);
      if (i !== skip) { i.value = v == null ? '' : String(Math.round(v * 100) / 100); i.classList.remove('is-bad'); }
    });
    var r = overall(eff);
    r.parts.forEach(function (p) {
      var el = document.querySelector('[data-cp="' + CSS.escape(p.c.id) + '"]');
      if (el) el.textContent = p.pct == null ? 'not graded' : f2(p.pct) + '%';
      p.c.items.forEach(function (n) {
        var row = document.querySelector('.gs-it[data-k="' + CSS.escape(n) + '"]');
        if (row) row.classList.toggle('is-dropped', p.dropped.indexOf(n) >= 0);
      });
    });
    var hasWi = Object.keys(S.whatif).length > 0;
    $('gs-curV').textContent = r.grade == null ? '-' : f2(r.grade);
    $('gs-curL').textContent = r.grade == null ? '' : letter(r.grade);
    $('gs-miniV').textContent = r.grade == null ? '-' : f2(r.grade) + '  ' + letter(r.grade);
    $('gs-curSub').textContent = r.grade == null ? 'No scores entered yet.' :
      'Based on ' + r.graded + '% of the course graded so far' + (hasWi ? ', including what-if scores' : '') +
      '. Blackboard calls this your Current Grade.';
    $('gs-parts').innerHTML = r.parts.map(function (p) {
      return '<div class="gs-part"><span>' + esc(p.c.name) + '</span><div class="gs-meter"><div style="width:' +
        (p.pct == null ? 0 : Math.min(p.pct, 100)) + '%"></div></div><b>' + (p.pct == null ? '—' : f2(p.pct)) + '</b></div>';
    }).join('');
    solve(r);
    finalAdvice();
  }

  /* "Should I take the final?" With the lowest score in the category dropped,
     an optional final can only replace the lowest of the others, so it helps
     only above that score and can never lower the grade. */
  function finalAdvice() {
    var box = $('gs-final'), cfg = C.optional_final || {}, name = cfg.item;
    var cat = name ? C.categories.filter(function (c) { return c.items.indexOf(name) >= 0; })[0] : null;
    if (!cat || !(cat.drop_lowest >= 1)) { box.hidden = true; return; }
    box.hidden = false;
    var others = cat.items.filter(function (n) { return n !== name; });
    var lower = cat.name.toLowerCase().replace(/s$/, '');
    $('gs-finalName').textContent = name.toLowerCase();
    $('gs-finalIntro').textContent = 'The ' + name + ' is optional. Your lowest ' + lower + ' score is dropped. ' +
      'If you skip the ' + name + ', it becomes your dropped ' + lower + '. If you take it and score lower than your other ' +
      lower + 's, it is dropped instead. Taking the ' + name + ' can raise your grade, but it cannot lower it.';
    var vals = others.map(function (n) { var v = eff(n); return v == null ? null : v + bonusSum('item', n); });
    if (vals.some(function (v) { return v == null; })) {
      var list = others.length > 1 ? others.slice(0, -1).join(', ') + ', and ' + others[others.length - 1] : others[0];
      $('gs-finalX').textContent = 'Enter your ' + list + ' scores to see how much the ' + name + ' can help you.';
    } else {
      var x = f2(Math.min.apply(null, vals)).replace(/\.?0+$/, '');
      $('gs-finalX').textContent = 'Your lowest ' + lower + ' so far: ' + x + '. The ' + name + ' helps you only if you score above ' + x + '.';
    }
    $('gs-finalMissed').textContent = 'If you missed an ' + lower + ', it counts as 0, so taking the ' + name + ' will replace it.';
  }

  function drawTrack(cur, proj) {
    var mins = ladderScale().map(function (s) { return s.min; });
    var lo = Math.max(0, Math.min.apply(null, mins) - 10);
    var sc = C.scale.slice().sort(function (a, b) { return a.min - b.min; });
    var pos = function (v) { return Math.max(0, Math.min(100, (v - lo) / (100 - lo) * 100)); };
    var h = '';
    sc.forEach(function (s, i) {
      var a = Math.max(s.min, lo), b = i < sc.length - 1 ? sc[i + 1].min : 100;
      if (b <= a) return;
      var alpha = (0.08 + (i + 1) / sc.length * 0.5).toFixed(2);
      h += '<span style="width:' + (pos(b) - pos(a)) + '%;background:rgba(88,166,255,' + alpha + ')" title="' + esc(s.letter) + '">' + esc(s.letter) + '</span>';
    });
    if (proj != null) h += '<div class="gs-mk gs-mk--proj" style="left:' + pos(proj) + '%"><i>projected</i></div>';
    if (cur != null) h += '<div class="gs-mk gs-mk--now" style="left:' + pos(cur) + '%"><i>now</i></div>';
    $('gs-track').innerHTML = h;
  }

  function fillTargets(keep) {
    var sel = $('gs-tgt'), prev = sel.value;
    var ung = allItems().filter(function (n) { return S.real[n] == null; });
    var o = C.categories.map(function (c) {
      var u = c.items.filter(function (n) { return S.real[n] == null; });
      if (!u.length) return '';
      return '<optgroup label="' + esc(c.name) + '">' +
        (u.length > 1 ? '<option value="cat:' + esc(c.id) + '">every remaining ' + esc(c.name) + ' item (' + u.length + ')</option>' : '') +
        u.map(function (n) { return '<option value="it:' + esc(n) + '">' + esc(n) + '</option>'; }).join('') + '</optgroup>';
    }).join('');
    if (ung.length > 1) o = '<option value="all">everything not graded yet (' + ung.length + ')</option>' + o;
    sel.innerHTML = o || '<option value="">all items are graded</option>';
    var vals = Array.prototype.map.call(sel.options, function (x) { return x.value; });
    var pref = ['it:Final Exam', 'it:Stage Gate'].filter(function (v) { return vals.indexOf(v) >= 0; })[0];
    sel.value = keep && vals.indexOf(prev) >= 0 ? prev : (pref || vals[0]);
  }

  function solve(r) {
    var t = $('gs-tgt').value, a = +$('gs-asm').value;
    $('gs-asmV').textContent = a;
    var set = [];
    if (t === 'all') set = allItems().filter(function (n) { return S.real[n] == null; });
    else if (t.indexOf('cat:') === 0) {
      var c = C.categories.filter(function (c) { return c.id === t.slice(4); })[0];
      set = c ? c.items.filter(function (n) { return S.real[n] == null; }) : [];
    } else if (t.indexOf('it:') === 0) set = [t.slice(3)];

    var F = function (x) {
      return overall(function (n) { return set.indexOf(n) >= 0 ? x : (eff(n) != null ? eff(n) : a); }).grade;
    };
    var proj = overall(function (n) { return eff(n) != null ? eff(n) : a; }).grade;
    drawTrack(r.grade, proj);
    $('gs-asm').disabled = t === 'all';
    $('gs-proj').textContent = 'Projected final grade if every ungraded item gets ' + a + '%: ' + f2(proj) + ' (' + letter(proj) + ').';
    var fin = (C.optional_final || {}).item, when = (C.optional_final || {}).decision_date;
    $('gs-before').textContent = 'This result assumes ' + a + '% for anything not graded yet. If some of your work is still missing a grade in Blackboard, your result may change. ' +
      'Check again once all grades' + (fin ? ' before the ' + fin : '') + ' are posted' + (when ? ', and before ' + when : '') + '.';
    if (!set.length) {
      $('gs-lad').innerHTML = '<tr><td colspan="3">Every item has a score. Turn on what-if mode to try other scores.</td></tr>';
      return;
    }
    var lo = F(0), hi = F(100), what = set.length > 1 ? 'on each' : 'on it', next = null;
    $('gs-lad').innerHTML = ladderScale().map(function (s) {
      var msg, cls = '';
      if (lo >= s.min) { msg = 'secured, even with 0'; cls = 'gs-ok'; }
      else if (hi < s.min) { msg = 'out of reach (max ' + f2(hi) + ')'; cls = 'gs-no'; }
      else {
        var L = 0, H = 100;
        for (var i = 0; i < 50; i++) { var m = (L + H) / 2; if (F(m) >= s.min) H = m; else L = m; }
        msg = 'need ' + (Math.ceil(H * 10 - 1e-9) / 10).toFixed(1) + '% ' + what;
        if (!next) next = s.letter;
      }
      return '<tr class="' + (s.letter === next && cls === '' ? 'is-next' : '') + '"><td>' + esc(s.letter) + '</td><td>' +
        esc(s.min) + '% or more</td><td class="' + cls + '">' + esc(msg) + '</td></tr>';
    }).join('');
  }

  function fillSel(el, vals, cur) {
    el.innerHTML = vals.map(function (v) { return '<option>' + esc(v) + '</option>'; }).join('');
    if (vals.indexOf(cur) >= 0) el.value = cur;
  }
  function uniq(a) { return a.filter(function (v, i) { return a.indexOf(v) === i; }); }
  function cascade(pre) {
    fillSel($('gs-sem'), uniq(courses.map(function (c) { return c.semester; })), pre ? pre.semester : $('gs-sem').value);
    var cs = courses.filter(function (c) { return c.semester === $('gs-sem').value; });
    fillSel($('gs-crs'), uniq(cs.map(function (c) { return c.course; })), pre ? pre.course : $('gs-crs').value);
    var secs = [].concat.apply([], cs.filter(function (c) { return c.course === $('gs-crs').value; }).map(function (c) { return c.sections; }));
    fillSel($('gs-sec'), uniq(secs), pre ? pre.section : $('gs-sec').value);
    load();
  }
  function fromHash() {
    var h = location.hash.slice(1);
    for (var i = 0; i < courses.length; i++)
      for (var j = 0; j < courses[i].sections.length; j++)
        if (ckey(courses[i], courses[i].sections[j]) === h)
          return { semester: courses[i].semester, course: courses[i].course, section: courses[i].sections[j] };
    return null;
  }

  function start() {
    var raw = {};
    try { raw = JSON.parse($('grade-schemes').textContent || '{}') || {}; } catch (e) { raw = {}; }
    courses = Object.keys(raw).sort().map(function (k) { return raw[k]; }).filter(function (c) {
      return c && c.semester && c.course && Array.isArray(c.sections) && Array.isArray(c.categories) && Array.isArray(c.scale);
    });
    courses.forEach(function (c) {
      c.sections = c.sections.map(String);
      c.scale = c.scale.slice().sort(function (a, b) { return b.min - a.min; });
    });
    if (!courses.length) {
      $('gs').innerHTML = '<p>No course schemes were found. Each course is one file in <code>_data/grade_schemes/</code>.</p>';
      return;
    }

    $('gs-sem').addEventListener('change', function () { cascade(); });
    $('gs-crs').addEventListener('change', function () { cascade(); });
    $('gs-sec').addEventListener('change', load);
    $('gs-tgt').addEventListener('change', function () { render(); });
    $('gs-asm').addEventListener('input', function () { render(); });

    var idle = 'Type each score from Blackboard, 0 to 100. Points work too: type 54/60.';
    $('gs-wiBtn').addEventListener('click', function () {
      wiMode = !wiMode;
      this.textContent = 'what-if mode: ' + (wiMode ? 'on' : 'off');
      this.setAttribute('aria-pressed', String(wiMode));
      $('gs-modeTxt').classList.toggle('is-on', wiMode);
      $('gs-modeTxt').textContent = wiMode
        ? 'What-if mode is on. Scores you type now are trials (dashed boxes). Your real scores stay underneath.'
        : idle;
    });
    $('gs-clrWi').addEventListener('click', function () { S.whatif = {}; fillTargets(true); render(); });

    /* Two clicks to clear everything, since there is no undo. */
    var armed = false, btn = $('gs-clrAll');
    btn.addEventListener('click', function () {
      if (!armed) {
        armed = true; btn.textContent = 'click again to clear';
        setTimeout(function () { armed = false; btn.textContent = 'clear all scores'; }, 3000);
        return;
      }
      armed = false; btn.textContent = 'clear all scores';
      S = { real: {}, whatif: {} }; fillTargets(false); render();
    });

    window.addEventListener('hashchange', function () { var p = fromHash(); if (p) cascade(p); });

    if ('IntersectionObserver' in window) {
      var miniObs = new IntersectionObserver(function (en) {
        $('gs-mini').classList.toggle('is-on', !en[0].isIntersecting && en[0].boundingClientRect.top < 0);
      });
      miniObs.observe($('gs-result'));
    }

    cascade(fromHash());
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
