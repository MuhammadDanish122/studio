/* Studio app shell on phones: bottom navigation + home-screen install. Stores nothing anywhere. */
(function () {
  var ICO = {
    home: '<path d="M4 11.5 12 5l8 6.5V20h-5v-5h-6v5H4z"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    people: '<circle cx="9" cy="9" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M15.5 6.5a3 3 0 0 1 0 5.5M17 19a5.5 5.5 0 0 0-2-4.2"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    doc: '<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10.5A.5.5 0 0 1 6.5 20V4a.5.5 0 0 1 .5-.5z"/><path d="M14 3.5V8h4M9 13h6M9 16.5h4"/>',
    pen: '<path d="M5 19l1-4L15.5 5.5a2 2 0 0 1 3 3L9 18z"/><path d="M13.5 7.5l3 3"/>',
    back: '<path d="m14 6-6 6 6 6"/>'
  };
  function svg(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICO[k] + '</svg>'; }
  var me = document.currentScript, kind = (me && me.dataset.kind) || 'agent', root = (me && me.dataset.root) || '../';
  function go(sel) { var e = document.querySelector(sel); if (!e) return false; e.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); if (sel === '#dt') setTimeout(function () { e.focus({ preventScroll: true }); }, 350); return true; }
  var items = kind === 'home'
    ? [['home', 'Home', '#top'], ['grid', 'Agents', '#catalog'], ['people', 'For you', '#who'], ['mail', 'Early access', '#early']]
    : kind === 'orig' ? [['back', 'All agents', root], ['home', 'Top', '#top'], ['people', 'For you', root + '#who'], ['mail', 'Early access', root + '#early']]
    : [['back', 'All agents', root], ['list', 'Queue', '#rows'], ['doc', 'Findings', '#res'], ['pen', 'Draft', '#dt']];
  function mount() {
    if (document.querySelector('.mnav')) return;
    var n = document.createElement('nav'); n.className = 'mnav'; n.setAttribute('aria-label', 'App navigation');
    n.innerHTML = items.map(function (it, i) { var ext = it[2].charAt(0) !== '#'; return '<a href="' + (ext ? it[2] : it[2]) + '" data-t="' + it[2] + '"' + (i === 0 && kind === 'home' ? ' class="on" aria-current="page"' : '') + '>' + svg(it[0]) + '<span>' + it[1] + '</span></a>'; }).join('');
    n.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return; var t = a.dataset.t; if (t.charAt(0) !== '#') return;
      e.preventDefault();
      if (t === '#top') { window.scrollTo({ top: 0, behavior: 'smooth' }); }
      else if (!go(t)) { if (t === '#res' || t === '#dt') { go('#detail') || go('#rows'); } }
      [].forEach.call(n.querySelectorAll('a'), function (x) { x.classList.toggle('on', x === a); if (x === a) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
    });
    document.body.appendChild(n); document.body.classList.add('has-mnav', 'k-' + kind);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  /* per-agent early access: a plain mailto link, no form, no tracking */
  var EMAIL = 'daneshrana45-jza3mh@mail.grokbot.com';
  function early(tries) {
    if (kind !== 'agent' || document.querySelector('.ea-agent')) return;
    var ttl = document.querySelector('.top .ttl'), P = window.P;
    if (!ttl || !P || !P.name) { if (tries < 40) setTimeout(function () { early(tries + 1); }, 150); return; }
    var body = 'Hi Studio team,\n\nI would like early access to ' + P.name + ' (' + P.job + ').\n\nI am: (individual / freelancer / small business / company)\nTeam size:\nTools I use:\nWhat I want it to handle first:\n\nThanks';
    var a = document.createElement('a'); a.className = 'ea-agent';
    a.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Studio early access: ' + P.name) + '&body=' + encodeURIComponent(body);
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICO.mail + '</svg><span>Want ' + P.name.replace(/[<>&]/g, '') + ' on your own data? <b>Request early access</b></span>';
    var k = ttl.querySelector('.kpis'); if (k) ttl.insertBefore(a, k); else ttl.appendChild(a);
    /* link to the matching how-it-works guide, if there is one */
    var g = me && me.dataset.guide;
    if (g && !document.querySelector('.ea-guide')) { var gl = document.createElement('a'); gl.className = 'ea-guide'; gl.href = g; gl.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICO.doc + '</svg><span>Guide: ' + String(me.dataset.guideName || 'how it works').replace(/[<>&]/g, '') + '</span>'; a.parentNode.insertBefore(gl, a.nextSibling); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { early(0); }); else early(0);
  /* cache-free service worker so the site can be added to the home screen */
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', function () { navigator.serviceWorker.register(root + 'sw.js', { scope: root }).catch(function () {}); });
  }
})();
