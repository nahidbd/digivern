/* Keeps open tabs up to date. The build writes /version.json (a fingerprint of the site's content and code) and the same
   fingerprint into <meta name="site-version"> in index.html. When a reader comes back to the tab, restores it from the
   browser's back/forward cache, or keeps it open, this checks version.json; if the site has been updated it shows a
   "New updates" bar, or reloads straight away when the reader has been away for 30 minutes or more. */
(function () {
  var meta = document.querySelector('meta[name="site-version"]');
  var current = meta && meta.content;
  if (!current || !window.fetch) return;
  var lastCheck = 0, hiddenAt = 0, shown = false;
  var AWAY_RELOAD = 30 * 60e3, MIN_GAP = 60e3, EVERY = 15 * 60e3;

  function reload() { location.reload(); }

  function bar() {
    if (shown) return; shown = true;
    var b = document.createElement('div');
    b.setAttribute('role', 'status');
    b.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9999;display:flex;gap:12px;align-items:center;' +
      'max-width:calc(100% - 32px);padding:10px 14px;border-radius:10px;background:var(--navy-900,#0A1F38);color:var(--platinum,#F8FAFC);' +
      'box-shadow:0 6px 24px rgba(0,0,0,.25);font:600 14px/1.3 var(--f-brand,Arial,sans-serif)';
    var t = document.createElement('span'); t.textContent = 'New updates have been published.';
    var r = document.createElement('button'); r.type = 'button'; r.textContent = 'Refresh';
    r.style.cssText = 'border:0;border-radius:6px;padding:7px 12px;cursor:pointer;font:inherit;background:var(--cyan,#00D2FF);color:#06162A';
    r.onclick = reload;
    var x = document.createElement('button'); x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Dismiss');
    x.style.cssText = 'border:0;background:none;color:inherit;font-size:20px;line-height:1;cursor:pointer;padding:0 2px';
    x.onclick = function () { b.remove(); };
    b.appendChild(t); b.appendChild(r); b.appendChild(x);
    document.body.appendChild(b);
  }

  function check(awayFor) {
    var now = Date.now();
    if (now - lastCheck < MIN_GAP) return;
    lastCheck = now;
    fetch('/version.json?t=' + now, { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || !j.v || j.v === current) return;
        if (awayFor >= AWAY_RELOAD) reload(); else bar();
      })
      .catch(function () {});
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    var away = hiddenAt ? Date.now() - hiddenAt : 0;
    if (away >= AWAY_RELOAD) lastCheck = 0;
    check(away);
  });
  // Page restored from the back/forward cache: it may be hours old.
  window.addEventListener('pageshow', function (e) { if (e.persisted) { lastCheck = 0; check(AWAY_RELOAD); } });
  setInterval(function () { if (!document.hidden) check(0); }, EVERY);
})();
