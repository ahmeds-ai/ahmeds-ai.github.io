(function () {
  var main = document.querySelector('main');
  if (!main || !document.body.classList.contains('sum')) return;
  var ONE = {
    "All the laws": "Cover the letter you want in a triangle. The law of titration is the big one.",
    "Importance of chemical": "Used in medicine, farming, industry and the environment.",
    "Chemical analysis and its types": "Qualitative first (what is there), then quantitative (how much).",
    "Qualitative analysis": "Find the type of constituents. For a salt, find the anion and the cation.",
    "Detection of anions": "Anions are grouped by acid stability: dil. HCl, hot conc. H2SO4, BaCl2.",
    "Dilute HCl group": "Six anions give a gas with dil. HCl: CO2, H2S, SO2 and NO.",
    "Sulphite, thiosulphate": "SO2 turns dichromate green. Thiosulphate also gives sulphur. Nitrite gives brown NO2.",
    "Hot conc. H2SO4 group": "Cl-, Br-, I- and NO3- release HCl, Br2, I2 and NO2 on heating.",
    "Iodide and nitrate": "Iodide gives violet vapour. Nitrate gives the brown ring.",
    "Barium chloride group": "Sulphate: white ppt insoluble in HCl. Phosphate: soluble in HCl.",
    "Detection of cations": "Cations form 6 groups by solubility. We study groups 2, 3 and 5.",
    "Analytical group 2": "Cu2+ gives a black CuS ppt with H2S in acid.",
    "Analytical group 3": "Al3+ white (dissolves in NaOH), Fe2+ green-white, Fe3+ reddish brown.",
    "Analytical group 5": "Ca2+ gives white CaCO3 and a brick-red flame.",
    "The mole": "One mole = 6.02 x 10^23 particles.",
    "Molar mass and molar volume": "Molar mass is in grams. One mole of gas is 22.4 L at S.T.P.",
    "The mole has 3 properties": "Particles, mass and volume all go through the number of moles.",
    "Mole calculations": "Worked problems: moles, density, electrons and percentages.",
    "Molarity": "M = moles ÷ litres.",
    "Quantitative analysis": "How much of each constituent: volumetric or gravimetric.",
    "Titration process": "Add a standard solution from the burette until the indicator changes.",
    "Standard solution and": "Know the indicator colours and the 3 GR notes.",
    "Law of titration": "[M × V ÷ n] acid = [M × V ÷ n] base, with a balanced equation.",
    "Gravimetric analysis and": "Heat off the water and weigh what is lost.",
    "Precipitation method": "Precipitate, filter on ashless paper, ignite, weigh.",
    "Quick revision": "Last look before the exam."
  };
  var key = location.pathname.replace(/[^a-z0-9]/gi, '');
  var done = {};
  try { done = JSON.parse(localStorage.getItem('done-' + key) || '{}'); } catch (e) {}
  function save() { try { localStorage.setItem('done-' + key, JSON.stringify(done)); } catch (e) {} }
  function firstSentence(sec) {
    var el = sec.querySelector('.sub, ul.pts li, ul.items li span, .ex .s, .rule, p');
    var t = el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : '';
    var m = t.match(/^(.{20,130}?[.!?])(\s|$)/);
    t = m ? m[1] : (t.length > 120 ? t.slice(0, 117).replace(/\s+\S*$/, '') + '...' : t);
    return t;
  }
  var secs = Array.prototype.slice.call(main.querySelectorAll('section.block'));
  var blocks = [];
  secs.forEach(function (sec, idx) {
    var h2 = sec.querySelector(':scope > h2');
    if (!h2 || sec.querySelector('.mcq')) return;
    var title = h2.getAttribute('data-en') || h2.textContent.trim();
    var one = null, auto = false;
    for (var k in ONE) { if (title.indexOf(k) === 0) { one = ONE[k]; break; } }
    if (!one) { one = firstSentence(sec); auto = true; }
    var body = document.createElement('div');
    body.className = 'blk-body';
    var n = h2.nextSibling, move = [];
    while (n) { move.push(n); n = n.nextSibling; }
    move.forEach(function (x) { body.appendChild(x); });
    if (one) {
      var p = document.createElement('p');
      p.className = 'oneline' + (auto ? ' auto' : ''); p.setAttribute('data-noi18n', '1'); p.setAttribute('dir', 'ltr');
      p.innerHTML = '<b>In one line</b>';
      p.appendChild(document.createTextNode(' ' + one));
      h2.insertAdjacentElement('afterend', p);
    }
    sec.appendChild(body);
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'donebtn'; btn.setAttribute('data-noi18n', '1');
    body.appendChild(btn);
    var id = title;
    function paint() {
      sec.classList.toggle('isdone', !!done[id]);
      btn.textContent = done[id] ? 'Done ✓ (tap to undo) · تمت' : 'Mark this section as done · خلصت';
    }
    btn.addEventListener('click', function () { done[id] = !done[id]; if (!done[id]) delete done[id]; save(); paint(); count(); if (done[id]) sec.classList.add('collapsed'); });
    paint();
    sec.classList.add('foldable');
    if (blocks.length > 0) sec.classList.add('collapsed');
    sec.addEventListener('click', function (e) {
      if (e.target.closest('.blk-body') || e.target.closest('a,button')) return;
      sec.classList.toggle('collapsed');
    });
    blocks.push(sec);
  });
  if (!blocks.length) return;
  var bar = document.createElement('div');
  bar.className = 'sumbar'; bar.setAttribute('data-noi18n', '1');
  bar.innerHTML = '<span class="prog"></span><button type="button" class="chip" data-a="open">Open all · فتح الكل</button><button type="button" class="chip" data-a="close">Close all · قفل الكل</button>';
  var first = blocks[0];
  first.parentNode.insertBefore(bar, first);
  function count() {
    var n = 0; blocks.forEach(function (s) { if (s.classList.contains('isdone')) n++; });
    bar.querySelector('.prog').textContent = n + ' of ' + blocks.length + ' sections done';
    bar.classList.toggle('all', n === blocks.length);
  }
  count();
  bar.addEventListener('click', function (e) {
    var a = e.target.getAttribute && e.target.getAttribute('data-a');
    if (!a) return;
    blocks.forEach(function (s) { s.classList.toggle('collapsed', a === 'close'); });
  });
  function openFor(el) {
    var s = el.closest ? el.closest('section.block') : null;
    if (s) s.classList.remove('collapsed');
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var t = document.getElementById(a.getAttribute('href').slice(1));
    if (!t) return;
    e.preventDefault(); openFor(t);
    setTimeout(function () { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
  });
  if (location.hash) { var t0 = document.getElementById(location.hash.slice(1)); if (t0) { openFor(t0); setTimeout(function () { t0.scrollIntoView(); }, 50); } }
})();
