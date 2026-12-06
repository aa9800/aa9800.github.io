// Rail index: highlight the project in view and fill its share meter the first time it is reached.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.index a'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  links.forEach(function (a) {
    a.style.setProperty('--share', a.getAttribute('data-share'));
    if (!reduce) a.style.setProperty('--fill', '0');
  });
  function activate(id) {
    links.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('on', on);
      if (on) { a.setAttribute('aria-current', 'true'); a.style.setProperty('--fill', '1'); }
      else a.removeAttribute('aria-current');
    });
  }
  if (!('IntersectionObserver' in window)) {
    links.forEach(function (a) { a.style.setProperty('--fill', '1'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) activate(e.target.id); });
  }, { rootMargin: '-35% 0px -60% 0px' });
  document.querySelectorAll('main .project[id]').forEach(function (s) { io.observe(s); });
  requestAnimationFrame(function () { activate('labkeeper'); });
  // Fill the remaining meters shortly after load so the rail reads complete without scrolling.
  setTimeout(function () { links.forEach(function (a) { a.style.setProperty('--fill', '1'); }); }, 700);
})();
