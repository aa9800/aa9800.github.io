// Rail index: highlight the project being read and fill its share meter the first time it is reached.
// Without this script every meter is already full (--share is inline, --fill defaults to 1).
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.index a'));
  var sections = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  if (sections.some(function (s) { return !s; })) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var current = -1;

  if (!reduce) links.forEach(function (a) { a.style.setProperty('--fill', '0'); });

  function activate(i) {
    if (i === current) return;
    current = i;
    links.forEach(function (a, j) {
      var on = j === i;
      a.classList.toggle('on', on);
      if (on) { a.setAttribute('aria-current', 'true'); a.style.setProperty('--fill', '1'); }
      else a.removeAttribute('aria-current');
    });
  }

  // The project being read is the last one whose top has passed 40% of the viewport height.
  // At the bottom of the page the last project wins, since a short section may never reach that line.
  function update() {
    var line = window.innerHeight * 0.4;
    var atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    var i = 0;
    if (atEnd) i = sections.length - 1;
    else sections.forEach(function (s, j) { if (s.getBoundingClientRect().top <= line) i = j; });
    activate(i);
  }

  // Four rects per event is cheap enough to compute directly.
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('hashchange', update);
  window.addEventListener('load', update);
  update();

  // Fill the remaining meters shortly after load so the rail reads complete without scrolling.
  setTimeout(function () { links.forEach(function (a) { a.style.setProperty('--fill', '1'); }); }, 700);
})();
