(function () {
  var qs = [].slice.call(document.querySelectorAll('.mcq'));
  if (!qs.length) return;
  var parent = qs[0].parentNode, box = document.getElementById('score');
  var SET = 10, prev = [], subset = false;
  var ar = function () { return document.documentElement.getAttribute('lang') === 'ar'; };
  var T = function (e, a) { return ar() ? a : e; };
  qs.forEach(function (q, i) { q.setAttribute('data-n', i); });
  function shuffleOpts(q) {
    var box = q.querySelector('.opts'); if (!box) return;
    var o = [].slice.call(box.querySelectorAll('.opt'));
    if (o.every(function (b) { return /^\s*[A-D]\s*[\d.]/.test(b.textContent); })) return;
    var a = +q.getAttribute('data-a'), right = o[a], m = o.slice();
    for (var i = m.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = m[i]; m[i] = m[j]; m[j] = t; }
    m.forEach(function (b, k) { box.appendChild(b); b.setAttribute('data-i', k); var l = b.querySelector('b'); if (l) l.textContent = 'ABCD'.charAt(k); });
    q.setAttribute('data-a', m.indexOf(right));
  }
  qs.forEach(shuffleOpts);
  var card = document.createElement('div');
  card.id = 'qend'; card.hidden = true; card.setAttribute('role', 'status');
  card.style.cssText = 'border:2px solid #a56cc1;border-radius:16px;padding:16px;margin:12px 0;text-align:center;background:rgba(165,108,193,.12)';
  box.parentNode.insertBefore(card, box.nextSibling);
  function vis() { return [].slice.call(parent.querySelectorAll('.mcq')).filter(function (q) { return !q.hidden; }); }
  function numOf(q) { var p = q.querySelector('.q'), n = p && p.firstChild; return n && n.nodeType === 3 ? n : null; }
  qs.forEach(function (q) { var n = numOf(q); if (n) q.setAttribute('data-num', (n.nodeValue.match(/^\s*(\d+)\./) || [0, ''])[1]); });
  function original() { qs.forEach(function (q) { var n = numOf(q); if (n) n.nodeValue = n.nodeValue.replace(/^\s*\d+\.\s*/, q.getAttribute('data-num') + '. '); }); }
  function number() {
    vis().forEach(function (q, i) {
      var p = q.querySelector('.q'), n = p && p.firstChild;
      if (n && n.nodeType === 3) n.nodeValue = n.nodeValue.replace(/^\s*\d+\.\s*/, (i + 1) + '. ');
    });
  }
  function resetQ(q) {
    q.removeAttribute('data-done'); q.removeAttribute('data-ok');
    [].forEach.call(q.querySelectorAll('.opt'), function (o) { o.disabled = false; o.classList.remove('good', 'bad'); });
    var f = q.querySelector('.fb'); if (f) { f.hidden = true; f.textContent = ''; }
  }
  function sync() { var b = document.querySelector('.flt[aria-pressed="true"]'); if (b) b.click(); }
  function show(list, resetAll, reshuffle) {
    card.hidden = true;
    if (resetAll) qs.forEach(resetQ);
    if (reshuffle) list.forEach(shuffleOpts);
    qs.forEach(function (q) { q.hidden = list.indexOf(q) < 0; });
    list.forEach(function (q) { parent.appendChild(q); });
    subset = true; number();
    document.getElementById('sc-r').dataset.k = '1';
    updNow();
    var f = list[0]; if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function updNow() { var o = qs.filter(function (q) { return !q.hidden; }); /* refresh score bar */
    var right = 0, done = 0; o.forEach(function (q) { if (q.getAttribute('data-done')) { done++; if (q.getAttribute('data-ok')) right++; } });
    var st = document.getElementById('sc-t'), sl = document.getElementById('sc-l');
    st.textContent = 'Score: ' + right + ' / ' + done;
    sl.textContent = done === o.length ? ('Finished: ' + right + ' out of ' + o.length) : (o.length - done) + ' left';
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function newQuiz() {
    var lvl = (document.querySelector('.flt[aria-pressed="true"]') || { getAttribute: function () { return 'all'; } }).getAttribute('data-l');
    var pool = qs.filter(function (q) { return lvl === 'all' || q.getAttribute('data-level') === lvl; });
    var n = Math.min(SET, pool.length);
    var fresh = shuffle(pool.filter(function (q) { return prev.indexOf(q) < 0; }));
    var old = shuffle(pool.filter(function (q) { return prev.indexOf(q) >= 0; }));
    var pick = fresh.concat(old).slice(0, n);
    if (!fresh.length) prev = [];
    prev = prev.concat(pick);
    show(shuffle(pick), true, true);
  }
  function finish() {
    var o = vis(); if (!o.length) return;
    var done = o.filter(function (q) { return q.getAttribute('data-done'); });
    if (done.length !== o.length) return;
    var right = o.filter(function (q) { return q.getAttribute('data-ok'); }).length, tot = o.length;
    var pct = Math.round(100 * right / tot), wrong = tot - right;
    var msg = pct === 100 ? T('Perfect score! Wow.', 'درجة كاملة! جامد جدا.') : pct >= 80 ? T('Great job, almost perfect.', 'شغل ممتاز، قربت تجيب الدرجة النهائية.') : pct >= 50 ? T('Good start. You can beat this score.', 'بداية كويسة، وتقدر تجيب أحسن من كده.') : T('Tough one, but every try helps. Go again.', 'كان صعب، بس كل محاولة بتفرق. جرب تاني.');
    card.innerHTML = '';
    var h = document.createElement('div'); h.style.cssText = 'font-size:34px;font-weight:800;line-height:1.2';
    h.textContent = right + ' / ' + tot + '  (' + pct + '%)';
    var l = document.createElement('div'); l.style.cssText = 'font-weight:700;margin:2px 0 8px'; l.textContent = T('Your score', 'درجتك');
    var m = document.createElement('p'); m.style.margin = '0 0 12px'; m.textContent = msg;
    card.appendChild(l); card.appendChild(h); card.appendChild(m);
    function btn(t, fn) { var b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.style.margin = '4px'; b.textContent = t; b.addEventListener('click', fn); card.appendChild(b); }
    btn(T('New quiz', 'اختبار جديد'), newQuiz);
    if (wrong) btn(T('Retry wrong ones (' + wrong + ')', 'أعيد الأسئلة الغلط (' + wrong + ')'), function () {
      var w = o.filter(function (q) { return !q.getAttribute('data-ok'); }); show(w, false); w.forEach(resetQ); updNow();
    });
    btn(T('Same quiz again', 'نفس الاختبار تاني'), function () { show(o, true); });
    card.hidden = false;
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  document.addEventListener('click', function (ev) {
    if (ev.target.closest('.opt')) setTimeout(finish, 60);
    else if (ev.target.closest('.flt')) { if (subset) { subset = false; card.hidden = true; qs.slice().sort(function (a, b) { return a.getAttribute('data-n') - b.getAttribute('data-n'); }).forEach(function (q) { parent.appendChild(q); }); setTimeout(function () { qs.forEach(resetQ); sync2(); original(); }, 0); } }
    else if (ev.target.id === 'sc-r') card.hidden = true;
  }, true);
  function sync2() { var b = document.querySelector('.flt[aria-pressed="true"]'); var l = b ? b.getAttribute('data-l') : 'all'; qs.forEach(function (q) { q.hidden = !(l === 'all' || q.getAttribute('data-level') === l); }); updNow(); }
})();
