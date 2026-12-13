// Rail index: mark the project being read, and keep the project list folded on narrow screens.
// Without this script the list stays open and every link still works.
(function () {
  var toc = document.querySelector('.toc');
  var narrow = window.matchMedia('(max-width: 760px)');
  function fold() { if (toc) toc.open = !narrow.matches; }
  fold();
  if (narrow.addEventListener) narrow.addEventListener('change', fold);
  else if (narrow.addListener) narrow.addListener(fold);

  // On narrow screens, close the list after a project is picked from it.
  if (toc) toc.addEventListener('click', function (e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    if (narrow.matches && e.target.closest('a')) toc.open = false;
  });

  var links = Array.prototype.slice.call(document.querySelectorAll('.index a'));
  var sections = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  if (!links.length || sections.some(function (s) { return !s; })) return;
  var current = -1;

  function activate(i) {
    if (i === current) return;
    current = i;
    links.forEach(function (a, j) {
      var on = j === i;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  // The project being read is the last one whose top has passed 40% of the viewport height.
  // At the bottom of the page the last project wins, since a short section may never reach that line.
  // After following a link, keep its project marked until the reader scrolls on their own,
  // so a short last section at the bottom of the page does not take the mark.
  var pinned = -1;
  function pin() {
    var i = links.findIndex(function (a) { return a.getAttribute('href') === location.hash; });
    pinned = i;
    if (i >= 0) activate(i); else update();
  }
  function unpin() { if (pinned >= 0) { pinned = -1; update(); } }

  function update() {
    if (pinned >= 0) return;
    var line = window.innerHeight * 0.4;
    var atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    var i = 0;
    if (atEnd) i = sections.length - 1;
    else sections.forEach(function (s, j) { if (s.getBoundingClientRect().top <= line) i = j; });
    activate(i);
  }

  // One rect per project per event is cheap enough to compute directly.
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('hashchange', pin);
  ['wheel', 'touchmove', 'keydown', 'mousedown'].forEach(function (t) { window.addEventListener(t, unpin, { passive: true }); });
  window.addEventListener('load', function () { if (pinned < 0) update(); });
  if (location.hash) pin(); else update();
})();
