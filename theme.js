(function () {
  var h = document.documentElement;
  function cur() { return h.getAttribute('data-theme') || 'light'; }
  function icon() { var b = document.getElementById('themebtn'); if (b) { b.textContent = cur() === 'dark' ? '☀' : '☾'; b.setAttribute('aria-label', cur() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); } }
  function boot() {
    icon();
    var b = document.getElementById('themebtn');
    if (b) b.addEventListener('click', function () {
      var t = cur() === 'dark' ? 'light' : 'dark';
      h.setAttribute('data-theme', t);
      try { localStorage.setItem('theme', t); } catch (e) {}
      icon();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
